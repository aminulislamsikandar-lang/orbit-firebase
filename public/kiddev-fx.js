/* kiddev-fx.js - pop-ups, sound effects, soft music and star rewards for the "Kid for developer" page (public/kiddev.js). Nothing here touches Bolo or the games.
 *
 * How it knows what happened: kiddev.js shows every text of the child's screen to FX.seen() (the OLD Roman text, before it is swapped for Assamese) and calls
 * FX.sweepDone() after each pass. A message that APPEARS ("Sahi bola: ...", "Shabaash! ...") is a cue; a message that only stays on screen is not. The first
 * pass after the page opens is only remembered, so an old message never gives a reward.
 *
 * Nothing may interrupt or overlap anything else:
 *   - ONE pop-up at a time (a queue, at most 3 waiting; the least important is dropped first; the same kind never repeats within 1.5 s).
 *   - The pop-up card sits in its own slot in the MIDDLE-TOP of the frame (between the top bar and the content); the content is made a little smaller to give it
 *     room, so the card never covers anything. It never takes a tap and it is shown at once.
 *   - ONE sound at a time, made with the Web Audio API (no files, no network). Music and effects are never played together: the music is faded out for an effect.
 *   - QUIET rule: no SOUND (the card still shows at once, a skipped sound is not delayed) while the child's mic is listening or a recording runs, while any voice / audio / video plays, while the Jahaz game is open
 *   or the page is hidden, so the recogniser never hears Jonaki's own sounds.
 *   - Stars are counted at once; only the pop-up waits.
 * Stored (this phone only): orbit_kiddev_fx_v1 = { stars, music }.
 */
(function (g) {
  'use strict';
  var KEY = 'orbit_kiddev_fx_v1', doc = g.document;
  var PRIO = { try: 1, good: 2, level: 3, badge: 4 }, MS = { try: 1500, good: 1400, level: 2600, badge: 2800 }, GAP = 300, DEDUPE = 1500, MAXQ = 3, STALE = 8000;
  var BADGES = [[10, 'ব্ৰোঞ্জ বেজ', '#b87333'], [25, 'ৰূপ বেজ', '#8e9aa6'], [50, 'সোণ বেজ', '#e0a800'], [100, 'হীৰা বেজ', '#2196f3']];
  var GOOD = ['শাবাস!', 'বাহ!', 'অতি ভাল!', 'শুদ্ধ!'];

  // ---------- pure parts (tested in Node) ----------
  function squeeze(t) { return String(t).replace(/\s+/g, ' ').trim(); }
  // what an old Roman text means: 'level' (a level / a whole game is done), 'good' (right), 'try' (try again, said kindly) or null
  function classify(raw) {
    var s = squeeze(raw);
    if (!s) return null;
    if (/^Shabaa?sh! (Agla level|Naya level|Sab level|ABC ke saare|Saari jodi)|^Level up/i.test(s)) return 'level';
    if (/^(Sahi bola|Shabaa?sh|Well done|Great job)/i.test(s)) return 'good';
    if (/^(Phir se bolo|Galat\b|Ye wo letter nahi|Phir koshish|Awaaz saaf nahi)/i.test(s)) return 'try';
    return null;
  }
  // the badge newly earned when the stars go from `from` to `to` (the highest one crossed), or null
  function badgeFor(from, to) {
    var hit = null;
    for (var i = 0; i < BADGES.length; i++) if (from < BADGES[i][0] && to >= BADGES[i][0]) hit = BADGES[i];
    return hit;
  }
  // The pop-up queue: one at a time, same kind not within DEDUPE, at most MAXQ waiting, important ones first, stale ones dropped.
  function makeQueue() {
    var q = [], cur = null, last = {};
    return {
      push: function (cue, now) {
        if (last[cue.kind] != null && now - last[cue.kind] < DEDUPE) return false;
        last[cue.kind] = now; cue.at = now; q.push(cue);
        while (q.length > MAXQ) {   // drop the least important, oldest first
          var w = 0; for (var i = 1; i < q.length; i++) if (PRIO[q[i].kind] < PRIO[q[w].kind]) w = i;
          q.splice(w, 1);
        }
        return true;
      },
      // the cue to show now, or null: never while one is on screen, never when it is not quiet
      // the cue to show now, or null. Never while one is on screen, EXCEPT that a more important cue (a level, a badge) takes the place of a lesser one at once
      // (still one at a time); never when `quiet` is false.
      pull: function (now, quiet) {
        q = q.filter(function (c) { return now - c.at < STALE; });
        if (!quiet || !q.length) return null;
        var b = 0; for (var i = 1; i < q.length; i++) if (PRIO[q[i].kind] > PRIO[q[b].kind]) b = i;
        if (cur && now < cur.until && PRIO[q[b].kind] <= PRIO[cur.cue.kind]) return null;
        var c = q.splice(b, 1)[0]; cur = { cue: c, until: now + (MS[c.kind] || 1500) };
        return c;
      },
      done: function () { cur = null; },
      busy: function (now) { return !!(cur && now < cur.until); },
      size: function () { return q.length; }
    };
  }

  // ---------- state ----------
  var st = { stars: 0, music: true }, loaded = false;
  function load() {
    if (loaded) return; loaded = true;
    try { var j = JSON.parse(g.localStorage.getItem(KEY) || 'null'); if (j) { st.stars = Math.max(0, Math.floor(+j.stars) || 0); st.music = j.music !== false; } } catch (e) { /* private mode */ }
  }
  function save() { try { g.localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* ignore */ } }

  var Q = makeQueue(), prev = {}, cur = {}, primed = false, timer = 0, popTimer = 0, goodN = 0;
  function now() { return Date.now(); }

  // ---------- quiet ----------
  function quiet() {
    if (!doc || doc.hidden) return false;
    try {
      if (g.speechSynthesis && g.speechSynthesis.speaking) return false;
      if (doc.querySelector('.bl-mic.on, [data-bl$="utostop"], #blJahaz')) return false;
      var m = doc.querySelectorAll('audio,video');
      for (var i = 0; i < m.length; i++) if (!m[i].paused && !m[i].ended && !m[i].muted) return false;
    } catch (e) { /* ignore */ }
    return true;
  }

  // ---------- sound (Web Audio, one voice at a time) ----------
  var ctx = null, master = null, musicGain = null, musicOn = false, mTimer = 0, mStep = 0, sfxUntil = 0;
  function audio() {
    if (ctx) return ctx;
    var AC = g.AudioContext || g.webkitAudioContext; if (!AC) return null;
    try { ctx = new AC(); master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination); musicGain = ctx.createGain(); musicGain.gain.value = 0; musicGain.connect(master); } catch (e) { ctx = null; }
    return ctx;
  }
  function unlock() { var c = audio(); if (c && c.state === 'suspended' && c.resume) { try { c.resume(); } catch (e) { /* ignore */ } } }
  function tone(dest, f, t0, dur, vol, type) {
    var o = ctx.createOscillator(), gn = ctx.createGain();
    o.type = type || 'sine'; o.frequency.value = f;
    gn.gain.setValueAtTime(0.0001, t0); gn.gain.exponentialRampToValueAtTime(vol, t0 + 0.02); gn.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(gn); gn.connect(dest); o.start(t0); o.stop(t0 + dur + 0.05);
  }
  var NOTE = { C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880, C6: 1046.5, E6: 1318.5, G4: 392, A4: 440, E4: 329.63, C4: 261.63, D4: 293.66 };
  function sfx(kind) {
    var c = audio(); if (!c || c.state !== 'running') return 0;
    var t = c.currentTime + 0.03, seq, step = 0.09, dur = 0.28;
    if (kind === 'good') seq = ['C5', 'E5', 'G5', 'C6'];
    else if (kind === 'level') { seq = ['C5', 'E5', 'G5', 'C6', 'G5', 'C6', 'E6']; step = 0.11; dur = 0.4; }
    else if (kind === 'badge') { seq = ['G4', 'C5', 'E5', 'G5', 'C6', 'E6', 'G5', 'C6']; step = 0.12; dur = 0.5; }
    else seq = ['G4', 'E4'];
    if (kind === 'try') { step = 0.16; dur = 0.3; }
    for (var i = 0; i < seq.length; i++) tone(master, NOTE[seq[i]], t + i * step, dur, kind === 'try' ? 0.12 : 0.2, kind === 'try' ? 'sine' : 'triangle');
    var total = seq.length * step + dur;
    musicGain.gain.cancelScheduledValues(c.currentTime); musicGain.gain.setTargetAtTime(0, c.currentTime, 0.03);   // music is out of the way for the effect
    sfxUntil = now() + total * 1000 + 250;
    return total;
  }
  // a slow, soft pentatonic lullaby; one note every 700 ms; fades in and out
  var TUNE = ['C4', 'E4', 'G4', 'A4', 'G4', 'E4', 'D4', 'E4', 'C4', 'D4', 'E4', 'G4', 'E4', 'D4', 'C4', null];
  function musicStep() {
    if (!ctx || !musicOn) return;
    var n = TUNE[mStep++ % TUNE.length]; if (n) tone(musicGain, NOTE[n] || 261.63, ctx.currentTime + 0.02, 1.2, 0.5, 'sine');
  }
  function musicStart() {
    var c = audio(); if (!c || c.state !== 'running' || musicOn) return;
    musicOn = true; musicGain.gain.cancelScheduledValues(c.currentTime); musicGain.gain.setTargetAtTime(0.07, c.currentTime, 0.6);
    musicStep(); mTimer = g.setInterval(musicStep, 700);
  }
  function musicStop() {
    if (!musicOn && !mTimer) return;
    musicOn = false; if (mTimer) { g.clearInterval(mTimer); mTimer = 0; }
    if (ctx && musicGain) { musicGain.gain.cancelScheduledValues(ctx.currentTime); musicGain.gain.setTargetAtTime(0, ctx.currentTime, 0.15); }
  }

  // ---------- pop-up (one card, never takes a tap) ----------
  var SVGS = {
    star: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/></svg>',
    medal: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M7 2h4l1 6-3 1zM17 2h-4l-1 6 3 1z"/><circle cx="12" cy="15" r="6" fill="currentColor"/></svg>',
    note: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M9 3v11.3A3.5 3.5 0 1 0 11 17.5V7.2l8-1.7v7.8A3.5 3.5 0 1 0 21 16.5V2z"/></svg>',
    again: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M20 12a8 8 0 1 1-2.5-5.8M20 4v5h-5"/></svg>'
  };
  // The pop-up is a card in its own slot (#kdSlot, made by kiddev.js) between the top bar and the content. While a card is on, the slot gets height and the frame
  // shrinks the content a little to make room, so the card never covers anything. It takes no taps. The slot is re-made by kiddev.js on every draw, so the card
  // is described here as a string (slotHTML) as well and put back at once after a redraw.
  var CSS = '.kd-slot{flex:0 0 auto;height:0;overflow:hidden;display:flex;align-items:center;justify-content:center;pointer-events:none}.kd-slot[data-on="1"]{height:64px}' +
    '.kdfx-card{pointer-events:none;box-sizing:border-box;max-width:94%;display:flex;align-items:center;gap:12px;padding:6px 18px 6px 8px;border-radius:99px;background:var(--card,#fff);color:var(--tx,#222);border:3px solid var(--fc,#2eaa64);box-shadow:0 6px 16px rgba(0,0,0,.16);animation:kdfxin .2s ease-out both}' +
    '.kdfx-card.still{animation:none}' +
    '.kdfx-ic{flex:0 0 auto;width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--fc,#2eaa64);color:#fff}' +
    '.kdfx-ic svg{width:22px;height:22px}' +
    '.kdfx-card b{font-size:18px;line-height:1.1;white-space:nowrap}.kdfx-card span.s{font-size:15px;font-weight:800;color:var(--fc,#2eaa64);white-space:nowrap}' +
    '@keyframes kdfxin{from{opacity:0;transform:scale(.9)}to{opacity:1;transform:none}}' +
    '@media (prefers-reduced-motion:reduce){.kdfx-card{animation:none}}';
  function esc(x) { return String(x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function injectCss() {
    if (!doc || doc.getElementById('kdFxSty')) return;
    var s = doc.createElement('style'); s.id = 'kdFxSty'; s.textContent = CSS; doc.head.appendChild(s);
  }
  var active = null;   // { cue, until }: the card that is on screen now
  function cardHTML(cue, still) {
    var ico = cue.kind === 'try' ? SVGS.again : cue.kind === 'badge' ? SVGS.medal : SVGS.star;
    return '<div class="kdfx-card ' + esc(cue.kind) + (still ? ' still' : '') + '" style="--fc:' + esc(cue.color) + '"><span class="kdfx-ic">' + ico + '</span><b>' + esc(cue.title) + '</b><span class="s">' + esc(cue.line) + '</span></div>';
  }
  // kiddev.js puts this between the top bar and the content on every draw
  function slotHTML() {
    injectCss();
    return '<div class="kd-slot" id="kdSlot" aria-live="polite" data-on="' + (active ? '1' : '0') + '">' + (active ? cardHTML(active.cue, true) : '') + '</div>';
  }
  function paintSlot(animate) {
    var sl = doc && doc.getElementById('kdSlot'); if (!sl) return;
    var on = active ? '1' : '0', has = !!sl.firstChild;
    if (sl.getAttribute('data-on') === on && has === !!active) return;
    sl.setAttribute('data-on', on);
    // the card is built from its parts (no innerHTML); the slot is the only thing that moves the layout
    while (sl.firstChild) sl.removeChild(sl.firstChild);
    if (active) sl.appendChild(buildCard(active.cue, !animate));
    if (g.KIDDEV && g.KIDDEV.measure) g.KIDDEV.measure();   // the content takes the room the slot gives or takes
  }
  function el(tag, cls, text) { var e = doc.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  // the icon as a real SVG element, built from the SVGS strings above without innerHTML (only path / circle shapes are used)
  function svgEl(str) {
    var NS = 'http://www.w3.org/2000/svg', root = doc.createElementNS(NS, 'svg'), re = /<(path|circle)\s([^>]*?)\/>/g, m, ar;
    root.setAttribute('viewBox', '0 0 24 24'); root.setAttribute('width', '24'); root.setAttribute('height', '24'); root.setAttribute('aria-hidden', 'true');
    while ((m = re.exec(str))) {
      var e = doc.createElementNS(NS, m[1]), at = /([\w-]+)="([^"]*)"/g;
      while ((ar = at.exec(m[2]))) e.setAttribute(ar[1], ar[2]);
      root.appendChild(e);
    }
    return root;
  }
  function buildCard(cue, still) {
    var card = el('div', 'kdfx-card ' + cue.kind + (still ? ' still' : '')), ic = el('span', 'kdfx-ic');
    ic.appendChild(svgEl(cue.kind === 'try' ? SVGS.again : cue.kind === 'badge' ? SVGS.medal : SVGS.star));
    card.style.setProperty('--fc', cue.color); card.appendChild(ic); card.appendChild(el('b', '', cue.title)); card.appendChild(el('span', 's', cue.line));
    return card;
  }
  var stats = { played: 0, skipped: 0 };
  // The card is shown at once. Only the SOUND obeys the quiet rule (and is skipped, never delayed, when it is not quiet).
  function show(cue) {
    active = { cue: cue, until: now() + (MS[cue.kind] || 1500) };
    paintSlot(true);
    if (quiet()) { stats.played++; sfx(cue.kind); } else stats.skipped++;
  }
  function hideAll() { active = null; Q.done(); paintSlot(false); }

  // ---------- the loop ----------
  function mkCue(kind, extra) {
    var c = { kind: kind, title: '', line: '', color: '#2eaa64' };
    if (kind === 'good') { c.title = GOOD[goodN++ % GOOD.length]; c.line = '+1 তৰা'; }
    else if (kind === 'level') { c.title = 'অভিনন্দন!'; c.line = '+3 তৰা'; c.color = '#f59e0b'; }
    else if (kind === 'badge') { c.title = 'নতুন বেজ!'; c.line = extra[1]; c.color = extra[2]; }
    else { c.title = 'আকৌ এবাৰ!'; c.line = 'তুমি পাৰিবা'; c.color = '#2196f3'; }
    return c;
  }
  function reward(kind) {
    load();
    var add = kind === 'level' ? 3 : kind === 'good' ? 1 : 0, from = st.stars;
    if (add) { st.stars += add; save(); }
    Q.push(mkCue(kind), now());
    var b = add ? badgeFor(from, st.stars) : null;
    if (b) Q.push(mkCue('badge', b), now() + 1600);   // later than the cue above, so the dedupe never swallows it
    paint();
    g.setTimeout(tick, 0);   // the card does not wait for the next 250 ms beat
  }
  function paint() {
    if (!doc) return;
    var s = doc.getElementById('kdStarN'); if (s && s.textContent !== String(st.stars)) s.textContent = st.stars;
    var m = doc.getElementById('kdMusic'); if (m) { m.setAttribute('aria-pressed', st.music ? 'true' : 'false'); m.style.opacity = st.music ? '1' : '.45'; }
  }
  function tick() {
    if (!doc) return;
    if (!doc.getElementById('kd')) { active = null; musicStop(); return; }
    var q = quiet(), t = now();
    if (active && t >= active.until) hideAll();
    var c = Q.pull(t, true); if (c) show(c);   // a lesser card on screen is replaced at once by a level / badge card
    if (active) paintSlot(false);   // a redraw of the page made a new empty slot: put the card back
    // music only when it is calm: nothing queued, no card or effect now, the child is not speaking
    if (st.music && q && !active && Q.size() === 0 && t > sfxUntil) musicStart(); else musicStop();
    paint();
  }
  function start() { load(); if (!timer && doc) timer = g.setInterval(tick, 250); }

  // kiddev.js calls these: open() when the page is shown fresh, seen(text) for every OLD text of a pass, sweepDone() at the end of a pass
  function open() { primed = false; prev = {}; cur = {}; start(); }
  function seen(orig) { var s = squeeze(orig); if (s) cur[s] = 1; }
  function sweepDone() {
    var fresh = [], k;
    if (primed) for (k in cur) if (!prev[k]) fresh.push(k);
    prev = cur; cur = {}; primed = true;
    var best = null;
    for (var i = 0; i < fresh.length; i++) { var kind = classify(fresh[i]); if (kind && (!best || PRIO[kind] > PRIO[best])) best = kind; }
    if (best) reward(best);   // several messages in one pass count once, the best one
  }
  function toggleMusic() { load(); st.music = !st.music; save(); unlock(); if (!st.music) musicStop(); paint(); }
  function starsHTML() { load(); return '<span class="kd-pill" id="kdStars" style="display:inline-flex;align-items:center;gap:4px;color:#f59e0b">' + SVGS.star.replace('width="22" height="22"', 'width="18" height="18"') + '<b id="kdStarN" style="color:var(--tx);flex:none;font-size:14px">' + st.stars + '</b></span>'; }
  function musicHTML() { load(); return '<button class="kd-ic" id="kdMusic" data-act="kdmusic" data-dev="1" aria-label="সংগীত" aria-pressed="' + (st.music ? 'true' : 'false') + '" style="opacity:' + (st.music ? 1 : .45) + '">' + SVGS.note.replace('width="22" height="22"', 'width="20" height="20"') + '</button>'; }

  var api = { classify: classify, badgeFor: badgeFor, makeQueue: makeQueue, BADGES: BADGES, open: open, seen: seen, sweepDone: sweepDone, unlock: unlock, toggleMusic: toggleMusic, starsHTML: starsHTML, slotHTML: slotHTML, stats: stats, queued: function () { return Q.size(); }, active: function () { return !!active; }, musicHTML: musicHTML,
    stars: function () { load(); return st.stars; }, quiet: quiet, tick: tick, _reward: reward };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (g && g.document) g.KIDDEV_FX = api;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
