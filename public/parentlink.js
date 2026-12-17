/* parentlink.js - "My parent is my mentor" (server: parent-routes.js).
 * Student: a card at the bottom of the Mentor page makes a code, approves or removes the parent. After a yes, the app tells the server
 * once a minute that it is being used (only while it is on screen and was touched in the last 2 minutes), with the Mission blocks done.
 * Parent: Kid > I am parent > Not Kid: enter the code once; after that the dashboard opens by itself.
 */
(function (g) {
  'use strict';
  const d = g.document, BLOCKS = [['Esperto', 15], ['AI Test', 15], ['Mixed Activity', 30]], WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fresh = uid => ({ uid, parents: null, kids: null, code: '', exp: 0, typed: '', busy: false, err: '', msg: '', asked: 0, on: false, touched: Date.now() });
  let S = fresh('');
  const redraw = () => { try { if (typeof g.draw === 'function') g.draw(); } catch (e) {} };
  const key = () => 'orbit_parent_' + S.uid;
  const flag = v => { try { if (v === undefined) return localStorage.getItem(key()); localStorage.setItem(key(), v); } catch (e) {} return null; };
  const first = () => String((g.USER_NAME || '') || '').split(' ')[0];

  async function call(path, body) {
    const tok = g.CLOUD ? await g.CLOUD.token() : null;
    if (!tok) throw new Error('Please log in with Google first.');
    const r = await g.fetch((g.ORBIT_API || '') + '/api/parent/' + path, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify(body || {}) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || 'Could not reach the server. Please try again.');
    return j;
  }
  async function load(which) {
    const me = S; me.asked = Date.now();
    try {
      const j = await call(which);
      if (me !== S) return;
      if (which === 'report') { me.kids = j.children || []; if (me.kids.length && flag() === null) flag('1'); }
      else { me.parents = j.parents || []; if (me.parents.some(p => p.ok)) { flag2(); ping(); } }
      me.err = '';
    } catch (e) { if (me !== S) return; me.err = e.message; }
    redraw();
  }
  const flag2 = () => { try { localStorage.setItem('orbit_parentlinked_' + S.uid, '1'); } catch (e) {} };
  const stale = () => Date.now() - S.asked > 20000;

  // ---- the student's activity ----
  const missionLog = () => { try { return JSON.parse(localStorage.getItem('orbit.mission.log.' + S.uid) || '{}') || {}; } catch (e) { return {}; } };
  const linked = () => { try { return localStorage.getItem('orbit_parentlinked_' + S.uid) === '1'; } catch (e) { return false; } };
  // A lesson that needs no touching also counts: a video or audio that is playing, or the Esperto tutor (an iframe, its touches are not seen here).
  const busyLearning = () => Array.from(d.querySelectorAll('video, audio')).some(m => !m.paused && !m.ended) || !!d.querySelector('iframe[src="/esperto.html"]');
  async function ping() {
    if (!S.uid || d.visibilityState === 'hidden' || (Date.now() - S.touched > 120000 && !busyLearning())) return;
    try { const j = await call('ping', { log: missionLog() }); S.on = !!j.on; if (j.on) flag2(); else try { localStorage.removeItem('orbit_parentlinked_' + S.uid); } catch (e) {} } catch (e) {}
  }
  ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(n => d.addEventListener(n, () => { S.touched = Date.now(); }, { passive: true, capture: true }));
  g.setInterval(() => { if (linked()) ping(); }, 60000);

  // ---- student's card (bottom of the Mentor page) ----
  function childHTML() {
    if (!S.uid) return '';
    if (S.parents === null ? stale() : (S.parents.some(p => !p.ok) || S.code) && stale()) load('status');
    const ps = S.parents || [], live = S.code && S.exp > Date.now();
    return `<div class="card" style="margin-top:20px"><h2 class="sec" style="margin:0 0 6px">Parent</h2>
      <p class="mut" style="margin:0 0 10px">Your parent can see whether you were online yesterday, how long you studied and whether you finished your Mission. The code is needed only once.</p>
      ${ps.map(p => `<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0"><span style="flex:1">${esc(p.name)} <span class="mut">${p.ok ? '(connected)' : 'wants to connect'}</span></span>${p.ok ? '' : `<button class="chip" data-pl="yes" data-id="${esc(p.id)}">Approve</button>`}<button class="chip" data-pl="drop" data-id="${esc(p.id)}">Remove</button></div>`).join('')}
      ${live ? `<p class="mut" style="margin:6px 0 0">On your parent's phone: Kid &gt; I am parent &gt; Not Kid, then this code (valid for 15 minutes)</p><p style="margin:4px 0 10px;font-size:30px;font-weight:800;letter-spacing:4px">${esc(S.code)}</p><button class="chip" data-pl="check">Refresh</button>` : `<button class="btn" data-pl="code" ${S.busy ? 'disabled' : ''}>My parent is my mentor</button>`}
      ${S.err ? `<p class="err" role="alert">${esc(S.err)}</p>` : ''}</div>`;
  }

  // ---- parent's screens ----
  const box = 'background:var(--card);border:1px solid var(--ln);border-radius:16px;padding:16px;margin-top:14px';
  const dur = m => m >= 60 ? Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + (m % 60) + ' min' : '') : m + ' min';
  const clock = ms => new Date(ms).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' });
  const weekday = day => WD[new Date(day + 'T00:00:00Z').getUTCDay()];
  function kidHTML(k) {
    const head = `<div style="display:flex;align-items:center;gap:12px;margin-top:18px"><h1 style="flex:1;margin:0;font-size:24px">${esc(k.name)}</h1>`;
    const drop = `<button class="chip" data-pl="leave" data-id="${esc(k.id)}" style="margin-top:14px">Remove ${esc(k.name)}</button>`;
    if (!k.ok) return head + `</div><div style="${box}">Open the Mentor page on your child's phone and tap <b>Approve</b>.</div>` + drop;
    const y = k.days[k.days.length - 1], max = Math.max(60, ...k.days.map(x => x.mins || 0));
    const bars = k.days.map((x, i) => { const last = i === k.days.length - 1; return `<div style="display:flex;flex-direction:column;justify-content:flex-end;gap:4px;${last ? 'font-weight:700' : ''}"><div>${x.known ? x.mins : '–'}</div><div style="height:${x.known ? Math.max(3, Math.round((x.mins / max) * 100)) : 0}px;border-radius:6px;background:${last ? '#4ade80' : 'var(--ln)'}"></div><div class="${last ? '' : 'mut'}" style="margin:0">${last ? 'Yest.' : weekday(x.day)}</div></div>`; }).join('');
    const top = !y.known ? head + `</div><div style="${box}">There is no data for yesterday because you connected today. It will show from tomorrow.</div>`
      : head + `<span style="border-radius:99px;padding:6px 12px;font-size:13px;font-weight:600;${y.online ? 'background:#12301f;color:#6ee7a0' : 'border:1px solid var(--ln)'}">${y.online ? 'Online yesterday' : 'Not online yesterday'}</span></div>
      <div style="${box}"><div class="mut" style="margin:0">Studied yesterday</div><div style="font-size:36px;font-weight:800">${dur(y.mins)}</div>${y.last ? `<div class="mut" style="margin:0;font-size:13px">Last online yesterday: ${esc(clock(y.last))}</div>` : ''}</div>
      <div style="${box}"><div style="display:flex;justify-content:space-between;gap:8px"><b>Yesterday's Mission</b><b>${y.blocks >= 3 ? 'Completed' : 'Not completed'} · ${y.blocks}/3</b></div>${BLOCKS.map(([n, m], i) => `<div style="display:flex;gap:10px;margin-top:10px"><span aria-label="${i < y.blocks ? 'Done' : 'Not done'}" style="color:${i < y.blocks ? '#4ade80' : 'var(--mut)'}">${i < y.blocks ? '✔' : '○'}</span><span style="flex:1">${n}</span><span class="mut" style="margin:0">${m} min</span></div>`).join('')}</div>`;
    return top + `<div style="${box}"><div style="display:flex;justify-content:space-between"><b>Last 7 days</b><span class="mut" style="margin:0;font-size:13px">minutes</span></div><div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:8px;height:150px;text-align:center;font-size:12px;margin-top:10px">${bars}</div></div>` + drop;
  }
  const joinForm = () => `<div style="${box}"><label for="plCode" class="mut">Code from your child's phone (Mentor page &gt; My parent is my mentor)</label>
    <input id="plCode" value="${esc(S.typed)}" maxlength="7" autocomplete="off" autocapitalize="characters" style="width:100%;box-sizing:border-box;padding:12px;margin-top:8px;border:1px solid var(--ln);border-radius:10px;background:var(--bg);color:var(--tx);font:inherit;font-size:20px;letter-spacing:3px;text-transform:uppercase">
    <button class="btn" data-pl="join" ${S.busy ? 'disabled' : ''}>Connect</button></div>`;
  function parentHTML() {
    if (S.kids === null) { if (stale()) load('report'); } else if (stale() && S.kids.some(k => !k.ok)) load('report');
    const err = S.err ? `<p class="err" role="alert">${esc(S.err)}</p>` : '', back = '<p style="margin-top:22px"><button class="chip" data-pl="exit">← Course screen</button></p>';
    if (S.kids === null) return (S.err ? err + '<button class="btn" data-pl="reload">Try again</button>' : '<p class="mut" style="margin-top:24px">Loading…</p>') + back;
    return S.kids.map(kidHTML).join('') + (S.kids.length ? `<button class="btn" data-pl="reload" style="width:100%">Refresh</button><details><summary class="mut">Add another child</summary>${joinForm()}</details>` : '<h1 style="font-size:26px;margin-top:16px">Parent</h1>' + joinForm()) + err + back;
  }

  d.addEventListener('input', e => { if (e.target && e.target.id === 'plCode') S.typed = e.target.value; });
  d.addEventListener('click', async e => {
    const b = e.target && e.target.closest ? e.target.closest('[data-pl]') : null; if (!b || b.disabled || S.busy) return;
    const a = b.dataset.pl, id = b.dataset.id, me = S;
    if (a === 'exit') { flag('0'); if (g.onParentExit) g.onParentExit(); return; }
    if (a === 'reload') { load('report'); return; }
    if (a === 'check') { load('status'); return; }
    if (a === 'yes' && !g.confirm('Is this your parent? They will be able to see your study activity.')) return;
    if ((a === 'drop' || a === 'leave') && !g.confirm('Remove this connection? You will need a new code to connect again.')) return;
    me.busy = true; me.err = ''; redraw();
    try {
      if (a === 'code') { const j = await call('code', { name: first() }); me.code = j.code; me.exp = Date.now() + 15 * 60000; }
      else if (a === 'join') { await call('join', { code: me.typed, name: first() }); me.typed = ''; flag('1'); }
      else if (a === 'yes') { await call('approve', { parent: id }); me.code = ''; }
      else if (a === 'drop') await call('remove', { parent: id });
      else if (a === 'leave') await call('remove', { child: id });
      me.busy = false;
      await load(a === 'join' || a === 'leave' ? 'report' : 'status');
    } catch (x) { me.busy = false; me.err = x.message; redraw(); }
  });
  d.addEventListener('visibilitychange', () => { if (d.visibilityState !== 'hidden') { S.touched = Date.now(); if (linked()) ping(); } });

  g.PARENTLINK = {
    childHTML, parentHTML,
    // true: this account is a parent's and should open on the dashboard. A new phone asks the server once.
    isHome() { if (!S.uid) return false; const f = flag(); if (f === null && S.kids === null && stale()) load('report'); return f === '1'; },
    enter() { flag('1'); S.asked = 0; },
    setUser(u) { const uid = u && u.uid ? u.uid : ''; if (uid === S.uid) return; S = fresh(uid); g.USER_NAME = (u && u.name) || ''; if (uid) g.setTimeout(ping, 3000); },   // asked once per login, so a new phone starts counting too
    _ping: ping, _state: () => S
  };
})(window);
