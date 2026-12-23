/* kiddev-asm.js - Assamese words for the "Kid for developer" page (public/kiddev.js).
 * Bolo and the games are NOT changed: kiddev.js walks the text the child sees inside its frame and swaps every sentence found here for the Assamese one.
 * A text that is not in this list stays as it is; the developer panel counts and lists those, so the list can grow screen by screen.
 * Keys are the exact text of the old screens (spaces squeezed). Numbers and single letters (A, B, 1, 2 ...) are never touched.
 * TEXT: exact sentences. PARTS: texts that carry a number or a name (a pattern and its Assamese form, $1 $2 = the captured parts).
 */
(function (g) {
  'use strict';
  var TEXT = {
    // ---- the chips (tile names) whose OLD names are already in Bengali script ("সাথে বলো" is Bengali; the Assamese is "লগত কোৱা")
    'সাথে বলো': 'লগত কোৱা', 'স্বৰ সাথে বলো': 'স্বৰৰ লগত কোৱা', 'A–Z সাথে বলো': 'A–Z ৰ লগত কোৱা', 'ছবিৰে সাথে বলো': 'ছবিৰ লগত কোৱা',
    // ---- the chips (tile names)
    'A se Z': 'A ৰ পৰা Z', 'Table': 'নামতা', 'Poem': 'কবিতা', 'ABC Games': 'ABC খেল', 'ABC Levels': 'ABC স্তৰ', '123 Games': '123 খেল', '123 Levels': '123 স্তৰ',
    '123 Ginti': '123 গণনা', 'Suno Game': 'শুনা খেল', 'Jahaz': 'জাহাজ', 'Jonaki Jahaz': 'জোনাকী জাহাজ', 'Bolo': 'কোৱা',
    'Kya bolna hai': 'কি ক\'ব লাগে', 'Kiska table?': 'কাৰ নামতা?', 'Kaun si poem?': 'কোনটো কবিতা?', 'Kaun si poem': 'কোনটো কবিতা',
    'A se Z saath me bolo · English letters': 'A ৰ পৰা Z ৰ লগত কোৱা · ইংৰাজী আখৰ', 'ক – কল (kal · banana)': 'ক – কল (কল · কলগছৰ ফল)',
    // ---- speaking screens
    'Mic dabao aur bolo': 'মাইক টিপি কোৱা', 'Mic dabao aur bolo (AI check karega)': 'মাইক টিপি কোৱা (AI-এ পৰীক্ষা কৰিব)', 'Mic dabao aur letter bolo': 'মাইক টিপি আখৰটো কোৱা',
    'Mic dabao aur bolo: letter aur shabd, jaise "ক, কল"': 'মাইক টিপি কোৱা: আখৰ আৰু শব্দ, যেনে "ক, কল"',
    'Sun raha hoon... bolo': 'শুনি আছোঁ... কোৱা', 'Sun raha hoon... bolo, phir mic dobara dabao': 'শুনি আছোঁ... কোৱা, তাৰ পিছত মাইক আকৌ টিপা',
    'AI sun raha hai...': 'AI-এ শুনি আছে...', 'Awaaz check ho rahi hai...': 'মাত পৰীক্ষা কৰি আছোঁ...',
    'Suno, mukh ki taraf dekho, phir khud bolo. Bol diya to "Maine bol diya" dabao.': 'শুনা, মুখৰ ফালে চোৱা, তাৰ পিছত নিজে কোৱা। কৈ দিলে "মই কৈ দিলোঁ" টিপা।',
    'Maine bol diya': 'মই কৈ দিলোঁ', 'Dobara bolunga': 'আকৌ কম', 'Sunao': 'শুনাওক', 'Awaaz sunao': 'মাত শুনাওক', 'Play dabao ya koi akshar chuno': 'Play টিপা বা কোনো আখৰ বাছা',
    'Sab sunao': 'সকলো শুনাওক', 'Roko': 'ৰখাওক', 'Rok do': 'ৰখাই দিয়া', 'Shuru karo': 'আৰম্ভ কৰা', 'Start': 'আৰম্ভ কৰা', 'Shaant raho...': 'শান্ত হৈ থাকা...',
    'Start dabao, phir letters ke saath bolte jao.': 'Start টিপা, তাৰ পিছত আখৰবোৰৰ লগে লগে কৈ থাকা।',
    'Start dabao, phir swar ke saath bolte jao.': 'Start টিপা, তাৰ পিছত স্বৰবোৰৰ লগে লগে কৈ থাকা।',
    'Start dabao, phir letter ke saath bolte jao.': 'Start টিপা, তাৰ পিছত আখৰবোৰৰ লগে লগে কৈ থাকা।',
    'Shabash! 5 second mein phir shuru hoga.': 'বাহ! ৫ ছেকেণ্ডত আকৌ আৰম্ভ হ\'ব।', 'Mic ki ijazat nahi mili.': 'মাইকৰ অনুমতি পোৱা নগ\'ল।', 'Recording mein dikkat aayi.': 'ৰেকৰ্ডিঙত সমস্যা হ\'ল।',
    'Is browser me recording nahi chalegi. Chrome ya Safari ka naya version use karo.': 'এই ব্ৰাউজাৰত ৰেকৰ্ডিং নচলিব। Chrome বা Safari-ৰ নতুন সংস্কৰণ ব্যৱহাৰ কৰা।',
    'Awaaz load nahi hui. Internet check karke dobara Sunao dabao.': 'মাত লোড নহ\'ল। ইণ্টাৰনেট চাই আকৌ শুনাওক টিপা।',
    'Is browser mein sunne ka feature nahi hai. Chrome ya Edge use karo, ya neeche khud check karo.': 'এই ব্ৰাউজাৰত শুনাৰ সুবিধা নাই। Chrome বা Edge ব্যৱহাৰ কৰা, নহলে তলত নিজে পৰীক্ষা কৰা।',
    'Parent ne mic band kiya hai. Parent section se allow karo.': 'অভিভাৱকে মাইক বন্ধ কৰিছে। অভিভাৱকৰ অংশৰ পৰা অনুমতি দিয়া।',
    'Recording parent ki ijazat se chalti hai. Neeche "Parent ke liye" kholo aur "Saath me bolo" ka tick lagao.': 'ৰেকৰ্ডিং অভিভাৱকৰ অনুমতিৰে চলে। তলত "অভিভাৱকৰ বাবে" খোলা আৰু "লগত কোৱা"ৰ টিক দিয়া।',
    'Browser Assamese awaaz nahi pakad paa raha. Neeche "Maine bol diya" dabao.': 'ব্ৰাউজাৰে অসমীয়া মাত ধৰিব পৰা নাই। তলত "মই কৈ দিলোঁ" টিপা।',
    'Browser ne mic ki ijazat nahi di. Address bar mein mic allow karo.': 'ব্ৰাউজাৰে মাইকৰ অনুমতি দিয়া নাই। Address bar-ত মাইক allow কৰা।',
    'Mic nahi mila. Phone ka mic check karo.': 'মাইক পোৱা নগ\'ল। ফোনৰ মাইক পৰীক্ষা কৰা।', 'Mic shuru nahi ho paya. Dobara try karo.': 'মাইক আৰম্ভ নহ\'ল। আকৌ চেষ্টা কৰা।',
    'Awaaz saaf nahi aayi. Mic ke paas zor se bolo: "': 'মাত স্পষ্ট নহ\'ল। মাইকৰ ওচৰত জোৰেৰে কোৱা: "', 'Kuch sunai nahi diya. Mic dabao aur zor se bolo.': 'একো শুনা নগ\'ল। মাইক টিপি জোৰেৰে কোৱা।',
    'Kuch sunai nahi diya. Mic dabao aur bolo.': 'একো শুনা নগ\'ল। মাইক টিপি কোৱা।', 'Sunai nahi diya. Dobara try karo.': 'শুনা নগ\'ল। আকৌ চেষ্টা কৰা।',
    'Internet nahi hai. Voice sunne ke liye internet chahiye.': 'ইণ্টাৰনেট নাই। মাত শুনিবলৈ ইণ্টাৰনেট লাগে।',
    'Awaaz check nahi ho paya. Dobara bolo.': 'মাত পৰীক্ষা কৰিব পৰা নগ\'ল। আকৌ কোৱা।',
    'Awaaz check nahi ho paya, ab browser se check hoga. Dobara bolo.': 'মাত পৰীক্ষা কৰিব পৰা নগ\'ল, এতিয়া ব্ৰাউজাৰে পৰীক্ষা কৰিব। আকৌ কোৱা।',
    'AI check nahi ho paya, ab browser se check hoga. Dobara bolo.': 'AI-এ পৰীক্ষা কৰিব পৰা নগ\'ল, এতিয়া ব্ৰাউজাৰে পৰীক্ষা কৰিব। আকৌ কোৱা।',
    'Recording padh nahi paye.': 'ৰেকৰ্ডিং পঢ়িব পৰা নগ\'ল।', 'Sahi bola: ': 'শুদ্ধ কলা: ', 'Phir se bolo: "': 'আকৌ কোৱা: "', 'Login chahiye.': 'Login লাগে।', 'Load nahi hua.': 'লোড নহ\'ল।',
    'Recording nahi chali.': 'ৰেকৰ্ডিং নচলিল।', 'Marks save ho gaye.': 'নম্বৰ save হ\'ল।', 'Save nahi hua. Dobara try karo.': 'Save নহ\'ল। আকৌ চেষ্টা কৰা।',
    // ---- Parent ke liye
    'Parent ke liye': 'অভিভাৱকৰ বাবে',
    'Jonaki awaaz record ya save nahi karta, na bheje hua text. Sirf "sahi / dobara" ke nishaan, time aur ye settings is phone par rehti hain. Chrome mein sunne ka kaam browser ki voice service karti hai, isliye internet chahiye.':
      'Jonaki-এ মাত ৰেকৰ্ড বা save নকৰে, আৰু কোৱা কথাৰ লিখাও নৰখে। কেৱল "শুদ্ধ / আকৌ"ৰ চিন, সময় আৰু এই setting-বোৰ এই ফোনতে থাকে। Chrome-ত শুনাৰ কাম ব্ৰাউজাৰৰ voice service-এ কৰে, সেয়েহে ইণ্টাৰনেট লাগে।',
    'Aaj Bolo chala': 'আজি Bolo চলিছে', 'Roz ki limit': 'দৈনিক সীমা', 'Mic allow hai (parent ki ijazat)': 'মাইক অনুমতি আছে (অভিভাৱকৰ অনুমতি)',
    'Saath me bolo: awaaz kitni tez chahiye': 'লগত কোৱা: মাত কিমান জোৰ লাগে', 'Aaj boli gayi cheezein': 'আজি কোৱা বস্তুবোৰ', 'Sahi': 'শুদ্ধ', 'Dobara karni hain': 'আকৌ কৰিব লাগে',
    'Ab tak sahi (sab mode)': 'এতিয়ালৈকে শুদ্ধ (সকলো)', 'Parent PIN (optional): bachha limit na badal sake': 'অভিভাৱকৰ PIN (ইচ্ছাধীন): শিশুৱে সীমা সলনি কৰিব নোৱাৰিবলৈ',
    'PIN lagao': 'PIN লগাওক', '4 number': '৪ টা সংখ্যা', 'PIN 4 numbers ka hona chahiye.': 'PIN ৪ টা সংখ্যাৰ হ\'ব লাগিব।', 'PIN galat hai.': 'PIN ভুল।', 'PIN lag gaya.': 'PIN লাগিল।',
    'PIN hata diya.': 'PIN আঁতৰোৱা হ\'ল।', 'Is browser mein PIN support nahi hai.': 'এই ব্ৰাউজাৰত PIN চলে নহয়।',
    'Bahut halka': 'বহুত লাহে', 'Halka': 'লাহে', 'Normal': 'সাধাৰণ', 'Tez': 'জোৰ', 'Bahut tez': 'বহুত জোৰ',
    // ---- byanjan / mouth pictures
    'Jeebh ka peeche wala hissa upar naram taalu ko chhoota hai.': 'জিভাৰ পিছফালৰ অংশ ওপৰৰ কোমল তালুক চুই থাকে।',
    'Jeebh ka beech wala hissa upar ke kadak taalu ko chhoota hai.': 'জিভাৰ মাজৰ অংশ ওপৰৰ কঠিন তালুক চুই থাকে।',
    'Jeebh ki nok mudkar upar taalu ko chhoti hai.': 'জিভাৰ আগ বেঁকা হৈ ওপৰৰ তালুক চুই থাকে।',
    'Jeebh ki nok upar ke daanton ke peeche lagti hai.': 'জিভাৰ আগ ওপৰৰ দাঁতৰ পিছফালে লাগে।',
    'Teacher ki asli awaaz se Assamese byanjan pehchano.': 'শিক্ষকৰ আচল মাতৰ জৰিয়তে অসমীয়া ব্যঞ্জন চিনি পোৱা।',
    // ---- ABC games
    'Chhote bachhon ke liye alphabet ke khel. Ek khel chuno.': 'সৰু শিশুৰ বাবে আখৰৰ খেল। এটা খেল বাছা।',
    'ABC Seekho aur Quiz': 'ABC শিকা আৰু কুইজ', 'Har letter ki tasveer dekho, awaaz suno, phir quiz khelo.': 'প্ৰতিটো আখৰৰ ছবি চোৱা, মাত শুনা, তাৰ পিছত কুইজ খেলা।',
    'ABC Puzzle': 'ABC পাজল', 'Khali jagah bharo aur bikhre letters se shabd banao.': 'খালী ঠাই পূৰ কৰা আৰু ওলট-পালট আখৰেৰে শব্দ বনোৱা।',
    'Level pass karo, agla level khulega.': 'স্তৰ পাছ কৰা, পৰৱৰ্তী স্তৰ খুলিব।', 'Pehchano A–J': 'চিনা A–J', 'Picture dekho, pehla letter chuno': 'ছবি চোৱা, প্ৰথম আখৰ বাছা',
    'Pass: 60%': 'পাছ: 60%', 'Pehchano A–Z': 'চিনা A–Z', 'Pichhla level pass karo (60%)': 'আগৰ স্তৰ পাছ কৰা (60%)', 'Pichhla level pass karo (70%)': 'আগৰ স্তৰ পাছ কৰা (70%)',
    'Pichhla level pass karo (80%)': 'আগৰ স্তৰ পাছ কৰা (80%)', 'Pichhla level pass karo': 'আগৰ স্তৰ পাছ কৰা', 'Bada aur chhota': 'ডাঙৰ আৰু সৰু', 'Ek khali jagah': 'এটা খালী ঠাই',
    'Teen khali jagah': 'তিনিটা খালী ঠাই', 'Shabd banao': 'শব্দ বনোৱা', 'Ye kis letter se shuru hota hai?': 'এইটো কোনটো আখৰেৰে আৰম্ভ হয়?',
    'ye kis letter se shuru hota hai?': 'এইটো কোনটো আখৰেৰে আৰম্ভ হয়?', 'Iska chhota letter kaun sa hai?': 'ইয়াৰ সৰু আখৰ কোনটো?', 'Kaun sa letter gayab hai?': 'কোনটো আখৰ নাই?',
    'Kaun se letters gayab hain?': 'কোনবোৰ আখৰ নাই?', 'Teeno khali jagah bharo': 'তিনিওটা খালী ঠাই পূৰ কৰা', 'Letters ko sahi order mein dabao': 'আখৰবোৰ শুদ্ধ ক্ৰমত টিপা',
    'Khali jagah': 'খালী ঠাই', 'Sabse achha': 'আটাইতকৈ ভাল', 'Khelon par wapas': 'খেললৈ উভতি যোৱা', 'Levels par wapas': 'স্তৰলৈ উভতি যোৱা', '← Levels par wapas': '← স্তৰলৈ উভতি যোৱা',
    'Phir koshish karo': 'আকৌ চেষ্টা কৰা', 'Dobara khelo': 'আকৌ খেলা', 'Phir se khelo': 'আকৌ খেলা', 'Agla level': 'পৰৱৰ্তী স্তৰ',
    'Shabaash! Agla level khul gaya.': 'বাহ! পৰৱৰ্তী স্তৰ খুলিল।', 'Shabaash! ABC ke saare level poore.': 'বাহ! ABC-ৰ সকলো স্তৰ শেষ।', 'Pass hone ke liye': 'পাছ হ\'বলৈ',
    'chahiye. Ek baar aur khelo.': 'লাগে। আৰু এবাৰ খেলা।',
    // ---- 123 games
    'Chhote bachhon ke liye numbers ke khel. Ek khel chuno.': 'সৰু শিশুৰ বাবে সংখ্যাৰ খেল। এটা খেল বাছা।', 'Number Match': 'সংখ্যা মিলোৱা', 'Gino aur sahi number chuno.': 'গণা আৰু শুদ্ধ সংখ্যা বাছা।',
    'Pehle aur Baad': 'আগত আৰু পিছত', 'Kaun sa number pehle ya baad mein aata hai?': 'কোনটো সংখ্যা আগত বা পিছত আহে?', 'Jod ya Bejod': 'যুগ্ম বা অযুগ্ম', 'Even aur odd numbers pehchano.': 'যুগ্ম আৰু অযুগ্ম সংখ্যা চিনা।',
    'Table Time': 'নামতাৰ সময়', '2 se 5 ke tables.': '2 ৰ পৰা 5 লৈকে নামতা।', 'Sahi Chinh': 'শুদ্ধ চিন', 'Chhota <, bada > ya barabar =.': 'সৰু <, ডাঙৰ > বা সমান =।',
    'Balloon Pop': 'বেলুন ফুটোৱা', 'Sahi number wale gubbare phodo (30 second).': 'শুদ্ধ সংখ্যাৰ বেলুন ফুটোৱা (30 ছেকেণ্ড)।', 'Memory Match': 'স্মৃতি মিলোৱা', 'Number aur uski gintiyon ki jodi milao.': 'সংখ্যা আৰু তাৰ গণনাৰ যোৰ মিলোৱা।',
    'Tap in Order': 'ক্ৰমত টিপা', '1 se 9 tak jaldi se order mein dabao.': '1 ৰ পৰা 9 লৈকে লৰালৰিকৈ ক্ৰমত টিপা।', 'Fast Math': 'দ্ৰুত অংক', '30 second mein jitne sahi jawab de sako.': '30 ছেকেণ্ডত যিমান পাৰা শুদ্ধ উত্তৰ দিয়া।',
    'Gino aur chuno': 'গণা আৰু বাছা', 'Picture gino, number chuno': 'ছবি গণা, সংখ্যা বাছা', 'Number ka naam 1–10': 'সংখ্যাৰ নাম 1–10', 'Number ka naam 11–20': 'সংখ্যাৰ নাম 11–20',
    'Chhota ya bada': 'সৰু বা ডাঙৰ', 'Number order': 'সংখ্যাৰ ক্ৰম', 'Jodo': 'যোগ', 'Ghatao': 'বিয়োগ', 'Das aur ikai': 'দহ আৰু একক', 'Kitne hain? Ginke dabao': 'কিমানটা আছে? গণি টিপা',
    'Is number wale gubbare phodo': 'এই সংখ্যাৰ বেলুন ফুটোৱা', '1 se 9 tak order mein dabao': '1 ৰ পৰা 9 লৈকে ক্ৰমত টিপা', 'Jodi milao': 'যোৰ মিলোৱা', 'Jod': 'যুগ্ম', 'Bejod': 'অযুগ্ম', 'Jod (even) hai ya bejod (odd)?': 'যুগ্ম নে অযুগ্ম?', '← Khelon par wapas': '← খেললৈ উভতি যোৱা', '← Back': '← উভতি যোৱা', 'Girte letters': 'পৰি থকা আখৰ', 'Kram lagao': 'ক্ৰম লগোৱা',
    'Speaker dabao, phir wahi letter chuno': 'Speaker টিপা, তাৰ পিছত সেই আখৰটোকে বাছা', 'Do phal, ek ginna': 'দুটা ফল, এটা গণা', 'Sirf ye phal gino': 'কেৱল এই ফলটো গণা', 'Total kitne?': 'মুঠ কিমান?',
    'Halke phal hata do. Kitne bache?': 'ফেকাবোৰ ফল আঁতৰোৱা। কিমান ৰ\'ল?', 'Sahi jawab chuno': 'শুদ্ধ উত্তৰ বাছা', 'Phir se ginke dekho': 'আকৌ গণি চোৱা', 'Shabaash! Naya level': 'বাহ! নতুন স্তৰ',
    'Shabaash! Sab level poore!': 'বাহ! সকলো স্তৰ শেষ!', 'Bade number +': 'ডাঙৰ সংখ্যা +', 'Bade number −': 'ডাঙৰ সংখ্যা −',
    // ---- 123 game questions
    'Kitne hain? Gino aur number chuno': 'কিমানটা আছে? গণি সংখ্যা বাছা', 'Is number ka naam chuno': 'এই সংখ্যাৰ নাম বাছা', 'Kaun sa number bada hai?': 'কোনটো সংখ্যা ডাঙৰ?',
    'Kaun sa number gayab hai?': 'কোনটো সংখ্যা নাই?', 'Chhote se bade ke order mein dabao': 'সৰুৰ পৰা ডাঙৰলৈ ক্ৰমত টিপা', 'Kitne das aur kitne ikai?': 'কিমান দহ আৰু কিমান একক?',
    'Sahi chinh chuno': 'শুদ্ধ চিন বাছা', 'Kaun sa number pehle aata hai?': 'কোনটো সংখ্যা আগত আহে?', 'Kaun sa number baad mein aata hai?': 'কোনটো সংখ্যা পিছত আহে?',
    'Digit dekho, naam chuno': 'অংক চোৱা, নাম বাছা', 'Chhote se bade tak lagao': 'সৰুৰ পৰা ডাঙৰলৈ লগোৱা', 'Score': 'স্ক\'ৰ',
    // ---- small labels and level names found inside the games
    'Seekho': 'শিকা', 'Quiz': 'কুইজ', 'Suno': 'শুনা', 'Pichhla': 'আগৰ', 'Agla': 'পৰৱৰ্তী', 'Shabaash': 'বাহ', 'Shabaash!': 'বাহ!', 'Pass': 'পাছ', 'Levels': 'স্তৰ', 'Level': 'স্তৰ', 'Sawaal': 'প্ৰশ্ন',
    'Saare 26 letters': 'সকলো 26 টা আখৰ', 'A ke saath a jodo': 'A ৰ লগত a যোৰ কৰা', 'Gayab letter dhundo': 'নথকা আখৰ বিচাৰি উলিওৱা', 'Teen letters bharo': 'তিনিটা আখৰ পূৰ কৰা',
    'Letters ko order mein lagao': 'আখৰবোৰ ক্ৰমত লগোৱা', 'Shabaash! 123 ke saare level poore.': 'বাহ! 123 ৰ সকলো স্তৰ শেষ।', 'Time': 'সময়', 'Jodo! Kitne hue?': 'যোগ কৰা! কিমান হ\'ল?',
    'Ghatao! Kitne bache?': 'বিয়োগ কৰা! কিমান ৰ\'ল?', 'Table poora karo': 'নামতা সম্পূৰ্ণ কৰা', 'das': 'দহ', 'ikai': 'একক', 'Bada number dhundo': 'ডাঙৰ সংখ্যা বিচাৰা',
    'Gayab number dhundo': 'নথকা সংখ্যা বিচাৰা', 'Teen numbers bharo': 'তিনিটা সংখ্যা পূৰ কৰা', 'Pictures ke saath addition': 'ছবিৰ সৈতে যোগ', 'Subtraction seekho': 'বিয়োগ শিকা',
    'Place value samjho': 'স্থানীয় মান বুজা', 'Chaal': 'চাল', 'Ginti 1–3': 'গণনা 1–3', 'Ginti 1–5': 'গণনা 1–5', 'Ginti 1–10': 'গণনা 1–10', 'Ginti 1–20': 'গণনা 1–20', 'Jodna +': 'যোগ +',
    'Jodna 1–20': 'যোগ 1–20', 'Ghatana': 'বিয়োগ', 'Sahi!': 'শুদ্ধ!', 'Jaan': 'জীৱন', 'Jeete': 'জিকিলা', 'How many are there?': 'কিমানটা আছে?',
    'Saath mein hawa naak se bhi jati hai.': 'লগতে বতাহো নাকেৰে ওলায়।',
    'Jeebh ka beech wala hissa upar ke kadak taalu ko chhoota hai.': 'জিভাৰ মাজৰ অংশ ওপৰৰ কঠিন তালুক চুই থাকে।',
    'Jeebh ka peeche wala hissa upar naram taalu ko chhoota hai.': 'জিভাৰ পিছফালৰ অংশ ওপৰৰ কোমল তালুক চুই থাকে।',
    'Jeebh ki nok mudkar upar taalu ko chhoti hai.': 'জিভাৰ আগ বেঁকা হৈ ওপৰৰ তালুক চুই থাকে।',
    // ---- Suno game
    'Jis kram mein suna, usi mein dabao': 'যি ক্ৰমত শুনিলা, সেই ক্ৰমতে টিপা', 'Pehle speaker dabao.': 'আগতে speaker টিপা।', 'Phir se suno aur dekho.': 'আকৌ শুনা আৰু চোৱা।',
    'Shabaash! Saari jodi mil gayi.': 'বাহ! সকলো যোৰ মিলিল।', 'Sunna shuru karo': 'শুনা আৰম্ভ কৰা', 'Phir se sunao': 'আকৌ শুনাওক', 'Teacher bolega. Wahi letter dabao.': 'শিক্ষকে ক\'ব। সেই আখৰটোকে টিপা।',
    'Letter neeche aa gaya.': 'আখৰটো তললৈ আহিল।', 'Ye wo letter nahi tha.': 'এইটো সেই আখৰ নাছিল।', 'Khel khatam. Score': 'খেল শেষ। স্ক\'ৰ', 'Dhyan se suno...': 'মন দি শুনা...',
    'Ab usi kram mein letters dabao.': 'এতিয়া সেই ক্ৰমতে আখৰবোৰ টিপা।', 'Shabaash! Sahi kram.': 'বাহ! শুদ্ধ ক্ৰম।', 'Galat. Phir se sunao.': 'ভুল। আকৌ শুনাওক।',
    'Awaaz nahi chali. Ek baar screen dabao aur phir se try karo.': 'মাত নচলিল। এবাৰ screen টিপি আকৌ চেষ্টা কৰা।',
    // ---- Jahaz tile
    'Jo akshar ya number bole, jahaz ko usi raste se nikaalo.': 'যি আখৰ বা সংখ্যা কয়, জাহাজখন সেই পথেৰে উলিওৱা।', 'Jahaz khelo': 'জাহাজ খেলা',
    '(Pichhla level pass karo)': '(আগৰ স্তৰ পাছ কৰা)', 'Aage': 'আগলৈ', 'Peeche': 'পিছলৈ', 'Is line ke upar awaaz aaye to green': 'এই ৰেখাৰ ওপৰত মাত আহিলে সেউজীয়া হ\'ব',
    // ---- swar
    'Swar-borno': 'স্বৰ-বৰ্ণ'
  };
  var PARTS = [
    [/^Jaan (\d+)$/, 'জীৱন $1'], [/^Chaal (\d+)$/, 'চাল $1'], [/^Jeete: (\d+)$/, 'জিকিলা: $1'], [/^Sabse achha (.+)$/, 'আটাইতকৈ ভাল $1'], [/^Shabaash! (\d+)$/, 'বাহ! $1'],
    [/^(.+) · Time (\d+)$/, '$1 · সময় $2'], [/^Empty place (\d+)$/, 'খালী ঠাই $1'],
    [/^Score (.+)$/, 'স্ক\'ৰ $1'],
    [/^Level (\d+) · (\d+) \/ (\d+)$/, 'স্তৰ $1 · $2 / $3'],
    [/^Level (\d+) · Ginti (\S+)$/, 'স্তৰ $1 · গণনা $2'],
    [/^Level (\d+) (.+)$/, function (m, tr) { return 'স্তৰ ' + m[1] + ' ' + tr(m[2]); }],
    [/^Akshar (\S+)$/, 'আখৰ $1'],
    [/^(\d+) ka table$/, '$1 ৰ নামতা'],
    [/^(\d+) min$/, '$1 মিনিট'],
    [/^(\d+) ghante (\d+) min$/, '$1 ঘণ্টা $2 মিনিট'],
    [/^(\d+) ghante$/, '$1 ঘণ্টা'],
    [/^(.+?) — (.+)$/, function (m, tr) { return m[1] + ' — ' + tr(m[2]); }],
    [/^: (.+)$/, function (m, tr) { return ': ' + tr(m[1]); }],
    [/^Mukh ka side-view: (.+)$/, function (m, tr) { return 'মুখৰ কাষৰ ছবি: ' + tr(m[1]); }]
  ];
  g.KIDDEV_ASM = { TEXT: TEXT, PARTS: PARTS };
  if (typeof module !== 'undefined' && module.exports) module.exports = g.KIDDEV_ASM;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
