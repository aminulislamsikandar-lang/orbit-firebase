// public/mission.js - Mission page (replaces the Recall AI sidebar item): Mission Maker + three tabs, Day / Weekly / Monthly.
// index.html calls MISSION.viewHTML() for VIEW==='mission'. Settings live on this phone, per account (localStorage 'orbit.mission.<uid>').
// Weekly and Monthly are view-only lists of the coming Sunday and the month's last day.
(function () {
  const g = typeof window !== 'undefined' ? window : globalThis;
  const SUBJECTS = () => [['Science', 13], ['Maths', 14], ['Social Science', 20], ['English', 15], ['Assamese', 18]];   // [name, chapters]; swap this one function for the course's real chapter counts
  const BLOCKS = ['Esperto', 'AI Test', 'Mixed Activity'], BMIN = [15, 15, 30], NB = BLOCKS.length;   // a day is 60 minutes in 3 blocks
  const minsOf = n => BMIN.slice(0, Math.max(0, Math.min(NB, n))).reduce((a, b) => a + b, 0);
  const uid = () => (typeof USER !== 'undefined' && USER && USER.uid) || 'anon';
  const key = () => 'orbit.mission.' + uid();
  const p2 = n => String(n).padStart(2, '0');
  const iso = d => d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
  const d2 = t => new Date(t + 'T00:00:00');
  const addD = (t, k) => { const d = d2(t); d.setDate(d.getDate() + k); return iso(d); };
  const gap = (a, b) => Math.round((d2(a) - d2(b)) / 864e5);
  const dmy = t => t.slice(8) + '/' + t.slice(5, 7) + '/' + t.slice(0, 4);
  const fmtT = t => { const [h, m] = t.split(':').map(Number); return (h % 12 || 12) + ':' + p2(m) + (h < 12 ? ' AM' : ' PM'); };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const today = () => iso(new Date());
  const lockI = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-label="Locked"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>';
  const IC = {
    day: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/><circle cx="12" cy="15" r="1.4"/>',
    weekly: '<path d="M4 7h16M4 12h16M4 17h10M18 15l1.6 1.6L22 14"/>',
    monthly: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9h16M9 9v11M15 9v11M4 14.5h16"/>'
  };
  let tickDay = iso(new Date()), C = null, T = 'day', scr = 'app', bd = 0, bdDay = '', msg = '';
  function load() {
    if (C && C.uid === uid()) return;
    let sv = null; try { sv = JSON.parse(localStorage.getItem(key()) || 'null'); } catch (e) {}
    C = { uid: uid(), exam: '', sub: SUBJECTS().map(s => s[0]), time: '19:00', hours: 1, made: false, start: '' };
    if (sv && typeof sv === 'object') Object.assign(C, sv, { uid: uid() });
    scr = C.made ? 'app' : 'maker'; bd = 0; msg = '';
  }
  // Blocks done per day (0 to 3: Esperto 15, AI Test 15, Mixed Activity 30 minutes), kept on this phone per account. The Dashboard reads it; nothing else is stored.
  const lkey = () => 'orbit.mission.log.' + uid();
  const readLog = () => { try { const o = JSON.parse(localStorage.getItem(lkey()) || '{}'); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } };
  const writeLog = (day, n) => { try { const o = readLog(); o[day] = n; const k = Object.keys(o).sort().slice(-90); const r = {}; k.forEach(d => { r[d] = o[d]; }); localStorage.setItem(lkey(), JSON.stringify(r)); } catch (e) {} };
  const save = () => { try { localStorage.setItem(key(), JSON.stringify(C)); } catch (e) {} };
  const E = () => C.exam || addD(today(), 80);
  const open = () => !C.made || +today().slice(8) <= 3;   // the maker changes only on the 1st to 3rd of a month
  function plan() {
    const now = today(), subs = SUBJECTS(), q = [];
    C.sub.forEach(n => { const s = subs.find(x => x[0] === n); if (s) for (let i = 1; i <= s[1]; i++) q.push([n, i]); });
    const st = C.made ? C.start : addD(now, 1), d0 = Math.max(1, gap(E(), st) + 1), n = Math.max(1, q.length);
    const per = Math.max(1, Math.ceil(n / d0)), span = Math.max(1, Math.floor(d0 / n)), tot = span > 1 ? n * span : Math.ceil(n / per);
    return { st, tot, di: gap(now, st), d: Math.max(1, gap(E(), now)), ch: j => span > 1 ? [q[Math.min(n - 1, Math.floor(j / span))]] : q.slice(j * per, (j + 1) * per) };
  }
  const grp = (by, c) => { if (!c) return; let l = by.find(x => x[0] === c[0]); if (!l) by.push(l = [c[0], []]); if (!l[1].includes(c[1])) l[1].push(c[1]); };
  const rg = a => { a = [...a].sort((x, y) => x - y); const o = []; a.forEach(n => { const l = o[o.length - 1]; if (l && l[1] === n - 1) l[1] = n; else o.push([n, n]); }); return o.map(r => r[0] === r[1] ? r[0] : r[0] + '-' + r[1]).join(', '); };
  const lines = (by, r) => by.length ? by.map(l => `<div style="font-weight:600;margin-top:8px">${esc(l[0])}</div><div class="mut" style="margin:0">chapter: ${r ? rg(l[1]) : l[1].join(', ')}</div>`).join('') : '<div class="mut">Revision</div>';
  const range = (P, a, b) => { const by = []; for (let j = Math.max(0, a); j <= Math.min(b, P.tot - 1); j++) P.ch(j).forEach(c => grp(by, c)); return by; };
  // Countdown to tomorrow's Mission time (the Time set in Mission Maker, default 7:00 PM). Ticked every second by the interval below (textContent only).
  const leftMs = () => { const n = new Date(), [h, mi] = String((C && C.time) || '19:00').split(':').map(Number); return new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1, h || 0, mi || 0).getTime() - n.getTime(); };
  const fmtL = ms => { const s = Math.max(0, Math.floor(ms / 1000)); return p2(Math.floor(s / 3600)) + ':' + p2(Math.floor(s % 3600 / 60)) + ':' + p2(s % 60); };
  const timerP = () => `<p class="mut" style="margin:6px 0 0" aria-live="off">Khulne mein <b data-ms-timer>${fmtL(leftMs())}</b></p>`;
  const mcard = (title, date, by, r, lock, tm) => `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><b>${title}</b>${lock ? lockI : ''}</div><p class="mut" style="margin:2px 0 0">date: ${dmy(date)}</p>${lines(by, r)}${tm ? timerP() + `<div style="margin-top:10px">${BLOCKS.map((b, i) => `<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid var(--ln)"><span class="mut" style="width:18px">${i + 1}</span><span style="flex:1">${b}</span><span class="mut">${BMIN[i]} min</span></div>`).join('')}</div>` : ''}</div>`;
  function dayV(P) {
    const now = today(); if (bdDay !== now) { bdDay = now; bd = Math.min(NB, Math.max(0, +readLog()[now] || 0)); }
    let h = `<p class="mut" style="margin:0 0 10px">Aaj ${dmy(now)}. Exam mein ${P.d} din. Roz ${C.hours} ghanta, ${fmtT(C.time)}.</p>`;
    if (P.di < 0) h += '<div class="card"><b>Aaj</b><p class="mut" style="margin:4px 0 0">Pehla Mission kal se shuru hoga.</p>' + timerP() + '</div>';
    else h += `<div class="card"><b>Aaj ka Mission</b><p class="mut" style="margin:2px 0 0">date: ${dmy(now)}</p>${lines(range(P, P.di, P.di))}<div style="margin-top:10px">${BLOCKS.map((m, i) => `<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid var(--ln)"><span aria-hidden="true">${i < bd ? '&#10003;' : '&#9675;'}</span><span style="flex:1">${m}</span><span class="mut">${BMIN[i]} min</span></div>`).join('')}</div>${bd < NB ? `<button class="btn vwide" data-ms="go">${bd ? 'Mission jaari rakho' : 'Mission shuru karo'}</button>` : '<p style="margin:12px 0 0;font-weight:700">Aaj ka Mission poora.</p>'}</div>`;
    const k = P.di < 0 ? 0 : P.di + 1;
    if (k < P.tot) h += `<h2 class="sec">Kal</h2>${mcard('Kal ka Mission', addD(P.st, k), range(P, k, k), 0, 1, 1)}`;
    return h + `<button class="chip" data-ms="set" style="margin-top:10px">${open() ? 'Mission Maker badlo' : 'Mission Maker (1 se 3 tareekh ko khulega)'}</button>`;
  }
  function weekV(P) {
    let d = today(); while (d2(d).getDay() !== 0) d = addD(d, 1);
    const e = gap(d, P.st);
    return '<p class="mut" style="margin:0 0 10px">Aane wala Weekly Mission. Yahan sirf dekh sakte ho.</p>' + (d > E() ? '<p class="mut">Koi Weekly Mission baki nahi.</p>' : mcard('Ravivaar', d, range(P, e - 6, e), 0, d > today()));
  }
  function monthV(P) {
    const n = d2(today()), d = iso(new Date(n.getFullYear(), n.getMonth() + 1, 0)), e = gap(d, P.st), b = gap(iso(new Date(n.getFullYear(), n.getMonth(), 1)), P.st);
    return '<p class="mut" style="margin:0 0 10px">Aane wala Monthly Mission. Yahan sirf dekh sakte ho.</p>' + (d > E() ? '<p class="mut">Koi Monthly Mission baki nahi.</p>' : mcard('Mahine ka aakhri din', d, range(P, b, e), 1, d > today()));
  }
  function makerV() {
    const x = open() ? '' : 'disabled';
    return `<p class="mut" style="margin:0 0 6px">${open() ? 'Ek baar chuno. Baad mein har mahine 1 se 3 tareekh ko hi badlega.' : 'Locked hai. 1 se 3 tareekh ko badal sakte ho.'}</p>
    <h2 class="sec">Exam ki date</h2><input type="date" data-mi="exam" value="${esc(C.exam)}" min="${addD(today(), 2)}" ${x} style="width:100%;padding:12px;border:1px solid var(--ln);border-radius:12px;background:var(--card);color:var(--tx)">
    <h2 class="sec">Subjects (sab compulsory, bas order chuno)</h2><div class="card">${C.sub.map((n, i) => `<div style="display:flex;gap:10px;align-items:center;padding:4px 0"><span style="flex:1">${esc(n)}</span><select data-mi="ord" data-n="${esc(n)}" aria-label="${esc(n)} ka number" ${x} style="padding:8px;border-radius:10px;border:1px solid var(--ln);background:var(--card);color:var(--tx)">${C.sub.map((m, k) => `<option value="${k}" ${k === i ? 'selected' : ''}>${k + 1}</option>`).join('')}</select></div>`).join('')}</div>
    <h2 class="sec">Hours</h2><div class="chips">${[1, 2, 3].map(h => `<button class="chip" data-ms="hrs" data-h="${h}" aria-pressed="${C.hours === h}" ${x}>${h}</button>`).join('')}</div>
    <h2 class="sec">Time</h2><input type="time" data-mi="time" value="${esc(C.time)}" ${x} style="width:100%;padding:12px;border:1px solid var(--ln);border-radius:12px;background:var(--card);color:var(--tx)">
    ${msg ? `<p class="mut" role="alert" style="color:#c8472f">${esc(msg)}</p>` : ''}
    ${open() ? '<button class="btn vwide" data-ms="make">Save</button>' : '<button class="btn vwide" data-ms="back">Wapas</button>'}`;
  }
  // Badge on a tab icon: a tick when that Mission is done, a yellow dot when it is open today. Day is done at 4 blocks; Weekly opens on Sunday, Monthly on the month's last day.
  const dotI = '<svg viewBox="0 0 12 12" width="10" height="10" aria-label="Naya Mission"><circle cx="6" cy="6" r="5" fill="#e0b400"/></svg>';
  const tickI = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-label="Poora"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const badge = t => {
    if (!C.made) return '';
    const n = new Date(), isSun = n.getDay() === 0, last = new Date(n.getFullYear(), n.getMonth() + 1, 0).getDate() === n.getDate();
    if (t === 'day') return (+readLog()[today()] || 0) >= NB ? tickI : dotI;
    return (t === 'weekly' ? isSun : last) ? dotI : '';
  };
  const nav = () => `<nav aria-label="Mission" style="position:sticky;bottom:0;display:flex;background:var(--card);border-top:1px solid var(--ln);margin:18px -16px 0;padding:6px 0">${['day', 'weekly', 'monthly'].map(t => { const lk = !C.made && t !== 'day'; return `<button data-ms="tab" data-t="${t}" data-badge="${badge(t) ? (badge(t) === tickI ? 'tick' : 'dot') : ''}" ${scr === 'app' && T === t ? 'aria-current="page"' : ''} aria-label="${t}${lk ? ' (locked)' : ''}" style="flex:1;background:none;border:0;position:relative;padding:6px 0;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:12px;color:${scr === 'app' && T === t ? 'var(--tx)' : 'var(--mut)'};${lk ? 'opacity:.5;' : ''}font-weight:${scr === 'app' && T === t ? 700 : 400}"><svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${IC[t]}</svg>${t === 'day' ? 'Day' : t === 'weekly' ? 'Weekly' : 'Monthly'}${lk ? '<span style="position:absolute;margin:-2px 0 0 22px">' + lockI.replace('width="18" height="18"', 'width="12" height="12"') + '</span>' : (badge(t) ? '<span style="position:absolute;top:4px;left:calc(50% + 8px)">' + badge(t) + '</span>' : '')}</button>`; }).join('')}</nav>`;
  function viewHTML() {
    load();
    const P = plan(), ttl = scr === 'maker' ? 'Mission Maker' : { day: 'Day Mission', weekly: 'Weekly Mission', monthly: 'Monthly Mission' }[T];
    const body = scr === 'maker' ? makerV() : T === 'day' ? dayV(P) : T === 'weekly' ? weekV(P) : monthV(P);
    return `<div data-mission><h1 style="font-size:26px;margin-top:14px">${ttl}</h1>${body}${C.made || scr !== 'maker' ? nav() : ''}</div>`;
  }
  const redraw = () => { if (typeof g.draw === 'function') g.draw(); };
  if (typeof document !== 'undefined') {
    if (typeof setInterval === 'function') setInterval(() => {
      const els = document.querySelectorAll ? document.querySelectorAll('[data-mission] [data-ms-timer]') : [];
      if (!els.length) return;
      const l = leftMs(); els.forEach(e => { e.textContent = fmtL(l); });
      if (today() !== tickDay) { tickDay = today(); redraw(); }   // midnight: tomorrow's Mission becomes today's
    }, 1000);
    document.addEventListener('click', e => {
      const b = e.target.closest && e.target.closest('[data-mission] [data-ms]'); if (!b) return;
      load(); const a = b.dataset.ms;
      if (a === 'tab') { if (!C.made && b.dataset.t !== 'day') { scr = 'maker'; msg = 'Pehle Mission banao.'; } else { T = b.dataset.t; scr = 'app'; msg = ''; } }
      else if (a === 'go') { const n = today(); if (bdDay !== n) { bdDay = n; bd = Math.min(NB, Math.max(0, +readLog()[n] || 0)); } bd = Math.min(NB, bd + 1); writeLog(n, bd); }
      else if (a === 'set') { scr = 'maker'; msg = ''; }
      else if (a === 'back') scr = 'app';
      else if (a === 'hrs') { if (open()) C.hours = +b.dataset.h; }
      else if (a === 'make') {
        if (!C.exam) { msg = 'Pehle exam ki date chuno.'; }
        else { C.made = true; C.start = addD(today(), 1); save(); scr = 'app'; T = 'day'; msg = ''; }
      }
      redraw();
    });
    document.addEventListener('change', e => {
      const t = e.target; if (!t.dataset || !t.dataset.mi || !t.closest('[data-mission]')) return;
      load(); if (!open()) return;
      if (t.dataset.mi === 'exam') C.exam = t.value;
      else if (t.dataset.mi === 'time') C.time = t.value || C.time;
      else if (t.dataset.mi === 'ord') { const i = C.sub.indexOf(t.dataset.n), j = +t.value, m = C.sub[j]; C.sub[j] = C.sub[i]; C.sub[i] = m; }
      if (C.made) save();
      redraw();
    });
  }
  g.MISSION = { viewHTML, blocks: () => BLOCKS.map((n, i) => [n, BMIN[i]]), log: () => { load(); return readLog(); }, summary: () => { load(); return { made: !!C.made, start: C.start, exam: C.exam, hours: C.hours }; }, _plan: () => { load(); return plan(); }, _state: () => C };
})();
