// "Solution" button (public/solutions.js + solutions-data.js): ready-made exam-format answers, no AI call.
// The answer opens as its own standalone page in a full-screen frame (it does not follow the app theme) with a small see-through minimise button at the bottom-right.
// Checks: every solution belongs to a real question id, each page matches the approved preview files (tests/fixtures/solutions) for Ex 1.1 Q1-Q4,
// the full-screen layer + minimise button work, and index.html / sw.js are wired up. Run: node tests/solutions.test.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };

// tiny DOM stand-in: enough for createElement / appendChild / listeners / style
const mk = tag => { const el = { tag, style: {}, children: [], attrs: {}, listeners: {}, className: '', setAttribute(k, v) { this.attrs[k] = v; }, appendChild(c) { this.children.push(c); return c; }, insertBefore(c, ref) { const i = this.children.indexOf(ref); this.children.splice(i < 0 ? this.children.length : i, 0, c); return c; }, remove() {}, addEventListener(e, f) { (this.listeners[e] = this.listeners[e] || []).push(f); } }; return el; };
const doc = { body: mk('body'), head: mk('head'), createElement: mk, createElementNS: (ns, tag) => mk(tag), getElementById: () => null, listeners: {}, addEventListener(e, f) { (this.listeners[e] = this.listeners[e] || []).push(f); } };
let draws = 0;
const win = { document: doc, draw: () => { draws++; } };
// tiny history + popstate stand-in (Back fires popstate at once here; a real browser does it a moment later). Our capture listener runs first and may stop the event.
const popL = []; let appSaw = 0; const stack = [{ nav: 'a' }, { nav: 'home' }]; let pos = 1;
const firePop = () => { const ev = { state: stack[pos], stopped: false, stopImmediatePropagation() { this.stopped = true; } }; popL.forEach(f => { if (!ev.stopped) f(ev); }); if (!ev.stopped) appSaw++; };
win.addEventListener = (type, f) => { if (type === 'popstate') popL.push(f); };
win.history = { get state() { return stack[pos]; }, pushState(st) { stack.length = pos + 1; stack.push(st); pos++; }, replaceState(st) { stack[pos] = st; }, back() { if (pos > 0) { pos--; firePop(); } } };
const ctx = vm.createContext({ window: win, globalThis: win });
vm.runInContext(read('public/solutions-data.js'), ctx);
vm.runInContext(read('public/solutions.js'), ctx);
const S = win.SOLN, D = win.SOLN_DATA;

const ids = Object.keys(D);
t('Chapter 1 has 10 ready solutions', ids.length === 10);
const m10 = read('maths10.js');
t('every solution id is a real question id in maths10.js', ids.every(id => m10.includes("'" + id + "'")), ids.filter(id => !m10.includes("'" + id + "'")).join(','));
t('every solution has blocks or parts, an exercise name, a number and the question text', ids.every(id => ((D[id].blocks && D[id].blocks.length) || (D[id].parts && D[id].parts.length)) && D[id].ex && D[id].no && D[id].q));
t('questions with parts: Q1 has 5, Q2 3, Q3 3, Q6 2, Ex1.2 Q3 3 parts', D['m10c1-a1'].parts.length === 5 && D['m10c1-a2'].parts.length === 3 && D['m10c1-a3'].parts.length === 3 && D['m10c1-a6'].parts.length === 2 && D['m10c1-b3'].parts.length === 3);

// pages are the same as the approved preview files
const norm = h => h.replace(/^[\s\S]*?<main>/, '<main>').replace(/<\/html>\s*$/, '').replace(/<br>(\s*<\/p>)/g, '$1').replace(/\s*\n\s*/g, '').replace(/>\s+</g, '><').trim();
const css = h => (h.match(/<style>([\s\S]*?)<\/style>/) || [])[1].replace(/main\{padding-bottom:72px\}/, '').replace(/\s*\n\s*/g, '');
for (let n = 1; n <= 4; n++) {
  const up = read('tests/fixtures/solutions/ex1-1-q' + n + '.html'), gen = S.doc('m10c1-a' + n);
  t('Ex 1.1 Q' + n + ' page is the same as the approved preview file', norm(up) === norm(gen));
  t('Ex 1.1 Q' + n + ' uses the same styles as the preview file', css(up) === css(gen));
}
const d1 = S.doc('m10c1-a1');
t('page is standalone: own background, not the app theme variables', d1.includes('background:#f4f6f5') && !d1.includes('var(--'));
t('page loads the Noto Sans Bengali font', d1.includes('fonts.googleapis.com/css2?family=Noto+Sans+Bengali'));
t('answers are present', d1.includes('উত্তৰ: 140 = 2² × 5 × 7') && d1.includes('উত্তৰ: 7429 = 17 × 19 × 23'));
t('HTML in text is escaped', S._rich('<img src=x onerror=1> & "q"') === '&lt;img src=x onerror=1&gt; &amp; &quot;q&quot;');
t('known answers: Q2, Q3, Q4, Q7', S.doc('m10c1-a2').includes('উত্তৰ: গ.সা.গু. = 6, ল.সা.গু. = 3024') && S.doc('m10c1-a3').includes('উত্তৰ: গ.সা.গু. = 1, ল.সা.গু. = 11339') && S.doc('m10c1-a4').includes('22338') && S.doc('m10c1-a7').includes('36 মিনিট'));
t('every solution page builds', ids.every(id => S.doc(id).includes('<main>') && S.doc(id).includes(D[id].q.slice(0, 10))));
t('unknown id gives no page', S.doc('nope') === '');

// button + full-screen layer
t('button only for a question that has a solution', S.btn('m10c1-a4').includes('data-act="soln"') && S.btn('nope') === '');
t('nothing is drawn inside the question card (panel is empty)', S.panel('m10c1-a4') === '');
t('nothing is open at first', !S.isOpen('m10c1-a4') && doc.body.children.length === 0);
S.toggle('m10c1-a4');
const layer = doc.body.children[0];
t('Solution opens a full-screen layer over the whole screen', S.isOpen('m10c1-a4') && layer && layer.style.cssText.includes('position:fixed') && layer.style.cssText.includes('width:100%') && layer.style.cssText.includes('height:100%') && layer.style.display === 'block');
const frame = layer.children[0], snip = layer.children[1], btn = layer.children[2];
t('the frame sandbox allows only same-origin (so Snip can read it) and never scripts, forms or popups', frame.attrs.sandbox === 'allow-same-origin' && !/allow-scripts|allow-forms|allow-popups|allow-top-navigation/.test(frame.attrs.sandbox) && frame.srcdoc === S.doc('m10c1-a4'));
t('layer holds a 100% frame with the solution page', frame.tag === 'iframe' && frame.style.cssText.includes('width:100%') && frame.style.cssText.includes('height:100%') && frame.srcdoc === S.doc('m10c1-a4'));
t('the arrow icon is built from DOM nodes, not innerHTML', btn.children.length === 1 && btn.children[0].tag === 'svg' && btn.children[0].children[0].tag === 'path' && !/\.innerHTML\s*=/.test(read('public/solutions.js')));
t('a scissor button sits one button-width to the left of the minimise button, same look', snip.tag === 'button' && snip.className === 'sl-snip' && snip.style.cssText.includes('right:64px') && snip.style.cssText.includes('width:40px') && snip.children[0].tag === 'svg' && /aria-label/.test(JSON.stringify(snip.attrs)) && snip.attrs['aria-pressed'] === 'false');
t('small see-through minimise button sits at the bottom-right', btn.tag === 'button' && btn.style.cssText.includes('right:14px') && btn.style.cssText.includes('bottom:') && /rgba\(0,0,0,\.\d+\)/.test(btn.style.cssText) && btn.style.cssText.includes('width:40px') && /aria-label/.test(JSON.stringify(btn.attrs)));
t('page scroll behind the layer is locked while it is open', doc.body.style.overflow === 'hidden');
btn.listeners.click[0]();
t('minimise hides the layer and unlocks the page', !S.isOpen('m10c1-a4') && layer.style.display === 'none' && doc.body.style.overflow === '');
S.toggle('m10c1-a4');
t('opening again reuses the same layer (keeps scroll position)', doc.body.children.length === 1 && layer.style.display === 'block' && S.isOpen('m10c1-a4'));
doc.listeners.keydown[0]({ key: 'Escape' });
t('Escape also minimises', !S.isOpen('m10c1-a4') && layer.style.display === 'none');
S.toggle('m10c1-a1'); S.toggle('m10c1-a2');
t('opening another solution minimises the first one', !S.isOpen('m10c1-a1') && S.isOpen('m10c1-a2') && doc.body.children[1].style.display === 'none');
S.toggle('nope');
t('toggle of an unknown id does nothing', !S.isOpen('nope') && doc.body.children.length === 3);

// mobile Back button: opening adds one history entry, Back minimises like the button, the app page behind never sees that Back
S.minimise(); const base = pos, baseSaw = appSaw, baseLen = stack.length;
t('after minimise the history is back to where it was', pos === base && stack.length === baseLen && !stack[pos].soln);
S.toggle('m10c1-a4');
t('opening a solution adds exactly one history entry that keeps the app state', pos === base + 1 && stack[pos].soln === 1 && stack[pos].nav === 'home');
win.history.back();
t('Back minimises the solution (same as the button)', !S.isOpen('m10c1-a4') && doc.body.style.overflow === '' && pos === base);
t('that Back does not reach the app (no redraw, no scroll to top)', appSaw === baseSaw);
S.toggle('m10c1-a4'); S.minimise();
t('minimise button / Esc take the history entry off again, without reaching the app', !S.isOpen('m10c1-a4') && pos === base && appSaw === baseSaw);
S.toggle('m10c1-a1'); S.toggle('m10c1-a2');
t('switching from one solution to another keeps a single history entry', S.isOpen('m10c1-a2') && pos === base + 1);
win.history.back();
t('one Back closes it after a switch too', !S.isOpen('m10c1-a2') && pos === base && appSaw === baseSaw);
pos = base + 1; firePop();
t('Forward onto an entry whose solution is gone does nothing', !S.isOpen('m10c1-a2') && appSaw === baseSaw); pos = base;
win.history.back();
t('with no solution open, Back still goes to the app as before', appSaw === baseSaw + 1);
t('Snip is exposed and the page-text helpers exist', typeof S.snip === 'function' && S._t && typeof S._t.collect === 'function');
t('the layer does not need an app redraw', draws === 0);

const html = read('public/index.html'), sw = read('public/sw.js');
t('index.html loads both scripts', html.includes('<script src="/solutions-data.js"></script>') && html.includes('<script src="/solutions.js"></script>'));
t('index.html shows the button next to AI Answer and handles the click', html.includes('AI Answer</button>${window.SOLN?SOLN.btn(q.id)') && html.includes("act==='soln'"));
t('Solution button stays reachable when an AI answer already exists', html.includes('SOLN.has(q.id)?`<div class="sl-row"'));
t('service worker caches both files and the shell version was bumped', sw.includes("'/solutions-data.js'") && sw.includes("'/solutions.js'") && /orbit-shell-v18[7-9]|orbit-shell-v1[9]\d/.test(sw));
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
let syntaxOk = true; try { scripts.forEach(s => new vm.Script(s)); } catch (e) { syntaxOk = false; console.log(e.message); }
t('inline scripts of index.html still parse', syntaxOk && scripts.length > 0);

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
