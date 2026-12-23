// pay.js - Razorpay Checkout for Jonaki. window.OrbitPay.checkout({ plan }) shows the price box (list price, a place for the secret coupon code) and then opens the payment window;
// OrbitPay.start({ plan, tier, period, coupon }) opens the payment window at once. plan is 'classes' (default) or 'kid' (two separate plans); for classes, tier is 'pro' (default), 'promax' or 'ultra' and period is 'monthly' (default) or 'yearly'. On success the server unlocks the plan
// and this file fires the "orbit-paid" event (index.html clears the old "subscription chahiye" messages).
// The Key Secret is never here: the server makes the order (/api/pay/order) and checks the payment (/api/pay/verify).
(function (g) {
  'use strict';
  var PEND = 'orbit_pay_pending', busy = false;
  var TIER_NAME = { pro: 'Jonaki Pro', promax: 'Jonaki Pro Max', ultra: 'Jonaki Ultra Pro Max' };
  var tierOf = function (o) { return o && TIER_NAME[o.tier] ? o.tier : 'pro'; }, periodOf = function (o) { return o && o.period === 'yearly' ? 'yearly' : 'monthly'; };

  function store(k, v) { try { if (v == null) g.localStorage.removeItem(k); else g.localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } }
  function load(k) { try { return g.localStorage.getItem(k); } catch (e) { return null; } }

  function say(t) {
    var d = document.getElementById('orbitPayMsg');
    if (!d) {
      d = document.createElement('div'); d.id = 'orbitPayMsg'; d.setAttribute('role', 'status');
      d.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);max-width:90%;padding:12px 16px;border-radius:12px;background:#222;color:#fff;font-size:14px;text-align:center;z-index:99999';
      document.body.appendChild(d);
    }
    d.textContent = t; d.style.display = 'block';
    clearTimeout(say.t); say.t = setTimeout(function () { d.style.display = 'none'; }, 7000);
  }

  function api(path, body) {
    return Promise.resolve(g.CLOUD && g.CLOUD.token ? g.CLOUD.token() : null).then(function (tok) {
      if (!tok) throw new Error('Pehle Google se log in karo (menu → Log in).');
      return fetch((g.ORBIT_API || '') + path, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok },
        body: JSON.stringify(body || {}), signal: AbortSignal.timeout(90000)
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (!r.ok) { var e = new Error(j.error || 'Kuch gadbad hui. Dobara try karo.'); e.code = j.code; throw e; }
          return j;
        });
      });
    });
  }

  function loadCheckout() {
    if (g.Razorpay) return Promise.resolve();
    return new Promise(function (ok, no) {
      var s = document.createElement('script'); s.src = 'https://checkout.razorpay.com/v1/checkout.js';
      s.onload = ok; s.onerror = function () { no(new Error('Payment window khul nahi payi. Internet check karo.')); };
      document.head.appendChild(s);
    });
  }

  // The payment is saved here until the server confirms it, so a closed tab or a dropped network never loses a paid unlock.
  function tryVerify(p, n) {
    return api('/api/pay/verify', p).then(function (j) {
      store(PEND, null); say('Payment ho gaya. Plan chalu ho gaya.');
      g.dispatchEvent(new CustomEvent('orbit-paid', { detail: j }));
      return true;
    }).catch(function (e) {
      if (e && /^(bad_signature|not_yours|bad_request)$/.test(e.code || '')) { store(PEND, null); say(e.message); return false; }
      if (n < 3) return new Promise(function (r) { setTimeout(r, [2000, 5000, 10000][n]); }).then(function () { return tryVerify(p, n + 1); });
      say('Payment ho gaya, par abhi check nahi hua. "Videos unlock karo" dobara dabao. Paisa safe hai.');
      return false;
    });
  }

  function pending() {
    var raw = load(PEND), p = null;
    try { p = raw ? JSON.parse(raw) : null; } catch (e) { p = null; }
    if (!p || !p.razorpay_order_id || !p.razorpay_payment_id || !p.razorpay_signature) return Promise.resolve(false);
    return tryVerify(p, 0);
  }

  function open(o) {
    return new Promise(function (resolve) {
      var u = (g.orbitUser && g.orbitUser()) || {};
      var rz = new g.Razorpay({
        key: o.keyId, amount: o.amount, currency: o.currency, order_id: o.orderId,
        name: 'Jonaki', description: (o.plan === 'kid' ? 'Kid plan (' : (TIER_NAME[o.tier] || 'Jonaki Pro') + ' (') + o.days + ' din)',
        prefill: { name: u.displayName || u.name || '', email: u.email || '' },
        theme: { color: '#111111' },
        handler: function (resp) {
          var p = { razorpay_order_id: resp.razorpay_order_id, razorpay_payment_id: resp.razorpay_payment_id, razorpay_signature: resp.razorpay_signature };
          store(PEND, JSON.stringify(p)); say('Payment check ho raha hai...');
          tryVerify(p, 0).then(resolve);
        },
        modal: { ondismiss: function () { resolve(false); } }
      });
      rz.on('payment.failed', function () { say('Payment nahi hua. Paisa nahi kata. Dobara try karo.'); });
      rz.open();
    });
  }

  // plan: 'classes' | 'kid'. coupon: the secret code the student typed (optional). The amount is never sent: the server decides it.
  function start(o) {
    o = o || {};
    if (busy) return Promise.resolve(false);
    busy = true; say('Payment shuru ho raha hai...');
    try { fetch((g.ORBIT_API || '') + '/api/ping').catch(function () {}); } catch (e) { /* wakes the free server */ }
    return (g.REFER && g.REFER.applyStored ? g.REFER.applyStored().catch(function () {}) : Promise.resolve()).then(function () { return pending(); }).then(function (paid) {   // a friend's ?ref= code is applied before the payment, so the referrer is paid for it
      if (paid) return true;
      var body = { plan: o.plan === 'kid' ? 'kid' : 'classes' }; if (body.plan === 'classes') { body.tier = tierOf(o); body.period = periodOf(o); } if (o.coupon) body.coupon = String(o.coupon);
      return api('/api/pay/order', body).then(function (r) { return loadCheckout().then(function () { return open(r); }); });
    }).catch(function (e) { say((e && e.message) || 'Kuch gadbad hui. Dobara try karo.'); return false; })
      .then(function (r) { busy = false; return r; });
  }

  // ---- the price box: shows what the student pays and takes the secret coupon code; built with text only (nothing from the server is run as HTML) ----
  var rs = function (paise) { var r = (Number(paise) || 0) / 100; return '\u20B9' + (r % 1 ? r.toFixed(2) : String(r)); };
  function el(tag, txt, css, attrs) {
    var n = document.createElement(tag); if (txt != null) n.textContent = String(txt); if (css) n.style.cssText = css;
    if (attrs) for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }
  var boxOpen = false;
  function checkout(o) {
    o = o || {};
    var plan = o.plan === 'kid' ? 'kid' : 'classes', tier = tierOf(o), period = periodOf(o);
    if (boxOpen || busy) return Promise.resolve(false);
    boxOpen = true;
    return new Promise(function (resolve) {
      var applied = '', last = null;
      var back = el('div', null, 'position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:99998;display:flex;align-items:center;justify-content:center;padding:16px', { id: 'orbitPayBox' });
      var card = el('div', null, 'background:#fff;color:#111;border-radius:18px;max-width:380px;width:100%;padding:18px 18px 16px;font:15px/1.4 system-ui,sans-serif;box-shadow:0 10px 40px rgba(0,0,0,.35)', { role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Plan lo' });
      var title = el('div', plan === 'kid' ? 'Kid plan' : TIER_NAME[tier] + (period === 'yearly' ? ' (yearly)' : ' (monthly)'), 'font-size:19px;font-weight:700;margin-bottom:6px');
      var price = el('div', 'Price dekh rahe hain...', 'font-size:26px;font-weight:700;margin:6px 0');
      var sub = el('div', '', 'color:#555;font-size:13px;min-height:18px');
      var row = el('div', null, 'display:flex;gap:8px;margin:12px 0 4px');
      var inp = el('input', null, 'flex:1;min-width:0;padding:10px 12px;border-radius:10px;border:1px solid #999;font-size:16px;text-transform:uppercase', { type: 'text', placeholder: 'Coupon code (agar hai)', autocomplete: 'off', autocapitalize: 'characters', 'aria-label': 'Coupon code', maxlength: '40' });
      var apply = el('button', 'Lagao', 'padding:10px 14px;border-radius:10px;border:1px solid #111;background:#fff;font-size:15px;cursor:pointer', { type: 'button' });
      var msg = el('div', '', 'min-height:20px;font-size:13px;margin:4px 0 10px', { role: 'status' });
      var pay = el('button', 'Pay karo', 'width:100%;padding:12px;border-radius:12px;border:0;background:#111;color:#fff;font-size:16px;font-weight:600;cursor:pointer', { type: 'button' });
      var close = el('button', 'Band karo', 'width:100%;margin-top:8px;padding:10px;border-radius:12px;border:0;background:transparent;color:#555;font-size:14px;cursor:pointer', { type: 'button' });
      row.appendChild(inp); row.appendChild(apply);
      if (plan === 'classes' && !((tier === 'pro' || tier === 'promax') && period === 'monthly')) row.style.display = 'none';   // the coupon is for Kid, Jonaki Pro and Pro Max monthly only
      [title, price, sub, row, msg, pay, close].forEach(function (x) { card.appendChild(x); }); back.appendChild(card); document.body.appendChild(back);
      function done(v) { try { document.removeEventListener('keydown', onKey); } catch (e) { /* ignore */ } if (back.parentNode) back.parentNode.removeChild(back); boxOpen = false; resolve(v); }
      function onKey(e) { if (e.key === 'Escape') done(false); }
      document.addEventListener('keydown', onKey);
      function show(q, code) {
        last = q; applied = code || '';
        var cut = q.amount < q.list;
        price.textContent = rs(q.amount) + ' / ' + q.days + ' din';
        sub.textContent = cut ? 'Normal price ' + rs(q.list) + ' / ' + q.days + ' din' : (plan === 'kid' ? 'Kid mode ke liye. Classes alag plan hai.' : 'Sab classes ke liye. Kid mode alag plan hai.');
        if (cut) { msg.style.color = '#157f3b'; msg.textContent = q.coupon === 'lock' ? 'Aapka coupon price chalu hai.' : 'Coupon lag gaya.'; }
      }
      function ask(code) {
        var b = { plan: plan }; if (plan === 'classes') { b.tier = tier; b.period = period; } if (code) b.coupon = code;
        return api('/api/pay/quote', b).then(function (q) { show(q, code); return true; }).catch(function (e) { msg.style.color = '#b42318'; msg.textContent = (e && e.message) || 'Kuch gadbad hui.'; return false; });
      }
      apply.addEventListener('click', function () {
        var c = inp.value.trim(); if (!c) { msg.style.color = '#b42318'; msg.textContent = 'Pehle coupon code likho.'; return; }
        apply.disabled = true; msg.style.color = '#555'; msg.textContent = 'Check ho raha hai...';
        ask(c).then(function (ok) { apply.disabled = false; if (!ok && last) { applied = ''; } });
      });
      pay.addEventListener('click', function () { var c = applied; done(true); start({ plan: plan, tier: tier, period: period, coupon: c }).then(function () {}); });
      close.addEventListener('click', function () { done(false); });
      ask('').then(function (ok) { if (!ok) pay.disabled = true; });
    });
  }

  g.OrbitPay = { start: start, checkout: checkout };
  // A payment that was made but not yet confirmed (tab closed, network lost) is confirmed again a few seconds after the app opens.
  if (load(PEND)) setTimeout(function () { if (!busy) pending().catch(function () {}); }, 8000);
})(window);
