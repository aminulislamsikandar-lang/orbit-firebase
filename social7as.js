// Class 7 Social Science (সমাজ বিজ্ঞান), Assamese medium. All 18 chapters of the book are listed (contents page: History 1-8, Civics and Economics 9-13, Geography 14-18); chapters 1 and 2 have content so far, exercises ("অনুশীলনী") copied from the textbook photos.
// Chapters 3-18 are locked placeholders (no questions yet). Question ids start with ss7c<chapter>- so they never clash with other courses. `context` is hidden from students and only sent to the AI; it holds notes in our own words.
// Chapter 1: the lesson pages were not supplied yet, so its notes are general history only (the AI is told to be careful). Send the lesson photos to improve it.
const RULE = 'Write every answer in simple Assamese (Assamese script), exam-friendly: 1 mark = one full sentence, 3 to 5 marks = a short paragraph or 4 to 6 points, long answers = intro, main points, short ending. Use only the facts listed here and facts you are sure of. If you are not sure of a name, number or year, say so and ask the student to check the textbook.';

module.exports = {
  id: 'c7-social-as',
  subject: 'Social Science',
  class: 7,
  medium: 'Assamese',
  sourceLang: 'Assamese',
  chapters: [
    {
      no: 1, title: 'ত্ৰয়োদশ শতিকাৰ পৰা ষোড়শ শতিকালৈ অসমত আহোমৰ শাসন', kind: 'ইতিহাস (History)',
      context: `Chapter 1: Ahom rule in Assam from the 13th to the 16th century. ${RULE}
The lesson pages are NOT available to you, only the exercise. Use only well-known facts about the Ahoms: the Ahoms are a Tai people who came into Assam over the Patkai hills from the east; Sukapha (চুকাফা) is the founder of the Ahom kingdom in Assam (he arrived in 1228) and made Charaideo his capital; the Tai people live mainly in Thailand, Laos, Myanmar (Burma) and parts of south-west China; Sukapha made the offices of Burhagohain and Borgohain to help him rule; the first period without a king ended when Sudangpha (চুডাংফা) became king in 1397; Suhungmung (চুহুংমুং, Dihingia Raja) ruled from 1497 and is famous for expanding the kingdom and for the Ahom-Muslim wars of his time. If the question asks for a name of a minister post, a Kowar phoid (কোঁৱৰ ফৈদ), a king of Moran or Barahi, or a year you are not sure of, do not guess: say clearly that the exact answer is in the textbook lesson and give only what you are sure of.`,
      sections: [
        { title: 'অনুশীলনী', questions: [
          { id: 'ss7c1-1', no: 1, label: '1.', text: 'সম্পূৰ্ণ বাক্যত উত্তৰ দিয়া : (১×১০=১০)',
            parts: ['ক) আহোমসকলে কোন পথেদি অসমত প্ৰবেশ কৰিছিল?', 'খ) কোন কোন দেশক টাই জাতিৰ মানুহৰ প্ৰধান বসতিস্থল বোলা হয়?', 'গ) ম্যানমাৰৰ কোনখন ঠাইৰ পৰা চুকাফাই অসম অভিমুখে যাত্ৰা আৰম্ভ কৰিছিল?', 'ঘ) কিমান খৃ.ত চুকাফাই চৰাইদেউত ৰাজধানী স্থাপন কৰি আহোম ৰাজত্বৰ পাতনি মেলিছিল?', 'ঙ) চুকাফাই অসমত ৰাজ্য স্থাপন কৰাৰ সময়ত মৰাণ আৰু বৰাহী ৰাজ্যৰ ৰজা দুজনৰ নাম লিখা।', 'চ) শাসনকাৰ্য্যত সহায় কৰিবলৈ চুকাফাই কি কি মন্ত্ৰী পদবীৰ সৃষ্টি কৰিছিল?', 'ছ) কিমান খৃ.ৰ পৰা কিমান খৃ.লৈকে প্ৰথমবাৰৰ বাবে ৰজা নোহোৱাকৈ আহোম ৰাজ্যৰ শাসন চলিছিল?', 'জ) কিমান খৃ.ত চুডাংফাই ৰাজপাটত আৰোহণ কৰিছিল?', 'ঝ) চুহুংমুঙক কিয় দিহিঙীয়া ৰজা নামেৰেও জনা গৈছিল?', 'ঞ) কোনজন আহোম ৰজাৰ ৰাজত্ব কালত মুছলমানে প্ৰথমবাৰৰ বাবে অসম আক্ৰমণ কৰে?'] },
          { id: 'ss7c1-2', no: 2, label: '2.', text: 'ৰাজ্য শাসনৰ সুবিধাৰ বাবে চুহুংমুঙে কি কি স্থানীয় শাসনকৰ্তাৰ পদবী সৃষ্টি কৰিছিল? (৩)' },
          { id: 'ss7c1-3', no: 3, label: '3.', text: 'চুহুংমুঙে সৃষ্টি কৰা কোঁৱৰৰ ফৈদকেইটাৰ নাম উল্লেখ কৰা। তেওঁ কিয় এই ফৈদকেইটাৰ সৃষ্টি কৰিছিল? (৩)' },
          { id: 'ss7c1-4', no: 4, label: '4.', text: 'চুকাফাৰ শাসন ব্যৱস্থা সম্পৰ্কে এটি চমু বিৱৰণ দিয়া। (৪)' },
          { id: 'ss7c1-5', no: 5, label: '5.', text: 'চুকাফাৰ ৰাজত্বকালৰ গুৰুত্ব সম্পৰ্কে চমুৱাই আলোচনা কৰা। (৪)' },
          { id: 'ss7c1-6', no: 6, label: '6.', text: 'চমুটোকা লিখা : (৪×২=৮)', parts: ['ক) ত্যাওখামথি', 'খ) চুডাংফা'] },
          { id: 'ss7c1-7', no: 7, label: '7.', text: 'চুহুংমুঙৰ ৰাজত্বকালত মুছলমানৰ অসম আক্ৰমণৰ বিষয়ে এটি বিৱৰণ লিখা। (৫)' },
          { id: 'ss7c1-8', no: 8, label: '8.', text: 'পাঠটোত থকা ইংৰাজী প্ৰতিশব্দসমূহৰ এখন তালিকা প্ৰস্তুত কৰা।' }
        ] }
      ]
    },
    {
      no: 2, title: 'ভাৰতত তুৰ্কী-আফগানৰ শাসন', kind: 'ইতিহাস (History)',
      words: [
        ['যুগান্তকাৰী', 'epoch-making'], ['সভ্যতা', 'civilisation'], ['যোদ্ধা', 'warrior'], ['প্ৰচাৰ', 'publicity'], ['প্ৰসাৰ', 'extension'],
        ['সমৃদ্ধিশালী', 'prosperous'], ['উপযুক্ত', 'suitable'], ['দক্ষ', 'efficient'], ['নেতৃত্ব', 'leadership'], ['লুটপাত', 'plunder'],
        ['আক্ৰমণ', 'invasion'], ['অভিযান', 'expedition'], ['ধ্বংসলীলা', 'destruction'], ['প্ৰতিহত', 'resist'], ['আক্ৰমণকাৰী', 'invader'],
        ['সাম্ৰাজ্য', 'empire'], ['বাধা', 'obstacle'], ['সেনাপতি', 'chief commander'], ['ক্ৰীতদাস', 'slave / servant'], ['দূৰদৰ্শিতা', 'foresightedness'],
        ['ষড়যন্ত্ৰ', 'conspiracy'], ['ঈশ্বৰৰ প্ৰতিনিধি', 'representative of God'], ['পৃষ্ঠপোষক', 'patron'], ['শাসননীতি', 'administrative rule'], ['অৰাজক', 'anarchic'],
        ['অপ্ৰতিদ্বন্দ্বী', 'unrivalled'], ['আভ্যন্তৰীণ', 'internal'], ['গুপ্তচৰ', 'spy'], ['স্থায়ী সৈন্যবাহিনী', 'permanent army'], ['কৰ', 'tax'],
        ['যোগান', 'supply'], ['পৃষ্ঠপোষকতা', 'patronage'], ['খৰাং বতৰ', 'drought'], ['দুৰ্ভিক্ষ', 'famine'], ['ৰাজকোষ', 'royal treasury'],
        ['বিশৃংখল অৱস্থা', 'chaotic situation'], ['অথন্তৰ', 'mishap'], ['বাস্তৱ পৰিকল্পনা', 'realistic planning'], ['স্থানান্তৰ', 'shift'], ['ৰূপৰ মুদ্ৰা', 'silver coin'],
        ['ৰাজহ সংগ্ৰহ', 'collection of revenue'], ['সমন্বয়', 'harmony'], ['সামন্ত শ্ৰেণী', 'feudal class'], ['অখণ্ডতা', 'integrity'], ['বিলাসবহুল', 'luxurious'],
        ['দুৰ্দশাগ্ৰস্ত জীবন', 'miserable life'], ['অবিয়াঅৰি', 'rivalry']
      ],
      context: `Chapter 2: Turko-Afghan rule in India (ভাৰতত তুৰ্কী-আফগানৰ শাসন). Notes in our own words. ${RULE}

Before the Turko-Afghans: from about 800 to 1200 AD India had many separate kingdoms (Pratihara, Rashtrakuta, Pala, Chola, Pandya, Pallava, Hoysala and others); rulers were Hindu, Jain or Buddhist; the kings fought each other often and there was no political unity, which made it easy for outside rulers to attack. The coming of the Turko-Afghans began a new age: Indians came into contact with Islamic civilisation and culture.

Sultan Mahmud of Ghazni: Ghazni was a kingdom in present-day Afghanistan; Mahmud was a brave warrior and a clever commander and took the title Sultan. The book says he attacked India 17 times between 1007 and 1027 (the page-33 summary gives these years). His main aim was to plunder the wealth of rich India and use it to build Ghazni into a prosperous empire, and also to spread Islam; he did not want to set up a lasting empire in India. His attacks reached Mathura, Kanauj, Delhi, Thanesar, Nagarkot and others. In 1025 he attacked the famous Somnath temple in Gujarat and carried away huge wealth. The Hindushahi king of the north-west frontier (Punjab side) tried to resist him but failed. He succeeded easily mainly because Indian kings had no unity, they were weak in military leadership and strategy, and no strong all-India power stood against him. He died in 1030. Mahmud's attacks showed India's political, social and economic weakness.

Muhammad Ghori (Shihabuddin Muhammad of Ghor, also called Muizuddin): his aim was to conquer India and set up an empire (a lasting rule) and spread Islam, not only to plunder. He entered India through the Gomal pass; in 1175 he took Multan; in 1178 he was defeated in Gujarat by the Chalukya (Solanki) king Mularaja II; he later took Lahore and Sialkot area (1186), and after that he faced the Rajput king Prithviraj Chauhan of Delhi and Ajmer. First battle of Tarain, 1191: Prithviraj won and Ghori fled. Second battle of Tarain, 1192: Ghori came back with a bigger army and Prithviraj was defeated and killed, so the way to Delhi and the Ganga valley opened. Ghori's general Qutbuddin Aibak conquered Meerut, the Doab, Buland city and others; in 1194 the Kanauj king Jaichandra was defeated. The result: Turkish Muslim rule was established over north India and Bengal; the main reason for the Indian defeat was lack of unity among Indian kings and weakness in military matters. Ghori was killed on his way back to Ghazni in 1206.

Slave dynasty (দাস বংশ): founded by Qutbuddin Aibak, a Turk who had been a slave (ক্ৰীতদাস) and became Ghori's trusted commander; he became independent ruler after Ghori died (1206) and died in 1210. The Qutub Minar's construction began in his time and was completed in Iltutmish's reign. His army under Ibn Bakhtiyar (Bakhtiyar Khalji) went towards Kamrup and Tibet and China and was defeated.
- Iltutmish (1211-1236): faced revolts of Rajputs and others; the Caliph of Baghdad gave him the title 'সুলতান-ই-আজম'; he got the Qutub Minar completed; interested in education and arts.
- Razia Sultana (1236-1240): Iltutmish's daughter and the only woman Sultan of Delhi; the "চল্লিছৰ চক্ৰ" (group of forty nobles, Turkan-i-Chahalgani) opposed her and plotted against her; she married the rebel leader Ikhtiyaruddin Altuniya and was killed on the way to Delhi.
- Ghiyasuddin Balban (1266-1284): a leader of the forty nobles who became Sultan after Nasiruddin Mahmud (last Sultan of the Slave dynasty); his reign had noble revolts and Mongol threats; he declared himself 'ঈশ্বৰৰ প্ৰতিনিধি' (the representative of God), so nobody could question the Sultan's power; he ruled very strictly, followed Islamic rules and encouraged learning. His harsh policy is said to be one reason for the later fall of Turkish rule.

Khilji dynasty (1290-1320): Jalaluddin Khilji founded it in 1290 (he had been governor of Samana); he won against the Mongols in 1292 and was killed in 1296 by his relative Allauddin.
Allauddin Khilji (1296-1316): the most famous and brave Turkish Sultan of Delhi; he was earlier governor of Kora and Oudh. He conquered Rajasthan, Gujarat, Ujjain, Malwa, Mewar and others with a strong army and became the unrivalled power of north India. His general Malik Kafur conquered Devagiri, Warangal, Dwarasamudra, Pandya and others, reaching Rameswaram; Allauddin was the first Delhi Sultan to conquer south India. Administrative reforms: he saw dangers to the Sultanate - weak spy system, drinking among people and the rich, free mixing of nobles (marriage and friendship), and nobles growing rich and powerful - and took very strict steps against them. He formed a permanent army (স্থায়ী সৈন্যবাহিনী), paid soldiers cash salaries, and introduced branding of horses and descriptive rolls; he created new posts for tax collection; he controlled prices and the market: Diwan-i-Riyasat and Shahna-i-Mandi were appointed to control supply and prices in the market, grain storage was arranged, and strict punishment stopped cheating and hoarding by middlemen. He supported learning and the arts: Ziauddin Barani, Amir Khusro and the Sufi saint Nizamuddin Auliya; built the city of Siri and the Alai Darwaza (near Qutub Minar), good examples of architecture. In his last days he fell physically and mentally ill and died in 1316; the Khilji rule ended soon.

Tughlaq dynasty (1320-1414): Khusru Khan killed Mubarak Shah and became Sultan under the name Nasiruddin Khusru Shah; Ghazi Malik removed him and became Sultan Ghiyasuddin Tughlaq, the first Sultan of the Tughlaq dynasty (rule until 1325).
Muhammad bin Tughlaq (1325-1351): his early name was Juna Khan; he was famous for his unusual ideas and actions, a man of strange character who lacked realistic planning, so many mishaps happened: (1) he moved the capital from Delhi to Devagiri (Daulatabad), about 1500 km away, because it was in the middle of the empire, but without planning; Delhi people were forced to go, many died and wealth was lost, and he ordered them back to Delhi; (2) token currency: to fill the shortage of silver he issued brass/copper coins; dishonest people made fake coins, foreign traders refused them, trade almost stopped and he lost a lot of money when silver coins were brought back; (3) revenue and tax: he took some good steps but drought and famine meant the royal treasury had to spend money and the plans failed; (4) Mongols attacked in 1328-29 up to Delhi and had to be paid a lot of wealth.
Firoz Shah Tughlaq (1351-1388): famous for welfare works and peace rather than war (peace and welfare of the people more than conquests); he did not build a strong army against foreign invaders. (Pages 30-31 of the book were not supplied, so for Firoz Shah and Timur use only well-known facts: Firoz built canals, new towns like Firozabad, Jaunpur and Hissar, hospitals, a charity department, and a marriage fund; Timur, the ruler of Samarkand, invaded in 1398-1399, plundered Delhi and killed many people, which badly weakened the Tughlaq rule.)
After the Tughlaqs: Syed dynasty, then Lodi dynasty. Bahlul Lodi founded the Lodi dynasty. Daulat Khan Lodi, governor of Punjab, invited Babur to attack India. In 1526 Babur defeated Ibrahim Lodi, the last Sultan of the Lodi dynasty, in the First Battle of Panipat; Lodi rule ended in Delhi and Mughal rule began. From 1192 to 1526 (over two centuries) five dynasties ruled Delhi: Slave, Khilji, Tughlaq, Syed and Lodi; the first three were Turkish Muslims, Syed and Lodi were Afghans.

Reasons for the fall of the Turko-Afghan (Sultanate) rule: (1) Turkish Sultans ruled in a self-willed, autocratic way and did not win the hearts of Indians, so there was no harmony between ruler and people; (2) the nobles and religious leaders grew strong and weakened the Sultans, and were responsible for much political disorder; (3) the feudal class grew strong and broke the unity and integrity of the country by setting up their own independence and power during weak Sultans; (4) the Sultans did not work for the people's welfare, so the people showed no respect or interest in them; (5) the Sultans lived luxurious lives while the people, burdened with heavy taxes, lived miserable lives; (6) wars were so many that a large treasury was needed for the army, and rulers like Firoz Shah did not build a permanent army as Allauddin did, so they could not meet foreign invaders or put down internal revolts in time; lastly, Muhammad bin Tughlaq's unwise rule, Timur's invasion, rivalry among Lodi rulers for power and Babur's invasion ended the Turko-Afghan rule in Delhi.

Answer keys for the exercise (Q1, one sentence each): ক Ghazni (in present Afghanistan). খ 1007 to 1027 (17 invasions, as the book says). গ the king of the north-west frontier who tried to resist Mahmud was the Hindushahi king (use the book's name if the student asks: the textbook lesson names him and his kingdom; if unsure say so). ঘ Somnath temple. ঙ Muhammad Ghori. চ through the Gomal pass. ছ 1191 and 1192. জ Qutbuddin Aibak. ঝ Iltutmish. ঞ the representative of God (ঈশ্বৰৰ প্ৰতিনিধি). ট Jalaluddin Khilji. ঠ 1296. ড Juna Khan. ঢ Samarkand (a kingdom of Central Asia). ণ the First Battle of Panipat.`,
      sections: [
        { title: 'অনুশীলনী', questions: [
          { id: 'ss7c2-1', no: 1, label: '1.', text: 'সম্পূৰ্ণ বাক্যত উত্তৰ দিয়া : (১×১৫=১৫)',
            parts: ['ক) সুলতান মামুদ কোন ৰাজ্যৰ সুলতান আছিল?', 'খ) কিমান খৃ.ৰ পৰা কিমান খৃ.লৈকে সুলতান মামুদে সৰ্বমুঠ ১৭বাৰ ভাৰত আক্ৰমণ কৰিছিল?', 'গ) সুলতান মামুদৰ আক্ৰমণক বাধা দিয়াৰ বাবে চেষ্টা চলোৱা ভাৰতৰ উত্তৰ-পশ্চিম সীমান্তৰ ৰজাজন আৰু তেওঁৰ ৰাজ্যখনৰ নাম লিখা।', 'ঘ) ১০২৫ খৃ.ত সুলতান মামুদে আক্ৰমণ কৰা ভাৰতৰ বিখ্যাত মন্দিৰটোৰ নাম কি আছিল?', 'ঙ) চাহাবুদ্দিন মহম্মদ নামৰ ব্যক্তিজন ইতিহাসৰ পাতত কি নামেৰে বিখ্যাত?', 'চ) মহম্মদ ঘোৰীয়ে কোন অংশেদি ভাৰতত প্ৰবেশ কৰিছিল?', 'ছ) তৰাইনৰ প্ৰথম আৰু দ্বিতীয় যুদ্ধ কোন কোন খৃ.ত সংঘটিত হৈছিল?', 'জ) ভাৰতত দাস বংশৰ প্ৰতিষ্ঠাপক সুলতানজনৰ নাম লিখা।', 'ঝ) কুতুবমিনাৰৰ নিৰ্মাণকাৰ্য্য কোনে সম্পূৰ্ণ কৰোৱাইছিল?', 'ঞ) গিয়াছুদ্দিন বলবনে নিজকে কি বুলি ঘোষণা কৰিছিল?', 'ট) খিলিজি বংশৰ প্ৰতিষ্ঠাপক সুলতানজনৰ নাম লিখা।', 'ঠ) কিমান খৃ.ত আল্লাউদ্দিন খিলিজি দিল্লীৰ সুলতান হৈছিল?', 'ড) ডেকাকালত মহম্মদ বিন টোগলক কি নামেৰে পৰিচিত আছিল?', 'ঢ) টাইমূৰ কোন ৰাজ্যৰ শাসনকৰ্তা আছিল?', 'ণ) ১৫২৬ খৃ.ত সংঘটিত হোৱা বিখ্যাত যুদ্ধখনৰ নাম লিখা।'] },
          { id: 'ss7c2-2', no: 2, label: '2.', text: 'যথাযথ উত্তৰ লিখা :',
            parts: ['ক) সুলতান মামুদৰ ভাৰত আক্ৰমণৰ উদ্দেশ্য সম্পৰ্কে এটা টোকা লিখা।', 'খ) সুলতান মামুদে সহজেই ভাৰত জয় কৰাৰ কাৰণ সম্পৰ্কে চমুৱাই লিখা।', 'গ) মহম্মদ ঘোৰীয়ে কিয় ভাৰত আক্ৰমণ কৰিছিল?', 'ঘ) তৰাইনৰ দ্বিতীয় যুদ্ধৰ ফলাফল ব্যাখ্যা কৰা।', 'ঙ) ফিৰোজ ছাহ টোগলকৰ জনহিতকৰ কামৰ বিষয়ে এটি বিৱৰণ লিখা।', 'চ) টাইমূৰৰ ভাৰত আক্ৰমণৰ বিষয়ে এটি চমু বিৱৰণ লিখা।'] },
          { id: 'ss7c2-3', no: 3, label: '3.', text: 'চমুটোকা লিখা :', parts: ['ক) কুতুবুদ্দিন আইবাক', 'খ) ইলতুৎমিছ', 'গ) ৰেজিয়া চুলতান', 'ঘ) গিয়াছুদ্দিন বলবন'] },
          { id: 'ss7c2-4', no: 4, label: '4.', text: 'চুলতান মামুদৰ ভাৰত আক্ৰমণৰ বিষয়ে বহলাই লিখা।' },
          { id: 'ss7c2-5', no: 5, label: '5.', text: 'মহম্মদ ঘোৰীৰ ভাৰত আক্ৰমণ আৰু ইয়াৰ ফলাফল সম্বন্ধে বুজাই লিখা।' },
          { id: 'ss7c2-6', no: 6, label: '6.', text: 'আল্লাউদ্দিন খিলিজিৰ প্ৰশাসনিক সংস্কাৰৰ বিষয়ে বুজাই লিখা।' },
          { id: 'ss7c2-7', no: 7, label: '7.', text: 'চুলতান মহম্মদ বিন টোগলকৰ ৰাজত্বকালৰ গুৰুত্বপূৰ্ণ ঘটনাৱলী সম্পৰ্কে এটি বিৱৰণ লিখা।' },
          { id: 'ss7c2-8', no: 8, label: '8.', text: 'দিল্লীত তুৰ্কী-চুলতান আমোলৰ পতনৰ কাৰণসমূহ বিশ্লেষণ কৰা।' },
          { id: 'ss7c2-9', no: 9, label: '9.', text: 'পাঠটোত থকা ইংৰাজী প্ৰতিশব্দসমূহৰ এখন তালিকা প্ৰস্তুত কৰা।' }
        ] }
      ]
    }
    ,{ no: 3, title: 'ভাৰতবৰ্ষত মোগল সাম্ৰাজ্যৰ প্ৰতিষ্ঠা—বাবৰৰ পৰা হুমায়ুনলৈকে', kind: 'ইতিহাস (History)', locked: true, sections: [] }
    ,{ no: 4, title: 'মোগলৰ অধীনত ভাৰত—আকবৰৰ পৰা ঔৰংজেবলৈকে', kind: 'ইতিহাস (History)', locked: true, sections: [] }
    ,{ no: 5, title: 'ভাৰতলৈ ইউৰোপীয়ৰ আগমন', kind: 'ইতিহাস (History)', locked: true, sections: [] }
    ,{ no: 6, title: 'ভাৰতত ইংৰাজৰ শাসন', kind: 'ইতিহাস (History)', locked: true, sections: [] }
    ,{ no: 7, title: 'ভাৰতত ইংৰাজ সাম্ৰাজ্য বিস্তাৰ আৰু সুদৃঢ়কৰণ', kind: 'ইতিহাস (History)', locked: true, sections: [] }
    ,{ no: 8, title: 'ভাৰতীয় ধৰ্ম সংস্কাৰ আন্দোলন বা ভক্তিবাদ', kind: 'ইতিহাস (History)', locked: true, sections: [] }
    ,{ no: 9, title: 'সংবিধান—আমাৰ অধিকাৰ, আমাৰ কৰ্তব্য', kind: 'পৌৰবিজ্ঞান আৰু অৰ্থবিজ্ঞান (Civics and Economics)', locked: true, sections: [] }
    ,{ no: 10, title: 'আমাৰ দেশৰ শাসন ব্যৱস্থা', kind: 'পৌৰবিজ্ঞান আৰু অৰ্থবিজ্ঞান (Civics and Economics)', locked: true, sections: [] }
    ,{ no: 11, title: 'উত্তৰ-পূৰ্বাঞ্চলৰ জনসংখ্যা', kind: 'পৌৰবিজ্ঞান আৰু অৰ্থবিজ্ঞান (Civics and Economics)', locked: true, sections: [] }
    ,{ no: 12, title: 'মানৱ সম্পদ আৰু ইয়াৰ উন্নয়ন', kind: 'পৌৰবিজ্ঞান আৰু অৰ্থবিজ্ঞান (Civics and Economics)', locked: true, sections: [] }
    ,{ no: 13, title: 'বিশ্ব-শান্তি আৰু আন্তৰ্জাতিক সহযোগিতা', kind: 'পৌৰবিজ্ঞান আৰু অৰ্থবিজ্ঞান (Civics and Economics)', locked: true, sections: [] }
    ,{ no: 14, title: 'পৃথিৱীৰ বিভিন্ন স্তৰ', kind: 'ভূগোল (Geography)', locked: true, sections: [] }
    ,{ no: 15, title: 'ভূ-অৱয়ৱ', kind: 'ভূগোল (Geography)', locked: true, sections: [] }
    ,{ no: 16, title: 'শিল আৰু মাটি', kind: 'ভূগোল (Geography)', locked: true, sections: [] }
    ,{ no: 17, title: 'বতৰ আৰু জলবায়ু', kind: 'ভূগোল (Geography)', locked: true, sections: [] }
    ,{ no: 18, title: 'উত্তৰ-পূৰ্ব ভাৰতৰ ভূগোল', kind: 'ভূগোল (Geography)', locked: true, sections: [] }
  ]
};
