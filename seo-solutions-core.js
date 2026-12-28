// Turns the ready-made Solutions and Answers (public/solutions/<chapter>.js and public/answers-*.js, used by the in-app "Solution" / "Answer" button) into plain HTML
// that a search engine can read without running JavaScript. Used only by build-seo.js. No network, no randomness.
// Block types (see the header of public/solutions-data.js): p, lbl, ans, note, table, ladder.
const fs = require('fs'), path = require('path'), vm = require('vm');

const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Reads every public/solutions/*.js file in a sandbox (they only set window.SOLN_DATA) and returns { questionId: entry }.
function loadSolutions(dir) {
  const data = {};
  let files = [];
  try { files = fs.readdirSync(dir).filter(f => /^[A-Za-z0-9_-]+\.js$/.test(f)).sort(); } catch (e) { return data; }
  for (const f of files) {
    const sandbox = { window: {} };
    try { vm.runInNewContext(fs.readFileSync(path.join(dir, f), 'utf8'), sandbox, { timeout: 5000 }); } catch (e) { continue; }
    const d = sandbox.window.SOLN_DATA || {};
    for (const id of Object.keys(d)) Object.defineProperty(d[id], '_file', { value: f, enumerable: false });
    Object.assign(data, d);
  }
  return data;
}

// The "Answer" files (public/answers-*.js, loaded by the app at start) share one sandbox; figs-*.js run first because some answers use those diagrams.
// Returns { questionId: entry }, same shape as loadSolutions, so the public pages show the same content as the signed-in app.
function loadAnswers(dir) {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  const names = fs.readdirSync(dir).filter(f => /^(figs|answers)-[A-Za-z0-9_-]+\.js$/.test(f)).sort((a, b) => (a[0] === 'f' ? 0 : 1) - (b[0] === 'f' ? 0 : 1) || a.localeCompare(b));
  const data = {};
  for (const f of names) {
    vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), sandbox, { timeout: 5000, filename: f });   // a broken file must stop the build, not silently drop answers
    const d = sandbox.window.SOLN_DATA || {};
    for (const id of Object.keys(d)) if (!data[id]) { Object.defineProperty(d[id], '_path', { value: 'public/' + f, enumerable: false, configurable: true }); data[id] = d[id]; }
  }
  return data;
}

// A diagram is printed only when it is a plain SVG: no script, link, image or event handler.
const safeSvg = s => typeof s === 'string' && /^<svg[\s>]/.test(s) && /<\/svg>$/.test(s) && !/<script|<foreignObject|<image|<a[\s>]|<use|<style|href=|javascript:|\son[a-z]+\s*=/i.test(s);
// fit: every diagram shrinks to the screen width (added to its own style when it already has one)
const fit = svg => svg.replace(/^<svg [^>]*>/, tag => /\sstyle="/.test(tag) ? tag.replace(/\sstyle="/, ' style="max-width:100%;height:auto;') : tag.replace(/^<svg /, '<svg style="max-width:100%;height:auto" '));
const figure = (svg, cap) => safeSvg(svg) ? '<figure style="margin:10px 0">' + fit(svg) + (cap ? '<figcaption>' + inline(cap) + '</figcaption>' : '') + '</figure>' : '';

// Inline text: **bold**, {{top|bottom}} fractions (can be nested), newline = line break, spaces after a newline = indent.
function inline(text) {
  let s = esc(text);
  let guard = 0;
  const fr = /\{\{([^{}|]*)\|([^{}]*)\}\}/;
  while (fr.test(s) && guard++ < 50) s = s.replace(fr, (m, a, b) => '<span class="fr"><sup>' + a + '</sup>&frasl;<sub>' + b + '</sub></span>');
  s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  return s.split('\n').map(line => line.replace(/^( +)/, m => '&nbsp;'.repeat(m.length))).join('<br>');
}

function table(b) {
  return '<div style="overflow-x:auto"><table><tr>' + (b.head || []).map(x => '<th>' + inline(x) + '</th>').join('') + '</tr>' +
    (b.rows || []).map(r => '<tr>' + r.map(x => '<td>' + inline(x) + '</td>').join('') + '</tr>').join('') + '</table></div>';   // a wide table scrolls inside its own box, the page does not
}
function ladder(b) {
  const cols = (b.cols || []).map(col => '<table class="ladder">' + col.map(r => '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td></tr>').join('') + '</table>').join('');
  return cols + (b.eq ? '<p>' + inline(b.eq) + '</p>' : '');
}
function block(b) {
  switch (b && b.t) {
    case 'p': return '<p>' + inline(b.x) + '</p>';
    case 'lbl': return '<p><u>' + inline(b.x) + '</u></p>';
    case 'ans': return '<p class="ans"><strong>' + inline(b.x) + '</strong></p>';
    case 'note': return '<p class="note"><small>' + inline(b.x) + '</small></p>';
    case 'table': return table(b);
    case 'ladder': return ladder(b);
    case 'fig': return figure(b.svg, b.cap);
    case 'ar': return '<p class="ar" lang="ar" dir="rtl" style="font-size:1.4em;text-align:right">' + inline(b.x) + '</p>';
    case 'tr': return '<p class="tr">' + inline(b.x) + '</p>';
    default: return '';
  }
}
const blocks = arr => (arr || []).map(block).join('');

// One question's solution as an HTML block (Assamese text, so lang="as"). Returns '' when there is nothing to show.
function renderSolution(entry, label) {
  if (!entry) return '';
  const lead = [].concat(entry.fig || []).map(v => figure(v)).join('');
  let h = lead + blocks(entry.blocks);
  if (entry.parts) h += entry.parts.map(p => '<h4>' + inline(p.h) + '</h4>' + blocks(p.blocks)).join('');
  if (Array.isArray(entry.tail)) h += blocks(entry.tail);
  if (!h) return '';
  const en = entry.lang === 'en';   // English-medium solutions (Class 9 Advanced Maths): English label, lang="en"
  return '<div class="sol" lang="' + (en ? 'en' : 'as') + '"><p class="sl"><strong>' + esc(label || String(entry.lbl || (en ? 'Solution' : 'সমাধান')).replace(/:\s*$/, '')) + '</strong></p>' + h + '</div>';
}

// Plain text of a solution (for word counts and tests): all tags removed.
const toText = html => html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&frasl;/g, '/').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();

module.exports = { loadSolutions, loadAnswers, safeSvg, figure, renderSolution, inline, toText };
