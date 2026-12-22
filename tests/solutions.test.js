// "Solution" button (public/solutions.js + the index public/solutions-data.js + one answers file per chapter in public/solutions/): ready-made exam-format answers, no AI call.
// The answer opens as its own standalone page in a full-screen frame (it does not follow the app theme) with a small see-through minimise button at the bottom-right.
// Checks: every solution belongs to a real question id, each page matches the approved preview files (tests/fixtures/solutions) for Ex 1.1 Q1-Q4,
// the full-screen layer + minimise button work, and index.html / sw.js are wired up. Run: node tests/solutions.test.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };

// tiny DOM stand-in: enough for createElement / appendChild / listeners / style
const mk = tag => { const el = { tag, style: {}, children: [], attrs: {}, listeners: {}, className: '', setAttribute(k, v) { this.attrs[k] = v; }, appendChild(c) { c.parentNode = this; this.children.push(c); return c; }, insertBefore(c, ref) { const i = this.children.indexOf(ref); c.parentNode = this; this.children.splice(i < 0 ? this.children.length : i, 0, c); return c; }, removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); c.parentNode = null; return c; }, remove() {}, addEventListener(e, f) { (this.listeners[e] = this.listeners[e] || []).push(f); } }; return el; };
const doc = { body: mk('body'), head: mk('head'), createElement: mk, createElementNS: (ns, tag) => mk(tag), getElementById: () => null, listeners: {}, addEventListener(e, f) { (this.listeners[e] = this.listeners[e] || []).push(f); } };
let draws = 0;
const win = { document: doc, draw: () => { draws++; } };
// tiny history + popstate stand-in (Back fires popstate at once here; a real browser does it a moment later). Our capture listener runs first and may stop the event.
const popL = []; let appSaw = 0; const stack = [{ nav: 'a' }, { nav: 'home' }]; let pos = 1;
const firePop = () => { const ev = { state: stack[pos], stopped: false, stopImmediatePropagation() { this.stopped = true; } }; popL.forEach(f => { if (!ev.stopped) f(ev); }); if (!ev.stopped) appSaw++; };
win.addEventListener = (type, f) => { if (type === 'popstate') popL.push(f); };
win.history = { get state() { return stack[pos]; }, pushState(st) { stack.length = pos + 1; stack.push(st); pos++; }, replaceState(st) { stack[pos] = st; }, back() { if (pos > 0) { pos--; firePop(); } } };
const ctx = vm.createContext({ window: win, globalThis: win });
vm.runInContext(read('public/solutions-data.js'), ctx);                       // the small index
const CHAPTERS = Object.keys(win.SOLN_INDEX);
CHAPTERS.forEach(c => vm.runInContext(read('public/solutions/' + c + '.js'), ctx));   // all chapter files (the app loads them one by one, on demand)
vm.runInContext(read('public/solutions.js'), ctx);
const S = win.SOLN, D = win.SOLN_DATA;

const ids = Object.keys(D).filter(i => /^m10c/.test(i));   // the Class 10 Maths answers (other courses, e.g. am9en* = Class 9 Advanced Maths, have their own checks)
const allIds = Object.keys(D);
const inCh = n => ids.filter(i => i.startsWith('m10c' + n + '-')).length;
t('437 ready solutions, all 14 chapters: Ch 1 has 10, Ch 2 has 5, Ch 3 has 26 (all but a9), Ch 4 has 31, Ch 5 has 55, Ch 6 has 68, Ch 7 has 38, Ch 8 has 32, Ch 9 has 22, Ch 10 has 23, Ch 11 has 33, Ch 12 has 32, Ch 13 has 31, Ch 14 has all 31 (Ex 14.1: 25, extra practice: 6)', ids.length === 437 && inCh(1) === 10 && inCh(2) === 5 && inCh(3) === 26 && inCh(4) === 31 && inCh(5) === 55 && inCh(6) === 68 && inCh(7) === 38 && inCh(8) === 32 && inCh(9) === 22 && inCh(10) === 23 && inCh(11) === 33 && inCh(12) === 32 && inCh(13) === 31 && inCh(14) === 31 && !D['m10c3-a9']);
t('every solution ends with an answer box (or answer boxes per part)', ids.every(id => { const e = D[id], bl = e.parts ? e.parts.map(p => p.blocks) : [e.blocks]; return bl.every(b => b.some(x => x.t === 'ans')) || (e.parts && e.tail && e.tail.some(x => x.t === 'ans')); }));
const m10 = read('maths10.js');
const inM10 = id => m10.includes("'" + id + "'") || m10.includes('"' + id + '"');   // maths10.js writes some ids with single and some with double quotes
t('every solution id is a real question id in maths10.js', ids.every(inM10), ids.filter(id => !inM10(id)).join(','));
t('every solution has blocks or parts, an exercise name, a number and the question text', ids.every(id => ((D[id].blocks && D[id].blocks.length) || (D[id].parts && D[id].parts.length)) && D[id].ex && D[id].no && D[id].q));
t('questions with parts: Q1 has 5, Q2 3, Q3 3, Q6 2, Ex1.2 Q3 3, Ex 2.1 Q1 6 parts', D['m10c1-a1'].parts.length === 5 && D['m10c1-a2'].parts.length === 3 && D['m10c1-a3'].parts.length === 3 && D['m10c1-a6'].parts.length === 2 && D['m10c1-b3'].parts.length === 3 && D['m10c2-a1'].parts.length === 6);

t('Ch 2 known answers: example 1 zeroes, example 2 zero, example 3 zeroes, example 4 checks, Ex 2.1 Q1 zero counts', S.doc('m10c2-e1').includes('p(–1) = 0, p(4) = 0') && S.doc('m10c2-e2').includes('–3|2') === false && S.doc('m10c2-e2').includes('2 × (') && S.doc('m10c2-e3').includes('শূন্যকেইটা হ\'ল 1 আৰু 3') && (S.doc('m10c2-e4').match(/✓/g) || []).length === 3 && S.doc('m10c2-a1').includes('(i) 0  (ii) 1  (iii) 3  (iv) 2  (v) 4  (vi) 3'));
t('textbook examples are headed "উদাহৰণ n", exercise questions keep "অনুশীলনী ... · প্ৰশ্ন n"', S.doc('m10c2-e3').includes('<h2>উদাহৰণ 3</h2>') && S.doc('m10c2-a1').includes('<h2>অনুশীলনী 2.1 · প্ৰশ্ন 1</h2>') && S.doc('m10c1-a1').includes('<h2>অনুশীলনী 1.1 · প্ৰশ্ন 1</h2>'));
t('no fraction mark-up is left unrendered in any page', allIds.every(id => !/\{\{|\}\}|\*\*/.test(S.doc(id))));
t('Ch 3 known answers: a1 (3,7) and (3,5), a8 p ≠ 4, b2 m = –1, b3 numbers/ages/prices, b4 a = 0 b = 7, c3 incomes, c4 36 students, c5 mangoes, c7 k = 6, c9, c10-c12',
  S.doc('m10c3-a1').includes('ছাত্ৰ 3 জন, ছাত্ৰী 7 জন') && S.doc('m10c3-a8').includes('p ≠ 4') && S.doc('m10c3-b2').includes('m = –1') && S.doc('m10c3-b3').includes('39 আৰু 13') && S.doc('m10c3-b3').includes('99° আৰু 81°') && S.doc('m10c3-b3').includes('₹500') && S.doc('m10c3-b3').includes('₹255') && S.doc('m10c3-b4').includes('a = 0, b = 7') && S.doc('m10c3-c3').includes('₹14400') && S.doc('m10c3-c3').includes('₹11200') && S.doc('m10c3-c4').includes('36 গৰাকী') && S.doc('m10c3-c5').includes('34 টা আম') && S.doc('m10c3-c5').includes('62 টা আম') && S.doc('m10c3-c7').includes('উত্তৰ: k = 6') && S.doc('m10c3-c9').includes('x = 4, y = 5') && S.doc('m10c3-c10').includes('সংখ্যাটো 45') && S.doc('m10c3-c11').includes('সংখ্যাটো 96') && S.doc('m10c3-c12').includes('18 আৰু 14'));
t('Ch 3 parts: a1 2, a2 3, a3 5, a4 4, a6 3, b1 6, b3 6, c1 6, c2 5, c9 3', [['a1', 2], ['a2', 3], ['a3', 5], ['a4', 4], ['a6', 3], ['b1', 6], ['b3', 6], ['c1', 6], ['c2', 5], ['c9', 3]].every(([k, n]) => D['m10c3-' + k].parts.length === n));
t('Ch 4 known answers: Ex 4.1 yes/no, 4.2 roots and word problems, 4.3 formula roots, 4.4 nature of roots and k values',
  (S.doc('m10c4-a1').match(/উত্তৰ: ই এটা দ্বিঘাত সমীকৰণ/g) || []).length === 5 && (S.doc('m10c4-a1').match(/ই দ্বিঘাত সমীকৰণ নহয়/g) || []).length === 3 && S.doc('m10c4-a2').includes('x² – 8x – 1280 = 0') && S.doc('m10c4-a3').includes('p = 2')
  && S.doc('m10c4-b2').includes('36 টা আৰু আনজনৰ 9 টা') && S.doc('m10c4-b2').includes('25 টা বা 30 টা') && S.doc('m10c4-b3').includes('13 আৰু 14') && S.doc('m10c4-b5').includes('5 চে.মি. আৰু 12 চে.মি.') && S.doc('m10c4-b6').includes('প্ৰতিটোৰ খৰচ ₹15') && S.doc('m10c4-b7').includes('(c) 1') && S.doc('m10c4-b8').includes('স্তৰ 2 ত প্ৰথমে ভুল') && S.doc('m10c4-b10').includes('k = –1') && S.doc('m10c4-b11').includes('x = 4 মিটাৰ') && S.doc('m10c4-b11').includes('₹12,000')
  && S.doc('m10c4-c1').includes('= 3 বা x =') && S.doc('m10c4-c2').includes('2x² – 19x + 42 = 0') && S.doc('m10c4-c4').includes('7 বছৰ') && S.doc('m10c4-c5').includes('গণিত 13, ইংৰাজী 17') && S.doc('m10c4-c6').includes('90 মিটাৰ আৰু 120 মিটাৰ') && S.doc('m10c4-c7').includes('18 আৰু 12') && S.doc('m10c4-c8').includes('= –4')
  && S.doc('m10c4-d1').includes('D &lt; 0') && S.doc('m10c4-d2').includes('k = 14') && S.doc('m10c4-d2').includes('k = 6') && S.doc('m10c4-d3').includes('প্ৰস্থ 20 মিটাৰ আৰু দীঘ 40 মিটাৰ') && S.doc('m10c4-d4').includes('সম্ভৱ নহয়') && S.doc('m10c4-d5').includes('20 মিটাৰ') && S.doc('m10c4-d6').includes('(c)') && S.doc('m10c4-d7').includes('(b) P → (iii), Q → (iv), R → (ii), S → (i)') && S.doc('m10c4-d8').includes('শুদ্ধ ব্যাখ্যা'));
t('Ch 4 parts: a1 8, a2 4, a4 4, b1 10, b2 2, b11 3, c1 10, c3 6, d1 8, d2 6', [['a1', 8], ['a2', 4], ['a4', 4], ['b1', 10], ['b2', 2], ['b11', 3], ['c1', 10], ['c3', 6], ['d1', 8], ['d2', 6]].every(([k, n]) => D['m10c4-' + k].parts.length === n));
t('Ch 5 known answers: Ex 5.1 AP or not, 5.2 terms, 5.3 sums, 5.4 and extra practice',
  S.doc('m10c5-a1').includes('ই এটা সমান্তৰ প্ৰগতি') && (S.doc('m10c5-a1').match(/ই সমান্তৰ প্ৰগতি নহয়/g) || []).length === 2 && S.doc('m10c5-a4').includes('d = 24 ; পৰৱৰ্তী পদ: 97, 121, 145') && S.doc('m10c5-a4').includes('√50, √72, √98')
  && S.doc('m10c5-b1').includes('aₙ = 28') && S.doc('m10c5-b2').includes('(c) –77') && S.doc('m10c5-b2').includes('(b) 22') && S.doc('m10c5-b4').includes('16 তম পদ') && S.doc('m10c5-b5').includes('34 টা পদ') && S.doc('m10c5-b5').includes('27 টা পদ') && S.doc('m10c5-b6').includes('কোনো পদ নহয়')
  && S.doc('m10c5-b7').includes('= 178') && S.doc('m10c5-b20').includes('= 64') && S.doc('m10c5-b8').includes('5 ম পদ শূন্য') && S.doc('m10c5-b9').includes('d = 1') && S.doc('m10c5-b10').includes('65 তম পদ') && S.doc('m10c5-b12').includes('128') && S.doc('m10c5-b13').includes('60 টা') && S.doc('m10c5-b14').includes('n = 13') && S.doc('m10c5-b16').includes('= 158') && S.doc('m10c5-b17').includes('–13, –8, –3') && S.doc('m10c5-b18').includes('2005') && S.doc('m10c5-b19').includes('n = 10')
  && S.doc('m10c5-c1').includes('উত্তৰ: 245') && S.doc('m10c5-c1').includes('উত্তৰ: 5505') && S.doc('m10c5-c2').includes('–8930') && S.doc('m10c5-c3').includes('S₁₃ = 273') && S.doc('m10c5-c4').includes('12 টা পদ') && S.doc('m10c5-c6').includes('6973') && S.doc('m10c5-c8').includes('5610') && S.doc('m10c5-c9').includes('Sₙ = n²') && S.doc('m10c5-c10').includes('S₁₅ = 525') && S.doc('m10c5-c10').includes('S₁₅ = –465') && S.doc('m10c5-c11').includes('aₙ = 5 – 2n') && S.doc('m10c5-c12').includes('4920') && S.doc('m10c5-c13').includes('960') && S.doc('m10c5-c14').includes('625') && S.doc('m10c5-c15').includes('₹27750') && S.doc('m10c5-c16').includes('₹160') && S.doc('m10c5-c17').includes('234') && S.doc('m10c5-c18').includes('143') && S.doc('m10c5-c19').includes('16 শাৰীত') && S.doc('m10c5-c20').includes('370')
  && S.doc('m10c5-d1').includes('32 তম পদ') && S.doc('m10c5-d2').includes('76 অথবা 20') && S.doc('m10c5-d3').includes('385') && S.doc('m10c5-d4').includes('x = 35') && S.doc('m10c5-d5').includes('750') && S.doc('m10c5-e1').includes('(b) 81') && S.doc('m10c5-e2').includes('(d) 210') && S.doc('m10c5-e3').includes('(b) 3') && S.doc('m10c5-e4').includes('(b) 6') && S.doc('m10c5-e5').includes('(a)') && S.doc('m10c5-e6').includes('= 79'));
t('Ch 5 parts: a1 4, a2 5, a3 4, a4 15, b1 5, b3 5, c1 4, c2 3, c3 10, c10 2', [['a1', 4], ['a2', 5], ['a3', 4], ['a4', 15], ['b1', 5], ['b3', 5], ['c1', 4], ['c2', 3], ['c3', 10], ['c10', 2]].every(([k, n]) => D['m10c5-' + k].parts.length === n));
t('Ch 6 known answers: BPT numericals, similarity, areas, Pythagoras word problems, extra practice',
  S.doc('m10c6-a1').includes('সকলো সমবাহু ত্ৰিভুজ সদৃশ') && S.doc('m10c6-b1').includes('EC = 2 ছে.মি.') && S.doc('m10c6-b1').includes('AD = 2.4 ছে.মি.') && (S.doc('m10c6-b2').match(/EF ∥ QR \(BPT/g) || []).length === 2 && S.doc('m10c6-b2').includes('EF ∥ QR নহয়')
  && S.doc('m10c6-c2').includes('∠DOC = 55°, ∠DCO = 55°, ∠OAB = 55°') && S.doc('m10c6-c15').includes('42 মিটাৰ')
  && S.doc('m10c6-d1').includes('BC = 11.2 ছে.মি.') && S.doc('m10c6-d2').includes('4 : 1') && S.doc('m10c6-d5').includes('1 : 4') && S.doc('m10c6-d8').includes('(c) 4 : 1') && S.doc('m10c6-d9').includes('(d) 16 : 81')
  && S.doc('m10c6-e1').includes('অতিভুজ = 25 ছে.মি.') && S.doc('m10c6-e1').includes('অতিভুজ = 13 ছে.মি.') && (S.doc('m10c6-e1').match(/সমকোণী ত্ৰিভুজ নহয়/g) || []).length === 2 && S.doc('m10c6-e6').includes('a√3') && S.doc('m10c6-e9').includes('6 মিটাৰ') && S.doc('m10c6-e10').includes('6√7') && S.doc('m10c6-e11').includes('300√61') && S.doc('m10c6-e12').includes('13 মিটাৰ') && S.doc('m10c6-e17').includes('(c) 90°')
  && S.doc('m10c6-f2').includes('BD ⊥ AC') && S.doc('m10c6-f10').includes('3 মিটাৰ') && S.doc('m10c6-f10').includes('2.79 মিটাৰ')
  && S.doc('m10c6-x1').includes('(d) 9 : 25') && S.doc('m10c6-x2').includes('(b) 4.5 ছে.মি.') && S.doc('m10c6-x3').includes('(b) 7.2 ছে.মি.') && S.doc('m10c6-x4').includes('(c) 9 মিটাৰ') && S.doc('m10c6-x5').includes('(a)') && S.doc('m10c6-x6').includes('30 ছে.মি.'));
t('Ch 6 proofs state what is given and what to prove, and end with (প্ৰমাণিত): b3-b10, c3, c5, c6, c8, c11-c14, c16, d3, d4, e2, e4, e5, e7, f1, f3, f4, f6, f9',
  ['b3', 'b4', 'b5', 'b6', 'b7', 'b8', 'b9', 'b10', 'c3', 'c5', 'c6', 'c8', 'c11', 'c12', 'c13', 'c14', 'c16', 'd3', 'd4', 'e2', 'e4', 'e5', 'e7', 'f1', 'f3', 'f4', 'f6', 'f9'].every(k => { const h = S.doc('m10c6-' + k); return h.includes('দিয়া আছে') && h.includes('প্ৰমাণ কৰিব লাগে') && h.includes('প্ৰমাণিত'); }));
t('Ch 6 parts: a1 4, b1 2, b2 3, c7 4, c9 2, c10 3, e1 4, e3 3, e8 2, f2 2, f5 3, f7 2, f8 2', [['a1', 4], ['a2', 2], ['b1', 2], ['b2', 3], ['c7', 4], ['c9', 2], ['c10', 3], ['e1', 4], ['e3', 3], ['e8', 2], ['f2', 2], ['f5', 3], ['f7', 2], ['f8', 2]].every(([k, n]) => D['m10c6-' + k].parts.length === n));
t('Ch 7 known answers: distances, quadrilaterals, section formula, areas, Ex 7.4 and extra practice',
  S.doc('m10c7-a1').includes('2√2 একক') && S.doc('m10c7-a1').includes('4√2 একক') && S.doc('m10c7-a2').includes('39') && S.doc('m10c7-a3').includes('সমৰেখীয় নহয়') && S.doc('m10c7-a4').includes('সমদ্বিবাহু') && S.doc('m10c7-a5').includes('চম্পাই শুদ্ধ কৈছে') && S.doc('m10c7-a6').includes('বৰ্গ') && S.doc('m10c7-a6').includes('কোনো চতুৰ্ভুজ গঠন নকৰে') && S.doc('m10c7-a6').includes('সামান্তৰিক')
  && S.doc('m10c7-a7').includes('(–7, 0)') && S.doc('m10c7-a8').includes('y = 3 বা y = –9') && S.doc('m10c7-a9').includes('x = 4 বা x = –4') && S.doc('m10c7-a10').includes('3x + y = 5')
  && S.doc('m10c7-b1').includes('(1, 3)') && S.doc('m10c7-b3').includes('√61') && S.doc('m10c7-b3').includes('(5, 22.5)') && S.doc('m10c7-b4').includes('2 : 7') && S.doc('m10c7-b5').includes('1 : 1') && S.doc('m10c7-b6').includes('x = 6, y = 3') && S.doc('m10c7-b7').includes('(3, –10)') && S.doc('m10c7-b10').includes('24 বৰ্গ একক')
  && S.doc('m10c7-c1').includes('(i)') && S.doc('m10c7-c1').includes('32 বৰ্গ একক') && S.doc('m10c7-c2').includes('k = 4') && S.doc('m10c7-c2').includes('k = 3') && S.doc('m10c7-c3').includes('1 : 4') && S.doc('m10c7-c4').includes('28 বৰ্গ একক') && S.doc('m10c7-c5').includes('সমান কালিৰ')
  && S.doc('m10c7-d1').includes('2 : 9') && S.doc('m10c7-d2').includes('x + 3y = 7') && S.doc('m10c7-d3').includes('(3, –2)') && S.doc('m10c7-d4').includes('(1, 4) আৰু (1, 0)') && S.doc('m10c7-d6').includes('1 : 16') && S.doc('m10c7-d7').includes('কেন্দ্ৰবিন্দু') && S.doc('m10c7-d8').includes('ৰম্বাছ')
  && S.doc('m10c7-x1').includes('(c) 5') && S.doc('m10c7-x2').includes('(b) (3, 2)') && S.doc('m10c7-x3').includes('(a) 1 : 2') && S.doc('m10c7-x4').includes('(b) √2 a') && S.doc('m10c7-x5').includes('(a)') && S.doc('m10c7-x6').includes('(0, 9)'));
t('Ch 7 parts: a1 3, a6 3, c1 2, c2 2, d7 5', [['a1', 3], ['a6', 3], ['c1', 2], ['c2', 2], ['d7', 5]].every(([k, n]) => D['m10c7-' + k].parts.length === n));
const plain = h => h.replace(/<[^>]+>/g, '|');
t('fractions inside fractions render (nested {{ }}), and simple ones are unchanged', plain(S._rich('{{1 – {{9|16}}|1 + {{9|16}}}}')) === '||1 – ||9||16||||1 + ||9||16||||' && S._rich('{{3|4}}') === S._rich('{{3|4}}') && (S._rich('{{3|4}}').match(/<span/g) || []).length === 3 && (S._rich('{{1 – {{9|16}}|1 + {{9|16}}}}').match(/<span/g) || []).length === 9 && !/\{\{|\}\}/.test(S._rich('x = {{–b ± √(b² – 4ac)|2a}} और {{1|{{2|3}}}}')));
t('Ch 8 known answers: ratios, special angles, complementary angles, identities, extra practice',
  S.doc('m10c8-a1').includes('sin A = {{') === false && S.doc('m10c8-a1').includes('25 ছে.মি.') && S.doc('m10c8-a2').includes('tan P – cot R = 0') && S.doc('m10c8-a3').includes('√7') && S.doc('m10c8-a4').includes('17') && S.doc('m10c8-a5').includes('cosec θ') && S.doc('m10c8-a6').includes('RHS') && S.doc('m10c8-a7').includes('49') && S.doc('m10c8-a8').includes('শুদ্ধ') && S.doc('m10c8-a9').includes('(i) 1 ; (ii) 0') && S.doc('m10c8-a10').includes('tan P = ') && (S.doc('m10c8-a11').match(/উত্তৰ: ভুল/g) || []).length === 4 && S.doc('m10c8-a11').includes('উত্তৰ: শুদ্ধ')
  && S.doc('m10c8-b1').includes('67') && S.doc('m10c8-b1').includes('43 – 24√3') && S.doc('m10c8-b1').includes('3√2 – √6') && S.doc('m10c8-b2').includes('(a) sin 60°') && S.doc('m10c8-b2').includes('(d) 0') && S.doc('m10c8-b2').includes('(a) 0°') && S.doc('m10c8-b2').includes('(c) tan 60°') && S.doc('m10c8-b3').includes('A = 45° আৰু B = 15°') && S.doc('m10c8-b4').includes('উত্তৰ: ভুল') && S.doc('m10c8-b4').includes('উত্তৰ: শুদ্ধ')
  && S.doc('m10c8-c3').includes('A = 36°') && S.doc('m10c8-c5').includes('A = 22°') && S.doc('m10c8-c7').includes('cos 23° + sin 15°') && S.doc('m10c8-c4').includes('A + B = 90°') && S.doc('m10c8-c6').includes('প্ৰমাণিত')
  && S.doc('m10c8-d3').includes('(b) 9') && S.doc('m10c8-d3').includes('(c) 2') && S.doc('m10c8-d3').includes('(d) cos A') && S.doc('m10c8-d3').includes('(d) tan² A') && S.doc('m10c8-d4').includes('সোঁপক্ষ')
  && S.doc('m10c8-x1').includes('(b)') && S.doc('m10c8-x2').includes('(c) 1') && S.doc('m10c8-x3').includes('(b) 1') && S.doc('m10c8-x4').includes('(b) 1') && S.doc('m10c8-x5').includes('(a)') && S.doc('m10c8-x6').includes('{{') === false && S.doc('m10c8-x6').includes('7'));
t('Ch 8 identity proofs (Ex 8.4 Q4) have 10 parts, each ending in "বাওঁপক্ষ = সোঁপক্ষ" or equal results', D['m10c8-d4'].parts.length === 10 && D['m10c8-d4'].parts.every(p => p.blocks.some(b => b.t === 'ans')));
t('Ch 8 parts: a1 none (blocks), a7 2, a11 5, b1 5, b2 4, b4 5, c1 4, c2 2, d3 4', !D['m10c8-a1'].parts && [['a7', 2], ['a11', 5], ['b1', 5], ['b2', 4], ['b4', 5], ['c1', 4], ['c2', 2], ['d3', 4]].every(([k, n]) => D['m10c8-' + k].parts.length === n));
t('Ch 9 known answers: heights and distances (Ex 9.1 Q1-Q16) and extra practice',
  S.doc('m10c9-a1').includes('10 মিটাৰ') && S.doc('m10c9-a2').includes('8√3 মিটাৰ') && S.doc('m10c9-a2').includes('13.86') && S.doc('m10c9-a3').includes('3 মিটাৰ') && S.doc('m10c9-a3').includes('2√3') && S.doc('m10c9-a4').includes('10√3') && S.doc('m10c9-a5').includes('40√3') && S.doc('m10c9-a6').includes('19√3') && S.doc('m10c9-a6').includes('32.91')
  && S.doc('m10c9-a7').includes('20(√3 – 1)') && S.doc('m10c9-a7').includes('14.64') && S.doc('m10c9-a8').includes('0.8(√3 + 1)') && S.doc('m10c9-a8').includes('2.19') && S.doc('m10c9-a9').includes('16.67') && S.doc('m10c9-a10').includes('20√3') && S.doc('m10c9-a10').includes('20 মিটাৰ আৰু 60 মিটাৰ')
  && S.doc('m10c9-a11').includes('10√3') && S.doc('m10c9-a11').includes('প্ৰস্থ 10 মিটাৰ') && S.doc('m10c9-a12').includes('7(√3 + 1)') && S.doc('m10c9-a12').includes('19.12') && S.doc('m10c9-a13').includes('75(√3 – 1)') && S.doc('m10c9-a13').includes('54.9') && S.doc('m10c9-a14').includes('58√3') && S.doc('m10c9-a14').includes('100.46') && S.doc('m10c9-a15').includes('আৰু 3 ছেকেণ্ড') && S.doc('m10c9-a16').includes('প্ৰমাণিত')
  && S.doc('m10c9-x1').includes('(a) 30°') && S.doc('m10c9-x2').includes('(b) 5√3 মিটাৰ') && S.doc('m10c9-x3').includes('(c) 50 মিটাৰ') && S.doc('m10c9-x4').includes('(c) 100√3 মিটাৰ') && S.doc('m10c9-x5').includes('(a)') && S.doc('m10c9-x6').includes('4√3'));
t('Ch 9 parts: only a3 has parts (2); the rest are single worked answers each ending in an answer box', D['m10c9-a3'].parts.length === 2 && ids.filter(i => i.startsWith('m10c9-') && i !== 'm10c9-a3').every(i => !D[i].parts && D[i].blocks.some(b => b.t === 'ans')));
t('Ch 10 known answers: tangent lengths and angles, constructions, proofs, extra practice',
  S.doc('m10c10-a1').includes('অসীম সংখ্যক') && S.doc('m10c10-a2').includes('উত্তৰ: ছেদক') && S.doc('m10c10-a2').includes('উত্তৰ: স্পৰ্শবিন্দু') && S.doc('m10c10-a3').includes('(d) √119') && S.doc('m10c10-a4').includes('ছেদক') && S.doc('m10c10-b1').includes('(a) 7 ছে.মি.') && S.doc('m10c10-b2').includes('(b) 70°') && S.doc('m10c10-b3').includes('(a) 50°')
  && S.doc('m10c10-b6').includes('3 ছে.মি.') && S.doc('m10c10-b7').includes('8 ছে.মি.') && S.doc('m10c10-b12').includes('AB = 15 ছে.মি. আৰু AC = 13 ছে.মি.')
  && S.doc('m10c10-x1').includes('(b) 15 ছে.মি.') && S.doc('m10c10-x2').includes('(d) 90°') && S.doc('m10c10-x3').includes('(c) 60°') && S.doc('m10c10-x4').includes('(b) 30 ছে.মি.') && S.doc('m10c10-x5').includes('(a)') && S.doc('m10c10-x6').includes('110°'));
t('Ch 10 proofs state what is given and what to prove, and end with (প্ৰমাণিত): b4, b5, b8, b9, b10, b11, b13', ['b4', 'b5', 'b8', 'b9', 'b10', 'b11', 'b13'].every(k => { const h = S.doc('m10c10-' + k); return h.includes('দিয়া আছে') && h.includes('প্ৰমাণ কৰিব লাগে') && h.includes('প্ৰমাণিত'); }));
t('Ch 10 parts: only a2 has parts (4)', D['m10c10-a2'].parts.length === 4 && ids.filter(i => i.startsWith('m10c10-') && i !== 'm10c10-a2').every(i => !D[i].parts));
t('Ch 11 known answers: sectors, segments, combined figures, extra practice',
  S.doc('m10c11-a1').includes('132|7') === false && S.doc('m10c11-a1').includes('বৰ্গ ছে.মি. (= 18') && S.doc('m10c11-a2').includes('9.625') && S.doc('m10c11-a3').includes('51.33') && S.doc('m10c11-a4').includes('28.5 বৰ্গ ছে.মি.') && S.doc('m10c11-a4').includes('235.5 বৰ্গ ছে.মি.')
  && S.doc('m10c11-a5').includes('উত্তৰ: 22 ছে.মি.') && S.doc('m10c11-a5').includes('উত্তৰ: 231 বৰ্গ ছে.মি.') && S.doc('m10c11-a5').includes('40.04') && S.doc('m10c11-a6').includes('20.4375') && S.doc('m10c11-a6').includes('686.0625') && S.doc('m10c11-a7').includes('88.44')
  && S.doc('m10c11-a8').includes('19.625') && S.doc('m10c11-a8').includes('58.875') && S.doc('m10c11-a9').includes('285 মিঃমিঃ') && S.doc('m10c11-a9').includes('96.25') && S.doc('m10c11-a10').includes('795.54') && S.doc('m10c11-a11').includes('1254.96') && S.doc('m10c11-a12').includes('189.97') && S.doc('m10c11-a13').includes('₹162.68') && S.doc('m10c11-a14').includes('(d)')
  && S.doc('m10c11-b1').includes('161.54') && S.doc('m10c11-b2').includes('51.33') && S.doc('m10c11-b3').includes('42 বৰ্গ ছে.মি.') && S.doc('m10c11-b5').includes('9.71') && S.doc('m10c11-b6').includes('1889.65') && S.doc('m10c11-b7').includes('42 বৰ্গ ছে.মি.') && S.doc('m10c11-b8').includes('400.57') && S.doc('m10c11-b8').includes('4320 বৰ্গ মিটাৰ')
  && S.doc('m10c11-b10').includes('1620.5') && S.doc('m10c11-b11').includes('378') && S.doc('m10c11-b12').includes('9.625') && S.doc('m10c11-b12').includes('6.125') && S.doc('m10c11-b13').includes('228') && S.doc('m10c11-b14').includes('102.67') && S.doc('m10c11-b15').includes('98 বৰ্গ ছে.মি.')
  && S.doc('m10c11-x1').includes('(c) 44') && S.doc('m10c11-x2').includes('(b) 154') && S.doc('m10c11-x3').includes('(b) 77') && S.doc('m10c11-x4').includes('(b) 2 একক') && S.doc('m10c11-x5').includes('(a)') && S.doc('m10c11-x6').includes('12.57'));
t('Ch 11 parts: a4 2, a5 3, a8 2, a9 2, b8 2, b12 2; the others are single worked answers ending in an answer box', [['a4', 2], ['a5', 3], ['a8', 2], ['a9', 2], ['b8', 2], ['b12', 2]].every(([k, n]) => D['m10c11-' + k].parts.length === n) && ids.filter(i => i.startsWith('m10c11-') && !['a4', 'a5', 'a8', 'a9', 'b8', 'b12'].includes(i.slice(7))).every(i => !D[i].parts && D[i].blocks.some(b => b.t === 'ans')));
t('Ch 12 known answers: surface areas, volumes of combined solids, melting and recasting, flow problems, extra practice',
  S.doc('m10c12-a1').includes('160 বৰ্গ ছে.মি.') && S.doc('m10c12-a2').includes('572 বৰ্গ ছে.মি.') && S.doc('m10c12-a3').includes('214.5 বৰ্গ ছে.মি.') && S.doc('m10c12-a4').includes('332.5 বৰ্গ ছে.মি.') && S.doc('m10c12-a5').includes('(24 + π)') && S.doc('m10c12-a6').includes('220 বৰ্গ মিঃমিঃ') && S.doc('m10c12-a7').includes('₹22000') && S.doc('m10c12-a8').includes('17.6') && S.doc('m10c12-a9').includes('374 বৰ্গ ছে.মি.')
  && S.doc('m10c12-b1').includes('π ঘন ছে.মি.') && S.doc('m10c12-b2').includes('66 ঘন ছে.মি.') && S.doc('m10c12-b3').includes('338') && S.doc('m10c12-b4').includes('523.53') && S.doc('m10c12-b5').includes('100 টা সীহৰ গুলী') && S.doc('m10c12-b6').includes('892.26') && S.doc('m10c12-b7').includes('1.131') && S.doc('m10c12-b8').includes('346.51') && S.doc('m10c12-b8').includes('শুদ্ধ নহয়')
  && S.doc('m10c12-c1').includes('2.744 ছে.মি.') && S.doc('m10c12-c2').includes('12 ছে.মি.') && S.doc('m10c12-c3').includes('2.5 মিটাৰ') && S.doc('m10c12-c4').includes('1.125 মিটাৰ') && S.doc('m10c12-c5').includes('10 টা শংকু') && S.doc('m10c12-c6').includes('400 টা') && S.doc('m10c12-c7').includes('36 ছে.মি.') && S.doc('m10c12-c7').includes('12√13') && S.doc('m10c12-c8').includes('56.25 হেক্টৰ') && S.doc('m10c12-c9').includes('1 ঘণ্টা 40 মিনিট')
  && S.doc('m10c12-x1').includes('(b) 36π') && S.doc('m10c12-x2').includes('(b) 550') && S.doc('m10c12-x3').includes('(b) 462') && S.doc('m10c12-x4').includes('(c) 3 : 1') && S.doc('m10c12-x5').includes('(a)') && S.doc('m10c12-x6').includes('102.86'));
t('Ch 12 are all single worked answers ending in an answer box (no parts)', ids.filter(i => i.startsWith('m10c12-')).every(i => !D[i].parts && D[i].blocks.some(b => b.t === 'ans')));
const tblH = S.doc('m10c13-a2');
t('table blocks render as real tables (header cells, data cells, bold total row) and escape their text', (tblH.match(/<table style="border-collapse:collapse;margin:0 auto">/g) || []).length === 1 && (tblH.match(/<th /g) || []).length === 5 && tblH.includes('<b>Σfᵢ = 50</b>') && tblH.includes('overflow-x:auto') && /<td [^>]*>12<\/td>/.test(tblH));
t('a table cell never shows raw markup, and cells with fractions render', ids.filter(i => i.startsWith('m10c13-')).every(i => !/<td[^>]*>[^<]*(\{\{|\}\}|\*\*)/.test(S.doc(i))) && S.doc('m10c13-a2').includes('<th style="border:1px solid #b8c4bd;background:#eef3f0;padding:4px 10px;text-align:center;font-weight:600">uᵢ = <span'));
t('Ch 13 known answers: mean (direct / assumed / step-deviation), mode, median, ogive tables, extra practice',
  S.doc('m10c13-a1').includes('8.1') && S.doc('m10c13-a2').includes('₹545.2') && S.doc('m10c13-a3').includes('f = 20') && S.doc('m10c13-a4').includes('75.9') && S.doc('m10c13-a5').includes('57.19') && S.doc('m10c13-a6').includes('₹211') && S.doc('m10c13-a7').includes('0.099 ppm') && S.doc('m10c13-a8').includes('12.48 দিন') && S.doc('m10c13-a9').includes('69.43%')
  && S.doc('m10c13-b1').includes('36.82') && S.doc('m10c13-b2').includes('65.625 ঘণ্টা') && S.doc('m10c13-b3').includes('1847.83') && S.doc('m10c13-b3').includes('₹2662.5') && S.doc('m10c13-b4').includes('30.6') && S.doc('m10c13-b4').includes('29.21') && S.doc('m10c13-b5').includes('4608.7') && S.doc('m10c13-b6').includes('44.71')
  && S.doc('m10c13-c1').includes('মধ্যক = 137 ইউনিট') && S.doc('m10c13-c1').includes('135.77') && S.doc('m10c13-c1').includes('137.06') && S.doc('m10c13-c2').includes('x = 8 আৰু y = 7') && S.doc('m10c13-c3').includes('35.76 বছৰ') && S.doc('m10c13-c4').includes('146.75 মিঃমিঃ') && S.doc('m10c13-c5').includes('3406.98') && S.doc('m10c13-c6').includes('8.05') && S.doc('m10c13-c6').includes('8.32') && S.doc('m10c13-c6').includes('7.88') && S.doc('m10c13-c7').includes('56.67 কেজি')
  && S.doc('m10c13-o1').includes('0, 12, 26, 34, 40, 50') && S.doc('m10c13-o2').includes('46.5 কেজি') && S.doc('m10c13-o3').includes('100, 98, 90, 78, 54, 16, 0')
  && S.doc('m10c13-x1').includes('(b) 25') && S.doc('m10c13-x2').includes('(a) 7') && S.doc('m10c13-x3').includes('(c) 20 – 30') && S.doc('m10c13-x4').includes('(c) 25') && S.doc('m10c13-x5').includes('(a)') && S.doc('m10c13-x6').includes('গড় = 18'));
t('Ch 13 every solution is a single worked answer ending in an answer box and 23 of them carry a table (the mode-only ones and the multiple-choice ones do not)', ids.filter(i => i.startsWith('m10c13-')).every(i => !D[i].parts && D[i].blocks.some(b => b.t === 'ans')) && ids.filter(i => i.startsWith('m10c13-') && D[i].blocks.some(b => b.t === 'table')).length === 23);
t('Ch 14 known answers: complementary events, equally likely outcomes, balls/coins/cards/dice, geometric probability, extra practice',
  S.doc('m10c14-a1').includes('অসম্ভৱ ঘটনা') && S.doc('m10c14-a1').includes('নিশ্চিত ঘটনা') && S.doc('m10c14-a2').includes('(iii) আৰু (iv) ৰ ফলাফল সমসম্ভাৱ্য') && S.doc('m10c14-a3').includes('ন্যায্য') && S.doc('m10c14-a4').includes('(b) –1.5') && S.doc('m10c14-a5').includes('0.95') && S.doc('m10c14-a7').includes('0.008')
  && S.doc('m10c14-a8').includes('ৰঙা নহয়') && S.doc('m10c14-a9').includes('সেউজীয়া নহয়') && S.doc('m10c14-a10').includes('180') && S.doc('m10c14-a11').includes('13') && S.doc('m10c14-a14').includes('52') && S.doc('m10c14-a15').includes('P = 0') && S.doc('m10c14-a16').includes('132') && S.doc('m10c14-a17').includes('15') && S.doc('m10c14-a18').includes('81') && S.doc('m10c14-a18').includes('পূৰ্ণবৰ্গ')
  && S.doc('m10c14-a20').includes('π') && S.doc('m10c14-a21').includes('124') && S.doc('m10c14-a22').includes('একমত নহওঁ') && S.doc('m10c14-a22').includes('<table') && S.doc('m10c14-a23').includes('HHH') && S.doc('m10c14-a24').includes('25') && S.doc('m10c14-a25').includes('শুদ্ধ নহয়') && S.doc('m10c14-a25').includes('উত্তৰ: শুদ্ধ')
  && S.doc('m10c14-x1').includes('(c) 1') && S.doc('m10c14-x2').includes('(b)') && S.doc('m10c14-x3').includes('(b)') && S.doc('m10c14-x4').includes('(c) 0.65') && S.doc('m10c14-x5').includes('(a)') && S.doc('m10c14-x6').includes('3'));
t('Ch 14 parts: a1 5, a2 4, a6 2, a8 2, a9 3, a10 2, a12 4, a13 3, a14 6, a15 2, a17 2, a18 3, a19 2, a21 2, a22 2, a24 2, a25 2', [['a1', 5], ['a2', 4], ['a6', 2], ['a8', 2], ['a9', 3], ['a10', 2], ['a12', 4], ['a13', 3], ['a14', 6], ['a15', 2], ['a17', 2], ['a18', 3], ['a19', 2], ['a21', 2], ['a22', 2], ['a24', 2], ['a25', 2]].every(([k, n]) => D['m10c14-' + k].parts.length === n));
t('Ch 14 every part ends in an answer box, and the others are single worked answers ending in an answer box', ids.filter(i => i.startsWith('m10c14-')).every(i => D[i].parts ? D[i].parts.every(pp => pp.blocks.some(b => b.t === 'ans')) : D[i].blocks.some(b => b.t === 'ans')));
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
const escT = x => x.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
t('every solution page builds and shows its question text', ids.every(id => S.doc(id).includes('<main>') && S.doc(id).includes(escT(D[id].q.slice(0, 10)))));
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
t('service worker caches both files and the shell version was bumped', sw.includes("'/solutions-data.js'") && sw.includes("'/solutions.js'") && /orbit-shell-v18[7-9]|orbit-shell-v[12][9]\d|orbit-shell-v2\d\d/.test(sw));
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
let syntaxOk = true; try { scripts.forEach(s => new vm.Script(s)); } catch (e) { syntaxOk = false; console.log(e.message); }
t('inline scripts of index.html still parse', syntaxOk && scripts.length > 0);

// ---- the index and the chapter files agree, and stay small ----
t('index lists exactly the ids that the chapter files define, chapter by chapter, with no id in two files', CHAPTERS.every(c => { const inFile = Object.keys(D).filter(i => i.split('-')[0] === c); return JSON.stringify(inFile) === JSON.stringify(win.SOLN_INDEX[c]); }) && Object.values(win.SOLN_INDEX).reduce((n, l) => n + l.length, 0) === allIds.length && new Set(Object.values(win.SOLN_INDEX).flat()).size === allIds.length);
t('there is one file per chapter in the index and none extra in public/solutions/', JSON.stringify(fs.readdirSync(path.join(ROOT, 'public/solutions')).filter(f => /\.js$/.test(f)).map(f => f.replace(/\.js$/, '')).sort()) === JSON.stringify(CHAPTERS.slice().sort()));
t('the index is small (it is loaded at app start) and no chapter file is huge (the drawn figures are inline SVG inside the chapter files)', fs.statSync(path.join(ROOT, 'public/solutions-data.js')).size < 20000 && CHAPTERS.every(c => fs.statSync(path.join(ROOT, 'public/solutions/' + c + '.js')).size < 200000), CHAPTERS.map(c => c + ':' + fs.statSync(path.join(ROOT, 'public/solutions/' + c + '.js')).size).join(' '));
t('every chapter file only adds to window.SOLN_DATA (no globals, no innerHTML) and has no ids of other chapters', CHAPTERS.every(c => { const src = read('public/solutions/' + c + '.js'); return /^\/\/[^\n]*\n\/\/[^\n]*\nwindow\.SOLN_DATA = window\.SOLN_DATA \|\| \{\};\nObject\.assign\(window\.SOLN_DATA, \{/.test(src) && !/innerHTML/.test(src); }));
t('service worker keeps chapter files for offline use and the shell version was bumped again', /solutions\\\/\[A-Za-z0-9\]\+/.test(sw) && sw.includes("'/solutions-data.js'") && parseInt((sw.match(/orbit-shell-v(\d+)/) || [])[1], 10) >= 189);

// ---- lazy loading: a fresh page has only the index + solutions.js, like the app at start ----
const fresh = () => {
  const net = { ok: true, requested: [] };
  const d = { body: mk('body'), head: mk('head'), createElement: mk, createElementNS: (ns, tag) => mk(tag), getElementById: () => null, listeners: {}, addEventListener(e, f) { (this.listeners[e] = this.listeners[e] || []).push(f); } };
  const w = { document: d };
  const cx = vm.createContext({ window: w, globalThis: w, setTimeout: () => 0, clearTimeout: () => {} });
  d.head.appendChild = function (c) {   // pretend network: a <script src="/solutions/xxx.js"> runs that file (or fails) a moment later
    c.parentNode = this; this.children.push(c);
    if (c.tag === 'script') {
      net.requested.push(c.src);
      Promise.resolve().then(() => { if (net.ok) { vm.runInContext(read('public' + c.src), cx); c.onload(); } else c.onerror(); });
    }
    return c;
  };
  vm.runInContext(read('public/solutions-data.js'), cx);
  vm.runInContext(read('public/solutions.js'), cx);
  return { net, d, w, S: w.SOLN };
};
const tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve(); };
(async () => {
  const A = fresh();
  t('fresh page: the index alone says which ids have a Solution, and no answers are loaded yet', A.S.has('m10c6-f2') && A.S.has('m10c14-x6') && !A.S.has('m10c6-zz') && !A.S.has('m10c3-a9') && !A.w.SOLN_DATA && A.S.loaded('m10c6-f2') === false);
  const b1 = A.S.btn('m10c6-f2'), b2 = A.S.btn('m10c6-f5');
  t('showing the button gives the same button and starts ONE download of that chapter only', b1.includes('data-act="soln"') && b1.includes('data-id="m10c6-f2"') && b2.includes('m10c6-f5') && A.net.requested.length === 1 && A.net.requested[0] === '/solutions/m10c6.js' && A.d.head.children.filter(c => c.tag === 'script').length === 1 && A.d.head.children.find(c => c.tag === 'script').async === true);
  t('a question without a Solution gets no button and no download', A.S.btn('m10c3-a9') === '' && A.S.btn('nope') === '' && A.net.requested.length === 1);
  await tick();
  t('after the download only that chapter is in memory (68 answers of Chapter 6)', A.S.loaded('m10c6-f2') && Object.keys(A.w.SOLN_DATA).length === 68 && Object.keys(A.w.SOLN_DATA).every(i => i.startsWith('m10c6-')));
  A.S.toggle('m10c6-f2');
  t('opening a loaded Solution is instant: full-screen layer, no status line, nothing more downloaded', A.S.isOpen('m10c6-f2') && A.d.body.children.length === 1 && A.d.body.children[0].className === 'sl-full' && A.net.requested.length === 1);
  A.S.minimise();

  const B = fresh();
  B.S.toggle('m10c9-a4');
  const note = B.d.body.children.find(c => c.className === 'sl-note');
  t('tapping before the chapter is there shows a plain-text "loading" line and nothing opens yet', !!note && /লোড হৈ আছে/.test(note.textContent) && !B.S.isOpen('m10c9-a4') && B.net.requested.length === 1 && B.net.requested[0] === '/solutions/m10c9.js');
  B.S.toggle('m10c9-a4');
  t('a second tap while loading does not start a second download', B.net.requested.length === 1);
  await tick();
  t('when the chapter arrives the status line goes away and the Solution opens', B.S.isOpen('m10c9-a4') && !B.d.body.children.some(c => c.className === 'sl-note') && B.d.body.children.filter(c => c.className === 'sl-full').length === 1);

  const F = fresh(); F.net.ok = false;
  F.S.toggle('m10c12-a2'); await tick();
  const err = F.d.body.children.find(c => c.className === 'sl-note');
  t('offline / failed download: a clear plain-text message, nothing opens, no crash', !!err && /লোড নহ/.test(err.textContent) && !F.S.isOpen('m10c12-a2') && F.S.loaded('m10c12-a2') === false);
  F.net.ok = true; F.S.toggle('m10c12-a2'); await tick();
  t('after a failed download the next tap tries again and then works', F.net.requested.length === 2 && F.S.isOpen('m10c12-a2'));

  const G = fresh();
  G.S.toggle('../x-1'); G.S.toggle('m10c3-a9'); G.S.toggle('');
  let rejected = 0; for (const bad of ['../x-1', 'm10c3-a9', 'nope']) { try { await G.S.load(bad); } catch (e) { rejected++; } }
  t('ids that are not in the index never trigger a download (no path tricks)', G.net.requested.length === 0 && rejected === 3 && G.d.body.children.length === 0);

  console.log(pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
