// Esperto syllabus packs: every Class 7 subject gets a pack built from the public course data, with no hidden notes or answer keys.
// Run: node tests/esperto-syllabus.test.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/^﻿/, '').replace(/\r\n/g, '\n');
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };

const { buildSyllabus } = require('../esperto-syllabus-core');
const QUIZ = require('../questions'), PUB = require('../questions-public');
const syl = buildSyllabus(PUB.courses, ['7']);
t('syllabus has Class 7 only', Object.keys(syl).join() === '7');
['Math', 'Science', 'Social Science', 'Assamese', 'English', 'Hindi'].forEach(s => t('Class 7 ' + s + ' is in the syllabus', !!syl['7'][s] && syl['7'][s][0].chapters.length > 0));
t('Mathematics of both mediums are merged under Math', syl['7'].Math.length === 2);
t('English Grammar is merged under English', syl['7'].English.some(b => b.course === 'c7-grammar-as'));

const win = {};
vm.runInNewContext('window.ESPERTO_SYLLABUS=' + JSON.stringify(syl) + ';' + read('public/esperto-data.js'), { window: win });
const packs = win.ESPERTO_PACKS;
t('the hand-made Class 3 pack is still first and untouched', packs[0].cls === '3' && packs[0].subject === 'Social Science' && !packs[0].generic);
['Math', 'Science', 'Social Science', 'Assamese', 'English', 'Hindi'].forEach(s => {
  const p = packs.find(x => x.cls === '7' && x.subject === s);
  t('Class 7 ' + s + ' has a pack', !!p && p.generic === true && typeof p.prompt === 'function');
  if (p) t('Class 7 ' + s + ' prompt lists chapter 1', /\n1\. /.test(p.prompt('')) && p.prompt('').includes('TEXTBOOK'));
});

// the question that started this: "what is the first chapter of Class 7 Social Science?"
const ss = packs.find(x => x.cls === '7' && x.subject === 'Social Science').prompt('Rina');
t('Social Science chapter 1 title is in the prompt', ss.includes('ত্ৰয়োদশ শতিকাৰ পৰা ষোড়শ শতিকালৈ অসমত আহোমৰ শাসন'));
t('student name is used', ss.includes('Rina'));

// no hidden context: every `context` string of every Class 7 course must be absent from every Class 7 prompt
const all = packs.filter(x => x.cls === '7').map(x => x.prompt('')).join('\n');
let leaked = 0, checked = 0;
for (const c of QUIZ.courses.filter(c => String(c.class) === '7')) for (const ch of c.chapters) {
  const ctxs = [ch.context].concat((ch.sections || []).map(s => s.questions.map(q => q.context))).flat(2).filter(x => x && x.length > 60);
  for (const x of ctxs) { checked++; if (all.includes(x.slice(0, 60))) leaked++; }
}
t('hidden chapter notes and answer keys are not in any prompt (' + checked + ' checked)', checked > 0 && leaked === 0);
t('a Class 7 prompt stays a sensible size', all.length / 6 < 40000, String(all.length));
t('no pack for classes that have no syllabus yet', !packs.some(x => x.cls === '8'));

// page wiring
const html = read('public/esperto.html'), sw = read('public/sw.js'), bq = read('build-questions.js');
t('page loads the syllabus before the packs', html.indexOf('/esperto-syllabus.js') > 0 && html.indexOf('/esperto-syllabus.js') < html.indexOf('/esperto-data.js'));
t('generic packs get the language rule, hand-made packs do not', /pack\.generic\?langRule:''/.test(html));
t('service worker caches the syllabus file', sw.includes("'/esperto-syllabus.js'"));
t('build-questions writes the syllabus file', bq.includes('esperto-syllabus.js') && bq.includes('buildSyllabus'));

// Class 10 (added with Science chapters 13-16): Esperto learns the Class 10 chapter list and exercise questions too, still without hidden notes
const syl10 = buildSyllabus(PUB.courses, ['7', '10']);
t('build-questions feeds Esperto Class 7 and Class 10', bq.includes("['7', '10']"));
t('Class 10 has Math, Science and Social Science', ['Math', 'Science', 'Social Science'].every(s => !!syl10['10'] && !!syl10['10'][s]));
const sci10 = (syl10['10'].Science || []).find(b => b.course === 'c10-science-as');
t('Class 10 Science (Assamese) lists chapters 13, 14, 15, 16 with exercise questions', !!sci10 && [13, 14, 15, 16].every(n => { const c = sci10.chapters.find(x => x.no === n); return c && c.questions.length > 10; }));
const win10 = {};
vm.runInNewContext('window.ESPERTO_SYLLABUS=' + JSON.stringify(syl10) + ';' + read('public/esperto-data.js'), { window: win10 });
const p10 = win10.ESPERTO_PACKS.find(x => x.cls === '10' && x.subject === 'Science');
t('Class 10 Science has a generic pack that names chapter 13 and chapter 16', !!p10 && p10.generic === true && /\n13\. /.test(p10.prompt('')) && /\n16\. /.test(p10.prompt('')));
const all10 = win10.ESPERTO_PACKS.filter(x => x.cls === '10').map(x => x.prompt('')).join('\n');
let leaked10 = 0, checked10 = 0;
for (const c of QUIZ.courses.filter(c => String(c.class) === '10')) for (const ch of c.chapters) {
  const ctxs = [ch.context].concat((ch.sections || []).map(s => s.questions.map(q => q.context))).flat(2).filter(x => x && x.length > 60);
  for (const x of ctxs) { checked10++; if (all10.includes(x.slice(0, 60))) leaked10++; }
}
t('hidden Class 10 chapter notes and answer keys are not in any Esperto prompt (' + checked10 + ' checked)', checked10 > 0 && leaked10 === 0);
t('a Class 10 prompt stays a sensible size', all10.length / 3 < 40000, String(all10.length));

// Class 10 Science notes (chapters 13-16): added after the chapter list, own words, no answer keys
t('Class 10 Science pack keeps the whole chapter list and adds the chapter 13-16 notes', !!p10 && /\n1\. /.test(p10.prompt('')) && /\n12\. /.test(p10.prompt('')) && p10.prompt('').includes('CHAPTER NOTES (Class 10 Science') && ['Chapter 13, Magnetic Effects', 'Chapter 14, Sources of Energy', 'Chapter 15, Our Environment', 'Chapter 16, Management of Natural Resources'].every(h => p10.prompt('').includes(h)));
t('only the Class 10 Science pack has notes (Class 10 Math does not)', !win10.ESPERTO_PACKS.find(x => x.cls === '10' && x.subject === 'Math').prompt('').includes('CHAPTER NOTES'));
t('Class 10 Science pack stays a sensible size', p10.prompt('').length < 40000, String(p10.prompt('').length));
t('Class 10 Science notes carry no exercise answer key', !/answer key|\(c\) nuclear/i.test(p10.prompt('')));

// First Flight (Class 10 English) is one book for both mediums: Esperto lists it once, under the English subject
t('Class 10 English (First Flight) is under English and listed once', (b => b.filter(x => x.course === 'c10-english').length === 1 && b.find(x => x.course === 'c10-english').chapters.length === 8 && !b.some(x => x.course === 'c10-english-as'))(syl10['10'].English || []));
t('Class 10 English Grammar is under English too, listed once (both mediums are one book)', (b => b.filter(x => x.course === 'c10-grammar').length === 1 && b.find(x => x.course === 'c10-grammar').chapters.length === 10 && !b.some(x => x.course === 'c10-grammar-as'))(syl10['10'].English || []));
t('Esperto has a Class 10 English pack that names First Flight chapter 1', (p => !!p && p.prompt('').includes('A Letter to God'))(win10.ESPERTO_PACKS.find(x => x.cls === '10' && x.subject === 'English')));
console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
