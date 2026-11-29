// kidplan.js - the free tier of Kid mode (the server answers { on:false } until Render env KID_FREE_PLAN=on, and then this file does nothing at all).
// A Kid account without the Kid plan gets some minutes of play a day and only a few topics; the rest shows a friendly lock card. The Kid plan is bought by the PARENT inside "Parent ke liye" (Razorpay).
// The child's device sends a heartbeat (secs) every 15 s while the child is really playing; the server counts the time (a refresh or a cleared cache gives nothing back).
// The games run in the browser, so this is a soft paywall: it stops an ordinary child. If the server can not be reached the games simply keep working (they work offline today).
(function (g) {
  'use strict';
  var S = { on: false, plus: false, left: null, seconds: 600, modes: [], until: 0, pay: {}, ready: false, last: 0, active: Date.now() };
  var busy = false, unsent = 0, lastTick = Date.now();

  var kid = function () { var k = g.orbitKid ? g.orbitKid() : null; return k && k.on ? k : null; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var rs = function (n) { return '\u20B9' + (Number(n) || 0); };
  var mins = function (sec) { var m = Math.max(0, Math.round((Number(sec) || 0) / 60)); return m + ' minute'; };

  function call(secs) {
    return Promise.resolve(g.CLOUD && g.CLOUD.token ? g.CLOUD.token() : null).then(function (tok) {
      if (!tok) throw new Error('login');
      return fetch((g.ORBIT_API || '') + '/api/kidplan', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify({ secs: secs || 0 }), signal: AbortSignal.timeout(20000) });
    }).then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || 'error'); return j; }); });
  }
  function apply(j) {
    var wasPlus = S.plus && S.on, wasLocked = S.ready && S.on && !S.plus, overBefore = timeOver();
    if (!j || !j.on) { S.on = false; S.ready = true; if (overBefore || wasLocked) redraw(); return; }
    S.on = true; S.plus = !!j.plus; S.seconds = j.seconds || 600; S.left = S.plus ? null : (j.left == null ? S.left : j.left); S.modes = Array.isArray(j.modes) ? j.modes : [];
    S.until = Number(j.until) || 0; S.pay = j.pay || {}; S.ready = true; S.last = Date.now();
    var locked = S.on && !S.plus;
    if (S.plus !== wasPlus || locked !== wasLocked || overBefore !== timeOver()) redraw();   // the locks appear, the time is over, or the plan starts: the screen is drawn again
  }
  function redraw() { try { if (g.orbitRedraw) g.orbitRedraw(); } catch (e) { /* ignore */ } }

  // ---- questions the Bolo screen asks ----
  // Time over: only when the server said so (never while it is unknown).
  function timeOver() { return !!(S.ready && S.on && !S.plus && S.left != null && S.left <= 0); }
  // A topic chip is locked when the free tier is on, the family has no Kid plan, and the topic is not in the free list. Pages that are not topic chips are never locked here.
  function modeLocked(mode, chips) {
    if (!(S.ready && S.on && !S.plus)) return false;
    if (chips && chips.indexOf(mode) < 0) return false;
    return S.modes.indexOf(mode) < 0;
  }
  function card(title, text) {
    return '<div class="card" role="status"><h2 class="sec" style="margin:0 0 6px">' + esc(title) + '</h2><p class="mut" style="margin:0">' + esc(text) + '</p>'
      + '<p class="mut" style="margin:10px 0 0">Mummy ya Papa se kaho: neeche <b>Parent ke liye</b> mein Kid plan hai.</p></div>';
  }
  function overHTML() { return card('Aaj ka free time poora hua', 'Kal phir khelenge! Roz ' + mins(S.seconds) + ' free hai. Kid plan se roz bina limit khel sakte ho.'); }
  function lockHTML(name) { return card('\uD83D\uDD12 ' + String(name || 'Ye game'), 'Ye Kid plan mein hai. Free mein kuch games khule hain, baaki Kid plan lene par.'); }

  // The block inside "Parent ke liye" (the Kid's own screen): what is free, what the plan gives, and the button. canEdit = no PIN, or the PIN was entered.
  function parentHTML(canEdit) {
    if (!S.ready || !S.on) return '';
    if (S.plus) {
      var d = S.until > Date.now() ? Math.max(1, Math.ceil((S.until - Date.now()) / 86400000)) : 0;
      return '<div class="bl-row" style="display:block;margin:10px 0"><b>Kid plan chalu hai</b>' + (d ? ' <span class="mut">(' + d + ' din baaki)</span>' : '') + '<p class="mut" style="margin:4px 0 0">Sab games khule hain aur roz ki free limit nahi hai.</p>'
        + (d && d <= 5 && S.pay && S.pay.enabled ? '<button class="chip" style="margin-top:6px" data-bl="kidplan"' + (canEdit ? '' : ' disabled') + '>Renew karo</button>' : '') + '</div>';
    }
    var can = !!(S.pay && S.pay.enabled);
    return '<div class="bl-row" style="display:block;margin:10px 0"><b>Kid plan</b>'
      + '<p class="mut" style="margin:4px 0 6px">Abhi free: roz ' + esc(mins(S.seconds)) + ' aur kuch games. Kid plan mein: sab games, roz bina limit' + (can ? ' (' + esc(rs(S.pay.kidRupees)) + ' / ' + esc(S.pay.days) + ' din)' : '') + '.</p>'
      + '<button class="btn" data-bl="kidplan"' + (can && canEdit ? '' : ' disabled') + '>Kid plan lo</button>'
      + (!canEdit ? '<p class="mut" style="margin:6px 0 0">Pehle parent PIN daalo.</p>' : (!can ? '<p class="mut" style="margin:6px 0 0">Payment abhi shuru nahi hua hai.</p>' : '')) + '</div>';
  }
  function buy() { if (g.OrbitPay) return (g.OrbitPay.checkout || g.OrbitPay.start)({ plan: 'kid' }); return Promise.resolve(false); }

  // ---- the heartbeat: only the child's own device counts time, and only while the page is visible and the child touched it in the last minute ----
  ['pointerdown', 'keydown', 'touchstart', 'scroll'].forEach(function (ev) { try { g.addEventListener(ev, function () { S.active = Date.now(); }, { passive: true, capture: true }); } catch (e) { /* ignore */ } });
  function tick() {
    var k = kid(); if (!k || busy) return;
    var now = Date.now(), el = Math.floor((now - lastTick) / 1000); lastTick = now;
    var playing = k.role === 'kid' && !g.document.hidden && now - S.active < 60000;
    if (playing && !timeOver()) unsent = Math.min(20, unsent + Math.min(el, 20));
    if (!playing && S.ready && now - S.last < 60000) return;   // status only once a minute
    var secs = unsent; unsent = 0; busy = true;
    call(secs).then(apply).catch(function () { unsent = Math.min(20, unsent + secs); }).then(function () { busy = false; });
  }
  g.addEventListener('orbit-paid', function () { S.last = 0; KIDPLAN_refresh(); });
  function KIDPLAN_refresh() { if (kid()) { busy = true; call(0).then(apply).catch(function () {}).then(function () { busy = false; }); } }
  var iv = setInterval(tick, 15000); setTimeout(tick, 2500);
  if (iv && iv.unref) iv.unref();

  g.KIDPLAN = { timeOver: timeOver, modeLocked: modeLocked, overHTML: overHTML, lockHTML: lockHTML, parentHTML: parentHTML, buy: buy, status: function () { return S; }, _tick: tick };
})(window);
