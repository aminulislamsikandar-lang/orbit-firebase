// Class 10 SEBA Assamese MIL (Assamese medium), textbook "Asomiya Sahitya Chayanika (Natun)", Part 2.
// Question ids start with as10c<chapter>- so they never clash with other courses.
// `context` on a chapter is hidden from students and only sent to the AI. It holds notes written in our own words, never the poem or prose text.
// Chapters with `locked: true` (and no sections) show a lock in the index until their notes and questions are added.
// Built: chapters 1-16, the whole prescribed textbook (বৰগীত, জিকিৰ, প্ৰশস্তি, মই অসমীয়া, দৃশ্যান্তৰ, উদ্যোগী হওঁ আহাঁ, ভাৰতীয় সংস্কৃতি, অসমৰ জনগোষ্ঠীৰ গাঁথনি আৰু সংস্কৃতি, ইণ্টাৰনেটৰ তিতা–মিঠা, অৰুণিমা সিনহা). Add the next chapter as a CHn object below and put it in OPEN.
const C = ['বৰগীত', 'জিকিৰ', 'প্ৰশস্তি', 'মই অসমীয়া', 'দৃশ্যান্তৰ', 'উদ্যোগী হওঁ আহাঁ', 'ভাৰতীয় সংস্কৃতি', 'অসমৰ জনগোষ্ঠীৰ গাঁথনি আৰু সংস্কৃতি', 'ইণ্টাৰনেটৰ তিতা–মিঠা', 'অৰুণিমা সিনহা', 'অৰণ্য যাত্ৰা', 'পাৰস্যত এভুমুখি', 'কানাইৰ চাতুৰী', 'ধৰ ঝাড়ু ধৰ ভাই', 'বিষাদযোগ', 'প্ৰাচীন ভাৰতীয় শিক্ষা', 'ঋজুভাৰতী'];
const X = [['বৈচিত্ৰ্যময় অসম', 'দ্ৰুত পাঠ'], ['ব্যাকৰণ', 'ব্যাকৰণ'], ['আবেদন আৰু প্ৰতিবেদন লিখন', 'ৰচনা'], ['ৰচনা', 'ৰচনা'], ['ভাৱ সম্প্ৰসাৰণ', 'ৰচনা']];

const NOTES1 = `Chapter 1 "বৰগীত" (Borgeet / barget), ৰাগ: বসন্ত (Raag Basanta), by শ্ৰীশ্ৰীমাধৱদেৱ (Madhavdev). Textbook: Asomiya Sahitya Chayanika (Natun), Class X, Group A (compulsory), poem, pages 1-4. Notes for the AI, written in our own words. Never recite or copy the song; explain it in simple Assamese.

THE SONG IN OUR WORDS
Refrain (ধ্ৰুৱ): the singer calls Hari "father" (বাপ) and says he has come to take shelter at his feet. He begs Hari, whom he also calls his friend (বান্ধৱ), never to leave him, neither in life nor in death.
Verses (পদ), in order:
1. Great yogis like Sanaka and Sananda keep meditating on Hari, and the scriptures (নিগম) look for him in every way but cannot find his limit.
2. Even a thousand mouths cannot reach the end of his greatness, so how can a lowly person like the singer ever know his glory? (Extra, not in the book: a thousand mouths is often linked with Ananta / Sesh, the serpent with a thousand hoods. Give this only as extra.)
3. The singer is troubled and helpless because he is caught in worldly sorrow and worldly desires (বিষয় বিকলে). He asks Hari to rescue him and give him a place at his lotus feet.
4. Hari's two feet are his greatest wealth. For a devotee, Hari himself is life.
5. Hari is an ocean of mercy. The singer asks him to show mercy just once, saying he has come to his shelter in deep distress.
6. He asks Narayan to be merciful and cut the rope of attachment (মোহ-পাশ) that ties him.
7. Last line (ভণিতা, the poet's signature, normal in a borgeet): Madhava says he is the servant of Hari's servant.

READING OF THE SONG (পাঠবোধ, in our words)
Hari's (Krishna's) glory has no limit. Even yogis who have reached perfection meditate on him, and the nigam scriptures search for him and cannot tell his end. So an ordinary person cannot fully grasp such a great being. A person who is troubled by worldly attachment can be freed from that suffering only by taking shelter at Hari's lotus feet. Those feet are the greatest wealth, and Hari is the very life of his devotee. By winning Hari's grace a person can be freed from the bond of moh (attachment). The song is a fine example of dasya bhakti (devotion of a servant to his master).

WORD MEANINGS (own words)
ছোড় = give up, leave. ধিয়ায় = meditates, keeps thinking about. নিগম = the nigam shastra (nibritti shastra): scriptures that do not point to worldly enjoyment but show the way to freedom (mukti). বিষয় বিকলে = suffering and helpless because of worldly sorrow and attachment to worldly things. মোহ-পাশ = the bond (rope) of maya / attachment. যাহাকু = the one whom (যাক, যিজনক).

FACTS THE EXERCISE QUESTIONS ASK ABOUT
- The singer asks Hari (Krishna / Narayan) not to leave him in life or death; he calls Hari "বাপ" and "বান্ধৱ".
- Sanaka and Sananda and other yogis meditate on Hari.
- The singer says he is distressed (আতুৰ) because of worldly sorrow and desire (বিষয়-বাসনা).
- The borgeet was composed by Madhavdev. Its raag is Basanta.
- "মোহ-পাশ" means the binding rope of maya or attachment.
- For the four "ব্যাখ্যা" (explain with reference) questions and the "তাৎপৰ্য" question, answer in three parts: where the lines come from (this borgeet, Madhavdev), the meaning in simple words, and what it shows (the singer's humility and helplessness, Hari's endless greatness, surrender and dasya bhakti).
- "তোমাৰ চৰণ দুই মোৰ মহা ধন / ভকত জনেৰ নিজ তুমিসে জীৱন" means: Hari's feet are the singer's greatest treasure, and for a devotee Hari alone is life, so he wants nothing else.
- "আতুৰ ভৈলোহো হৰি বিষয় বিকলে / কৰিয়ো উদ্ধাৰ মোক চৰণ কমলে" means: the singer is distressed and helpless in worldly troubles and asks Hari to lift him up and keep him at his lotus feet.
- "সহস্ৰ বয়নে যাৰ নপাৱন্ত সীমা / অধমে জানিবো কেনে তোমাৰ মহিমা" means: even a thousand mouths cannot find the limit of Hari's greatness, so a lowly person like the singer cannot understand it.
- Modern forms of the words in the language question: নপাৱন্ত = নোপোৱা / নাপায়; কেনে = কেনেকৈ; ভৈলোহো = হ'লো / হৈছো; তুমিসে = তুমিয়েই; জনেৰ = জনৰ; কহয় = কয়.

ABOUT THE POET (কবি-পৰিচয়)
শ্ৰীশ্ৰীমাধৱদেৱ was born in 1489 at Letekupukhuri, Narayanpur, in Lakhimpur district. His father was Govindagiri Bhuyan and his mother Manorama. He was a dear disciple of Sankardev, followed his guru's path and spread the Vaishnava faith (nava-vaishnava dharma) from places like Baradi, Ganakkuchi, Sundaridiya and Bheladuanga. Besides religion he served literature and culture; his great work is the নামঘোষা, which has about a thousand verses, so it is also called হেজাৰী ঘোষা. His other works: narrative (আখ্যানমূলক): ৰাজসূয় কাব্য, আদিকাণ্ড ৰামায়ণ; philosophical (তত্ত্বমূলক): জন্মৰহস্য, ভক্তি-ৰত্নাৱলী, নামমালিকা; play (নাট): অৰ্জুন-ভঞ্জন (also called দধিমথন); jhumura: চোৰধৰা, পিম্পৰা-গুচোৱা, ভূমি-লেটোৱা, ভোজনবিহাৰ. To help common people, he used everyday home-style language and feelings to explain the ideas of Vaishnava dharma. This song shows his dasya bhakti.

BORGEET (বৰগীত)
The songs composed by Mahapurush Sankardev and Madhavdev are called borgeet. They are in a high, praise-filled and advice-filled language, with classical raag and spiritual depth, and were composed to spread Namdharma. Biographies say Sankardev composed about twelve score (240) borgeets, but a forest fire burned them while a man named Kamala Bayan was carrying the songs from Sankardev; today 34 borgeets of Sankardev are found. Of Madhavdev's songs, 157 carry his signature (ভণিতা), and scholars guess from the language and style that the total he composed is 191 (nine score and eleven).
Main features (বৰগীতৰ লক্ষণ), the book lists five:
1. They are songs set to classical raag and taal.
2. Their language is Brajavali.
3. They are devotional and show God's greatness.
4. Bhakti rasa is the main one, though dasya, shanta and vatsalya rasa also appear.
5. Madhavdev's borgeets are mostly about the child Krishna's lila, and many pictures of Assamese home life appear in them.
For "write four features", give any four of these with one short line each.

BRAJAVALI LANGUAGE (ব্ৰজাৱলী ভাষা)
An artificial literary language, not spoken as a mother tongue anywhere. In Sankardev's time songs about Lord Krishna's lila were made in this artificial language in Assam, Bengal and Odisha. It is called Brajabuli or Brajabol, and in Assam Brajavali. It has no connection with Brajbhasha, the apabhramsha of western Hindi. Its base is Maithili, mixed with Bhojpuri, Newari and languages of nearby regions, so it takes a slightly different form from place to place. It uses many vowel sounds, so it is sweet to hear (শ্ৰুতিমধুৰ).`;

const q = (no, label, text, extra) => ({ id: 'as10c1-' + no, no, label, text, ...extra });

const CH1 = {
  no: 1, title: C[0], kind: 'পদ্য (Poem) · ৰাগ বসন্ত', author: 'শ্ৰীশ্ৰীমাধৱদেৱ',
  words: [
    ['ছোড়', 'এৰি দিয়া, ত্যাগ কৰা'],
    ['ধিয়ায়', 'ধ্যান কৰে, সদায় চিন্তা কৰি থাকে'],
    ['নিগম', 'নিগম শাস্ত্ৰ; যি শাস্ত্ৰই ভোগৰ বাট নেদেখুৱাই মুক্তিৰ বাট দেখুৱায়'],
    ['বিষয় বিকলে', 'সংসাৰৰ দুখ আৰু বিষয়-বাসনাত অথিৰ হৈ পৰা'],
    ['মোহ-পাশ', 'মায়াৰ বান্ধোন'],
    ['যাহাকু', 'যিজনক, যাক']
  ],
  context: NOTES1,
  sections: [
    { title: 'ভাব-বিষয়ক (পৃষ্ঠা ৩-৪)', questions: [
      q(1, '১ (ক)', 'চমুকৈ প্ৰশ্নৰ উত্তৰ দিয়া: "…….নেৰিবা বান্ধৱ মোক জীৱনে মৰণে।" —কবিয়ে জীৱনে মৰণে নেৰিবৰ বাবে কাক অনুৰোধ কৰিছে?'),
      q(2, '১ (খ)', "চমুকৈ প্ৰশ্নৰ উত্তৰ দিয়া: 'সনক সনন্দ যোগী যাহাকু ধিয়ায়।' —সনক, সনন্দ আদি যোগীসকলে কাক ধ্যান কৰে বুলি কৈছে?"),
      q(3, '১ (গ)', 'কবি কিহত আতুৰ হোৱা বুলি কৈছে?'),
      q(4, '১ (ঘ)', 'তোমাৰ পাঠ্য বৰগীতটি কোনে ৰচনা কৰা?'),
      q(5, '১ (ঙ)', 'বৰগীতটি কি ৰাগত বন্ধা আছে?'),
      q(6, '১ (চ)', "কবিয়ে 'বান্ধৱ' বুলি কাক সম্বোধন কৰিছে?"),
      q(7, '১ (ছ)', "'মোহ-পাশ' মানে কি?"),
      q(8, '২', 'বৰগীতটিৰ মূলভাৱ লিখা।'),
      q(9, '৩', 'বৰগীতটিৰ ৰচকৰ চমু পৰিচয় দিয়া।'),
      q(10, '৪ (ক)', 'ব্যাখ্যা কৰা: সহস্ৰ বয়নে যাৰ নপাৱন্ত সীমা। অধমে জানিবো কেনে তোমাৰ মহিমা।'),
      q(11, '৪ (খ)', 'ব্যাখ্যা কৰা: আতুৰ ভৈলোহো হৰি বিষয় বিকলে। কৰিয়ো উদ্ধাৰ মোক চৰণ কমলে।'),
      q(12, '৪ (গ)', 'ব্যাখ্যা কৰা: তোমাৰ চৰণ দুই মোৰ মহা ধন। ভকত জনেৰ নিজ তুমিসে জীৱন।'),
      q(13, '৫', "'সনক সনন্দ যোগী যাহাকু ধিয়ায় / সকল নিগমে যাক বিচাৰি নপায়।' —তাৎপৰ্য বিচাৰ কৰা।"),
      q(14, '৬', 'বৰগীতৰ চাৰিটা লক্ষণৰ বিষয়ে লিখা।')
    ] },
    { title: 'ভাষা-বিষয়ক (পৃষ্ঠা ৪)', questions: [
      q(15, '১', 'তলত দিয়া শব্দকেইটাৰ আধুনিক ৰূপ লিখা: নপাৱন্ত, কেনে, ভৈলোহো, তুমিসে, জনেৰ, কহয়।', { id: 'as10c1-g1' }),
      q(16, '২', 'ব্ৰজাৱলী ভাষাৰ বৈশিষ্ট্যসমূহ উল্লেখ কৰা।', { id: 'as10c1-g2' })
    ] },
    { title: 'গুৰুত্বপূৰ্ণ প্ৰশ্ন (Important Questions)', questions: [
      q(17, '', 'বৰগীত কাক কয়? বৰগীতৰ ভাষা কি?', { id: 'as10c1-x1' }),
      q(18, '', 'ব্ৰজাৱলী ভাষা কি? এই ভাষাৰ উৎপত্তি কেনেকৈ হৈছিল?', { id: 'as10c1-x2' }),
      q(19, '', 'মাধৱদেৱৰ ৰচনাসমূহৰ নাম লিখা।', { id: 'as10c1-x3' }),
      q(20, '', 'এই বৰগীতটিত দাস্য ভক্তিৰ প্ৰকাশ কেনেকৈ ঘটিছে, লিখা।', { id: 'as10c1-x4' }),
      q(21, '', "কবিয়ে হৰিৰ চৰণ দুটাক 'মহা ধন' বুলি কিয় কৈছে?", { id: 'as10c1-x5' }),
      q(22, '', 'বৰগীতৰ কবি-পৰিচয় আৰু বৰগীতৰ সংখ্যাৰ বিষয়ে লিখা।', { id: 'as10c1-x6' })
    ] }
  ]
};

const mk = ch => (no, label, text, extra) => ({ id: 'as10c' + ch + '-' + no, no, label, text, ...extra });

const NOTES2 = `Chapter 2 "জিকিৰ" (Jikir), a devotional song by আজান ফকিৰ (Ajan Fakir). Textbook: Asomiya Sahitya Chayanika (Natun), Class X, Group A (compulsory), poem, pages 5-8. Notes for the AI, written in our own words. Never recite or copy the song. Explain only at the level given below; the old mixed Assamese-Arabic-Persian language of the song is hard, so do not invent a line-by-line meaning that is not in these notes. If a question needs more detail than the notes give, answer from the main idea and say so briefly.

MAIN IDEA OF THE SONG (own words)
The singer asks the listener to fix the mind on the name of Allah and to bow the mind at the feet of the guru. He says God and His messenger (ৰছুল) are hidden inside the heart of the true believer (মোমিন), so they should not be searched for through argument. Through pictures from nature and everyday life (the sky and the pole star, a caged myna, a river-crossing, a holy ghat like Triveni, the door of Mecca) he speaks of the soul's longing for the divine, the blocking power of worldly attachment (মায়া), and the short stay of life in this world. Human beings, the children of Adam, are asked to think who we are, what our place is and what we ought to do.

READING OF THE SONG (পাঠবোধ, in our words)
There is much in common between the path of Ajan Fakir and the Assamese Vaishnava faith; many jikirs echo Vaishnava literature and folk songs. The song was included in the book in the hope that it builds a feeling of harmony among students of every religion and caste. Through the song Allah's greatness is shown, and a question is raised about who we humans are in this world, what our condition is and what is right for us to do.

WORD MEANINGS (own words)
আচমান = sky. আদম = Adam, the first human made by Allah according to the Quran. কুটুব = the pole star. তিৰ্বেণী = Triveni, where the Ganga, Yamuna and Saraswati meet, a holy place. দৰিয়া = sea or river. বেহাব = trade, business. মোমিন = a faithful Muslim. ৰছুল = a messenger sent by God, the prophet of Allah. ৰহম = mercy, kindness. বান্দা = servant (of God). সঞ্চাৰ = movement, spreading.

JIKIR (জিকিৰ)
Jikirs are devotional songs in Assamese that give the Islamic ideals, beliefs and way of life in an original way of feeling and thought. Alongside the Assamese folk vocabulary they carry Arabic and Persian words. It is said Ajan Pir composed them. The word "জিকিৰ" is the Assamese form of the Arabic word "zikr", which means to repeat again and again; repeating Allah's name many times with full surrender is an accepted practice of Islam. Songs that praise Allah with deep devotion, or give the basic rules of worship, are called jikir. They speak about the main ideals of Islam, the importance of the kalima, duties in this world and the next, the shortness of human life, practical life and many other things. Like jikir, "জাৰী" songs are also popular among Assamese Muslims. Scholars guess that jikirs and jaris show the influence of the neo-Vaishnava faith spread by Sankardev. The tunes also remind us of Assamese folk songs such as Tokari geet and Dehbichar geet. Jikir and jari are a priceless treasure in the history of Assamese song literature.

ABOUT THE POET (কবি-পৰিচয়)
Ajan Fakir was one of the Islamic preachers who came to Assam from outside to spread Islam. Some say he came from the Arab land, others say from Ajmer. The exact date of his coming is not clear; it is believed to be around the middle of the 17th century, in the time of the Ahom king Gadadhar Singha. He learned the Assamese language well in a short time and composed jikir and jari songs. His real name is Hazrat Shah Milan. According to popular belief he was the first to call the "azan" (call to prayer) in Assam to teach Muslims to pray, so he got the name Ajan Fakir. His life was full of struggle and he faced many trials after coming to Assam. Later king Gadadhar Singha understood his greatness and gave him land at Dikhowmukh Saraguri Chapori, made a mosque, and Ajan Fakir carried on religious work there with his disciples. He died there.

HOW TO ANSWER
- For the three ব্যাখ্যা lines and the "অন্তৰ্নিহিত ভাৱ" question, give three short parts: where the lines come from (this jikir by Ajan Fakir), the meaning in simple Assamese at the level of the main idea above, and the message (God is near the believer, surrender, the nature of life and the world).
- Synonyms (সমার্থক) for the language question: চিন্তো = চিন্তা, ভাৱনা; ঘাট = তীৰ্থস্থান, নদীৰ ঘাট; পীৰিতি = প্ৰেম, মৰম; আচমান = আকাশ, গগন; দৰিয়া = সাগৰ, নদী; পিয়াহ = তৃষ্ণা; বাট = পথ, ৰাস্তা; ভেল = ভেলা.`;

const CH2 = {
  no: 2, title: C[1], kind: 'পদ্য (Poem) · জিকিৰ', author: 'আজান ফকিৰ',
  words: [
    ['আচমান', 'আকাশ'], ['আদম', 'আদি মানৱ; কোৰাণৰ মতে আল্লাৰ সৃষ্ট প্ৰথম মানুহ'], ['কুটুব', 'ধ্ৰুৱ নক্ষত্ৰ'],
    ['তিৰ্বেণী', 'গংগা, যমুনা আৰু সৰস্বতীৰ সংগম; পবিত্ৰ ঠাই'], ['দৰিয়া', 'সাগৰ; নদী'], ['বেহাব', 'বেহা-বেপাৰ কৰা'],
    ['মোমিন', 'বিশ্বাসী মুছলমান'], ['ৰছুল', 'আল্লাৰ দূত, ঈশ্বৰ প্ৰেৰিত পুৰুষ'], ['ৰহম', 'দয়া'], ['বান্দা', 'ভৃত্য'], ['সঞ্চাৰ', 'তলা; সঁচাৰ']
  ],
  context: NOTES2,
  sections: [
    { title: 'ভাব-বিষয়ক (পৃষ্ঠা ৭-৮)', questions: [
      mk(2)(1, '১ (ক)', 'চমু উত্তৰ দিয়া: জিকিৰৰ ৰচক কোন?'),
      mk(2)(2, '১ (খ)', 'চমু উত্তৰ দিয়া: কোনবোৰ গীতৰ সৈতে জিকিৰ গীতৰ সুৰৰ সাদৃশ্য আছে?'),
      mk(2)(3, '১ (গ)', "চমু উত্তৰ দিয়া: 'জিকিৰ' শব্দটো কি শব্দৰ পৰা ওলাইছে?"),
      mk(2)(4, '২', 'তলৰ শব্দবোৰৰ অৰ্থ লিখা: ৰছুল, মোমিন, ৰহম, কুটুব, বান্দা।'),
      mk(2)(5, '৩', "'মক্কাৰ দুৱাৰত চাহাব জীৱই মাৰে তালি। / যেনে শালে শ'লৰ লগত দৰিকাৰ টপালি।।' —উল্লিখিত কবিতাফাকিৰ অন্তৰ্নিহিত ভাৱটি বিশ্লেষণ কৰা।"),
      mk(2)(6, '৪ (ক)', 'ব্যাখ্যা কৰা: পানী মৰে পিয়াহত, অগ্নি মৰে জাৱত। খোদা ৰছুল লুকাই আছে, মোমিনৰ আঁৰত।।'),
      mk(2)(7, '৪ (খ)', 'ব্যাখ্যা কৰা: মক্কাৰ দুৱাৰত চাহাব তিৰ্বেণীৰ ঘাট। বেহাব নোৱাৰে তাত মায়াই ভেটে বাট।।'),
      mk(2)(8, '৪ (গ)', 'ব্যাখ্যা কৰা: সজাৰ মইনাটিৰ অনেক যুগুতি। দেও মাৰি পাৰ হ\'লে এৰিলে পীৰিতি।।')
    ] },
    { title: 'ভাষা-বিষয়ক (পৃষ্ঠা ৮)', questions: [
      mk(2)(9, '১', 'সমাৰ্থক শব্দ লিখা: চিন্তো, ঘাট, পীৰিতি, আচমান, দৰিয়া, পিয়াহ, বাট, ভেল।', { id: 'as10c2-g1' })
    ] },
    { title: 'গুৰুত্বপূৰ্ণ প্ৰশ্ন (Important Questions)', questions: [
      mk(2)(10, '', 'আজান ফকিৰৰ চমু পৰিচয় দিয়া।', { id: 'as10c2-x1' }),
      mk(2)(11, '', 'জিকিৰ কি? জিকিৰৰ বিষয়ে চমুকৈ লিখা।', { id: 'as10c2-x2' }),
      mk(2)(12, '', "'জিকিৰ' কবিতাটিৰ মূলভাৱ লিখা।", { id: 'as10c2-x3' }),
      mk(2)(13, '', 'আজান ফকিৰক কিয় আজান ফকিৰ বুলি কোৱা হয়?', { id: 'as10c2-x4' })
    ] }
  ]
};

const NOTES3 = `Chapter 3 "প্ৰশস্তি" (Prasasti, praise), a poem by ৰঘুনাথ চৌধাৰী (Raghunath Choudhury). Textbook: Asomiya Sahitya Chayanika (Natun), Class X, Group A (compulsory), poem, pages 9-12. Notes for the AI, written in our own words. Never recite or copy the poem; explain it in simple Assamese.

THE POEM IN OUR WORDS
1. Dawn colours the earth with the red of kumkum (saffron) and lights up all ten directions. The new tender leaves wave like fly-whisks (চামৰ) and welcome nature with honour.
2. Flowers that steal the poet's heart tremble with joy. Even the flowers the temple has ignored offer the fragrance of love on their own.
3. From the tops of the trees comes the sweet, rhythmic song of forest birds. It feels as if the gods are on a great march in water, on land and in the sky.
4. The old, worn-out, heaped-up filth is broken; the great dark night is over. The poet calls the sages (ঋত্বিক), the meditators, the children of immortality, the travellers on the road to freedom, to rise.
5. The sweet flute made of kichak bamboo plays in an unstruck rhythm and sings the glory of the Great One. The poet calls the devotees to throw off the drowsiness of attachment (মোহ-তন্দ্ৰা) and meditate on the form of the Beautiful (সুন্দৰ).

READING OF THE POEM (পাঠবোধ, in our words)
In the poem the poet praises the Beautiful through the beauty of nature. "প্ৰশস্তি" means worship or singing of someone's good qualities. Nature is shown as being decorated by dawn and spring-like freshness; flowers fill with joy; birds seem to be calling the gods to come; the poet calls the sages to rise from the night of attachment and find the road to freedom. The poem links worship of nature's beauty with worship of God, so it has a quiet spiritual and mystic (ৰহস্যবাদী) tone; the poet seems to be searching for the Creator.

WORD MEANINGS (own words)
অন্তৰীক্ষ = the sky, the space seen between earth and sun. উষা = dawn. ঋত্বিক = a priest who performs a yagna. কালৰাত্ৰি = a dreadful, dangerous night. কিশলয় = tender new leaf. কীচক বেণু = a flute made of kichak bamboo. কুঙ্কুম = saffron, a fragrant yellow-red flower dye used as a mark; here compared with the red of dawn. কুসুম = flower. ক্লেদ = wet, dirty liquid. চামৰ = a fly-whisk, here the leaves waving. চিত্তহাৰী = heart-stealing. তন্দ্ৰালস = drowsy and tired, half asleep. তেজি = giving up. তান = tune, raag. দীৰ্ণ = split, torn. পৰিমল = fragrance. পুঞ্জীভূত = heaped up. ফুল্ল = fully bloomed. বসুধা = earth. বিহঙ্গ = bird. মহামহিম = very glorious, great. ৰঞ্জিলে = coloured.

ABOUT THE POET (কবি-পৰিচয়)
ৰঘুনাথ চৌধাৰী (1879-1968) was born at Laupara village near Mukalmua, in today's Nalbari district. His father was Bholanath Choudhury. He suffered an injury to his foot as a child that left him with a lasting problem. Because of difficulties at home a relative took him to Guwahati and put him in school, but after class 8 he left school because of a teacher's harsh discipline. At home he studied Sanskrit and Bengali poetry. He worked as a teacher for some years, then took up farming and kept serving literature. He was assistant editor of the magazine "জোনাকী" published from Guwahati and also edited "মইনা", "জয়ন্তী" and "সুৰভি". He began writing poems in Jonaki and his poems also appeared in "আলোচনী" and "বাঁহী". His first poetry book is "সাদৰী" (1910), followed by "কেতেকী" (1918), "কাৰবালা" (1923), "দহিকতৰা" (1931), "নৰমল্লিকা" (1958); after his death "মনাই বৰাগী" (poems) and a story book "পচতীয়া" came out. Because he wrote many poems with birds as the subject he is called "বিহঙ্গ কবি" (the bird poet). He was president of the Asam Sahitya Sabha session at Tezpur in 1935.

FACTS THE EXERCISE QUESTIONS ASK ABOUT
- The poet is called the "বিহঙ্গ কবি".
- Two of his poetry books: সাদৰী and কেতেকী.
- It is the new tender leaves waving like fly-whisks that welcome nature with honour.
- The flowers ignored by the temple still offer the fragrance of love.
- The great march of the gods goes on in water, on land and in the sky.
- The song of the Great One is sung by the kichak-bamboo flute (the wind-played flute) in an unstruck rhythm.
- Besides nature, the poet is also praising the Beautiful (সুন্দৰ), that is, the Creator.
- The call "উঠা হে ঋত্বিক ধ্যানী অমৃতৰ পুত্ৰ" is a call to wake from the long night of ignorance and attachment and walk on the road to freedom (mukti).
- For the three ব্যাখ্যা stanzas give three short parts: where the lines come from (poem প্ৰশস্তি, Raghunath Choudhury), the meaning in simple words, and what it shows.
- For the language questions: কিশলয় = কুঁহিপাত; চিত্তহাৰী = মন হৰণ কৰা; অন্তৰীক্ষ = আকাশ; তন্দ্ৰালস = টোপনিৰ ভাৱ, আলস্য. Sentences should be short and correct for the given word. Synonyms: তৰু = গছ, বৃক্ষ; মুক্তি = মোক্ষ, উদ্ধাৰ; সুমধুৰ = শ্ৰুতিমধুৰ, মিঠা; অভিযান = যাত্ৰা; ধ্যানী = যোগী, তপস্বী.`;

const CH3 = {
  no: 3, title: C[2], kind: 'পদ্য (Poem)', author: 'ৰঘুনাথ চৌধাৰী',
  words: [
    ['অন্তৰীক্ষ', 'আকাশ; যাক পৃথিৱী আৰু সূৰ্যৰ মাজত দেখা যায়'], ['উষা', 'ৰাতিপুৱা'], ['ঋত্বিক', 'যজ্ঞ কৰা পুৰোহিত'],
    ['কালৰাত্ৰি', 'দুৰ্যোগপূৰ্ণ ৰাতি, ভয়াৱহ ৰাতি'], ['কিশলয়', 'কুঁহিপাত, গজালি'], ['কীচক বেণু', 'কীচক বাঁহৰ পৰা তৈয়াৰ কৰা বাঁহী'],
    ['কুঙ্কুম', 'সুগন্ধি হালধীয়া ফুলৰ পৰা পোৱা ৰং; এইখিনিত ৰাতিপুৱাৰ ৰঙা ৰঙৰ সৈতে তুলনা'], ['ক্লেদ', 'গেলা মলযুক্ত পানী'],
    ['চামৰ', 'মাখি খেদিবলৈ ব্যৱহাৰ কৰা পখা'], ['চিত্তহাৰী', 'মন-প্ৰাণ হৰি নিয়া'], ['তন্দ্ৰালস', 'শ্ৰান্ত ক্লান্ত, টোপনিৰ ভাৱ'],
    ['তেজি', 'ত্যাগ কৰি'], ['তান', 'সুৰ, ৰাগ'], ['দীৰ্ণ', 'বিদাৰিত, ফলা'], ['পৰিমল', 'সুগন্ধ'], ['পুঞ্জীভূত', 'সঞ্চিত, জমা হৈ থকা'],
    ['ফুল্ল', 'ফুলি উঠা, পাহি মেলা ফুল'], ['বসুধা', 'পৃথিৱী'], ['বিহঙ্গ', 'চৰাই; পক্ষী'], ['মহামহিম', 'অতিশয় গৌৰৱান্বিত, বৰ মান্য'], ['ৰঞ্জিলে', 'ৰঙীন কৰিলে']
  ],
  context: NOTES3,
  sections: [
    { title: 'ভাব-বিষয়ক (পৃষ্ঠা ১১-১২)', questions: [
      mk(3)(1, '১ (ক)', 'অতি চমু উত্তৰ দিয়া: ৰঘুনাথ চৌধাৰীক কি কবি বুলি জনা যায়?'),
      mk(3)(2, '১ (খ)', 'ৰঘুনাথ চৌধাৰীৰ কবিতা-পুথি দুখনৰ নাম লিখা।'),
      mk(3)(3, '১ (গ)', 'প্ৰকৃতিক কোনে সাদৰি আনিলে বুলি কবিয়ে কৈছে?'),
      mk(3)(4, '১ (ঘ)', 'মন্দিৰৰ উপেক্ষিত কি ফুলে প্ৰেম পৰিমল যচা বুলি কবিয়ে কৈছে?'),
      mk(3)(5, '১ (ঙ)', "জল, স্থল আৰু ক'ত দেৱতাৰ মহা অভিযান চলিছে?"),
      mk(3)(6, '১ (চ)', 'মহামহিমৰ গান কিহে গায় বুলি কবিয়ে কৈছে?'),
      mk(3)(7, '২', 'কবিতাটোত কবিয়ে প্ৰকৃতিৰ কি কি বস্তু আনিছে লিখা।'),
      mk(3)(8, '৩', 'কবিতাটোত কবিয়ে কিয় আৰু কাৰ প্ৰশস্তি কৰিছে?'),
      mk(3)(9, '৪', 'কবিতাটোত প্ৰকৃতিৰ সুধাৰ মাজত কিদৰে সুন্দৰৰ সাধনা লুকাই আছে বিৱৰি লিখা।'),
      mk(3)(10, '৫', "'প্ৰশস্তি' কবিতাটোৰ মূলভাৱ লিখা।"),
      mk(3)(11, '৬', "'উঠা হে ঋত্বিক ধ্যানী অমৃতৰ পুত্ৰ, / উঠা যত মুক্তি পথযাত্ৰী।' —কবিয়ে কিয় এনেদৰে আহ্বান জনাইছে বুজাই লিখা।"),
      mk(3)(12, '৭ (ক)', 'ব্যাখ্যা কৰা: উঠে তৰু শিৰে শিৰে বন বিহঙ্গৰ ছন্দভৰা সুমধুৰ তান, জল স্থল অন্তৰীক্ষ সকলোতে যেন দেৱতাৰ মহা অভিযান।'),
      mk(3)(13, '৭ (খ)', 'ব্যাখ্যা কৰা: কৰি দীৰ্ণ জৰাজীৰ্ণ পুঞ্জীভূত ক্লেদ শেষ হ\'ল মহা কালৰাত্ৰি, উঠা হে ঋত্বিক ধ্যানী অমৃতৰ পুত্ৰ উঠা যত মুক্তি পথযাত্ৰী।'),
      mk(3)(14, '৭ (গ)', 'ব্যাখ্যা কৰা: মোহন কীচক বেণু অনাহত ছন্দে গায় মহামহিমৰ গান, মোহ তন্দ্ৰালস তেজি উঠা ভক্তবৃন্দ! সুন্দৰৰ কৰা ৰূপধ্যান।')
    ] },
    { title: 'ভাষা-বিষয়ক (পৃষ্ঠা ১২)', questions: [
      mk(3)(15, '১', 'অৰ্থ লিখা: কিশলয়, চিত্তহাৰী, অন্তৰীক্ষ, তন্দ্ৰালস।', { id: 'as10c3-g1' }),
      mk(3)(16, '২', 'বাক্য ৰচনা কৰা: দশোদিশ, উপেক্ষিত, জৰাজীৰ্ণ, অমৃত, মোহ।', { id: 'as10c3-g2' }),
      mk(3)(17, '৩', 'সমাৰ্থক শব্দ লিখা: তৰু, মুক্তি, সুমধুৰ, অভিযান, ধ্যানী।', { id: 'as10c3-g3' })
    ] },
    { title: 'গুৰুত্বপূৰ্ণ প্ৰশ্ন (Important Questions)', questions: [
      mk(3)(18, '', 'ৰঘুনাথ চৌধাৰীৰ চমু পৰিচয় দিয়া।', { id: 'as10c3-x1' }),
      mk(3)(19, '', 'ৰঘুনাথ চৌধাৰীক কিয় বিহঙ্গ কবি বোলা হয়?', { id: 'as10c3-x2' }),
      mk(3)(20, '', "'প্ৰশস্তি' শব্দটোৰ অৰ্থ কি? কবিতাটোৰ নাম 'প্ৰশস্তি' হোৱাৰ কাৰণ লিখা।", { id: 'as10c3-x3' })
    ] }
  ]
};

const NOTES4 = `Chapter 4 "মই অসমীয়া", a poem by চৈয়দ আব্দুল মালিক (Syed Abdul Malik). Textbook: Asomiya Sahitya Chayanika (Natun), Class X, Group A (compulsory), poem, pages 13-21. Notes for the AI, written in our own words. Never recite or copy the poem; explain it in simple Assamese.

THE POEM IN OUR WORDS
The poem is spoken by a Mughal soldier of the old Mughal-Ahom wars. He tells his story in order:
1. He left the far west and the royal harem behind and came down the Luit (Brahmaputra) with a dream of victory, full of pride and a thirst for conquest, singing his own victory song.
2. He recalls the time when Assam was ruled freely by its own king on the lion throne, its flag flying free, victory songs sounding in every corner. The Mughals wanted to test their might, and hoped to set up free Muslim rule, saying Assam and Kamrup would be theirs.
3. When they stepped on the battlefield of Assam, the Assamese heng-dang (sword) flashed in the full light of noon. Men and women, in the form of Ranachandi, came out together to fight for the freedom of their land. The strength of the Mughals that had defeated the Rajputs was lost; the Assamese soldiers fought on little more than dry sandeh (flattened rice and curd food) and water cupped in their palms. Victorious Assam sang the song of freedom; the defeated Mughals were struck with wonder at Assam's charming beauty, with its devotion to the country.
4. Looking around, the Mughal sees Assam: hills hazy with smoke, forest leaves, the jewelled forest dress of Assam, emerald-green grass and the shine of jangphai. He describes the royal buildings: ivory-footed khorom shoes, the buffalo-horn pepa, temples made by Swargadeo with duck-egg and rice mortar, golden Assam with jewels in its gardens, Rang-ghar and Karen-ghar glowing like a heaven-city, the river sand full of gold, and even the smallest creatures seeming to wear gold ornaments, as the book explains it, to show how precious everything in Assam is; sweet speech and music. He says there is no country like this.
5. The foreigner Mughal's pride was gone. Seeing Assam's heavenly beauty, he became a prisoner of that beauty and stayed back, became an Assamese. From then on the Ahom king was his king and Assam his own land.
6. He declares that from that day he is an Assamese of Assam, his dharma and his jati are Assam, he will live for Assam and die for Assam. Even if he is born again he wants to be an Assamese. His language, speech and songs are Assamese, born of Assam's nature. In life and in death he is Assamese in body, life and mind; even in heaven he will recognise the Assamese language and prefer the songs of Assam to the songs of heaven; he will go with the word "আই" on his lips.

READING OF THE POEM (পাঠবোধ, in our words)
The poem shows the poet's love for his own country and for his own people. Through lines that show Assam's past history it brings out the many sides of the Ahom age. The Mughals who came to attack were amazed at the bravery of the Assamese men and women, and the love for the homeland they saw in them softened the Mughals' hearts. Many defeated Mughals stayed in Assam as war prisoners, and in time became part of Assamese culture. The poet looks at Assam's past through the eyes of a Mughal. The victory-song of Assamese bravery is still alive. That is why the speaker wants to live for Assam and also die for Assam, and hopes to be born Assamese again, not leaving the maya of this soil even in death. It is a unique poem that awakens deep gratitude to the motherland through Assam's history.

WORD MEANINGS (own words)
অনিৰুদ্ধ = that cannot be held back or stopped. আপোনাৰ = one's own. উচ্ছ্বাস = joy, excitement. কায়মনে = with body and mind. কাৰেংঘৰ = the palace of the Ahom king at Garhgaon, Sivasagar. Swargadeo Chukrangmung began it in 1540, Pramatta Singha rebuilt it, and Rajeswar Singha rebuilt it in 1752 after damage. কিন্নৰ = Kuber's attendant, heavenly singer in the Puranas. খৰম = wooden sandal; খৰমৰ চুলা = the peg of a wooden sandal that goes between the toes. জাতিস্কাৰ = shining, well decorated. তৃষা = thirst. দৃপ্ত = proud. দীপ্ত = lit, shining. ধোদ = lazy. ধূসৰ = hazy, smoky. পোৰাল = coral; পোৰাল ভৰা দলঙত = the poet compares moss-covered stone on a pond bank to coral. জাংফাই = a colourful, rare wild plant of the Mishmi / north-east hills (its fruit used to make beads and cakes). বিনন্দীয়া = charming. বিহগ = bird. ভকতি = devotion. ভটীয়নি = downstream. মৰকত = emerald, a green gem. মৰত = the mortal world. মিনাকৰা = decorated with enamel. মুক্তৰাজ = free rule. মোগল = Mughal. ৰংঘৰ = the royal amusement house of the Ahom kings at Rangpur, where games and fights were watched; built in the time of Swargadeo Pramatta Singha. ৰণচণ্ডী = the fierce form of Durga who killed Mahishasura. ৰাজ অন্তঃপুৰ = the king's inner palace. শকতি = strength. শুকান সান্দহ = a dry food, flattened rice and curd. সমৰ = war. সৰগ = heaven. সাগৰ খানি = the great ponds the Ahom kings dug, called "sagar", like Sivasagar, Joysagar. সুৰাগী = well decorated. স্বৰ্ণপুৰী = a city made of gold. হেংদাং = the Ahom sword. হাঁহকণী, চাউল = duck eggs and rice used to make the strong mortar (কৰাল) for temples. নদীৰ বালিত ভৰা সোণ = gold dust in river sand.

ABOUT THE POET (কবি-পৰিচয়)
চৈয়দ আব্দুল মালিক was born in 1919 at Nahorani, Golaghat district. He brought a new wave to the Assamese short story and novel and is called the "গল্পসম্ৰাট" (emperor of stories). He also enriched poetry with these books: "বেদুইন", "স্বাক্ষৰ", "স্বপ্ন-দুঃস্বপ্ন আৰু কিছুকথা" and "ছন্দহাৰৰ কবিতা". In modern Assamese poetry's first phase his role was important. His words are balanced and meaningful. His novel "সূৰুযমুখীৰ স্বপ্ন" is well known, and he won the Sahitya Akademi award for "অঘৰী আত্মাৰ কাহিনী". Films have been made from his stories ("জেতুকা পাতৰ দৰে", "মমতাজ"). Other works: "পৰশমণি", "ৰঙাগড়া", "মৰহা পাপৰি", "শিখৰে শিখৰে", "পোৱা গাঁৱত পহিলা ব'হাগ", "আধাৰশিলা", "মাটিৰ চাকি", "ৰথৰ চকৰী ঘূৰে", "ৰূপতীৰ্থৰ যাত্ৰী", "ধন্য নৰতনু ভাল", "ছবিঘৰ", "প্ৰেম অমৃতৰ নদী". He was president of the Asam Sahitya Sabha session at Abhayapuri in 1977 and died in 2000.

FACTS THE EXERCISE QUESTIONS ASK ABOUT
- One poetry book of Syed Abdul Malik: "বেদুইন" (others: স্বাক্ষৰ, স্বপ্ন-দুঃস্বপ্ন আৰু কিছুকথা, ছন্দহাৰৰ কবিতা).
- The Mughals stepped onto the battlefield (সমৰ-থলী) of Assam, in the heart of its decorated (মিনাকৰা) forests.
- Assam's heng-dang shone in the full light of noon.
- The Assamese blew the pepa made of buffalo horn (ম'হ-শিং).
- Swargadeo built the temples with duck eggs and rice (a strong mortar, কৰাল).
- Men and women of Assam came to war like Ranachandi, shoulder to shoulder, for the freedom of their land.
- Poet's message: love for Assam and the Assamese language, bravery and pride of the past, a defeated Mughal turned Assamese, the wish to live and die an Assamese and to be reborn as one.
- For each ব্যাখ্যা stanza, answer in three short parts: where the lines come from (poem "মই অসমীয়া", Syed Abdul Malik), the meaning in simple words, and what it shows.
- Language answers: স্বৰ্ণপুৰী = স্বৰ্ণৰ দ্বাৰা নিৰ্মিত পুৰী (madhyam-padalopi); মুক্তগীত = মুক্ত যিটো গীত / মুক্ত যি গীত (karmadharaya); অনিৰুদ্ধ = নহয় নিৰুদ্ধ (na-tatpurusha). Opposites: গৌৰৱ ≠ অগৌৰৱ/লজ্জা; আলোক ≠ আন্ধাৰ; স্বাধীনতা ≠ পৰাধীনতা; পৰাজিত ≠ বিজয়ী; সপোন ≠ বাস্তৱ; মৰণ ≠ জীৱন. Compound words like বাঘ-নখ (বাঘৰ নখ) are formed as "X-Y" with a possessive link; give five similar words, e.g. হাতী-দাঁত, গৰু-শিং, কাউৰী-ঠেং, পৰুৱা-গোট, ম'হ-ধন.`;

const CH4 = {
  no: 4, title: C[3], kind: 'পদ্য (Poem)', author: 'চৈয়দ আব্দুল মালিক',
  words: [
    ['অনিৰুদ্ধ', 'যাক ৰোধ কৰিব নোৱাৰি; বাৰণ কৰিব নোৱাৰি'], ['উচ্ছ্বাস', 'উলাহ; আনন্দ; আবেগ'], ['কায়মনে', 'দেহ আৰু মনেৰে'],
    ['কাৰেংঘৰ', 'আহোম ৰজাৰ ৰাজমহল; শিৱসাগৰ জিলাৰ গড়গাঁৱত'], ['কিন্নৰ', 'কুবেৰৰ পাৰিষদ; দেৱলোকৰ গায়ক'], ['খৰম', 'ভৰিত পিন্ধা কাঠৰ পাদুকা'],
    ['তৃষা', 'পিয়াহ; বৰকৈ হেঁপাহ জগা'], ['দৃপ্ত', 'গৰ্বযুক্ত মনোভাৱ'], ['দীপ্ত', 'আলোকিত; উজ্জ্বল; জিলিকি থকা'], ['ধূসৰ', 'অস্পষ্ট; ধোঁৱাময়'],
    ['পুনু', 'পুনৰ'], ['জাংফাই', 'মিচিমি পৰ্বতৰ গছৰ ৰঙীন গোটমৰা আঠা'], ['বিনন্দীয়া', 'ধুনীয়া; মনোমোহা'], ['ভকতি', 'ভক্তি; শ্ৰদ্ধা'],
    ['মৰকত', 'এবিধ সেউজীয়া ৰঙৰ বাখৰ'], ['মৰত', 'মৰ্ত্য'], ['মিনাকৰা', 'মিনা লগোৱা; মিনাৰ ৰহণসনা'], ['মুক্তৰাজ', 'স্বাধীন শাসন'],
    ['ৰংঘৰ', 'আহোম স্বৰ্গদেউসকলে সাজি দিয়া খেল-ধেমালি চোৱা ঘৰ'], ['ৰণচণ্ডী', 'খৰ্গ ধৰা উগ্ৰমূৰ্তি দুৰ্গা'], ['শকতি', 'শক্তি; বল'],
    ['শুকান সান্দহ', 'তিয়োৱা চাউল ভাজি খুন্দি প্ৰস্তুত কৰা জলপান'], ['সমৰ', 'যুদ্ধ'], ['সৰগ', 'স্বৰ্গ'], ['স্বৰ্ণপুৰী', 'সোণেৰে নিৰ্মাণ কৰা নগৰ'], ['স্মিৰিতি', 'স্মৃতি'], ['হেংদাং', 'আহোম যুগত ব্যৱহাৰ কৰা এবিধ তৰোৱাল']
  ],
  context: NOTES4,
  sections: [
    { title: 'ভাব-বিষয়ক (পৃষ্ঠা ২০-২১)', questions: [
      mk(4)(1, '১ (ক)', 'চমু উত্তৰ দিয়া: চৈয়দ আব্দুল মালিকৰ কবিতা-পুথি এখনৰ নাম লিখা।'),
      mk(4)(2, '১ (খ)', "মোগলসকলে অসমৰ ক'ত ভৰি দিছিল?"),
      mk(4)(3, '১ (গ)', "অসমৰ হেংদাং ক'ত জিলিকিছিল?"),
      mk(4)(4, '১ (ঘ)', 'অসমীয়াসকলে কিহেৰে তৈয়াৰী পেঁপা বজাইছিল?'),
      mk(4)(5, '১ (ঙ)', 'অসমৰ স্বৰ্গদেৱে কিহেৰে দেউল সাজিছিল?'),
      mk(4)(6, '২', "'অসমৰ হেংদাং জিলিকিল দুপৰৰ পূৰ্ণ আলোকত'— কথাখিনিৰ তাৎপৰ্য ব্যাখ্যা কৰা।"),
      mk(4)(7, '৩', 'অসমৰ পুৰুষ-নাৰীয়ে কেনেদৰে ৰণলৈ ওলাই আহিছিল নিজ ভাষাৰে লিখা।'),
      mk(4)(8, '৪', "'ক'ত অত পালে বল অসমৰ সেনানীয়ে / শুকান সান্দহ আৰু পানী আঁজলিত।' — কথাযাৰৰ তাৎপৰ্য ব্যাখ্যা কৰা।"),
      mk(4)(9, '৫', "'মই অসমীয়া' কবিতাটোত অসমৰ প্ৰকৃতিৰ বিনন্দীয়া ৰূপ কিদৰে প্ৰতিফলিত হৈছে বুজাই লিখা।"),
      mk(4)(10, '৬', 'কবি চৈয়দ আব্দুল মালিকৰ চমু পৰিচয় দিয়া।'),
      mk(4)(11, '৭', 'অসমলৈ যুদ্ধ কৰিবলৈ আহি মোগলসকলে অসমৰ ৰূপ কিদৰে বৰ্ণনা কৰিছে বুজাই লিখা।'),
      mk(4)(12, '৮ (ক)', 'ব্যাখ্যা কৰা: মোগলে এবাৰ পালে শকতিৰ নৱ পৰিচয় / দেশ-প্ৰাণ, মুক্ত-প্ৰাণ, অসমৰ স্বদেশ ভকতি।'),
      mk(4)(13, '৮ (খ)', 'ব্যাখ্যা কৰা: দূৰবিৰ পাতে পাতে মুকুতাৰ থোপা গচকত ভাগে মৰকত, / হাতীৰ দাঁতেৰে কৰে খৰমৰ চুলা, / ভৰি ধোৱে পোৰালৰ ভৰা দলঙত।'),
      mk(4)(14, '৮ (গ)', 'ব্যাখ্যা কৰা: মোহ গ\'ল দূৰণিৰ বিদেশী মোগল / অসমত যেতিয়া দেখিলে সৰগৰ ৰূপ বিনন্দীয়া, / অসমত বন্দী হ\'ল, অসমৰ ৰূপ-মুগ্ধ / দূৰৰ মোগল আহি হ\'ল অসমীয়া।।'),
      mk(4)(15, '৮ (ঘ)', 'ব্যাখ্যা কৰা: জীৱনে মৰণে মই চিৰদিন অসমীয়া / অসমীয়া দেহ-প্ৰাণ মন; / জীয়াই থাকোঁতে মই অসমৰে অসমীয়া, / মৰিলেও বৰি ল\'ম অসমৰ অমিয়া মৰণ।'),
      mk(4)(16, '৯', "'মই অসমীয়া' কবিতাটোত কবিয়ে অসমীয়া জাতিৰ বীৰত্ব আৰু পৰাক্ৰমক কিয় প্ৰশংসা কৰিছে, তোমাৰ কথাৰে বুজাই লিখা।"),
      mk(4)(17, '১০', 'কবিয়ে কিয় মৰাৰ পাছতো পুনৰ অসমতে জনম ল\'ম বুলি ভাবিছে বুজাই লিখা।'),
      mk(4)(18, '১১', "'মই অসমীয়া' কবিতাটোৰ সাৰাংশ লিখা।"),
      mk(4)(19, '১২', "'মই অসমীয়া' কবিতাটোত অসমৰ অতীত গৌৰৱৰ চানেকি কিদৰে ফুটি উঠিছে বুজাই লিখা।")
    ] },
    { title: 'ভাষা-বিষয়ক (পৃষ্ঠা ২১)', questions: [
      mk(4)(20, '১', 'ব্যাসবাক্যসহ সমাসৰ নাম লিখা: স্বৰ্ণপুৰী; মুক্তগীত; অনিৰুদ্ধ।', { id: 'as10c4-g1' }),
      mk(4)(21, '২', 'তলৰ শব্দবোৰৰ নিচিনা পাঁচোটা শব্দ সাজা: বাঘ-নখ, হাঁহ-কণী, ম\'হ-শিং।', { id: 'as10c4-g2' }),
      mk(4)(22, '৩', 'বিপৰীত শব্দ লিখা: গৌৰৱ; আলোক; স্বাধীনতা; পৰাজিত; সপোন; মৰণ।', { id: 'as10c4-g3' })
    ] },
    { title: 'গুৰুত্বপূৰ্ণ প্ৰশ্ন (Important Questions)', questions: [
      mk(4)(23, '', 'চৈয়দ আব্দুল মালিকক কি বুলি জনা যায়? তেওঁৰ দুখন কবিতা-পুথিৰ নাম লিখা।', { id: 'as10c4-x1' }),
      mk(4)(24, '', "'মই অসমীয়া' কবিতাটোত কোনে কাহানি আৰু কিয় নিজকে অসমীয়া বুলি ঘোষণা কৰিছে লিখা।", { id: 'as10c4-x2' }),
      mk(4)(25, '', 'যুদ্ধৰ সময়ত অসমৰ সেনানীয়ে কি খাই আছিল? এই কথাই কি বুজাইছে?', { id: 'as10c4-x3' }),
      mk(4)(26, '', 'কবিতাটোত অসমৰ ৰংঘৰ, কাৰেংঘৰ আৰু স্বৰ্গদেৱৰ কীৰ্তিৰ কথা কেনেকৈ আহিছে লিখা।', { id: 'as10c4-x4' })
    ] }
  ]
};

const NOTES5 = `Chapter 5 "দৃশ্যান্তৰ" (Drishyantar, change of scene), a modern poem by হৰেকৃষ্ণ ডেকা (Harekrishna Deka). Textbook: Asomiya Sahitya Chayanika (Natun), Class X, Group A (compulsory), poem, pages 22-25. Notes for the AI, written in our own words. Never recite or copy the poem; explain it in simple Assamese.

THE POEM IN OUR WORDS
The poet speaks about two meetings with two old men at the same place, twenty-five years apart.
Scene 1 (25 years ago): at dusk, when the lanes were still unpaved, the poet meets an old man who is searching for the entrance of his own house at the mouth of the lane. He is night-blind (কুকুৰীকণা), cannot see in the dusk, and cannot find his own home. The poet takes him by the hand and leads him. His house is a simple nest-like house (পঁজাঘৰ), with tall kakini areca palms reaching the sky, and bamboo at the gate bowed as if in a namaskar. The moon is full and there is a lantern's glow, yet the man cannot find his home and no one around helps him. When the poet brings him home he says he is very peaceful in this humble house.
Scene 2 (today): at the same place the poet meets another old man, bent in the body. He is hardly recognisable, and 25 years of age show on his face. He stands outside a seven-storey house; the neighbouring houses are also tall buildings, each more glamorous than the next. He is wandering around late in the evening. Looking at the poet with suspicion through his glasses, he asks: "Hey stranger, what do you want here? Have you come to look for a house to rent?" He says that even in this palace of Kuber (the god of wealth) the poet will not find peace if he gets a place. When one dies here there is not even one man to cremate you; when a "yakha" (a miserly guardian spirit of hidden wealth) is in control, who cares for whom! Saying so, he goes into the seven-storey house. In the maze of concrete the poet cannot find him again, and returns with great restlessness.

READING OF THE POEM (পাঠবোধ, in our words)
The poem shows the form of social life. Through two persons the poet shows the loneliness and emptiness of city life. From a mud-brick village home to a concrete jungle, the poet shows the mechanical life of modern man, his lack of feeling and company. The poet shows the dry, harsh side of city life just as he shows the simple side of village life. The title "দৃশ্যান্তৰ" itself hides the changing truth of our social life. Through two different experiences the poet keeps feeling and language in good balance. The poem is a picture (আলেখ্য) of our social life. In critics' language, the feeling in this poem is called "metropolitan consciousness" (মহানগৰ চেতনা).

WORD MEANINGS (own words)
কাকিনী তামোল = a tall betel-nut tree. কুকুৰীকণা = a person who cannot see at dusk or night (night-blind). কুবেৰ = lord of the yakshas, god of wealth. দাহ = cremation. দৃশ্যান্তৰ = change of scene. ন্যুব্জ = bent, hunched. পিয়াপি দি = wandering around, going round and round. যখ = a spirit believed to guard hidden wealth; a very miserly person. পঁজা = a simple hut-like house.

ABOUT THE POET (কবি-পৰিচয়)
হৰেকৃষ্ণ ডেকা was born in 1943 and spent his childhood in Lahali Kalchhowa (Tinsukia). He passed matric in 1959 and studied at Cotton College. He took an MA in English from Guwahati University in 1965. He began his career as a lecturer at Guwahati's Commerce College and later joined the Indian Police Service, retiring as a police chief (director general). He was editor of the English daily "The Sentinel" and also edited a magazine. His poetry books include "ৰাতিৰ শোভাযাত্ৰা", "আন এজন" and "Sea-Scare". His story collections include "গল্প আৰু কল্প", "মধুসূদনৰ দলং", "বন্দীয়াৰ" and "মৃত্যুদণ্ড". His only novel is "আগন্তুক". He has also translated several books into Assamese. He won the Sahitya Akademi award in 1987, the "কথা বঁটা" in 1996 and the "অসম উপত্যকা সাহিত্য বঁটা" in 2010.

FACTS THE EXERCISE QUESTIONS ASK ABOUT
- The poet met the first old man 25 years ago, at dusk (গধূলি).
- He could not find his house because he was night-blind (কুকুৰীকণা).
- He was looking for the entrance (পদূলি) of his house at the mouth of the lane (নঙলামুখ).
- The bamboo at the gate was bowed like a namaskar.
- The question "হেৰা অচিনাকি মানুহজন, তোমাক কি লাগেহে ইয়াত?" is asked by the second old man, the owner of the seven-storey house, because he suspects the stranger, who may want something from his wealth.
- The line "বৰ শান্তিত আছোঁ এই পঁজাটিত" is spoken by the first old man, to show his contentment in a humble house where there was love and warmth. It stands in contrast to the second old man's cold, lonely, wealthy life.
- The second old man's message: in a rich, concrete world even death comes with no one to care; wealth guarded like a yakha leaves one alone.
- For each ব্যাখ্যা answer in three short parts: where it comes from (poem "দৃশ্যান্তৰ", Harekrishna Deka), the meaning in simple words, and what it shows.
- Language answers: opposites: কেঁচা ≠ পকা; গধূলি ≠ ৰাতিপুৱা/দুপৰীয়া; পোহৰ ≠ আন্ধাৰ; শান্তি ≠ অশান্তি; ৰূপ ≠ কুৰূপ. Synonyms: জোন = চন্দ্ৰ; ঘৰ = গৃহ; চৰা = ওখ/তুলি লোৱা (stay with the book's sense; say if unclear); দাহ = অন্ত্যেষ্টি/পোৰা; উভতি = ঘূৰি. Negative words: শান্তি → অশান্তি; চিনাকি → অচিনাকি; সহায় → অসহায়. Sandhi: নমস্কাৰ = নমঃ + কাৰ; example splits: সংসাৰ = সম্ + সাৰ; নিশ্চয় = নিঃ + চয়; পৰীক্ষা = পৰি + ঈক্ষা; মহোৎসৱ = মহা + উৎসৱ.`;

const CH5 = {
  no: 5, title: C[4], kind: 'পদ্য (Poem)', author: 'হৰেকৃষ্ণ ডেকা',
  words: [
    ['কাকিনী তামোল', 'বৰ ওখ তামোল গছ'], ['কুকুৰীকণা', 'গধূলি বা ৰাতি নেদেখা মানুহ'], ['কুবেৰ', 'যক্ষৰ অধিপতি; ধনৰ অধিপতি দেৱতা'],
    ['দাহ', 'পোৰা কাৰ্য'], ['দৃশ্যান্তৰ', 'ভিন্ন বা অন্য দৃশ্য; এটা দৃশ্যৰ পৰা আন এটা দৃশ্য হোৱা'], ['ন্যুব্জ', 'কুঁজা'],
    ['পিয়াপি দি', 'এটা এটা হে চাৰিওফালে, ঘূৰি ফুৰা'], ['যখ', 'পুতি থোৱা ধন-সোণ ৰখি থাকে বুলি ভৱা অপদেৱতা; অতিশয় কৃপণ লোক']
  ],
  context: NOTES5,
  sections: [
    { title: 'ভাব-বিষয়ক (পৃষ্ঠা ২৪-২৫)', questions: [
      mk(5)(1, '১ (ক)', 'চমু উত্তৰ দিয়া: কবিয়ে কিমান বছৰৰ আগতে মানুহজনক লগ পাইছিল?'),
      mk(5)(2, '১ (খ)', 'মানুহজনে কিয় নিজৰ ঘৰ বিচাৰি পোৱা নাছিল?'),
      mk(5)(3, '১ (গ)', "মানুহজনে নিজৰ ঘৰৰ পদূলি ক'ত বিচাৰিছিল?"),
      mk(5)(4, '১ (ঘ)', 'মানুহজনৰ ঘৰৰ দাঁতিত কিহে নমস্কাৰৰ ভংগীত আছিল?'),
      mk(5)(5, '১ (ঙ)', 'কবিয়ে কোন সময়ত মানুহজনক লগ পাইছিল?'),
      mk(5)(6, '২', 'সাতমহলীয়া ঘৰৰ বাহিৰত বৈ থকা মানুহজনে কবিৰ স\'তে কি কি কথা পাতিছিল তোমাৰ নিজৰ কথাৰে লিখা।'),
      mk(5)(7, '৩', "'দৃশ্যান্তৰ' কবিতাটোৰ মূলভাৱ লিখা।"),
      mk(5)(8, '৪', "'বৰ শান্তিত আছোঁ / এই পঁজাটিত।' — কোনে, কিয় এইদৰে কৈছিল? কথাযাৰৰ অন্তৰ্নিহিত ভাৱ মোকলাই লিখা।"),
      mk(5)(9, '৫', "'হেৰা অচিনাকি মানুহজন, তোমাক কি লাগেহে ইয়াত?' — কোনে কিয় কবিক এনেদৰে সুধিছে বুজাই লিখা।"),
      mk(5)(10, '৬', "'দৃশ্যান্তৰ' কবিতাটোত কবিয়ে কিদৰে পৰিৱৰ্তিত সামাজিক জীৱনৰ ছবি আঁকিছে তোমাৰ ভাষাৰে বুজাই লিখা।"),
      mk(5)(11, '৭', "'দৃশ্যান্তৰ' কবিতাটোৰ কবিগৰাকীৰ চমু পৰিচয় দিয়া।"),
      mk(5)(12, '৮ (ক)', "ব্যাখ্যা কৰা: 'মৰিলে দাহ কৰিবলৈও / এজন মানুহ নাই।'"),
      mk(5)(13, '৮ (খ)', "ব্যাখ্যা কৰা: 'যখৰ পোৰালিহঁতে কাক কোনে চায়।'"),
      mk(5)(14, '৮ (গ)', "ব্যাখ্যা কৰা: 'এই কংক্ৰীটৰ হাবিখনত তেওঁক / বিচাৰি নাপালোঁ আৰু।'")
    ] },
    { title: 'ভাষা-বিষয়ক (পৃষ্ঠা ২৫)', questions: [
      mk(5)(15, '১', 'বিপৰীত শব্দ লিখা: কেঁচা, গধূলি, পোহৰ, শান্তি, ৰূপ।', { id: 'as10c5-g1' }),
      mk(5)(16, '২', 'এটাকৈ সমাৰ্থক শব্দ লিখা: জোন, ঘৰ, চৰা, দাহ, উভতি।', { id: 'as10c5-g2' }),
      mk(5)(17, '৩', 'নঞৰ্থক শব্দ গঠন কৰা: শান্তি, চিনাকি, সহায়।', { id: 'as10c5-g3' }),
      mk(5)(18, '৪', "'নমস্কাৰ' শব্দটো সন্ধি ভাঙিলে এনে হ'ব— নমঃ + কাৰ। এইদৰে আন চাৰিটা শব্দ লিখি সন্ধি ভাঙা।", { id: 'as10c5-g4' })
    ] },
    { title: 'গুৰুত্বপূৰ্ণ প্ৰশ্ন (Important Questions)', questions: [
      mk(5)(19, '', "'দৃশ্যান্তৰ' নামকৰণৰ সাৰ্থকতা বিচাৰ কৰা।", { id: 'as10c5-x1' }),
      mk(5)(20, '', 'কবিতাটোত গ্ৰাম্য জীৱন আৰু চহৰীয়া জীৱনৰ পাৰ্থক্য লিখা।', { id: 'as10c5-x2' }),
      mk(5)(21, '', 'হৰেকৃষ্ণ ডেকাৰ ৰচনাসমূহৰ নাম লিখা।', { id: 'as10c5-x3' })
    ] }
  ]
};

const NOTES6 = `Chapter 6 "উদ্যোগী হওঁ আহাঁ" (Let us become entrepreneurs), a prose lesson by দেৱজিৎ ভূঞা (Debajit Bhuyan). Textbook: Asomiya Sahitya Chayanika (Natun), Class X, Group A (compulsory), prose, pages 26-33. Notes for the AI, written in our own words. Do not copy the lesson; explain in simple Assamese. If a question needs a fact that is not in these notes, say you are not sure instead of guessing.

STORY OF THE LESSON (in our words)
The lesson is a classroom conversation. Class teacher Prakash Goswami comes into the Class 10 room and tells the students he will talk about a new subject: how a person can build himself into an entrepreneur (উদ্যোগী, "আন্ট্ৰাপ্ৰিনিউৰ"). Students Bidisha, Bijit, Arjun, Priti and Nishamani join the talk.
1. He quotes an Assamese saying that an industrious man is like a lion and a lazy man is like a coward. The gap between an entrepreneur and an idle unemployed person is small, yet it is very hard to become a successful entrepreneur. You do not need a university degree to start, but you need patience, concentration, regularity, punctuality, self-confidence and a never-give-up attitude, and not everyone has all of these.
2. Learning to cycle: everyone learns first on a small cycle, falls, gets hurt. People who give up after falling never learn; those who keep trying finally ride confidently. Becoming an entrepreneur is a one-person effort just like learning to ride a cycle. Many give up after the first failure, some after the second, some after the third. But those who never give up become successful entrepreneurs.
3. The cricket advertisement ("eat, sleep, dream, drink cricket") shows how an entrepreneur must keep working constantly towards his dream, with a creative mind, and adjust to the situation. Like a batsman who waits for the right ball, an entrepreneur waits with patience and focus for the right chance and then uses it fully.
4. Narayan Murthy of Infosys: he was a successful entrepreneur but was born into a lower-middle-class family in Karnataka. He studied engineering, worked for some time and left his job to start a company called Softronics, which closed within one and a half years. He went back to a job, then with a few friends started Infosys, with ten thousand rupees given to him by his wife from her own savings. Infosys faced many troubles in the beginning; in the 1990s the finance minister opened up the economy, which gave Infosys new chances. In the end he became one of the world's well-known entrepreneurs.
5. Definition: an entrepreneur is a person who begins a business or industry on his own, sells goods or services, earns his own living and also gives work to others. By this definition Jubin (an artist), Papon (a singer), a restaurant or dhaba owner, a grocery owner or a beauty-parlour owner are all entrepreneurs.
6. Education needed depends on the field. A small shop needs no special degree, only sense and common knowledge. But a beauty parlour, a garage or an electronics shop needs skill. Today the economy rests on technology, information technology and knowledge, so degrees like computer engineering, electronics engineering or an MBA help. To open a hospital you must be a doctor. The lesson names Assamese entrepreneurs as examples: the owners of GNRC Hospital, Down Town Hospital, NEMCARE Hospital; Abhijit Baruah (owner of Assam Air Products and Premier Cryogenics); and builder J. N. Khatania. Peter Drucker is quoted: in a knowledge economy those succeed who understand themselves and know their own strengths and give their best.
7. Being an entrepreneur is easy but being successful is not. In the first stage the entrepreneur must be ready to do any and every kind of work (the book uses the idiom of mending shoes and reciting prayers), just as a child must be ready to fall again and again while learning to cycle.
8. Edison: he failed many times while making the electric bulb. He said he had not failed, he had only found ten thousand ways that do not work. Alexander Graham Bell: after inventing the telephone in 1876, many people did not trust it; even the American president of that time looked at it and said it was a wonderful invention but asked who would use it. Chester Carlson: he invented a photocopying process, showed it to twenty companies, and every one refused; only after seven years a small New York company called Haloid took it up, which later became the famous Xerox company. (The book's printed year for this is probably a misprint, so do not stress the year.) Bill Gates is quoted: for an entrepreneur selling is the most important and the hardest part; making a good thing is easy, but selling a new thing in the market is not. So communication, presentation and marketing skills are very important.
9. Capital: students think an entrepreneur must have lots of capital. But Dhirubhai Ambani, the most successful Indian businessman of his time, had no capital and not even good education. After matric he worked in a petrol filling depot and rose to manager there, but his strong wish to become an entrepreneur made him leave the job and start business. He took money from others, did textile trade, then used the profit and shared it with shareholders. He began "Reliance Commercial Corporation" from a 350-square-foot room with a table, three chairs and a telephone; it later grew into the famous Reliance Industries. William Shakespeare is quoted: our fate is not written in the stars, it is within us. Bill Gates is quoted: if you are born poor it is not your fault, but if you die poor it is your fault.
10. Is the quality of being an entrepreneur born in a person? No, it can be built by proper training and motivation. A person needs self-confidence, willpower, interest, skill, independent thinking and a creative mind, and must not break a pot to save the pot's neck (that is, never give up for small reasons).
11. Training and help: the Indian Institute of Entrepreneurship (IIE) has branches in every state of India. Startup India and other government schemes help with capital, technical support and training. The Mudra loan scheme lets a person start a business without any mortgage or security. Many colleges have an entrepreneur cell that runs workshops and training for students.
12. Conclusion: the government cannot give everyone a job. Out of ten students perhaps one gets a government job and some get private jobs; most must become entrepreneurs and earn a living on their own. So students should prepare themselves mentally from the start.

READING OF THE LESSON (পাঠবোধ, in our words)
The aim of the lesson is to give a student the idea of what is needed from childhood to become a successful entrepreneur. Through the lesson students can understand that patience, concentration, regularity, punctuality, self-confidence and a never-give-up attitude are the qualities needed.

WORD MEANINGS (own words)
একাগ্ৰতা = focus, deep interest. নিয়মানুৱৰ্তিতা = the habit of following fixed rules. আত্মবিশ্বাস = self-confidence. সৃজনশীল = having the power to create. সমাপ্ত = ended, finished.

ABOUT THE WRITER
দেৱজিৎ ভূঞা was born on 24 April 1961 at Ketaki Bari, Misbhan Chariali, in Tezpur. His father was the late Surendra Nath Bhuyan and his mother Manorama Bhuyan. He passed the higher secondary exam in 1976 with distinction, then in 1984 passed the electrical engineering course from Assam Engineering College and joined as an engineer at the Bongaigaon refinery, later retiring in 2021 as a manager of the electrical department. He has written about 30 books in Assamese, such as "বুলেট চলোৱা ছোৱালীজনী", "কবিতাৰ আকাশ", "জুবিন গাৰ্গ জিন্দাবাদ", "নতুন নায়িকা হিমা", "সফল যাযাৱৰ", "শিশু হ'বৰ মন যায়", "এনিশাৰ কবিতা", "এদিনৰ কবিতা", "জয় আই অসম", "লাহে লাহেৰ দেশ", about 40 in English, and six e-books, and many essays in newspapers and magazines.

FACTS THE EXERCISE QUESTIONS ASK ABOUT
- The class teacher's name is Prakash Goswami.
- New subject: how a person can build himself into an entrepreneur.
- The small gap between an entrepreneur and an idle unemployed person: an entrepreneur works; the idle person does not.
- Qualities needed: patience, concentration, regularity, punctuality, self-confidence and a never-give-up attitude.
- The advertisement says: eat cricket, sleep cricket, dream cricket, drink cricket (the message: keep working for your dream non-stop).
- Narayan Murthy: the founder of Infosys, a successful entrepreneur in India and the world.
- Bijit's answer: an entrepreneur is a person who starts his own business and sells goods or services to earn a living and give work to others.
- In the first stage an entrepreneur must be ready to fall and rise again, like learning to cycle.
- Edison said: I have not failed; I have found ten thousand ways that do not work.
- Dhirubhai Ambani rose with no capital and no high degree through his will and effort.
- Students can prepare mentally, join entrepreneur cells and workshops, learn skills and technology, and use schemes like Mudra loan and Startup India.
- For the short notes on people: Thomas Alva Edison = inventor of the electric bulb; Rutherford = American president who saw Bell's telephone and asked who would use it; Alexander Graham Bell = inventor of the telephone; Chester Carlson = inventor of the photocopier; Bill Gates = Microsoft founder, said that selling is the hardest part for an entrepreneur; William Shakespeare = English playwright, quoted on fate being within us; Zubeen Garg = Assamese singer-artist; Papon (Angarag Mahanta) = Assamese singer. Keep each note to one or two lines.
- Language answers: Synonyms: প্ৰভাত = ৰাতিপুৱা, উষা; কঠিন = টান, জটিল; এলেহুৱা = অলস; ডাঙৰ = বৃহৎ, বিশাল; চেষ্টা = প্ৰয়াস; লগবীয়া = সংগী, বন্ধু; লক্ষ্য = উদ্দেশ্য; নিৰবচ্ছিন্ন = অবিৰত; হাবিয়াস = আগ্ৰহ, ইচ্ছা; সপোন = স্বপ্ন. Antonyms: নতুন ≠ পুৰণি; ক্ষুদ্ৰ ≠ বৃহৎ; সফল ≠ বিফল; কৰ্মহীন ≠ কৰ্মঠ; এলেহুৱা ≠ কৰ্মঠ; সহজ ≠ কঠিন; সপোন ≠ বাস্তৱ; সুবিধা ≠ অসুবিধা; আৰম্ভ ≠ সমাপ্তি; জন্ম ≠ মৃত্যু; সমান ≠ অসমান. Gender change: শিক্ষক = শিক্ষয়িত্ৰী; ছাৰ = বাইদেউ/মেডাম; ছাত্ৰ = ছাত্ৰী; পুৰুষ = মহিলা; বন্ধু = বান্ধৱী. Paired words (যুৱীয়া শব্দ) such as কথা-বতৰা, পঢ়া-শুনা, অগা-পিছা are used in sentences; make a short sentence for each of ল'ৰা-ছোৱালী, হাত-ভৰি, খুৱাই-বুৱাই, জীৱন-জীৱিকা, পা-পইচা.
- Idea expansion (ভাৱ সম্প্ৰসাৰণ): (ক) a hard-working person is strong and brave like a lion, a lazy person is weak like a coward; (খ) the early signs of a thing show its future, as the two first leaves of a radish show how it will grow; (গ) one who stays idle or lies asleep cannot achieve anything, like a sleeping fox that cannot catch a duck. For each, write a short paragraph: meaning, explanation with an example, and message.`;

const CH6 = {
  no: 6, title: C[5], kind: 'গদ্য (Prose)', author: 'দেৱজিৎ ভূঞা',
  words: [
    ['একাগ্ৰতা', 'একাগ্ৰ ব্যক্তিৰ গুণ বা স্বভাৱ, একান্ত আগ্ৰহ'],
    ['নিয়মানুৱৰ্তিতা', 'নিৰ্দিষ্ট নিয়মাৱলী মানি চলা অভ্যাস বা স্বভাৱ'],
    ['আত্মবিশ্বাস', 'আত্মপ্ৰত্যয়'], ['সৃজনশীল', 'সৃজন গুণৰ সংযোগ'], ['সমাপ্ত', 'অন্ত, শেষ']
  ],
  context: NOTES6,
  sections: [
    { title: 'ভাব-বিষয়ক (পৃষ্ঠা ৩২-৩৩)', questions: [
      mk(6)(1, '১ (ক)', 'দশম শ্ৰেণীৰ শ্ৰেণীকোঠাত সোমোৱা শ্ৰেণী-শিক্ষক গৰাকীৰ নাম কি?'),
      mk(6)(2, '১ (খ)', 'শ্ৰেণী-শিক্ষকগৰাকীয়ে আলোচনা কৰিবলৈ লোৱা নতুন বিষয়টো কি আছিল?'),
      mk(6)(3, '১ (গ)', 'এজন উদ্যোগী আৰু কৰ্মহীন নিবনুৱাৰ মাজত থকা ক্ষুদ্ৰ ব্যৱধান কি?'),
      mk(6)(4, '১ (ঘ)', "এজন সফল উদ্যোগী হ'বলৈ কি কি গুণৰ প্ৰয়োজন?"),
      mk(6)(5, '১ (ঙ)', "ক'কা ক'লা কোম্পানীৰ বিজ্ঞাপনটোত কোৱা কথাটো কি?"),
      mk(6)(6, '১ (চ)', 'নাৰায়ণ মূৰ্ত্তী কোন?'),
      mk(6)(7, '১ (ছ)', 'বিজিতে ছাৰক উদ্যোগী সম্পৰ্কে কি কৈছিল?'),
      mk(6)(8, '১ (জ)', 'প্ৰথম অৱস্থাত উদ্যোগীয়ে কি কৰিবলৈ সাজু থাকিব লাগিব?'),
      mk(6)(9, '১ (ঝ)', 'টমাচ আলভা এডিছনে ইলেকট্ৰিক বাল্ব তৈয়াৰ কৰাত বাৰে বাৰে বিফল হৈ কি কৈছিল?'),
      mk(6)(10, '২ (ক)', "চমুকৈ বুজাই লিখা: 'উদ্যোগী পুৰুষ সিংহৰ সমান, এলেহুৱা কাপুৰুষৰ নিচান।' —শিক্ষকগৰাকয়ে কিয় এইদৰে ক'লে বুজাই লিখা।"),
      mk(6)(11, '২ (খ)', "সফল উদ্যোগী হ'বলৈ কিয় কঠিন?"),
      mk(6)(12, '২ (গ)', "এজন উদ্যোগী হ'বলৈ যোৱাটোও চাইকেল চলাবলৈ শিকাৰ দৰে একক প্ৰচেষ্টাৰে কৰা কাম বুলি শিক্ষকগৰাকীয়ে কিয় কৈছে বুজাই লিখা।"),
      mk(6)(13, '২ (ঘ)', 'উদ্যোগী কোনসকল ব্যক্তিক কোৱা হয় বুজাই লিখা।'),
      mk(6)(14, '৩', "ইনফিচ কোম্পানীৰ প্ৰতিষ্ঠাপক কোন? তেওঁ ভাৰতবৰ্ষ তথা বিশ্বৰ এজন সফল উদ্যোগী হোৱাৰ আঁৰৰ কাহিনীটো বৰ্ণনা কৰা।"),
      mk(6)(15, '৪', "'ছাৰ, এজন উদ্যোগী হ'বৰ বাবে শিক্ষাগত অৰ্হতা কেনেধৰণৰ হ'ব লাগিব?'—এইদৰে কোনে সুধিছিল? তাৰ উত্তৰত শিক্ষকে কি কৈছিল বুজাই লিখা।"),
      mk(6)(16, '৫', "'এজন উদ্যোগী হোৱা যিমান সহজ, সফল হোৱাটো কিন্তু সিমান সহজ নহয়।'—কথাযাৰ পাঠৰ আধাৰত বুজাই লিখা।"),
      mk(6)(17, '৬', "'ভাৰতৰ সৰ্বতোকালৰ এজন সফল ব্যৱসায়ী ধীৰুভাই আম্বানীৰ হাতত মূলধনো নাছিল।'—ধীৰুভাই আম্বানীয়ে হাতত মূলধন আৰু শিক্ষাগত অৰ্হতা নথকাকৈ কেনেকৈ এজন সফল উদ্যোগী হ'ব পাৰিছিল, বৰ্ণনা কৰা।"),
      mk(6)(18, '৭', "ছাত্ৰ-ছাত্ৰীসকলক উদ্যোগী হিচাপে মানসিক ভাৱে প্ৰস্তুত কৰি ৰাখিবলৈ কি কি কৰিব পৰা যায়?"),
      mk(6)(19, '৮', 'চমুটোকা লিখা: টমাচ আলভা এডিছন, ৰাডাৰফৰ্ড, আলেকজেণ্ডাৰ গ্ৰাহামবেল, চেষ্টাৰ কাৰ্লচন, বিল গেটচ, উইলিয়াম চেক্সপীয়েৰ, জুবিন গাৰ্গ, অংৰাগ পাপন মহন্ত।', { id: 'as10c6-n8' })
    ] },
    { title: 'ভাষা-বিষয়ক (পৃষ্ঠা ৩৩)', questions: [
      mk(6)(20, '৯', 'সমাৰ্থক শব্দ লিখা: প্ৰভাত, কঠিন, এলেহুৱা, ডাঙৰ, চেষ্টা, লগবীয়া, লক্ষ্য, নিৰবচ্ছিন্ন, হাবিয়াস, সপোন।', { id: 'as10c6-g1' }),
      mk(6)(21, '১০', 'বিপৰীতাৰ্থক শব্দ লিখা: নতুন, ক্ষুদ্ৰ, সফল, কৰ্মহীন, এলেহুৱা, সহজ, সপোন, সুবিধা, আৰম্ভ, জন্ম, সমান।', { id: 'as10c6-g2' }),
      mk(6)(22, '১১', "যুৱীয়া শব্দবোৰেৰে বাক্য সাজা: ল'ৰা-ছোৱালী, হাত-ভৰি, খুৱাই-বুৱাই, জীৱন-জীৱিকা, পা-পইচা। (যেনে— তুমি কথা-বতৰা পাতোঁতে সাৱধান হ'বা। মনে পঢ়া-শুনা কৰি আছে। গাড়ী দুখন অগা-পিছাকৈ গৈ আছে।)", { id: 'as10c6-g3' }),
      mk(6)(23, '১২ (ক)', 'ভাব সম্প্ৰসাৰণ কৰা: উদ্যোগী পুৰুষ সিংহৰ সমান, এলেহুৱা কাপুৰুষৰ সমান।', { id: 'as10c6-g4' }),
      mk(6)(24, '১২ (খ)', 'ভাব সম্প্ৰসাৰণ কৰা: যি মূলা বাঢ়ে তাৰ দুপাততে চিন।', { id: 'as10c6-g5' }),
      mk(6)(25, '১২ (গ)', 'ভাব সম্প্ৰসাৰণ কৰা: শুই থকা শিয়ালে হাঁহ ধৰিব নোৱাৰে।', { id: 'as10c6-g6' }),
      mk(6)(26, '১৩', 'লিংগ পৰিৱৰ্তন কৰা: শিক্ষক, ছাৰ, ছাত্ৰ, পুৰুষ, বন্ধু।', { id: 'as10c6-g7' })
    ] },
    { title: 'গুৰুত্বপূৰ্ণ প্ৰশ্ন (Important Questions)', questions: [
      mk(6)(27, '', 'লেখক দেৱজিৎ ভূঞাৰ চমু পৰিচয় দিয়া।', { id: 'as10c6-x1' }),
      mk(6)(28, '', "সফল উদ্যোগী হ'বলৈ কি কি গুণ লাগে? এই গুণবোৰ কিয় প্ৰয়োজন বুজাই লিখা।", { id: 'as10c6-x2' }),
      mk(6)(29, '', 'আজিকালি চৰকাৰে উদ্যোগী হ\'বলৈ কি কি সহায়-সুবিধা দিছে লিখা।', { id: 'as10c6-x3' }),
      mk(6)(30, '', "'উদ্যোগী হওঁ আহাঁ' পাঠটোৰ মূল উদ্দেশ্য কি লিখা।", { id: 'as10c6-x4' })
    ] }
  ]
};

const NOTES7 = `Chapter 7 "ভাৰতীয় সংস্কৃতি" (Indian culture), an essay by হেম বৰুৱা (Hem Barua). Textbook: Asomiya Sahitya Chayanika (Natun), Class X, Group A (compulsory), prose, pages 34-44. Notes for the AI, written in our own words. Do not copy the lesson. Answer in simple Assamese. The lesson is long and dense; these notes give its main points. If a question needs a detail not found here, answer from the main points and say it is a summary.

MAIN POINTS OF THE ESSAY
1. A great mixing (সমন্বয়). Indian culture is a vast synthesis. Aryan, non-Aryan, Mongoloid and Dravidian streams and sub-streams make up its ocean. Later Greeks, Shakas, Huns and others also came in groups and chose to settle. The mixing took place in language, social and political ideals, literature, art and philosophy, and it was so deep that it is hard to find the root of each stream.
2. Ever-growing power. The real power is the ever-growing power (ক্ৰমবৰ্ধমান শক্তি); it is the life of Indian culture, which is why it is a living force. Spengler's theory about the rise and fall of civilizations did not apply to it. The essay then separates two words. Civilization (সভ্যতা) means a special social or political condition, a way of organised society. Culture (সংস্কৃতি) is the living genius of a nation or society, shown in language, literature, fine arts and philosophy; it is the yardstick of a nation. A civilised society helps in creating and shaping culture.
3. A never-broken flow. The unbroken flow of culture is the main wealth of Indian life. It flows like a ceaseless river. India's geography is varied (desert, monsoon, high mountains, wide plains), so life too is varied, and Indian minds learnt to accept differences and harmony. Because of the vast land, waves of different people were invited, and people poured in from all sides of Asia. Rahul Sankrityayan's book "ফ্ৰম ভল্গা টু গংগা" describes this at length. Those who came to stay in India kept their links with Central Asia. The Greeks tried to join Punjab and Afghanistan in one state, and failed; the Mauryas' expansion tried the same with Kandahar. Indian culture spread over South-East Asia (Burma, Cambodia, Indonesia); the Hindu state of Bali still shows it after 1200 years. The movement was by sea and by land.
4. History of rise and fall. India's history is full of rise and fall of kingdoms, invasions and changes of rulers, yet the main stream of culture kept flowing and was not blocked by that. The Mohenjo-daro and Harappa culture was older than the Aryans. It was destroyed in time, but it did not vanish: the Aryans who came later built a new cultural life on top of it, and took from it much of its cultural wealth. The worship of Shiva and Shakti is traced back there by scholars. The idea of Shiva in meditation is a cultural wealth of Mohenjo-daro.
5. Strength of the core. Indian culture's heart was strongly knit and elastic, so attacks from outside mostly failed; outsiders who came in small numbers were soaked up by its strong influence. The Rajputs, for example, were not the first inhabitants of India, yet they helped greatly in the growth of Indian culture, and Rajput painting is a proof.
6. Dravidian-Aryan mixing. Some Dravidian gods and goddesses were taken into the Aryan faith; Dravidian priests were given a place in the Brahmin class. Sarvapalli Radhakrishnan calls the story of Krishna subduing Kaliya (কালিয়দমন) a symbolic dance showing the Aryans civilising the non-Aryans. The Vedas have no goddess worship; Shiva, Shakti and linga worship, and some funeral rites, came from the non-Aryans. Kamakhya is an old non-Aryan goddess; later she was accepted as a form of Kali or Durga. In Kamakhya the early priests were from the local community, before the Brahmins took over in the Koch kingdom period.
7. Greek and Buddhist period. The Greeks conquered Mycenaean people in their own country but were changed by them; after becoming part of the Roman empire the Greeks did the same. A kingdom may win, but that is not a victory of the soul; a higher culture can conquer the conqueror. The period of the spread of Buddhism can be called the age of the expansion of Indian culture. Some scholars see Buddhist literature even in the thought of Christ's Sermon on the Mount. Sufism (ছুফিবাদ) and the Upanishads show a striking likeness.
8. Sculpture and architecture. Indian sculpture, minor arts, painting and literature show the same mixing. North Indian sculpture is different from South Indian sculpture, which remained free of foreign influence for long. South Indian temple art (such as the Kanchipuram temple) is huge in scale and shows a different kind of gradual building, with columns and decoration, while North Indian temples show circles and curves. Islamic sculpture's main wealth is simplicity and fineness of structure (গঠনৰ সৰলতা আৰু সূক্ষ্মতা): line joins line, and nothing is more than needed. Where Hindu and Islamic ideals came together, a new Indian style was born, such as the Taj Mahal. Where it did not succeed, the mixing was a failure, as the book says of the incomplete art of Fatehpur Sikri and of Itmad-ud-Daulah's tomb. Hindu symbols like the lotus and the kalash were used even on tombs of Muslim emperors. The two communities were broad-minded in culture, which gave birth to new examples of fine art.
9. Painting. Of the fine arts, painting is the most lasting. Chinese painting gives China its identity, Mexican painting gives Mexico its identity; in the same way the paintings of Ajanta recall the Buddhist age of Indian culture. Ajanta is in Aurangabad district of Maharashtra and has about thirty caves from the Buddhist age (between 2nd century BCE and the 9th century CE, as the glossary says). Two themes appear in Ajanta paintings: the life of renunciation (সন্ন্যাস) and the life of the community (সমূহীয়া জীৱন), both drawn together. The second group shows life as joy, with strength, fame, love and youth. In the first group there is mercy, meditation and silence. They reflect two different worlds, yet they are not drawn apart, and the artist keeps the unity of real life. Women, men and children are all drawn in the same place. This is the glory of Ajanta painting.
10. Mughal painting. In Babur's time a new kind of painting entered India. It was rooted in strong individualism, born in the courts of Timur Khan and Chengiz Khan, and shaped by the nature of that age. It has enthusiasm and inspiration, not much emotion. The Mughal and Rajput arts have joy, sweetness and a charm. Mughal painting mixed with the earlier Indian painting, and that mixing made a new style, which also took the plainness of Ajanta.
11. Music. Indian classical music is serious and varied in the south; in the north we see a new element: a soaring, free feeling joined to seriousness, which can be called the influence of folk music on tune and instrument. The two opposite aims in all arts: one aims at show and glitter, the other at restraint and plainness; the second touches the heart and soul and gives the experience of self-touch. The first shows outward spread; the second does not.
12. Religious meeting of Hindus and Muslims. In the beginning the clash between Muslims and Hindus created a stir in Hindu minds; finally disappointment came after the revolt failed, and Hindu minds turned to the inner world of the spirit and to spirituality. Islam's equality and brotherhood attracted the poor and the lowest classes; Islam's message of the freedom of the individual soul spread quickly. People who were crushed by the caste system found freedom in it.
13. Literature. Indian culture is rich in literature, which was mostly devotional and spiritual. Under Pathan and Mughal rule, Bengali literature grew greatly; Maharashtra's devotional poetry and literature also became world-famous. Tulsidas's Ramayana, Sankardev's Kirtan and Madhavdev's Namghosa are treasures of the people. In British times literature gained variety: new forms, social centres, and the idea of world literature.
14. Gandhi's view and the writer's conclusion. Gandhiji said that the culture of the new age must be an object of synthesis. What was true and good in the past has been accepted with a fair view, so the root of the present culture should be built firmly. To make that real, sculpture and arts like it must become the wealth of the whole of life. The new culture must be a synthesis, a wealth of the common people, and must give life to place and time-conquering art.

READING OF THE LESSON (পাঠবোধ, in our words)
Indian culture is a culture of synthesis. Its history is very long. Even before the Aryans came, a strong culture had grown in India. The main current of Indian culture has flowed on through the Aryan culture to this day. At different stages of history, many groups with their own culture came to India. They too were taken by the strong Indian culture and in turn made it richer with their own cultural elements.

WORD MEANINGS (own words)
অদৃষ্ট = fate. অধোগামী = moving downward. অবিচ্ছিন্ন = unbroken, without pause. অলেখ = very many, countless. অসামঞ্জস্য = lack of likeness, disharmony. আঁচোৰ = scratch. আঁতিগুৰি মাৰি = in full detail. আনন্দাপ্লুত = overwhelmed with joy. আফগানিস্তান = a country to the north-west of India. আস্থা = trust. আড়ম্বৰ = show, glitter. উচ্চাঙ্গ সঙ্গীত = classical music. উদ্বাউল = restless. চঞ্চল = unsteady. তৰহৰ = of kinds. তিষ্ঠি = remain. ধ্যানস্থ = absorbed in meditation. নৈৰাশ্য = hopelessness. নিস্তেজ = without energy, dull. প্ৰাদুৰ্ভাৱ = arrival, appearance. প্ৰেৰণা = inspiration. বহিৰাগত = from outside. ব্যৱধান = difference. ব্যাপ্ত = spread. বৈশিষ্ট্য = special quality. ভাৰাক্ৰান্ত = burdened with feeling. মৰ্মস্থলী = the heart. মাপকাঠি = a measure. যোজন = four krosh (13 km as the book says = 1 yojan). সমন্বয় = mixing, harmony. সুকুমাৰ কলা = the five fine arts: music, poetry, painting, architecture and sculpture. ক্ষণস্থায়ী = short-lived. অজন্তা = the Buddhist-age cave art site in Aurangabad district, Maharashtra. কীট্ছ (Keats) = the English romantic poet John Keats, who wrote poetry up to 24 years, died young, after severe criticism of "Endymion". পণ্ডিত ৰাহুল সংকৃত্যায়ন = originally named Kedarnath Pande, from Azamgarh (UP); took Buddhism in Sri Lanka and became Rahul; a linguist and historian; taught Sanskrit in Leningrad; wrote "মধ্য এচিয়াৰ ইতিহাস" (Sahitya Akademi winner) and the famous "ফ্ৰম ভল্গা টু গংগা". সৰ্বপল্লী ৰাধাকৃষ্ণণ = a famous Indian philosopher, taught at Calcutta University, vice-chancellor of Banaras Hindu University, ambassador to Russia, then India's Vice-President and the second President.

ABOUT THE WRITER (লেখক-পৰিচয়)
হেম বৰুৱা (1915-1977) was born in Tezpur. He passed the entrance exam from Tezpur Government High School in 1932, I.A. from Cotton College in 1934 and B.A. in 1936, and M.A. from Calcutta University in 1938. He started as a lecturer at Jorhat College in 1940 and became the principal of Bholanath Barua College (Guwahati) in 1944. He was a pioneer of modern Assamese poetry. His works: "বালিছন্দা", "মনময়ূৰী", "আধুনিক সাহিত্য", "এই গাঁও এই গীত", "ৰঙা কবৰী ফুল", "ইজৰাইল", "The Red River and Blue Hill" and others. He edited the magazines "জনতা" and "পছোৱা". He was president of the Asam Sahitya Sabha session at Dhubri in 1972. He was a fine speaker and a successful Member of Parliament.

FACTS THE EXERCISE QUESTIONS ASK ABOUT
- The life (প্ৰাণ) of Indian culture is its ever-growing power.
- "ফ্ৰম ভল্গা টু গংগা" was written by Rahul Sankrityayan.
- Sarvapalli Radhakrishnan calls the story of Kaliya Daman a symbolic dance of the Aryans civilising the non-Aryans.
- The age of the spread of Buddhism can be called the age of the expansion of Indian culture.
- The worship of Shiva and Shakti traces its roots to Mohenjo-daro and Harappa.
- The main wealth of Islamic sculpture is the simplicity and fineness of its structure.
- The two themes of Ajanta painting: a life of renunciation, and the happy life of society.
- Gandhiji said the culture of the new age must be a synthesis and the wealth of the common people.
- Of the fine arts, painting is said to be the most lasting.
- Language answers: Sandhi: সংস্কৃতি = সম্ + কৃতি; সমন্বয় = সম্ + অন্বয়; সম্বন্ধ = সম্ + বন্ধ; ভাৰাক্ৰান্ত = ভাৰ + আক্ৰান্ত; সম্মত = সম্ + মত. Parts of speech: বৈচিত্ৰ্য (noun) → বিচিত্ৰ (adjective); ভৌগোলিক (adjective) → ভূগোল (noun); বিস্তৃতি (noun) → বিস্তৃত (adjective); নৈৰাশ্য (noun) → নিৰাশ (adjective); বিপ্লৱ (noun) → বৈপ্লৱিক (adjective).
- For the three ব্যাখ্যা lines give three short parts: where it comes from (essay "ভাৰতীয় সংস্কৃতি", Hem Barua), the meaning in simple words, and what it shows.
- For the 25-word writer note, keep it within about 25 words: Hem Barua, born Tezpur 1915, poet, professor and MP, pioneer of modern Assamese poetry, president of Sahitya Sabha, Dhubri 1972.`;

const CH7 = {
  no: 7, title: C[6], kind: 'গদ্য (Prose)', author: 'হেম বৰুৱা',
  words: [
    ['অদৃষ্ট', 'ভাগ্য'], ['অধোগামী', 'তললৈ গতি কৰা'], ['অবিচ্ছিন্ন', 'বিৰামহীন, ছিঙি নোযোৱা'], ['অলেখ', 'বহুত; অগণন; অসংখ্য'],
    ['অসামঞ্জস্য', 'সাদৃশ্য নথকা'], ['আঁতিগুৰি মাৰি', 'বিশদভাৱে'], ['আনন্দাপ্লুত', 'আনন্দত আত্মহৰা হোৱা'], ['আস্থা', 'বিশ্বাস'],
    ['আড়ম্বৰ', 'জাকজমকতা'], ['উচ্চাঙ্গ সঙ্গীত', 'শাস্ত্ৰীয় সংগীত'], ['উদ্বাউল', 'উদ্গ্ৰীৱ'], ['চঞ্চল', 'স্থিৰতা নথকা'], ['তৰহৰ', 'বিধৰ, ধৰণৰ, প্ৰকাৰৰ'],
    ['তিষ্ঠি', 'বৰ্তি'], ['ধ্যানস্থ', 'ধ্যানমগ্ন'], ['নৈৰাশ্য', 'নিৰাশ ভাৱ'], ['নিস্তেজ', 'তেজহীন, শেঁতা'], ['প্ৰাদুৰ্ভাৱ', 'উদ্ভৱ, প্ৰকাশ'], ['প্ৰেৰণা', 'উৎসাহ'],
    ['বহিৰাগত', 'বিদেশী; দেশৰ বাহিৰৰ পৰা অহা লোক'], ['ব্যৱধান', 'পাৰ্থক্য'], ['ব্যাপ্ত', 'বিয়পি থকা'], ['বৈশিষ্ট্য', 'বিশেষত্ব'], ['ভাৰাক্ৰান্ত', 'ভাৰৰ হেঁচাত কাতৰ হোৱা, দুখক্লিষ্ট বা চিন্তাক্লিষ্ট'],
    ['মৰ্মস্থলী', 'হৃদয়মূল'], ['মাপকাঠি', 'জোখ লোৱা যতন'], ['যোজন', 'চাৰি ক্ৰোশ (১৩ কি.মি.= ১ যোজন)'], ['সমন্বয়', 'সম্প্ৰীতি; মিলন'],
    ['সুকুমাৰ কলা', 'সংগীত, কবিতা, চিত্ৰবিদ্যা, স্থাপত্য আৰু ভাস্কৰ্য এই পাঁচবিধক সুকুমাৰ কলা বোলে'], ['ক্ষণস্থায়ী', 'খন্তেকীয়া']
  ],
  context: NOTES7,
  sections: [
    { title: 'ভাব-বিষয়ক (পৃষ্ঠা ৪৩-৪৪)', questions: [
      mk(7)(1, '১', 'ভাৰতীয় সংস্কৃতিৰ প্ৰাণ কি?'),
      mk(7)(2, '২', "'ফ্ৰম ভল্গা টু গংগা' কাৰ ৰচনা?"),
      mk(7)(3, '৩', "সৰ্বপল্লী ৰাধাকৃষ্ণণে 'কালিয়দমন'ৰ কি আখ্যা দিছে?"),
      mk(7)(4, '৪', 'কোনটো যুগক ভাৰতীয় সংস্কৃতিৰ বিস্তাৰ যুগ বুলিব পাৰি?'),
      mk(7)(5, '৫', "শিৱ আৰু শক্তি পূজাৰ মূল ক'ত আবিষ্কাৰ হৈছিল?"),
      mk(7)(6, '৬', 'ইছলামীয় ভাস্কৰ্যৰ মূল সম্পদ কি?'),
      mk(7)(7, '৭', 'অজন্তাৰ ছবিবোৰত প্ৰকাশ পোৱা ভাৱবস্তু দুটা কি কি?'),
      mk(7)(8, '৮', "গান্ধীজীয়ে নতুন যুগৰ ভাৰতীয় সংস্কৃতি কেনেকুৱা হ'ব লাগে বুলি মত প্ৰকাশ কৰিছে?"),
      mk(7)(9, '৯', 'সুকুমাৰ কলাৰ ভিতৰত কোনটো শিল্পক বেছি স্থায়ী বোলা হৈছে?'),
      mk(7)(10, '১০', 'হেম বৰুৱাৰ সাহিত্য-চৰ্চা সম্পৰ্কে পঁচিছটামান শব্দৰ ভিতৰত এটি পৰিচয় দিয়া।'),
      mk(7)(11, '১১', "'ভাৰতীয় সংস্কৃতি' পাঠটোৰ সাৰাংশ লিখা।"),
      mk(7)(12, '১২', "'ভাৰতীয় সংস্কৃতি এক বিৰাট সমন্বয়ৰ বস্তু'। — এই কথাযাৰ কিমানদূৰ যুক্তিপূৰ্ণ, 'ভাৰতীয় সংস্কৃতি' পাঠটোৰ আধাৰত বিচাৰ কৰা।"),
      mk(7)(13, '১৩', "'সভ্যতা আৰু সংস্কৃতি' শব্দ দুটাৰ মাজৰ পাৰ্থক্য বিচাৰ কৰা।"),
      mk(7)(14, '১৪', 'উত্তৰ ভাৰতীয়, ভাস্কৰ্যৰ বিষয়ে তোমাৰ পাঠ্যপুথিৰ সহায়ত লিখা।'),
      mk(7)(15, '১৫', 'অজন্তাৰ গুহাৰ শিল্পকলাৰ এটি বিৱৰণ দিয়া।'),
      mk(7)(16, '১৬', 'মোগল সম্ৰাট বাবৰৰ আমোলত ভাৰতত প্ৰৱেশ কৰা চিত্ৰকলাৰ নতুন ধাৰাটি কেনে আছিল লিখা।'),
      mk(7)(17, '১৭', 'উত্তৰ ভাৰতৰ সংগীতে কি নতুন বস্তু আমাৰ চকুত পেলায় বুলিছে?'),
      mk(7)(18, '১৮', 'ভাৰতীয় সংস্কৃতিত ইছলামৰ অৱিহণাৰ এটি টোকা যুগুত কৰা।'),
      mk(7)(19, '১৯', 'প্ৰাক্-মুছলিম যুগ আৰু মুছলিম যুগৰ ভাৰতীয় ভাস্কৰ্য আৰু শিল্পকলাৰ বিষয়ে এটি টোকা যুগুত কৰা।'),
      mk(7)(20, '২০ (ক)', 'ব্যাখ্যা কৰা: সংস্কৃতিৰ অবিচ্ছিন্ন ধাৰাই হৈছে ভাৰতীয় জীৱনৰ মূল সম্পদ।'),
      mk(7)(21, '২০ (খ)', 'ব্যাখ্যা কৰা: ভাৰতৰ বুৰঞ্জী হৈছে ৰাজ্যৰ উত্থান-পতন, ভঙা-গঢ়াৰ সবিশেষ বুৰঞ্জী।'),
      mk(7)(22, '২০ (গ)', 'ব্যাখ্যা কৰা: সকলো আৰ্টৰ মূলতে দুটা বিপৰীত পন্থাই কাম কৰা দেখা যায়।')
    ] },
    { title: 'ভাষা-বিষয়ক (পৃষ্ঠা ৪৪)', questions: [
      mk(7)(23, '১', 'সন্ধি ভাঙা: সংস্কৃতি, সমন্বয়, সম্বন্ধ, ভাৰাক্ৰান্ত, সম্মত।', { id: 'as10c7-g1' }),
      mk(7)(24, '২', 'বিশেষ্য বা বিশেষণলৈ নিয়া: বৈচিত্ৰ্য, ভৌগোলিক, বিস্তৃতি, নৈৰাশ্য, বিপ্লৱ।', { id: 'as10c7-g2' })
    ] },
    { title: 'গুৰুত্বপূৰ্ণ প্ৰশ্ন (Important Questions)', questions: [
      mk(7)(25, '', 'হেম বৰুৱাৰ চমু পৰিচয় দিয়া।', { id: 'as10c7-x1' }),
      mk(7)(26, '', 'ভাৰতীয় সংস্কৃতিৰ গঠনত আৰ্য আৰু অনাৰ্যৰ সমন্বয়ৰ বিষয়ে লিখা।', { id: 'as10c7-x2' }),
      mk(7)(27, '', 'ভাৰতীয় চিত্ৰকলাত অজন্তা আৰু মোগল চিত্ৰকলাৰ পাৰ্থক্য লিখা।', { id: 'as10c7-x3' }),
      mk(7)(28, '', 'ৰাহুল সংকৃত্যায়ন আৰু সৰ্বপল্লী ৰাধাকৃষ্ণণৰ বিষয়ে চমু টোকা লিখা।', { id: 'as10c7-x4' })
    ] }
  ]
};

const NOTES8 = `Chapter 8 "অসমৰ জনগোষ্ঠীৰ গাঁথনি আৰু সংস্কৃতি" (The make-up of Assam's peoples and their culture), an essay by আব্দুছ ছাত্তাৰ (Abdus Sattar). Textbook: Asomiya Sahitya Chayanika (Natun), Class X, Group A (compulsory), prose, pages 45-52. Notes for the AI, written in our own words. Do not copy the lesson. Answer in simple Assamese. If a question needs a detail not in these notes, answer from the main points and say it is a summary.

MAIN POINTS OF THE ESSAY
1. A mixed land. The whole of Assam is full of many castes, sub-castes and tribal groups, and with them many problems; so its culture too is varied. Before the 13th century, Assam was a place where Mongoloid groups from the Hukang valley (north-east) and from south-western China settled. Even before them, Assam was the home of tribal (non-Aryan) groups such as the Kachari, Chutia, Koch, Mech, Dimasa, Deori, Mising, Bodo, Tiwa and Karbi. These groups were the carriers of Assamese folk culture. In older times Assam or Kamrup included what is now Arunachal (Aka, Dafla, Abor, Mishmi and others). Garo, Mizo, Khasi, Jaintia and Garo Hills were later cut off; Nagaland, Mizoram, Arunachal and Meghalaya are the states made by keeping their own language and culture. The people of old Assam were not all Aryan. The Mongoloid groups who came in followed their own language, religion and customs, and slowly came under the influence of the local people.
2. Religion and magic. Hindu Tantric religion and Buddhism were present in ancient Assam. The Ahoms stayed long, took up the Hindu religion, and largely gave up their own farming culture. Religion held a special place in tribal folk culture, going even up to buffalo sacrifice and human sacrifice (ম'হ-বলি, নৰ-বলি). The whole country was famous from ancient times for magic spells and sorcery (যাদু-মন্ত্ৰ, ঐন্দ্ৰজালিক বিদ্যা).
3. Old literature. The raw material of Assam's old literature includes unwritten songs: garakhiya naam, nichukoni geet, nao-khelowa geet, baromahi geet, aainaam, biyanaam, bongeet, bihugeet, deh-bichar geet, mantra literature and Dak's sayings. When writing came, some of these changed their original shape and the modern influence fell on them. In that period the non-Aryan (pre-Aryan) culture of Assam was more important than the Aryan culture.
4. Coming of others. From the 13th century on, Ahoms, Muslims and people from other parts of India came: as conquerors, as war prisoners, for trade, for worship and pilgrimage, and some as refugees. Simple groups like Kachari, Chutia, Koch and Bodo accepted all of them without objection. Each kept its own religion and its own culture, yet one community was influenced by another. Those who came from outside slowly began to take up the language and culture of the land: this is the way a culture-rich people merges with another culture-rich people. They accepted this land as their own and took Assamese as their language, and so the great Assamese people formed. Culture changed along with it: liked customs, food and ways of living were taken from one another, and even dress and ornaments changed. It was a system of give and take, and nobody forced anybody.
5. Language. Many words from different languages entered Assamese and made it richer. Because of the mixing, the Assamese people became more united. The Ahoms and Muslims and the Brahmin-Kshatriyas of north India added to the culture of the earlier local tribes. When people kept a link with their own homes (Delhi, Kannauj) they remained outsiders; when they cut that link and counted themselves as Assamese and took the local culture, they became Assamese. Mising, Kachari, Tiwa, Karbi, Deori and others kept their own languages alive but also use Assamese, to talk with the rest. Outsiders speak Assamese with each other, and Assamese was also the common language of Meghalaya, Nagaland and Arunachal; the book calls it the "এনাজৰীডাল" (a rope) that tied everyone together.
6. A secular way of life. A secular policy had existed in Assam in an unspoken way from early times. Namghar, mosque, temple and Buddhist vihar were set up and worshipped in without trouble. The Assamese people are a mixed, culture-rich people, and nobody should argue about that.
7. Language and religion together. Assamese-speaking, Ahom-language, Brahmin-Kshatriya Sanskrit and Muslim Arabic-Persian users all have Assamese as their mother tongue. This is called the "Process of Assimilation" (সমন্বয়ৰ প্ৰক্ৰিয়া). People adopted Assamese language and culture and counted Assam as their birthplace, and so became Assamese. This is the natural pace.
8. British period. From the early 19th century a new age began. By the Treaty of Yandabu (1826, between the Burmese king and the British) the British gained Assam and Assam's independence sun set. New peoples came: some for jobs, some as tradesmen. Many did not learn Assamese. From 1836 to 1873 the British made Bengali the language of school teaching in Assam. Because of the efforts of Assamese language lovers, Assamese came back into schools and courts. The first attempt of those who wanted to divide Assam failed, and the reverse of Assamese was stopped.
9. Tea garden workers. The British began tea gardens and brought tough labourers from Bihar, Odisha, Madhya Pradesh and Uttar Pradesh: Santhal, Kurmi, Musahar, Munda, Telegu, Ho, Bhumij, Oraon, Tanti, Lohar and others (as printed in the book). They became an essential part of the tea industry. Over time they kept some of their own culture but took up Assamese speech and many local customs, and became part of Assamese society and gave much to Assam's economy. But because they were not educated they remained backward, and living in the closed surroundings of the tea gardens they were cut off somewhat from local culture.
10. East Bengal Muslims. In the fourth decade of the 20th century (before India's independence) people from Mymensingh and other parts of East Bengal came. They were Muslims by religion. They settled in the char (river-island) areas and in places like Nagaon, Kamrup, Darrang and Goalpara, brought new farming methods, cleared forest and marsh and began cultivation, and jute farming spread through them. They gave up their mother tongue, accepted Assamese and sent children to Assamese-medium schools. They are called "na-Asomiya" Muslims, yet they are part of the Assamese people.
11. Railways and trade. With the British came railways, trade and easier travel. Punjabis, Sikhs, Marwaris, Biharis and Rajasthanis came for trade; Nepalis had come earlier. Many became Assamese, though most kept ties with their own home regions. The best way of merging is to accept the language.
12. After 1947. India became free on 15 August 1947 and the country was divided. Part of the people went to Pakistan; later East Pakistan became Bangladesh, and entry of foreigners into Assam continued. This is a political matter: the nation should expel citizens from outside the country, and no Assamese or Indian can object. Assamese people should keep their own language, literature, speech, farming culture and dress.
13. Food and dress. With the British came coat-pant, cake and biscuits, planes and motor vehicles, and hotels. Hindu and Muslim society, which had earlier lived with separate food and drink, now sat together. Pulao, korma-kofta, cake-biscuit, roti and paratha became common; Bengali rasgulla, lal-mohan and singara; luchi-puri; and Madras dosa, sambar and idli in hotels. Caste and sub-caste distinctions weakened; people began to eat together, take part in each other's weddings, funerals and festivals. All of this came by itself, a natural process of culture, not by force.
14. Conclusion. The writer says Assam should not dig up its mixed, rich culture because of narrow-mindedness; the need is to keep national unity and friendship. Assam's varied groups can keep the features of Assamese culture alive.

READING OF THE LESSON (পাঠবোধ, in our words)
The Assamese people, formed from many language groups, arts, customs and manners, have recently begun to break up. The lesson is relevant today because it helps to wake the feeling of brotherhood, tying all with the rope of unity. Especially against Assam's background, the proof of friendship shown from ancient times by people of many languages and religions living together is useful and needed at all times.

WORD MEANINGS (own words)
আঁহফলা নীতি = a mind that divides people. উপভাষা = a regional form of the main language. জাতি = clan, lineage; a body of people living in one land, with one language and culture. জাহ যোৱা = to merge, to mix. ডাক = a legendary man, son of the Brahmin Barahamihir and a woman of the Kumar family; born (it is said) at Lehidangra near Barpeta; his sayings (ডাকৰ বচন) are called "like the voice of the Veda" in Assamese life, full of practical advice mostly on farming; they passed by mouth from generation to generation before being written. তান্ত্ৰিক ধৰ্ম = Hindu religion based on ancient tantra. নিগাজী = permanent. প্ৰব্ৰজন = moving from one place to settle at another. বৌদ্ধ ধৰ্ম = the religion preached by Gautama Buddha; its core is that non-violence is the highest dharma. স্বকীয়তা = one's own character. লোকগীত = songs passed by mouth from ancient times, like nichukoni geet, naokhelowa geet, baromahi geet, aai-naam, biya-naam, bihugeet, bongeet. ইয়াণ্ডাবু সন্ধি = the treaty of 1826 between the Burmese king (Mān) and the British; after the Burmese cruelty in Assam, the British helped Assam, but then drove the Burmese out and took Assam; Assam's independence sun set. এটা সংস্কৃতি সম্পন্ন জাতি আন এটা সংস্কৃতি সম্পন্ন জাতিৰ লগত জাহ যোৱাৰ ব্যৱস্থা = when two culture-rich peoples are drawn to each other's customs, ways, dress and cooking, they take them up and mix; later it is hard to trace the roots; the peoples join and a strong culture arises.

ABOUT THE WRITER (লেখক-পৰিচয়)
আব্দুছ ছাত্তাৰ (1922-1987) was born at Titabar in Jorhat district. He made his name in Assamese literature through thoughtful writing. His books: "কৃষ্ণকান্ত সন্দিকৈ", "প্ৰসংগকোষ", "সংমিশ্ৰিত অসমীয়া সংস্কৃতি", "দৃষ্টি আৰু সৃষ্টি", "উদ্ধৃতি সহচৰ" are all of high quality. He went to Afghanistan as a teacher and has written beautifully of the old ties of love between India and that land. He was the chief editor of the Asam Sahitya Sabha and died young in 1987.

FACTS THE EXERCISE QUESTIONS ASK ABOUT
- The outside group that came to Assam in the 13th century: the Mongoloid Ahom group (from the Hukang valley side).
- Assam was famed from ancient times for magic spells and sorcery (যাদু-মন্ত্ৰ আৰু ঐন্দ্ৰজালিক বিদ্যা).
- What made the Assamese people more compact: the mixing of languages (ভাষিক সংমিশ্ৰণ).
- The rope that tied everyone: the Assamese language.
- Mongoloid groups of Assam: Kachari, Chutia, Koch, Mech, Dimasa, Deori, Mising, Bodo, Tiwa, Karbi and similar.
- Carriers (ধাৰক) of the Assamese people's culture: Kachari, Chutia, Koch, Bodo, Mech and others.
- Bengali was the school language in Assam from 1836 to 1873.
- Tea workers came from Bihar, Odisha, Madhya Pradesh and Uttar Pradesh, such as Santhal, Kurmi, Munda, Oraon and Telegu groups.
- Food items named in the lesson: pulao, korma-kofta, paratha, cake and biscuit, roti, rasgulla, lal-mohan, singara, luchi-puri, dosa, sambar, idli.
- Old Assamese literature's raw material: the folk songs and sayings listed above (garakhiya naam, nichukoni geet, nao-khelowa geet, baromahi geet, aainaam, biyanaam, bongeet, bihugeet, deh-bichar geet, mantra literature, Dak's sayings).
- For the three তাৎপৰ্য lines, use three short parts: where it comes from (essay by Abdus Sattar), the meaning in simple words, and what it shows (the unity of Assam's many peoples).
- Language answers: Sandhi: সংস্কৃতি = সম্ + কৃতি; জলাঞ্জলি = জল + অঞ্জলি; স্বাধীন = স্ব + অধীন. Words with the prefix "প্ৰ": প্ৰবল, প্ৰকাশ, প্ৰভাত, প্ৰচাৰ, প্ৰসিদ্ধ, প্ৰদান. Compound words used in sentences: ভাষা-সংস্কৃতি, পূজা-পাৰ্বণ, বেপাৰ-বাণিজ্য, সহজ-সৰল, দিয়া-লোৱা, এৰা-ধৰা; make a short correct sentence for each.`;

const CH8 = {
  no: 8, title: C[7], kind: 'গদ্য (Prose)', author: 'আব্দুছ ছাত্তাৰ',
  words: [
    ['আঁহফলা নীতি', 'বিভেদকামী মনোভাৱ'], ['উপভাষা', 'মূল ভাষাৰ আঞ্চলিক ৰূপ'],
    ['জাতি', 'কুল, বংশ; কোনো এক ভূ-খণ্ডত সাধাৰণতে একে ভাষা, ধৰ্ম-সংস্কৃতিৰে বসবাস কৰা জনসমষ্টি'], ['জাহ যোৱা', 'জীণ যোৱা, মিলি যোৱা'],
    ['ডাক', 'কিংবদন্তী পুৰুষ, বৰাহমিহিৰ ব্ৰাহ্মণ আৰু কুমাৰ কুলৰ নাৰীৰ সন্তান; ডাকৰ বচন কৃষিজীৱী মানুহৰ বাবে উপদেশমূলক'],
    ['তান্ত্ৰিক ধৰ্ম', 'প্ৰাচীন তন্ত্ৰৰ ওপৰত প্ৰতিষ্ঠিত হিন্দু ধৰ্ম'], ['নিগাজী', 'স্থায়ী'], ['প্ৰব্ৰজন', 'এখন ঠাইৰ পৰা আন এখন ঠাইলৈ আহি বাস কৰা কাৰ্য'],
    ['বৌদ্ধ ধৰ্ম', 'গৌতম বুদ্ধই প্ৰচাৰ কৰা ধৰ্ম; মূলমন্ত্ৰ—অহিংসাই পৰম ধৰ্ম'], ['স্বকীয়তা', 'নিজস্বতা'],
    ['লোকগীত', 'অনাদি কালৰ পৰা মুখে মুখে চলি অহা মৌখিক গীত'], ['ইয়াণ্ডাবু সন্ধি', '১৮২৬ চনত মানৰজা আৰু বৃটিছৰ মাজত হোৱা সন্ধিচুক্তি, যাৰ ফলত অসম বৃটিছৰ হাতলৈ যায়']
  ],
  context: NOTES8,
  sections: [
    { title: 'ভাব-বিষয়ক (পৃষ্ঠা ৫১-৫২)', questions: [
      mk(8)(1, '১ (ক)', 'অতি চমু উত্তৰ লিখা: ত্ৰয়োদশ শতিকাত অসমলৈ অহা বহিৰাগত গোষ্ঠী কোনটো?'),
      mk(8)(2, '১ (খ)', 'প্ৰাচীন কালৰে পৰা অসম দেশ কিহৰ বাবে প্ৰসিদ্ধ আছিল?'),
      mk(8)(3, '১ (গ)', 'কিহে অসমীয়া জাতিক অধিক কট্কটীয়া কৰিলে?'),
      mk(8)(4, '১ (ঘ)', 'সকলোকে বান্ধি থোৱা এনাজৰীডাল কি আছিল?'),
      mk(8)(5, '১ (ঙ)', 'অসমৰ মঙ্গোলীয় গোষ্ঠীৰ লোক কোনবিলাক?'),
      mk(8)(6, '২ (ক)', 'চমু উত্তৰ লিখা: অসমীয়া জনগোষ্ঠীৰ ধাৰক বুলিলে কোনসকলক বুজায়?'),
      mk(8)(7, '২ (খ)', 'কিমান চনৰ পৰা কিমান চনলৈ অসমৰ বিদ্যালয়ত বঙলা ভাষা চলিছিল?'),
      mk(8)(8, '২ (গ)', "চাহ-উদ্যোগৰ কৰ্মীসকল কোন? তেওঁলোক ক'ৰ ক'ৰ পৰা অসমলৈ আহিছিল?"),
      mk(8)(9, '২ (ঘ)', 'পাঠটিত থকা খাদ্য-বস্তুৰ এখন তালিকা প্ৰস্তুত কৰা।'),
      mk(8)(10, '৩', 'অসমৰ পুৰণি সাহিত্যৰ সমলবোৰ কি কি?'),
      mk(8)(11, '৪', "'অসমৰ বৈচিত্ৰপূৰ্ণ জনগোষ্ঠীৰ গাঁথনিত অসমীয়া সংস্কৃতিৰ বৈশিষ্ট্য ৰক্ষা পৰিছে।' — কথাযাৰৰ গুৰুত্ব ব্যাখ্যা কৰি অসমৰ জনগোষ্ঠীৰ বৈচিত্ৰ্যৰ কথা বৰ্ণনা কৰা।"),
      mk(8)(12, '৫', "'বিশেষ এটা ঔদ্যোগিক আবেষ্টনীৰ মাজত বসবাস কৰিবলৈ লোৱা কাৰণেও থলুৱা সংস্কৃতিৰ পৰা আঁতৰিও পৰিল।' — ইয়াত কি ঔদ্যোগিক আবেষ্টনীৰ কথা উল্লেখ কৰিছে আৰু কোনে, কিহৰ বাবে আঁতৰি পৰাৰ কথা কৈছে — পাঠৰ আলমত বিচাৰ কৰা।"),
      mk(8)(13, '৬', "'এটা সংমিশ্ৰিত - সংস্কৃতিসম্পন্ন জাতি, ইয়াক নুই কৰাৰ কোনো যুক্তি-তৰ্কৰ অবকাশ নাই।' — ইয়াত লিখকে কাক আৰু কি সংস্কৃতিসম্পন্ন জাতি বুলি কৈছে? 'নুই কৰাৰ কোনো যুক্তি তৰ্কৰ অবকাশ নাই' বোলা কথাযাৰৰ সত্যাসত্য বিচাৰ কৰা।"),
      mk(8)(14, '৭', "'লগে লগে সংস্কৃতিৰ ৰূপান্তৰ ঘটিল।' — কিহৰ লগে লগে সংস্কৃতিৰ ৰূপান্তৰ ঘটিছিল? এই ৰূপান্তৰ কিদৰে ঘটিছিল বুজাই লিখা।"),
      mk(8)(15, '৮ (ক)', 'তাৎপৰ্য ব্যাখ্যা কৰা: দেখা যায় সকলোকে বান্ধি থোৱা এনাজৰীডাল আছিল অসমীয়া ভাষা।'),
      mk(8)(16, '৮ (খ)', 'তাৎপৰ্য ব্যাখ্যা কৰা: এই গোটেইবোৰ হ\'ল স্বতঃপ্ৰণোদিতভাৱে হোৱা প্ৰক্ৰিয়া।'),
      mk(8)(17, '৮ (গ)', 'তাৎপৰ্য ব্যাখ্যা কৰা: এইয়া আছিল দিয়া-লোৱা আৰু এৰা-ধৰাৰ ব্যৱস্থা।')
    ] },
    { title: 'ভাষা-বিষয়ক (পৃষ্ঠা ৫২)', questions: [
      mk(8)(18, '১', 'সন্ধি ভাঙা: সংস্কৃতি, জলাঞ্জলি, স্বাধীন।', { id: 'as10c8-g1' }),
      mk(8)(19, '২', "'প্ৰ' উপসৰ্গ লগ লগাই তিনিটা শব্দ গঠন কৰা।", { id: 'as10c8-g2' }),
      mk(8)(20, '৩', 'বাক্য ৰচনা কৰা: ভাষা-সংস্কৃতি, পূজা-পাৰ্বণ, বেপাৰ-বাণিজ্য, সহজ-সৰল, দিয়া-লোৱা, এৰা-ধৰা।', { id: 'as10c8-g3' })
    ] },
    { title: 'গুৰুত্বপূৰ্ণ প্ৰশ্ন (Important Questions)', questions: [
      mk(8)(21, '', 'আব্দুছ ছাত্তাৰৰ চমু পৰিচয় দিয়া।', { id: 'as10c8-x1' }),
      mk(8)(22, '', 'ইয়াণ্ডাবু সন্ধি কি? ইয়াৰ ফলত অসমৰ কি হৈছিল?', { id: 'as10c8-x2' }),
      mk(8)(23, '', 'অসমলৈ চাহ-বাগিছাৰ শ্ৰমিক আৰু পূৰ্ববংগৰ লোক আহি অসমীয়া সমাজত কেনেকৈ মিলি গৈছিল লিখা।', { id: 'as10c8-x3' }),
      mk(8)(24, '', "'অসমৰ জনগোষ্ঠীৰ গাঁথনি আৰু সংস্কৃতি' পাঠটোৰ মূল বক্তব্য লিখা।", { id: 'as10c8-x4' })
    ] }
  ]
};

const NOTES9 = `Chapter 9 "ইণ্টাৰনেটৰ তিতা-মিঠা" (The bitter and sweet of the Internet), a story-like prose lesson by ড° প্ৰণয়ী দত্ত (Dr. Pranayi Dutta). Textbook: Asomiya Sahitya Chayanika (Natun), Class X, Group A (compulsory), prose, pages 53-59. Notes for the AI, written in our own words. Do not copy the lesson. Answer in simple Assamese. If a detail is not in these notes, answer from the main points and say it is a summary.

STORY IN OUR WORDS
1. Kunwali has passed Class 10 in first division. Her father promises a computer as a gift. She wants it connected to the Internet so that her knowledge can spread without limit. She knows a little about computers from school but very little about the Internet. She knows that "Internet" comes from the words "Interconnection of Networks"; it is a worldwide network of computer networks, also called the "Net". Thousands of different networks joined together make the Internet.
2. After getting the computer she studies the Internet and its rules. When the connection is made she is thrilled. She has many things to learn. She asks the Internet itself what WWW is: the answer comes at once. In 1989, the idea of the "World Wide Web" (WWW, "ৰেৱ") was born at CERN (the European Organisation for Nuclear Research), a world-famous research centre at Geneva in Switzerland; it links the information stored on lakhs of computers around the world. The Web is very popular because it gives text, graphics, video and audio. Words like web page, website, home page and browser she learns at once. She comes to feel that whatever she wants to know, in science, art or anything else, she only has to type and it appears.
3. Her close friend Shewon has gone to Moscow because of her father's job. Kunwali starts with e-mail and sends her first e-mail to Shewon. She learns about e-mail from there; through Shewon's photos and descriptions she gets the pleasure of travel experiences. Then she writes to friends in many countries. She also tries video calling and feels as if she is talking face to face with her friend. She also learns science experiments and tests from various websites and finishes her studies in a few days of the planned week; the rest of the time she enjoys entertainment such as old films and songs, and keeps her mind happy.
4. Her parents decide to go for the Puja holidays to South India. She says to them: "You need not worry about anything; this is my responsibility, and the computer is ready." Through the Internet she books tickets, finds hotels that suit the budget, books them, even sees photos of the rooms and the surroundings, pays through e-banking, and buys needed clothes and goods online; much time and trouble are saved.
5. The first trouble: one day when the computer is on, the Internet and the machine stop working properly — a virus attack. She is afraid. She had learnt that "virus" has the full form "Vital information resources under seize": a harmful computer program, made with destructive intent, that attaches itself to healthy programs or files in a computer and damages them, without the user's knowledge or permission. Shabana didi (শ্বাবানা বাইদেউ), a research student of physics at the university, comes and puts anti-virus software into the computer and makes it safe.
6. Slowly Kunwali enters the colourful world of the Net. She opens the Internet as soon as she wakes, before school and as soon as she returns, even after finishing homework, at night. She neglects meals and chores, and the ear of her mother's calls. A friend of hers uses the Internet on her mobile, with Facebook and WhatsApp, and spends her time on chats and messages with other friends. When Kunwali hears that this friend has started playing games on the Internet and her attention to studies has fallen very low, and that she did badly in several subjects in the half-yearly exam, Kunwali becomes sad. Slowly she realises she is drifting away from family, neighbours and relatives; even small politeness to elders is slipping. She is living in a coloured imaginary world. She neglects home work and duties and sits before the computer all day; her body and mind begin to suffer; this harms her studies too. She loses touch with real books, magazines and newspapers. Some of the facts she gets from the Net turn out wrong. A school teacher, Mayuri Baideo, explains that some news spread on social media becomes rumour that harms society.
7. Kunwali is troubled. She tells Shabana didi about her habit. Shabana smiles and explains with an example: every physical thing in this universe has two sides, good and bad, like the two faces of a coin. The sun is the source of all energy: without it there would be no life on earth, yet the same sun's fierce heat can scorch and kill plants and animals. We do not stop living because of the sun; we protect ourselves from the heat in suitable ways. In the same way the Internet has sweet benefits and bitter harms. The sweet benefits can raise human civilisation fast; the bad sides must be controlled. Social media (Facebook, WhatsApp) brings new generations in, and some are drawn away from the real world and from play. Messages on WhatsApp, Twitter, YouTube and Facebook also spread many false news items, which have caused terrible problems in society. So one must not forward anything without checking whether it is trustworthy.
8. Kunwali's decision. She is ashamed, thoughtful and makes up her mind: she will use the Internet's benefits for study, play and news, but she will not neglect family duties, she will not use the Internet without telling her parents, and she will not forget her duty to equals and elders. She decides to keep to the pledges so that her knowledge will reach the sky. She also tells all her friends of her experience by e-mail and hopes everyone will enjoy the sweet side of the Internet and stay free from the bad side.

READING OF THE LESSON (পাঠবোধ, in our words)
Just as everything in the world has a good and a bad side, so does the miracle gift of science, the Internet. Its wide spread and usefulness have helped people to save labour in many tasks, but because they could not use it properly, many, especially students, have suffered various harms. The main character, Kunwali, is also given a computer by her father in the hope that her knowledge will be limitless. She makes full use of the Internet in different ways. But gradually the attraction to the Internet drew her away from her family and made her unwell and idle. She understood these harmful sides and corrected herself, and decided to make good use of the Internet. Through the story the writer tries to make students aware of the misuse of the Internet as well as the good side.

WORD MEANINGS (own words)
অগ্ৰিম = in advance, to be given early. অনাবিল = pure, without dirt. আভা = light, glow. উৰা-বাতৰি = rumour. কদাচিত = rarely, sometimes. চিৰযুগমীয়া = lasting, everlasting. তড়িৎ = lightning. পৰিধি = limit, boundary. প্ৰশস্ত = suitable, good, best.

ABOUT THE WRITER (লেখক-পৰিচয়)
ড° প্ৰণয়ী দত্ত is a professor in the Department of Electronics and Communication Technology of Gauhati University. A bright student from childhood, she passed the higher secondary exam in 1970 from Tarini Choudhury Higher Secondary Multipurpose Girls' School, Guwahati, standing second in the science stream. In 1973 she took B.Sc. (honours in physics) from Cotton College, standing third in the first class, and in 1975 M.Sc. from Cotton College in first class, second position. She worked first at Pandu College and then as a lecturer at Cotton College, and in 1977 joined the physics department of Gauhati University. In 1987 she got her Ph.D. from Gauhati University under Professor Kishori Mohan Pathak, on radio emission of cosmic rays. In 2002 she joined the Department of Electronics and Communication Technology of Gauhati University as a senior teacher and served in that post till 2013. Many of her research papers have appeared in national and international journals and she has attended conferences in Canada, Australia, South Africa, Japan, Russia and China.

FACTS THE EXERCISE QUESTIONS ASK ABOUT
- Kunwali's father gave her a computer as a gift because she passed Class 10 in first division and he wanted her knowledge to spread without limit.
- Internet = a worldwide system of connected computer networks ("Interconnection of Networks"), also called the Net.
- She first e-mailed her close friend Shewon, who had gone to Moscow with her father's job.
- Her parents decided during the Puja holidays to go to South India.
- Virus = a harmful program; the full form is "Vital information resources under seize"; it attaches itself to healthy files and damages them without the user's knowledge or permission.
- WWW (Web) = World Wide Web, a system for sharing text, pictures, video and audio through the Internet; its idea started in 1989 at CERN in Geneva.
- Through e-mail Kunwali learnt about her friends' lives in foreign countries and got the joy of travel experiences, and used e-mail to keep in touch.
- New experiences from the Internet: e-mail, video calling, learning science from websites, booking train/plane tickets and hotels, e-banking and online shopping, entertainment like old films and songs, social media.
- Shabana didi is the speaker of the line "ইণ্টাৰনেটৰো মিঠা সুবিধাৰ লগতে তিতা অসুবিধাও আছে". The sweet benefits: saves time and effort, knowledge, communication, booking, entertainment; the bitter harms: addiction, neglect of studies and family, bad health, false news, virus.
- Why the title fits: the Internet is sweet because of its many benefits and bitter because of its misuse and harms; the story shows both.
- Effects on students if overused: studies suffer, they drift from family and real life, health suffers, time is wasted on games, and false news spreads.
- Language answers: for sentences use: চিনাকি-অচিনাকি, অলীক-সপোন, নাকে-মুখে, পৰীক্ষা-নিৰীক্ষা, each in a short correct sentence. Dictionary meanings: ক্ষতি = লোকচান, অপচয়; বিজুতি (বিচ্যুতি) = fault, damage or disturbance, as used in the lesson; গুণা-গঁথা = চিন্তা কৰা, হিচাপ কৰা; উদাস = ভাবহীন, আগ্ৰহ নথকা; পুঞ্জীভূত = জমা হোৱা।`;

const CH9 = {
  no: 9, title: C[8], kind: 'গদ্য (Prose)', author: 'ড° প্ৰণয়ী দত্ত',
  words: [
    ['অগ্ৰিম', 'আগেয়ে দিয়া বা দিব লগা'], ['অনাবিল', 'নিৰ্মল, মলিহীন'], ['আভা', 'পোহৰ, দীপ্তি'], ['উৰা-বাতৰি', 'গুজৱ'],
    ['কদাচিত', 'কেতিয়াবা'], ['চিৰযুগমীয়া', 'চিৰস্থায়ী'], ['তড়িৎ', 'বিজুলী'], ['পৰিধি', 'সীমা'], ['প্ৰশস্ত', 'উপযুক্ত, উত্তম, শ্ৰেষ্ঠ']
  ],
  context: NOTES9,
  sections: [
    { title: 'ভাব-বিষয়ক (পৃষ্ঠা ৫৮-৫৯)', questions: [
      mk(9)(1, '১ (ক)', 'চমুকৈ উত্তৰ লিখা: দেউতাকে কুঁৱলীক কিয় কম্পিউটাৰ উপহাৰ দিছিল?'),
      mk(9)(2, '১ (খ)', 'ইণ্টাৰনেট কি?'),
      mk(9)(3, '১ (গ)', 'কুঁৱলীয়ে প্ৰথমে কালৈ ই-মেইল কৰিছিল?'),
      mk(9)(4, '১ (ঘ)', "পূজাৰ বন্ধত কুঁৱলীহঁতে ক'লৈ যোৱাৰ সিদ্ধান্ত লৈছিল?"),
      mk(9)(5, '১ (ঙ)', 'ভাইৰাচ কি?'),
      mk(9)(6, '২', 'WWW বা ৱেব কি?'),
      mk(9)(7, '৩', 'কুঁৱলীয়ে ই-মেইলৰ জৰিয়তে বান্ধৱীসকলৰ পৰা কি কি কথা জানিব পাৰিলে?'),
      mk(9)(8, '৪', 'ইণ্টাৰনেটৰ সহায়ত কুঁৱলীয়ে কি কি নতুন অভিজ্ঞতা আহৰণ কৰিলে?'),
      mk(9)(9, '৫', 'ভাইৰাচে কম্পিউটাৰ এটাৰ কেনেদৰে বিজুতি ঘটাব পাৰে?'),
      mk(9)(10, '৬', "'ইণ্টাৰনেটৰো মিঠা সুবিধাৰ লগতে তিতা অসুবিধাও আছে।'—কথাযাৰৰ বক্তা কোন? ইণ্টাৰনেটৰ সুবিধা আৰু অসুবিধাৰ বিষয়ে পাঠটোৰ আধাৰত বুজাই লিখা।"),
      mk(9)(11, '৭', "'ইণ্টাৰনেটৰ তিতা-মিঠা' গল্পটোৰ নামকৰণৰ সাৰ্থকতা বিচাৰ কৰা।"),
      mk(9)(12, '৮', 'ইণ্টাৰনেটৰ অত্যধিক ব্যৱহাৰে ছাত্ৰ-ছাত্ৰীৰ জীৱনত কেনে প্ৰভাৱ পেলাব পাৰে পাঠটোৰ আধাৰত বুজাই লিখা।')
    ] },
    { title: 'ভাষা-বিষয়ক (পৃষ্ঠা ৫৯)', questions: [
      mk(9)(13, '৯', 'বাক্য ৰচনা কৰা: চিনাকি-অচিনাকি, অলীক-সপোন, নাকে-মুখে, পৰীক্ষা-নিৰীক্ষা।', { id: 'as10c9-g1' }),
      mk(9)(14, '১১', 'অভিধান চাই অৰ্থ লিখা: ক্ষতি, বিজুতি, গুণা-গঁথা, উদাস, পুঞ্জীভূত।', { id: 'as10c9-g2' })
    ] },
    { title: 'গুৰুত্বপূৰ্ণ প্ৰশ্ন (Important Questions)', questions: [
      mk(9)(15, '', 'ড° প্ৰণয়ী দত্তৰ চমু পৰিচয় দিয়া।', { id: 'as10c9-x1' }),
      mk(9)(16, '', 'কুঁৱলীৰ চৰিত্ৰৰ বিষয়ে চমুকৈ লিখা।', { id: 'as10c9-x2' }),
      mk(9)(17, '', 'শ্বাবানা বাইদেউৱে কুঁৱলীক ইণ্টাৰনেটৰ বিষয়ে কি উপদেশ দিছিল লিখা।', { id: 'as10c9-x3' }),
      mk(9)(18, '', 'ইণ্টাৰনেটৰ সু-প্ৰয়োগ আৰু কু-প্ৰয়োগ বুলিলে কি বুজা লিখা।', { id: 'as10c9-x4' })
    ] }
  ]
};

const NOTES10 = `Chapter 10 "অৰুণিমা সিনহা" (Arunima Sinha), a life-story prose lesson by ড° জয়শ্ৰী গোস্বামী মহন্ত (Dr. Jayashree Goswami Mahanta). Textbook: Asomiya Sahitya Chayanika (Natun), Class X, Group A (compulsory), prose, pages 60-66. Notes for the AI, written in our own words. Do not copy the lesson. Answer in simple Assamese. If a detail is not in these notes, answer from the main points and say it is a summary.

STORY IN OUR WORDS
1. The attack. In 2011 a train was running from Lucknow towards Delhi. A gang of robbers moved through the compartments, threatening and looting the passengers. Everyone gave up their money, jewellery and gold out of fear. The only exception was a young woman of about twenty-six, Arunima Sinha. She was a national-level volleyball player from Uttar Pradesh. When the robbers demanded the gold chain from her neck, she refused: the chain was not only a chain, it was her mother's blessing and her mother's touch, and she would not give it up. Other passengers even signalled her to hand it over, but she would not bow to injustice.
2. Thrown out. Two robbers caught her and threw her out of the running train into the dark. At that moment another train came from the other side, and she fell by the side of the track and her leg was crushed by it, and she lost her left leg. She screamed for help, but the noise of the engine drowned her cries. For about seven hours she lay beside the railway line while many trains went past (the book gives a number in words, so check it in your book before quoting). Nobody dared to approach her in the dark. In the morning, villagers found her badly hurt. She was taken first to a hospital in Bareilly and then to the All India Institute of Medical Sciences (AIIMS) in Delhi. Some people said she had tried to commit suicide or had been travelling without a ticket; this hurt her, but she took it as a challenge. Her left leg had to be amputated and an artificial leg was fixed; her right leg was also operated and held with a rod.
3. The dream. While lying in her hospital bed she began to dream of climbing the Himalayas and standing on Mount Everest. She thought of the pain of losing a leg and of being disabled, yet she decided to think about how and where she could be trained. She learnt that Bachendri Pal, the first Indian woman to climb Everest, could give her the right guidance. Four months later she left the hospital and, without going home, went straight to Bachendri Pal. Bachendri Pal listened carefully to her. She was moved by the girl's dream, her faith in herself and her courage, and she told her that with proper training she could reach the goal. People who saw her wish advised her, "You have an artificial leg and a leg that does not work well; mountains are very hard, with high skill and effort needed; it is not possible for you." But she would not give up her dream.
4. Training. Bachendri Pal helped her, and training began under her at a camp run by the Tata Steel Adventure Foundation. A new artificial leg was needed, which costs about sixty to seventy thousand rupees; with great effort the money came and kind people helped. Her brother also supported her. Arunima did not lack physical and mental strength. Sometimes things that ordinary people learn in two minutes took her three hours, but she did not lose hope. For almost a year she trained without losing enthusiasm and gave herself to it. In between, her artificial leg hurt and she had to get up again and again, but she never gave up. Even Sherpas and trainers advised her at times to go back, but she did not recognise any obstacle.
5. Practice climb. As part of her preparation she climbed Mount Chamser Kangri in Ladakh (the book says she reached 21,108 feet; the top of Chamser Kangri is 21,798 feet). The weather was very bad. With only 690 feet left, the team decided to come down, and she could not complete it. That failure made her resolve stronger. She also drew inspiration from the cricketer Yuvraj Singh, who defeated cancer with his strong mind and went back to the game; he showed her that a strong mind and self-belief can overcome physical trouble.
6. Everest. In 2013 she set out for Mount Everest with her team and Sherpas. Carrying water and oxygen, she climbed in extreme cold. At the camps her feet in the artificial leg suffered badly, her oxygen nearly ran out, and her Sherpa advised her again and again to go back. On the route she saw the dead bodies of other climbers, but nothing stopped her. On 21 May 2013 she stood on the top of Mount Everest at 8,848 metres, becoming the first Indian woman with an artificial leg to do so. She stayed there about one and a half hours. The Sherpa took a photo of her holding the Indian national flag. On the descent oxygen ran very low; she was at last brought down to the camps safely.
7. Honours. The Government of India honoured her with the Padma Shri in 2015. She also received the Tenzing Norgay National Adventure Award from the President in 2015; in 2014 she received the "Amazing Indian Award" from the former President Dr. A.P.J. Abdul Kalam. Prime Minister Narendra Modi released her book and praised her. The writer compares her to Eklavya and Arjuna, who practised in the dark and succeeded by concentration, and to Stephen Hawking, who won the hearts of the world with his brilliant mind in spite of a severe disability.
8. Message. In different times and places an individual's achievement lights up national life and gives hope and inspiration to thousands. Hope and inspiration bring joy, drive away disappointment, and give courage to move forward again. Arunima said in her own words: "I am not just one Arunima; there are thousands of Arunimas like me. Recognise them and help them move on in life, give them inspiration to hit the target; then the work for the country will have true meaning."

READING OF THE LESSON (পাঠবোধ, in our words)
The key to success and progress in life is strong willpower and determination. Strong willpower helps overcome many challenges on the way to the goal. A twenty-six-year-old woman named Arunima Sinha from Uttar Pradesh set an unusual example for the world. She was a national-level volleyball player; on a train journey from Lucknow to Delhi she fell victim to robbers and lost a leg for life. The other leg too had to be operated and an artificial leg fixed. Yet with wild courage and self-belief she dreamed of conquering Everest in spite of her bodily limitation. With the guidance of Bachendri Pal and her own training, she prepared for mountaineering and finally on 21 May 2013 climbed Everest and made her dream real. At a time when physical disability makes some people think themselves unlucky, Arunima Sinha shows the world how to turn bad luck into good luck through effort. Her life story is a fountain of inspiration for the new generation.

WORD MEANINGS (own words)
অদম্য = that cannot be tamed. অভিযাত্ৰী = a brave traveller who goes by hard routes, an adventurer. তুমৰলি = (the book's word) to be crushed and torn by something strong like a train. পদাৰ্পণ = to step on a place, to arrive. প্ৰতিকূল = causing trouble, against. লুণ্ঠন = robbery, looting. বিপদাপন্ন = fallen into danger. বিচ্যুত = slipped, fallen off.

ABOUT THE WRITER (লেখক-পৰিচয়)
ড° জয়শ্ৰী গোস্বামী মহন্ত (born 1960) is a leading Assamese writer, educationist and former Member of Parliament. She writes stories, poems, novels and children's literature, and also thoughtful essays on modern economic, social and political topics. She has also contributed to Assamese translation of important world literature books. She served as a professor of zoology at Cotton College and Gauhati University, and her research papers on science have been published widely. She was a Rajya Sabha member from 1999 to 2002. Her novels include "মহাকবি", "গান্ধাৰী", "চাণক্য"; story collections include "অন্য এক ৰত্নাকৰ", "উৰলি যোৱা চাদৰ"; an essay collection "অসম আন্দোলন: যুগমীয়া চিন্তাৰ প্ৰতিফলন"; children's books such as "চেমনীয়াৰ বিশ্ব সাহিত্য" and "বিশ্বৰ শ্ৰেষ্ঠ সাধু". She is now chief editor of the newspaper "এদিনৰ সংবাদ" and was honoured with the Padma Shri by the Government of India in 2018.

FACTS THE EXERCISE QUESTIONS ASK ABOUT
- Arunima Sinha was an expert in volleyball.
- Her home is in Uttar Pradesh.
- In hospital her dream grew strong of climbing Mount Everest.
- After leaving hospital she met Bachendri Pal, the first Indian woman to climb Everest, to ask for guidance on climbing Everest.
- She climbed Mount Everest on 21 May 2013 and stayed on the top for about one and a half hours.
- During the train journey she was attacked by robbers who wanted her gold chain; she refused and was thrown out of the train and lost a leg.
- Bachendri Pal gave her guidance, trained her and encouraged her at the Tata Steel Adventure Foundation camp.
- For training she practised constantly for about a year, climbed Chamser Kangri, and kept up body and mind strength.
- She could not complete the Mount Chamser Kangri climb in Ladakh because of very bad weather, 690 feet before the top; this made her more determined.
- Yuvraj Singh inspired her: he beat cancer with a strong mind and returned to cricket; he showed her that willpower and self-belief can overcome physical obstacles.
- Short notes: বাচেন্দ্ৰি পাল = the first Indian woman to climb Mount Everest (1984), who trained Arunima; টেনজিং নৰগে = the Sherpa who with Edmund Hillary first reached the top of Everest in 1953; স্টিফেন হকিং = the great British scientist who made major discoveries on the universe in spite of a severe disability. Keep each note to two or three lines.
- Language answers: Sandhi: সংশয় = সম্ + শয়; পৰ্বতাৰোহণ = পৰ্বত + আৰোহণ; উৎসাহ = উৎ + সাহ; হিমালয় = হিম + আলয়; প্ৰত্যাহ্বান = প্ৰতি + আহ্বান; বিপদাপন্ন = বিপদ + আপন্ন. Prefix (উপসৰ্গ) split: অনুৰাগ = অনু + ৰাগ; অনুভৱ = অনু + ভৱ; অভিনয় = অভি + নয়; প্ৰতিফল = প্ৰতি + ফল.`;

const CH10 = {
  no: 10, title: C[9], kind: 'গদ্য (Prose)', author: 'জয়শ্ৰী গোস্বামী মহন্ত',
  words: [
    ['অদম্য', 'যাক দমন কৰিব নোৱাৰি'], ['অভিযাত্ৰী', 'দুৰ্গম পথেৰে যোৱা সাহসী লোক, দুঃসাহসী পৰ্যটক'], ['তুমৰলি', 'তেজ আদি লাগি লুতুৰি-পুতুৰি হোৱা'],
    ['পদাৰ্পণ', 'এঠাইত গৈ ভৰি দিয়া বা উপস্থিত হোৱা কাৰ্য'], ['প্ৰতিকূল', 'অসুবিধা সৃষ্টিকাৰী, বিৰুদ্ধ, বিপৰীত'], ['লুণ্ঠন', 'লুট কৰা কাৰ্য, ডকাইতি'],
    ['বিপদাপন্ন', 'বিপদত পৰা'], ['বিচ্যুত', 'স্খলিত, যিটো এৰা পৰিছে']
  ],
  context: NOTES10,
  sections: [
    { title: 'ভাব-বিষয়ক (পৃষ্ঠা ৬৬)', questions: [
      mk(10)(1, '১ (ক)', 'চমুকৈ উত্তৰ লিখা: অৰুণিমা সিনহাৰ কোনবিধ খেলত বিশেষ দক্ষতা আছিল?'),
      mk(10)(2, '১ (খ)', "অৰুণিমা সিনহাৰ ঘৰ ক'ত?"),
      mk(10)(3, '১ (গ)', 'হস্পিতালত থাকোঁতে অৰুণিমাৰ মনত কি সপোনে তীব্ৰ ৰূপ লৈছিল?'),
      mk(10)(4, '১ (ঘ)', 'চিকিৎসালয়ৰ পৰা ওলাই গৈ অৰুণিমাই কাক আৰু কিয় লগ ধৰিছিল?'),
      mk(10)(5, '১ (ঙ)', 'মাউণ্ট এভাৰেষ্টত অৰুণিমাই কেতিয়া আৰোহণ কৰিছিল? তেওঁ তাত কিমান সময় ধৰি আছিল?'),
      mk(10)(6, '২', "অৰুণিমা সিনহাই ৰে'লযাত্ৰাৰ সময়ত কি দুৰ্ঘটনাৰ মুখামুখি হ'বলগীয়া হৈছিল? এই দুৰ্ঘটনাত অৰুণিমাই কি হেৰুৱাবলগীয়া হৈছিল?"),
      mk(10)(7, '৩', 'অৰুণিমাৰ সপোন পূৰণ কৰাৰ ক্ষেত্ৰত বাচেন্দ্ৰি পালে কেনেদৰে সহায় কৰিছিল?'),
      mk(10)(8, '৪', 'এভাৰেষ্ট বিজয়ৰ সপোন দিঠকত পৰিণত কৰিবলৈ অৰুণিমাই কেনেদৰে অনুশীলন কৰিছিল?'),
      mk(10)(9, '৫', 'অৰুণিমা সিনহাই কিয় লাডাখত থকা মাউণ্ট চামছেৰ কাংৰিৰ অভিযান সম্পূৰ্ণ কৰিব নোৱাৰিলে?'),
      mk(10)(10, '৬', 'অৰুণিমা সিনহাৰ এভাৰেষ্ট অভিযানৰ বৰ্ণনা দিয়া।'),
      mk(10)(11, '৭', "'একোগৰাকী ব্যক্তিয়ে নিজৰ প্ৰতিভাৰে জাতীয় জীৱনত জিলিকি উঠি আন সহস্ৰজনৰ বাবে আশা আৰু প্ৰেৰণাৰ বতৰা কঢ়িয়াই আনে।'—কথাযাৰৰ যুক্তিযুক্ততা অৰুণিমা সিনহাৰ জীৱনৰ আধাৰত বুজাই লিখা।"),
      mk(10)(12, '৮', 'ক্ৰিকেট খেলুৱৈ যুৱৰাজ সিঙে অৰুণিমাক কেনেদৰে অনুপ্ৰাণিত কৰিছিল?'),
      mk(10)(13, '৯', 'চমুটোকা লিখা: বাচেন্দ্ৰি পাল, টেনজিং নৰগে, স্টিফেন হকিং।')
    ] },
    { title: 'ভাষা-বিষয়ক (পৃষ্ঠা ৬৬)', questions: [
      mk(10)(14, '১', 'সন্ধি ভাঙা: সংশয়, পৰ্বতাৰোহণ, উৎসাহ, হিমালয়, প্ৰত্যাহ্বান, বিপদাপন্ন।', { id: 'as10c10-g1' }),
      mk(10)(15, '২', 'তলৰ শব্দকেইটাৰ উপসৰ্গ ভাঙি দেখুওৱা: অনুৰাগ, অনুভৱ, অভিনয়, প্ৰতিফল।', { id: 'as10c10-g2' })
    ] },
    { title: 'গুৰুত্বপূৰ্ণ প্ৰশ্ন (Important Questions)', questions: [
      mk(10)(16, '', 'ড° জয়শ্ৰী গোস্বামী মহন্তৰ চমু পৰিচয় দিয়া।', { id: 'as10c10-x1' }),
      mk(10)(17, '', 'অৰুণিমা সিনহাই কোনখন সন্মান কেতিয়া লাভ কৰিছিল? তেওঁৰ কেইটামান সন্মানৰ নাম লিখা।', { id: 'as10c10-x2' }),
      mk(10)(18, '', 'অৰুণিমা সিনহাৰ জীৱনৰ পৰা আমি কি কি শিকিব পাৰোঁ লিখা।', { id: 'as10c10-x3' }),
      mk(10)(19, '', "'অৰুণিমা সিনহা' পাঠটোৰ মূল বক্তব্য লিখা।", { id: 'as10c10-x4' })
    ] }
  ]
};

const NOTES14 = `Chapter 14 "ধৰ ঝাড়ু ধৰ ভাই" (Take the broom, brother), a patriotic poem by অম্বিকাগিৰী ৰায়চৌধুৰী (Ambikagiri Raichoudhury). Textbook: Asomiya Sahitya Chayanika (Natun), Class X, Group B (optional), poem, pages 105-108. Notes for the AI, written in our own words. Never recite or copy the poem; explain it in simple Assamese.

THE POEM IN OUR WORDS
The poet speaks to his countrymen as "brother" and urges them, again and again, to take up the broom at once, because there is no time to look around: if you only stand and look, nothing comes of it except black soot on your face (a sign of shame and slavery). The golden courtyard of your seven generations, the rich old heritage of the land, is now covered with the cobwebs and dust of ages, that is, the dirt of long slavery. For so long you lived as a slave of others, accepting low humiliating treatment, bowing at others' feet and pouring out your life as payment of debts. Now the time has come for you to become the "sweeper of the nation". Sweep away the dirt of violence and hatred, of division and difference, of loathing and selfishness, which has filled the life of the nation. Take the broom in the dress of a hero, make the life of the nation beautiful, sweep and clean every corner so that nothing remains to be swept. If you do not, you will have no place in the assembly of the world.

READING OF THE POEM (পাঠবোধ, in our words)
Like we clean a house with a broom, the poet calls everybody to remove the dirt inside our minds, such as quarrels, hatred, violence and jealousy, to be united, and to free the country from slavery and win a high place among the nations of the world. The poem was written when the country was under foreign rule, when the poet was in jail after taking part in the movement.

WORD MEANINGS (own words)
কাজল-ছাই = black soot, a stain, a sign of slavery or shame. সোণৰ চোতাল = a golden courtyard; here a heritage as precious as gold. যুগৰ ভূহুঁৰ = the cobweb of the ages; dirt like cobweb and dust and the stains of long slavery. গোলামি = being under another, without any freedom of one's own. সাতাম পুৰুষীয়া = of many generations, very old and handed down. হিংসা-দ্বেষ = ill feeling towards one another. চুকে-কোণে = in the deepest places; everywhere.

ABOUT THE POET (কবি-পৰিচয়)
অম্বিকাগিৰী ৰায়চৌধুৰী, called "অসম কেশৰী" (the Lion of Assam), was one of the best poets, songwriters, singers, prose writers, journalists and magazine editors of 20th-century Assam, and a loyal fighter in India's freedom struggle. He was born in 1885 at Barpeta; his father was Krishnaram Raichoudhury and mother Devaki Devi. After primary schooling at Barpeta he came to Guwahati in 1899 and studied English at Sonaram High School. He left school to join the Swadeshi movement and social development work. To free the country, he formed with Assamese students an anti-British (revolutionary) group and took active part in the non-cooperation movement and others, for which he had to go to jail several times. In prison during the non-cooperation period he wrote songs like "ভাঙিব লাগিব শিল" and "ধৰ ঝাৰু ধৰ ভাই" to inspire freedom fighters. His works include poetry books "তুমি", "বীণা", "অনুভূতি", "বেদনাৰ উল্কা" and "দেশেই ভগৱান". He edited the magazine "চেতনা". He was president of the Asam Sahitya Sabha session at Margherita in 1950 and died in 1967.

FACTS THE EXERCISE QUESTIONS ASK ABOUT
- Ambikagiri Raichoudhury was given the title "অসম কেশৰী" (the Lion of Assam).
- The "golden courtyard house of the seven generations" is lying with the cobwebs of ages, meaning the heritage is dirty with the dirt of long slavery, and the dust of foreign rule.
- To make the life of the nation beautiful, the poet says to take the broom in the garb of a hero.
- While looking and looking, the face was stained with soot (black stain of slavery).
- "হ'ল এৰে তোৰ সময় হ'বৰ জাতিৰ ঝাড়ুদাৰ যে ভাই": the poet says that the time has come to be the sweeper of the nation because the nation's life is filled with violence and hatred, division, mutual loathing and selfishness; these have to be cleaned.
- "নহ'লে যে বিশ্ব সভাত নহ'ব তোৰ বহাৰ ঠাই": the poet asks everyone to clean away the filth and unite so as to win a respectable place among the nations of the world.
- For each ব্যাখ্যা give three short parts: where it comes from (poem "ধৰ ঝাড়ু ধৰ ভাই", Ambikagiri Raichoudhury), meaning in simple words, and what it shows.
- Language answers: use each paired word (হীনে-ঘিণে, ধাৰে-ঋণে, ঘৃণা-ঘৃণি, জাহি-জাবৰ, সাৰি-পুছি, মলি-মামৰ) in its own short sentence. Why "ণ" (murdhanya) is used: ঘৃণা and ঋণ take ণ because of the vowel ঋ (the rule is that ণ comes after ঋ, ৰ, ষ in Sanskrit words); সোণ is a tadbhava word from "সুবৰ্ণ" and keeps ণ. Opposites: ঘৃণা ≠ প্ৰেম / মৰম; স্বাৰ্থ ≠ নিঃস্বাৰ্থ / পৰাৰ্থ; জীৱন ≠ মৰণ; বীৰ ≠ কাপুৰুষ.`;

const CH14 = {
  no: 14, title: C[13], kind: 'পদ্য (Poem) · বৈকল্পিক', author: 'অম্বিকাগিৰী ৰায়চৌধুৰী',
  words: [
    ['কাজল-ছাই', 'কলংক, পৰাধীনতা, কালিমা'], ['সোণৰ চোতাল', 'সোণৰ দৰে মূল্যবান চোতাল; ঐতিহ্যৰে ভৰপূৰ'], ['যুগৰ ভূহুঁৰ', 'সময়ৰ তৰপে তৰপে গোট খাই থকা ভেৰণি; বহুদিনৰ পৰাধীনতাৰ কালিমা'],
    ['গোলামি', 'অধীনত থকা; আনৰ তলত থকা'], ['সাতাম পুৰুষীয়া', 'সুপ্ৰাচীন, বহু পুৰুষৰ পৰা চলি অহা'], ['হিংসা-দ্বেষ', 'পৰস্পৰৰ প্ৰতি হিংসা ভাৱ, খিয়লা-খিয়লি'], ['চুকে-কোণে', 'অতি ভিতৰুৱা ঠাইত; সকলো ঠাইতে']
  ],
  context: NOTES14,
  sections: [
    { title: 'ভাব-বিষয়ক (পৃষ্ঠা ১০৭-১০৮)', questions: [
      mk(14)(1, '১ (ক)', 'অতি চমুকৈ উত্তৰ দিয়া: অম্বিকাগিৰী ৰায়চৌধুৰীক কি আখ্যা দিয়া হৈছিল?'),
      mk(14)(2, '১ (খ)', "সাতামপুৰুষীয়া 'সোণৰ চোতাল-ঘৰ' কিহেৰে পোত খাই আছে বুলি কবিয়ে কৈছে?"),
      mk(14)(3, '১ (গ)', 'জাতিৰ জীৱন মনোহৰ কৰিবলৈ কবিয়ে কি বেশেৰে ঝাড়ু ধৰিবলৈ কৈছে?'),
      mk(14)(4, '১ (ঘ)', 'কবিয়ে চাই থাকোঁতে থাকোঁতে মুখ কিহেৰে ভৰি পৰিল বুলিছে?'),
      mk(14)(5, '২', "'হ'ল এৰে তোৰ সময় হ'বৰ / জাতিৰ ঝাড়ুদাৰ যে ভাই।' — ইয়াত কবিয়ে কি কাৰণে 'জাতিৰ ঝাড়ুদাৰ' হোৱাৰ সময় হ'লহি বুলি সকীয়াই দিছে?"),
      mk(14)(6, '৩', "'নহ'লে যে বিশ্ব সভাত / নহ'ব তোৰ বহাৰ ঠাই।' — বিশ্ব সভাত বহাৰ ঠাই পাবলৈ কবিয়ে কি কৰিবলৈ নিৰ্দেশ দিছে?"),
      mk(14)(7, '৪', "'ধৰ ঝাড়ু ধৰ ভাই' — কবিতাটিৰ মূলভাৱ লিখা।"),
      mk(14)(8, '৫ (ক)', 'ব্যাখ্যা কৰা: হিংসা-দ্বেষৰ, ভেদাভেদৰ, ঘৃণা-ঘৃণি স্বাৰ্থ ভেমৰ কত যে কি মলি-মামৰ ভৰি জাতিৰ জীৱন যায়।'),
      mk(14)(9, '৫ (খ)', 'ব্যাখ্যা কৰা: ধৰ ঝাড়ু ধৰ ভাই। আৰু চাবৰ সময় নাই — চাই থাকোঁতে মুখত কেৱল ভৰিল কাজল-ছাই।'),
      mk(14)(10, '৬', "'ধৰ ঝাড়ু ধৰ ভাই' — কবিতাটোৰ মাজেৰে কবি ৰায়চৌধুৰীদেৱৰ স্বদেশপ্ৰেমৰ ভাৱ কিদৰে প্ৰকাশ পাইছে লিখা।")
    ] },
    { title: 'ভাষা-বিষয়ক (পৃষ্ঠা ১০৮)', questions: [
      mk(14)(11, '১', 'তলত দিয়া যুৱীয়া শব্দবোৰেৰে একোটিকৈ বাক্য ৰচনা কৰা: (ক) হীনে-ঘিণে (খ) ধাৰে-ঋণে (গ) ঘৃণা-ঘৃণি (ঘ) জাহি-জাবৰ (ঙ) সাৰি-পুচি (চ) মলি-মামৰ।', { id: 'as10c14-g1' }),
      mk(14)(12, '২', "তলৰ শব্দবোৰত মূৰ্ধন্য 'ণ' হোৱাৰ কাৰণ দৰ্শোৱা: (ক) সোণ (খ) ঘৃণা (গ) ঋণ।", { id: 'as10c14-g2' }),
      mk(14)(13, '৩', 'বিপৰীত শব্দ লিখা: (ক) ঘৃণা (খ) স্বাৰ্থ (গ) জীৱন (ঘ) বীৰ।', { id: 'as10c14-g3' })
    ] },
    { title: 'গুৰুত্বপূৰ্ণ প্ৰশ্ন (Important Questions)', questions: [
      mk(14)(14, '', 'কবি অম্বিকাগিৰী ৰায়চৌধুৰীৰ চমু পৰিচয় দিয়া।', { id: 'as10c14-x1' }),
      mk(14)(15, '', "কবিতাটোত 'ঝাড়ু' শব্দটোৰে কবিয়ে কি বুজাইছে লিখা।", { id: 'as10c14-x2' }),
      mk(14)(16, '', 'কবিতাটো কোনটো সময়ত আৰু কোন পৰিস্থিতিত ৰচনা কৰা হৈছিল লিখা।', { id: 'as10c14-x3' })
    ] }
  ]
};

const NOTES15 = `Chapter 15 "বিষাদ যোগ" (The yoga of sorrow), a prose piece taken from "কথাগীতা", by শ্ৰীভট্টদেৱ (Bhattadev). Textbook: Asomiya Sahitya Chayanika (Natun), Class X, Group B (optional), prose, pages 109-113. Notes for the AI, written in our own words. Do not copy the old-Assamese prose; explain in simple modern Assamese.

STORY IN OUR WORDS
1. King Dhritarashtra asks Sanjay: "My sons and the sons of Pandu met at Kurukshetra, the field of dharma, wanting to fight. What did they do? Tell me."
2. Sanjay says: Duryodhana saw the Pandava army drawn up in battle formation. He went to his teacher Drona and said: see the Pandavas' great army formed by Drupada's son, your own pupil, Dhrishtadyumna. In it are great archers equal to Bhima and Arjuna: Satyaki, Virata, Chekitan, the king of Kashi, Purujit, Kuntibhoja, Yudhamanyu, and Draupadi's five sons, Abhimanyu and others, all maharathis. (A maharathi is a warrior who can fight alone against ten thousand archers.) Then Duryodhana names his own leading commanders: Drona, Bhishma the grandfather, Karna the maharathi, Kripa, Ashwatthama, Vikarna and Bhurishrava, son of Somadatta, and many more who would give up their lives for him. He says that although Bhishma guards his army of eleven akshauhini, the seven akshauhini of the Pandavas, protected by Bhima, seem able to fight him. So all should hold their positions and protect Bhishma well, since "Bhishma's life is our life".
3. To cheer Duryodhana, the old Bhishma roared like a lion and blew his conch. Seeing the commander's zeal, conches, drums, horns and other instruments sounded everywhere with a great noise.
4. Pandavas' answer. Krishna and Arjuna on their great chariot blew divine conches: Krishna's conch Panchajanya, Arjuna's Devadatta, Bhima's mighty Paundra, Yudhishthira's Anantavijaya, Nakula's Sughosha, Sahadeva's Manipushpaka. Kashiraj, Satyaki, Dhrishtadyumna, Virata, Drupada, Draupadi's sons and Abhimanyu also blew conches. The mighty sound filled earth and sky and struck terror into the Kaurava army and split their hearts.
5. Arjuna's request. Arjuna, whose banner carries the monkey (Hanuman), saw the Kaurava army ready and lifted his Gandiva bow. He said to Krishna (called here Hrishikesh and Achyuta): "Place my chariot between the two armies so that I may see those who stand to fight me." Krishna did so and said: "Partha, look at the Kurus assembled here."
6. Arjuna's grief. Between the two armies Arjuna saw uncles, grandfathers, teachers, maternal uncles, brothers, sons, grandsons, friends, fathers-in-law and well-wishers, on both sides. Seeing his kin ready to fight, he was filled with deep pity and said to Krishna: "My limbs fail, my mouth dries, my body trembles, my hair stands on end, Gandiva slips from my hand, my skin burns. I cannot stand; my mind reels; I see bad omens. I see no good in killing my own people in battle. I do not want victory, kingdom or pleasure. What good is a kingdom to us, Govinda, when those for whom we want the kingdom stand ready to give up their lives? Teachers, fathers, grandfathers, uncles, fathers-in-law: even if they kill me I do not wish to kill them, not even for the rule of the three worlds, let alone this earth. What joy can come from killing Dhritarashtra's sons?"
7. The sin of killing. Arjuna says: even though they are "aatatayis" (those who set fire, give poison, steal wealth, seize land, take away wife, or attack with weapons), the science of wealth (arthashastra) says there is no fault in killing them, but the dharma-shastra says killing one's own kin is sin. So killing the Kauravas would bring no good, for killing relatives is unjust and wrong; how could we be happy? Even if they, blinded by greed, see no fault in destroying the family or betraying friends, why should we, who see the fault, not turn away from this sin?
8. Kulakshaya (destruction of the family). When a family is destroyed, its family dharma is destroyed; with dharma gone, the remaining family is overcome by adharma; the women of the family become corrupt; then comes mixing of varnas (বৰ্ণসঙ্কৰ); the family goes to hell; the ancestors lose their rice-balls and offerings of water and fall. Because of these faults caste dharma, family dharma and varna dharma are lost and people go to hell. Arjuna says he has heard this and is full of sorrow, "alas, we have decided to do a great sin, out of the greed for kingdom's pleasure, killing our own people". He says it is better if Dhritarashtra's sons kill me, unarmed and unresisting, in battle: that would be better for me.
9. Sanjay says: saying this in the middle of the battlefield, Arjuna threw down his bow and arrows, trembling, and sat down in the chariot.

READING OF THE LESSON (পাঠবোধ, in our words)
The Gita is a deep philosophical text of high Indian literature. In this chapter "বিষাদ যোগ" of Bhattadev's translation "কথাগীতা", we see how Arjuna, standing at Kurukshetra with the Kaurava army before him, became filled with sorrow and threw down his bow, saying he would not fight his own people. The main subject is the inner sorrow of Arjuna's mind.

WORD MEANINGS (own words)
অগ্ৰগণী = chief, leading. অক্ষৌহিণী = a division of the old army: one akshauhini has 21,870 chariots and as many elephants, 65,610 horses and 1,09,350 foot soldiers. কপিধ্বজ = one whose flag has the sign of the monkey (Hanuman); Arjuna. জনাৰ্দন = Krishna or Vishnu, because he troubles the wicked. জলাঞ্জলিহীন = without the offering of water; one for whom the offering of water cannot be done. ধানুকী = archer. নয় = is not. নিবৃত্তি = being away from the cares of the world after giving up desire. পিতৃব্য = father's brother, uncle. পুৰি = having filled or completed. বৰ্ণসঙ্কৰ = a child born from the union of man and woman of different castes. বৰ্ণাশ্ৰম ধৰ্ম = the duties prescribed for the four varnas (Brahmin, Kshatriya, Vaishya, Shudra) and the four stages of life (student, householder, forest-dweller, renunciate). বেহুৰূপে = arranged in battle order. লুপ্তপিণ্ড = one whose offerings of rice-balls are lost. হয় = horse. হৃষীকেশ = lord of the senses; another name of Krishna or Vishnu.

ABOUT THE WRITER (লেখক-পৰিচয়)
শ্ৰীভট্টদেৱ (1558-1638), the father of Assamese prose, whose full name is Vaikunthanath Bhattacharya Bhagavat. He is known to be the second son of Chandrabharati of Bheragram (ভেৰাগ্ৰাম) in the Baranagar area of Kamrup district. By his father's order he took shelter with Sri Damodardev. Because of his deep scholarship in the Bhagavat and in explaining scriptures, he got the title "ভাগৱত ভট্টাচাৰ্য" from the scholars. On the order of his guru he wrote in simple prose for common people: "কথাভাগৱত", "কথাগীতা" and "ভক্তি-ৰত্নাৱলী". He also wrote in Assamese "শৰণ মালিকা", "গুৰু বংশাৱলী" and "প্ৰসঙ্গমালা", and in Sanskrit "ভক্তিসাৰ" and "ভক্তিবিবেক". Before Bhattadev no book had been written in prose in any North Indian language. He showed the way of writing serious philosophical matter in prose. His prose is not like the spoken prose of the Buranjis; it was influenced by the language of poetry of his time, and some traces of rhythm can be seen in it. The lesson "বিষাদ যোগ" is taken from "কথাগীতা".

FACTS THE EXERCISE QUESTIONS ASK ABOUT
- Maharathi: a warrior who can fight against ten thousand archers alone.
- Distinguished Kaurava commanders: Drona, Bhishma, Karna, Kripa, Ashwatthama, Vikarna, Bhurishrava (son of Somadatta).
- At Bhishma's war-cry, conches, bheri (drums), anak, gomukh and other instruments sounded loudly.
- Aatatayi: one who sets fire to a house, gives poison, takes wealth, takes land, takes another's wife, or attacks with weapons (six kinds). Arthashastra says there is no sin in killing them, but dharma-shastra says killing one's relatives is sin.
- Kulakshaya dosh: the fault of destruction of the family. It destroys family dharma, corrupts women, causes mixing of varnas, sends the family to hell, and takes away the offerings for the ancestors.
- Arjuna asked Krishna to keep the chariot between the two armies to see those he must fight.
- On the field Arjuna saw uncles, grandfathers, teachers, maternal uncles, brothers, sons, grandsons, friends, fathers-in-law, and well-wishers in both armies. Seeing them he was filled with pity and told Krishna he would not fight.
- Why kulakshaya is called a great sin: it destroys the family, its dharma, the women, the varna purity and the offerings for the ancestors; the family and the ancestors fall to hell.
- The line "Sanjay told King Dhritarashtra: Arjuna, saying these words in front of the war, threw down his bow trembling, and sat on the chariot": the speaker is Sanjay speaking to Dhritarashtra; Arjuna spoke of grief, pity, the sin of killing kin, and that he would not fight and would rather be killed unarmed.
- Language answers (old forms and modern forms): হুয়া = হৈ; কহা = কোৱা; চক্ষু = চকু; কৰিলা = কৰিলে; মঞি = মই; বুলিলা = বুলিলে; ফুঙ্কিলা = ফুঁকিলে; বাইলা = বজালে; বহিবে = বহিব; ৰহো = ৰওঁ. Synonyms: নিপুণ = দক্ষ; সমীপ = ওচৰ; বিস্তৰ = বহুত; সহস্ৰ = হাজাৰ; সদৃশ = সমান; বাদ্য = বাজনা; কৰ-চৰণ = হাত-ভৰি; চৰ্ম = ছাল; শ্ৰুতি = কাণ; বিমঙ্গল = অমংগল; বান্ধৱ = বন্ধু. (If one of these old forms is unclear in the text, give the closest modern form and say so.)
- Features of Bhattadev's prose: the first serious prose in Assamese; used for explaining deep ideas; a style that is not the same as ordinary speech; it is influenced by the language of poetry, with some rhythm; old forms of words and Sanskrit words are used; it is clear and suited to dialogue.`;

const CH15 = {
  no: 15, title: C[14], kind: 'গদ্য (Prose) · বৈকল্পিক', author: 'শ্ৰীভট্টদেৱ',
  words: [
    ['অগ্ৰগণী', 'মুখ্য, প্ৰধান'], ['অক্ষৌহিণী', 'প্ৰাচীন সেনাৰ এক বিভাগ; ২১,৮৭০ ৰথ, ৬৫,৬১০ ঘোঁৰা আৰু ১,০৯,৩৫০ পদাতিক'],
    ['কপিধ্বজ', 'যাৰ ধ্বজ বা পতাকাত বান্দৰৰ প্ৰতীক আছে'], ['জনাৰ্দন', 'কৃষ্ণ বা বিষ্ণুৰ আন নাম'], ['জলাঞ্জলিহীন', 'তৰ্পণ নকৰা বা নোহোৱা অৱস্থা'],
    ['ধানুকী', 'ধনুৰ্দ্ধৰ বীৰ'], ['নিবৃত্তি', 'বিষয় বাসনা ত্যাগ কৰি সংসাৰৰ কাৰ্য বা চিন্তাৰ পৰা আঁতৰি অহা অৱস্থা'], ['পিতৃব্য', 'পিতৃৰ ভাই, খুড়া'],
    ['বৰ্ণসঙ্কৰ', 'ভিন ভিন জাতিৰ স্ত্ৰী-পুৰুষৰ মিলনত জন্ম হোৱা সন্তান'], ['বৰ্ণাশ্ৰম ধৰ্ম', 'চাৰি বৰ্ণ আৰু চাৰি আশ্ৰমৰ শাস্ত্ৰবিহিত ধৰ্ম'],
    ['বেহুৰূপে', 'যুদ্ধৰ কাৰণে প্ৰণালীবদ্ধৰূপে সজাই থোৱা অৱস্থা'], ['লুপ্তপিণ্ড', 'যাৰ পিণ্ড লোপ হয়'], ['হয়', 'ঘোঁৰা'], ['হৃষীকেশ', 'ইন্দ্ৰিয়ৰ অধিপতি; কৃষ্ণ বা বিষ্ণুৰ অন্য নাম']
  ],
  context: NOTES15,
  sections: [
    { title: 'ভাব-বিষয়ক (পৃষ্ঠা ১১২-১১৩)', questions: [
      mk(15)(1, '১ (ক)', 'চমু উত্তৰ দিয়া: মহাৰথী কাক বোলে?'),
      mk(15)(2, '১ (খ)', 'কৌৰৱৰ বিশিষ্ট সেনাপতিসকলৰ নাম লিখা।'),
      mk(15)(3, '১ (ঘ)', 'সেনাপতি ভীষ্মৰ যুদ্ধোৎসৱ দেখি কি কি ৰণবাদ্যৰ মহাশব্দ হৈছিল?'),
      mk(15)(4, '১ (ঙ)', 'আততায়ী কাক বোলে?'),
      mk(15)(5, '১ (চ)', 'কুলক্ষয় দোষ কি?'),
      mk(15)(6, '২', 'তোমাৰ পাঠটিত উল্লেখ কৰা অনুসৰি পাণ্ডৱসকলৰ যুদ্ধোৎসৱৰ বিষয়ে লিখা।'),
      mk(15)(7, '৩', 'অৰ্জুনে শ্ৰীকৃষ্ণক উভয় সেনাৰ মাজত ৰথ ৰাখিবলৈ কিয় কৈছিল?'),
      mk(15)(8, '৪', 'অৰ্জুনে যুদ্ধক্ষেত্ৰলৈ গৈ কাক কাক দেখা পালে আৰু তেওঁলোকক দেখা পাই শ্ৰীকৃষ্ণক কি ক\'লে তোমাৰ নিজৰ কথাৰে লিখা।'),
      mk(15)(9, '৫', 'কুলক্ষয় দোষক কিয় মহাপাপ বোলা হৈছে আলোচনা কৰা।'),
      mk(15)(10, '৬', '"জানা ৰাজা যুদ্ধৰ সন্মুখত অৰ্জুনে এহি বাক্য বুলি ধনুশৰ এৰি কম্পিত হৈলা……।" এইদৰে কোনে কাক কৈছে? অৰ্জুনে কি বাক্য কৈ ৰথৰ ওপৰত বহি পৰিল তোমাৰ কথাৰে লিখা।')
    ] },
    { title: 'ভাষা-বিষয়ক (পৃষ্ঠা ১১৩)', questions: [
      mk(15)(11, '১', 'তলত দিয়া শব্দবোৰৰ একোটিকৈ সমাৰ্থক শব্দ লিখা: নিপুণ, সমীপ, বিস্তৰ, সহস্ৰ, সদৃশ, বাদ্য, কৰ-চৰণ, চৰ্ম, শ্ৰুতি, বিমঙ্গল, বান্ধৱ।', { id: 'as10c15-g1' }),
      mk(15)(12, '২', 'তলত দিয়া শব্দকেইটাৰ আধুনিক ৰূপ লিখা: হুয়া, কহা, চক্ষু, কৰিলা, চাএঁা, মঞিঃ, বুলিলা, খাস, ফুঙ্কিলা, বাইলা, বহিবে, ৰহো।', { id: 'as10c15-g2' }),
      mk(15)(13, '৩', 'ভট্টদেৱৰ গদ্যৰ বৈশিষ্ট্যসমূহ উল্লেখ কৰা।', { id: 'as10c15-g3' })
    ] },
    { title: 'গুৰুত্বপূৰ্ণ প্ৰশ্ন (Important Questions)', questions: [
      mk(15)(14, '', 'শ্ৰীভট্টদেৱৰ চমু পৰিচয় দিয়া।', { id: 'as10c15-x1' }),
      mk(15)(15, '', "অক্ষৌহিণী কি? 'বিষাদ যোগ' পাঠটোৰ মূল বিষয় কি লিখা।", { id: 'as10c15-x2' }),
      mk(15)(16, '', 'যুদ্ধৰ আৰম্ভণিতে পাণ্ডৱ আৰু কৌৰৱ পক্ষই কি কি শঙ্খ বজাইছিল লিখা।', { id: 'as10c15-x3' })
    ] }
  ]
};

const NOTES16 = `Chapter 16 "প্ৰাচীন ভাৰতীয় শিক্ষা" (Ancient Indian education), an essay by হেমচন্দ্ৰ গোস্বামী (Hemchandra Goswami). Textbook: Asomiya Sahitya Chayanika (Natun), Class X, Group B (optional), prose, pages 114-118. Notes for the AI, written in our own words. Do not copy the lesson. Answer in simple Assamese.

MAIN POINTS OF THE ESSAY
1. Aim of Aryan education. The root aim of Aryan education was liberation (moksha), reached through action (karma), devotion (bhakti) and knowledge (jnana). Every person's life aims (পুৰুষাৰ্থ) were four: dharma, artha, kama and moksha. Since few are fit for moksha, the general people were guided to practise the first three. Many wrongly think Hindu education meant turning men away from the world; in fact the real aim of renunciation was an unattached enjoyer, not a runaway from the world. The writer lists the old universities of India: Takshashila, Shridhanyakataka, Nalanda, Udantapuri, Devavihar or Vikramshila, and Ujjain.
2. Takshashila. The university of Takshashila existed up to about the first century BCE. Under it were several chatuspathis, where eighteen kinds of learning were taught: sculpture, painting, carving and other handicrafts. The sage Atreya taught Ayurveda (medicine) there. Jivaka, the physician of Lord Buddha, was Atreya's student and studied there for seven years; Panini and Chanakya were also students of this school. Students came from the west, from Persia, Bactria and from Magadha; when it became a Buddhist university, many came from China too.
3. Shridhanyakataka. It was near the city of Amaravati and gave both Hindu and Buddhist education; it too lasted until about the first century BCE. Its chief teacher was Nagarjuna.
4. Nalanda. Veda, medicine and mathematics were taught; it lasted from about the first century BCE to the eighth century CE. Inside and outside there were about ten thousand students. Silabhadra, a calm and humble scholar, was its famous head. Teaching was free, with no fees. Grammar, logic, medicine, philosophy and spiritual science were taught. Its library was the biggest in India, nine-storeyed, called "ৰত্নোদধি"; a single hall could hold a hundred classes in a hundred rooms (as the book describes it). Nalanda students were a model for all India; in seven hundred years not one student is known for misconduct. Students from home and abroad filled Nalanda, but the standard of education was so high that few could get in. When the Chinese pilgrim Hiuen Tsang studied yogashastra at Nalanda, Bhaskar Varma, King of Kamrup (our country), wrote a letter inviting him to come to Kamrup. At the site of the Nalanda vihara, the archaeology department found, in a dig, a clay seal that went with the letter of Bhaskar Varma. Who can say this was not the seal of the letter inviting Hiuen Tsang?
5. Udantapuri. It was older than the Pala kings, but became specially famous in the eighth century CE. It had a library of great value, which the Muslims destroyed in 1202 CE.
6. Vikramshila or Devavihar. Dharmapala ruled in the eighth century CE and founded it. It had six high schools and 108 teachers. It was destroyed after 400 years. For the students there were four lodgings (satra, hostels) next to the school, where they got free food and a place to stay.
7. Ujjain. In Vikramaditya's time, it was the meeting place of all the learned people of India. Astrology was specially taught there. The university was already famous in the time of Buddha.
8. Sixty-four arts. Aryan education taught the 64 arts, which were taken under 11 divisions in these universities: literature, household skills, cooking, dress and decoration, handicrafts, craft skills, science, music, drama, good manners and physical exercise.
9. Comparison. The writer shows that the arrangements for students in other civilised countries were not better than ours. In the old days the students gained from their learning and found new principles and truths; why can't Indian students do the same today? A few have, but it is not enough. The writer's view: the government spends crores on education every year, and lakhs of boys study, yet not many students can discover new theories by free thought. The main reason, in the writer's view, is that today's aim of education is a job, whereas in old times education aimed at drawing out a person's good qualities and throwing away the bad ones, to get ready for the battle of life.

READING OF THE LESSON (পাঠবোধ, in our words)
The lesson gives a glimpse of the old education system of India, especially the aim of education, the courses of the universities and the behaviour of teachers and students. It also compares the old system with present education; a few points of the present system are touched on. The lesson calls on the student community to understand the lasting aim of education.

WORD MEANINGS (own words)
মোক্ষ = release from the bonds of the world; liberation, nirvana. পুৰুষাৰ্থ = the four needed goals of a man: dharma, artha, kama and moksha. পাণিনি = the first writer of a Sanskrit grammar; his grammar in eight chapters is called "অষ্টাধ্যায়ী"; the grammar is held together by sutras from beginning to end. চাণক্য = the Brahmin minister of the Mauryan king Chandragupta, a man of keen mind in statecraft; his other names are Vishnugupta and Kautilya; "অৰ্থশাস্ত্ৰ" is his famous book.

ABOUT THE WRITER (লেখক পৰিচয়)
হেমচন্দ্ৰ গোস্বামী (1872-1928) was born at Dhekial near Golaghat. His father was Dambarudhar Goswami. He studied at the Nagaon school and later took his B.A. at the Presidency College, Calcutta. He served in the Assam government and retired as an E.A.C. (Extra Assistant Commissioner) in 1925. He was associated with the Asam Sahitya Sabha and was once an editor of "জোনাকী". His "প্ৰিয়তমাৰ চিঠি" is the first Assamese sonnet. His collection of poems is "ফুলৰ চাকি"; his other works include "কথা-গীতা", "পুৰণি অসমৰ বুৰঞ্জী", "অসমীয়া সাহিত্যৰ চানেকি" and "কামৰূতন্ত্ৰ". He was president of the Asam Sahitya Sabha session at Tezpur (1920). His special effort is the Assamese dictionary "হেমকোষ", which was printed. He is known as one of the pioneers of archaeological research and the editing of old manuscripts in Assamese literature. He died in 1928.

FACTS THE EXERCISE QUESTIONS ASK ABOUT
- Famous students of Takshashila named in the lesson: Jivaka (physician of Buddha), Panini and Chanakya. The question asks for four names; the lesson gives only these three, so say so honestly.
- Students came to Takshashila from the west, Persia, Bactria and Magadha, later China too.
- Nagarjuna was the chief teacher at Shridhanyakataka university, near Amaravati.
- The Chinese student invited to Kamrup was Hiuen Tsang (যুৱান চ্যাং); the inviting king was Bhaskar Varma.
- The library of Udantapuri was destroyed by the Muslims in 1202 CE.
- Ujjain: the meeting place of the scholars of all India in Vikramaditya's time, and astrology was taught there.
- Main differences between old and today's education: old education aimed to build character, to draw out the good qualities of a person and prepare him for life's battles, was free, included many arts and skills, and had hostel facilities; today's aim is mostly getting a job; the old teachers and students were disciplined; the old universities were large centres of independent thinking.
- Valuable lessons from the essay: the real aim of education is character, not only a job; free thinking and original discovery; discipline of students and teachers; Indian learning was respected in the world; free education and care of students; the importance of preserving our heritage of knowledge.
- Short notes on Takshashila, Vikramshila and Nalanda: keep each to three to four lines from the points above.
- Language answers: Sandhi: শিক্ষাগাৰ = শিক্ষা + আগাৰ; বিদ্যালয় = বিদ্যা + আলয়; পুৰুষাৰ্থ = পুৰুষ + অৰ্থ. For sentences, use each of স্বাধীন চিন্তা, জ্যোতিষশাস্ত্ৰ, পোৰা মাটি, বাহিৰে-ভিতৰে in a short correct sentence of your own.`;

const CH16 = {
  no: 16, title: C[15], kind: 'গদ্য (Prose) · বৈকল্পিক', author: 'হেমচন্দ্ৰ গোস্বামী',
  words: [
    ['মোক্ষ', 'সংসাৰ বন্ধনৰ পৰা আতৰি অহা অৱস্থা অৰ্থাৎ নিৰ্বাণ, মুক্তি'],
    ['পুৰুষাৰ্থ', 'ধৰ্ম, অৰ্থ, কাম আৰু মোক্ষ — পুৰুষৰ প্ৰয়োজনীয় এই চতুৰ্বৰ্গ; চেষ্টা বা যত্ন'],
    ['পাণিনি', 'সংস্কৃত ভাষাৰ প্ৰথম ব্যাকৰণ প্ৰণেতা; তেওঁৰ ব্যাকৰণৰ নাম অষ্টাধ্যায়ী'],
    ['চাণক্য', 'মৌৰ্য বংশীয় ৰজা চন্দ্ৰগুপ্তৰ ব্ৰাহ্মণ মন্ত্ৰী; তেওঁৰ আন নাম বিষ্ণুগুপ্ত আৰু কৌটিল্য; অৰ্থশাস্ত্ৰ তেওঁৰ বিশ্বখ্যাত গ্ৰন্থ']
  ],
  context: NOTES16,
  sections: [
    { title: 'ভাব-বিষয়ক (পৃষ্ঠা ১১৭-১১৮)', questions: [
      mk(16)(1, '১ (ক)', 'চমু উত্তৰ লিখা: তক্ষশীলা বিশ্ববিদ্যালয়ৰ চাৰিজন প্ৰখ্যাত ছাত্ৰৰ নাম লিখা।'),
      mk(16)(2, '১ (খ)', 'তক্ষশীলালৈ কোন কোন দেশৰ পৰা ছাত্ৰ আহিছিল?'),
      mk(16)(3, '১ (গ)', "নাগাৰ্জুন কোন? ক'ত আছিল আৰু কি কৰিছিল?"),
      mk(16)(4, '১ (ঘ)', 'নালন্দা বিশ্ববিদ্যালয়ত অধ্যয়ন কৰা কোনজন চীনা ছাত্ৰক কামৰূপ ৰাজ্যলৈ নিমন্ত্ৰণ কৰা হৈছিল? নিমন্ত্ৰণ কৰা ৰজাজন কোন?'),
      mk(16)(5, '১ (ঙ)', 'উদান্তপুৰী বিশ্ববিদ্যালয়ৰ কি সম্পদ কোনে, কেতিয়া ধ্বংস কৰিলে?'),
      mk(16)(6, '১ (চ)', 'কোনখন বিশ্ববিদ্যালয় কাৰ দিনত কোনবিলাক পণ্ডিতৰ মিলনক্ষেত্ৰ আছিল?'),
      mk(16)(7, '২', "'প্ৰাচীন ভাৰতীয় শিক্ষা' পাঠটিৰ কথাখিনি চমুকৈ লিখা।"),
      mk(16)(8, '৩', 'প্ৰাচীন ভাৰতৰ বিশ্ববিদ্যালয়বিলাকৰ চমু পৰিচয় দিয়া।'),
      mk(16)(9, '৪', 'আৰ্য শিক্ষাৰ কলাবিদ্যা কিমানটি? প্ৰাচীন ভাৰতৰ বিশ্ববিদ্যালয়সমূহত আৰ্য শিক্ষাৰ কলা-বিদ্যা কোন কোন বিভাগত দিয়াৰ ব্যৱস্থা আছিল?'),
      mk(16)(10, '৫', 'আজিকালিৰ শিক্ষাৰ লগত প্ৰাচীন কালৰ ভাৰতৰ শিক্ষাৰ মূল পাৰ্থক্যৰ কথা বহলাই আলোচনা কৰা।'),
      mk(16)(11, '৬', 'চমুটোকা লিখা: তক্ষশীলা বিশ্ববিদ্যালয়, বিক্ৰমশীলা বিশ্ববিদ্যালয়, নালন্দা বিশ্ববিদ্যালয়।'),
      mk(16)(12, '৭', "'প্ৰাচীন ভাৰতীয় শিক্ষা' প্ৰবন্ধটোৰ পৰা তুমি কি কি মূল্যৱান কথা শিকিলা চমুকৈ লিখা।")
    ] },
    { title: 'ভাষা-বিষয়ক (পৃষ্ঠা ১১৮)', questions: [
      mk(16)(13, '১', 'বাক্য ৰচনা কৰা: (ক) স্বাধীন চিন্তা (খ) জ্যোতিষশাস্ত্ৰ (গ) পোৰা মাটি (ঘ) বাহিৰে-ভিতৰে।', { id: 'as10c16-g1' }),
      mk(16)(14, '২', 'তলৰ শব্দকেইটাৰ সন্ধি ভাঙা: শিক্ষাগাৰ; বিদ্যালয়; পুৰুষাৰ্থ।', { id: 'as10c16-g2' })
    ] },
    { title: 'গুৰুত্বপূৰ্ণ প্ৰশ্ন (Important Questions)', questions: [
      mk(16)(15, '', 'হেমচন্দ্ৰ গোস্বামীৰ চমু পৰিচয় দিয়া।', { id: 'as10c16-x1' }),
      mk(16)(16, '', 'নালন্দা বিশ্ববিদ্যালয়ৰ বিষয়ে বিতং ভাৱে লিখা।', { id: 'as10c16-x2' }),
      mk(16)(17, '', 'ভাৰতীয় সংস্কৃতিত পুৰুষাৰ্থ বুলিলে কি বুজা? ইহঁতৰ নাম লিখা।', { id: 'as10c16-x3' })
    ] }
  ]
};

const NOTES13 = `Chapter 13 "কানাইৰ চাতুৰী" (Kanai's cleverness), a poem by শ্ৰীধৰ কন্দলী (Sridhar Kandali), taken from his "কাণখোৱা". Textbook: Asomiya Sahitya Chayanika (Natun), Class X, Group B (optional), poem, pages 96-104. Notes for the AI, written in our own words. Never recite or copy the poem; explain it in simple Assamese. The old language is hard, so keep to the points given here and do not invent line-by-line meanings that are not in these notes.

THE POEM IN OUR WORDS
1. One morning the merciful Hari (Krishna), who loves his devotees, is still asleep at dawn. Cowherd children come and tell Yashoda to wake Krishna quickly because they want to play with him. Nanda's wife Yashoda goes to wake him: "The sun has risen; why do you sleep so long?" Krishna gets up, but in a cross, sulky mood, and tells his mother not to touch his body.
2. Krishna's playful complaint (the "chaturi"): he says he will neither get up nor eat nor go to the cattle-place for four or five days. He cannot bear the shame and sorrow of being scolded and teased. He says: "I am Narayana, the cause of the whole world, and you are a cowherd woman; yet seeing you, my life flies away in fear. Whatever I eat dries up in me and I find no peace." Then he lists his greatness one by one: he made and keeps the endless universes; Brahma and all beings serve him; and yet at her house he herds cows and eats cold rice. As Narayana he lies on the serpent Ananta on the water, from his navel-lotus he brought out Brahma, made the three worlds, taught the Veda and cleared away ignorance. Yet at her house all his wealth and glory have turned to ash.
3. His avatars (forms), as Krishna lists them: when the gods were afraid of demons they remembered him, and he appeared at once in a four-armed form, so that the gods fell flat in wonder; as Mohini he gave nectar to the gods and did their work; at Yashoda's house he got the name "dadhichor" (curd thief). As Kapila he was born in the home of Kardama and Devahuti and saved his mother by teaching her the truth (tattva); as Vamana he tricked king Bali and showed his cosmic form, and with the nail of his foot he split the shell of the universe and Ganga's water came down, which Shiva held on his head. After all this, Krishna says, "now you, mother, mock me and call me a cheat, a trickster (বিগুটিয়া)". He says he is sorry for her calling him names and asks her to think of his other deeds.
4. A childless woman. The world used to laugh at Yashoda, calling her "কাঠবাঁজী" (a childless woman). Krishna says: "I came and became your son to remove that sorrow." Even so she does not understand his love or trust him.
5. His hard life as a cowherd. He lists the hardships he bears for her: herding cows through thorny forest, wandering for four praharas in the day, dust of cows on his hair, hair matted, no oil, wearing the cloth of an actor. When he cries he gets humiliated. He adds as a threat: "If I am that father's (Nanda's) son I will make you cry. My uncle Kamsa has sent his charioteer to take me. I will go to Mathura and live in Devaki's house; then you will long to see me."
6. Yashoda's reaction. Hearing Krishna's words Yashoda embraces him again and again: "Do not do this, you are the dearest to me. I am unlucky. If you find any fault in me tomorrow, you can abuse me." Krishna's mind is pleased by the mother's love and mercy. He climbs on her lap and begins to drink her breast milk.
7. Close. Krishna lives in great happiness, showing his sweet servant-like love, and Yashoda sits in a joy like the whole universe, gazing at Krishna's face.

READING OF THE POEM (পাঠবোধ, in our words)
The piece is taken from the second part of the "Kankhowa" book, leaving out some parts. In place of the divine Krishna, it shows an ordinary human child full of pride and sulking, with whom the readers can feel one. Because Krishna's human side is brought out, students find in him a likeness to their own behaviour and enjoy it.

WORD MEANINGS (own words)
আসি = আহি. খেড়ি = খেলা. ৰজনী = ৰাতি. প্ৰভাত = পুৱা. শুতিয়া = শুই. ডাক = মাত. কিসৰ = কিহৰ. হাৰলি = অতি মৰমৰ. ৰোষ = খং, অসন্তোষ. তেজি = ত্যাগ কৰি. পুহাইল = পুৱাল. সুমৰন্তে = সুঁৱৰি. ডৰত = ভয়তে. কৰকৰা ভাত = ঠাণ্ডা ভাত. বেদক পঢ়াইলো = taught the Veda, the Veda being the word of God, which God told Brahma. তাসম্বাক = তেওঁলোকক. তাৰক্ষণে = তৎক্ষণাৎ. বিগুটিয়া = ঠাট্টা কৰা. ছালিবে/ছলিবে = ছলনা কৰিলোঁ. কটাহ = a cover; the shell of the universe. তত্ত্ব = the basic truth. কণ্টক বন = a forest full of thorns. চৌপৰ = four praharas (a day). গড়ায় = গঢ়াই. নটুৱা = one who dresses as an actor. টনা = a cloth with both ends spun like a gamosa. কাঠবাঁজী = a woman who has no child. কুকুহা = a kind of bird. পাশ = কাষ. বাপি = বোপাই. খিণ্ডৰে = removed. কপিল = a famous sage, founder of Sankhya philosophy, son of Kardama and Devahuti, also thought to be an avatar of Vishnu. বামন = Vishnu's fifth avatar, a dwarf who took three steps of land from king Bali and sent him to Patal. দেৱহুতি = daughter of the sage Swayambhuva. কংস = king of Mathura, Krishna's maternal uncle, who saw Krishna as an enemy and died at his hand. পৃথু = a famous king of the Puranas, son of Vena, who saved the people when the earth was dry by taking the form of a cow and milking her.

ABOUT THE POET (কবি-পৰিচয়)
শ্ৰীধৰ কন্দলী is a poet of the time after Mahapurush Sankardev. The influence of Vaishnava dharma is clear in his poetry. He wrote two poems, "কাণখোৱা" and "ঘুনুচা কীৰ্তন". "কাণখোৱা" is written in the tune of nichukoni geet. In it he describes Vishnu's incarnations, his leela and greatness, in simple and fluent language. The poet has beautifully brought out the God-feeling and the human child feeling of Sri Krishna. The book can be divided into two parts. In the first part is told the fear of sleep after hearing about the "Kankhowa" (a scary being who eats ears). In the second part, when the child goes to sleep, the mother wakes him in the morning, and the child, in his pride, tells her many things: this part is the one in your lesson.

FACTS THE EXERCISE QUESTIONS ASK ABOUT
- The cowherd children (গোপ শিশু) came to Yashoda to wake Krishna and call him to play.
- Krishna told his mother he would neither get up nor eat for four or five days.
- He took the form of Mohini to feed nectar to the gods.
- Kapila's mother was Devahuti.
- He took the form of Vamana to trick Bali.
- "তথাপি তোহাক দেখন্তে ডৰত উৰি যায় মোৰ জীউ": it is Krishna's speech; he says that though he is the Lord of the world, seeing his mother's anger and scolding his soul flies in fear; it shows the sweet fear of a child before his mother.
- "মোহিনী স্বৰূপে অমৃত পিয়ালো সাধিলো দেৱৰ কাম": Krishna (as Vishnu) says he took the form of Mohini, fed nectar to the gods, and did the gods' work.
- The poem also shows playful complaints of a child: Krishna says he is ashamed to speak of the mother's "qualities", that is, he gently complains that she makes him herd cows through the thorny forest, ties him to hard work, and treats him as a cheat. If an answer needs more detail, give this idea only.
- "কাঠবাঁজী" in the poem: it is used for Yashoda; it means a woman without a child. The world mocked her with this word; Krishna became her son and removed her sorrow.
- Avatars and deeds Krishna mentions: four-armed form to the gods, Mohini, Kapila, Vamana, the Narayana on Ananta with Brahma from his navel, and the cow-herder form. The writer's short notes: বামন = Vishnu's dwarf avatar; দেৱহুতি = mother of Kapila, daughter of Swayambhuva; কপিল = the sage who started Sankhya, an avatar of Vishnu; শ্ৰীধৰ কন্দলী = see the poet note above; দৈৱকী = Krishna's real mother, wife of Vasudeva, sister of Kamsa.
- Language answers: modern forms: আসি = আহি; খেড়ি = খেলি; পুহাইল = পুৱাল; কিসৰ = কিহৰ; বিগুটিয়া = ঠাট্টা কৰা; নুজুৱাই = নুচুবা (if unsure, say so). Gender: সুন্দৰী = সুন্দৰ; মাতৃ = পিতৃ; মামা = মামী. Opposites: বিশ্বাস ≠ অবিশ্বাস; দোষ ≠ গুণ; আনন্দ ≠ নিৰানন্দ / দুখ; অপমান ≠ সন্মান; অমৃত ≠ বিষ.
- For the three তাৎপৰ্য lines, give three short parts: where it comes from (poem "কানাইৰ চাতুৰী", Sridhar Kandali), meaning in simple words, and what it shows.`;

const CH13 = {
  no: 13, title: C[12], kind: 'পদ্য (Poem) · বৈকল্পিক', author: 'শ্ৰীধৰ কন্দলী',
  words: [
    ['আসি', 'আহি'], ['খেড়ি', 'খেলা'], ['ৰজনী', 'ৰাতি'], ['প্ৰভাত', 'পুৱা'], ['শুতিয়া', 'শুই'], ['ডাক', 'মাত'], ['কিসৰ', 'কিহৰ'], ['হাৰলি', 'অতি মৰমৰ'],
    ['ৰোষ', 'খং, অসন্তোষ'], ['তেজি', 'ত্যাগ কৰি'], ['পুহাইল', 'পুৱাল'], ['সুমৰন্তে', 'সুঁৱৰি'], ['ডৰত', 'ভয়তে'], ['কৰকৰা ভাত', 'ঠাণ্ডা (বাহি) ভাত'],
    ['তাৰক্ষণে', 'তৎক্ষণাৎ'], ['বিগুটিয়া', 'ঠাট্টা কৰা'], ['কটাহ', 'ঢাকনি বা আবৰণ'], ['তত্ত্ব', 'মূল সত্য'], ['কণ্টক বন', 'কাঁইটেৰে ভৰা বন'], ['চৌপৰ', 'চাৰি প্ৰহৰ'],
    ['নটুৱা', 'মতা বা তিৰোতাৰ বেশ লৈ নচা ল\'ৰা'], ['কাঠবাঁজী', 'যি তিৰোতাৰ সন্তান নাই'], ['কপিল', 'এজন প্ৰসিদ্ধ মুনি; সাংখ্য দৰ্শনৰ প্ৰৱৰ্তক; বিষ্ণুৰ অন্য এক অৱতাৰ বুলিও ধৰা হয়'],
    ['বামন', 'বিষ্ণুৰ পঞ্চম অৱতাৰ; বলিক তিনি পদ ভূমি বিচাৰি পাতাললৈ পঠাইছিল'], ['দেৱহূতি', 'স্বায়ংভূৱ মুনিৰ কন্যা'], ['কংস', 'মথুৰাৰ ৰজা; শ্ৰীকৃষ্ণৰ মোমায়েক'], ['পৃথু', 'পুৰাণ প্ৰসিদ্ধ এজন বিখ্যাত ৰজা, বেনৰ পুত্ৰ']
  ],
  context: NOTES13,
  sections: [
    { title: 'ভাব-বিষয়ক (পৃষ্ঠা ১০৩-১০৪)', questions: [
      mk(13)(1, '১ (ক)', 'অতি চমু উত্তৰ দিয়া: কৃষ্ণক টোপনিৰ পৰা জগাবলৈ কোনে আহি যশোদাক কৈছিল?'),
      mk(13)(2, '১ (খ)', 'কৃষ্ণই কিমান দিন টোপনিৰ পৰা নুঠাকৈ আৰু নোখোৱাকৈ থাকিব বুলি মাকক জনাইছিল?'),
      mk(13)(3, '১ (গ)', 'দেৱতাসকলক অমৃত খুৱাবলৈ কৃষ্ণই কি ৰূপ ধাৰণ কৰিছিল?'),
      mk(13)(4, '১ (ঘ)', 'কপিল মুনিৰ মাতৃ কোন আছিল?'),
      mk(13)(5, '১ (ঙ)', 'কি ৰূপ ধাৰণ কৰি কৃষ্ণই বলিক ছলনা কৰিছিল?'),
      mk(13)(6, '২', "'তথাপি তোহাক দেখন্তে ডৰত / উৰি যায় মোৰ জীউ।' — এইয়াৰ কাৰ উক্তি? কাক দেখি, কিয় তেওঁৰ ভয়তে জীউ উৰি যায় বুজাই লিখা।"),
      mk(13)(7, '৩', "'মোহিনী স্বৰূপে অমৃত পিয়ালো / সাধিলো দেৱৰ কাম।' — কোনে মোহিনী ৰূপ ধাৰণ কৰিছিল? তেওঁ কাক অমৃত খুৱাই দেৱতাৰ কাৰ্য সাধন কৰিছিল; খৰচি মাৰি লিখা।"),
      mk(13)(8, '৪', 'মাকৰ কি কি গুণৰ কথা ক\'বলৈ শিশু কৃষ্ণৰ লাজ লাগে বুলি কৈছিল? কথাখিনি তোমাৰ নিজৰ কথাৰে বহলাই লিখা।'),
      mk(13)(9, '৫ (ক)', 'চমু টোকা লিখা: বামন'), mk(13)(10, '৫ (খ)', 'চমু টোকা লিখা: দেৱহূতি'), mk(13)(11, '৫ (গ)', 'চমু টোকা লিখা: কপিল'),
      mk(13)(12, '৫ (ঘ)', 'চমু টোকা লিখা: শ্ৰীধৰ কন্দলী'), mk(13)(13, '৫ (ঙ)', 'চমু টোকা লিখা: দৈৱকী'),
      mk(13)(14, '৬', 'পাঠটিৰ কাহিনীভাগ তোমাৰ নিজৰ কথাৰে লিখা।'),
      mk(13)(15, '৭', 'কৃষ্ণই বিভিন্ন সময়ত কি কি অৱতাৰ ধাৰণ কৰি কেনে কাৰ্য সাধন কৰিছিল পাঠৰ আলমত বৰ্ণনা কৰা।'),
      mk(13)(16, '৮', "কবিতাটোত 'কাঠবাঁজী' বুলি কাক কৈছে? ইয়াৰ অৰ্থ কি? এই অপবাদৰ পৰা তেওঁক কোনে ৰক্ষা কৰিলে?"),
      mk(13)(17, '৯ (ক)', 'তাৎপৰ্য ব্যাখ্যা কৰা: কাঠবাঁজী বুলি জগতে হাসয় দেখিলে সুমৰো হৰি। মই আসি তোৰ ঘৰে পুত্ৰ ভৈলো সিটো দুখ দূৰ কৰি।।'),
      mk(13)(18, '৯ (খ)', 'তাৎপৰ্য ব্যাখ্যা কৰা: মোহিনী স্বৰূপে অমৃত পিয়ালো সাধিলো দেৱৰ কাম। তোমাৰ ঘৰে আসি বৰ যশ পাইলো লৈলো দধিচোৰ নাম।।'),
      mk(13)(19, '৯ (গ)', 'তাৎপৰ্য ব্যাখ্যা কৰা: মই নাৰায়ণ জগত কাৰণ তুমি গোৱালৰ জীউ। তথাপি তোহাক দেখন্তে ডৰত উৰি যায় মোৰ জীউ।।')
    ] },
    { title: 'ভাষা-বিষয়ক (পৃষ্ঠা ১০৪)', questions: [
      mk(13)(20, '১', 'তলত দিয়া শব্দবোৰৰ আধুনিক ৰূপ লিখা: (ক) আসি (খ) খেড়ি (গ) পুহাইল (ঘ) নুজুৱাই (ঙ) বিগুটিয়া (চ) কিসৰ।', { id: 'as10c13-g1' }),
      mk(13)(21, '২', 'তলত দিয়া শব্দকেইটাৰ লিংগ পৰিবৰ্তন কৰা: (ক) সুন্দৰী (খ) মাতৃ (গ) মামা।', { id: 'as10c13-g2' }),
      mk(13)(22, '৩', 'বিপৰীত শব্দ লিখা: (ক) বিশ্বাস (খ) দোষ (গ) আনন্দ (ঘ) অপমান (ঙ) অমৃত।', { id: 'as10c13-g3' })
    ] },
    { title: 'গুৰুত্বপূৰ্ণ প্ৰশ্ন (Important Questions)', questions: [
      mk(13)(23, '', 'কবি শ্ৰীধৰ কন্দলীৰ চমু পৰিচয় দিয়া।', { id: 'as10c13-x1' }),
      mk(13)(24, '', "'কানাইৰ চাতুৰী' নামকৰণৰ সাৰ্থকতা বিচাৰ কৰা।", { id: 'as10c13-x2' }),
      mk(13)(25, '', 'কবিতাটোত শিশু কৃষ্ণৰ মানৱীয় ৰূপ কেনেকৈ প্ৰকাশ পাইছে লিখা।', { id: 'as10c13-x3' })
    ] }
  ]
};

const NOTES11 = `Chapter 11 "অৰণ্যযাত্ৰা" (The forest trip), a story-like prose lesson by অনুৰাধা শৰ্মা পূজাৰী (Anuradha Sharma Pujari). Textbook: Asomiya Sahitya Chayanika (Natun), Class X, Group A (compulsory), prose, pages 67-80. Notes for the AI, written in our own words. Do not copy the lesson. Answer in simple Assamese. If a detail is not in these notes, answer from the main points and say it is a summary.

STORY IN OUR WORDS
1. The plan. In the first week of the summer vacation, the school decides to take the Class 8 and Class 9 students on a four-day forest trip (the tour is to Kaziranga National Park; about fifty students from the two classes and five or six teachers were to go). Students are told to make their own list of things to carry and to pack their own bags, with no help from others. Pahi (Class 8) and her elder brother Pol (Class 9) get ready. Pahi packs her list at once, but Pol does nothing: he sleeps late during the holidays, and has his mother clean up after his meals. Pahi asks her mother: who divided work into boys' work and girls' work? Why should her brother not wash his own clothes and clean his own plate? Mother says with a smile that she is teaching both what they must know: if you do not learn your own needed work you will depend on others and others may cheat you. Pol says, "What I need to do is only the work the girls do." The brother and sister argue. The night before the trip Pol sees Pahi's big bag and realises he has not packed; he shouts for his mother to help; the mother comes.
2. Early morning. Before sunrise Pahi gets ready. The mother says: learn as much as you can from the forest, and look after your belongings. The father says: do as the teachers say; I will keep news of you. The brother and sister take their parents' blessings.
3. Joy of the journey. Two buses leave with songs and games. The teachers choose leaders from among the students: Pahi and her friend Bidisha count the students and watch the problems, while Saurabh and Aftab (Pol's friends) are given the packets of food and water bottles to distribute. When Saurabh grumbled at the job, the maths teacher and group leader Ranjit Hazarika sir said there is no division of work into boys' and girls' work; do the job given; those who give work do not mind, and the work was shared fairly. Science teacher Malabika baideo tells them to be silent and to behave; she says the teachers will watch every moment. Assamese teacher Tapan Baruah sir tells them: Kaziranga is famous for rhinos, but you should look at the trees, climbers and grass with care, because nothing in our world has been made without reason. Just as trees need insects, trees and creatures give us oxygen; we get oxygen free from the forest; every forest is like the lungs of the earth. He says they must wake at four in the morning, get ready, and go see the animals: those who do not wake can sleep, and the group will see them. The students first groan and then agree: "We will get up at four."
4. New troubles (নতুন নতুন বিপদ). At Kaziranga the students stay in a beautiful hostel. Boys and girls have separate rooms. The teachers say the beds are made, but each must keep their own things clean and clear their own plates. At dinner the students see a notice "Self Service": everyone must take and wash their own plates. Pol complains, but Pahi explains and the three of them follow it and the teachers praise Pahi. After lunch Pol, Saurabh and Aftab quietly slip away from the room, without telling anyone, to take a look around. They go behind the building, find a big iron fence with a gap, and slip through to find a large bil (wetland) with a boat. They decide to row it. Halfway the boat has a hole at its base and water begins to fill it. They become afraid and scream for help; Saurabh and Aftab cannot swim well. Five local village girls, led by Dipali, with Kumi, Sewali, Jina and Lakshmi, hear them and run. The girls jump into the water, pull out Saurabh and Aftab, and bring Pol to the bank; Pol had swallowed a lot of water. The girls tell the three boys to go back to their school and not to be so careless. The boys thank them. Dipali says: "Do not tell anyone about us; we only did our duty." The boys come back in wet clothes. The teachers see them and are worried.
5. Teachers' response. Teachers give them hot water and fresh clothes and hot soup; they do not scold them. Then Hazarika sir sits the whole group down. He is sad and says the three of them almost brought shame to the school, and the forest programme for the next day may have to be cancelled, because the safety of every student is a teacher's first duty. Pol stands up and says he and his friends alone are at fault; punish them, but let the others go to the forest. Pahi also says her brother is sorry. Everyone is silent. After dinner Hazarika sir says that all students will take part but the three must write a full account of the incident and accept their mistake. The students cheer. Pol says: "I will write everything and I will never do such a thing again."
6. A happy ending (শেষ ভালেই সকলো ভাল). Next day the students go on a Kaziranga tour. Some ride on elephants with teachers' permission. Hazarika sir tells the students who fear elephants that elephants are not enemies of humans; people have taken over their land, so they attack only for self-defence; so do not think wild animals are enemies. A student asks why rhinos live in Kaziranga. The teachers explain that rhinos are found in the largest number in Assam: Kaziranga is the home of the rhino, and trees and grass there suit them. Malabika baideo tells how Kaziranga became famous: after the Yandabu treaty of 1826 people lived around Kaziranga. Later the British viceroy Lord Curzon's wife Lady Mary Curzon came to see animals; she was taken by a famous hunter-guide Bapiram Hazarika, known as "Nigina Chikari", who showed her the rhino. Seeing the rare animal for the first time, she asked Lord Curzon to protect the animals and the forest; later Kaziranga became a protected forest and a World Heritage site. Mahichandra Mili, an Assamese forest officer, was the first Indian to introduce Kaziranga to the world as the home of rhinos; he sent a rhino to a zoo in the United States and told the world about it. The students are told to remember this history.
7. Return journey with beautiful memories. Teachers ask the students to be ready; the students are asked to check things in advance; and the leader Hazarika sir asks, "Dear students, did you enjoy this trip?" All shout, "Yes!" He asks: "Can anyone tell the three main lessons you got from this trip?" After some silence, Pahi says: "We must do our own work ourselves, and not wait for others to do it." Bidisha says: "Trees are the friends of the forest, animals and humans; without trees we cannot live." Pol says: "Boys and girls are equal; if the girls had not rescued us we would not be here." Aftab says: "Showing bravery without knowing self-defence is foolish." Saurabh says: "In a group, following discipline is very important." Hazarika sir is moved and says they have learned many lessons in a short time: "Your confidence is the purpose of this trip; you are the future of the school and the country." All sit quiet in the bus on the way home, remembering the sweet days.

READING OF THE LESSON (পাঠ-বোধ, in our words)
Nature is the first school of human life. If we look carefully at the natural world we can get the lessons we need in life. By listening to the advice of elders and following their advice, we need never fall in danger. If boys and girls both do their own work in time, the home and society can move forward in order. The lesson shows well that to become confident and self-dependent, travel is needed along with book learning.

WORD MEANINGS (own words)
কাতি = leaning, bent to one side. গিৰ্জনি = a shout or laugh of many people together. চন্তৰী = guard. টুলং-ভুটুং = unsteady, rocking. ডুবাৰু = a diver, one who goes into deep water.

ABOUT THE WRITER (লেখিকা-পৰিচয়)
অনুৰাধা শৰ্মা পূজাৰী is one of Assam's leading writers and journalists. She was born in 1964 at Jorhat. After passing from Jorhat's Deveechoran Baruah Mahavidyalaya, she took a master's degree in sociology from Dibrugarh University. She completed a journalism course at the Bilva Institute of Liberal Arts and Management in Kolkata and an art and film appreciation course under the government of West Bengal. She began as a teacher at the Academy of Fine Arts, Kolkata, and was also a journalist with "আমাৰ অসম". Now she is editor of the weekly "সাদিন" and the monthly "সাতসৰী". Her novels include "হৃদয় এক বিজ্ঞাপন", "চাহেবপুৰাৰ ববযুণ", "কাঞ্চন", "নাহৰৰ নিৰিবিলি ছাঁ", "ব'ৰাগী নদীৰ ঘাট", "মেৰেং", "সোণ হৰিণৰ চেকুৰ". Her story collections include "বসন্তৰ গান", "এজন অসামাজিক কবিৰ বায়োগ্ৰাফী", "কেথেৰীনাৰ সৈতে এটি নিৰ্জন দুপৰীয়া", "ন' মেনছ লেণ্ড". Her essay collections: "কলিকতাৰ চিঠি", "ডায়েৰি", "অট'গ্ৰাফ". She won the Kumar Kishore Souravani award of the Asam Sahitya Sabha in 2003 for her novel "চাহেবপুৰাৰ ববযুণ", and in 2013 an Asom award for literature and journalism.

FACTS THE EXERCISE QUESTIONS ASK ABOUT
- The school's Class 8 and Class 9 students decided to go to Kaziranga forest (Kaziranga National Park).
- Pol reads in Class 9 and Pahi in Class 8.
- Pol said that works like washing plates and cleaning the home are "girls' work".
- Lord Curzon: the British viceroy of India; his wife Mary Curzon visited Kaziranga to see animals, was shown a rhino by the hunter Bapiram Hazarika (Nigina Chikari), and asked her husband to protect the animals, which led to protection of Kaziranga.
- Pahi saw the order in nature: trees of different kinds, with different colours and leaf shapes, stand side by side in peace, as the mango and the lemon and the banana; each tree keeps its own place and does not hurt others. This neat natural order attracted Pahi.
- Mother's advice to Pahi and Pol: learn many things from the forest, take care of your things, do what the teachers say. Father: do as teachers say, stay with them; he will take news.
- The speaker of "কামত ল'ৰা-ছোৱালী বুলি ভাগ নাই। যেনেকৈ কাম ভাগ কৰি দিছোঁ তেনেকৈ কৰা।" is Ranjit Hazarika sir, the maths teacher and leader. He said it when Saurabh and Aftab complained about the jobs given: work does not belong to boys or girls; all must do the given work.
- At Kaziranga Pol, Aftab and Saurabh went out secretly to the bil, took a boat, the boat leaked, and local girls (Dipali and four friends) rescued them.
- The teachers wanted to cancel the next day's forest tour because of the three boys' act and the danger to the students' safety. Result: the three boys apologised and promised to write an account; the tour went ahead.
- Mahichandra Mili was an Assamese forest officer who told the world that Kaziranga is the home of the rhino; he sent a rhino to a zoo in the USA.
- Nigina Chikari's real name was Bapiram Hazarika; he first showed Lady Curzon a rhino at Kaziranga.
- Main lessons from the trip: do your own work yourself, whoever you are; protect trees and forests; boys and girls are equal; know self-defence before showing courage; follow discipline; respect elders and teachers.
- Language answers: use each paired word in its own short sentence: ককাই-ভনী, টুলুং-ভুটুং, চিঞৰ-বাখৰ, মানুহ-দুনুহ, তিতি-বুৰি. Why "ণ" (murdhanya): অৰণ্য, অৰ্পণ, কণ্ঠ, ওৰণি, পোৰণি, আড়ম্বৰপূৰ্ণ take ণ because of the rules: ণ comes after ঋ, ৰ, ষ (অৰণ্য, অৰ্পণ, ওৰণি, পোৰণি, আড়ম্বৰ...), and in কণ্ঠ the ণ comes before the ঠ sound (ট-বৰ্গ), so it is made murdhanya. (If unsure, give this reasoning in simple words.)`;

const CH11 = {
  no: 11, title: C[10], kind: 'গদ্য (Prose)', author: 'অনুৰাধা শৰ্মা পূজাৰী',
  words: [
    ['কাতি', 'এদলীয়া, এফালে ওখ এফালে চাপৰ, বেঁকা হৈ পৰা'], ['গিৰ্জনি', 'বহুত মানুহে একেলগে হঁহাৰ শব্দ'], ['চন্তৰী', 'প্ৰহৰী'],
    ['টুলং-ভুটুং', 'থৰক-বৰক কৰা, বেছিকৈ লৰচৰ কৰা'], ['ডুবাৰু', 'পানীত বুৰ মৰাত পাকৈত']
  ],
  context: NOTES11,
  sections: [
    { title: 'ভাব-বিষয়ক (পৃষ্ঠা ৭৯-৮০)', questions: [
      mk(11)(1, '১ (ক)', 'চমুকৈ উত্তৰ লিখা: বিদ্যালয়ৰ অষ্টম আৰু নৱম শ্ৰেণীৰ শিক্ষাৰ্থীসকলক কোনখন অৰণ্যলৈ নিয়াৰ সিদ্ধান্ত লৈছিল?'),
      mk(11)(2, '১ (খ)', 'পল আৰু পাহি কোন কোন শ্ৰেণীত পঢ়ে?'),
      mk(11)(3, '১ (গ)', 'পলে কোনবোৰ কাম ছোৱালীৰ বুলি পাহিক কৈছিল?'),
      mk(11)(4, '১ (ঘ)', 'লৰ্ড কাৰ্জন কোন?'),
      mk(11)(5, '২', "ল'ৰা-ছোৱালীৰ কামৰ পাৰ্থক্য দেখি পাহিয়ে মাকক কি কৈছিল? মাকে ইয়াৰ প্ৰত্যুত্তৰত পাহিক কি বুজনি দিছিল?"),
      mk(11)(6, '৩', 'প্ৰকৃতিৰ কোনবোৰ সুন্দৰ নিয়মে পাহিক আকৃষ্ট কৰে?'),
      mk(11)(7, '৪', 'কাজিৰঙালৈ যাবলৈ ওলাওঁতে পাহি আৰু পলক মাক আৰু দেউতাকে কি উপদেশ দিছিল?'),
      mk(11)(8, '৫', "'কামত ল'ৰা-ছোৱালী বুলি ভাগ নাই। যেনেকৈ কাম ভাগ কৰি দিছোঁ তেনেকৈ কৰা।'—এই কথাযাৰৰ বক্তা কোন? তেওঁ কিয় এই কথাযাৰ ক'বলগীয়া হৈছিল আঁতিগুৰি মাৰি লিখা।"),
      mk(11)(9, '৬', 'কাজিৰঙা ৰাষ্ট্ৰীয় উদ্যানত পল-আফতাবহঁতে কি বিপদত পৰিছিল? এই বিপদৰ পৰা সিহঁতক কোনে উদ্ধাৰ কৰিছিল?'),
      mk(11)(10, '৭', 'শিক্ষক-শিক্ষয়িত্ৰীসকলে অৰণ্য দৰ্শনৰ কাৰ্যসূচী কিয় বাতিল কৰিব খুজিছিল? ইয়াৰ পিছৰ পৰিস্থিতি কি হ\'ল বহলাই লিখা।'),
      mk(11)(11, '৮', 'মহীচন্দ্ৰ মিৰি কোন? কাজিৰঙাক বিশ্ব দৰবাৰত চিনাকি কৰাই দিবলৈ তেওঁ কেনে ভূমিকা লৈছিল?'),
      mk(11)(12, '৯', 'নিগনা চিকাৰীৰ প্ৰকৃত নাম কি? তেওঁ কাক প্ৰথমে কাজিৰঙাৰ গড় দেখুৱাইছিল?'),
      mk(11)(13, '১০', 'কাজিৰঙালৈ যাত্ৰা কৰি কি কি বিশেষ শিক্ষা লাভ কৰিলে বুলি শিক্ষাৰ্থীসকলে শিক্ষক-শিক্ষয়িত্ৰীসকলক অৱগত কৰিছিল?')
    ] },
    { title: 'ভাষা-বিষয়ক (পৃষ্ঠা ৮০)', questions: [
      mk(11)(14, '১', 'বাক্য ৰচনা কৰা: ককাই-ভনী, টুলুং-ভুটুং, চিঞৰ-বাখৰ, মানুহ-দুনুহ, তিতি-বুৰি।', { id: 'as10c11-g1' }),
      mk(11)(15, '২', "মূৰ্ধন্য 'ণ' হোৱাৰ কাৰণ দৰ্শোৱা: অৰণ্য, অৰ্পণ, কণ্ঠ, ওৰণি, পোৰণি, আড়ম্বৰপূৰ্ণ।", { id: 'as10c11-g2' })
    ] },
    { title: 'গুৰুত্বপূৰ্ণ প্ৰশ্ন (Important Questions)', questions: [
      mk(11)(16, '', 'লেখিকা অনুৰাধা শৰ্মা পূজাৰীৰ চমু পৰিচয় দিয়া।', { id: 'as10c11-x1' }),
      mk(11)(17, '', "'অৰণ্যযাত্ৰা' পাঠটোৰ নামকৰণৰ সাৰ্থকতা বিচাৰ কৰা।", { id: 'as10c11-x2' }),
      mk(11)(18, '', 'শিক্ষক তপন বৰুৱাই গছ-গছনিৰ বিষয়ে শিক্ষাৰ্থীসকলক কি কি কথা কৈছিল লিখা।', { id: 'as10c11-x3' }),
      mk(11)(19, '', "'অৰণ্যযাত্ৰা' পাঠৰ মূল বক্তব্য লিখা।", { id: 'as10c11-x4' })
    ] }
  ]
};

const NOTES12 = `Chapter 12 "পাৰস্যত এভুমুকি" (A glimpse into Persia), a travel essay by ৰথীন্দ্ৰনাথ গোস্বামী (Rathindranath Goswami). Textbook: Asomiya Sahitya Chayanika (Natun), Class X, Group A (compulsory), prose, pages 81-95. Notes for the AI, written in our own words. Do not copy the lesson. Answer in simple Assamese. This is a long essay; these notes give the main facts. If a detail is not in these notes, answer from the main points and say it is a summary.

THE ESSAY IN OUR WORDS
1. Arrival. The writer, an Indian oil geologist, lands by helicopter at the port city of Bushehr in Iran, in the Persian Gulf, from his oil rig out in the Gulf at about two in the afternoon. It was extremely hot. With him were two young Iranians, Mehdi and Ghasem, who lived near Bushehr and worked for an Italian company called "Geolog" in the work of "mud-logging" in oil drilling. Mud-logging gives information about the rocks while drilling a well, which helps to find new oil fields and to avoid dangerous situations during drilling. The Bushehr airport is not very busy, but it is important because it is a military base of Iran, and a nuclear reactor is said to be near Bushehr.
2. Colleagues and car. At the airport his colleague Bhenki (Mr Venkataramani), who lives in Bushehr and looks after the helicopters and the supply ships, was waiting. A taxi service by Abujar, their travel agent, took him around. The writer learnt that Iranians are polite and gentle in speaking. He learned some Persian words: "আগা" means "sir/Mr" and is an honorific equal to "Shriyut"; "খেলে মামনুন" and "মেৰচি" are used to say thank you; "ছালাম" is hello.
3. The city of Bushehr. It is a small city, but well planned: wide four-lane roads with a divider in the middle, clean, houses with walls and strong iron gates, two- or three-storey homes, not crowded. The writer was surprised to find that petrol is very cheap there. Iranian women dress in Islamic fashion (hijab); Friday is the holiday. The writer visited a fruit shop and saw a flat Iranian bread called "নুন", which is very popular; dates of Bushehr are famous, sweet and juicy; many chocolate shops and cyber cafes also. Iranians are polite, modern in dress, and their food habits are simple; Indian food could also be eaten in Bhenki's house.
4. Language link. Many Persian words are used in Assamese because Persian-speaking people from far Persia came to the north-east of India for centuries: কেঁচি, দোৱাত, চিয়াঁহী, চিচা and কেন্দি (candy, from a Persian word meaning sugar) are examples. Iran is a land of an ancient civilization whose old monuments are still alive.
5. A short history of Iran. Around 4,000 years ago Aryan groups came to Iran. In the 6th century BCE the great king Cyrus defeated the Medes and made Iran one state. After his death in 529 BCE, Darius expanded the empire. In the 4th century BCE Alexander ended the empire by destroying Persepolis. Later the Parthians ruled and Zoroastrianism became the state religion; then the Sassanids ruled for four centuries; then came the Arabs, who brought Islam, which later became Iran's main religion. Under the Safavids, Iran regained its old glory in part; Shah Abbas loved architecture. Nadir Shah (1737-47) invaded India, defeated Mughal emperor Muhammad Shah in 1739 and looted Delhi, taking the Kohinoor diamond and the Peacock Throne. In 1790 the Qajar family took over. After the First World War, Reza Shah Pahlavi took charge and began modernisation. In 1941 the Soviet Union and Britain took over Iran's inner matters. The oil business rights went to Britain. In 1979, after a religious revolution, Iran accepted the Islamic Republic on 1 April; Imam Ayatollah Khomeini was its founder. The revolution changed the country's inner system; America became an enemy; Iran's trade fell; the long war with Iraq and the later conflicts caused much loss; though rich in oil, Iran fell behind and could not use its wealth well; therefore it put its focus on nuclear research.
6. Geology of Iran. From Dubai to Bushehr the writer flew in a small plane over the Persian Gulf, with the Zagros mountain range as the main attraction. The Zagros was formed when the Arabian plate and the Eurasian plate collided, rising from the sea; the story is like that of the Himalayas. To the south-west of the Zagros there are huge stores of oil and gas. In the Gulf region there are more than a hundred oil fields; so many countries of the world depend on this area. Most of India's oil fields lie in younger (Tertiary) rocks, but in the Persian Gulf area huge oil is found in Mesozoic rocks. The Zagros chain runs from north-west to south-east of Iran; its highest peak is about 4,500 metres; beyond it are other ranges.
7. Names of places the writer got to know in Iran: Shiraz, Ahwaz, Isfahan, Natanz, Mashhad, Yazd, Tabriz, Hamadan, Kerman, Ardabil and others; he also got to know Persian words like মামনুন, মেৰচি, ছালাম, ছক্বাখেৰ.
8. Tehran. There are two airports: Mehrabad Airport (near the city) and Imam Khomeini International Airport (farther away). The writer landed at Mehrabad at three in the morning. His company's Country Manager Mr P. K. Barma had given him instructions by phone about the taxi and hotel, and he stayed in Hotel Homa near Bank Square. At the airport he got a "Yellow Cab" coupon and a driver took him; Tehran looked like a planned city with wide, clean roads, trees and street lamps. He thought Tehran is a lot like Delhi and it has many open spaces. Next morning he saw Tehran with its high mountains behind, the Alborz range, whose snow supplies water to the city. Tehran is called beautiful because tall mountains ring it; its climate is pleasant except in two summer months; in winter there is snow.
9. Work in Tehran. He met his company manager, then visited the National Iranian Oil Company (NIOC) and the head of exploration, Agha Ashrafzadeh, a modest, soft-spoken man with great knowledge of Iran's oil exploration. In his office there are rock samples from various ages of Iran's geology; oil and gas are found in rocks of various ages. He also went to the office of Schlumberger, a multinational oil-service company with offices near oil fields all over the world, from Nigeria to Duliajan to Dubai, from Tehran to Texas. The competitor companies Halliburton and Baker are American and cannot work in Iran because of political reasons. At a meeting he met Mr M. F. Alavi, the director of Petrol, who has great knowledge of Iran's oil industry and geology.
10. Sightseeing and food. In Tehran there are many museums (carpets, jewels, coins) and old buildings; he saw the Azadi (Freedom) Tower, 45 metres high, with a museum inside; on Khomeini's death anniversary religious leaders would speak from there. At night he went to the Taj Mahal Hotel, where the restaurant in the basement served Indian food. In the evening he walked through a garden full of people; it was a Friday evening, when people go to parks as a routine.
11. Nowruz, the Iranian New Year. It begins on the first day of spring when the sun crosses the equator (around 20-22 March) and goes on for about two weeks. Schools and offices are closed; camps are set for people to celebrate. People wear new clothes and eat sweets; it is much like our Bihu. A family sets a special "haft-sin" table with seven things whose names begin with the letter "S", each a symbol: sabzeh (sprouted wheat/lentils, rebirth), samanu (a sweet pudding of wheat, new life), sib (apple, health and beauty), senjed (a wild jujube-like fruit, love), sir (garlic, medicine), somaq (a berry spice, colour of sunrise), serkeh (vinegar, age and patience). Other items: the Quran and the poems of Hafez, coins (wealth), a painted egg (fertility), goldfish in a bowl, a mirror, candles. A legend says that the old king Jamshed found a sacred New Year day and discovered sugar, so seven sweet foods are made. On the last Wednesday of the old year people jump over fires and shout. People read the Quran and the poems of Hafez at the New Year. The festival grew when Zoroastrianism was the main religion.
12. Khomeini's death anniversary. This was a very important day for Iranians. A big mass meeting is held in Tehran and religious leaders attend. The roads were empty, the offices closed; Mr Barma's guard allowed him in. The writer worked by e-mail and phone from the office. The name of the park there is "Park-e-Milad" (Persian puts the common noun first: Park-e-Milad, Hotel Homa).
13. Behesht-e-Zahra. It is the main cemetery of Tehran, the burial place of martyrs, and Khomeini's tomb is also there. It is so big that it holds everything, even shops. It is said to be a long stretch of many kilometres. A visitor to Tehran should see it.
14. Shirin Ebadi. While talking of Behesht-e-Zahra the writer remembers the Nobel Peace Prize winner Shirin Ebadi. She was a judge, but after the 1979 revolution she was removed from the post of judge because she was a woman. She fought for human rights, for women's and children's rights, in a hard environment; she opposed forced hijab and the abuse of women and children. She became world famous when she won the Nobel Prize for peace (2003). The people of Iran gave her a great welcome at the Tehran airport.
15. Return. At the end the author met an Indian researcher at Barma's house who studies Persian at Tehran University. He ate food cooked by Barma's wife. On the way to the airport on the last day, a security staff at the airport counter noticed a small Khomeini picture in a frame he was carrying (a souvenir) and the airport had to make him wait; he was upset but, after a half-hour wait, he was allowed. At the airport he thanked the helpful man with "খেলে মামনুন" and got the answer "খায়ছ মিক' নাম" (the usual reply). He left Tehran for Dubai.

READING OF THE LESSON (পাঠবোধ, in our words)
Through the lesson the writer tries to give the reader an idea of Iran's politics, geography, economy and culture. While briefly telling the political history of Iran, the lesson also describes in an attractive way the personality of Iranians, their food habits, dress and many other facts.

WORD MEANINGS (own words)
ক্ৰয় = buying. খিতাপ = honour. গোলাকৃতি = round shape. চিচা = আইনা (mirror). তটৰেখা = the line between land and a big water body like sea or lake. নীলিম = blue-coloured. পহিলা = first. প্ৰচণ্ড = fierce. ভূতত্ত্ব = the subject that studies the layers under the earth, the rocks on the earth, fossils etc. লেকেটা = something that does not break easily. সংকট = difficulty, danger. সেৰেঙা = a deep gap or a hollow between places. হিজাব = a cloth Muslim women wear to cover the head.

ABOUT THE WRITER (লেখক-পৰিচয়)
ৰথীন্দ্ৰনাথ গোস্বামী (born 1967), has contributed to Assamese literature through science writing, science fiction, travel stories, children's literature and other essays. He was born at Jorhat. His father was the writer Jatindranath Goswami. He took the B.Sc. in geology from Cotton College in 1987, standing first in the first class, and the M.Sc. from Gauhati University in 1991, standing first in the first class. In 1992 he joined the Assam Civil Service but later resigned and became a geologist at an oil and natural gas corporation. His works: children's: "বিদেশী বন্ধুৰ দেশত", "কিংকিনীৰ বিদ্ৰোহ", "চিচিং", "বিজ্ঞানে আনিব জোৱাৰ", "অংক জংক পংক", "ৰথীন মামাৰ অংকৰ মজা"; travel stories: "মহাসমুদ্ৰৰ সিপাৰে", "সমুদ্ৰিকা", "মুম্বাই-সাগৰ সীমনাত ৰৈ", "হৃদয় শিখৰৰ প্ৰতিধ্বনি", "ঈশ্বৰৰ উপত্যকাত"; a short story collection "সংগ্ৰাম". For "মহাসমুদ্ৰৰ সিপাৰে" he won the Hem Barua Sourabhani award.

FACTS THE EXERCISE QUESTIONS ASK ABOUT
- The writer's rig is in the Persian Gulf (পাৰস্য উপসাগৰ). Bushehr is a port city of Iran.
- At Bushehr by helicopter he had Mehdi and Ghasem, two Iranian youths working for an Italian company named Geolog.
- Bushehr airport is important because it is a military base and a nuclear reactor is said to be near.
- Bhenki lives in Bushehr and looks after the helicopter and the supply ship; Abujar is the travel agent.
- "আগা" means "sir", a respectful word equal to "Shriyut".
- Iran became an Islamic republic on 1 April 1979; its founder was Imam Ayatollah Khomeini.
- Iran's capital is Tehran. Tehran airports: Mehrabad and Imam Khomeini International. The writer stayed at Hotel Homa near Bank Square.
- Most of India's oil fields lie in Tertiary rocks (নৱজীৱী মহাকল্প); the Persian Gulf oil lies in Mesozoic rocks.
- Schlumberger is a multinational oilfield services company.
- Iranians call the new year "নৱৰোজ" (Nowruz). Behesht-e-Zahra is the great cemetery of Tehran. Shirin Ebadi is an Iranian human-rights lawyer and Nobel Peace Prize winner. By legend sugar was discovered by King Jamshed. The writer went to Iran on an oil-exploration duty as a geologist. "কেন্দি" (candy) comes from a Persian word meaning sugar.
- Role of mud-logging units: gather information about rocks while drilling, helping to find new oil fields and avoid dangerous events.
- Language answers: কেঁচি, দোৱাত, চিয়াঁহী, চিচা, কেন্দি are words from Persian. খেলে মামনুন = thank you very much; মেৰচি = thanks; ছালাম = hello/greeting. The seven symbols: ছবজে = rebirth; ছামানু = new life; ছিব = health and beauty; ছেনজেড = love; ছিৰ = medicine; ছমাক = colour of sunrise; ছেৰকেহ = age and patience. Suffix answers: ইৰাণী = ইৰাণ + ঈ; আবাসিক = আবাস + ইক; বাণিজ্যিক = বাণিজ্য + ইক; শেহতীয়া = শেহত + ইয়া; সোণালী = সোণ + আলী; খৰচী = খৰচ + ঈ. For "ষ" and "ণ": সম্ভাষণ, অন্বেষণ, গৱেষণা and অৱতৰণ are Sanskrit-origin words and follow the rule that ষ and ণ are used in them, with ণ coming after ঋ, ৰ, ষ.`;

const CH12 = {
  no: 12, title: C[11], kind: 'গদ্য (Prose)', author: 'ৰথীন্দ্ৰনাথ গোস্বামী',
  words: [
    ['ক্ৰয়', 'কিনা'], ['খিতাপ', 'সন্মান'], ['গোলাকৃতি', 'ঘূৰণীয়া আকৃতি'], ['চিচা', 'আইনা'], ['তটৰেখা', 'সাগৰ বা হ্ৰদৰ বৃহৎ জলভাগ আৰু স্থলভাগৰ সীমাৰেখা'],
    ['নীলিম', 'নীলা ৰঙৰ আভাস থকা'], ['পহিলা', 'প্ৰথম'], ['প্ৰচণ্ড', 'প্ৰবল, ভয় লগা'], ['ভূতত্ত্ব', 'পৃথিৱীৰ অভ্যন্তৰ শিলাখণ্ড, পৃথিৱী পৃষ্ঠৰ শিলাখণ্ড, জীৱাশ্ম আদিৰ বিষয়ে অধ্যয়ন কৰা বিষয়'],
    ['লেকেটা', 'সহজে ছিঙি ভাগি নোযোৱা, লিকটা'], ['সংকট', 'প্ৰতিকূল অৱস্থা, বিপদ'], ['সেৰেঙা', 'মাজত বেছি ব্যৱধান থকা, পাতল'], ['হিজাব', 'মুছলমান মহিলাই মূৰ ঢাকি লোৱা কাপোৰ']
  ],
  context: NOTES12,
  sections: [
    { title: 'ভাব-বিষয়ক (পৃষ্ঠা ৯৪-৯৫)', questions: [
      ...[
        ['১ (ক)', 'লেখকে উল্লেখ কৰা মতে তেওঁলোকৰ ৰিগটো ক\'ত অৱস্থিত?'], ['১ (খ)', 'বুশেৰ কি?'], ['১ (গ)', 'বুশেৰত হেলিকপ্টাৰৰ পৰা নমাৰ সময়ত লেখকৰ লগত কোন কোন আছিল?'],
        ['১ (ঘ)', 'বুশেৰ বিমান বন্দৰটোক কিয় গুৰুত্বপূৰ্ণ বুলিছে?'], ['১ (ঙ)', 'লেখকে বুশেৰত কি আছে বুলি শুনিছে?'], ['১ (চ)', 'মেহদি আৰু ঘাছেম কোন?'],
        ['১ (ছ)', 'মেহদি আৰু ঘাছেমে কাম কৰা কোম্পানিটোৰ নাম কি?'], ['১ (জ)', 'ভেংকি ক\'ত থাকে?'], ['১ (ঝ)', 'ভেংকিয়ে কি কৰে?'], ['১ (ঞ)', 'আবুজাৰ কোন?'],
        ['১ (ট)', "'আগা' শব্দৰ অৰ্থ কি?"], ['১ (ঠ)', 'ইৰাণে কেতিয়া ইছলামিক গণতন্ত্ৰ হিচাপে স্বীকৃতি লাভ কৰে?'], ['১ (ড)', 'ইৰাণৰ ইছলামিক গণতন্ত্ৰৰ প্ৰতিষ্ঠাতা কোন?'],
        ['১ (ঢ)', 'ইৰাণৰ কোনটো বিষয়ে লেখকৰ কৌতূহল বৃদ্ধি কৰিছিল?'], ['১ (ণ)', 'ইৰাণৰ ৰাজধানীৰ নাম কি?'], ['১ (ত)', 'টেহৰাণত বিমান বন্দৰ কেইটা?'],
        ['১ (থ)', 'লেখক থকা টেহৰাণৰ হোটেলখনৰ নাম কি?'], ['১ (দ)', 'ভাৰতৰ প্ৰায়বোৰ তৈলক্ষেত্ৰ কেনেকুৱা শিলাস্তৰত অৱস্থিত?'], ['১ (ধ)', "'স্লামবাৰ্জাৰ' কি?"],
        ['১ (ন)', 'ইৰাণীসকলে নৱবৰ্ষক কি বোলে?'], ['১ (প)', 'বেহেস্ট-ই-জাহৰা কি?'], ['১ (ফ)', 'শিৰীন ইবাডি কোন?'], ['১ (ব)', 'চেনি কোনে আবিষ্কাৰ কৰিছিল?'],
        ['১ (ভ)', 'লেখক ইৰাণলৈ কি দায়িত্ব লৈ গৈছিল?'], ['১ (ম)', 'ইৰাণৰ আন্তঃৰাষ্ট্ৰীয় বিমান বন্দৰটোৰ নাম কি?'], ['১ (য)', "'কেন্দি'ৰ অৰ্থ কি?"]
      ].map(([l, t], i) => mk(12)(i + 1, l, t)),
      ...[
        ['২', "তেলৰ বাবে চলোৱা খনন কাৰ্যত 'মাডলগিং' আহিলাসমূহৰ ভূমিকা কি?"], ['৩', 'বুশেৰ চহৰৰ এটা বিৱৰণ দিয়া।'], ['৪', 'ইৰাণৰ ইতিহাসৰ বিষয়ে চমুকৈ লিখা।'],
        ['৫', 'ইৰাণৰ ভূতত্ত্বৰ বিষয়ে লিখা।'], ['৬', 'জাগ্ৰছ পৰ্বতমালাৰ বিষয়ে তোমাৰ পাঠ্য পুথিৰ সহায়ত লিখা।'], ['৭', 'ইৰাণৰ কেইখনমান ঠাইৰ নাম লিখা।'],
        ['৮', 'টেহৰাণৰ বিমান বন্দৰ কেইটা কি কি আৰু কোন কোন স্থানত?'], ['৯', 'টেহৰাণৰ প্ৰাকৃতিক অৱস্থা কেনেকুৱা লিখা।'], ['১০', 'স্লামবাৰ্জাৰ কোম্পানিৰ কাৰ্যালয় ক\'ত ক\'ত আছে?'],
        ['১১', 'ইৰাণীসকলৰ নৱবৰ্ষ উৎসৱৰ বিৱৰণ দিয়া।'], ['১২', 'বেহেস্ট-ই-জাহৰাৰ লগত টেহৰাণবাসীৰ সম্পৰ্কৰ বিষয়ে লিখা।'], ['১৩', 'শিৰীন ইবাডি কোন? তেওঁৰ সংগ্ৰামৰ বিষয়ে পাঠ্যপুথিৰ সহায়ত লিখা।']
      ].map(([l, t], i) => mk(12)(i + 27, l, t))
    ] },
    { title: 'ভাষা-বিষয়ক (পৃষ্ঠা ৯৫)', questions: [
      mk(12)(39, '১', 'তলত দিয়া শব্দকেইটা কি ভাষাৰ লিখা: কেঁচি, দোৱাত, চিয়াঁহী, চিচা, কেন্দি।', { id: 'as10c12-g1' }),
      mk(12)(40, '২', 'তলত দিয়া শব্দকেইটাৰ অৰ্থ লিখা: খেলে মামনুন, মেৰচি, ছালাম।', { id: 'as10c12-g2' }),
      mk(12)(41, '৩', 'তলত দিয়া শব্দকেইটাৰ প্ৰতীকী অৰ্থ কি? ছবজে, ছামানু, ছিব, জেনেজেড, ছিৰ, ছমাক ছেৰকেহ।', { id: 'as10c12-g3' }),
      mk(12)(42, '৪', "তলত দিয়া শব্দকেইটাত 'ষ' আৰু 'ণ' কিয় প্ৰয়োগ হৈছে লিখা: সম্ভাষণ, অন্বেষণ, গৱেষণা, অৱতৰণ।", { id: 'as10c12-g4' }),
      mk(12)(43, '৫', 'তলৰ শব্দকেইটাত কি প্ৰত্যয় প্ৰয়োগ হৈছে লিখা: ইৰাণী, আবাসিক, বাণিজ্যিক, শেহতীয়া, সোণালী, খৰচী।', { id: 'as10c12-g5' })
    ] },
    { title: 'গুৰুত্বপূৰ্ণ প্ৰশ্ন (Important Questions)', questions: [
      mk(12)(44, '', 'লেখক ৰথীন্দ্ৰনাথ গোস্বামীৰ চমু পৰিচয় দিয়া।', { id: 'as10c12-x1' }),
      mk(12)(45, '', 'ইৰাণৰ নৱবৰ্ষ উৎসৱত সজোৱা সাতবিধ বস্তু আৰু সেইবোৰৰ প্ৰতীকী অৰ্থৰ বিষয়ে লিখা।', { id: 'as10c12-x2' }),
      mk(12)(46, '', "'পাৰস্যত এভুমুকি' পাঠটোৰ মূল বক্তব্য লিখা।", { id: 'as10c12-x3' })
    ] }
  ]
};

const NOTES22 = `Chapter 22 "ভাৱ সম্প্ৰসাৰণ" (expanding an idea), Class X Assamese composition. These are common sayings chosen for practice, not copied from a textbook.

HOW TO ANSWER (in simple Assamese)
1. Do not copy the saying as a heading inside the answer; start with its plain meaning.
2. Explain the hidden idea and why it is true.
3. Give one or two examples from life, history or nature.
4. End with the lesson in one or two lines.
Write about 100 to 150 words in two or three short paragraphs, in the third person, without repeating points.`;

const CH22 = {
  no: 22, title: 'ভাৱ সম্প্ৰসাৰণ', kind: 'ৰচনা',
  context: NOTES22,
  sections: [
    { title: 'নিয়ম', questions: [
      mk(22)(1, '', 'ভাৱ সম্প্ৰসাৰণ কাক বোলে? ইয়াক লিখোঁতে কি কি কথালৈ মন ৰাখিব লাগে?')
    ] },
    { title: 'অনুশীলনৰ বাবে (ভাৱ সম্প্ৰসাৰণ কৰা)', questions: [
      'পৰিশ্ৰমেই সৌভাগ্যৰ মূল।',
      'একতাই বল।',
      'বিদ্যা অমূল্য ধন।',
      'চকচক কৰিলেই সোণ নহয়।',
      'অহংকাৰ পতনৰ মূল।',
      'সময় আৰু সোঁত কালৈকো নাৰয়।',
      'যতনেহে ৰতন মিলে।',
      'যেনে কৰ্ম তেনে ফল।',
      'স্বাস্থ্যই সম্পদ।',
      'সৎ সংগত স্বৰ্গ বাস, অসৎ সংগত সৰ্বনাশ।'
    ].map((t, i) => mk(22)(i + 2, String(i + 1), "ভাৱ সম্প্ৰসাৰণ কৰা: '" + t + "'")) }
  ]
};

const CH20 = {"no": 20, "title": "আবেদন আৰু প্ৰতিবেদন লিখন", "kind": "ৰচনা", "context": "Composition practice, not copied from a textbook. Answer in simple Assamese. Application: date, receiver, subject, salutation, body, closing and applicant; use blanks for names, places and dates. Report: headline, place and date, what happened in order, and a short ending; do not invent real people or events, use blanks.", "sections": [{"title": "আবেদন পত্ৰ", "questions": [{"id": "as10c20-1", "no": 1, "label": "1", "text": "অসুস্থতাৰ বাবে তিনিদিনৰ ছুটি বিচাৰি প্ৰধান শিক্ষকলৈ এখন আবেদন পত্ৰ লিখা।"}, {"id": "as10c20-2", "no": 2, "label": "2", "text": "মাচুল ৰেহাই বিচাৰি প্ৰধান শিক্ষকলৈ এখন আবেদন পত্ৰ লিখা।"}, {"id": "as10c20-3", "no": 3, "label": "3", "text": "স্থানান্তৰ প্ৰমাণ পত্ৰ (T.C.) বিচাৰি প্ৰধান শিক্ষকলৈ এখন আবেদন পত্ৰ লিখা।"}, {"id": "as10c20-4", "no": 4, "label": "4", "text": "তোমাৰ অঞ্চলৰ বেয়া ৰাস্তাটো মেৰামতি কৰিবলৈ অনুৰোধ জনাই সংশ্লিষ্ট বিষয়ালৈ এখন আবেদন পত্ৰ লিখা।"}]}, {"title": "প্ৰতিবেদন", "questions": [{"id": "as10c20-5", "no": 5, "label": "5", "text": "তোমাৰ বিদ্যালয়ত উদ্‌যাপন কৰা স্বাধীনতা দিৱসৰ বিষয়ে এখন প্ৰতিবেদন লিখা।"}, {"id": "as10c20-6", "no": 6, "label": "6", "text": "তোমাৰ বিদ্যালয়ত উদ্‌যাপন কৰা বিশ্ব পৰিৱেশ দিৱসৰ বিষয়ে এখন প্ৰতিবেদন লিখা।"}, {"id": "as10c20-7", "no": 7, "label": "7", "text": "তোমাৰ বিদ্যালয়ৰ বাৰ্ষিক ক্ৰীড়া সমাৰোহৰ বিষয়ে বাতৰি কাকতলৈ এখন প্ৰতিবেদন লিখা।"}, {"id": "as10c20-8", "no": 8, "label": "8", "text": "তোমাৰ অঞ্চলত হোৱা বানপানীৰ বিষয়ে এখন প্ৰতিবেদন লিখা।"}]}]};
const CH21 = {"no": 21, "title": "ৰচনা", "kind": "ৰচনা", "context": "Composition practice, not copied from a textbook. Answer in simple Assamese. Essay: a short introduction, 3 or 4 paragraphs with sub-headings, and a conclusion, about 200 to 250 words. Use only facts you are sure of.", "sections": [{"title": "অনুশীলনৰ বাবে", "questions": [{"id": "as10c21-1", "no": 1, "label": "1", "text": "ৰচনা লিখা: 'মোৰ বিদ্যালয়'"}, {"id": "as10c21-2", "no": 2, "label": "2", "text": "ৰচনা লিখা: 'অসমৰ বিহু'"}, {"id": "as10c21-3", "no": 3, "label": "3", "text": "ৰচনা লিখা: 'পৰিৱেশ প্ৰদূষণ'"}, {"id": "as10c21-4", "no": 4, "label": "4", "text": "ৰচনা লিখা: 'বিজ্ঞান: আশীৰ্বাদ নে অভিশাপ'"}, {"id": "as10c21-5", "no": 5, "label": "5", "text": "ৰচনা লিখা: 'ছাত্ৰ জীৱন'"}, {"id": "as10c21-6", "no": 6, "label": "6", "text": "ৰচনা লিখা: 'সময়ৰ মূল্য'"}, {"id": "as10c21-7", "no": 7, "label": "7", "text": "ৰচনা লিখা: 'গছ-গছনিৰ উপকাৰিতা'"}, {"id": "as10c21-8", "no": 8, "label": "8", "text": "ৰচনা লিখা: 'ইণ্টাৰনেট'"}, {"id": "as10c21-9", "no": 9, "label": "9", "text": "ৰচনা লিখা: 'অসমৰ বানপানী'"}, {"id": "as10c21-10", "no": 10, "label": "10", "text": "ৰচনা লিখা: 'তোমাৰ প্ৰিয় কবি'"}]}]};

const OPEN = { 1: CH1, 2: CH2, 3: CH3, 4: CH4, 5: CH5, 6: CH6, 7: CH7, 8: CH8, 9: CH9, 10: CH10, 11: CH11, 12: CH12, 13: CH13, 14: CH14, 15: CH15, 16: CH16, 20: CH20, 21: CH21, 22: CH22 };
module.exports = {
  id: 'c10-assamese',
  both: true,   // same textbook in Assamese and English medium
  subject: 'Assamese',
  class: 10,
  medium: 'Assamese',
  sourceLang: 'Assamese',
  chapters: C.map((title, i) => OPEN[i + 1] || { no: i + 1, title, locked: true, sections: [] }).concat(X.map(([title, kind], i) => OPEN[C.length + i + 1] || { no: C.length + i + 1, title, kind, locked: true, sections: [] }))
};
