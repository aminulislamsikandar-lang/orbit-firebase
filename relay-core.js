'use strict';
// relay-core.js - lets the STUDENT'S PHONE make the Gemini call instead of the Render server.
// Why: Google refuses Gemini calls that come from some data-centre IPs ("User location is not supported"). A phone on a home/mobile network is fine.
// How: while the app has a request open for a student with a parent key, it long-polls /api/relay/next. When server.js gemini() needs Google,
// it calls relay.call(uid, job): the job goes to that phone, the phone calls Google with the parent key, and posts the answer to /api/relay/result.
// If no phone is polling (old app, no internet), call() returns null and the server calls Google itself, exactly as before.
// Everything is in memory (one Render instance): nothing is stored, nothing is logged.
const crypto = require('crypto');

function createRelay(opts = {}) {
  const POLL_MS = opts.pollMs || 20000;        // how long one /next waits for a job
  const PRESENCE_MS = opts.presenceMs || 3000; // how long call() waits for a phone to start polling
  const queues = new Map();   // uid -> [job]
  const waiters = new Map();  // uid -> [{ resolve, timer }]
  const pending = new Map();  // job id -> { uid, resolve, timer }
  const lastPoll = new Map(); // uid -> ms of the last poll
  const arr = (m, k) => { let a = m.get(k); if (!a) m.set(k, a = []); return a; };

  const hasPoller = uid => (waiters.get(uid) || []).length > 0 || Date.now() - (lastPoll.get(uid) || 0) < POLL_MS + 2000;

  function deliver(uid) {
    const q = queues.get(uid), w = waiters.get(uid);
    while (q && q.length && w && w.length) {
      const waiter = w.shift(); clearTimeout(waiter.timer);
      waiter.resolve(q.shift());
    }
  }

  // The phone asks for work. Resolves with a job, or null after POLL_MS (the phone then asks again).
  function next(uid, onClose) {
    lastPoll.set(uid, Date.now());
    return new Promise(resolve => {
      const w = arr(waiters, uid);
      const waiter = { resolve };
      waiter.timer = setTimeout(() => { const i = w.indexOf(waiter); if (i >= 0) w.splice(i, 1); lastPoll.set(uid, Date.now()); resolve(null); }, POLL_MS);
      w.push(waiter);
      if (onClose) onClose(() => { const i = w.indexOf(waiter); if (i >= 0) { w.splice(i, 1); clearTimeout(waiter.timer); resolve(null); } });
      deliver(uid);
    });
  }

  // The phone sends back what Google answered.
  function result(uid, id, status, text) {
    const p = pending.get(id);
    if (!p || p.uid !== uid) return false;     // unknown id, or somebody else's job
    clearTimeout(p.timer); pending.delete(id);
    p.resolve({ status: Number(status) || 0, text: String(text || '') });
    return true;
  }

  // Server side: hand a Gemini request to the student's phone. Resolves { status, j } or null (= call Google yourself).
  async function call(uid, job, timeoutMs) {
    if (!uid) return null;
    const t0 = Date.now();
    while (!hasPoller(uid) && Date.now() - t0 < PRESENCE_MS) await new Promise(ok => setTimeout(ok, 150));
    if (!hasPoller(uid)) return null;
    const id = crypto.randomBytes(12).toString('hex');
    const left = Math.max(1000, timeoutMs - (Date.now() - t0));
    const out = await new Promise(resolve => {
      const timer = setTimeout(() => { pending.delete(id); resolve(null); }, left);
      pending.set(id, { uid, resolve, timer });
      arr(queues, uid).push({ id, ...job });
      deliver(uid);
    });
    if (!out || !out.status) return null;      // timeout or the phone had no internet: fall back to a direct call
    let j = {}; try { j = JSON.parse(out.text); } catch (e) { /* not JSON: leave empty */ }
    return { status: out.status, j };
  }

  const prune = () => { const now = Date.now(); for (const [u, t] of lastPoll) if (now - t > 600000) { lastPoll.delete(u); queues.delete(u); waiters.delete(u); } };
  return { next, result, call, prune, _state: () => ({ queues, waiters, pending }) };
}

module.exports = { createRelay };
