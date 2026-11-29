// "Kid for developer" recorded English alphabet voice (public/kiddev-voice.js): which phrases use a clip, that every clip exists, and that the wrapper plays
// the clips, calls onend, and falls back to the phone voice. No jsdom needed (a small fake window is used). Run: node tests/kiddev-voice.test.js
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/^\uFEFF/, '');
let pass = 0, fail = 0;
const t = (n, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + n + (extra ? '  ' + extra : '')); } };
const V = require('../public/kiddev-voice.js');
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// ---- plan(): which phrases are recorded ----
t('a letter', eq(V.plan('B'), ['b.mp3']) && eq(V.plan('z'), ['z.mp3']));
t('letter for word', eq(V.plan('B for Ball'), ['b_word.mp3']) && eq(V.plan('I for Ice cream'), ['i_word.mp3']) && eq(V.plan('Z for Zebra.'), ['z_word.mp3']));
t('a list of letters', eq(V.plan('A, B, C'), ['a.mp3', 'b.mp3', 'c.mp3']) && eq(V.plan('X,Y,Z'), ['x.mp3', 'y.mp3', 'z.mp3']));
t('a word that is not the recorded one: phone voice', V.plan('G for Grapes') === null && V.plan('Y for Yo-yo') === null && V.plan('M for Moon') === null);
t('the six new words are recorded', eq(V.plan('G for Goat'), ['g_word.mp3']) && eq(V.plan('X for X-ray'), ['x_word.mp3']) && eq(V.plan('Y for Yak'), ['y_word.mp3']));
t('other phrases stay with the phone voice', V.plan('Try again') === null && V.plan('Apple') === null && V.plan('C, A, T. cat!') === null && V.plan('') === null && V.plan(null) === null);

// ---- every clip a phrase can ask for exists in public/audio/en-alphabet ----
const dir = path.join(ROOT, 'public', 'audio', 'en-alphabet'); let miss = [];
for (const L of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') {
  for (const f of V.plan(L)) if (!fs.existsSync(path.join(dir, f))) miss.push(f);
  if (V.WORD_CLIPS[L]) for (const f of V.plan(L + ' for ' + V.WORD_CLIPS[L])) if (!fs.existsSync(path.join(dir, f))) miss.push(f);
}
t('every letter clip and every listed word clip exists', miss.length === 0, miss.join(','));
t('all 26 words are listed', Object.keys(V.WORD_CLIPS).length === 26);
// the game's own words: a word clip is used exactly when the game says the recorded word
const game = fs.readFileSync(path.join(ROOT, 'public', 'abcgames.js'), 'utf8'), D = [...game.matchAll(/\['([A-Z])', '([^']+)', '\\u/g)].map(m => [m[1], m[2]]);
t('abcgames has 26 letter words', D.length === 26, String(D.length));
t('every game word of ABC Games is the recorded word', D.every(([L, w]) => V.plan(L + ' for ' + w) !== null));
const lv = fs.readFileSync(path.join(ROOT, 'public', 'abclevels.js'), 'utf8'), D2 = [...lv.matchAll(/\['([A-Z])', '([^']+)', '\\u/g)].map(m => [m[1], m[2]]);
t('ABC Levels uses the same 26 words as ABC Games', eq(D, D2));
t('the 26 letter pictures exist', [...'abcdefghijklmnopqrstuvwxyz'].every(l => fs.existsSync(path.join(ROOT, 'public', 'abc', l + '.webp'))));
t('the games load the new picture version', /webp\?v=2/.test(game) && /webp\?v=2/.test(lv));

// ---- wiring ----
t('index.html loads kiddev-voice.js after kiddev.js', /kiddev\.js"><\/script>\s*<script src="\/kiddev-voice\.js"><\/script>/.test(read('public/index.html')));
const sw = read('public/sw.js');
t('sw.js knows the script and the audio', sw.includes("'/kiddev-voice.js'") && sw.includes('/audio/en-alphabet/') && /ABC_VOICE/.test(sw) && /gjmrxy/.test(sw));

// ---- the wrapper, in a fake window ----
function world(opts) {
  opts = opts || {};
  const log = { phone: [], played: [], ended: 0, started: 0 };
  const kd = opts.kd !== false;
  const audio = { hidden: false, isConnected: true, id: '', pause() { }, play() { const s = this.src; if (s && s.indexOf('data:') !== 0) log.played.push(s); setTimeout(() => this.onended && this.onended(), 5); return Promise.resolve(); } };
  const doc = { getElementById: id => id === 'kd' ? (kd ? {} : null) : id === 'kdVoice' ? audio : null, createElement: () => audio, body: { appendChild() { } }, documentElement: {}, addEventListener() { } };
  const ss = { speak(u) { log.phone.push(u.text); }, cancel() { } };
  const w = { document: doc, speechSynthesis: ss, setTimeout, URL: { createObjectURL: b => 'blob:' + b }, fetch: async u => { if (opts.fail) return { ok: false, status: 404 }; return { ok: true, blob: async () => u }; } };
  const src = read('public/kiddev-voice.js');
  new Function('window', 'module', src)(w, undefined);
  return { w, ss, log };
}
const utt = (text, extra) => Object.assign({ text, lang: 'en-US' }, extra);
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  let W = world(), ended = 0, u = utt('B for Ball', { onend() { ended++; } });
  W.ss.speak(u); await sleep(60);
  t('a recorded phrase plays the clip, not the phone voice, and calls onend once', W.log.played.length === 1 && /b_word\.mp3/.test(W.log.played[0]) && W.log.phone.length === 0 && ended === 1, JSON.stringify(W.log) + ended);

  W = world(); ended = 0; W.ss.speak(utt('A, B, C', { onend() { ended++; } })); await sleep(500);
  t('a list plays its clips in order, then onend', W.log.played.length === 3 && /a\.mp3/.test(W.log.played[0]) && /c\.mp3/.test(W.log.played[2]) && ended === 1, JSON.stringify(W.log.played));

  W = world(); W.ss.speak(utt('Try again')); await sleep(30);
  t('a phrase without a clip goes to the phone voice', W.log.phone.length === 1 && W.log.played.length === 0);

  W = world({ kd: false }); W.ss.speak(utt('B')); await sleep(30);
  t('outside Kid for developer nothing changes (phone voice)', W.log.phone.length === 1 && W.log.played.length === 0);

  W = world(); W.ss.speak(utt('B', { lang: 'as-IN' })); await sleep(30);
  t('a non-English phrase is never taken over', W.log.phone.length === 1 && W.log.played.length === 0);

  W = world({ fail: true }); ended = 0; W.ss.speak(utt('B', { onend() { ended++; } })); await sleep(60);
  t('a clip that can not be loaded falls back to the phone voice', W.log.phone.length === 1 && W.log.phone[0] === 'B', JSON.stringify(W.log));

  W = world(); ended = 0; W.ss.speak(utt('A', { onend() { ended++; } })); W.ss.cancel(); await sleep(60);
  t('cancel stops a phrase: no onend, no phone voice', ended === 0 && W.log.phone.length === 0);

  // poora A-Z button: the whole recording in one go
  t('the full A-Z recording file exists, is saved offline and the button wiring is in kiddev.js',
    fs.existsSync(path.join(dir, 'a_to_z.mp3')) && fs.statSync(path.join(dir, 'a_to_z.mp3')).size > 100000 && /en-alphabet\/a_to_z\.mp3/.test(sw) && /data-act=\"kdaz\"/.test(read('public/kiddev.js')) && V.FULL === 'a_to_z.mp3');
  W = world(); const states = [], VV = W.w.KIDDEV_VOICE;
  const on1 = VV.toggleFull(function (x) { states.push(x); }), during = VV.isFull(); await sleep(60);
  t('poora A-Z plays the full clip once, reports playing, then done when it ends', on1 === true && during === true && W.log.played.length === 1 && /a_to_z\.mp3/.test(W.log.played[0]) && VV.isFull() === false && eq(states, [true, false]), JSON.stringify([W.log.played, states]));
  W = world(); const V2 = W.w.KIDDEV_VOICE; V2.toggleFull(); const st1 = V2.isFull(); V2.toggleFull();
  t('tapping again stops it', st1 === true && V2.isFull() === false);

  console.log(pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
