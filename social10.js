// Class 10 Social Science, SEBA, Assamese medium. Question ids start with s10c<chapter>- so they never clash with other courses.
// `context` on a chapter is hidden from students and only sent to the AI (chapter notes and model answers, in Assamese).
// Chapter 1 = History: Partition of Bengal and Swadeshi Movement (textbook exercise, pages 20-21).
// Chapter numbers run across the books: 1-5 History, 6-9 Geography, 10 onward Political Science.
// Chapter 10 = Political Science chapter 1: Indian Democracy (textbook exercise). VERIFY: Short Q7 handwritten answer in the photo was unclear; used Government of India Act 1935 (with earlier acts).
// Chapters with `locked: true` are titles only (from the contents pages).
// Chapters 2-5 (History), 8 (Geography, World) and 9 (Geography, Assam) were added from scanned textbook pages on Google Drive; exercise questions are the textbook ones. Chapter 7 (Environment) was added from an online copy of the textbook exercise (the pages were not available); see its VERIFY notes.
// Chapter 5 very short answers 22, 25 and 30 and chapter 9 table numbers need teacher checking (see the VERIFY lines in each chapter context).
// Chapter 6 = Geography chapter 1. Its questions are our own practice questions (not the textbook exercise); notes are in our own words from pages 1-15.
// Chapter 1 was checked against photos of textbook pages 1-21. Questions that were reworded or replaced got new ids, so saved answers never move to a different question.
// VERIFY with a teacher: the textbook names Rash Behari "Bose" for the 11 March 1906 meeting and gives 1864 as Sister Nivedita's birth year (usual references: Rash Behari Ghosh, 1867).
//  - Very short Q8: reunification announced 12 Dec 1911 (Delhi Durbar), came into effect in 1912.
const Q = (id, no, text, extra = {}) => ({ id, no, text, ...extra });
const sec = (title, video, qs) => ({ title, questions: qs.map(q => ({ video, ...q })) });

module.exports = {
  id: 'c10-social',
  subject: 'Social Science',
  class: 10,
  medium: 'Assamese',
  sourceLang: 'Assamese',   // answers are Assamese: the translate menu offers English / Hinglish / Bengali
  chapters: [
    {
      no: 1, title: 'বংগ বিভাজন আৰু স্বদেশী আন্দোলন (Partition of Bengal and Swadeshi Movement)', kind: 'ইতিহাস (History)',
      context: `Chapter notes (SEBA Class 10 Social Science, History, Chapter 1: Partition of Bengal and Swadeshi Movement; exercise on textbook pages 20-21). Write every answer in simple Assamese (Assamese script), exam-friendly: 1 mark = one line, 2 to 3 marks = 3 to 5 lines, 4 to 5 marks = short structured points. Do not add facts that are not listed here.
Key facts (our own notes from textbook pages 1-21):
Background: Regulating Act 1773 made the Governor of Fort William the Governor General. Treaty of Allahabad 1765 gave the Company power over Bengal, Bihar and Orissa. Assam became a province under a Chief Commissioner on 7 February 1874 (first: Colonel R. H. Keatinge). In 1903 Andrew Fraser, Lieutenant Governor of Bengal, prepared a partition plan, building on an earlier suggestion of William E. Ward; Herbert Risley's proposal was made public in December 1903.
Partition: Lord Curzon (Viceroy 1899-1905) sent the proposal to London on 2 February 1905; Secretary of State John Brodrick approved it on 9 June; it was published on 19 July and took effect on 16 October 1905. Eastern Bengal and Assam (capital Dhaka; Dhaka, Chittagong and Rajshahi divisions, 15 districts, joined with Assam; about 3.1 crore people, Muslim majority) and Bengal (capital Calcutta, with Bihar, Orissa and Chota Nagpur; about 5.4 crore). Official reason: too large to govern. Real aim: break united Bengali nationalism, make Bengali Hindus a minority in both provinces and divide Hindus and Muslims.
Protest: meetings at Khulna (14 July 1905) and Dinajpur (20 July, boycott resolution); Ripon College students left classes (18 July). On 7 August 1905 the Calcutta Town Hall meeting, chaired by Maharaja Manindra Chandra Nandi, passed the boycott resolution. 16 October: national day of mourning, no cooking (proposal of Ramendra Sundar Trivedi), Rakhi Bandhan at Rabindranath Tagore's call, hartal, Ananda Mohan Bose laid the foundation of Federation Hall, Vande Mataram sung. Boycott grew to government schools, courts and administration. The name Swadeshi comes from rejecting foreign goods and adopting goods made in one's own country.
National literature: newspapers Bengalee, Sanjivani, Hitabadi, Yugantar (Bhupendranath Datta), Sandhya, The Dawn, Suprabhat, Bande Mataram; Tagore's songs including Amar Sonar Bangla; songs of Rajanikanta Sen, Mukunda Das, D. L. Roy; Abanindranath Tagore's Bangiya Kala Sansad (1907) and painting Banga Mata, which Sister Nivedita presented as Bharat Mata.
National education: Carlyle circular (10 October 1905) warned students; Anti-Circular Society (4 November 1905); Satish Chandra Mukherjee's The Dawn and Dawn Society; National Council of Education formed on 11 March 1906; Bengal National College (15 August 1906), principal Aurobindo Ghose; 62 secondary and about 3,000 primary national schools; Bengal Technical Institute with Taraknath Palit's help, later Jadavpur University.
Women: Sarala Devi Chaudhurani (Birashtami, physical training, journal Bharati, Lakshmi Bhandar); Sister Nivedita (born in Ireland) encouraged self-reliance among women and youth.
Industry: spinning mills, handloom, oil, soap, sugar, match and biscuit works, swadeshi bank and insurance; Indian Stores (1905), United Bengal Stores (1906); Bangalakshmi Cotton Mill (Nilratan Sarkar, 1906); Bengal Chemicals (Acharya Prafulla Chandra Ray); Tata iron works (1907); first Indian Industrial Conference at Varanasi (December 1905, R. C. Dutt). Imports fell.
Muslim League: Curzon toured East Bengal in February 1904 and won over Nawab Salimullah (cheap loan of 14 lakh rupees). Shimla deputation led by Aga Khan met Lord Minto on 1 October 1906. All India Muslim League founded at Dhaka on 30 December 1906 (meeting chaired by Nawab Viqar-ul-Mulk). Aims: loyalty to British rule, protect Muslim political rights and interests, end fear and ill-feeling and build unity. Separate electorate through the Morley-Minto Reforms 1909; office moved to Lucknow in 1910; weaker for some years after 1911.
Congress: Madras session 1903 (Lalmohan Ghosh) opposed the plan; Lala Lajpat Rai and Gopal Krishna Gokhale pleaded in London; Lal-Bal-Pal = Lajpat Rai, Bal Gangadhar Tilak, Bipin Chandra Pal; Swaraj resolution at the Calcutta session 1906 (Dadabhai Naoroji); split at Surat in 1907.
Government counter-measures: offered titles, medals and high posts to moderate leaders to win support (Bipin Chandra Pal called for giving them up); Carlyle circular against students; bans on meetings and slogans; Seditious Meetings Act (1907), Newspapers (Incitement to Offences) Act (1908), Indian Press Act (1910); arrests and deportations.
Contributions: taught people the strength of mass movement; changed Congress from petitions to mass struggle; pushed swadeshi economy and industry; led to the demand for Swaraj; drew women into the movement; began armed revolutionary activity; its success encouraged the later Gandhian struggle.
Annulment: announced at the Delhi coronation durbar on 12 December 1911: Bengal reunited, capital moved from Calcutta to Delhi, Assam again under a Chief Commissioner (1912) with its capital back at Shillong.
Model answers (Assamese):
Very short 1: বঙ্গ বিভাজন ভাইচৰয় লৰ্ড কাৰ্জনৰ শাসনকালত সংঘটিত হৈছিল।
Very short 2: ১৯০৫ খ্ৰীষ্টাব্দৰ ১৬ অক্টোবৰ তাৰিখে বঙ্গ বিভাজন কাৰ্যকৰী হৈছিল।
Very short 3: ১৯০৫ খ্ৰীষ্টাব্দৰ ৭ আগষ্ট তাৰিখে কলিকতাৰ টাউন হলত অনুষ্ঠিত সভাত বিদেশী পণ্য বৰ্জনৰ প্ৰস্তাৱ গ্ৰহণ কৰা হৈছিল।
Very short 4: স্বদেশী আন্দোলনৰ সময়ত 'যুগান্তৰ' কাকতখন ভূপেন্দ্ৰনাথ দত্তই সম্পাদনা কৰিছিল।
Very short 5: ১৯০৬ খ্ৰীষ্টাব্দৰ ১১ মাৰ্চ তাৰিখে জাতীয় শিক্ষা পৰিষদ গঠন কৰা হৈছিল।
Very short 6: আচাৰ্য প্ৰফুল্লচন্দ্ৰ ৰায় 'বেংগল কেমিকেল' প্ৰতিষ্ঠাৰ প্ৰধান উদ্যোক্তা আছিল।
Very short 7: দাদাভাই নৌৰজীৰ পৌৰোহিত্যত ১৯০৬ খ্ৰীষ্টাব্দৰ কলিকতা অধিবেশনত 'স্বৰাজ'ৰ প্ৰস্তাৱ গ্ৰহণ কৰা হৈছিল।
Very short 8: ১৯১১ খ্ৰীষ্টাব্দত বঙ্গ বিভাজন ৰদ কৰি বঙ্গদেশৰ একত্ৰীকৰণ কৰা হৈছিল।
Short 1: বঙ্গ বিভাজনৰ ফলত সৃষ্টি হোৱা 'পূৰ্ববংগ আৰু অসম' প্ৰদেশৰ লগত বঙ্গদেশৰ ঢাকা, চট্টগ্ৰাম আৰু ৰাজশাহী — এই তিনিটা প্ৰধান অংশ (বিভাগ) সংযুক্ত হৈছিল। ঢাকা আছিল নতুন প্ৰদেশৰ ৰাজধানী।
Short 2: বঙ্গ বিভাজনৰ প্ৰকাশ্য কাৰণ আছিল প্ৰশাসনিক সুবিধা, কাৰণ বংগ প্ৰদেশ অতি ডাঙৰ আছিল। কিন্তু ইয়াৰ অন্তৰ্নিহিত উদ্দেশ্য আছিল— (১) বংগদেশত গঢ় লৈ উঠা জাতীয়তাবাদী আন্দোলনক দুৰ্বল কৰা, (২) পূৱ বংগৰ মুছলমান আৰু পশ্চিম বংগৰ হিন্দুৰ মাজত বিভেদ সৃষ্টি কৰা, আৰু (৩) 'বিভাজন কৰা আৰু শাসন কৰা' নীতি প্ৰয়োগ কৰা।
Short 3: বঙ্গ বিভাজনৰ বিৰোধত বিদেশী (ব্ৰিটিছ) পণ্য বৰ্জন কৰি 'স্বদেশ'ত (নিজ দেশত) প্ৰস্তুত সামগ্ৰী ব্যৱহাৰৰ ওপৰত গুৰুত্ব দিয়া হৈছিল। 'স্ব' মানে নিজ আৰু 'দেশ' মানে দেশ। সেয়ে আন্দোলনটোৰ নাম 'স্বদেশী আন্দোলন' হৈছিল।
Short 4 (contribution to national education): (১) কাৰ্লাইল জাননীৰ বিৰোধিতা কৰি ছাত্ৰসকলে এণ্টি-চাৰ্কুলাৰ ছচাইটী গঠন কৰিছিল। (২) সতীশচন্দ্ৰ মুখোপাধ্যায়ৰ 'ডন ছচাইটী'য়ে ছাত্ৰৰ মাজত দেশপ্ৰেম জগাইছিল। (৩) ১৯০৬ চনত জাতীয় শিক্ষা পৰিষদ আৰু বংগ জাতীয় মহাবিদ্যালয় স্থাপন হয়; অধ্যক্ষ আছিল অৰবিন্দ ঘোষ। (৪) ৬২খন মাধ্যমিক আৰু প্ৰায় ৩,০০০ প্ৰাথমিক জাতীয় বিদ্যালয় গঢ়ি উঠে। (৫) বেংগল টেকনিকেল ইনষ্টিটিউট পিছলৈ যাদৱপুৰ বিশ্ববিদ্যালয় হয়।
Short 5: (১) বিদেশী পণ্য বৰ্জনৰ ফলত দেশীয় সামগ্ৰীৰ চাহিদা বাঢ়িছিল। (২) সূতাকল, তাঁতশাল, তেল, চাবোন, চেনি, জুইশলা আদিৰ উদ্যোগ গঢ়ি উঠে। (৩) নীলৰতন চৰকাৰৰ উদ্যোগত বংগলক্ষ্মী কটন মিল আৰু আচাৰ্য প্ৰফুল্লচন্দ্ৰ ৰায়ৰ উদ্যোগত বেংগল কেমিকেলছ স্থাপন হয়। (৪) স্বদেশী ভাণ্ডাৰ, বেংক আৰু বীমা কোম্পানী গঢ়ি উঠে। (৫) ১৯০৫ চনত বাৰাণসীত প্ৰথম ভাৰতীয় উদ্যোগ সন্মিলন অনুষ্ঠিত হয়।
Short 6: (১) উদাৰপন্থী নেতাসকলক উপাধি, পদক আৰু উচ্চ পদৰ লোভ দেখুৱাই হাত কৰিবলৈ চেষ্টা কৰিছিল। (২) ছাত্ৰক আন্দোলনৰ পৰা আঁতৰাই ৰাখিবলৈ কাৰ্লাইল জাননী জাৰি কৰিছিল। (৩) সভা-সমিতি আৰু শ্লোগানত বাধা দিছিল। (৪) ১৯০৭, ১৯০৮ আৰু ১৯১০ চনৰ দমনমূলক আইন প্ৰণয়ন কৰিছিল। (৫) নেতাসকলক গ্ৰেপ্তাৰ আৰু নিৰ্বাসন দিছিল।
Short 7 (three results): (১) জাতীয় সাহিত্য: কাকত, আলোচনী, গীত আৰু নাটকে জাতীয়তাবাদ জগাই তুলিছিল। (২) জাতীয় শিক্ষা: জাতীয় বিদ্যালয়, মহাবিদ্যালয় আৰু জাতীয় শিক্ষা পৰিষদ গঢ়ি উঠিছিল। (৩) স্বদেশী শিল্প উদ্যোগ: দেশীয় কল-কাৰখানা আৰু আত্মনিৰ্ভৰতাৰ বিকাশ হৈছিল। (মহিলাৰ অংশগ্ৰহণ আৰু মুছলিম লীগৰ প্ৰতিষ্ঠাও উল্লেখযোগ্য।)
Short 8 (three contributions): (১) ভাৰতবাসীয়ে গণ-আন্দোলনৰ শক্তিৰ ৰাজনৈতিক শিক্ষা লাভ কৰিছিল। (২) জাতীয় কংগ্ৰেছে আবেদন-নিবেদনৰ পৰা গণ-সংগ্ৰামৰ পথলৈ আগবাঢ়িছিল আৰু ১৯০৬ চনত স্বৰাজৰ প্ৰস্তাৱ গ্ৰহণ কৰিছিল। (৩) ভাৰতীয় নাৰী আন্দোলনমুখী হৈছিল। (স্বদেশী শিল্পৰ বিকাশ আৰু সশস্ত্ৰ বিপ্লৱৰ সূচনাও হৈছিল।)
Note 1 (Rabindranath Tagore): ৰবীন্দ্ৰনাথ ঠাকুৰ (১৮৬১–১৯৪১) কবি, ঔপন্যাসিক, গীতিকাৰ আৰু শিক্ষাবিদ; 'কবিগুৰু' নামেৰে জনাজাত। ১৯১৩ চনত 'গীতাঞ্জলি'ৰ বাবে সাহিত্যত নোবেল বঁটা লাভ কৰে। স্বদেশী আন্দোলনত ১৬ অক্টোবৰ ১৯০৫ত ৰাখীবন্ধন অনুষ্ঠান কৰি হিন্দু-মুছলমানৰ ঐক্যৰ আহ্বান জনাইছিল আৰু 'আমাৰ সোণাৰ বাংলা'ৰ দৰে স্বদেশী গান ৰচনা কৰিছিল। তেওঁ শান্তিনিকেতনত বিশ্বভাৰতী প্ৰতিষ্ঠা কৰিছিল। ১৯১৯ চনত জালিয়ানৱালাবাগ হত্যাকাণ্ডৰ প্ৰতিবাদত নাইট উপাধি ত্যাগ কৰে।
Note 2 (Sister Nivedita): মাৰ্গাৰেট এলিজাবেথ নবেল (১৮৬৭–১৯১১)ৰ জন্ম আয়াৰলেণ্ডত। তেওঁ স্বামী বিবেকানন্দৰ শিষ্যা হৈ ১৮৯৮ চনত ভাৰতলৈ আহে আৰু 'ভগিনী নিবেদিতা' নাম পায়। কলিকতাত ছোৱালীৰ বাবে বিদ্যালয় স্থাপন কৰে। তেওঁ স্বদেশী আন্দোলন আৰু জাতীয় শিক্ষাক সমৰ্থন কৰিছিল আৰু ভাৰতীয় সংস্কৃতিৰ প্ৰচাৰ কৰিছিল।
Note 3 (Nawab Salimullah): ঢাকাৰ নৱাব খাজা ছলিমউল্লা (১৮৭১–১৯১৫) বঙ্গ বিভাজনৰ সমৰ্থক আছিল, কাৰণ ঢাকা নতুন প্ৰদেশৰ ৰাজধানী হ'ব বুলি তেওঁ ভাবিছিল। তেওঁ স্বদেশী আন্দোলনৰ বিৰোধিতা কৰিছিল। ১৯০৬ চনত ঢাকাত নিখিল ভাৰত মুছলিম লীগ প্ৰতিষ্ঠাত তেওঁ মুখ্য ভূমিকা লৈছিল।
Practice MCQ answers (chapter 1): 1 (2), 2 (3), 3 (1), 4 (4), 5 (2), 6 (3), 7 (1), 8 (4).`,
      sections: [
        sec('অতি চুটি উত্তৰৰ প্ৰশ্ন (Very Short Answer Questions)', 'partition of bengal 1905 swadeshi movement class 10', [
          Q('s10c1-a1', 1, "বঙ্গ বিভাজন কোনগৰাকী ভাইচৰয়ৰ শাসনকালত সংঘটিত হৈছিল?"),
          Q('s10c1-a2', 2, "১৯০৫ খ্ৰীষ্টাব্দৰ কোন তাৰিখে বঙ্গ বিভাজন কাৰ্যকৰী হৈছিল?"),
          Q('s10c1-a3', 3, "বিদেশী পণ্য বৰ্জনৰ প্ৰস্তাৱ কোনখন সভাত গ্ৰহণ কৰা হৈছিল?"),
          Q('s10c1-a9', 4, "স্বদেশী আন্দোলনৰ সময়ত 'যুগান্তৰ' কাকতৰ সম্পাদক কোন আছিল?"),
          Q('s10c1-a5', 5, "বঙ্গদেশত 'জাতীয় শিক্ষা পৰিষদ' কেতিয়া গঠন কৰা হৈছিল?"),
          Q('s10c1-a6', 6, "'বেংগল কেমিকেল' প্ৰতিষ্ঠাৰ প্ৰধান উদ্যোক্তা কোন আছিল?"),
          Q('s10c1-a7', 7, "কাৰ পৌৰোহিত্যত অনুষ্ঠিত জাতীয় কংগ্ৰেছৰ অধিবেশনত 'স্বৰাজ' বিচাৰি প্ৰস্তাৱ গ্ৰহণ কৰা হৈছিল?"),
          Q('s10c1-a8', 8, "বঙ্গদেশৰ একত্ৰীকৰণ কেতিয়া হৈছিল?")
        ]),
        sec('চুটি উত্তৰৰ প্ৰশ্ন (Short Answer Questions)', 'swadeshi movement national education boycott class 10 history', [
          Q('s10c1-b1', 1, "বঙ্গ বিভাজনে সৃষ্টি কৰা 'পূৰ্ববংগ আৰু অসম' প্ৰদেশৰ সৈতে সংযুক্ত হোৱা বঙ্গদেশৰ প্ৰধান তিনিটা ভৌগোলিক অংশ উল্লেখ কৰা।"),
          Q('s10c1-b2', 2, "বঙ্গ বিভাজনৰ অন্তৰ্নিহিত উদ্দেশ্য কি আছিল? চমুকৈ লিখা।"),
          Q('s10c1-b3', 3, "বঙ্গ বিভাজনবিৰোধী আন্দোলনে 'স্বদেশী আন্দোলন' নাম কিয় পাইছিল? চমুকৈ লিখা।"),
          Q('s10c1-b8', 4, "জাতীয় শিক্ষাৰ ক্ষেত্ৰত স্বদেশী আন্দোলনে কি বৰঙণি যোগাইছিল? আলোচনা কৰা।"),
          Q('s10c1-b5', 5, "স্বদেশী আন্দোলনৰ সময়ছোৱাত বংগদেশৰ জাতীয় শিল্প বিকাশ কেনেদৰে ঘটিছিল?"),
          Q('s10c1-b6', 6, "স্বদেশী আন্দোলন দমন কৰাৰ উদ্দেশ্যে ব্ৰিটিছ চৰকাৰে কি কি আন্দোলনবিৰোধী কাৰ্যসূচী গ্ৰহণ কৰিছিল?"),
          Q('s10c1-b9', 7, "স্বদেশী আন্দোলনৰ যিকোনো তিনিটা ফলাফল লিখা।"),
          Q('s10c1-b7', 8, "স্বদেশী আন্দোলনৰ তিনিটা অৱদান উল্লেখ কৰা।")
        ]),
        sec('টোকা লিখা (Write Short Notes)', 'rabindranath tagore sister nivedita nawab salimullah swadeshi', [
          Q('s10c1-c1', 1, "টোকা লিখা: কবিগুৰু ৰবীন্দ্ৰনাথ ঠাকুৰ"),
          Q('s10c1-c2', 2, "টোকা লিখা: মাৰ্গাৰেট এলিজাবেথ নবেল (ভগিনী নিবেদিতা)"),
          Q('s10c1-c3', 3, "টোকা লিখা: নৱাব ছলিমউল্লা")
        ]),
        sec('অভ্যাস: অতি চুটি প্ৰশ্ন (Extra Very Short)', 'partition of bengal swadeshi movement class 10 history', [
          Q('s10c1-a4', 1, "স্বদেশী আন্দোলনৰ সমৰ্থনত 'ৰাখীবন্ধন' নামৰ অনুষ্ঠান কোনে কৰিছিল?"),
          Q('s10c1-p1', 2, "অসম প্ৰদেশ কেতিয়া এজন মুখ্য আয়ুক্তৰ অধীনত গঠন কৰা হৈছিল?"),
          Q('s10c1-p2', 3, "অসমৰ প্ৰথম মুখ্য আয়ুক্ত কোন আছিল?"),
          Q('s10c1-p3', 4, "বংগ ভংগ কাৰ্যকৰী হোৱা দিনটো বংগবাসীয়ে কি দিৱস হিচাপে পালন কৰিছিল?"),
          Q('s10c1-p4', 5, "'লাল-বাল-পাল' বুলিলে কোন তিনিজন নেতাক বুজায়?"),
          Q('s10c1-p5', 6, "'এণ্টি-চাৰ্কুলাৰ ছচাইটী' কেতিয়া গঠন হৈছিল?"),
          Q('s10c1-p6', 7, "ভগিনী নিবেদিতাৰ জন্ম কোন দেশত হৈছিল?")
        ]),
        sec('অভ্যাস: বহুবিকল্প প্ৰশ্ন (Extra MCQ)', 'partition of bengal swadeshi movement class 10 history', [
          Q('s10c1-m1', 1, "'পূৰ্ববংগ আৰু অসম' প্ৰদেশৰ ৰাজধানী কি আছিল?", { options: ["(1) কলিকতা", "(2) ঢাকা", "(3) শ্বিলং", "(4) চট্টগ্ৰাম"] }),
          Q('s10c1-m2', 2, "কাৰ্লাইল জাননীয়ে কাক আন্দোলনত ভাগ নল'বলৈ সকীয়াই দিছিল?", { options: ["(1) ব্যৱসায়ী", "(2) কৃষক", "(3) ছাত্ৰ", "(4) সাংবাদিক"] }),
          Q('s10c1-m3', 3, "বংগ জাতীয় মহাবিদ্যালয়ৰ অধ্যক্ষ কোন আছিল?", { options: ["(1) অৰবিন্দ ঘোষ", "(2) বিপিনচন্দ্ৰ পাল", "(3) সতীশচন্দ্ৰ মুখোপাধ্যায়", "(4) তাৰকনাথ পালিত"] }),
          Q('s10c1-m4', 4, "'দি ডন' পত্ৰিকাৰ সম্পাদক কোন আছিল?", { options: ["(1) কৃষ্ণকুমাৰ মিত্ৰ", "(2) সুৰেন্দ্ৰনাথ বন্দ্যোপাধ্যায়", "(3) ব্ৰহ্মবান্ধৱ উপাধ্যায়", "(4) সতীশচন্দ্ৰ মুখোপাধ্যায়"] }),
          Q('s10c1-m5', 5, "'বংগ মাতা' ছবিখন কোনে আঁকিছিল?", { options: ["(1) ৰবীন্দ্ৰনাথ ঠাকুৰ", "(2) অবনীন্দ্ৰনাথ ঠাকুৰ", "(3) ৰজনীকান্ত সেন", "(4) মুকুন্দ দাস"] }),
          Q('s10c1-m6', 6, "সৰ্বভাৰতীয় মুছলিম লীগ ক'ত প্ৰতিষ্ঠা হৈছিল?", { options: ["(1) কলিকতা", "(2) লক্ষ্ণৌ", "(3) ঢাকা", "(4) চিমলা"] }),
          Q('s10c1-m7', 7, "মুছলমানসকলে কোন আইনৰ যোগেদি পৃথক নিৰ্বাচনৰ সুবিধা লাভ কৰিছিল?", { options: ["(1) মৰ্লে-মিণ্টো শাসন সংস্কাৰ আইন, ১৯০৯", "(2) ৰেগুলেটিং আইন, ১৭৭৩", "(3) ভাৰতীয় মুদ্ৰণ আইন, ১৯১০", "(4) বিশ্ববিদ্যালয় আইন, ১৯০৪"] }),
          Q('s10c1-m8', 8, "'বংগলক্ষ্মী কটন মিল' কাৰ উদ্যোগত গঢ়ি উঠিছিল?", { options: ["(1) প্ৰফুল্লচন্দ্ৰ ৰায়", "(2) জামছেদজী টাটা", "(3) সৰলা দেৱী", "(4) নীলৰতন চৰকাৰ"] })
        ]),
        sec('অভ্যাস: চুটি প্ৰশ্ন (Extra Short)', 'partition of bengal swadeshi movement class 10 history', [
          Q('s10c1-b4', 1, "স্বদেশী আন্দোলনত জাতীয় শিক্ষাৰ আৱশ্যকতাৰ বিষয়ে আলোচনা কৰা।"),
          Q('s10c1-s1', 2, "বংগ বিভাজনৰ পটভূমি চমুকৈ লিখা।"),
          Q('s10c1-s2', 3, "স্বদেশী আন্দোলনত মহিলাৰ ভূমিকা আলোচনা কৰা।"),
          Q('s10c1-s3', 4, "স্বদেশী আন্দোলনে জাতীয় সাহিত্যৰ বিকাশত কেনেদৰে সহায় কৰিছিল?"),
          Q('s10c1-s4', 5, "মুছলিম লীগ কেনেদৰে প্ৰতিষ্ঠা হৈছিল? ইয়াৰ উদ্দেশ্য কি আছিল?"),
          Q('s10c1-s5', 6, "স্বদেশী আন্দোলনত জাতীয় কংগ্ৰেছৰ ভূমিকা লিখা।")
        ])
      ]
    },
    {
      no: 2, title: 'মহাত্মা গান্ধী আৰু ভাৰতৰ স্বাধীনতা সংগ্ৰাম (Mahatma Gandhi and India\'s Freedom Struggle)', kind: 'ইতিহাস (History)',
      context: `Chapter notes (SEBA Class 10 Social Science, History, Chapter 2: Mahatma Gandhi and India's Freedom Struggle; textbook pages 22-40, exercise on pages 39-40). Write every answer in simple Assamese (Assamese script), exam-friendly: 1 mark = one line, 2 to 3 marks = 3 to 5 lines, 4 to 5 marks = short paragraph with points.
Key facts (our own notes from the textbook):
Rise of Gandhi: Britain, America and France promised self-rule to India for support in World War I, but after 1918 the British kept colonial rule; post-war price rise, unemployment and the Russian Revolution of 1917 made people restless. Gandhi (Mohandas Karamchand Gandhi) was born on 2 October 1869 at Porbandar, Gujarat (father Karamchand Gandhi, mother Putlibai). Married Kasturba in 1881; went to London for law in 1888; barrister 1891; went to South Africa in 1893 as a lawyer for an Indian merchant. Founded the Natal Indian Congress and the paper Indian Opinion. Used satyagraha (truth-force; word coined in South Africa) against racial discrimination and laws such as the one that made only Christian marriages valid. Awarded Kaisar-i-Hind for Boer war service (1914). Returned to India in 1915; founded Sabarmati Ashram. His first local struggles: Champaran (1917, indigo farmers), Kheda (1918, farmers, crop failure and tax) and Ahmedabad (1918, mill workers vs mill owners). Gandhi was influenced by Tolstoy and Thoreau.
Rowlatt Act 1919: Justice Sidney Rowlatt committee (set up 1917 by Lord Chelmsford); the Act let the government jail anyone without trial. Gandhi launched satyagraha, hartal on 6 April 1919. Dr Satyapal and Dr Kitchlew were arrested (10 April). Jallianwala Bagh massacre, Amritsar, 13 April 1919: General Dyer ordered firing on an unarmed crowd in an enclosed garden; hundreds died. Lord Hunter committee was set up. Rabindranath Tagore renounced his Knighthood; Gandhi returned Kaisar-i-Hind.
Khilafat: after Turkey's defeat in World War I the Caliph's position was threatened; Maulana Shaukat Ali and Maulana Muhammad Ali formed the Khilafat Committee. Gandhi saw a chance for Hindu-Muslim unity and supported it.
Non-Cooperation Movement 1920-22: causes were war-time hardship, Rowlatt Act, Jallianwala Bagh, economic exploitation and the Khilafat issue. Calcutta special session (August 1920) decided it; Nagpur session (December 1920) gave it formal approval. Programme: boycott of foreign cloth (bonfires), courts, schools, colleges and councils; surrender of titles; swadeshi, charkha, khadi; national schools (Kashi Vidyapith, Banaras Vidyapith); Tilak Swaraj Fund (over one crore rupees); about forty lakh Congress volunteers; women took part. Chauri Chaura (Gorakhpur, UP), 5 February 1922: a mob burnt a police station and 22 policemen died; Gandhi withdrew the movement on 12 February 1922 because of violence. Gandhi was arrested on 10 March 1922 and sentenced to six years. Results: unity of Hindus and Muslims, khadi and swadeshi, mass awakening, Congress became a mass organisation; negative side: the boycott of councils and courts was not fully successful.
Simon Commission: appointed 1927 with only British members, no Indian; arrived in 1928; "Simon go back" protests; Lala Lajpat Rai was hit by lathis in Lahore and died. Nehru Report. Lahore session, December 1929 (president Jawaharlal Nehru) declared Purna Swaraj (complete independence); 26 January 1930 was celebrated as Independence Day.
Civil Disobedience Movement 1930-34: On 31 January 1930 Gandhi sent Viceroy Lord Irwin eleven demands (end of liquor trade, rupee-sterling ratio, cut land revenue, abolish salt tax, cut army expenses, reduce administrative cost, protective tariff on foreign cloth, postal reservation bill, abolish CID, release political prisoners, arms licence for self-defence). Dandi March: began 12 March 1930 from Sabarmati Ashram with 78 followers, walked about 385 km in 24-25 days, broke the salt law at Dandi on 6 April 1930. Khan Abdul Ghaffar Khan (Frontier Gandhi) led the Khudai Khidmatgar (Red Shirts) in the North-West Frontier. Gandhi-Irwin Pact, 5 March 1931: movement suspended, political prisoners released, salt could be made for home use. Second Round Table Conference, London, 1931: Gandhi was the only Congress representative; it failed. The first Round Table Conference (1930) was boycotted by Congress. Movement resumed in 1932; Patel was arrested; harsh repression; movement became weak and was withdrawn in 1934 (May).
Communal Award, August 1932: British PM Ramsay MacDonald gave separate electorates to Muslims, Sikhs, Christians and the Depressed Classes. Gandhi fasted unto death in Yerwada jail from 20 September 1932; the Poona Pact was signed on 25 September 1932 (reserved seats for Depressed Classes within the general electorate). Gandhi founded the Harijan Sevak Sangh and the weekly Harijan (1933).
Government of India Act 1935 gave provincial autonomy; 1937 elections: Congress formed ministries in eight provinces. In 1939 World War II began; the Viceroy took India into the war without asking; Congress ministries resigned. Muslim League celebrated 22 December 1939 as Deliverance Day. At the Lahore session (March 1940) Jinnah put forward the two-nation theory / Pakistan resolution. August Offer 1940 (Congress and League rejected it). Individual Satyagraha, October 1940: first satyagrahi Acharya Vinoba Bhave (Delhi Chalo slogan).
Cripps Mission, March 1942: Sir Stafford Cripps brought a proposal (dominion status after the war, constituent assembly, provinces could stay out); rejected by Congress and League; Gandhi called it a post-dated cheque on a failing bank.
Quit India Movement, August 1942: causes were failure of the Cripps Mission, Japanese advance, fear of invasion, price rise. AICC met at Bombay and passed the resolution on 8 August 1942; Gandhi gave the slogan 'Do or Die' (Karenge ya Marenge) at Gowalia Tank (now August Kranti Maidan). Gandhi and Congress leaders were arrested next day; Gandhi was kept at Aga Khan Palace (Kasturba died there in 1944). Leaderless mass revolt: strikes, attacks on police stations and railway lines; parallel governments at Ballia, Tamluk and Satara. It was crushed but made it clear that British rule could not last.
Indian National Army (Azad Hind Fauj): Capt. Mohan Singh formed the first INA in Malaya from Indian prisoners of war (1942); Indian Independence League formed under Rash Behari Bose; Subhas Chandra Bose (Congress president 1938-39, put under house arrest in Calcutta in 1941, escaped) took over in 1943 and was called Netaji. On 21 October 1943 he formed the Provisional Government of Free India (Azad Hind Government) at Singapore. Women's Rani of Jhansi Regiment. Slogans: 'Jai Hind', 'Delhi Chalo'; 'Tum mujhe khoon do, main tumhe azadi dunga' ('Give me blood and I will give you freedom'). The INA fought with Japan in Burma, Imphal and Kohima. After Japan's defeat the INA surrendered (1945). Bose died in a plane crash in August 1945 (reported).
Road to independence: 1945 Wavell and the Simla Conference failed. 1946 Cabinet Mission (Pethick-Lawrence, Stafford Cripps, A. V. Alexander): plan for a federation, groups of provinces ('A', 'B', 'C') and a constituent assembly; Muslim League later withdrew its acceptance and declared 16 August 1946 as Direct Action Day (communal riots, especially in Bengal). Interim government under Nehru formed in 1946. On 20 February 1947 PM Attlee announced that the British would leave by June 1948; Lord Mountbatten came as Viceroy in March 1947. 3 June 1947 Mountbatten Plan: India would be divided; NWFP and Sylhet would vote; Punjab and Bengal assemblies would decide on partition; princely states could join either country. Indian Independence Act passed in July 1947: two dominions on 15 August 1947; Constituent Assemblies would frame constitutions; princely states free to choose. 15 August 1947: Mountbatten first Governor-General of India, Jawaharlal Nehru first Prime Minister; M. A. Jinnah first Governor-General of Pakistan. Radcliffe Line (announced 17 August 1947) fixed the India-Pakistan boundary (now also India-Bangladesh boundary after 1971).
Gandhi timeline: 1869 born; 1881 marriage; 1888 England; 1893 South Africa; 1915 returns, Sabarmati; 1919 Rowlatt satyagraha; 1920 Non-Cooperation; 1922 withdrawn after Chauri Chaura; 1928 Bardoli satyagraha (Patel); 1929 Congress authorises Civil Disobedience; 1930 Dandi March; 1931 Gandhi-Irwin Pact, Second Round Table; 1932 fast against Communal Award, Poona Pact; 1933 Harijan weekly; 1934-38 constructive work (Wardha); 1940 individual satyagraha; 1942 Quit India; 1944 Kasturba dies; 1948 killed by Nathuram Godse on 30 January.
Model answers (Assamese):
Very short 1: মহাত্মা গান্ধী ১৮৬৯ খ্ৰীষ্টাব্দৰ ২ অক্টোবৰ তাৰিখে জন্মগ্ৰহণ কৰিছিল।
Very short 2: গান্ধীজীয়ে সত্যাগ্ৰহ কৌশল প্ৰথমে দক্ষিণ আফ্ৰিকাত প্ৰয়োগ কৰিছিল।
Very short 3: জালিয়ানৱালাবাগৰ হত্যাকাণ্ডৰ প্ৰতিবাদত ৰবীন্দ্ৰনাথ ঠাকুৰে ব্ৰিটিছ চৰকাৰে দিয়া 'নাইট' উপাধি ত্যাগ কৰিছিল।
Very short 4: মৌলানা মহম্মদ আলি আৰু মৌলানা শ'কত আলিৰ নেতৃত্বত ভাৰতত খিলাফৎ আন্দোলনৰ সূচনা হৈছিল।
Very short 5: ১৯২২ চনৰ ৫ ফেব্ৰুৱাৰী তাৰিখে উত্তৰ প্ৰদেশৰ গোৰখপুৰ জিলাৰ চৌৰীচৌৰাত হিংসাত্মক ঘটনা সংঘটিত হৈছিল।
Very short 6: লাহোৰত চাইমন কমিছনৰ বিৰুদ্ধে শোভাযাত্ৰা কৰোঁতে পুলিচৰ লাঠিচালনাত আহত হৈ লালা লাজপত ৰায়ৰ মৃত্যু হৈছিল।
Very short 7: জৱাহৰলাল নেহৰুৰ সভাপতিত্বত ১৯২৯ চনৰ লাহোৰ অধিবেশনত পূৰ্ণ স্বৰাজৰ দাবী উত্থাপন কৰা হৈছিল।
Very short 8: সবৰমতী আশ্ৰম আৰু ডাণ্ডিৰ মাজৰ দূৰত্ব প্ৰায় ৩৮৫ কিলোমিটাৰ।
Very short 9: খান আব্দুল গফুৰ খান (সীমান্ত গান্ধী)ক 'সীমান্ত গান্ধী' বোলা হৈছিল।
Very short 10: দ্বিতীয় ঘূৰণীয়া মেজমেলত মহাত্মা গান্ধীয়ে কংগ্ৰেছক একক ভাৱে প্ৰতিনিধিত্ব কৰিছিল।
Very short 11: ১৯৩২ চনত সাম্প্ৰদায়িক বাঁটোৱাৰা ঘোষণা কৰা ব্ৰিটিছ প্ৰধানমন্ত্ৰী আছিল ৰামজে মেকডোনাল্ড।
Very short 12: ভাৰত ত্যাগ (Quit India) আন্দোলনৰ সময়ত গান্ধীজীয়ে 'কৰিম কিম্বা মৰিম' (Do or Die) শ্লোগান দিছিল।
Very short 13: আজাদ হিন্দ ফৌজৰ নেতৃত্ব লোৱা প্ৰতিষ্ঠাতা নেতাজী সুভাষ চন্দ্ৰ বসু আছিল (প্ৰথমতে ক্যাপ্টেইন মোহন সিঙে ইয়াক গঢ়িছিল আৰু পিছত বসুৱে পুনৰ্গঠন কৰিছিল)।
Very short 14: 'মোক তেজ দিয়া, মই তোমালোকক স্বাধীনতা দিম' — এই বিখ্যাত বাণী নেতাজী সুভাষ চন্দ্ৰ বসুৰ।
Very short 15: ভাৰত আৰু পাকিস্তানৰ মাজৰ সীমাৰেখাক ৰেডক্লিফ ৰেখা বোলা হয়।
Long 1: সত্যাগ্ৰহ হৈছে 'সত্যৰ প্ৰতি আগ্ৰহ' — সত্য আৰু অহিংসাৰ ওপৰত প্ৰতিষ্ঠিত, নিজে দুখ সহি অন্যায়ৰ অহিংস প্ৰতিবাদ। তিনিটা স্থানীয় বিবাদ: (১) চম্পাৰণ (১৯১৭, বিহাৰ) — নীল খেতিয়কৰ ওপৰত অত্যাচাৰৰ বিৰুদ্ধে; (২) খেদা (১৯১৮, গুজৰাট) — শস্য নষ্ট হোৱাৰ পিছতো কৰ আদায় কৰাৰ বিৰুদ্ধে খেতিয়কৰ সপক্ষে; (৩) আহমেদাবাদ (১৯১৮) — মিল মালিকৰ বিৰুদ্ধে শ্ৰমিকৰ বেতন বঢ়োৱাৰ দাবীত।
Long 2: প্ৰথম বিশ্বযুদ্ধত তুৰ্কীৰ পৰাজয়ৰ পিছত খলিফাৰ ক্ষমতা কমি আহিছিল আৰু ব্ৰিটিছে খলিফাৰ পবিত্ৰ স্থানৰ ওপৰত আঘাত হানিব বুলি ভাৰতীয় মুছলমানে শংকিত হৈছিল। মুছলমানৰ ধৰ্মীয় ভাৱাবেগত আঘাত লগা বাবে মৌলানা মহম্মদ আলি আৰু শ'কত আলিয়ে খিলাফৎ সমিতি গঠন কৰি আন্দোলন আৰম্ভ কৰিছিল। গান্ধীজীয়ে হিন্দু-মুছলমান ঐক্যৰ সুযোগ হিচাপে ইয়াক সমৰ্থন কৰিছিল।
Long 3: কাৰণ: যুদ্ধৰ পিছত অৰ্থনৈতিক দুৰ্দশা, ৰাওলাট আইন, জালিয়ানৱালাবাগ হত্যাকাণ্ড, ব্ৰিটিছৰ অৰ্থনৈতিক শোষণ আৰু খিলাফৎ প্ৰশ্ন। কাৰ্যসূচী: বিদেশী বস্ত্ৰ, আদালত, বিদ্যালয় আৰু বিধান পৰিষদ বৰ্জন, উপাধি ত্যাগ, স্বদেশী, খাদী আৰু চৰকা, জাতীয় বিদ্যালয় স্থাপন, তিলক স্বৰাজ পুঁজি সংগ্ৰহ। বন্ধৰ কাৰণ: ১৯২২ চনৰ ৫ ফেব্ৰুৱাৰীত চৌৰীচৌৰাত উগ্ৰ জনতাই থানা জ্বলাই ২২ জন পুলিচক হত্যা কৰিলে; গান্ধীজীয়ে আন্দোলনত অহিংসা নীতি নথকা বুলি ভাবি ১২ ফেব্ৰুৱাৰীত আন্দোলন বন্ধ কৰিছিল।
Long 4: মূল লক্ষ্য: পূৰ্ণ স্বৰাজ বা সম্পূৰ্ণ স্বাধীনতা লাভ। বৈশিষ্ট্য: (১) দাণ্ডি যাত্ৰাৰে আৰম্ভ, আইন ভংগ কৰি লোণ প্ৰস্তুত; (২) বিদেশী বস্ত্ৰ আৰু মদ বৰ্জন, কৰ নিদিয়া; (৩) ব্যাপক জনসমৰ্থন, মহিলা আৰু ছাত্ৰৰ অংশগ্ৰহণ; (৪) সীমান্ত প্ৰদেশত খুদাই খিদমতগাৰ; (৫) চৰকাৰৰ কঠোৰ দমন, গান্ধী-আৰউইন চুক্তি, ১৯৩২ত পুনৰাৰম্ভ আৰু ১৯৩৪ত প্ৰত্যাহাৰ।
Long 5: পৰিস্থিতি: ক্ৰিপ্স মিছন ব্যৰ্থ, জাপানৰ আক্ৰমণৰ ভয়, মূল্যবৃদ্ধি আৰু যুদ্ধৰ বাবে ভাৰতক টানি নিয়া। কাৰ্যসূচী: ১৯৪২ চনৰ ৮ আগষ্টত বোম্বাইত 'ভাৰত ত্যাগ' প্ৰস্তাৱ, গান্ধীজীৰ 'কৰিম কিম্বা মৰিম' আহ্বান, আন্দোলনত হৰতাল, থানা আক্ৰমণ, ৰেল লাইন ধ্বংস, বালিয়া-তামলুক-সাতাৰাত সমান্তৰাল চৰকাৰ। মোৰ মত (শিক্ষাৰ্থীৰ নিজা মত): এই কাৰ্যসূচী যুক্তিযুক্ত, কিয়নো সম্পূৰ্ণ স্বাধীনতাৰ দাবীত সমগ্ৰ দেশে জাগি উঠিছিল আৰু ব্ৰিটিছে ভাৰত এৰিবই লাগিব বুলি বুজি পাইছিল। হিংসাৰ ঘটনা হোৱাটো দুখজনক, কিন্তু আন্দোলনৰ ফলত স্বাধীনতাৰ পথ সুগম হৈছিল।
Long 6: ভাৰতীয় জাতীয় সেনা বাহিনী (আজাদ হিন্দ ফৌজ): ক্যাপ্টেইন মোহন সিঙে মালয়ত ভাৰতীয় যুদ্ধবন্দীৰ পৰা এই বাহিনী গঠন কৰে; পিছত বাসবিহাৰী বসুৰ ভাৰতীয় স্বতন্ত্ৰতা লীগে ইয়াক সমৰ্থন কৰে আৰু ১৯৪৩ চনত সুভাষ চন্দ্ৰ বসুৱে নেতৃত্ব লৈ ইয়াক পুনৰ্গঠন কৰে। ১৯৪৩ চনৰ ২১ অক্টোবৰত সিংগাপুৰত আজাদ হিন্দ চৰকাৰ গঠন কৰা হয়। শ্লোগান 'জয় হিন্দ', 'দিল্লী চলো'। মহিলাৰ ঝাঁচিৰ ৰাণী বাহিনীও আছিল। জাপানৰ সৈতে ব্ৰহ্মদেশ, ইম্ফল, কহিমাত যুদ্ধ কৰিছিল। জাপানৰ পৰাজয়ৰ পিছত ১৯৪৫ত আত্মসমৰ্পণ। ১৯৪৫ত বসুৰ মৃত্যুৰ খবৰ আহে। নেতাজী ভাৰতীয় সৈন্য আৰু জনতাৰ প্ৰেৰণা হৈ ৰ'ল।
Practice very short answers: p1 জেনেৰেল ডায়াৰ; p2 ১৯৩২ চনৰ ২৫ ছেপ্তেম্বৰ; p3 পেথিক লৰেন্স, ষ্টেফৰ্ড ক্ৰীপ্স, এ. ভি. আলেকজেণ্ডাৰ; p4 লাহোৰ অধিবেশন (১৯৪০); p5 আচাৰ্য বিনোবা ভাবে; p6 ১৯১৯ চন; p7 ৫ মাৰ্চ ১৯৩১।
Practice short answers: s1 ৰাওলাট আইন (১৯১৯): বিচাৰ নোহোৱাকৈ যিকোনোকে বন্দী কৰাৰ ক্ষমতা চৰকাৰক দিয়া আইন; গান্ধীজীয়ে ইয়াৰ বিৰুদ্ধে সত্যাগ্ৰহ কৰে। s2 জালিয়ানৱালাবাগ: ১৯১৯ চনৰ ১৩ এপ্ৰিল, অমৃতসৰত ডায়াৰৰ আদেশত নিৰস্ত্ৰ জনতাৰ ওপৰত গুলীচালনা; শতাধিক মৃত্যু; ৰবীন্দ্ৰনাথে নাইট উপাধি ত্যাগ। s3 দাণ্ডি যাত্ৰা: ১২ মাৰ্চ ১৯৩০ত ৭৮ জন অনুগামীৰ সৈতে সবৰমতীৰ পৰা, ৬ এপ্ৰিল ডাণ্ডিত লোণ আইন ভংগ। s4 সাম্প্ৰদায়িক বাঁটোৱাৰা আৰু পুনা চুক্তি: পৃথক নিৰ্বাচনমণ্ডলৰ বিৰুদ্ধে গান্ধীৰ অনশন, ২৫ ছেপ্তেম্বৰ ১৯৩২ পুনা চুক্তি। s5 ক্ৰিপ্স মিছন (১৯৪২): যুদ্ধৰ পিছত ডমিনিয়ন স্থিতি; কংগ্ৰেছ-লীগ দুয়োপক্ষই অগ্ৰাহ্য। s6 কেবিনেট মিছন (১৯৪৬): তিনিজন মন্ত্ৰী; ফেডাৰেচন আৰু সংবিধান সভাৰ প্ৰস্তাৱ। s7 ৩ জুনৰ পৰিকল্পনা (১৯৪৭): দেশ বিভাজন, প্ৰদেশে সিদ্ধান্ত।
Practice MCQ answers (chapter 2): m1 (3), m2 (2), m3 (1), m4 (4), m5 (2), m6 (3), m7 (1), m8 (2).
VERIFY: textbook is Assamese-medium; names/dates above are from the textbook pages; exercise Very short 13 'founder of Azad Hind Fauj' - textbook says Subhas Bose reorganised it in 1943.`,
      sections: [
        sec('অতি চমু উত্তৰৰ প্ৰশ্ন (Very Short Answer Questions)', 'gandhi freedom struggle class 10 history', [
          Q('s10c2-a1', 1, "মহাত্মা গান্ধী কেতিয়া জন্ম হৈছিল?"),
          Q('s10c2-a2', 2, "সত্যাগ্ৰহ কৌশল গান্ধীজীয়ে কোন দেশত পোনপ্ৰথমে প্ৰয়োগ কৰিছিল?"),
          Q('s10c2-a3', 3, "ৰবীন্দ্ৰনাথ ঠাকুৰে কিয় 'নাইট' উপাধি ত্যাগ কৰিছিল?"),
          Q('s10c2-a4', 4, "কাৰ কাৰ নেতৃত্বত ভাৰতত খিলাফৎ আন্দোলনৰ সূচনা হৈছিল?"),
          Q('s10c2-a5', 5, "চৌৰীচৌৰাৰ ঘটনা কেতিয়া সংঘটিত হৈছিল?"),
          Q('s10c2-a6', 6, "কেনে পৰিস্থিতিত লালা লাজপত ৰায়ৰ মৃত্যু হৈছিল?"),
          Q('s10c2-a7', 7, "কেতিয়া আৰু ভাৰতীয় জাতীয় কংগ্ৰেছৰ কোনখন অধিবেশনত ভাৰতীয়সকলৰ মূল দাবী হিচাপে পূৰ্ণ স্বৰাজ দাবী উত্থাপন কৰা হৈছিল?"),
          Q('s10c2-a8', 8, "গান্ধীজীয়ে সবৰমতী আশ্ৰমৰ পৰা ডাণ্ডিৰ সাগৰ পাৰলৈ লোণ আইন ভংগ কৰিবলৈ গৈছিল। সবৰমতী আশ্ৰম আৰু ডাণ্ডিৰ মাজত দূৰত্ব কিমান?"),
          Q('s10c2-a9', 9, "সীমান্ত গান্ধী নামেৰে কাক জনা যায়?"),
          Q('s10c2-a10', 10, "লণ্ডনত অনুষ্ঠিত হোৱা দ্বিতীয় ঘূৰণীয়া মেজমেলত কোনে কংগ্ৰেছক এককভাৱে প্ৰতিনিধিত্ব কৰিছিল?"),
          Q('s10c2-a11', 11, "১৯৩২ চনত সাম্প্ৰদায়িক বাঁটোৱাৰা ঘোষণা কৰা ব্ৰিটিছ প্ৰধানমন্ত্ৰীজনৰ নাম কি আছিল?"),
          Q('s10c2-a12', 12, "কোনটো আন্দোলনৰ সময়ছোৱাত গান্ধীজীয়ে 'কৰিম কিম্বা মৰিম' শ্লোগান দিছিল?"),
          Q('s10c2-a13', 13, "আজাদ হিন্দ ফৌজৰ প্ৰতিষ্ঠাতা কোন?"),
          Q('s10c2-a14', 14, "'মোক তেজ দিয়া, মই তোমালোকক স্বাধীনতা দিম' — এই বিখ্যাত বাণীটো কোন ভাৰতীয় নেতাৰ আছিল?"),
          Q('s10c2-a15', 15, "ভাৰত আৰু পাকিস্তানৰ মাজৰ সীমাৰেখাক কি নামেৰে জনা যায়?")
        ]),
        sec('দীঘল উত্তৰৰ প্ৰশ্ন (Long Answer Questions)', 'gandhi satyagraha non cooperation quit india class 10', [
          Q('s10c2-b1', 1, "সত্যাগ্ৰহ বুলিলে কি বুজা? যি তিনিটা স্থানীয় বিবাদৰ ক্ষেত্ৰত গান্ধীজীয়ে সত্যাগ্ৰহক প্ৰথমতে প্ৰয়োগ কৰিছিল সেই তিনিটাৰ বিষয়ে সংক্ষিপ্ত ৰূপত লিখা।"),
          Q('s10c2-b2', 2, "ভাৰতত খিলাফৎ আন্দোলন কিয় আৰম্ভ হৈছিল?"),
          Q('s10c2-b3', 3, "১৯২০-২২ চনত গান্ধীজীয়ে কিয় অসহযোগ আন্দোলন আৰম্ভ কৰিছিল? ইয়াৰ কাৰ্যসূচী কি আছিল? গান্ধীজীয়ে কিয় এই আন্দোলন বন্ধ কৰিছিল?"),
          Q('s10c2-b4', 4, "আইন অমান্য আন্দোলনৰ মূল লক্ষ্য কি আছিল? এই আন্দোলনৰ মূল বৈশিষ্ট্য কি আছিল?"),
          Q('s10c2-b5', 5, "কি পৰিস্থিতিত ভাৰত ত্যাগ আন্দোলনৰ সূচনা হৈছিল? ভাৰতৰ স্বাধীনতা সংগ্ৰামত এই আন্দোলনৰ কাৰ্যসূচীক তুমি মাইলৰ খুঁটি হিচাপে সাব্যস্ত কৰিব খোজানে? তোমাৰ মতামতৰ সমৰ্থনত যুক্তি দিয়া।"),
          Q('s10c2-b6', 6, "ভাৰতীয় জাতীয় সেনা বাহিনীৰ বিষয়ে এটা চমু টোকা লিখা।")
        ]),
        sec('অভ্যাস: অতি চমু প্ৰশ্ন (Extra Very Short)', 'gandhi freedom struggle class 10 history', [
          Q('s10c2-p1', 1, "জালিয়ানৱালাবাগৰ হত্যাকাণ্ডৰ আদেশ কোনে দিছিল?"),
          Q('s10c2-p2', 2, "পুনা চুক্তি কেতিয়া স্বাক্ষৰিত হৈছিল?"),
          Q('s10c2-p3', 3, "কেবিনেট মিছনৰ তিনিজন সদস্যৰ নাম লিখা।"),
          Q('s10c2-p4', 4, "মুছলিম লীগৰ কোনখন অধিবেশনত পাকিস্তান প্ৰস্তাৱ গ্ৰহণ কৰা হৈছিল?"),
          Q('s10c2-p5', 5, "ব্যক্তিগত সত্যাগ্ৰহত প্ৰথম সত্যাগ্ৰহী কোন আছিল?"),
          Q('s10c2-p6', 6, "ৰাওলাট আইন কেতিয়া প্ৰণয়ন কৰা হৈছিল?"),
          Q('s10c2-p7', 7, "গান্ধী-আৰউইন চুক্তি কেতিয়া স্বাক্ষৰিত হৈছিল?")
        ]),
        sec('অভ্যাস: বহুবিকল্প প্ৰশ্ন (Extra MCQ)', 'gandhi freedom struggle class 10 history', [
          Q('s10c2-m1', 1, "গান্ধীজীয়ে ভাৰতত প্ৰথমে সত্যাগ্ৰহ কৰা স্থান কোনটো?", { options: ["(1) ডাণ্ডি", "(2) বাৰদলৈ", "(3) চম্পাৰণ", "(4) চৌৰীচৌৰা"] }),
          Q('s10c2-m2', 2, "অসহযোগ আন্দোলন কেতিয়া প্ৰত্যাহাৰ কৰা হৈছিল?", { options: ["(1) ১৯২০", "(2) ১৯২২", "(3) ১৯৩০", "(4) ১৯৪২"] }),
          Q('s10c2-m3', 3, "গান্ধীজীয়ে কোন কাৰাগাৰত সাম্প্ৰদায়িক বাঁটোৱাৰাৰ বিৰুদ্ধে অনশন কৰিছিল?", { options: ["(1) যেৰাৱাদা", "(2) আগা খান প্ৰাসাদ", "(3) আলিপুৰ", "(4) চেলুলাৰ"] }),
          Q('s10c2-m4', 4, "ভাৰত ত্যাগ প্ৰস্তাৱ কোনখন নগৰত গ্ৰহণ কৰা হৈছিল?", { options: ["(1) দিল্লী", "(2) কলিকতা", "(3) লাহোৰ", "(4) বোম্বাই"] }),
          Q('s10c2-m5', 5, "আজাদ হিন্দ চৰকাৰ কোন ঠাইত গঠন কৰা হৈছিল?", { options: ["(1) ৰেংগুন", "(2) সিংগাপুৰ", "(3) টকিঅ'", "(4) বেংকক"] }),
          Q('s10c2-m6', 6, "'ডাইৰেক্ট এক্সন ডে' কেতিয়া পালন কৰা হৈছিল?", { options: ["(1) ১৫ আগষ্ট ১৯৪৭", "(2) ৩ জুন ১৯৪৭", "(3) ১৬ আগষ্ট ১৯৪৬", "(4) ২২ ডিচেম্বৰ ১৯৩৯"] }),
          Q('s10c2-m7', 7, "ভাৰতৰ প্ৰথম গৱৰ্ণৰ জেনেৰেল কোন আছিল (স্বাধীনতাৰ পিছত)?", { options: ["(1) লৰ্ড মাউণ্টবেটেন", "(2) চি. ৰাজাগোপালাচাৰী", "(3) লৰ্ড ৱেভেল", "(4) লৰ্ড আৰউইন"] }),
          Q('s10c2-m8', 8, "খিলাফৎ আন্দোলনৰ নেতৃত্ব কোনে দিছিল?", { options: ["(1) জিন্নাহ", "(2) মহম্মদ আলি আৰু শ'কত আলি", "(3) ছৈয়দ আহমেদ", "(4) আবুল কালাম আজাদ"] })
        ]),
        sec('অভ্যাস: চুটি প্ৰশ্ন (Extra Short)', 'gandhi freedom struggle class 10 history', [
          Q('s10c2-s1', 1, "ৰাওলাট আইন কি আছিল? ইয়াৰ বিৰুদ্ধে গান্ধীজীয়ে কি কৰিছিল?"),
          Q('s10c2-s2', 2, "জালিয়ানৱালাবাগৰ হত্যাকাণ্ডৰ বিষয়ে চমুকৈ লিখা।"),
          Q('s10c2-s3', 3, "দাণ্ডি যাত্ৰাৰ বিষয়ে চমুকৈ লিখা।"),
          Q('s10c2-s4', 4, "সাম্প্ৰদায়িক বাঁটোৱাৰা আৰু পুনা চুক্তিৰ বিষয়ে লিখা।"),
          Q('s10c2-s5', 5, "ক্ৰিপ্স মিছনৰ প্ৰস্তাৱ কি আছিল?"),
          Q('s10c2-s6', 6, "কেবিনেট মিছনৰ প্ৰস্তাৱসমূহ লিখা।"),
          Q('s10c2-s7', 7, "১৯৪৭ চনৰ ৩ জুনৰ ঘোষণা-পত্ৰৰ মূল কথাসমূহ লিখা।")
        ])
      ]
    },
    {
      no: 3, title: 'অসমত ব্ৰিটিছ বিৰোধী জাগৰণ আৰু কৃষক বিদ্ৰোহ (Anti-British Awakening and Peasant Revolts in Assam)', kind: 'ইতিহাস (History)',
      context: `Chapter notes (SEBA Class 10 Social Science, History, Chapter 3: Anti-British Awakening and Peasant Revolts in Assam; textbook pages 41-61, exercise on pages 60-61). Write every answer in simple Assamese (Assamese script), exam-friendly: 1 mark = one line, 2 to 3 marks = 3 to 5 lines, 4 to 5 marks = points in a short paragraph.
Key facts (our own notes from the textbook):
Background: After 1826 (Treaty of Yandabo) the British ruled Assam. Early revolts: Gomdhar Konwar (1828-30), Piyali Phukan. Ahom paik system (labour service) was replaced by a money-based revenue system. Land revenue rose again and again, new taxes were added (stamp duty 1858, income tax 1860, licence tax, grazing tax, excise on opium, etc.), land revenue in Assam rose by about 100 per cent between 1854 and 1870. Moneylenders and traders from outside (Marwaris, called Keyas, and Bengalis) charged heavy interest. Opium was freely given at first and later banned; the opium ban hurt peasants. Slavery was abolished in 1843. Bengalis came as clerks and officials; Assamese nobility lost posts and privileges. The cottage industry (silk, cotton) declined because of foreign cloth. Epidemics (cholera, smallpox 1839, 1847, 1852) caused hardship. The textbook quotes Anandaram Dhekial Phukan (1853) who wrote that the new land revenue was too heavy.
Maffat Mills: in 1853 A. J. Moffat Mills, Chief Justice of Calcutta High Court, came to Assam to inquire into the administration. Maniram Dewan met him and gave two petitions.
1857 revolt and Assam: Sepoy Mutiny began on 10 May 1857 at Meerut; leaders included Bahadur Shah II, Nana Saheb, Tantia Tope, Rani Lakshmibai. In Assam the revolt was led by Maniram Dewan (Maniram Barbhandar Barua). Two Indian infantry units were in Assam: 1st Assam Light Infantry at Dibrugarh and 2nd at Guwahati. Maniram: worked as dewan of the Assam Company (1839), resigned in 1844 and started his own tea garden at Cinnamara, Jorhat; lost the post of dewan of the Assam Company; he met Moffat Mills in 1853 and sent petitions to the Government for restoring Ahom rule through Prince Kandarpeswar Singha (grandson of Purandar Singha); he went to Calcutta in 1857, got help from Madhumallik, a Bengali lawyer. Plan: revolt during Durga Puja, arms from Calcutta and sepoys at Dibrugarh, Golaghat; letters sent via Piyali Barua, Dutiram Barua, Maju Barua. In September 1857 Captain Holroyd, Principal Assistant at Sibsagar, caught a letter; Kandarpeswar Singha was arrested on 7 September 1857 and sent to Alipore jail; Maniram and Piyali Barua were arrested, tried by a special court headed by Holroyd and hanged on 26 February 1858 at Jorhat. Madhumallik, Dutiram Barua and Maju Barua were sent to the Andamans or jailed. Kandarpeswar was later allowed to live at Guwahati (1860) and given a pension from 1863.
Causes of failure of the 1857 revolt in Assam: (1) very small number of rebels, mostly in Jorhat and Sibsagar; (2) not enough time/preparation and the plan leaked; (3) Maniram was far from the centre and used letters; (4) middle class and educated Assamese did not support; (5) secrecy was broken; (6) no arms; (7) Indian sepoys in Assam did not join, and no support from Meerut-Delhi-Lucknow.
Significance of 1857 for Assam: first time Assam joined an all-India event; peasant revolts after 1861 were inspired by it; Hindus and Muslims jointly took part, helping nationalism; later fighters were inspired by Maniram Dewan.
Phulaguri Dhawa (1861): Phulaguri in Nagaon district; Tiwa (Lalung) and other peasants grew opium. The British banned opium cultivation in 1861. Peasants gathered in assemblies (raij mel) on 17 September 1861; they refused to pay tax. About 1500 peasants gathered. Lieutenant Singer (assistant commissioner) was killed by the peasants on 18 October 1861. Many peasants were arrested and punished (transportation to Andaman, death). Importance: first peasant revolt of Assam against British economic exploitation; later inspired the Gandhian non-payment of tax.
Raij mel (People's Assembly): village assemblies, led by headmen, to decide matters and to organise peasants against British tax and exploitation; the idea behind peasant resistance.
Nagaon/Rangia (1893-94): Land revenue rose 25 to 50 per cent in 1868-69 and 100 per cent in 1892 (Chief Commissioner Sir William Ward). Peasants in Kamrup, Darrang and Nagaon decided on a No-Campaign (no tax payment). Rangia (Bodia) revolt: 24 December 1893 peasants in Rangia gathered; 10 December 1893 about 3000 farmers sat at Rangia police station; Deputy Commissioner Mc Cabe; tried to coax; arrest on 8 January 1894; police beat; Lachima (Kamrup): 21 January 1894 Mauzadar Dasaram Chowdhury and Mandal Haliram Mishra were beaten and one died; 75 people arrested; 3000 peasants camped near the rest camp; 59 more arrested; 16 people given punishments; Mc Cabe led the police. Patharughat (Mangaldai, Darrang): 28 January 1894; about 2000 peasants gathered near Patharughat; District Commissioner Mr. Anderson; Superintendent of police J. R. Bevington; the police fired; unofficial figure 140 dead, 150 wounded, official 15 dead 37 wounded; 37 tried.
Jaintia revolt: Jaintia kingdom annexed in 1835; British set up courts and imposed taxes (income tax 1860), political agent; people angry; U Kiang Nongbah led the revolt in 1861-62; Jowai assembly on 17 January 1862 (Jowai); British sent 44th Native Infantry and 33rd Bengal Military Police; Brigadier General G. D. Showers took command; U Kiang Nongbah was captured and hanged at Jowai in December 1862; revolt ended in 1863.
North Cachar revolt: Sambhudhan Phonglo led the Dimasa revolt in 1881-82 at Maibang; British had attacked Naga hills. Sambhudhan was killed (some say died) and the revolt ended in failure. Naga revolt (Khonoma): Damant killed in 1878-79, Kohima besieged. 
Manipur revolt 1891: palace revolution in September 1890, Surchandra Singh abdicated (21 September 1890) and Kulachandra Singh became king, with Senapati Tikendrajit (Bir Tikendrajit); Chief Commissioner of Assam J. W. Quinton came to Manipur with troops and was killed with four other British officers in March 1891; the British sent forces; Tikendrajit was arrested and hanged (13 August 1891); Churachand Singh became a minor king (1891). Manipur came under British control.
Model answers (Assamese):
Very short 1: ব্ৰিটিছ শাসনৰ আৰম্ভণিতে পাইকৰ শ্ৰমৰ সলনি ধনৰ ৰূপত খাজনা (ভূমি ৰাজহ) সংগ্ৰহৰ ব্যৱস্থা প্ৰৱৰ্তন কৰা হৈছিল।
Very short 2: ১৮৫৩ চনত মফট মিলছ অসমলৈ আহিছিল।
Very short 3: কেঁৱাসকল (কেঞা) আছিল বহিৰাগত মাৰোৱাৰী ব্যৱসায়ী আৰু মহাজন।
Very short 4: ১৮৫৭ চনত অসমৰ বিদ্ৰোহৰ নেতৃত্ব মণিৰাম দেৱানে দিছিল।
Very short 5: কন্দৰ্পেশ্বৰ সিংহক।
Very short 6: মধুমল্লিক নামৰ বাঙালী মুক্তিয়াৰে।
Very short 7: পিয়লী বৰুৱা।
Very short 8: কেপ্টেইন হলৰয়ডে।
Very short 9: (১) বিদ্ৰোহীৰ সংখ্যা কম আছিল; (২) পৰিকল্পনা গোপন নাথাকিল আৰু অস্ত্ৰ আৰু সময়ৰ অভাৱ আছিল।
Very short 10: ১৮৫৮ চনত ষ্ট্যাম্প কৰ আৰু ১৮৬০ চনত আয়কৰ প্ৰৱৰ্তন কৰা হৈছিল।
Very short 11: (১) ভূমি ৰাজহ বাৰে বাৰে বৃদ্ধি কৰা; (২) নতুন কৰ (গ্ৰেজিং, লাইচেন্স আদি) আৰোপ আৰু দুৰ্ভিক্ষ-মহামাৰীত সহায় নকৰা।
Very short 12: লেফ্টেনেণ্ট সিংগাৰ (সহকাৰী কমিছনাৰ) আছিল।
Very short 13: ফুলগুৰি ধাৱা ১৮৬১ চনত সংঘটিত হৈছিল।
Very short 14: ৰঙিয়া কৃষক বিদ্ৰোহ ১৮৯৩ চনৰ ডিচেম্বৰত আৰম্ভ হৈ ১৮৯৪ চনত চলিছিল।
Very short 15: লচিমা কামৰূপ জিলাত অৱস্থিত।
Very short 16: লচিমাৰ কৃষক বিদ্ৰোহ ১৮৯৪ চনৰ জানুৱাৰীত সংঘটিত হৈছিল।
Very short 17: পথৰুঘাটৰ কৃষক বিদ্ৰোহ ১৮৯৪ চনৰ ২৮ জানুৱাৰীত হৈছিল।
Very short 18: উ কিয়াং নংবাহে ১৮৬১ চনত জয়ন্তীয়া বিদ্ৰোহৰ নেতৃত্ব দিছিল।
Very short 19: ১৮৮১ চনত উত্তৰ কাছাৰৰ জনজাতীয় বিদ্ৰোহৰ নেতৃত্ব শম্ভুধন ফঙলোৱে দিছিল।
Very short 20: ব্ৰিটিছ চৰকাৰে টিকেন্দ্ৰজিতক ফাঁচীৰ দণ্ড দিছিল।
Very short 21: জে. ডব্লিউ. কুইণ্টনক ১৮৯১ চনত মণিপুৰত হত্যা কৰা হৈছিল।
Long 1: ১৮৫৭ চনৰ বিদ্ৰোহৰ কাৰণ: (১) ইষ্ট ইণ্ডিয়া কোম্পানীৰ ৰাজ্য সম্প্ৰসাৰণ নীতি (স্বত্ববিলোপ নীতি); (২) অৰ্থনৈতিক শোষণ আৰু ভাৰী কৰ; (৩) সৈনিকসকলৰ অসন্তোষ (গৰু আৰু গাহৰিৰ চৰ্বি লগা কাৰ্টিজ); (৪) ধৰ্মীয় আৰু সামাজিক হস্তক্ষেপ; (৫) ভাৰতীয় ৰজা-নৱাবৰ অসন্তোষ আৰু ক্ষমতা হেৰুওৱা; (৬) অসমত আহোম ৰাজবংশ আৰু অভিজাতৰ বিশেষাধিকাৰ হেৰুওৱা আৰু নতুন ৰাজহ ব্যৱস্থা।
Long 2: মণিৰাম দেৱান (মণিৰাম বৰভাণ্ডাৰ বৰুৱা) কন্দৰ্পেশ্বৰ সিংহক আহোম সিংহাসনত বহুৱাই ব্ৰিটিছ শাসনৰ অন্ত পেলাবলৈ পৰিকল্পনা কৰিছিল। ১৮৫৩ চনত মফট মিলছৰ আগত আবেদন কৰিছিল। ১৮৫৭ চনত কলিকতাত মধুমল্লিকৰ সহায় লৈছিল, অস্ত্ৰ আৰু সিপাহীৰ সমৰ্থন বিচাৰিছিল, দুৰ্গা পূজাত বিদ্ৰোহৰ আঁচনি লৈছিল। কিন্তু চিঠি ধৰা পৰা বাবে কেপ্টেইন হলৰয়ডে ধৰিলে। ১৮৫৮ চনৰ ২৬ ফেব্ৰুৱাৰীত মণিৰাম আৰু পিয়লী বৰুৱাক জোৰহাটত ফাঁচী দিয়া হয়। তেওঁ অসমৰ প্ৰথম স্বাধীনতা সংগ্ৰামী হিচাপে স্মৰণীয়।
Long 3: বিফলতাৰ কাৰণ: (১) বিদ্ৰোহীৰ সংখ্যা কম আৰু সীমিত অঞ্চলত (জোৰহাট-শিৱসাগৰ); (২) যথেষ্ট সময় আৰু প্ৰস্তুতি নাছিল; (৩) নেতৃত্ব দূৰত আৰু প্ৰশাসনিক দক্ষতা কম; (৪) মধ্যবিত্ত আৰু শিক্ষিত শ্ৰেণীৰ সমৰ্থন নাছিল; (৫) গোপনীয়তা ৰক্ষা কৰিব পৰা নগ'ল; (৬) অস্ত্ৰ-শস্ত্ৰৰ অভাৱ; (৭) অসমৰ সিপাহীয়ে আৰু ভাৰতৰ অন্য অংশই সহায় নকৰিলে।
Long 4: গুৰুত্ব: (১) অসমে প্ৰথমবাৰ সৰ্বভাৰতীয় ঘটনাত অংশ ললে; (২) পিছৰ কৃষক বিদ্ৰোহবোৰক অনুপ্ৰাণিত কৰিলে; (৩) হিন্দু-মুছলমান একে লগে অংশ ল'লে, জাতীয়তাবোধ গঢ় ল'লে; (৪) ভৱিষ্যতৰ স্বাধীনতা সংগ্ৰামীৰ বাবে প্ৰেৰণা হ'ল।
Long 5: ফুলগুৰি ধাৱা: নগাঁৱৰ ফুলগুৰিত তিৱা (লালুং) কৃষকে আফু খেতি কৰিছিল। ১৮৬১ চনত চৰকাৰে আফু খেতি নিষিদ্ধ কৰিলে অসন্তোষ হ'ল। ১৫-১৮ অক্টোবৰত প্ৰায় ১৫০০ কৃষক বাইজমেলত গোট খাই লেফ্টেনেণ্ট সিংগাৰক সন্মুখ কৰিলে আৰু মৃত্যু হ'ল। পিছত বহু কৃষক ধৰা পৰিল আৰু শাস্তি পালে। এইটো অসমৰ প্ৰথম কৃষক বিদ্ৰোহ আৰু বাইজৰ নেতৃত্বত চলা সংগঠিত বিদ্ৰোহ।
Long 6: ১৮৯৪ চনত কামৰূপত কৃষক বিদ্ৰোহ: খাজনা ১০০ শতাংশ বৃদ্ধি হোৱাৰ বিৰুদ্ধে। ডিচেম্বৰ ১৮৯৩ত ৰঙিয়াত আৰম্ভ। লচিমাত ২১ জানুৱাৰী ১৮৯৪ত মৌজাদাৰ আৰু মণ্ডলক বাইজে মাৰপিট কৰে; পুলিচে ধৰি লৈ যায়; হাজাৰ হাজাৰ কৃষক গোট খায়; ডি.চি. মেক কেবে শক্তি প্ৰয়োগ কৰে; ৫৯ জনক গ্ৰেপ্তাৰ কৰে; কিছুজনৰ শাস্তি হয়।
Long 7: পথৰুঘাট (মঙলদৈ, দৰং জিলা): ১৮৯৪ চনৰ ২৮ জানুৱাৰীত প্ৰায় ২০০০ কৃষকে বাইজমেলত গোট খাইছিল। জেলা আয়ুক্ত আৰু পুলিচ অধীক্ষক বেভিংটনে সৈন্য লৈ বাধা দিছিল; কৃষকে লাঠি-ঢাল লৈ প্ৰতিবাদ কৰিলে পুলিচে গুলীচালনা কৰে। চৰকাৰী হিচাপত ১৫ জন মৃত আৰু ৩৭ জন আহত, লোকৰ মতে ১৪০ জন মৃত আৰু ১৫০ জন আহত। ৩৭ জনৰ বিচাৰ হয়।
Long 8: জয়ন্তীয়া বিদ্ৰোহ: ১৮৩৫ চনত ইংৰাজে জয়ন্তীয়া ৰাজ্য দখল কৰে; পাছত আয়কৰ (১৮৬০) আদিৰে অসন্তোষ। ১৮৬১ চনত উ কিয়াং নংবাহৰ নেতৃত্বত বিদ্ৰোহ; ১৮৬২ চনৰ ১৭ জানুৱাৰীত জোৱাইত সভা; ব্ৰিটিছ সৈন্যই কঠোৰ দমন কৰে; কিয়াং নংবাহে ফাঁচীৰ দণ্ড পায়; ১৮৬৩ চনত বিদ্ৰোহ শেষ। (টোকা: পাঠ্যপুথিৰ প্ৰশ্নত '১৮৫০' লিখা আছে, কিন্তু পাঠত ঘটনাটো ১৮৬১-৬৩ত।)
Long 9: ১৮৯০ চনত মণিপুৰ ৰজা সুৰচন্দ্ৰ সিংহৰ বিৰুদ্ধে প্ৰাসাদ বিদ্ৰোহ; কুলচন্দ্ৰ ৰজা হয়; সেনাপতি টিকেন্দ্ৰজিতৰ শক্তিশালী ভূমিকা। ১৮৯১ চনত অসমৰ মুখ্য আয়ুক্ত কুইণ্টনে সেনা লৈ মণিপুৰলৈ আহি টিকেন্দ্ৰজিতক ধৰিবলৈ গ'ল, কিন্তু নিহত হ'ল। ইংৰাজ সেনাই টিকেন্দ্ৰজিতক ধৰি ফাঁচী দিলে (আগষ্ট ১৮৯১)। চূড়াচাঁদ সিংহ নাবালক ৰজা হ'ল আৰু মণিপুৰ ইংৰাজৰ অধীনলৈ গ'ল।
Short notes: 1 ইংৰাজৰ ৰাজহ ব্যৱস্থা: পাইকী প্ৰথা বন্ধ, নগদ ধনত খাজনা, জৰীপ, নতুন কৰ (ষ্ট্যাম্প, আয়কৰ, লাইচেন্স, গ্ৰেজিং), খাজনা ১০০ শতাংশ বৃদ্ধি, মহাজনৰ ঋণ। 2 মণিৰাম দেৱান: আসাম কোম্পানীৰ দেৱান, জোৰহাটত চাহ বাগিচা, ১৮৫৭ বিদ্ৰোহৰ নেতা, ১৮৫৮ত ফাঁচী। 3 ফুলগুৰি ধাৱা: ১৮৬১, নগাঁও, আফু নিষিদ্ধ, সিংগাৰ নিহত। 4 লচিমাৰ কৃষক বিদ্ৰোহ: ১৮৯৪ কামৰূপ, বাইজমেল, খাজনা বৃদ্ধিৰ প্ৰতিবাদ। 5 পথৰুঘাটৰ ৰণ: ২৮ জানুৱাৰী ১৮৯৪, গুলীচালনা, বহুত মৃত্যু। 6 কৃষক বিদ্ৰোহৰ গুৰুত্ব: অসমীয়াই ব্ৰিটিছ শোষণৰ বিৰুদ্ধে সংগঠিত হ'ল, বাইজমেলৰ শক্তি, পিছৰ স্বাধীনতা সংগ্ৰামৰ প্ৰেৰণা, গান্ধীৰ অসহযোগৰ আগজাননী। 7 টিকেন্দ্ৰজিৎ: মণিপুৰৰ সেনাপতি, ১৮৯১ত ব্ৰিটিছ বিৰোধী, ফাঁচী হয় (১৩ আগষ্ট ১৮৯১)।
VERIFY with a teacher: names transcribed from a scan - Lt. Singer vs Herbert Sconce; Jaintia date in the exercise (1850) differs from the text (1861-63).`,
      sections: [
        sec('অতি চমু উত্তৰৰ প্ৰশ্ন (Very Short Answer Questions)', 'assam peasant revolts maniram dewan class 10', [
          Q('s10c3-a1', 1, "ব্ৰিটিছ শাসন প্ৰতিষ্ঠা হোৱাৰ পিছত অসমত ৰাজহ সংগ্ৰহ পদ্ধতি কি পৰিৱৰ্তন হৈছিল?"),
          Q('s10c3-a2', 2, "কোন চনত মফট মিলছ অসমলৈ আহিছিল?"),
          Q('s10c3-a3', 3, "কেঁৱাসকল কোন আছিল?"),
          Q('s10c3-a4', 4, "অসমৰ ১৮৫৭ চনৰ বিদ্ৰোহৰ নেতৃত্ব কোনে দিছিল?"),
          Q('s10c3-a5', 5, "১৮৫৭ চনৰ বিদ্ৰোহত অসমৰ বিদ্ৰোহীসকলে কোন আহোম ৰাজকোঁৱৰক পুনৰাই আহোম সিংহাসনত বহুৱাৰ খুজিছিল?"),
          Q('s10c3-a6', 6, "মণিৰাম দেৱানক কোন বাঙালী মুক্তিয়াৰে সহায় কৰিছিল?"),
          Q('s10c3-a7', 7, "মণিৰাম দেৱানৰ লগত আৰু কোন ফাঁচীকাঠত ওলমিব লগা হৈছিল?"),
          Q('s10c3-a8', 8, "কোনে মণিৰাম দেৱানৰ বিচাৰ কৰিছিল?"),
          Q('s10c3-a9', 9, "অসমৰ ১৮৫৭ চনৰ বিদ্ৰোহৰ বিফলতাৰ দুটা কাৰণ উল্লেখ কৰা।"),
          Q('s10c3-a10', 10, "কোন কোন চনত ষ্ট্যাম্প কৰ আৰু আয়কৰ প্ৰৱৰ্তন কৰা হৈছিল?"),
          Q('s10c3-a11', 11, "ব্ৰিটিছৰ দিনত অসমৰ কৃষকৰ দুৰৱস্থাৰ দুটা কাৰণ লিখা।"),
          Q('s10c3-a12', 12, "লেফ্টেনেণ্ট সিংগাৰ কোন আছিল?"),
          Q('s10c3-a13', 13, "ফুলগুৰি ধাৱা কেতিয়া সংঘটিত হৈছিল?"),
          Q('s10c3-a14', 14, "ৰঙিয়াৰ কৃষক বিদ্ৰোহ কেতিয়া সংঘটিত হৈছিল?"),
          Q('s10c3-a15', 15, "লচিমা ক'ত অৱস্থিত?"),
          Q('s10c3-a16', 16, "লচিমাৰ কৃষক বিদ্ৰোহ কেতিয়া সংঘটিত হৈছিল?"),
          Q('s10c3-a17', 17, "পথৰুঘাটৰ কৃষক বিদ্ৰোহ কেতিয়া হৈছিল?"),
          Q('s10c3-a18', 18, "১৮৬১ চনত জয়ন্তীয়া বিদ্ৰোহৰ নেতৃত্ব কোনে দিছিল?"),
          Q('s10c3-a19', 19, "১৮৮১ চনত উত্তৰ কাছাৰৰ জনজাতীয় বিদ্ৰোহৰ নেতৃত্ব কোনে দিছিল?"),
          Q('s10c3-a20', 20, "টিকেন্দ্ৰজিতক কোনে মৃত্যুদণ্ডে দণ্ডিত কৰিছিল?"),
          Q('s10c3-a21', 21, "জে. ডব্লিউ. কুইণ্টনক কোন চনত হত্যা কৰা হৈছিল?")
        ]),
        sec('দীঘল উত্তৰৰ প্ৰশ্ন (Long Answer Questions)', 'assam 1857 revolt phulaguri patharughat class 10 history', [
          Q('s10c3-b1', 1, "১৮৫৭-৫৮ চনৰ বিদ্ৰোহৰ কাৰণ সম্পৰ্কে চমুকৈ আলোচনা কৰা।"),
          Q('s10c3-b2', 2, "অসমত ১৮৫৭-৫৮ চনৰ বিদ্ৰোহত মণিৰাম দেৱানৰ ভূমিকা সম্পৰ্কে আলোচনা কৰা।"),
          Q('s10c3-b3', 3, "কি কি কাৰণত অসমত ১৮৫৭-৫৮ চনৰ বিদ্ৰোহ ব্যৰ্থ হৈছিল আলোচনা কৰা।"),
          Q('s10c3-b4', 4, "অসমত ১৮৫৭ চনৰ বিদ্ৰোহৰ গুৰুত্ব সম্পৰ্কে আলোচনা কৰা।"),
          Q('s10c3-b5', 5, "ফুলগুৰি ধাৱাৰ ওপৰত এটি টোকা লিখা।"),
          Q('s10c3-b6', 6, "১৮৯৪ চনত উত্তৰ কামৰূপত সংঘটিত হোৱা কৃষক বিদ্ৰোহ সম্পৰ্কে আলোচনা কৰা।"),
          Q('s10c3-b7', 7, "১৮৯৪ চনত পথৰুঘাটত সংঘটিত হোৱা কৃষক বিদ্ৰোহৰ এটি খতিয়ান দাঙি ধৰা।"),
          Q('s10c3-b8', 8, "১৮৫০ চনত ব্ৰিটিছৰ বিৰুদ্ধে জয়ন্তীয়াসকলে কৰা বিদ্ৰোহৰ বিষয়ে এটি টোকা লিখা।"),
          Q('s10c3-b9', 9, "১৮৯১ চনত মণিপুৰত টিকেন্দ্ৰজিতৰ নেতৃত্বত ব্ৰিটিছৰ বিৰুদ্ধে হোৱা বিদ্ৰোহৰ বিষয়ে লিখা।")
        ]),
        sec('চমু টোকা লিখা (Write Short Notes)', 'assam peasant revolts class 10 history', [
          Q('s10c3-c1', 1, "টোকা লিখা: অসমত ইংৰাজে প্ৰৱৰ্তন কৰা ৰাজহ ব্যৱস্থা।"),
          Q('s10c3-c2', 2, "টোকা লিখা: মণিৰাম দেৱান"),
          Q('s10c3-c3', 3, "টোকা লিখা: ফুলগুৰি ধাৱা"),
          Q('s10c3-c4', 4, "টোকা লিখা: লচিমাৰ কৃষক বিদ্ৰোহ"),
          Q('s10c3-c5', 5, "টোকা লিখা: পথৰুঘাটৰ ৰণ"),
          Q('s10c3-c6', 6, "টোকা লিখা: অসমত কৃষক বিদ্ৰোহৰ গুৰুত্ব"),
          Q('s10c3-c7', 7, "টোকা লিখা: টিকেন্দ্ৰজিৎ")
        ])
      ]
    },
    {
      no: 4, title: 'ভাৰতৰ স্বাধীনতা আন্দোলন আৰু অসমত জাতীয় জাগৰণ (Indian Freedom Movement and National Awakening in Assam)', kind: 'ইতিহাস (History)',
      context: `Chapter notes (SEBA Class 10 Social Science, History, Chapter 4: Freedom Movement and National Awakening in Assam; textbook pages 62-80, exercise on pages 79-80). Write every answer in simple Assamese (Assamese script), exam-friendly: 1 mark = one line, 2 to 3 marks = 3 to 5 lines, 4 to 5 marks = points in a short paragraph.
Key facts (our own notes from the textbook):
Background: Treaty of Yandabo (24 February 1826) gave Assam to the British; Company rule 1826-1858, then the Crown. Modern Western education created an educated middle class that became nationalist. In 1836 Bengali was made the language of schools and courts; Assamese was restored in 1873 after a long struggle led by Anandaram Dhekial Phukan, Hemchandra Barua and others; American Baptist missionaries (Nidhi Levi Farwell, Miles Bronson) supported Assamese.
Jnan Pradayini Sabha (1857) was formed by Anandaram Dhekial Phukan and Gunabhiram Barua.
Asamiya Bhasa Unnati Sadhini Sabha (Assamese Literary Society), Calcutta, 1872: formed by Assamese students in Calcutta (Debicharan Baruah, Gunagovind Phukan; Jagannath Baruah and Manik Chandra Baruah also members); aims: literature and language development; also sent a petition to the Viceroy Lord Northbrook for railway links between Assam and Bengal. Active till about 1885. Later, in 1888, the Asamiya Bhasa Unnati Sadhini Sabha was formed again in Calcutta by Hemchandra Goswami, Lakshminath Bezbaruah, Chandra Kumar Agarwala, Kanaklal Baruah, Ramakanta Barkakati and others; Hemchandra Barua's Hemkosh (dictionary) was published through its support; its journal Jonaki began the Jonaki era.
Jonaki era: Jonaki (first editor Chandra Kumar Agarwala) opened a new era of Assamese romantic and nationalist writing; the trio Hemchandra Goswami, Lakshminath Bezbaruah and Chandra Kumar Agarwala. Lakshminath Bezbaruah wrote 'O Mor Apunar Desh' and 'Axom Sangeet'; Ambikagiri Raichoudhury wrote patriotic songs. It gave birth to a sense of nationalism and language pride.
Asom Chatra Sanmilan (1916): first session in Guwahati under Lakshminath Bezbaruah; aims: promote the Assamese language, link students from different schools and colleges; mouthpiece 'Milan'; early leaders included Padmanath Gohain Baruah, Prafulla Chandra Ray, Krishnakanta Sandikoi; promoted education, culture, communal harmony and national consciousness.
Raij Mel (People's Assembly): peasants' assemblies (Tezpur Raij Mel, Nagaon Raij Mel); leaders: Lakshmikanta Barkakati, Haribilas Agarwala, Lambodar Bora, Bhabanicharan Bhattacharya. Aims: abolish grazing tax, reduce land revenue, stop immigration from East Bengal. They opposed British land policy. In 1930-34 the Raij Mels revived under the Assam Pradesh Congress. Sadou Asom Raij Mel Sabha was formed in 1933 (first session 8 April 1933, president Nabin Chandra Bordoloi; 1934 Debgaon session, president Dr Harekrishna Das); demanded 50 per cent reduction in land revenue.
Ahom Sabha: founded in 1893 at Sivasagar under Padmanath Gohain Baruah (secretary for about 40 years); aimed at the political, educational, cultural and economic uplift of Ahoms; opposed opium trade; in 1910 it became the Sadou Asom Ahom Association; demanded separate electorate and reserved seats in the legislature for Ahoms (1930s-40s). After 1941, many members joined Congress; the Ahom Sanmilan was formed; the Ahom Association became weaker after 1950.
Jorhat Sarbajanik Sabha (1884): formed under Jagannath Baruah; founding president Raja Nabanarayan Singha (Majumelia Raja), founding secretary Jagannath Baruah. Aims: inform the Government about the wishes of the people, make Government policy clear to the people, and improve the condition of people. Activities: protested against the Assam Land and Revenue Regulation (1886); in 1892-93 opposed new taxes; in 1893 asked for withdrawal of the opium commission's local representation (to remove opium trade). The Sabha at first opposed the 1905 Partition of Bengal but after Chief Commissioner Fuller's visit (1 November 1905) changed to support (with Manik Chandra Baruah).
Assam Association (1903): founded by Manik Chandra Baruah; first session at Dibrugarh in 1905, president Raja Prabhat Chandra Baruah of Gauripur; vice-president Jagannath Baruah; secretary Manik Chandra Baruah. It acted as the voice of Assam; demanded legislative council representation (1907 memorial), demanded reforms under the Montagu-Chelmsford scheme (1918; sent Nabin Chandra Bordoloi and Prasannakumar Baruah to London in 1917), demanded a university (1920), and in 1921 joined the Non-Cooperation movement and merged with the Congress Assam Provincial Committee.
Assam Pradesh Congress Committee: Assam took part in the Indian National Congress from 1885; the Assam Association sent delegates. In 1921 Nabin Chandra Bordoloi, Chabilal Upadhyay and Krishnakanta Bhattacharya formed the Assam Provincial Congress Committee (special session at Jorhat on 18 April 1921). First president Kuladhar Chaliha, secretary Nabin Chandra Bordoloi. The first formally elected president of the Assam Pradesh Congress Committee was Bishnuram Medhi (president till 1939). Congress held its 41st annual session at Pandu, Guwahati in 1926.
Swadeshi movement and Assam: Partition (16 October 1905) put Assam in 'Eastern Bengal and Assam'; Assam lost its separate identity (Shillong capital moved to Dhaka). Jorhat Sarbajanik Sabha and Assam Association first opposed; later Assamese leaders supported it because they hoped for better opportunities. Padmanath Gohain Baruah, Ambikagiri Raichoudhury and others organised swadeshi propaganda in Guwahati, Tezpur, Dibrugarh, etc.; students took part; people used swadeshi cloth, burnt foreign sugar and cloth; Ambikagiri Raichoudhury wrote the drama 'Bandini Bharat' and formed the secret 'Seva Sangha' with revolutionaries; a plan to kill Fuller failed, Ambikagiri was jailed (1914). Effect: Assamese educational demands: Assamese in the Calcutta University Entrance course, Cotton College as a higher institution, restoring the mauzadari system, etc.; national schools in Sylhet and Cachar.
Non-Cooperation movement and Assam: Gangagobinda Baruah, Tarapraşad Chaliha, Ghanashyam Baruah and Chandranath Sharma led the Assam Association; December 1920 session at Tezpur decided to take part. Kuladhar Chaliha and Nabin Chandra Bordoloi led the Assam Congress; Gandhi visited Assam in August 1921. Students including Lakshmidhar Sharma, Rohini Kanta Hatibaruah, Bimalakanta Barua, and lawyers like Nabin Chandra Bordoloi and Kuladhar Chaliha left jobs and joined. First national school in Guwahati (Tilak Swarbarni / Soubarni school, February 1921, under Rohini Kumar Chaudhury). Effects: opium consumption fell (sale from 1615 maunds in 1920-21 to 993 maunds in 1922-23, revenue fell by about 19 lakh rupees); khadi and charkha; tea garden labourers took part (Chargola exodus, 1921, about 8000 labourers left); Gandhi's slogan 'Gandhi Maharaj ki jai'.
Civil Disobedience and Assam: In 1930 Dandi March; Assam's Congress said the province was not ready, then worked at organising. Students led by Amiya Kumar Das etc. gave up education; Cunningham Circular (1930) stopped students from taking part in politics; students strike; Gauhati students (Brahmaputra valley) boycotted institutions; people stopped using opium and liquor; volunteers formed committees. Leaders: Bishnuram Medhi, Hemchandra Barua, Mohammad Tayyebulla, Ambikagiri Raichoudhury, Tarun Ram Phookan, Rohini Kumar Chaudhury, Nabin Chandra Bordoloi (arrested).
Quit India and Assam: 1942 movement; Assam Congress declared illegal; Kushal Konwar hanged at Sarupathar on a charge of derailing a train; martyrs include Kanaklata Barua of Gohpur (the textbook says she was 14; usual reference is 17); firing in Dhekiajuli, Barpeta, Patacharkuchi and Gohpur; underground leaders Jayaprakash Narayan; Assamese underground leaders Shankar Chandra Baruah, Mahendranath Hazarika, Jyotiprasad Agarwala, Lakshmiprasad Goswami, Brajanath Sharma, Gahan Chandra Goswami; Akal Bajalee; 32 secret volunteer centres set up in 1943; people formed village panchayats and ran local governance in parts of Kamrup, Nagaon, Darrang and Sivasagar.
Bordoloi Ministry: 1946 elections, Congress won 58 of 108 seats in the Assam Legislative Assembly; Gopinath Bordoloi became Premier (Prime Minister) of Assam on 11 February 1946 (cabinet members included Basanta Kumar Das and Bishnuram Medhi). The Cabinet Mission plan placed Assam in Group C with Bengal; Bordoloi and Congress, with Gandhi's support, opposed it and Assam stayed out of Group C. After independence, Assam faced: partition (loss of Sylhet), refugees, the narrow 'Chicken's neck' corridor (about 12 km) connecting Northeast, broken trade and rail links, economic dislocation, and later the 1962 Chinese invasion. Educational institutions started by the Bordoloi ministry: Gauhati University (founded 26 January 1948 under the Gauhati University Act 1947), Assam Medical College (1947), Assam Veterinary College and Assam Agricultural College (1948), Assam Agricultural University (Jorhat, 1969, as the first and only agricultural university in the Northeast).
Assam Medical College: started 1900 in Dibrugarh as the Berry White Medical School (donated Rs 50,000 by Dr John Berry White); renamed Assam Medical College on 3 November 1947. Guwahati Medical College formally started 20 September 1960; Silchar Medical College 1968.
Model answers (Assamese):
Very short 1: ১৮২৬ চনৰ ২৪ ফেব্ৰুৱাৰীত য়াণ্ডাবু সন্ধি স্বাক্ষৰিত হৈছিল।
Very short 2: ১৮২৬ চনৰ পৰা ১৮৫৮ চনলৈ সময়ছোৱাক কোম্পানীৰ আমোল বোলা হয়।
Very short 3: ১৮৩৬ চনত অসমত বাংলা ভাষা প্ৰচলন কৰা হৈছিল।
Very short 4: ১৮৭৩ চনত অসমীয়া ভাষা পুনৰ প্ৰচলন হৈছিল।
Very short 5: অসম ছাত্ৰ সন্মিলনৰ মুখপত্ৰ আছিল 'মিলন'।
Very short 6: বাইজমেলৰ মূল উদ্দেশ্য আছিল কৃষকৰ সমস্যা সমাধান, খাজনা আৰু কৰ হ্ৰাস, চৰণীয়া কৰ বন্ধ আৰু পূৰ্ববংগৰ পৰা অহা ভুমিহীন লোকৰ প্ৰৱেশ ৰোধ আৰু চৰকাৰৰ দমনমূলক নীতিৰ প্ৰতিবাদ।
Very short 7: সদৌ অসম বায়ত সভা ১৯৩৩ চনত গঠন কৰা হৈছিল।
Very short 8: পদ্মনাথ গোহাঁইবৰুৱা আহোম সভাৰ সম্পাদক আছিল।
Very short 9: যোৰহাট সাৰ্বজনিক সভা ১৮৮৪ চনত জগন্নাথ বৰুৱাৰ নেতৃত্বত গঠন কৰা হৈছিল।
Very short 10: অসম প্ৰদেশ কংগ্ৰেছ কমিটিৰ প্ৰথম সভাপতি কুলধৰ চলিহা আৰু সম্পাদক নবীন চন্দ্ৰ বৰদলৈ আছিল।
Very short 11: অসম প্ৰদেশ কংগ্ৰেছ কমিটিয়ে আনুষ্ঠানিকভাৱে নিৰ্বাচিত প্ৰথমজন সভাপতি আছিল বিষ্ণুৰাম মেধি।
Very short 12: ১৯৪৬ চনত গোপীনাথ বৰদলৈ অসমৰ প্ৰথমজন প্ৰধানমন্ত্ৰী হিচাপে নিৰ্বাচিত হৈছিল।
Very short 13: ৰেল বগৰোৱাৰ অভিযোগত কুশল কোঁৱৰক ফাঁচী দিয়া হৈছিল।
Very short 14: ১৯৪৮ চনৰ ২৬ জানুৱাৰীত গুৱাহাটী বিশ্ববিদ্যালয় স্থাপিত হৈছিল।
Very short 15: ১৯৪৭ চনৰ ৩ নৱেম্বৰ তাৰিখে অসম চিকিৎসা মহাবিদ্যালয় আনুষ্ঠানিকভাৱে নামাংকিত হৈছিল।
Very short 16: ১৯৬০ চনৰ ২০ ছেপ্টেম্বৰত গুৱাহাটী চিকিৎসা মহাবিদ্যালয় আনুষ্ঠানিকভাৱে আৰম্ভ হৈছিল।
Short 1: ১৮৭২ চনত কলিকতাত অসমীয়া ছাত্ৰই গঠন কৰা সংগঠন; উদ্দেশ্য অসমীয়া ভাষা-সাহিত্যৰ উন্নতি; দেৱীচৰণ বৰুৱা, গুণগোবিন্দ ফুকন আদি; লৰ্ড নৰ্থব্ৰুকক ৰেল সংযোগৰ বাবে স্মাৰকপত্ৰ; ১৮৮৮ত সভাখন পুনৰ গঠন হৈ জোনাকী জন্ম।
Short 2: জোনাকী যুগৰ জাতীয়তাবাদী উত্থান: হেমচন্দ্ৰ গোস্বামী, লক্ষ্মীনাথ বেজবৰুৱা আৰু চন্দ্ৰ কুমাৰ আগৰৱালা — জোনাকীৰ ত্ৰিমূৰ্তি; কবিতা, গল্প, প্ৰবন্ধত জাতীয়তাবাদ আৰু দেশপ্ৰেম; অসমীয়া ভাষা আৰু সংস্কৃতিৰ প্ৰতি গৌৰৱ।
Short 3: আহোম সভাই পৃথক নিৰ্বাচনমণ্ডল আৰু আইনসভাত সংৰক্ষিত আসন দাবী কৰিছিল। আহোমসকলে সংখ্যালঘু হিচাপে সুৰক্ষা বিচাৰিছিল। ১৯৩০-৪০ ৰ দশকত দাবী জোৰাল হৈছিল।
Short 4: অসম এছোচিয়েচনে বিধান-পৰিষদত অসমৰ প্ৰতিনিধিত্ব, শিক্ষা বিস্তাৰ, বিশ্ববিদ্যালয় আদি দাবী ব্ৰিটিছ চৰকাৰৰ আগত উত্থাপন কৰিছিল।
Short 5: অসহযোগ আন্দোলনত অসমৰ নেতা: নবীন চন্দ্ৰ বৰদলৈ, কুলধৰ চলিহা, তৰুণৰাম ফুকন, গংগাগোবিন্দ বৰুৱা, তাৰাপ্ৰসাদ চলিহা, ঘনশ্যাম বৰুৱা, চন্দ্ৰনাথ শৰ্মা, বিষ্ণুৰাম মেধি আদি।
Short 6: কানিংহাম চাৰ্কুলাৰ (১৯৩০): আইন অমান্য আন্দোলনত ছাত্ৰ অংশগ্ৰহণ কৰাত বাধা দিয়াৰ বাবে ইয়াত নিৰ্দেশ আছিল যে অভিভাৱকৰ লিখিত প্ৰতিশ্ৰুতি নিদিলে বিদ্যালয়ত থকা নহ'ব, জৰিমনা, বৃত্তি বন্ধ। ছাত্ৰই ইয়াৰ বিৰোধিতা কৰি বিদ্যালয় ত্যাগ কৰিছিল।
Short 7: স্বাধীনতাৰ পিছত অসমে বিভাজনৰ প্ৰভাৱ, চিলেটৰ ক্ষতি, উদ্বাস্তু সমস্যা, যোগাযোগ বিচ্ছিন্নতা, অৰ্থনৈতিক বিশৃংখলা, চীনা আক্ৰমণৰ ভাবুকি আদি সমস্যা সন্মুখীন হৈছিল। বৰদলৈয়ে এই সমস্যাবোৰ সমাধান কৰিছিল।
Short 8: ১৯১৩ চনত কবিমগঞ্জত আৰু ১৯২৩ চনত তিতাবৰত কৃষি গৱেষণা কেন্দ্ৰ; ১৯৪৮ চনত যোৰহাটত অসম কৃষি মহাবিদ্যালয় আৰু নগাঁৱত পশু চিকিৎসা মহাবিদ্যালয়; ১৯৬৯ চনত দুয়োখন মহাবিদ্যালয় লগ হৈ অসম কৃষি বিশ্ববিদ্যালয় (যোৰহাট) স্থাপন।
Short 9: ১৯০০ চনত ডিব্ৰুগড়ত ডঃ জন বেৰী হোৱাইটে বেৰী-হোৱাইট মেডিকেল স্কুল স্থাপন কৰে; ১৯৪৭ ৩ নৱেম্বৰত অসম চিকিৎসা মহাবিদ্যালয় নাম পায়।
Long 1: সভাৰ ভূমিকা: কলিকতাত অসমীয়া ছাত্ৰই ১৮৭২ চনত লিটাৰেৰী ছ'চাইটী গঠন কৰে; ১৮৮৮ত অসমীয়া ভাষা উন্নতি সাধিনী সভা গঠিত; হেমকোষৰ প্ৰকাশ; সদস্যই বাংলাৰ আগ্ৰাসনৰ বিৰুদ্ধে ভাষাৰ স্বকীয়তা ৰক্ষা কৰিলে; জোনাকী আলোচনীৰ জৰিয়তে সাহিত্য চৰ্চা; অসমীয়া ভাষাৰ ব্যাকৰণ, অভিধান আদি।
Long 2: ছাত্ৰ সন্মিলন (১৯১৬, লক্ষ্মীনাথ বেজবৰুৱাৰ সভাপতিত্বত গুৱাহাটী): অসমীয়া ভাষাৰ উন্নতি, ছাত্ৰৰ ঐক্য, সাহিত্য-সংস্কৃতিৰ চৰ্চা, মুখপত্ৰ 'মিলন', সাম্প্ৰদায়িক সম্প্ৰীতি আৰু জাতীয় চেতনা গঢ়ি তোলা; পিছত স্বাধীনতা আন্দোলনত ছাত্ৰৰ অংশগ্ৰহণৰ ভেটি।
Long 3: বায়ত সভা: কৃষকৰ সমস্যা সমাধানৰ বাবে তেজপুৰ আৰু নগাঁও বায়ত সভা। উদ্দেশ্য: চৰণীয়া কৰ বন্ধ, খাজনা হ্ৰাস, বহিৰাগতৰ প্ৰৱেশ ৰোধ। ভূমিকা: ব্ৰিটিছ ভূমি নীতিৰ বিৰুদ্ধে প্ৰতিবাদ, বাইজমেল (সদৌ অসম বায়ত সভা, ১৯৩৩), খাজনা ৫০ শতাংশ হ্ৰাসৰ দাবী, আইন অমান্য আন্দোলনত অংশগ্ৰহণ।
Long 4: যোৰহাট সাৰ্বজনিক সভা: ১৮৮৪, জগন্নাথ বৰুৱাৰ নেতৃত্বত। উদ্দেশ্য: ৰাইজৰ আশা-আকাংক্ষা চৰকাৰক জনোৱা, চৰকাৰী নীতি জনসাধাৰণক বুজোৱা, জনসাধাৰণৰ অৱস্থা উন্নত কৰা। কাৰ্যাৱলী: ১৮৮৬ চনৰ ভূমি ৰাজহ আইনৰ প্ৰতিবাদ, ১৮৯২-৯৩ চনৰ কৰ বৃদ্ধিৰ প্ৰতিবাদ, কানি (আফু) নিয়ন্ত্ৰণৰ দাবী, বংগ ভংগ প্ৰথমে বিৰোধিতা কিন্তু ফুলাৰৰ আহ্বানত পিছত সমৰ্থন।
Long 5: আছাম এছোচিয়েচন: ১৯০৩, মাণিক চন্দ্ৰ বৰুৱাৰ নেতৃত্বত; অসমৰ ৰাইজৰ মুখপাত্ৰ; বিধান-পৰিষদত প্ৰতিনিধিত্ব; মণ্টেগু-চেমছফৰ্ড প্ৰস্তাৱৰ সময়ত অসমৰ দাবী লণ্ডনলৈ; বিশ্ববিদ্যালয়ৰ দাবী; ১৯২১ত অসহযোগত যোগদান আৰু কংগ্ৰেছত লীন।
Long 6: অসম প্ৰদেশ কংগ্ৰেছ কমিটি: ১৯২১ চনত নবীন চন্দ্ৰ বৰদলৈ, ছবিলাল উপাধ্যায় আৰু কৃষ্ণকান্ত ভট্টাচাৰ্যই গঠন কৰে (১৮ এপ্ৰিল ১৯২১ যোৰহাটত বিশেষ অধিবেশন)। প্ৰথম সভাপতি কুলধৰ চলিহা, সম্পাদক নবীন চন্দ্ৰ বৰদলৈ। ইয়াৰ ভূমিকা: অসহযোগ, আইন অমান্য, ভাৰত ত্যাগ আন্দোলন সংগঠন, ১৯২৬ পাণ্ডু অধিবেশন, ১৯৪৬ নিৰ্বাচনত বিজয়, বৰদলৈ মন্ত্ৰীসভা গঠন।
Long 7: বংগ ভংগৰ সময়ত অসম 'পূৰ্ববংগ আৰু অসম' প্ৰদেশত। প্ৰথমতে সাৰ্বজনিক সভা আৰু আছাম এছোচিয়েচনে বিৰোধিতা কৰিছিল। স্বদেশী আন্দোলনত অম্বিকাগিৰী ৰায়চৌধুৰী (বন্দিনী ভাৰত নাটক, সেৱা সংঘ), পদ্মনাথ গোহাঁইবৰুৱা আদিয়ে স্বদেশী প্ৰচাৰ, বিদেশী বস্ত্ৰ বৰ্জন, ছাত্ৰ সংগঠন; ফুলাৰক হত্যাৰ চেষ্টা। ফল: অসমীয়া শিক্ষাৰ দাবী, জাতীয় বিদ্যালয়।
Long 8: অসহযোগ: ১৯২০ ডিচেম্বৰ তেজপুৰ অধিবেশনত অসম এছোচিয়েচনে সিদ্ধান্ত; কুলধৰ চলিহা, নবীন বৰদলৈ নেতৃত্ব; ১৯২১ গান্ধীৰ অসম ভ্ৰমণ; ছাত্ৰ-উকীলৰ অংশগ্ৰহণ, বিদেশী বস্ত্ৰ দাহ, জাতীয় বিদ্যালয়, আফুৰ বিক্ৰী হ্ৰাস, চৰগোলাৰ চাহ শ্ৰমিকৰ প্ৰতিবাদ, খাদী আৰু চৰকা, তিলক স্বৰাজ পুঁজি।
Long 9: আইন অমান্য: ১৯৩০, ডাণ্ডি যাত্ৰাৰ পিছত অসমতো আৰম্ভ; কিছু মতভেদ; ছাত্ৰৰ ব্যাপক অংশ, কানিংহাম চাৰ্কুলাৰৰ বিৰোধিতা, শিক্ষানুষ্ঠান বৰ্জন, আফু-মদ বিক্ৰী বিৰোধ, ৫০% খাজনা হ্ৰাসৰ দাবী, বন আইন ভংগৰ চেষ্টা, নেতাৰ গ্ৰেপ্তাৰ।
Long 10: ভাৰত ত্যাগ: ১৯৪২ আগষ্ট, অসমত কংগ্ৰেছ অবৈধ, সভা-হৰতাল নিষিদ্ধ, অহিংস শোভাযাত্ৰা পিছত কিছু ঠাইত হিংসা, বেলপথ ধ্বংস, থানা আক্ৰমণ, গুলীচালনাত ২৭ জন শ'হীদ (পাঠ্য মতে), কনকলতা বৰুৱা, কুশল কোঁৱৰৰ ফাঁচী, আত্মগোপনকাৰী নেতা আৰু অকল বজালী ৩২ শিবিৰ, চৰকাৰৰ কঠোৰ দমন।
Long 11: বৰদলৈ মন্ত্ৰীসভাই অসম কৃষি মহাবিদ্যালয় (জোৰহাট, ১৯৪৮) আৰু পশু চিকিৎসা মহাবিদ্যালয় (নগাঁও), গুৱাহাটী বিশ্ববিদ্যালয় (১৯৪৮), অসম চিকিৎসা মহাবিদ্যালয় (ডিব্ৰুগড়, ১৯৪৭) স্থাপনত অৰিহণা যোগায়। পিছত ১৯৬৯ত অসম কৃষি বিশ্ববিদ্যালয়, ১৯৬০ত গুৱাহাটী চিকিৎসা মহাবিদ্যালয়, ১৯৬৮ত শিলচৰ মেডিকেল কলেজ।
VERIFY with a teacher: some names and dates above were read from scanned pages (Kanaklata's age 14 in the textbook vs 17 usually; Kushal Konwar's hanging year not read; the Jonaki year); long answers are our own summaries of the textbook text.`,
      sections: [
        sec('অতি চমু উত্তৰৰ প্ৰশ্ন (Very Short Answer Questions)', 'assam national awakening freedom movement class 10', [
          Q('s10c4-a1', 1, "য়াণ্ডাবু সন্ধি কেতিয়া হৈছিল?"),
          Q('s10c4-a2', 2, "কোম্পানীৰ আমোল বুলিলে কোনটো সময় বুজোৱা হয়?"),
          Q('s10c4-a3', 3, "অসমত বাংলা ভাষা প্ৰচলন কেতিয়া হৈছিল?"),
          Q('s10c4-a4', 4, "বাংলা ভাষাৰ ঠাইত অসমত অসমীয়া ভাষাৰ পুনৰ প্ৰচলন কেতিয়া হৈছিল?"),
          Q('s10c4-a5', 5, "অসম ছাত্ৰ সন্মিলনৰ মুখপত্ৰখন কি আছিল?"),
          Q('s10c4-a6', 6, "বায়ত সভাসমূহৰ মূখ্য উদ্দেশ্য কি আছিল?"),
          Q('s10c4-a7', 7, "সদৌ অসম বায়ত সভা গঠন কেতিয়া হৈছিল?"),
          Q('s10c4-a8', 8, "আহোম সভাৰ সম্পাদক কোন আছিল?"),
          Q('s10c4-a9', 9, "যোৰহাট সাৰ্বজনিক সভা কেতিয়া আৰু কাৰ নেতৃত্বত গঠন কৰা হৈছিল?"),
          Q('s10c4-a10', 10, "অসম প্ৰদেশ কংগ্ৰেছ কমিটিৰ প্ৰথম সভাপতি আৰু সম্পাদক কোন আছিল?"),
          Q('s10c4-a11', 11, "অসম প্ৰদেশ কংগ্ৰেছ কমিটিৰ আনুষ্ঠানিকভাৱে নিৰ্বাচিত প্ৰথমজন সভাপতি কোন আছিল?"),
          Q('s10c4-a12', 12, "অসমৰ প্ৰথম প্ৰধানমন্ত্ৰী কোন আছিল আৰু কেতিয়া নিৰ্বাচিত হৈছিল?"),
          Q('s10c4-a13', 13, "কুশল কোঁৱৰক কি অপৰাধত ফাঁচী দিয়া হৈছিল?"),
          Q('s10c4-a14', 14, "গুৱাহাটী বিশ্ববিদ্যালয় কেতিয়া স্থাপিত হৈছিল?"),
          Q('s10c4-a15', 15, "অসম চিকিৎসা মহাবিদ্যালয় আনুষ্ঠানিকভাৱে কেতিয়া নামাংকিত হয়?"),
          Q('s10c4-a16', 16, "গুৱাহাটী চিকিৎসা মহাবিদ্যালয় কেতিয়া আনুষ্ঠানিকভাৱে আৰম্ভ হয়?")
        ]),
        sec('চমু উত্তৰৰ প্ৰশ্ন (Short Answer Questions)', 'assam awakening associations class 10 history', [
          Q('s10c4-b1', 1, "'অসমীয়া লিটাৰেৰী ছ'চাইটী'ৰ বিষয়ে চমুকৈ লিখা।"),
          Q('s10c4-b2', 2, "জোনাকী যুগৰ উল্লেখযোগ্য জাতীয়তাবাদী উত্থানৰ এটা চমু আভাস দিয়া।"),
          Q('s10c4-b3', 3, "আহোম সভাৰ ৰাজনৈতিক দাবী সম্পৰ্কে চমুকৈ লিখা।"),
          Q('s10c4-b4', 4, "আছাম এছোচিয়েচনে ব্ৰিটিছ চৰকাৰৰ ওচৰত উত্থাপন কৰা বিষয়সমূহ কি আছিল?"),
          Q('s10c4-b5', 5, "অসমত অসহযোগ আন্দোলনৰ নেতৃত্ব দিয়া অসমীয়া নেতাসকলৰ বিষয়ে উল্লেখ কৰা।"),
          Q('s10c4-b6', 6, "কানিংহাম চাৰ্কুলাৰৰ বিষয়ে লিখা।"),
          Q('s10c4-b7', 7, "গোপীনাথ বৰদলৈ মন্ত্ৰীসভাই স্বাধীনতাৰ পিছত মুখামুখি হোৱা সমস্যাৰ বিষয়ে চমুকৈ লিখা।"),
          Q('s10c4-b8', 8, "অসম কৃষি বিশ্ববিদ্যালয় প্ৰতিষ্ঠাৰ চমু ইতিহাস লিখা।"),
          Q('s10c4-b9', 9, "অসম চিকিৎসা মহাবিদ্যালয় প্ৰতিষ্ঠাৰ চমু ইতিহাস লিখা।")
        ]),
        sec('দীঘল উত্তৰৰ প্ৰশ্ন (Long Answer Questions)', 'assam non cooperation civil disobedience quit india class 10 history', [
          Q('s10c4-c1', 1, "অসমীয়া ভাষা উন্নতি সাধিনী সভাৰ ভূমিকা আৰু কাৰ্যাৱলীৰ বিষয়ে আলোচনা কৰা।"),
          Q('s10c4-c2', 2, "অসম ছাত্ৰ সন্মিলনৰ অৰদানৰ বিষয়ে লিখা।"),
          Q('s10c4-c3', 3, "বায়ত সভাসমূহৰ উদ্দেশ্য আৰু ভূমিকা সম্পৰ্কে এটি খতিয়ান দাঙি ধৰা।"),
          Q('s10c4-c4', 4, "যোৰহাট সাৰ্বজনিক সভাৰ উদ্দেশ্য আৰু কাৰ্যাৱলী সম্পৰ্কে লিখা।"),
          Q('s10c4-c5', 5, "আছাম এছোচিয়েচনৰ ব্ৰিটিছ শাসনাধীন অসম সমাজ সংস্কাৰৰ বাবে আগবঢ়োৱা অৱদান সম্পৰ্কে লিখা।"),
          Q('s10c4-c6', 6, "অসম প্ৰদেশ কংগ্ৰেছ কমিটিৰ জন্ম আৰু মুখ্য ভূমিকাৰ সম্পৰ্কে সংক্ষিপ্ত বিৱৰণ দিয়া।"),
          Q('s10c4-c7', 7, "স্বদেশী আন্দোলনত অসমৰ ভূমিকাৰ বিষয়ে সংক্ষিপ্ত বিৱৰণ দিয়া।"),
          Q('s10c4-c8', 8, "অসহযোগ আন্দোলনত অসমৰ ভূমিকা সম্পৰ্কে এটি খতিয়ান দাঙি ধৰা।"),
          Q('s10c4-c9', 9, "আইন অমান্য আন্দোলনত অসমৰ ভূমিকা সম্পৰ্কে এটি খতিয়ান দাঙি ধৰা।"),
          Q('s10c4-c10', 10, "অসমত ভাৰত ত্যাগ আন্দোলনৰ এটি খতিয়ান দাঙি ধৰা।"),
          Q('s10c4-c11', 11, "বৰদলৈ মন্ত্ৰীসভাৰ নেতৃত্বত অসমত স্থাপিত হোৱা শিক্ষানুষ্ঠানসমূহৰ এটি সংক্ষিপ্ত বিৱৰণ দিয়া।")
        ])
      ]
    },
    {
      no: 5, title: 'ভাৰত আৰু উত্তৰ-পূৰ্বাঞ্চলৰ সাংস্কৃতিক ঐতিহ্য (Cultural Heritage of India and the North-East)', kind: 'ইতিহাস (History)',
      context: `Chapter notes (SEBA Class 10 Social Science, History, Chapter 5: Cultural Heritage of India and the North-East; textbook pages 81-106, exercise on pages 103-106). Write every answer in simple Assamese (Assamese script), exam-friendly: 1 mark = one line, 2 to 3 marks = 3 to 5 lines, 4 to 5 marks = points in a short paragraph.
Key facts (our own notes from the textbook):
Origins: Indus (Sindhu) civilisation, about 4th-3rd millennium BCE (the textbook says urban phase developed in the 4th/3rd millennium BCE); sites Harappa and Mohenjo-daro; spread to the Ganga valley in the east (up to Alamgirpur, Meerut). Seals with pashupati figure, shiva-linga-like stones, mother goddess figurines, swastika seals; people worshipped nature and animals. Vedic age began about 1500 BCE after the Indus decline; Rigveda (earliest, composed about 1500-1000 BCE) is the oldest religious text; four Samhitas: Rig, Yajur, Sama, Atharva; later Brahmanas, Aranyakas and Upanishads; Ramayana and Mahabharata were composed in the later Vedic age. Races: Negrito, Proto-Australoid (Austric), Mongoloid, Mediterranean (Dravidian), Western brachycephals, Nordic (Aryans). Austrics gave rice cultivation, banana, coconut, betel, cotton thread, and use of bow-and-arrow style; Austric-speaking tribe in the North-East: Khasi. Foreign peoples who came after the 6th century BCE: Greeks, Shakas, Huns, Turks-Afghans, Mughals, Portuguese, Dutch, French, British. The Indian Constitution lists 22 scheduled languages.
Features: Cultural pluralism (multiculturalism) and 'unity in diversity' (term popularised by Jawaharlal Nehru's Discovery of India). Religious tolerance: Ashoka's 12th Rock Edict honoured all sects. Geography (Himalaya, rivers, plains, coasts) shaped culture. The national emblem motto 'Satyameva Jayate' is from the Mundaka Upanishad.
Literature: Vedas, Brahmanas, Aranyakas, Upanishads, Ramayana, Mahabharata, Gita, Puranas, Vedangas; Kautilya's Arthashastra (politics); Charaka Samhita and Sushruta Samhita (medicine); Kalidasa, Sudraka, Banabhatta; philosophers Kapila, Patanjali, Gautama, Badarayana, Kanada, Jaimini, Ramanuja, Madhvacharya; scientists Aryabhata, Varahamihira, Brahmagupta, Bhaskaracharya; Kalhana's Rajatarangini (history); Tamil Sangam literature. 'Ahimsa paramo dharma', 'Vasudhaiva kutumbakam' (Mahopanishad), 'Asato ma sadgamaya'.
Architecture: Temples, mosques, tombs. Stupa at Sanchi, Ajanta and Ellora caves, Taj Mahal are UNESCO World Heritage Sites. Temple styles: Nagara (north), Dravida (south), Vesara (mixed). Turkish-Afghan and Mughal architecture used the Persian arch and dome. Sculpture: Gandhara school (Greco-Roman influence), Mathura school (indigenous), Amaravati school; Ashoka pillar; Buddha statues; Gupta period peak. Painting: wall painting (Ajanta in Maharashtra, Bagh in Madhya Pradesh, Sittanavasal in Tamil Nadu) and miniatures; six limbs (shadanga) of painting; Mughal miniatures under Akbar, Jahangir, Shah Jahan (Baburnama, Akbarnama, Jahangirnama, Dastan-e-Amir Hamza). Music and dance: Bharata Muni's Natyashastra (written between 200 BCE and 200 CE; 6000 shlokas); Samaveda hymns sung; Hindustani and Carnatic music; eight classical dances: Kathakali (Kerala), Mohiniattam (Kerala), Bharatanatyam (Tamil Nadu), Kuchipudi (Andhra), Odissi (Odisha), Kathak (north India), Sattriya (Assam), Manipuri (Manipur). Yoga: Patanjali's Yogasutra; Ashtanga yoga (yama, niyama, asana, pranayama, pratyahara, dharana, dhyana, samadhi); 21 June is International Yoga Day (declared by the UN in 2015).
North-East: eight states: Arunachal Pradesh, Assam, Manipur, Meghalaya, Mizoram, Nagaland, Tripura (and Sikkim, added to the North-Eastern Council). Borders Bhutan, China, Myanmar, Bangladesh. Nagaland: Hornbill festival (named after the hornbill bird), Rani Gaidinliu's Heraka movement in Manipur-Nagaland to revive the old religion. Meitei of Manipur: Vaishnavism after Chaitanya, Manipuri dance. Mizo: 'Mizo' means hill people; Chapchar Kut festival; Cheraw dance; Mizo society patrilineal. Meghalaya: Khasi, Garo, Jaintia; matrilineal society; Shifting (jhum) cultivation common in hill states.
Assam: ancient names Pragjyotisha and Kamarupa, named in the Ramayana, Mahabharata, Vishnu Purana, Kalika Purana, Yogini Tantra and Hiuen Tsang's account; the name Assam may come from Ahom (A-cham, 'unequalled' / 'Shan'); Assam (Ahom) rule 1228-1826. Literature: Charyapada (Buddhist Siddhacharya songs, about 10th-12th century) as early Assamese literature; Hema Saraswati, Kaviratna Saraswati, Harihara Vipra, Madhava Kandali (translated Saptakanda Ramayana under the patronage of Mahamanikya, Barahi king); Sankardeva (Kirtan Ghosa, Borgeet, Ankiya Nat; Chihnajatra), Madhavadeva (Namghosa, Borgeet), Bhattadeva's prose (Katha Gita, Katha Bhagavata, Ratnavali). Buranji (Ahom chronicles) is an important historical literature. Modern: Arunodoi (1846, first Assamese periodical, American Baptist Mission). Religion: majority Hindu; Shakta, Shaiva, Vaishnava; Kamakhya temple; Ajan Pir (Azan Fakir, Sufi saint, came to Assam in the 17th century; composed zikirs and jaris); Hajo Poa Mecca; Buddhist (Tai-Khamti etc.). Painting: Chitra Bhagavata, Gita Govinda, Hastividyarnava (Dilbar and Dosai the painters), Sachi-pat puthi, Kumar Haran, Shankhachur Badh; sculpture at Deopahar, Madan Kamdev, Dah Parbatia (stone doorframe, Gupta period, 6th century), Umananda, Navagraha. Architecture: Ahom brick-and-lime; Talatal Ghar (Rudra Singha, started Swargadeo Rudra Singha, completed by Siva Singha / Rajeswar Singha), Rang Ghar (Pramatta Singha, Sivasagar), Kareng Ghar, Sivadol. Chang Ghar (chang house), Sivasagar. Chaukhamba. Chang Phukan. Folk culture: Bihu (Bohag/Rongali, Kati/Kongali, Magh/Bhogali), Husori, Ojapali (Vyas Oja, Sukannani Oja), Bihu dance, Bodo's Bagurumba, Tiwa dance, Karbi dance, Deori dance Lok-sangeet: Biya-nam, Kamrupi lokgeet, Goalporiya lokgeet (Pratima Barua Pandey received Padma Shri; Khagen Mahanta, Bameswar Pathak), Dhai-nam, Tokari geet.
Model answers (Assamese): (the 30 very short answers from the textbook text)
Very short 1: সিন্ধু সভ্যতা গংগা উপত্যকাৰ আলমগীৰপুৰ (মীৰাট) লৈ বিস্তৃত আছিল।
Very short 2: খ্ৰীষ্টপূৰ্ব ৩০০০ - ২৫০০ মানৰ ভিতৰত।
Very short 3: খ্ৰীষ্টপূৰ্ব ১৫০০ - ১০০০ মানৰ ভিতৰত ঋকবেদ ৰচিত হৈছিল।
Very short 4: মুণ্ডক উপনিষদৰ পৰা।
Very short 5: কৌটিল্যৰ অৰ্থশাস্ত্ৰ।
Very short 6: ডিস্কভাৰী অৱ ইণ্ডিয়া (জৱাহৰলাল নেহৰুৰ ৰচনা)।
Very short 7: গান্ধাৰ শৈলীত।
Very short 8: খ্ৰীষ্টপূৰ্ব ২০০ পৰা খ্ৰীষ্টীয় ২০০ মানৰ ভিতৰত।
Very short 9: ৬০০০ শ্লোক।
Very short 10: ৰাণী গাইদিনলিউৱে নাগালেণ্ডৰ পৰম্পৰাগত ধৰ্মবিশ্বাস আৰু সংস্কৃতি পুনৰ প্ৰতিষ্ঠা কৰিবলৈ গঢ়ি তোলা আন্দোলন।
Very short 11: হৰ্ণবিল (এবিধ পক্ষী) নামৰ পক্ষীৰ নামত।
Very short 12: মিজোৰামৰ।
Very short 13: 'পাহাৰৰ বাসিন্দা'।
Very short 14: মেঘালয়ত।
Very short 15: ৰাধা-কৃষ্ণ আৰু কৃষ্ণলীলাক আলম কৰি।
Very short 16: প্ৰাগজ্যোতিষ আৰু কামৰূপ।
Very short 17: 'আ-চাম' (অসম) বা 'চাম' শব্দৰ পৰা।
Very short 18: বৌদ্ধ সহজযান পন্থীৰ গীত।
Very short 19: দশম-দ্বাদশ শতিকাত।
Very short 20: বৰাহী ৰজা মহামাণিক্যৰ পৃষ্ঠপোষকতাত।
Very short 21: হেম সৰস্বতী, ৰুদ্ৰ কন্দলি, হৰিহৰ বিপ্ৰ, কবিৰত্ন সৰস্বতী আদিয়ে।
Very short 22: কবিৰত্ন সৰস্বতী আৰু হেম সৰস্বতী আদি; (পাঠ্যত সাধাৰণতে শংকৰদেৱ) ।
Very short 23: আজানপীৰ এজন সুফী সাধক আছিল।
Very short 24: সপ্তদশ শতিকাত।
Very short 25: গুপ্ত যুগত (খ্ৰীষ্টীয় ষষ্ঠ শতিকা)।
Very short 26: চাংকং ফুকন বুৰঞ্জী লিখাৰ দায়িত্বত আছিল।
Very short 27: প্ৰতিমা পাণ্ডে বৰুৱা (পদ্মশ্ৰী)।
Very short 28: অৰুণোদই।
Very short 29: খাচী।
Very short 30: (ক) কৌটিল্য, (খ) সুকুমাৰ বৰকাইথ, (গ) শংকৰদেৱ, (ঘ) মাধৱদেৱ, (ঙ) শংকৰদেৱ, (চ) শংকৰদেৱ, (ছ) মাধৱদেৱ, (জ) ভট্টদেৱ, (ঝ) কহলন, (ঞ) জৱাহৰলাল নেহৰু ('ভাৰত সন্ধান') — VERIFY.
Short and long answers: summarise from the notes above in 3-5 lines (short) or 8-12 lines with points (long).
VERIFY with a teacher: the very short answers 22, 25 and 30 were reconstructed from our notes; confirm them with the textbook before exams.
`,
      sections: [
        sec('অতি চমু উত্তৰৰ প্ৰশ্ন (Very Short Answer Questions)', 'cultural heritage of india class 10 history', [
          Q('s10c5-a1', 1, "সিন্ধু সভ্যতা পূব সীমা গাংগেয় উপত্যকাৰ কোন ঠাইলৈ বিস্তৃত আছিল?"),
          Q('s10c5-a2', 2, "সিন্ধু সভ্যতাৰ নাগৰিক সংস্কৃতিৰ বিকাশ কেতিয়া হৈছিল?"),
          Q('s10c5-a3', 3, "ঋকবেদৰ আনুমানিক ৰচনা কাল কি?"),
          Q('s10c5-a4', 4, "ভাৰতৰ ৰাষ্ট্ৰীয় প্ৰতীকত থকা 'সত্যমেৱ জয়তে' এই বাক্যশাৰী মূলতঃ কোনখন গ্ৰন্থৰ পৰা লোৱা হৈছে?"),
          Q('s10c5-a5', 5, "প্ৰাচীন ভাৰতত ৰচিত ৰাজনীতি বিজ্ঞান বিষয়ক বিখ্যাত গ্ৰন্থখনৰ নাম কি?"),
          Q('s10c5-a6', 6, "'বিবিধতাৰ মাজত একতা' (Unity in Diversity) এই বাক্যাংশ কোনখন গ্ৰন্থৰ জৰিয়তে স্থায়িত্ব লাভ কৰিলে?"),
          Q('s10c5-a7', 7, "ভাৰতৰ ভাস্কৰ্য শিল্পকলাৰ কোনটো শৈলীত গ্ৰীক-ৰোমান কলা-কৌশল প্ৰয়োগ হৈছিল?"),
          Q('s10c5-a8', 8, "ভৰত মুনিৰ নাট্যশাস্ত্ৰ কেতিয়া ৰচিত হৈছিল?"),
          Q('s10c5-a9', 9, "ভাৰতৰ নাট্যশাস্ত্ৰত কিমানটা শ্লোক আছে?"),
          Q('s10c5-a10', 10, "হেৰাকা আন্দোলন কি?"),
          Q('s10c5-a11', 11, "নাগালেণ্ডৰ 'হৰ্ণবিল' উৎসৱ কি জীৱৰ নামত উৎসৰ্গিত?"),
          Q('s10c5-a12', 12, "'চপচৰ কুট' কোন ৰাজ্যৰ পৰম্পৰাগত উৎসৱ?"),
          Q('s10c5-a13', 13, "মিজো শব্দৰ অৰ্থ কি?"),
          Q('s10c5-a14', 14, "উত্তৰ-পূৰ্বাঞ্চলৰ কোন ৰাজ্যত মাতৃতান্ত্ৰিক সমাজ ব্যৱস্থা প্ৰচলিত?"),
          Q('s10c5-a15', 15, "মণিপুৰী নৃত্য কি মূল বিষয়বস্তুক আলম কৰি গঢ়ি উঠিছে?"),
          Q('s10c5-a16', 16, "অসমৰ প্ৰাচীন নাম কি আছিল?"),
          Q('s10c5-a17', 17, "কি বড়োমূলীয় শব্দৰ পৰা অসম নামটোৰ উৎপত্তি হোৱা বুলি অনুমান কৰা হয়?"),
          Q('s10c5-a18', 18, "চৰ্যাপদ মানে কি?"),
          Q('s10c5-a19', 19, "চৰ্যাপদ কেতিয়া ৰচিত হৈছিল?"),
          Q('s10c5-a20', 20, "মাধৱ কন্দলিয়ে কাৰ পৃষ্ঠপোষকতা লাভ কৰি সপ্তকাণ্ড ৰামায়ণ অনুবাদ কৰিছিল?"),
          Q('s10c5-a21', 21, "অসমৰ গদ্য সাহিত্যৰ সূচনা কোনে কৰিছিল?"),
          Q('s10c5-a22', 22, "জিকিৰ আৰু জাৰি কোনে ৰচনা কৰিছিল?"),
          Q('s10c5-a23', 23, "আজানপীৰ কোন?"),
          Q('s10c5-a24', 24, "আজানপীৰ কেতিয়া অসমলৈ আহিছিল?"),
          Q('s10c5-a25', 25, "দ-পৰ্বতীয়াৰ শিলৰ তোৰণখন কেতিয়া নিৰ্মিত হৈছিল?"),
          Q('s10c5-a26', 26, "চাংকং ফুকন কি দায়িত্বৰ ন্যস্ত আছিল?"),
          Q('s10c5-a27', 27, "লোক সংগীত আগবঢ়োৱা অৱদানৰ বাবে অসমৰ কোন শিল্পীক পদ্মশ্ৰী সন্মান প্ৰদান কৰা হৈছিল?"),
          Q('s10c5-a28', 28, "অসমৰ প্ৰথম বাৰ্তালোচনীখনৰ নাম কি?"),
          Q('s10c5-a29', 29, "উত্তৰ-পূৰ্বাঞ্চলৰ অষ্ট্ৰিক নৃ-গোষ্ঠীৰ অন্তৰ্ভুক্ত জনজাতিটো কি?"),
          Q('s10c5-a30', 30, "বচয়িতাসকলৰ নাম লিখা: (ক) অৰ্থশাস্ত্ৰ, (খ) হস্তিবিদ্যাৰ্ণৱ, (গ) কীৰ্তন, (ঘ) নামঘোষা, (ঙ) চোৱধৱা পিম্পৰা গুচোৱা, (চ) কালিয় দমন, (ছ) বামবিজয়, (জ) কথাগীতা, (ঝ) বাজতবঙ্গিনী, (ঞ) ভাৰত সম্ভেদ।")
        ]),
        sec('চমু উত্তৰৰ প্ৰশ্ন (Short Answer Questions)', 'cultural heritage north east india class 10', [
          Q('s10c5-b1', 1, "খ্ৰীষ্টীয় ষষ্ঠ শতিকাৰ পিছত ভাৰতলৈ অহা দুটা বিদেশী জাতিৰ নাম লিখা।"),
          Q('s10c5-b2', 2, "সিন্ধু উপত্যকাত আৱিষ্কৃত হোৱা ধৰ্মীয় উদ্দেশ্যে ব্যৱহৃত দুটা মূৰ্তিৰ নাম লিখা।"),
          Q('s10c5-b3', 3, "অষ্ট্ৰিকসকলে ভাৰতীয় সংস্কৃতিলৈ আগবঢ়োৱা দুটা অৱদান উল্লেখ কৰা।"),
          Q('s10c5-b4', 4, "ভাৰতীয় সংস্কৃতিৰ বৰ্ণাঢ্যতা সৃষ্টিত ভৌগোলিক পৰিস্থিতিয়ে কি দৰে ভূমিকা গ্ৰহণ কৰিছে?"),
          Q('s10c5-b5', 5, "বেদৰ চাৰিখন সংহিতাৰ নাম লিখা।"),
          Q('s10c5-b6', 6, "অশোকৰ দ্বাদশ মুখ্য শিলা-লিপিত ধৰ্মীয় উদাৰতাৰ বিষয়ে কি কথা লিখা আছে?"),
          Q('s10c5-b7', 7, "সাংস্কৃতিক বহুত্ববাদ মানে কি?"),
          Q('s10c5-b8', 8, "ভাৰতৰ প্ৰাচীন যুগৰ দুগৰাকী বিজ্ঞানীৰ নাম লিখা।"),
          Q('s10c5-b9', 9, "প্ৰাচীন ভাৰতৰ দুখন চিকিৎসা-শাস্ত্ৰৰ নাম লিখা।"),
          Q('s10c5-b10', 10, "ভাৰতীয় চিত্ৰকলাক কি কি ভাগত ভগাব পাৰি?"),
          Q('s10c5-b11', 11, "চিত্ৰকলাৰ প্ৰতি পৃষ্ঠপোষকতা আগবঢ়োৱা দুগৰাকী মোগল বাদছাহৰ নাম লিখা।"),
          Q('s10c5-b12', 12, "ক্ষুদ্ৰাকাৰ চিত্ৰযুক্ত অসমৰ দুখন সাঁচিপতীয়া পুথিৰ নাম লিখা।"),
          Q('s10c5-b13', 13, "হস্তিবিদ্যাৰ্ণৱ গ্ৰন্থখনৰ চিত্ৰকৰ দুগৰাকীৰ নাম লিখা।"),
          Q('s10c5-b14', 14, "ঝুম খেতি মানে কি বুজা?"),
          Q('s10c5-b15', 15, "জেং বিহু মানে কি?"),
          Q('s10c5-b16', 16, "ওজাপালিৰ দুটা ভাগৰ নাম লিখা।"),
          Q('s10c5-b17', 17, "প্ৰাচীন ভাৰতবৰ্ষৰ দুগৰাকী দাৰ্শনিকৰ নাম লিখা।"),
          Q('s10c5-b18', 18, "আহোম ৰাজত্ব কালত বচিত দুখন বুৰঞ্জীৰ নাম লিখা।"),
          Q('s10c5-b19', 19, "বিহুৰ সমধৰ্মী হিচাপে নামনি অসমত উদযাপিত দুটা দুটা স্থানীয় উৎসৱ উল্লেখ কৰা।"),
          Q('s10c5-b20', 20, "দবণ্ডৰ দুবিধ লোক নৃত্যৰ নাম উল্লেখ কৰা।"),
          Q('s10c5-b21', 21, "ভাৰতত থকা মূল নৃ-গোষ্ঠী কেইটা কি কি?"),
          Q('s10c5-b22', 22, "ভাৰতীয় সাংস্কৃতিক অনৈক্যৰ মাজত একতা সৃষ্টিকাৰী তিনিটা কাৰক উল্লেখ কৰা।"),
          Q('s10c5-b23', 23, "প্ৰাচীন ভাৰতৰ স্থাপত্য নিদৰ্শন সমূহক ঘাইকৈ কি কি ভাগত ভগোৱা হৈছে?"),
          Q('s10c5-b24', 24, "UNESCO ৰ দ্বাৰা বিশ্ব ঐতিহ্য ক্ষেত্ৰ হিচাপে তালিকাভুক্ত হোৱা ভাৰতৰ তিনিটা স্থাপত্য উল্লেখ কৰা।"),
          Q('s10c5-b25', 25, "ভাৰতৰ ভাস্কৰ্য শিল্পৰ ক্ষেত্ৰত কি কি মূৰ্তি নিৰ্মাণ কৰা হৈছিল?"),
          Q('s10c5-b26', 26, "ভাৰতৰ ভাস্কৰ্য শিল্প-কলাৰ তিনিটা প্ৰধান শৈলী কি কি?"),
          Q('s10c5-b27', 27, "দেৱাল চিত্ৰ নিদৰ্শন থকা ভাৰতৰ তিনিখন ঠাইৰ নাম উল্লেখ কৰা।"),
          Q('s10c5-b28', 28, "মোগল যুগৰ ক্ষুদ্ৰাকাৰ চিত্ৰ সম্বলিত তিনিখন গ্ৰন্থৰ নাম লিখা।"),
          Q('s10c5-b29', 29, "চিত্ৰকলাৰ ষড়াংগ মানে কি বুজা?"),
          Q('s10c5-b30', 30, "ভাৰতৰ যোগবিদ্যাৰ বিষয়ে চমুকৈ লিখা।"),
          Q('s10c5-b31', 31, "ভাৰতৰ স্থাপত্য কলাৰ তিনিটা বৈশিষ্ট্য উল্লেখ কৰা।"),
          Q('s10c5-b32', 32, "বঙালি বিহুৰ সাতদিন কি কি নামেৰে জনা যায়?"),
          Q('s10c5-b33', 33, "কামৰূপী লোকগীত আৰু গোৱালপৰীয়া লোকগীতৰ মূল বিষয়বস্তু কি?"),
          Q('s10c5-b34', 34, "অসমৰ প্ৰাচীন নাম কামৰূপ আৰু প্ৰাগ্জ্যোতিষৰ উল্লেখ থকা তিনিখন গ্ৰন্থৰ নাম লিখা।")
        ]),
        sec('দীঘল উত্তৰৰ প্ৰশ্ন (Long Answer Questions)', 'indian culture unity in diversity class 10 history', [
          Q('s10c5-c1', 1, "ভাৰতৰ সাংস্কৃতিক বহুত্ববাদ উৎপত্তি আৰু বিকাশৰ বিষয়ে চমুকৈ লিখা।"),
          Q('s10c5-c2', 2, "'ভাৰতৰ প্ৰাচীন যুগত ৰচিত সংস্কৃত সাহিত্যৰাজিত ভাৰতীয় সভ্যতা-সংস্কৃতিৰ আত্মা নিহিত হৈ আছে বুলি ক'লে সম্ভৱতঃ অতিৰঞ্জিত কৰা নহ'ব' — বাক্যশাৰীৰ ভাৱাৰ্থ আলোচনা কৰা।"),
          Q('s10c5-c3', 3, "ভাৰতৰ ধৰ্মীয় ঐতিহ্যৰ বিষয়ে লিখা।"),
          Q('s10c5-c4', 4, "উত্তৰ-পূৰ্বাঞ্চল এক উমৈহতীয়া সুকীয়া পৰিচয় কেনেকৈ সৃষ্টি হৈছে?"),
          Q('s10c5-c5', 5, "উত্তৰ-পূৰ্বাঞ্চলৰ ৰাজ্যসমূহৰ ধৰ্মীয় বাতাবৰণৰ বিষয়ে চমুকৈ লিখা।"),
          Q('s10c5-c6', 6, "'অসমত আৰ্য-অনাৰ্য সকলোৱে সমন্বিত অৱদানেৰে এক মিশ্ৰিত সংস্কৃতি উৎপত্তি হৈছে' — এই প্ৰসংগটো চমুকৈ আলোচনা কৰা।"),
          Q('s10c5-c7', 7, "অসমৰ চিত্ৰ কলাৰ ঐতিহ্যৰ বিষয়ে চমুকৈ লিখা।"),
          Q('s10c5-c8', 8, "অসমৰ ধৰ্মীয় বিবিধতা আৰু সংহতিৰ বিষয়ে লিখা।"),
          Q('s10c5-c9', 9, "উত্তৰ-পূৰ্বাঞ্চলৰ অন্য ৰাজ্যকেইখনৰ তুলনাত অসমত সাংস্কৃতিক বিবিধতা, সংমিশ্ৰণ আৰু বিৱৰ্তন কিয় অধিকতৰ হৈছে?"),
          Q('s10c5-c10', 10, "'লোক সংস্কৃতি অধ্যয়নৰ বাবে দবাচলতে সমগ্ৰ সমাজখনেই এখন কিতাপৰ দৰে' — এই প্ৰসংগত তোমাৰ মন্তব্য আগবঢ়োৱা।")
        ]),
        sec('চমু টোকা লিখা (Write Short Notes)', 'assamese culture bihu heritage class 10', [
          Q('s10c5-d1', 1, "টোকা লিখা: প্ৰাচীন ভাৰতৰ ভাস্কৰ্য শিল্প"),
          Q('s10c5-d2', 2, "টোকা লিখা: ভাৰতীয় চিত্ৰকলা"),
          Q('s10c5-d3', 3, "টোকা লিখা: ভাৰতৰ সংগীত আৰু নৃত্যকলাৰ ঐতিহ্য"),
          Q('s10c5-d4', 4, "টোকা লিখা: অসমৰ ভাস্কৰ্য শিল্প"),
          Q('s10c5-d5', 5, "টোকা লিখা: অসমৰ স্থাপত্য শিল্প"),
          Q('s10c5-d6', 6, "টোকা লিখা: অসমৰ বৈষ্ণৱী সাহিত্য"),
          Q('s10c5-d7', 7, "টোকা লিখা: অসমৰ লোক সংগীত"),
          Q('s10c5-d8', 8, "টোকা লিখা: অসমৰ ধৰ্মীয় সংহতি"),
          Q('s10c5-d9', 9, "টোকা লিখা: অসমৰ বুৰঞ্জী সাহিত্য"),
          Q('s10c5-d10', 10, "টোকা লিখা: বিহু উৎসৱ")
        ])
      ]
    },
    {
      no: 6, title: 'অৰ্থনৈতিক ভূগোল : বিষয়বস্তু আৰু সম্পদ (Economic Geography: Subject Matter and Resources)', kind: 'ভূগোল (Geography)',
      context: `Chapter notes (SEBA Class 10 Social Science, Geography Chapter 1: Economic Geography: subject matter and resources; textbook pages 1-15). Notes are in our own words. Write every answer in simple Assamese (Assamese script), exam-friendly: 1 mark = one line, 2 to 3 marks = 3 to 5 lines, 4 to 5 marks = short structured points.
Economic geography: a main branch of human geography. It studies, with reference to place and time, human activities connected with the production, distribution, consumption and exchange of resources.
Scope, five questions: where is an economic activity located; what are its characteristics; what other phenomena is it related to; why is it located there; would another place have been better. The first three belong to traditional economic geography, the last two to modern. George Chisholm (called the father of modern economic geography): the main aim is to judge the pace and direction of a place's economic development. C. F. Jones and G. G. Darkenwald: it studies productive occupations and why some regions lead in production and others in imports and trade.
Occupations: primary (taking resources from nature: farming, fishing, forestry, mining); secondary (turning them into usable goods: manufacturing, construction); tertiary (taking goods to consumers: transport, trade, tourism, communication); quaternary (helping the others work better: banking, media, administration, education and research).
Approaches: regional, topical or commodity, behavioural, principles, system analysis, institutional; also statistics, GIS and models.
Branches: agricultural, industrial, resource, transport, marketing, planning and development, tourism geography.
Resource: whatever is needed for human life, such as air, water, sunlight, soil, plants, minerals. Zimmermann: a thing becomes a resource only when it has functionality and utility. People are both producers and consumers of resources. Resources are dynamic: their meaning changes with place, time and technology. Neutral stuff: neither useful nor harmful yet (coal and mineral oil before people knew how to get energy from them). Resistance: things or events that harm people (infertile or flood-hit land). The Damodar river of West Bengal, once a cause of floods, became a resource through dams, hydroelectricity and irrigation.
Wealth (property): things with exchange value, limited supply and transferability (land, houses, machines). Sunlight, air or good health are resources but not wealth. Poisons and chemical pesticides have market value but harm people.
Classification: by origin natural, man-made, human; by composition biotic (plants, animals, fish, crops) and abiotic (water, air, soil, rock, minerals; the textbook also puts coal here because it is now lifeless although of organic origin); by durability renewable or inexhaustible (sunlight, air, water, plants, animals) and non-renewable or exhaustible (coal, mineral oil, copper, gold, iron, silver, limestone); by ownership personal (own property, good character, education, skill), national (land, rivers, forests, wildlife, institutions of a country; Kaziranga National Park), international or world (oceans, atmosphere and others shared by all; the UN guides their use). By distribution: ubiquitous (found everywhere: sunlight, air) and localised (only in some places: coal, petroleum, iron, uranium).
Human resource: people with their knowledge, education and skill. Japan, Switzerland, Taiwan, Singapore and South Korea lack many raw materials but are developed because of human resources.
Conservation: using resources as fully as possible without destruction or misuse; it does not mean leaving them unused. Needed because many resources are limited, unevenly spread and used faster as population and industry grow; destroying forests reduces biodiversity.
Threatened in Assam (textbook list): plants such as sarpagandha, aloe vera, kalmegh, arjun, agaru, chirata, nutmeg, shatamul; animals such as golden langur, hoolock gibbon, wild buffalo, pygmy hog, river dolphin, white-winged wood duck, hornbill, greater adjutant.
Organisations: IUCN (International Union for Conservation of Nature), founded in France in 1948 with the effort of Julian Huxley, first Director General of UNESCO. WWF; World Conservation Monitoring Centre; India's Ministry of Environment, Forest and Climate Change; Indian Council of Forestry Research and Education (1986 as given in the textbook); Centre for Science and Environment, Greenpeace India, Wildlife Trust of India; in Assam, Assam Science Society and Aaranyak. World Environment Day: 5 June.
Methods of conservation: search for substitutes; recycling; adaptation or innovation (bio-fertiliser and bio-pesticide); reducing waste; spreading knowledge and education; enforcing conservation laws; correct assessment of stocks; estimating future needs.
MCQ answers: 1 (2), 2 (3), 3 (1), 4 (4), 5 (2), 6 (3), 7 (1), 8 (4).`,
      sections: [
        sec('অতি চুটি উত্তৰৰ প্ৰশ্ন (Very Short Answer Questions)', 'economic geography resources class 10 assamese medium', [
          Q('s10c6-a1', 1, "ভূগোলৰ কোনটো প্ৰধান ভাগৰ অন্তৰ্গত শাখা হৈছে অৰ্থনৈতিক ভূগোল?"),
          Q('s10c6-a2', 2, "আধুনিক অৰ্থনৈতিক ভূগোলৰ পিতৃস্বৰূপ বুলি কাক কোৱা হয়?"),
          Q('s10c6-a3', 3, "মাছ ধৰা কাৰ্য কোন প্ৰকাৰৰ অৰ্থনৈতিক বৃত্তি?"),
          Q('s10c6-a4', 4, "বেংকৰ সেৱা কোন প্ৰকাৰৰ বৃত্তিৰ ভিতৰত পৰে?"),
          Q('s10c6-a5', 5, "জিম্মাৰমানৰ মতে সম্পদ হ'বলৈ বস্তু এটাত কোন দুটা গুণ থাকিব লাগিব?"),
          Q('s10c6-a6', 6, "পৃথিৱীৰ সকলো ঠাইতে পোৱা সম্পদক কি বোলে?"),
          Q('s10c6-a7', 7, "IUCN ৰ সম্পূৰ্ণ নামটো কি?"),
          Q('s10c6-a8', 8, "বিশ্ব পৰিৱেশ দিৱস কোন তাৰিখে পালন কৰা হয়?")
        ]),
        sec('বহুবিকল্প প্ৰশ্ন (Multiple Choice Questions)', 'economic geography resources class 10 assamese medium', [
          Q('s10c6-m1', 1, "তলৰ কোনটো প্ৰাথমিক বৃত্তি?", { options: ["(1) বেংকিং", "(2) খনিজ সম্পদ আহৰণ", "(3) পৰিবহণ", "(4) গৱেষণা"] }),
          Q('s10c6-m2', 2, "তলৰ কোনটো দ্বিতীয়ক বৃত্তি?", { options: ["(1) পশুপালন", "(2) পৰ্যটন", "(3) বস্ত্ৰ উৎপাদন", "(4) শিক্ষাদান"] }),
          Q('s10c6-m3', 3, "তলৰ কোনটো জীৱীয় সম্পদ?", { options: ["(1) মাছ", "(2) শিল", "(3) বায়ু", "(4) লো"] }),
          Q('s10c6-m4', 4, "তলৰ কোনটো নবীকৰণযোগ্য সম্পদ?", { options: ["(1) কয়লা", "(2) খনিজ তেল", "(3) তাম", "(4) সৌৰশক্তি"] }),
          Q('s10c6-m5', 5, "তলৰ কোনটো স্থানিক সম্পদ?", { options: ["(1) সূৰ্যৰ পোহৰ", "(2) ইউৰেনিয়াম", "(3) বায়ু", "(4) ওপৰৰ এটাও নহয়"] }),
          Q('s10c6-m6', 6, "কাজিৰঙা ৰাষ্ট্ৰীয় উদ্যান কোন শ্ৰেণীৰ সম্পদ?", { options: ["(1) ব্যক্তিগত সম্পদ", "(2) আন্তৰ্জাতিক সম্পদ", "(3) জাতীয় সম্পদ", "(4) অনবীকৰণযোগ্য খনিজ সম্পদ"] }),
          Q('s10c6-m7', 7, "IUCN কোন চনত প্ৰতিষ্ঠা হৈছিল?", { options: ["(1) 1948", "(2) 1972", "(3) 1986", "(4) 1992"] }),
          Q('s10c6-m8', 8, "তলৰ কোনটো মানৱ-সৃষ্ট সম্পদ?", { options: ["(1) নদী", "(2) অৰণ্য", "(3) কয়লা", "(4) দলং"] })
        ]),
        sec('চুটি উত্তৰৰ প্ৰশ্ন (Short Answer Questions)', 'types of resources and conservation class 10', [
          Q('s10c6-b1', 1, "অৰ্থনৈতিক ভূগোলৰ সংজ্ঞা নিজৰ ভাষাত লিখা।"),
          Q('s10c6-b2', 2, "অৰ্থনৈতিক ভূগোলৰ অধ্যয়নৰ পৰিসৰ কোন পাঁচটা প্ৰশ্নৰ ওপৰত প্ৰতিষ্ঠিত?"),
          Q('s10c6-b3', 3, "মানুহৰ চাৰি প্ৰকাৰৰ অৰ্থনৈতিক বৃত্তি উদাহৰণসহ বুজাই লিখা।"),
          Q('s10c6-b4', 4, "অৰ্থনৈতিক ভূগোলৰ যিকোনো চাৰিটা শাখাৰ বিষয়বস্তু চমুকৈ লিখা।"),
          Q('s10c6-b5', 5, "সম্পদ পৰিৱৰ্তনশীল বুলি কিয় কোৱা হয়? উদাহৰণ দিয়া।"),
          Q('s10c6-b6', 6, "মানৱ সম্পদক কিয় আন সম্পদৰ সৃষ্টিকৰ্তা বুলি কোৱা হয়?"),
          Q('s10c6-b7', 7, "গঠন, স্থায়িত্ব আৰু মালিকীস্বত্বৰ ভিত্তিত সম্পদৰ শ্ৰেণীবিভাজন কৰা।"),
          Q('s10c6-b8', 8, "সম্পদ সংৰক্ষণ বুলিলে কি বুজা? ই কিয় প্ৰয়োজনীয়?"),
          Q('s10c6-b9', 9, "সম্পদ সংৰক্ষণৰ যিকোনো পাঁচটা পদ্ধতি আলোচনা কৰা।"),
          Q('s10c6-b10', 10, "অসমত বিলুপ্তিৰ আশংকাত থকা তিনিবিধ উদ্ভিদ আৰু তিনিবিধ প্ৰাণীৰ নাম লিখা।"),
          Q('s10c6-b11', 11, "সম্পদ সংৰক্ষণৰ লগত জড়িত কেইটামান সংস্থাৰ ভূমিকা চমুকৈ লিখা।")
        ]),
        sec('পাৰ্থক্য (Differences)', 'renewable and non renewable biotic abiotic resources', [
          Q('s10c6-d1', 1, "পাৰ্থক্য লিখা: সম্পদ আৰু সম্পত্তি"),
          Q('s10c6-d2', 2, "পাৰ্থক্য লিখা: নবীকৰণযোগ্য আৰু অনবীকৰণযোগ্য সম্পদ"),
          Q('s10c6-d3', 3, "পাৰ্থক্য লিখা: জীৱীয় আৰু অজীৱীয় সম্পদ"),
          Q('s10c6-d4', 4, "পাৰ্থক্য লিখা: সৰ্বত্ৰ বিৰাজমান সম্পদ আৰু স্থানিক সম্পদ"),
          Q('s10c6-d5', 5, "পাৰ্থক্য লিখা: নিষ্ক্ৰিয় সামগ্ৰী আৰু প্ৰতিৰোধক")
        ]),
        sec('টোকা লিখা (Write Short Notes)', 'human resource recycling IUCN class 10', [
          Q('s10c6-c1', 1, "টোকা লিখা: মানৱ সম্পদ"),
          Q('s10c6-c2', 2, "টোকা লিখা: আন্তৰ্জাতিক সম্পদ"),
          Q('s10c6-c3', 3, "টোকা লিখা: সম্পদৰ পুনৰাৱৰ্তন"),
          Q('s10c6-c4', 4, "টোকা লিখা: IUCN")
        ])
      ]
    },
    {
      no: 7, title: 'পৰিৱেশ আৰু পৰিৱেশৰ সমস্যা', kind: 'ভূগোল (Geography)',
      context: `Chapter notes (SEBA Class 10 Social Science, Geography Part 2, Chapter 2: Environment and Environmental Problems). Notes are in our own words, written from an online copy of the textbook exercise (the textbook pages themselves were not available). Write every answer in simple Assamese (Assamese script), exam-friendly: 1 mark = one line, 2 to 3 marks = 3 to 5 lines, 4 to 5 marks = short structured points. If a number is unsure, tell the student to check the textbook.
Environment: the physical surroundings of living things, made of living (biotic: plants, micro-organisms, animals) and non-living (abiotic: soil, water, air) parts that act on each other to make conditions for life. Peter Haggett: environment is the result of the relations among land, water, air and living things. In geography the environment has four spheres: lithosphere, hydrosphere, atmosphere, biosphere.
Lithosphere: land made of rock, sand, soil, minerals, mountains, plateaus, plains, valleys, coasts; land is about 29 per cent of the earth's surface. Hydrosphere: seas, oceans, rivers, lakes, wells, all water; about 71 per cent. Atmosphere: gas layer around the earth, said to extend about 480 km in the short answers (the MCQ key gives 10,000 km: check the textbook); nitrogen 78.08 per cent, oxygen 20.94 (one MCQ option key says 20.98), argon 0.93, carbon dioxide about 0.03 to 0.035 per cent (key accepts 0.035), plus traces of hydrogen and others. Biosphere: the zone where life exists, taking in parts of the other three spheres: the land surface and a few metres under it, the lower atmosphere and most of the seas and oceans; about 1.75 million species of plants and animals have been identified. Earth is about 4600 million years old.
Links among spheres: water, carbon, nitrogen and energy cycles run through all four; a change in one affects the other three. Example: global warming melts ice, sea level rises, coastal land is flooded, and cutting trees raises greenhouse gases.
Causes of environmental change: soil, water, climate, plants, animals, latitude and longitude, population growth, industrialisation, urbanisation, transport and other development.
Environmental problem: earlier nature and human activity were in balance; fast population growth, urbanisation, industrialisation, deforestation, heavy use of fossil fuels and shrinking water bodies broke the balance, giving pollution, desertification, global warming, melting ice and sea-level rise. By area, problems are local (one small area, e.g. a brick kiln causing local land or water pollution), regional (one or more regions or countries, e.g. floods in the Brahmaputra and Barak valleys, river pollution from a city) and global (the whole world, needs international effort: global warming, desertification, acid rain, species lost to water pollution). Main problems: soil, water and air pollution; desertification; landslide and land degradation; global warming; artificial floods; sea-level rise.
Pollution: spoiling the environment by harmful waste; a pollutant is a substance, mostly human-made, added in large amounts that harms living things (zinc, sulphur dioxide, carbon monoxide). Water pollution: chemicals, particles, radiation, germs, plastic and waste from settlements, industry and farms mix into water. Soil pollution: chemicals, toxic metals, industrial and city waste, radioactive material, acid rain spoil soil quality and fertility. Air pollution: natural causes: volcanic eruption (Mount Pinatubo, Philippines, 1991, put 15 to 20 million tonnes of sulphur dioxide into the air) and forest fire; human causes: industry and urbanisation, more vehicles and nuclear explosions, more fossil fuel. Industrial Revolution began in Europe.
Desertification: deserts cover about 20 per cent of land; desertification is the spread of desert-like conditions beyond deserts (UN conference, Nairobi, 1977: a process that destroys the biological capacity of land until it becomes desert-like); about 35 per cent of land is under threat (MCQ key). The MCQ key says North America is the most affected continent and 27 per cent of its land is affected (VERIFY: other sources name Africa and Asia). Causes: natural: drought, global warming; human: overgrazing, farm expansion, deforestation, population pressure. Remedy: afforestation, rainwater saving, stopping soil erosion, irrigation canals, international help, and cutting global warming.
Global warming: greenhouse gases (carbon dioxide, methane, nitrous oxide, water vapour; together only about 0.1 per cent of air) trap heat; more of them raises air temperature. Carbon dioxide contributes most (MCQ); ozone is not a cause (MCQ key). Fossil fuel burning since the Industrial Revolution and deforestation add CO2. Effects: air temperature up about 0.76 deg C so far, may rise up to 5.8 deg C; polar ice melts; sea level rises (one metre rise would drown about 5 million sq km of coast); changes in plants and animals; lower crop yield; more desertification. Control: stop needless tree cutting, control population, cut CFC use, control vehicles and unneeded industry, use solar, wind and bio energy, cut carbon emission. Global warming is an international problem (MCQ). Sustainable development is thoughtful, careful development (MCQ).
Very short keys: A1 29 per cent. A2 71 per cent. A3 about 480 km. A4 about 1.75 million. A5 a substance (mostly human-made) that in large amounts harms living things. A6 Mount Pinatubo. A7 15 to 20 million tonnes. A8 78.08. A9 0.03 (0.035). A10 carbon dioxide and methane (also nitrous oxide); the source page named argon, which is not a greenhouse gas: VERIFY.
MCQ keys: 1 (4); 2 (2); 3 (2); 4 (2); 5 (2); 6 (4); 7 (2); 8 (2); 9 (2); 10 (1); 11 (2); 12 (1); 13 (3); 14 (4); 15 (1); 16 (3); 17 (4); 18 (2); 19 (1, VERIFY); 20 (1, VERIFY; the printed question was garbled).
`,
      sections: [
        sec('অতি চুটি উত্তৰৰ প্ৰশ্ন (Very Short Answer Questions)', 'environment and environmental problems class 10 assamese medium', [
          Q('s10c7-a1', 1, "স্থলমণ্ডলে ভূ-পৃষ্ঠৰ কিমান শতাংশ আগুৰি আছে?"),
          Q('s10c7-a2', 2, "জলমণ্ডলে ভূ-পৃষ্ঠৰ কিমান শতাংশ আগুৰি আছে?"),
          Q('s10c7-a3', 3, "ভূ-পৃষ্ঠৰ পৰা কিমান কিলোমিটাৰ উচ্চতালৈ বায়ুমণ্ডল প্ৰসাৰিত হৈ আছে?"),
          Q('s10c7-a4', 4, "জীৱমণ্ডলত এতিয়ালৈকে কিমান উদ্ভিদ আৰু প্ৰাণীৰ প্ৰজাতি চিনাক্ত কৰা হৈছে?"),
          Q('s10c7-a5', 5, "প্ৰদূষক কাক বোলে?"),
          Q('s10c7-a6', 6, "১৯৯১ চনৰ আগ্নেয়গিৰিৰ উদ্গিৰণটোৰ নাম কি?"),
          Q('s10c7-a7', 7, "এই উদ্গিৰণে কিমান টন ছালফাৰ ডাই-অক্সাইড গেছ বায়ুমণ্ডললৈ এৰি দিছিল?"),
          Q('s10c7-a8', 8, "বায়ুমণ্ডলত কিমান শতাংশ নাইট্ৰ'জেন গেছ আছে?"),
          Q('s10c7-a9', 9, "বায়ুমণ্ডলত স্বাভাৱিক অৱস্থাত কিমান শতাংশ কাৰ্বন-ডাই-অক্সাইড গেছ আছে?"),
          Q('s10c7-a10', 10, "দুবিধ সেউজগৃহ গেছৰ নাম লিখা।")
        ]),
        sec('বহুবিকল্প প্ৰশ্ন (Multiple Choice Questions)', 'environment and environmental problems class 10 assamese medium', [
          Q('s10c7-m1', 1, "গোলকীয় উষ্ণতা বৃদ্ধিত আটাইতকৈ বেছি অৰিহণা যোগোৱা গেছটো হ'ল—", { options: ["(1) মিথেন","(2) নাইট্ৰাছ অক্সাইড","(3) ক্লৰ'ফ্লুৰ'কাৰ্বন","(4) কাৰ্বন-ডাই-অক্সাইড"] }),
          Q('s10c7-m2', 2, "গোলকীয় উষ্ণতা বৃদ্ধি এটা—", { options: ["(1) স্থানীয় সমস্যা","(2) আন্তঃৰাষ্ট্ৰীয় সমস্যা","(3) আঞ্চলিক সমস্যা","(4) ব্যক্তিগত সমস্যা"] }),
          Q('s10c7-m3', 3, "বহনক্ষম উন্নয়ন হৈছে—", { options: ["(1) অৰ্থনৈতিক উন্নয়ন","(2) বিবেচনাসম্পন্ন উন্নয়ন","(3) পাৰিৱেশিক উন্নয়ন","(4) গোলকীয় উন্নয়ন"] }),
          Q('s10c7-m4', 4, "বৰ্তমান পৃথিৱীৰ বয়স—", { options: ["(1) ৪৭০০ নিযুত বছৰ","(2) ৪৬০০ নিযুত বছৰ","(3) ৩৪০০ নিযুত বছৰ","(4) ৫০০০ নিযুত বছৰ"] }),
          Q('s10c7-m5', 5, "পৃথিৱীৰ স্থলভাগৰ মৰুকৰণৰ কবলত পৰিছে—", { options: ["(1) প্ৰায় ২০ শতাংশ","(2) প্ৰায় ৩৫ শতাংশ","(3) প্ৰায় ২৫ শতাংশ","(4) প্ৰায় ৩০ শতাংশ"] }),
          Q('s10c7-m6', 6, "ভূ-পৃষ্ঠৰ পৰা বায়ুমণ্ডল কিমান উচ্চতালৈ প্ৰসাৰিত হৈ আছে—", { options: ["(1) ২৮০ কি.মি.","(2) ৫৮০ কি.মি.","(3) ৩৮০ কি.মি.","(4) ১০,০০০ কি.মি."] }),
          Q('s10c7-m7', 7, "এচিড বৰষুণ সাধাৰণতে সৃষ্টি হয়—", { options: ["(1) মেৰু অঞ্চলত","(2) ঔদ্যোগিক অঞ্চলত","(3) অৰণ্য অঞ্চলত","(4) ঘাঁহনি অঞ্চলত"] }),
          Q('s10c7-m8', 8, "তলৰ গেছবোৰৰ ভিতৰত কোনটো গোলকীয় উষ্ণতা বৃদ্ধিৰ বাবে দায়ী নহয়?", { options: ["(1) কাৰ্বন ডাই-অক্সাইড","(2) অ'জ'ন","(3) মিথেন","(4) নাইট্ৰাছ অক্সাইড"] }),
          Q('s10c7-m9', 9, "বায়ুমণ্ডলত থকা নাইট্ৰ'জেন গেছৰ পৰিমাণ—", { options: ["(1) 77.07%","(2) 78.08%","(3) 76.06%","(4) 74.04%"] }),
          Q('s10c7-m10', 10, "বায়ুমণ্ডলত থকা অক্সিজেন গেছৰ পৰিমাণ—", { options: ["(1) 20.98%","(2) 21.12%","(3) 19.90%","(4) 03.35%"] }),
          Q('s10c7-m11', 11, "বায়ুমণ্ডলত থকা আৰ্গন গেছৰ পৰিমাণ—", { options: ["(1) 0.08%","(2) 0.93%","(3) 0.81%","(4) 0.01%"] }),
          Q('s10c7-m12', 12, "বায়ুমণ্ডলত থকা কাৰ্বন ডাই-অক্সাইড গেছৰ পৰিমাণ—", { options: ["(1) 0.035%","(2) 0.031%","(3) 0.036%","(4) 0.032%"] }),
          Q('s10c7-m13', 13, "জলমণ্ডলে ভূ-পৃষ্ঠৰ কিমান শতাংশ আগুৰি আছে—", { options: ["(1) 61%","(2) 51%","(3) 71%","(4) 73%"] }),
          Q('s10c7-m14', 14, "জীৱমণ্ডলত এতিয়ালৈকে চিনাক্ত হোৱা উদ্ভিদ আৰু প্ৰাণীৰ প্ৰজাতিৰ সংখ্যা—", { options: ["(1) ১.৬৫ নিযুত","(2) ১.৫৫ নিযুত","(3) ১.৪৫ নিযুত","(4) ১.৭৫ নিযুত"] }),
          Q('s10c7-m15', 15, "ভৌগোলিক দিশৰ পৰা পৰিৱেশৰ সমস্যাসমূহক কিমান ধৰণে বিবেচনা কৰিব পাৰি?", { options: ["(1) ৩ ধৰণে","(2) ৫ ধৰণে","(3) ৪ ধৰণে","(4) ৬ ধৰণে"] }),
          Q('s10c7-m16', 16, "ফিলিপিন্‌ছৰ মাউণ্ট পিনাটুবো আগ্নেয়গিৰিটোৰ উদ্গিৰণ ঘটিছিল—", { options: ["(1) 1992","(2) 1993","(3) 1991","(4) 1990"] }),
          Q('s10c7-m17', 17, "শিল্প বিপ্লৱ আৰম্ভ হৈছিল—", { options: ["(1) এচিয়াত","(2) আফ্ৰিকাত","(3) উত্তৰ আমেৰিকাত","(4) ইউৰোপত"] }),
          Q('s10c7-m18', 18, "১৯৭৭ চনত ৰাষ্ট্ৰসংঘৰ মৰুকৰণ সম্বন্ধীয় সন্মিলনখন অনুষ্ঠিত হৈছিল—", { options: ["(1) ব্ৰাজিলত","(2) নাইৰ'বিত","(3) মেক্সিকোত","(4) ৰোমত"] }),
          Q('s10c7-m19', 19, "মৰুকৰণৰ দ্বাৰা আটাইতকৈ বেছি আক্ৰান্ত হোৱা মহাদেশখন হ'ল—", { options: ["(1) উত্তৰ আমেৰিকা","(2) দক্ষিণ আমেৰিকা","(3) এচিয়া","(4) আফ্ৰিকা"] }),
          Q('s10c7-m20', 20, "উত্তৰ আমেৰিকা মহাদেশৰ কিমান শতাংশ মাটি মৰুকৰণৰ দ্বাৰা আক্ৰান্ত হৈছে?", { options: ["(1) 27%","(2) 23%","(3) 24%","(4) 21%"] })
        ]),
        sec('চমু আৰু দীঘল উত্তৰৰ প্ৰশ্ন (Short and Long Questions)', 'global warming desertification pollution class 10', [
          Q('s10c7-b1', 1, "'পৰিৱেশ' বুলিলে কি বুজায়, নিজৰ ভাষাত লিখা।"),
          Q('s10c7-b2', 2, "পৰিৱেশৰ কেইটামান জৈৱ আৰু অজৈৱ উপাদানৰ কথা উল্লেখ কৰা।"),
          Q('s10c7-b3', 3, "স্থলমণ্ডল বুলিলে কি বুজায় লিখা।"),
          Q('s10c7-b4', 4, "জলমণ্ডলৰ ভিতৰত কি কি পৰে লিখা।"),
          Q('s10c7-b5', 5, "বায়ুমণ্ডল কিহেৰে গঠিত লিখা।"),
          Q('s10c7-b6', 6, "জীৱমণ্ডলৰ বিস্তৃতি সম্বন্ধে লিখা।"),
          Q('s10c7-b7', 7, "পৃথিৱীৰ পৰিৱেশৰ প্ৰধান মণ্ডল চাৰিটাৰ মাজৰ সম্বন্ধৰ বিষয়ে চমুকৈ লিখা।"),
          Q('s10c7-b8', 8, "পৰিৱেশ পৰিৱৰ্তনৰ প্ৰধান কাৰকবোৰ উল্লেখ কৰা।"),
          Q('s10c7-b9', 9, "পৰিৱেশৰ সমস্যা মানে কি ব্যাখ্যা কৰা।"),
          Q('s10c7-b10', 10, "ভৌগোলিক দিশৰ পৰা পৰিৱেশৰ সমস্যাক কি কি ভাগত ভগাব পাৰি লিখা।"),
          Q('s10c7-b11', 11, "পৰিৱেশৰ স্থানীয় সমস্যা কি? উদাহৰণ দি লিখা।"),
          Q('s10c7-b12', 12, "পৰিৱেশৰ আঞ্চলিক সমস্যাৰ দুটা উদাহৰণ দিয়া।"),
          Q('s10c7-b13', 13, "কোনবোৰ সমস্যাক গোলকীয় পৰিৱেশ সমস্যা বুলি কোৱা হয় লিখা।"),
          Q('s10c7-b14', 14, "পৰিৱেশৰ প্ৰধান সমস্যাসমূহ উল্লেখ কৰা।"),
          Q('s10c7-b15', 15, "প্ৰদূষণৰ অৰ্থ লিখা।"),
          Q('s10c7-b16', 16, "পানী প্ৰদূষণ কি আৰু কেনেকৈ হয় লিখা।"),
          Q('s10c7-b17', 17, "মাটি প্ৰদূষণৰ বিষয়ে এটি চমুটোকা লিখা।"),
          Q('s10c7-b18', 18, "বায়ু কেনেকৈ প্ৰদূষিত হয় লিখা।"),
          Q('s10c7-b19', 19, "মৰুভূমি কাক বোলে? মৰুকৰণৰ সংজ্ঞা দিয়া।"),
          Q('s10c7-b20', 20, "মৰুকৰণৰ কাৰণ দৰ্শোৱা।"),
          Q('s10c7-b21', 21, "মৰুকৰণ সমস্যাৰ সমাধান সম্ভৱ নে?"),
          Q('s10c7-b22', 22, "গোলকীয় উষ্ণতা বৃদ্ধি কি? ইয়াৰ কাৰকবোৰ উল্লেখ কৰা।"),
          Q('s10c7-b23', 23, "গোলকীয় উষ্ণতা বৃদ্ধিয়ে কি ধৰণৰ সমস্যা সৃষ্টি কৰিব লিখা।"),
          Q('s10c7-b24', 24, "গোলকীয় উষ্ণতা বৃদ্ধি ৰোধ কৰাৰ উপায় কি?")
        ])
      ]
    },
    {
      no: 8, title: 'পৃথিৱীৰ ভূগোল (Geography of the World)', kind: 'ভূগোল (Geography)',
      context: `Chapter notes (SEBA Class 10 Social Science, Geography Part 2, Chapter 3: Geography of the World (Prithivir Bhugol); textbook pages 31-62, exercise on pages 59-61). Write every answer in simple Assamese (Assamese script), exam-friendly: 1 mark = one line, 2 to 3 marks = 3 to 5 lines, 4 to 5 marks = points in a short paragraph.
Key facts (our own notes from the textbook):
3.1 Introduction: Earth has a total area of about 510 million sq km; land is about 29 per cent (149 million sq km) and water about 71 per cent (361 million sq km). Seven continents: Asia, Africa, Europe, North America, South America, Oceania (Australia) and Antarctica. Five oceans: Pacific, Atlantic, Indian, Southern and Arctic (Northern). Pacific is the largest. About 730 crore (7.3 billion) people in 2015 (estimate). Natural environment varies from place to place, so population distribution and lifestyle differ.
3.2 Distribution of continents and oceans: Continental Drift Theory: about 300 million years ago (Palaeozoic era) all land was joined as one supercontinent called Pangaea, surrounded by the one ocean Panthalassa. About 250 million years ago (Mesozoic) Pangaea split east-west and the Tethys Sea formed; it divided Pangaea into Laurasia (north: Angaraland) and Gondwanaland (south). Later Laurasia split into North America, Greenland, Europe and Asia; Gondwanaland split into South America, Africa, Madagascar, India, Arabia, Australia and Antarctica. Hydrosphere = water part of the Earth (oceans, rivers, lakes); lithosphere = solid land part. About 57 per cent of water lies in the Southern Hemisphere and about 67 per cent of land in the Northern Hemisphere; about 90 per cent of the world's people live in the Northern Hemisphere.
3.3 Oceans (area in million sq km): Pacific 165.2 (46.8 per cent of water); Atlantic 82.4 (22.8); Indian 73.4 (20.3); Southern 20.3 (5.6); Arctic 14.1 (3.9); total 361.0. Ocean-floor relief: continental shelf (up to about 200 m deep), continental slope, deep sea plain (abyssal plain, up to 4000 m deep), oceanic ridges and islands, ocean trenches (deep sea trenches), canyons. Average depth of the oceans is about 4000 m. Deepest part: the Mariana (Challenger) Trench in the Pacific, 11,022 m. Pacific: one third of the Earth's surface, includes more than 20,000 islands (Japan, Taiwan, Philippines, New Zealand, Indonesia, Hawaii); seas: Bering, Okhotsk, Sea of Japan, South China Sea, Alaska; average depth about 5000 m. Atlantic: shaped like the letter 'S'; mid-Atlantic ridge runs north-south (Dolphin Rise in the north, Challenger Rise in the south); islands: Iceland, Newfoundland, British Isles, West Indies, Canary, Falkland, Bermuda; average depth about 3000 m; seas: Mediterranean, Baltic, Caribbean, Gulf of Mexico, Hudson Bay. Indian Ocean: about 73 million sq km; the only ocean named after a country (India); seas: Arabian Sea, Bay of Bengal, Andaman Sea, Red Sea; islands: Sri Lanka, Andaman and Nicobar, Maldives, Mauritius, Madagascar, Lakshadweep; average depth about 4000 m. Southern Ocean: about 20 million sq km, surrounds Antarctica, extends south of 40 degrees south latitude. Arctic Ocean: about 14 million sq km; smallest; surrounds the North Pole; frozen most of the year; average depth about 3500 m.
3.4 Continents: Total land area 149 million sq km. Table: Asia 44.6 (29.9 per cent), Africa 30.1 (20.2), North America 24.3 (16.3), South America 17.8 (11.9), Antarctica 13.2 (8.8), Europe 10.9 (7.3), Oceania 8.5 (5.7). Asia is the largest and Oceania the smallest.
Asia: largest continent, 44.6 million sq km, about 30 per cent of land, mostly in the Northern Hemisphere (between 78 degrees N and 1 degree N); bordered by the Arctic Ocean (north), Pacific (east), Indian Ocean (south); boundary with Europe: Ural mountains, Ural river, Caspian Sea, Caucasus mountains, Black Sea; separated from Africa by the Red Sea (and Suez canal); about 51 countries; 2014 population about 430 crore (three-fifths of the world). Relief: world's highest Himalayas (Mt Everest 8,848 m, in Nepal-China), Godwin Austin (K2, 8,611 m, second highest, in the Karakoram), Karakoram, Kunlun, Tien Shan, Altai, plateaus: Tibetan (highest plateau), Pamir, Mongolian, Deccan, Arabian, Iran; plains: Siberian, Ganga-Brahmaputra, Hwang-Ho. Rivers: north-flowing Ob, Yenisei, Lena; east-flowing Amur, Hwang Ho, Yangtze, Mekong; south-flowing Indus, Ganga, Brahmaputra, Narmada, Tapti, Mahanadi, Godavari, Krishna, Kaveri, Irrawaddy. Lakes: Baikal (deepest), Balkhash, Caspian Sea (largest lake), Aral. Deserts: Gobi, Thar, Arabian.
Europe: northwest of Asia; entirely in the Northern Hemisphere (36 N to 71 N); area 10.9 million sq km, about 7.3 per cent of land; about 3 times India's area; 44 countries; 2014 population about 74 crore (10.4 per cent of the world); Alps, Pyrenees, Carpathians, Caucasus; Mt Elbrus (5,633 m) is the highest in Europe and Mont Blanc (4,807 m) the highest in the Alps; rivers: Volga (longest), Danube, Rhine, Thames; lakes Ladoga, Onega; climate varied. Europe is divided into northern region (Scandinavia), central plains, southern mountains (Alps, Pyrenees, Apennines) etc.
Africa: second largest continent, about 30 million sq km, about 20 per cent of land; the equator crosses the middle; 37 N to 34 S; bordered by the Mediterranean (north), Southern/Atlantic (west), Indian Ocean (east); the largest country is Algeria (2.4 million sq km); about 53 countries; population about 110 crore (2014). Relief: Atlas mountains (north), Ethiopian highlands, Drakensberg (south), Mt Kilimanjaro (5,895 m, highest peak). Rivers: Nile (longest river in the world), Congo (Zaire), Niger, Zambezi, Limpopo, Orange. Lakes: Victoria, Tanganyika, Chad, Malawi. Deserts: Sahara (largest hot desert in the world), Kalahari, Namib.
North America: third largest continent (24.3 million sq km, 16.3 per cent of land); 23 countries including Canada, USA, Mexico, Cuba, Jamaica etc.; the second largest country Canada is the largest in North America; population about 56.5 crore (2014); highest peak Mt McKinley (6,194 m), lowest Death Valley (86 m below sea level); four physical regions: Western mountains (Rockies, Sierra Nevada, Cascade), Great central plains, Appalachian highlands, coastal plains; rivers: Mississippi, Missouri, Yukon, Mackenzie, Rio Grande, Colorado, Columbia, St Lawrence; lakes: Superior, Michigan, Huron, Erie, Ontario (the Great Lakes), Great Bear, Great Slave, Winnipeg; deserts: Colorado desert, Mojave.
South America: south of North America; about 17.8 million sq km (11.9 per cent of land); shaped like a triangle; 12 countries (Brazil, Colombia, Venezuela, Ecuador, Peru, Bolivia, Argentina, Chile, Paraguay, Uruguay, Guyana, Suriname); Brazil is the largest (fifth largest in the world); population about 40.7 crore (2014); Andes (about 8000 km, the longest mountain range in the world; Aconcagua 7,020 m highest); Brazilian highlands; Amazon (largest river by volume, with Parana, Paraguay, Uruguay, Orinoco); Lake Titicaca (highest navigable lake); Atacama desert (driest); plains: Llanos, Pampas, Selvas.
Oceania: Australia plus islands in the Pacific (New Zealand, Tasmania, New Guinea), south-eastern region; about 8.5 million sq km (5.7 per cent); smallest continent; Australia is the largest country of Oceania (6th largest in the world); 14 countries; population about 38 million; Australian relief: Great Dividing Range in the east, Murray-Darling rivers, Great Victoria desert, Great Sandy and Gibson deserts; Lake Eyre. Antarctica: about 13.2 million sq km (8.8 per cent), around the South Pole; no permanent population, only research stations; ice-covered, coldest place; Mt Vinson is the highest.
Countries: 197 countries in the world (textbook). Largest country by area: Russia; smallest: Vatican City. Largest by population: China; smallest: Vatican City. 
Model answers (Assamese), Exercise Q7: (ক) উত্তৰ গোলার্ধত স্থলভাগ বেছি (৬৭ শতাংশ), সুবিধাজনক জলবায়ু, উৰ্বৰ সমভূমি, নদী, আৰু খনিজ সম্পদৰ বাবে মানুহে বসতি কৰে; (খ) এণ্টাৰ্কটিকা সদায় বৰফেৰে আবৃত, অতি ঠাণ্ডা জলবায়ু, খাদ্য আৰু পানীৰ অভাৱ, কেৱল গৱেষণা কেন্দ্ৰ। 
Q8 answers: (ক) ইউৰাল পৰ্বতমালা, ইউৰাল নদী, কাস্পিয়ান সাগৰ, ককেছাচ পৰ্বত। (খ) আণ্ডিজ, দক্ষিণ আমেৰিকা। (গ) এছিয়া আৰু ওছেনিয়া। (ঘ) ৰাছিয়া — এছিয়া আৰু ইউৰোপ। (ঙ) ৰাছিয়া আৰু ভেটিকান চিটী। (চ) ৰকী পৰ্বতমালা, পশ্চিম অংশত। (ছ) চাহাৰা, আফ্ৰিকা মহাদেশত। (জ) উত্তৰ: অব, ইয়েনিছি, লেনা; পূব: আমুৰ, হোৱাংহো, ইয়াংজি। (ঝ) গ্ৰেট ডিভাইডিং ৰেঞ্জ, মাৰ্লী-ডাৰ্লিং, গ্ৰেট ভিক্টোৰিয়া। (ঞ) স্পেইন, ইটালী, গ্ৰীচ।
Q11 answers: ক (৩), খ (৪), গ (১), ঘ (২), ঙ (১), চ (২), ছ (৩).
VERIFY with a teacher: parts of the continent text were read from low-contrast scans (Antarctica page not read; exact country counts 51 / 44 / 53 / 23 / 12 / 14; 197 countries); Q8(ছ) the textbook may name the Sahara as the largest hot desert.
`,
      sections: [
        sec('প্ৰশ্ন ১-৭ (Short and Long Questions)', 'geography of the world continents oceans class 10', [
          Q('s10c8-a1', 1, "পৃথিৱীৰ স্থলমণ্ডল আৰু জলমণ্ডলৰ বিষয়ে চমুকৈ লিখা।"),
          Q('s10c8-a2', 2, "মহাদেশীয় বিস্থাপন সূত্ৰ অনুসৰি পৃথিৱীৰ অৱস্থা আদিতে কেনে আছিল?"),
          Q('s10c8-a3', 3, "মহাসাগৰৰ তলদেশৰ ভূ-অৱয়ৱৰ বিষয়ে চমুকৈ লিখা।"),
          Q('s10c8-a4', 4, "মহাসাগৰ আৰু মহাদেশসমূহৰ বিতৰণ সম্পৰ্কে চমুকৈ লিখা।"),
          Q('s10c8-a5', 5, "পৃথিৱীৰ স্থলভাগৰ উপবিভাগত থকা ভূ-অৱয়ৱসমূহৰ বিষয়ে চমুকৈ লিখা।"),
          Q('s10c8-a6', 6, "এছিয়া মহাদেশৰ প্ৰাকৃতিক বৈশিষ্ট্যসমূহ চমুকৈ আলোচনা কৰা।"),
          Q('s10c8-a7', 7, "কাৰণ দৰ্শাই উত্তৰ লিখা: (ক) পৃথিৱীৰ মুঠ জনসংখ্যাৰ প্ৰায় ৯০ শতাংশই উত্তৰ গোলার্ধত থূপ খাই আছে কিয়?"),
          Q('s10c8-a8', 8, "কাৰণ দৰ্শাই উত্তৰ লিখা: (খ) এণ্টাৰ্কটিকা মহাদেশত মানুহৰ স্থায়ী বসতি নাই কিয়?")
        ]),
        sec('প্ৰশ্ন ৮: চমু উত্তৰ দিয়া (Answer Briefly)', 'continents and oceans of the world class 10', [
          Q('s10c8-b1', 1, "এছিয়া আৰু ইউৰোপ মহাদেশৰ মাজত থকা প্ৰাকৃতিক সীমা কিহে সৃষ্টি কৰিছে?"),
          Q('s10c8-b2', 2, "পৃথিৱীৰ দীৰ্ঘতম পৰ্বতমালা কোনটো আৰু ক'ত অৱস্থিত?"),
          Q('s10c8-b3', 3, "মাটিকালিৰ ভিত্তিত পৃথিৱীৰ বৃহত্তম আৰু ক্ষুদ্ৰতম মহাদেশৰ নাম লিখা।"),
          Q('s10c8-b4', 4, "পৃথিৱীৰ কোনখন দেশ কোন দুখন মহাদেশলৈ বিস্তৃত?"),
          Q('s10c8-b5', 5, "মাটিকালিৰ ভিত্তিত পৃথিৱীৰ বৃহত্তম আৰু ক্ষুদ্ৰতম দেশৰ নাম লিখা।"),
          Q('s10c8-b6', 6, "উত্তৰ আমেৰিকা মহাদেশৰ প্ৰধান পৰ্বত শ্ৰেণীটোৰ নাম কি? ই মহাদেশৰ কোন অংশত অৱস্থিত?"),
          Q('s10c8-b7', 7, "পৃথিৱীৰ বৃহত্তম মৰুভূমি কোনখন আৰু ই ক'ত অৱস্থিত?"),
          Q('s10c8-b8', 8, "এছিয়া মহাদেশৰ দুখনকৈ উত্তৰ দিশলৈ প্ৰবাহিত আৰু পূব দিশলৈ প্ৰবাহিত নদীৰ নাম লিখা।"),
          Q('s10c8-b9', 9, "অষ্ট্ৰেলিয়াৰ একোখনকৈ প্ৰধান পৰ্বতশ্ৰেণী, নদী আৰু মৰুভূমিৰ নাম লিখা।"),
          Q('s10c8-b10', 10, "ইউৰোপ মহাদেশৰ অন্তৰ্গত তথা ভূমধ্যসাগৰীয় অঞ্চলত অৱস্থিত তিনিখন দেশৰ নাম লিখা।")
        ]),
        sec('প্ৰশ্ন ৯: চমুটোকা লিখা (Short Notes)', 'continents of the world features class 10', [
          Q('s10c8-c1', 1, "চমুটোকা লিখা: পেংগিয়া"),
          Q('s10c8-c2', 2, "চমুটোকা লিখা: উত্তৰ মহাসাগৰ"),
          Q('s10c8-c3', 3, "চমুটোকা লিখা: ওছেনিয়া মহাদেশ"),
          Q('s10c8-c4', 4, "চমুটোকা লিখা: এছিয়া মহাদেশৰ নদ-নদী"),
          Q('s10c8-c5', 5, "চমুটোকা লিখা: আফ্ৰিকা মহাদেশৰ হ্ৰদসমূহ"),
          Q('s10c8-c6', 6, "চমুটোকা লিখা: ইউৰোপ মহাদেশৰ নদ-নদী"),
          Q('s10c8-c7', 7, "চমুটোকা লিখা: আপেলেছিয়ান উচ্চভূমি অঞ্চল"),
          Q('s10c8-c8', 8, "চমুটোকা লিখা: উত্তৰ আমেৰিকা মহাদেশৰ হ্ৰদসমূহ")
        ]),
        sec('প্ৰশ্ন ১০: পাৰ্থক্য লিখা (Differences)', 'differences continental shelf slope class 10', [
          Q('s10c8-d1', 1, "পাৰ্থক্য লিখা: মহীসোপান আৰু মহীঢাল"),
          Q('s10c8-d2', 2, "পাৰ্থক্য লিখা: এভাৰেষ্ট শৃংগ আৰু গডউইন অষ্টিন শৃংগ"),
          Q('s10c8-d3', 3, "পাৰ্থক্য লিখা: ওছেনিয়া মহাদেশ আৰু এণ্টাৰ্কটিকা মহাদেশ"),
          Q('s10c8-d4', 4, "পাৰ্থক্য লিখা: গোবি মৰুভূমি আৰু আটাকামা মৰুভূমি")
        ]),
        sec('প্ৰশ্ন ১১: শুদ্ধ উত্তৰটো বাছি উলিওৱা (MCQ)', 'geography of the world mcq class 10', [
          Q('s10c8-e1', 1, "পৃথিৱীৰ দ্বিতীয় বৃহত্তম মহাসাগৰ কোনখন?", { options: ["(১) প্ৰশান্ত মহাসাগৰ","(২) ভাৰত মহাসাগৰ","(৩) আটলাণ্টিক মহাসাগৰ","(৪) দক্ষিণ মহাসাগৰ"] }),
          Q('s10c8-e2', 2, "পৃথিৱীৰ ক্ষুদ্ৰতম মহাদেশ কোনখন?", { options: ["(১) উত্তৰ আমেৰিকা মহাদেশ","(২) ইউৰোপ মহাদেশ","(৩) এণ্টাৰ্কটিকা মহাদেশ","(৪) ওছেনিয়া মহাদেশ"] }),
          Q('s10c8-e3', 3, "ফকলেণ্ড দ্বীপটো কোন মহাসাগৰত অৱস্থিত?", { options: ["(১) আটলাণ্টিক মহাসাগৰ","(২) উত্তৰ মহাসাগৰ","(৩) প্ৰশান্ত মহাসাগৰ","(৪) ভাৰত মহাসাগৰ"] }),
          Q('s10c8-e4', 4, "এছিয়া আৰু আফ্ৰিকা মহাদেশক কোনখন সাগৰে পৃথক কৰিছে?", { options: ["(১) ভূমধ্য সাগৰ","(২) লোহিত সাগৰ","(৩) কাস্পিয়ান সাগৰ","(৪) আৰৱ সাগৰ"] }),
          Q('s10c8-e5', 5, "এছিয়া আৰু ইউৰোপ মহাদেশক প্ৰাকৃতিকভাৱে কিহে পৃথক কৰিছে?", { options: ["(১) ইউৰাল পৰ্বতমালা","(২) কক'চছ পৰ্বত","(৩) কাস্পিয়ান সাগৰ","(৪) ভল্গা নদী"] }),
          Q('s10c8-e6', 6, "ইকুৱেডৰ কোনখন মহাদেশত অৱস্থিত?", { options: ["(১) উত্তৰ আমেৰিকা","(২) দক্ষিণ আমেৰিকা","(৩) আফ্ৰিকা","(৪) এছিয়া"] }),
          Q('s10c8-e7', 7, "ব্ৰাজিলৰ ৰাজধানী কি?", { options: ["(১) ৰিঅ' ডি জেনেইৰো","(২) চাও পাউলো","(৩) ব্ৰাছিলিয়া","(৪) লিমা"] })
        ])
      ]
    },
    {
      no: 9, title: 'অসমৰ ভূগোল (Geography of Assam)', kind: 'ভূগোল (Geography)',
      context: `Chapter notes (SEBA Class 10 Social Science, Geography Part 2, Chapter 4: Geography of Assam (Asomor Bhugol); textbook pages 63-108, exercise on pages 107-108 (35 questions)). Write every answer in simple Assamese (Assamese script), exam-friendly: 1 mark = one line, 2 to 3 marks = 3 to 5 lines, 4 to 5 marks = points in a short paragraph.
Key facts (our own notes; pages 63-73 and 103-108 were read closely, middle pages only partly):
4.1 Population and settlement: Assam is one of the seven north-eastern states. Neighbours: Arunachal Pradesh and Bhutan (north), Mizoram and Meghalaya (south), Arunachal, Nagaland and Manipur (east), West Bengal, Tripura and Bangladesh (west/south-west). A 50 km wide Siliguri corridor (chicken's neck) joins the North-East to the rest of India. Location: 24 deg 09' N to 27 deg 58' N latitude and 89 deg 42' E to 96 deg 01' E longitude. Area 78,438 sq km, about 2.4 per cent of India. Population (2011 Census): 312.05 lakh (about 2.6 per cent of India): males 159.39 lakh, females 152.66 lakh.
Table 4.1 (2001 / 2011): literacy 63.25 / 72.19 per cent; sex ratio (females per 1000 males) 935 / 958; rural population 87.10 / 85.90 per cent; urban population 12.90 / 14.09; scheduled caste 7.40 / 7.15; scheduled tribe 12.41 / 12.45 per cent.
Towns (2011): 7 first-class towns (population 1 lakh or more): Guwahati (9,68,549), Silchar (2,28,985), Dibrugarh (1,54,019), Jorhat (1,26,124), Nagaon (1,47,134), Tinsukia (1,26,389), Tezpur (1,00,477); 6 second-class towns (50,000 to 1 lakh): Dhubri, Diphu, North Lakhimpur, Karimganj, Sivasagar, Goalpara. Guwahati is the largest city.
Population growth (Table 4.3): 1901: 32,89,680 (1.38 per cent of India, density 42 per sq km); 1911: 38,48,617; 1921: 46,36,980; 1931: 56,60,371; 1941: 66,94,790 (density 85); 1951: 80,28,856 (density 102); 1961: 1,08,37,329; 1971: 1,46,25,152; 1991: 2,24,14,322 (density 286); 2001: 2,66,55,528 (density 340); 2011: 3,12,05,576 (density 398). Decadal growth rate: 1901-11 16.99 per cent; 1911-21 20.48; 1921-31 19.90; 1931-41 20.40; 1941-51 19.93; 1951-61 34.98; 1961-71 34.95; 1971-91 24.24; 1991-2001 18.92; 2001-2011 17.07. Population doubled between 1901 and 1941. 1981 census was not held in Assam (so the figure is an estimate).
Distribution: density varies by region. Brahmaputra and Barak valleys are densely populated; Karbi Anglong and Dima Hasao (hill districts) have the lowest density (Karbi Anglong about 93, Dima Hasao 44 in 2011; 2011 hill region share about 3.75 per cent). Table 4.4 regions: Brahmaputra valley (about 85 per cent of the population), Upper Brahmaputra (about 21 per cent, density 371 in 2011), Middle Brahmaputra (about 27 per cent, density 500), Lower Brahmaputra (about 36 per cent, density higher) and Barak valley (about 11 per cent, density 545), hills (about 3.75 per cent, density 68). Districts (2011): densest Kamrup Metro (2010 per sq km), least Dima Hasao (44); most populous district Nagaon (28,23,768); least populous Dima Hasao (2,14,102). 2001 data: Kamrup had the most people (25,22,324), Dima Hasao fewest. Chirang, Kamrup (Metro), Baksa and Udalguri were created after 2001; later 6 more districts (Biswanath, Charaideo, West Karbi Anglong, Hojai, Majuli, Bajali etc.) were formed after 2015-16.
Reasons for growth: natural increase (birth rate minus death rate; birth and death rates are close to the India average), and heavy immigration, mainly from Bangladesh (East Pakistan) and refugees in 1947; during 1951-2001 Assam's population rose about 232 per cent while India's rose about 185 per cent. Modern medicine reduced the death rate. In the British period (from 1826) people were brought as tea garden labourers (Adivasis from Chotanagpur, Odisha, Bihar, Bengal) and Bengali Muslim peasants. Growth has slowed in the last decades.
Communities: since ancient times people of many languages, religions and tribes have come to Assam, giving it a composite culture.
Chapter summary (Mulokotha): Assam covers 2.4 per cent of India's area and has 2.6 per cent of its people (2011). Literacy and sex ratio rose in 2001-11. Assam has 7 first-class and 6 second-class towns. Population doubled between 1901 and 1941; growth rates were highest in 1951-71 (about 35 per cent per decade) and have since fallen. Kamrup Metro is the most densely populated district and Dima Hasao the least. Assam's position as a gateway to the North-East links its transport to the whole region's economy. Transport: roads, railways, waterways and airways. Resources: land, forest, minerals, water. About 75 per cent of Assam's people depend on agriculture; 53 per cent of workers are directly engaged in farming. Agro-climatic zones: six (1) Lower Brahmaputra valley (Nambor), (2) North bank plains, (3) Central Brahmaputra valley, (4) Upper Brahmaputra valley, (5) Barak valley, (6) Hills. Rice is the main crop: ahu, sali (winter) and boro. Jhum (shifting cultivation) is practised in Karbi Anglong and Dima Hasao hills. Industries are of five types: mining, handicraft, agro-based, power, and service. Tea is the biggest agro-based industry; Assam tea is famous worldwide. Industrial development is slow; the state's economic development should combine agriculture, industry, power, transport and services.
4.4.3 Problems of agricultural development (pages 104-105): jhum cultivation and traditional methods in hills; fragmented small plots; poor irrigation; floods and erosion (more than 25 per cent of cultivated land hit by floods, soil erosion); lack of storage and marketing, weak crop insurance; farmers do not get fair prices; lack of improved seeds, fertiliser, credit; poor transport; low mechanisation; lack of integrated planning. Cash crops: tea, jute, mustard, sugarcane, areca nut. Problems of industry: lack of planning, shortage of capital, poor transport, low power supply, no entrepreneurial spirit among local people, weak industrial policy, poor investment (also insurgency), perishable goods lack cold storage, lack of infrastructure. Industrial units: Digboi refinery (oil, since 1901), Guwahati refinery, Bongaigaon and Numaligarh refineries, petrochemical industry, fertiliser plant at Namrup, paper mills at Jogighopa and Hindustan Paper at Nagaon, cement industry, sugar mills, cotton and jute mills; about 17,500 small industries, 100 medium and large units; handloom (eri, muga, pat silk), bamboo, cane, bell-metal industry (Sarthebari), muga silk (golden yarn) is unique to Assam. Minerals: coal, oil, natural gas, limestone; Assam earns royalty. Tourism has high potential.
Model answers (Assamese) are to be composed from the notes above. Do not invent figures that are not in the notes; if a student asks for a number that is not in the notes, say it should be checked in the textbook.
VERIFY with a teacher: table numbers (SC/ST percentages, town populations, region shares) were read from scanned tables; pages 74-102 (transport, resources, agriculture details, industries) were not read, so answers to those exercise questions come only from the summary and pages 103-108.
`,
      sections: [
        sec('জনসংখ্যা, বসতি আৰু পৰিবহণ (Population and Transport)', 'assam geography population density class 10', [
          Q('s10c9-a1', 1, "অসমৰ মাটিকালি, জনসংখ্যা আৰু জনসংখ্যাৰ ঘনত্বৰ বিষয়ে তথ্যসহকাৰে চমুকৈ লিখা।"),
          Q('s10c9-a2', 2, "অসমৰ শিক্ষিতৰ হাৰ কিদৰে বৃদ্ধি হৈছে চমুকৈ উল্লেখ কৰা।"),
          Q('s10c9-a3', 3, "২০১১ চনৰ তথ্য মতে অসমত কেইখন প্ৰথম শ্ৰেণীৰ নগৰ আৰু কেইখন দ্বিতীয় শ্ৰেণীৰ নগৰ আছে?"),
          Q('s10c9-a4', 4, "১৯০১ চনৰ পৰা ২০১১ চনলৈ অসমৰ জনসংখ্যা বৃদ্ধিৰ বিষয়ে আলোচনা কৰা।"),
          Q('s10c9-a5', 5, "ভৌগোলিক অঞ্চলভেদে উপযুক্ত মানচিত্ৰৰ সহায়ত অসমৰ জনসংখ্যাৰ বিতৰণ পৰ্যালোচনা কৰা।"),
          Q('s10c9-a6', 6, "অসমৰ জনসংখ্যা বিতৰণৰ ভিন্নতাৰ কাৰণবোৰ উদাহৰণসহ চমুকৈ আলোচনা কৰা।"),
          Q('s10c9-a7', 7, "২০১১ চনৰ তথ্য মতে অসমৰ জিলাসমূহৰ ভিতৰত আটাইতকৈ বেছি জনসংখ্যাৰ ঘনত্ব থকা আৰু আটাইতকৈ কম জনসংখ্যাৰ ঘনত্ব থকা জিলাৰ নাম উল্লেখ কৰা।"),
          Q('s10c9-a8', 8, "অসমৰ জনসংখ্যাৰ বৃদ্ধিৰ কাৰণবোৰ চমুকৈ আলোচনা কৰা।"),
          Q('s10c9-a9', 9, "অসমলৈ প্ৰাচীন কালৰ পৰা বৰ্তমান সময়লৈকে হোৱা জনপ্ৰজনন সোঁতবোৰ একাদিক্ৰমে উল্লেখ কৰা।"),
          Q('s10c9-a10', 10, "অসমৰ আহোমসকলৰ জনগোষ্ঠীৰ পৰিচয় দাঙি ধৰা।"),
          Q('s10c9-a11', 11, "পৰিবহণ ব্যৱস্থাই অসমৰ অৰ্থনৈতিক উন্নতি কিদৰে সহায় কৰিছে চমুকৈ আলোচনা কৰা।"),
          Q('s10c9-a12', 12, "অসমৰ জলপৰিবহণৰ বিষয়ে এটি চমু টোকা লিখা।"),
          Q('s10c9-a13', 13, "অসমৰ পৰিবহণ ব্যৱস্থাৰ উন্নয়নৰ অন্তৰায় হিচাপে দেখা পাঁচটা প্ৰধান কাৰণ উল্লেখ কৰা।")
        ]),
        sec('সম্পদ আৰু কৃষি (Resources and Agriculture)', 'assam resources agriculture class 10', [
          Q('s10c9-b14', 14, "সম্পদ বুলিলে কি বুজা? অসমৰ প্ৰধান প্ৰাকৃতিক সম্পদবোৰ কি কি?"),
          Q('s10c9-b15', 15, "অসমৰ প্ৰধান তেল ক্ষেত্ৰসমূহ উল্লেখ কৰা।"),
          Q('s10c9-b16', 16, "অসমৰ জলসম্পদৰ বিষয়ে চমুকৈ লিখা।"),
          Q('s10c9-b17', 17, "অসমৰ প্ৰাকৃতিক সম্পদসমূহৰ অপব্যয়ৰ কাৰণবোৰ কি কি?"),
          Q('s10c9-b18', 18, "বৰ্ধিত জনসংখ্যাই প্ৰাকৃতিক সম্পদৰ ওপৰত কেনেদৰে প্ৰভাৱ পেলাইছে?"),
          Q('s10c9-b19', 19, "অসমৰ বৃহৎ জনসংখ্যা বাজ্যখনৰ বোজা (সমস্যা) নে সম্পদ? আলোচনা কৰা।"),
          Q('s10c9-b20', 20, "অসমৰ মানৱ সম্পদ গঢ়িবলৈ কেনে পদক্ষেপ গ্ৰহণ কৰিব লাগে?"),
          Q('s10c9-b21', 21, "অসমৰ অৰ্থনীতিত কৃষিখণ্ডৰ ভূমিকা সম্পৰ্কে চমুকৈ আলোচনা কৰা।"),
          Q('s10c9-b22', 22, "অসমৰ কৃষি-জলবায়ুবীয় অঞ্চলবোৰ কি কি? এইকেইটাৰ বৈশিষ্ট্য চমুকৈ উল্লেখ কৰা।"),
          Q('s10c9-b23', 23, "অসমত কি কি ধানৰ খেতি কৰা হয়? এইকেইটাৰ বিষয়ে চমুকৈ লিখা।"),
          Q('s10c9-b24', 24, "ধান কিয় অসমৰ প্ৰধান শস্য হিচাপে পৰিগণিত হৈছে?"),
          Q('s10c9-b25', 25, "অসমত কি কি মাহজাতীয় শস্যৰ খেতি কৰা হয়?")
        ]),
        sec('উদ্যোগ আৰু অৰ্থনৈতিক উন্নয়ন (Industry and Economic Development)', 'assam industries economy class 10', [
          Q('s10c9-c26', 26, "অসমৰ ঝুম খেতিৰ বিষয়ে চমুকৈ লিখা।"),
          Q('s10c9-c27', 27, "২০১৪ চনৰ অসম ঔদ্যোগিক আৰু বিনিয়োগ নীতিৰ প্ৰধান লক্ষ্যবোৰ কি কি?"),
          Q('s10c9-c28', 28, "সেৱা খণ্ডৰ উদ্যোগ বুলিলে কি বুজায়? উদাহৰণ দি বুজাই লিখা।"),
          Q('s10c9-c29', 29, "অসমৰ প্ৰধান কৃষিভিত্তিক উদ্যোগবোৰ কি কি?"),
          Q('s10c9-c30', 30, "অসমৰ চাহ উদ্যোগৰ বিষয়ে চমুকৈ লিখা।"),
          Q('s10c9-c31', 31, "অসমৰ মীন উদ্যোগৰ বৰ্তমান অৱস্থা কেনেকুৱা?"),
          Q('s10c9-c32', 32, "অসমৰ কৃষি উন্নয়নৰ সমস্যাবোৰ উল্লেখ কৰা।"),
          Q('s10c9-c33', 33, "অসমৰ ঔদ্যোগিক বিকাশ এতিয়াও কিয় মন্থৰ হৈ আছে তাৰ কাৰণসমূহ লিখা।"),
          Q('s10c9-c34', 34, "অসমৰ পৰ্যটন উদ্যোগৰ সমস্যাবোৰ উল্লেখ কৰা।"),
          Q('s10c9-c35', 35, "অসমৰ অৰ্থনৈতিক উন্নয়নৰ সম্ভাৱনাবোৰ কি কি?")
        ])
      ]
    },
    {
      no: 10, title: 'ভাৰতীয় গণতন্ত্ৰ (Indian Democracy)', kind: 'ৰাজনীতি বিজ্ঞান (Political Science)',
      context: `Chapter notes (SEBA Class 10 Social Science, Political Science, Chapter 1: Indian Democracy; exercise অনুশীলনী). Write every answer in simple Assamese (Assamese script), exam-friendly: 1 mark = one line, 2 to 3 marks = 3 to 5 lines, 4 to 5 marks = short structured points. Do not add facts that are not listed here.
Key facts: In the 1945 election in England the Labour Party won. The British government sent the Cabinet Mission to India (arrived 24 March 1946; three British cabinet ministers) to discuss the transfer of power and the framing of a constitution. The Constituent Assembly was formed under the Cabinet Mission plan (elections 1946); its first meeting was on 9 December 1946 with Dr Sachchidananda Sinha as temporary president; Dr Rajendra Prasad was elected its permanent president. The Drafting Committee was formed on 29 August 1947 with Dr B.R. Ambedkar as chairman. The Constitution was adopted on 26 November 1949 and came into force on 26 January 1950 (Republic Day). From 15 August 1947 to 26 January 1950 India was governed under the Government of India Act 1935 (adapted), a law of the British Parliament. The Objectives Resolution was moved by Jawaharlal Nehru on 13 December 1946 in the Constituent Assembly and adopted on 22 January 1947; it set the ideals later reflected in the Preamble: India an independent sovereign republic, a union of states, power coming from the people, justice, equality and freedom for all, safeguards for minorities, backward and tribal areas, protection of territory, and a place for India in world peace and cooperation. The Preamble begins 'We, the people of India' because the Constitution gets its authority from the people and is made for them. Preamble words: Sovereign (supreme, free of any outside control, in internal and external matters), Socialist (economic and social equality, reduce inequality of income and wealth, mixed economy), Secular (no state religion, equal respect to all religions), Democratic (rule by the people through elected representatives, adult franchise), Republic (head of state, the President, is elected, not hereditary). 'Socialist' and 'Secular' were added by the 42nd Amendment, 1976. The Preamble also states the aims of justice, liberty, equality and fraternity. Federalism: the word Federation comes from the Latin word 'Foedus' meaning treaty or agreement; the homeland of federation is the United States of America; Canada's constitution is quasi-federal. India has a written constitution, division of powers between the Union and the states (Union, State and Concurrent lists), an independent judiciary and a rigid-flexible amendment procedure, but with a strong Centre (single citizenship, emergency powers, Governor appointed by the President, single judiciary, all-India services). Scholars like K.C. Wheare called it 'quasi-federal'. Article 1 calls India a 'Union of States'. The Sarkaria Commission (1983) examined Centre-state relations; today India is described as cooperative federalism. India has no dual citizenship, only single citizenship. Parliamentary system: the idea was taken from England (Britain); earlier British laws (including the Government of India Act 1935) had introduced a limited parliamentary system. Features: nominal head (President) and real executive (Council of Ministers headed by the Prime Minister); the Council of Ministers is responsible to the Lok Sabha; the party or coalition with majority in the Lok Sabha forms the government; Parliament consists of the President, Rajya Sabha and Lok Sabha; ministers are members of the legislature; the government can be removed by a no-confidence vote; Lok Sabha can be dissolved; collective responsibility.
Model answers (Assamese):
Very short 1: ১৯৪৫ চনৰ নিৰ্বাচনত ইংলেণ্ডত শ্ৰমিক দল (লেবাৰ পাৰ্টি) জয়ী হৈছিল।
Very short 2: ১৯৪৬ চনৰ ২৪ মাৰ্চত কেবিনেট মিছন ভাৰতলৈ আহিছিল।
Very short 3: সংবিধান সভাৰ প্ৰথম (অস্থায়ী) সভাপতি আছিল ড° সচ্চিদানন্দ সিনহা।
Very short 4: খচৰা সমিতিৰ অধ্যক্ষ আছিল ড° বি. আৰ. আম্বেদকাৰ।
Very short 5: ১৯৭৬ চনৰ ৪২ নং সংশোধনী মতে।
Very short 6: ইংৰাজী Federation শব্দটো লেটিন শব্দ 'Foedus'ৰ পৰা আহিছে।
Very short 7: আমেৰিকা যুক্তৰাষ্ট্ৰক (U.S.A.) যুক্তৰাষ্ট্ৰৰ গৃহভূমি বুলি কোৱা হয়।
Very short 8: নাই, ভাৰতবৰ্ষত দ্বৈত নাগৰিকত্বৰ ব্যৱস্থা নাই; একক নাগৰিকত্ব আছে।
Very short 9: ইংলেণ্ডৰ (ব্ৰিটেইনৰ) সংবিধানৰ পৰা।
Short 1: ভাৰতক ক্ষমতা হস্তান্তৰ কৰাৰ বিষয়ে আলোচনা কৰিবলৈ আৰু ভাৰতৰ সংবিধান প্ৰণয়নৰ ব্যৱস্থা কৰিবলৈ ব্ৰিটিছ চৰকাৰে কেবিনেট মিছনক ভাৰতলৈ পঠাইছিল। ইয়াৰ প্ৰস্তাৱ অনুসৰি সংবিধান সভা গঠন কৰা হৈছিল।
Short 2: ১৯৪৭ চনৰ ১৫ আগষ্টৰ পৰা ১৯৫০ চনৰ ২৬ জানুৱাৰীলৈ ১৯৩৫ চনৰ ভাৰত চৰকাৰ আইন (সংশোধিত ৰূপত)ৰ ভিত্তিত শাসন ব্যৱস্থা চলিছিল। এই আইনখন ব্ৰিটিছ সংসদে প্ৰস্তুত কৰিছিল।
Short 3: সংবিধানৰ চূড়ান্ত ক্ষমতাৰ উৎস ভাৰতৰ জনসাধাৰণ বুলি দেখুৱাবলৈ প্ৰস্তাৱনাত 'আমি ভাৰতীয় জনসাধাৰণে' বুলি উল্লেখ কৰা হৈছে। অৰ্থাৎ সংবিধান জনগণৰ দ্বাৰা আৰু জনগণৰ বাবে গৃহীত হৈছে, কোনো বিদেশী শক্তি বা ৰজাই দিয়া নহয়।
Short 4: 'সাৰ্বভৌম' মানে সৰ্বোচ্চ ক্ষমতাসম্পন্ন। ভাৰত আভ্যন্তৰীণ আৰু বৈদেশিক সকলো বিষয়ত স্বাধীন, কোনো বিদেশী শক্তিৰ নিয়ন্ত্ৰণত নহয়।
Short 5: ১৯৭৬ চনৰ ৪২ নং সংশোধনী অনুসৰি সংবিধানৰ প্ৰস্তাৱনাত 'সমাজবাদী' আৰু 'ধৰ্মনিৰপেক্ষ' শব্দ দুটা সন্নিবিষ্ট কৰা হৈছে।
Short 6: যিটো যুক্তৰাষ্ট্ৰত যুক্তৰাষ্ট্ৰৰ কিছুমান বৈশিষ্ট্য আৰু এককেন্দ্ৰিক ব্যৱস্থাৰ কিছুমান বৈশিষ্ট্য দুয়োটা থাকে, তাক অৰ্ধ (আধা) যুক্তৰাষ্ট্ৰ বোলা হয়। ভাৰতৰ ব্যৱস্থাক শক্তিশালী কেন্দ্ৰৰ বাবে এনেকৈ কোৱা হয়।
Short 7: ১৯৩৫ চনৰ ভাৰত চৰকাৰ আইন (আৰু ইয়াৰ আগৰ ১৯০৯, ১৯১৯ চনৰ আইন)ৰ দ্বাৰা পৰাধীন ভাৰতত সীমিত সংসদীয় পদ্ধতি প্ৰৱৰ্তন কৰা হৈছিল।
Long 1: প্ৰস্তাৱনাত সাৰ্বভৌম, সমাজবাদী, ধৰ্মনিৰপেক্ষ, গণতান্ত্ৰিক আৰু গণৰাজ্য — এই পাঁচটা মূল আদৰ্শ আছে; লগতে ন্যায়, স্বাধীনতা, সমতা আৰু ভাতৃত্বৰ লক্ষ্য আছে। 'আমি ভাৰতীয় জনসাধাৰণে' বুলি আৰম্ভ হোৱাৰ অৰ্থ হ'ল সংবিধানৰ উৎস জনগণ। ব্যক্তিৰ মৰ্যাদা আৰু ৰাষ্ট্ৰৰ একতা আৰু অখণ্ডতাও ইয়াত আছে।
Long 2: (১) সাৰ্বভৌম — আভ্যন্তৰীণ আৰু বৈদেশিক বিষয়ত সম্পূৰ্ণ স্বাধীন। (২) সমাজবাদী — অৰ্থনৈতিক আৰু সামাজিক সমতা, বৈষম্য হ্ৰাস। (৩) ধৰ্মনিৰপেক্ষ — ৰাষ্ট্ৰৰ কোনো নিজা ধৰ্ম নাই, সকলো ধৰ্মক সমান সন্মান। (৪) গণতান্ত্ৰিক — জনগণৰ নিৰ্বাচিত প্ৰতিনিধিৰ দ্বাৰা শাসন। (৫) গণৰাজ্য — ৰাষ্ট্ৰপ্ৰধান নিৰ্বাচিত, বংশানুক্ৰমিক নহয়।
Long 3: ১৯৪৬ চনৰ ১৩ ডিচেম্বৰত জৱাহৰলাল নেহৰুৱে সংবিধান সভাত উদ্দেশ্য-প্ৰস্তাৱ উত্থাপন কৰিছিল আৰু ১৯৪৭ চনৰ ২২ জানুৱাৰীত গৃহীত হৈছিল। ইয়াত ভাৰতক স্বাধীন সাৰ্বভৌম গণৰাজ্য আৰু ৰাজ্যৰ সংঘ ঘোষণা কৰা হৈছিল, জনগণক ক্ষমতাৰ উৎস বুলি কোৱা হৈছিল, ন্যায়, সমতা আৰু স্বাধীনতাৰ নিশ্চয়তা, সংখ্যালঘু, অনুন্নত আৰু জনজাতিৰ সুৰক্ষা, ভূখণ্ডৰ অখণ্ডতা আৰু বিশ্বশান্তিত সহযোগিতাৰ কথা আছিল। এই প্ৰস্তাৱেই প্ৰস্তাৱনাৰ ভিত্তি।
Long 4: (১) লিখিত সংবিধান। (২) কেন্দ্ৰ আৰু ৰাজ্যৰ মাজত ক্ষমতা বিভাজন (কেন্দ্ৰীয়, ৰাজ্যিক, যুগ্ম তালিকা)। (৩) স্বাধীন ন্যায়পালিকা। (৪) সংবিধানৰ সৰ্বোচ্চতা। (৫) কেন্দ্ৰ শক্তিশালী — একক নাগৰিকত্ব, জৰুৰীকালীন ক্ষমতা, ৰাজ্যপাল ৰাষ্ট্ৰপতিয়ে নিযুক্ত কৰা। সেয়ে ইয়াক 'অৰ্ধ যুক্তৰাষ্ট্ৰ' বা 'সহযোগিতামূলক যুক্তৰাষ্ট্ৰ' বুলি কোৱা হয়; 'ৰাজ্যৰ সংঘ' (অনুচ্ছেদ ১)।
Long 5: (১) নামমাত্ৰ প্ৰধান ৰাষ্ট্ৰপতি আৰু প্ৰকৃত ক্ষমতা মন্ত্ৰী পৰিষদৰ হাতত। (২) প্ৰধানমন্ত্ৰী মন্ত্ৰী পৰিষদৰ প্ৰধান। (৩) লোকসভাত সংখ্যাগৰিষ্ঠ দলে চৰকাৰ গঠন কৰে। (৪) মন্ত্ৰী পৰিষদ লোকসভাৰ ওচৰত দায়বদ্ধ (সম্মিলিত দায়িত্ব)। (৫) মন্ত্ৰীসকল আইনসভাৰ সদস্য। (৬) অনাস্থা প্ৰস্তাৱেৰে চৰকাৰ অপসাৰণ কৰিব পাৰি; লোকসভা ভংগ কৰিব পাৰি। (৭) সংসদ ৰাষ্ট্ৰপতি, ৰাজ্যসভা আৰু লোকসভাৰে গঠিত।`,
      sections: [
        sec('অতি চুটি উত্তৰৰ প্ৰশ্ন (Very Short Answer Questions)', 'cabinet mission 1946 constituent assembly india class 10', [
          Q('s10c10-a1', 1, "১৯৪৫ চনত অনুষ্ঠিত হোৱা নিৰ্বাচনত ইংলেণ্ডত কোনটো দল জয়ী হৈছিল?"),
          Q('s10c10-a2', 2, "'কেবিনেট মিছন' ভাৰতলৈ কেতিয়া আহিছিল?"),
          Q('s10c10-a3', 3, "সংবিধান সভাৰ প্ৰথম সভাপতি কোন আছিল?"),
          Q('s10c10-a4', 4, "খচৰা সমিতিৰ অধ্যক্ষজনৰ নাম কি?"),
          Q('s10c10-a5', 5, "'সমাজবাদী' আৰু 'ধৰ্মনিৰপেক্ষ' শব্দ দুটা সংবিধানৰ কিমান সংশোধনী মতে প্ৰস্তাৱনাত সন্নিবিষ্ট হৈছিল?"),
          Q('s10c10-a6', 6, "ইংৰাজী Federation শব্দটো কোনটো লেটিন শব্দৰপৰা আহিছে?"),
          Q('s10c10-a7', 7, "'যুক্তৰাষ্ট্ৰৰ গৃহভূমি' বুলি কাক কোৱা হয়?"),
          Q('s10c10-a8', 8, "ভাৰতবৰ্ষত দ্বৈত নাগৰিকত্বৰ ব্যৱস্থা আছেনে?"),
          Q('s10c10-a9', 9, "ভাৰতবৰ্ষৰ সংসদীয় গণতন্ত্ৰৰ ধাৰণাটো কোনখন দেশৰ সংবিধানৰপৰা অনুকৰণ কৰা হৈছে?")
        ]),
        sec('চুটি উত্তৰৰ প্ৰশ্ন (Short Answer Questions)', 'preamble of indian constitution sovereign socialist secular class 10', [
          Q('s10c10-b1', 1, "ব্ৰিটিছ চৰকাৰে 'কেবিনেট মিছন'ক কিয় ভাৰতলৈ পঠাইছিল?"),
          Q('s10c10-b2', 2, "১৯৪৭ চনৰ ১৫ আগষ্টৰপৰা ১৯৫০ চনৰ ২৬ জানুৱাৰীলৈ ভাৰতবৰ্ষৰ শাসন ব্যৱস্থা কি আইনৰ ভিত্তিত চলিছিল আৰু আইনখন কোনে প্ৰস্তুত কৰিছিল?"),
          Q('s10c10-b3', 3, "প্ৰস্তাৱনাত 'আমি ভাৰতীয় জনসাধাৰণে' বুলি কিয় উল্লেখ কৰা হৈছে?"),
          Q('s10c10-b4', 4, "'সাৰ্বভৌম' মানে কি বুজা?"),
          Q('s10c10-b5', 5, "কোন চনৰ কিমান সংখ্যক সংশোধনী অনুসৰি সংবিধানৰ প্ৰস্তাৱনাত 'সমাজবাদী' আৰু 'ধৰ্মনিৰপেক্ষ' শব্দ দুটা সন্নিবিষ্ট কৰা হৈছে?"),
          Q('s10c10-b6', 6, "'অৰ্ধ যুক্তৰাষ্ট্ৰ' কাক বোলে?"),
          Q('s10c10-b7', 7, "কোনকেইখন আইনে পৰাধীন ভাৰতবৰ্ষত সীমিত সংসদীয় পদ্ধতিৰ প্ৰৱৰ্তন কৰিছিল?")
        ]),
        sec('দীঘল উত্তৰৰ প্ৰশ্ন (Long Answer Questions)', 'indian federalism parliamentary system features class 10 political science', [
          Q('s10c10-c1', 1, "ভাৰতবৰ্ষৰ সংবিধানৰ প্ৰস্তাৱনাত সংবিধানৰ আদৰ্শ কেনেদৰে প্ৰকাশ পাইছে আলোচনা কৰা।"),
          Q('s10c10-c2', 2, "'সাৰ্বভৌম', 'সমাজবাদী', 'ধৰ্মনিৰপেক্ষ', 'গণতান্ত্ৰিক' আৰু 'গণৰাজ্য' বুলিলে কি বুজা বহলাই লিখা।"),
          Q('s10c10-c3', 3, "নেহৰুৰ উদ্দেশ্য সম্পৰ্কিত প্ৰস্তাৱকেইটা আলোচনা কৰা।"),
          Q('s10c10-c4', 4, "ভাৰতবৰ্ষৰ যুক্তৰাষ্ট্ৰীয় ব্যৱস্থাৰ বৈশিষ্ট্যসমূহ আলোচনা কৰা।"),
          Q('s10c10-c5', 5, "ভাৰতবৰ্ষৰ সংসদীয় পদ্ধতিৰ চৰকাৰৰ উল্লেখযোগ্য বৈশিষ্ট্যসমূহৰ ওপৰত ব্যাখ্যা আগবঢ়োৱা।")
        ])
      ]
    },
    {
      no: 11, title: 'আন্তৰ্জাতিক সংস্থা — ৰাষ্ট্ৰসংঘ আৰু অন্যান্য (International Organisation: United Nations and Others)', kind: 'ৰাজনীতি বিজ্ঞান (Political Science)',
      context: `Chapter notes (SEBA Class 10 Social Science, Part III Political Science, Chapter 2: International Organisation - the United Nations and others; textbook pages 11-18, exercise on page 18). Write every answer in simple Assamese (Assamese script), exam-friendly: 1 mark = one line, 2 to 3 marks = 3 to 5 lines, 4 to 5 marks = points in a short paragraph.
Key facts (from the textbook):
2.1 Objectives and organs. After the First World War (1914-18) the League of Nations was formed for lasting peace; it failed and the Second World War broke out in 1939. The United Nations Organisation was born on 24 October 1945 (51 original member states signed the Charter at the San Francisco conference); 24 October is celebrated as United Nations Day. Today it has 193 members. Its headquarters are in New York, USA.
The UN Charter has 111 articles. Article 1 lists four objectives: (1) maintain international peace and security; (2) develop friendly relations among nations based on equal rights and self-determination; (3) achieve international cooperation in solving economic, social and cultural problems and promote respect for human rights and fundamental freedoms for all; (4) be a centre for harmonising the actions of nations to attain these ends.
Principles: (1) the UN is based on the sovereign equality of all members; (2) members must fulfil the obligations of the Charter; (3) settle disputes by peaceful means without endangering peace, security and justice; (4) members must not use force against the territorial integrity or political independence of any state; (5) members must help the UN in any action it takes, and must not help a state against which the UN takes preventive or enforcement action; (6) the UN does not interfere in matters that are essentially within the domestic jurisdiction of a state.
Six principal organs: (1) General Assembly, (2) Security Council, (3) Economic and Social Council, (4) Trusteeship Council, (5) International Court of Justice, (6) Secretariat.
General Assembly: the largest organ; all member states are members; each state may send up to five representatives but has only one vote; meets once a year; works through committees.
Security Council: the most important organ. 5 permanent members (USA, Great Britain, France, Russia, China) and originally 6 non-permanent members; in 1963 Article 23 was amended and non-permanent members became 10 (total 15). Non-permanent members are elected by the General Assembly for two years. Permanent members have the veto power; a decision needs the votes of 9 members including all five permanent members; if a permanent member votes 'no' (veto) the decision fails.
Economic and Social Council (ECOSOC): 18 members at first; increased to 27 in 1965 and 54 in 1973; elected for 3 years by the General Assembly; works on international economic, social, cultural, educational and health matters (Article 55).
Trusteeship Council (Article 76): looks after the trust territories so that they move towards self-government or independence; it has almost finished its work.
International Court of Justice: seat at The Hague; 15 judges; the main judicial organ; settles disputes between states; its judgement is binding on the parties.
Secretariat: headed by the Secretary-General, appointed by the General Assembly on the recommendation of the Security Council for 5 years, can be re-appointed. First Secretary-General: Trygve Lie of Norway. Present (as written in the textbook): Antonio Guterres of Portugal.
Specialised agencies: ILO (International Labour Organization), WHO (World Health Organization), UNDP (United Nations Development Programme), UNHRC (UN Human Rights Commission), UNICEF (UN International Children's Emergency Fund), UNESCO (UN Educational, Scientific and Cultural Organization), IMF (International Monetary Fund), FAO (Food and Agriculture Organisation).
2.2 UN and world peace: the UN has helped to settle many disputes peacefully; its record is mixed (USA's powerful position, some actions without UN approval). Disarmament: Disarmament Commission formed in January 1952; treaties: Partial Nuclear Test Ban Treaty 1963, Outer Space Treaty 1967, Nuclear Non-proliferation Treaty 1968, Seabed Control Treaty 1971, SALT-I 1972, SALT-II 1979, Nuclear Arms Control agreement 1993, START-1 (1991) and START-2 (1993), Comprehensive Test Ban Treaty (CTBT) 1996 (158 states signed), Preventive Diplomacy adopted in June 2007.
2.3 UN and human rights: the UN Human Rights Commission was set up on 16 February 1946 (18 members at first, 21 in 1962, 53 in 1990; members elected for 3 years). Human Rights Declaration: adopted by the General Assembly on 10 December 1948 with the support of 48 states; 10 December is Human Rights Day; it has a preamble and 30 articles; two aims: (1) list the rights needed by all people; (2) member states accept these rights. It is not a binding treaty but a moral and political guide.
India: National Human Rights Commission set up on 12 October 1993 (the President issued an ordinance on 28 September 1993; the Protection of Human Rights Act was passed in January 1994). The chairperson is a retired Chief Justice of the Supreme Court; members: a Supreme Court judge (serving or retired), a High Court chief justice (serving or retired), and two persons with knowledge of human rights; also chairpersons of the National Commission for Minorities, SC/ST Commission and Women's Commission are members; appointed by the President for 5 years.
2.4 Other important international organisations (with headquarters): Commonwealth of Nations (London), Amnesty International (London), NATO (Brussels), International Renewable Energy Agency (UAE), APEC (Singapore), ASEAN (Jakarta), ICC cricket (Dubai), FIFA (Zurich), World Economic Forum (Geneva), International Hockey Federation (Lausanne, Switzerland), SAARC (Kathmandu).
Exercise answers (Assamese), to be composed from the notes above. Very short: 1 ১৯৪৫ চনৰ ২৪ অক্টোবৰত দ্বিতীয় বিশ্বযুদ্ধৰ ভয়াবহতাৰ পিছত বিশ্বশান্তি ৰক্ষাৰ বাবে ৰাষ্ট্ৰসংঘ গঠন হৈছিল। 2 ছটা অংগ: সাধাৰণ সভা, নিৰাপত্তা পৰিষদ, অৰ্থনৈতিক আৰু সামাজিক পৰিষদ, ন্যাসৰক্ষী পৰিষদ, আন্তৰ্জাতিক ন্যায়ালয়, সচিবালয়। 3 ILO আৰু WHO (বা UNICEF, UNESCO)। 4 আংশিক পাৰমাণৱিক পৰীক্ষা নিষিদ্ধকৰণ চুক্তি (১৯৬৩) আৰু পাৰমাণৱিক অস্ত্ৰ সংকোচন চুক্তি (১৯৬৮)। 5 মানৱ অধিকাৰ হৈছে প্ৰত্যেক ব্যক্তিৰ মৰ্যাদাপূৰ্ণ জীৱন যাপনৰ বাবে প্ৰয়োজনীয় মৌলিক অধিকাৰ।
VERIFY: the textbook's long-answer points were summarised from the notes above; check numbers (members 193, 111 articles) against the latest edition.`,
      sections: [
        sec('অতি চমু উত্তৰৰ প্ৰশ্ন (Very Short Answer Questions)', 'united nations organs class 10 political science', [
          Q('s10c11-1', 1, "ৰাষ্ট্ৰসংঘ কিয় গঠন হৈছিল?"),
          Q('s10c11-2', 2, "ৰাষ্ট্ৰসংঘৰ অংগকেইটাৰ নাম লিখা।"),
          Q('s10c11-3', 3, "ৰাষ্ট্ৰসংঘৰ লগত জড়িত থকা দুটা এজেন্সীৰ নাম লিখা।"),
          Q('s10c11-4', 4, "নিৰস্ত্ৰীকৰণ সম্পৰ্কত সম্পাদিত হোৱা দুখন চুক্তিৰ নাম লিখা।"),
          Q('s10c11-5', 5, "মানৱ অধিকাৰ মানে কি বুজা?")
        ]),
        sec('দীঘল উত্তৰৰ প্ৰশ্ন (Long Answer Questions)', 'united nations human rights disarmament class 10', [
          Q('s10c11-6', 6, "ৰাষ্ট্ৰসংঘ গঠনৰ উদ্দেশ্য আৰু ইয়াৰ নীতিকেইটা আলোচনা কৰা।"),
          Q('s10c11-7', 7, "ৰাষ্ট্ৰসংঘ নিৰাপত্তা পৰিষদৰ ওপৰত এটা টোকা লিখা।"),
          Q('s10c11-8', 8, "বিশ্বশান্তিৰ বাবে ৰাষ্ট্ৰসংঘই লোৱা পদক্ষেপসমূহ আলোচনা কৰা।"),
          Q('s10c11-9', 9, "ভাৰতবৰ্ষৰ ৰাষ্ট্ৰীয় মানৱ অধিকাৰ আয়োগ সম্পৰ্কত এটা টোকা লিখা।"),
          Q('s10c11-10', 10, "মানৱ অধিকাৰ সম্পৰ্কত ৰাষ্ট্ৰসংঘই লোৱা পদক্ষেপ আলোচনা কৰা।")
        ]),
        sec('অভ্যাস: বহুবিকল্প আৰু চমু প্ৰশ্ন (Extra Practice)', 'united nations class 10 political science mcq', [
          Q('s10c11-11', 11, "ৰাষ্ট্ৰসংঘ কোন তাৰিখে জন্ম হৈছিল?", { options: ["(১) ১৫ আগষ্ট ১৯৪৭", "(২) ২৪ অক্টোবৰ ১৯৪৫", "(৩) ১০ ডিচেম্বৰ ১৯৪৮", "(৪) ২৬ জানুৱাৰী ১৯৫০"] }),
          Q('s10c11-12', 12, "নিৰাপত্তা পৰিষদৰ স্থায়ী সদস্য কেইজন?", { options: ["(১) তিনি", "(২) চাৰি", "(৩) পাঁচ", "(৪) ছয়"] }),
          Q('s10c11-13', 13, "আন্তৰ্জাতিক ন্যায়ালয় ক'ত অৱস্থিত?", { options: ["(১) নিউয়ৰ্ক", "(২) জেনেভা", "(৩) দ্য হেগ", "(৪) লণ্ডন"] }),
          Q('s10c11-14', 14, "মানৱ অধিকাৰ দিৱস কোন তাৰিখে পালন কৰা হয়?", { options: ["(১) ২৪ অক্টোবৰ", "(২) ১০ ডিচেম্বৰ", "(৩) ১২ অক্টোবৰ", "(৪) ১৬ ফেব্ৰুৱাৰী"] }),
          Q('s10c11-15', 15, "ৰাষ্ট্ৰসংঘৰ প্ৰথম সচিব প্ৰধান কোন আছিল?", { options: ["(১) কফি আন্নান", "(২) ট্ৰিগভে লী", "(৩) আন্তনিও গুটেৰেছ", "(৪) উ থাণ্ট"] }),
          Q('s10c11-16', 16, "ভাৰতৰ ৰাষ্ট্ৰীয় মানৱ অধিকাৰ আয়োগ কেতিয়া গঠন কৰা হৈছিল?"),
          Q('s10c11-17', 17, "ভেটো ক্ষমতা মানে কি? কোনে এই ক্ষমতা প্ৰয়োগ কৰিব পাৰে?"),
          Q('s10c11-18', 18, "ৰাষ্ট্ৰসংঘৰ সাধাৰণ সভাৰ গঠন আৰু কাৰ্য লিখা।"),
          Q('s10c11-19', 19, "জাতিসংঘ (League of Nations) কিয় ব্যৰ্থ হৈছিল?")
        ])
      ]
    },
    {
      no: 12, title: 'মুদ্ৰা আৰু বেংক ব্যৱস্থা (Money and Banking)', kind: 'অৰ্থনীতি বিজ্ঞান (Economics)',
      context: `Chapter notes (SEBA Class 10 Social Science, Part III Economics, Chapter 1: Money and Banking; textbook pages 19-36, exercise on page 37). Write every answer in simple Assamese (Assamese script), exam-friendly: 1 mark = one line, 2 to 3 marks = 3 to 5 lines, 4 to 5 marks = points in a short paragraph.
Key facts (from the textbook):
1. Barter system: goods exchanged for goods. Drawbacks: lack of double coincidence of wants, no common measure of value, difficulty of storing value, difficulty of deferred payments, goods cannot be divided. Money evolved to remove these problems.
2. Money = anything generally accepted as a medium of exchange, measure of value and store of value. Characteristics: general acceptability, portability, durability, divisibility, homogeneity, stability of value, limited supply, recognisability.
3. Functions of money: medium of exchange, measure of value (unit of account), store of value, standard of deferred payment.
4. Kinds of money (as classified in the book): full-bodied/standard money, token money, legal tender (unlimited legal tender and limited legal tender), non-legal tender (e.g. cheque), fiat money (money by government order; paper money and coins), representative/token money (face value is more than the metal or paper value, e.g. Rs 5 coin, Rs 100 note), cheque money (a cheque is not money but an order to pay; it has no general acceptability; called near money), standard money (rupee is the standard unit of India; 1 rupee = 100 paise), hot money, tight money (created when the central bank raises interest rates and credit shrinks), cheap money (created when the central bank lowers interest rates and credit expands), black money (income hidden from the government to avoid tax, arises from economic crime), high-powered money (the part of money supply directly controlled by the central bank).
5. Role of money: makes exchange easy, helps the market price system, prices are expressed in money. Drawbacks of money: instability of value (inflation or deflation), concentration of wealth and social inequality, moral decay (corruption), black money.
6. Bank: a financial institution that accepts deposits from savers and gives loans. Origin: word comes from the Italian 'banco' (bench); Bank of Venice is regarded as the first bank. In India the first bank was Bank of Hindustan (1770); the first bank of Assam was Guwahati Bank (1926).
7. Classification of banks: (1) Central bank, (2) Commercial banks, (3) Industrial Development Bank of India (IDBI, 1964), (4) Regional Rural Banks (RRB, first 5 set up in 1975), (5) NABARD (1982), (6) SIDBI (1990; head office Lucknow).
8. Central bank: apex bank of a country. Sweden's Riksbank (1656) is the oldest. In India it is the Reserve Bank of India, set up in 1935. Functions: (1) issues paper currency (monopoly), (2) controls the volume of deposit money and credit, (3) acts as banker to the commercial banks (lender of last resort), (4) banker, agent and adviser to the government, (5) custodian of foreign exchange, fixes exchange rate, (6) clearing house function, (7) developmental functions such as priority-sector lending, (8) other functions.
9. Commercial bank functions: (1) accept deposits (current, fixed/time, savings), (2) give loans, (3) create credit (primary/passive deposits and derivative/active deposits; with a 20 percent reserve, deposit of 1000 can create total deposits of 5000, i.e. a multiple), (4) other services: safe custody of valuables, agency services, locker.
10. IDBI: gives financial help to industry, promotes industrial development, lends to backward areas at low interest, trains for entrepreneurship. RRB: lends to small farmers, artisans and labourers at low interest, collects rural savings. NABARD: apex institution for agricultural and rural credit, refinances other banks, supervises. SIDBI: finances small industries, provides modern technology, helps marketing.
11. Non-bank financial institutions also collect savings and give loans, but cannot accept cheques as payment and have no deposit insurance; they are registered with the RBI.
VERIFY: some figures (counts of RRBs, years) may differ in newer editions.`,
      sections: [
        sec('অতি চমু উত্তৰৰ প্ৰশ্ন', 'money and banking class 10 economics SEBA', [
          Q('s10c12-1', 1, "বিনিময় প্ৰথা কি?"),
          Q('s10c12-2', 2, "মুদ্ৰা কি?"),
          Q('s10c12-3', 3, "মুদ্ৰাৰ এটা মুখ্য কাৰ্য উল্লেখ কৰা।"),
          Q('s10c12-4', 4, "অবিহিত মুদ্ৰাৰ এটা উদাহৰণ দিয়া।"),
          Q('s10c12-5', 5, "প্ৰতিনিধিত্বমূলক কাগজী মুদ্ৰা কি?"),
          Q('s10c12-6', 6, "বেংক কি?"),
          Q('s10c12-7', 7, "ভাৰতীয় ৰিজাৰ্ভ বেংক কোন চনত স্থাপিত হৈছিল?"),
          Q('s10c12-8', 8, "চলিত আমানত কি?")
        ]),
        sec('চমু উত্তৰৰ প্ৰশ্ন', 'money and banking class 10 economics SEBA', [
          Q('s10c12-9', 9, "সংগতিবিহীন অভাৱে বিনিময় প্ৰথাত কিদৰে সমস্যাৰ সৃষ্টি কৰে?"),
          Q('s10c12-10', 10, "মূল্যৰ ভাণ্ডাৰ বুলিলে কি বুজা?"),
          Q('s10c12-11', 11, "মুদ্ৰাৰ কোনটো বৈশিষ্ট্য সবাতোকৈ গুৰুত্বপূৰ্ণ আৰু কিয়?"),
          Q('s10c12-12', 12, "মুদ্ৰাৰ তাৰল্য গুণ কি?"),
          Q('s10c12-13', 13, "'মুদ্ৰা সা-সামগ্ৰীৰ মূল্যৰ উমৈহতীয়া মাপকাঠী'— ব্যাখ্যা কৰা।"),
          Q('s10c12-14', 14, "সসীম বিহিত আৰু অসীম বিহিত মুদ্ৰাৰ পাৰ্থক্য কি?"),
          Q('s10c12-15', 15, "আঞ্চলিক গ্ৰাম্য বেংকে কি কাৰ্য সম্পাদন কৰে?"),
          Q('s10c12-16', 16, "অনা-বেংক প্ৰতিষ্ঠানসমূহ বেংকতকৈ কি অৰ্থত বেলেগ?")
        ]),
        sec('দীঘল উত্তৰৰ প্ৰশ্ন', 'money and banking class 10 economics SEBA', [
          Q('s10c12-17', 17, "বিনিময় প্ৰথাৰ চাৰিটা অসুবিধা ব্যাখ্যা কৰা।"),
          Q('s10c12-18', 18, "মুদ্ৰাৰ যিকোনো চাৰিটা প্ৰধান বৈশিষ্ট্য ব্যাখ্যা কৰা।"),
          Q('s10c12-19', 19, "মুদ্ৰাই সম্পাদন কৰা চাৰিটা প্ৰধান কাৰ্য ব্যাখ্যা কৰা।"),
          Q('s10c12-20', 20, "চেক এখন মুদ্ৰা নে? তোমাৰ উত্তৰৰ সপক্ষে যুক্তি দৰ্শোৱা।"),
          Q('s10c12-21', 21, "মুদ্ৰাই সৃষ্টি কৰিব পৰা চাৰিটা প্ৰধান অসুবিধা ব্যাখ্যা কৰা।"),
          Q('s10c12-22', 22, "কেন্দ্ৰীয় বেংকৰ চাৰিটা প্ৰধান কাৰ্য ব্যাখ্যা কৰা।"),
          Q('s10c12-23', 23, "বাণিজ্যিক বেংকৰ দুটা প্ৰধান কাৰ্য ব্যাখ্যা কৰা।"),
          Q('s10c12-24', 24, "তলত উল্লেখ কৰা প্ৰতিষ্ঠানসমূহে কি কাৰ্য সম্পাদন কৰে চমুকৈ ব্যাখ্যা কৰা: (ক) আই ডি বি আই (খ) আঞ্চলিক গ্ৰাম্য বেংক (গ) কৃষি আৰু গ্ৰাম্য উন্নয়নৰ ৰাষ্ট্ৰীয় বেংক (ঘ) ভাৰতীয় ক্ষুদ্ৰ উদ্যোগ উন্নয়ন বেংক।")
        ])
      ]
    },
    {
      no: 13, title: 'অৰ্থনৈতিক উন্নয়ন (Economic Development)', kind: 'অৰ্থনীতি বিজ্ঞান (Economics)',
      context: `Chapter notes (SEBA Class 10 Social Science, Part III Economics, Chapter 2: Economic Development; textbook pages 38-47, exercise on page 47). Write every answer in simple Assamese (Assamese script), exam-friendly: 1 mark = one line, 2 to 3 marks = 3 to 5 lines, 4 to 5 marks = points in a short paragraph.
Key facts (from the textbook):
2.1 Economic growth: increase in national income and per capita income over a period (usually 1 April to 31 March); national income = money value of all final goods and services produced in a year; per capita income = national income divided by population. Growth is a narrow, quantitative idea.
2.2 Economic development: wider idea, includes growth plus structural, social and quality-of-life changes (health, education, living standard, poverty removal, reduced inequality, environment). Growth is a part of development; growth does not always mean development (benefits may go to few people, pollution, rise in prices only). Difference: growth = narrow, quantitative, only income; development = broad, qualitative, includes welfare.
2.3 Human development: UNDP publishes the Human Development Report every year since 1990 (first prepared by Mahbub ul Haq). Three indicators of the Human Development Index (HDI): (1) life expectancy at birth (health), (2) education (adult literacy and enrolment), (3) standard of living (income). HDI is a statistic combining these three. Human development means widening people's choices (collective choices). The 2010 report added three new indices: Inequality-adjusted HDI, Gender Inequality Index, Multidimensional Poverty Index (MPI).
2.4 Economic planning: control and direction of the national economy by a central authority to reach fixed goals in a fixed time. India's Five Year Plans were made by the Planning Commission. Plans: 1st 1951-56 ... 12th 2012-17 (annual plans 1966-69, 1978-80, 1990-92). Objectives: raise the growth rate, remove poverty and inequality, create employment, reduce regional disparity, self-reliance, balanced development.
2.5 NITI Aayog: National Institution for Transforming India; formed on 1 January 2015 in place of the Planning Commission (announced by the PM in the Independence Day speech 2014); first meeting 8 February 2015. Chairperson: Prime Minister. Vice-Chairperson: appointed by the PM. Full-time members: 3 experts; part-time members: 2; ex-officio members: 4 Union ministers; Chief Executive Officer: an IAS officer; Governing Council: chief ministers and Lieutenant Governors of Union Territories.
2.6 Democratic planning: planning in which people at different levels participate; bottom-up approach; decentralisation of power; three tiers: Centre, State, Local bodies (panchayat, municipality).
2.7 India's planning: first phase 1950-51 to 1990-91 (mixed economy, strong public sector, socialistic pattern of society, aims: growth, modern technology, self-reliance, social justice; Green Revolution in 1960s; average growth about 3.5 percent; share of agriculture fell from 59 to 34.9 percent of GDP, services rose); second phase 1991-92 to date (economic reforms by the P. V. Narasimha Rao government in 1991 due to fiscal deficit, inflation, balance of payments crisis, loss-making public enterprises).
Economic reform results: growth rate rose (9.5, 9.7, 9.2 percent in 2005-06 to 2007-08); inflation fell; foreign exchange reserve rose (about 328.7 billion dollars in July 2015). Problems of reform: competition may hurt small producers, consumerism, risk to national identity, need for good governance, financial inclusion.
2.8 Liberalisation: relaxing of state control over the economy; 2.9 Privatisation: transfer of government enterprises to the private sector, disinvestment (selling of shares); 2.10 Globalisation: integration of the national economy with the world economy; a borderless world.
2.11 Assam's current Five Year Plan (2012-17) aims: raise Assam's growth rate to 10 percent, reduce poverty and inequality, solve flood and erosion, agriculture growth 6 to 8 percent, self-reliance in energy, raise HDI through health and education, skill and self-employment, protect biodiversity and meet climate change, good governance.
VERIFY: figures may differ in newer editions.`,
      sections: [
        sec('অতি চমু উত্তৰৰ প্ৰশ্ন (এটা বাক্যত ব্যাখ্যা)', 'economic development class 10 SEBA', [
          Q('s10c13-1', 1, "অৰ্থনৈতিক বিকাশ কি?"),
          Q('s10c13-2', 2, "অৰ্থনৈতিক উন্নয়ন কি?"),
          Q('s10c13-3', 3, "মানৱ উন্নয়ন কি?"),
          Q('s10c13-4', 4, "অৰ্থনৈতিক পৰিকল্পনা কি?"),
          Q('s10c13-5', 5, "গণতান্ত্ৰিক পৰিকল্পনা কি?"),
          Q('s10c13-6', 6, "উদাৰীকৰণ কি?"),
          Q('s10c13-7', 7, "ব্যক্তিগতকৰণ কি?"),
          Q('s10c13-8', 8, "গোলকীকৰণ বা বিশ্বায়ন কি?")
        ]),
        sec('চমু উত্তৰৰ প্ৰশ্ন', 'economic development class 10 SEBA', [
          Q('s10c13-9', 9, "অৰ্থনৈতিক বিকাশ আৰু অৰ্থনৈতিক উন্নয়নৰ দুটা প্ৰধান পাৰ্থক্য উল্লেখ কৰা।"),
          Q('s10c13-10', 10, "মানৱ উন্নয়নৰ তিনিটা সূচক কি কি?"),
          Q('s10c13-11', 11, "সমষ্টিগত পছন্দৰ বিস্তাৰ সাধন হৈছে বুলিলে কি বুজিবা?"),
          Q('s10c13-12', 12, "ভাৰতৰ পঞ্চবাৰ্ষিক পৰিকল্পনাৰ তিনিটা মূল লক্ষ্য উল্লেখ কৰা।"),
          Q('s10c13-13', 13, "NITI আয়োগৰ সদস্যসকল কোন কোন?")
        ]),
        sec('দীঘল উত্তৰৰ প্ৰশ্ন', 'economic development class 10 SEBA', [
          Q('s10c13-14', 14, "ভাৰতৰ পৰিকল্পিত অৰ্থনৈতিক উন্নয়নৰ প্ৰথমছোৱা (১৯৫১-১৯৯১) আৰু দ্বিতীয়ছোৱা (১৯৯১ৰপৰা বৰ্তমানলৈ)ৰ মাজত থকা এটা মূল পাৰ্থক্য ব্যাখ্যা কৰা।"),
          Q('s10c13-15', 15, "ভাৰতত অৰ্থনৈতিক সংস্কাৰ প্ৰৱৰ্তনৰ তিনিটা মূল কাৰণ চমুকৈ ব্যাখ্যা কৰা।"),
          Q('s10c13-16', 16, "অৰ্থনৈতিক সংস্কাৰৰ তিনিটা সুফল উল্লেখ কৰা।"),
          Q('s10c13-17', 17, "অৰ্থনৈতিক সংস্কাৰ প্ৰৱৰ্তনৰ ফলত সৃষ্টি হোৱা দুটা অসুবিধা চমুকৈ ব্যাখ্যা কৰা।"),
          Q('s10c13-18', 18, "অসমৰ চলিত পঞ্চবাৰ্ষিক পৰিকল্পনাৰ ছটা প্ৰধান লক্ষ্য উল্লেখ কৰা।")
        ])
      ]
    }
  ]
};
