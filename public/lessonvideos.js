// public/lessonvideos.js - ready-made lesson videos listed on a chapter page (Video lessons, and the chapter menu's Videos). Each opens on its own page.
// Each video is ONE self-contained HTML file in public/lesson-videos/ (animation + voice + subtitles); no server, no AI.
// The first time a student opens a video, the whole file is saved on that phone (Cache Storage). After that it opens from the phone: no data, works offline.
// To add one: put the .html file in public/lesson-videos/ and add a line below, then deploy hosting.
// If you REPLACE a file, raise its `v` so phones download the new copy (the old saved copy is removed).
(function (root, factory) {
  const api = factory(root);
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.LESSON_VIDEOS = api;
})(typeof window !== 'undefined' ? window : globalThis, function (root) {
  'use strict';
  const CACHE = 'orbit-lvideos-v1';   // public/sw.js must keep this cache when it clears old ones
  const g = (course, chapter, file, title) => ({ id: 'lv-' + file, course, chapter, file: file + '.html', v: 1, title });
  const LIST = [
    Object.assign(g('c7-grammar-as', 1, 'g7ac1-pronoun', 'Pronoun'), { v: 2 }),   // v2: re-synced voice and subtitles
    g('c7-grammar-as', 1, 'g7ac1-tenses', 'Tenses'),
    g('c7-grammar-as', 1, 'g7ac1-tense-rules-verbs', 'Tense Rules and Verb Forms'),
    g('c7-grammar-as', 1, 'g7ac1-letter-writing', 'Letter Writing'),
    g('c7-grammar-as', 1, 'g7ac1-vocabulary', 'Vocabulary: as ... as'),
    g('c7-grammar-as', 3, 'g7ac3-adjective', 'Adjectives'),
    g('c7-grammar-as', 3, 'g7ac3-speech-rules', 'Direct and Indirect Speech: Rules'),
    g('c7-grammar-as', 3, 'g7ac3-speech-syntax', 'Direct and Indirect Speech: Syntax'),
    g('c7-grammar-as', 3, 'g7ac3-speech-activity', 'Direct and Indirect Speech: Activity 3')
  ];
  const forChapter = (course, chapter) => LIST.filter(v => v.course === course && v.chapter === +chapter);
  const byId = id => LIST.find(v => v.id === id) || null;
  const path = v => '/lesson-videos/' + v.file;
  const key = v => path(v) + '?v=' + v.v;
  const saved = new Set();   // ids known to be on this phone
  const busy = new Set();
  const store = async () => { try { return root.caches ? await root.caches.open(CACHE) : null; } catch (e) { return null; } };   // private mode etc.: play online

  // looks which of these videos are already saved; calls changed() only if something new was found
  async function check(list, changed) {
    const c = await store(); if (!c) return;
    let news = false;
    for (const v of list) {
      let hit = null; try { hit = await c.match(key(v)); } catch (e) { /* ignore */ }
      if (!!hit !== saved.has(v.id)) { news = true; if (hit) saved.add(v.id); else saved.delete(v.id); }
    }
    if (news && changed) changed();
  }
  // the video's HTML: from the phone if saved, else from the site (and then saved)
  async function load(id) {
    const v = byId(id); if (!v) throw new Error('unknown video');
    const c = await store();
    if (c) { try { const hit = await c.match(key(v)); if (hit) { saved.add(id); return await hit.text(); } } catch (e) { /* damaged copy: download again */ } }
    const res = await root.fetch(key(v));
    if (!res.ok) throw new Error('http ' + res.status);
    const html = await res.text();
    if (!/<audio\b/.test(html) || !/<\/html>\s*$/i.test(html)) throw new Error('incomplete video');   // never save a wrong or half page
    if (c) {
      try {
        await c.put(key(v), new root.Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } }));
        saved.add(id);
        for (const r of await c.keys()) { const u = new URL(r.url); if (u.pathname === path(v) && u.search !== '?v=' + v.v) await c.delete(r); }
      } catch (e) { /* phone storage full: it still plays now */ }
    }
    return html;
  }
  return { CACHE, LIST, forChapter, byId, check, load, isSaved: id => saved.has(id), busy };
});
