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
  function viewHTML() {
    const M = g.MISSION, log = M && M.log ? M.log() : {}, sm = M && M.summary ? M.summary() : { made: false };
    const now = iso(new Date()), NB = BL().length, blk = d => Math.min(NB, Math.max(0, +log[d] || 0)), min = d => BL().slice(0, blk(d)).reduce((a, b) => a + b[1], 0);
    const bd = blk(now), core = min(now), wk = [0, 1, 2, 3, 4, 5, 6].map(i => addD(now, i - 6)), mon = addD(now, -((d2(now).getDay() + 6) % 7)), wkMS = [0, 1, 2, 3, 4, 5, 6].map(i => addD(mon, i)), full = wkMS.filter(d => d <= now && blk(d) === NB).length;
    let st = 0; for (let i = blk(now) === NB ? 0 : 1; blk(addD(now, -i)) === NB; i++) st++;
    let plan = '<p class="mut" style="margin:0">Mission abhi banaya nahi. Mission page par Mission Maker se banao.</p>';
    if (sm.made && sm.start) {
      const so = Math.max(0, gap(now, sm.start) + 1), ok = Object.keys(log).filter(d => d >= sm.start && blk(d) === NB).length, left = sm.exam ? Math.max(0, gap(sm.exam, now)) : null;
      plan = `<div style="display:flex;justify-content:space-between"><b>${ok} din poore</b><span class="mut">${so} din mein se</span></div>${bar(so ? ok / so * 100 : 0)}${left != null ? `<p class="mut" style="margin:0">Exam mein ${left} din baaki.</p>` : ''}`;
    }
    return `<div data-dash><h1 style="font-size:26px;margin-top:14px">Dashboard</h1><p class="mut" style="margin:0 0 10px">Sirf dekhne ke liye. Ye sab Mission ke blocks se bana hai. Esperto 15, AI Test 15 aur Mixed Activity 30 minute.</p>
    <h2 class="sec">Aaj</h2><div class="card"><div style="display:flex;gap:10px;align-items:center"><div style="flex:1">${ring(core, 60, 'var(--ok,#2f9e5f)')}</div><div style="flex:1"><div style="font:700 28px/1 Georgia,serif">${core}/60</div><div class="mut" style="margin:2px 0 8px">minute Core time</div>${BL().map((b, i) => b[0]).map((m, i) => `<div style="font-size:13px;opacity:${i < bd ? 1 : .45}">${i < bd ? '&#10003; ' : ''}${m}</div>`).join('')}</div></div></div>
    <h2 class="sec">Is hafte ka lakshya (Somvaar se Ravivaar)</h2><div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><b>${full} / 7 din poore</b><span class="mut">Streak: ${st} din</span></div>${bar(full / 7 * 100)}<div style="display:flex;gap:6px;margin-top:10px">${wkMS.map(d => `<div style="flex:1;text-align:center;font-size:12px;opacity:${d > now ? .45 : 1}" class="mut"><i style="display:block;width:100%;aspect-ratio:1;border-radius:50%;border:1.6px solid ${blk(d) === NB ? 'var(--tx)' : 'var(--ln)'};background:${blk(d) === NB ? 'var(--tx)' : 'none'};margin-bottom:3px"></i>${DAYN[d2(d).getDay()]}</div>`).join('')}</div></div>
    <h2 class="sec">Pichhle 7 din (Core minute)</h2><div class="card"><svg viewBox="0 0 330 120" width="100%" role="img" aria-label="Core minutes, last 7 days">${wk.map((d, i) => `<rect x="${i * 47 + 8}" y="${100 - min(d) * 1.4}" width="30" height="${Math.max(2, min(d) * 1.4)}" rx="6" fill="var(--tx)" opacity="${i === 6 ? 1 : .55}"/><text x="${i * 47 + 23}" y="116" text-anchor="middle" font-size="12" fill="var(--mut)">${DAYN[d2(d).getDay()]}</text>`).join('')}</svg></div>
    <h2 class="sec">Mission ka safar</h2><div class="card">${plan}</div></div>`;
  }
  g.DASH = { viewHTML };
})();
