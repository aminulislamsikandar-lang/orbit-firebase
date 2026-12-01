// Class 7 Assamese "Apun Path" (Assamese medium). Question ids start with ap7c<chapter>- so they never clash with other courses.
// `sourceLang: 'Assamese'` tells the app that the lesson and the AI answers are in Assamese (translation goes to English / Hinglish / Bengali).
// `context` on a chapter is hidden from students and only sent to the AI. It holds notes in our own words, never the lesson or poem text.
// Only the exercises ক্ৰিয়া-কলাপ of a chapter are added (question numbers are the book's own). Chapters 6-18 are listed by name only (locked: true, no sections) until their exercises are added.
// A question with `parts` shows its items one under another (the first item is in `text`).
module.exports = {
  id: 'c7-assamese-as',
  subject: 'Assamese',
  class: 7,
  medium: 'Assamese',
  sourceLang: 'Assamese',
  chapters: [
    {
      no: 1, title: 'স্বদেশ-প্ৰেম', kind: 'পদ্য (Poem)', author: 'পদ্মধৰ চলিহা',
      words: [
        ['শিলাময়', 'শিলৰ দৰে কঠোৰ, অনুভূতিহীন'],
        ['উচ্ছ্বাস', 'উৎসাহ'],
        ['উথলি', 'ওফন্দি উঠি'],
        ['বিভূতি', 'ধন-সম্পত্তি, ঐশ্বৰ্য্য, বিভৱ'],
        ['কাঠ-চিত', 'কঠিন হৃদয়']
      ],
      context: `Lesson 1 "স্বদেশ-প্ৰেম" (Love for one's own country), a poem by Padmadhar Chaliha (পদ্মধৰ চলিহা, 1895-1969, from Sivasagar; edited 'সাদিনীয়া অসমীয়া' and 'অৰ্ঘ্য'; his poetry books are 'ফুলনি', 'স্বৰাজ-সঙ্গীত', 'গীতি-লহৰী' and 'শৰাই'; love for the country is the main source of his poems). The poem is a free Assamese rendering of the English poem "Patriotism" by Sir Walter Scott. Notes for the AI, written in our own words. Do not recite the poem. Answer in simple Assamese.

Main idea (summary): the poet asks whether there is anyone with a heart so hard that, born on this earth, he has never said in his mind "this is my motherland". He asks whether there is a person who, coming home after travelling in other countries, does not feel his heart glow with love for his own land. Such a stone-hearted person should be marked well, because the singer's joy will not rise to sing his praise. Even if that person has high titles, a famous name in the world, wealth and splendour, he gets no real honour. Selfish, unlucky persons like that get no fame in their lifetime; they die twice over (they live and die forgotten) and the dust of their body mixes with the dust. Because of this, the people of the country will neither respect nor honour him, and no poet will ever write a poem or sing his praise.

Answer keys for the exercise:
- Q1 summary: use the main idea above in 4-6 simple lines.
- Q2 a patriotic poem (স্বদেশ-প্ৰেমমূলক কবিতা) is a poem that expresses love, respect and pride for one's own motherland and tells people to love the country.
- Q3 ক the poet calls the heart of the person who has no love for the motherland stony (শিলাময়). Q3 খ the singer's joy does not surge up to sing the praise of the person who has such a hard heart and no love for his country. Q3 গ selfish, unfortunate people who have no love for their country will mix with the dust and be forgotten, because they never gain fame in their life.
- Q4 explanation (প্ৰসংগ-সংগতি): the last stanza. For such a person nobody will give respect, honour or praise; no poet will write a poem or sing about his qualities. Say it is from "স্বদেশ-প্ৰেম" by Padmadhar Chaliha and explain what the poet means.
- Q5 examples of patriotic poems in Assamese: our own notes only mention that Padmadhar Chaliha's poetry books include patriotic songs; do not invent titles. If you give examples, say they should be checked with the teacher.

Word meanings (from the book): শিলাময় = stone-like, hard, without feeling; উচ্ছ্বাস = enthusiasm; উথলি = overflowing; বিভূতি = wealth, splendour; কাঠ-চিত = hard heart.`,
      sections: [
        { title: 'ক্ৰিয়া-কলাপ', questions: [
          { id: 'ap7c1-1', no: 1, label: '1.', text: 'কবিতাটোৰ সাৰাংশ লিখা।' },
          { id: 'ap7c1-2', no: 2, label: '2.', text: 'স্বদেশ-প্ৰেমমূলক কবিতা বুলিলে কি বুজা?' },
          { id: 'ap7c1-3', no: 3, label: '3.', text: 'প্ৰথমে কোৱা, তাৰ পাছত লিখা :',
            parts: ['ক) কবিয়ে কাৰ হিয়া শিলাময় বুলিছে?', 'খ) কাৰ গুণ গাবলৈ গায়কৰ উচ্ছ্বাস উথলি নুঠে?', 'গ) কোনবোৰ মানুহ ধূলিৰ লগত মিলি যাব আৰু কিয়?'] },
          { id: 'ap7c1-4', no: 4, label: '4.', text: 'প্ৰসংগ-সংগতি দৰ্শাই ব্যাখ্যা কৰা :',
            parts: [`তাৰ বাবে কেৱঁ আৰু নোটোকে চকুলো,\nকেৱঁ তাক নকৰে সন্মান;\nকবিয়ে কবিতা ৰচি নকৰে নকৰে\nকেতিয়াও তাৰ গুণ-গান।`] },
          { id: 'ap7c1-5', no: 5, label: '5.', text: 'অসমীয়া ভাষাত ৰচনা কৰা কেইটামান স্বদেশ-প্ৰেমমূলক কবিতাৰ নাম লিখা।' }
        ] }
      ]
    },
    {
      no: 2, title: `'জোনাকী'ৰ জন্ম-কাহিনী`, kind: 'গদ্য (Prose)',
      context: `Lesson 2 "'জোনাকী'ৰ জন্ম-কাহিনী" (The birth story of 'Jonaki'). Notes for the AI, written in our own words. Do not recite the lesson. Answer in simple Assamese.

Background: Cotton College, the first institution of higher education in Assam, was set up in 1901. Before that, Assamese students had to go to Calcutta for higher studies, living in rented rooms (mess) there. From about 1880 their number grew year by year. They did not only study; they also worried about the language, literature and social condition of the Assamese people, who were under foreign rule. Among the students in Calcutta were Lakshyeswar Sharma, Hemchandra Goswami, Kanaklal Barua, Krishnakumar Barua, Chandrakamal Bezbaruah, Chandrakumar Agarwala, Lakshminath Bezbaruah and Benudhar Rajkhowa. Their messes were first at 30 Musalman Para Lane, and at 50 and 62 Sitaram Ghosh Street; later, as students increased, new messes came up at 67 Mirzapur Street, 107 Armhurst Street, Mirzapur Tank Lane and elsewhere. Padmanath Gohain Baruah (first president of the Assam Sahitya Sabha) and Rajanikanta Bordoloi (the "novel emperor", উপন্যাস সম্ৰাট) also lived in one of these messes.

Each Wednesday and Saturday the students ate together in one of the messes and talked about many things: the good of the country, fun and jokes, and what should be done for Assamese language and society. The students' talk was named "টি পাৰ্টি" (Tea Party) by them; it was held at 67 Mirzapur Street mess.

On 25 August 1888 the students formed the "অসমীয়া ভাষা উন্নতি সাধিনী সভা" (Asomiya Bhasa Unnati Sadhini Sabha), shortened to অ.ভা.উ.সা. সভা. Its first secretary was Sibaram Sarma Bordoloi, an old student in Calcutta. Its main aim was the improvement of the Assamese language. The Sabha had a branch in Calcutta and branches were formed in many places in Assam; the members read essays on language, literature, culture, society, history (বুৰঞ্জী) and so on. Its notable schemes: (ক) in 1891 taking first steps to publish the dictionary prepared by Hemchandra Baruah; (খ) sending a petition to the Registrar of the Calcutta High Court to use the Assamese language in government work; (গ) honouring contemporary writers like Gunabhiram Barua and Hemchandra Barua; (ঘ) trying to build an Assamese library in Calcutta; (ঙ) staging Assamese plays in Calcutta, etc.

According to the Sabha's decision, a magazine ('আলোচনী') named 'জোনাকী' (Jonaki) was published from Calcutta. Chandrakumar Agarwala, a student of Presidency College, took the special initiative; his family had a business office at 10 Armenian Street in Calcutta. He looked after the business and also his college studies. The Sabha had no money, but it was bound by principle to support 'Jonaki'. Hemchandra Goswami and Lakshminath Bezbaruah cooperated with Chandrakumar Agarwala closely; these three are called the 'ত্ৰিমূৰ্তি' (trinity) of the 'Jonaki' age. In 1889 when 'Jonaki' came out, Chandrakumar Agarwala wrote in the foreword: "We have set out to fight against darkness. The aim: the progress of the country, Jonak (moonlight)." The magazine helped the growth of Assamese language and literature; English literature the students studied gave new thoughts to Assamese literature, and 'Jonaki' spread widely in Assam along with Calcutta. The first editor of the magazine 'Jonaki' was Chandrakumar Agarwala. In its first issue: Chandrakumar Agarwala's two poems 'জোনাকী' and 'বনকুঁৱৰী'; Lakshminath Bezbaruah's play 'লিতিকাই'; Ratneswar Mahanta's life of Anandaram Baruah; Kamalakanta Bhattacharyya's essay 'জাতীয় উন্নতি'; also an autobiography and some letters were printed. With 'Jonaki' a new age began in Assamese literature.

Answer keys for the exercise:
- Q1 ক 1901. খ the messes were at 30 Musalman Para Lane, 50 and 62 Sitaram Ghosh Street, and later 67 Mirzapur Street, 107 Armhurst Street, Mirzapur Tank Lane and others. গ Padmanath Gohain Baruah. ঘ in Calcutta, in 1888 (25 August 1888); it was shortened to অ.ভা.উ.সা. সভা. ঙ Sibaram Sarma Bordoloi; the main aim was the improvement of the Assamese language. চ Chandrakumar Agarwala (a student of Presidency College). ছ Hemchandra Goswami, Chandrakumar Agarwala, Lakshminath Bezbaruah. জ he wrote that "we have set out to fight against darkness; the aim is the progress of the country, Jonak". ঝ Chandrakumar Agarwala.
- Q2 "টি পাৰ্টি": the students' mess talks, held on Wednesday and Saturday over a meal, discussing the country, language and fun.
- Q7 teacher-help biographies are not in the lesson; do not invent dates. Give only widely known facts (Hemchandra Goswami and Lakshminath Bezbaruah: Jonaki-age writers; Padmanath Gohain Baruah: first president of the Assam Sahitya Sabha; Rajanikanta Bordoloi: 'উপন্যাস সম্ৰাট') and say the rest should be asked of the teacher.
- Q8 opposites: উচ্চ-নিম্ন, স্বদেশ-বিদেশ, অসীম-সসীম, নতুন-পুৰণি, গ্ৰহণ-বৰ্জন/ত্যাগ, গধুৰ-পাতল, পৰাধীন-স্বাধীন, উচিত-অনুচিত, উন্নতি-অৱনতি.
- Q10 same meaning: প্ৰীতি = ভালপোৱা/স্নেহ; ঘাই = মূল/প্ৰধান; যত্ন = চেষ্টা/আদৰ; দৰ্খাস্ত = আবেদন; আন্ধাৰ = অন্ধকাৰ; প্ৰচুৰ = বহুত/অনেক; সূচনা = আৰম্ভণি.`,
      sections: [
        { title: 'ক্ৰিয়া-কলাপ', questions: [
          { id: 'ap7c2-1', no: 1, label: '1.', text: 'একোটিকৈ বাক্যত উত্তৰ লিখা :',
            parts: ['ক) কটন কলেজ কোন চনত স্থাপন কৰা হৈছিল?', `খ) কলিকতালৈ পঢ়িবলৈ যোৱা ছাত্ৰসকল থকা মেছকেইটা ক'ত ক'ত আছিল?`, 'গ) অসম সাহিত্য সভাৰ প্ৰথম সভাপতি কোন?', `ঘ) 'অসমীয়া ভাষা উন্নতি সাধিনী সভা' ক'ত আৰু কোন চনত অসমীয়া ছাত্ৰসকলে স্থাপন কৰিছিল? ইয়াক চমুকৈ কি নাম দিয়া হৈছিল?`, `ঙ) 'অসমীয়া ভাষা উন্নতি সাধিনী সভা'ৰ প্ৰথমগৰাকী সম্পাদক কোন? এই সভাৰ প্ৰধান উদ্দেশ্য কি আছিল?`, `চ) 'জোনাকী' আলোচনীখন প্ৰকাশৰ ক্ষেত্ৰত কোনে বিশেষ উদ্যোগ গ্ৰহণ কৰিছিল?`, `ছ) 'জোনাকী' যুগৰ ত্ৰিমূৰ্তি কোন কোন?`, `জ) চন্দ্ৰকুমাৰ আগৰৱালাই 'জোনাকী'ৰ আগকথাত কি লিখিছিল?`, `ঝ) 'জোনাকী' আলোচনীৰ প্ৰথম সম্পাদক কোন?`] },
          { id: 'ap7c2-2', no: 2, label: '2.', text: `'টি পাৰ্টি' মানে কি?` },
          { id: 'ap7c2-3', no: 3, label: '3.', text: 'অ.ভা.উ.সা. সভাৰ বিষয়ে চমুকৈ লিখা।' },
          { id: 'ap7c2-4', no: 4, label: '4.', text: 'অ.ভা.উ.সা. সভাৰ উল্লেখযোগ্য আঁচনিসমূহ কি কি?' },
          { id: 'ap7c2-5', no: 5, label: '5.', text: `'জোনাকী' আলোচনীৰ প্ৰথম সংখ্যাত কি কি প্ৰকাশ পাইছিল?` },
          { id: 'ap7c2-6', no: 6, label: '6.', text: 'প্ৰসংগ-সংগতি দৰ্শাই ব্যাখ্যা কৰা :',
            parts: [`ক) "আমি যুঁজিবলৈ ওলাইছোঁ আন্ধাৰৰ বিপক্ষে। উদ্দেশ্য, দেশৰ উন্নতি, জোনাক।"`, `খ) "'জোনাকী' আলোচনীখন প্ৰকাশৰ লগে লগে অসমীয়া সাহিত্যত এটা নতুন যুগৰ সূচনা হৈছিল বুলিব পাৰি।"`] },
          { id: 'ap7c2-7', no: 7, label: '7.', text: 'শিক্ষকৰ সহায়ত জানি লোৱা :',
            parts: ['ক) হেমচন্দ্ৰ গোস্বামী', 'খ) চন্দ্ৰকুমাৰ আগৰৱালা', 'গ) লক্ষ্মীনাথ বেজবৰুৱা', 'ঘ) পদ্মনাথ গোহাঞিবৰুৱা', 'ঙ) ৰজনীকান্ত বৰদলৈ'] },
          { id: 'ap7c2-8', no: 8, label: '8.', text: 'বিপৰীত শব্দ লিখা : (উচ্চ — নিম্ন)',
            parts: ['স্বদেশ', 'অসীম', 'নতুন', 'গ্ৰহণ', 'গধুৰ', 'পৰাধীন', 'উচিত', 'উন্নতি'] },
          { id: 'ap7c2-9', no: 9, label: '9.', text: 'বাক্য ৰচনা কৰা :',
            parts: ['পঢ়া-শুনা', 'ৰং-ধেমালি', 'ভাষা-সাহিত্য', 'কথা-বতৰা', 'চোৰা-চিতা'] },
          { id: 'ap7c2-10', no: 10, label: '10.', text: 'একে অৰ্থ বুজোৱা শব্দ লিখা :',
            parts: ['প্ৰীতি', 'ঘাই', 'যত্ন', 'দৰ্খাস্ত', 'আন্ধাৰ', 'প্ৰচুৰ', 'সূচনা'] }
        ] }
      ]
    },
    {
      no: 3, title: 'আইদেউ সন্দিকৈ', kind: 'গদ্য (Prose)',
      context: `Lesson 3 "আইদেউ সন্দিকৈ" (Aideu Handique, the first heroine of Assamese cinema). Notes for the AI, written in our own words. Do not recite the lesson. Answer in simple Assamese. Only use the points below; if a detail (dates, names of her parents, places) is not given here, say it should be checked in the lesson or with the teacher and do not guess.

Story gist: Jyotiprasad Agarwala wanted to make the first Assamese film "জয়মতী" (about the brave queen Joymoti, who gave her life for her husband and country). The biggest problem was that no girl from a respectable family was ready to act in a film, because in that time film acting was considered forbidden for girls in society; and the money, equipment and technical help were also difficult to get. A friend and well-wisher named Ding Gohain (ডিম্ব গোহাঁই) tried to help by finding a heroine. He thought of Aideu Sandikoi (a girl from a village in Golaghat district who then lived in a tea garden), who looked suitable for the part of Joymoti. Jyotiprasad was pleased with her and sent her a letter and made arrangements. Ding Gohain secretly planned, with Aideu as the centre, how to take her to the film work. Aideu came from her village to the tea garden; her family was against her acting, her father was angry and upset ("থেৰো-গেঁৰো") after hearing Jyotiprasad's request because acting was not accepted for girls and the society would look down on them; Ding Gohain went to persuade the family, and made them understand the nobility of the work, that it would raise the honour of the nation, and that Jyotiprasad was a great man who struggled for the country's freedom, even going to jail ("কাৰাবৰণ") for it. After a hard struggle the film "জয়মতী" was made in 1935 with Aideu as Joymoti. But after acting in it, Aideu's life became difficult: society cast her out, even her own village disliked her, and she suffered a lot. She was a firm woman who gave up her honour in society for the film. Her name will always be remembered with respect. She passed away on 17 December 2002. Aideu Sandikoi was one of the notable great women of Assam; Jyotiprasad's dream of building Assamese cinema was possible because of her.

Answer keys:
- Q1 ক the biggest difficulty: there was no girl willing to act (acting was forbidden for girls in society), so a heroine for Joymoti was hard to find. খ Ding Gohain searched for a girl to play Joymoti and helped Jyotiprasad arrange her coming to act. গ short introduction: the first heroine of Assamese cinema (film "জয়মতী"), from Golaghat district, died on 17 December 2002. ঘ Ding Gohain made a secret plan to bring Aideu to the film work. ঝ the person who did not stay like a Sahib (an Englishman) but worked hard for freedom and went to jail is Jyotiprasad Agarwala; he went to jail because he took part in the freedom struggle against British rule. ঞ the words were said by Ding Gohain to Aideu's father (or the family) / the person persuading her; "ভাও" means acting a role (acting in a film).
- Q2 meanings of phrases: পানীত হাঁহ নচৰা = to be helpless or to be in a difficult situation (like a duck unable to swim); আলাসৰ লাডু = a gift obtained without hard work; আকাশত চাং পতা = to make impossible plans / daydream; ঘাত-প্ৰতিঘাত = conflict, blows and counter-blows; বাধা-বিঘিনি = obstacles; বিধি পথালি দিয়া = fate goes against; কাণ বাগৰা = to be fooled / to pay no attention; বগলী ভকত = a person who pretends to be good but is wicked; দেহে-কেহে খাট = to work with all one's strength; ইহলীলা সম্বৰণ কৰ = to die.
- Q3 one word: একে মাকৰ সন্তান = সহোদৰ; আনৰ ওপৰত নিৰ্ভৰ কৰা লোক = পৰনিৰ্ভৰশীল; যাক পৰিহাৰ কৰিব নোৱাৰি = অপৰিহাৰ্য; আনৰ ভাল দেখিব নোৱৰা লোক = পৰশ্ৰীকাতৰ; যাক নিবাৰণ কৰিব নোৱাৰি = অনিবাৰ্য; আগেয়ে নোহোৱা ঘটনা = অভূতপূৰ্ব.
- Q4 opposites: নিৰ্মাণ-ধ্বংস; সন্ধি-বিগ্ৰহ; গৌৰৱ-অগৌৰৱ; গৰ্ব-বিনয়; গ্ৰহণ-বৰ্জন; বিপদ-সম্পদ; শান্তি-অশান্তি; বাস্তৱ-কাল্পনিক; সপোন-বাস্তৱ.
- Q5 split suffixes (প্ৰত্যয়): পানীদিহিঙীয়া = পানীদিহিং + ঈয়া; সম্বন্ধীয়া = সম্বন্ধ + ঈয়া; এঘৰীয়া = এঘৰ + ঈয়া; গাঁৱলীয়া = গাঁও + লীয়া; সামাজিক = সমাজ + ইক; বুধিয়ক = বুদ্ধি + অক; অসমীয়া = অসম + ঈয়া; ভাৰবীয়া = ভাৰ + ৱীয়া; ৰণুৱা = ৰণ + উৱা.
- Q6 explain: Joymoti was a brave woman; the film made through Aideu opened a new era in the cultural world of Assam: Assamese cinema began, and the first step of Assamese film-making was taken despite many obstacles.
- Q7 reasons for ণ/ষ (use the book's rules): ক্ষণ = ক + ষ + ণ (ন becomes ণ right after ষ); নিৰ্মাণ = ৰ, then ম and a vowel, then ণ (ন becomes ণ after ৰ even with a vowel or প-class letter between); চেষ্টা = স becomes ষ when joined with ট; গ্ৰহণ = ৰ, then অ and হ, then ণ; নিষিদ্ধ = prefix নি (ends in the vowel ই) + সিদ্ধ, so স becomes ষ; ৰণুৱা = ৰ then ণ; পূৰ্ণ = ৰ then ণ; স্মৰণ = ৰ, then অ, then ণ.`,
      sections: [
        { title: 'ক্ৰিয়া-কলাপ', questions: [
          { id: 'ap7c3-1', no: 1, label: '1.', text: 'উত্তৰ লিখা :',
            parts: [`ক) জ্যোতিপ্ৰসাদ আগৰৱালাই 'জয়মতী' বোলছবি নিৰ্মাণ কৰিবলৈ ওলাই কোনটো ডাঙৰ অসুবিধাৰ সন্মুখীন হৈছিল বুজাই লিখা।`, 'খ) ডিম্ব গোহাঁয়ে জ্যোতিপ্ৰসাদ আগৰৱালাক সহায় কৰাৰ উদ্দেশ্যে কি কৰিছিল?', 'গ) আইদেউ সন্দিকৈৰ এটি চমু পৰিচয় দিয়া।', 'ঘ) ডিম্ব গোহাঁয়ে আইদেউক কেন্দ্ৰ কৰি কি গোপন বুদ্ধি সাজিছিল?', 'ঙ) আইদেউ সন্দিকৈয়ে কিদৰে নিজ গাঁৱৰ পৰা আহি চাহ বাগিচা পাইছিল?', 'চ) ডিম্ব গোহাঁয়ে আইদেউ সন্দিকৈক বুজনি দিবলৈ গৈ কোনখিনি কথা কৈছিল?', 'ছ) আইদেউ সন্দিকৈৰ দেউতাকে জ্যোতিপ্ৰসাদ আগৰৱালাৰ কথা শুনি কিয় থেৰো-গেঁৰো কৰিছিল?', `জ) "'জয়মতী'ৰূপী ছোৱালীজনীৰ অৱস্থা পানীত হাঁহ নচৰাৰ দৰে হ'ল।"—কথাষাৰ বুজাই লিখা।`, `ঝ) "চাহাবৰ দৰে নাথাকি দেশ স্বাধীন কৰিবলৈ তেখেতে দেহে-কেহে খাটি কাৰাবৰণো কৰিছে।"—ইয়াত চাহাবৰ দৰে নথকা ব্যক্তিজন কোন? তেওঁ কিয় কাৰাবৰণ খাটিবলগীয়া হৈছিল?`, `ঞ) "জাতিৰ গৌৰৱ বঢ়াবলৈ তই ভাও এটা কৰিব নোৱাৰিবি জানো?"—কথাষাৰ কোনে কাক কৈছিল? ইয়াত কিহৰ ভাও লোৱাৰ কথা কোৱা হৈছে?`] },
          { id: 'ap7c3-2', no: 2, label: '2.', text: 'বাক্য ৰচনা কৰা :',
            parts: ['পানীত হাঁহ নচৰা', 'আলাসৰ লাডু', 'আকাশত চাং পতা', 'বিধি পথালি দিয়া', 'কাণ বাগৰা', 'ঘাত-প্ৰতিঘাত', 'বাধা-বিঘিনি', 'বগলী ভকত', 'দেহে-কেহে খাট', 'ইহলীলা সম্বৰণ কৰ্'] },
          { id: 'ap7c3-3', no: 3, label: '3.', text: 'এটা শব্দত প্ৰকাশ কৰা :',
            parts: ['একে মাকৰ সন্তান', 'আনৰ ওপৰত নিৰ্ভৰ কৰা লোক', 'যাক পৰিহাৰ কৰিব নোৱাৰি', 'আনৰ ভাল দেখিব নোৱৰা লোক', 'যাক নিবাৰণ কৰিব নোৱাৰি', 'আগেয়ে নোহোৱা ঘটনা'] },
          { id: 'ap7c3-4', no: 4, label: '4.', text: 'বিপৰীত অৰ্থবোধক শব্দ লিখা :',
            parts: ['নিৰ্মাণ', 'সন্ধি', 'গৌৰৱ', 'গৰ্ব', 'গ্ৰহণ', 'বিপদ', 'শান্তি', 'বাস্তৱ', 'সপোন'] },
          { id: 'ap7c3-5', no: 5, label: '5.', text: 'প্ৰত্যয় ভাঙি দেখুওৱা :',
            parts: ['পানীদিহিঙীয়া', 'সম্বন্ধীয়া', 'এঘৰীয়া', 'গাঁৱলীয়া', 'গঞা', 'সামাজিক', 'বুধিয়ক', 'অসমীয়া', 'ভাৰবীয়া', 'ৰণুৱা'] },
          { id: 'ap7c3-6', no: 6, label: '6.', text: `ব্যাখ্যা কৰা : 'জয়মতী'ৰ যোগেদি অসমৰ সাংস্কৃতিক জগতত এটা নতুন যুগৰ সূচনা হ'ল।` }
        ] },
        { title: `ণত্ব-ষত্ব বিধি (কি কাৰণে 'ণ' বা 'ষ' হৈছে)`,
          rules: { kind: 'grammar', topic: `ণত্ব বিধি (when ন becomes ণ: right after ঋ, ৰ, ষ; when joined with a ট-class letter ট ঠ ড ঢ; and after ঋ, ৰ, ষ even when letters like a vowel, a প-class letter, য়, ৱ or হ come between) and ষত্ব বিধি (when স becomes ষ: joined with ট or ঠ; after a prefix or word ending in a vowel other than অ and আ; right after ঋ, ৰ and ক)` },
          questions: [
            { id: 'ap7c3-7', no: 7, label: '7.', text: `কি কাৰণে 'ণ' বা 'ষ' হৈছে লিখা :`,
              parts: ['ক্ষণ', 'নিৰ্মাণ', 'চেষ্টা', 'গ্ৰহণ', 'নিষিদ্ধ', 'ৰণুৱা', 'পূৰ্ণ', 'স্মৰণ'] }
          ] },
        { title: 'অতিৰিক্ত ক্ৰিয়া (শিক্ষকৰ সৈতে শ্ৰেণীত আলোচনা)', questions: [
          { id: 'ap7c3-8', no: 8, label: '8.', text: 'আইদেউ সন্দিকৈ মহীয়সী অসমীয়া নাৰীৰ অন্যতম প্ৰতিভূ।' }
        ] }
      ]
    },
    {
      no: 4, title: 'মেধি তীৰ্থলৈ যায়', kind: 'পদ্য (Poem)', author: 'দণ্ডিনাথ কলিতা',
      context: `Lesson 4 "মেধি তীৰ্থলৈ যায়" (Medhi goes on a pilgrimage), a humorous poem by Dandinath Kalita (দণ্ডিনাথ কলিতা, 1890-1955). His first novel is 'ফুল'; other novels include 'সাধনা', 'আবিষ্কাৰ', 'গণবিপ্লৱ', 'হত্যাকাৰী কোন', 'অদৃষ্টৰ পৰিচয়'; 'ৰহঘৰা' and 'ৰগৰ' are his books of funny poems; his plays include 'অগ্নিপৰীক্ষা', 'কীচক বধ', 'সতীৰ তেজ'; his comic plays include 'মুক্তিৰ অভিযান', 'পোহনীয়া কুকুৰ', 'নগৰত বিহুতলী'. Notes for the AI, written in our own words. Do not recite the poem. Answer in simple Assamese.

Story of the poem (own words): Medhi lives at Kaliabar and is well known and respected in his village; even though he is one-eyed, he gets a share of honour among everybody. Wanting to earn merit (পুণ্য), he sets off today on a pilgrimage (তীৰ্থ). He keeps his accounts in his head, takes some money and a cloth bundle, and the whole village rushes out to watch him go. At the ticket office he finds the ship ready and the office crowded, and no way to buy a ticket; when the babu asks where he is going and he says "on a pilgrimage", the babu scolds him: no ticket then. Somehow Medhi gets on the ship, and when it moves off the trees on the bank seem to run backwards; it is not strange that he clings tightly to the ship's pole. While he is chewing betel nut the ship tilts, then gets stuck in the sand and does not move: a disaster. The ship stays there for three days and Medhi cannot get down. The ship is full of people of other communities, so Medhi, strict about his caste, cannot eat; how will he eat? With only an empty, trembling body Medhi goes on his pilgrimage. The poem gently makes fun of a man who is very fussy and fearful about caste and food and is not ready for the troubles of a journey.

Answer keys:
- Q1 ক Kaliabar. খ his name and fame (সুখ্যাতি) in his village. গ some money and a cloth bundle (টেমা). ঘ the trees on the river bank seemed to run backwards as the ship moved. ঙ the ship was crowded with people of other communities and was stuck for three days, and Medhi, who was strict about caste (জাত), could not eat anything.
- Q2 own words: retell the story above in 6-8 simple lines.
- Q3 reason for ণ: the rule is that ন becomes ণ right after ঋ, ৰ or ষ, even if a vowel, a প-class letter, য়, ৱ or হ comes between. ভাষণ (ষ then অ then ণ), ঋণ (ঋ then ণ), তৃণ (ঋ then ণ), কৃপণ (ঋ, প, অ, then ণ), কাৰণ (ৰ, আ... then ণ), নাৰায়ণ (ৰ, আ, য়, অ, then ণ), গ্ৰহণ (ৰ, অ, হ, then ণ), বৰ্ণ (ৰ then ণ). পুণ্য is a Sanskrit-origin word: say its ণ comes from its Sanskrit spelling and advise the student to ask the teacher.
- Q4 ক even an elephant can slip and even a good man's boat can sink: nobody is free from mistakes or bad luck; a wise person too can fail. খ too much show of devotion is a sign of a cheat: a person who acts over-devoted often hides a bad purpose.
- Q5 ক with context: it is from the poem "মেধি তীৰ্থলৈ যায়" by Dandinath Kalita; the funny picture of Medhi clinging to the pole while the trees seem to run back. খ with context: the same poem; the ship is full of people of other communities, so Medhi cannot eat, and he goes to the pilgrimage with an empty, shaking body; a gentle joke on caste-fussiness.
- Q6 phrases: the exact meanings are not in our notes. Give a careful simple meaning if you are sure, otherwise say these should be asked of the teacher.`,
      sections: [
        { title: 'ক্ৰিয়া-কলাপ', questions: [
          { id: 'ap7c4-1', no: 1, label: '1.', text: 'উত্তৰ লিখা :',
            parts: ['ক) মেধিৰ ঘৰ ক\'ত?', 'খ) মেধিৰ সুখ্যাতি কিহত?', 'গ) তীৰ্থলৈ যাওঁতে মেধিয়ে লগত কি নিছিল?', 'ঘ) জাহাজত উঠি মেধিয়ে কি অদ্ভুত দেখিছিল?', 'ঙ) মেধিয়ে কিয় একো খাব পৰা নাছিল?'] },
          { id: 'ap7c4-2', no: 2, label: '2.', text: `'মেধি তীৰ্থলৈ যায়' পদ্যটিত প্ৰকাশ পোৱা কথাখিনি তোমাৰ নিজৰ ভাষাত লিখা।` },
          { id: 'ap7c4-4', no: 4, label: '4.', text: 'ভাব বহলাই লিখা :',
            parts: ['ক) হস্তীৰো পিছলে পাৰ সজ্জনৰো বুৰে নাও।', 'খ) অতি ভক্তি চোৰৰ লক্ষণ।'] },
          { id: 'ap7c4-5', no: 5, label: '5.', text: 'প্ৰসংগ-সংগতি দৰ্শাই ব্যাখ্যা কৰা :',
            parts: [`ক) পাৰৰ গছবোৰ উভতি লবিলে, এনে অদভুত নাই,\nলগুণডালত খামুচি ধৰি মেধি তীৰ্থলৈ যায়।`, `খ) বঙালে-কঙালে আছে ভৰি মেধিয়ে কেনেকৈ খায়?\nকলপ্‌কলপ্‌কৈ শুধ শৰীৰে মেধি তীৰ্থলৈ যায়।`] }
        ] },
        { title: `ণত্ব বিধি (কি কাৰণে 'ণ' হৈছে)`,
          rules: { kind: 'grammar', topic: `ণত্ব বিধি (when ন becomes ণ: right after ঋ, ৰ, ষ; when joined with a ট-class letter ট ঠ ড ঢ; and after ঋ, ৰ, ষ even when letters like a vowel, a প-class letter, য়, ৱ or হ come between)` },
          questions: [
            { id: 'ap7c4-3', no: 3, label: '3.', text: `তলৰ শব্দকেইটাত কি কাৰণে 'ণ' হৈছে লিখা :`,
              parts: ['পুণ্য', 'ভাষণ', 'ঋণ', 'তৃণ', 'কৃপণ', 'কাৰণ', 'নাৰায়ণ', 'গ্ৰহণ', 'বৰ্ণ'] }
          ] },
        { title: 'অতিৰিক্ত ক্ৰিয়া (শিক্ষকক সুধি জানি লোৱা)', questions: [
          { id: 'ap7c4-6', no: 6, label: '6.', text: `পদ্যটিত ব্যৱহৃত 'কানীয়া মেল', 'ধুতি গা', 'ঘোঁৱাৰ ছুটি', 'তামোল খোৱাৰ বেলি'—এই বাক্যাংশবোৰৰ অৰ্থ শিক্ষকক সুধি জানি লোৱা।` }
        ] }
      ]
    },
    {
      no: 5, title: 'অসমীয়া বাৰেৰহণীয়া গীত-মাত', kind: 'গদ্য (Prose)',
      context: `Lesson 5 "অসমীয়া বাৰেৰহণীয়া গীত-মাত" (Assamese many-coloured songs and sayings, i.e. Assamese folk songs). Notes for the AI, written in our own words. Do not recite the lesson. Answer in simple Assamese.

Gist: when a person (or any animal) feels joy, they show it through body movements and sounds; man, being advanced, also uses sweet sounds, imitation and drama; songs and music are today's forms. Great human civilisations grew along big rivers in thousands of years (e.g. the Nile valley, the Hwang Ho river-bank civilisation, the Ganga-basin civilisation). Assamese is our mother tongue; we hear lullabies from our mother from birth and express our feelings in it. Since very old times songs and sayings (গীত-মাত) have been in Assamese society; they carry the picture of our laughing and crying, joy and sorrow, prayer and worship, social customs and traditions, moral teachings, etc. Scholars have divided these songs into groups, such as religious ritual songs, social ritual songs, story songs (কাহিনী গীত / মালিতা), lullaby songs (নিচুকনি গীত) and the songs of children's play (ল'ৰা-ধেমালিৰ গীত). All of these are together called folk songs (লোকগীত).

- Religious/spiritual songs: songs sung with dotara or toka in religious functions; ai-nam sung by women with devotion; holi songs at Doul; Sadashiva songs at Shivaratri; the Lakhimi songs in the agricultural society are also spiritual.
- Social festival songs: Bihu songs, marriage songs (বিয়া-নাম), mahkheda (মহখেদা) songs, songs of bamboo worship (বাঁশপূজা), Kati worship, etc. Though some have spiritual feeling, most are based on worldly life. Without Bihu songs at Bohag Bihu, no Assamese is happy; without bio-nam at a wedding the function feels empty. Mahkheda songs are sung in some villages of Assam; people believe if mahkheda songs are not sung at the right time, there will be trouble from buffaloes (trouble from buffaloes, মহৰ উপদ্ৰৱ).
- Songs also show sorrow hidden in the heart: the weak and poor people's hard livelihood; in Goalporiya folk songs, the 'মাহুত' (elephant mahout), 'মইয়াল' (buffalo keeper) and 'বাইয়াল' (boatman) express their sad hard lives. Goalporiya folk songs are based on the sorrows of such working people.
- মালিতা/কাহিনী গীত: story songs made from old events or legends; it is a priceless asset of Assamese literature. There are two kinds: বুৰঞ্জীমূলক মালিতা (based on history, বুৰঞ্জী) and কিংবদন্তিমূলক মালিতা (based on legends/folk beliefs). Examples of historical ones: মণিৰাম দেৱানৰ গীত, জয়মতী কুঁৱৰীৰ গীত, কমলা কুঁৱৰীৰ গীত, ফুলকোঁৱৰ-বৰফুকনৰ গীত; examples of legend-based ones: মণিকোঁৱৰৰ গীত etc.
- নিচুকনি গীত/ওমলা গীত / ল'ৰা-ধেমালিৰ গীত / ধাইনাম are for small children. Children's poems are full of imagination and pictures (flowers, birds, butterflies). Grandmother tells tales and lullabies.
- Different tribes of Assam have their own languages and songs, which have also influenced Assamese folk songs. These are our wealth, and every Assamese should protect them well.

Answer keys:
- Q1 ক express it through bodily movements and sounds. খ the Nile civilisation (also Hwang-ho, Ganga-valley). গ an identity of laughter and tears, joy and sorrow, prayer, social customs, moral advice. ঘ Bihu songs, bio-nam, mahkheda songs, holi songs, lullabies, story songs (মালিতা), ai-nam... ঙ religious (spiritual) songs. চ মালিতা. ছ historical story songs (বুৰঞ্জীমূলক মালিতা) are songs made from historical stories.
- Q2 ক legend-based songs; examples: মণিকোঁৱৰৰ গীত (and Joymoti kuwari's song is generally considered historical). খ folk songs = songs and sayings in common society; kinds: spiritual songs, social ritual songs, story songs, lullabies, children's play songs. গ in village areas of Assam; people believe there will be trouble from buffaloes. ঘ the sorrows of mahouts, buffalo keepers and boatmen.
- Q4 sentences with: সুৰদী সুৰ, উকা উকা, মন চুই যোৱা, শোচনীয় অৱস্থা.`,
      sections: [
        { title: 'ক্ৰিয়া-কলাপ', questions: [
          { id: 'ap7c5-1', no: 1, label: '1.', text: 'একোটিকৈ বাক্যত উত্তৰ লিখা :',
            parts: ['ক) মনত ৰং বা আনন্দ লাগিলে মানুহ বা আন প্ৰাণীয়ে কি কৰে?', 'খ) নদীৰ পাৰত গঢ়ি উঠা এটা মানৱ সভ্যতাৰ নাম লিখা।', 'গ) লোকগীত-মাতবোৰে জাতি এটাৰ কি কি দিশৰ পৰিচয় বহন কৰে?', 'ঘ) কেইবিধমান অসমীয়া লোকগীত-মাতৰ নাম উল্লেখ কৰা।', 'ঙ) দোতাৰা আৰু টোকাৰী কেনে ধৰণৰ গীতত সংগত কৰা হয়?', 'চ) কাহিনী গীতবোৰ আন কি নামেৰে জনা যায়?', 'ছ) বুৰঞ্জীমূলক মালিতা কাক বোলে?'] },
          { id: 'ap7c5-2', no: 2, label: '2.', text: 'চমুকৈ উত্তৰ লিখা :',
            parts: ['ক) কিংবদন্তিমূলক মালিতা কাক বোলে? দুটা কিংবদন্তিমূলক মালিতাৰ উদাহৰণ দিয়া।', 'খ) লোকগীত বুলিলে কি বুজা? লোকগীতৰ কেইটামান ভাগ লিখা।', 'গ) মহখেদা-গীত ক\'ত গোৱা হয়? এইবিধ গীত সময়ত নাগালে লোকবিশ্বাস মতে কি হয়?', 'ঘ) কি বিষয়বস্তুক অৱলম্বন কৰি গোৱালপৰীয়া লোকগীত ৰচিত হৈছে?'] },
          { id: 'ap7c5-3', no: 3, label: '3.', text: 'চমুটোকা লিখা :',
            parts: ['ক) মালিতা', 'খ) বিয়া নাম (গীত)', 'গ) নিচুকনি গীত', 'ঘ) নদী সভ্যতা'] },
          { id: 'ap7c5-4', no: 4, label: '4.', text: 'বাক্য ৰচনা কৰা :',
            parts: ['সুৰদী সুৰ', 'উকা উকা', 'মন চুই যোৱা', 'শোচনীয় অৱস্থা'] }
        ] }
      ]
    },
    { no: 6, title: 'উইলিয়াম শ্যেইক্‌ছপীয়েৰ', locked: true, sections: [] },
    { no: 7, title: 'বগৰী গছৰ সপোন', kind: 'গল্প (Story)', locked: true, sections: [] },
    { no: 8, title: 'অহংকাৰ', kind: 'পদ্য (Poem)', locked: true, sections: [] },
    { no: 9, title: 'ওজাপালি', locked: true, sections: [] },
    { no: 10, title: `অনুৰাগ আৰু চাৰমেন ক্ৰ'ৰ মানুহবোৰ`, locked: true, sections: [] },
    { no: 11, title: 'সুখ', kind: 'পদ্য (Poem)', locked: true, sections: [] },
    { no: 12, title: 'জোনবিল-মেলা', locked: true, sections: [] },
    { no: 13, title: 'অৰ্জুন-ভঞ্জন', locked: true, sections: [] },
    { no: 14, title: 'সীতানাথ ব্ৰহ্মচৌধুৰী', locked: true, sections: [] },
    { no: 15, title: 'কাগজ-কলমৰ ৰণ', kind: 'নাটিকা (Playlet)', locked: true, sections: [] },
    { no: 16, title: 'অসমৰ সংস্কৃতিৰ বিশিষ্ট অংগ ঢোল', locked: true, sections: [] },
    { no: 17, title: 'চৰাইৰ জগত', locked: true, sections: [] },
    { no: 18, title: 'শ্ৰীশঙ্কৰদেৱ', locked: true, sections: [] }
  ]
};
