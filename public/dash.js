// public/dash.js - "Meri progress" Dashboard (view only). Reads only data already on this phone: days studied (WEEKLY.mark), chapter Test results
// (localStorage orbit.chtest.<uid>) and Recall marks (RECALL). Nothing is sent anywhere. Where there is no data it says so; no sample numbers.
(function () {
  const g = typeof window !== 'undefined' ? window : globalThis;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const uid = () => (typeof USER !== 'undefined' && USER && USER.uid) || '';
  const p2 = n => String(n).padStart(2, '0');
  const iso = d => d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
  const addD = (t, k) => { const d = new Date(t + 'T00:00:00'); d.setDate(d.getDate() + k); return iso(d); };
  const DAYN = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  const rd = (k, f) => { try { const v = JSON.parse(g.localStorage.getItem(k) || 'null'); return v == null ? f : v; } catch (e) { return f; } };
  const days = () => { const a = rd('orbit.study.' + uid(), []); return Array.isArray(a) ? a.filter(x => /^\d{4}-\d{2}-\d{2}$/.test(x)) : []; };
  const tests = () => { const o = rd('orbit.chtest.' + uid(), {}), out = []; if (o && typeof o === 'object') Object.keys(o).forEach(k => (Array.isArray(o[k]) ? o[k] : []).forEach(r => { if (r && typeof r.p === 'number') out.push({ k, p: r.p, at: +r.at || 0 }); })); return out.sort((a, b) => a.at - b.at); };
  function title(k) {
    const [cid, no] = String(k).split('|');
    try { const c = (g.DATA && g.DATA.courses || []).find(x => x.id === cid), h = c && c.chapters.find(x => String(x.no) === String(no)); if (c && h) return (c.subject || c.title || cid) + ', chapter ' + h.no; } catch (e) {}
    return String(k).replace('|', ', chapter ');
  }
  const C0 = 2 * Math.PI * 42;
  const ring = (v, label, col) => `<svg viewBox="0 0 100 100" width="104" height="104" role="img" aria-label="${esc(label)}" style="display:block;margin:0 auto"><circle cx="50" cy="50" r="42" fill="none" stroke="var(--ln)" stroke-width="9"/><circle cx="50" cy="50" r="42" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${C0 * Math.max(0, Math.min(100, v)) / 100} ${C0}" transform="rotate(-90 50 50)"/><text x="50" y="55" text-anchor="middle" font-size="20" font-weight="700" fill="var(--tx)">${Math.round(v)}%</text></svg>`;
  const none = t => `<p class="mut" style="margin:0">${t}</p>`;
  function viewHTML() {
    const now = iso(new Date()), ds = new Set(days());
    const wk = [0, 1, 2, 3, 4, 5, 6].map(i => addD(now, i - 6)), done = wk.filter(d => ds.has(d)).length;
    let st = 0; for (let i = ds.has(now) ? 0 : 1; ds.has(addD(now, -i)); i++) st++;
    const T = tests(), last = T[T.length - 1], trend = T.slice(-6);
    const pts = trend.map((r, i) => (10 + i * (trend.length > 1 ? 310 / (trend.length - 1) : 0)) + ',' + (70 - r.p * .6)).join(' ');
    const seen = [], keys = []; (g.RECALL && RECALL.history ? RECALL.history() : []).slice().reverse().forEach(x => { if (x && x.k && !seen.includes(x.k)) { seen.push(x.k); keys.push(x.k); } });
    const ch = keys.slice(0, 4).map(k => [k, RECALL.mastery(k)]).filter(x => x[1] != null), weak = ch.slice().sort((a, b) => a[1] - b[1])[0];
    return `<div data-dash><h1 style="font-size:26px;margin-top:14px">Dashboard</h1><p class="mut" style="margin:0 0 10px">Sirf dekhne ke liye. Ye sab is phone ka data hai.</p>
    <h2 class="sec">Aaj</h2><div class="card"><b>${ds.has(now) ? 'Aaj padhai ho gayi' : 'Aaj abhi padhai nahi hui'}</b><p class="mut" style="margin:4px 0 0">${ds.has(now) ? 'Shabash. Kal bhi chalu rakho.' : 'Koi chapter kholo, din gin liya jaayega.'}</p></div>
    <h2 class="sec">Is hafte ka lakshya</h2><div class="card"><div style="display:flex;justify-content:space-between"><b>${done} / 7 din padhai</b><span class="mut">Streak: ${st} din</span></div><div style="height:8px;border-radius:8px;background:var(--ln);overflow:hidden;margin:8px 0"><i style="display:block;height:100%;width:${done / 7 * 100}%;background:var(--tx)"></i></div><div style="display:flex;gap:6px">${wk.map(d => `<div style="flex:1;text-align:center;font-size:12px" class="mut"><i style="display:block;aspect-ratio:1;border-radius:50%;border:1.6px solid ${ds.has(d) ? 'var(--tx)' : 'var(--ln)'};background:${ds.has(d) ? 'var(--tx)' : 'none'};margin-bottom:3px"></i>${DAYN[new Date(d + 'T00:00:00').getDay()]}</div>`).join('')}</div></div>
    <h2 class="sec">Test ka score</h2><div class="card">${last ? `<div style="display:flex;gap:12px;align-items:center"><div style="flex:1">${ring(last.p, 'Pichhla score ' + last.p + ' percent', '#6a5cf0')}</div><div style="flex:1"><div class="mut">Pichhla score</div>${trend.length > 1 ? `<svg viewBox="0 0 330 80" width="100%" role="img" aria-label="Score trend"><polyline points="${pts}" fill="none" stroke="#6a5cf0" stroke-width="3" stroke-linejoin="round"/></svg>` : ''}<div class="mut">${esc(title(last.k))}</div></div></div>` : none('Abhi koi Test nahi diya. Chapter ka Test dene par score yahan dikhega.')}</div>
    <h2 class="sec">Chapter ki taiyari</h2><div class="card">${ch.length ? ch.map(c => `<div style="margin-bottom:10px"><div style="display:flex;justify-content:space-between"><span>${esc(title(c[0]))}</span><b>${c[1]}%</b></div><div style="height:8px;border-radius:8px;background:var(--ln);overflow:hidden;margin:6px 0 3px"><i style="display:block;height:100%;width:${c[1]}%;background:var(--tx)"></i></div>${c[1] < 50 ? '<span style="font-size:12px;color:#c8472f;font-weight:700">Kamzor, pehle ise karo</span>' : ''}</div>`).join('') + `<p class="mut" style="margin:0">Kal ke liye suggestion: ${esc(title(weak[0]))} (${weak[1]}%).</p>` : none('Abhi koi Recall check nahi hua. Recall karne par chapter ki taiyari yahan dikhegi.')}</div></div>`;
  }
  g.DASH = { viewHTML, _t: { days, tests, title } };
})();
