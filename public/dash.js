// public/dash.js - "Meri progress" Dashboard (view only). Same layout as the Orbit Mission prototype. SAMPLE DATA for now (the page says so); only today's Core time follows the Mission blocks done today.
(function () {
  const g = typeof window !== 'undefined' ? window : globalThis;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const p2 = n => String(n).padStart(2, '0');
  const iso = d => d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
  const addD = (t, k) => { const d = new Date(t + 'T00:00:00'); d.setDate(d.getDate() + k); return iso(d); };
  const d2 = t => new Date(t + 'T00:00:00');
  const DAYN = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  const MS = ['Esperto', 'Video / Audio', 'AI Test', 'Mixed Activity'];
  const C0 = 2 * Math.PI * 42;
  const ring = (v, mx, col) => `<svg viewBox="0 0 100 100" width="104" height="104" role="img" aria-label="${v} of ${mx}" style="display:block;margin:0 auto"><circle cx="50" cy="50" r="42" fill="none" stroke="var(--ln)" stroke-width="9"/><circle cx="50" cy="50" r="42" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${C0 * v / mx} ${C0}" transform="rotate(-90 50 50)"/><text x="50" y="55" text-anchor="middle" font-size="20" font-weight="700" fill="var(--tx)">${v}${mx === 60 ? 'm' : '%'}</text></svg>`;
  function viewHTML() {
    const now = iso(new Date()), bd = (g.MISSION && MISSION.blocksDone) ? MISSION.blocksDone() : 0, core = Math.min(60, bd * 15);
    const prev = [60, 60, 45, 60, 30, 60], wk = prev.map((m, i) => [addD(now, i - 6), m]).concat([[now, core]]);
    const full = wk.filter(x => x[1] >= 60).length; let st = 0; for (let i = wk.length - (core > 0 ? 1 : 2); i >= 0 && wk[i][1] > 0; i--) st++;
    const ts = [52, 58, 55, 66, 72, 78], last = ts[ts.length - 1], pts = ts.map((v, i) => (10 + i * 56) + ',' + (70 - v * .6)).join(' ');
    const ch = [['Science, chapter 1', 82], ['Maths, chapter 3', 41], ['Social Science, chapter 2', 67]], weak = ch.slice().sort((a, b) => a[1] - b[1])[0];
    const bar = v => `<div style="height:8px;border-radius:8px;background:var(--ln);overflow:hidden;margin:6px 0 3px"><i style="display:block;height:100%;width:${v}%;background:var(--tx)"></i></div>`;
    return `<div data-dash><h1 style="font-size:26px;margin-top:14px">Dashboard</h1><p class="mut" style="margin:0 0 10px">Sirf dekhne ke liye. Isse Core time nahi badhta. Sample data.</p>
    <h2 class="sec">Aaj</h2><div class="card"><div style="display:flex;gap:10px;align-items:center"><div style="flex:1">${ring(core, 60, 'var(--ok,#2f9e5f)')}</div><div style="flex:1"><div style="font:700 28px/1 Georgia,serif">${core}/60</div><div class="mut" style="margin:2px 0 8px">minute Core time</div>${MS.map((m, i) => `<div style="font-size:13px;opacity:${i < bd ? 1 : .45}">${i < bd ? '&#10003; ' : ''}${m}</div>`).join('')}</div></div></div>
    <h2 class="sec">Is hafte ka lakshya</h2><div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><b>${full} / 7 din poore</b><span class="mut">Streak: ${st} din</span></div>${bar(full / 7 * 100)}<div style="display:flex;gap:6px;margin-top:10px">${wk.map(x => `<div style="flex:1;text-align:center;font-size:12px" class="mut"><i style="display:block;width:100%;aspect-ratio:1;border-radius:50%;border:1.6px solid ${x[1] >= 60 ? 'var(--tx)' : 'var(--ln)'};background:${x[1] >= 60 ? 'var(--tx)' : 'none'};margin-bottom:3px"></i>${DAYN[d2(x[0]).getDay()]}</div>`).join('')}</div></div>
    <h2 class="sec">Pichhle 7 din (Core minute)</h2><div class="card"><svg viewBox="0 0 330 120" width="100%" role="img" aria-label="Core minutes, last 7 days">${wk.map((x, i) => `<rect x="${i * 47 + 8}" y="${100 - x[1] * 1.4}" width="30" height="${Math.max(2, x[1] * 1.4)}" rx="6" fill="var(--tx)" opacity="${i === 6 ? 1 : .55}"/><text x="${i * 47 + 23}" y="116" text-anchor="middle" font-size="12" fill="var(--mut)">${DAYN[d2(x[0]).getDay()]}</text>`).join('')}</svg></div>
    <h2 class="sec">AI Test</h2><div class="card"><div style="display:flex;gap:12px;align-items:center"><div style="flex:1">${ring(last, 100, '#6a5cf0')}</div><div style="flex:1"><div class="mut">Pichhla score</div><svg viewBox="0 0 330 80" width="100%" role="img" aria-label="Score trend"><polyline points="${pts}" fill="none" stroke="#6a5cf0" stroke-width="3" stroke-linejoin="round"/></svg><div class="mut">Level: Mixed sawaal</div></div></div></div>
    <h2 class="sec">Chapter ki taiyari</h2><div class="card">${ch.map(c => `<div style="margin-bottom:10px"><div style="display:flex;justify-content:space-between"><span>${esc(c[0])}</span><b>${c[1]}%</b></div>${bar(c[1])}${c[1] < 50 ? '<span style="font-size:12px;color:#c8472f;font-weight:700">Kamzor, pehle ise karo</span>' : ''}</div>`).join('')}<p class="mut" style="margin:0">Kal ke liye suggestion: ${esc(weak[0])} (${weak[1]}%).</p></div></div>`;
  }
  g.DASH = { viewHTML };
})();
