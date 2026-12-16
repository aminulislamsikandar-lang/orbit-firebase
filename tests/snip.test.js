// "Snip" (scissor icon under an AI answer): the student picks lines or drags to select text, then asks a doubt about only that part.
// Checks: server prompt + limits, chatbox chip, the helper functions of index.html (run in a sandbox), and that everything is wired.
// Run: node tests/snip.test.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const R = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const A = require('../ask-core.js');
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };

// ---- server
const sel = 'Chlorophyll absorbs red and blue light.', ans = 'Photosynthesis needs light.\n' + sel + '\nOxygen is released.';
const p = A.buildAskPrompt({ text: 'yeh samajh nahi aaya', ctx: {}, qctx: 'Q1. What is photosynthesis?', qsel: sel, qans: ans });
t('prompt carries the selected part, the whole answer and the doubt', p.includes(sel) && p.includes('Oxygen is released.') && p.includes('Student question: yeh samajh nahi aaya'));
t('selected part is marked as the exact part of the doubt', /selected only this part/.test(p));
t('prompt without a selection is unchanged', !A.buildAskPrompt({ text: 'hi there', ctx: {}, qctx: 'Q1' }).includes('selected only this part'));
t('prompt with a selection but no answer still works', A.buildAskPrompt({ text: 'why', ctx: {}, qsel: sel }).includes(sel) && !A.buildAskPrompt({ text: 'why', ctx: {}, qsel: sel }).includes('answer the student was reading'));
t('limits: selection 800, answer 2500', A.MAX_QSEL === 800 && A.MAX_QANS === 2500 && A.cleanQsel('x'.repeat(5000)).length === 800 && A.cleanQans('x'.repeat(9000)).length === 2500);
t('clean helpers handle missing input', A.cleanQsel(undefined) === '' && A.cleanQans(null) === '');
const routes = R('ask-routes.js');
t('/api/ask reads qsel (and qans only with a selection)', /qsel = A\.cleanQsel\(b\.qsel\), qans = qsel \? A\.cleanQans\(b\.qans\) : ''/.test(routes));
t('a selection never uses the shared answer cache', /!doc && !qctx && !qsel && !g\.uk/.test(routes));
t('route passes qsel and qans to the prompt', /buildAskPrompt\(\{ text, doc, ctx, qctx, qsel, qans,/.test(routes));

// ---- chatbox
const pb = R('public/promptbox.js');
t('attachQuestion takes sel and ans (sel limited to 800, answer only with a selection)', /S\.qsel = String\(\(o && o\.sel\) \|\| ''\)\.trim\(\)\.slice\(0, 800\); S\.qans = S\.qsel \? String\(\(o && o\.ans\) \|\| ''\)\.slice\(0, 2500\) : '';/.test(pb));
t('chip with scissor sign and a remove button', /pbx-chip pbx-sel/.test(pb) && /btn\('rmsel'/.test(pb) && /a === 'rmsel'/.test(pb));
t('files row also shows for a selection', /filesEl\.hidden = !S\.att\.length && !S\.qsel/.test(pb));
t('selection is sent with every ask (not for anime)', /if \(S\.qsel && !anime\) \{ body\.qsel = S\.qsel; body\.qans = S\.qans; \}/.test(pb));
t('selection is dropped together with the question', /function dropQ\(\) \{[^\n]*S\.qsel = ''; S\.qans = '';/.test(pb));

// ---- index.html helpers, run in a sandbox
const ix = R('public/index.html');
const a = ix.indexOf('const snLines='), b = ix.indexOf('function figHTML(s){');
t('snip helpers found in index.html', a > 0 && b > a);
const UI = {}, attached = [];
let draws = 0, textOf = 'Line one\n**Line two** here\n\nLine four';
const sandbox = {
  UI, draws: () => draws,
  ui: id => UI[id] || (UI[id] = {}),
  plain: s => String(s || '').replace(/\*\*/g, ''),
  srcText: () => textOf,
  esc: s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])),
  fmt: s => sandbox.esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>'),
  qChatText: id => ({ q: {}, text: 'Q1. What is it?', label: 'Q1' }),
  draw: () => { draws++; },
  PROMPTBOX: { attachQuestion: o => { attached.push(o); return true; } },
  document: {
    addEventListener(type, fn) { (sandbox.listeners[type] = sandbox.listeners[type] || []).push(fn); },
    querySelector: q => (q.startsWith('.snips') ? fakeWrap : q.startsWith('.snbar') ? fakeBar : null)
  },
  listeners: {}, window: {}
};
// a tiny fake of the answer lines and the bar, to see that a tap repaints them without any redraw
const mkLine = i => ({ dataset: { i: String(i) }, cls: new Set(), attrs: {}, classList: { toggle(c, on) { on ? this.owner.cls.add(c) : this.owner.cls.delete(c); }, owner: null }, setAttribute(k, v) { this.attrs[k] = v; } });
const fakeLines = [0, 1, 3].map(mkLine); fakeLines.forEach(l => { l.classList.owner = l; });
const fakeWrap = { querySelectorAll: () => fakeLines };
const askBtn = { disabled: true }, prev = { textContent: '' }, barCls = new Set();
const fakeBar = { querySelector: q => (q === '.snprev' ? prev : askBtn), classList: { toggle: (c, on) => { on ? barCls.add(c) : barCls.delete(c); } } };
sandbox.window = sandbox;
vm.createContext(sandbox);
vm.runInContext(ix.slice(a, b), sandbox);
vm.runInContext('this.snSync=snSync;this.snPrev=snPrev;this.snChosen=snChosen;this.snipAns=snipAns;this.snAsk=snAsk;this.snOff=snOff;this.snLines=snLines', sandbox);
const S = sandbox;

t('off: the answer is drawn as before (one .ans block)', S.snipAns('q1', textOf) === '<div class="ans">Line one<br><b>Line two</b> here<br><br>Line four</div>');
S.ui('q1').snip = true;
const on = S.snipAns('q1', textOf);
t('on: every non-empty line is a tappable checkbox with its index, empty lines are spacers', (on.match(/class="snl /g) || []).length === 3 && /data-i="0"/.test(on) && /data-i="1"/.test(on) && /data-i="3"/.test(on) && !/data-i="2"/.test(on) && /snsp/.test(on));
t('on: bar has Poochho (disabled until something is chosen) and Band karo', /data-act="snask"[^>]*disabled/.test(on) && /data-act="snx"/.test(on) && /Line par tap karo/.test(on));
S.ui('q1').sel = { 1: true, 3: true };
t('chosen lines are joined in order, bold markers removed', S.snChosen('q1') === 'Line two here\nLine four');
const on2 = S.snipAns('q1', textOf);
t('chosen lines are marked on and the Poochho button is enabled', /snl on" data-act="snl" data-id="q1" data-i="1"[^>]*aria-checked="true"/.test(on2) && !/data-act="snask"[^>]*disabled/.test(on2) && /Line two here/.test(on2));
S.ui('q1').seltxt = 'two here';
t('a dragged text selection wins over tapped lines', S.snChosen('q1') === 'two here');
S.snAsk('q1');
t('Poochho attaches question, selected part and the whole answer to the chatbox', attached.length === 1 && attached[0].text === 'Q1. What is it?' && attached[0].label === 'Q1' && attached[0].sel === 'two here' && attached[0].ans === 'Line one\nLine two here\n\nLine four');
t('after asking, the select mode is closed and cleared', !S.ui('q1').snip && S.snLines('q1').length === 0 && S.ui('q1').seltxt === '' && draws === 1);
S.ui('q2').snip = true; S.snAsk('q2');
t('Poochho with nothing chosen does not attach and tells the student', attached.length === 1 && /Pehle answer ka koi hissa chuno/.test(S.ui('q2').msg));
S.ui('q3').snip = true; S.ui('q3').sel = { 0: true }; S.snOff('q3');
t('snOff clears everything', !S.ui('q3').snip && S.snLines('q3').length === 0);
S.ui('q4').snip = true;
t('HTML in the answer is escaped in select mode', S.snipAns('q4', '<img src=x onerror=1>').includes('&lt;img src=x onerror=1&gt;') && !S.snipAns('q4', '<img src=x onerror=1>').includes('<img'));

// ---- smooth: a tap repaints in place (no redraw)
S.ui('q5').snip = true; S.ui('q5').sel = { 1: true };
const d0 = draws; S.snSync('q5');
t('snSync marks the chosen line, unmarks the others and enables Poochho', fakeLines[1].cls.has('on') && !fakeLines[0].cls.has('on') && fakeLines[1].attrs['aria-checked'] === 'true' && fakeLines[0].attrs['aria-checked'] === 'false' && askBtn.disabled === false && barCls.has('has'));
t('the bar preview shows the chosen text with the scissor sign', prev.textContent === '\u2702 Line two here');
t('snSync does not redraw the page', draws === d0);
S.ui('q5').sel = {}; S.snSync('q5');
t('nothing chosen: Poochho is disabled again and the hint is back', askBtn.disabled === true && !barCls.has('has') && /Line par tap karo/.test(prev.textContent));
t('long selections are shortened in the preview', S.snPrev('x'.repeat(300)).length <= 93);
S.ui('q6').snip = true;
sandbox.listeners.keydown.forEach(fn => fn({ key: 'Escape' }));
t('Esc closes every open select mode and redraws once', !S.ui('q6').snip && draws === d0 + 1);

// ---- wiring in index.html
t('scissor icon exists as a thin line icon', /\n\s*snip:ic\('<circle cx="6" cy="6" r="3"\/>/.test(ix));
t('toolbar has the snip button right after Copy', /data-act="cp"[^\n]*<\/button>\n  <button class="ic" data-act="snip" data-id="\$\{id\}"[^\n]*aria-pressed="\$\{!!u\.snip\}">\$\{I\.snip\}<\/button>/.test(ix));
t('answer block comes from snipAns', /open\?`\$\{snipAns\(q\.id,txt\)\}\$\{trBlock\(q\.id\)\}/.test(ix));
t('click handlers: snip, snl, snask, snx', /act==='snip'/.test(ix) && /act==='snl'/.test(ix) && /act==='snask'\)snAsk\(id\)/.test(ix) && /act==='snx'/.test(ix));
t('tapping a line repaints in place: it calls snSync, not draw()', /act==='snl'[^\n]*snSync\(id\)\}/.test(ix) && !/act==='snl'[^\n]*draw\(\)/.test(ix));
t('smooth CSS: transitions, fade-in bar, 36px tap target and reduced-motion support', /transition:background \.15s ease/.test(ix) && /min-height:36px/.test(ix) && /@keyframes snin/.test(ix) && /prefers-reduced-motion:reduce\)\{\.snips \.snl/.test(ix));
t('tapping a line is ignored while text is selected by dragging', /act==='snl'\)\{if\(String\(window\.getSelection&&window\.getSelection\(\)\)\)return;/.test(ix));
t('the bar does not collapse the question card when tapped', /\.fxbox,\.snbar,textarea/.test(ix));
t('selectionchange remembers a drag selection and repaints in place (no draw)', (() => { const a = ix.indexOf("document.addEventListener('selectionchange'"), z = ix.indexOf('// Esc closes the select mode.'); const blk = ix.slice(a, z); return a > 0 && z > a && /snSync\(id\)/.test(blk) && !/\bdraw\(\)/.test(blk); })());
t('keyboard: Enter / Space on a line toggles it', /\.snl\[role=checkbox\]/.test(ix));
t('CSS for lines and the bar exists', /\.snips \.snl\.on\{/.test(ix) && /\.snbar\{display:flex/.test(ix));
const sw = R('public/sw.js');
t('service worker shell version was bumped (v188 or later)', /orbit-shell-v(18[89]|19\d|[2-9]\d\d)/.test(sw));
const scripts = [...ix.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
let ok = true; try { scripts.forEach(s => new vm.Script(s)); } catch (e) { ok = false; console.log(e.message); }
t('inline scripts of index.html still parse', ok && scripts.length > 0);
let ok2 = true; try { new vm.Script(pb); } catch (e) { ok2 = false; console.log(e.message); }
t('promptbox.js still parses', ok2);

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
