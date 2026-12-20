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
    monthly: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9h16M9 9v11M15 9v11M4 14.5h16"/>',
    overview: '<path d="M5 20V11M12 20V5M19 20v-7"/>',
    core: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.2"/>',
    extra: '<circle cx="12" cy="12" r="8"/><path d="M12 8v8M8 12h8"/>'
  };
  let tickDay = iso(new Date()), C = null, T = 'day', PT = 'overview', K = 'core', scr = 'app', bd = 0, bdDay = '', msg = '';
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
  // Mission cannot be started before today's Mission time (default 7:00 PM). <= 0 means the time has arrived.
  const startMs = () => { const n = new Date(), [h, mi] = String((C && C.time) || '19:00').split(':').map(Number); return new Date(n.getFullYear(), n.getMonth(), n.getDate(), h || 0, mi || 0).getTime() - n.getTime(); };
  // The Mission has a fixed window: from the Mission time for the chosen hours (7:00 PM + 1 hour = 8:00 PM). A block can start only if it can end by the close
  // (plus 1 minute for the taps between blocks); a block still running 1 minute after the close is stopped and does not count.
  const hrs = () => Math.max(1, Math.min(3, +((C && C.hours) || 1) || 1));
  const endMs = () => startMs() + hrs() * 3600000;   // > 0 while the window is open
  const TOL = 60000;
  const inWindow = () => startMs() <= 0 && endMs() > 0;
  const fits = i => inWindow() && endMs() + TOL >= BMIN[i] * 60000;
  const canStart = () => inWindow();
  const endClock = () => { const [h, mi] = String((C && C.time) || '19:00').split(':').map(Number), t = ((h || 0) * 60 + (mi || 0) + hrs() * 60) % 1440; return p2(Math.floor(t / 60)) + ':' + p2(t % 60); };
  const fmtL = ms => { const s = Math.max(0, Math.floor(ms / 1000)); return p2(Math.floor(s / 3600)) + ':' + p2(Math.floor(s % 3600 / 60)) + ':' + p2(s % 60); };
  const timerP = () => `<p class="mut" style="margin:6px 0 0" aria-live="off">Khulne mein <b data-ms-timer>${fmtL(leftMs())}</b></p>`;
  const mcard = (title, date, by, r, lock, tm) => `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><b>${title}</b>${lock ? lockI : ''}</div><p class="mut" style="margin:2px 0 0">date: ${dmy(date)}</p>${lines(by, r)}${tm ? timerP() + `<div style="margin-top:10px">${BLOCKS.map((b, i) => `<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid var(--ln)"><span class="mut" style="width:18px">${i + 1}</span><span style="flex:1">${b}</span><span class="mut">${BMIN[i]} min</span></div>`).join('')}</div>` : ''}</div>`;
  function dayV(P) {
    const now = today(); if (bdDay !== now) { bdDay = now; bd = Math.min(NB, Math.max(0, +readLog()[now] || 0)); }
    let h = `<p class="mut" style="margin:0 0 10px">Aaj ${dmy(now)}. Exam mein ${P.d} din. Roz ${C.hours} ghanta, ${fmtT(C.time)}.</p>`;
    if (P.di < 0) h += '<div class="card"><b>Aaj</b><p class="mut" style="margin:4px 0 0">Pehla Mission kal se shuru hoga.</p>' + timerP() + '</div>';
    else { const dl = doneList(); h += `<div class="card"><b>Aaj ka Mission</b><p class="mut" style="margin:2px 0 0">date: ${dmy(now)}</p>${lines(range(P, P.di, P.di))}<div style="margin-top:10px">${BLOCKS.map((m, i) => `<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid var(--ln)"><span aria-hidden="true">${dl.includes(i) ? '&#10003;' : '&#9675;'}</span><span style="flex:1">${m}${i === 1 && dl.includes(1) && aiScore() >= 0 ? ' · ' + aiScore() + '/' + AIN + ' sahi' : ''}</span><span class="mut">${BMIN[i]} min</span></div>`).join('')}</div>${dl.length < NB ? (SS ? `<p style="margin:12px 0 0">Chal raha hai: <b>${BLOCKS[SS.blk]}</b> · baaki <b data-ms-sess>${fmtL(remain() * 1000)}</b></p>` : (inWindow() && BLOCKS.some((m, i) => !dl.includes(i) && fits(i))) ? `<button class="btn vwide" data-ms="go">Mission shuru karo</button>` : startMs() > 0 ? `<p class="mut" style="margin:12px 0 0" aria-live="off">Mission ${fmtT(C.time)} se pehle shuru nahi hoga (time: ${fmtT(C.time)} se ${fmtT(endClock())}). Shuru hone mein <b data-ms-start>${fmtL(startMs())}</b></p>` : `<p class="mut" style="margin:12px 0 0">Aaj ka Mission ka time (${fmtT(C.time)} se ${fmtT(endClock())}) nikal gaya. ${NB - dl.length} task reh gaye.</p>`) : '<p style="margin:12px 0 0;font-weight:700">Aaj ka Mission poora.</p>'}</div>`; }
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
  // Fixed bottom bars. Mission page: 3 icons (Day, Weekly, Monthly); Core / Extra is a switch under the title. Meri progress page: 4 icons (Day, Weekly, Monthly, Overview), view only.
  const BARSTY = 'position:fixed;left:50%;transform:translateX(-50%);bottom:var(--mbar,0px);width:100%;max-width:640px;box-sizing:border-box;z-index:30;display:flex;background:var(--card);border-top:1px solid var(--ln);padding:6px 0 calc(6px + env(safe-area-inset-bottom,0px))';
  const bbtn = (att, name, label, cur, lk, bdg) => `<button ${att} ${cur ? 'aria-current="page"' : ''} aria-label="${label}${lk ? ' (locked)' : ''}" style="flex:1;background:none;border:0;position:relative;padding:6px 0;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:12px;color:${cur ? 'var(--tx)' : 'var(--mut)'};${lk ? 'opacity:.5;' : ''}font-weight:${cur ? 700 : 400}"><svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${IC[name]}</svg>${label}${lk ? '<span style="position:absolute;margin:-2px 0 0 22px">' + lockI.replace('width="18" height="18"', 'width="12" height="12"') + '</span>' : (bdg ? '<span style="position:absolute;top:4px;left:calc(50% + 8px)">' + bdg + '</span>' : '')}</button>`;
  const LBL = { day: 'Day', weekly: 'Weekly', monthly: 'Monthly', overview: 'Overview', core: 'Core', extra: 'Extra' };
  const bar3 = cur => `<nav aria-label="Mission" style="${BARSTY}">${['day', 'weekly', 'monthly'].map(t => (b => bbtn(`data-ms="tab" data-t="${t}" data-badge="${b ? (b === tickI ? 'tick' : 'dot') : ''}"`, t, LBL[t], cur === t, !C.made && (t === 'weekly' || t === 'monthly'), b))(badge(t))).join('')}</nav>`;
  const barP = cur => `<nav aria-label="Meri progress" style="${BARSTY}">${['day', 'weekly', 'monthly', 'overview'].map(t => bbtn(`data-ms="ptab" data-t="${t}"`, t, LBL[t], cur === t, false, '')).join('')}</nav>`;
  const seg = cur => `<div role="group" aria-label="Core aur Extra" style="display:flex;gap:8px;margin:4px 0 12px">${['core', 'extra'].map(k => `<button data-ms="sub" data-k="${k}" ${cur === k ? 'aria-current="page"' : ''} style="flex:1;display:flex;align-items:center;justify-content:center;gap:6px;padding:9px 0;border-radius:999px;background:none;font-size:14px;color:${cur === k ? 'var(--tx)' : 'var(--mut)'};border:${cur === k ? '1.6px solid var(--tx)' : '1.2px solid var(--ln)'};font-weight:${cur === k ? 700 : 400}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>${LBL[k]}</button>`).join('')}</div>`;
  const SPACER = '<div aria-hidden="true" style="height:76px"></div>';
  const backI = () => (typeof I !== 'undefined' && I && I.back) || '';
  // Extra = missions the student asks the AI to build (public/mextra.js); Core = the 3 blocks.
  const extraV = () => g.MEXTRA && typeof g.MEXTRA.viewHTML === 'function' ? g.MEXTRA.viewHTML(T) : '<div class="card"><b>Extra Mission</b><p class="mut" style="margin:6px 0 0">Extra Mission abhi load nahi hua. Page dobara kholo.</p></div>';
  // ov = true: the Meri progress page (sidebar "Meri progress"): view only, 4 icons (Day, Weekly, Monthly, Overview). Day / Weekly / Monthly show Core and Extra progress; Overview is the full Dashboard.
  function progressHTML() {
    const D = g.DASH, X = g.MEXTRA;
    const top = PT === 'overview' ? (D && D.viewHTML ? D.viewHTML() : '') : (D && D.scopeHTML ? D.scopeHTML(PT) : '');
    const ex = PT === 'overview' ? (X && X.summaryHTML ? X.summaryHTML() : '') : (X && X.progressHTML ? `<div data-dash-extra>${X.progressHTML(PT)}</div>` : '');
    return `<div data-mission data-progress>${top}${ex}${SPACER}${barP(PT)}</div>`;
  }
  // Mission page: no Overview. It opens on Day; Day / Weekly / Monthly each have Core and Extra.
  function viewHTML(ov) {
    load(); ensure();
    if (SS && SS.blk === 1) return aiHTML();   // the AI Test is on the Mission page itself, nothing else
    if (ov) return progressHTML();
    if (!['day', 'weekly', 'monthly'].includes(T)) T = 'day';
    const P = plan(), ttl = scr === 'maker' ? 'Mission Maker' : { day: 'Day Mission', weekly: 'Weekly Mission', monthly: 'Monthly Mission' }[T];
    const core = scr === 'maker' ? makerV() : T === 'day' ? dayV(P) : T === 'weekly' ? weekV(P) : monthV(P);
    const body = scr !== 'maker' && K === 'extra' ? extraV() : core;
    return `<div data-mission><h1 style="font-size:26px;margin-top:14px">${ttl}</h1>${scr !== 'maker' ? seg(K) : ''}${body}${SPACER}${scr === 'maker' ? (C.made ? bar3('') : '') : bar3(T)}</div>`;
  }
  const redraw = () => { if (typeof g.draw === 'function') g.draw(); };
  // ---- Locked Mission session ----
  // From the Mission time (default 7:00 PM) a locked screen asks for ONE of the 3 blocks: Esperto (15 min, locked to the Esperto page),
  // AI Test (15 min, 5 AI-made MCQs from today's chapter, shown on the Mission page itself) or Mixed Activity (30 min, free use but the student must stay online).
  // Time only counts while the screen is visible and the phone is online. The running block is kept in localStorage, so a reload resumes it.
  const dkey = () => 'orbit.mission.done.' + uid(), skey = () => 'orbit.mission.sess.' + uid();
  const readDone = () => { try { const o = JSON.parse(localStorage.getItem(dkey()) || '{}'); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } };
  // blocks done today (0 Esperto, 1 AI Test, 2 Mixed Activity); an older log with only a count means the first n blocks
  const doneList = () => { const d = today(), a = readDone()[d]; if (Array.isArray(a)) return a.filter(i => i >= 0 && i < NB); const n = Math.min(NB, Math.max(0, +readLog()[d] || 0)); return Array.from({ length: n }, (_, i) => i); };
  const markDone = i => {
    const d = today(), l = doneList(); if (!l.includes(i)) l.push(i); l.sort();
    try { const o = readDone(); o[d] = l; const r = {}; Object.keys(o).sort().slice(-30).forEach(k => { r[k] = o[k]; }); localStorage.setItem(dkey(), JSON.stringify(r)); } catch (e) {}
    writeLog(d, l.length);
  };
  const DESC = ['Esperto page khulega. 15 minute tak usi me raho.', '5 MCQ (5 minute) aur 1 lamba sawaal (10 minute). Type karo ya photo lo.', 'App me kuch bhi karo. 30 minute online raho.'];
  const blkLen = i => BMIN[i] * 60;
  let hold = false, SS = null, SSuid = null, lastT = 0, lastSv = 0, free = false, sig = '', ovEl = null, barEl = null;
  const readSess = () => { try { const o = JSON.parse(localStorage.getItem(skey()) || 'null'); if (o && o.day === today() && o.blk >= 0 && o.blk < NB && !doneList().includes(o.blk)) return { day: o.day, blk: o.blk, el: Math.max(0, +o.el || 0) }; } catch (e) {} return null; };
  const writeSess = () => { try { if (SS) localStorage.setItem(skey(), JSON.stringify(SS)); else localStorage.removeItem(skey()); } catch (e) {} };
  const ensure = () => { if (SSuid !== uid()) { SS = readSess(); SSuid = uid(); } if (SS && SS.day !== today()) { SS = null; writeSess(); } };
  const ready = () => typeof USER !== 'undefined' && !!USER && (typeof COURSE_STATE === 'undefined' || COURSE_STATE === 'set') && !(typeof kidOn === 'function' && kidOn());
  const remain = () => SS ? Math.max(0, blkLen(SS.blk) - SS.el) : 0;
  function pickNeeded() {
    try { if (!ready()) return false; load(); ensure(); if (!C || !C.made || SS) return false; const P = plan(); const dl = doneList(); return P.di >= 0 && P.di < P.tot && dl.length < NB && BLOCKS.some((b, i) => !dl.includes(i) && fits(i)); } catch (e) { return false; }
  }
  // true = this page may open now (used by go() and the Back button in index.html)
  function guard(v) {
    try { if (free || !ready()) return true; load(); ensure(); if (SS) return SS.blk === 2 || (SS.blk === 0 && v === 'esperto') || (SS.blk === 1 && v === 'mission'); return !pickNeeded(); } catch (e) { return true; }
  }
  // ---- AI Test: 5 AI-made MCQs from today's Mission chapter, shown on the Mission page (it is not the Mock test) ----
  const AIK = () => 'orbit.mission.aitest.' + uid(), AIN = 5;
  const okQ = it => it && typeof it.q === 'string' && it.q && Array.isArray(it.o) && it.o.length === 4 && it.o.every(o => typeof o === 'string' && o) && Number.isInteger(it.a) && it.a >= 0 && it.a < 4 && typeof it.e === 'string' && it.e;
  const aiRead = () => { try { const o = JSON.parse(localStorage.getItem(AIK()) || 'null'); if (o && o.day === today() && Array.isArray(o.items) && o.items.length === AIN && o.items.every(okQ) && Number.isInteger(o.n) && o.n >= 0 && o.n < AIN && Number.isInteger(o.pick) && o.pick >= -1 && o.pick < 4 && Number.isInteger(o.right) && o.right >= 0 && o.right <= AIN && (!o.bank || okBank(o))) return o; } catch (e) {} return null; };
  // bank mode (server aitest-core.js): 5 MCQs, then one 3 or 5 mark long answer. phase: 'mcq' -> 'long' -> 'done'
  const okBank = o => ['mcq', 'long', 'done'].includes(o.phase) && typeof o.ans === 'string' && (o.long == null ? o.phase === 'mcq' : typeof o.long.id === 'string' && typeof o.long.q === 'string' && (o.long.marks === 3 || o.long.marks === 5)) && (o.phase !== 'done' || (o.res && Number.isFinite(o.res.marks) && Number.isFinite(o.res.max)));
  const MCQ_SECS = 300;   // the first 5 minutes are for the MCQs, the other 10 for the long answer
  const aiWrite = o => { try { localStorage.setItem(AIK(), JSON.stringify(o)); } catch (e) {} };
  const aiClear = () => { try { localStorage.removeItem(AIK()); } catch (e) {} };
  const aiScore = () => { try { const o = JSON.parse(localStorage.getItem(AIK()) || 'null'); return o && o.day === today() && Number.isInteger(o.score) ? o.score : -1; } catch (e) { return -1; } };
  let atBusy = false, atErr = '', atGBusy = false, atRBusy = false, atGErr = '';
  const SUBKEY = { 'Science': ['science'], 'Maths': ['math'], 'Social Science': ['social'], 'English': ['english', 'first flight'], 'Assamese': ['assamese'] };
  // today's chapter -> the student's course and chapter (if that chapter has no notes yet, the first chapter of the subject that has)
  function aiTarget() {
    const P = plan(), by = range(P, P.di, P.di), sub = by[0] && by[0][0], no = by[0] && by[0][1][0];
    const list = typeof g.orbitCourses === 'function' ? g.orbitCourses() : [], ks = SUBKEY[sub] || [String(sub || '').toLowerCase()];
    const mine = (Array.isArray(list) ? list : []).filter(c => c && Array.isArray(c.chapters) && ks.some(k => (String(c.subject) + ' ' + String(c.title)).toLowerCase().includes(k)));
    let hit = null;
    for (const c of mine) { const ch = c.chapters.find(x => x.no === no && x.ready !== false); if (ch) { hit = { c, ch }; break; } }
    if (!hit) for (const c of mine) { const ch = c.chapters.find(x => x.no > 0 && x.ready !== false); if (ch) { hit = { c, ch }; break; } }
    return hit && { course: hit.c.id, ch: hit.ch.no, label: (hit.c.title || hit.c.subject || '') + ' · ' + hit.ch.title };
  }
  async function startAITest() {
    load(); ensure();
    if (atBusy || SS || !fits(1) || doneList().includes(1)) return;
    atErr = '';
    if (!aiRead()) {
      if (typeof g.api !== 'function') { atErr = 'AI Test abhi is screen par available nahi hai.'; return sync(); }
      const tg = aiTarget();
      if (!tg) { atErr = 'Aaj ke Mission ke subject ka koi chapter abhi ready nahi hai. Esperto ya Mixed Activity chuno.'; return sync(); }
      atBusy = true; sync();
      try {
        const sub = aiSub(), pt = aiPtr(sub), j = await g.api('/api/mission/aitest', sub ? { course: tg.course, ch: tg.ch, subject: sub, m: pt.m, l: pt.l } : { course: tg.course, ch: tg.ch });
        const items = j && Array.isArray(j.items) ? j.items : [];
        if (items.length !== AIN || !items.every(okQ)) throw new Error('AI ka jawab samajh nahi aaya. Dobara try karo.');
        const its = items.map(x => ({ q: x.q, o: x.o.slice(), a: x.a, e: x.e }));
        if (j.bank === true) { const lg = j.long && typeof j.long.id === 'string' && typeof j.long.q === 'string' && (j.long.marks === 3 || j.long.marks === 5) ? { id: j.long.id, q: j.long.q, marks: j.long.marks, topic: String(j.long.topic || '') } : null; aiWrite({ day: today(), label: String(j.label || tg.label), items: its, n: 0, pick: -1, right: 0, bank: true, sname: sub, pass: +j.pass > 0 ? +j.pass : 30, long: lg, phase: 'mcq', mode: 'type', ans: '', res: null }); }
        else aiWrite({ day: today(), label: tg.label, items: its, n: 0, pick: -1, right: 0 });
      } catch (e) { atBusy = false; atErr = (typeof g.errMsg === 'function' ? g.errMsg(e) : (e && e.message)) || 'Kuch gadbad hui. Dobara try karo.'; return sync(); }
      atBusy = false;
    }
    startBlock(1);
  }
  function aiPick(k) { const o = aiRead(); if (!o || !SS || SS.blk !== 1 || o.pick >= 0 || !(k >= 0 && k < 4) || (o.bank && o.phase !== 'mcq')) return; o.pick = k; if (k === o.items[o.n].a) o.right++; aiWrite(o); }
  function aiNext() {
    const o = aiRead(); if (!o || !SS || SS.blk !== 1 || o.pick < 0 || (o.bank && o.phase !== 'mcq')) return;
    if (o.n >= AIN - 1) { if (o.bank && o.long) { o.phase = 'long'; aiWrite(o); } else { if (o.bank) aiAdvance(o); aiWrite({ day: today(), score: o.right }); finishBlock(); } } else { o.n++; o.pick = -1; aiWrite(o); }
  }
  function aiHTML() {
    const o = aiRead();
    if (!o) return `<div data-mission><div class="card">AI Test load nahi hua. Thodi der me wapas aa jaayega.</div>${SPACER}</div>`;
    if (o.bank && o.phase !== 'mcq') return aiLongHTML(o);
    const it = o.items[o.n], ans = o.pick >= 0;
    const opts = it.o.map((x, k) => { const right = ans && k === it.a, wrong = ans && k === o.pick && k !== it.a; return `<button class="chip" data-ms="atpick" data-v="${k}" ${ans ? 'disabled' : ''} style="display:block;width:100%;text-align:left;margin:0 0 8px;${right ? 'background:rgba(46,160,67,.2)' : wrong ? 'background:rgba(220,53,69,.2)' : ''}">${esc(x)}${right ? ' &#10003;' : wrong ? ' &#10007;' : ''}</button>`; }).join('');
    const fb = ans ? `<p style="margin:4px 0 10px"><b>${o.pick === it.a ? 'Sahi!' : 'Galat.'}</b> ${esc(it.e)}</p><button class="btn vwide" data-ms="atnext">${o.n === AIN - 1 ? (o.bank && o.long ? 'Ab lamba sawaal' : 'Test poora karo') : 'Agla sawaal'}</button>` : '';
    return `<div data-mission><h1 style="font-size:26px">AI Test</h1><p class="mut" style="margin:0 0 12px">${esc(o.label || '')}</p><div class="card"><p class="mut" style="margin:0 0 6px">Sawaal ${o.n + 1} / ${AIN} · ${o.right} sahi${o.bank && o.long ? ' · MCQ ke liye 5 minute' : ''}</p><p style="margin:0 0 12px"><b>${esc(it.q)}</b></p>${opts}${fb}</div>${SPACER}</div>`;
  }
  // ---- bank mode helpers: where the student is in the bank, the long answer, its marking ----
  const aiSub = () => { const P = plan(), by = range(P, P.di, P.di); return (by[0] && by[0][0]) || ''; };
  const PTK = () => 'orbit.mission.aibank.' + uid();
  const ptAll = () => { try { const o = JSON.parse(localStorage.getItem(PTK()) || '{}'); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } };
  const aiPtr = s => { const x = ptAll()[s] || {}; return { m: Number.isInteger(x.m) && x.m >= 0 ? x.m : 0, l: Number.isInteger(x.l) && x.l >= 0 ? x.l : 0 }; };
  // the next test moves on in the bank only when this one was finished (a dropped test comes again)
  function aiAdvance(o) { if (!o || !o.sname) return; try { const all = ptAll(), x = aiPtr(o.sname); all[o.sname] = { m: x.m + AIN, l: x.l + (o.long ? 1 : 0) }; localStorage.setItem(PTK(), JSON.stringify(all)); } catch (e) {} }
  function aiMode(v) { const o = aiRead(); if (!o || !o.bank || o.phase !== 'long' || o.res) return; o.mode = v === 'photo' ? 'photo' : 'type'; atGErr = ''; aiWrite(o); }
  function aiSetAns(v) { const o = aiRead(); if (!o || !o.bank || o.phase !== 'long' || o.res) return; o.ans = String(v == null ? '' : v).slice(0, 3000); aiWrite(o); }
  async function aiSubmit() {
    const o = aiRead(); if (!o || !SS || SS.blk !== 1 || !o.bank || !o.long || o.phase !== 'long' || o.res || atGBusy || atRBusy) return;
    if (o.ans.trim().length < 10) { atGErr = 'Thoda aur likho (kam se kam 10 akshar).'; return; }
    if (typeof g.api !== 'function') { atGErr = 'AI abhi is screen par available nahi hai.'; return; }
    atGBusy = true; atGErr = ''; redraw();
    try {
      const j = await g.api('/api/mission/aitest/grade', { id: o.long.id, text: o.ans.trim() });
      const pts = j && Array.isArray(j.points) ? j.points : [];
      if (!j || !Number.isFinite(j.marks) || !Number.isFinite(j.max) || !pts.length || !pts.every(x => x && typeof x.p === 'string' && Number.isFinite(x.m) && Number.isFinite(x.got))) throw new Error('AI ka jawab samajh nahi aaya. Dobara try karo.');
      const o2 = aiRead();
      if (o2 && o2.bank && o2.phase === 'long') { o2.res = { marks: j.marks, max: j.max, points: pts.map(x => ({ p: x.p, m: x.m, got: x.got })), feedback: String(j.feedback || ''), model: String(j.model || '') }; o2.phase = 'done'; aiWrite(o2); }
    } catch (e) { atGErr = (typeof g.errMsg === 'function' ? g.errMsg(e) : (e && e.message)) || 'Kuch gadbad hui. Dobara try karo.'; }
    atGBusy = false; redraw();
  }
  // a phone photo -> a small JPEG (about 1400 px) so it goes through slow networks quickly
  function shrink(file) {
    return new Promise((ok, no) => {
      const url = URL.createObjectURL(file), im = new Image();
      im.onload = () => { const s = Math.min(1, 1400 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.width * s)); c.height = Math.max(1, Math.round(im.height * s)); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url); const b = c.toDataURL('image/jpeg', 0.72).split(',')[1]; if (b && b.length < 3000000) ok(b); else no(new Error('Photo bahut badi hai. Dobara lo.')); };
      im.onerror = () => { URL.revokeObjectURL(url); no(new Error('Photo khul nahi payi. Dobara lo.')); };
      im.src = url;
    });
  }
  async function aiPhoto(file) {
    const o = aiRead(); if (!file || !o || !SS || SS.blk !== 1 || !o.bank || !o.long || o.phase !== 'long' || o.res || atGBusy || atRBusy) return;
    if (typeof g.api !== 'function') { atGErr = 'AI abhi is screen par available nahi hai.'; return; }
    atRBusy = true; atGErr = ''; redraw();
    try {
      const image = await shrink(file), j = await g.api('/api/mission/aitest/read', { id: o.long.id, image, mime: 'image/jpeg' });
      if (!j || typeof j.text !== 'string' || !j.text.trim()) throw new Error('Likha hua padh nahi paya. Dobara photo lo.');
      const o2 = aiRead(); if (o2 && o2.bank && o2.phase === 'long' && !o2.res) { o2.ans = j.text.slice(0, 3000); o2.mode = 'type'; o2.fromPhoto = true; aiWrite(o2); }
    } catch (e) { atGErr = (typeof g.errMsg === 'function' ? g.errMsg(e) : (e && e.message)) || 'Kuch gadbad hui. Dobara try karo.'; }
    atRBusy = false; redraw();
  }
  // the student presses "Test poora karo", or the 15 minutes end while the long answer is on the screen
  function aiFinishBank() {
    const o = aiRead(); if (!o || !SS || SS.blk !== 1 || !o.bank || o.phase === 'mcq') return;
    aiAdvance(o);
    aiWrite({ day: today(), score: o.right, lmarks: o.res ? o.res.marks : 0, lmax: o.long ? o.long.marks : 0 });
    finishBlock();
  }
  function aiLongHTML(o) {
    const lg = o.long, busy = atGBusy || atRBusy, len = o.ans.length;
    const head = `<h1 style="font-size:26px">AI Test</h1><p class="mut" style="margin:0 0 12px">${esc(o.label || '')}</p>`;
    if (o.phase === 'done' && o.res) {
      const r = o.res, got = o.right + r.marks, max = AIN + r.max, pct = Math.round(got / max * 100), ps = o.pass || 30;
      const pts = r.points.map(x => `<li style="margin:0 0 6px;opacity:${x.got > 0 ? 1 : .6}">${x.got >= x.m ? '&#10003;' : x.got > 0 ? '&#189;' : '&#10007;'} ${esc(x.p)} <span class="mut">(${x.got} / ${x.m})</span></li>`).join('');
      return `<div data-mission>${head}<div class="card"><p style="margin:0 0 4px"><b>Aaj ka score: ${got} / ${max}</b> <span class="mut">(${pct}%)</span></p><p class="mut" style="margin:0 0 10px">MCQ ${o.right} / ${AIN} · Lamba sawaal ${r.marks} / ${r.max}${pct >= ps ? ' · Pass mark (' + ps + '%) se upar' : ' · Pass mark (' + ps + '%) se neeche'}</p>${r.feedback ? `<p style="margin:0 0 10px">${esc(r.feedback)}</p>` : ''}<ul style="margin:0 0 10px;padding-left:20px">${pts}</ul><p style="margin:0 0 4px"><b>Model answer</b></p><p style="margin:0 0 12px">${esc(r.model)}</p><button class="btn vwide" data-ms="atfinish">Test poora karo</button></div>${SPACER}</div>`;
    }
    const tab = (v, t) => `<button class="chip" data-ms="atmode" data-v="${v}" aria-pressed="${o.mode === v}" ${busy ? 'disabled' : ''}>${t}</button>`;
    const body = o.mode === 'photo'
      ? `<p class="mut" style="margin:0 0 8px">Kaapi par answer likho, phir seedhi aur saaf photo lo. Photo save nahi hoti, sirf AI ko padhne ke liye jaati hai. Pehle padha hua text tumhe dikhega.</p><label class="btn vwide" style="display:block;text-align:center"><input type="file" accept="image/*" capture="environment" data-ms-photo style="display:none" ${busy ? 'disabled' : ''}>${atRBusy ? 'Padh raha hoon\u2026' : 'Photo lo ya chuno'}</label>`
      : `${o.fromPhoto ? '<p class="mut" style="margin:0 0 8px">Photo se ye padha gaya. Galat ho to theek kar lo, phir jama karo.</p>' : ''}<textarea data-ms-ans rows="9" maxlength="3000" aria-label="Apna answer" placeholder="Yahan answer likho\u2026" style="width:100%;box-sizing:border-box;font:inherit;padding:10px;border-radius:12px;border:1px solid var(--ln);background:var(--bg);color:var(--tx)" ${busy ? 'disabled' : ''}>${esc(o.ans)}</textarea><p class="mut" style="margin:4px 0 10px;font-size:13px">${len} / 3000</p><button class="btn vwide" data-ms="atsubmit" ${busy ? 'disabled' : ''}>${atGBusy ? 'AI check kar raha hai\u2026' : 'Jama karo'}</button>`;
    return `<div data-mission>${head}<div class="card"><p class="mut" style="margin:0 0 6px">MCQ ${o.right} / ${AIN} sahi · Ab lamba sawaal (${lg.marks} marks) · answer likho ya photo lo</p><p style="margin:0 0 12px"><b>${esc(lg.q)}</b></p><div style="display:flex;gap:8px;margin:0 0 12px">${tab('type', 'Type karo')}${tab('photo', 'Photo lo')}</div>${body}${atGErr ? `<p role="alert" style="margin:10px 0 0;color:var(--no,#d9534f)">${esc(atGErr)}</p>` : ''}</div>${SPACER}</div>`;
  }
  function startBlock(i) {
    load(); ensure(); if (SS || !fits(i) || !(i >= 0 && i < NB) || doneList().includes(i)) return;
    if (i === 1 && !aiRead()) return;   // the AI Test starts only once its 5 questions are there (startAITest)
    SS = { day: today(), blk: i, el: 0 }; writeSess(); lastT = Date.now();
    if (i === 0) { try { sessionStorage.removeItem('orbit-espq'); } catch (e) {} if (typeof g.go === 'function') g.go('esperto'); }
    else if (i === 1) { if (typeof g.go === 'function') { hold = true; try { g.go('mission'); } finally { hold = false; } } }
    sync();
  }
  function leave(b) { if (b !== 2 && typeof g.go === 'function') { free = true; hold = true; try { g.go('mission'); } finally { free = false; hold = false; } } redraw(); sync(); }
  function finishBlock() { const b = SS.blk; markDone(b); SS = null; writeSess(); leave(b); }
  // a block that did not finish (deadline of the Mission window, or the AI Test not finished in 15 minutes) is dropped and does not count
  function cancelBlock() { const b = SS.blk; SS = null; writeSess(); if (b === 1) aiClear(); leave(b); }
  function sessTick(dtOv) {
    const nowT = Date.now(), dt = dtOv != null ? dtOv : (lastT ? Math.min(3, Math.max(0, (nowT - lastT) / 1000)) : 0); lastT = nowT;
    if (ready()) {
      load(); ensure();
      if (SS) {
        if (startMs() <= 0 && endMs() + TOL <= 0) cancelBlock();
        else {
          if (sessLive() && !atGBusy && !atRBusy) SS.el += dt;
          const ao = SS.blk === 1 ? aiRead() : null;
          if (SS.blk === 1 && !ao) cancelBlock();
          else if (SS.el >= blkLen(SS.blk)) { if (SS.blk === 1) { if (ao.bank && ao.phase !== 'mcq') aiFinishBank(); else cancelBlock(); } else finishBlock(); }
          else if (ao && ao.bank && ao.long && ao.phase === 'mcq' && SS.el >= MCQ_SECS) { ao.phase = 'long'; aiWrite(ao); redraw(); }
          else if (nowT - lastSv > 4000) { writeSess(); lastSv = nowT; }
        }
      }
    }
    sync();
  }
  const sessLive = () => (typeof document === 'undefined' || !document.hidden) && (typeof navigator === 'undefined' || navigator.onLine !== false);
  // DOM helper: text is always set with textContent
  const el = (tag, style, text, at) => { const e = document.createElement(tag); if (style) e.setAttribute('style', style); if (text != null) e.textContent = text; if (at) Object.keys(at).forEach(k => e.setAttribute(k, at[k])); return e; };
  function mk(id) { const d = document.createElement('div'); d.id = id; document.body.appendChild(d); return d; }
  function sync() {
    if (typeof document === 'undefined' || !document.body || !document.createElement) return;
    const on = ready(); if (on) { try { load(); ensure(); } catch (e) {} }
    const need = on && pickNeeded(), run = on && SS, dl = need ? doneList() : [];
    // a locked Esperto / AI Test block keeps the student on its page, even after a reload
    if (run && SS.blk < 2 && typeof VIEW !== 'undefined' && typeof g.go === 'function') { const w = SS.blk === 0 ? 'esperto' : 'mission'; if (VIEW !== w) g.go(w); }
    const s = need ? 'pick|' + dl.join(',') + '|' + C.time + '|' + hrs() + '|' + BLOCKS.map((b, i) => (fits(i) ? 1 : 0)).join('') + '|' + (atBusy ? 1 : 0) + '|' + atErr : run ? 'bar|' + SS.blk : '';
    if (s !== sig) {
      sig = s;
      if (need) {
        if (!ovEl) ovEl = mk('mission-lock');
        ovEl.setAttribute('data-mission', '1'); ovEl.setAttribute('role', 'dialog'); ovEl.setAttribute('aria-modal', 'true'); ovEl.setAttribute('aria-label', 'Mission shuru karo');
        ovEl.setAttribute('style', 'position:fixed;inset:0;z-index:9500;background:var(--bg);color:var(--tx);overflow:auto;display:flex;align-items:center;padding:24px');
        const box = el('div', 'max-width:420px;width:100%;margin:0 auto');
        box.appendChild(el('h1', 'font-size:28px;margin:0 0 6px', 'Mission shuru karo'));
        box.appendChild(el('p', 'margin:0 0 8px', fmtT(C.time) + ' se ' + fmtT(endClock()) + ' tak ka Mission. Ek task chuno. Chunne ke baad uska time poora hone tak lock rahega.', { class: 'mut' }));
        { const wp = el('p', 'margin:0 0 16px', 'Mission khatam hone mein ', { class: 'mut' }); wp.appendChild(el('b', null, fmtL(endMs()), { 'data-ms-win': '' })); box.appendChild(wp); }
        BLOCKS.forEach((b, i) => {
          if (dl.includes(i)) { const c = el('div', 'display:flex;justify-content:space-between;align-items:center;margin:0 0 10px;opacity:.6', null, { class: 'card' }); c.appendChild(el('span', null, '\u2713 ' + b)); c.appendChild(el('span', null, 'Ho gaya', { class: 'mut' })); box.appendChild(c); }
          else { const fit = fits(i) && !atBusy, bt = el('button', 'margin:0 0 10px;text-align:left' + (fit ? '' : ';opacity:.5'), null, { class: 'btn vwide', 'data-ms': 'blk', 'data-b': String(i) }); if (!fit) bt.setAttribute('disabled', ''); bt.appendChild(el('b', null, b)); bt.appendChild(document.createTextNode(' \u00b7 ' + BMIN[i] + ' min')); bt.appendChild(el('span', 'display:block;font-weight:400;font-size:13px;opacity:.8', fits(i) ? DESC[i] : 'Time kam bacha, ye task ab poora nahi ho sakta.')); box.appendChild(bt); }
        });
        if (atBusy) box.appendChild(el('p', 'margin:6px 0 0', 'AI sawaal bana raha hai\u2026', { role: 'status' }));
        if (atErr) box.appendChild(el('p', 'margin:6px 0 0;color:var(--no,#d9534f)', atErr, { role: 'alert' }));
        box.appendChild(el('p', 'margin:6px 0 0', 'Aaj ' + dl.length + ' / ' + NB + ' poore.', { class: 'mut' }));
        ovEl.textContent = ''; ovEl.appendChild(box);
      } else if (ovEl) { ovEl.remove(); ovEl = null; }
      if (run) {
        if (!barEl) barEl = mk('mission-bar');
        barEl.setAttribute('style', 'position:fixed;left:0;right:0;bottom:0;z-index:9000;background:var(--card);color:var(--tx);border-top:1px solid var(--ln);padding:8px 14px calc(8px + env(safe-area-inset-bottom,0px));display:flex;justify-content:space-between;gap:10px;font-size:14px');
        const l1 = el('span'); l1.appendChild(el('b', null, BLOCKS[SS.blk])); l1.appendChild(document.createTextNode(' Mission' + (SS.blk === 2 ? ' \u00b7 online raho' : ' \u00b7 lock')));
        const l2 = el('span'); l2.appendChild(document.createTextNode('baaki ')); l2.appendChild(el('b', null, fmtL(remain() * 1000), { 'data-ms-sess': '' })); l2.appendChild(el('span', null, '', { class: 'mut', 'data-ms-pause': '' }));
        barEl.textContent = ''; barEl.appendChild(l1); barEl.appendChild(l2);
        document.body.style.paddingBottom = '56px';
      } else if (barEl) { barEl.remove(); barEl = null; document.body.style.paddingBottom = ''; }
    }
    if (need && ovEl) { const wn = ovEl.querySelector('[data-ms-win]'); if (wn) wn.textContent = fmtL(endMs()); }
    if (run && barEl) {
      const t = barEl.querySelector('[data-ms-sess]'); if (t) t.textContent = fmtL(remain() * 1000);
      const q = barEl.querySelector('[data-ms-pause]'); if (q) q.textContent = sessLive() ? '' : ' · ruka hua (online raho)';
    }
  }
  if (typeof document !== 'undefined') {
    if (typeof setInterval === 'function') setInterval(() => {
      sessTick();
      const st = document.querySelectorAll ? document.querySelectorAll('[data-mission] [data-ms-start]') : [];
      if (st.length) { const sl = startMs(); if (sl <= 0) redraw(); else st.forEach(e => { e.textContent = fmtL(sl); }); }
      const els = document.querySelectorAll ? document.querySelectorAll('[data-mission] [data-ms-timer]') : [];
      if (!els.length) return;
      const l = leftMs(); els.forEach(e => { e.textContent = fmtL(l); });
      if (today() !== tickDay) { tickDay = today(); redraw(); }   // midnight: tomorrow's Mission becomes today's
    }, 1000);
    document.addEventListener('click', e => {
      const b = e.target.closest && e.target.closest('[data-mission] [data-ms]'); if (!b) return;
      load(); const a = b.dataset.ms;
      if (a === 'tab') {
        const t = ['day', 'weekly', 'monthly'].includes(b.dataset.t) ? b.dataset.t : 'day';
        if (!C.made && t !== 'day') { scr = 'maker'; msg = 'Pehle Mission banao.'; }
        else { T = t; K = 'core'; scr = 'app'; msg = ''; }
      }
      else if (a === 'ptab') { PT = ['day', 'weekly', 'monthly', 'overview'].includes(b.dataset.t) ? b.dataset.t : 'overview'; }
      else if (a === 'sub') { K = b.dataset.k === 'extra' ? 'extra' : 'core'; }
      else if (a === 'go') { sync(); }
      else if (a === 'blk') { const bi = +b.dataset.b; if (bi === 1) startAITest(); else startBlock(bi); }
      else if (a === 'atpick') { aiPick(+b.dataset.v); }
      else if (a === 'atnext') { aiNext(); }
      else if (a === 'atmode') { aiMode(b.dataset.v); }
      else if (a === 'atsubmit') { aiSubmit(); }
      else if (a === 'atfinish') { aiFinishBank(); }
      else if (a === 'set') { scr = 'maker'; msg = ''; }
      else if (a === 'back') scr = 'app';
      else if (a === 'hrs') { if (open()) C.hours = +b.dataset.h; }
      else if (a === 'make') {
        if (!C.exam) { msg = 'Pehle exam ki date chuno.'; }
        else { C.made = true; C.start = addD(today(), 1); save(); scr = 'app'; T = 'day'; msg = ''; }
      }
      redraw();
    });
    document.addEventListener('input', e => { const t = e.target; if (t && t.dataset && t.dataset.msAns !== undefined && t.closest && t.closest('[data-mission]')) aiSetAns(t.value); });
    document.addEventListener('change', e => { const t = e.target; if (t && t.dataset && t.dataset.msPhoto !== undefined && t.closest && t.closest('[data-mission]')) { const f = t.files && t.files[0]; t.value = ''; aiPhoto(f); } });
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
  g.MISSION = { viewHTML, guard, _err: () => atErr, _aitest: startAITest, _aipick: aiPick, _ainext: aiNext, _aisubmit: aiSubmit, _aifinish: aiFinishBank, _aiset: aiSetAns, _aimode: aiMode, _aigerr: () => atGErr, _ai: aiRead, _end: endMs, _fits: fits, scope() { return T; }, enter() { if (!hold) { T = 'day'; K = 'core'; } }, _tab(t, k) { load(); T = t; K = k || 'core'; if (C.made) scr = 'app'; }, _ptab(t) { PT = t; }, _tick: sessTick, _start: startBlock, _need: pickNeeded, _sess: () => { load(); ensure(); return SS && { day: SS.day, blk: SS.blk, el: SS.el }; }, _done: () => { load(); return doneList(); }, blocks: () => BLOCKS.map((n, i) => [n, BMIN[i]]), log: () => { load(); return readLog(); }, summary: () => { load(); return { made: !!C.made, start: C.start, exam: C.exam, hours: C.hours }; }, _plan: () => { load(); return plan(); }, _state: () => C };
})();
