// public/parent-key.js  -  Parent-assisted BYOK (BYOAK) for Jonaki: the key + consent logic and the "BYOAK" page (sidebar item).
// Several keys can be added (Lite 1, Pro 3, Pro Max 3, Ultra Pro Max up to 20; the limit comes from PLAN.state.keyLimit). Jonaki tries them in turn when one runs out of quota.
// Loaded in index.html (after cloud.js). index.html calls PARENT_KEY.setUser(uid) on login / logout and PARENT_KEY.viewHTML() for the page.
//
// The Gemini keys live ONLY on this device, saved PER LOGGED-IN ACCOUNT (a second student on the same phone never sees or uses it).
// They are sent to the Jonaki server in the X-User-Key (first key) and X-User-Keys (the others, comma separated) headers on AI calls and are never stored or logged there.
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
    'Bacche ke phone par Jonaki kholein: Menu > BYOAK. Wahan key paste karein.'
  ];
  const WARN = [
    'Billing (paise wala option) on mat karein. Free key hi kaafi hai. Free key ki roz ki limit hoti hai; poori ho jaye to kal tak ruk jayein.',
    'Ye key kisi ke saath share mat karein (WhatsApp group mein bhi nahi).',
    'Keys sirf is phone par rehti hain, Jonaki ke database mein nahi. "Hatayein" se kabhi bhi hata sakte hain. Chahein to Google AI Studio se key delete bhi kar dein.'
  ];
  const ytId = s => { s = String(s || '').trim(); const m = s.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/); return m ? m[1] : (/^[\w-]{11}$/.test(s) ? s : ''); };

  const svg = (b, w, x) => '<svg viewBox="0 0 24 24" width="' + w + '" height="' + w + '" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (x || '') + '>' + b + '</svg>';
  const PATHS = {
    plus: '<path d="M12 5v14M5 12h14"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    phone: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
    nobill: '<circle cx="12" cy="12" r="8"/><path d="M6.5 17.5l11-11"/>',
    trash: '<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    eyeoff: '<path d="M3 3l18 18M10.6 5.1A9.7 9.7 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 3.9M6.6 6.6A16.6 16.6 0 0 0 2 12s4 7 10 7a9.6 9.6 0 0 0 4.4-1.1"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.01"/>'
  };
  const ic = (n, w) => svg(PATHS[n], w || 20, ' class="pk-i"');
  const ICON = { plus: ic('plus', 18), ext: ic('ext', 18) };

  // Scoped styles of the BYOAK page. Colours follow the app's light / dark tokens (--bg --card --tx --mut --ln).
  const PK_CSS = `
.pkp{--pa:#b45309;--pbd:#8a8578;--pok:#0b5d52;--pokbg:#e4f1ee;--pbad:#a32a2a;--pwb:#fbf0e1;--pwl:#e3c89a;--pwt:#5a2a03;--psoft:#faf8f3;--pdiv:#ebe7de;--pmut:#5c5c5c;display:flex;flex-direction:column;gap:20px;padding:4px 0 8px}
:root[data-theme="dark"] .pkp{--pa:#ffb454;--pbd:#6a6a6a;--pok:#8fe0d0;--pokbg:#143029;--pbad:#ff9a9a;--pwb:#2a2216;--pwl:#5a4423;--pwt:#f3d9ae;--psoft:#222;--pdiv:#2c2c2c;--pmut:#a8a8a8}
@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .pkp{--pa:#ffb454;--pbd:#6a6a6a;--pok:#8fe0d0;--pokbg:#143029;--pbad:#ff9a9a;--pwb:#2a2216;--pwl:#5a4423;--pwt:#f3d9ae;--psoft:#222;--pdiv:#2c2c2c;--pmut:#a8a8a8}}
.pkp h1{font-size:30px;line-height:1.15;letter-spacing:-.01em;margin:0}
.pkp h2{font-size:20px;margin:0}
.pkp p{margin:0}
.pk-eyebrow{font-family:'Baloo 2',system-ui,sans-serif;font-size:18px;font-weight:600;margin-top:8px}
.pk-sub{color:var(--pmut);font-size:15px}
.pk-card{background:var(--card);border:1px solid var(--ln);border-radius:16px}
.pk-pad{padding:20px 16px;display:flex;flex-direction:column;gap:16px}
.pk-i{flex:none}
.pk-btn{display:flex;align-items:center;justify-content:center;gap:8px;min-height:50px;padding:0 16px;border-radius:12px;font-size:16px;font-weight:600;text-decoration:none;cursor:pointer;border:1px solid transparent;text-align:center}
.pk-btn.pri{background:var(--tx);color:var(--bg)}
.pk-btn.sec{background:var(--card);color:var(--tx);border-color:var(--pbd)}
.pk-btn[disabled]{opacity:.45;cursor:not-allowed}
.pk-acts{display:flex;flex-direction:column;gap:10px}
.pk-chip{min-height:40px;padding:0 16px;border-radius:999px;border:1px solid var(--pbd);background:var(--card);color:var(--tx);font-size:14px;font-weight:600;cursor:pointer}
.pk-chip.bad{border:0;background:transparent;color:var(--pbad);padding:0 10px}
.pk-lnk{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0;border:0;background:transparent;color:var(--pa);font-size:15px;font-weight:600;cursor:pointer;align-self:flex-start;text-decoration:underline;text-underline-offset:3px}
.pk-lnk.bad{color:var(--pbad);text-decoration:none}
.pk-prog{list-style:none;margin:0;padding:4px 0;display:flex}
.pk-prog li{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;font-size:13px;color:var(--pmut)}
.pk-prog .dot{width:28px;height:28px;border-radius:50%;border:1px solid var(--ln);background:var(--card);display:flex;align-items:center;justify-content:center;font-weight:600;font-size:14px}
.pk-prog .done .dot{background:var(--tx);color:var(--bg);border-color:var(--tx)}
.pk-prog .now .dot{border:2px solid var(--pa);color:var(--pa)}
.pk-prog .now .lb{color:var(--tx);font-weight:600}
.pk-trust{padding:6px 16px}
.pk-row{display:flex;gap:14px;align-items:flex-start;padding:12px 0;border-bottom:1px solid var(--pdiv)}
.pk-row:last-child{border-bottom:0}
.pk-row svg{color:var(--pa);margin-top:2px}
.pk-row b{display:block;font-size:15px}
.pk-row span{display:block;color:var(--pmut);font-size:14px;line-height:1.4}
.pk-lab{font-weight:600;font-size:15px}
.pk-field{display:flex;align-items:center;border:1px solid var(--pbd);border-radius:12px;background:var(--card);padding-left:14px;color:var(--pmut)}
.pk-field:focus-within{outline:2px solid var(--tx);outline-offset:2px}
.pk-field input{flex:1;min-width:0;height:50px;border:0;background:transparent;font:inherit;font-size:16px;padding:0 10px;color:var(--tx);outline:none}
.pk-eye{width:48px;height:48px;border:0;background:transparent;color:var(--pmut);display:flex;align-items:center;justify-content:center;cursor:pointer}
.pk-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.pk-consent{background:var(--psoft);border:1px solid var(--ln);border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:12px}
.pk-consent .t{display:flex;align-items:center;gap:8px;font-weight:600;font-size:14px}
.pk-consent .t svg{color:var(--pa)}
.pk-consent p{font-size:14px;line-height:1.5}
.pk-chk{display:flex;gap:12px;align-items:center;min-height:44px;font-weight:600;font-size:15px;cursor:pointer}
.pk-chk.sm{align-items:flex-start;font-weight:400;font-size:14px;color:var(--pmut);line-height:1.45}
.pk-chk input{width:22px;height:22px;flex:none;accent-color:var(--pa);margin:0}
.pk-hint{color:var(--pmut);font-size:14px}
.pk-hint.c{text-align:center}
.pk-note{display:flex;gap:12px;align-items:flex-start;border-radius:12px;padding:12px 14px;font-size:14px;line-height:1.45}
.pk-note svg{margin-top:1px}
.pk-note.ok{background:var(--pokbg);color:var(--pok)}
.pk-note.bad{background:var(--pwb);color:var(--pbad);border:1px solid var(--pwl)}
.pk-note.warn{background:var(--pwb);color:var(--pwt);border:1px solid var(--pwl)}
.pk-note.warn svg{margin-top:2px}
.pk-stat{display:flex;align-items:center;gap:14px}
.pk-stat h1{font-size:24px}
.pk-stat p{color:var(--pmut);font-size:14px}
.pk-stat .badge{width:44px;height:44px;border-radius:50%;background:var(--pokbg);color:var(--pok);display:flex;align-items:center;justify-content:center;flex:none}
.pk-meter .lbl b{white-space:nowrap}
.pk-meter .lbl{display:flex;justify-content:space-between;gap:12px;font-size:14px;margin-bottom:8px}
.pk-meter .lbl span{color:var(--pmut);text-align:right}
.pk-meter .bar{height:6px;border-radius:3px;background:var(--pdiv);overflow:hidden}
.pk-meter .bar i{display:block;height:100%;background:var(--pa);border-radius:3px}
.pk-keys{padding:4px 16px}
.pk-key{display:flex;align-items:center;gap:12px;padding:14px 0;border-bottom:1px solid var(--pdiv)}
.pk-key:last-child{border-bottom:0}
.pk-key>svg{color:var(--pmut)}
.pk-key .nm{flex:1;min-width:0}
.pk-key .nm b{display:block;font-size:15px}
.pk-key .nm span{color:var(--pmut);font-size:14px}
.pk-foot{border-top:1px solid var(--ln);padding-top:16px;display:flex;flex-direction:column;gap:6px}
.pk-foot p{color:var(--pmut);font-size:13px}
.pk-steps{list-style:none;margin:0;padding:0}
.pk-steps li{display:flex;gap:14px;padding:12px 0;border-bottom:1px solid var(--pdiv);font-size:15px}
.pk-steps li:last-child{border-bottom:0}
.pk-steps .n{width:28px;height:28px;border-radius:50%;background:var(--tx);color:var(--bg);display:flex;align-items:center;justify-content:center;font-weight:600;font-size:14px;flex:none}
.pk-stat+.pk-meter{margin-top:0}
.pk-seg{display:flex;background:var(--ans);border-radius:999px;padding:4px}
.pk-seg button{flex:1;min-height:40px;border:0;border-radius:999px;background:transparent;color:var(--tx);font-size:15px;font-weight:600;cursor:pointer}
.pk-seg button[aria-pressed="true"]{background:var(--tx);color:var(--bg)}
.pkp video,.pkp iframe{margin-top:0!important}
`;

  const PK = {
    uid: '',
    _mem: [],                                               // keys of a student who did not tick "remember": memory only, gone when the tab closes
    st: { lang: 'hi', consent: false, remember: true, key: '', show: false, busy: false, msg: '', err: false, adding: false },
    CONSENT_TEXT: 'Main (parent) samajhta/samajhti hoon: bacche ka jawab (likha hua text, ya bolne par uski chhoti awaaz recording) Google ko bheja jayega taaki AI use check kare. Jonaki awaaz save nahi karta, sirf text aur score save karta hai. Google ki free key par bheja gaya text ya awaaz Google apne product behtar banane ke liye use kar sakta hai. Isliye bacche ka naam, school ya phone number kabhi nahi bheja jata.',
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
        return r.ok ? { ok: true, msg: 'Key sahi hai. Ab Jonaki mein AI check chalega.' } : { ok: false, busy: !ERR[j.code] || j.code === 'busy', msg: ERR[j.code] || ERR.busy };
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
      const msg = 'Namaste. Mera bachha Jonaki mein AI se apna jawab check karega. Iske liye ek free Google key chahiye, 5 minute lagenge. Is link par video aur steps hain: ' + link;
      return 'https://wa.me/?text=' + encodeURIComponent(msg);
    },

    // The page is a normal Jonaki screen (follows light / dark theme). Sidebar: go('ai'). Parents without a login see the guide only (?parent-setup=1).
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
      const note = s.msg ? `<p class="pk-note ${s.err ? 'bad' : 'ok'}" role="status">${ic(s.err ? 'info' : 'check', 18)}<span>${esc(s.msg)}</span></p>` : '';
      const link = `<a class="pk-btn pri" href="${GOOGLE_LINK}" target="_blank" rel="noopener">Gemini API key page kholein${ic('ext', 18)}</a>`;
      const trust = [['phone', 'Key sirf is phone par', 'Jonaki ke database mein save nahi hoti.'], ['nobill', 'Billing on mat karein', 'Free key kaafi hai. Roz ki limit poori ho to kal tak ruk jayein.'], ['trash', 'Kabhi bhi hata sakte hain', 'Share mat karein, WhatsApp group mein bhi nahi. Chahein to Google AI Studio se key delete bhi kar dein.']];
      const trustHTML = `<div class="pk-card pk-trust">${trust.map(([i, h, p]) => `<div class="pk-row">${ic(i, 22)}<div><b>${h}</b><span>${p}</span></div></div>`).join('')}</div>`;
      const steps3 = [['Key banayi', 'done'], ['Paste karein', 'now'], ['Connect', 'next']];
      const stepper = `<ol class="pk-prog" aria-label="Progress">${steps3.map(([t, st], i) => `<li class="${st}"><span class="dot">${st === 'done' ? ic('check', 16) : i + 1}</span><span class="lb">${t}</span></li>`).join('')}</ol>`;
      let head = '', top = '';
      if (guest) {
        head = `<h1>Bacche ke phone par key lagani hai</h1><p class="pk-sub">Key bacche ke phone par Jonaki mein paste hoti hai (Menu &gt; BYOAK). Neeche key banane ke steps hain. Ye page kholne ke liye login ki zaroorat nahi.</p>`;
        top = `<div class="pk-card pk-pad"><h2>Bacche ka account</h2><p class="pk-sub" style="margin:0">Key lagane ke liye is phone par bacche ke account se log in karein.</p>
          <button class="pk-btn pri" data-act="login">Is phone par bacche ke account se log in karein</button></div>${trustHTML}`;
      } else if (connected) {
        const keys = PK.keys(), n = keys.length, lim = PK.limit(), pct = Math.max(0, Math.min(100, Math.round(n / Math.max(lim, 1) * 100)));
        head = '';
        const rows = keys.map((k, i) => `<div class="pk-key">${ic('key', 22)}<div class="nm"><b>Key ${i + 1}</b><span>${esc('••••' + k.slice(-4))}${PK.rem().includes(k) ? '' : ' (sirf is tab mein)'}</span></div>
          <button class="pk-chip" data-pk="test" data-i="${i}" ${off}>Test</button><button class="pk-chip bad" data-pk="rm" data-i="${i}" ${off}>Hatayein</button></div>`).join('');
        const more = PK.canAdd()
          ? `<button class="pk-btn sec" data-pk="add" ${off}>${ic('plus', 18)}Aur key jodein</button>`
          : `<div class="pk-card pk-pad"><p class="pk-sub" style="margin:0">${esc(PK.limitMsg())}</p>${PK.tier() === 'ultra' ? '' : '<button class="pk-btn pri" data-pk="upgrade">Upgrade dekhein</button>'}</div>`;
        top = `<div class="pk-card pk-pad"><div class="pk-stat"><span class="badge">${ic('check', 22)}</span><div><h1>Gemini connected</h1><p>Ab Jonaki mein AI check aapki key se chalega.</p></div></div>
            <div class="pk-meter"><div class="lbl"><b>${n} / ${lim} keys</b><span>${PK.key() ? 'Sirf is phone par save hain' : 'Sirf is tab mein hain (tab band hote hi hat jayengi)'}</span></div><div class="bar" role="img" aria-label="${n} of ${lim} keys used"><i style="width:${pct}%"></i></div></div></div>
          <div class="pk-card pk-keys">${rows}</div>${note}${more}
          <div class="pk-foot"><button class="pk-lnk bad" data-pk="off" ${off}>${ic('trash', 18)}Saari keys is phone se hatayein</button><p>Chahein to Google AI Studio se key delete bhi kar dein.</p></div>`;
      } else {
        const adding = has;
        head = `<h1>${adding ? 'Aur key jodein' : 'Apni free Gemini key lagao'}</h1><p class="pk-sub">Is key se Jonaki ke AI answers aapki key par chalenge. Ye kaam bacche ke parent ya guardian ka hai, 5 minute lagte hain.</p>${stepper}`;
        top = `${trustHTML}<div class="pk-card pk-pad">
          <label class="pk-lab" for="pkKey">Gemini API key</label>
          <div class="pk-field">${ic('key', 20)}<input id="pkKey" data-clarity-mask="true" type="${s.show ? 'text' : 'password'}" value="${esc(s.key)}" placeholder="AIza..." aria-label="Gemini API key" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="pk-eye" data-pk="show" aria-pressed="${s.show}" aria-label="${s.show ? 'Key chhupao' : 'Key dikhao'}">${ic(s.show ? 'eyeoff' : 'eye', 20)}<span class="pk-sr">Dikhao</span></button></div>
          <div class="pk-consent"><div class="t">${ic('lock', 18)}Parent ki sahmati</div><p>${esc(PK.CONSENT_TEXT)}</p>
            <label class="pk-chk"><input type="checkbox" data-pk="cons" ${s.consent ? 'checked' : ''}><span>Haan, main parent hoon aur sahmat hoon</span></label></div>
          <label class="pk-chk sm"><input type="checkbox" data-pk="rem" ${s.remember ? 'checked' : ''}><span>Is device par yaad rakho (keys sirf is phone par rahengi, Jonaki ke database mein nahi). Shared phone par tick hata dein.</span></label>
          <div class="pk-acts"><button class="pk-btn pri" data-pk="go" ${off || (s.consent ? '' : 'disabled')}>${s.busy ? 'Check ho raha hai…' : 'Connect karein'}</button><button class="pk-btn sec" data-pk="test" ${off}>Test key</button></div>
          ${s.consent ? '' : '<p class="pk-hint">Connect karne se pehle parent wala box tick karein.</p>'}${note}
          ${adding ? '<button class="pk-lnk" data-pk="cancel">Rehne dein, nayi key nahi jodni</button>' : ''}</div>
          <p class="pk-hint c">Key na ho to bhi bachha roz ek baar free AI check kar sakta hai.</p>`;
      }
      const stepsL = STEPS.map((t, i) => `<li><span class="n">${i + 1}</span><span>${esc(t)}</span></li>`).join('');
      const steps = `<div class="pk-card pk-pad" id="pk-steps"><h2>Key kaise banayein</h2><ol class="pk-steps">${stepsL}</ol>
        <div class="pk-acts">${link}${guest ? '' : `<a class="pk-btn sec" href="${esc(PK.whatsappUrl())}" target="_blank" rel="noopener">${ic('chat', 18)}Parent ko WhatsApp par bhejo</a>`}</div>
        <p class="pk-note warn">${ic('info', 20)}<span>${esc(WARN[0])} Google ki screen kabhi kabhi badal jaati hai. Video se alag dikhe to button wala page dekhein.</span></p></div>`;
      const video = `<div class="pk-card pk-pad"><h2>Video: key kaise banti hai</h2>
        <div class="pk-seg" role="group" aria-label="Video ki language">${[['hi', 'हिन्दी'], ['as', 'অসমীয়া'], ['bn', 'বাংলা']].map(([k, n]) => `<button data-pk="lang" data-v="${k}" aria-pressed="${s.lang === k}">${n}</button>`).join('')}</div>
        ${PK.videoHTML(s.lang)}</div>`;
      return `<style>${PK_CSS}</style><div class="pkp"><div class="pk-eyebrow">BYOAK</div>${head}${top}${steps}${video}</div>`;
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
    say(t.ok ? 'Gemini connect ho gaya' : 'Gemini connect ho gaya (Google abhi busy tha, key test nahi ho paayi. Thodi der baad AI chalega.)', false);
  }

  g.document.addEventListener('click', e => {
    const b = e.target && e.target.closest ? e.target.closest('[data-pk]') : null;
    if (b && !b.disabled) PK.act(b.dataset.pk, b);
  });
  g.document.addEventListener('input', e => { if (e.target && e.target.id === 'pkKey') PK.st.key = e.target.value; });

  g.PARENT_KEY = PK;
})();
