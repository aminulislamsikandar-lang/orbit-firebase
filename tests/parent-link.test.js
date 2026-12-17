// "My parent is my mentor": parent-routes.js against an in-memory Firestore. Run: node tests/parent-link.test.js
const memDb = require('./fixtures/mem-db');
let pass = 0, fail = 0;
const t = (n, ok) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + n); } };
(async () => {
  const db = memDb(); let clock = Date.parse('2026-12-15T10:00:00+05:30');
  const P = require('../parent-routes').make({ db, now: () => clock });
  const run = async (name, uid, body) => (await P[name]({ uid, body })).body;
  t('before any parent, activity is not recorded', (await run('ping', 'kid', {})).on === false && db.store.size === 0);
  const code = (await run('code', 'kid', { name: 'Rahim' })).code;
  t('the student gets a 6 letter code', /^[A-Z0-9]{6}$/.test(code));
  t('own code is refused', !!(await run('join', 'kid', { code })).error);
  t('parent joins', (await run('join', 'dad', { code, name: 'Abba' })).name === 'Rahim');
  t('a code works once', !!(await run('join', 'other', { code })).error);
  t('before the yes, the parent sees nothing', (await run('report', 'dad')).children[0].ok === false && (await run('ping', 'kid', {})).on === false);
  await run('approve', 'kid', { parent: 'dad' });
  for (let i = 0; i < 11; i++) { await run('ping', 'kid', { log: { '2026-12-15': 3 } }); clock += 60000; }
  clock += 3600000; await run('ping', 'kid', {});   // a long gap is not counted as study time
  let days = (await run('report', 'dad')).children[0].days;
  t('today is not in the report', days.length === 7 && days[6].day === '2026-12-14' && days[6].known === false);
  clock += 86400000; days = (await run('report', 'dad')).children[0].days;
  t('next day: yesterday shows online, 10 minutes and the mission', days[6].online === true && days[6].mins === 10 && days[6].blocks === 3);
  t('days before the link are unknown, not zero', days[5].known === false);
  clock += 40 * 86400000;
  t('the link stays after weeks, no new code needed', (await run('report', 'dad')).children[0].ok === true);
  t('a stranger sees no child', (await run('report', 'stranger')).children.length === 0);
  await run('remove', 'kid', { parent: 'dad' });
  t('removed: parent sees nothing and recording stops', (await run('report', 'dad')).children.length === 0 && (await run('ping', 'kid', {})).on === false);
  console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
