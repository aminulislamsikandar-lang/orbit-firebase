#!/usr/bin/env node
// Exam updates checker. Runs twice a day from .github/workflows/exam-updates.yml (or by hand / Task Scheduler).
// It opens the official notice pages listed in seo-content/exam-sources.json, finds links it has not seen before and
// DRAFTS entries for seo-content/exam-updates.json. Nothing goes live by itself: the workflow puts the drafts in a pull
// request and a person checks each one against the official notice before merging.
//
// Usage: node scripts/exam-updates-check.js [--write] [--report out.md] [--only <source-name>] [--delay 1000]
//   without --write it only prints what it would do (dry run).
// What it never does: guess a date (no date found = no publishedAt), guess a category (no keyword match = listed for a
// person to handle), or use a non-https / non-official link (needs *.gov.in, *.nic.in or a host in "allowHosts").
// First time a source is seen, its current links are only remembered ("baseline"), so old notices do not flood the PR.
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const UA = 'OrbitExamUpdatesBot/1.0 (+https://orbittutorial.web.app; checks public notice pages twice a day)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------- pure helpers (unit-tested) ----------
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, ' ').replace(/&ndash;|&mdash;|&#821[12];/g, '\u2013').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const strip = (h) => decode(h.replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();

const MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12 };
const mon = (s) => MONTHS[s.toLowerCase().slice(0, s.toLowerCase().startsWith('sept') ? 4 : 3)];
function validYmd(y, m, d) { const t = new Date(Date.UTC(y, m - 1, d)); return t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d; }
const iso = (y, m, d) => y + '-' + String(m).padStart(2, '0') + '-' + String(d).padStart(2, '0');
// Returns { date: 'YYYY-MM-DD', ambiguous: bool } or null. 03-04-2025 is read as dd-mm-yyyy (Indian style) and flagged.
function collectDates(text, today) {
  const t = String(text || '');
  const cands = [];
  let m;
  const r1 = /\b(\d{1,2})[-\/.](\d{1,2})[-\/.](20\d{2})\b/g;
  while ((m = r1.exec(t))) { const d = +m[1], mo = +m[2], y = +m[3]; if (validYmd(y, mo, d)) cands.push({ date: iso(y, mo, d), ambiguous: d <= 12 && mo <= 12 && d !== mo }); }
  const r2 = /\b(\d{1,2})(?:st|nd|rd|th)?[-\s]([A-Za-z]{3,9})\.?[-,\s]+(20\d{2})\b/g;
  while ((m = r2.exec(t))) { const mo = mon(m[2]); if (mo && validYmd(+m[3], mo, +m[1])) cands.push({ date: iso(+m[3], mo, +m[1]), ambiguous: false }); }
  const r3 = /\b([A-Za-z]{3,9})\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(20\d{2})\b/g;
  while ((m = r3.exec(t))) { const mo = mon(m[1]); if (mo && validYmd(+m[3], mo, +m[2])) cands.push({ date: iso(+m[3], mo, +m[2]), ambiguous: false }); }
  const limit = new Date((today ? Date.parse(today) : Date.now()) + 86400000).toISOString().slice(0, 10);
  return cands.filter((c) => c.date <= limit);
}
function parseDate(text, today) { const good = collectDates(text, today); return good.length ? good[0] : null; }

// Many government pages write the notice as plain text followed by a short link like "(View)" or "(Download)".
// For such a link the text before it (inside the same list item / paragraph / row) is used as its title.
const GENERIC_LINK = /^\(?\s*(?:view|download|apply(?: now| online| here)?|click here|here|details?|more|read more|pdf|notice|link|open|notification|advertisement)\s*\)?\.?$/i;
function contextBefore(html, idx) {
  const chunk = html.slice(Math.max(0, idx - 700), idx);
  const cut = Math.max(...['</a>', '</li>', '</p>', '</tr>', '</div>', '<li', '<p', '<br', '<tr', '<td'].map((t) => chunk.lastIndexOf(t)));
  let t = strip(cut >= 0 ? chunk.slice(cut) : chunk).replace(/[\s\-\u2013\u2014:(\[]+$/, '');
  if (t.length > 250) t = t.slice(t.length - 250).replace(/^\S*\s/, '');
  return t;
}
// All links on a page with their text and (if any) the date text right after the link, before the next link.
function extractLinks(html, baseUrl) {
  const out = [], seen = new Set(), ctxSeen = new Set();
  const re = /<a\s[^>]*?href\s*=\s*(["'])(.*?)\1[^>]*>([\s\S]*?)<\/a>/gi;
  const hits = [];
  let m;
  while ((m = re.exec(html))) hits.push({ href: decode(m[2].trim()), inner: m[3], end: re.lastIndex, start: m.index });
  hits.forEach((h, i) => {
    if (!h.href || /^(#|mailto:|tel:|javascript:)/i.test(h.href)) return;
    let abs; try { abs = new URL(h.href, baseUrl); } catch { return; }
    abs.hash = '';
    const url = abs.toString();
    if (seen.has(url)) return;
    seen.add(url);
    const next = hits[i + 1] ? hits[i + 1].start : Math.min(html.length, h.end + 400);
    let text = strip(h.inner);
    if (text.length < 12 || GENERIC_LINK.test(text)) { const c = contextBefore(html, h.start); if (c.length >= 12 && !ctxSeen.has(c)) { ctxSeen.add(c); text = c; } }
    out.push({ url, text, after: strip(html.slice(h.end, Math.min(next, h.end + 400))) });
  });
  return out;
}

const CATEGORY_RULES = [   // first match wins; Results before Date sheet so "results of the written examination" is Results
  ['Admit card', /admit\s*card|hall\s*ticket/i],
  ['Results', /result|merit\s*list|selected\s*candidates|final\s*list/i],
  ['Date sheet', /date\s*sheet|exam(ination)?\s*(date|routine|schedule|time\s*table)|routine/i],
  ['Apply', /apply\s*online|online\s*appl|application\s*(form|window|link|portal)|last\s*date\s*(of|to|for)\s*appl/i],
  ['Notification', /notification|advertisement|vacanc|recruitment\s*notice/i],
];
function classify(text) { for (const [c, re] of CATEGORY_RULES) if (re.test(text)) return c; return null; }

function routeExams(text, source, slugs) {
  if (source.exam) return slugs.has(source.exam) ? [source.exam] : [];
  const out = [];
  for (const r of source.routes || []) {
    let re; try { re = new RegExp(r.match, 'i'); } catch { continue; }
    if (re.test(text) && slugs.has(r.exam) && !out.includes(r.exam)) out.push(r.exam);
  }
  return out;
}

function hostOk(url, allowHosts) {
  let u; try { u = new URL(url); } catch { return false; }
  if (u.protocol !== 'https:') return false;
  const h = u.hostname.toLowerCase();
  return /(^|\.)(gov\.in|nic\.in)$/.test(h) || (allowHosts || []).some((x) => h === x || h.endsWith('.' + x));
}

function robotsAllows(robotsTxt, pathname) {
  // Minimal robots.txt reader: rules for "*" and for our bot name. Longest matching rule wins; Allow beats Disallow on ties.
  let applies = false, rules = [], sawAgent = false;
  for (const raw of String(robotsTxt || '').split(/\r?\n/)) {
    const line = raw.replace(/#.*$/, '').trim();
    const m = /^([A-Za-z-]+)\s*:\s*(.*)$/.exec(line);
    if (!m) { if (!line) { sawAgent = false; } continue; }
    const k = m[1].toLowerCase(), v = m[2].trim();
    if (k === 'user-agent') { if (!sawAgent) applies = false; sawAgent = true; if (v === '*' || /orbitexamupdatesbot/i.test(v)) applies = true; continue; }
    sawAgent = false;
    if (applies && (k === 'allow' || k === 'disallow') && v) rules.push({ allow: k === 'allow', p: v });
  }
  let best = null;
  for (const r of rules) {
    const re = new RegExp('^' + r.p.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\\\$$/, '$'));
    if (re.test(pathname) && (!best || r.p.length > best.p.length || (r.p.length === best.p.length && r.allow))) best = r;
  }
  return !best || best.allow;
}

// ---------- the run ----------
async function defaultFetch(url) {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 45000);
  try {
    const res = await fetch(url, { signal: ctl.signal, redirect: 'follow', headers: { 'User-Agent': UA, Accept: 'text/html,*/*' } });
    return { status: res.status, text: await res.text(), url: res.url || url };
  } finally { clearTimeout(t); }
}

async function run(opt) {
  const o = Object.assign({ write: false, only: null, delay: 1000, today: new Date().toISOString().slice(0, 10), fetchText: defaultFetch, log: console.log }, opt);
  const EXD = require(path.join(ROOT, 'exam-data.js'));
  const slugs = new Set(EXD.GROUPS.flatMap((g) => g.exams.map((x) => x.slug)));
  const cfg = JSON.parse(fs.readFileSync(o.sourcesFile, 'utf8'));
  const allowHosts = (cfg.allowHosts || []).map((x) => x.toLowerCase());
  let sources = (cfg.sources || []).filter((s) => !s.disabled);
  if (o.only) sources = sources.filter((s) => s.name === o.only);
  const readJson = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return d; } };
  const updates = readJson(o.updatesFile, []);
  const seen = readJson(o.seenFile, {});
  const have = new Set((Array.isArray(updates) ? updates : []).map((u) => u && u.sourceUrl));
  const res = { drafts: [], manual: [], warnings: [], baselined: [], checked: 0, failedSources: 0, perSource: [] };
  const robotsCache = {};

  for (const src of sources) {
    const tag = src.name;
    if (!hostOk(src.url, allowHosts)) { res.warnings.push(tag + ': page URL is not https on an official host, skipped'); res.failedSources++; continue; }
    const pageUrl = new URL(src.url);
    try {
      if (!(pageUrl.origin in robotsCache)) {
        let rt = '';
        try { const r = await o.fetchText(pageUrl.origin + '/robots.txt'); if (r.status >= 500) throw new Error('HTTP ' + r.status); rt = r.status === 200 ? r.text : ''; }
        catch (e) { robotsCache[pageUrl.origin] = { err: e.message }; }
        if (!robotsCache[pageUrl.origin]) robotsCache[pageUrl.origin] = { text: rt };
      }
      const rc = robotsCache[pageUrl.origin];
      if (rc.err) { res.warnings.push(tag + ': robots.txt could not be read (' + rc.err + '), skipped to be safe'); res.failedSources++; continue; }
      if (!robotsAllows(rc.text, pageUrl.pathname + pageUrl.search)) { res.warnings.push(tag + ': robots.txt does not allow this page, skipped'); res.failedSources++; continue; }
      const page = await o.fetchText(src.url);
      if (page.status !== 200) { res.warnings.push(tag + ': HTTP ' + page.status + ' (the site may block GitHub servers, or the page moved)'); res.failedSources++; continue; }
      res.checked++;
      const inc = (src.include || []).map((x) => x.toLowerCase()), exc = (src.exclude || []).map((x) => x.toLowerCase());
      const links = extractLinks(page.text, page.url || src.url).filter((l) => {
        if (l.text.length < 12) return false;
        const hay = l.text.toLowerCase();
        if (inc.length && !inc.some((x) => hay.includes(x))) return false;
        return !exc.some((x) => hay.includes(x));
      });
      const prev = seen[tag];
      if (!prev) {
        seen[tag] = { baseline: o.today, urls: links.map((l) => l.url) };
        res.baselined.push(tag + ' (' + links.length + ' links remembered, none drafted)');
        res.perSource.push({ name: tag, links: links.length, fresh: 0 });
        continue;
      }
      if (!links.length && prev.urls.length) { res.warnings.push(tag + ': 0 matching links but ' + prev.urls.length + ' before. The page layout may have changed, or the site returned a block page.'); }
      const known = new Set(prev.urls);
      const fresh = links.filter((l) => !known.has(l.url));
      res.perSource.push({ name: tag, links: links.length, fresh: fresh.length });
      for (const l of fresh) {
        known.add(l.url);
        const exams = routeExams(l.text, src, slugs), cat = classify(l.text);
        if (!hostOk(l.url, allowHosts)) { res.manual.push({ source: tag, title: l.text, url: l.url, why: 'link is not https on an official host' }); continue; }
        if (!exams.length) { res.manual.push({ source: tag, title: l.text, url: l.url, why: 'no exam matched the title' }); continue; }
        if (!cat) { res.manual.push({ source: tag, title: l.text, url: l.url, why: 'no category matched (exams: ' + exams.join(', ') + ')' }); continue; }
        if (have.has(l.url)) continue;
        const d = parseDate(l.text + ' ' + l.after, o.today);
        for (const ex of exams) {
          const e = { exam: ex, category: cat, title: l.text, sourceUrl: l.url, sourceName: new URL(l.url).hostname.replace(/^www\./, '') };
          e.addedAt = o.today;   // the day the bot first saw it (used for ordering); publishedAt is only set when the page prints a date
          if (d) e.publishedAt = d.date;
          res.drafts.push(Object.assign(e, { _note: d ? (d.ambiguous ? 'date read as dd-mm-yyyy, please confirm' : '') : 'no date found, add publishedAt from the notice' }));
        }
        have.add(l.url);
      }
      seen[tag].urls = Array.from(known);
      await sleep(o.delay);
    } catch (e) { res.warnings.push(tag + ': ' + (e.name === 'AbortError' ? 'timed out' : e.message)); res.failedSources++; }
  }

  if (o.write && (res.drafts.length || res.baselined.length || res.manual.length)) {
    const clean = res.drafts.map(({ _note, ...e }) => e);
    if (clean.length) fs.writeFileSync(o.updatesFile, JSON.stringify(clean.concat(Array.isArray(updates) ? updates : []), null, 2) + '\n');
    fs.writeFileSync(o.seenFile, JSON.stringify(seen, null, 2) + '\n');
  }
  res.report = makeReport(res);
  return res;
}

function makeReport(r) {
  const esc = (s) => String(s).replace(/\|/g, '\\|');
  const L = ['## Exam updates: drafts for review', ''];
  L.push('Checked ' + r.checked + ' official page(s). **These are drafts. Before merging, open each source link and confirm the title, category and date against the official notice.** Anything you are not sure about, delete from `seo-content/exam-updates.json`.', '');
  if (r.drafts.length) {
    L.push('### Drafted entries (' + r.drafts.length + ')', '', '| Exam | Category | Title | Date | Check |', '|---|---|---|---|---|');
    for (const d of r.drafts) L.push('| ' + d.exam + ' | ' + d.category + ' | [' + esc(d.title) + '](' + d.sourceUrl + ') | ' + (d.publishedAt || '**none**') + ' | ' + esc(d._note || '') + ' |');
    L.push('');
  }
  if (r.manual.length) {
    L.push('### Needs a person (not added to the JSON)', '');
    for (const m of r.manual) L.push('- [' + esc(m.title) + '](' + m.url + ') (' + m.source + '): ' + m.why);
    L.push('');
  }
  if (r.baselined.length) L.push('### First run for these sources', '', ...r.baselined.map((b) => '- ' + b), '');
  if (r.warnings.length) L.push('### Warnings', '', ...r.warnings.map((w) => '- ' + w), '');
  return L.join('\n');
}

module.exports = { UA, sleep, defaultFetch, collectDates, strip, parseDate, extractLinks, classify, routeExams, hostOk, robotsAllows, run, makeReport };

if (require.main === module) {
  const a = process.argv.slice(2), val = (n, d) => { const i = a.indexOf(n); return i >= 0 && a[i + 1] ? a[i + 1] : d; };
  run({
    write: a.includes('--write'), only: val('--only', null), delay: Number(val('--delay', 1000)),
    sourcesFile: path.join(ROOT, 'seo-content', 'exam-sources.json'),
    updatesFile: path.join(ROOT, 'seo-content', 'exam-updates.json'),
    seenFile: path.join(ROOT, 'seo-content', 'exam-updates-seen.json'),
  }).then((r) => {
    console.log(r.report);
    const rp = val('--report', null);
    if (rp) fs.writeFileSync(rp, r.report + '\n');
    r.warnings.forEach((w) => console.log('::warning::' + w));
    console.log('\n' + r.drafts.length + ' drafted, ' + r.manual.length + ' need a person, ' + r.baselined.length + ' baselined, ' + r.failedSources + ' source(s) failed' + (a.includes('--write') ? '' : ' (dry run, nothing written)'));
    if (r.checked === 0 && r.failedSources > 0) process.exit(1);   // every source failed: make the Action run red so it is noticed
  }).catch((e) => { console.error(e); process.exit(1); });
}
