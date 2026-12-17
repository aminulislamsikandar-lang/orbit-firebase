'use strict';
// "My parent is my mentor": a student links a parent once with a code, the parent sees yesterday and the 7 days up to yesterday.
// make({ db, now }) returns plain async handlers (req) => ({ status, body }) with req = { uid, body }; server.js turns them into Express routes.
// Collections (closed to the browser: firestore.rules has no rule for them):
//   parentCodes/{code}       { childUid, exp }            one-time code, 15 minutes. The LINK it makes never expires.
//   parentChildren/{childUid}{ name, parents: { uid: { name, ok, since } }, days: { 'YYYY-MM-DD': { secs, last, blocks } } }
//   parentAccounts/{uid}     { children: [childUid] }
// Nothing is recorded about a student until that student has said yes to at least one parent.
const C = require('./study-core');

const KEEP_DAYS = 9, MAX_GAP = 90000, STEP = 60000, DAY = 86400000;
const dayAt = (ms, back) => C.istNow(ms - back * DAY).day;
const okId = v => typeof v === 'string' && /^[A-Za-z0-9_-]{1,128}$/.test(v);
const cleanName = v => String(v || '').replace(/[<>\u0000-\u001f]/g, '').trim().slice(0, 40);

function make({ db, now }) {
  now = now || Date.now;
  const err = (status, error) => ({ status, body: { error } }), ok = body => ({ status: 200, body });
  const NODB = err(503, 'Parent link is off: FIREBASE_SERVICE_ACCOUNT is not set on the server.');
  const codes = () => db.collection('parentCodes'), kids = () => db.collection('parentChildren'), accounts = () => db.collection('parentAccounts');
  function limiter(max, ms) {
    const m = new Map();
    const recent = k => (m.get(k) || []).filter(x => now() - x < ms);
    return { full: k => recent(k).length >= max, take(k) { const a = recent(k); if (a.length >= max) return false; a.push(now()); if (m.size > 5000) m.clear(); m.set(k, a); return true; } };
  }
  const L = { code: limiter(10, 3600000), bad: limiter(8, 3600000) };
  const parentsOf = d => (d && d.parents) || {};
  const list = d => Object.entries(parentsOf(d)).map(([id, p]) => ({ id, name: p.name, ok: !!p.ok }));

  const h = {
    status: async r => {                       // student: who is linked to me
      if (!db) return NODB;
      const s = await kids().doc(r.uid).get();
      return ok({ parents: list(s.exists ? s.data() : null) });
    },
    code: async r => {                         // student: make a code
      if (!db) return NODB;
      if (!L.code.take(r.uid)) return err(429, 'Too many codes. Try again in an hour.');
      const ref = kids().doc(r.uid), name = cleanName(r.body && r.body.name) || 'Child';
      await db.runTransaction(async tx => { const s = await tx.get(ref); if (s.exists) tx.update(ref, { name }); else tx.set(ref, { name, parents: {}, days: {} }); });
      const old = await codes().where('childUid', '==', r.uid).get(); for (const d of old.docs) await d.ref.delete();
      for (let i = 0; i < 6; i++) {
        const code = C.newCode(), cr = codes().doc(code), ex = await cr.get();
        if (ex.exists && ex.data().exp > now()) continue;
        await cr.set({ childUid: r.uid, exp: now() + C.CODE_TTL_MS });
        return ok({ code, expiresAt: now() + C.CODE_TTL_MS });
      }
      return err(500, 'Could not make a code. Please try again.');
    },
    join: async r => {                         // parent: use the code; the student still has to say yes
      if (!db) return NODB;
      const code = C.normCode(r.body && r.body.code);
      if (L.bad.full(r.uid)) return err(429, 'Too many wrong codes. Try again in an hour.');
      const bad = () => { L.bad.take(r.uid); return err(404, 'Wrong or expired code. Make a new one on your child\'s phone.'); };
      if (!C.validCode(code)) return bad();
      const cs = await codes().doc(code).get();
      if (!cs.exists || cs.data().exp < now()) return bad();
      const child = cs.data().childUid;
      if (child === r.uid) return err(400, 'This is your own code. Enter it on your parent\'s phone.');
      let res;
      await db.runTransaction(async tx => {
        const kr = kids().doc(child), ar = accounts().doc(r.uid), ks = await tx.get(kr), as = await tx.get(ar);
        if (!ks.exists) { res = bad(); return; }
        const parents = { ...parentsOf(ks.data()) }, mine = as.exists ? (as.data().children || []) : [];
        if (!parents[r.uid] && Object.keys(parents).length >= 3) { res = err(400, '3 parents are already connected to this child.'); return; }
        if (!mine.includes(child) && mine.length >= 5) { res = err(400, 'You cannot add more than 5 children.'); return; }
        if (!parents[r.uid]) parents[r.uid] = { name: cleanName(r.body && r.body.name) || 'Parent', ok: false };
        tx.update(kr, { parents });
        const children = mine.includes(child) ? mine : [...mine, child];
        if (as.exists) tx.update(ar, { children }); else tx.set(ar, { children });
        tx.delete(codes().doc(code));
        res = ok({ name: ks.data().name, ok: !!parents[r.uid].ok });
      });
      return res;
    },
    approve: async r => {                      // student says yes
      if (!db) return NODB;
      const pid = String((r.body && r.body.parent) || ''); if (!okId(pid)) return err(400, 'Invalid parent id.');
      let res = err(404, 'This request no longer exists.');
      await db.runTransaction(async tx => {
        const kr = kids().doc(r.uid), ks = await tx.get(kr), parents = { ...parentsOf(ks.exists ? ks.data() : null) };
        if (!parents[pid]) return;
        if (!parents[pid].ok) parents[pid] = { ...parents[pid], ok: true, since: dayAt(now(), 0) };
        tx.update(kr, { parents }); res = ok({ ok: true });
      });
      return res;
    },
    remove: async r => {                       // either side ends the link: { parent } from the student, { child } from the parent
      if (!db) return NODB;
      const b = r.body || {}, asParent = !!b.child, other = String(b.child || b.parent || ''); if (!okId(other)) return err(400, 'Invalid id.');
      const child = asParent ? other : r.uid, parent = asParent ? r.uid : other;
      await db.runTransaction(async tx => {
        const kr = kids().doc(child), ar = accounts().doc(parent), ks = await tx.get(kr), as = await tx.get(ar);
        if (ks.exists) {
          const parents = { ...parentsOf(ks.data()) }; delete parents[parent];
          tx.update(kr, Object.values(parents).some(p => p.ok) ? { parents } : { parents, days: {} });   // nobody left: the history goes too
        }
        if (as.exists) tx.update(ar, { children: (as.data().children || []).filter(x => x !== child) });
      });
      return ok({ ok: true });
    },
    ping: async r => {                         // student: "the app is on my screen and I am using it", with the Mission blocks of the last days
      if (!db) return NODB;
      const ref = kids().doc(r.uid), t = now(), today = dayAt(t, 0), log = (r.body && r.body.log) || {};
      let on = false;
      await db.runTransaction(async tx => {
        const s = await tx.get(ref); if (!s.exists) return;
        const d = s.data(), since = Object.values(parentsOf(d)).filter(p => p.ok).map(p => p.since).sort()[0];
        if (!since) return;
        on = true;
        const days = {};
        for (let i = 0; i < KEEP_DAYS; i++) {
          const day = dayAt(t, i), old = (d.days || {})[day], n = day >= since ? Math.max(0, Math.min(3, Math.floor(+log[day]) || 0)) : 0;
          if (old || n) days[day] = { secs: 0, last: 0, blocks: 0, ...old, blocks: Math.max(n, (old && old.blocks) || 0) };
        }
        const cur = days[today] || { secs: 0, last: 0, blocks: 0 }, gap = cur.last ? t - cur.last : Infinity;
        days[today] = { ...cur, secs: cur.secs + (gap <= MAX_GAP ? Math.round(Math.min(gap, STEP) / 1000) : 0), last: t };
        tx.update(ref, { days });
      });
      return ok({ on });
    },
    report: async r => {                       // parent: yesterday and the 7 days that end yesterday (never today)
      if (!db) return NODB;
      const as = await accounts().doc(r.uid).get(), children = [];
      for (const id of (as.exists && as.data().children) || []) {
        const s = await kids().doc(id).get(), d = s.exists ? s.data() : null, me = parentsOf(d)[r.uid];
        if (!me) continue;
        if (!me.ok) { children.push({ id, name: d.name, ok: false }); continue; }
        const days = [];
        for (let i = 7; i >= 1; i--) {
          const day = dayAt(now(), i), x = (d.days || {})[day] || {};
          days.push(day < me.since ? { day, known: false } : { day, known: true, online: !!x.last, last: x.last || 0, mins: Math.round((x.secs || 0) / 60), blocks: x.blocks || 0 });
        }
        children.push({ id, name: d.name, ok: true, days });
      }
      return ok({ children });
    }
  };
  return h;
}
module.exports = { make };
