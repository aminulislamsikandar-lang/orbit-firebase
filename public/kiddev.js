/* kiddev.js - "Kid for developer": a copy of exactly what the child sees in Kid mode ("Main bachcha hoon"), shown inside ONE fixed screen.
 *
 * Why: the real Kid screens (Bolo, the games, the Saath me bolo screens) must not be touched while the new design is tried. This page shows the SAME
 * content the child gets (the kid banner + Bolo's own page with all its chips, topics and games, made by BOLO.viewHTML()), but inside a frame that never
 * scrolls: the frame measures the content and shrinks it (CSS scale) until all of it, every button, fits in the screen. The child never has to scroll to
 * reach a button. Bolo and the games are not changed; this file only wraps their output. Real progress is saved by Bolo and the games as usual (use a test account).
 *
 * Assamese: every sentence the child sees inside the frame is swapped for its Assamese text from public/kiddev-asm.js (Bolo and the games stay as they are).
 *   Texts without an Assamese version stay as they are and are counted and listed in the developer panel.
 *
 * Sound, pop-ups and star rewards come from public/kiddev-fx.js (it only watches the texts; nothing is changed in Bolo or the games).
 *
 * It is opened by the 4th button on the Kid mode role screen, under "I am mentor". It is NOT a role: a reload shows the role screen again.
 * Top bar: back arrow, title, tap counter (every tap on this page, the developer panel's own buttons excepted) and a tool button that opens the developer
 * panel (screen size, the scale used, does it fit, back to the role screen). The tool button is green when the content fits at the smallest allowed scale.
 * index.html asks KIDDEV.html() for the page (KID_STEP === 'dev') and handles the "kiddevback" button; every other button here is handled in this file.
 */
(function (g) {
  'use strict';
  var MIN = 0.45;   // the smallest scale: below this the buttons would be too small for a child's finger, so the middle area scrolls instead (and the panel says so)
  var taps = 0, panel = false, wired = false, scale = 1, over = 0, watched = null, left = [];
  var doc = g.document;

  function $(id) { return doc && doc.getElementById(id); }

  // Pure helper (tested in Node): the scale that makes the content (natural height at scale 1) fit the room, never above 1 and never below MIN.
  function fitScale(natural, room, min) {
    var lo = min == null ? MIN : min;
    if (!(natural > 0) || !(room > 0) || natural <= room) return { scale: 1, fits: true, over: 0 };
    var s = room / natural;
    if (s >= lo) return { scale: Math.floor(s * 1000) / 1000, fits: true, over: 0 };
    return { scale: lo, fits: false, over: Math.round(natural * lo - room) };
  }


  // ---- Assamese: swap the child's texts inside the frame (pure lookup first, then the DOM walk) ----
  function squeeze(t) { return String(t).replace(/\s+/g, ' ').trim(); }
  // Pure (tested in Node): the Assamese text for one text, or null when there is none. dict = { TEXT, PARTS }.
  function asm(text, dict) {
    var d = dict || g.KIDDEV_ASM, s = squeeze(text);
    if (!d || !s) return null;
    if (Object.prototype.hasOwnProperty.call(d.TEXT, s)) return d.TEXT[s];
    var look = function (x) { var r = asm(x, d); return r == null ? x : r; };
    // the same sentence with / without its full stop, and a text made of several sentences (each is translated, the rest stays)
    var alt = /[.!?]$/.test(s) ? s.slice(0, -1) : s + '.';
    if (alt !== s && Object.prototype.hasOwnProperty.call(d.TEXT, alt)) return d.TEXT[alt];
    var sent = (s.match(/[^.!?]+[.!?]*/g) || []).map(squeeze).filter(Boolean);   // (no look-behind: older iPhones cannot read it)
    if (sent.length > 1) {
      var got = 0, outp = sent.map(function (x) { var r = asm(x, d); if (r != null) got++; return r == null ? x : r; });
      if (got) return outp.join(' ');
    }
    for (var i = 0; i < d.PARTS.length; i++) {
      var m = d.PARTS[i][0].exec(s); if (!m) continue;
      var to = d.PARTS[i][1], out = typeof to === 'function' ? to(m, look) : s.replace(d.PARTS[i][0], to);
      if (out !== s) return out;
    }
    return null;
  }
  var ATTRS = ['aria-label', 'title', 'placeholder'];
  var LATIN = /[A-Za-z]{2,}/, BENGALI = /[\u0980-\u09FF]/;
  function swapAll(root) {
    if (!root || !doc) return [];
    var FX = g.KIDDEV_FX, rest = {}, n, w = doc.createTreeWalker(root, 4), nodes = [], els = root.querySelectorAll('[aria-label],[title],[placeholder]'), i, j;
    while ((n = w.nextNode())) nodes.push(n);
    for (i = 0; i < nodes.length; i++) {
      n = nodes[i];
      var tag = n.parentNode && n.parentNode.nodeName;
      if (tag === 'STYLE' || tag === 'SCRIPT') continue;
      var raw = n.nodeValue, sq = squeeze(raw), rec = origOf.get(n), o;
      if (rec && rec.t === sq) o = rec.o;   // this node still shows the Assamese text we put there: the old Roman text is what counts for the sound / reward cues
      else {
        if (!sq || !(LATIN.test(sq) || BENGALI.test(sq))) continue;   // a few old names are already in Bengali script and need the Assamese form
        o = sq;
        var a = asm(sq);
        if (a != null && a !== sq) { n.nodeValue = raw.replace(/^(\s*)[\s\S]*?(\s*)$/, function (_, l, r) { return l + a + r; }); origOf.set(n, { o: sq, t: squeeze(a) }); }
        else if (LATIN.test(sq)) rest[sq] = 1;
      }
      if (FX) FX.seen(o);
    }
    for (i = 0; i < els.length; i++) {
      for (j = 0; j < ATTRS.length; j++) {
        var v = els[i].getAttribute(ATTRS[j]); if (!v || !LATIN.test(v)) continue;
        var b = asm(v);
        if (b != null && b !== squeeze(v)) els[i].setAttribute(ATTRS[j], b); else rest['@' + squeeze(v)] = 1;
      }
    }
    if (FX) FX.sweepDone();
    return Object.keys(rest);
  }
  var origOf = typeof WeakMap === 'function' ? new WeakMap() : { get: function () { return null; }, set: function () {} };
  function watch(inn) {
    if (!inn || inn === watched || !g.MutationObserver) return;
    watched = inn;
    try { new g.MutationObserver(function () { left = swapAll(inn); }).observe(inn, { childList: true, characterData: true, subtree: true }); } catch (e) { /* ignore */ }
  }

  function say(id, text, ok) {
    var el = $(id); if (!el) return;
    if (el.textContent !== text) el.textContent = text;
    el.setAttribute('data-ok', ok === undefined ? '' : (ok ? '1' : '0'));
  }
  // Measure the real content and set the scale. Called after every draw, on resize and on a timer (Bolo redraws its own screens at any time).
  function measure() {
    if (!doc || !$('kd')) return;
    var mid = $('kdMid'), box = $('kdBox'), inn = $('kdIn');
    if (inn) { watch(inn); left = swapAll(inn); }
    azSync();
    if (mid && box && inn) {
      var cs = g.getComputedStyle ? g.getComputedStyle(mid) : null;
      var padV = cs ? (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0) : 0;
      var room = mid.clientHeight - padV, f = fitScale(0, room), s = 1, i, natural;
      // The wider the content is laid out (width = 100 / scale), the shorter it gets, so the scale is found by repeating until it stops changing.
      for (i = 0; i < 6; i++) {
        inn.style.width = (100 / s) + '%';
        natural = inn.scrollHeight;
        f = fitScale(natural, room);
        if (Math.abs(f.scale - s) < 0.004) break;
        s = f.scale;
      }
      scale = f.scale; over = f.over;
      // Safety: some parts change height with the width in odd ways, so check the real result and shrink a little more until it fits.
      var hh = 0;
      for (i = 0; i < 14; i++) {
        inn.style.width = (100 / scale) + '%';
        hh = Math.ceil(inn.scrollHeight * scale);
        if (hh <= room + 1 || scale <= MIN) break;
        scale = Math.max(MIN, Math.floor(scale * 0.97 * 1000) / 1000);
      }
      over = hh <= room + 1 ? 0 : hh - room;
      inn.style.transform = scale === 1 ? '' : 'scale(' + scale + ')';
      // after the scale is set the layout of the box is the scaled height, so nothing scrolls
      box.style.height = scale === 1 ? '' : Math.ceil(inn.scrollHeight * scale) + 'px';
      mid.setAttribute('data-fit', f.fits ? '1' : '0');
    }
    var w = g.innerWidth || 0, h = g.innerHeight || 0, dpr = g.devicePixelRatio || 1;
    say('kdTaps', taps + (taps === 1 ? ' tap' : ' taps'));
    say('kdSize', w + ' x ' + h + ' px (dpr ' + (Math.round(dpr * 10) / 10) + ')');
    say('kdScale', Math.round(scale * 100) + '%' + (scale < 1 ? ' (chhota kiya gaya)' : ' (asli size)'));
    var fits = over === 0;
    say('kdFit', fits ? 'Sab kuch ek screen me, scroll nahi' : over + ' px scroll chahiye (content bahut lamba)', fits);
    var tool = $('kdTool'); if (tool) tool.setAttribute('data-ok', fits ? '1' : '0');
    say('kdAsm', left.length ? left.length + ' text abhi Assamese me nahi' : 'Sab text Assamese me', left.length === 0);
    var ul = $('kdAsmList'); if (ul) { var lt = left.slice(0, 40).join('\n'); if (ul.textContent !== lt) ul.textContent = lt; }
  }
  // "poora A-Z sunao": shown only while the A se Z chip is the open topic; plays the whole recorded "A, B, C ... Zed" (kiddev-voice.js).
  var AZ_PLAY = '\u09B8\u09AE\u09CD\u09AA\u09C2\u09F0\u09CD\u09A3 A\u2013Z \u09B6\u09C1\u09A8\u0995', AZ_STOP = '\u09AC\u09A8\u09CD\u09A7 \u0995\u09F0\u0995';
  function azSync() {
    var row = $('kdAzRow'), b = $('kdAz'); if (!row || !b) return;
    var on = !!(doc.querySelector('#kdIn [data-bl="alpha"][aria-pressed="true"]'));
    if (row.hidden === on) row.hidden = !on;
    var V = g.KIDDEV_VOICE, playing = !!(V && V.isFull && V.isFull());
    if (!on && playing) V.stopFull();
    var t = playing && on ? AZ_STOP : AZ_PLAY;
    if (b.textContent !== t) b.textContent = t;
    b.setAttribute('data-on', playing && on ? '1' : '0');
  }
  function redraw() { if (typeof g.draw === 'function') g.draw(); }
  function boloLeave() { try { if (g.BOLO && g.BOLO.leave) g.BOLO.leave(); } catch (e) { /* ignore */ } }

  function wire() {
    if (wired || !doc) return; wired = true;
    // Every tap counts while this page is on screen (capture: it counts even if a button stops the event); this file's own buttons act here.
    doc.addEventListener('click', function (e) {
      if (!$('kd')) return;
      var b = e.target && e.target.closest ? e.target.closest('[data-act]') : null, act = b ? b.getAttribute('data-act') : '';
      if (g.KIDDEV_FX) g.KIDDEV_FX.unlock();   // sound can only start after a tap
      if (!(b && b.getAttribute('data-dev'))) taps++;   // the developer panel's own buttons (data-dev) are not child taps
      if (act === 'kdreset') taps = 0;
      else if (act === 'kdpanel') panel = !panel;
      else if (act === 'kdaz') { e.stopPropagation(); var V = g.KIDDEV_VOICE; if (V && V.toggleFull) V.toggleFull(function () { azSync(); g.setTimeout(measure, 0); }); azSync(); return; }
      else if (act === 'kdmusic') { if (g.KIDDEV_FX) g.KIDDEV_FX.toggleMusic(); return; }
      else { if (act === 'kiddevback') { boloLeave(); panel = false; } g.setTimeout(measure, 0); return; }   // index.html goes back to the role screen / Bolo handles its own buttons
      redraw();
    }, true);
    g.addEventListener('resize', measure);
    g.addEventListener('orientationchange', measure);
    g.setInterval(measure, 500);
  }

  var CSS = '.kd{position:fixed;top:0;right:0;bottom:0;left:0;z-index:50;display:flex;flex-direction:column;background:var(--bg);color:var(--tx);padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);overflow:hidden}' +
    '.kd-top{display:flex;align-items:center;gap:8px;padding:4px 10px;min-height:52px;border-bottom:1px solid var(--ln)}' +
    '.kd-top b{flex:1;font-size:16px;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.kd-pill{border:1px solid var(--ln);border-radius:99px;padding:4px 12px;font-size:14px;font-weight:700;white-space:nowrap}' +
    '.kd-ic{min-width:44px;min-height:44px;border-radius:50%;border:2px solid var(--ln);background:transparent;color:var(--tx);font-size:20px;line-height:1;cursor:pointer;padding:0;flex:0 0 auto}' +
    '.kd-ic[data-ok="1"]{border-color:#2eaa64}.kd-ic[data-ok="0"]{border-color:#d93025}' +
    '.kd-mid{position:relative;flex:1 1 auto;min-height:0;overflow:hidden;padding:6px 10px}.kd-mid[data-fit="0"]{overflow:auto}' +
    '.kd-az{padding:4px 10px 0}.kd-az[hidden]{display:none}.kd-azb{width:100%;min-height:40px;border-radius:12px;border:2px solid #e91e63;background:transparent;color:var(--tx);font-size:15px;font-weight:700;cursor:pointer}.kd-azb[data-on="1"]{background:#e91e63;color:#fff}' +
    '#kdIn{transform-origin:top left;width:100%;display:flow-root}' +
    '.kd-pn{position:absolute;top:0;right:0;bottom:0;left:0;background:var(--bg);padding:10px 14px;overflow:auto;z-index:2}' +
    '.kd-row{display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px dashed var(--ln);font-size:15px}.kd-row span:last-child{text-align:right;font-weight:700}' +
    '.kd-row span[data-ok="1"]{color:#2eaa64}.kd-row span[data-ok="0"]{color:#d93025}' +
    '.kd-pn .btn{margin:10px 0 0;width:100%;min-height:48px}.kd-pn .kd-sec{background:transparent;color:var(--tx);border:2px solid var(--ln)}';

  function panelHTML() {
    return '<div class="kd-pn" id="kdPn"><b>Developer panel</b>' +
      '<div class="kd-row"><span>Screen</span><span id="kdSize">-</span></div>' +
      '<div class="kd-row"><span>Content ka size</span><span id="kdScale">-</span></div>' +
      '<div class="kd-row"><span>Ek screen me aata hai?</span><span id="kdFit">-</span></div>' +
      '<div class="kd-row"><span>Assamese</span><span id="kdAsm">-</span></div><pre id="kdAsmList" style="white-space:pre-wrap;font-size:12px;margin:6px 0 0;max-height:30vh;overflow:auto"></pre>' +
      '<p class="mut" style="font-size:13px;margin:8px 0 0">Yahan wahi content hai jo "Main bachcha hoon" me bachhe ko dikhta hai. Frame use itna chhota karta hai ki scroll na karna pade. Is panel ke buttons tap me nahi gine jaate.</p>' +
      '<button class="btn kd-sec" data-act="kdreset" data-dev="1">Tap 0 karo</button>' +
      '<button class="btn kd-sec" data-act="kiddevback" data-dev="1">Role screen par jao</button>' +
      '<button class="btn" style="background:var(--on);color:var(--onbg)" data-act="kdpanel" data-dev="1">Band karo</button></div>';
  }

  // The content the child sees: exactly what index.html builds for the child in Kid mode (kid start, banner, Bolo's page).
  function kidContent() {
    if (!g.BOLO) return '<p class="mut">Bolo load nahi hua.</p>';
    try { if (g.BOLO.kidStart) g.BOLO.kidStart(); } catch (e) { /* ignore */ }
    return (g.KIDLINK && g.KIDLINK.kidBannerHTML ? g.KIDLINK.kidBannerHTML() : '') + g.BOLO.viewHTML();
  }

  // The page. index.html puts this string into #app while the Kid mode step is "dev".
  function html() {
    if (!$('kd') && g.KIDDEV_FX) g.KIDDEV_FX.open();   // a fresh open: old messages never give a reward
    wire(); g.setTimeout(measure, 0);
    return '<style id="kdSty">' + CSS + '</style><div class="kd" id="kd">' +
      '<div class="kd-top"><button class="kd-ic" data-act="kiddevback" aria-label="Wapas">&larr;</button><b>Kid for developer</b>' +
      (g.KIDDEV_FX ? g.KIDDEV_FX.starsHTML() + g.KIDDEV_FX.musicHTML() : '') + '<span class="kd-pill" id="kdTaps">' + taps + (taps === 1 ? ' tap' : ' taps') + '</span>' +
      '<button class="kd-ic" id="kdTool" data-act="kdpanel" data-dev="1" aria-label="Developer panel"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14.7 6.3a4 4 0 0 0-5.4 5.1L3 17.7 6.3 21l6.3-6.3a4 4 0 0 0 5.1-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/></svg></button></div>' +
      '<div class="kd-az" id="kdAzRow" hidden><button class="kd-azb" id="kdAz" data-act="kdaz" data-on="0">' + AZ_PLAY + '</button></div>' + (g.KIDDEV_FX ? g.KIDDEV_FX.slotHTML() : '') + '<div class="kd-mid" id="kdMid"><div id="kdBox"><div id="kdIn">' + kidContent() + '</div></div>' + (panel ? panelHTML() : '') + '</div></div>';
  }

  var api = { html: html, asm: asm, fitScale: fitScale, MIN: MIN, taps: function () { return taps; }, scale: function () { return scale; }, measure: measure };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (g && g.document) g.KIDDEV = api;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
