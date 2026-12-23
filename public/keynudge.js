// public/keynudge.js  -  "AI key lagao" reminder for Jonaki.
// A student must add an AI key (BYOAK, see parent-key.js) to use AI answers. Until a key is added, a small sheet appears:
// first 3 minutes after the app opens, then every 5 minutes. It has a how-to video (/key-video.mp4), the steps, "Key lagao" and "Baad mein".
// It never interrupts: not while a video plays, not while the student types, not on exam / AI / login / plan pages, not on top of another dialog,
// not in Kid mode (the parent adds the key there). As soon as a key is saved it stops for good.
(function (g) {
  'use strict';
  var doc = g.document;
  var FIRST = 3 * 60 * 1000, EVERY = 5 * 60 * 1000, TICK = 15 * 1000, VIDEO = '/key-video.mp4';
  var OK_VIEWS = ['home', 'fav', 'pins', 'settings', 'refer', 'about'];
  var STEPS = [
    'Google AI Studio kholo (aistudio.google.com/apikey) aur login karo.',
    '"Create API key" dabao.',
    'Jo lamba code aaye, "Copy" dabao.',
    'Neeche "Key lagao" dabao aur code paste karo.'
  ];
  var next = Date.now() + FIRST, sheet = null;

  function hasKey() { return !!(g.PARENT_KEY && g.PARENT_KEY.has && g.PARENT_KEY.has()); }
  function kid() { try { return !!(g.orbitKid && g.orbitKid().on); } catch (e) { return false; } }
  function loggedIn() { try { return !!(g.orbitUser && g.orbitUser()); } catch (e) { return false; } }
  function view() { try { return g.orbitView ? g.orbitView() : ''; } catch (e) { return ''; } }
  function videoPlaying() {
    var v = doc.querySelectorAll('video'), i;
    for (i = 0; i < v.length; i++) if (!v[i].paused && !v[i].ended) return true;
    return false;
  }
  function typing() {
    var a = doc.activeElement, t = a && a.tagName;
    return t === 'INPUT' || t === 'TEXTAREA' || (a && a.isContentEditable);
  }
  function busy() {
    return !!doc.querySelector('[role="dialog"]') || videoPlaying() || typing() || OK_VIEWS.indexOf(view()) < 0;
  }
  function el(tag, props, kids) {
    var n = doc.createElement(tag), k;
    for (k in props || {}) { if (k === 'text') n.textContent = props[k]; else if (k === 'style') n.style.cssText = props[k]; else n[k] = props[k]; }
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function close() { if (sheet) { sheet.remove(); sheet = null; } }

  function show() {
    var vid = el('video', { controls: true, preload: 'none', playsInline: true, style: 'width:100%;max-height:36vh;border-radius:12px;background:#000;margin-top:12px' });
    vid.setAttribute('playsinline', '');
    vid.addEventListener('error', function () { if (vid.parentNode) vid.remove(); });   // no video file yet: the steps below still work
    vid.src = VIDEO;
    var go = el('button', { type: 'button', className: 'btn', text: 'Key lagao', style: 'padding:12px 26px' });
    go.onclick = function () { close(); try { if (g.orbitGo) g.orbitGo('ai'); } catch (e) {} };
    var later = el('button', { type: 'button', text: 'Baad mein', style: 'border:0;background:none;color:var(--mut,#666);font-size:15px;padding:12px 16px;cursor:pointer' });
    later.onclick = close;
    var box = el('div', { style: 'background:var(--bg,#f4f2ec);color:var(--tx,#111);width:100%;max-width:480px;max-height:92vh;overflow:auto;border-radius:20px 20px 0 0;padding:20px;padding-bottom:calc(20px + env(safe-area-inset-bottom,0px));box-sizing:border-box;font-family:system-ui,sans-serif' }, [
      el('h2', { text: 'AI key lagao', style: 'margin:4px 0 0;font-size:21px;text-align:center' }),
      el('p', { text: 'AI answers ke liye apni free AI key chahiye. Video dekho, 2 minute ka kaam hai.', style: 'color:var(--mut,#666);margin:6px 0 0;text-align:center' }),
      vid,
      el('ol', { style: 'margin:14px 0 0;padding-left:20px;line-height:1.7;font-size:14px' }, STEPS.map(function (t) { return el('li', { text: t }); })),
      el('div', { style: 'display:flex;gap:6px;justify-content:center;align-items:center;margin-top:16px' }, [go, later])
    ]);
    sheet = el('div', { style: 'position:fixed;inset:0;z-index:2800;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center' }, [box]);
    sheet.setAttribute('role', 'dialog');
    sheet.onclick = function (e) { if (e.target === sheet) close(); };
    doc.body.appendChild(sheet);
  }

  function tick() {
    if (hasKey()) { close(); return; }          // key saved: nothing more to ask
    if (sheet || Date.now() < next || !loggedIn() || kid() || busy()) return;
    next = Date.now() + EVERY;
    show();
  }
  if (doc && doc.body) g.setInterval(tick, TICK);
  g.KEYNUDGE = { _tick: tick, _show: show, _close: close };
  if (typeof module !== 'undefined' && module.exports) module.exports = g.KEYNUDGE;
})(typeof window !== 'undefined' ? window : globalThis);
