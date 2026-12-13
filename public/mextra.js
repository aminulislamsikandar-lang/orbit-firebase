// public/mextra.js - the "Extra" side of the Mission Day / Weekly / Monthly pages (Core = the 3 blocks, built in mission.js).
// The student picks subject, chapter, minutes and a task kind (and an optional note); the server (/api/extra/generate, extra-core.js) makes a small mission:
// MCQs checked against the chapter's own notes + plain instructions to revise / write from memory. Extra minutes are counted here and never change Core (the 60 minutes, the ticks, the streak).
// The running mission and the minutes are kept on the phone (localStorage); the server stores nothing. Strings only (no innerHTML); everything shown goes through esc().
(function () {
  const g = typeof window !== 'undefined' ? window : globalThis;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const p2 = n => String(n).padStart(2, '0');
  const iso = d => d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
  const today = () => iso(new Date());
  const addD = (t, k) => { const d = new Date(t + 'T00:00:00'); d.setDate(d.getDate() + k); return iso(d); };
  const uid = () => (typeof USER !== 'undefined' && USER && USER.uid) || (g.USER && g.USER.uid) || 'anon';
  const key = () => 'orbit.mission.extra.' + uid();
  const SCOPES = { day: [10, 15, 20, 30], weekly: [30, 45, 60], monthly: [60, 90, 120] };
  const SCOPE_NAME = { day: 'Day', weekly: 'Weekly', monthly: 'Monthly' };
  const KINDS = [['mixed', 'Mixed'], ['mcq', 'MCQ'], ['revise', 'Revision'], ['write', 'Likhna']];
  const TYPE_NAME = { mcq: 'Sawaal', revise: 'Revision', write: 'Likhna' };
  const OKBG = 'rgba(46,160,67,.2)', NOBG = 'rgba(220,53,69,.2)';
  // Every Extra mission has a fixed deadline: Day = tonight 11:59 PM, Weekly = Sunday 11:59 PM, Monthly = the last day of the month 11:59 PM.
  const DL_TXT = { day: 'aaj raat 11:59 PM tak', weekly: 'Ravivaar raat 11:59 PM tak', monthly: 'mahine ke aakhri din raat 11:59 PM tak' };
  function endOf(scope) {
    const n = new Date(), d = new Date(n.getFullYear(), n.getMonth(), n.getDate(), 23, 59, 59, 999);
    if (scope === 'weekly') d.setDate(d.getDate() + ((7 - n.getDay()) % 7));
    else if (scope === 'monthly') return new Date(n.getFullYear(), n.getMonth() + 1, 0, 23, 59, 59, 999).getTime();
    return d.getTime();
  }
  const expired = c => new Date().getTime() > c.deadline;
  function dlLabel(scope, c) {
    const d = new Date(c.deadline), dm = p2(d.getDate()) + '/' + p2(d.getMonth() + 1), same = iso(d) === today();
    return (scope === 'weekly' ? 'Ravivaar ' : '') + (scope === 'day' && same ? 'Aaj' : dm) + ' raat 11:59 PM';
  }

  // ---- saved state: {min:{day:minutes}, cur:{day|weekly|monthly: running mission}} ----
  const str = (v, max) => typeof v === 'string' && v.length > 0 && v.length <= max;
  function sane(m) {   // a mission from the server or from storage: only the known shapes are kept
    if (!m || typeof m !== 'object' || !Array.isArray(m.tasks) || m.tasks.length < 1 || m.tasks.length > 6 || !str(m.title, 200)) return false;
    return m.tasks.every(t => t && ['mcq', 'revise', 'write'].includes(t.type) && Number.isInteger(t.mins) && t.mins >= 5 && t.mins <= 60 && str(t.title, 200) && str(t.text, 800) &&
      (t.type !== 'mcq' || (Array.isArray(t.items) && t.items.length >= 1 && t.items.length <= 10 && t.items.every(i => i && str(i.q, 400) && Array.isArray(i.o) && i.o.length === 4 && i.o.every(o => str(o, 200)) && Number.isInteger(i.a) && i.a >= 0 && i.a < 4 && str(i.e, 400)))));
  }
  const saneCur = (c, scope) => c && typeof c === 'object' && sane(c.mission) && c.mission.scope === scope && Array.isArray(c.done) && c.done.length === c.mission.tasks.length && c.done.every(x => typeof x === 'boolean') && Number.isFinite(c.deadline) && c.q && typeof c.q === 'object';
  function load() {
    let o = null; try { o = JSON.parse(g.localStorage.getItem(key()) || 'null'); } catch (e) { o = null; }
    const st = { min: {}, cur: {} };
    if (o && typeof o === 'object') {
      if (o.min && typeof o.min === 'object') Object.keys(o.min).forEach(d => { if (/^\d{4}-\d\d-\d\d$/.test(d) && Number.isFinite(o.min[d]) && o.min[d] > 0) st.min[d] = Math.floor(o.min[d]); });
      Object.keys(SCOPES).forEach(s => { if (o.cur && saneCur(o.cur[s], s)) st.cur[s] = o.cur[s]; });
    }
    return st;
  }
  let ST = null, SUID = null;
  const S = () => { if (!ST || SUID !== uid()) { ST = load(); SUID = uid(); } return ST; };
  function save() {
    const st = S(), keep = {}; Object.keys(st.min).sort().slice(-60).forEach(d => { keep[d] = st.min[d]; }); st.min = keep;
    try { g.localStorage.setItem(key(), JSON.stringify(st)); } catch (e) { /* storage full or blocked: the mission still works until the page is closed */ }
  }
  const addMin = n => { const st = S(), d = today(); st.min[d] = (st.min[d] || 0) + n; };

  // ---- the form (not saved) ----
  const F = { course: '', ch: '', minutes: { day: 15, weekly: 45, monthly: 90 }, kind: 'mixed', ask: '', busy: false, err: '', fresh: {} };
  const courses = () => { try { const a = typeof g.orbitCourses === 'function' ? g.orbitCourses() : []; return Array.isArray(a) ? a.filter(c => c && c.id && Array.isArray(c.chapters)) : []; } catch (e) { return []; } };
  const isReady = x => x && x.ready !== false;   // the phone says which chapters have notes; a chapter without the flag counts as ready
  function fixForm(list) {   // keep the chosen subject / chapter valid for what the student has
    if (!list.some(c => c.id === F.course)) { F.course = list[0] ? list[0].id : ''; F.ch = ''; }
    const c = list.find(x => x.id === F.course);
    if (c && !c.chapters.some(x => String(x.no) === String(F.ch) && isReady(x))) { const r = c.chapters.find(isReady); F.ch = r ? String(r.no) : ''; }
    return c || null;
  }
  const redraw = () => { if (typeof g.draw === 'function') g.draw(); };
  const chip = (att, label, on) => `<button class="chip" ${att} aria-pressed="${on ? 'true' : 'false'}">${esc(label)}</button>`;
  const FLD = 'width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:1px solid var(--ln);background:var(--bg);color:var(--tx);font:inherit';

  function formHTML(scope) {
    const list = courses(), cur = fixForm(list), mins = SCOPES[scope];
    if (!list.length) return '<div class="card"><b>Extra Mission</b><p class="mut" style="margin:6px 0 0">Pehle apna course chuno (Home par), phir yahan se Extra Mission banao.</p></div>';
    const copt = list.map(c => `<option value="${esc(c.id)}"${c.id === F.course ? ' selected' : ''}>${esc(c.title || c.subject)}</option>`).join('');
    const chopt = cur.chapters.map(x => `<option value="${esc(x.no)}"${String(x.no) === String(F.ch) ? ' selected' : ''}${isReady(x) ? '' : ' disabled'}>${esc(x.no ? x.no + '. ' : '')}${esc(x.title)}${isReady(x) ? '' : ' (jaldi aa raha hai)'}</option>`).join('');
    const none = !cur.chapters.some(isReady);
    return `<div class="card" data-mx-form><b>Extra Mission banao</b><p class="mut" style="margin:4px 0 12px">AI tumhare chapter ke notes se sawaal aur kaam banayega. Ye Core ke 60 minute me nahi ginega. Is Mission ko <b>${DL_TXT[scope]}</b> poora karna hoga.</p>` +
      `<label style="display:block;margin:0 0 10px"><span class="mut">Subject</span><select data-mx="course" style="${FLD}">${copt}</select></label>` +
      `<label style="display:block;margin:0 0 10px"><span class="mut">Chapter</span><select data-mx="ch" style="${FLD}">${chopt}</select></label>` +
      `<div style="margin:0 0 10px"><span class="mut">Kitne minute</span><div class="chips" role="group" aria-label="Kitne minute" style="margin-top:6px">${mins.map(m => chip(`data-mx="min" data-v="${m}"`, m + ' min', F.minutes[scope] === m)).join('')}</div></div>` +
      `<div style="margin:0 0 10px"><span class="mut">Kaisa task</span><div class="chips" role="group" aria-label="Task ka type" style="margin-top:6px">${KINDS.map(k => chip(`data-mx="kind" data-v="${k[0]}"`, k[1], F.kind === k[0])).join('')}</div></div>` +
      `<label style="display:block;margin:0 0 12px"><span class="mut">Kuch khaas chahiye? (optional)</span><textarea data-mx="ask" rows="2" maxlength="200" placeholder="jaise: stomata par zyada dhyan do" style="${FLD};resize:vertical">${esc(F.ask)}</textarea></label>` +
      `<button class="btn vwide" data-mx="gen"${F.busy || none ? ' disabled' : ''}>${F.busy ? 'AI mission bana raha hai…' : 'AI se Extra Mission banao'}</button>` +
      (none ? '<p class="mut" style="margin:10px 0 0">Is subject ke chapters abhi ready nahi hain. Doosra subject chuno.</p>' : '') +
      (F.err ? `<p role="alert" style="margin:10px 0 0;color:var(--no,#d9534f)">${esc(F.err)}</p>` : '') + '</div>';
  }

  // ---- a running mission ----
  const firstOpen = c => c.done.indexOf(false);
  const doneMins = c => c.mission.tasks.reduce((a, t, i) => a + (c.done[i] ? t.mins : 0), 0);
  function mcqHTML(c, i) {
    const t = c.mission.tasks[i], q = c.q[i] || { n: 0, pick: -1, right: 0 }, it = t.items[q.n];
    if (!it) return '';
    const answered = q.pick >= 0, last = q.n === t.items.length - 1;
    const opts = it.o.map((o, k) => { const right = answered && k === it.a, wrong = answered && k === q.pick && k !== it.a; return `<button class="chip" data-mx="pick" data-i="${i}" data-v="${k}" ${answered ? 'disabled' : ''} style="display:block;width:100%;text-align:left;margin:0 0 8px;${right ? 'background:' + OKBG : wrong ? 'background:' + NOBG : ''}">${esc(o)}${right ? ' &#10003;' : wrong ? ' &#10007;' : ''}</button>`; }).join('');
    const fb = answered ? `<p style="margin:4px 0 10px"><b>${q.pick === it.a ? 'Sahi!' : 'Galat.'}</b> ${esc(it.e)}</p><button class="btn vwide" data-mx="next" data-i="${i}">${last ? 'Task poora (+' + t.mins + ' min)' : 'Agla sawaal'}</button>` : '';
    return `<p class="mut" style="margin:8px 0 4px">Sawaal ${q.n + 1} / ${t.items.length} · ${q.right} sahi</p><p style="margin:0 0 10px"><b>${esc(it.q)}</b></p>${opts}${fb}`;
  }
  function taskHTML(c, i, open) {
    const t = c.mission.tasks[i], done = c.done[i];
    const head = `<div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid var(--ln)"><span aria-hidden="true">${done ? '&#10003;' : open ? '&#9654;' : '&#9675;'}</span><span style="flex:1"><b>${esc(t.title)}</b> <span class="mut">· ${esc(TYPE_NAME[t.type])}</span></span><span class="mut">${t.mins} min</span></div>`;
    if (!open) return head;
    const body = t.type === 'mcq' ? mcqHTML(c, i) : `<p style="margin:0 0 10px">${esc(t.text)}</p><button class="btn vwide" data-mx="tdone" data-i="${i}">Ho gaya (+${t.mins} min)</button>`;
    return head + `<div style="padding:0 0 10px 28px">${t.type === 'mcq' ? `<p class="mut" style="margin:0">${esc(t.text)}</p>` : ''}${body}</div>`;
  }
  function missionHTML(scope) {
    const c = S().cur[scope], m = c.mission, open = firstOpen(c), all = open < 0, late = !all && expired(c);
    if (late) return `<div class="card" data-mx-mission><b>${esc(m.title)}</b><p class="mut" style="margin:2px 0 6px">${esc(c.label || '')} · ${doneMins(c)} / ${m.minutes} min</p><p style="margin:10px 0 8px;font-weight:700">Deadline nikal gaya (${esc(dlLabel(scope, c))}).</p><p class="mut" style="margin:0 0 10px">Jitna kiya, wo ${doneMins(c)} Extra minute me gina gaya. Ab naya Extra Mission banao.</p><button class="btn vwide" data-mx="new">Naya Extra Mission</button></div>`;
    return `<div class="card" data-mx-mission><b>${esc(m.title)}</b><p class="mut" style="margin:2px 0 2px">${esc(c.label || '')} · ${doneMins(c)} / ${m.minutes} min</p>${all ? '' : `<p class="mut" style="margin:0 0 6px">Deadline: ${esc(dlLabel(scope, c))}</p>`}` +
      m.tasks.map((t, i) => taskHTML(c, i, i === open)).join('') +
      (all ? `<p style="margin:12px 0 8px;font-weight:700">Extra Mission poora! +${m.minutes} min.</p><button class="btn vwide" data-mx="new">Naya Extra Mission</button>` : '<button class="chip" data-mx="new" style="margin-top:8px">Ye chhodo, naya banao</button>') + '</div>';
  }

  function viewHTML(scope) {
    scope = SCOPES[scope] ? scope : 'day';
    const st = S();
    if (typeof g.api !== 'function') return '<div class="card"><b>Extra Mission</b><p class="mut" style="margin:6px 0 0">Extra Mission abhi is screen par available nahi hai.</p></div>';
    return `<div data-mextra>${st.cur[scope] && !F.fresh[scope] ? missionHTML(scope) : formHTML(scope)}</div>`;
  }

  // ---- numbers for the Mission Overview ----
  const weekMin = () => { const st = S(), n = today(), mon = addD(n, -((new Date(n + 'T00:00:00').getDay() + 6) % 7)); let a = 0; for (let i = 0; i < 7; i++) a += st.min[addD(mon, i)] || 0; return a; };
  const minToday = () => S().min[today()] || 0;
  const monthMin = () => { const st = S(), ym = today().slice(0, 7); return Object.keys(st.min).filter(d => d.slice(0, 7) === ym).reduce((a, d) => a + st.min[d], 0); };
  // Meri progress (view only): the Extra half of the Day / Weekly / Monthly tabs - minutes done in that period and the running Extra mission of that scope. No buttons.
  function progressHTML(scope) {
    scope = SCOPES[scope] ? scope : 'day';
    const c = S().cur[scope], mins = scope === 'weekly' ? weekMin() : scope === 'monthly' ? monthMin() : minToday();
    const per = { day: 'Aaj', weekly: 'Is hafte', monthly: 'Is mahine' }[scope];
    let line = '<p class="mut" style="margin:6px 0 0">Abhi koi Extra Mission nahi chal raha.</p>';
    if (c) {
      const all = firstOpen(c) < 0, late = !all && expired(c), m = c.mission;
      line = `<div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--ln)"><b>${esc(m.title)}</b><p class="mut" style="margin:2px 0 0">${doneMins(c)} / ${m.minutes} min · ${all ? 'Poora' : late ? 'Deadline nikal gaya' : 'Deadline: ' + esc(dlLabel(scope, c))}</p></div>`;
    }
    return `<h2 class="sec">Extra (AI Mission)</h2><div class="card" data-mextra-prog="${scope}"><div style="display:flex;justify-content:space-between"><b>${per}: ${mins} min</b><span class="mut">${SCOPE_NAME[scope]} Extra</span></div>${line}<p class="mut" style="margin:6px 0 0">Extra ka time Core ke 60 minute, tick aur streak me nahi ginta.</p></div>`;
  }
  function summaryHTML() {
    return `<h2 class="sec">Extra (AI Mission)</h2><div class="card" data-mextra-sum><div style="display:flex;justify-content:space-between"><b>Aaj: ${minToday()} min</b><span class="mut">Is hafte: ${weekMin()} min</span></div><p class="mut" style="margin:6px 0 0">Extra ka time Core ke 60 minute, tick aur streak me nahi ginta.</p></div>`;
  }

  // ---- actions (the page's click / change / input events call these) ----
  async function gen(scope) {
    if (F.busy) return;
    const list = courses(), cur = fixForm(list);
    if (!cur || F.ch === '') { F.err = 'Pehle subject aur chapter chuno.'; return redraw(); }
    if (!isReady(cur.chapters.find(x => String(x.no) === String(F.ch)))) { F.err = 'Ye chapter abhi ready nahi hai. Doosra chapter chuno.'; return redraw(); }
    if (typeof g.api !== 'function') { F.err = 'Extra Mission abhi available nahi hai.'; return redraw(); }
    const course = F.course, ch = Number(F.ch), chT = (cur.chapters.find(x => String(x.no) === String(F.ch)) || {}).title || '';
    F.busy = true; F.err = ''; redraw();
    try {
      const j = await g.api('/api/extra/generate', { course, ch, scope, minutes: F.minutes[scope], kind: F.kind, ask: F.ask });
      const m = j && j.mission;
      if (!sane(m) || m.scope !== scope) throw new Error('AI ka jawab samajh nahi aaya. Dobara try karo.');
      S().cur[scope] = { mission: m, label: (cur.title || cur.subject || '') + ' · ' + chT, done: m.tasks.map(() => false), q: {}, day: today(), deadline: endOf(scope) };
      F.fresh[scope] = false; save();
    } catch (e) { F.err = (typeof g.errMsg === 'function' ? g.errMsg(e) : (e && e.message)) || 'Kuch gadbad hui. Dobara try karo.'; }
    F.busy = false; redraw();
  }
  function finishTask(scope, i) {
    const c = S().cur[scope]; if (!c || c.done[i]) return;
    c.done[i] = true; addMin(c.mission.tasks[i].mins); save();
  }
  function act(name, d, scope) {
    d = d || {}; scope = SCOPES[scope] ? scope : 'day';
    const st = S(), c = st.cur[scope], i = Number(d.i), v = d.v;
    if (name === 'course') { F.course = String(v || ''); F.ch = ''; F.err = ''; }
    else if (name === 'ch') { F.ch = String(v == null ? '' : v); }
    else if (name === 'min') { if (SCOPES[scope].includes(Number(v))) F.minutes[scope] = Number(v); }
    else if (name === 'kind') { if (KINDS.some(k => k[0] === v)) F.kind = v; }
    else if (name === 'ask') { F.ask = String(v == null ? '' : v).slice(0, 200); return; }   // typing does not redraw (the box would lose focus)
    else if (name === 'gen') return gen(scope);
    else if (name === 'new') { F.fresh[scope] = true; F.err = ''; if (c && (firstOpen(c) < 0 || expired(c))) { delete st.cur[scope]; save(); } }
    else if (name === 'tdone') { if (c && !expired(c) && i === firstOpen(c) && c.mission.tasks[i].type !== 'mcq') finishTask(scope, i); }
    else if (name === 'pick') {
      if (c && !expired(c) && i === firstOpen(c) && c.mission.tasks[i].type === 'mcq') {
        const q = c.q[i] || (c.q[i] = { n: 0, pick: -1, right: 0 }), it = c.mission.tasks[i].items[q.n], k = Number(v);
        if (it && q.pick < 0 && k >= 0 && k < 4) { q.pick = k; if (k === it.a) q.right++; save(); }
      }
    }
    else if (name === 'next') {
      if (c && !expired(c) && i === firstOpen(c) && c.mission.tasks[i].type === 'mcq') {
        const t = c.mission.tasks[i], q = c.q[i];
        if (q && q.pick >= 0) { if (q.n >= t.items.length - 1) finishTask(scope, i); else { q.n++; q.pick = -1; save(); } }
      }
    }
    else return;
    redraw();
  }

  // the page's delegated events: only elements inside the Mission page that carry data-mx
  if (g.document && typeof g.document.addEventListener === 'function') {
    const scopeNow = () => (g.MISSION && typeof g.MISSION.scope === 'function' ? g.MISSION.scope() : 'day');
    const find = (e, sel) => (e && e.target && typeof e.target.closest === 'function') ? e.target.closest(sel) : null;
    g.document.addEventListener('click', e => { const b = find(e, '[data-mission] [data-mx]'); if (!b || /^(SELECT|TEXTAREA)$/.test(b.tagName)) return; act(b.dataset.mx, b.dataset, scopeNow()); });
    g.document.addEventListener('change', e => { const b = find(e, '[data-mission] select[data-mx]'); if (b) act(b.dataset.mx, { v: b.value }, scopeNow()); });
    g.document.addEventListener('input', e => { const b = find(e, '[data-mission] textarea[data-mx="ask"]'); if (b) act('ask', { v: b.value }, scopeNow()); });
  }

  g.MEXTRA = { viewHTML, summaryHTML, progressHTML, monthMin, act, minToday, weekMin, sane, SCOPES, _form: F, _state: S, _reset() { ST = null; SUID = null; Object.assign(F, { course: '', ch: '', kind: 'mixed', ask: '', busy: false, err: '', fresh: {}, minutes: { day: 15, weekly: 45, monthly: 90 } }); } };
})();
