// public/dash.js - "Meri progress" Dashboard (view only). Built only from the Mission feature: blocks done per day (MISSION.log) and the Mission plan.
// A day has 3 blocks (Esperto 15, AI Test 15, Mixed Activity 30) = 60 minutes; block names and minutes come from MISSION.blocks(). No sample numbers: with no Mission activity it shows zeros and says so.
(function () {
  const g = typeof window !== 'undefined' ? window : globalThis;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const p2 = n => String(n).padStart(2, '0');
  const iso = d => d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
  const d2 = t => new Date(t + 'T00:00:00');
  const addD = (t, k) => { const d = d2(t); d.setDate(d.getDate() + k); return iso(d); };
  const gap = (a, b) => Math.round((d2(a) - d2(b)) / 864e5);
  const DAYN = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  const BL = () => (g.MISSION && MISSION.blocks ? MISSION.blocks() : [['Esperto', 15], ['AI Test', 15], ['Mixed Activity', 30]]);
  const C0 = 2 * Math.PI * 42;
  const ring = (v, mx, col) => `<svg viewBox="0 0 100 100" width="104" height="104" role="img" aria-label="${v} of ${mx}" style="display:block;margin:0 auto"><circle cx="50" cy="50" r="42" fill="none" stroke="var(--ln)" stroke-width="9"/><circle cx="50" cy="50" r="42" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${C0 * v / mx} ${C0}" transform="rotate(-90 50 50)"/><text x="50" y="55" text-anchor="middle" font-size="20" font-weight="700" fill="var(--tx)">${v}m</text></svg>`;
  const bar = v => `<div style="height:8px;border-radius:8px;background:var(--ln);overflow:hidden;margin:6px 0 3px"><i style="display:block;height:100%;width:${Math.max(0, Math.min(100, v))}%;background:var(--tx)"></i></div>`;
  // All numbers, worked out once from the Mission log and plan (nothing stored here).
  function calc() {
    const M = g.MISSION, log = M && M.log ? M.log() : {}, sm = M && M.summary ? M.summary() : { made: false };
    const now = iso(new Date()), NB = BL().length, blk = d => Math.min(NB, Math.max(0, +log[d] || 0)), min = d => BL().slice(0, blk(d)).reduce((a, b) => a + b[1], 0);
    const bd = blk(now), core = min(now), wk = [0, 1, 2, 3, 4, 5, 6].map(i => addD(now, i - 6)), mon = addD(now, -((d2(now).getDay() + 6) % 7)), wkMS = [0, 1, 2, 3, 4, 5, 6].map(i => addD(mon, i)), full = wkMS.filter(d => d <= now && blk(d) === NB).length;
    let st = 0; for (let i = blk(now) === NB ? 0 : 1; blk(addD(now, -i)) === NB; i++) st++;
    return { log, sm, now, NB, blk, min, bd, core, wk, wkMS, full, st };
  }
  const dayCard = D => `<div class="card"><div style="display:flex;gap:10px;align-items:center"><div style="flex:1">${ring(D.core, 60, 'var(--ok,#2f9e5f)')}</div><div style="flex:1"><div style="font:700 28px/1 Georgia,serif">${D.core}/60</div><div class="mut" style="margin:2px 0 8px">minute Core time</div>${BL().map((b, i) => b[0]).map((m, i) => `<div style="font-size:13px;opacity:${i < D.bd ? 1 : .45}">${i < D.bd ? '&#10003; ' : ''}${m}</div>`).join('')}</div></div></div>`;
  const weekGoal = D => `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><b>${D.full} / 7 din poore</b><span class="mut">Streak: ${D.st} din</span></div>${bar(D.full / 7 * 100)}<div style="display:flex;gap:6px;margin-top:10px">${D.wkMS.map(d => `<div style="flex:1;text-align:center;font-size:12px;opacity:${d > D.now ? .45 : 1}" class="mut"><i style="display:block;width:100%;aspect-ratio:1;border-radius:50%;border:1.6px solid ${D.blk(d) === D.NB ? 'var(--tx)' : 'var(--ln)'};background:${D.blk(d) === D.NB ? 'var(--tx)' : 'none'};margin-bottom:3px"></i>${DAYN[d2(d).getDay()]}</div>`).join('')}</div></div>`;
  const weekChart = D => `<div class="card"><svg viewBox="0 0 330 120" width="100%" role="img" aria-label="Core minutes, last 7 days">${D.wk.map((d, i) => `<rect x="${i * 47 + 8}" y="${100 - D.min(d) * 1.4}" width="30" height="${Math.max(2, D.min(d) * 1.4)}" rx="6" fill="var(--tx)" opacity="${i === 6 ? 1 : .55}"/><text x="${i * 47 + 23}" y="116" text-anchor="middle" font-size="12" fill="var(--mut)">${DAYN[d2(d).getDay()]}</text>`).join('')}</svg></div>`;
  function journey(D) {
    const { sm, log, now, NB, blk } = D;
    let plan = '<p class="mut" style="margin:0">Mission abhi banaya nahi. Mission page par Mission Maker se banao.</p>';
    if (sm.made && sm.start) {
      const so = Math.max(0, gap(now, sm.start) + 1), ok = Object.keys(log).filter(d => d >= sm.start && blk(d) === NB).length, left = sm.exam ? Math.max(0, gap(sm.exam, now)) : null;
      plan = `<div style="display:flex;justify-content:space-between"><b>${ok} din poore</b><span class="mut">${so} din mein se</span></div>${bar(so ? ok / so * 100 : 0)}${left != null ? `<p class="mut" style="margin:0">Exam mein ${left} din baaki.</p>` : ''}`;
    }
    return `<div class="card">${plan}</div>`;
  }
  // This month (Core): days finished so far, minutes, streak and a Monday-first calendar of dots.
  function monthCard(D) {
    const { now, NB, blk, min } = D, y = +now.slice(0, 4), m = +now.slice(5, 7), dim = new Date(y, m, 0).getDate(), ym = now.slice(0, 7);
    const days = Array.from({ length: dim }, (_, i) => ym + '-' + p2(i + 1)), elapsed = +now.slice(8);
    const fullM = days.filter(d => d <= now && blk(d) === NB).length, mins = days.filter(d => d <= now).reduce((a, d) => a + min(d), 0), off = (d2(ym + '-01').getDay() + 6) % 7;
    const cell = d => { const ok = blk(d) === NB; return `<i style="display:flex;align-items:center;justify-content:center;aspect-ratio:1;border-radius:50%;font-size:11px;font-style:normal;border:1.6px solid ${ok ? 'var(--tx)' : 'var(--ln)'};background:${ok ? 'var(--tx)' : 'none'};color:${ok ? 'var(--card)' : 'var(--mut)'};opacity:${d > now ? .45 : 1}">${+d.slice(8)}</i>`; };
    return `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><b>${fullM} / ${elapsed} din poore</b><span class="mut">Streak: ${D.st} din</span></div>${bar(elapsed ? fullM / elapsed * 100 : 0)}<p class="mut" style="margin:0 0 8px">${mins} minute Core time is mahine</p><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;text-align:center;font-size:12px" class="mut">${['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map(x => `<span>${x}</span>`).join('')}${'<span></span>'.repeat(off)}${days.map(cell).join('')}</div></div>`;
  }
  // Why days were missed (the student's own taps, see MISSION.setReason). Nothing is drawn when there is none, so the pages look as before until a reason exists.
  function reasonCard(D, scope) {
    const M = g.MISSION; if (!M || typeof M.reasons !== 'function' || typeof M.reasonList !== 'function') return '';
    const R = M.reasons(), L = M.reasonList(), name = c => (L.find(x => x[0] === c) || [0, c])[1];
    if (scope === 'day') {
      const rows = [[D.now, 'Aaj'], [addD(D.now, -1), 'Kal']].filter(x => R[x[0]]).map(x => `<div style="display:flex;justify-content:space-between"><span class="mut">${x[1]}</span><b>${esc(name(R[x[0]]))}</b></div>`);
      return rows.length ? `<h2 class="sec">Miss hone ka kaaran</h2><div class="card">${rows.join('')}</div>` : '';
    }
    const days = scope === 'weekly' ? D.wkMS.filter(d => d <= D.now) : Array.from({ length: +D.now.slice(8) }, (_, i) => D.now.slice(0, 7) + '-' + p2(i + 1)), cnt = {};
    days.forEach(d => { if (R[d]) cnt[R[d]] = (cnt[R[d]] || 0) + 1; });
    const rows = L.filter(x => cnt[x[0]]).sort((a, b) => cnt[b[0]] - cnt[a[0]]).map(x => `<div style="display:flex;justify-content:space-between"><span>${esc(x[1])}</span><b>${cnt[x[0]]} din</b></div>`);
    return rows.length ? `<h2 class="sec">Miss hone ke kaaran</h2><div class="card">${rows.join('')}</div>` : '';
  }
  const SUB = 'Sirf dekhne ke liye. Ye sab Mission ke blocks se bana hai. Esperto 15, AI Test 15 aur Mixed Activity 30 minute.';
  // The full Overview (unchanged)
  function viewHTML() {
    const D = calc();
    return `<div data-dash><h1 style="font-size:26px;margin-top:14px">Dashboard</h1><p class="mut" style="margin:0 0 10px">${SUB}</p>
    <h2 class="sec">Aaj</h2>${dayCard(D)}
    <h2 class="sec">Is hafte ka lakshya (Somvaar se Ravivaar)</h2>${weekGoal(D)}
    <h2 class="sec">Pichhle 7 din (Core minute)</h2>${weekChart(D)}
    <h2 class="sec">Mission ka safar</h2>${journey(D)}</div>`;
  }
  // The Core half of the Meri progress Day / Weekly / Monthly tabs (the Extra half comes from MEXTRA.progressHTML)
  function scopeHTML(scope) {
    const D = calc(), name = { day: 'Day', weekly: 'Weekly', monthly: 'Monthly' }[scope] || 'Day';
    const core = scope === 'weekly' ? `${weekGoal(D)}<h2 class="sec">Pichhle 7 din (Core minute)</h2>${weekChart(D)}` : scope === 'monthly' ? monthCard(D) : dayCard(D);
    return `<div data-dash data-dash-scope="${esc(scope)}"><h1 style="font-size:26px;margin-top:14px">${name} Dashboard</h1><p class="mut" style="margin:0 0 10px">${SUB}</p><h2 class="sec">Core</h2>${core}${reasonCard(D, scope)}</div>`;
  }
  g.DASH = { viewHTML, scopeHTML };
})();
