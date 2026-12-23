// "Jonaki kya hai": the About page (Assamese article, public/about.js) - its structure, that it is escaped, and that Settings, the menu and the service worker know it.
// Needs jsdom for the rendering checks (skipped without it). Run: node tests/about.test.js
const fs = require('fs'), path = require('path');
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8').replace(/^\uFEFF/, '');
let pass = 0, fail = 0;
const t = (n, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + n + (extra ? '  ' + extra : '')); } };
let JSDOM = null; try { ({ JSDOM } = require('jsdom')); } catch (e) {}

const idx = read('public/index.html'), sw = read('public/sw.js'), src = read('public/about.js');
t('index.html loads about.js (after team.js)', idx.includes('<script src="/about.js"></script>') && idx.indexOf('<script src="/team.js">') < idx.indexOf('<script src="/about.js">'));
t('the service worker keeps about.js for offline use', sw.includes("'/about.js'"));
t('Settings > Jonaki ke baare me has an "Jonaki kya hai" link, first of the four', /Jonaki ke baare me<\/h2><div class="chips"><button class="chip" data-act="nav" data-v="about">Jonaki kya hai<\/button><button class="chip" data-act="nav" data-v="topper">/.test(idx));
t('the page is drawn by soonHTML for view "about", with a Coming-soon fallback entry', /if\(VIEW==='about'&&window\.aboutHTML\)return aboutHTML\(\)/.test(idx) && /about:\['Jonaki kya hai','dev'\]/.test(idx));
t('the menu marks Settings while on the About page', /item\('settings','set','Settings',null,\['topper','faculty','dev','about'\]\)/.test(idx));
t('about.js builds no HTML with innerHTML and has no script, link or image of its own', !/\.innerHTML\s*=/.test(src) && !/<script|<a |<img|href=|src=/.test(src.replace(/^\/\/.*$/gm, '')));

if (!JSDOM) { console.log('SKIP  jsdom is not installed - rendering checks not run'); }
else {
  const dom = new JSDOM('<!doctype html><body></body>', { runScripts: 'outside-only' }), w = dom.window;
  w.eval(src);
  const html = w.aboutHTML(); w.document.body.innerHTML = html;
  const q = s => [...w.document.querySelectorAll(s)];
  const A = w.ABOUT_ARTICLE;
  t('one article in Assamese with one h1: the title', q('article.ab[lang=as]').length === 1 && q('h1').length === 1 && q('h1')[0].textContent === 'Jonaki – কৃত্ৰিম বুদ্ধিমত্তাৰ সহায়ত শিক্ষণৰ এক নতুন পৃথিৱী');
  t('nine sections (h2) in the written order', JSON.stringify(q('h2').map(h => h.textContent)) === JSON.stringify(['Jonaki কি?', 'আমাৰ দৃষ্টিভংগী: AI আৰু শিক্ষাৰ সমন্বয়', 'শিক্ষাত AI কিয় গুৰুত্বপূৰ্ণ?', 'Jonaki-ত AI-ৰ ভূমিকা', 'অভিভাৱকৰ বাবে AI আৰু Jonaki', 'Jonaki বনাম পৰম্পৰাগত শিক্ষণ ব্যৱস্থা', 'শিশুৰ সুৰক্ষা আৰু দায়িত্বশীল AI', 'আমাৰ ভৱিষ্যৎ লক্ষ্য', 'Jonaki – ভৱিষ্যতৰ শিক্ষণৰ দিশে এক পদক্ষেপ']));
  t('five numbered points on why AI matters, each with its text', q('.ab-i').length === 5 && q('.ab-i h3').map(h => h.textContent.charAt(0)).join('') === '১২৩৪৫' && q('.ab-i p').every(p => p.textContent.length > 40));
  t('two lists of five points (plans, child safety)', q('ul').length === 2 && q('ul').every(u => u.querySelectorAll('li').length === 5));
  t('the comparison is a real table: 2 header cells, 5 rows of 2 cells, scrollable on a narrow phone', q('table').length === 1 && q('th[scope=col]').length === 2 && q('tbody tr').length === 5 && q('tbody tr').every(r => r.children.length === 2) && !!q('.ab-tw')[0] && /overflow-x:auto/.test(w.document.getElementById('abStyle').textContent));
  t('the closing line is shown as a highlighted block', q('.ab-end').length === 1 && q('.ab-end')[0].textContent === 'Jonaki – AI-ৰ শক্তি, শিক্ষাৰ সম্ভাৱনা, শিশুৰ উজ্জ্বল ভৱিষ্যৎ।');
  t('every piece of the article is on the page (64 pieces)', (() => { const txt = w.document.body.textContent; const all = [A.title]; A.blocks.forEach(b => { all.push(b.h); (b.p || []).forEach(x => all.push(x)); (b.items || []).forEach(i => all.push(i[0], i[1])); (b.ul || []).forEach(x => all.push(x)); if (b.table) { b.table.head.forEach(x => all.push(x)); b.table.rows.forEach(r => r.forEach(x => all.push(x))); } (b.after || []).forEach(x => all.push(x)); if (b.strong) all.push(b.strong); }); return all.length === 64 && all.every(x => txt.includes(x)); })());
  t('the apostrophes in the Assamese words (য\'ত, হ\'ব) are kept', /য'ত/.test(w.document.body.textContent) && /হ'ব/.test(w.document.body.textContent));
  // escaped: text with markup is shown as text
  A.blocks[0].p[0] = '<img src=x onerror="window.hacked=1"> & "q"'; const bad = w.aboutHTML(); w.document.body.innerHTML = bad;
  t('markup in the text is escaped, never run', !w.document.querySelector('img') && !w.hacked && /<img src=x/.test(w.document.body.textContent) && /&amp;/.test(bad));
  t('the style is added once', (w.aboutHTML(), w.document.querySelectorAll('#abStyle').length === 1));
}
console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
