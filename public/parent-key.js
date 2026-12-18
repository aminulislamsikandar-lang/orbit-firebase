// public/parent-key.js  -  Parent-assisted BYOK (BYOAK) for Orbit: the key + consent logic and the "BYOAK" page (sidebar item).
// Several keys can be added (Lite 1, Pro 3, Pro Max 3, Ultra Pro Max up to 20; the limit comes from PLAN.state.keyLimit). Orbit tries them in turn when one runs out of quota.
// Loaded in index.html (after cloud.js). index.html calls PARENT_KEY.setUser(uid) on login / logout and PARENT_KEY.viewHTML() for the page.
//
// The Gemini keys live ONLY on this device, saved PER LOGGED-IN ACCOUNT (a second student on the same phone never sees or uses it).
// They are sent to the Orbit server in the X-User-Key (first key) and X-User-Keys (the others, comma separated) headers on AI calls and are never stored or logged there.
(function () {
  'use strict';
  const g = window;
  const PREFIX = 'orbit.pk.';                                // first key, one slot per account: orbit.pk.<uid>
  const PREFIX_X = 'orbit.pkx.';                             // the other remembered keys (JSON array): orbit.pkx.<uid>
  const LEGACY = ['orbit.userKey', 'orbit.userKey.on'];      // the first version used ONE slot for everybody: removed, never reused
  const KEY_RE = /^[A-Za-z0-9][A-Za-z0-9._-]{19,299}$/;
  const GOOGLE_LINK = 'https://aistudio.google.com/apikey';
  const CONSENT_VERSION = 2;
  const get = k => { try { return g.localStorage.getItem(k) || ''; } catch (e) { return ''; } };
  const set = (k, v) => { try { v ? g.localStorage.setItem(k, v) : g.localStorage.removeItem(k); } catch (e) {} };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const redraw = () => { if (typeof g.draw === 'function') g.draw(); };

  const ERR = {
    bad_format: 'Ye key sahi nahi lag rahi. Poori key copy karke paste karein (beech mein space nahi hona chahiye).',
    invalid: 'Google ne ye key accept nahi ki. Naya key banakar try karein.',
    quota: 'Is key ki aaj ki free limit khatam ho gayi hai. Kal dobara chalega.',
    busy: 'Google abhi busy hai, key theek lag rahi hai. 1-2 minute baad dobara try karein.',
    net: 'Internet nahi hai. Net chalu karke dobara try karein.',
    login: 'Pehle bacche ke account se log in karein.',
    consent: 'Parent ki haan save nahi ho paayi. Internet check karke dobara try karein. Key save nahi hui.',
    dup: 'Ye key pehle se juri hui hai.'
  };
  const STEPS = [
    'Neeche ka button dabakar Google ka page kholein. Apne (parent ke) Gmail se login karein.',
    '"Create API key" dabayein. Naya project banane ko kahe to bana lein.',
    'Jo lamba code aaye, "Copy" dabayein.',
    'Bacche ke phone par Orbit kholein: Menu > BYOAK. Wahan key paste karein.'
  ];
  const WARN = [
    'Billing (paise wala option) on mat karein. Free key hi kaafi hai. Free key ki roz ki limit hoti hai; poori ho jaye to kal tak ruk jayein.',
    'Ye key kisi ke saath share mat karein (WhatsApp group mein bhi nahi).',
    'Keys sirf is phone par rehti hain, Orbit ke database mein nahi. "Hatayein" se kabhi bhi hata sakte hain. Chahein to Google AI Studio se key delete bhi kar dein.'
  ];
  const ytId = s => { s = String(s || '').trim(); const m = s.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/); return m ? m[1] : (/^[\w-]{11}$/.test(s) ? s : ''); };

  const ICON = { plus: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px;margin-right:6px"><path d="M12 5v14M5 12h14"/></svg>',
    ext: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px;margin-left:6px"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>' };

  const PK = {
    uid: '',
    _mem: [],                                               // keys of a student who did not tick "remember": memory only, gone when the tab closes
    st: { lang: 'hi', consent: false, remember: true, key: '', show: false, busy: false, msg: '', err: false, adding: false },
    CONSENT_TEXT: 'Main (parent) samajhta/samajhti hoon: bacche ka jawab (likha hua text, ya bolne par uski chhoti awaaz recording) Google ko bheja jayega taaki AI use check kare. Orbit awaaz save nahi karta, sirf text aur score save karta hai. Google ki free key par bheja gaya text ya awaaz Google apne product behtar banane ke liye use kar sakta hai. Isliye bacche ka naam, school ya phone number kabhi nahi bheja jata.',
    CONSENT_VERSION,
    STEPS, WARN, ERR, GOOGLE_LINK,

    // index.html calls this whenever Firebase tells it who is logged in (uid, or '' when logged out).
    setUser(uid) {
      uid = uid || '';
      LEGACY.forEach(k => set(k, ''));
      if (uid === PK.uid) return;
      PK.uid = uid; PK._mem = [];
      Object.assign(PK.st, { key: '', consent: false, show: false, busy: false, msg: '', err: false, adding: false });
    },
    _name: () => (PK.uid ? PREFIX + PK.uid : ''),
    // Keys saved on this device (first slot + the JSON list), then the memory-only ones. All valid-looking, no duplicates.
    rem() {
      const n = PK._name(); if (!n) return [];
      const a = [], first = get(n); if (first) a.push(first);
      try { const x = JSON.parse(get(PREFIX_X + PK.uid) || '[]'); if (Array.isArray(x)) x.forEach(k => { if (typeof k === 'string' && KEY_RE.test(k) && !a.includes(k)) a.push(k); }); } catch (e) { /* a broken list is ignored */ }
      return a;
    },
    _write(list) { set(PK._name(), list[0] || ''); set(PREFIX_X + PK.uid, list.length > 1 ? JSON.stringify(list.slice(1)) : ''); },
    keys() { if (!PK.uid) return []; const a = PK.rem(); PK._mem.forEach(k => { if (!a.includes(k)) a.push(k); }); return a; },
    key() { const n = PK._name(); return n ? get(n) : ''; },
    current() { return PK.keys()[0] || ''; },
    count() { return PK.keys().length; },
    has() { return PK.count() > 0; },
    mask(i) { const k = PK.keys()[i || 0]; return k ? '••••' + k.slice(-4) : ''; },
    // How many keys this plan may hold: from the server's plan answer (Lite 1, Pro 3, Pro Max 3, Ultra Pro Max 20). Plan not read yet: 3.
    limit() { const P = g.PLAN, S = P && P.state; return S && S.ready && S.keyLimit > 0 ? S.keyLimit : 3; },
    tier() { const P = g.PLAN, S = P && P.state; return S && S.ready && S.tier ? S.tier : ''; },
    canAdd() { return PK.count() < PK.limit(); },
    limitMsg() {
      const t = PK.tier(), n = PK.limit();
      return t === 'lite' ? 'Lite plan mein sirf 1 key jud sakti hai. Zyada keys ke liye Upgrade karein.'
        : t === 'pro' || t === 'promax' ? (t === 'pro' ? 'Pro' : 'Pro Max') + ' plan mein ' + n + ' keys tak jud sakti hain. Zyada keys Ultra Pro Max mein milti hain.'
        : 'Itni keys ek saath nahi jud sakti. Ek key hatakar dusri jodein.';
    },
    // Adds one key (never replaces). Throws a friendly message when the format is wrong, it is already added, or the plan's key limit is reached.
    add(key, remember) {
      key = String(key || '').replace(/\s+/g, '');
      if (!PK.uid) throw new Error(ERR.login);
      if (!KEY_RE.test(key)) throw new Error(ERR.bad_format);
      const all = PK.keys();
      if (all.includes(key)) throw new Error(ERR.dup);
      if (all.length >= PK.limit()) throw new Error(PK.limitMsg());
      if (remember) { PK._write(PK.rem().concat(key)); if (PK.rem().indexOf(key) < 0) PK._mem.push(key); }   // storage blocked (private mode)? keep it in memory for this tab instead of losing it silently
      else PK._mem.push(key);                              // not ticked: never written to the device
    },
    // Replaces everything with this one key (the old single-key behaviour).
    save(key, remember) { if (!PK.uid) throw new Error(ERR.login); PK.disconnect(); PK.add(key, remember); },
    remove(i) {
      const k = PK.keys()[i]; if (!k) return;
      PK._mem = PK._mem.filter(x => x !== k);
      PK._write(PK.rem().filter(x => x !== k));
    },
    disconnect() { PK._mem = []; if (PK.uid) PK._write([]); },
    // Add to every AI request: fetch(url, { headers: { ...PK.headers(), ... } })
    // Relay: while an AI request is open, this phone answers the server's "please call Google for me" jobs (the server's own IP can be refused by Google).
    // Wrap every AI request: PARENT_KEY.withRelay(() => fetch(...)). No key on this phone: the function just runs.
    _relayN: 0, _relayJobs: 0, _relayBusy: false, _relayKeys: null,
    // keys (optional): use exactly these keys for the relay jobs (the "Test key" button tests a key that is not saved yet).
    async withRelay(fn, keys) {
      if (!(keys && keys.length) && !PK.has()) return fn();
      if (!g.CLOUD || !g.CLOUD.token) return fn();
      PK._relayN++; if (keys && keys.length) PK._relayKeys = keys; PK._relayPoll();
      try { return await fn(); } finally { PK._relayN--; if (keys && keys.length) PK._relayKeys = null; }
    },
    async _relayPoll() {
      if (PK._relayBusy) return;
      PK._relayBusy = true;
      try {
        while (PK._relayN > 0) {
          while (PK._relayJobs >= 3) await new Promise(ok => setTimeout(ok, 300));   // at most 3 Google calls at a time from this phone
          let job = null; const t0 = Date.now();
          try {
            const tok = await g.CLOUD.token();
            const r = await g.fetch((g.ORBIT_API || '') + '/api/relay/next', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: '{}', signal: AbortSignal.timeout(30000) });
            job = r.ok ? ((await r.json().catch(() => ({}))).job || null) : null;
            if (!r.ok) await new Promise(ok => setTimeout(ok, 1500));
          } catch (e) { await new Promise(ok => setTimeout(ok, 1500)); }
          if (job) { PK._relayJobs++; PK._relayDo(job).finally(() => { PK._relayJobs--; }); }   // not awaited: the server may hand over a second model's job (hedging) while the first is still waiting for Google
          else if (Date.now() - t0 < 500) await new Promise(ok => setTimeout(ok, 1000));   // answered at once with no job: do not spin
        }
      } finally { PK._relayBusy = false; }
    },
    async _relayDo(job) {
      const keys = PK._relayKeys || PK.keys(), key = keys[job.keyIdx] || keys[0];
      let status = 0, text = '';
      try {
        if (key && /^[A-Za-z0-9._-]{1,80}$/.test(String(job.model || ''))) {
          const r = await g.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + job.model + ':generateContent', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(job.body), signal: AbortSignal.timeout(job.reqMs || 30000) });
          status = r.status; text = await r.text();
        }
      } catch (e) { status = e && e.name === 'TimeoutError' ? 504 : 0; text = ''; }   // Google too slow: 504 (the server moves to the next model); no internet / blocked: 0 makes the server call Google itself
      try {
        const tok = await g.CLOUD.token();
        await g.fetch((g.ORBIT_API || '') + '/api/relay/result', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify({ id: job.id, status, text }), signal: AbortSignal.timeout(30000) });
      } catch (e) { /* the server times out and calls Google itself */ }
    },
    // First key in X-User-Key, the others (comma separated) in X-User-Keys: the server tries them in turn when one runs out of quota.
    headers() { const k = PK.keys(); if (!k.length) return {}; const h = { 'X-User-Key': k[0] }; if (k.length > 1) h['X-User-Keys'] = k.slice(1).join(','); return h; },

    // "Test key": the server pings Google once with the key; it is not stored or logged. Needs the Firebase login (window.CLOUD.token()).
    async test(key) {
      key = String(key || PK.current() || '').replace(/\s+/g, '');
      if (!KEY_RE.test(key)) return { ok: false, msg: ERR.bad_format };
      try {
        const tok = await g.CLOUD.token();
        const r = await PK.withRelay(() => g.fetch((g.ORBIT_API || '') + '/api/byok/test', { method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok, 'X-User-Key': key }, body: '{}' }), [key]);
        const j = await r.json().catch(() => ({}));
        return r.ok ? { ok: true, msg: 'Key sahi hai. Ab Orbit mein AI check chalega.' } : { ok: false, busy: !ERR[j.code] || j.code === 'busy', msg: ERR[j.code] || ERR.busy };
      } catch (e) { return { ok: false, msg: ERR.net }; }
    },

    // Parent's consent -> Firestore users/{uid}/consent/byok (written by cloud.js consentSet). The key is NOT saved if this fails.
    async saveConsent() {
      if (!g.CLOUD || !g.CLOUD.consentSet) throw new Error('consent');
      await g.CLOUD.consentSet({ version: CONSENT_VERSION, text: PK.CONSENT_TEXT });
    },

    // WhatsApp "Parent ko bhejo" button (opens WhatsApp with a ready message).
    whatsappUrl() {
      const link = g.location.origin + '/?parent-setup=1';
      const msg = 'Namaste. Mera bachha Orbit mein AI se apna jawab check karega. Iske liye ek free Google key chahiye, 5 minute lagenge. Is link par video aur steps hain: ' + link;
      return 'https://wa.me/?text=' + encodeURIComponent(msg);
    },

    // The page is a normal Orbit screen (follows light / dark theme). Sidebar: go('ai'). Parents without a login see the guide only (?parent-setup=1).
    openPage() { if (typeof g.go === 'function') g.go('ai'); },

    videoHTML(lang) {
      const u = String(((g.ORBIT_AI_VIDEOS || {})[lang]) || '').trim(), box = 'width:100%;aspect-ratio:16/9;border:0;border-radius:12px;margin-top:8px;background:rgba(128,128,128,.15)';
      if (/^(https:\/\/|\/)\S+\.(mp4|webm)(\?\S*)?$/i.test(u)) return `<video controls playsinline preload="metadata" src="${esc(u)}" style="${box}"></video>`;
      const id = ytId(u);
      if (id) return `<iframe src="https://www.youtube-nocookie.com/embed/${id}" title="Gemini key tutorial" loading="lazy" allowfullscreen style="${box}"></iframe>`;
      return '<p class="mut" style="margin-top:8px">Is language ka video jaldi aa raha hai. Tab tak upar ke steps follow karein.</p>';
    },

    viewHTML() {
      const s = PK.st, guest = !PK.uid, has = PK.has(), connected = !guest && has && !s.adding, off = s.busy ? 'disabled' : '';
      const note = s.msg ? `<p class="${s.err ? 'err' : 'mut'}" role="status" style="margin:12px 0 0">${esc(s.msg)}</p>` : '';
      const ghost = 'background:var(--card);color:var(--tx);border:1px solid var(--ln)';
      const link = `<a class="btn" href="${GOOGLE_LINK}" target="_blank" rel="noopener" style="text-decoration:none;display:inline-block">Gemini API key page kholein${ICON.ext}</a>`;
      let top = '';
      if (guest) {
        top = `<div class="card"><h2 class="sec" style="margin-top:0">Bacche ke phone par key lagani hai</h2>
          <p class="mut">Key bacche ke phone par Orbit mein paste hoti hai (Menu &gt; BYOAK). Neeche key banane ke steps hain. Ye page kholne ke liye login ki zaroorat nahi.</p>
          <button class="btn" data-act="login">Is phone par bacche ke account se log in karein</button></div>`;
      } else if (connected) {
        const keys = PK.keys(), n = keys.length, lim = PK.limit();
        const rows = keys.map((k, i) => `<div style="display:flex;align-items:center;gap:8px;margin:10px 0;flex-wrap:wrap"><span style="flex:1;min-width:120px"><b>Key ${i + 1}</b> <span class="mut">${esc('••••' + k.slice(-4))}${PK.rem().includes(k) ? '' : ' (sirf is tab mein)'}</span></span>
          <button class="chip" data-pk="test" data-i="${i}" ${off}>Test</button><button class="chip" data-pk="rm" data-i="${i}" ${off}>Hatayein</button></div>`).join('');
        const more = PK.canAdd()
          ? `<button class="btn" data-pk="add" style="${ghost}" ${off}>${ICON.plus}Aur key jodein</button>`
          : `<p class="mut" style="margin:10px 0 0">${esc(PK.limitMsg())}</p>${PK.tier() === 'ultra' ? '' : '<button class="btn" data-pk="upgrade" style="margin-top:8px">Upgrade dekhein</button>'}`;
        top = `<div class="card"><h2 class="sec" style="margin-top:0">Gemini connected ✓</h2>
          <p class="mut">${n} / ${lim} keys · ${PK.key() ? 'sirf is phone par save hain' : 'sirf is tab mein hain (tab band hote hi hat jayengi)'}</p>
          ${rows}<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">${more}</div>
          <button class="lnk" data-pk="off" style="margin-top:12px" ${off}>Saari keys hatayein</button>${note}</div>`;
      } else {
        const adding = has;
        top = `<div class="card"><h2 class="sec" style="margin-top:0">${adding ? 'Aur key jodein' : 'Key connect karein'}</h2>
          <p class="mut">Ye kaam bacche ke parent/guardian ka hai. Key banane ke steps neeche hain.</p>
          <ul class="mut" style="padding-left:20px;margin:10px 0 0">${WARN.map(w => `<li style="margin:4px 0">${esc(w)}</li>`).join('')}</ul>
          <div style="display:flex;gap:8px;margin-top:14px"><input id="pkKey" data-clarity-mask="true" type="${s.show ? 'text' : 'password'}" value="${esc(s.key)}" placeholder="AIza..." aria-label="Gemini API key" autocomplete="off" autocapitalize="off" spellcheck="false" style="flex:1;min-width:0;padding:12px;border:1px solid var(--ln);border-radius:12px;background:var(--card);color:var(--tx);font:inherit"><button class="chip" data-pk="show" aria-pressed="${s.show}">Dikhao</button></div>
          <label style="display:flex;gap:10px;align-items:flex-start;margin-top:12px"><input type="checkbox" data-pk="cons" ${s.consent ? 'checked' : ''} style="margin-top:4px;width:18px;height:18px;flex:none"><span>${esc(PK.CONSENT_TEXT)}</span></label>
          <label style="display:flex;gap:10px;align-items:flex-start;margin-top:10px"><input type="checkbox" data-pk="rem" ${s.remember ? 'checked' : ''} style="margin-top:4px;width:18px;height:18px;flex:none"><span class="mut">Is device par yaad rakho (keys sirf is phone par rahengi, Orbit ke database mein nahi). Shared phone par tick hata dein.</span></label>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px"><button class="btn" data-pk="test" style="${ghost}" ${off}>Test key</button><button class="btn" data-pk="go" ${off || (s.consent ? '' : 'disabled')}>${s.busy ? 'Check ho raha hai…' : 'Connect karein'}</button></div>
          ${s.consent ? '' : '<p class="mut" style="margin:8px 0 0">Connect karne se pehle parent wala box tick karein.</p>'}${note}
          ${adding ? '<button class="lnk" data-pk="cancel" style="margin-top:8px">Rehne dein, nayi key nahi jodni</button>' : ''}
          <p class="mut" style="margin:12px 0 0;font-size:13px">Key na ho to bhi bachha roz ek baar free AI check kar sakta hai.</p></div>`;
      }
      const steps = `<div class="card"><h2 class="sec" style="margin-top:0">Key kaise banayein</h2>
        <ol style="padding-left:20px;margin:0">${STEPS.map(t => `<li style="margin:4px 0">${esc(t)}</li>`).join('')}</ol>
        <p class="mut" style="margin:8px 0">Google ki screen kabhi kabhi badal jaati hai. Video se alag dikhe to button wala page dekhein.</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap">${link}
        ${guest ? '' : `<a class="btn" href="${esc(PK.whatsappUrl())}" target="_blank" rel="noopener" style="text-decoration:none;display:inline-block;${ghost}">Parent ko WhatsApp par bhejo</a>`}</div></div>`;
      const video = `<div class="card"><h2 class="sec" style="margin-top:0">Video: key kaise banti hai</h2>
        <div class="chips" role="group" aria-label="Video ki language">${[['hi', 'हिन्दी'], ['as', 'অসমীয়া'], ['bn', 'বাংলা']].map(([k, n]) => `<button class="chip" data-pk="lang" data-v="${k}" aria-pressed="${s.lang === k}">${n}</button>`).join('')}</div>
        ${PK.videoHTML(s.lang)}</div>`;
      return `<h1 style="font-size:26px;margin:14px 0 6px">BYOAK</h1>
        <p class="mut" style="margin:0 0 12px">Bring your own AI key. Apni free Gemini key lagao, aur Orbit ke AI answers aapki key se chalenge. Pehle key banane ke liye ye link kholein:</p>
        <div style="margin:0 0 6px">${link}</div>${top}${steps}${video}`;
    },

    // One click handler for every [data-pk] button of the page.
    act(a, el) {
      const s = PK.st;
      switch (a) {
        case 'lang': s.lang = (el && el.dataset && el.dataset.v) || 'hi'; break;
        case 'cons': s.consent = !s.consent; s.msg = ''; break;
        case 'show': s.show = !s.show; break;
        case 'rem': s.remember = !s.remember; return;       // the box has already changed itself; no redraw (keeps the typed key)
        case 'go': connect(); return;
        case 'test': testNow(el && el.dataset && el.dataset.i != null ? +el.dataset.i : -1); return;
        case 'add': case 'edit': Object.assign(s, { adding: true, key: '', msg: '', err: false, consent: false }); break;
        case 'cancel': Object.assign(s, { adding: false, key: '', msg: '', err: false }); break;
        case 'rm': PK.remove(+(el && el.dataset && el.dataset.i)); Object.assign(s, { adding: false, key: '', consent: false, err: false, msg: 'Key is phone se hata di gayi. Chahein to Google AI Studio se key delete bhi kar dein.' }); break;
        case 'off': PK.disconnect(); Object.assign(s, { adding: false, key: '', consent: false, err: false, msg: 'Saari keys is phone se hata di gayi. Chahein to Google AI Studio se keys delete bhi kar dein.' }); break;
        case 'upgrade': if (g.PLAN && g.PLAN.showPlans) g.PLAN.showPlans(); return;
        default: return;
      }
      redraw();
    }
  };

  const typedKey = () => String(PK.st.key || '').replace(/\s+/g, '');
  function say(msg, err, busy) { Object.assign(PK.st, { msg, err: !!err, busy: !!busy }); redraw(); }
  async function testNow(i) {
    const k = (i >= 0 ? PK.keys()[i] : '') || typedKey() || PK.current();
    if (!k) return say('Pehle key paste karein.', true);
    say('Check ho raha hai…', false, true);
    const r = await PK.test(k);
    say(r.msg, !r.ok);
  }
  async function connect() {
    const s = PK.st, k = typedKey();
    if (!s.consent) return say('Pehle parent wala box tick karein.', true);
    if (!KEY_RE.test(k)) return say(ERR.bad_format, true);
    if (PK.keys().includes(k)) return say(ERR.dup, true);
    if (!PK.canAdd()) return say(PK.limitMsg(), true);
    say('Check ho raha hai…', false, true);
    const t = await PK.test(k);
    if (!t.ok && !t.busy) return say(t.msg, true);   // busy = Google overloaded, the key itself is fine: still connect it
    try { await PK.saveConsent(); } catch (e) { return say(ERR.consent, true); }   // consent first: no record, no key
    try { PK.add(k, s.remember); } catch (e) { return say(e.message, true); }
    Object.assign(s, { key: '', adding: false, consent: false, show: false });
    say(t.ok ? 'Gemini connect ho gaya ✓' : 'Gemini connect ho gaya ✓ (Google abhi busy tha, key test nahi ho paayi. Thodi der baad AI chalega.)', false);
  }

  g.document.addEventListener('click', e => {
    const b = e.target && e.target.closest ? e.target.closest('[data-pk]') : null;
    if (b && !b.disabled) PK.act(b.dataset.pk, b);
  });
  g.document.addEventListener('input', e => { if (e.target && e.target.id === 'pkKey') PK.st.key = e.target.value; });

  g.PARENT_KEY = PK;
})();
