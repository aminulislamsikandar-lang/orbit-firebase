// Class 10 Social Science, SEBA, Assamese medium. Question ids start with s10c<chapter>- so they never clash with other courses.
// `context` on a chapter is hidden from students and only sent to the AI (chapter notes and model answers, in Assamese).
// Chapter 1 = History: Partition of Bengal and Swadeshi Movement (textbook exercise, pages 20-21).
// Chapter numbers run across the books: 1-5 History, 6-9 Geography, 10 onward Political Science.
// Chapter 10 = Political Science chapter 1: Indian Democracy (textbook exercise). VERIFY: Short Q7 handwritten answer in the photo was unclear; used Government of India Act 1935 (with earlier acts).
// Chapters with `locked: true` are titles only (from the contents pages).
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
    { no: 2, title: 'মহাত্মা গান্ধী আৰু ভাৰতৰ স্বাধীনতা সংগ্ৰাম', kind: 'ইতিহাস (History)', locked: true, sections: [] },
    { no: 3, title: 'অসমত ব্ৰিটিছবিৰোধী জাগৰণ আৰু কৃষক বিদ্ৰোহ', kind: 'ইতিহাস (History)', locked: true, sections: [] },
    { no: 4, title: 'স্বাধীনতা আন্দোলন আৰু অসমত জাতীয় জাগৰণ', kind: 'ইতিহাস (History)', locked: true, sections: [] },
    { no: 5, title: 'ভাৰত আৰু উত্তৰ-পূৰ্বাঞ্চলৰ সাংস্কৃতিক ঐতিহ্য', kind: 'ইতিহাস (History)', locked: true, sections: [] },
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
    { no: 7, title: 'পৰিৱেশ আৰু পৰিৱেশৰ সমস্যা', kind: 'ভূগোল (Geography)', locked: true, sections: [] },
    { no: 8, title: 'পৃথিৱীৰ ভূগোল', kind: 'ভূগোল (Geography)', locked: true, sections: [] },
    { no: 9, title: 'অসমৰ ভূগোল', kind: 'ভূগোল (Geography)', locked: true, sections: [] },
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
    }
  ]
};
