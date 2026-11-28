// referral.js - "Refer karo" screen. A student shares a referral code; when a friend pays for the subscription, the student earns a fixed reward.
// The student then asks for a payout code and sends it to the owner on WhatsApp; the owner pays by UPI and marks it paid (admin box at the bottom of this screen, shown only to admins).
// Everything is decided by the server (/api/ref/*); this file only shows it. Names and codes are put on the page as text, never as HTML.
(function (g) {
  'use strict';
  var KEY = 'orbit_ref', OWNER_WA = '';   // OWNER_WA: the owner's WhatsApp number with country code and no +, e.g. '919876543210'. Empty = the payout code is only shown, not sent from here.
  var S = { me: null, at: 0, err: '', busy: false, msg: '', upi: null, code: '', claimIn: '', look: null, lookErr: '' };
  var root = null, stopTimer = 0;

  function store(k, v) { try { if (v == null) g.localStorage.removeItem(k); else g.localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } }
  function load(k) { try { return g.localStorage.getItem(k); } catch (e) { return null; } }
  var rs = function (paise) { var r = (Number(paise) || 0) / 100; return '\u20B9' + (r % 1 ? r.toFixed(2) : String(r)); };
  function norm(v) { return String(v == null ? '' : v).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8); }

  function api(path, body) {
    return Promise.resolve(g.CLOUD && g.CLOUD.token ? g.CLOUD.token() : null).then(function (tok) {
      if (!tok) { var e = new Error('Pehle Google se log in karo (menu \u2192 Log in).'); e.code = 'login'; throw e; }
      return fetch((g.ORBIT_API || '') + path, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok },
        body: JSON.stringify(body || {}), signal: AbortSignal.timeout(60000)
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (!r.ok) { var e = new Error(j.error || 'Kuch gadbad hui. Dobara try karo.'); e.code = j.code; e.status = r.status; throw e; }
          return j;
        });
      });
    });
  }

  // ---- the link ?ref=CODE: kept until the student is logged in, then applied (also right before a payment: see pay.js) ----
  function capture() {
    try {
      var m = /[?&]ref=([^&#]+)/.exec(g.location.search || ''), c = m ? norm(decodeURIComponent(m[1])) : '';
      if (c.length === 8) store(KEY, c);
    } catch (e) { /* odd link: ignored */ }
  }
  var applying = null;
  function applyStored() {
    var c = load(KEY); if (!c) return Promise.resolve(false);
    if (applying) return applying;
    applying = api('/api/ref/apply', { code: c }).then(function () { store(KEY, null); return true; })
      .catch(function (e) { if (e && e.status && e.status >= 400 && e.status < 500) store(KEY, null); return false; })   // wrong, own or locked code: dropped; a network error is tried again later
      .then(function (r) { applying = null; return r; });
    return applying;
  }
  capture();
  var tries = 0, iv = setInterval(function () {
    if (!load(KEY) || ++tries > 120) { clearInterval(iv); return; }
    if (g.CLOUD && g.CLOUD.token) Promise.resolve(g.CLOUD.token()).then(function (t) { if (t) applyStored().then(function (ok) { if (ok) clearInterval(iv); }); }).catch(function () {});
  }, 10000);

  // ---- the screen ----
  function css() {
    if (document.getElementById('referCss')) return;
    var st = document.createElement('style'); st.id = 'referCss';
    st.textContent = '.refer .rf-card{margin:12px 0;padding:14px 16px;border-radius:16px;background:var(--card,#fff);border:1px solid rgba(0,0,0,.1)}'
      + '.refer .rf-code{font:700 30px/1.2 ui-monospace,Menlo,Consolas,monospace;letter-spacing:4px;text-align:center;margin:8px 0;user-select:all}'
      + '.refer .rf-row{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.refer .rf-row>*{flex:1 1 140px}'
      + '.refer .rf-stat{display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid rgba(0,0,0,.07)}.refer .rf-stat:last-child{border:0}'
      + '.refer input{width:100%;box-sizing:border-box;padding:11px 12px;border-radius:12px;border:1px solid rgba(0,0,0,.25);font-size:16px;background:transparent;color:inherit}'
      + '.refer .rf-msg{margin:10px 0;padding:10px 12px;border-radius:12px;background:rgba(34,197,94,.14)}.refer .rf-err{background:rgba(220,38,38,.12)}'
      + '.refer h3{margin:0 0 6px;font-size:17px}.refer p{margin:6px 0}';
    document.head.appendChild(st);
  }
  function h(tag, cls, txt, attrs) {
    var n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = String(txt);
    if (attrs) for (var k in attrs) if (attrs[k] != null) n.setAttribute(k, attrs[k]);
    return n;
  }
  function btn(txt, fn, cls, dis) { var b = h('button', cls || 'btn', txt, { type: 'button' }); if (dis) b.disabled = true; b.addEventListener('click', fn); return b; }
  function say(t, bad) { S.msg = t || ''; S.bad = !!bad; }

  function refresh(force) {
    if (S.busy) return Promise.resolve();
    if (!force && S.me && Date.now() - S.at < 20000) return Promise.resolve();
    S.busy = true;
    return applyStored().then(function () { return api('/api/ref/me', {}); }).then(function (j) { S.me = j; S.at = Date.now(); S.err = ''; })
      .catch(function (e) { S.err = (e && e.message) || 'Kuch gadbad hui.'; S.loginNeeded = !!(e && e.code === 'login'); })
      .then(function () { S.busy = false; render(); });
  }
  function act(path, body, ok) {
    if (S.busy) return;
    S.busy = true; say(''); render();
    api(path, body).then(function (j) { if (ok) ok(j); S.busy = false; return refresh(true); })
      .catch(function (e) { S.busy = false; say((e && e.message) || 'Kuch gadbad hui.', true); render(); });
  }
  function copy(t, what) {
    var done = function () { say(what + ' copy ho gaya.'); render(); };
    try { if (g.navigator.clipboard) { g.navigator.clipboard.writeText(t).then(done, function () { say('Copy nahi hua. Haath se copy karo.', true); render(); }); return; } } catch (e) { /* fall through */ }
    say('Copy nahi hua. Haath se copy karo.', true); render();
  }
  var wa = function (text) { return 'https://wa.me/' + (OWNER_WA ? OWNER_WA : '') + '?text=' + encodeURIComponent(text); };

  function render() {
    if (!root || !root.isConnected) { root = document.getElementById('referRoot'); if (!root) return; }
    css();
    var m = S.me, box = root; while (box.firstChild) box.removeChild(box.firstChild);
    box.className = 'refer';
    box.appendChild(h('h2', null, 'Refer karo, kamao'));
    if (S.err && !m) {
      var c0 = h('div', 'rf-card'); c0.appendChild(h('p', null, S.err));
      if (S.loginNeeded && g.go) c0.appendChild(btn('Log in karo', function () { g.go('login'); }));
      else c0.appendChild(btn('Dobara try karo', function () { S.err = ''; refresh(true); }));
      box.appendChild(c0); return;
    }
    if (!m) { box.appendChild(h('p', 'mut', 'Load ho raha hai...')); return; }
    var link = g.location.origin + '/?ref=' + m.code;
    if (S.msg) box.appendChild(h('div', 'rf-msg' + (S.bad ? ' rf-err' : ''), S.msg, { role: 'status' }));

    var a = h('div', 'rf-card');
    a.appendChild(h('h3', null, 'Dost ko Orbit batao, ' + rs(m.per) + ' pao'));
    a.appendChild(h('p', 'mut', 'Dost aapka code lagakar Orbit ka subscription le, to aapko ' + rs(m.per) + ' milte hain' + (m.mode === 'first' ? ' (uske pehle payment par).' : ' (uske har payment par).')));
    a.appendChild(h('div', 'rf-code', m.code));
    var r1 = h('div', 'rf-row');
    r1.appendChild(btn('Code copy karo', function () { copy(m.code, 'Code'); }, 'btn'));
    var w = h('a', 'btn', 'WhatsApp par bhejo', { href: 'https://wa.me/?text=' + encodeURIComponent('Orbit Tutorial se padho! Mera referral code: ' + m.code + '\n' + link), target: '_blank', rel: 'noopener' });
    r1.appendChild(w); a.appendChild(r1);
    a.appendChild(btn('Link copy karo', function () { copy(link, 'Link'); }, 'btn'));
    box.appendChild(a);

    var b = h('div', 'rf-card');
    b.appendChild(h('h3', null, 'Aapki kamai'));
    [['Dost jinhone payment kiya', String(m.friends)], ['Payout ke liye taiyar', rs(m.ready)]]
      .concat(m.hold > 0 ? [['Ruka hua (' + m.holdDays + ' din baad taiyar)', rs(m.hold)]] : [])
      .concat(m.claimed > 0 ? [['Payout code me', rs(m.claimed)]] : [])
      .concat([['Ab tak mil chuka', rs(m.paid)]])
      .concat(m.debt > 0 ? [['Refund ke karan adjust baaki', rs(m.debt)]] : [])
      .forEach(function (x) { var row = h('div', 'rf-stat'); row.appendChild(h('span', null, x[0])); row.appendChild(h('b', null, x[1])); b.appendChild(row); });
    box.appendChild(b);

    var u = h('div', 'rf-card');
    u.appendChild(h('h3', null, 'Paisa kaise milega'));
    u.appendChild(h('p', 'mut', 'Apni UPI ID likho. Payout isi UPI ID par aayega.'));
    var ui = h('input', null, null, { type: 'text', inputmode: 'email', autocomplete: 'off', placeholder: 'naam@oksbi', 'aria-label': 'UPI ID', maxlength: '120' });
    ui.value = S.upi != null ? S.upi : m.upi; ui.addEventListener('input', function () { S.upi = ui.value; });
    u.appendChild(ui);
    var r2 = h('div', 'rf-row');
    r2.appendChild(btn('UPI ID save karo', function () { act('/api/ref/upi', { upi: (S.upi != null ? S.upi : m.upi).trim() }, function () { S.upi = null; say('UPI ID save ho gayi.'); }); }, 'btn', S.busy));
    u.appendChild(r2);
    if (m.claim) {
      u.appendChild(h('p', null, 'Ye payout code Orbit ko WhatsApp par bhejo (' + rs(m.claim.net) + ', 24 ghante tak chalega):'));
      u.appendChild(h('div', 'rf-code', m.claim.code));
      var r3 = h('div', 'rf-row'); r3.appendChild(btn('Code copy karo', function () { copy(m.claim.code, 'Payout code'); }));
      r3.appendChild(h('a', 'btn', 'WhatsApp par bhejo', { href: wa('Orbit payout code: ' + m.claim.code), target: '_blank', rel: 'noopener' }));
      u.appendChild(r3);
    } else {
      u.appendChild(btn('Paisa maango (' + rs(m.ready) + ')', function () { act('/api/ref/claim', {}, function () { say('Payout code ban gaya. Use WhatsApp par bhejo.'); }); }, 'btn', S.busy || m.ready <= 0 || !m.upi));
      if (!m.upi) u.appendChild(h('p', 'mut', 'Pehle UPI ID save karo.'));
      else if (m.ready <= 0) u.appendChild(h('p', 'mut', m.hold > 0 ? 'Abhi paisa ruka hua hai, ' + m.holdDays + ' din baad taiyar hoga.' : 'Abhi koi taiyar paisa nahi hai.'));
    }
    box.appendChild(u);

    var f = h('div', 'rf-card');
    f.appendChild(h('h3', null, 'Kisi dost ne code diya?'));
    if (m.applied) f.appendChild(h('p', null, 'Aapne code ' + m.applied.code + ' lagaya hai.' + (m.applied.locked ? ' Ab ye badal nahi sakta.' : '')));
    if (!(m.applied && m.applied.locked)) {
      var ci = h('input', null, null, { type: 'text', autocomplete: 'off', autocapitalize: 'characters', placeholder: '8 akshar ka code', 'aria-label': 'Dost ka referral code', maxlength: '12' });
      ci.value = S.code; ci.addEventListener('input', function () { S.code = ci.value; });
      f.appendChild(ci);
      f.appendChild(btn('Code lagao', function () { act('/api/ref/apply', { code: S.code }, function () { S.code = ''; say('Code lag gaya.'); }); }, 'btn', S.busy));
      f.appendChild(h('p', 'mut', 'Code subscription lene se pehle lagana hai. Pehle payment ke baad badal nahi sakta.'));
    }
    box.appendChild(f);

    if (m.admin) {
      var d = h('div', 'rf-card');
      d.appendChild(h('h3', null, 'Payout (sirf admin)'));
      d.appendChild(h('p', 'mut', 'Student ka 6 ank ka payout code daalo, UPI se pay karo, phir "Pay kar diya" dabao.'));
      var di = h('input', null, null, { type: 'text', inputmode: 'numeric', autocomplete: 'off', placeholder: '6 ank ka payout code', 'aria-label': 'Payout code', maxlength: '8' });
      di.value = S.claimIn; di.addEventListener('input', function () { S.claimIn = di.value; });
      d.appendChild(di);
      d.appendChild(btn('Dekho', function () {
        S.look = null; S.lookErr = ''; S.busy = true; render();
        var cd = S.claimIn.replace(/\D/g, '');
        api('/api/ref/admin/lookup', { code: cd }).then(function (j) { S.look = j; S.look.code = cd; }).catch(function (e) { S.lookErr = (e && e.message) || 'Kuch gadbad hui.'; }).then(function () { S.busy = false; render(); });
      }, 'btn', S.busy));
      if (S.lookErr) d.appendChild(h('div', 'rf-msg rf-err', S.lookErr));
      if (S.look) {
        var L = S.look;
        d.appendChild(h('p', null, (L.name ? L.name + ': ' : '') + rs(L.net) + ' (' + L.count + ' payment' + (L.debtApplied > 0 ? ', ' + rs(L.debtApplied) + ' refund adjust' : '') + ')'));
        d.appendChild(h('div', 'rf-code', L.upi || '-'));
        var r4 = h('div', 'rf-row');
        r4.appendChild(btn('UPI ID copy karo', function () { copy(L.upi, 'UPI ID'); }));
        r4.appendChild(btn('Pay kar diya', function () {
          if (!g.confirm(rs(L.net) + ' ' + L.upi + ' par pay kar diya?')) return;
          S.busy = true; render();
          api('/api/ref/admin/paid', { code: L.code, net: L.net }).then(function (j) { S.look = null; S.claimIn = ''; say('Payout darj ho gaya: ' + rs(j.net) + '.'); }).catch(function (e) { S.look = null; say((e && e.message) || 'Kuch gadbad hui.', true); }).then(function () { S.busy = false; refresh(true); });
        }));
        d.appendChild(r4);
      }
      box.appendChild(d);
    }
    box.appendChild(h('p', 'mut', 'Refund hone par uss payment ka referral paisa bhi wapas ho jata hai. Apne hi account ya dusre account se khud ko refer karna allowed nahi hai.'));
  }

  g.REFER = {
    viewHTML: function () { return '<div id="referRoot" class="refer"></div>'; },
    mount: function (app) { root = (app && app.querySelector('#referRoot')) || document.getElementById('referRoot'); render(); refresh(false); },
    leave: function () { root = null; },
    applyStored: applyStored
  };
})(window);
