/* kiddev.js - "Kid for developer": a separate experiment page for the Kid-mode redesign (one screen, fewest taps).
 *
 * It is opened by the 4th button on the Kid mode role screen, under "I am mentor". It is NOT a role: a reload shows the role screen again, and the
 * child's / parent's / mentor's real screens, Bolo and the games are not touched by it. New Kid screens are tried here first and only moved into
 * the real app when they feel right on a real phone.
 *
 * Patch 2: the one-screen frame.
 *   Home     : top bar, "Kuch aur" = 6 big colour tiles (2 x 3, they fill the middle area), and ONE giant "Shuru karo" in the bottom bar.
 *              "Shuru karo" opens the topic the child used last (A se Z the first time): 1 tap from opening the page to a topic.
 *   Topic    : the same frame in the topic's colour. The topic screens are only a frame for now (demo buttons): the real topics come in the next patches.
 *   Dev tool : the round tool button in the top bar opens the developer panel (screen size, dvh, "does it fit on one screen", back to the role screen).
 *              The tool button turns green when the page fits on one screen and red when it does not.
 *              The panel's own buttons are not counted as taps. Every other tap on the page is (the counter in the top bar).
 * Only this page's own key is stored (orbit_kiddev_v1: the last topic); the tap counter and the meter are kept in memory.
 * index.html asks KIDDEV.html() for the page (KID_STEP === 'dev') and handles the "kiddevback" buttons; every other button here is handled in this file.
 */
(function (g) {
  'use strict';
  var KEY = 'orbit_kiddev_v1';
  var TOPICS = [
    { id: 'alpha', name: 'A se Z', glyph: 'A', color: '#e91e63' },
    { id: 'table', name: 'Table', glyph: '2\u00d7', color: '#2196f3' },
    { id: 'poem', name: 'Poem', glyph: '\u266a', color: '#2eaa64' },
    { id: 'byanjan', name: '\u09ac\u09cd\u09af\u099e\u09cd\u099c\u09a8', glyph: '\u0995', color: '#8e44ad', saath: '\u09b8\u09be\u09a5\u09c7 \u09ac\u09b2\u09cb' },
    { id: 'swar', name: '\u09b8\u09cd\u09ac\u09f0-\u09ac\u09f0\u09cd\u09a3', glyph: '\u0985', color: '#00969f', saath: '\u09b8\u09cd\u09ac\u09f0 \u09b8\u09be\u09a5\u09c7 \u09ac\u09b2\u09cb' },
    { id: 'games', name: 'Games', glyph: '\u2605', color: '#f59e0b' }
  ];
  var taps = 0, screen = 'home', panel = false, wired = false;
  var doc = g.document;

  function $(id) { return doc && doc.getElementById(id); }
  function topic(id) { for (var i = 0; i < TOPICS.length; i++) if (TOPICS[i].id === id) return TOPICS[i]; return null; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  // The topic "Shuru karo" opens: the one used last, A se Z the first time (pure: the stored text goes in, a topic id comes out).
  function resumeId(stored) { return topic(stored) ? stored : TOPICS[0].id; }
  function last() { try { return resumeId(g.localStorage.getItem(KEY)); } catch (e) { return TOPICS[0].id; } }
  function remember(id) { try { g.localStorage.setItem(KEY, id); } catch (e) { /* private mode: no resume, nothing breaks */ } }

  // Pure helper (tested in Node): the words for the fit check.
  function fitText(scrollPx, barInside) {
    var s = Math.max(0, Math.round(+scrollPx || 0));
    if (s === 0 && barInside) return { ok: true, text: '0 px scroll, bottom bar screen ke andar' };
    var parts = [];
    if (s > 0) parts.push(s + ' px scroll chahiye');
    if (!barInside) parts.push('bottom bar screen se bahar');
    return { ok: false, text: parts.join(', ') };
  }

  function say(id, text, ok) {
    var el = $(id); if (!el) return;
    if (el.textContent !== text) el.textContent = text;
    el.setAttribute('data-ok', ok === undefined ? '' : (ok ? '1' : '0'));
  }
  function measure() {
    if (!doc || !$('kd')) return;
    var w = g.innerWidth || 0, h = g.innerHeight || 0, dpr = g.devicePixelRatio || 1;
    say('kdTaps', taps + (taps === 1 ? ' tap' : ' taps'));
    var mid = $('kdMid'), bot = $('kdBot'), f = { ok: false, text: '-' };
    if (mid && bot && mid.getBoundingClientRect) {
      var r = bot.getBoundingClientRect();
      f = fitText(mid.scrollHeight - mid.clientHeight, r.bottom <= h + 1 && r.top >= 0);
    }
    say('kdFit', f.text, f.ok);
    var tool = $('kdTool'); if (tool && !$('kdPn')) tool.setAttribute('data-ok', f.ok ? '1' : '0');
    var dvh = !!(g.CSS && g.CSS.supports && g.CSS.supports('height', '100dvh'));
    say('kdSize', w + ' x ' + h + ' px (dpr ' + (Math.round(dpr * 10) / 10) + ')');
    say('kdDvh', dvh ? 'dvh chalta hai' : 'dvh nahi chalta (purana phone)', dvh);
  }
  function redraw() { if (typeof g.draw === 'function') g.draw(); }

  function wire() {
    if (wired || !doc) return; wired = true;
    // Every tap counts while this page is on screen (capture: it counts even if a button stops the event); this file's own buttons act here.
    doc.addEventListener('click', function (e) {
      if (!$('kd')) return;
      var b = e.target && e.target.closest ? e.target.closest('[data-act]') : null, act = b ? b.getAttribute('data-act') : '';
      if (!(b && b.getAttribute('data-dev'))) taps++;   // the developer panel's own buttons (data-dev) are not child taps
      if (act === 'kdreset') taps = 0;
      else if (act === 'kdpanel') panel = !panel;
      else if (act === 'kdhome') screen = 'home';
      else if (act === 'kdstart') { screen = last(); remember(screen); }
      else if (act === 'kdtopic') { var id = b.getAttribute('data-v'); if (!topic(id)) return; screen = id; remember(id); }
      else {
        if (act === 'kiddevback') { screen = 'home'; panel = false; }   // index.html then goes back to the role screen
        measure(); return;
      }
      redraw();
    }, true);
    g.addEventListener('resize', measure);
    g.addEventListener('orientationchange', measure);
    g.setInterval(measure, 700);   // index.html may draw the page again at any time, so the numbers are refreshed on a timer too
  }

  var CSS = '.kd{--kc:var(--on);position:fixed;top:0;right:0;bottom:0;left:0;z-index:50;display:flex;flex-direction:column;background:var(--bg);color:var(--tx);padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)}' +
    '.kd-top{display:flex;align-items:center;gap:8px;padding:6px 10px;min-height:56px;border-bottom:1px solid var(--ln)}' +
    '.kd-top b{flex:1;font-size:17px;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.kd-pill{border:1px solid var(--ln);border-radius:99px;padding:4px 12px;font-size:14px;font-weight:700;white-space:nowrap}' +
    '.kd-ic{min-width:48px;min-height:48px;border-radius:50%;border:2px solid var(--ln);background:transparent;color:var(--tx);font-size:22px;line-height:1;cursor:pointer;padding:0;flex:0 0 auto}' +
    '.kd-ic[data-ok="1"]{border-color:#2eaa64}.kd-ic[data-ok="0"]{border-color:#d93025}' +
    '.kd-mid{position:relative;flex:1 1 auto;min-height:0;overflow:auto;scrollbar-width:none;padding:10px 14px;display:flex;flex-direction:column}.kd-mid::-webkit-scrollbar{display:none}' +
    '.kd-h{font-size:clamp(14px,2.4vh,17px);font-weight:700;margin:0 0 8px;color:var(--mut)}' +
    '.kd-g{flex:1 1 auto;min-height:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:repeat(3,minmax(0,1fr));gap:10px}' +
    '.kd-t{min-width:0;min-height:0;border:0;border-radius:18px;background:var(--kc);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-weight:800;cursor:pointer;padding:4px;box-shadow:0 3px 0 rgba(0,0,0,.18)}' +
    '.kd-t i{font-style:normal;font-size:clamp(28px,6.5vh,54px);line-height:1}.kd-t span{font-size:clamp(14px,2.5vh,19px)}' +
    '.kd-t[aria-current="true"]{outline:4px solid var(--tx);outline-offset:2px}' +
    '.kd-big{flex:1 1 auto;min-height:0;border-radius:24px;background:var(--kc);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:10px}' +
    '.kd-big i{font-style:normal;font-weight:800;font-size:clamp(64px,26vh,170px);line-height:1}.kd-big span{font-size:clamp(16px,3vh,22px);font-weight:700}' +
    '.kd-note{margin:8px 0 0;font-size:13px;color:var(--mut);text-align:center}' +
    '.kd-bot{display:flex;gap:10px;padding:10px 12px 12px;border-top:1px solid var(--ln)}' +
    '.kd-bot .btn{margin:0;flex:1 1 0;min-height:64px;font-size:20px;font-weight:800;background:var(--kc);color:#fff;border-radius:18px;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.15}' +
    '.kd-bot .btn small{font-size:13px;font-weight:600;opacity:.92}' +
    '.kd-pn{position:absolute;top:0;right:0;bottom:0;left:0;background:var(--bg);padding:10px 14px;overflow:auto;z-index:2}' +
    '.kd-row{display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px dashed var(--ln);font-size:15px}.kd-row span:last-child{text-align:right;font-weight:700}' +
    '.kd-row span[data-ok="1"]{color:#2eaa64}.kd-row span[data-ok="0"]{color:#d93025}' +
    '@media (orientation:landscape){.kd-g{grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr))}}' +
    '.kd-pn .btn{margin:10px 0 0;width:100%;min-height:48px}.kd-pn .kd-sec{background:transparent;color:var(--tx);border:2px solid var(--ln)}';

  function panelHTML() {
    return '<div class="kd-pn" id="kdPn"><b>Developer panel</b>' +
      '<div class="kd-row"><span>Screen</span><span id="kdSize">-</span></div>' +
      '<div class="kd-row"><span>dvh</span><span id="kdDvh">-</span></div>' +
      '<div class="kd-row"><span>Ek screen me aata hai?</span><span id="kdFit">-</span></div>' +
      '<p class="mut" style="font-size:13px;margin:8px 0 0">Panel band karne par upar ka gol tool button hara ho to sab ek screen me aata hai, lal ho to nahi. Is panel ke buttons tap me nahi gine jaate.</p>' +
      '<button class="btn kd-sec" data-act="kdreset" data-dev="1">Tap 0 karo</button>' +
      '<button class="btn kd-sec" data-act="kiddevback" data-dev="1">Role screen par jao</button>' +
      '<button class="btn" style="background:var(--on);color:var(--onbg)" data-act="kdpanel" data-dev="1">Band karo</button></div>';
  }

  // The page. index.html puts this string into #app while the Kid mode step is "dev".
  function html() {
    wire(); g.setTimeout(measure, 0);
    var home = screen === 'home' || !topic(screen), t = home ? null : topic(screen), L = last(), LT = topic(L);
    var top = '<div class="kd-top">' +
      (home ? '<button class="kd-ic" data-act="kiddevback" aria-label="Wapas">&larr;</button><b>Namaste</b>'
            : '<button class="kd-ic" data-act="kdhome" aria-label="Home">&larr;</button><b>' + esc(t.name) + '</b>') +
      '<span class="kd-pill" id="kdTaps">' + taps + (taps === 1 ? ' tap' : ' taps') + '</span>' +
      '<button class="kd-ic" id="kdTool" data-act="kdpanel" data-dev="1" aria-label="Developer panel">&#128736;</button></div>';
    var mid, bot;
    if (home) {
      mid = '<p class="kd-h">Kuch aur</p><div class="kd-g">' + TOPICS.map(function (x) {
        return '<button class="kd-t" style="--kc:' + x.color + '" data-act="kdtopic" data-v="' + x.id + '"' + (x.id === L ? ' aria-current="true"' : '') + '><i>' + esc(x.glyph) + '</i><span>' + esc(x.name) + '</span></button>';
      }).join('') + '</div>';
      bot = '<button class="btn" style="--kc:' + LT.color + '" data-act="kdstart">Shuru karo<small>' + esc(LT.name) + '</small></button>';
    } else {
      mid = '<div class="kd-big" style="--kc:' + t.color + '"><i>' + esc(t.glyph) + '</i><span>' + esc(t.name) + '</span></div><p class="kd-note">Demo: ye topic aage ke patch me yahan banega. Buttons abhi kuch nahi karte.</p>';
      bot = (t.saath ? '<button class="btn" style="--kc:' + t.color + '" data-act="kdnoop">' + esc(t.saath) + '</button>' : '') +
        '<button class="btn" style="--kc:' + t.color + '" data-act="kdnoop">' + (t.saath ? 'Bolo' : 'Shuru') + '</button>';
    }
    return '<style id="kdSty">' + CSS + '</style><div class="kd" id="kd">' + top +
      '<div class="kd-mid" id="kdMid">' + mid + (panel ? panelHTML() : '') + '</div>' +
      '<div class="kd-bot" id="kdBot">' + bot + '</div></div>';
  }

  var api = { html: html, fitText: fitText, resumeId: resumeId, TOPICS: TOPICS, taps: function () { return taps; }, screen: function () { return screen; }, measure: measure };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (g && g.document) g.KIDDEV = api;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
