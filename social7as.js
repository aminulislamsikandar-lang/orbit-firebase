// Class 7 Social Science (সমাজ বিজ্ঞান), Assamese medium. All 18 chapters of the book are listed (contents page: History 1-8, Civics and Economics 9-13, Geography 14-18); chapters 1 and 2 hold the textbook exercises ("অনুশীলনী").
// Chapters 3-18 hold practice questions written for Jonaki AI, NOT the textbook exercises: a teacher should check them against the AJB book.
// Question ids start with ss7c<chapter>- so they never clash with other courses. `context` is hidden from students and only sent to the AI; it holds notes in our own words.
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
      words: [
        ['অৱদান', 'contribution'], ['সীমান্ত', 'border'], ['বসতিস্থল', 'habitation'], ['অধিবাসী', 'residents'], ['প্ৰতিষ্ঠাপক', 'founder'],
        ['স্থায়ীভাৱে', 'permanently'], ['ৰাজধানী', 'capital'], ['দমন', 'suppress'], ['শ্ৰেষ্ঠত্ব', 'superiority'], ['ওচৰ-চুবুৰীয়া ৰাজ্য', 'neighbouring kingdom'],
        ['সাহসী', 'brave'], ['জ্ঞানী', 'wise'], ['দূৰদৰ্শী', 'visionary'], ['বশ্যতা', 'submission'], ['বৈবাহিক', 'matrimonial'],
        ['ৰাজবংশ', 'dynasty'], ['নতুন যুগ', 'new era'], ['থলুৱা', 'indigenous'], ['পৰাজয়', 'defeat'], ['বুৰঞ্জী', 'Buranji (chronicle)'],
        ['একাদিক্ৰমে', 'chronologically'], ['পৃষ্ঠপোষকতা', 'patronage'], ['সচেতনতা', 'awareness'], ['জনগোষ্ঠী', 'ethnic group'], ['উচ্চাকাংক্ষী', 'ambitious'],
        ['ঈৰ্ষাপৰায়ণা', 'jealous'], ['ৰাজবিষয়া', 'royal official'], ['ৰাজপাট', 'throne'], ['ফৈদ', 'clan'], ['বিদ্ৰোহ', 'rebellion / revolt'],
        ['ৰাজ্য বিস্তাৰ', 'expansion'], ['যুদ্ধ-বিগ্ৰহ', 'warfare'], ['ঐতিহাসিক গুৰুত্ব', 'historical importance'], ['আড়ম্বৰপূৰ্ণভাৱে', 'grandly'], ['আৰোহণ', 'ascend'],
        ['স্থানান্তৰ', 'transfer'], ['সংঘৰ্ষ', 'conflict'], ['অধিকাৰ', 'conquer'], ['কৰতলীয়া ৰজা', 'tributary king'], ['আক্ৰমণ', 'attack'],
        ['সমসাময়িক', 'contemporary'], ['প্ৰাণদণ্ড', 'execute'], ['গৌৰৱ', 'glory'], ['সমান মৰ্যাদা', 'equal status'], ['কূটনীতিজ্ঞ', 'diplomatic'],
        ['স্থানীয়', 'local'], ['আধিপত্য', 'dominance'], ['দমনমূলক নীতি', 'dominating principles'], ['ঐক্য', 'unity'], ['সংহতি', 'integrity']
      ],
      context: `Chapter 1: Ahom rule in Assam from the 13th to the 16th century. Notes in our own words from textbook pages 9-18. ${RULE}

Arrival: early 13th century, from the north-east, over the Pangsau pass of the Patkai hills. Ahoms are Tai people of the Mongolian race; main Tai homelands: present Myanmar, China and others. People of old Kamrup, impressed by their courage, called them 'অসম' (unequalled), which became অহম, then আহোম.
Sukapha (চুকাফা, 1228-1268), founder in old Assam's Saumarpith: started from Maolung (মাওলুং) in present Myanmar with 8 nobles and about 9000 people; reached Khamjang in 1228; stayed at several places (Namrup, Simaluguri and others); in 1253 set up the capital at Charaideo. Suppressed the Nagas harshly; was friendly with the Moran (king বডৌচা) and Borahi (king থাকুম্‌থা), married among them, and they accepted him. His rule: brave, wise, far-sighted; created two great offices, Borgohain (বৰগোহাঁই) and Burhagohain (বুঢ়াগোহাঁই), next to the king in honour and power; handled war and relations with neighbours himself; strict with offenders, generous to those who submitted; avoided needless wars. Importance: began a new era and a dynasty that ruled about 600 years; laid a firm base; local peoples accepted defeat; first to start writing Buranji (chronicles) in Assam, appointing learned men to record events in order. Died 1268.
Successors: Suteupha (died 1281; relations with Kacharis, war with Nara), Subinpha (1281-1293), Sukhangpha, Sukhrangpha, Sutupha. No king 1364-1369. After Sutupha, 1376-1380, Borgohain and Burhagohain ran the state for lack of a fit king.
Tyao Khamti (ত্যাওখামথি, 1380-1389): son of Sukhangpha; two queens; the elder was ambitious and jealous, misused royal power in his absence and drove out the pregnant younger queen; the king did not act against her; the angry nobles plotted and killed both. No king 1389-1397.
Sudangpha (চুডাংফা, 1397-1407), called Bamuni Kowar: son of the younger queen, born and brought up in a Brahmin family at Habung; found by a royal officer and enthroned. New capital Charagua on the Dihing near Sivasagar. First Hindu-Brahmanical influence among the Ahoms (gave court posts to his foster family; Hindu rites and festivals entered the court). Put down the Tipamia clan's revolt, made the Kamata king accept his authority by treaty, defeated the Aitonia and Khamjangia Nagas. After Sukapha the most important strong king so far. Five kings followed (1407-1497).
Suhungmung (চুহুংমুং, 1497-1539): moved the capital to Bakata on the Dihing, so called Dihingia Raja. 1504 Aitonia Naga revolt crushed. War with Chutiyas 1513-1523, kingdom annexed, post Sadiyakhowa Gohain created. Kachari wars 1526-1531: king Khunkhura fled Dimapur; Detsung made tributary king (থাপিত-সাঞ্চিত), later rebelled and was defeated; border reached from the Dhansiri to the Kalang; post Marangikhowa Gohain created. Bhuyans, Misimi, Adi and Mising accepted Ahom power.
Muslim invasions from Bengal (rulers Alauddin Hussain Shah 1493-1519 and successors): 1527, under Nusrat Shah (1519-1532), general Bar Ujir attacked, the FIRST Muslim invasion in Ahom rule, bravely repulsed. Soon after, general Bit Malik attacked; Ahoms won and he was killed. 1532, general Turbak came with a strong army with guns and cannons, camped at Singari; long fighting at Ghiladhari, Duimunisila, the Bharali river bank and elsewhere; Ahoms won completely; Turbak was captured and executed.
Importance of Suhungmung: glory spread across India; proved superior to Naga, Kachari, Koch and Manipur; kingdom became large and strong; first Ahom king to take a Hindu name (Swarganarayan); the address 'স্বৰ্গদেউ' and counting years by Shakabda began; created Borpatrogohain, equal to the other two Gohains (first holder: Prince Kancheng, কনচেং), plus Sadiyakhowa and Marangikhowa Gohain; writing Buranji in Assamese began; Assamese culture, literature and nation-building grew. He was brave, loved his people and was a skilled diplomat. The Ahoms respected local cultures and beliefs and built unity.
Prince clans: he set up four small states at Dihing, Charing, Tipam and Tungkhung under four sons, giving the clans Dihingia, Charingia, Tipamia, Tungkhungia (rulers of Charing and Tipam got the title 'ৰজা'). In all seven royal clans arose over time (these four, Samaguria, Namrupia, Parvatia), from which kings and officers were chosen.

Answer keys: Q1 ক Pangsau pass of the Patkai. খ Myanmar, China and others. গ Maolung. ঘ 1253. ঙ বডৌচা (Moran), থাকুম্‌থা (Borahi). চ Borgohain, Burhagohain. ছ 1364 to 1369. জ 1397. ঝ moved capital to Bakata on the Dihing. ঞ Suhungmung (1527). Q2 Sadiyakhowa Gohain, Marangikhowa Gohain (also the Borpatrogohain post). Q3 the four clans above, for convenient rule of the small states under his sons. Q8 list the Assamese terms with English words from the word list.`,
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
    ,{ no: 3, title: 'ভাৰতবৰ্ষত মোগল সাম্ৰাজ্যৰ প্ৰতিষ্ঠা—বাবৰৰ পৰা হুমায়ুনলৈকে', kind: 'ইতিহাস (History)',
      context: `Chapter 3 practice notes in our own words (not the textbook). ${RULE}

Babur (born 1483) won first Panipat 1526 against Ibrahim Lodi; Khanwa 1527 against Rana Sanga; Ghagra 1529; died 1530. Autobiography Baburnama, in Turki. Humayun ruled 1530-1540 and 1555-1556; lost Chausa 1539 and Kannauj 1540 to Sher Shah Suri. Sher Shah: silver rupiya, Grand Trunk Road repair and extension, land survey.`,
      sections: [
        { title: 'অনুশীলনৰ বাবে প্ৰশ্ন (পাঠ্যপুথিৰ অনুশীলনী নহয়)', questions: [
          { id: 'ss7c3-p1', no: 1, label: '1.', text: "বাবৰ কোন আছিল? তেওঁ কেনেকৈ ভাৰতত মোগল সাম্ৰাজ্য প্ৰতিষ্ঠা কৰিছিল?" },
          { id: 'ss7c3-p2', no: 2, label: '2.', text: "পাণিপথৰ প্ৰথম যুদ্ধ কেতিয়া আৰু কাৰ মাজত হৈছিল?" },
          { id: 'ss7c3-p3', no: 3, label: '3.', text: "খানুৱাৰ যুদ্ধৰ গুৰুত্ব লিখা।" },
          { id: 'ss7c3-p4', no: 4, label: '4.', text: "হুমায়ুনে ৰাজপাট হেৰুওৱাৰ কাৰণ কি আছিল?" },
          { id: 'ss7c3-p5', no: 5, label: '5.', text: "শ্বেৰ শ্বাহৰ শাসন সংস্কাৰৰ বিষয়ে লিখা।" },
          { id: 'ss7c3-p6', no: 6, label: '6.', text: "চমুটোকা লিখা : বাবৰনামা" },
          { id: 'ss7c3-p7', no: 7, label: '7.', text: "পাণিপথৰ যুদ্ধত বাবৰে কি নতুন যুদ্ধাস্ত্ৰ ব্যৱহাৰ কৰিছিল?" },
          { id: 'ss7c3-p8', no: 8, label: '8.', text: "হুমায়ুনে সিংহাসন পুনৰ কেতিয়া লাভ কৰে?" }
        ] }
      ] }
    ,{ no: 4, title: 'মোগলৰ অধীনত ভাৰত—আকবৰৰ পৰা ঔৰংজেবলৈকে', kind: 'ইতিহাস (History)',
      context: `Chapter 4 practice notes in our own words (not the textbook). ${RULE}

Akbar 1556-1605: second Panipat 1556 against Himu; ended jizya 1564; Mansabdari; Todar Mal land revenue; Din-i-Ilahi; Sulh-i-kul. Jahangir 1605-1627, Nur Jahan. Shah Jahan 1628-1658, Taj Mahal, Red Fort Delhi. Aurangzeb 1658-1707, reimposed jizya 1679, long Deccan wars.`,
      sections: [
        { title: 'অনুশীলনৰ বাবে প্ৰশ্ন (পাঠ্যপুথিৰ অনুশীলনী নহয়)', questions: [
          { id: 'ss7c4-p1', no: 1, label: '1.', text: "পাণিপথৰ দ্বিতীয় যুদ্ধৰ বিষয়ে লিখা।" },
          { id: 'ss7c4-p2', no: 2, label: '2.', text: "আকবৰৰ ধৰ্মনীতি কেনে আছিল?" },
          { id: 'ss7c4-p3', no: 3, label: '3.', text: "মনছবদাৰী ব্যৱস্থা কি?" },
          { id: 'ss7c4-p4', no: 4, label: '4.', text: "জাহাংগীৰৰ শাসনত নূৰজাহানৰ ভূমিকা কি আছিল?" },
          { id: 'ss7c4-p5', no: 5, label: '5.', text: "শ্বাহজাহানৰ স্থাপত্য কীৰ্তিৰ বিষয়ে লিখা।" },
          { id: 'ss7c4-p6', no: 6, label: '6.', text: "মোগল সাম্ৰাজ্যৰ পতনত ঔৰংজেবৰ নীতিৰ প্ৰভাৱ আলোচনা কৰা।" },
          { id: 'ss7c4-p7', no: 7, label: '7.', text: "আকবৰৰ ভূমি ৰাজহ ব্যৱস্থা কোনে সাজিছিল?" },
          { id: 'ss7c4-p8', no: 8, label: '8.', text: "ঔৰংজেবে জিজিয়া কৰ পুনৰ কেতিয়া আৰোপ কৰে?" }
        ] }
      ] }
    ,{ no: 5, title: 'ভাৰতলৈ ইউৰোপীয়ৰ আগমন', kind: 'ইতিহাস (History)',
      context: `Chapter 5 practice notes in our own words (not the textbook). ${RULE}

Constantinople fell 1453, land route became hard. Vasco da Gama reached Calicut 1498. Portuguese took Goa 1510 (Albuquerque). English East India Company 1600, Dutch 1602, French 1664 (Pondicherry their main centre).`,
      sections: [
        { title: 'অনুশীলনৰ বাবে প্ৰশ্ন (পাঠ্যপুথিৰ অনুশীলনী নহয়)', questions: [
          { id: 'ss7c5-p1', no: 1, label: '1.', text: "ইউৰোপীয়সকলে ভাৰতলৈ অহাৰ নতুন জলপথ কিয় বিচাৰিছিল?" },
          { id: 'ss7c5-p2', no: 2, label: '2.', text: "ভাস্ক’ দা গামা কেতিয়া আৰু ক’ত উপস্থিত হৈছিল?" },
          { id: 'ss7c5-p3', no: 3, label: '3.', text: "পৰ্তুগীজসকলৰ বিষয়ে চমুকৈ লিখা।" },
          { id: 'ss7c5-p4', no: 4, label: '4.', text: "ইংৰাজ ইষ্ট ইণ্ডিয়া কোম্পানী কেতিয়া আৰু কি উদ্দেশ্যে গঠন হৈছিল?" },
          { id: 'ss7c5-p5', no: 5, label: '5.', text: "ভাৰতত ফৰাচীসকলৰ প্ৰধান কেন্দ্ৰ কি আছিল?" },
          { id: 'ss7c5-p6', no: 6, label: '6.', text: "ইংৰাজ আৰু ফৰাচীৰ মাজত সংঘৰ্ষ কিয় হৈছিল?" },
          { id: 'ss7c5-p7', no: 7, label: '7.', text: "ডাচ্চ ইষ্ট ইণ্ডিয়া কোম্পানী কেতিয়া গঠন হয়?" },
          { id: 'ss7c5-p8', no: 8, label: '8.', text: "গোৱা দখল কৰা পৰ্তুগীজ শাসনকৰ্তাজন কোন?" }
        ] }
      ] }
    ,{ no: 6, title: 'ভাৰতত ইংৰাজৰ শাসন', kind: 'ইতিহাস (History)',
      context: `Chapter 6 practice notes in our own words (not the textbook). ${RULE}

Plassey 1757: Clive defeated Siraj-ud-Daulah, Mir Jafar's betrayal. Buxar 1764: against Mir Qasim, Shuja-ud-Daulah, Shah Alam II. 1765 Diwani of Bengal, Bihar, Orissa; dual government till 1772. 1773 Regulating Act.`,
      sections: [
        { title: 'অনুশীলনৰ বাবে প্ৰশ্ন (পাঠ্যপুথিৰ অনুশীলনী নহয়)', questions: [
          { id: 'ss7c6-p1', no: 1, label: '1.', text: "পলাশীৰ যুদ্ধ কেতিয়া হৈছিল আৰু ইয়াৰ ফলাফল কি আছিল?" },
          { id: 'ss7c6-p2', no: 2, label: '2.', text: "বক্সাৰৰ যুদ্ধৰ গুৰুত্ব লিখা।" },
          { id: 'ss7c6-p3', no: 3, label: '3.', text: "দেৱানী লাভ বুলিলে কি বুজা?" },
          { id: 'ss7c6-p4', no: 4, label: '4.', text: "দ্বৈত শাসন ব্যৱস্থা কি আছিল?" },
          { id: 'ss7c6-p5', no: 5, label: '5.', text: "ৰবাৰ্ট ক্লাইভ কোন আছিল?" },
          { id: 'ss7c6-p6', no: 6, label: '6.', text: "১৭৭৩ চনৰ ৰেগুলেটিং আইন কিয় প্ৰণয়ন কৰা হৈছিল?" },
          { id: 'ss7c6-p7', no: 7, label: '7.', text: "পলাশীৰ যুদ্ধত কোনে বিশ্বাসঘাতকতা কৰিছিল?" },
          { id: 'ss7c6-p8', no: 8, label: '8.', text: "বক্সাৰৰ যুদ্ধত ইংৰাজৰ বিপক্ষে কোন কোন আছিল?" }
        ] }
      ] }
    ,{ no: 7, title: 'ভাৰতত ইংৰাজ সাম্ৰাজ্য বিস্তাৰ আৰু সুদৃঢ়কৰণ', kind: 'ইতিহাস (History)',
      context: `Chapter 7 practice notes in our own words (not the textbook). ${RULE}

1772-1835: Warren Hastings; Permanent Settlement 1793 (Cornwallis); Fourth Anglo-Mysore war 1799, Tipu Sultan died; Wellesley Subsidiary Alliance 1798; Anglo-Maratha wars ended 1818; Treaty of Yandabo 1826 brought Assam under the British; Bentinck banned sati 1829; English education 1835.`,
      sections: [
        { title: 'অনুশীলনৰ বাবে প্ৰশ্ন (পাঠ্যপুথিৰ অনুশীলনী নহয়)', questions: [
          { id: 'ss7c7-p1', no: 1, label: '1.', text: "অধীনতামূলক মিত্ৰতা নীতি কি আছিল?" },
          { id: 'ss7c7-p2', no: 2, label: '2.', text: "চিৰস্থায়ী বন্দোবস্ত কোনে আৰু কেতিয়া প্ৰৱৰ্তন কৰিছিল?" },
          { id: 'ss7c7-p3', no: 3, label: '3.', text: "টিপু চুলতানে ইংৰাজৰ বিৰুদ্ধে কেনেদৰে যুঁজিছিল?" },
          { id: 'ss7c7-p4', no: 4, label: '4.', text: "ইয়াণ্ডাবু সন্ধি কেতিয়া হৈছিল আৰু অসমৰ ওপৰত ইয়াৰ প্ৰভাৱ কি আছিল?" },
          { id: 'ss7c7-p5', no: 5, label: '5.', text: "লৰ্ড উইলিয়াম বেণ্টিংকৰ সংস্কাৰসমূহ লিখা।" },
          { id: 'ss7c7-p6', no: 6, label: '6.', text: "ইংৰাজ সাম্ৰাজ্য বিস্তাৰৰ কাৰণসমূহ আলোচনা কৰা।" },
          { id: 'ss7c7-p7', no: 7, label: '7.', text: "অধীনতামূলক মিত্ৰতা নীতি কোনে প্ৰৱৰ্তন কৰিছিল?" },
          { id: 'ss7c7-p8', no: 8, label: '8.', text: "টিপু চুলতান ক’ৰ শাসক আছিল?" }
        ] }
      ] }
    ,{ no: 8, title: 'ভাৰতীয় ধৰ্ম সংস্কাৰ আন্দোলন বা ভক্তিবাদ', kind: 'ইতিহাস (History)',
      context: `Chapter 8 practice notes in our own words (not the textbook). ${RULE}

Bhakti: devotion to one God, equality, local languages. Ramananda, Kabir, Guru Nanak, Chaitanya, Mirabai. Srimanta Sankaradeva (1449-1568): Eka Sarana Nama Dharma, Kirtan Ghosha, Namghar, Satra, Bhaona; disciple Madhabdev wrote Nam Ghosha. Sufi saints: Azan Fakir in Assam.`,
      sections: [
        { title: 'অনুশীলনৰ বাবে প্ৰশ্ন (পাঠ্যপুথিৰ অনুশীলনী নহয়)', questions: [
          { id: 'ss7c8-p1', no: 1, label: '1.', text: "ভক্তি আন্দোলনৰ মূল কথাখিনি কি আছিল?" },
          { id: 'ss7c8-p2', no: 2, label: '2.', text: "শ্ৰীমন্ত শংকৰদেৱৰ অৱদানৰ বিষয়ে লিখা।" },
          { id: 'ss7c8-p3', no: 3, label: '3.', text: "মাধৱদেৱ কোন আছিল?" },
          { id: 'ss7c8-p4', no: 4, label: '4.', text: "নামঘৰ আৰু সত্ৰই অসমীয়া সমাজত কি ভূমিকা পালন কৰিছে?" },
          { id: 'ss7c8-p5', no: 5, label: '5.', text: "কবীৰ আৰু গুৰু নানকৰ শিক্ষা লিখা।" },
          { id: 'ss7c8-p6', no: 6, label: '6.', text: "আজান ফকীৰ কিয় বিখ্যাত?" },
          { id: 'ss7c8-p7', no: 7, label: '7.', text: "শংকৰদেৱৰ জন্ম আৰু মৃত্যুৰ চন লিখা।" },
          { id: 'ss7c8-p8', no: 8, label: '8.', text: "শিখ ধৰ্মৰ প্ৰতিষ্ঠাপক কোন?" }
        ] }
      ] }
    ,{ no: 9, title: 'সংবিধান—আমাৰ অধিকাৰ, আমাৰ কৰ্তব্য', kind: 'পৌৰবিজ্ঞান আৰু অৰ্থবিজ্ঞান (Civics and Economics)',
      context: `Chapter 9 practice notes in our own words (not the textbook). ${RULE}

Constitution adopted 26 November 1949, in force 26 January 1950. Drafting Committee chairman B. R. Ambedkar. Six Fundamental Rights: equality, freedom, against exploitation, freedom of religion, cultural and educational, constitutional remedies. Right to education (Article 21A) for ages 6-14. Fundamental Duties in Article 51A, eleven now.`,
      sections: [
        { title: 'অনুশীলনৰ বাবে প্ৰশ্ন (পাঠ্যপুথিৰ অনুশীলনী নহয়)', questions: [
          { id: 'ss7c9-p1', no: 1, label: '1.', text: "সংবিধান কি?" },
          { id: 'ss7c9-p2', no: 2, label: '2.', text: "ভাৰতৰ সংবিধান কেতিয়া গৃহীত হয় আৰু কেতিয়াৰ পৰা বলবৎ হয়?" },
          { id: 'ss7c9-p3', no: 3, label: '3.', text: "মৌলিক অধিকাৰ কেইটা আৰু কি কি?" },
          { id: 'ss7c9-p4', no: 4, label: '4.', text: "শিক্ষাৰ অধিকাৰৰ বিষয়ে লিখা।" },
          { id: 'ss7c9-p5', no: 5, label: '5.', text: "নাগৰিকৰ যিকোনো পাঁচটা মৌলিক কৰ্তব্য লিখা।" },
          { id: 'ss7c9-p6', no: 6, label: '6.', text: "অধিকাৰ আৰু কৰ্তব্যৰ সম্পৰ্ক বুজাই লিখা।" },
          { id: 'ss7c9-p7', no: 7, label: '7.', text: "সংবিধানৰ খচৰা সমিতিৰ অধ্যক্ষ কোন আছিল?" },
          { id: 'ss7c9-p8', no: 8, label: '8.', text: "মৌলিক কৰ্তব্য কেইটা?" }
        ] }
      ] }
    ,{ no: 10, title: 'আমাৰ দেশৰ শাসন ব্যৱস্থা', kind: 'পৌৰবিজ্ঞান আৰু অৰ্থবিজ্ঞান (Civics and Economics)',
      context: `Chapter 10 practice notes in our own words (not the textbook). ${RULE}

Three organs: legislature, executive, judiciary. Parliament: President, Lok Sabha, Rajya Sabha. Lok Sabha minimum age 25, Rajya Sabha 30. President is head of state; Prime Minister heads government. State: Governor, Chief Minister, Legislative Assembly (MLA minimum 25). Supreme Court is highest court; Gauhati High Court. Local: Panchayati Raj, municipality. Voting age 18.`,
      sections: [
        { title: 'অনুশীলনৰ বাবে প্ৰশ্ন (পাঠ্যপুথিৰ অনুশীলনী নহয়)', questions: [
          { id: 'ss7c10-p1', no: 1, label: '1.', text: "চৰকাৰৰ তিনিটা অংগ কি কি?" },
          { id: 'ss7c10-p2', no: 2, label: '2.', text: "ভাৰতৰ সংসদ কেনেকৈ গঠিত?" },
          { id: 'ss7c10-p3', no: 3, label: '3.', text: "লোকসভা আৰু ৰাজ্যসভাৰ সদস্য হ’বলৈ কমেও কিমান বয়স লাগে?" },
          { id: 'ss7c10-p4', no: 4, label: '4.', text: "ৰাজ্যপাল আৰু মুখ্যমন্ত্ৰীৰ কাম লিখা।" },
          { id: 'ss7c10-p5', no: 5, label: '5.', text: "ভাৰতৰ ন্যায়পালিকাৰ বিষয়ে লিখা।" },
          { id: 'ss7c10-p6', no: 6, label: '6.', text: "পঞ্চায়তী ৰাজ ব্যৱস্থা কি?" },
          { id: 'ss7c10-p7', no: 7, label: '7.', text: "ভোটাধিকাৰৰ বাবে ন্যূনতম বয়স কিমান?" },
          { id: 'ss7c10-p8', no: 8, label: '8.', text: "অসমৰ উচ্চ ন্যায়ালয়খনৰ নাম কি?" }
        ] }
      ] }
    ,{ no: 11, title: 'উত্তৰ-পূৰ্বাঞ্চলৰ জনসংখ্যা', kind: 'পৌৰবিজ্ঞান আৰু অৰ্থবিজ্ঞান (Civics and Economics)',
      context: `Chapter 11 practice notes in our own words (not the textbook). ${RULE}

Census 2011. Eight north-eastern states: Assam (about 3.12 crore, the most; density 398), Sikkim (about 6.1 lakh, the fewest), Arunachal Pradesh (lowest density, 17). Literacy: Mizoram about 91 percent, Tripura about 87, Assam about 72. Causes of uneven population: land form, climate, jobs, transport, migration.`,
      sections: [
        { title: 'অনুশীলনৰ বাবে প্ৰশ্ন (পাঠ্যপুথিৰ অনুশীলনী নহয়)', questions: [
          { id: 'ss7c11-p1', no: 1, label: '1.', text: "জনঘনত্ব বুলিলে কি বুজা?" },
          { id: 'ss7c11-p2', no: 2, label: '2.', text: "উত্তৰ-পূৰ্বাঞ্চলৰ কোনখন ৰাজ্যৰ জনসংখ্যা আটাইতকৈ বেছি আৰু কোনখনৰ আটাইতকৈ কম?" },
          { id: 'ss7c11-p3', no: 3, label: '3.', text: "উত্তৰ-পূৰ্বাঞ্চলত জনবসতি অসমান হোৱাৰ কাৰণ লিখা।" },
          { id: 'ss7c11-p4', no: 4, label: '4.', text: "জনসংখ্যা বৃদ্ধিৰ কাৰণসমূহ কি কি?" },
          { id: 'ss7c11-p5', no: 5, label: '5.', text: "দ্ৰুত জনসংখ্যা বৃদ্ধিৰ ফলত কি কি সমস্যা হয়?" },
          { id: 'ss7c11-p6', no: 6, label: '6.', text: "লোকপিয়ল কি? ই কিমান বছৰৰ মূৰে মূৰে হয়?" },
          { id: 'ss7c11-p7', no: 7, label: '7.', text: "২০১১ চনত অসমৰ জনঘনত্ব কিমান আছিল?" },
          { id: 'ss7c11-p8', no: 8, label: '8.', text: "উত্তৰ-পূৰ্বাঞ্চলৰ কোনখন ৰাজ্যৰ জনঘনত্ব আটাইতকৈ কম?" }
        ] }
      ] }
    ,{ no: 12, title: 'মানৱ সম্পদ আৰু ইয়াৰ উন্নয়ন', kind: 'পৌৰবিজ্ঞান আৰু অৰ্থবিজ্ঞান (Civics and Economics)',
      context: `Chapter 12 practice notes in our own words (not the textbook). ${RULE}

Human resource: people with their knowledge, skill and health. Developed by education, health care, training. Literacy, life expectancy and income are used to measure human development.`,
      sections: [
        { title: 'অনুশীলনৰ বাবে প্ৰশ্ন (পাঠ্যপুথিৰ অনুশীলনী নহয়)', questions: [
          { id: 'ss7c12-p1', no: 1, label: '1.', text: "মানৱ সম্পদ কি?" },
          { id: 'ss7c12-p2', no: 2, label: '2.', text: "মানৱ সম্পদক কিয় আটাইতকৈ মূল্যৱান সম্পদ বোলা হয়?" },
          { id: 'ss7c12-p3', no: 3, label: '3.', text: "মানৱ সম্পদ উন্নয়নত শিক্ষাৰ ভূমিকা লিখা।" },
          { id: 'ss7c12-p4', no: 4, label: '4.', text: "স্বাস্থ্যই মানৱ সম্পদৰ ওপৰত কেনেদৰে প্ৰভাৱ পেলায়?" },
          { id: 'ss7c12-p5', no: 5, label: '5.', text: "দক্ষতা বিকাশৰ প্ৰয়োজন কিয়?" },
          { id: 'ss7c12-p6', no: 6, label: '6.', text: "নিবনুৱা সমস্যা সমাধানৰ কেইটামান উপায় লিখা।" },
          { id: 'ss7c12-p7', no: 7, label: '7.', text: "মানৱ উন্নয়ন জুখিবলৈ কি কি সূচক লোৱা হয়?" },
          { id: 'ss7c12-p8', no: 8, label: '8.', text: "সাক্ষৰতা বুলিলে কি বুজা?" }
        ] }
      ] }
    ,{ no: 13, title: 'বিশ্ব-শান্তি আৰু আন্তৰ্জাতিক সহযোগিতা', kind: 'পৌৰবিজ্ঞান আৰু অৰ্থবিজ্ঞান (Civics and Economics)',
      context: `Chapter 13 practice notes in our own words (not the textbook). ${RULE}

United Nations founded 24 October 1945, headquarters New York, 193 members. Aims: peace, security, friendly relations, cooperation, human rights. Organs: General Assembly, Security Council (5 permanent: USA, UK, France, Russia, China), Economic and Social Council, Trusteeship Council, International Court of Justice (The Hague), Secretariat. Agencies: UNESCO, UNICEF, WHO. India: Panchsheel 1954, non-alignment.`,
      sections: [
        { title: 'অনুশীলনৰ বাবে প্ৰশ্ন (পাঠ্যপুথিৰ অনুশীলনী নহয়)', questions: [
          { id: 'ss7c13-p1', no: 1, label: '1.', text: "ৰাষ্ট্ৰসংঘ কেতিয়া আৰু কিয় প্ৰতিষ্ঠা হৈছিল?" },
          { id: 'ss7c13-p2', no: 2, label: '2.', text: "ৰাষ্ট্ৰসংঘৰ মুখ্য অংগ কেইটা আৰু কি কি?" },
          { id: 'ss7c13-p3', no: 3, label: '3.', text: "নিৰাপত্তা পৰিষদৰ স্থায়ী সদস্য ৰাষ্ট্ৰ কেইখন?" },
          { id: 'ss7c13-p4', no: 4, label: '4.', text: "ইউনিচেফ আৰু বিশ্ব স্বাস্থ্য সংস্থাৰ কাম লিখা।" },
          { id: 'ss7c13-p5', no: 5, label: '5.', text: "পঞ্চশীল নীতি কি?" },
          { id: 'ss7c13-p6', no: 6, label: '6.', text: "বিশ্ব-শান্তি ৰক্ষাত ভাৰতৰ ভূমিকা লিখা।" },
          { id: 'ss7c13-p7', no: 7, label: '7.', text: "ৰাষ্ট্ৰসংঘৰ মুখ্য কাৰ্যালয় ক’ত?" },
          { id: 'ss7c13-p8', no: 8, label: '8.', text: "আন্তৰ্জাতিক ন্যায়ালয় ক’ত অৱস্থিত?" }
        ] }
      ] }
    ,{ no: 14, title: 'পৃথিৱীৰ বিভিন্ন স্তৰ', kind: 'ভূগোল (Geography)',
      context: `Chapter 14 practice notes in our own words (not the textbook). ${RULE}

Layers of the earth: crust (thinnest), mantle, core (outer core liquid, inner core solid; iron and nickel, NiFe). Crust parts: SiAl (continents), SiMa (ocean floor). Spheres: lithosphere, hydrosphere, atmosphere, biosphere. Atmosphere: troposphere, stratosphere (ozone), mesosphere, thermosphere.`,
      sections: [
        { title: 'অনুশীলনৰ বাবে প্ৰশ্ন (পাঠ্যপুথিৰ অনুশীলনী নহয়)', questions: [
          { id: 'ss7c14-p1', no: 1, label: '1.', text: "পৃথিৱীৰ অভ্যন্তৰভাগৰ স্তৰ কেইটা আৰু কি কি?" },
          { id: 'ss7c14-p2', no: 2, label: '2.', text: "ভূত্বক কি?" },
          { id: 'ss7c14-p3', no: 3, label: '3.', text: "পৃথিৱীৰ কেন্দ্ৰভাগ কি কি পদাৰ্থেৰে গঠিত?" },
          { id: 'ss7c14-p4', no: 4, label: '4.', text: "জৈৱমণ্ডল বুলিলে কি বুজা?" },
          { id: 'ss7c14-p5', no: 5, label: '5.', text: "বায়ুমণ্ডলৰ স্তৰসমূহৰ নাম লিখা।" },
          { id: 'ss7c14-p6', no: 6, label: '6.', text: "অ’জন স্তৰে আমাক কেনেদৰে ৰক্ষা কৰে?" },
          { id: 'ss7c14-p7', no: 7, label: '7.', text: "অ’জন স্তৰ কোনটো স্তৰত থাকে?" },
          { id: 'ss7c14-p8', no: 8, label: '8.', text: "মহাদেশীয় ভূত্বকক কি বোলা হয়?" }
        ] }
      ] }
    ,{ no: 15, title: 'ভূ-অৱয়ৱ', kind: 'ভূগোল (Geography)',
      context: `Chapter 15 practice notes in our own words (not the textbook). ${RULE}

Major landforms: mountains, plateaus, plains. Mountain types: fold (Himalaya), block, volcanic. Tibetan plateau is the highest. Plains formed by river deposits are alluvial (Brahmaputra valley), good for farming and settlement. Internal forces: earthquake, volcano; external: rivers, wind, glaciers.`,
      sections: [
        { title: 'অনুশীলনৰ বাবে প্ৰশ্ন (পাঠ্যপুথিৰ অনুশীলনী নহয়)', questions: [
          { id: 'ss7c15-p1', no: 1, label: '1.', text: "পৃথিৱীৰ প্ৰধান ভূ-অৱয়ৱ কেইটা কি কি?" },
          { id: 'ss7c15-p2', no: 2, label: '2.', text: "ভাঁজ পৰ্বত কেনেকৈ সৃষ্টি হয়? এটা উদাহৰণ দিয়া।" },
          { id: 'ss7c15-p3', no: 3, label: '3.', text: "মালভূমি কাক বোলে?" },
          { id: 'ss7c15-p4', no: 4, label: '4.', text: "পলসুৱা সমভূমি কেনেকৈ গঠিত হয়?" },
          { id: 'ss7c15-p5', no: 5, label: '5.', text: "সমভূমিত জনবসতি ঘন কিয়?" },
          { id: 'ss7c15-p6', no: 6, label: '6.', text: "নদীয়ে ভূ-পৃষ্ঠৰ পৰিৱৰ্তন কেনেদৰে ঘটায়?" },
          { id: 'ss7c15-p7', no: 7, label: '7.', text: "পৃথিৱীৰ আটাইতকৈ ওখ মালভূমি কোনখন?" },
          { id: 'ss7c15-p8', no: 8, label: '8.', text: "অসমৰ ব্ৰহ্মপুত্ৰ উপত্যকা কি ধৰণৰ ভূ-অৱয়ৱ?" }
        ] }
      ] }
    ,{ no: 16, title: 'শিল আৰু মাটি', kind: 'ভূগোল (Geography)',
      context: `Chapter 16 practice notes in our own words (not the textbook). ${RULE}

Three rock types: igneous (cooled magma, granite, basalt), sedimentary (layers of deposits, sandstone, limestone, may hold fossils), metamorphic (changed by heat and pressure: limestone to marble). Soil forms by weathering of rock plus humus. Soils of India: alluvial, black, red, laterite. Conservation: afforestation, terrace farming.`,
      sections: [
        { title: 'অনুশীলনৰ বাবে প্ৰশ্ন (পাঠ্যপুথিৰ অনুশীলনী নহয়)', questions: [
          { id: 'ss7c16-p1', no: 1, label: '1.', text: "শিল কেইবিধ আৰু কি কি?" },
          { id: 'ss7c16-p2', no: 2, label: '2.', text: "আগ্নেয় শিল কেনেকৈ সৃষ্টি হয়? উদাহৰণ দিয়া।" },
          { id: 'ss7c16-p3', no: 3, label: '3.', text: "পাললিক শিলত জীৱাশ্ম কিয় পোৱা যায়?" },
          { id: 'ss7c16-p4', no: 4, label: '4.', text: "ৰূপান্তৰিত শিল কাক বোলে?" },
          { id: 'ss7c16-p5', no: 5, label: '5.', text: "মাটি কেনেকৈ গঠন হয়?" },
          { id: 'ss7c16-p6', no: 6, label: '6.', text: "ভূমিস্খলন আৰু মাটিৰ ক্ষয় ৰোধ কৰাৰ উপায় লিখা।" },
          { id: 'ss7c16-p7', no: 7, label: '7.', text: "চূণশিল ৰূপান্তৰিত হৈ কি হয়?" },
          { id: 'ss7c16-p8', no: 8, label: '8.', text: "ভাৰতৰ চাৰিবিধ মাটিৰ নাম লিখা।" }
        ] }
      ] }
    ,{ no: 17, title: 'বতৰ আৰু জলবায়ু', kind: 'ভূগোল (Geography)',
      context: `Chapter 17 practice notes in our own words (not the textbook). ${RULE}

Weather is the short-term state of the atmosphere; climate is the average over a long period, usually 30 years or more. Elements: temperature, rainfall, humidity, air pressure, wind. Factors: latitude, altitude, distance from sea, winds, mountains. India has a monsoon climate. Instruments: thermometer, barometer, rain gauge.`,
      sections: [
        { title: 'অনুশীলনৰ বাবে প্ৰশ্ন (পাঠ্যপুথিৰ অনুশীলনী নহয়)', questions: [
          { id: 'ss7c17-p1', no: 1, label: '1.', text: "বতৰ আৰু জলবায়ুৰ মাজৰ পাৰ্থক্য লিখা।" },
          { id: 'ss7c17-p2', no: 2, label: '2.', text: "বতৰৰ উপাদানসমূহ কি কি?" },
          { id: 'ss7c17-p3', no: 3, label: '3.', text: "জলবায়ুক প্ৰভাৱিত কৰা কাৰকসমূহ লিখা।" },
          { id: 'ss7c17-p4', no: 4, label: '4.', text: "মৌচুমী বায়ু কি?" },
          { id: 'ss7c17-p5', no: 5, label: '5.', text: "উচ্চতা বাঢ়িলে উষ্ণতা কিয় কমে?" },
          { id: 'ss7c17-p6', no: 6, label: '6.', text: "উষ্ণতা, বায়ুচাপ আৰু বৰষুণ জুখিবলৈ কি কি যন্ত্ৰ ব্যৱহাৰ কৰা হয়?" },
          { id: 'ss7c17-p7', no: 7, label: '7.', text: "জলবায়ু নিৰ্ধাৰণ কৰিবলৈ সাধাৰণতে কিমান বছৰৰ গড় লোৱা হয়?" },
          { id: 'ss7c17-p8', no: 8, label: '8.', text: "ভাৰতৰ জলবায়ু কি ধৰণৰ?" }
        ] }
      ] }
    ,{ no: 18, title: 'উত্তৰ-পূৰ্ব ভাৰতৰ ভূগোল', kind: 'ভূগোল (Geography)',
      context: `Chapter 18 practice notes in our own words (not the textbook). ${RULE}

Eight states: Arunachal Pradesh, Assam, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim, Tripura. Neighbours: China, Bhutan, Nepal, Myanmar, Bangladesh. Main rivers Brahmaputra and Barak. Loktak lake in Manipur; Majuli river island in Assam; Kangchenjunga (8586 m) in Sikkim; Mawsynram very high rainfall. Kaziranga: one-horned rhino. Products: tea, oil, coal.`,
      sections: [
        { title: 'অনুশীলনৰ বাবে প্ৰশ্ন (পাঠ্যপুথিৰ অনুশীলনী নহয়)', questions: [
          { id: 'ss7c18-p1', no: 1, label: '1.', text: "উত্তৰ-পূৰ্ব ভাৰতৰ ৰাজ্যকেইখনৰ নাম লিখা।" },
          { id: 'ss7c18-p2', no: 2, label: '2.', text: "উত্তৰ-পূৰ্ব ভাৰতৰ সীমাত থকা দেশসমূহ কি কি?" },
          { id: 'ss7c18-p3', no: 3, label: '3.', text: "ব্ৰহ্মপুত্ৰ নদীৰ গুৰুত্ব লিখা।" },
          { id: 'ss7c18-p4', no: 4, label: '4.', text: "উত্তৰ-পূৰ্বাঞ্চলৰ জলবায়ু কেনে?" },
          { id: 'ss7c18-p5', no: 5, label: '5.', text: "চমুটোকা লিখা : লোকটাক হ্ৰদ আৰু মাজুলী" },
          { id: 'ss7c18-p6', no: 6, label: '6.', text: "এই অঞ্চলৰ প্ৰধান প্ৰাকৃতিক সম্পদসমূহ কি কি?" },
          { id: 'ss7c18-p7', no: 7, label: '7.', text: "উত্তৰ-পূৰ্ব ভাৰতৰ সৰ্বোচ্চ শৃংগ কোনটো?" },
          { id: 'ss7c18-p8', no: 8, label: '8.', text: "অতি বেছি বৰষুণৰ বাবে বিখ্যাত মেঘালয়ৰ ঠাইখনৰ নাম কি?" }
        ] }
      ] }
  ]
};
