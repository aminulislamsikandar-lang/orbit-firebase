// SEBA Class 9 Social Science (Assamese medium): History 1-5, Geography 6-9, Political Science and Economics 10-13 (ch 13 is marked New Syllabus on the source list). Chapters 1 to 8 have content so far (exercises copied from the textbook scan); every other chapter is locked ("Coming soon") until its questions are added.
// Chapter names were typed from the SEBA Class 9 contents list; VERIFY them against the textbook before adding questions.
// Question ids start with ss9c<chapter>- so they never clash with other courses. `context` is hidden from students and only sent to the AI; it holds notes in our own words.
const RULE = 'Write every answer in simple Assamese (Assamese script), exam-friendly: 1 mark = one full sentence, 3 to 5 marks = a short paragraph or 4 to 6 points, long answers = intro, main points, short ending. Use only the facts listed here and facts you are sure of. If you are not sure of a name, number or year, say so and ask the student to check the textbook.';

module.exports = {
  id: "c9-social-as",
  subject: "Social Science",
  class: 9,
  medium: "Assamese",
  sourceLang: "Assamese",
  chapters: [
    {
      no: 1, title: "ভাৰতবৰ্ষলৈ ইউৰোপীয়সকলৰ আগমন", kind: "ইতিহাস (History)",
      words: [
        ['সাম্ৰাজ্যবাদ', 'imperialism'], ['উপনিবেশ', 'colony'], ['ফৰমান', 'royal decree'], ['বাণিজ্য কেন্দ্ৰ', 'trading post'], ['দৈত শাসন', 'dual government'],
        ['গৱৰ্ণৰ জেনেৰেল', 'Governor General'], ['ভাইচৰয়', 'Viceroy'], ['ঘোষণা-পত্ৰ', 'proclamation'], ['বিধানমণ্ডল', 'legislature'], ['কাৰ্যবাহী পৰিষদ', 'executive council'],
        ['মনোনীত', 'nominated'], ['নিৰ্বাচিত', 'elected'], ['বেচৰকাৰী', 'non-official'], ['স্থানীয় স্বায়ত্ত শাসন', 'local self-government'], ['লোকসেৱা', 'civil service'],
        ['প্ৰতিযোগিতামূলক পৰীক্ষা', 'competitive examination'], ['আয়কৰ', 'income tax'], ['চিৰস্থায়ী বন্দোবস্ত', 'permanent settlement'], ['বিকেন্দ্ৰীকৰণ', 'decentralisation'], ['সংস্কাৰ', 'reform'],
        ['চিপাহী', 'sepoy'], ['প্ৰশাসন', 'administration'], ['সাংবিধানিক', 'constitutional'], ['অংগীকাৰবদ্ধ', 'covenanted'], ['ভাগ কৰা আৰু শাসন কৰা', 'divide and rule'],
        ['নাৱিক', 'sailor, navigator'], ['সদাগৰ', 'merchant'], ['অনুমতিপত্ৰ', 'permit, licence']
      ],
      context: `Chapter 1: the coming of Europeans to India and British rule up to the Indian Councils Act 1861, local self-government and the civil service. Class 9 History, notes in our own words from textbook pages 1-22. ${RULE}

Sea route: after Constantinople fell to the Turks (1453) the old land route was blocked. Portuguese sailor Bartolomeu Dias reached the Cape of Good Hope in 1487; Vasco da Gama followed and landed at Calicut (south India) in 1498, opening a sea route between Europe and India.
English: Francis Drake sailed round the world (1580); Ralph Fitch travelled in India and Burma (1582); John Mildenhall was the first Englishman to enter India with a permit from Queen Elizabeth (1599). The English East India Company was formed in London in 1600; Elizabeth allowed it 15 years of trade from the Cape of Good Hope to the Strait of Magellan. Captain Hawkins reached Surat in 1608 and met Emperor Jahangir at Agra in April 1609, the English first step; Sir Thomas Roe (sent by James I in 1615) won leave for a factory at Surat. In 1715 John Surman's mission cured Farrukhsiyar through Dr Hamilton and got three farmans giving free trade across India.
Trade centres: Machilipatnam (1611, with the Sultan of Golconda's leave); Armagaon, then Madras (1639, Fort St George, from the king of Chandragiri); Bombay (Charles II got it as dowry in 1661 on marrying the Portuguese princess Catherine, then gave it to the Company); Calcutta (1690, Job Charnock bought zamindari rights over Kalighat, Sutanuti, Govindapur from the Nawab of Bengal for a yearly sum; Fort William named for William III). Company's aim: first trade, later rule; it used the rivalry and weakness of Indian rulers.
Robert Clive: won Plassey (1757) over Siraj-ud-daulah, laying the base of the British empire; second governorship 1765-67; Treaty of Allahabad 1765 with Shah Alam II gave the Diwani of Bengal, Bihar, Orissa; dual government in Bengal. Warren Hastings (1774-85) made the Company the only power. Regulating Act 1773; Pitt's India Act 1784 (Board of Control and Court of Directors); Charter Acts 1833, 1853 strengthened central rule. Dalhousie 1848-56. Two phases of British rule: (1) Mughal decline to 1857, Company rule; (2) 1858-1947, Crown rule.
Mutiny: Lord Canning became Governor General 1856. On 29 March 1857 sepoy Mangal Pandey of the 34th Native Infantry at Barrackpore shot at a British officer. Causes: political, economic, social; in 1835 the Mughal emperor's name was removed from Company coins; Persian replaced by English; Dalhousie's harsh rule angered all. Results: (a) constitutional: Government of India Act, 2 Aug 1858: Crown took over from the Company; Board of Control and Court of Directors ended; a Secretary of State for India with a 15-member council (8 named by the Crown, 7 chosen by the Directors); Governor General became Viceroy; Company army came under the Crown; salaries paid from Indian revenue. Queen Victoria's Proclamation read by Canning at Allahabad on 1 Nov 1858: religious tolerance, equal treatment, no more annexation, goodwill to princes. (b) social: feudal conservatism weakened, modern western education grew, feeling of 'we are Indians' began; the British answered with 'divide and rule'.
Canning's reforms: income tax first tried (James Wilson), 10% import duty; Bengal Rent Act 1859 gave ryots rights; Wood's Despatch (education department in each province); mixed army with more Europeans.
Indian Councils Act 1861: Central council: Viceroy could nominate 6 to 12 additional members, at least half non-official; first Indians (Raja Dinkar Rao of Gwalior, Maharaja of Patiala, Raja Deonarayan Singh); Viceroy could make ordinances and Secretary of State approval was needed; a five-member executive council with portfolios (start of cabinet system). Provincial: Bombay and Madras got back lawmaking powers; Bengal council 1862, Punjab 1898. Good: first Indian representation, start of legislatures, decentralisation. Faults: members nominated princes and landlords, not true representatives; councils only advised; Governor General's veto.
Local self-government: Lord Mayo's financial decentralisation resolution, 14 Dec 1870; Lord Ripon (1880-84) laid its base: 1882 resolution set up local boards in each subdivision (Assam too), mostly elected members and a non-official chairman; municipalities with about 75% elected; British government did not fully support it.
Civil service: 1793 covenanted service for Britons only (Cornwallis thought Indians unfit); Charter Act 1833 opened posts in principle; Deputy Magistrate 1833, Deputy Collector 1843; 1853 competitive exam, held in London only; max age 22 (1865), cut to 21 (1866); Satyendranath Tagore first Indian ICS (1864); 1871 Surendranath Banerjee, R C Dutt, Bihari Lal Gupta; 1872 Sripad Babaji Thakur and Anandaram Barua (first Assamese). Lytton cut age to 19, Surendranath protested, age restored to 22. Aitchison Commission 1886 (three divisions: Imperial, Provincial, Subordinate); Montagu-Chelmsford report (one-third posts to Indians); Lee Commission 1923 (50% Indians in 15 years); Act of 1935 public service commissions. After independence: all-India competitive exam, UPSC and State Public Service Commissions.

Answer keys A1 Vasco da Gama; 1498; Calicut. A2 Francis Drake. A3 John Mildenhall, 1599. A4 1600, London. A5 trade; and later political power. A6 Surat. A7 Calcutta trading centre named for William III. A8 up to 1857 and 1858-1947. A9 British Parliament, 1858, Crown rule. A10 1861; to give educated Indians a share in administration.`,
      sections: [
        { title: 'অতি চমু/চমু উত্তৰৰ প্ৰশ্ন', questions: [
          { id: 'ss9c1-a1', no: 1, label: '1.', text: 'ভাৰত আৰু পাশ্চাত্যৰ মাজত সাগৰীয় পথ আৱিষ্কাৰ কৰা প্ৰথম পৰ্তুগীজ নাৱিকজন কোন? তেওঁ কেতিয়া আৰু ভাৰতৰ ক\'ত প্ৰথমে উপস্থিত হৈছিল?' },
          { id: 'ss9c1-a2', no: 2, label: '2.', text: 'জলপথেৰে পৃথিৱী প্ৰদক্ষিণ কৰিবলৈ সমৰ্থ হোৱা ইংৰাজ নাৱিকজন কোন আছিল?' },
          { id: 'ss9c1-a3', no: 3, label: '3.', text: 'ভাৰত ভূমিত প্ৰথমে কোন ইংৰাজ নাৱিকে অনুমতিপত্ৰ লৈ কেতিয়া প্ৰৱেশ কৰিছিল?' },
          { id: 'ss9c1-a4', no: 4, label: '4.', text: "ইংলিছ ইষ্ট ইণ্ডিয়া কোম্পানী কেতিয়া ক'ত গঠন হৈছিল?" },
          { id: 'ss9c1-a5', no: 5, label: '5.', text: 'ইষ্ট ইণ্ডিয়া কোম্পানীৰ ভাৰতত থিতাপি লোৱাৰ দুটা উদ্দেশ্য লিখা।' },
          { id: 'ss9c1-a6', no: 6, label: '6.', text: "ইংৰাজৰ প্ৰথম বাণিজ্য কেন্দ্ৰটো ভাৰতৰ ক'ত কেতিয়া স্থাপিত হৈছিল?" },
          { id: 'ss9c1-a7', no: 7, label: '7.', text: "'ফৰ্ট উইলিয়াম' কি?" },
          { id: 'ss9c1-a8', no: 8, label: '8.', text: 'পৰাধীন ভাৰতৰ ব্ৰিটিছ শাসনৰ সময়ছোৱাক কোন দুটা মূল ভাগত ভগাব পাৰি সময় উল্লেখ কৰি লিখা।' },
          { id: 'ss9c1-a9', no: 9, label: '9.', text: "'ভাৰত চৰকাৰ আইন' কোনে কেতিয়া কি উদ্দেশ্যত প্ৰণয়ন কৰিছিল?" },
          { id: 'ss9c1-a10', no: 10, label: '10.', text: "'ভাৰতীয় পৰিষদ আইন' কেতিয়া আৰু কি উদ্দেশ্যত প্ৰণয়ন কৰা হৈছিল?" }
        ] },
        { title: 'চমু/দীঘল উত্তৰৰ প্ৰশ্ন', questions: [
          { id: 'ss9c1-b1', no: 1, label: '1.', text: 'ইংৰাজে ভাৰতৰ লগত বাণিজ্য চুক্তি কৰিবলৈ কৰা প্ৰচেষ্টা কেতিয়া সম্পূৰ্ণ হৈছিল, তাৰ পদক্ষেপসমূহ সংক্ষেপে লিখা।' },
          { id: 'ss9c1-b2', no: 2, label: '2.', text: 'ইষ্ট ইণ্ডিয়া কোম্পানীয়ে কেনেকৈ ভাৰতৰ তিনিটা মূল স্থানত বাণিজ্য কেন্দ্ৰ স্থাপন কৰিছিল তাৰ তিনিটা মূল কৌশল সম্পৰ্কে লিখা।' },
          { id: 'ss9c1-b3', no: 3, label: '3.', text: 'ভাৰতত ব্ৰিটিছ সাম্ৰাজ্যবাদ প্ৰতিষ্ঠাৰ পথ সুগম কৰি তোলা ইষ্ট ইণ্ডিয়া কোম্পানীৰ আটাইতকৈ উল্লেখযোগ্য ব্যক্তিজন কোন? তেওঁ কি কি কৌশলেৰে ব্ৰিটিছ সাম্ৰাজ্যৰ লাইখুঁটা স্থাপন কৰিছিল চাৰিটা যুক্তিৰে লিখা।' },
          { id: 'ss9c1-b4', no: 4, label: '4.', text: 'চিপাহী বিদ্ৰোহ সৃষ্টিৰ কাৰণবোৰ লিখা।' },
          { id: 'ss9c1-b5', no: 5, label: '5.', text: 'চিপাহী বিদ্ৰোহৰ চাৰিটা উল্লেখযোগ্য ফলাফল উল্লেখ কৰা।' },
          { id: 'ss9c1-b6', no: 6, label: '6.', text: "'ভাৰত চৰকাৰ আইন'ৰ জৰিয়তে হোৱা চাৰিটা প্ৰশাসনীয় পৰিৱৰ্তন উল্লেখ কৰা।" },
          { id: 'ss9c1-b7', no: 7, label: '7.', text: 'লৰ্ড কেনিঙৰ দুটা প্ৰধান সংস্কাৰৰ বিষয়ে লিখা।' },
          { id: 'ss9c1-b8', no: 8, label: '8.', text: "'ভাৰতীয় পৰিষদ আইন'ৰ দুটা গুণ আৰু দুটা দোষ লিখা।" },
          { id: 'ss9c1-b9', no: 9, label: '9.', text: 'ইংৰাজৰ সময়ত স্থানীয় স্বায়ত্ত শাসনৰ জৰিয়তে হোৱা পৰিৱৰ্তনসমূহ আলোচনা কৰা।' },
          { id: 'ss9c1-b10', no: 10, label: '10.', text: 'অসামৰিক সেৱাত কেনেকৈ ভাৰতীয়সকল অন্তৰ্ভুক্ত হৈছিল? এই সেৱাৰ বিকাশ সম্পৰ্কে আলোচনা কৰা।' },
          { id: 'ss9c1-b11', no: 11, label: '11.', text: 'ব্ৰিটিছ অধীন ভাৰত আৰু স্বাধীন ভাৰতৰ অসামৰিক লোকসেৱা সম্পৰ্কে তিনিটা পাৰ্থক্য উল্লেখ কৰা।' }
        ] }
      ]
    },
    {
      no: 2, title: "ভাৰতীয় জাতীয়তাবাদৰ উন্মেষণ", kind: "ইতিহাস (History)",
      words: [
        ['জাতীয়তাবাদ', 'nationalism'], ['উন্মেষণ', 'awakening, rise'], ['নৱজাগৰণ', 'renaissance'], ['সমাজ সংস্কাৰ', 'social reform'], ['কু-সংস্কাৰ', 'superstition'],
        ['সতীদাহ প্ৰথা', 'sati system'], ['বাল্য বিবাহ', 'child marriage'], ['বিধৱা বিবাহ', 'widow remarriage'], ['একেশ্বৰবাদ', 'monotheism'], ['মূৰ্তিপূজা', 'idol worship'],
        ['ধৰ্মান্তৰকৰণ', 'conversion'], ['মিছনেৰী', 'missionary'], ['বাতৰি কাকত', 'newspaper'], ['ছপাখানা', 'printing press'], ['স্বদেশপ্ৰেম', 'patriotism'],
        ['স্বৰাজ', 'self-rule'], ['স্বদেশী', 'swadeshi (of own country)'], ['নৰমপন্থী', 'moderate'], ['চৰমপন্থী', 'extremist'], ['বঙ্গ ভংগ', 'partition of Bengal'],
        ['অধিবেশন', 'session'], ['সভাপতি', 'president'], ['প্ৰতিনিধি', 'delegate, representative'], ['আন্দোলন', 'movement'], ['যাতায়াত', 'transport'], ['ৰেল যোগাযোগ', 'rail link']
      ],
      context: `Chapter 2: the rise of Indian nationalism. Class 9 History, notes in our own words from textbook pages 24-43. ${RULE}

The Revolt of 1857 was a kind of political freedom struggle; after it modern Indian nationalism grew.
Factors: (1) Western education: Macaulay (1835) urged English-medium Western learning; Charles Wood's Despatch (1854) laid out a plan from primary school to university (mother tongue at lower level, English at higher), grants, scholarships, an education department in every province. Educated Indians read Rousseau, Voltaire, Burke, Macaulay, Spencer and learnt of liberty, self-rule and democracy; feelings of unity and a wish for freedom grew. In Calcutta Ishwar Chandra Gupta wrote patriotic poems; Bankim Chandra Chattopadhyay wrote Anandamath with the song Bande Mataram; Muhammad Iqbal's Urdu poem 'Saare Jahan Se Achha' first appeared in the weekly Ittehad (16 Aug 1904).
(2) Transport and communication: Grand Trunk Road Calcutta to Delhi (from 1839, spread under Dalhousie 1848-56); first railway Bombay to Thane (21 km) in 1853; Madras rail work 1854; Dibrugarh-Sadiya link in Assam in 1883. Telegraph: trial Calcutta to Diamond Harbour 1839; Dalhousie took it over 1851 and joined Calcutta and Agra. These served British trade but also brought Indians together.
(3) Religious and social reform: Raja Rammohan Roy (1772-1833), father of modern India; Atmiya Sabha (1815), Brahmo Sabha (1828) which became the Brahmo Samaj; worked against sati (Governor General William Bentinck banned it in 1829, the book gives his term as 1828-35), child marriage, polygamy, purdah; for widow remarriage and women's education; Hindu College set up in 1817 with David Hare's help (later Presidency College, 1855); Henry Vivian Derozio led Young Bengal. Serampore missionaries printed Digdarshan and Samachar Darpan. Arya Samaj: Swami Dayananda Saraswati (1824-83), founded 1875; 'Back to the Vedas', shuddhi, against idol worship, caste and child marriage. Prarthana Samaj: 1867, Maharashtra, inspired by Keshab Chandra Sen; leader Mahadev Govind Ranade; Widow Marriage Association and Deccan Education Society. Ramakrishna Paramahansa (1834-86); Swami Vivekananda (Narendranath Datta, 1863-1902) set up the math in 1887 and the Ramakrishna Mission, spoke at the Chicago Parliament of Religions 1893; aims: patriotism, self-confidence, spirituality. Theosophical Society: founded 1875 New York; centre at Madras; Annie Besant (1847-1933) came in 1893, set up the Central Hindu School (1898, Varanasi; became Banaras Hindu University 1916 under Madan Mohan Malaviya), started the Home Rule League (1916) and was Congress president in 1917 (first woman). Aligarh Movement: Sir Syed Ahmad Khan (1817-98), Ghazipur school 1864, Science Society 1865, Mohammedan Anglo-Oriental College 1875 (Theodore Beck principal), Aligarh Muslim University 1920.
(4) Newspapers: James Augustus Hicky's Bengal Gazette (1780), first Indian newspaper; later vernacular papers. Wellesley's Press Regulation 1799; Hastings eased control 1817; John Adam's curbs 1823 (Rammohan protested, stopped Mirat-ul-Akhbar); Metcalfe lifted curbs 1835; Lytton's Vernacular Press Act 1878 (Amrita Bazar Patrika turned English overnight) and Arms Act 1878. Papers: Bangadarshan, Sanjibani, Arya Darshan, Amrita Bazar Patrika, The Hindu, Kesari.
(5) Associations: Surendranath Banerjee founded the Indian Association; ICS age cut from 21 to 19 under Lytton, his campaign got it back to 21; Ilbert Bill; 1883 Calcutta National Conference, first all-India meeting.
Congress: A O Hume (retired ICS, 1829-1912) wrote to graduates (1 March 1883) and with Viceroy Dufferin's support the first session was at Gokuldas Tejpal Sanskrit College, Bombay, 28 Dec 1885, 72 delegates, president W C Bonnerjee. Early moderates (petitions; 1890 delegation to England; disappointed by the Councils Act 1892). 1905: Japan beat Russia; Curzon's Partition of Bengal; at the Benaras session (Gokhale) Bipin Chandra Pal opposed the moderates; 1906 Calcutta (Dadabhai Naoroji) took up swadeshi; 1907 Surat session split into moderates and extremists Tilak, Lajpat Rai, Bipin Chandra Pal (Aurobindo Ghosh led); extremists out until 1916.
Dadabhai Naoroji (1825-1917): professor, lived in London, Liberal MP for Finsbury Central in 1892 (first Indian in the House of Commons); drain of wealth; Congress president 1886, 1893, 1906; first used 'Swaraj' at Calcutta in 1906, meaning self-government.

Answer keys: A1 western education, after 1857 nationalism began. A2 Bankim Chandra Chattopadhyay. A3 Muhammad Iqbal. A4 1853, Bombay to Thane. A5 1839 Calcutta, 1851 spread. A6 Serampore (the book text reads 1797; check). A7 Hindu College, Calcutta, 1817. A8 abolished sati, helped widow remarriage and education. A9 Hicky's Bengal Gazette (1780).`,
      sections: [
        { title: 'অতি চমু/চমু উত্তৰৰ প্ৰশ্ন', questions: [
          { id: 'ss9c2-a1', no: 1, label: '1.', text: 'ভাৰতীয় জাতীয়তাবাদৰ উন্মেষণৰ প্ৰথম (প্ৰধান) কাৰকটো কি? সময় উল্লেখ কৰি লিখা।' },
          { id: 'ss9c2-a2', no: 2, label: '2.', text: 'আনন্দমঠ উপন্যাসৰ ৰচয়িতা কোন?' },
          { id: 'ss9c2-a3', no: 3, label: '3.', text: "'স্যাৰে জাহাছে আচ্ছা......' গীতৰ গীতিকাৰ কোন?" },
          { id: 'ss9c2-a4', no: 4, label: '4.', text: "ভাৰতত পোন প্ৰথম ৰেল যাতায়াত কেতিয়া ক'ত সূচনা হৈছিল?" },
          { id: 'ss9c2-a5', no: 5, label: '5.', text: "ভাৰতত পোন প্ৰথম টেলিগ্ৰাফ ব্যৱস্থা কেতিয়া ক'ত সূচনা হৈছিল?" },
          { id: 'ss9c2-a6', no: 6, label: '6.', text: "ভাৰতত পোন প্ৰথম ছপাশাল কেতিয়া ক'ত স্থাপন হৈছিল?" },
          { id: 'ss9c2-a7', no: 7, label: '7.', text: "কলিকতাৰ প্ৰেছিডেন্সি কলেজ প্ৰথমে কি নামেৰে ক'ত প্ৰতিষ্ঠা হৈছিল?" },
          { id: 'ss9c2-a8', no: 8, label: '8.', text: 'লৰ্ড উইলিয়াম বেন্টিংকৰ দুটা উল্লেখযোগ্য সমাজ সংস্কাৰৰ বিষয়ে লিখা।' },
          { id: 'ss9c2-a9', no: 9, label: '9.', text: 'ভাৰতীয় সংবাদ পত্ৰৰ ইতিহাসৰ প্ৰথমখন বাতৰি কাকত কি?' }
        ] },
        { title: 'চমু/দীঘল উত্তৰৰ প্ৰশ্ন', questions: [
          { id: 'ss9c2-b1', no: 1, label: '1.', text: 'চিপাহী বিদ্ৰোহে কেনেকৈ ভাৰতীয় জাতীয়তাবাদৰ উন্মেষ ঘটাইছিল চমুকৈ লিখা।' },
          { id: 'ss9c2-b2', no: 2, label: '2.', text: "'উডৰ প্ৰেৰণপত্ৰ'ৰ মূল উদ্দেশ্য কি কি আছিল লিখা।" },
          { id: 'ss9c2-b3', no: 3, label: '3.', text: 'ভাৰতীয় জাতীয় জাগৰণ গঢ়ি তোলাত মুখ্য ভূমিকা লোৱা ৬টা কাৰকৰ বিষয়ে লিখা।' },
          { id: 'ss9c2-b4', no: 4, label: '4.', text: 'ভাৰতীয় জাতীয় জাগৰণ গঢ়ি তোলাত পাশ্চাত্য শিক্ষাৰ চাৰিটা প্ৰভাৱৰ বিষয়ে লিখা।' },
          { id: 'ss9c2-b5', no: 5, label: '5.', text: 'ভাৰতীয় জাতীয় জাগৰণ গঢ়ি তোলাত যাতায়াতৰ উন্নতিয়ে কেনেকৈ প্ৰভাৱ পেলাইছিল লিখা।' },
          { id: 'ss9c2-b6', no: 6, label: '6.', text: 'ভাৰতীয় জাতীয় জাগৰণ গঢ়ি তোলাত ৰজা ৰামমোহন ৰায়ৰ অৱদানৰ বিষয়ে লিখা।' },
          { id: 'ss9c2-b7', no: 7, label: '7.', text: 'ভাৰতীয় জাতীয় জাগৰণ গঢ়ি তোলাত দয়ানন্দ সৰস্বতীৰ অৱদানৰ বিষয়ে লিখা।' },
          { id: 'ss9c2-b9', no: 9, label: '9.', text: 'ভাৰতীয় জাতীয় জাগৰণ গঢ়ি তোলাত কেশৱ চন্দ্ৰ সেনৰ অৱদানৰ বিষয়ে লিখা।' },
          { id: 'ss9c2-b10', no: 10, label: '10.', text: 'ভাৰতীয় জাতীয় জাগৰণ গঢ়ি তোলাত ৰামকৃষ্ণ পৰমহংসৰ অৱদানৰ বিষয়ে লিখা।' },
          { id: 'ss9c2-b11', no: 11, label: '11.', text: 'ভাৰতীয় জাতীয় জাগৰণ গঢ়ি তোলাত এনি বেছান্টৰ অৱদানৰ বিষয়ে লিখা।' },
          { id: 'ss9c2-b12', no: 12, label: '12.', text: "'আলীগড় আন্দোলন' কি? এই আন্দোলনে মুছলমানসকলক কেনেকৈ আধুনিক চিন্তা-চৰ্চাৰ পথ দেখুৱাইছিল লিখা।" },
          { id: 'ss9c2-b13', no: 13, label: '13.', text: "'বাতৰি কাকত'ৰ জন্মই কেনেকৈ ভাৰতীয়সকলৰ মাজত জাতীয়তাবাদী চিন্তাৰ উদ্ৰেক ঘটাইছিল বৰ্ণনা কৰা।" },
          { id: 'ss9c2-b14', no: 14, label: '14.', text: 'ভাৰতীয় জাতীয় কংগ্ৰেছৰ জন্মৰ ইতিহাস সম্পৰ্কে এটি চমু টোকা লিখা।' },
          { id: 'ss9c2-b15', no: 15, label: '15.', text: 'ভাৰতীয় জাতীয় কংগ্ৰেছৰ কাৰ্যাৱলী আৰু বিকাশ সম্পৰ্কে চমুকৈ লিখা।' }
        ] }
      ]
    },
    {
      no: 3, title: "মোৱামৰীয়া গণ বিদ্ৰোহ", kind: "ইতিহাস (History)",
      words: [
        ['গণ বিদ্ৰোহ', 'mass rebellion'], ['গণ অভ্যুত্থান', 'mass uprising'], ['সত্ৰ', 'Vaishnav monastery (satra)'], ['সত্ৰাধিকাৰ', 'head of a satra'], ['মহন্ত', 'mahanta, chief priest'],
        ['সংহতি', 'sect, sub-order'], ['শিষ্য', 'disciple'], ['শাক্তধৰ্ম', 'Shaktism'], ['নৱবৈষ্ণৱ', 'neo-Vaishnavism'], ['অত্যাচাৰ', 'oppression'],
        ['পাইক প্ৰথা', 'paik system'], ['শোষণ', 'exploitation'], ['শাৰীৰিক শ্ৰম', 'physical labour'], ['কাড়ী পাইক', 'kari paik (labour-service paik)'], ['চমুৱা পাইক', 'chamua paik (paik paying in cash)'],
        ['ৰাজনৈতিক অস্থিৰতা', 'political instability'], ['গৃহযুদ্ধ', 'civil war'], ['দুৰ্ভিক্ষ', 'famine'], ['মটক ৰাজ্য', 'Matak kingdom'], ['বৰসেনাপতি', 'Barsenapati (chief commander)'],
        ['বাণিজ্য চুক্তি', 'commercial treaty'], ['শুল্ক', 'customs duty'], ['হস্তক্ষেপ', 'interference'], ['কৰতলীয়া', 'tributary'], ['বিৱৰণ', 'account, report'], ['আধিপত্য', 'supremacy']
      ],
      context: `Chapter 3: the Moamoria rebellion (মোৱামৰীয়া গণ বিদ্ৰোহ). Class 9 History, notes in our own words from textbook pages 45-62. ${RULE}

Who: Moamorias were mostly followers of the Mayamara satra (মায়ামৰা), a Vaishnav satra of the Kal Samhati (the four samhatis: Brahma, Purusha, Kal, Nika), founded after Sankardev; chiefly Moran people, but Kachari, Chutia, Ahom and Kaivarta joined too. Its satradhikars were of the Sudra community, so it grew popular and its mahantas powerful. The name is thought to come from 'Mayamara'. Revolt began late in 1769 under Swargadeo Lakshmi Singha and lasted about 35 years (1769-1805), ending under Kamaleswar Singha. It was mainly a revolt of common people (farmers and artisans) against the Ahom crown.
Causes. Religious: Ahom kings (Swargadeos, Hindu by then) favoured Brahmin satras and Shaktism. Pratap Singha (1603-1641 in the book) had two Moamoria disciples put before wild beasts; in Chukampha Bhagarja's time Mayamara satradhikar Nityananda was killed; Gadadhar Singha had Baikunthadev killed; Rudra Singha insulted Chaturbhuj Dev in the royal court; Siva Singha's queen Phuleswari (Barraja) forced the Moamoria mahanta to take the blood-mark of Shakti worship. Gadadhar Singha was hard on satras, Rudra Singha reversed it, welcomed back satradhikars, sheltered with Auniati satradhikar Keshavdev, and favoured Brahmin satras; Krishnaram Bhattacharya came from Nabadwip and was settled by Siva Singha at Nilachal (Parbatiya Gosain). This divided Brahmin and Sudra satras. Economic and social: most disciples were low-class artisans (potters, smiths, leatherworkers, miners) forced into paik service; a got of paiks had 4 men, one serving the king in turn, but under Rajeswar Singha the got was cut to 3, so each paik served 4 months a year; paiks were Kari (labour) and Chamua (paid cash in place of labour); Chamua grew in number, Kari fell, burden grew. Political: weak kings, rivalry among ministers. Immediate: Kirtichandra Barbarua (a disciple of Dihing satra) insulted Mayamara mahanta; Moran leaders Nahar Khora Saikia and Bagh Neog brought an elephant as tribute and were humiliated by Kirtichandra; the mahanta then permitted the revolt.
Course. First revolt (1769): about 7000 men; Bargharia party killed; 2000 soldiers sent failed; 14000 sent under Hurnath failed; rebels seized Rangpur, captured Lakshmi Singha (kept at Jaydaul); Ramakanta (Ramananda), son of Nahar Khora, made king, Bagh Moran as Barbarua; ruled about 5 months, then quarrels; Ahom supporters with Manipuri princess Kuranganayani killed Bagh and restored Lakshmi Singha. Second revolt: after his death, in Gaurinath Singha's time, rebels reached the capital but Ghanashyam Buragohain drove them out; many killed; many fled to Kachar and Jaintia. Third revolt (1786): Moamorias beat the Ahom army, Gaurinath left Rangpur for Guwahati (19 Jan 1788); Bharat Singha made king; Purnananda Buragohain (son of Ghanashyam) held the rest and moved the capital to Jorhat. Other risings: Raja Krishnanarayan of Darrang, Haradutta Chowdhury of Kamrup with Barkandaz, Sarbananda of Bengmara struck coins in his own name.
English help: Gaurinath asked the British; Captain Thomas Welsh came in Nov 1792 (first English arrival in Assam, by Gaurinath's invitation) and stayed till May 1794. Guwahati retaken; Bairagi Barua (Kaivarta) defeated; Daranga raja and Haradutta put down. Commercial treaty of 8 Feb 1793: 10% duty on goods from British territory to Assam and on Assam goods to British lands; no duty on rice and paddy; customs posts at Guwahati and Kandahar; no other European merchants without leave. Welsh forced rebels out of Rangpur; Gaurinath entered the capital on 21 March 1794; Bharat Singha fled and died. Sir John Shore's non-intervention policy recalled Welsh; he left Goalpara 3 July 1794. Gaurinath died 1795; Purnananda made Kamaleswar Singha (1795-1810) king. Fourth revolt: Fopai (Dafla), Jabar; Bharat Singha with Singphos and Khamtis (1801); 1805 rising of Vijay Barmuragohain near Cachar helped at first by Cachar king Krishnachandra. Purnananda's diplomacy: in 1805 he made a treaty with Sarbananda, set up the Matak kingdom between the Brahmaputra and the Dihing (centre Bengmara, now Tinsukia), made Sarbananda Barsenapati; tribute of elephant tusks and Muga cloth.
Results. Political: 3 decades of civil war; Ahom monarchy and state broken; Matak state; opened way for British to enter Assam. Economic and social: much loss of life, famine, people fled to hills, trade fell; Moamoria satras destroyed; Brahminism versus Mahapurushiya quarrels. No central Moamoria government arose, faith in rule fell, and the British later took over.
Welsh's report: written for Governor General; describes king-making, Kirtichandra, paik system and rivalry of ministers; Assam-Bengal trade (about 90,000 rupees duty yearly, 26,000 reached the treasury), salt about 120,000 maunds from Bengal, local salt poor; Guwahati had about 113 cannon.

Answer keys: A1 a Vaishnav satra of Kal Samhati (Sudra satradhikars). A2 a Vaishnav monastery. A3 a sect or sub-order of the satras (Brahma, Purusha, Kal, Nika). A4 Lakshmi Singha. A5 Kamaleswar Singha. A6 Suhungmung (Dihingia Raja). A7 Nityananda Dev. A8 Chaturbhuj Dev. A9 Chhamdeu. A10 Jayadhwaj Singha: Auniati satradhikar (Niranjan Dev). A11 Rudra Singha: Auniati satradhikar Keshavdev. A12 Shakta Brahmin who came from Nabadwip. A13 Siva Singha. A14 Moamoria chieftain. A15 Ramakanta (Ramananda). A16 Nov 1792 to May 1794. A17 Sadiya and Naga hills. A18 salt was costly and of poor quality.`,
      sections: [
        { title: 'অতি চমু/চমু উত্তৰৰ প্ৰশ্ন', questions: [
          { id: 'ss9c3-a1', no: 1, label: '1.', text: 'মায়ামৰা কি?' },
          { id: 'ss9c3-a2', no: 2, label: '2.', text: 'সত্ৰ বুলিলে কি বুজা?' },
          { id: 'ss9c3-a3', no: 3, label: '3.', text: 'সংহতি কি?' },
          { id: 'ss9c3-a4', no: 4, label: '4.', text: 'মোৱামৰীয়া বিদ্ৰোহ কোনজন আহোম ৰজাৰ দিনত আৰম্ভ হৈছিল?' },
          { id: 'ss9c3-a5', no: 5, label: '5.', text: 'মোৱামৰীয়া বিদ্ৰোহ কোনজন ৰজাৰ দিনত শেষ হৈছিল?' },
          { id: 'ss9c3-a6', no: 6, label: '6.', text: 'কোনজন আহোম ৰজাই প্ৰথম স্বৰ্গদেউ/স্বৰ্গনাৰায়ণ উপাধি গ্ৰহণ কৰা বুলি অনুমান কৰা হয়?' },
          { id: 'ss9c3-a7', no: 7, label: '7.', text: 'চুকম্ফা ভগাৰজাৰ দিনত কোনজন মোৱামৰীয়া সত্ৰাধিকাৰক হত্যা কৰা হৈছিল?' },
          { id: 'ss9c3-a8', no: 8, label: '8.', text: 'ৰুদ্ৰসিংহৰ ৰাজসভাত কোনজন মোৱামৰীয়া সত্ৰাধিকাৰক অপমান কৰা হৈছিল?' },
          { id: 'ss9c3-a9', no: 9, label: '9.', text: 'আহোমসকলৰ প্ৰধান উপাস্য দেৱতাজনৰ নাম লিখা।' },
          { id: 'ss9c3-a10', no: 10, label: '10.', text: 'জয়ধ্বজ সিংহই কোনজন সত্ৰাধিকাৰৰ ওচৰত শৰণ লৈছিল?' },
          { id: 'ss9c3-a11', no: 11, label: '11.', text: 'ৰুদ্ৰসিংহই কাৰ ওচৰত শৰণ লৈছিল?' },
          { id: 'ss9c3-a12', no: 12, label: '12.', text: 'কৃষ্ণৰাম ভট্টাচাৰ্য কোন আছিল?' },
          { id: 'ss9c3-a13', no: 13, label: '13.', text: 'কোনজন আহোম ৰজাৰ দিনত শাক্তধৰ্মই অধিক গা কৰি উঠিছিল?' },
          { id: 'ss9c3-a14', no: 14, label: '14.', text: 'গাগিনি কোন?' },
          { id: 'ss9c3-a15', no: 15, label: '15.', text: 'মোৱামৰীয়াসকলে পোনপ্ৰথমে কাক ৰজা পাতিছিল?' },
          { id: 'ss9c3-a16', no: 16, label: '16.', text: 'কেপ্টেইন ৱেলছ কেতিয়াৰ পৰা কেতিয়ালৈ অসমত আছিল?' },
          { id: 'ss9c3-a17', no: 17, label: '17.', text: "অসমৰ ক'ত লোণ উৎপাদন হৈছিল?" },
          { id: 'ss9c3-a18', no: 18, label: '18.', text: 'অসমৰ সৰ্বসাধাৰণ মানুহে লোণ কিয় ব্যৱহাৰ কৰিব নোৱাৰিছিল?' }
        ] },
        { title: 'চমু/দীঘল উত্তৰৰ প্ৰশ্ন', questions: [
          { id: 'ss9c3-b1', no: 1, label: '1.', text: "মোৱামৰীয়াসকল কোন? এই বিদ্ৰোহক গণ অভ্যুত্থান বুলি ক'ব পাৰি নে?" },
          { id: 'ss9c3-b2', no: 2, label: '2.', text: 'মোৱামৰীয়া বিদ্ৰোহৰ ৰাজনৈতিক কাৰণ বিশ্লেষণ কৰা।' },
          { id: 'ss9c3-b3', no: 3, label: '3.', text: 'আহোমৰ ধৰ্মীয় নীতিৰ পৰিৱৰ্তন মোৱামৰীয়া বিদ্ৰোহৰ কাৰক হিচাপে তুমি ভাবানে? আলোচনা কৰা।' },
          { id: 'ss9c3-b4', no: 4, label: '4.', text: 'পাইক প্ৰথা মোৱামৰীয়া বিদ্ৰোহৰ বাবে কিমানদূৰ জগৰীয়া আছিল? তোমাৰ নিজস্ব মতামত দাঙি ধৰা।' },
          { id: 'ss9c3-b5', no: 5, label: '5.', text: 'মোৱামৰীয়া বিদ্ৰোহৰ ফলাফল আলোচনা কৰা।' },
          { id: 'ss9c3-b6', no: 6, label: '6.', text: 'মোৱামৰীয়া বিদ্ৰোহক তুমি সফল নে বিফল বিদ্ৰোহ বুলি ভাবা? যুক্তি দিয়া।' },
          { id: 'ss9c3-b7', no: 7, label: '7.', text: 'কেপ্টেইন ৱেলছে কি পৰিস্থিতিত অসমলৈ আহিছিল? কিয় তেওঁ আধৰুৱা অৱস্থাতে অভিযান সামৰি ঘুৰি গ\'ল?' },
          { id: 'ss9c3-b8', no: 8, label: '8.', text: 'মোৱামৰীয়া বিদ্ৰোহ দমনত ৱেলছৰ ভূমিকা বৰ্ণনা কৰা। তেওঁ কিমানদূৰ সফল আছিল বুলি ভাবা?' },
          { id: 'ss9c3-b9', no: 9, label: '9.', text: 'কেপ্টেইন ৱেলছৰ অসম সম্পৰ্কীয় বিৱৰণ আলোচনা কৰা।' },
          { id: 'ss9c3-b10', no: 10, label: '10.', text: 'চমুটোকা লিখা :',
            parts: ['১) কীৰ্তিচন্দ্ৰ বৰবৰুৱা', '২) মায়ামৰা সত্ৰ', '৩) পূৰ্ণানন্দ বুঢ়াগোহাঁঞি', '৪) কাড়ী পাইক আৰু চমুৱা পাইক', '৫) ৱেলছ আৰু গৌৰীনাথ সিংহৰ মাজৰ বাণিজ্য চুক্তি', '৬) বৰৰজা ফুলেশ্বৰী', '৭) পৰ্বতীয়া গোসাঁই', '৮) সৰ্বানন্দ', '৯) ভৰত সিংহ', '১০) বংপুৰ নগৰ'] }
        ] }
      ]
    },
    {
      no: 4, title: "মানৰ অসম আক্ৰমণ", kind: "ইতিহাস (History)",
      words: [
        ['আক্ৰমণ', 'invasion'], ['স্বেচ্ছাচাৰিতা', 'autocracy'], ['ষড়যন্ত্ৰ', 'conspiracy'], ['বিদ্ৰোহ', 'rebellion'], ['পৰাজয়', 'defeat'],
        ['সন্ধি', 'treaty'], ['ক্ষতিপূৰণ', 'compensation'], ['প্ৰধানমন্ত্ৰী', 'prime minister'], ['কৰতলীয়া ৰজা', 'tributary king'], ['হস্তক্ষেপ', 'interference'],
        ['নিৰ্বাসন', 'exile'], ['শৰণাৰ্থী', 'refugee'], ['সামৰিক', 'military'], ['সাম্ৰাজ্যবাদী', 'imperialist'], ['পটভূমি', 'background'],
        ['অত্যাচাৰ', 'oppression'], ['লুটপাত', 'plunder'], ['উপঢৌকন', 'gift'], ['প্ৰতিনিধি', 'representative'], ['দুৰ্ভিক্ষ', 'famine'],
        ['গৃহবিবাদ', 'civil strife'], ['ৰাজনৈতিক অস্থিৰতা', 'political instability'], ['সীমান্ত', 'frontier'], ['বাণিজ্য', 'trade']
      ],
      context: `Chapter 4: the Burmese (মান) invasions of Assam, Class 9 History. Notes in our own words from textbook pages 65-79. ${RULE}

Names: মান = Burmese; ব্ৰহ্মদেশ = Burma. Burmese kings: Bodawpaya (বদৌপায়া), then his grandson Bagyidaw (বাগদাও).
Background: after Gaurinath Singha (1780-1795) Kamaleswar Singha became king; Purnananda Buragohain, the prime minister, held all real power and kings were puppets. After Kamaleswar died (1810) he made the boy Chandrakanta Singha king. He was autocratic and proud, so people disliked him; plots and revolts followed (the Panimua rebellion, put down harshly). Grown up, Chandrakanta and his friend Satram plotted to kill him; it leaked, Satram was exiled to Namrup and killed there. Administration and economy weakened.
Badan Chandra Barphukan (governor at Guwahati): suspected in the Dandua rebellion of Haradatta and Birdatta (put down by Kaliabhomora Phukan, titled Pratapballabh). Badan oppressed Guwahati and plundered temples (Kamakhya, Hajo), disobeyed the order to stop the opium trade, so Purnananda decided to remove him. Badan fled to Bengal, met David Scott, went to Calcutta and asked the British for help; the Governor General refused to meddle. Badan then met the Burmese envoy and went to Amarapura to King Bodawpaya, who agreed.
Causes of the invasion: (1) Purnananda's autocracy and the plots against him; (2) Badan's quarrel with him and his request; (3) Burmese expansion westwards (Arakan taken 1784, raids on Manipur and Cachar) and a wish to use Assam as a base against the British; (4) the enmity with the British since Arakan refugees fled to British land; (5) the Burmese king's Assamese queen Bangili Aideu was Badan's paternal aunt.
1817: Badan came with 8000 Burmese soldiers and about 8000 more from tributary kings on the way (16,000 in all). Purnananda sent Daman Gogoi and Hao Barua; the Ahoms lost at the battle of Ghiladhari and Purnananda died on hearing it. His son Ruchinath became Buragohain, lost again and fled to Guwahati. Burmese took Jorhat; Badan became Barphukan, called Mantri Barphukan (prime minister); Chandrakanta stayed king in name. Two Burmese scribes noted the expedition: Baisali Hukong and Baisali Mung-dun-chun-khām. The Burmese went back; textbook view: they came only to protect Badan and Chandrakanta from Purnananda, with no order to annex Assam, so 1817 is not truly an invasion.
1819: Badan was killed in August 1818 (plot of Chandrakanta's mother Rajmao Numali through subedar Rupsing). Ruchinath, with Brajanath Singha and his son Purandar Singha, took Jorhat; Luku Dekaphukan, sent by Chandrakanta, was killed. Bagyidaw's general Alumingi came, beat the Ahoms at Phulpanichiga near Jaji and restored Chandrakanta; Purandar and Ruchinath fled to British Bengal and begged for help in vain.
1821: Chandrakanta planned a fort at Jaipur against the Burmese (Patal Barbarua in charge). Angry Bagyidaw sent Mingimaha Tilowa; Patal was killed, Chandrakanta fled to Guwahati and then to British land. The Burmese made Yogeswar Singha king (puppet; real power with Burmese generals; died late 1826). Chandrakanta and Purandar hired soldiers in Bengal and fought: lost at Mahgarh (called the last battle to regain independence) and again at Hadirachoki. 1821-1825 is called Manar Din (মানৰ দিন): plunder, killing and torture, famine; people fled to hills and nearby kingdoms; disguised bandits added to the misery.
Results: (1) end of six hundred years of Ahom rule; (2) Swargadeos became Burmese puppets; (3) army and political order destroyed; (4) economy and society ruined, population fell, villages empty; (5) British interference: first Anglo-Burmese War 1824-26; Assam passed to the British.
First Anglo-Burmese War: Burmese raids on British border, Burmese took Manipur and entered Cachar (1819); Cachar king Govindachandra took British protection. Lord Amherst declared war on 5 March 1824; British columns: Brahmaputra, Sylhet-Manipur-Jaintia, and by sea to Rangoon (Archibald Campbell). Guwahati fell 28 March 1824; Jorhat taken 17 January 1825.
Treaty of Yandabo, 24 Feb 1826, East India Company and Burmese king: Burma pays one crore rupees; Arakan and Tenasserim to British; Burma keeps out of Assam, Cachar, Jaintia; Burma accepts Gambhir Singh of Manipur; a British Resident at Ava. Importance: Burmese rule ended, East India Company took over Assam, start of British rule in Assam; no Assamese ruler signed it.

Answer keys: A1 Arakan (1784). A2 from the Burmese conquest of Arakan, when refugees fled to British land. A3 Govindachandra. A4 battle of Ghiladhari. A5 a note by a Burmese scribe on the 1817 expedition. A6 the second scribe's note. A7 Purnananda Buragohain. A8 8000. A9 8000 more from tributary kings. A10 Mantri Barphukan. A11 1817, 1819, 1821. A12 1818. B1 1817. B2 Jagannath Dhekial Phukan (check the book if options differ). B3 1818. B4 Chandrakanta Singha. B5 1826.`,
      sections: [
        { title: 'অতি চমু/চমু উত্তৰৰ প্ৰশ্ন', questions: [
          { id: 'ss9c4-a1', no: 1, label: '1.', text: '১৭৮৪ চনত মান ৰজা বদৌপায়াৰ আমোলত মানসকলে কোনখন দেশ জয় কৰিছিল?' },
          { id: 'ss9c4-a2', no: 2, label: '2.', text: 'মান আৰু ব্ৰিটিছৰ মাজত কেতিয়াৰ পৰা শত্ৰুতা সৃষ্টি হৈছিল?' },
          { id: 'ss9c4-a3', no: 3, label: '3.', text: 'মানৰ উপদ্ৰৱত থাকিব নোৱাৰি শ্ৰীহট্টলৈ পলাই যোৱা কাছাৰ ৰজাজনৰ নাম কি আছিল?' },
          { id: 'ss9c4-a4', no: 4, label: '4.', text: 'কোন যুদ্ধত আহোমৰ পৰাজয়ৰ বাতৰি পাই পূৰ্ণানন্দ বুঢ়াগোহাঁইৰ মৃত্যু হৈছিল?' },
          { id: 'ss9c4-a5', no: 5, label: '5.', text: 'বৈশালী হুকুং কি?' },
          { id: 'ss9c4-a6', no: 6, label: '6.', text: 'বৈশালী মুং-ডুন-চুন খাম কি?' },
          { id: 'ss9c4-a7', no: 7, label: '7.', text: 'বদনচন্দ্ৰৰ সৈতে মান সৈন্য আহোতে অসমৰ প্ৰধানমন্ত্ৰী কোন আছিল?' },
          { id: 'ss9c4-a8', no: 8, label: '8.', text: 'বদনচন্দ্ৰই কিমান মান সৈন্য লগত আনিছিল?' },
          { id: 'ss9c4-a9', no: 9, label: '9.', text: 'বদনচন্দ্ৰই অসমত সোমায়েই কিমান অতিৰিক্ত সৈন্য গোটাইছিল?' },
          { id: 'ss9c4-a10', no: 10, label: '10.', text: 'বদনচন্দ্ৰক চন্দ্ৰকান্ত সিংহই কি উপাধিৰে প্ৰধানমন্ত্ৰী পাতিছিল?' },
          { id: 'ss9c4-a11', no: 11, label: '11.', text: 'মানৰ আক্ৰমণ কোন কোন চনত হৈছিল?' },
          { id: 'ss9c4-a12', no: 12, label: '12.', text: 'কোন চনত বদনচন্দ্ৰক হত্যা কৰা হৈছিল?' }
        ] },
        { title: 'শুদ্ধ উত্তৰটো বাছি উলিওৱা', questions: [
          { id: 'ss9c4-b1', no: 1, label: '1.', text: '১৮১৬/১৮১৭/১৮১৯ চনত মানসকলে অসমৰ আভ্যন্তৰীণ ৰাজনীতিত হস্তক্ষেপ কৰিছিল।' },
          { id: 'ss9c4-b2', no: 2, label: '2.', text: 'জগন্নাথ ঢেকিয়াল ফুকন/বদন চন্দ্ৰ বৰফুকন/চন্দ্ৰকান্ত বুঢ়াগোহাঁই ৰুচিনাথ বুঢ়াগোহাঁইৰ ভাতৃ আছিল।' },
          { id: 'ss9c4-b3', no: 3, label: '3.', text: 'বদন চন্দ্ৰৰ হত্যাকাণ্ড সংঘটিত হৈছিল ১৮১৬/১৮১৭/১৮১৮ চনৰ আগষ্ট মাহত।' },
          { id: 'ss9c4-b4', no: 4, label: '4.', text: 'ৰাজমাও নুমলী চন্দ্ৰকান্ত সিংহ/পূৰ্ণানন্দ বুঢ়াগোহাঁই/ব্ৰজনাথ গোহাঁইৰ মাতৃ আছিল।' },
          { id: 'ss9c4-b5', no: 5, label: '5.', text: 'ইয়াণ্ডাবু সন্ধি ১৮১৪/১৮২৬/১৮২৮ চনৰ ২৪ ফেব্ৰুৱাৰী তাৰিখে স্বাক্ষৰ কৰা হৈছিল।' }
        ] },
        { title: 'ৰচনাধৰ্মী প্ৰশ্ন', questions: [
          { id: 'ss9c4-c1', no: 1, label: '1.', text: 'মণিপুৰ আৰু আৰাকানত মানৰ ৰাজ্য বিস্তাৰ সম্পৰ্কে চমুকৈ উল্লেখ কৰা।' },
          { id: 'ss9c4-c2', no: 2, label: '2.', text: 'পূৰ্ণানন্দ বুঢ়াগোহাঁইৰ স্বেচ্ছাচাৰিতাই কেনেকৈ ৰাজনৈতিক ষড়যন্ত্ৰৰ জন্ম দিছিল আলোচনা কৰা।' },
          { id: 'ss9c4-c3', no: 3, label: '3.', text: 'পূৰ্ণানন্দ বুঢ়াগোহাঁইৰ বিৰুদ্ধে সংঘটিত ৰাজনৈতিক ষড়যন্ত্ৰৰ শেষ পৰিণতি কি আছিল?' },
          { id: 'ss9c4-c4', no: 4, label: '4.', text: 'বদনচন্দ্ৰ বৰফুকনৰ নেতৃত্বত মানে কিয় অসম আক্ৰমণ কৰিছিল?' },
          { id: 'ss9c4-c5', no: 5, label: '5.', text: 'বদনচন্দ্ৰ বৰফুকনৰ নেতৃত্বত অসমত মানৰ ৰাজনৈতিক হস্তক্ষেপৰ বিষয়ে চমুকৈ আলোচনা কৰা।' },
          { id: 'ss9c4-c6', no: 6, label: '6.', text: 'মানৰ অসম আক্ৰমণৰ কাৰণসমূহ আলোচনা কৰা।' },
          { id: 'ss9c4-c7', no: 7, label: '7.', text: 'মানৰ অসম আক্ৰমণৰ পৰিণতিসমূহ ফঁহিয়াই দেখুওৱা।' },
          { id: 'ss9c4-c8', no: 8, label: '8.', text: "কোনটো বিদ্ৰোহক 'পানীমুৱা বিদ্ৰোহ' বুলি কোৱা হয়?" },
          { id: 'ss9c4-c9', no: 9, label: '9.', text: '১৮১৭ চনৰ অসমত মানসকলৰ সামৰিক হস্তক্ষেপৰ দুটা ফলাফল উল্লেখ কৰা।' },
          { id: 'ss9c4-c10', no: 10, label: '10.', text: "প্ৰথম ইংগ-বৰ্মা যুদ্ধ কেতিয়া সংঘটিত হৈছিল? এই যুদ্ধখন ক'ত সংঘটিত হৈছিল?" },
          { id: 'ss9c4-c11', no: 11, label: '11.', text: 'ইয়াণ্ডাবু সন্ধিৰ উল্লেখযোগ্য ফলাফলসমূহ উল্লেখ কৰা।' },
          { id: 'ss9c4-c12', no: 12, label: '12.', text: 'ইয়াণ্ডাবু সন্ধিৰ গুৰুত্ব সম্পৰ্কে লিখা।' },
          { id: 'ss9c4-c13', no: 13, label: '13.', text: 'চমুটোকা লিখা :',
            parts: ['১) বদৌপায়া', '২) গম্ভীৰ সিং', '৩) গোবিন্দচন্দ্ৰ', '৪) দামান গগৈ', '৫) হাও বৰা', '৬) ঘিলাধাৰীৰ যুদ্ধ', '৭) ব্ৰজনাথ', '৮) পুৰন্দৰ সিংহ', '৯) লুকু ডেকাফুকন', '১০) আলুমিংগি', '১১) ইয়াণ্ডাবু সন্ধি'] }
        ] }
      ]
    },
    {
      no: 5, title: "অসমত ব্ৰিটিছ প্ৰশাসনৰ আৰম্ভণি", kind: "ইতিহাস (History)",
      words: [
        ['প্ৰশাসন', 'administration'], ['কমিছনাৰ', 'commissioner'], ['প্ৰতিনিধি', 'agent'], ['জিলা', 'district'], ['ৰাজহ', 'revenue'],
        ['খাজনা', 'land tax'], ['পাইক প্ৰথা', 'paik system'], ['বিচাৰ ব্যৱস্থা', 'judicial system'], ['পঞ্চায়ত', 'panchayat'], ['সংস্কাৰ', 'reform'],
        ['জৰীপ', 'survey'], ['আফুঙৰ ব্যৱসায়', 'opium trade'], ['কৰ', 'tax'], ['সদৰ ঠাই', 'headquarters'], ['কৰতলীয়া', 'tributary'],
        ['বিদ্ৰোহ', 'revolt'], ['নিৰ্বাসন', 'exile'], ['ফাঁচী', 'hanging'], ['সামৰিক', 'military'], ['সন্ধি', 'treaty'],
        ['পোনপটীয়া শাসন', 'direct rule'], ['চাহ বাগান', 'tea garden'], ['অভিযান', 'expedition'], ['বশ্যতা', 'submission'], ['পুলিচ', 'police'],
        ['আদালত', 'court']
      ],
      context: `Chapter 5: the beginning of British administration in Assam (Class 9 History). Notes in our own words from textbook pages 82-99. ${RULE}

Background: Ahom rule (started by Sukapha) lasted about six hundred years; after the Burmese invasions the British came in. First Anglo-Burmese War 1824-26 (the Burmese held Assam, Cachar, Manipur); Treaty of Yandabo 1826 put Assam in British hands. In 1822 the Burmese imprisoned some British people near Chittagong; Lord Amherst declared war in 1824. The British said they came to free Assam from the Burmese, not to settle; Col. Richards at Guwahati declared this. In time, they made the Ahom rulers under them and took over.
Manipur: Gambhir Singh became king with British help. Cachar: king Govindachandra took British help.
David Scott: given charge of the Brahmaputra valley in Nov 1820 as agent to the Governor General for the North-East. He split Assam into Uzoni (Upper) Asom and Namoni (Lower) Asom; Rangpur was the headquarters of Upper, Guwahati of Lower Assam. Neville was made his assistant for Upper Assam (the office later moved to Jorhat). For Lower Assam Scott had few officers, so he used Assamese people in work. In 1826 the Assam Light Infantry was formed (Hindustani, Gurkha, some Manipuri and local men). Revenue: the paik system was ended in Upper Assam and a tax of 3 rupees a head was taken in its place; Lower Assam kept parganas, run by choudhuri, tahsildar, patwari, thakuria; the land was surveyed under Captain Matthews; the land tax in Lower Assam was half the produce of the rent-free lands (called baruni?); taxes included the tax on the house and the field and the plough (juhal or chaku). Justice: panchayats were formed; serious crimes with the commissioner's assistants; Lambodar Barphukan handled civil justice in Upper Assam; one civil and one criminal court. Scott made peace with the Moamoria, Singpho and Khamti; died in 1831 from overwork.
Robertson: after Scott's death (1831) Cracroft and then Robertson (commissioner 1832-34). Revenue: land graded by quality, revenue rate fixed, records kept of the tax-payers; house tax, plough tax, land tax; he set up five districts with a British officer in each; in justice: munsif court and panchayat; the chief assistant sat with a jury in criminal cases; courts at Bishwanath, Chapardang, Nadua and Nagaon.
Major Jenkins: made agent to the Governor General in 1834. He knew tea since the 1831 report; helped tea, coal and oil; first steamship on the Brahmaputra; English-medium schools at Guwahati and Sibsagar; opposed bringing Bengalis into jobs; raised revenue (taxes on land, ploughs; stamp tax 1858, income tax 1860); stopped opium farming, which made Assamese addicted. In 1843 slavery was abolished; freed slaves worked in tea gardens. The district seat of Upper Assam was moved from Jorhat to Sibsagar.
Districts in the Brahmaputra valley: Goalpara, Kamrup (headquarters Guwahati), Darrang (first at Mangaldoi, moved to Tezpur in 1836), Nagaon. Cachar: headquarters Silchar (1836). Purandar Singha was given Upper Assam in 1833 for Rs 50,000 a year; he failed, was removed in 1838 and pensioned; Upper Assam was split into two districts Sibsagar (Jorhat) and Lakhimpur.
Revolts 1828-30: the Ahom nobles lost rights, were kept out of jobs, taxes were heavy, the British broke the promise to hand Assam back. Gomdhar Konwar (1828) rebelled; seven rebels were jailed at Rangpur, Gomdhar fled but lost. Dhanjay Borgohain, Haranath, Jiuram Duliya Barua and Piyali Phukan (Piyali Barphukan) planned another revolt in 1830 with help from Khamti, Singpho, Garo and Naga people; they were caught; Piyali Barphukan and Jiuram Duliya Barua were hanged at Sibsagar in Aug 1830. Gadadhar tried a revolt too and was stopped.
Annexation of other kingdoms: Matak (Bor Senapati; pension of Rs 7,000), Khamti (Sadiya Khowa Gohain; the political agent was killed, British took revenge), Singpho, Khasi (Tirot Sing fought 1829-33, a patriot, lost 1833), Jaintia (Rajendra Singh exiled to Sylhet 1835), Gobha, Cachar (Govindachandra died childless 1830; Tularam Senapati claimed it, British gave him a small part; his sons Nakul Ram and Brajanath ruled; the British took over), Naga Hills (1866), Garo Hills (1839, Tura), Lushai Hills (1898).

Answer keys: MCQ1 Rajendra Singh. MCQ2 Purandar Singha. MCQ3 Khasi. A1 Cachar. A2 agent to the Governor General for the North-East. A3 Robertson. A4 Khasi hills (Nongkhlaw). A5 Bor Senapati. A6 Purandar Singha lost his throne in 1838 (check the book). A7 Goalpara, Kamrup, Darrang, Nowgong. A8 Tularam (check the book).`,
      sections: [
        { title: 'শুদ্ধ উত্তৰটো বাছি উলিওৱা', questions: [
          { id: 'ss9c5-a1', no: 1, label: '1.', text: 'ব্ৰিটিছে জয়ন্তীয়া ৰাজ্যৰ ৰজা ৰাজেন্দ্ৰ সিংহ/গোবিন্দ চন্দ্ৰ/তিৰৎ সিঙক চিলেটলৈ নিৰ্বাসন দিছিল।' },
          { id: 'ss9c5-a2', no: 2, label: '2.', text: 'অসমৰ শেষ আহোম ৰজা আছিল চন্দ্ৰকান্ত সিংহ/কমলেশ্বৰ সিংহ/পুৰন্দৰ সিংহ/যোগেশ্বৰ সিংহ।' },
          { id: 'ss9c5-a3', no: 3, label: '3.', text: 'তিৰৎ সিং খাচী/মণিপুৰী/জয়ন্তীয়া দেশপ্ৰেমিক আছিল।' }
        ] },
        { title: 'চমু উত্তৰৰ প্ৰশ্ন', questions: [
          { id: 'ss9c5-b1', no: 1, label: '1.', text: 'গোবিন্দ চন্দ্ৰ কোন ৰাজ্যৰ ৰজা আছিল?' },
          { id: 'ss9c5-b2', no: 2, label: '2.', text: "ডেভিদ স্ক'ট কোন আছিল?" },
          { id: 'ss9c5-b3', no: 3, label: '3.', text: "ডেভিদ স্ক'টৰ পৰবৰ্তী কমিছনাৰ কোন আছিল?" },
          { id: 'ss9c5-b4', no: 4, label: '4.', text: 'তিৰৎ সিং কোন ৰাজ্যৰ চিয়েম আছিল?' },
          { id: 'ss9c5-b5', no: 5, label: '5.', text: 'মটক ৰাজ্যৰ ৰজাৰ উপাধিটো কি আছিল?' },
          { id: 'ss9c5-b6', no: 6, label: '6.', text: 'জেনকিন্সৰ পৰামৰ্শ অনুসৰি কোনে সিংহাসন হেৰুৱাইছিল?' },
          { id: 'ss9c5-b7', no: 7, label: '7.', text: 'জেনকিন্সে নামনি অসমক কি কি জিলাত ভাগ কৰিছিল?' },
          { id: 'ss9c5-b8', no: 8, label: '8.', text: 'ব্ৰিটিছে কাক পঞ্চাশ টকীয়া বৃত্তি দি কাছাৰ দখল কৰিছিল?' }
        ] },
        { title: 'ৰচনাধৰ্মী প্ৰশ্ন', questions: [
          { id: 'ss9c5-c1', no: 1, label: '1.', text: "ডেভিদ স্ক'টৰ ৰাজহ নীতি কেনে আছিল?" },
          { id: 'ss9c5-c2', no: 2, label: '2.', text: "ডেভিদ স্ক'টৰ প্ৰশাসনৰ কালত বিচাৰৰ ক্ষেত্ৰত কেনে ব্যৱস্থা গ্ৰহণ কৰা হৈছিল?" },
          { id: 'ss9c5-c3', no: 3, label: '3.', text: 'ৰবাৰ্টচনৰ দিনত ৰাজহ ব্যৱস্থা কেনে ধৰণৰ আছিল?' },
          { id: 'ss9c5-c4', no: 4, label: '4.', text: 'মেজৰ জেনকিন্সে অসমৰ বাবে কি কি কল্যাণমূলক আঁচনি গ্ৰহণ কৰিছিল?' },
          { id: 'ss9c5-c5', no: 5, label: '5.', text: 'জেনকিন্সে কেনেকৈ অসমক বিভিন্ন জিলাত বিভক্ত কৰিছিল?' },
          { id: 'ss9c5-c6', no: 6, label: '6.', text: 'তিৰৎ সিং কোন আছিল? তেওঁ কিয় ব্ৰিটিছৰ বিৰোধী হৈছিল?' },
          { id: 'ss9c5-c7', no: 7, label: '7.', text: 'চমুটোকা লিখা :',
            parts: ['১) তুলাৰাম সেনাপতি', '২) পুৰন্দৰ সিংহ', '৩) তিৰৎ সিং', '৪) গোমধৰ কোঁৱৰ', '৫) ব্ৰিটিছৰ চিংফৌ ৰাজ্য দখল', '৬) ব্ৰিটিছৰ জয়ন্তীয়া ৰাজ্য দখল'] }
        ] }
      ]
    },
    {
      no: 6, title: "ভূ-পৃষ্ঠৰ পৰিৱৰ্তন", kind: "ভূগোল (Geography)",
      words: [
        ['মহাদেশ', 'continent'], ['মহাসাগৰ', 'ocean'], ['বাহ্যিক কাৰক', 'exogenic agent'], ['আভ্যন্তৰীণ কাৰক', 'endogenic agent'], ['ফলক বিৱৰ্তন', 'plate tectonics'],
        ['অৱবাহিকা', 'basin'], ['উপনদী', 'tributary'], ['খনন', 'erosion'], ['অৱক্ষেপণ', 'deposition'], ['গৰাখহনীয়া', 'bank erosion'],
        ['অশ্বখুৰা হ্ৰদ', 'oxbow lake'], ['প্লাৱনভূমি', 'floodplain'], ['ব-দ্বীপ', 'delta'], ['বালিচৰ', 'sand bar'], ['প্ৰাকৃতিক বান্ধ', 'natural levee'],
        ['অৱনমন', 'deflation'], ['বালিয়াৰি', 'sand dune'], ['হিমবাহ', 'glacier'], ['গ্ৰাব', 'moraine'], ['উপকূল', 'coast'],
        ['সমুদ্ৰগৰা', 'sea cliff'], ['বালিয়াতট', 'beach'], ['ছুনামি', 'tsunami'], ['ভূমিকম্প', 'earthquake'], ['আগ্নেয়গিৰি', 'volcano']
      ],
      context: `Chapter 6: changes of the earth's surface (Class 9 Geography). Notes in our own words from textbook pages 1-17. ${RULE}

Earth surface: 71 percent water (oceans), 29 percent land (continents). Land forms (plains, plateaus, mountains, deserts) and sea-floor forms change slowly with time. Two kinds of agents: exogenic/external (sun heat, wind, rain, river, glacier, sea wave; also living things) and endogenic/internal (earthquake, volcano). Internal agents work from inside the earth, can raise or sink land, and are linked to plate tectonics (moving plates of the crust cause earthquakes and volcanoes). Each external agent dominates a region: rivers where rain is heavy, wind in deserts, glaciers at the poles and high mountains, waves on coasts. Ice Age about 2 million years ago covered much land with ice.
River (1.2): a basin is the area drained by a river with its tributaries (Brahmaputra basin about 552,000 sq km). A river does erosion, transport and deposition. Erosion is strongest in the upper course (steep, fast, deep narrow V-shaped valley); in plains it is mainly bank (lateral) erosion, which causes gorakhoni (bank erosion) in Assam. Hydraulic action: moving water breaks rock and sand. A river on a plain bends: meandering course; a very sharp bend is cut off and forms a horse-shoe (oxbow) lake, e.g. Colorado river in the USA; in Assam beels like Deepor Beel (Guwahati) are similar and hold flood water.
Transport (1.2.2): a river carries load dissolved (salts), suspended (sand, silt, clay) and rolling along the bed (bed load). Deposition features: sand bars (e.g. in the Brahmaputra; Majuli is a large river island, Kalabadiya between Kamrup and Nalbari), floodplain (made from silt spread at flood time along the middle and lower course; fertile; Brahmaputra, Ganga, Indus, Mississippi, Nile, Amazon), natural levee (raised bank made of coarse material next to the channel) and delta at the mouth (shape of Greek delta; Ganga-Brahmaputra, Nile and Mississippi deltas).
Wind (1.3): works mainly in deserts where there is little plant cover. Deflation = wind lifting and removing loose dust and sand (makes dust storms and hollows that may hold temporary lakes). Deposition forms sand dunes. Abrasion = wind-blown sand wearing rocks; forms inselberg (island mountain, e.g. in the Egyptian desert) and yardang (ridges and grooves, named in Lop Nur, Tarim basin, China).
Glacier (1.4): a slow-moving mass of ice from snowfields near the poles and high mountains. Two types: continental (ice sheet, over polar regions) and mountain/valley glacier (Alps, Rockies, Himalayas). Speed usually under 1 metre a day. Valley glaciers make a U-shaped valley (deep, steep sides); when several glaciers eat into a peak it becomes a pointed glacial horn. Moraine (গ্ৰাব) is debris left by ice: lateral, ground, medial (two glaciers join) and terminal/end moraine. Other deposition forms: drumlin, esker, kame. Most Himalayan rivers are fed by melted snow.
Sea wave (1.5): coast = land edge by the sea; coastline = the line. Waves act with rain and wind. Erosion makes sea cliffs; deposition makes beaches (swash = wave rushing up, backwash = water flowing back; good for tourism, e.g. Marina Beach, Chennai). A tsunami is a huge wave made by an undersea earthquake (Japan 2011). Assam earthquakes: 1897 (Chandubi beel near Guwahati formed) and 1950.
Conclusion: external agents change the surface slowly; internal agents (earthquake, volcano) change it suddenly.

Answer keys (matching Q23): river = floodplain, sand bar, oxbow lake, delta, natural levee, V-valley; wind = sand dune, inselberg; glacier = lateral moraine, glacial horn, U-valley; sea wave = beach, coast.`,
      sections: [
        { title: 'অনুশীলনী', questions: [
          { id: 'ss9c6-a1', no: 1, label: '1.', text: 'ভূপৃষ্ঠত মহাদেশ আৰু মহাসাগৰৰ বিতৰণৰ এটি আভাস দিয়া।' },
          { id: 'ss9c6-a2', no: 2, label: '2.', text: 'ভূপৃষ্ঠৰ পৰিৱৰ্তন কিয় ঘটে ব্যাখ্যা কৰা।' },
          { id: 'ss9c6-a3', no: 3, label: '3.', text: 'বাহ্যিক কাৰক মানে কি? কেইটামান বাহ্যিক কাৰকৰ নাম লিখা।' },
          { id: 'ss9c6-a4', no: 4, label: '4.', text: 'ভূমিকম্প আৰু আগ্নেয়োদ্গীৰণক কিয় আভ্যন্তৰীণ কাৰক বুলি কোৱা হয়?' },
          { id: 'ss9c6-a5', no: 5, label: '5.', text: 'নদী অৱবাহিকা বুলিলে কি বুজায়? নদী অৱবাহিকাৰ এটি চিত্ৰ আঁকা।' },
          { id: 'ss9c6-a6', no: 6, label: '6.', text: 'উপনদী কি? ব্ৰহ্মপুত্ৰৰ দুখন প্ৰধান উপনদীৰ নাম লিখা।' },
          { id: 'ss9c6-a7', no: 7, label: '7.', text: 'নদীৰ খনন কাৰ্যৰ এটি আভাস দিয়া।' },
          { id: 'ss9c6-a8', no: 8, label: '8.', text: 'নদীৰ পাৰ্শ্বখনন বুলিলে কি বুজায়।' },
          { id: 'ss9c6-a9', no: 9, label: '9.', text: 'অশ্বখুৰা হ্ৰদ কি? চিত্ৰৰ সহায়ত ইয়াৰ সৃষ্টি কেনেকৈ হয় বুজোৱা।' },
          { id: 'ss9c6-a10', no: 10, label: '10.', text: 'প্লাৱনভূমি কি আৰু ইয়াৰ সৃষ্টি কেনেকৈ হয় লিখা।' },
          { id: 'ss9c6-a11', no: 11, label: '11.', text: "নদীৰ গতিপথৰ ক'ত কেনেকৈ বালিচৰৰ সৃষ্টি হয় লিখা।" },
          { id: 'ss9c6-a12', no: 12, label: '12.', text: 'ব-দ্বীপৰ সৃষ্টি কেনেকৈ হয় লিখা।' },
          { id: 'ss9c6-a13', no: 13, label: '13.', text: 'মৰুভূমিত বতাহৰ ক্ৰিয়া কিয় প্ৰবল লিখা।' },
          { id: 'ss9c6-a14', no: 14, label: '14.', text: 'অৱনমন বুলিলে কি বুজায়?' },
          { id: 'ss9c6-a15', no: 15, label: '15.', text: 'বালিয়াৰিৰ সৃষ্টি কেনেকৈ হয়?' },
          { id: 'ss9c6-a16', no: 16, label: '16.', text: 'ইনছেলবাৰ্গ কি?' },
          { id: 'ss9c6-a17', no: 17, label: '17.', text: 'হিমবাহৰ সংজ্ঞা দিয়া আৰু নদীৰ লগত ইয়াৰ পাৰ্থক্য কি লিখা।' },
          { id: 'ss9c6-a18', no: 18, label: '18.', text: 'গ্ৰাব কি? চিত্ৰ আঁকি বিভিন্ন শ্ৰেণীৰ গ্ৰাববোৰ দেখুওৱা।' },
          { id: 'ss9c6-a19', no: 19, label: '19.', text: 'হিমবাহৰ ক্ৰিয়াৰ ফলত জোঙা শৃংগৰ সৃষ্টি কেনেকৈ হয় লিখা।' },
          { id: 'ss9c6-a20', no: 20, label: '20.', text: 'উপকূল কাক বোলে?' },
          { id: 'ss9c6-a21', no: 21, label: '21.', text: 'বালিয়াতট কি? ইয়াৰ গুৰুত্ব সম্বন্ধে লিখা।' },
          { id: 'ss9c6-a22', no: 22, label: '22.', text: 'সাগৰ-মহাসাগৰৰ ঢৌৱে উপকূলৰ কেনে ধৰণে পৰিৱৰ্তন সাধন কৰে চমুকৈ লিখা।' },
          { id: 'ss9c6-a23', no: 23, label: '23.', text: 'তলত দিয়া কাৰক আৰু অৱয়ৱবোৰৰ কোনটো কাৰ সৃষ্টি কাঁড় চিনেৰে দেখুওৱা :',
            parts: ['নদী', 'বতাহ', 'হিমবাহ', 'সাগৰৰ ঢৌ', 'প্লাৱনভূমি', 'বালিয়াতট', 'ইনছেলবাৰ্গ', 'ব-দ্বীপ', 'বালিৰ পাহাৰ', 'পাৰ্শ্বগ্ৰাব', 'জোঙা শৃংগ', 'বালিচৰ', 'V-উপত্যকা', 'অশ্বখুৰা হ্ৰদ', 'উপকূল', 'U-উপত্যকা'] },
          { id: 'ss9c6-a24', no: 24, label: '24.', text: 'ভূপৃষ্ঠত ভবিষ্যতে কেনে ধৰণৰ পৰিৱৰ্তন ঘটিব পাৰে চিন্তা কৰি লিখা।' },
          { id: 'ss9c6-a25', no: 25, label: '25.', text: 'তোমাৰ নিজৰ গাঁও বা নগৰখনৰ ভূপৃষ্ঠৰ বৈশিষ্ট্য সম্বন্ধে এটা টোকা লিখা। এলেকাটিৰ এখন চিত্ৰ আঁকি প্ৰধান অৱয়ৱবোৰ (নদী, পাহাৰ, বিল, সমভূমি আদি) দেখুৱাবলৈ চেষ্টা কৰা।' }
        ] }
      ]
    },
    {
      no: 7, title: "বায়ুমণ্ডল গঠন, বায়ুৰ চাপ আৰু বায়ু প্ৰবাহ", kind: "ভূগোল (Geography)",
      words: [
        ['বায়ুমণ্ডল', 'atmosphere'], ['ট্ৰপস্ফিয়েৰ', 'troposphere'], ['ষ্ট্ৰেটস্ফিয়েৰ', 'stratosphere'], ['মেছস্ফিয়েৰ', 'mesosphere'], ['থাৰ্মস্ফিয়েৰ', 'thermosphere'],
        ['এক্সস্ফিয়েৰ', 'exosphere'], ['বায়ুৰ চাপ', 'air pressure'], ['বেৰমিটাৰ', 'barometer'], ['চাপবলয়', 'pressure belt'], ['চাপনতি', 'pressure gradient'],
        ['সমচাপ ৰেখা', 'isobar'], ['কোৰিওলিছ বল', 'Coriolis force'], ['বাণিজ্য বতাহ', 'trade wind'], ['পছোৱা বতাহ', 'westerlies'], ['জেট প্ৰবাহ', 'jet stream'],
        ['বায়ুৰাশি', 'air mass'], ['বাতাগ্ৰ', 'front'], ['ঘূৰ্ণীবতাহ', 'cyclone'], ['প্ৰতীপ ঘূৰ্ণীবতাহ', 'anticyclone'], ['মৌচুমী বতাহ', 'monsoon'],
        ['জলবতাহ', 'sea breeze'], ['স্থলবতাহ', 'land breeze'], ['এনিমমিটাৰ', 'anemometer'], ['লেপ্চ হাৰ', 'lapse rate'], ['গোলকীয় উষ্ণতা বৃদ্ধি', 'global warming']
      ],
      context: `Chapter 7: atmosphere - composition, layers, air pressure, pressure belts and winds (Class 9 Geography). Notes in our own words from textbook pages 21-51. ${RULE}

Atmosphere: the envelope of air around the earth, held by gravity, about 10,000 km high. It gives the biosphere a home, spreads heat and water vapour, and its ozone protects life from strong ultraviolet rays. Gases by volume: nitrogen 78.08 percent, oxygen 20.94, argon 0.93, carbon dioxide 0.036, other gases (neon, helium, methane, krypton, hydrogen, xenon, ozone) 0.014. Gases are mixed in the same ratio up to about 80 km (homosphere); above it (heterosphere) gases separate in layers: nitrogen layer 80-200 km, oxygen to 1125 km, helium to 3540 km, hydrogen to 10,000 km. Nitrogen is inactive; oxygen is needed for breathing and burning; carbon dioxide absorbs heat and keeps the average temperature near 15 C; more CO2 from coal and petrol is causing global warming. Ozone is about 40-50 km up. Dust and water vapour are in the lower air.
Layers by temperature: (1) Troposphere: lowest, average 12 km (16 km at the equator, 8 km at the poles); three-fourths of the gases and nearly all vapour and dust; clouds, rain, storms occur here; temperature falls 6.5 C per km (lapse rate); top is the tropopause, about minus 60 C. (2) Stratosphere: to about 50 km; no clouds; temperature rises with height because the ozone layer absorbs ultraviolet rays; top is the stratopause; planes fly in it. (3) Mesosphere: to about 80 km; temperature falls to about minus 100 C at the mesopause. (4) Thermosphere (ionosphere): 80-400 km; temperature rises to about 1650 C; has electrically charged ions that reflect radio waves. (5) Exosphere: above 400 km to about 10,000 km; very thin hydrogen and helium.
Air pressure: weight of air on a unit area; measured by a barometer (mercury barometer 76 cm or 29.92 inch at sea level; unit millibar; sea-level average 1013.2 mb; aneroid; barograph records). Pressure falls with height (about 1 inch per 900 feet). Causes of change: temperature (heat makes air expand, light and low pressure; warm air holds more vapour so moist air is lighter than dry air) and height of place.
Pressure belts: equatorial low (doldrums, 10 N to 10 S), sub-tropical high (25-35 degrees, horse latitudes, calm; sailors threw horses overboard), sub-polar low (60-70 degrees), polar high. Wind blows from high to low pressure.
Wind: moving air; horizontal wind is wind, vertical movement is a current. Pressure gradient = change of pressure between two places; isobar = line joining equal pressure. Four forces: pressure gradient force, gravitational force, centrifugal force (Coriolis force, found by Gaspard de Coriolis, 1844; deflects wind to the right in the northern and left in the southern hemisphere; zero at the equator, highest at the poles; Ferrel's law), friction force (less over sea). Wind is named by the direction it comes from (westerly, north-easterly); windward = side facing wind, leeward = other side. Wind vane gives direction (degrees from north), anemometer gives speed (anemograph records). Beaufort scale 0-12 (Sir Francis Beaufort, 1805): 0 calm, 12 hurricane; speed in knots, 1 knot = 1 nautical mile an hour = 1.854 km an hour.
Classes: Primary (planetary, permanent): trade winds (from sub-tropical highs to equatorial low; north-east trades in the north, south-east in the south; meet at the Inter-Tropical Convergence Zone / doldrums), westerlies/pachhowa (from the sub-tropical highs to the sub-polar lows; strong in the southern hemisphere: roaring forties, furious fifties, screaming sixties), polar easterlies. Jet stream: fast (about 640 km an hour) upper-air westerly wind. Secondary: cyclones, anticyclones, air masses, fronts, monsoon. Local: land and sea breezes, valley and mountain winds, chinook (USA, Rockies, warm dry), foehn (Alps), sirocco (Sahara), khamsin, loo (hot wind of north Indian plains), mistral (cold, Mediterranean).
Air mass: large body of air of uniform temperature and moisture; four types: continental tropical (cT), maritime tropical (mT), continental polar (cP), maritime polar (mP). Front: boundary where two air masses meet; cold, warm, stationary and occluded fronts.
Cyclone: low pressure centre with winds spiralling in (anticlockwise in the north, clockwise in the south). Tropical cyclone: from the sea in summer, 120-280 km an hour, called typhoon (Pacific), hurricane (Caribbean), cyclone (Indian Ocean), willy-willy (Australia). Temperate (extra-tropical) cyclone: 30-65 degrees, forms at fronts, V shaped, comes from south-west to north-east. Anticyclone: high pressure centre with winds spiralling out (clockwise in the north); calm, clear; cold waves in winter and hot waves in the sub-tropics.
Monsoon: seasonal wind (from Arabic mausim) that reverses with the seasons; summer wind from sea to land gives heavy rain (Meghalaya, Assam foothills, Western Ghats), winter monsoon from land is dry. Sea breeze blows by day from sea to land; land breeze at night from land to sea. Valley wind blows up the slope by day; mountain wind down at night.

Answer keys: Q22: (a) most of the air, vapour and dust is in the troposphere; (b) global warming; (c) dry air is heavier; (d) ozone absorbs ultraviolet; (e) the whole weight of the air is above; (f) more heat at the equator; (g) pressure is low and air rises. Q23: (a) 10,000 km; (b) 80 km; (c) mesopause (about 80 km); (d) moving air turns right in the north and left in the south. Q26 MCQs: (a) stratosphere; (b) 20.94 percent; (c) pressure differences; (d) anemometer; (e) knot; (f) secondary (gaun) wind; (g) typhoon.`,
      sections: [
        { title: 'অনুশীলনী', questions: [
          { id: 'ss9c7-a1', no: 1, label: '1.', text: 'বায়ুমণ্ডল কাক বোলে? তথ্যসহ ইয়াৰ গঠন সম্পৰ্কে চমুকৈ লিখা।' },
          { id: 'ss9c7-a2', no: 2, label: '2.', text: 'গেছৰ বাসায়নিক গঠন অনুসৰি বায়ুমণ্ডলক প্ৰধানকৈ কি কি স্তৰত বিভক্ত কৰিব পাৰি? লগতে এই স্তৰকেইটাৰ বৈশিষ্ট্য চমুকৈ লিখা।' },
          { id: 'ss9c7-a3', no: 3, label: '3.', text: 'উচ্চতা আৰু উষ্ণতাৰ হ্ৰাস-বৃদ্ধিৰ ভিত্তিত বায়ুমণ্ডলক কেইটা আৰু কি কি স্তৰত বিভক্ত কৰিব পাৰি চিত্ৰসহ লিখা আৰু প্ৰতিটো স্তৰৰ বৈশিষ্ট্য সম্পৰ্কে চমুকৈ লিখা।' },
          { id: 'ss9c7-a4', no: 4, label: '4.', text: 'বায়ুমণ্ডলৰ চাপৰ তাৰতম্য ঘটোৱা কাৰণবোৰ উদাহৰণসহ আলোচনা কৰা।' },
          { id: 'ss9c7-a5', no: 5, label: '5.', text: 'চিত্ৰৰ সহায়ত পৃথিৱীৰ প্ৰধান চাপবলয়কেইটাৰ বৈশিষ্ট্য আলোচনা কৰা।' },
          { id: 'ss9c7-a6', no: 6, label: '6.', text: 'পৃথিৱীত অনুকূল প্ৰাকৃতিক পৰিৱেশ সৃষ্টিত বায়ুমণ্ডলৰ গুৰুত্ব সম্পৰ্কে লিখা।' },
          { id: 'ss9c7-a7', no: 7, label: '7.', text: 'বায়ুপ্ৰবাহ কাক বোলে? বায়ুপ্ৰবাহৰ উৎপত্তিৰ কাৰকসমূহ আলোচনা কৰা।' },
          { id: 'ss9c7-a8', no: 8, label: '8.', text: 'বায়ুপ্ৰবাহৰ সৃষ্টিৰ মূল কাৰণটো কি? ইয়াৰ গতি আৰু দিশ নিৰ্ধাৰণৰ কাৰকসমূহ চমুকৈ লিখা।' },
          { id: 'ss9c7-a9', no: 9, label: '9.', text: "'কোৰিওলিছ বল' বুলিলে কি বুজায়? বতাহৰ গতিদিশ নিৰ্ধাৰণত ইয়াৰ ভূমিকা চিত্ৰসহ চমুকৈ বৰ্ণনা কৰা।" },
          { id: 'ss9c7-a10', no: 10, label: '10.', text: "'চাপনতি শক্তি' বুলিলে কি বুজায়? বায়ুপ্ৰবাহত ইয়াৰ ভূমিকা কি?" },
          { id: 'ss9c7-a11', no: 11, label: '11.', text: 'বায়ুপ্ৰবাহত পৃথিৱীৰ মাধ্যাকৰ্ষণ শক্তিৰ ভূমিকা সম্পৰ্কে চমুকৈ লিখা।' },
          { id: 'ss9c7-a12', no: 12, label: '12.', text: 'বতাহৰ নামকৰণ বুলিলে কি বুজায়? এখন ঠাইৰ ওপৰেদি প্ৰবাহিত বায়ুৰ নামকৰণ কেনেকৈ কৰা হয়?' },
          { id: 'ss9c7-a13', no: 13, label: '13.', text: 'বতাহৰ গতিবেগ কেনেকৈ নিৰ্ধাৰণ কৰা হয়? ইয়াৰ গতিবেগৰ এককবোৰ কি?' },
          { id: 'ss9c7-a14', no: 14, label: '14.', text: 'বতাহৰ শ্ৰেণীবিভাজন কেনেকৈ কৰা হয়? উদাহৰণসহ চমুকৈ আলোচনা কৰা।' },
          { id: 'ss9c7-a15', no: 15, label: '15.', text: 'প্ৰাথমিক বায়ুপ্ৰবাহ বুলিলে কি বুজায়? এখন চিত্ৰত প্ৰাথমিক বায়ুপ্ৰবাহৰ বিতৰণ দেখুওৱা। ইয়াৰ প্ৰধান বৈশিষ্ট্যসমূহ উল্লেখ কৰা।' },
          { id: 'ss9c7-a16', no: 16, label: '16.', text: 'গৌণ বতাহ কাক বোলে? উদাহৰণসহ এখন ঠাইৰ জলবায়ু নিৰ্ধাৰণত ইয়াৰ ভূমিকা বৰ্ণনা কৰা।' },
          { id: 'ss9c7-a17', no: 17, label: '17.', text: 'স্থানীয় বতাহ কাক বোলে? স্থানীয় বতাহে এখন ঠাইৰ বতৰ কেনেদৰে প্ৰভাৱ পেলায়? উদাহৰণসহ চমুকৈ আলোচনা কৰা।' },
          { id: 'ss9c7-a18', no: 18, label: '18.', text: "'ঘূৰ্ণীবতাহ' কাক বোলে? ই কেইপ্ৰকাৰৰ আৰু কি কি? এখন ঠাইৰ বতৰ বা জলবায়ুত ইয়াৰ প্ৰভাৱসমূহ কেনেধৰণৰ চমুকৈ উল্লেখ কৰা।" },
          { id: 'ss9c7-a19', no: 19, label: '19.', text: "'বায়ুৰাশি' কাক বোলে? ইয়াক কেনেকৈ শ্ৰেণীবিভাজন কৰা হয়? এখন ঠাইৰ জলবায়ু নিৰ্ধাৰণত ইয়াৰ ভূমিকা কি?" },
          { id: 'ss9c7-a20', no: 20, label: '20.', text: "'বাতাগ্ৰ' বুলিলে কি বুজায়? ই কেনেকৈ সৃষ্টি হয়? জলবায়ু আৰু বাতাগ্ৰৰ সম্পৰ্ক চমুকৈ আলোচনা কৰা।" },
          { id: 'ss9c7-a21', no: 21, label: '21.', text: "'মৌচুমী বতাহ' বুলিলে কি বুজায়? ই কেনেকৈ সৃষ্টি হয়? ইয়াৰ প্ৰভাৱ পৃথিৱীৰ কোনবোৰ অঞ্চলত সুস্পষ্ট?" },
          { id: 'ss9c7-a22', no: 22, label: '22.', text: 'কাৰণ দৰ্শাই উত্তৰ লিখা :',
            parts: ["ক) ট্ৰপ'স্ফিয়েৰৰ স্তৰটোতে প্ৰধানকৈ বতৰৰ ক্ৰিয়া-কলাপ কিয় সংঘটিত হয়?", "খ) বায়ুমণ্ডলত কাৰ্বন ডাই-অক্সাইডৰ পৰিমাণ বৃদ্ধি পালে তাৰ ফল কি হ'ব?", 'গ) আৰ্দ্ৰ বায়ুতকৈ শুষ্ক বায়ুৰ চাপ কিয় বেছি?', "ঘ) অ'জন গেছৰ স্তৰটোৱে কেনেকৈ জীৱজগতৰ উপকাৰ সাধে?", 'ঙ) সাগৰপৃষ্ঠত বায়ুৰ চাপ কিয় আটাইতকৈ বেছি?', "চ) ট্ৰপ'স্ফিয়েৰৰ স্তৰ উলম্ব বিস্তৃতি মেৰু অঞ্চল আৰু বিষুৱীয় অঞ্চলত কিয় বেলেগ বেলেগ?", 'ছ) নিৰক্ষীয় নিম্নচাপ বলয়ত ভূপৃষ্ঠৰ সমান্তৰালভাৱে বতাহ বলাটো সাধাৰণতে কিয় অনুভূত নহয়?'] },
          { id: 'ss9c7-a23', no: 23, label: '23.', text: 'তলৰ প্ৰশ্নবোৰৰ চমু উত্তৰ দিয়া :',
            parts: ['ক) বায়ুমণ্ডল কিমান উচ্চতালৈ বিস্তৃত?', 'খ) ভূ-পৃষ্ঠৰ পৰা কিমান উচ্চতা পৰ্যন্ত বায়ুমণ্ডলৰ গেছসমূহৰ ৰাসায়নিক গঠন প্ৰায় একে থাকে?', "গ) হ'মস্ফিয়েৰ আৰু হেটেৰ'স্ফিয়েৰৰ মাজৰ সীমাটোৰ নাম কি?", 'ঘ) ফেৰেলৰ সূত্ৰটো কি?', 'ঙ) বিউফৰ্ট স্কেল কি? উদাহৰণসহ এই স্কেলৰ ব্যৱহাৰিতা সম্পৰ্কে চমুকৈ লিখা।', 'চ) লেপ্চ হাৰ কি চমুকৈ লিখা।'] },
          { id: 'ss9c7-a24', no: 24, label: '24.', text: 'চমুটোকা লিখা :',
            parts: ["ক) হ'মস্ফিয়েৰ", "খ) হেটেৰ'স্ফিয়েৰ", 'গ) বায়ুৰ তাপ, ভূপৃষ্ঠৰ উচ্চতা আৰু বায়ুৰ চাপৰ সম্পৰ্ক', 'ঘ) মেৰুদেশীয় উচ্চচাপ বলয়', 'ঙ) বায়ুপ্ৰবাহ তন্ত্ৰ', 'চ) চাপনতি', 'ছ) বাণিজ্য বতাহ', 'জ) অশ্ব অক্ষাংশ', 'ঝ) গৰ্জনমুখৰ চল্লিশ', 'ঞ) প্ৰতীপ ঘূৰ্ণীবতাহ', 'ট) জেট প্ৰবাহ', 'ঠ) সমচাপ ৰেখা', 'ড) ক্ৰান্তীয় ঘূৰ্ণীবতাহ'] },
          { id: 'ss9c7-a25', no: 25, label: '25.', text: 'পাৰ্থক্য লিখা :',
            parts: ['ক) অনুভূমিক প্ৰবাহ আৰু উল্লম্বিক প্ৰবাহ', 'খ) বায়ুপ্ৰবাহ আৰু বায়ুৰাশি', 'গ) ক্ৰান্তীয় ঘূৰ্ণীবতাহ আৰু বহিঃক্ৰান্তীয় ঘূৰ্ণীবতাহ', 'ঘ) জলবতাহ আৰু স্থলবতাহ', 'ঙ) পাৰ্বত্য বতাহ আৰু ভৈয়ামৰ বতাহ', 'চ) ঘূৰ্ণীবতাহ আৰু প্ৰতীপ ঘূৰ্ণীবতাহ', 'ছ) শীতল বাতাগ্ৰ আৰু উষ্ণ বাতাগ্ৰ', "জ) ট্ৰপ'স্ফিয়েৰ আৰু ষ্ট্ৰেট'স্ফিয়েৰ"] },
          { id: 'ss9c7-a26', no: 26, label: '26.', text: 'শুদ্ধ উত্তৰটো বাছি উলিওৱা :',
            parts: ["ক) অ'জন গেছৰ স্তৰটো ক'ত অৱস্থিত? (১) ট্ৰপ'স্ফিয়েৰ (২) ষ্ট্ৰেট'স্ফিয়েৰ (৩) মেছ'স্ফিয়েৰ (৪) থাৰ্ম'স্ফিয়েৰ", 'খ) বায়ুমণ্ডলত আয়তন হিচাপে অক্সিজেন কিমান থাকে? (১) ২০.৯৪% (২) ২৯.০১% (৩) ৩২.৪৭% (৪) ৭৮.০৮%', "গ) বায়ুপ্ৰবাহৰ মূল কাৰণটো হ'ল— (১) আৰ্দ্ৰতাৰ তাৰতম্য (২) চাপৰ তাৰতম্য (৩) মাধ্যাকৰ্ষণ শক্তি (৪) অপকেন্দ্ৰিক বল", "ঘ) বতাহৰ গতিবেগ নিৰ্ণয় কৰা যন্ত্ৰটো হ'ল— (১) উইণ্ড ভেন (২) এনিম'মিটাৰ (৩) বিউফৰ্ট স্কেল (৪) হাইড্ৰ'মিটাৰ", "ঙ) বতাহৰ গতিবেগৰ এককটো হ'ল— (১) নট (২) মিলিবাৰ (৩) শতাংশ (৪) ডিগ্ৰী", 'চ) মৌচুমী বতাহ তলৰ কোন শ্ৰেণীৰ অন্তৰ্গত? (১) স্থানীয় বতাহ (২) প্ৰাথমিক বতাহ (৩) গৌণ বতাহ (৪) নিয়মিত বতাহ', "ছ) প্ৰাচ্যৰ প্ৰশান্ত মহাসাগৰীয় উপকূল অঞ্চলৰ ঘূৰ্ণীবতাহৰ নামটো হ'ল— (১) চাইক্লোন (২) হাৰিকেন (৩) উইলী উইলী (৪) টাইফুন"] }
        ] }
      ]
    },
    {
      no: 8, title: "ভাৰতবৰ্ষৰ ভূগোল", kind: "ভূগোল (Geography)",
      words: [
        ['উপমহাদেশ', 'subcontinent'], ['দ্ৰাঘিমা', 'longitude'], ['অক্ষাংশ', 'latitude'], ['কৰ্কটক্ৰান্তি ৰেখা', 'Tropic of Cancer'], ['উপকূল', 'coast'],
        ['হিমালয়', 'Himalayas'], ['সমভূমি', 'plain'], ['মালভূমি', 'plateau'], ['পশ্চিমঘাট', 'Western Ghats'], ['পূৰ্বঘাট', 'Eastern Ghats'],
        ['দ্বীপপুঞ্জ', 'archipelago'], ['মৌচুমী বতাহ', 'monsoon wind'], ['বৰষুণ', 'rainfall'], ['ঋতু', 'season'], ['চিৰসেউজীয়া', 'evergreen'],
        ['ব-দ্বীপীয় উদ্ভিদ', 'mangrove'], ['জনসংখ্যা', 'population'], ['ঘনত্ব', 'density'], ['জনপ্ৰব্ৰজন', 'migration'], ['দৰিদ্ৰতা', 'poverty'],
        ['নিবনুৱা সমস্যা', 'unemployment'], ['পঞ্চবাৰ্ষিক পৰিকল্পনা', 'five year plan'], ['ৰাজধানী', 'capital'], ['কেন্দ্ৰীয় শাসিত অঞ্চল', 'union territory'], ['অৰ্থনীতি', 'economy']
      ],
      context: `Chapter 8: the geography of India (Class 9 Geography). Notes in our own words from textbook pages 56-84. ${RULE}

Location: India is in the northern hemisphere in Asia; latitude 8 deg 4 min 28 sec N to 37 deg 17 min 53 sec N; longitude 68 deg 7 min 33 sec E to 97 deg 24 min 47 sec E. Tropic of Cancer (23.5 N) passes through it. North: Himalayas and China; south: Indian Ocean and Sri Lanka; east: Bay of Bengal and Myanmar; west: Arabian Sea and Pakistan. North-south length about 3,214 km, east-west about 2,933 km. Coastline about 6,100 km (the book says 6,100). Land boundary about 15,200 km. Area 3,287,263 sq km, seventh largest country, 2.4 percent of the world area; called a subcontinent. 29 states and 7 union territories in the book (2014 list; the printed table lists 29 states and 7 UTs).
Physical divisions (four): (a) Northern Himalayan mountains, (b) Northern plains, (c) Southern (Deccan) plateau, (d) Coastal region; the island groups are treated separately. Of the land: mountains 10.7 percent, hills 18.6, plateaus 27.7, plains 43.3.
Himalayas: highest range, about 2,500 km long, 240-500 km wide, covering about 500,000 sq km, over 8,000 m high; formed from Tethys sea sediments squeezed between Angaraland (north) and Gondwanaland (south); fold mountains made of soft rock, so many rivers; three parts: Greater (Himadri, about 6,000 m, snow-covered), Middle (Himachal, about 4,000 m) and Outer (Shiwalik, about 1,000 m).
Northern plains: from Assam to Pakistan, about 2,400 km, about 700,000 sq km; five plains: western, Punjab-Haryana (Sutlej, Beas, Ravi), Ganga, North Bengal and Brahmaputra plain; fertile alluvial soil, dense population, good transport; the Brahmaputra plain is about 80 km wide; the western Thar desert is dry and sandy.
Deccan plateau: triangle of old hard rock; Malwa, Vindhya, Chhotanagpur; Satpura, Mahadeo, Maikal hills; Western Ghats (west) and Eastern Ghats (east); slopes to the east so Mahanadi, Godavari, Krishna, Kaveri flow into the Bay of Bengal; Narmada and Tapti flow west into the Arabian Sea.
Coast: Eastern coast broad, about 1,100 km from the Ganga mouth to Kanyakumari, delta plains; Northern Circars and Coromandel. Western coast narrow, about 1,500 km, Konkan and Malabar; Chilika, Kolleru, Pulicat lakes. Islands: Lakshadweep (Arabian Sea, capital Kavaratti, area 32 sq km) and Andaman-Nicobar (Bay of Bengal, capital Port Blair, area 8,249 sq km, 204 + 11 islands).
Rivers: north Indian rivers are snow-fed so flow all year, have upper, middle and lower courses, form big deltas and large plains, are navigable; south Indian rivers are rain-fed, seasonal, small deltas, good for power.
Climate: monsoon-type. Four seasons: winter (mid December to March), pre-monsoon (March to May), monsoon/rainy (June to September) and post-monsoon (October to December). South-west monsoon blows from the Arabian Sea and Bay of Bengal (June onward) and gives most rain (Konkan, Malabar over 300 cm; Cherrapunji area about 1,250 cm). North-east monsoon in winter brings rain mainly to the Tamil Nadu coast. Rain is highest in north-east India, Western Ghats; lowest in Thar (under 20 cm in places).
Vegetation, six types: evergreen (rainfall over 200 cm, temperature 25-27 C; Western Ghats, Assam, Manipur, Mizoram, Andaman), monsoon (100-200 cm; teak, sal, shisham; leaves shed in winter), thorny desert (under 50 cm; cactus, babul), grassland (50-100 cm), mangrove (delta; Sundarbans; sundari tree), mountain (changes with height; Alpine at the top).
Population: second most populous country; 1,210,726,932 in 2011 (census); 17.5 percent of world people on 2.4 percent of area; density 382 per sq km (2011). Uttar Pradesh most populous (199,812,341), Maharashtra second, Bihar third; Assam is 14th with 31,205,576 (2.58 percent); Lakshadweep lowest (64,473). Growth 1901 23.84 crore to 2011 121.07 crore. Only in 1911-21 did the population fall; 2001-11 added 18.15 crore. Causes: birth rate above death rate, migration.
Migration: internal (inter-state, intra-state) and external (international). Four streams: village to village, village to city, city to village, city to city. Effects: mixed culture, slums, pressure on land, social tension.
Economy: features: low per capita income, rapid population growth, heavy population pressure, poverty (about 27.5 percent below the poverty line), dependence on agriculture (about 60 percent), rising unemployment, planned development (first Five Year Plan 1951). Agriculture, industry and transport are the main sectors.
States: Telangana is the newest (2014, Hyderabad, 114,840 sq km; not in the 2011 table). Largest state by area: Rajasthan (342,239 sq km); smallest: Goa (3,702) among states; Sikkim 7,096.

Answer keys: A2 about 6,100 km. A3 about 15,200 km. A21 seven UTs: Andaman and Nicobar, Chandigarh, Delhi, Dadra and Nagar Haveli, Daman and Diu, Lakshadweep, Puducherry. A23 Telangana.`,
      sections: [
        { title: 'অনুশীলনী', questions: [
          { id: 'ss9c8-a1', no: 1, label: '1.', text: 'ভাৰতবৰ্ষৰ ভৌগোলিক অৱস্থানৰ বিষয়ে লিখা।' },
          { id: 'ss9c8-a2', no: 2, label: '2.', text: 'ভাৰতৰ উপকূল ৰেখাৰ মুঠ দৈৰ্ঘ্য কিমান?' },
          { id: 'ss9c8-a3', no: 3, label: '3.', text: 'ভাৰতৰ মুঠ স্থলসীমাৰ দৈৰ্ঘ্য কিমান?' },
          { id: 'ss9c8-a4', no: 4, label: '4.', text: 'ভাৰতৰ ভূ-খণ্ড সম্পৰ্কে এটি চমুটোকা লিখা।' },
          { id: 'ss9c8-a5', no: 5, label: '5.', text: 'উত্তৰ ভাৰত আৰু দক্ষিণ ভাৰতৰ নদীসমূহৰ চাৰিটা মূল পাৰ্থক্য লিখা।' },
          { id: 'ss9c8-a6', no: 6, label: '6.', text: 'ভাৰতৰ ভূ-প্ৰাকৃতিক ভাগকেইটা কি কি?' },
          { id: 'ss9c8-a7', no: 7, label: '7.', text: 'উত্তৰ ভাৰতৰ হিমালয় পাৰ্বত্য অঞ্চলৰ বৈশিষ্ট্য লিখা।' },
          { id: 'ss9c8-a8', no: 8, label: '8.', text: 'উত্তৰ ভাৰতৰ সমভূমি অঞ্চলৰ বৈশিষ্ট্য লিখা।' },
          { id: 'ss9c8-a9', no: 9, label: '9.', text: 'দাক্ষিণাত্য মালভূমি অঞ্চলৰ বৈশিষ্ট্য লিখা।' },
          { id: 'ss9c8-a10', no: 10, label: '10.', text: 'উপকূল অঞ্চলৰ বৈশিষ্ট্য উল্লেখ কৰা।' },
          { id: 'ss9c8-a11', no: 11, label: '11.', text: 'ভাৰতৰ জলবায়ুৰ বৈশিষ্ট্য লিখা।' },
          { id: 'ss9c8-a12', no: 12, label: '12.', text: 'ভাৰতত মৌচুমী বতাহৰ প্ৰভাৱ সম্পৰ্কে এটা টোকা লিখা।' },
          { id: 'ss9c8-a13', no: 13, label: '13.', text: 'ভাৰতৰ বৰষুণৰ বিতৰণ সম্পৰ্কে এটি আভাস দিয়া।' },
          { id: 'ss9c8-a14', no: 14, label: '14.', text: 'ভাৰতৰ উদ্ভিদসমূহক কেইভাগত ভগোৱা হৈছে লিখা।' },
          { id: 'ss9c8-a15', no: 15, label: '15.', text: 'ভাৰতৰ চিৰসেউজীয়া উদ্ভিদৰ বৈশিষ্ট্য কি?' },
          { id: 'ss9c8-a16', no: 16, label: '16.', text: 'ভাৰতৰ পাৰ্বত্য উদ্ভিদৰ বৈশিষ্ট্য লিখা।' },
          { id: 'ss9c8-a17', no: 17, label: '17.', text: 'ভাৰতৰ বৰ্তমান জনসংখ্যা কিমান? ইয়াৰ ঘনত্ব কিমান?' },
          { id: 'ss9c8-a18', no: 18, label: '18.', text: 'জনপ্ৰব্ৰজন কেইপ্ৰকাৰ আৰু কি কি?' },
          { id: 'ss9c8-a19', no: 19, label: '19.', text: 'জনপ্ৰব্ৰজনৰ ফলত ভাৰতত কেনে প্ৰভাৱ পৰিছে?' },
          { id: 'ss9c8-a20', no: 20, label: '20.', text: 'ভাৰতৰ অৰ্থনীতিৰ মূল বৈশিষ্ট্যসমূহ লিখা।' },
          { id: 'ss9c8-a21', no: 21, label: '21.', text: 'ভাৰতৰ কেন্দ্ৰীয় শাসিত অঞ্চল কেইটা কি কি?' },
          { id: 'ss9c8-a22', no: 22, label: '22.', text: 'ভাৰতৰ বৰ্তমান ৰাজ্য কেইখন আৰু কি কি নাম লিখা।' },
          { id: 'ss9c8-a23', no: 23, label: '23.', text: 'ভাৰতৰ শেহতীয়াকৈ গঠন হোৱা ৰাজ্যখন কি? ইয়াৰ সৰ্বমুঠ মাটিকালি আৰু জনসংখ্যা কিমান?' }
        ] }
      ]
    },
    {
      no: 9, title: "অসমৰ ভূগোল", kind: "ভূগোল (Geography)",
      words: [
        ['অৱস্থান', 'location'],
        ['উপত্যকা', 'valley'],
        ['ভূ-প্ৰকৃতি', 'physiography'],
        ['প্লাবনভূমি', 'floodplain'],
        ['উপনদী', 'tributary'],
        ['মালভূমি', 'plateau'],
        ['পাদদেশ', 'foothills'],
        ['জলবায়ু', 'climate'],
        ['মৌচুমী বতাহ', 'monsoon wind'],
        ['বৰষুণ', 'rainfall'],
        ['ঋতু', 'season'],
        ['বৰ্ষাকাল', 'rainy season'],
        ['মৃত্তিকা', 'soil'],
        ['পলসুৱা মাটি', 'alluvial soil'],
        ['অৱক্ষয়', 'degradation'],
        ['অৰণ্য', 'forest'],
        ['বৰ্ষাৰণ্য', 'rain forest'],
        ['অভয়াৰণ্য', 'wildlife sanctuary'],
        ['ৰাষ্ট্ৰীয় উদ্যান', 'national park'],
        ['জৈৱ-বৈচিত্ৰ্য', 'biodiversity'],
        ['জিলা', 'district'],
        ['ৰাজধানী', 'capital'],
        ['জনসংখ্যা', 'population'],
        ['গৰাখহনীয়া', 'river erosion'],
        ['বানপানী', 'flood']
      ],
      context: `Chapter 9: geography of Assam (Class 9 Geography, chapter 4). Notes in our own words from textbook pages 89-114. ${RULE}

LOCATION: Assam is in north-east India, bordering seven Indian states (Arunachal Pradesh, Nagaland, Manipur, Mizoram, Meghalaya, Tripura, West Bengal) and two countries (Bhutan, Bangladesh). Between 24 deg 09' and 27 deg 58' N latitude and 89 deg 42' to 96 deg 04' E longitude. East limit is printed 96 deg 04' in the text and 96 deg 01' in the summary; accept either. Guwahati: Gateway of North-East.

PHYSIOGRAPHY: four parts: (a) Brahmaputra valley, (b) Barak valley, (c) Karbi plateau, (d) Barail and southern hill ranges.
(a) Brahmaputra valley: about 720 km long, about 80 km wide, covers about 72 per cent of Assam. Slope 13 cm per km. River in Assam about 640 km long, 6-8 km wide. Zones: northern foothills, plains (both banks), floodplain, southern foothills. North-bank tributaries: Subansiri, Dikrong, Ranganadi, Buroi, Barnadi, Jiya Bharali, Pagladiya, Manas. South-bank tributaries: Burhidihing, Disang, Dikhow, Jhanji, Bhogdoi, Dhansiri, Kapili, Kulsi. Plains: alluvial, fertile, crowded. North-bank plain about 30 km wide in the Nameri area and about 10 km near the Ujani end; south-bank plain is narrower (about 5 km near Guwahati), because the Meghalaya and Karbi plateaux come close. Floodplain: land beside the river, made by yearly floods; many beels. Active floodplain: char-chapori. Majuli: river island in the Brahmaputra, among the largest in the world; 2011 population about 1.68 lakh, area about 422 sq km, now a district; erosion shrinks it.
(b) Barak valley: formed by Barak plain and the foothills on the north and south, runs about 225 km through Cachar, Hailakandi, Karimganj.  The plain is called the Cachar plain. Tributaries: Sonai, Katakhal, Singla, Longai, Jiri, Madhura. East Manipur hills, south Mizoram hills, west Sylhet plain (Bangladesh).
(c) Karbi plateau: part of the Meghalaya plateau; the Kapili river divides it into the east and west blocks. East block reaches the Bengma hills, spreads in Karbi Anglong district and Dima Hasao (Diphu and Bokajan). West block is almost double in size, covers the Hamren sub-division; height about 900 metres.
(d) Barail and southern ranges: Barail hill spreads in Dima Hasao from Nagaland (Tuensang) to the west; it joins the Naga hills with Meghalaya plateau, divides Cachar from the Brahmaputra side; north slopes drain to the Brahmaputra and south slopes to the Barak.

CLIMATE: tropical monsoon climate. Hot wet summer, dry cool winter. Temperature about 7 degrees C in winter, up to 35 in summer. Average rainfall about 200 cm. Factors: location, relief, Arabian Sea and Bay of Bengal, south-west monsoon, Himalayas, Meghalaya hills.  South-west monsoon wind is blocked by the hills and gives rain by orographic and cyclonic processes. Winter: high pressure, wind blows out to the Bay of Bengal as the north-east or retreating monsoon, which gives a little rain in south-west Assam.
RAINFALL: highest in Tinsukia, Dibrugarh, Dhemaji, Lakhimpur and Sivasagar (north-east) and in Kokrajhar and Dhubri and in Cachar, Karimganj, Hailakandi (over 250 cm). Lowest in central Assam, Nagaon and Karbi Anglong, only 129 cm in Lanka-Lumding. Highest in the textbook table: North Lakhimpur 335 cm; lowest: Lumding 129 cm.
FOUR SEASONS: (1) Pre-monsoon, March to end of May: thunderstorms, bordoichila (Kalbaisakhi), Rongali Bihu in April. (2) Monsoon, June to September, rainy season, about 70 per cent of the rain falls in June, July and August; the main paddy (Sali) crop is planted; floods come. (3) Retreating monsoon, October and November, falling temperature, fog and dew. (4) Dry winter, December to February, below 10 degrees C, dense fog; Sali paddy is harvested and Bhogali Bihu is held.

SOILS: formed by parent rock, climate, living things, relief and time. Four kinds: (1) alluvial (new and old alluvium; best for food crops; slightly acidic), (2) Piedmont (foothills, sandy and pebbly), (3) hill soil (red sandy, acidic, hills), (4) laterite (Dima Hasao, Karbi Anglong, sandy, poor in nutrients). Degradation causes: natural (hill slope erosion, floods, water logging) and human (cutting trees, bad farming on slopes, jhum, artificial water logging, too much chemical fertiliser).

FORESTS: Population 1951: 8.03 million; 2011: 31.16 million (31.2 in section 4.6). Five types: tropical evergreen (rain forest, rainfall 300 cm or more; Hollong, Mekai, Nahar), semi-evergreen (Bhabar zone), moist deciduous (Sal, Gomari, Amlokhi, Bhomora; 200-250 cm), riverine (grass, Simalu), dry deciduous (Simalu, Khair). Assam has 5 national parks and 18 sanctuaries (about 3,592.94 sq km). National parks: Kaziranga (858.98 sq km; Golaghat, Nagaon, Sonitpur), Manas (500 sq km; Chirang, Baksa), Orang (78.81; Udalguri, Sonitpur), Nameri (200; Sonitpur), Dibru-Saikhowa (340; Dibrugarh, Tinsukia).

ADMINISTRATION: before 1947 Assam had 11 districts and Shillong was the capital; Nagaland 1963, Meghalaya 1970, Mizoram 1971 separated. Dispur (Guwahati) became capital in 1973. Area 78,438 sq km; population 31.20 million (2011 census). 33 districts, 7 of them new in 2015-16. BTAD (formed 2003) districts: Kokrajhar, Chirang, Baksa, Udalguri. Largest by area: Karbi Anglong (10,434 sq km). Smallest: Kamrup Metropolitan (955 sq km). Most populous: Nagaon (2.82 million). Least populous: Dima Hasao (2.14 lakh).`,
      sections: [
        { title: 'অনুশীলনী', questions: [
          { id: 'ss9c9-a1', no: 1, label: '1.', text: "অসমৰ ভূ-প্ৰাকৃতিক ভাগকেইটা কি কি?" },
          { id: 'ss9c9-a2', no: 2, label: '2.', text: "ব্ৰহ্মপুত্ৰ উপত্যকাৰ ভূ-প্ৰাকৃতিক অঞ্চলকেইটা কি কি?" },
          { id: 'ss9c9-a3', no: 3, label: '3.', text: "ব্ৰহ্মপুত্ৰৰ উত্তৰ আৰু দক্ষিণ পাৰৰ প্ৰত্যেকৰে চাৰিখনকৈ প্ৰধান উপনৈৰ নাম লিখা।" },
          { id: 'ss9c9-a4', no: 4, label: '4.', text: "ব্ৰহ্মপুত্ৰৰ সমভূমি অঞ্চলটোৰ চমু বৰ্ণনা দিয়া।" },
          { id: 'ss9c9-a5', no: 5, label: '5.', text: "ব্ৰহ্মপুত্ৰৰ প্লাবনভূমি অঞ্চলটোৰ চমু বৰ্ণনা দিয়া।" },
          { id: 'ss9c9-a6', no: 6, label: '6.', text: "মাজুলীৰ ভৌগোলিক অৱস্থান আৰু সৃষ্টি সম্পৰ্কে লিখা।" },
          { id: 'ss9c9-a7', no: 7, label: '7.', text: "বৰাক উপত্যকাৰ চাৰিসীমা আৰু বৈশিষ্ট্য চমুকৈ বৰ্ণনা কৰা।" },
          { id: 'ss9c9-a8', no: 8, label: '8.', text: "কাৰ্বি মালভূমিৰ চাৰিসীমা আৰু বৈশিষ্ট্য চমুকৈ বৰ্ণনা কৰা।" },
          { id: 'ss9c9-a9', no: 9, label: '9.', text: "বৰাইল আৰু দক্ষিণৰ পৰ্বত ৰাশিৰ বৈশিষ্ট্য চমুকৈ বৰ্ণনা কৰা।" },
          { id: 'ss9c9-a10', no: 10, label: '10.', text: "অসমৰ জলবায়ু কোন শ্ৰেণীৰ অন্তৰ্গত? ইয়াৰ বৈশিষ্ট্য সম্পৰ্কে চমুকৈ লিখা।" },
          { id: 'ss9c9-a11', no: 11, label: '11.', text: "গ্ৰীষ্মকালত অসমত বৰষুণ হোৱাৰ মূল কাৰণ কি?" },
          { id: 'ss9c9-a12', no: 12, label: '12.', text: "অসমৰ জলবায়ুত প্ৰভাৱ পেলোৱা ভৌগোলিক কাৰকসমূহ চমুকৈ আলোচনা কৰা।" },
          { id: 'ss9c9-a13', no: 13, label: '13.', text: "অসমৰ প্ৰধান ঋতু কেইটা কি কি? ঋতুভেদে উষ্ণতা আৰু বৰষুণৰ বিতৰণ সম্পৰ্কে চমুকৈ লিখা।" },
          { id: 'ss9c9-a14', no: 14, label: '14.', text: "অসমৰ সৰ্বোচ্চ আৰু সৰ্বনিম্ন বৰষুণ হোৱা ঠাই দুখনৰ নাম আৰু বৰষুণৰ পৰিমাণ লিখা।" },
          { id: 'ss9c9-a15', no: 15, label: '15.', text: "অসমৰ সকলো ঠাইতে সমান পৰিমাণে কিয় বৰষুণ নহয়?" },
          { id: 'ss9c9-a16', no: 16, label: '16.', text: "অসমৰ বৰষুণৰ স্থানীয় বিতৰণ সম্পৰ্কে চমুকৈ লিখা।" },
          { id: 'ss9c9-a17', no: 17, label: '17.', text: "অসমত পোৱা মৃত্তিকাৰ প্ৰকাৰসমূহৰ চমু বৰ্ণনা দিয়া।" },
          { id: 'ss9c9-a18', no: 18, label: '18.', text: "অসমত মৃত্তিকাৰ অৱক্ষয়ৰ কাৰণসমূহ কি কি?" },
          { id: 'ss9c9-a19', no: 19, label: '19.', text: "বৰ্তমান অসমৰ জনসংখ্যা কিমান?" },
          { id: 'ss9c9-a20', no: 20, label: '20.', text: "অসমৰ অৰণ্যসমূহক কি কি ভাগত ভাগ কৰিব পাৰি?" },
          { id: 'ss9c9-a21', no: 21, label: '21.', text: "বৰ্ষাৰণ্য কাক বোলে? অসমৰ বৰ্ষাৰণ্যৰ বৈশিষ্ট্য লিখা।" },
          { id: 'ss9c9-a22', no: 22, label: '22.', text: "নৈপৰীয়া অৰণ্যৰ গুৰুত্ব আৰু বৰ্তমানৰ সংকট সম্পৰ্কে চমুকৈ লিখা।" },
          { id: 'ss9c9-a23', no: 23, label: '23.', text: "কাজিৰঙা ৰাষ্ট্ৰীয় উদ্যানৰ অৱস্থান আৰু মাটিকালি লিখা।" },
          { id: 'ss9c9-a24', no: 24, label: '24.', text: "অসমৰ ৰাষ্ট্ৰীয় উদ্যানকেইখনৰ নাম আৰু অৱস্থান লিখা।" },
          { id: 'ss9c9-a25', no: 25, label: '25.', text: "অভয়াৰণ্যসমূহে কেনেকৈ প্ৰাকৃতিক ভাৰসাম্য ৰক্ষা কৰে লিখা।" },
          { id: 'ss9c9-a26', no: 26, label: '26.', text: "স্বাধীনতাৰ পিছৰ কালছোৱাত অসমৰ প্ৰশাসনিক বিভাগৰ পৰিৱৰ্তন সম্পৰ্কে লিখা।" },
          { id: 'ss9c9-a27', no: 27, label: '27.', text: "অসমৰ বৰ্তমান জিলা কেইখন আৰু সদৰ ঠাইৰ নাম লিখা।" },
          { id: 'ss9c9-a28', no: 28, label: '28.', text: "অসমৰ মাটিকালি কিমান? ৰাজ্যখনৰ ৰাজধানী ক'ত অৱস্থিত? ইয়াৰ মাটিকালি হিচাপে আটাইতকৈ ডাঙৰ আৰু আটাইতকৈ সৰু জিলাখনৰ নাম লিখা।" },
          { id: 'ss9c9-a29', no: 29, label: '29.', text: "২০১১ চনৰ লোকপিয়ল অনুসৰি অসমৰ জনসংখ্যা কিমান? জনসংখ্যা অনুসৰি ৰাজ্যখনৰ আটাইতকৈ ডাঙৰ আৰু আটাইতকৈ সৰু জিলাখনৰ নাম লিখা।" },
          { id: 'ss9c9-a30', no: 30, label: '30.', text: "চমুটোকা লিখা :", parts: ["(ক) অসম আৰু মৌচুমী জলবায়ু", "(খ) দক্ষিণ-পশ্চিম মৌচুমী বতাহ", "(গ) উত্তৰ-পূৱ মৌচুমী বতাহ", "(ঘ) অসমৰ বৰ্ষাকাল", "(ঙ) অসমৰ প্ৰাক্-মৌচুমীকাল", "(চ) অসমত বৰষুণৰ স্থানীয় বিতৰণ", "(ছ) অসমৰ প্ৰশাসনিক বিভাগ", "(জ) জিলা পৰ্যায়ত অসমৰ জনসংখ্যা", "(ঝ) বি টি এ ডি"] }
        ] }
      ]
    },
    {
      no: 10, title: "ভাৰতৰ ৰাজনৈতিক দল", kind: "ৰাজনীতি বিজ্ঞান আৰু অৰ্থনীতি (Political Science and Economics)",
      words: [
        ['ৰাজনৈতিক দল', 'political party'],
        ['গণতন্ত্ৰ', 'democracy'],
        ['একদলীয়', 'one-party'],
        ['দ্বিদলীয়', 'two-party'],
        ['বহুদলীয়', 'multi-party'],
        ['ৰাষ্ট্ৰীয় দল', 'national party'],
        ['আঞ্চলিক দল', 'regional party'],
        ['বিৰোধী দল', 'opposition party'],
        ['মৰ্চা চৰকাৰ', 'coalition government'],
        ['সংযুক্ত চৰকাৰ', 'coalition government'],
        ['নিৰ্বাচন', 'election'],
        ['সংখ্যাগৰিষ্ঠতা', 'majority'],
        ['জনমত', 'public opinion'],
        ['সংসদ', 'parliament'],
        ['চৰকাৰ', 'government'],
        ['কংগ্ৰেছ', 'Congress'],
        ['সভাপতি', 'president'],
        ['অধিৱেশন', 'session'],
        ['আদৰ্শ', 'ideology'],
        ['ক্ষমতা', 'power'],
        ['জাতীয় স্বাৰ্থ', 'national interest'],
        ['অস্থিৰ', 'unstable'],
        ['সাম্যবাদী', 'communist'],
        ['সমাজবাদী', 'socialist'],
        ['অংশীদাৰ', 'partner']
      ],
      context: `Chapter 10: political parties of India (Class 9 Political Science, chapter 1). Notes in our own words from textbook pages 2-12. ${RULE}

WHY PARTIES: democracy and parties arrived together; without parties democracy is empty. A party links the rulers and the people and watches the administration. Party systems: one-party (China and other communist states), two-party (England, USA), multi-party (India, Bangladesh, Pakistan). The book says India's multi-party system is a true democracy, and that multi-party democracies are more stable than two-party ones. Four needed features of a party: (a) organisation, (b) policy and ideals, (c) ambition to win power, (d) respect for national interest. Functions: give political education, raise political awareness, form public opinion, give the people a way to form the government; the opposition watches the government.

INDIAN PARTIES: 1876 Indian Association led by Surendranath Banerjee (a political body, not a party). First party: Indian National Congress, 1885, started by A.O. Hume (retired ICS officer); first president W.C. Bonnerjee (Umesh Chandra Banerjee); first session Bombay. Muslim League 1906; Hindu Mahasabha 1916; Swaraj Party 1922 (C.R. Das and Motilal Nehru, later joined Congress); Communist Party of India 1924 (first leftist party, based on Karl Marx; the fifth party); Congress Socialist Party formed inside Congress in 1938. First general election 1952: over 50 parties, only 14 national. Later: Swatantra Party, Bharatiya Kranti Dal, Jana Sangh, CPI(M), Janata Dal, Bharatiya Lok Dal, BJP. National parties named in the book: Congress, BJP, CPI, CPI(M), Trinamool Congress, Aam Aadmi Party.

REGIONAL PARTIES: the first was DMK (Dravida Munnetra Kazhagam), 1960s. The 1980s are called the golden decade of regional parties. After the fourth general election (1967) regionalism grew. Causes: unfair policy of all-India parties, fear of minorities and language groups, centre's tendency to hold power and resources, lack of equal treatment of states, weak state leaders of national parties. Examples: DMK and AIADMK (Tamil Nadu), Akali Dal (Punjab), Telugu Desam (Andhra Pradesh), National Conference (J&K), Asom Gana Parishad (Assam), Mizo National Front (Mizoram), Shiv Sena (Maharashtra), Naga People's Convention (Nagaland), Jharkhand Mukti Morcha (Jharkhand). Contribution: ended single-party dominance; improved Centre-State relations and ideas of federalism; raised grass-roots participation; made national parties more careful.

OPPOSITION: Strong opposition is vital for democracy; best examples are USA and England. Until the fourth general election India had no recognised opposition. Duties: protect public interest and the constitution, watch the government, criticise policies in parliament, voice grievances, form public opinion, be ready as an alternative government, prevent dictatorial rule.

COALITION GOVERNMENT: formed when no party wins a majority and parties join. First at the Centre: 1977 under Morarji Desai (Janata Party); fell in 1979, then Charan Singh led another coalition in October 1979. From 1989 to 2014 coalitions ruled the Centre (United Front, UPA = United Progressive Alliance, NDA = National Democratic Alliance). In 2014 BJP won a majority alone; Narendra Modi took oath on 26 May 2014 and the UPA government of Manmohan Singh ended. Causes: growing number of parties, decline of single dominant party, high election cost, regional representation. Demerits: unstable, weak, difficulty making long-term laws, partners' ambitions, risk to national interest, high expenses. Merits: suits the times, less chance of a dictator, regional representation, national unity, less waste of public money on elections.`,
      sections: [
        { title: "অতি চমু উত্তৰৰ প্ৰশ্ন", questions: [
          { id: 'ss9c10-a1', no: 1, label: '1.', text: "একদলীয় শাসন ব্যৱস্থা থকা এখন দেশৰ নাম লিখা।" },
          { id: 'ss9c10-a2', no: 2, label: '2.', text: "আমেৰিকা যুক্তৰাষ্ট্ৰত থকা দলীয় ব্যৱস্থাটো কি?" },
          { id: 'ss9c10-a3', no: 3, label: '3.', text: "ৰাজনৈতিক দলৰ দুটা বৈশিষ্ট্য লিখা।" },
          { id: 'ss9c10-a4', no: 4, label: '4.', text: "ৰাজনৈতিক দলৰ এটা প্ৰধান কাৰ্য উল্লেখ কৰা।" },
          { id: 'ss9c10-a5', no: 5, label: '5.', text: "অসমৰ এটা আঞ্চলিক দলৰ নাম লিখা।" },
          { id: 'ss9c10-a6', no: 6, label: '6.', text: "ঝাৰখণ্ডৰ মুখ্য আঞ্চলিক দলটো কি?" },
          { id: 'ss9c10-a7', no: 7, label: '7.', text: "ইউ পি এ (UPA)ৰ সম্পূৰ্ণ অৰ্থ লিখা?" },
          { id: 'ss9c10-a8', no: 8, label: '8.', text: "ভাৰতবৰ্ষৰ প্ৰথম ৰাজনৈতিক দল কোনটো?" },
          { id: 'ss9c10-a9', no: 9, label: '9.', text: "কাৰ নেতৃত্বত 'দি ইণ্ডিয়ান এছ'চিয়েচন' গঠন হৈছিল?" },
          { id: 'ss9c10-a10', no: 10, label: '10.', text: "ভাৰতৰ জাতীয় কংগ্ৰেছৰ প্ৰথম সভাপতি কোন আছিল?" }
        ] },
        { title: "চমু উত্তৰৰ প্ৰশ্ন", questions: [
          { id: 'ss9c10-b1', no: 1, label: '1.', text: "ভাৰতবৰ্ষৰ দলীয় ব্যৱস্থাটোৰ প্ৰধান বৈশিষ্ট্য কি?" },
          { id: 'ss9c10-b2', no: 2, label: '2.', text: "গণতান্ত্ৰিক ৰাষ্ট্ৰৰ বাবে কি দলীয় ব্যৱস্থা বিশেষভাৱে উপযোগী?" },
          { id: 'ss9c10-b3', no: 3, label: '3.', text: "ৰাজনৈতিক দলৰ প্ৰধান বৈশিষ্ট্য চাৰিটা উল্লেখ কৰা।" },
          { id: 'ss9c10-b4', no: 4, label: '4.', text: "পাঁচটা আঞ্চলিক ৰাজনৈতিক দলৰ নাম লিখা।" },
          { id: 'ss9c10-b5', no: 5, label: '5.', text: "মৰ্চা চৰকাৰ বুলিলে কি বুজা?" }
        ] },
        { title: "দীঘল উত্তৰৰ প্ৰশ্ন", questions: [
          { id: 'ss9c10-c1', no: 1, label: '1.', text: "সংযুক্ত চৰকাৰ বুলিলে কি বুজা? সংযুক্ত চৰকাৰ কি পৰিস্থিতিত গঠিত হয়?" },
          { id: 'ss9c10-c2', no: 2, label: '2.', text: "সংযুক্ত অথবা মৰ্চা চৰকাৰৰ দুটা গুণ আৰু দুটা দোষ আলোচনা কৰা।" },
          { id: 'ss9c10-c3', no: 3, label: '3.', text: "গণতন্ত্ৰত বিৰোধী ৰাজনৈতিক দলৰ ভূমিকা আলোচনা কৰা।" },
          { id: 'ss9c10-c4', no: 4, label: '4.', text: "আঞ্চলিক ৰাজনৈতিক দল জন্মৰ মূল কাৰণ কেইটা আলোচনা কৰা।" },
          { id: 'ss9c10-c5', no: 5, label: '5.', text: "গণতান্ত্ৰিক ৰাষ্ট্ৰত ৰাজনৈতিক দল প্ৰয়োজনীয়তা সম্পৰ্কে লিখা।" },
          { id: 'ss9c10-c6', no: 6, label: '6.', text: "ৰাজনৈতিক দলৰ বৈশিষ্ট্য আৰু কাৰ্যাৱলী উল্লেখ কৰা।" },
          { id: 'ss9c10-c7', no: 7, label: '7.', text: "সংযুক্ত চৰকাৰৰ ব্যৱস্থাটোৱে বৰ্তমান সময়ত বিশেষ গুৰুত্ব লাভ কৰাৰ কাৰণ কেইটা আলোচনা কৰা।" }
        ] }
      ]
    },
    {
      no: 11, title: "চৰকাৰৰ প্ৰকাৰ বা শ্ৰেণীবিভাগ", kind: "ৰাজনীতি বিজ্ঞান আৰু অৰ্থনীতি (Political Science and Economics)",
      words: [
        ['চৰকাৰ', 'government'],
        ['শ্ৰেণীবিভাগ', 'classification'],
        ['ৰাজতন্ত্ৰ', 'monarchy'],
        ['অভিজাততন্ত্ৰ', 'aristocracy'],
        ['স্বৈৰতন্ত্ৰ', 'tyranny'],
        ['আড্যৱস্ততন্ত্ৰ', 'oligarchy'],
        ['গণতন্ত্ৰ', 'democracy'],
        ['একনায়কত্ববাদ', 'dictatorship'],
        ['সংসদীয়', 'parliamentary'],
        ['ৰাষ্ট্ৰপতীয়', 'presidential'],
        ['এককেন্দ্ৰীয়', 'unitary'],
        ['যুক্তৰাষ্ট্ৰীয়', 'federal'],
        ['কাৰ্যপালিকা', 'executive'],
        ['বিধানমণ্ডল', 'legislature'],
        ['ন্যায়পালিকা', 'judiciary'],
        ['ক্ষমতাৰ পৃথকীকৰণ', 'separation of powers'],
        ['মন্ত্ৰীপৰিষদ', 'council of ministers'],
        ['প্ৰধানমন্ত্ৰী', 'prime minister'],
        ['ৰাষ্ট্ৰপতি', 'president'],
        ['সংবিধান', 'constitution'],
        ['সামূহিক দায়বদ্ধতা', 'collective responsibility'],
        ['অনাস্থা প্ৰস্তাৱ', 'no-confidence motion'],
        ['মহাভিযোগ', 'impeachment'],
        ['নাগৰিকত্ব', 'citizenship'],
        ['আঞ্চলিকতাবাদ', 'regionalism']
      ],
      context: `Chapter 11: types of government (Class 9 Political Science, chapter 2). Notes in our own words from textbook pages 13-23. ${RULE}

CLASSIFICATION: Plato first classified governments; Aristotle then classified by number of rulers and aim. Rule of one for public good: monarchy; for self: tyranny. Rule of a few for good: aristocracy; for self: oligarchy. Rule of many for good: polity; for self: democracy (Aristotle did not think democracy a good form). Today monarchy and aristocracy have faded; Britain, Nepal, Bhutan have a king or queen without real power (limited monarchy). Modern writer Lipson divides governments into dictatorship and democracy. Democracy is rule by the people for the people; the ancient Greek city states had direct democracy; modern democracy is indirect (through representatives). Modern democracy is split into limited monarchy and republic; each can be unitary or federal; and each of these can be parliamentary or presidential. Four popular democratic types: unitary, federal, parliamentary, presidential.

PARLIAMENTARY (Britain is home, also called Westminster or best minister model; India, Britain, Canada). Features: (1) two heads: the real executive is the council of ministers led by the prime minister, the nominal executive is the head of state (king, queen or president); (2) executive members are also members of the legislature; (3) close link between the legislature and the executive; (4) ministers are answerable to the legislature, which can force them to resign by a no-confidence motion; (5) collective responsibility. Merits: cooperation of executive and legislature, responsible government, no arbitrary rule, public opinion respected, flexible (easy to change). Demerits: coalition governments are unstable when no majority; ministers depend on advisers (bureaucrats); no strict separation of powers so risk of dictatorship; party politics gets too much weight; voters cannot act until next election.

PRESIDENTIAL (USA, White House): (1) head of state and head of government are one person, the president; (2) separation of powers: executive not responsible to the legislature, and the members of one are not members of the other; (3) fixed term for the president, removable only by impeachment; (4) the legislature also has a fixed term and the president cannot dissolve it; (5) the cabinet is only an advisory body, secretaries are not bound; (6) rigid constitution. Merits: stable, checks and balances, good in an emergency, executive is strong, president is free of party majority pressure. Demerits: president can become autocratic since the legislature cannot control him, no cooperation between organs, rigid constitution hard to amend, conflict if different parties hold the two branches, personal loyalty over merit.

UNITARY (Britain, France, Japan, Italy, Nepal): all power with the central government; local bodies exist but are not constitutional and depend on the centre. Features: strong centre, written or unwritten constitution (Britain's is unwritten, Nepal's written), single citizenship, weak judiciary (parliament's laws cannot be struck down), flexible constitution. Merits: uniform administration, simple, centre responsible, cheaper, quick action in emergency, easy amendment, less conflict. Demerits: unsuitable for big states, little public participation, overload at the centre and neglect of regions, bureaucratic, risk of despotism.

FEDERAL (USA is the homeland of federation; also Switzerland, Australia, Africa, India): features: division of power between centre and states, separation of powers, written rigid constitution, two sets of governments each with its own constitution, dual citizenship (in the textbook's description of a federation), independent judiciary as guardian of the constitution. India, however, has single citizenship. Merits: each state has self-rule, suits a large diverse country, local problems solved locally, less danger of revolt, democratic. Demerits: conflict of centre and states, hard to balance powers, rigid constitution, regionalism, costly.`,
      sections: [
        { title: "অতি চমু উত্তৰৰ প্ৰশ্ন", questions: [
          { id: 'ss9c11-a1', no: 1, label: '1.', text: "চৰকাৰৰ শ্ৰেণীবিভাজন কৰা প্ৰথমগৰাকী ৰাজনৈতিক দাৰ্শনিক কোন?" },
          { id: 'ss9c11-a2', no: 2, label: '2.', text: "বৰ্তমান বিশ্বৰ আটাইতকৈ জনপ্ৰিয় চৰকাৰ কোনবিধ?" },
          { id: 'ss9c11-a3', no: 3, label: '3.', text: "সংসদীয় পদ্ধতিৰ চৰকাৰ থকা ৰাষ্ট্ৰ এখনৰ নাম লিখা।" },
          { id: 'ss9c11-a4', no: 4, label: '4.', text: "সংসদীয় পদ্ধতিৰ চৰকাৰৰ চৰকাৰপ্ৰধান আৰু ৰাষ্ট্ৰপ্ৰধান কোন?" },
          { id: 'ss9c11-a5', no: 5, label: '5.', text: "ক্ষমতাৰ পৃথকীকৰণ নীতি কেনে প্ৰকাৰৰ চৰকাৰত থাকে?" },
          { id: 'ss9c11-a6', no: 6, label: '6.', text: "ৰাষ্ট্ৰপতীয় চৰকাৰ থকা এখন ৰাষ্ট্ৰৰ নাম লিখা।" },
          { id: 'ss9c11-a7', no: 7, label: '7.', text: "এককেন্দ্ৰীয় চৰকাৰ থকা ৰাষ্ট্ৰ এখনৰ নাম লিখা।" },
          { id: 'ss9c11-a8', no: 8, label: '8.', text: "যুক্তৰাষ্ট্ৰীয় পদ্ধতিৰ চৰকাৰত থকা দুবিধ চৰকাৰ কি কি?" },
          { id: 'ss9c11-a9', no: 9, label: '9.', text: "ছুইজাৰলেণ্ডত কোন পদ্ধতিৰ চৰকাৰ আছে?" },
          { id: 'ss9c11-a10', no: 10, label: '10.', text: "ভাৰতবৰ্ষত দ্বৈত নাগৰিকত্ব ব্যৱস্থা আছেনে?" }
        ] },
        { title: "চমু উত্তৰৰ প্ৰশ্ন", questions: [
          { id: 'ss9c11-b1', no: 1, label: '1.', text: "বৰ্তমান সময়ত প্ৰচলিত বিশ্বৰ বিভিন্ন প্ৰকাৰৰ চৰকাৰ কি কি?" },
          { id: 'ss9c11-b2', no: 2, label: '2.', text: "সংসদীয় পদ্ধতিৰ চৰকাৰৰ দুটা বৈশিষ্ট্য লিখা।" },
          { id: 'ss9c11-b3', no: 3, label: '3.', text: "সংসদীয় পদ্ধতিৰ চৰকাৰৰ দুটা দোষ আৰু দুটা গুণ চমুকৈ লিখা।" },
          { id: 'ss9c11-b4', no: 4, label: '4.', text: "ক্ষমতাৰ পৃথকীকৰণ নীতি মানে কি?" },
          { id: 'ss9c11-b5', no: 5, label: '5.', text: "ৰাষ্ট্ৰপতীয় চৰকাৰৰ দুটা বৈশিষ্ট্য লিখা।" },
          { id: 'ss9c11-b6', no: 6, label: '6.', text: "এককেন্দ্ৰীয় চৰকাৰৰ দুটা গুণ আৰু দুটা দোষ চমুকৈ লিখা।" }
        ] },
        { title: "দীঘল উত্তৰৰ প্ৰশ্ন", questions: [
          { id: 'ss9c11-c1', no: 1, label: '1.', text: "ৰাষ্ট্ৰপতীয় চৰকাৰৰ গুণ আৰু দোষসমূহ লিখা।" },
          { id: 'ss9c11-c2', no: 2, label: '2.', text: "সংসদীয় পদ্ধতিৰ চৰকাৰৰ বৈশিষ্ট্যসমূহ লিখা।" },
          { id: 'ss9c11-c3', no: 3, label: '3.', text: "যুক্তৰাষ্ট্ৰীয় পদ্ধতিৰ চৰকাৰ বৰ্তমান কিয় জনপ্ৰিয় হৈছে, উদাহৰণসহ আলোচনা কৰা।" },
          { id: 'ss9c11-c4', no: 4, label: '4.', text: "এককেন্দ্ৰীয় চৰকাৰৰ বৈশিষ্ট্যসমূহ লিখা।" },
          { id: 'ss9c11-c5', no: 5, label: '5.', text: "এককেন্দ্ৰীয় চৰকাৰ প্ৰকৃততে গণতান্ত্ৰিকনে? সমালোচনা আগবঢ়োৱা।" }
        ] }
      ]
    },
    {
      no: 12, title: "অৰ্থনীতিৰ মৌলিক বিষয়সমূহ", kind: "ৰাজনীতি বিজ্ঞান আৰু অৰ্থনীতি (Political Science and Economics)",
      words: [
        ['অৰ্থবিজ্ঞান', 'economics'],
        ['সম্পদ', 'wealth'],
        ['কল্যাণ', 'welfare'],
        ['দুষ্প্ৰাপ্যতা', 'scarcity'],
        ['দক্ষতা', 'efficiency'],
        ['অভাৱ', 'wants'],
        ['উপযোগিতা', 'utility'],
        ['বস্তু', 'goods'],
        ['মুক্ত বস্তু', 'free goods'],
        ['আৰ্থিক বস্তু', 'economic goods'],
        ['ভোগ্য বস্তু', 'consumer goods'],
        ['মূলধন', 'capital'],
        ['উৎপাদন', 'production'],
        ['ভোগ', 'consumption'],
        ['বিতৰণ', 'distribution'],
        ['বিনিময়', 'exchange'],
        ['মুদ্ৰা', 'money'],
        ['আয়', 'income'],
        ['বজাৰ', 'market'],
        ['চাহিদা', 'demand'],
        ['যোগান', 'supply'],
        ['সঞ্চয়', 'savings'],
        ['বিনিয়োগ', 'investment'],
        ['ৰাষ্ট্ৰীয় আয়', 'national income'],
        ['জনমূৰি আয়', 'per capita income']
      ],
      context: `Chapter 12: basic ideas of economics (Class 9 Economics, chapter 1). Notes in our own words from textbook pages 26-41. ${RULE}

WORD AND NEED: Economics comes from the Greek Oikonomia: oikos = household, nomos = rule or management. Economics is a part of social science that studies the economic activity of people. We need it for good citizenship (how government collects and spends money), to understand poverty and causes of price rise, globalisation, economic development, environment economics.

DEFINITIONS: (1) Adam Smith, father of economics, book 'An Enquiry into the Nature and Causes of the Wealth of Nations', 1776: economics is the science of wealth (wealth-based definition). Critics Carlyle and Ruskin called it the 'gospel of the mammon' and said it would become a 'dismal science'. (2) Alfred Marshall (Cambridge), book 'Principles of Economics', 1890: welfare-based; economics studies mankind in the ordinary business of life, the part of individual and social action linked to getting and using material requisites of well-being. It improves on Smith, but it counts only material welfare and ignores services such as a teacher's or doctor's, and goods like liquor that do not give welfare. (3) Lionel Robbins, book 'An Essay on the Nature and Significance of Economic Science', 1932: scarcity-based; economics studies human behaviour as a relation between ends (unlimited wants) and scarce means which have alternative uses. Three ideas: human wants are unlimited; the means to satisfy them are limited; scarce means have alternative uses. This causes the problem of choice. Some critics say the definition ignores growth. The book treats the scarcity definition as the most acceptable. (4) Samuelson and Nordhaus: adds efficiency to scarcity; economics is the study of how society can use scarce resources efficiently.

SCOPE (ten topics): consumption, production (land, labour, capital, organisation), distribution, exchange (internal and international trade; example the Jonbeel mela of Morigaon, a barter fair since the 15th century where Karbi, Khasi, Tiwa and Jaintia hill people trade with the plains people), money, income, public finance (government income, spending and debt), welfare economics (A.C. Pigou, Pareto, Hicks, Amartya Sen; Sen: born 3 November 1933, Nobel 1998, Bharat Ratna 1999), economics of environment, efficiency. New topics: globalisation, sustainable development.

BASIC IDEAS: Goods: things and services that satisfy wants; material (furniture, food) and non-material (services of teacher, doctor). Free goods: gifts of nature (sunlight, air, rainwater). Economic goods have a price because supply is limited. Economic goods are consumer goods (satisfy wants directly; finished goods) or producer or capital goods (used in production; intermediate goods). Utility: the power of a good to satisfy a want. Wealth needs four things: utility, scarcity, transferability, externality (outside existence). Wants: desire for goods with utility. Welfare: economic (measured by money) and non-economic (moral and social, such as a parent's care). Price: value of a good in money. Demand: desire backed by buying power (a beggar's wish for a car is not demand). Supply: the part of output offered for sale; Food Corporation of India (FCI) stores and supplies foodgrain. Market: in economics a system in which buyers and sellers deal in a good at one price at a given time, not only a place (Guwahati Fancy Bazar, online and stock markets). Capital: produced means of production (a tractor, loom, sewing machine). Savings: income minus consumption spending; income = consumption + savings. Investment: using capital in production; capital is a stock idea, investment a flow. National income: money value of all goods and services produced in a country in a financial year. India (2013 figures in the book): about 1.2 billion people, world's second largest population and largest democracy, seventh largest by area; GDP US$1.877 trillion; per capita GDP US$1,498.87. 1 billion = 100 crore. Per capita income = national income / total population.

MICRO AND MACRO: micro from Greek mikros = small, macro from makros = large. Micro studies one consumer, firm, market or saver (individual). Macro studies the whole economy: population, employment, industrialisation, agriculture (aggregate).`,
      sections: [
        { title: "অতি চমু উত্তৰৰ প্ৰশ্ন", questions: [
          { id: 'ss9c12-a1', no: 1, label: '1.', text: "অৰ্থনীতি শব্দটো কোনটো ভাষাৰ শব্দৰ পৰা অনা হৈছে?" },
          { id: 'ss9c12-a2', no: 2, label: '2.', text: "অৰ্থনীতি শব্দটো কোনটো শব্দৰ পৰা লোৱা হৈছে?" },
          { id: 'ss9c12-a3', no: 3, label: '3.', text: "অৰ্থবিজ্ঞানৰ পিতৃস্বৰূপ কোন?" },
          { id: 'ss9c12-a4', no: 4, label: '4.', text: "অৰ্থবিজ্ঞানৰ সম্পদ ভিত্তিক সংজ্ঞাটো কোনে আগবঢ়াইছিল?" },
          { id: 'ss9c12-a5', no: 5, label: '5.', text: "অৰ্থবিজ্ঞানৰ কল্যাণ ভিত্তিক সংজ্ঞাটো কোনে আগবঢ়াইছিল?" },
          { id: 'ss9c12-a6', no: 6, label: '6.', text: "অৰ্থবিজ্ঞানৰ দুষ্প্ৰাপ্যতাৰ সংজ্ঞাটো কোনে আগবঢ়াইছিল?" },
          { id: 'ss9c12-a7', no: 7, label: '7.', text: "এডাম স্মিথে কোনখন গ্ৰন্থত আৰু কেতিয়া অৰ্থনীতিৰ সংজ্ঞা আগবঢ়াইছিল?" },
          { id: 'ss9c12-a8', no: 8, label: '8.', text: "আলফ্ৰেড মাৰ্ছেলে কোনখন গ্ৰন্থত আৰু কেতিয়া অৰ্থনীতিৰ সংজ্ঞা আগবঢ়াইছিল?" },
          { id: 'ss9c12-a9', no: 9, label: '9.', text: "লায়'নেল ৰবিন্সে কোনখন গ্ৰন্থত আৰু কেতিয়া অৰ্থনীতিৰ সংজ্ঞা আগবঢ়াইছিল?" },
          { id: 'ss9c12-a10', no: 10, label: '10.', text: "এডাম স্মিথৰ সংজ্ঞাটোক যক্ষৰ বাণী বুলি কোনে কৈছিল?" },
          { id: 'ss9c12-a11', no: 11, label: '11.', text: "দক্ষতাৰ ওপৰত গুৰুত্ব দি কোনে অৰ্থনীতিৰ সংজ্ঞা আগবঢ়াইছে?" },
          { id: 'ss9c12-a12', no: 12, label: '12.', text: "কোনো বস্তুৰ মানুহৰ অভাৱ পূৰণ কৰিব পৰা ক্ষমতাক কি বুলি কোৱা হয়?" },
          { id: 'ss9c12-a13', no: 13, label: '13.', text: "উৎপাদনৰ উৎপাদিত আহিলাক কি বুলি কোৱা হয়?" },
          { id: 'ss9c12-a14', no: 14, label: '14.', text: "'Micro' আৰু 'Macro' শব্দ দুটা কোন দুটা শব্দৰ পৰা লোৱা হৈছে?" }
        ] },
        { title: "চমু উত্তৰৰ প্ৰশ্ন", questions: [
          { id: 'ss9c12-b1', no: 1, label: '1.', text: "এডাম স্মিথৰ অৰ্থবিজ্ঞানৰ সংজ্ঞাটো লিখা।" },
          { id: 'ss9c12-b2', no: 2, label: '2.', text: "মাৰ্ছেলৰ অৰ্থবিজ্ঞানৰ সংজ্ঞাটো লিখা।" },
          { id: 'ss9c12-b3', no: 3, label: '3.', text: "ৰবিন্সৰ অৰ্থবিজ্ঞানৰ সংজ্ঞাটো লিখা।" },
          { id: 'ss9c12-b4', no: 4, label: '4.', text: "ছেমুৱেলছন আৰু নৰ্দহাছৰ অৰ্থবিজ্ঞানৰ সংজ্ঞাটো লিখা।" },
          { id: 'ss9c12-b5', no: 5, label: '5.', text: "ৰবিন্সৰ অৰ্থবিজ্ঞানৰ সংজ্ঞাটোৰ মৌলিক ধাৰণা কেইটা কি কি?" },
          { id: 'ss9c12-b6', no: 6, label: '6.', text: "ব্যষ্টিবাদী অৰ্থবিজ্ঞান কাক বোলে?" },
          { id: 'ss9c12-b7', no: 7, label: '7.', text: "সমষ্টিবাদী অৰ্থবিজ্ঞান কাক বোলে?" },
          { id: 'ss9c12-b8', no: 8, label: '8.', text: "আৰ্থিক বস্তু আৰু অনাৰ্থিক বস্তুৰ পাৰ্থক্য লিখা।" },
          { id: 'ss9c12-b9', no: 9, label: '9.', text: "ৰাষ্ট্ৰীয় আয় কাক বোলে?" },
          { id: 'ss9c12-b10', no: 10, label: '10.', text: "জনমূৰি আয়ৰ সূত্ৰটো লিখা।" }
        ] },
        { title: "দীঘল উত্তৰৰ প্ৰশ্ন", questions: [
          { id: 'ss9c12-c1', no: 1, label: '1.', text: "অৰ্থবিজ্ঞান অধ্যয়নৰ প্ৰয়োজনীয়তা উদাহৰণ সহ ব্যাখ্যা কৰা।" },
          { id: 'ss9c12-c2', no: 2, label: '2.', text: "অৰ্থবিজ্ঞানৰ কোনটো সংজ্ঞা আটাইতকৈ বেছি গ্ৰহণযোগ্য আৰু কিয়? ব্যাখ্যা কৰা।" },
          { id: 'ss9c12-c3', no: 3, label: '3.', text: "অৰ্থবিজ্ঞানৰ পৰিসৰ সম্পৰ্কে লিখা।" }
        ] }
      ]
    },
    {
      no: 13, title: "মূল অৰ্থনৈতিক সমস্যাসমূহ", kind: "ৰাজনীতি বিজ্ঞান আৰু অৰ্থনীতি (Political Science and Economics)",
      words: [
        ['দৰিদ্ৰতা', 'poverty'],
        ['দৰিদ্ৰতাৰ সীমাৰেখা', 'poverty line'],
        ['অসমতা', 'inequality'],
        ['কেলৰি', 'calorie'],
        ['জনসংখ্যা', 'population'],
        ['জনবিস্ফোৰণ', 'population explosion'],
        ['ঘনত্ব', 'density'],
        ['লিংগ অনুপাত', 'sex ratio'],
        ['নিবনুৱা', 'unemployed'],
        ['ঋতুজ নিবনুৱা', 'seasonal unemployment'],
        ['ছদ্মবেশী নিবনুৱা', 'disguised unemployment'],
        ['শিক্ষিত নিবনুৱা', 'educated unemployment'],
        ['সংগঠিত খণ্ড', 'organised sector'],
        ['কৰ্মসংস্থাপন', 'employment'],
        ['মুদ্ৰাস্ফীতি', 'inflation'],
        ['চাহিদাজনিত', 'demand-pull'],
        ['ব্যয়জনিত', 'cost-push'],
        ['বেংকৰ হাৰ', 'bank rate'],
        ['মৌদ্ৰিক নীতি', 'monetary policy'],
        ['বাজকোষীয় নীতি', 'fiscal policy'],
        ['বহনক্ষম উন্নয়ন', 'sustainable development'],
        ['সেউজ অৰ্থনীতি', 'green economy'],
        ['গোলকীয় উষ্ণতা', 'global warming'],
        ['পৰিবেশ', 'environment'],
        ['উৎপাদন', 'production']
      ],
      context: `Chapter 13: main economic problems (Class 9 Economics, chapter 2). Notes in our own words from textbook pages 42-55. ${RULE}

POVERTY: a condition in which a person cannot meet basic needs (food, clothing, shelter, education, health). Unequal sharing of wealth and income creates economic inequality; the poor get trapped in the vicious circle of poverty. Poverty line: a minimum level that divides people into poor and non-poor. In India it is calorie-based: a person who cannot get 2,400 calories a day in rural areas or 2,100 calories in urban areas is poor (villagers need more calories because of heavier physical work). The money needed for these calories was Rs 328 rural and Rs 454 urban per person per month in 2000-01. Data come from the National Sample Survey Office (NSSO). Two expert groups: the Tendulkar committee (2009-10) found 33.8 per cent rural, 20.9 per cent urban and 29.8 per cent of all Indians below the line. The Rangarajan committee report (2014) found for 2011-12: 30.9 per cent rural, 26.4 per cent urban, 29.5 per cent in total. Assam: Tendulkar 34.4 per cent (rural 36.4, urban 21.8); Rangarajan 40.9 per cent (rural 42.0, urban 34.2). Poverty may be relative or absolute (extreme). Causes: historical (British drain of wealth; Dadabhai Naoroji's 'Poverty and Un-British Rule in India'), economic (no land ownership, little non-farm work, seasonal unemployment, unskilled labour, low farm output, low wages; in cities migration, shortage of houses, pollution, slums) and social (caste and class exclusion), plus fast population growth.

POPULATION (2011 census): India 121 crore, world's second most populous country after China; 2.4 per cent of world area but 17.5 per cent of world people. Largest state Uttar Pradesh (19.9 crore); smallest Lakshadweep (64,429). India density 382 per sq km (highest West Bengal 1,029; lowest Arunachal 17). Decadal growth 2001-2011: 17.64 per cent. Sex ratio 940 (highest Kerala 1,084, lowest Haryana 877). Assam: about 3.12 crore people; density 397 (highest Kamrup Metropolitan 2,010, second Dhubri 1,171; lowest Dima Hasao 44); decadal growth 15.36 per cent (highest Dhubri 24.4, lowest Kokrajhar 5.19); sex ratio 954 (highest Morigaon 974, lowest Kamrup Metropolitan 922); most populous district Nagaon 28.26 lakh, then Dhubri 19.48 lakh, least Dima Hasao 2,13,529. Causes of growth: high birth rate, illiteracy, poverty, social ignorance, lack of population education; illegal migration from Bangladesh and Nepal adds to Assam's problem.

UNEMPLOYMENT: a person able and willing to work at the going wage but with no job. Rural types: seasonal (farmers idle part of the year) and disguised (more workers than needed, e.g. five where two can do the job, so three are surplus). Urban: industrial and educated unemployment. Organised sector: 10 or more workers, social security (insurance, provident fund); unorganised: fewer than 10 workers, no security; over 90 per cent of women workers are in the unorganised sector. Worker-population ratio = (total workers / total population) x 100. NSSO measures by usual status, current weekly status and current daily status (68th round, 2011-12). Assam's unemployment rate is higher than India's. Causes: rapid population growth, jobless (job-less) growth, slow farm growth, slow industrialisation, faulty education that does not give job skills.

INFLATION: a rise in prices and fall in the value of money; too much money chasing too few goods (Coulborn). Causes: demand-pull (demand rises faster than supply) and cost-push (rise in wages, profits and taxes on goods). Open inflation: prices rise freely; suppressed inflation: government controls (ration, price fixing) keep prices down. Hurts fixed-income earners most; reduces savings and exports. Control: monetary policy (raise the bank rate, the rate at which the central bank lends to commercial banks), fiscal policy (cut government spending, raise taxes, borrow from public), non-monetary (raise output).

SUSTAINABLE DEVELOPMENT: development that meets present needs without harming future generations' ability to meet theirs; defined in 1987 by the Brundtland Commission (World Commission on Environment and Development). Global warming and loss of biodiversity are the dangers. Green economy: an economy that aims at removing environmental risks and ecological scarcities to reach sustainable development. Motto: think globally, act locally.`,
      sections: [
        { title: "অতি চমু/চমু উত্তৰৰ প্ৰশ্ন", questions: [
          { id: 'ss9c13-a1', no: 1, label: '1.', text: "সংজ্ঞা লিখা—", parts: ["(ক) দৰিদ্ৰতা", "(খ) নিবনুৱা", "(গ) জনসংখ্যাৰ ঘনত্ব", "(ঘ) লিংগ অনুপাত", "(ঙ) চৰম দৰিদ্ৰতা", "(চ) আপেক্ষিক দৰিদ্ৰতা", "(ছ) বহনক্ষম উন্নয়ন", "(জ) সেউজ অৰ্থনীতি"] },
          { id: 'ss9c13-a2', no: 2, label: '2.', text: "দৰিদ্ৰতাৰ সীমাৰেখা কি? গাঁও অঞ্চল আৰু চহৰ অঞ্চলৰ দৰিদ্ৰতাৰ সীমাৰেখা কি?" },
          { id: 'ss9c13-a3', no: 3, label: '3.', text: "২০১১ চনৰ লোকপিয়লমতে ভাৰতবৰ্ষ আৰু অসমৰ জনসংখ্যা কিমান?" },
          { id: 'ss9c13-a4', no: 4, label: '4.', text: "বিশ্বৰ মাটিকালিৰ কিমান শতাংশ ভাৰতত আছে?" },
          { id: 'ss9c13-a5', no: 5, label: '5.', text: "ভাৰতৰ সৰ্বাধিক লিংগ অনুপাত থকা ৰাজ্যখন কোনখন আৰু কিমান?" },
          { id: 'ss9c13-a6', no: 6, label: '6.', text: "অসমৰ জনসংখ্যাৰ ঘনত্ব কিমান?" },
          { id: 'ss9c13-a7', no: 7, label: '7.', text: "ছদ্মবেশী নিবনুৱা কাক কয়?" },
          { id: 'ss9c13-a8', no: 8, label: '8.', text: "মুদ্ৰাস্ফীতি কি?" },
          { id: 'ss9c13-a9', no: 9, label: '9.', text: "মুদ্ৰাস্ফীতিৰ কাৰণবোৰ কি কি?" },
          { id: 'ss9c13-a10', no: 10, label: '10.', text: "দমিত মুদ্ৰাস্ফীতি কাক বোলে?" },
          { id: 'ss9c13-a11', no: 11, label: '11.', text: "অবিধিগত খণ্ডত শ্ৰমিকৰ সংখ্যা কিমান থাকে?" },
          { id: 'ss9c13-a12', no: 12, label: '12.', text: "কৰ্মী জনসংখ্যা = (মুঠ কৰ্মী সংখ্যা / ______) × ১০০ সম্পূৰ্ণ কৰা।" },
          { id: 'ss9c13-a13', no: 13, label: '13.', text: "বহনক্ষম উন্নয়নৰ সংজ্ঞাটো কোনখন আয়োগে কেতিয়া আগবঢ়াইছিল?" },
          { id: 'ss9c13-a14', no: 14, label: '14.', text: "পৰিবেশ চিন্তাবিদসকলে মানুহৰ চিন্তা আৰু কৰ্ম-মূলমন্ত্ৰ কি হোৱাটো বিচাৰে?" }
        ] },
        { title: "দীঘল উত্তৰৰ প্ৰশ্ন", questions: [
          { id: 'ss9c13-c1', no: 1, label: '1.', text: "ভাৰতবৰ্ষত জনসংখ্যা বৃদ্ধি সমস্যাৰ মূল কাৰণবোৰ আলোচনা কৰা।" },
          { id: 'ss9c13-c2', no: 2, label: '2.', text: "দৰিদ্ৰতা কাক কয়? দৰিদ্ৰতাৰ সীমাৰেখাই কিদৰে দৰিদ্ৰতা নিৰূপণ কৰে ব্যাখ্যা কৰা।" },
          { id: 'ss9c13-c3', no: 3, label: '3.', text: "মুদ্ৰাস্ফীতি কাক বোলে? মুদ্ৰাস্ফীতি নিয়ন্ত্ৰণৰ মূল পদ্ধতিসমূহ আলোচনা কৰা।" },
          { id: 'ss9c13-c4', no: 4, label: '4.', text: "নিবনুৱা সমস্যা কাক বোলে? ইয়াৰ প্ৰকাৰ কি কি? এই সমস্যাৰ মূল কাৰণসমূহ উল্লেখ কৰা।" },
          { id: 'ss9c13-c5', no: 5, label: '5.', text: "চমুটোকা লিখা :", parts: ["(ক) ঋতুজ নিবনুৱা", "(খ) চাহিদাজনিত আৰু ব্যয়জনিত মুদ্ৰাস্ফীতি", "(গ) বহনক্ষম উন্নয়ন", "(ঘ) সেউজ অৰ্থনীতি", "(ঙ) মুক্ত আৰু দমিত মুদ্ৰাস্ফীতি"] }
        ] }
      ]
    },
  ]
};
