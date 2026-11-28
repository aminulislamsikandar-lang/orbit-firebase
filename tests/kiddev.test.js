// "Kid for developer" (public/kiddev.js): the 4th button on the Kid mode role screen opens a separate experiment page with the one-screen frame (6 tiles, one giant Shuru karo, developer panel). It is not a role (nothing about the role is saved), the three role buttons are unchanged.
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

async function boot(db, uid, { role, dev = true, hash = '' } = {}) {
  const dom = new JSDOM(html, {
    runScripts: 'dangerously', url: 'https://orbittutorial.web.app/' + hash, pretendToBeVisual: true,
    beforeParse(w) {
      w.eval(read('public/catalog.js'));
      w.matchMedia = w.matchMedia || (() => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }));
      w.scrollTo = () => {}; w.confirm = () => true;
      w.fetch = async url => /questions\.json$/.test(url) ? { ok: true, json: async () => QDATA } : { ok: false, json: async () => ({}) };
      if (dev) w.localStorage.setItem('orbit_dev_v1', '1');
      if (role) w.localStorage.setItem('orbit_kidrole_v1_' + uid, role);
      w.CLOUD = cloudFor(db, uid);
      for (const f of ['bolo-core.js', 'bolorec-core.js', 'bolorec.js', 'saath-core.js', 'saath.js', 'swarsaath-core.js', 'swarsaath.js', 'abcsaath-core.js', 'abcsaath.js', 'byanjanpic-core.js', 'byanjanpic.js', 'byanjan-video.js', 'bolo.js', 'kidlink.js', 'kiddev.js', 'abcgames.js', 'abclevels.js', 'numcore.js', 'numgames.js', 'numlevels.js', 'numcount.js', 'sunogame.js', 'swarborno.js']) w.eval(read('public/' + f));   // the same order as index.html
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
  t('fit text: 0 px and the bar inside the screen is OK', KD.fitText(0, true).ok === true && /0 px scroll/.test(KD.fitText(0, true).text));
  t('fit text: says how many px to scroll and when the bar is outside', KD.fitText(120, true).ok === false && /120 px/.test(KD.fitText(120, true).text) && /bahar/.test(KD.fitText(0, false).text) && KD.fitText(-5, true).ok === true && KD.fitText('x', true).ok === true);
  t('6 topics with the colours of the real Bolo, A se Z first', KD.TOPICS.map(x => x.name).join() === 'A se Z,Table,Poem,\u09ac\u09cd\u09af\u099e\u09cd\u099c\u09a8,\u09b8\u09cd\u09ac\u09f0-\u09ac\u09f0\u09cd\u09a3,Games' && KD.TOPICS.map(x => x.color).join() === '#e91e63,#2196f3,#2eaa64,#8e44ad,#00969f,#f59e0b');
  t('Shuru karo resumes the stored topic; nothing or junk gives A se Z', KD.resumeId('poem') === 'poem' && KD.resumeId(null) === 'alpha' && KD.resumeId('zzz') === 'alpha' && KD.resumeId('__proto__') === 'alpha');

  const db = newDb();
  let kid = await boot(db, 'kd1');
  kid.click('[data-act=kidmode]');
  const roleBtns = [...kid.d.querySelectorAll('#app .btn[data-act]')];
  t('role screen: the three old buttons are unchanged', kid.d.querySelectorAll('.btn[data-act=kidrole]').length === 3 && /Main bachcha hoon/.test(kid.app()) && /I am parent/.test(kid.app()) && /I am mentor/.test(kid.app()));
  t('a 4th button "Kid for developer" sits right under "I am mentor"', txt(kid.d, '.btn[data-act=kiddev]') === 'Kid for developer' && roleBtns.map(b => b.getAttribute('data-act') + ':' + (b.dataset.v || '')).slice(0, 4).join() === 'kidrole:kid,kidrole:parent,kidrole:mentor,kiddev:');
  kid.click('[data-act=kiddev]'); await tick(60);
  const d = kid.d;

  // ---- home: 6 tiles + ONE giant Shuru karo ----
  t('home: top bar, middle area and bottom bar', !!d.querySelector('#kd .kd-top') && !!d.querySelector('#kdMid') && !!d.querySelector('#kdBot'));
  t('home: 6 tiles in the order A se Z, Table, Poem, byanjan, swar, Games', [...d.querySelectorAll('.kd-g .kd-t')].map(b => b.dataset.v).join() === 'alpha,table,poem,byanjan,swar,games');
  t('home: the bottom bar has exactly ONE button, Shuru karo, for A se Z the first time', d.querySelectorAll('#kdBot .btn').length === 1 && /^Shuru karo/.test(txt(d, '#kdBot .btn')) && /A se Z/.test(txt(d, '#kdBot .btn')) && !!d.querySelector('#kdBot [data-act=kdstart]'));
  t('home: the old role buttons and the Bolo chips are not on this page', !d.querySelector('[data-act=kidrole]') && !d.querySelector('.bl-chips'));
  t('home: counter starts at 0 and the tool button is there', txt(d, '#kdTaps') === '0 taps' && !!d.querySelector('#kdTool'));
  t('nothing about the role is saved', kid.w.localStorage.getItem('orbit_kidrole_v1_kd1') === null);

  // ---- the real topics inside the frame ----
  const act = () => kid.w.BOLO.activity();
  let leaves = 0; const realLeave = kid.w.BOLO.leave; kid.w.BOLO.leave = function () { leaves++; return realLeave.apply(this, arguments); };
  kid.click('[data-act=kdstart]'); await tick(60);
  t('Shuru karo opens the REAL A se Z topic in ONE tap (counter says 1 tap, Bolo says A se Z)', txt(d, '.kd-top b') === 'A se Z' && act() === 'A se Z' && txt(d, '#kdTaps') === '1 tap' && !!d.querySelector('.kd-bolo .bl-stage, .kd-bolo .card'));
  t('Bolo\'s own topic chip row and the parent panel are inside but hidden by the frame', !!d.querySelector('.kd-bolo .bl-chips[aria-label="Kya bolna hai"]') && d.querySelector('#kdSty').textContent.includes('.bl-chips[aria-label="Kya bolna hai"]') && d.querySelector('#kdSty').textContent.includes('#blPar'));
  t('the last topic is stored under this page\'s own key only', kid.w.localStorage.getItem('orbit_kiddev_v1') === 'alpha' && kid.w.localStorage.getItem('orbit_kidrole_v1_kd1') === null);
  t('A se Z: bottom bar has the A\u2013Z Saath me bolo and Bolo, Bolo is the pressed one', [...d.querySelectorAll('#kdBot .btn')].map(b => b.textContent).join() === 'A\u2013Z \u09b8\u09be\u09a5\u09c7 \u09ac\u09b2\u09cb,Bolo' && d.querySelectorAll('#kdBot .btn[aria-pressed=true]').length === 1 && d.querySelector('#kdBot .btn[aria-pressed=true]').textContent === 'Bolo');
  kid.click('#kdBot .btn[aria-pressed=false]'); await tick(60);
  t('the bottom bar switches to the real A\u2013Z Saath me bolo (one more tap) and back', act() === 'A\u2013Z \u09b8\u09be\u09a5\u09c7 \u09ac\u09b2\u09cb' && txt(d, '#kdTaps') === '2 taps' && d.querySelector('#kdBot .btn[aria-pressed=true]').textContent !== 'Bolo');
  kid.click('#kdBot .btn[aria-pressed=false]'); await tick(60);
  t('...back to Bolo', act() === 'A se Z');
  kid.click('[data-act=kdhome]'); await tick(40);
  t('the arrow goes back to the tiles and stops Bolo', d.querySelectorAll('.kd-g .kd-t').length === 6 && leaves >= 1);
  kid.click('.kd-t[data-v=table]'); await tick(60);
  t('Table: the real Table topic with its table-number chips', act() === 'Table 2' && !!d.querySelector('.kd-bolo .bl-chips[aria-label="Kiska table?"]') && d.querySelectorAll('#kdBot .btn').length === 1 && txt(d, '#kdBot .btn') === 'Kuch aur');
  kid.click('.kd-bolo [data-bl=table][data-v="5"]'); await tick(60);
  t('Bolo\'s own buttons work inside the frame: table 5, and the tap is counted', act() === 'Table 5' && /5/.test(txt(d, '.kd-bolo .bl-chips[aria-label="Kiska table?"] [aria-pressed=true]')));
  kid.click('[data-act=kdhome]'); kid.click('.kd-t[data-v=poem]'); await tick(60);
  t('Poem: the real Poem topic with its poem chips', act() === 'Poem' && !!d.querySelector('.kd-bolo .bl-chips[aria-label="Kaun si poem?"]'));
  kid.click('[data-act=kdhome]'); await tick(40);
  t('Shuru karo now resumes Poem and the Poem tile is marked', /Poem/.test(txt(d, '#kdBot .btn')) && d.querySelector('.kd-t[data-v=poem]').getAttribute('aria-current') === 'true' && d.querySelectorAll('.kd-t[aria-current=true]').length === 1);
  kid.click('.kd-t[data-v=byanjan]'); await tick(60);
  t('byanjan: the real topic, two pills (letters, ka-kal), bottom bar Saath me bolo + Bolo', act() === '\u09ac\u09cd\u09af\u099e\u09cd\u099c\u09a8' && d.querySelectorAll('.kd-pills button').length === 2 && [...d.querySelectorAll('#kdBot .btn')].map(b => b.textContent).join() === '\u09b8\u09be\u09a5\u09c7 \u09ac\u09b2\u09cb,Bolo');
  kid.click('.kd-pills button[data-v=asvyanjan]'); await tick(60);
  t('the second pill opens the real ka-kal topic', act() === '\u0995 \u2013 \u0995\u09b2' && d.querySelector('.kd-pills button[data-v=asvyanjan]').getAttribute('aria-pressed') === 'true');
  kid.click('#kdBot .btn[aria-pressed=false]'); await tick(60);
  t('the bottom bar opens the real Saath me bolo', act() === '\u09b8\u09be\u09a5\u09c7 \u09ac\u09b2\u09cb');
  kid.click('#kdBot .btn[aria-pressed=false]'); await tick(60);
  t('Bolo brings back the pill that was chosen (ka-kal)', act() === '\u0995 \u2013 \u0995\u09b2');
  kid.click('[data-act=kdhome]'); kid.click('.kd-t[data-v=swar]'); await tick(60);
  t('swar: the real Swar-borno topic, bottom bar Swar saath me bolo + Bolo', act() === '\u09b8\u09cd\u09ac\u09f0-\u09ac\u09f0\u09cd\u09a3' && [...d.querySelectorAll('#kdBot .btn')].map(b => b.textContent).join() === '\u09b8\u09cd\u09ac\u09f0 \u09b8\u09be\u09a5\u09c7 \u09ac\u09b2\u09cb,Bolo');
  kid.click('#kdBot .btn[aria-pressed=false]'); await tick(60);
  t('...and it opens the real Swar saath me bolo', act() === '\u09b8\u09cd\u09ac\u09f0 \u09b8\u09be\u09a5\u09c7 \u09ac\u09b2\u09cb');

  // ---- Games: 6 tiles, each opens the real game ----
  kid.click('[data-act=kdhome]'); kid.click('.kd-t[data-v=games]'); await tick(60);
  t('Games: its own 6 tiles (ABC Games, ABC Levels, 123 Games, 123 Levels, 123 Ginti, Suno Game) and one bottom button', [...d.querySelectorAll('[data-act=kdgame]')].map(b => b.dataset.v).join() === 'abc,abclv,numg,numlv,numct,suno' && d.querySelectorAll('#kdBot .btn').length === 1 && txt(d, '#kdBot .btn') === 'Kuch aur');
  const NAMES = { abc: 'ABC Games', abclv: 'ABC Levels', numg: '123 Games', numlv: '123 Levels', numct: '123 Ginti', suno: 'Suno Game' };
  const MOD = { abc: 'ABC', abclv: 'ABCLV', numg: 'NUMG', numlv: 'NUMLV', numct: 'NUMCT', suno: 'SUNO' };
  let allOpen = true, mounted = true;
  for (const id of Object.keys(NAMES)) {
    let m = 0; const M = kid.w[MOD[id]]; const real = M.mount; M.mount = function () { m++; return real.apply(this, arguments); };
    kid.click('[data-act=kdgame][data-v=' + id + ']'); await tick(80);
    if (!(act() === NAMES[id] && txt(d, '.kd-top b') === NAMES[id] && d.querySelector('.kd-bolo') && d.querySelector('.kd-bolo').children.length > 0 && txt(d, '#kdBot .btn') === 'Games')) { allOpen = false; console.log('  game not open:', id, act(), txt(d, '.kd-top b')); }
    if (m < 1) { mounted = false; console.log('  game not mounted:', id); }
    M.mount = real;
    kid.click('.kd-top [data-act=kdgames]'); await tick(50);
    if (d.querySelectorAll('[data-act=kdgame]').length !== 6) allOpen = false;
  }
  t('every one of the 6 games opens the REAL game inside the frame (title, content, back to the list)', allOpen);
  t('index.html\'s mount() of each game runs for it (the game is live, not only drawn)', mounted);
  const lv = leaves; kid.click('.kd-top [data-act=kdhome]'); await tick(40);
  t('going home from Games stops the game / Bolo', leaves > lv && d.querySelectorAll('.kd-g .kd-t').length === 6);

  // ---- developer panel ----
  const n = txt(d, '#kdTaps');
  kid.click('#kdTool'); await tick(40);
  t('the tool button opens the panel with size, dvh and fit rows; its buttons are not child taps', !!d.querySelector('#kdPn') && /\d+ x \d+ px/.test(txt(d, '#kdSize')) && txt(d, '#kdDvh').length > 3 && txt(d, '#kdFit').length > 3 && txt(d, '#kdTaps') === n);
  kid.click('#kdPn [data-act=kdreset]'); await tick(30);
  t('"Tap 0 karo" sets the counter to 0', txt(d, '#kdTaps') === '0 taps');
  kid.click('#kdPn [data-act=kdpanel]'); await tick(30);
  t('"Band karo" closes the panel and the tiles are back', !d.querySelector('#kdPn') && d.querySelectorAll('.kd-g .kd-t').length === 6 && txt(d, '#kdTaps') === '0 taps');
  t('the tool button shows green or red for "fits on one screen"', ['0', '1'].includes(d.querySelector('#kdTool').getAttribute('data-ok')));

  // ---- leaving ----
  kid.click('#kdTool'); kid.click('#kdPn [data-act=kiddevback]'); await tick(60);
  t('"Role screen par jao" in the panel returns to the role screen', !!d.querySelector('[data-act=kidrole][data-v=kid]') && !d.querySelector('#kd'));
  kid.click('[data-act=kiddev]'); await tick(40);
  t('opening it again starts on the tiles', d.querySelectorAll('.kd-g .kd-t').length === 6 && !d.querySelector('#kdPn'));
  kid.click('.kd-top [data-act=kiddevback]'); await tick(60);
  t('the arrow on the home screen returns to the role screen', !!d.querySelector('[data-act=kidrole][data-v=parent]') && !d.querySelector('#kd'));

  db.course.kd3 = { kid: true };   // a phone that already chose Kid mode
  const first = await boot(db, 'kd3');
  t('Kid mode already chosen: the role screen is shown first', !!first.d.querySelector('[data-act=kiddev]'));
  first.click('[data-act=kiddev]'); await tick(60);
  t('the experiment page opens there too', !!first.d.querySelector('#kd'));
  const again = await boot(db, 'kd3');
  t('a reload shows the role screen, not the experiment page', !!again.d.querySelector('[data-act=kidrole][data-v=kid]') && !again.d.querySelector('#kd') && again.w.localStorage.getItem('orbit_kidrole_v1_kd3') === null);

  kid = await boot(db, 'kd2'); kid.click('[data-act=kidmode]'); kid.click('[data-act=kidrole][data-v=kid]'); await tick(100);
  t('"Main bachcha hoon" still opens Bolo and is remembered', !!kid.d.querySelector('.bl-chips') && kid.w.localStorage.getItem('orbit_kidrole_v1_kd2') === 'kid' && !kid.d.querySelector('#kd'));

  // wiring + safety
  const idx = read('public/index.html'), sw = read('public/sw.js'), src = read('public/kiddev.js');
  t('index.html loads kiddev.js once, right after kidlink.js', (idx.match(/<script src="\/kiddev\.js"><\/script>/g) || []).length === 1 && idx.indexOf('<script src="/kidlink.js"></script>') > 0 && idx.indexOf('<script src="/kidlink.js"></script>') < idx.indexOf('<script src="/kiddev.js"></script>'));
  t('the service worker keeps kiddev.js for offline use', sw.includes("'/kiddev.js'"));
  t('the dev page never uses the network, sessionStorage, innerHTML or eval', !/sessionStorage|fetch\(|XMLHttpRequest|innerHTML|eval\(/.test(src));
  t('the only storage key is orbit_kiddev_v1 (the last topic)', (src.match(/localStorage\.(get|set|remove)Item\(/g) || []).length === 2 && /KEY = 'orbit_kiddev_v1'/.test(src) && !/orbit_kidrole/.test(src));
  t('the dev page only calls Bolo through its public API (BOLO.viewHTML / leave) and Bolo\'s own topic chips: no other module is called', !/KIDLINK|SAATH\.|SWAR\.|ABC\.|NUMG\.|SUNO\.|BOLOREC/.test(src.replace(/^[\s\S]*?\*\/\n/, '')) && /BOLO\.viewHTML/.test(src) && /BOLO\.leave/.test(src));
  t('index.html: the dev page counts as the Bolo view so Bolo and the games work in it', /if\(needCourse&&KID_STEP===.dev.&&window\.KIDDEV\)VIEW=.bolo./.test(idx));
  // ---- the #dev switch: the button is hidden unless this phone opened /#dev once ----
  {
    const plain = await boot(newDb(), 'kd9', { dev: false });
    plain.click('[data-act=kidmode]'); await tick(60);
    t('without the dev switch the role screen has only the 3 normal buttons', !plain.d.querySelector('[data-act=kiddev]') && plain.d.querySelectorAll('[data-act=kidrole]').length === 3);
    const on = await boot(newDb(), 'kd10', { dev: false, hash: '#dev' });
    on.click('[data-act=kidmode]'); await tick(60);
    t('opening /#dev shows the button and remembers it on this phone', !!on.d.querySelector('[data-act=kiddev]') && on.w.localStorage.getItem('orbit_dev_v1') === '1');
    const off = await boot(newDb(), 'kd11', { dev: true, hash: '#devoff' });
    off.click('[data-act=kidmode]'); await tick(60);
    t('/#devoff hides it again and clears the switch', !off.d.querySelector('[data-act=kiddev]') && off.w.localStorage.getItem('orbit_dev_v1') === null);
  }
  console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
})();
