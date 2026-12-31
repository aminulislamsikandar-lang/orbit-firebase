// Jonaki service worker: keeps the app page, its scripts and the question lists so chapters open offline.
// API calls (/api/*) are never cached here; answers are stored by the page itself.
// robots.txt, sitemap.xml and the Google verification file are NOT touched: they always go to the server.
const SHELL = 'orbit-shell-v318'; /* geography11-better-answers */ /* logic11-as-ch2-8 */ /* class11-arts-as class8-9-answers */ /* seo */ /* maths10en-ch4-5 */ /* maths10en-ch1-3 */ /* maths11-ch13-14 */ /* maths11-ch12 */ /* geography11-as */ /* maths11-ch5-ch11 */ /* bio12-ch5-13 */ /* nocount-takes-back */ /* exam-info-in-books */ /* visitors-signed-out */ /* visitors, visitor-skip-owner */ /* bio12-ch2-4, maths9as-ch5-ch8 */ /* history11-as */ /* chem12-all, phy11-all, english12-flamingo, sci10as-7-16 */ /* tgt-2016-maths, lab9-ch10, videos */ /* polsci11-as-ch3-5 */ /* english12-ch4-6 */ /* maths11-ch4 */ /* polsci11-as-ch1-2 */ /* maths11-ch3-english12-ch2-3 */ /* english12-ch1 */ /* maths11-ch1-2 */ /* phy11-ch9 */ /* phy11-ch8 */ /* phy11-ch4-6 */ /* chem11-units2-9 */ /* phy11-ch1-3 */ /* bio12-ch1 */ /* chem12-ch1-5 */ /* science10-as-ch7-9-10-11 */ /* advmaths10-en */ /* seo-subject-links */ /* maths9-ch2-detailed */ /* tgt-science-biology */ /* ajb8-all */ /* assamese10-maths9-ch1-3 */ /* science10-ch1-3-4-6 */ /* ajb8-science */ /* science10-ch1 */ /* e10-m7-practice */ /* social10-solutions */ /* exam-status-boxes */ /* site-fixes */ /* adre-book-assamese */ /* seo-improvements */ /* maths9-ch9-13-diagrams-ajb-solutions */ /* assam-history-mcq */ /* ads-adre-pages */ /* adre-mcq-pages */ /* maths9-ch2-4-6-7-science10-ch2-16-ajb-maths7-solutions */ /* science10-ch1-ch6-solutions */ /* advmaths9-solutions */ /* landing */ /* logo-loader */ /* long-landing */
const FONTS = 'orbit-fonts-v1';
const ASSETS = 'orbit-assets-v1';
const LVIDEOS = 'orbit-lvideos-v1';   // lesson videos a student has watched (filled by public/lessonvideos.js, never cleared on an app update)

// Same-origin files the app needs to run offline (JSON lists + scripts + icons).
const CORE = [
  '/config.js', '/esperto.html', '/esperto-syllabus.js', '/esperto-data.js', '/esperto-anim.js', '/mboard-packs.js', '/mboard.js', '/esperto-worklet.js', '/three.min.js', '/catalog.js', '/publicchapters.js', '/lessonvideos.js', '/custom-course.js', '/warp-loader.js', '/busy.js', '/team.js', '/about.js', '/mathvideo-admin.js',
  '/narration-sync.js', '/narration-sprites.js', '/mathvideo-player.js', '/narration-loader.js',
  '/figs-phy11.js', '/answers-phy11.js', '/answers-social9as-c5.js', '/answers-socialajb8.js', '/answers-english8.js', '/answers-bio12.js', '/answers-chem12-c1.js', '/answers-chem12-c2.js', '/answers-chem12-c3.js', '/answers-chem12-c4.js', '/answers-chem12-c5.js', '/answers-chem12-c6.js', '/answers-chem12-c7.js', '/answers-chem12-c8.js', '/answers-chem12-c9.js', '/answers-chem12-c10.js', '/voiceover.js', '/vkeep.js', '/vboost.js', '/vsave.js', '/vplayer.js', '/voiceover-admin.js', '/narration-admin.js', '/video-admin.js', '/qvideo.js', '/ytplayer.js', '/plan.js', '/solutions-data.js', '/answers-arabic10.js', '/answers-arabic9.js', '/answers-chem11.js', '/answers-eng12.js', '/answers-polsci11as.js', '/answers-history11as.js', '/answers-geography11as.js', '/answers-logic11as.js', '/answers-geographyindia11as.js', '/answers-sociology11as.js', '/answers-society11as.js', '/solutions.js', '/keynudge.js', '/profile.js',
  '/analytics.js', '/parent-key.js', '/recall.js', '/mission.js', '/dash.js', '/mextra.js', '/voicematch-core.js', '/assamese-fuse.js', '/bolo-core.js', '/bolorec-core.js', '/bolorec.js', '/saath-core.js', '/saath.js', '/swarsaath-core.js', '/swarsaath.js', '/abcsaath-core.js', '/abcsaath.js', '/byanjanpic-core.js', '/byanjanpic.js', '/jahaz-game.js', '/kiddev-asm.js', '/kiddev-fx.js', '/kiddev.js', '/kiddev-voice.js', '/byanjan-video.js', '/referral.js', '/kidplan.js', '/bolo.js', '/swarborno.js', '/swar/swar.mp3', '/swar/swar-01.webp', '/swar/swar-02.webp', '/swar/swar-03.webp', '/swar/swar-04.webp', '/swar/swar-05.webp', '/swar/swar-06.webp', '/swar/swar-07.webp', '/swar/swar-08.webp', '/swar/swar-09.webp', '/swar/swar-10.webp', '/swar/swar-11.webp', '/kidlink.js', '/sandesh-core.js', '/sandesh.js', '/i18n.js', '/parentlink.js', '/vlab.js', '/models3d.js', '/promptbox.js', '/abcgames.js', '/abclevels.js', '/numcore.js', '/numgames.js', '/numlevels.js', '/sunogame.js', '/numcount.js', '/report.js', '/avatar.js', '/studytime.js', '/kidbank.js', '/cloud.js',
  '/limit-msg.js', '/revision-core.js', '/answer-check.js', '/quiz.js', '/adre-bank.js', '/landing.css', '/landing.js', '/visitors.js', '/ssc-bank.js', '/chsl-bank.js', '/chmenu-core.js', '/chmenu.js', '/chpractice.js', '/lab3d.js', '/exam.js', '/pyq.js', '/pyq/index.json', '/pyq/ranked.json', '/passmark.js', '/pyq/pass-index.json', '/pyq/pass-gm.json', '/pyq/pass-gs.json', '/pyq/pass-en.json', '/pyq/pass-ss.json', '/pyq/pass-asm.json', '/aireview.js', '/classroom.js', '/weekly.js', '/voice-tutor.js',
  '/firebase-config.js', '/manifest.webmanifest', '/icon-192.png', '/icon-512.png', '/favicon.svg',
  '/questions.json', '/videos.json', '/publicvideos.json',
  ...'abcdefghijklmnopqrstuvwxyz'.split('').map(l => '/abc/' + l + '.webp')   // the 26 ABC letter pictures
];
const CORE_SET = new Set(CORE);
// Two big teacher recordings (about 1.3 MB) are NOT downloaded at install any more: a student who never opens Kid mode never pays for them.
// The first time one is played it streams from the server and a full copy is saved in the background, so it works offline from then on.
// The recorded English alphabet voice of "Kid for developer" (public/kiddev-voice.js): 26 letter clips + 26 "letter for word" clips, saved on first play like the recordings above.
const ABC_VOICE = [...'abcdefghijklmnopqrstuvwxyz'].map(l => '/audio/en-alphabet/' + l + '.mp3').concat([...'abcdefghijklmnopqrstuvwxyz'].map(l => '/audio/en-alphabet/' + l + '_word.mp3'), ['/audio/en-alphabet/a_to_z.mp3']);
const AUDIO_LAZY = new Set(['/bolo-audio/assamese-vyanjan.mp3', '/bolo-audio/saath-byanjan.mp3', '/bolo-audio/saath-abc.mp3', ...ABC_VOICE]);
async function lazyAudio(e, path) {
  const cache = await caches.open(ASSETS);
  const hit = await cache.match(path);
  if (hit) return hit;
  e.waitUntil(cache.add(path).catch(() => {}));   // a plain (non-range) request, so the full 200 answer can be saved
  return fetch(e.request);
}

self.addEventListener('install', e => {
  e.waitUntil(
    Promise.all([
      caches.open(SHELL).then(c => c.add('/')).catch(() => {}),
      // One failed file must not block the install, so each is added on its own.
      caches.open(ASSETS).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {}))))
    ]).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  const keep = [SHELL, FONTS, ASSETS, LVIDEOS];
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => !keep.includes(k)).map(k => caches.delete(k))))
      // The pictures of G J M R X Y were replaced (Goat, Jug, Mango, Rabbit, X-ray, Yak): drop the old saved copies so they load fresh.
      .then(() => caches.open(ASSETS).then(c => Promise.all([...'gjmrxy'].map(l => c.delete('/abc/' + l + '.webp')))))
      .then(() => self.clients.claim())
  );
});

// esperto.html is network-first: a new deploy opens on the very first visit instead of the old saved copy (falls back to the saved copy offline).
async function networkFirst(cacheName, key, request) {
  const cache = await caches.open(cacheName);
  try {
    const res = await fetch(request);
    if (res && res.ok) cache.put(key, res.clone());
    return res;
  } catch (err) {
    const hit = await cache.match(key);
    return hit || Response.error();
  }
}

async function staleWhileRevalidate(cacheName, key, request) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(key);
  const net = fetch(request).then(res => {
    if (res && (res.ok || res.type === 'opaque')) cache.put(key, res.clone());
    return res;
  }).catch(() => null);
  if (hit) { net.catch(() => {}); return hit; }
  const res = await net;
  return res || Response.error();
}

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const same = u.origin === location.origin;
  // Only the app's home page gets the saved app page. Other addresses (robots.txt, sitemap.xml, the Google verification file) go to the server as normal.
  if (r.mode === 'navigate' && same && (u.pathname === '/' || u.pathname === '/index.html')) {
    e.respondWith(staleWhileRevalidate(SHELL, '/', r));
  } else if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {
    e.respondWith(staleWhileRevalidate(FONTS, r, r));
  } else if (same && AUDIO_LAZY.has(u.pathname)) {
    e.respondWith(lazyAudio(e, u.pathname));
  } else if (same && u.pathname === '/esperto.html') {
    e.respondWith(networkFirst(ASSETS, u.pathname, r));
  } else if (same && /^\/solutions\/[A-Za-z0-9]+\.js$/.test(u.pathname)) {
    // one file per chapter of ready-made Solutions: downloaded the first time it is needed, then kept for offline use (refreshed in the background)
    e.respondWith(staleWhileRevalidate(ASSETS, u.pathname, r));
  } else if (same && CORE_SET.has(u.pathname)) {
    // Ignore any ?query so /questions.json?x=1 and /questions.json share one saved copy.
    e.respondWith(staleWhileRevalidate(ASSETS, u.pathname, r));
  } else if (u.hostname === 'www.gstatic.com' && u.pathname.indexOf('/firebasejs/') === 0) {
    // Firebase login/sync code, so the account still loads on a weak connection.
    e.respondWith(staleWhileRevalidate(ASSETS, r, r));
  }
});

// "Padhai ka time" alerts for a parent (Web Push). The server sends a small JSON {title, body, tag, url}; nothing else is shown.
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = {}; }
  const title = String(d.title || 'Jonaki').slice(0, 80);
  e.waitUntil(self.registration.showNotification(title, {
    body: String(d.body || '').slice(0, 240), icon: '/icon-192.png', badge: '/icon-192.png',
    tag: String(d.tag || 'orbit-study').slice(0, 40), renotify: true, data: { url: '/#study' }   // always the app's own page, never an address from the message
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if (c.url.startsWith(self.location.origin) && 'focus' in c) { c.focus(); return 'navigate' in c ? c.navigate('/#study') : undefined; } }
    return self.clients.openWindow('/#study');
  }));
});
