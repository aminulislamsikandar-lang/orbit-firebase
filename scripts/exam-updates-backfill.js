#!/usr/bin/env node
// Ek baar ka backfill: official pages ke pichhle N din ke DATED notices.
//   node scripts/exam-updates-backfill.js [--days 45]   list banata hai: exam-backfill-review.json (kuch publish nahi hota)
//   node scripts/exam-updates-backfill.js --publish     review file ki entries exam-updates.json mein jodta hai
'use strict';
const fs = require('fs'), path = require('path');
const C = require('./exam-updates-check.js');
const ROOT = path.join(__dirname, '..');
const REVIEW = path.join(ROOT, 'exam-backfill-review.json');
const UPDATES = path.join(ROOT, 'seo-content', 'exam-updates.json');
const read = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));

async function collect({ cfg, slugs, days, today, fetchText, log }) {
  const allow = (cfg.allowHosts || []).map((x) => x.toLowerCase());
  const since = new Date(Date.parse(today) - days * 86400000).toISOString().slice(0, 10);
  const out = [], used = new Set();
  for (const src of cfg.sources.filter((s) => !s.disabled)) {
    const skip = { old: 0, nodate: 0, unmatched: 0 };
    let found = 0;
    try {
      if (!C.hostOk(src.url, allow)) throw new Error('not an official https page');
      const u = new URL(src.url);
      const rb = await fetchText(u.origin + '/robots.txt');
      if (rb.status >= 500) throw new Error('robots.txt HTTP ' + rb.status);
      if (rb.status === 200 && !C.robotsAllows(rb.text, u.pathname + u.search)) throw new Error('robots.txt does not allow');
      const page = await fetchText(src.url);
      if (page.status !== 200) throw new Error('HTTP ' + page.status);
      const inc = (src.include || []).map((x) => x.toLowerCase()), exc = (src.exclude || []).map((x) => x.toLowerCase());
      for (const l of C.extractLinks(page.text, page.url || src.url)) {
        const hay = l.text.toLowerCase();
        if (l.text.length < 12 || (inc.length && !inc.some((x) => hay.includes(x))) || exc.some((x) => hay.includes(x))) continue;
        const exams = C.routeExams(l.text, src, slugs), category = C.classify(l.text);
        if (!exams.length || !category || !C.hostOk(l.url, allow)) { skip.unmatched++; continue; }
        const d = C.parseDate(l.text + ' ' + l.after, today);
        if (!d) { skip.nodate++; continue; }
        if (d.date < since) { skip.old++; continue; }
        for (const exam of exams) {
          if (used.has(exam + ' ' + l.url)) continue;
          used.add(exam + ' ' + l.url);
          out.push({ exam, category, title: l.text, sourceUrl: l.url, sourceName: new URL(l.url).hostname.replace(/^www\./, ''), addedAt: today, publishedAt: d.date });
          found++;
        }
      }
      log(src.name + ': ' + found + ' mile (purane ' + skip.old + ', bina date ' + skip.nodate + ', exam/category match nahi ' + skip.unmatched + ')');
    } catch (e) { log(src.name + ': NAHI KHULA (' + ((e.cause && e.cause.code) || e.message) + ')'); }
  }
  return out.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

function merge(updates, review) {
  const key = (e) => e.exam + ' ' + e.sourceUrl, have = new Set(updates.map(key));
  return review.filter((e) => !have.has(key(e))).concat(updates);
}

module.exports = { collect, merge };

if (require.main === module) (async () => {
  const a = process.argv.slice(2);
  if (a.includes('--publish')) {
    const before = read(UPDATES), after = merge(before, read(REVIEW));
    fs.writeFileSync(UPDATES, JSON.stringify(after, null, 2) + '\n');
    return console.log((after.length - before.length) + ' notices jode gaye: seo-content/exam-updates.json');
  }
  const i = a.indexOf('--days'), days = i >= 0 ? Number(a[i + 1]) || 45 : 45;
  const slugs = new Set(require(path.join(ROOT, 'exam-data.js')).GROUPS.flatMap((g) => g.exams.map((x) => x.slug)));
  const list = await collect({ cfg: read(path.join(ROOT, 'seo-content', 'exam-sources.json')), slugs, days, today: new Date().toISOString().slice(0, 10), fetchText: C.defaultFetch, log: console.log });
  fs.writeFileSync(REVIEW, JSON.stringify(list, null, 2) + '\n');
  list.forEach((e) => console.log('\n' + e.publishedAt + ' | ' + e.exam + ' | ' + e.category + '\n' + e.title + '\n' + e.sourceUrl));
  console.log('\nTotal ' + list.length + '. Review file: exam-backfill-review.json (abhi kuch publish nahi hua)');
})();
