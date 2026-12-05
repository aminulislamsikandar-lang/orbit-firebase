// public/bvideos.js - saves the HTML videos the admin uploads (3-dot menu > Add video, or "Chapter video add karo") on the student's phone.
// Big ones sit in Backblaze, small ones in Firestore videoCode/{id}. Before this, every open downloaded the whole file again
// (about 1 MB for a video with its voice inside, and one Backblaze download each time).
// Now: the first watch saves the file in Cache Storage. After that it opens from the phone: no data, no Backblaze call, works offline.
// Same cache as the lesson videos (public/lessonvideos.js), so public/sw.js keeps these too on an app update.
// Only FREE videos play from the saved copy without asking the server (every HTML upload is saved as free).
(function (root, factory) {
  const api = factory(root);
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SAVED_HTML_VIDEOS = api;
})(typeof window !== 'undefined' ? window : globalThis, function (root) {
  'use strict';
  const CACHE = 'orbit-lvideos-v1';   // must match lessonvideos.js and the LVIDEOS cache public/sw.js keeps
  const BASE = '/saved-video/';
  const path = id => BASE + encodeURIComponent(String(id));
  // stamp = the Backblaze key (a new upload gets a new key), so a replaced file is never confused with the old one
  const key = (id, stamp) => path(id) + '?k=' + encodeURIComponent(String(stamp || ''));
  const saved = new Set();
  const store = async () => { try { return root.caches ? await root.caches.open(CACHE) : null; } catch (e) { return null; } };   // private mode etc.: play online
  const whole = html => typeof html === 'string' && /<\/html>\s*$/i.test(html) && /<\s*(body|script|svg|div)/i.test(html);   // never save a half page

  // the saved HTML, or null (never throws)
  async function get(id, stamp) {
    const c = await store(); if (!c) return null;
    try {
      const hit = await c.match(key(id, stamp));
      if (!hit) { saved.delete(id); return null; }
      const html = await hit.text();
      if (!whole(html)) { await c.delete(key(id, stamp)); saved.delete(id); return null; }
      saved.add(id); return html;
    } catch (e) { return null; }
  }
  // saves one video and removes older copies of the same id; false if it could not be saved (it still plays now)
  async function put(id, stamp, html) {
    if (!whole(html)) return false;
    const c = await store(); if (!c) return false;
    try {
      await c.put(key(id, stamp), new root.Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } }));
      saved.add(id);
      const want = '?k=' + encodeURIComponent(String(stamp || ''));
      for (const r of await c.keys()) { const u = new URL(r.url); if (u.pathname === path(id) && u.search !== want) await c.delete(r); }
      return true;
    } catch (e) { return false; }   // phone storage full
  }
  async function remove(id) {
    saved.delete(id);
    const c = await store(); if (!c) return;
    try { for (const r of await c.keys()) { if (new URL(r.url).pathname === path(id)) await c.delete(r); } } catch (e) { /* ignore */ }
  }
  // looks which of these records are already saved; calls changed() only if something new was found
  async function check(list, changed) {
    const c = await store(); if (!c) return;
    let news = false;
    for (const v of list || []) {
      if (!v || v.kind !== 'html') continue;
      let hit = null; try { hit = await c.match(key(v.id, v.key)); } catch (e) { /* ignore */ }
      if (!!hit !== saved.has(v.id)) { news = true; if (hit) saved.add(v.id); else saved.delete(v.id); }
    }
    if (news && changed) changed();
  }
  return { CACHE, get, put, remove, check, isSaved: id => saved.has(id) };
});
