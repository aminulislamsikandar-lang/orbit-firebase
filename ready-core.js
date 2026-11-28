// ready-core.js - "Ready answer": the AI answer of a textbook question is kept in Firestore readyAnswers/<question id>,
// so the next student sees it at once (3-dot menu > Ready answer) without calling the AI again.
// Only the server (Admin SDK) reads and writes it. Nothing about the student who asked is stored: only { qid, text, sig, at }.
// `sig` is a short fingerprint of the question text; if the question is edited later, the old answer is no longer shown.
// Without a service account (db = null) the answers are kept in memory only, until Render restarts.
// Admin share: the admin can also share one answer with its extras (Mnemonic, Analogy, ...) as { qid, text, sig, at, shared: true, extras: { kind: text } }.
// A shared doc is never replaced by a student's "Dobara banao" (only the admin's Share / Share hatao changes it).
const COLL = 'readyAnswers', MAX_TEXT = 8000, MAX_IDS = 150, MAX_MEM = 4000, NONE_MS = 60000, MAX_KINDS = 12, MAX_EXTRA = 4000, KIND_RE = /^[a-z][a-z0-9_-]{0,29}$/;

const okId = id => typeof id === 'string' && /^[A-Za-z0-9][A-Za-z0-9._:-]{0,99}$/.test(id);
const cleanText = t => (typeof t === 'string' ? t.replace(/\r\n/g, '\n').trim() : '').slice(0, MAX_TEXT);
const toDoc = (id, text, sig, now) => ({ qid: id, text: cleanText(text), sig: String(sig || ''), at: now });
// extras: { kind: text }. Only known kinds (when `allowed` is given), text of 10..MAX_EXTRA characters, at most MAX_KINDS kinds. Anything else is dropped.
function cleanExtras(x, allowed) {
  const out = {};
  if (!x || typeof x !== 'object' || Array.isArray(x)) return out;
  for (const k of Object.keys(x).slice(0, 40)) {
    if (Object.keys(out).length >= MAX_KINDS) break;
    if (!KIND_RE.test(k) || (Array.isArray(allowed) && !allowed.includes(k))) continue;
    const t = cleanText(x[k]).slice(0, MAX_EXTRA);
    if (t.length >= 10) out[k] = t;
  }
  return out;
}
const toSharedDoc = (id, text, extras, sig, now) => ({ ...toDoc(id, text, sig, now), shared: true, extras: cleanExtras(extras) });
// A stored doc is usable only when it has text and (if the question has a fingerprint) the same fingerprint.
const usable = (d, sig) => !!d && typeof d.text === 'string' && d.text.length > 0 && (!sig || !d.sig || d.sig === sig);

function createStore({ db = null, now = Date.now, log = () => {} } = {}) {
  const mem = new Map();    // id -> { text, sig }
  const none = new Map();   // id -> time until which "no answer in Firestore" is trusted
  // d (optional) is the stored doc: a shared one keeps its flag and extras in memory too.
  const remember = (id, text, sig, d) => {
    if (mem.size >= MAX_MEM) mem.clear();
    const shared = !!(d && d.shared === true);
    mem.set(id, { text, sig: String(sig || ''), shared, extras: shared ? cleanExtras(d.extras) : {} }); none.delete(id);
  };
  const inMem = (id, sig) => { const m = mem.get(id); return m && (!sig || !m.sig || m.sig === sig) ? m.text : ''; };
  const skip = id => (none.get(id) || 0) > now();

  // { text, extras, shared } or null. Same memory / "none" rules as get().
  async function getFull(id, sig) {
    if (!okId(id)) return null;
    const m = mem.get(id);
    if (m && m.text && (!sig || !m.sig || m.sig === sig)) return { text: m.text, extras: m.extras || {}, shared: !!m.shared };
    if (!db || skip(id)) return null;
    try {
      const snap = await db.collection(COLL).doc(id).get();
      const d = snap.exists ? snap.data() : null;
      if (usable(d, sig)) { remember(id, d.text, d.sig, d); const r = mem.get(id); return { text: r.text, extras: r.extras, shared: r.shared }; }
    } catch (e) { log('[ready] read failed: ' + e.message); return null; }
    none.set(id, now() + NONE_MS);
    return null;
  }
  async function get(id, sig) { const f = await getFull(id, sig); return f ? f.text : ''; }

  // items: [{ id, sig }]. Returns the ids that have a ready answer. One Firestore call for all that are not in memory.
  async function list(items) {
    const seen = new Set(), want = [];
    for (const it of Array.isArray(items) ? items : []) {
      if (!it || !okId(it.id) || seen.has(it.id)) continue;
      seen.add(it.id); want.push(it);
      if (want.length >= MAX_IDS) break;
    }
    const ready = new Set(), ask = [];
    for (const it of want) { if (inMem(it.id, it.sig)) ready.add(it.id); else if (db && !skip(it.id)) ask.push(it); }
    if (ask.length) {
      try {
        const snaps = await db.getAll(...ask.map(it => db.collection(COLL).doc(it.id)));
        const byId = new Map(ask.map(it => [it.id, it]));
        for (const s of snaps) {
          const it = byId.get(s.id), d = s.exists ? s.data() : null;
          if (it && usable(d, it.sig)) { remember(it.id, d.text, d.sig, d); ready.add(it.id); }
          else if (it) none.set(it.id, now() + NONE_MS);
        }
      } catch (e) { log('[ready] list failed: ' + e.message); }
    }
    return want.filter(it => ready.has(it.id)).map(it => it.id);
  }

  // Keeps the newest answer (a student who presses "Dobara banao" replaces it for everybody), EXCEPT an answer the admin shared:
  // that stays until the admin shares again or removes it (or the question text changes, then it is obsolete anyway). Never throws.
  async function save(id, text, sig) {
    if (!okId(id)) return false;
    const doc = toDoc(id, text, sig, now());
    if (!doc.text) return false;
    const same = x => !!x && x.shared === true && (!doc.sig || !x.sig || x.sig === doc.sig);
    const m = mem.get(id);
    if (same(m)) return false;
    if (!db) { remember(id, doc.text, doc.sig); return true; }
    try {
      const snap = await db.collection(COLL).doc(id).get();
      const old = snap.exists ? snap.data() : null;
      if (same(old)) { remember(id, old.text, old.sig, old); return false; }
      remember(id, doc.text, doc.sig);
      await db.collection(COLL).doc(id).set(doc); return true;
    } catch (e) { remember(id, doc.text, doc.sig); log('[ready] save failed: ' + e.message); return false; }
  }

  // Admin: share this answer with its extras. Replaces whatever is stored. Never throws.
  async function share(id, text, extras, sig) {
    if (!okId(id)) return false;
    const doc = toSharedDoc(id, text, extras, sig, now());
    if (!doc.text) return false;
    remember(id, doc.text, doc.sig, doc);
    if (!db) return true;
    try { await db.collection(COLL).doc(id).set(doc); return true; }
    catch (e) { log('[ready] share failed: ' + e.message); return false; }
  }

  // Admin: stop sharing. The plain answer stays (as an ordinary ready answer), the extras go. Returns false when nothing was shared.
  async function unshare(id) {
    if (!okId(id)) return false;
    const f = await getFull(id, '');
    if (!f || !f.shared) return false;
    const sig = (mem.get(id) || {}).sig || '', doc = toDoc(id, f.text, sig, now());
    remember(id, doc.text, doc.sig);
    if (!db) return true;
    try { await db.collection(COLL).doc(id).set(doc); return true; }
    catch (e) { log('[ready] unshare failed: ' + e.message); return false; }
  }

  return { get, getFull, list, save, share, unshare, _mem: mem, _none: none };
}

module.exports = { COLL, MAX_TEXT, MAX_IDS, MAX_KINDS, MAX_EXTRA, okId, cleanText, cleanExtras, toDoc, toSharedDoc, usable, createStore };
