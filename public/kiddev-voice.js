/* kiddev-voice.js - recorded English alphabet voice for "Kid for developer" ONLY.
 *
 * What it does: while the "Kid for developer" page (#kd, public/kiddev.js) is on screen, an English phrase that is just a letter ("B"), a letter with its
 * word ("B for Ball") or a list of letters ("A, B, C") is played from the recorded clips in public/audio/en-alphabet/ (made with ElevenLabs) instead of the
 * phone's voice. Every other phrase ("Try again", "Make the word", a whole word ...) still uses the phone's voice exactly as before.
 *
 * How: ABC Games, ABC Levels and Bolo are NOT changed. They already speak through speechSynthesis.speak(); this file wraps that one call. The wrapper
 * only acts when #kd exists, so the real Kid mode ("Main bachcha hoon") keeps the phone voice. If a clip can not be loaded or played, the phone voice
 * speaks the phrase instead, so a phrase is never lost. The games wait for the voice to finish before the next question (utterance.onend), so the
 * wrapper calls onend when the last clip has ended, like the phone voice does.
 *
 * Words: ABC Games and ABC Levels use the same word for each letter as the recording (G Goat, J Jug, M Mango, R Rabbit, X X-ray, Y Yak ...), so every "B for Ball" style
 * phrase is a clip; if a game word ever differs from the recorded word, that phrase uses the phone voice. Z is recorded as "Zed".
 * Sound: one hidden <audio id="kdVoice"> plays all clips (one element: phones allow it after the first tap, and kiddev-fx.js sees it playing and keeps
 * its music quiet). The clips are fetched through the service worker (saved on first play, so they also work offline) and kept as blob URLs.
 */
(function (g) {
  'use strict';
  var DIR = '/audio/en-alphabet/';
  // The word recorded in each "<letter>_word.mp3" clip. These are the words ABC Games and ABC Levels use for every letter (a clip is played only when the game's word is the recorded word).
  var WORD_CLIPS = { A: 'apple', B: 'ball', C: 'cat', D: 'dog', E: 'elephant', F: 'fish', G: 'goat', H: 'hat', I: 'ice cream', J: 'jug', K: 'kite', L: 'lion', M: 'mango',
    N: 'nest', O: 'orange', P: 'parrot', Q: 'queen', R: 'rabbit', S: 'sun', T: 'tiger', U: 'umbrella', V: 'van', W: 'watch', X: 'x-ray', Y: 'yak', Z: 'zebra' };
  var SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';

  function squeeze(t) { return String(t == null ? '' : t).replace(/\s+/g, ' ').trim(); }

  // Pure (tested in Node): the clip files (in order) that say this phrase, or null when the phone voice must say it.
  function plan(text) {
    var t = squeeze(text).replace(/[.!]+$/, ''), m, i, out;
    if (!t) return null;
    if ((m = /^([A-Za-z])$/.exec(t))) return [m[1].toLowerCase() + '.mp3'];
    if ((m = /^([A-Za-z]) for (.+)$/i.exec(t))) {
      var L = m[1].toUpperCase();
      return WORD_CLIPS[L] && WORD_CLIPS[L] === m[2].toLowerCase() ? [L.toLowerCase() + '_word.mp3'] : null;
    }
    if (/^[A-Za-z](, ?[A-Za-z])+$/.test(t)) {
      var parts = t.split(/, ?/); out = [];
      for (i = 0; i < parts.length; i++) out.push(parts[i].toLowerCase() + '.mp3');
      return out;
    }
    return null;
  }

  var doc = g.document, au = null, seq = 0, urls = {}, unlocked = false;

  function inKid() { return !!(doc && doc.getElementById('kd')); }
  function player() {
    if (au && au.isConnected) return au;
    au = doc.getElementById('kdVoice');
    if (!au) { au = doc.createElement('audio'); au.id = 'kdVoice'; au.hidden = true; au.preload = 'auto'; (doc.body || doc.documentElement).appendChild(au); }
    return au;
  }
  // iOS / Chrome allow later plays on an element only after it was played once inside a tap, so the first tap on the page plays a silent clip.
  function unlock() {
    if (unlocked || !doc || !inKid()) return;
    try { var a = player(); a.src = SILENT; var p = a.play(); unlocked = true; if (p && p.then) p.then(function () { a.pause(); }, function () { unlocked = false; }); else a.pause(); } catch (e) { unlocked = false; }
  }
  function stopClip() { seq++; try { if (au) au.pause(); } catch (e) { /* ignore */ } }

  function load(file) {
    if (urls[file]) return Promise.resolve(urls[file]);
    return g.fetch(DIR + file).then(function (r) { if (!r.ok) throw new Error('clip ' + r.status); return r.blob(); })
      .then(function (b) { return (urls[file] = g.URL.createObjectURL(b)); });
  }
  function playOne(file, id) {
    return load(file).then(function (url) {
      if (id !== seq) return false;   // a newer phrase (or cancel) came while the clip was loading
      var a = player();
      return new Promise(function (res, rej) {
        var done = function (ok) { a.onended = a.onerror = null; ok ? res(true) : rej(new Error('play')); };
        a.onended = function () { done(true); }; a.onerror = function () { done(false); };
        a.src = url; var p = a.play(); if (p && p.catch) p.catch(function () { done(false); });
      });
    });
  }
  // Plays the clips one after another. Resolves true when all were played (or the phrase was replaced), rejects when nothing could be played.
  function playAll(files, id) {
    var i = 0, started = false;
    function next() {
      if (id !== seq || i >= files.length) return Promise.resolve(true);
      var f = files[i++];
      return playOne(f, id).then(function (ok) {
        if (ok) started = true;
        if (id !== seq) return true;
        if (i >= files.length) return true;   // no pause after the last clip, so onend comes right when the voice has finished
        return new Promise(function (r) { g.setTimeout(r, 120); }).then(next);
      }, function (e) { if (!started) throw e; return true; });   // a clip failing after the first one: finish quietly instead of repeating the whole phrase
    }
    return next();
  }

  // The whole recording "A, B, C ... Zed" (about 29 s) in one go, for the "poora A-Z" button of the A se Z screen. Tap again to stop. cb(true/false) tells whether it is playing.
  var FULL = 'a_to_z.mp3', fullOn = false, fullCb = null;
  function fullState(on) { fullOn = on; if (fullCb) { try { fullCb(on); } catch (e) { /* ignore */ } } }
  function stopFull() { if (!fullOn) return; stopClip(); fullState(false); }
  function toggleFull(cb) {
    if (cb) fullCb = cb;
    if (!doc) return false;
    if (fullOn) { stopFull(); return false; }
    try { if (g.speechSynthesis) g.speechSynthesis.cancel(); } catch (e) { /* ignore */ }   // the phone voice stops; this also stops any clip
    var id = ++seq; fullState(true);
    playOne(FULL, id).then(function () { if (id === seq) fullState(false); }, function () { if (id === seq) fullState(false); });
    return true;
  }
  function isFull() { return fullOn; }

  function fire(u, name) { try { if (typeof u[name] === 'function') u[name]({ type: name.slice(2), utterance: u }); } catch (e) { /* ignore */ } }

  function install() {
    var ss = g.speechSynthesis;
    if (!ss || ss.__kdVoice || !doc) return;
    var speak0 = ss.speak.bind(ss), cancel0 = ss.cancel.bind(ss);
    ss.speak = function (u) {
      var files = null;
      try { if (u && inKid() && (!u.lang || /^en/i.test(u.lang))) files = plan(u.text); } catch (e) { files = null; }
      if (!files) return speak0(u);
      var id = ++seq;
      try { cancel0(); } catch (e) { /* ignore */ }
      fire(u, 'onstart');
      playAll(files, id).then(function () { if (id === seq) fire(u, 'onend'); }, function () { if (id === seq) speak0(u); });
    };
    ss.cancel = function () { stopClip(); if (fullOn) fullState(false); return cancel0(); };
    ss.__kdVoice = 1;
    doc.addEventListener('click', unlock, true);
    doc.addEventListener('touchstart', unlock, { capture: true, passive: true });
  }

  var api = { plan: plan, WORD_CLIPS: WORD_CLIPS, DIR: DIR, install: install, toggleFull: toggleFull, stopFull: stopFull, isFull: isFull, FULL: FULL };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (g && g.document) { g.KIDDEV_VOICE = api; try { install(); } catch (e) { /* no speech on this device: nothing to wrap */ } }
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
