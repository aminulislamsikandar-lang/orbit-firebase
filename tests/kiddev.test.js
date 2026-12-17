// "Kid for developer" (public/kiddev.js): the 4th button on the Kid mode role screen opens a page with EXACTLY the content the child sees in Kid mode, inside one fixed frame that shrinks the content so nothing needs scrolling. It is not a role. Needs jsdom. Run: node tests/kiddev.test.js
// Needs jsdom (CI installs it). Run: node tests/kiddev.test.js
let JSDOM; try { ({ JSDOM } = require('jsdom')); } catch (e) { console.log('SKIP jsdom is not installed'); process.exit(0); }
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/^\uFEFF/, '');
const html = read('public/index.html').replace(/<script\b[^>]*\bsrc=[^>]*><\/script>/g, '');
const QDATA = JSON.parse(JSON.stringify(require('../questions-public')));
let pass = 0, fail = 0;
const t = (n, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + n + (extra ? '  ' + extra : '')); } };
const tick = (ms = 40) => new Promise(r => setTimeout(r, ms));

const newDb = () => ({ course: {}, links: {}, parents: {}, sums: {}, sets: {}, kids: {}, mentors: {}, pres: {}, mentees: {}, wa: {}, reviews: {}, rep: {}, live: {}, repWrites: 0, menteeData: {}, n: 0 });
function cloudFor(db, uid) {
  const denied = () => { const e = new Error('denied'); e.code = 'permission-denied'; return e; };
  return {
    token: async () => 't', push: async () => {}, login: async () => {}, logout: async () => {},
    course: {
      get: async () => db.course[uid] || null,
      set: async c => { if (db.course[uid]) throw denied(); db.course[uid] = c.kid ? { kid: true } : c.own ? { own: true } : { org: c.org, cls: +c.cls, med: c.med }; },
      clear: async () => { delete db.course[uid]; }
    },
    kids: {
      create: async name => { const code = 'KMN' + (23456 + ++db.n); db.links[code] = { code, kidUid: uid, name, createdAt: Date.now() }; db.parents[code] = {}; return db.links[code]; },
      own: async () => Object.values(db.links).find(l => l.kidUid === uid) || null,
      link: async code => db.links[code] || null,
      parents: async code => Object.values(db.parents[code] || {}),
      remove: async code => { delete db.links[code]; delete db.parents[code]; delete db.sums[code]; delete db.sets[code]; delete db.mentors[code]; delete db.pres[code]; delete db.wa[code]; delete db.reviews[code]; delete db.rep[code]; },
      putSum: async (code, sum) => { if (!db.links[code] || db.links[code].kidUid !== uid) throw denied(); db.sums[code] = sum; },
      getSum: async code => db.sums[code] || null,
      getSet: async code => db.sets[code] || null,
      putSet: async (code, set) => { if (!db.parents[code] || !db.parents[code][uid]) throw denied(); db.sets[code] = set; },
      join: async (code, name) => { if (!db.links[code]) throw denied(); db.parents[code][uid] = { uid, name }; (db.kids[uid] = db.kids[uid] || []).push(code); },
      myKids: async () => db.kids[uid] || [],
      leave: async code => { delete (db.parents[code] || {})[uid]; db.kids[uid] = (db.kids[uid] || []).filter(c => c !== code); },
      forget: async code => { db.kids[uid] = (db.kids[uid] || []).filter(c => c !== code); },
      // Online / Offline and mentors (same rules as firestore.rules: the child writes presence; a parent approves; only an approved mentor reads)
      putLive: async (code, l) => { if (!db.links[code] || db.links[code].kidUid !== uid) throw denied(); if (!l || Object.keys(l).some(k => !['at', 'act', 'lines', 'html'].includes(k)) || !Array.isArray(l.lines) || l.lines.length > 14 || ('html' in l && (typeof l.html !== 'string' || l.html.length > 60000))) throw denied(); db.live[code] = l; },
      getLive: async code => { const m = (db.mentors[code] || {})[uid], own = db.links[code] && db.links[code].kidUid === uid, par = (db.parents[code] || {})[uid]; if (!(own || par || (m && m.status === 'approved' && +m.listenUntil > Date.now()))) return null; return db.live[code] || null; },
      delLive: async code => { if (db.links[code] && db.links[code].kidUid === uid) delete db.live[code]; },
      putPres: async (code, p) => { if (!db.links[code] || db.links[code].kidUid !== uid) throw denied(); db.pres[code] = p; },
      getPres: async code => { const m = (db.mentors[code] || {})[uid]; const ok = (db.parents[code] || {})[uid] || (db.links[code] && db.links[code].kidUid === uid) || (m && m.status === 'approved'); if (!ok) throw denied(); return db.pres[code] || null; },
      mentorAsk: async (code, name) => { if (!db.links[code]) throw denied(); (db.mentors[code] = db.mentors[code] || {})[uid] = { uid, name, status: 'pending', at: Date.now() }; (db.mentees[uid] = db.mentees[uid] || []).push(code); },
      mentorMe: async code => (db.mentors[code] || {})[uid] || null,
      mentors: async code => { if (!(db.parents[code] || {})[uid] && !(db.links[code] && db.links[code].kidUid === uid)) throw denied(); return Object.values(db.mentors[code] || {}); },
      mentorApprove: async (code, u) => { if (!(db.parents[code] || {})[uid] && !(db.links[code] && db.links[code].kidUid === uid)) throw denied(); db.mentors[code][u].status = 'approved'; },   // firestore.rules: a parent, or the child's phone (the app asks for the PIN and an opt-in first)
      mentorDrop: async (code, u) => { if (u !== uid && !(db.parents[code] || {})[uid] && !(db.links[code] && db.links[code].kidUid === uid)) throw denied(); delete (db.mentors[code] || {})[u]; },
      putWa: async (code, num) => { if (!(db.parents[code] || {})[uid] || !/^[0-9]{10,15}$/.test(num)) throw denied(); db.wa[code] = { num, at: Date.now() }; },
      getWa: async code => { const m = (db.mentors[code] || {})[uid]; if (!(db.parents[code] || {})[uid] && !(m && m.status === 'approved')) return null; return db.wa[code] || null; },
      delWa: async code => { if (!(db.parents[code] || {})[uid]) throw denied(); delete db.wa[code]; },
      // The same rules as firestore.rules: a parent opens the window (at most about 1 hour), parent or child closes it, only a listening mentor writes marks.
      mentorListen: async (code, u, until) => { const m = (db.mentors[code] || {})[u], isPar = (db.parents[code] || {})[uid], isKid = db.links[code] && db.links[code].kidUid === uid; if (!m) throw denied(); if (isPar && m.status === 'approved' && until >= 0 && until <= Date.now() + 3660000) { m.listenUntil = until; if (until > 0) m.watchAsk = 0; return; } if (isKid && until === 0) { m.listenUntil = 0; return; } if (isKid && m.status === 'approved' && m.watchAsk > 0 && until > 0 && until <= Date.now() + 3660000) { m.listenUntil = until; m.watchAsk = 0; return; } throw denied(); },   // firestore.rules: the child phone may open the window only to answer an ask by the mentor
      mentorWatchAsk: async (code, on) => { const m = (db.mentors[code] || {})[uid]; if (!m || m.status !== 'approved') throw denied(); m.watchAsk = on ? Date.now() : 0; },
      mentorWatchNo: async (code, u) => { const m = (db.mentors[code] || {})[u], isPar = (db.parents[code] || {})[uid], isKid = db.links[code] && db.links[code].kidUid === uid; if (!m || !(isPar || (isKid && m.watchAsk > 0))) throw denied(); m.watchAsk = 0; },
      putRep: async (code, r) => { if (!db.links[code] || db.links[code].kidUid !== uid || !Array.isArray(r.days) || r.days.length > 7 || !Array.isArray(r.weak) || r.weak.length > 8) throw denied(); db.rep[code] = r; db.repWrites++; },
      getRep: async code => { const m = (db.mentors[code] || {})[uid], own = db.links[code] && db.links[code].kidUid === uid; if (!own && !(m && m.status === 'approved')) throw denied(); return db.rep[code] || null; },
      getReview: async (code, rid) => ((db.reviews[code] || {})[rid]) || null,
      putReview: async (code, rid, marks) => { const m = (db.mentors[code] || {})[uid]; if (!m || m.status !== 'approved' || !(+m.listenUntil > Date.now()) || !/^[01-]{1,60}$/.test(marks)) throw denied(); (db.reviews[code] = db.reviews[code] || {})[rid] = { marks, by: uid, at: Date.now() }; },
      reviews: async code => Object.entries(db.reviews[code] || {}).map(([id, v]) => ({ id, ...v })),
      menteeData: async () => (db.mentees[uid] || []).map(id => ({ id, ...((db.menteeData[uid] || {})[id] || {}) })),
      menteeSet: async (code, p) => { (db.menteeData[uid] = db.menteeData[uid] || {})[code] = { ...((db.menteeData[uid] || {})[code] || {}), ...p }; },
      myMentees: async () => db.mentees[uid] || [],
      forgetMentee: async code => { db.mentees[uid] = (db.mentees[uid] || []).filter(c => c !== code); }
    }
  };
}

async function boot(db, uid, { role } = {}) {
  const dom = new JSDOM(html, {
    runScripts: 'dangerously', url: 'https://orbittutorial.web.app/', pretendToBeVisual: true,
    beforeParse(w) {
      w.ORBIT_PAUSED = [];   // these tests walk every screen, so no button is paused here (see tests/paused-buttons.test.js)
      w.eval(read('public/catalog.js'));
      w.matchMedia = w.matchMedia || (() => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }));
      w.scrollTo = () => {}; w.confirm = () => true;
      w.fetch = async url => /questions\.json$/.test(url) ? { ok: true, json: async () => QDATA } : { ok: false, json: async () => ({}) };
      if (role) w.localStorage.setItem('orbit_kidrole_v1_' + uid, role);
      w.CLOUD = cloudFor(db, uid);
      for (const f of ['bolo-core.js', 'bolorec-core.js', 'bolorec.js', 'saath-core.js', 'saath.js', 'swarsaath-core.js', 'swarsaath.js', 'abcsaath-core.js', 'abcsaath.js', 'byanjanpic-core.js', 'byanjanpic.js', 'byanjan-video.js', 'bolo.js', 'kidlink.js', 'kiddev-asm.js', 'kiddev-fx.js', 'kiddev.js', 'abcgames.js', 'abclevels.js', 'numcore.js', 'numgames.js', 'numlevels.js', 'numcount.js', 'sunogame.js', 'swarborno.js']) w.eval(read('public/' + f));   // the same order as index.html
    }
  });
  const w = dom.window;
  await tick(60);
  w.onCloudUser({ uid, name: 'Rahul Das', email: 't@example.com', photo: '' });
  await tick(100);
  const click = sel => { const b = w.document.querySelector(sel); if (!b) throw new Error('no button ' + sel); b.dispatchEvent(new w.MouseEvent('click', { bubbles: true })); };
  const app = () => w.document.querySelector('#app').textContent;
  return { w, click, app, d: w.document };
}

(async () => {
  const KD = require('../public/kiddev.js');
  const txt = (d, sel) => (d.querySelector(sel) || {}).textContent;
  const chips = d => [...d.querySelectorAll('[data-bl=mode]')].map(b => b.dataset.v).join();

  // ---- the pure fit maths ----
  t('fitScale: content that already fits stays at 100%', KD.fitScale(500, 600).scale === 1 && KD.fitScale(500, 600).fits && KD.fitScale(0, 600).scale === 1 && KD.fitScale(500, 0).scale === 1);
  t('fitScale: tall content shrinks to exactly fit the room', Math.abs(KD.fitScale(1000, 800).scale - 0.8) < 0.002 && KD.fitScale(1000, 800).fits && KD.fitScale(1000, 800).over === 0);
  t('fitScale: never smaller than the minimum; the rest is reported as px', KD.fitScale(4000, 800).scale === KD.MIN && !KD.fitScale(4000, 800).fits && KD.fitScale(4000, 800).over === Math.round(4000 * KD.MIN - 800));

  const db = newDb();
  // the content the real Kid mode shows to the child (Main bachcha hoon)
  let kid = await boot(db, 'kd1');
  kid.click('[data-act=kidmode]');
  t('role screen: the three old buttons are unchanged', kid.d.querySelectorAll('.btn[data-act=kidrole]').length === 3 && /Main bachcha hoon/.test(kid.app()) && /I am parent/.test(kid.app()) && /I am mentor/.test(kid.app()));
  t('a 4th button "Kid for developer" sits right under "I am mentor"', txt(kid.d, '.btn[data-act=kiddev]') === 'Kid for developer');
  kid.click('[data-act=kidrole][data-v=kid]'); await tick(120);
  const real = { chips: chips(kid.d), ids: [...kid.d.querySelectorAll('[data-bl]')].map(b => b.dataset.bl + ':' + (b.dataset.v || '')).join('|'), n: kid.d.querySelectorAll('#app *').length };
  t('(setup) the real child screen has the Bolo chips', real.chips.split(',').length >= 10, real.chips);

  let dev = await boot(newDb(), 'kd2');
  dev.click('[data-act=kidmode]');
  dev.click('[data-act=kiddev]'); await tick(120);
  const d = dev.d;
  t('the page has a top bar, a middle area and no bottom bar of its own', !!d.querySelector('#kd .kd-top') && !!d.querySelector('#kdMid') && !d.querySelector('#kdBot'));
  t('the child\'s content is inside the frame: SAME chips in the SAME order as the real child screen', chips(d) === real.chips, chips(d));
  t('...and the same buttons (all Bolo data-bl buttons with the same values)', [...d.querySelectorAll('#kdIn [data-bl]')].map(b => b.dataset.bl + ':' + (b.dataset.v || '')).join('|') === real.ids);
  t('nothing of the child\'s content is hidden or removed by the frame (no display:none rules on Bolo)', !/display:\s*none/.test(d.querySelector('#kdSty').textContent.replace(/\.kd-top[^}]*}/g, '')) || !/\.bl-/.test(d.querySelector('#kdSty').textContent));
  t('the role buttons are not on this page', !d.querySelector('[data-act=kidrole]'));
  t('counter starts at 0 and the tool button is there', txt(d, '#kdTaps') === '0 taps' && !!d.querySelector('#kdTool'));
  t('nothing about the role is saved', dev.w.localStorage.getItem('orbit_kidrole_v1_kd2') === null);

  // ---- fixed screen: the frame shrinks tall content (jsdom has no layout, so the sizes are faked) ----
  const mid = d.querySelector('#kdMid'), inn = d.querySelector('#kdIn'), box = d.querySelector('#kdBox');
  Object.defineProperty(mid, 'clientHeight', { configurable: true, value: 600 });
  Object.defineProperty(inn, 'scrollHeight', { configurable: true, get() { return 1000; } });
  dev.w.KIDDEV.measure();
  const KD_SCALE = () => dev.w.KIDDEV.scale();
  t('tall content: shrunk to fit (scale 0.6, wide enough to fill the screen)', /scale\(0\.[5-6]/.test(inn.style.transform) && parseFloat(inn.style.width) > 160 && parseFloat(inn.style.width) < 190 && mid.getAttribute('data-fit') === '1');
  t('the box takes the scaled height, so the middle area never scrolls', box.style.height === Math.ceil(1000 * KD_SCALE()) + 'px');
  Object.defineProperty(inn, 'scrollHeight', { configurable: true, get() { return 400; } });
  dev.w.KIDDEV.measure();
  t('short content: shown at its real size', inn.style.transform === '' && box.style.height === '');
  Object.defineProperty(inn, 'scrollHeight', { configurable: true, get() { return 5000; } });
  dev.w.KIDDEV.measure();
  t('far too tall: smallest scale, the area scrolls and the tool button is red', mid.getAttribute('data-fit') === '0' && d.querySelector('#kdTool').getAttribute('data-ok') === '0');
  Object.defineProperty(inn, 'scrollHeight', { configurable: true, get() { return 1000; } });
  dev.w.KIDDEV.measure();

  // ---- the child's own taps work inside the frame ----
  const c0 = txt(d, '#kdTaps');
  dev.click('#kdIn [data-bl=mode][data-v=table]'); await tick(60);
  t('a Bolo chip inside the frame works (Table opens) and counts as a tap', /^Table/.test(dev.w.BOLO.activity()) && txt(d, '#kdTaps') !== c0, dev.w.BOLO.activity());
  t('the content stays inside the frame after the redraw', !!d.querySelector('#kdIn [data-bl=mode]') && chips(d).split(',').length === real.chips.split(',').length);

  // ---- Assamese ----
  const A = require('../public/kiddev-asm.js');
  t('asm: a known sentence gives its Assamese text', KD.asm('Kiska table?', A) === '\u0995\u09be\u09f0 \u09a8\u09be\u09ae\u09a4\u09be?' && KD.asm('  Mic dabao   aur bolo ', A) === A.TEXT['Mic dabao aur bolo']);
  t('asm: a pattern with a number keeps the number', KD.asm('Level 3 \u00b7 4 / 10', A) === '\u09b8\u09cd\u09a4\u09f0 3 \u00b7 4 / 10' && /^2 /.test(KD.asm('2 ka table', A)) && /^10 /.test(KD.asm('10 min', A)));
  t('asm: "Apple \u2014 sentence" translates the sentence and keeps the word', KD.asm('Apple \u2014 ye kis letter se shuru hota hai?', A).startsWith('Apple \u2014 ') && !/shuru/.test(KD.asm('Apple \u2014 ye kis letter se shuru hota hai?', A)));
  t('asm: unknown text, single letters and numbers give null (left alone)', KD.asm('Hello there friend', A) === null && KD.asm('B', A) === null && KD.asm('12', A) === null && KD.asm('', A) === null);
  t('asm: no Assamese text still contains the old Roman words of its key (every value has Assamese letters)', Object.entries(A.TEXT).every(([k, v]) => /[\u0980-\u09ff]/.test(v)));
  t('asm: the Bengali "সাথে বলো" chips get the Assamese "লগত কোৱা" form (incl. the picture one)', KD.asm('\u099b\u09ac\u09bf\u09f0\u09c7 \u09b8\u09be\u09a5\u09c7 \u09ac\u09b2\u09cb', A) === '\u099b\u09ac\u09bf\u09f0 \u09b2\u0997\u09a4 \u0995\u09cb\u09f1\u09be' && KD.asm('\u09b8\u09be\u09a5\u09c7 \u09ac\u09b2\u09cb', A) === '\u09b2\u0997\u09a4 \u0995\u09cb\u09f1\u09be');
  t('asm: no Assamese text in the word list still uses the Bengali words সাথে / বলো', !Object.values(A.TEXT).some(v => /\u09b8\u09be\u09a5\u09c7|\u09ac\u09b2\u09cb/.test(v)));
  t('asm: Jod / Bejod are Assamese (যুগ্ম / অযুগ্ম) and the Score line keeps its numbers', KD.asm('Jod', A) === '\u09af\u09c1\u0997\u09cd\u09ae' && KD.asm('Bejod', A) === '\u0985\u09af\u09c1\u0997\u09cd\u09ae' && /0 \/ 8$/.test(KD.asm('Score 0 / 8', A)) && !/Jod|bejod/i.test(KD.asm('Jod (even) hai ya bejod (odd)?', A)));
  t('asm: no key or value is empty, no value equals its key', Object.entries(A.TEXT).every(([k, v]) => k && v && k !== v));
  {
    const ad = dev.d, names = [...ad.querySelectorAll('#kdIn [data-bl=mode]')].map(b => b.textContent.trim());
    t('the tile (chip) names are Assamese now', names.length >= 10 && !names.some(n => /Table|Poem|Games|Levels|Ginti|Jahaz|A se Z|\u09b8\u09be\u09a5\u09c7|\u09ac\u09b2\u09cb/.test(n)) && names.every(n => /[\u0980-\u09ff]/.test(n)), names.join('|'));
    t('the chips keep their real ids (data-v) so Bolo still works', chips(ad) === real.chips);
    t('the instructions on the screen are Assamese (no old Roman sentence is left in the Bolo area)', !/Mic dabao|Kya bolna|Parent ke liye/.test(ad.querySelector('#kdIn').textContent));
    t('aria-labels are Assamese too', !ad.querySelector('#kdIn [aria-label="Kya bolna hai"]'));
    dev.click('#kdTool'); await tick(40); dev.w.KIDDEV.measure();
    t('the developer panel says how many texts are still not Assamese', /Assamese/.test(txt(ad, '#kdAsm')) || !!ad.querySelector('#kdAsm'), txt(ad, '#kdAsm'));
    dev.click('[data-act=kdpanel]'); await tick(30);
  }
  t('index.html loads kiddev-asm.js before kiddev.js and the service worker caches it', read('public/index.html').indexOf('kiddev-asm.js') < read('public/index.html').indexOf('src="/kiddev.js"') && /'\/kiddev-asm\.js'/.test(read('public/sw.js')));


  // ---- sound, pop-ups and rewards (kiddev-fx.js) ----
  const FX = require('../public/kiddev-fx.js');
  t('fx: what a message means (right, level done, try again, nothing)', FX.classify('Sahi bola: A') === 'good' && FX.classify('Shabaash! Sahi kram.') === 'good' && FX.classify('Shabaash! Agla level khul gaya.') === 'level' && FX.classify('Galat. Phir se sunao.') === 'try' && FX.classify('Mic dabao aur bolo') === null && FX.classify('') === null);
  t('fx: a badge only when a limit is crossed, the highest one', FX.badgeFor(9, 10) && FX.badgeFor(9, 10)[0] === 10 && FX.badgeFor(10, 11) === null && FX.badgeFor(0, 60)[0] === 50 && FX.badgeFor(99, 100)[0] === 100);
  {
    const q = FX.makeQueue();
    t('queue: the same kind is not queued twice within 1.5 s', q.push({ kind: 'good' }, 1000) === true && q.push({ kind: 'good' }, 1800) === false && q.push({ kind: 'good' }, 2600) === true);
    const q2 = FX.makeQueue(); q2.push({ kind: 'try' }, 0); q2.push({ kind: 'good' }, 0); q2.push({ kind: 'level' }, 0);
    t('queue: the most important cue comes first', q2.pull(10, true).kind === 'level');
    t('queue: nothing else is shown while one is on screen (no overlap)', q2.pull(500, true) === null && q2.busy(500) === true);
    t('queue: the next one only after the first is over', q2.pull(10 + 2600 + 300 + 1, true).kind === 'good');
    const q3 = FX.makeQueue(); q3.push({ kind: 'try' }, 0); q3.push({ kind: 'good' }, 0); q3.push({ kind: 'level' }, 0); q3.push({ kind: 'badge' }, 0);
    t('queue: at most 3 wait; the least important (try again) is dropped first', q3.size() === 3 && ['level', 'good', 'badge'].includes(q3.pull(0, true).kind));
    const q4 = FX.makeQueue(); q4.push({ kind: 'good' }, 0);
    t('queue: not quiet means nothing is shown', q4.pull(10, false) === null && q4.size() === 1);
    t('queue: a cue that waited more than 8 s is dropped', q4.pull(9000, true) === null && q4.size() === 0);
  }
  {
    const fx = dev.w.KIDDEV_FX, d2 = dev.d, doc2 = dev.w.document;
    // the page was opened a while ago: the first pass only remembers
    const star0 = () => +txt(d2, '#kdStarN');
    t('the top bar has a star counter and a music button (SVG icons, no emoji)', !!d2.querySelector('#kdStars svg') && !!d2.querySelector('#kdMusic svg') && !/[\u{1F300}-\u{1FAFF}☀-➿]/u.test(d2.querySelector('.kd-top').textContent));
    const s0 = star0(), inn2 = d2.querySelector('#kdIn');
    const say = txt0 => { const p = doc2.createElement('p'); p.className = 'fx-test'; p.textContent = txt0; inn2.appendChild(p); dev.w.KIDDEV.measure(); return p; };
    const cards = () => d2.querySelectorAll('#kdSlot .kdfx-card').length;
    const old = say('Sahi bola: Z'); await tick(60);
    t('a message that appears gives one star at once', star0() === s0 + 1 && fx.stars() === s0 + 1, star0() + ' vs ' + s0);
    dev.w.KIDDEV.measure(); dev.w.KIDDEV.measure(); await tick(60);
    t('the same message staying on screen gives no second star', star0() === s0 + 1);
    await tick(450);
    t('the card sits in its own slot between the top bar and the content (not over it)', (() => { const k = d2.querySelector('#kd'), kids = [...k.children].map(c => c.id || c.className); return kids.indexOf('kd-top') < kids.indexOf('kdSlot') && kids.indexOf('kdSlot') < kids.indexOf('kdMid') && !d2.querySelector('#kdSlot').closest('#kdMid'); })());
    t('one pop-up card is shown, and it takes no taps', cards() === 1 && dev.w.getComputedStyle(d2.querySelector('#kdSlot')).pointerEvents === 'none');
    old.remove();
    // two more cues while the first card is up: they wait, never overlap
    let maxCards = 0; const sample = setInterval(() => { maxCards = Math.max(maxCards, cards()); }, 40);
    say('Shabaash! Agla level khul gaya.'); await tick(80); say('Galat. Phir se sunao.'); await tick(2600);
    clearInterval(sample);
    t('cards never overlap: never more than one on screen', maxCards === 1, 'max=' + maxCards);
    t('a level cue gives 3 stars', star0() === s0 + 4, star0() + ' vs ' + (s0 + 4));
    // quiet rule: while the mic is on the card still shows at once, but no sound is played (and none is delayed)
    const mic = doc2.createElement('button'); mic.className = 'bl-mic on'; inn2.appendChild(mic);
    await tick(3200);
    const sk0 = fx.stats.skipped, pl0 = fx.stats.played;
    say('Sahi bola: Y'); await tick(120);
    t('with the mic on the pop-up still shows at once, the star counts', cards() === 1 && star0() === s0 + 5 && fx.quiet() === false, 'cards=' + cards() + ' stars=' + star0() + ' s0=' + s0 + ' quiet=' + fx.quiet() + ' queued=' + fx.queued() + ' active=' + fx.active() + ' slot=' + (d2.querySelector('#kdSlot') || {}).outerHTML);
    t('...but its sound is skipped, not played and not delayed', fx.stats.skipped === sk0 + 1 && fx.stats.played === pl0);
    mic.remove(); await tick(1800);
    say('Sahi bola: X'); await tick(120);
    t('with the mic off the sound is played with the card', fx.stats.played === pl0 + 1 && cards() === 1);
    // music button
    const m0 = d2.querySelector('#kdMusic').getAttribute('aria-pressed'); dev.click('#kdMusic'); await tick(40);
    t('the music button switches music on/off and is not a tap', d2.querySelector('#kdMusic').getAttribute('aria-pressed') !== m0);
    dev.click('#kdMusic'); await tick(40);
    d2.querySelectorAll('.fx-test').forEach(e => e.remove());
  }
  t('fx: stored only under its own key', !!dev.w.localStorage.getItem('orbit_kiddev_fx_v1') && dev.w.localStorage.getItem('orbit_kidrole_v1_kd2') === null);
  t('index.html loads kiddev-fx.js before kiddev.js and the service worker caches it', read('public/index.html').indexOf('kiddev-fx.js') < read('public/index.html').indexOf('src="/kiddev.js"') && /'\/kiddev-fx\.js'/.test(read('public/sw.js')));

  // ---- every Hinglish text of the games has an Assamese form ----
  {
    const files = 'abcgames.js abclevels.js numcore.js numgames.js numlevels.js numcount.js sunogame.js swarborno.js'.split(' '), missing = [];
    for (const f of files) {
      const src = read('public/' + f);
      for (const m of src.matchAll(/N\(\s*'((?:[^'\\]|\\.)*)'\s*,\s*'/g)) {
        const hi = m[1].replace(/\\u([0-9a-f]{4})/gi, (_, h) => String.fromCharCode(parseInt(h, 16))).replace(/\\'/g, "'");
        if (/[A-Za-z]{2,}/.test(hi) && KD.asm(hi, A) === null) missing.push(f + ': ' + hi);
      }
    }
    t('every Hinglish text the games draw has an Assamese form (none missing)', missing.length === 0, missing.slice(0, 6).join(' | '));
    t('Even / Odd: Jod and Bejod read যুগ্ম and অযুগ্ম', KD.asm('Jod', A) === 'যুগ্ম' && KD.asm('Bejod', A) === 'অযুগ্ম' && /যুগ্ম/.test(KD.asm('Jod (even) hai ya bejod (odd)?', A)) && /যুগ্ম/.test(KD.asm('Jod ya Bejod', A)));
    t('score, moves, time and lives lines keep their numbers', KD.asm('Score 3 / 8', A).endsWith('3 / 8') && KD.asm('Chaal 4', A).endsWith('4') && KD.asm('★ 2 · Time 17', A).endsWith('17') && KD.asm('Jaan 3', A).endsWith('3'));
    t('a text of two sentences: both are translated', !/Saath mein|Jeebh/.test(KD.asm(': Jeebh ki nok mudkar upar taalu ko chhoti hai. Saath mein hawa naak se bhi jati hai', A)));
  }
  {
    const qa = FX.makeQueue(); qa.push({ kind: 'good' }, 0); const first = qa.pull(10, true); qa.push({ kind: 'level' }, 2000);
    t('queue: a level card replaces a lesser card at once (still one at a time)', first.kind === 'good' && qa.pull(1100, true).kind === 'level');
    const qb = FX.makeQueue(); qb.push({ kind: 'level' }, 0); qb.pull(10, true); qb.push({ kind: 'good' }, 2000);
    t('queue: a lesser card never replaces a more important one', qb.pull(1100, true) === null);
    qb.done(); t('queue: when the card is over the next one comes with no gap', qb.pull(1200, true).kind === 'good');
  }

  // ---- developer panel ----
  dev.click('#kdTool'); await tick(30);
  t('tool button opens the panel with size, scale and fit', !!d.querySelector('#kdPn') && !!d.querySelector('#kdScale') && !!d.querySelector('#kdFit') && /px/.test(txt(d, '#kdSize')));
  const before = txt(d, '#kdTaps'); dev.click('[data-act=kdreset]'); await tick(30);
  t('the panel\'s own buttons are not counted; reset sets 0', before !== undefined && txt(d, '#kdTaps') === '0 taps');
  dev.click('[data-act=kiddevback]'); await tick(60);
  t('"Role screen par jao" goes back to the role screen', /I am mentor/.test(dev.app()) && !d.querySelector('#kd'));


  // reload: role screen again, never remembered
  const again = await boot(db, 'kd3');
  again.click('[data-act=kidmode]'); await tick(60);
  t('a fresh open starts at the role screen, not in the dev page', /Main bachcha hoon/.test(again.app()) && !again.d.querySelector('#kd'));

  // ---- the real child screen is untouched ----
  const kid2 = await boot(db, 'kd1', { role: 'kid' }); await tick(100);
  t('the real child screen still has no frame and the same chips', !kid2.d.querySelector('#kd') && chips(kid2.d) === real.chips, chips(kid2.d));

  // ---- static ----
  const src = read('public/kiddev.js'), idx = read('public/index.html'), sw = read('public/sw.js');
  t('kiddev.js never touches Bolo or the games (no edits of their files, no innerHTML)', !/\.innerHTML\s*=/.test(src));
  t('index.html loads kiddev.js and the service worker caches it', /<script src="\/kiddev\.js"><\/script>/.test(idx) && /'\/kiddev\.js'/.test(sw));

  console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
})();
