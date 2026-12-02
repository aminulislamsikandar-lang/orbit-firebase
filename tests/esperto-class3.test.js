// Esperto study pack for Class 3 Social Science (Assamese medium): the data it is fed, the prompt it builds, and the page wiring.
// Run: node tests/esperto-class3.test.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/^﻿/, '').replace(/\r\n/g, '\n');
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };

const win = {};
vm.runInNewContext(read('public/esperto-data.js'), { window: win });
const pack = (win.ESPERTO_PACKS || []).find(p => p.cls === '3' && p.subject === 'Social Science');
t('a Class 3 Social Science pack exists', !!pack);

const P = pack.prompt('Nurjahan');
t('pack default name is Nurjahan and it is used in the prompt', pack.defaultName === 'Nurjahan' && P.includes('Nurjahan') && P.includes('নুৰজাহান'));
t('another name is used when given', pack.prompt('Rina').includes('Rina') && !pack.prompt('Rina').includes('called Nurjahan'));
t('welcome text is Assamese and has a place for the name', /নমস্কাৰ \{n\}/.test(pack.welcome) && pack.asName('Nurjahan') === 'নুৰজাহান' && pack.asName('Nurjahan').length > 0);
t('opener tells Esperto to greet in Assamese by name', /Greet Nurjahan in Assamese/.test(pack.opener('Nurjahan')) && /Greet Rina in Assamese/.test(pack.opener('Rina')));

// content: chapter, exercise (Q1 skipped), words
t('chapter title is in the prompt', P.includes('আমাৰ চৌপাশৰ পৰিবেশ'));
t('question 1 is skipped on purpose', /Skip question 1 completely/.test(P) && /Never ask question 1/.test(P) && !/Question 1\./.test(P));
t('questions 2 to 5 are all there', ['Question 2.', 'Question 3.', 'Question 4.', 'Question 5.'].every(q => P.includes(q)));
t('question 2 has the four statements with the right truth values',
  /ক\).*-> সত্য/.test(P) && /খ\).*-> অসত্য/.test(P) && /গ\).*-> সত্য/.test(P) && /ঘ\).*-> সত্য/.test(P));
t('question 5 model answer carries the pit and fertilizer steps', /গাঁত খান্দি/.test(P) && /সাৰ \(fertilizer\)/.test(P) && /শাক-পাচলিৰ খেতি/.test(P));
t('word list has Assamese and English only', /ডাষ্টবিন = dustbin/.test(P) && /বীজাণু = germs/.test(P) && /নৰ্দমা = drain/.test(P));

// behaviour rules the teacher asked for
t('pure Assamese only: Bengali, Hindi, English are not to be spoken, with Assamese pronunciation rules', /ONLY in pure Assamese/.test(P) && /Never speak Bengali, Hindi or English/.test(P) && /Assamese accent/.test(P));
t('when she does not understand it stays in simpler Assamese', /did not understand/.test(P) && /even simpler Assamese/.test(P) && /do not switch to Bengali/.test(P));
t('it catches and corrects mistakes gently and asks her to repeat', /mistake/.test(P) && /never say "wrong" harshly/i.test(P) && /say it back|repeat/.test(P));
t('sound rule: স শ ষ are soft h/kh, with the teacher\'s examples', /SOUND RULE/.test(P) && ['homoy', 'dukhito', 'choupakh', 'hikilu', 'bikhoye', 'hotyo', 'hocha', 'murdhanya', 'talabya'].every(w => P.includes(w)));
t('the Bengali word list column is gone', !/ = [\u0980-\u09FF]+ = /.test(P.split('WORD LIST')[1] || ''));
t('it explains word meanings', /word list/.test(P) && /meaning/.test(P));
t('it asks one question at a time and waits for a voice answer', /ONE small question/.test(P));
t('it does not ask for personal details', /Do not ask for her address, phone number or school name/.test(P));

// page wiring
const H = read('public/esperto.html'), SW = read('public/sw.js');
t('esperto.html loads the pack file before the main script', H.indexOf('/esperto-data.js') > 0 && H.indexOf('/esperto-data.js') < H.indexOf('(function(){'));
t('Class 3 is in the class picker', /const CLASSES=\[3,/.test(H));
t('settings has a student name field that is saved', /id="sname"/.test(H) && /store\.set\('name'/.test(H));
t('the prompt uses the pack when class and subject match', /findPack\(\)/.test(H) && /pack\.prompt\(studentName\(pack\)\)/.test(H));
t('the opener comes from the pack', /pk\.opener\(studentName\(pk\)\)/.test(H));
t('the Assamese welcome shows when the page opens', /\nshowWelcome\(\);/.test(H));
t('the old generic prompt is still there for other classes', /Assam board \(SEBA\) syllabus/.test(H));
t('service worker keeps the pack for offline and the cache version moved up', SW.includes("'/esperto-data.js'") && Number((/orbit-shell-v(\d+)/.exec(SW) || [])[1]) >= 123);

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
