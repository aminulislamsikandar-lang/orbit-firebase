// SEBA Class 9 Social Science (English medium): History 1-5, Geography 6-9, Political Science and Economics 10-13.
// All 13 chapters have content.
// Exercises for chapters 6-13 were copied from the English textbooks (Geography Part II, Political Science and Economics Part III); History chapters 1-5: exercises copied from the English textbook (History Part I); their hidden notes were adapted from the Assamese edition (social9as.js) and spot-checked against the English chapter text.
// Chapter 12 = Economics Chapter 1 (Basic Concepts) including its section 1.6 on challenges of the Indian economy (two exercises). Chapter 13 = Economics Chapter 2 (Financial Literacy: Money, then Financial Literacy, two exercises; the new-syllabus chapter, different from the Assamese edition ch 13).
// Question ids start with ss9en<chapter>- so they never clash with other courses. `context` is hidden from students and only sent to the AI; it holds notes in our own words.

module.exports = {
  id: "c9-social",
  subject: "Social Science",
  class: 9,
  medium: "English",
  chapters: [
    {
      no: 1, title: "Advent of the Europeans into India", kind: "History",
      context: `Chapter 1: the coming of Europeans to India and British rule up to the Indian Councils Act 1861, local self-government and the civil service. Class 9 History, notes in our own words from the textbook. Write every answer in simple English, exam-friendly: 1 mark = one full sentence, 3 to 5 marks = a short paragraph or 4 to 6 points, long answers = intro, main points, short ending. Use only the facts listed here and facts you are sure of. If you are not sure of a name, number or year, say so and ask the student to check the textbook.

Sea route: after Constantinople fell to the Turks (1453) the old land route was blocked. Portuguese sailor Bartolomeu Dias reached the Cape of Good Hope in 1487; Vasco da Gama followed and landed at Calicut (south India) in 1498, opening a sea route between Europe and India.
English: Francis Drake sailed round the world (1580); Ralph Fitch travelled in India and Burma (1582); John Mildenhall was the first Englishman to enter India with a permit from Queen Elizabeth (1599). The English East India Company was formed in London in 1600; Elizabeth allowed it 15 years of trade from the Cape of Good Hope to the Strait of Magellan. Captain Hawkins reached Surat in 1608 and met Emperor Jahangir at Agra in April 1609, the English first step; Sir Thomas Roe (sent by James I in 1615) won leave for a factory at Surat. In 1715 John Surman's mission cured Farrukhsiyar through Dr Hamilton and got three farmans giving free trade across India.
Trade centres: Machilipatnam (1611, with the Sultan of Golconda's leave); Armagaon, then Madras (1639, Fort St George, from the king of Chandragiri); Bombay (Charles II got it as dowry in 1661 on marrying the Portuguese princess Catherine, then gave it to the Company); Calcutta (1690, Job Charnock bought zamindari rights over Kalighat, Sutanuti, Govindapur from the Nawab of Bengal for a yearly sum; Fort William named for King William III; the English book prints William II). Company's aim: first trade, later rule; it used the rivalry and weakness of Indian rulers.
Robert Clive: won Plassey (1757) over Siraj-ud-daulah, laying the base of the British empire; second governorship 1765-67; Treaty of Allahabad 1765 with Shah Alam II gave the Diwani of Bengal, Bihar, Orissa; dual government in Bengal. Warren Hastings (1774-85) made the Company the only power. Regulating Act 1773; Pitt's India Act 1784 (Board of Control and Court of Directors); Charter Acts 1833, 1853 strengthened central rule. Dalhousie 1848-56. Two phases of British rule: (1) Mughal decline to 1857, Company rule; (2) 1858-1947, Crown rule.
Mutiny: Lord Canning became Governor General 1856. On 29 March 1857 sepoy Mangal Pandey of the 34th Native Infantry at Barrackpore shot at a British officer. Causes: political, economic, social; in 1835 the Mughal emperor's name was removed from Company coins; Persian replaced by English; Dalhousie's harsh rule angered all. Results: (a) constitutional: Government of India Act, 2 Aug 1858: Crown took over from the Company; Board of Control and Court of Directors ended; a Secretary of State for India with a 15-member council (8 named by the Crown, 7 chosen by the Directors); Governor General became Viceroy; Company army came under the Crown; salaries paid from Indian revenue. Queen Victoria's Proclamation read by Canning at Allahabad on 1 Nov 1858: religious tolerance, equal treatment, no more annexation, goodwill to princes. (b) social: feudal conservatism weakened, modern western education grew, feeling of 'we are Indians' began; the British answered with 'divide and rule'.
Canning's reforms: income tax first tried (James Wilson), 10% import duty; Bengal Rent Act 1859 gave ryots rights; Wood's Despatch (education department in each province); mixed army with more Europeans.
Indian Councils Act 1861: Central council: Viceroy could nominate 6 to 12 additional members, at least half non-official; first Indians (Raja Dinkar Rao of Gwalior, Maharaja of Patiala, Raja Deonarayan Singh); Viceroy could make ordinances and Secretary of State approval was needed; a five-member executive council with portfolios (start of cabinet system). Provincial: Bombay and Madras got back lawmaking powers; Bengal council 1862, Punjab 1898. Good: first Indian representation, start of legislatures, decentralisation. Faults: members nominated princes and landlords, not true representatives; councils only advised; Governor General's veto.
Local self-government: Lord Mayo's financial decentralisation resolution, 14 Dec 1870; Lord Ripon (1880-84) laid its base: 1882 resolution set up local boards in each subdivision (Assam too), mostly elected members and a non-official chairman; municipalities with about 75% elected; British government did not fully support it.
Civil service: 1793 covenanted service for Britons only (Cornwallis thought Indians unfit); Charter Act 1833 opened posts in principle; Deputy Magistrate 1833, Deputy Collector 1843; 1853 competitive exam, held in London only; max age 22 (1865), cut to 21 (1866); Satyendranath Tagore first Indian ICS (1864); 1871 Surendranath Banerjee, R C Dutt, Bihari Lal Gupta; 1872 Sripad Babaji Thakur and Anandaram Barua (first Assamese). Lytton cut age to 19, Surendranath protested, age restored to 22. Aitchison Commission 1886 (three divisions: Imperial, Provincial, Subordinate); Montagu-Chelmsford report (one-third posts to Indians); Lee Commission 1923 (50% Indians in 15 years); Act of 1935 public service commissions. After independence: all-India competitive exam, UPSC and State Public Service Commissions.

Answer keys A1 Vasco da Gama; 1498; Calicut. A2 Francis Drake. A3 John Mildenhall, 1599. A4 1600, London. A5 trade; and later political power. A6 Surat. A7 Calcutta trading centre named for William III. A8 up to 1857 and 1858-1947. A9 British Parliament, 1858, Crown rule. A10 1861; to give educated Indians a share in administration.`,
      sections: [
        { title: "Very short/ short answer questions:", questions: [
          {"id":"ss9en1-a1","no":1,"label":"1.","text":"Who was the first Portuguese sailor to discover the sea route between India and the west? When and where in India did he arrive for the first time?"},
          {"id":"ss9en1-a2","no":2,"label":"2.","text":"Who was the English sailor able to move round the earth through the sea route?"},
          {"id":"ss9en1-a3","no":3,"label":"3.","text":"Who was the English sailor who entered India for the first time with a petition letter and when?"},
          {"id":"ss9en1-a4","no":4,"label":"4.","text":"When and where did the East India Company initially establish?"},
          {"id":"ss9en1-a5","no":5,"label":"5.","text":"Write two objectives of the East India Company to permanently rule in India?"},
          {"id":"ss9en1-a6","no":6,"label":"6.","text":"When and where in India was the first trade centre of the English established?"},
          {"id":"ss9en1-a7","no":7,"label":"7.","text":"What is 'Fort William'?"},
          {"id":"ss9en1-a8","no":8,"label":"8.","text":"Which were the two main divisions of the British administrative period of dependent India?"},
          {"id":"ss9en1-a9","no":9,"label":"9.","text":"Who, when and with what objective was the 'Govt. of India Act' enacted?"},
          {"id":"ss9en1-a10","no":10,"label":"10.","text":"When and with what objective was the 'Indian Councils Act' enacted?"}
        ] },
        { title: "Short / long answer :", questions: [
          {"id":"ss9en1-b1","no":1,"label":"1.","text":"What were the efforts made by the British to establish trade relation with India? Analyse the steps by which they succeeded."},
          {"id":"ss9en1-b2","no":2,"label":"2.","text":"How did the East India Company establish three trade centres at three important places in India?"},
          {"id":"ss9en1-b3","no":3,"label":"3.","text":"Who was the most remarkable person of the East India Company to pave the way for the establishment of British imperialism in India? Write with four arguments about his strategies to lay the foundation stone of the British Empire?"},
          {"id":"ss9en1-b4","no":4,"label":"4.","text":"Write the causes for the outbreak of the Sepoy Mutiny."},
          {"id":"ss9en1-b5","no":5,"label":"5.","text":"Mention four important results of the Sepoy Mutiny."},
          {"id":"ss9en1-b6","no":6,"label":"6.","text":"Mention four administrative changes brought through the 'Govt. of India Act'."},
          {"id":"ss9en1-b7","no":7,"label":"7.","text":"Write about two main reforms of Lord Canning."},
          {"id":"ss9en1-b8","no":8,"label":"8.","text":"Write two merits and two demerits of the 'Indian Councils Act'."},
          {"id":"ss9en1-b9","no":9,"label":"9.","text":"Discuss the changes occurred through the local self-government during the British period."},
          {"id":"ss9en1-b10","no":10,"label":"10.","text":"How were the Indians included in the civil services? Discuss the growth of these services."},
          {"id":"ss9en1-b11","no":11,"label":"11.","text":"Mention three differences of the civil services of British occupied India and independent India."}
        ] }
      ]
    },
    {
      no: 2, title: "Rise of Indian Nationalism", kind: "History",
      context: `Chapter 2: the rise of Indian nationalism. Class 9 History, notes in our own words from the textbook. Write every answer in simple English, exam-friendly: 1 mark = one full sentence, 3 to 5 marks = a short paragraph or 4 to 6 points, long answers = intro, main points, short ending. Use only the facts listed here and facts you are sure of. If you are not sure of a name, number or year, say so and ask the student to check the textbook.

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
        { title: "Short answer questions:", questions: [
          {"id":"ss9en2-a1","no":1,"label":"1.","text":"What was the main factor responsible for the growth of Indian Nationalism?"},
          {"id":"ss9en2-a2","no":2,"label":"2.","text":"Who was the writer of Anandamath?"},
          {"id":"ss9en2-a3","no":3,"label":"3.","text":"Who composed the song 'Sare Jahan Se Achha'?"},
          {"id":"ss9en2-a4","no":4,"label":"4.","text":"When and where was the first railway line in India constructed?"},
          {"id":"ss9en2-a5","no":5,"label":"5.","text":"When and where was the first telegraph line in India constructed?"},
          {"id":"ss9en2-a6","no":6,"label":"6.","text":"When and where was the first Printing Press established in India?"},
          {"id":"ss9en2-a7","no":7,"label":"7.","text":"When was the Calcutta Presidency College established? By what name was it known earlier?"},
          {"id":"ss9en2-a8","no":8,"label":"8.","text":"Mention two important social reforms of Lord William Bentinck."},
          {"id":"ss9en2-a9","no":9,"label":"9.","text":"Name the first newspaper published in India."}
        ] },
        { title: "Long answer questions:", questions: [
          {"id":"ss9en2-b1","no":1,"label":"1.","text":"Write briefly how the Revolt of 1857 led to the growth of Indian nationalism?"},
          {"id":"ss9en2-b2","no":2,"label":"2.","text":"Write the main objectives of 'Wood's Despatch'?"},
          {"id":"ss9en2-b3","no":3,"label":"3.","text":"Write about six important reasons for the growth of Indian nationalism."},
          {"id":"ss9en2-b4","no":4,"label":"4.","text":"Write at least four effects of the introduction of western education in India."},
          {"id":"ss9en2-b5","no":5,"label":"5.","text":"Discuss the impact of western education towards the growth of Indian nationalism."},
          {"id":"ss9en2-b6","no":6,"label":"6.","text":"How did the development of transport and communication lead to the growth of nationalism in India?"},
          {"id":"ss9en2-b7","no":7,"label":"7.","text":"Discuss the contribution of Raja Ram Mohun Roy in the growth of Indian nationalism?"},
          {"id":"ss9en2-b8","no":8,"label":"8.","text":"Discuss the contribution of Dayanand Saraswati in the growth of Indian nationalism?"},
          {"id":"ss9en2-b9","no":9,"label":"9.","text":"Discuss the contribution of Keshav Chandra Sen in the growth of Indian nationalism?"},
          {"id":"ss9en2-b10","no":10,"label":"10.","text":"Discuss the contribution of Ramkrishna Paramhamsa in the growth of Indian nationalism?"},
          {"id":"ss9en2-b11","no":11,"label":"11.","text":"Discuss the contribution of Anne Besant in the growth of Indian nationalism?"},
          {"id":"ss9en2-b12","no":12,"label":"12.","text":"What is Aligarh Movement? To what extent did it infuse modern outlook and thinking among the Indian Muslims?"},
          {"id":"ss9en2-b13","no":13,"label":"13.","text":"How did the printing press in India lead to the growth of Indian nationalism? Discuss."},
          {"id":"ss9en2-b14","no":14,"label":"14.","text":"Discuss briefly the factors that led to the birth of Indian National Congress."},
          {"id":"ss9en2-b15","no":15,"label":"15.","text":"Give a brief account of the working of the Indian National Congress during the early years of its formation."}
        ] }
      ]
    },
    {
      no: 3, title: "The Moamoria Rebellion", kind: "History",
      context: `Chapter 3: the Moamoria rebellion. Class 9 History, notes in our own words from the textbook. Write every answer in simple English, exam-friendly: 1 mark = one full sentence, 3 to 5 marks = a short paragraph or 4 to 6 points, long answers = intro, main points, short ending. Use only the facts listed here and facts you are sure of. If you are not sure of a name, number or year, say so and ask the student to check the textbook.

Who: Moamorias were mostly followers of the Mayamara satra, a Vaishnav satra of the Kal Samhati (the four samhatis: Brahma, Purusha, Kal, Nika), founded after Sankardev; chiefly Moran people, but Kachari, Chutia, Ahom and Kaivarta joined too. Its satradhikars were of the Sudra community, so it grew popular and its mahantas powerful. The name is thought to come from 'Mayamara'. Revolt began late in 1769 under Swargadeo Lakshmi Singha and lasted about 35 years (1769-1805), ending under Kamaleswar Singha. It was mainly a revolt of common people (farmers and artisans) against the Ahom crown.
Causes. Religious: Ahom kings (Swargadeos, Hindu by then) favoured Brahmin satras and Shaktism. Pratap Singha (1603-1641 in the book) had two Moamoria disciples put before wild beasts; in Chukampha Bhagarja's time Mayamara satradhikar Nityananda was killed; Gadadhar Singha had Baikunthadev killed; Rudra Singha insulted Chaturbhuj Dev in the royal court; Siva Singha's queen Phuleswari (Barraja) forced the Moamoria mahanta to take the blood-mark of Shakti worship. Gadadhar Singha was hard on satras, Rudra Singha reversed it, welcomed back satradhikars, sheltered with Auniati satradhikar Keshavdev, and favoured Brahmin satras; Krishnaram Bhattacharya came from Nabadwip and was settled by Siva Singha at Nilachal (Parbatiya Gosain). This divided Brahmin and Sudra satras. Economic and social: most disciples were low-class artisans (potters, smiths, leatherworkers, miners) forced into paik service; a got of paiks had 4 men, one serving the king in turn, but under Rajeswar Singha the got was cut to 3, so each paik served 4 months a year; paiks were Kari (labour) and Chamua (paid cash in place of labour); Chamua grew in number, Kari fell, burden grew. Political: weak kings, rivalry among ministers. Immediate: Kirtichandra Barbarua (a disciple of Dihing satra) insulted Mayamara mahanta; Moran leaders Nahar Khora Saikia and Bagh Neog brought an elephant as tribute and were humiliated by Kirtichandra; the mahanta then permitted the revolt.
Course. First revolt (1769): about 7000 men; Bargharia party killed; 2000 soldiers sent failed; 14000 sent under Hurnath failed; rebels seized Rangpur, captured Lakshmi Singha (kept at Jaydaul); Ramakanta (Ramananda), son of Nahar Khora, made king, Bagh Moran as Barbarua; ruled about 5 months, then quarrels; Ahom supporters with Manipuri princess Kuranganayani killed Bagh and restored Lakshmi Singha. Second revolt: after his death, in Gaurinath Singha's time, rebels reached the capital but Ghanashyam Buragohain drove them out; many killed; many fled to Kachar and Jaintia. Third revolt (1786): Moamorias beat the Ahom army, Gaurinath left Rangpur for Guwahati (19 Jan 1788); Bharat Singha made king; Purnananda Buragohain (son of Ghanashyam) held the rest and moved the capital to Jorhat. Other risings: Raja Krishnanarayan of Darrang, Haradutta Chowdhury of Kamrup with Barkandaz, Sarbananda of Bengmara struck coins in his own name.
English help: Gaurinath asked the British; Captain Thomas Welsh came in Nov 1792 (first English arrival in Assam, by Gaurinath's invitation) and stayed till May 1794. Guwahati retaken; Bairagi Barua (Kaivarta) defeated; Daranga raja and Haradutta put down. Commercial treaty of 8 Feb 1793: 10% duty on goods from British territory to Assam and on Assam goods to British lands; no duty on rice and paddy; customs posts at Guwahati and Kandahar; no other European merchants without leave. Welsh forced rebels out of Rangpur; Gaurinath entered the capital on 21 March 1794; Bharat Singha fled and died. Sir John Shore's non-intervention policy recalled Welsh; he left Goalpara 3 July 1794. Gaurinath died 1795; Purnananda made Kamaleswar Singha (1795-1810) king. Fourth revolt: Fopai (Dafla), Jabar; Bharat Singha with Singphos and Khamtis (1801); 1805 rising of Vijay Barmuragohain near Cachar helped at first by Cachar king Krishnachandra. Purnananda's diplomacy: in 1805 he made a treaty with Sarbananda, set up the Matak kingdom between the Brahmaputra and the Dihing (centre Bengmara, now Tinsukia), made Sarbananda Barsenapati; tribute of elephant tusks and Muga cloth.
Results. Political: 3 decades of civil war; Ahom monarchy and state broken; Matak state; opened way for British to enter Assam. Economic and social: much loss of life, famine, people fled to hills, trade fell; Moamoria satras destroyed; Brahminism versus Mahapurushiya quarrels. No central Moamoria government arose, faith in rule fell, and the British later took over.
Welsh's report: written for Governor General; describes king-making, Kirtichandra, paik system and rivalry of ministers; Assam-Bengal trade (about 90,000 rupees duty yearly, 26,000 reached the treasury), salt about 120,000 maunds from Bengal, local salt poor; Guwahati had about 113 cannon.

Answer keys: A1 a Vaishnav satra of Kal Samhati (Sudra satradhikars). A2 a Vaishnav monastery. A3 a sect or sub-order of the satras (Brahma, Purusha, Kal, Nika). A4 Lakshmi Singha. A5 Kamaleswar Singha. A6 Suhungmung (Dihingia Raja). A7 Nityananda Dev. A8 Chaturbhuj Dev. A9 Chhamdeu. A10 Jayadhwaj Singha: Auniati satradhikar (Niranjan Dev). A11 Rudra Singha: Auniati satradhikar Keshavdev. A12 Shakta Brahmin who came from Nabadwip. A13 Siva Singha. A14 Moamoria chieftain. A15 Ramakanta (Ramananda). A16 Nov 1792 to May 1794. A17 Sadiya and Naga hills. A18 salt was costly and of poor quality.`,
      sections: [
        { title: "Very short answer questions :", questions: [
          {"id":"ss9en3-a1","no":1,"label":"1.","text":"What is Mayamara?"},
          {"id":"ss9en3-a2","no":2,"label":"2.","text":"What is Sattra?"},
          {"id":"ss9en3-a3","no":3,"label":"3.","text":"What is Songhoti?"},
          {"id":"ss9en3-a4","no":4,"label":"4.","text":"During the reign of which Ahom King did the Moamoriya Rebellion begin?"},
          {"id":"ss9en3-a5","no":5,"label":"5.","text":"During the reign of which Ahom King did the Moamoriya Rebellion conclude?"},
          {"id":"ss9en3-a6","no":6,"label":"6.","text":"Which Ahom King is said to have adopted the title of Swargadeo/Swarganarayan?"},
          {"id":"ss9en3-a7","no":7,"label":"7.","text":"During the reign of Surampha Bhagaraja which Sattradhikar was murdered?"},
          {"id":"ss9en3-a8","no":8,"label":"8.","text":"Which Satradhikar was humiliated in the royal court of Rudra Singha?"},
          {"id":"ss9en3-a9","no":9,"label":"9.","text":"Who was the chief deity of the Ahoms?"},
          {"id":"ss9en3-a10","no":10,"label":"10.","text":"Which Satradhikar did Jaydhwaj Singha accept as his religious preceptor?"},
          {"id":"ss9en3-a11","no":11,"label":"11.","text":"Which Satradhikar did Rudra Singha accept as his religious preceptor?"},
          {"id":"ss9en3-a12","no":12,"label":"12.","text":"Who was Krishnaram Bhattacharya?"},
          {"id":"ss9en3-a13","no":13,"label":"13.","text":"During which Ahom King's reign did Shaktism become very strong?"},
          {"id":"ss9en3-a14","no":14,"label":"14.","text":"Who was Gagini?"},
          {"id":"ss9en3-a15","no":15,"label":"15.","text":"Whom did the Moamoriyas first establish as King?"},
          {"id":"ss9en3-a16","no":16,"label":"16.","text":"How long did Captain Welsh stay in Assam?"},
          {"id":"ss9en3-a17","no":17,"label":"17.","text":"Where was salt produced in Assam?"},
          {"id":"ss9en3-a18","no":18,"label":"18.","text":"Why were the common people of Assam unable to use salt?"}
        ] },
        { title: "Short/Long question", questions: [
          {"id":"ss9en3-b1","no":1,"label":"1.","text":"Who were the Moamoriyas? Can this rebellion be called a mass uprising?"},
          {"id":"ss9en3-b2","no":2,"label":"2.","text":"Analyse the political causes of the Moamoriya Rebellion."},
          {"id":"ss9en3-b3","no":3,"label":"3.","text":"Do you think the change in the religious policy of the Ahoms was a cause of the Moamoriya Rebellion? Discuss."},
          {"id":"ss9en3-b4","no":4,"label":"4.","text":"How far was the paik system responsible for the Moamoriya Rebellion? Give your own opinion."},
          {"id":"ss9en3-b5","no":5,"label":"5.","text":"Discuss the results of the Moamoriya Rebellion."},
          {"id":"ss9en3-b6","no":6,"label":"6.","text":"Do you think the Moamoriya Rebellion was successful or unsuccessful? Give logic for your answer."},
          {"id":"ss9en3-b7","no":7,"label":"7.","text":"Under what circumstances did Captain Welsh come to Assam? Why did he leave his expedition incomplete and go back?"},
          {"id":"ss9en3-b8","no":8,"label":"8.","text":"Describe the role played by Captain Welsh in suppressing the Moamoriya Rebellion. How far was he successful?"},
          {"id":"ss9en3-b9","no":9,"label":"9.","text":"Discuss the Captain Welsh's Account of Assam."}
        ] },
        { title: "Short Notes :", questions: [
          {"id":"ss9en3-c1","no":1,"label":"1.","text":"Kirtichandra Barua"},
          {"id":"ss9en3-c2","no":2,"label":"2.","text":"Mayamara Sattra"},
          {"id":"ss9en3-c3","no":3,"label":"3.","text":"Purnananda Burhagohain"},
          {"id":"ss9en3-c4","no":4,"label":"4.","text":"Kanri paik and Chamua paik"},
          {"id":"ss9en3-c5","no":5,"label":"5.","text":"Trade treaty between Welsh and Gaurinath Singha"},
          {"id":"ss9en3-c6","no":6,"label":"6.","text":"Bar Raja Phuleswari"},
          {"id":"ss9en3-c7","no":7,"label":"7.","text":"Parbatiya Gasain"},
          {"id":"ss9en3-c8","no":8,"label":"8.","text":"Sarbananda"},
          {"id":"ss9en3-c9","no":9,"label":"9.","text":"Bharat Singha"},
          {"id":"ss9en3-c10","no":10,"label":"10.","text":"Rangpur city"}
        ] }
      ]
    },
    {
      no: 4, title: "Burmese Invasions of Assam", kind: "History",
      context: `Chapter 4: the Burmese invasions of Assam, Class 9 History. Notes in our own words from the textbook. Write every answer in simple English, exam-friendly: 1 mark = one full sentence, 3 to 5 marks = a short paragraph or 4 to 6 points, long answers = intro, main points, short ending. Use only the facts listed here and facts you are sure of. If you are not sure of a name, number or year, say so and ask the student to check the textbook.

Burmese kings: Bodawpaya, then his grandson Bagyidaw.
Background: after Gaurinath Singha (1780-1795) Kamaleswar Singha became king; Purnananda Buragohain, the prime minister, held all real power and kings were puppets. After Kamaleswar died (1810) he made the boy Chandrakanta Singha king. He was autocratic and proud, so people disliked him; plots and revolts followed (the Panimua rebellion, put down harshly). Grown up, Chandrakanta and his friend Satram plotted to kill him; it leaked, Satram was exiled to Namrup and killed there. Administration and economy weakened.
Badan Chandra Barphukan (governor at Guwahati): suspected in the Dandua rebellion of Haradatta and Birdatta (put down by Kaliabhomora Phukan, titled Pratapballabh). Badan oppressed Guwahati and plundered temples (Kamakhya, Hajo), disobeyed the order to stop the opium trade, so Purnananda decided to remove him. Badan fled to Bengal, met David Scott, went to Calcutta and asked the British for help; the Governor General refused to meddle. Badan then met the Burmese envoy and went to Amarapura to King Bodawpaya, who agreed.
Causes of the invasion: (1) Purnananda's autocracy and the plots against him; (2) Badan's quarrel with him and his request; (3) Burmese expansion westwards (Arakan taken 1784, raids on Manipur and Cachar) and a wish to use Assam as a base against the British; (4) the enmity with the British since Arakan refugees fled to British land; (5) the Burmese king's Assamese queen Bangili Aideu was Badan's paternal aunt.
1817: Badan came with 8000 Burmese soldiers and about 8000 more from tributary kings on the way (16,000 in all). Purnananda sent Daman Gogoi and Hao Barua; the Ahoms lost at the battle of Ghiladhari and Purnananda died on hearing it. His son Ruchinath became Buragohain, lost again and fled to Guwahati. Burmese took Jorhat; Badan became Barphukan, called Mantri Barphukan (prime minister); Chandrakanta stayed king in name. Two Burmese scribes noted the expedition: Baisali Hukong and Baisali Mung-dun-chun-khām. The Burmese went back; textbook view: they came only to protect Badan and Chandrakanta from Purnananda, with no order to annex Assam, so 1817 is not truly an invasion.
1819: Badan was killed in August 1818 (plot of Chandrakanta's mother Rajmao Numali through subedar Rupsing). Ruchinath, with Brajanath Singha and his son Purandar Singha, took Jorhat; Luku Dekaphukan, sent by Chandrakanta, was killed. Bagyidaw's general Alumingi came, beat the Ahoms at Phulpanichiga near Jaji and restored Chandrakanta; Purandar and Ruchinath fled to British Bengal and begged for help in vain.
1821: Chandrakanta planned a fort at Jaipur against the Burmese (Patal Barbarua in charge). Angry Bagyidaw sent Mingimaha Tilowa; Patal was killed, Chandrakanta fled to Guwahati and then to British land. The Burmese made Yogeswar Singha king (puppet; real power with Burmese generals; died late 1826). Chandrakanta and Purandar hired soldiers in Bengal and fought: lost at Mahgarh (called the last battle to regain independence) and again at Hadirachoki. 1821-1825 is called Manar Din: plunder, killing and torture, famine; people fled to hills and nearby kingdoms; disguised bandits added to the misery.
Results: (1) end of six hundred years of Ahom rule; (2) Swargadeos became Burmese puppets; (3) army and political order destroyed; (4) economy and society ruined, population fell, villages empty; (5) British interference: first Anglo-Burmese War 1824-26; Assam passed to the British.
First Anglo-Burmese War: Burmese raids on British border, Burmese took Manipur and entered Cachar (1819); Cachar king Govindachandra took British protection. Lord Amherst declared war on 5 March 1824; British columns: Brahmaputra, Sylhet-Manipur-Jaintia, and by sea to Rangoon (Archibald Campbell). Guwahati fell 28 March 1824; Jorhat taken 17 January 1825.
Treaty of Yandabo, 24 Feb 1826, East India Company and Burmese king: Burma pays one crore rupees; Arakan and Tenasserim to British; Burma keeps out of Assam, Cachar, Jaintia; Burma accepts Gambhir Singh of Manipur; a British Resident at Ava. Importance: Burmese rule ended, East India Company took over Assam, start of British rule in Assam; no Assamese ruler signed it.

Answer keys: A1 Arakan (1784). A2 from the Burmese conquest of Arakan, when refugees fled to British land. A3 Govindachandra. A4 battle of Ghiladhari. A5 a note by a Burmese scribe on the 1817 expedition. A6 the second scribe's note. A7 Purnananda Buragohain. A8 8000. A9 8000 more from tributary kings. A10 Mantri Barphukan. A11 1817, 1819, 1821. A12 1818. B1 1817. B2 Jagannath Dhekial Phukan (check the book if options differ). B3 1818. B4 Chandrakanta Singha. B5 1826.`,
      sections: [
        { title: "Short answer questions:", questions: [
          {"id":"ss9en4-a1","no":1,"label":"1.","text":"Which country was won by the Burmese in 1784 during the regime of the Burmese king Bodawpaya?"},
          {"id":"ss9en4-a2","no":2,"label":"2.","text":"From when did the enmity between the Burmese and the British began?"},
          {"id":"ss9en4-a3","no":3,"label":"3.","text":"Name the king of Cachar who fled to Srihatta, unable to tolerate the Burmese oppression?"},
          {"id":"ss9en4-a4","no":4,"label":"4.","text":"Purnananda Buragohain died after hearing the news of the defeat of the Ahoms in which battle?"},
          {"id":"ss9en4-a5","no":5,"label":"5.","text":"What is 'Baishali Hukong'?"},
          {"id":"ss9en4-a6","no":6,"label":"6.","text":"What is 'Baishali Mung-dun-Sun Kham'?"},
          {"id":"ss9en4-a7","no":7,"label":"7.","text":"Who was the Prime Minister of Assam when the Burmese army came with Badanchandra?"},
          {"id":"ss9en4-a8","no":8,"label":"8.","text":"What was the strength of the Burmese army which came to Assam with Badanchandra?"},
          {"id":"ss9en4-a9","no":9,"label":"9.","text":"How many additional soldiers did Badanchandra collect on his arrival in Assam?"},
          {"id":"ss9en4-a10","no":10,"label":"10.","text":"What was the title given by Chandrakanta Singha to Badanchandra on his appointment as the Prime Minister?"},
          {"id":"ss9en4-a11","no":11,"label":"11.","text":"Mention the years in which the Burmese invasions took place?"},
          {"id":"ss9en4-a12","no":12,"label":"12.","text":"When was Badanchandra killed or assassinated?"}
        ] },
        { title: "Choose the correct answer :", questions: [
          {"id":"ss9en4-b1","no":1,"label":"1.","text":"In 1816/ 1817/ 1819 the Burmese interfered in the internal politics of Assam."},
          {"id":"ss9en4-b2","no":2,"label":"2.","text":"Jagannath Dhekial Phukan/ Badanchandra Barphukan/ Chandrakanta Buragohain was the brother of Ruchinath Buragohain."},
          {"id":"ss9en4-b3","no":3,"label":"3.","text":"The murder Badanchandra took place in August, 1816/ 1817/ 1818."},
          {"id":"ss9en4-b4","no":4,"label":"4.","text":"Numali Rajmao was the mother of Chandrakanta Singha/ Purnananda Buragohain/ Brajanath Gohain."},
          {"id":"ss9en4-b5","no":5,"label":"5.","text":"Yandaboo treaty was concluded on 24 February 1818/ 1826/ 1828."}
        ] },
        { title: "Long answer questions:", questions: [
          {"id":"ss9en4-c1","no":1,"label":"1.","text":"Write in brief about the expansion of the Burmese empire in Manipur and Arakan."},
          {"id":"ss9en4-c2","no":2,"label":"2.","text":"Discuss how the despotism of Purnananda Buragohain gave birth to political conspiracies?"},
          {"id":"ss9en4-c3","no":3,"label":"3.","text":"What was the ultimate result of the political conspiracies hatched against Purnanada Buragohain?"},
          {"id":"ss9en4-c4","no":4,"label":"4.","text":"Why did the Burmese invade Assam under the leadership of Badanchandra Phukan? Give reasons."},
          {"id":"ss9en4-c5","no":5,"label":"5.","text":"Discuss in brief about the Burmese interference in Assam under the leadership of Badanchandra Barphukan."},
          {"id":"ss9en4-c6","no":6,"label":"6.","text":"Discuss the causes of the Burmese invasion of Assam."},
          {"id":"ss9en4-c7","no":7,"label":"7.","text":"What were the results of the Burmese invasion of Assam?"},
          {"id":"ss9en4-c8","no":8,"label":"8.","text":"Which rebellion is known as the 'Panimua rebellion'?"},
          {"id":"ss9en4-c9","no":9,"label":"9.","text":"Mention two results of the military intervention of the Burmese in Assam in 1817."},
          {"id":"ss9en4-c10","no":10,"label":"10.","text":"When did the first Anglo-Burmese war take place? Where was this war fought?"},
          {"id":"ss9en4-c11","no":11,"label":"11.","text":"Mention the main provisions of the Yandaboo treaty."},
          {"id":"ss9en4-c12","no":12,"label":"12.","text":"Write about the importance of the treaty of Yandaboo."}
        ] },
        { title: "Short Notes :", questions: [
          {"id":"ss9en4-d1","no":1,"label":"1.","text":"Bodawpaya"},
          {"id":"ss9en4-d2","no":2,"label":"2.","text":"Gambhir Singh"},
          {"id":"ss9en4-d3","no":3,"label":"3.","text":"Gobind Chandra"},
          {"id":"ss9en4-d4","no":4,"label":"4.","text":"Daman Gogoi"},
          {"id":"ss9en4-d5","no":5,"label":"5.","text":"Hau Bora"},
          {"id":"ss9en4-d6","no":6,"label":"6.","text":"Battle of Ghiladhari"},
          {"id":"ss9en4-d7","no":7,"label":"7.","text":"Brajanath Singha"},
          {"id":"ss9en4-d8","no":8,"label":"8.","text":"Purandhar Singha"},
          {"id":"ss9en4-d9","no":9,"label":"9.","text":"Ala Mingi"},
          {"id":"ss9en4-d10","no":10,"label":"10.","text":"Treaty of Yandaboo"}
        ] }
      ]
    },
    {
      no: 5, title: "Beginning of British Administration in Assam", kind: "History",
      context: `Chapter 5: the beginning of British administration in Assam (Class 9 History). Notes in our own words from the textbook. Write every answer in simple English, exam-friendly: 1 mark = one full sentence, 3 to 5 marks = a short paragraph or 4 to 6 points, long answers = intro, main points, short ending. Use only the facts listed here and facts you are sure of. If you are not sure of a name, number or year, say so and ask the student to check the textbook.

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
        { title: "Choose the correct answer :", questions: [
          {"id":"ss9en5-a1","no":1,"label":"1.","text":"The Jaintia king Rajendra Singh/ Govinda Chandra/ Tirot Singh was deported to Sylhet by the British."},
          {"id":"ss9en5-a2","no":2,"label":"2.","text":"The Last Ahom king was Chandra Kanta Sinha/ Kamaleswar Sinha/ Purandar Sinha/ Jogeswar Sinha."},
          {"id":"ss9en5-a3","no":3,"label":"3.","text":"Tirot Singh was a patriot of Khasi/ Manipuri/ Jaintia."}
        ] },
        { title: "Short answer type question :", questions: [
          {"id":"ss9en5-b1","no":1,"label":"1.","text":"To which kingdom Govinda Chandra belonged?"},
          {"id":"ss9en5-b2","no":2,"label":"2.","text":"Who was David Scott?"},
          {"id":"ss9en5-b3","no":3,"label":"3.","text":"Who was the next commissioner to David Scott?"},
          {"id":"ss9en5-b4","no":4,"label":"4.","text":"Of which kingdom Tirot Singh was the Siyem?"},
          {"id":"ss9en5-b5","no":5,"label":"5.","text":"What was the title of the Muttock king?"},
          {"id":"ss9en5-b6","no":6,"label":"6.","text":"According to the instruction of Jenkins who lost the kingdom?"},
          {"id":"ss9en5-b7","no":7,"label":"7.","text":"What were the districts that Jenkins divided into in Lower Assam?"},
          {"id":"ss9en5-b8","no":8,"label":"8.","text":"To whom British gave Rupees 50 (fifty only) as pension and occupied Cachar?"}
        ] },
        { title: "Long answer questions:", questions: [
          {"id":"ss9en5-c1","no":1,"label":"1.","text":"How was the revenue policy of David Scott? Discuss."},
          {"id":"ss9en5-c2","no":2,"label":"2.","text":"What steps were adopted in the matters of judiciary during the time of David Scott?"},
          {"id":"ss9en5-c3","no":3,"label":"3.","text":"How was the revenue administration of Robertson?"},
          {"id":"ss9en5-c4","no":4,"label":"4.","text":"What were the steps adopted by Major Jenkins regarding the welfare of Assam?"},
          {"id":"ss9en5-c5","no":5,"label":"5.","text":"How did Jenkins divided Assam into different districts?"},
          {"id":"ss9en5-c6","no":6,"label":"6.","text":"Who was Tirot Singh? Why did he rise against the British?"}
        ] },
        { title: "Short Notes :", questions: [
          {"id":"ss9en5-d1","no":1,"label":"1.","text":"Tularam Senapati"},
          {"id":"ss9en5-d2","no":2,"label":"2.","text":"Purandar Sinha"},
          {"id":"ss9en5-d3","no":3,"label":"3.","text":"Tirot Singh"},
          {"id":"ss9en5-d4","no":4,"label":"4.","text":"Gomdhar Konwar"},
          {"id":"ss9en5-d5","no":5,"label":"5.","text":"Occupation Singpho kindom by the British"},
          {"id":"ss9en5-d6","no":6,"label":"6.","text":"British occupation of Jaintia kingdom"}
        ] }
      ]
    },
    {
      no: 6, title: "Change of the Earth's Surface", kind: "Geography",
      context: `Chapter 6: changes of the earth's surface (Class 9 Geography). Notes in our own words from the textbook. Write every answer in simple English, exam-friendly: 1 mark = one full sentence, 3 to 5 marks = a short paragraph or 4 to 6 points, long answers = intro, main points, short ending. Use only the facts listed here and facts you are sure of. If you are not sure of a name, number or year, say so and ask the student to check the textbook.

Earth surface: 71 percent water (oceans), 29 percent land (continents). Land forms (plains, plateaus, mountains, deserts) and sea-floor forms change slowly with time. Two kinds of agents: exogenic/external (sun heat, wind, rain, river, glacier, sea wave; also living things) and endogenic/internal (earthquake, volcano). Internal agents work from inside the earth, can raise or sink land, and are linked to plate tectonics (moving plates of the crust cause earthquakes and volcanoes). Each external agent dominates a region: rivers where rain is heavy, wind in deserts, glaciers at the poles and high mountains, waves on coasts. Ice Age about 2 million years ago covered much land with ice.
River (1.2): a basin is the area drained by a river with its tributaries (Brahmaputra basin about 552,000 sq km). A river does erosion, transport and deposition. Erosion is strongest in the upper course (steep, fast, deep narrow V-shaped valley); in plains it is mainly bank (lateral) erosion, which causes gorakhoni (bank erosion) in Assam. Hydraulic action: moving water breaks rock and sand. A river on a plain bends: meandering course; a very sharp bend is cut off and forms a horse-shoe (oxbow) lake, e.g. Colorado river in the USA; in Assam beels like Deepor Beel (Guwahati) are similar and hold flood water.
Transport (1.2.2): a river carries load dissolved (salts), suspended (sand, silt, clay) and rolling along the bed (bed load). Deposition features: sand bars (e.g. in the Brahmaputra; Majuli is a large river island, Kalabadiya between Kamrup and Nalbari), floodplain (made from silt spread at flood time along the middle and lower course; fertile; Brahmaputra, Ganga, Indus, Mississippi, Nile, Amazon), natural levee (raised bank made of coarse material next to the channel) and delta at the mouth (shape of Greek delta; Ganga-Brahmaputra, Nile and Mississippi deltas).
Wind (1.3): works mainly in deserts where there is little plant cover. Deflation = wind lifting and removing loose dust and sand (makes dust storms and hollows that may hold temporary lakes). Deposition forms sand dunes. Abrasion = wind-blown sand wearing rocks; forms inselberg (island mountain, e.g. in the Egyptian desert) and yardang (ridges and grooves, named in Lop Nur, Tarim basin, China).
Glacier (1.4): a slow-moving mass of ice from snowfields near the poles and high mountains. Two types: continental (ice sheet, over polar regions) and mountain/valley glacier (Alps, Rockies, Himalayas). Speed usually under 1 metre a day. Valley glaciers make a U-shaped valley (deep, steep sides); when several glaciers eat into a peak it becomes a pointed glacial horn. Moraine is debris left by ice: lateral, ground, medial (two glaciers join) and terminal/end moraine. Other deposition forms: drumlin, esker, kame. Most Himalayan rivers are fed by melted snow.
Sea wave (1.5): coast = land edge by the sea; coastline = the line. Waves act with rain and wind. Erosion makes sea cliffs; deposition makes beaches (swash = wave rushing up, backwash = water flowing back; good for tourism, e.g. Marina Beach, Chennai). A tsunami is a huge wave made by an undersea earthquake (Japan 2011). Assam earthquakes: 1897 (Chandubi beel near Guwahati formed) and 1950.
Conclusion: external agents change the surface slowly; internal agents (earthquake, volcano) change it suddenly.

Answer keys (matching Q23): river = floodplain, sand bar, oxbow lake, delta, natural levee, V-valley; wind = sand dune, inselberg; glacier = lateral moraine, glacial horn, U-valley; sea wave = beach, coast.`,
      sections: [
        { title: "Give very short answer :", questions: [
          {"id":"ss9en6-a1","no":1,"label":"1.","text":"Give an outline of the distribution of continents and oceans of the world."},
          {"id":"ss9en6-a2","no":2,"label":"2.","text":"Explain why there has been change over the earth's surface."},
          {"id":"ss9en6-a3","no":3,"label":"3.","text":"What is meant by exogenic factor? Mention some exogenic factors."},
          {"id":"ss9en6-a4","no":4,"label":"4.","text":"Why are earthquakes and volcanic eruption called endogenic factors?"},
          {"id":"ss9en6-a5","no":5,"label":"5.","text":"What do you mean by a river basin? Draw a diagram of a river basin."},
          {"id":"ss9en6-a6","no":6,"label":"6.","text":"What is a tributary? Name two major tributaries of the Brahmaputra."},
          {"id":"ss9en6-a7","no":7,"label":"7.","text":"Give an outline of river erosion."},
          {"id":"ss9en6-a8","no":8,"label":"8.","text":"What do you mean by lateral erosion of a river?"},
          {"id":"ss9en6-a9","no":9,"label":"9.","text":"What is ox-bow lake? Draw diagram to show how it is formed."},
          {"id":"ss9en6-a10","no":10,"label":"10.","text":"What is floodplain? Write how it is formed."},
          {"id":"ss9en6-a11","no":11,"label":"11.","text":"Write how and where sandbars are formed in a river channel."},
          {"id":"ss9en6-a12","no":12,"label":"12.","text":"How are the deltas formed?"},
          {"id":"ss9en6-a13","no":13,"label":"13.","text":"Write why the wind action is strong in the deserts."},
          {"id":"ss9en6-a14","no":14,"label":"14.","text":"What is meant by deflation?"},
          {"id":"ss9en6-a15","no":15,"label":"15.","text":"How are the sand dunes formed?"},
          {"id":"ss9en6-a16","no":16,"label":"16.","text":"What is inselberg?"},
          {"id":"ss9en6-a17","no":17,"label":"17.","text":"Define glacier and state how it differs from a river."},
          {"id":"ss9en6-a18","no":18,"label":"18.","text":"What is moraine? Draw a diagram to show different types of moraine."},
          {"id":"ss9en6-a19","no":19,"label":"19.","text":"Write how a glacial horn is formed."},
          {"id":"ss9en6-a20","no":20,"label":"20.","text":"What is a coast?"},
          {"id":"ss9en6-a21","no":21,"label":"21.","text":"What is a beach? State its importance."},
          {"id":"ss9en6-a22","no":22,"label":"22.","text":"Write how sea-waves bring about change in the coasts."},
          {"id":"ss9en6-a23","no":23,"label":"23.","text":"Connect by arrows the factors and the features on the basis of their cause-effect relation.","parts":["River","Wind","Glacier","Sea-wave","Floodplain","Beach","Inselberg","Delta","Sand dune","Lateral moraine","Glacial horn","Sandbar","V-shaped valley","Ox-bow lake","Coast","U-shaped valley"]},
          {"id":"ss9en6-a24","no":24,"label":"24.","text":"Think and write about the probable changes of the earth's surface in future."},
          {"id":"ss9en6-a25","no":25,"label":"25.","text":"Prepare a note on the surface characteristics of your village or town. Draw a sketch of the area and try to show there the major features (river, hill, wetland, plain etc)."}
        ] }
      ]
    },
    {
      no: 7, title: "Atmosphere: Structure, Air Pressure and Wind System", kind: "Geography",
      context: `Chapter 7: atmosphere - composition, layers, air pressure, pressure belts and winds (Class 9 Geography). Notes in our own words from the textbook. Write every answer in simple English, exam-friendly: 1 mark = one full sentence, 3 to 5 marks = a short paragraph or 4 to 6 points, long answers = intro, main points, short ending. Use only the facts listed here and facts you are sure of. If you are not sure of a name, number or year, say so and ask the student to check the textbook.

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
        { title: "Give very short answer :", questions: [
          {"id":"ss9en7-a1","no":1,"label":"1.","text":"What is atmosphere? Write in brief with data about its structure."},
          {"id":"ss9en7-a2","no":2,"label":"2.","text":"What are the main layers of the atmosphere based on chemical composition of the gases? Write briefly about the characteristics of these layers."},
          {"id":"ss9en7-a3","no":3,"label":"3.","text":"Write with diagram about the layers of the atmosphere based on the variations in altitude and temperature and write the characteristics of each layer in brief."},
          {"id":"ss9en7-a4","no":4,"label":"4.","text":"Discuss with examples the factors responsible for variation in atmospheric pressure."},
          {"id":"ss9en7-a5","no":5,"label":"5.","text":"With the help of diagram discuss the characteristics of the major pressure belts of the world."},
          {"id":"ss9en7-a6","no":6,"label":"6.","text":"Write the importance of atmosphere towards creation of a favourable physical environment on the earth."},
          {"id":"ss9en7-a7","no":7,"label":"7.","text":"What is wind? Discuss the factors of origin of wind."},
          {"id":"ss9en7-a8","no":8,"label":"8.","text":"What is the most important reason for the origin of wind? Briefly discuss the factors determining velocity and direction of wind."},
          {"id":"ss9en7-a9","no":9,"label":"9.","text":"What do you mean by 'Coriolis Force'? With the help of diagram briefly describe its contribution in determining the direction of wind."},
          {"id":"ss9en7-a10","no":10,"label":"10.","text":"What is meant by 'Pressure Gradient Force'? What is its contribution in air movement."},
          {"id":"ss9en7-a11","no":11,"label":"11.","text":"Briefly discuss the contribution of the earth's gravitational force in air movement."},
          {"id":"ss9en7-a12","no":12,"label":"12.","text":"What do you mean by naming of wind? How the wind blowing over a place is named?"},
          {"id":"ss9en7-a13","no":13,"label":"13.","text":"How the velocity of wind is determined? What are the units of wind velocity?"},
          {"id":"ss9en7-a14","no":14,"label":"14.","text":"How the classification of wind is done? Briefly discuss with examples."},
          {"id":"ss9en7-a15","no":15,"label":"15.","text":"What do you mean by primary circulation of wind? Show distribution of primary circulations in a diagram. Mention its important characteristics."},
          {"id":"ss9en7-a16","no":16,"label":"16.","text":"What is secondary circulation of wind? Discuss its contribution in determining the climate of a place with examples."},
          {"id":"ss9en7-a17","no":17,"label":"17.","text":"What is local wind? Briefly discuss with examples how local wind determines the weather condition of a place."},
          {"id":"ss9en7-a18","no":18,"label":"18.","text":"What is a cyclone? What are its types? Mention briefly how it influences the climate of a place?"},
          {"id":"ss9en7-a19","no":19,"label":"19.","text":"What is an air mass? How it is classified? What is its contribution in determining the climate of a place?"},
          {"id":"ss9en7-a20","no":20,"label":"20.","text":"What do you mean by 'Front'? How it is formed? Briefly discuss the relationship between climate and front."},
          {"id":"ss9en7-a21","no":21,"label":"21.","text":"What do you mean by 'Monsoon Wind'? How it is formed? In which areas of the earth its impact is quite distinct?"},
          {"id":"ss9en7-a22","no":22,"label":"22.","text":"Write with reasons :","parts":["Why do all weather phenomena occur mainly in troposphere?","What would be the consequence of the increase in the amount of carbon dioxide?","What is the reason behind the prevalence of high pressure of dry air than moist air?","How does the ozone layer help the living-beings?","Why is the air pressure highest at the sea level?","What is the reason behind variation in vertical extent of the troposphere in the polar region and equatorial region?","Why is horizontal movement of wind parallel to the earth’s surface not felt in the equatorial low pressure belt?"]},
          {"id":"ss9en7-a23","no":23,"label":"23.","text":"Give short answer to the following questions :","parts":["What is the vertical extent of the atmosphere?","Up to what altitude from the earth’s surface does chemical composition of gases remain almost same?","What is the name of the boundary line between homosphere and heterosphere?","What is Ferrel’s Law?","What is Beaufort Scale? Write briefly about the utility of this scale with example.","Write in brief about Lapse Rate."]},
          {"id":"ss9en7-a24","no":24,"label":"24.","text":"Write short note :","parts":["Homosphere","Heterosphere","Air temperature, earth’s surface height and air pressure relationship","Polar High Pressure Belt","Wind system","Pressure Gradient","Trade wind","Horse latitude","Roaring Forties","Anticyclone","Jet Stream","Isobar","Tropical Cyclone"]},
          {"id":"ss9en7-a25","no":25,"label":"25.","text":"Write the differences :","parts":["Horizontal wind and Vertical wind","Wind and Air mass","Tropical cyclone and Extra-tropical cyclone","Sea breeze and Land breeze","Mountain wind and Valley wind","Cyclone and Anticyclone","Cold Front and Warm Front","Cold wave and Hot Wave","Troposphere and Stratosphere"]},
          {"id":"ss9en7-a26","no":26,"label":"26.","text":"Find out the correct answer :","parts":["Where is Ozone layer located? (1) Troposphere (2) Stratosphere (3) Mesosphere (4) Thermosphere","What is amount of oxygen in the atmosphere in terms of volume? (1) 20.94% (2) 29.01% (3) 32.47% (4) 78.08%","The most important reason for air movement is (1) Humidity difference (2) Pressure difference (3) Gravitational Force (4) Centrifugal Force","The instrument used for determination of wind velocity is (1) Wind vane (2) Anemometer (3) Beaufort scale (4) Hydrometer","The unit of wind velocity is (1) Knot (2) Millibar (3) Percentage (4) Degree","Monsoon wind belongs to which of the following class? (1) Local winds (2) Primary circulation (3) Secondary circulation (4) Permanent wind","The name of the cyclone formed in the coastal region of the Pacific Ocean in the east is (1) Cyclone (2) Hurricane (3) Willy-Willy (4) Typhoon"]}
        ] }
      ]
    },
    {
      no: 8, title: "Geography of India", kind: "Geography",
      context: `Chapter 8: the geography of India (Class 9 Geography). Notes in our own words from the textbook. Write every answer in simple English, exam-friendly: 1 mark = one full sentence, 3 to 5 marks = a short paragraph or 4 to 6 points, long answers = intro, main points, short ending. Use only the facts listed here and facts you are sure of. If you are not sure of a name, number or year, say so and ask the student to check the textbook.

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
        { title: "Exercise", questions: [
          {"id":"ss9en8-a1","no":1,"label":"1.","text":"Write about the geographical location of India."},
          {"id":"ss9en8-a2","no":2,"label":"2.","text":"What is the total length of Indian coastlines?"},
          {"id":"ss9en8-a3","no":3,"label":"3.","text":"What is the total length of the land boundaries of India?"},
          {"id":"ss9en8-a4","no":4,"label":"4.","text":"Write a short note on Indian landmass."},
          {"id":"ss9en8-a5","no":5,"label":"5.","text":"Write down four points of differences between the North and the South Indian rivers."},
          {"id":"ss9en8-a6","no":6,"label":"6.","text":"What are the physiographic divisions of India?"},
          {"id":"ss9en8-a7","no":7,"label":"7.","text":"What are the characteristics of the Northern Himalayan Mountain Region of India?"},
          {"id":"ss9en8-a8","no":8,"label":"8.","text":"Describe the characteristics of the North Indian Plain."},
          {"id":"ss9en8-a9","no":9,"label":"9.","text":"Describe the characteristics of the Deccan Plateau."},
          {"id":"ss9en8-a10","no":10,"label":"10.","text":"Mention the characteristics of the Coastal Region of India."},
          {"id":"ss9en8-a11","no":11,"label":"11.","text":"Write down the characteristics of the climate of India."},
          {"id":"ss9en8-a12","no":12,"label":"12.","text":"Write a note on the impact of monsoons in India."},
          {"id":"ss9en8-a13","no":13,"label":"13.","text":"Outline the pattern of rainfall distribution in India."},
          {"id":"ss9en8-a14","no":14,"label":"14.","text":"Write about the types of the vegetations of India."},
          {"id":"ss9en8-a15","no":15,"label":"15.","text":"What are the characteristics of the Evergreen vegetation of India?"},
          {"id":"ss9en8-a16","no":16,"label":"16.","text":"Write about the characteristics of the Mountain Vegetation of India."},
          {"id":"ss9en8-a17","no":17,"label":"17.","text":"What is the total population of India at present?"},
          {"id":"ss9en8-a18","no":18,"label":"18.","text":"What are the different types of migration?"},
          {"id":"ss9en8-a19","no":19,"label":"19.","text":"What are the impacts of migration on India?"},
          {"id":"ss9en8-a20","no":20,"label":"20.","text":"Write down the main features of Indian economy."},
          {"id":"ss9en8-a21","no":21,"label":"21.","text":"What are the Union Territories of India?"},
          {"id":"ss9en8-a22","no":22,"label":"22.","text":"How many states are there in India at present and name those."},
          {"id":"ss9en8-a23","no":23,"label":"23.","text":"Name the latest state formed in India. Write the area and population of it."}
        ] }
      ]
    },
    {
      no: 9, title: "Geography of Assam", kind: "Geography",
      context: `Chapter 9: geography of Assam (Class 9 Geography, chapter 4). Notes in our own words from the textbook. Write every answer in simple English, exam-friendly: 1 mark = one full sentence, 3 to 5 marks = a short paragraph or 4 to 6 points, long answers = intro, main points, short ending. Use only the facts listed here and facts you are sure of. If you are not sure of a name, number or year, say so and ask the student to check the textbook.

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

ADMINISTRATION: before 1947 Assam had 11 districts and Shillong was the capital; Nagaland 1963, Meghalaya 1970, Mizoram 1971 separated. Dispur (Guwahati) became capital in 1973. Area 78,438 sq km; population 31.20 million (2011 census). 33 districts, 7 of them new in 2015-16. BTAD (formed 2003) districts: Kokrajhar, Chirang, Baksa, Udalguri. Largest by area: Karbi Anglong (10,434 sq km). Smallest: Kamrup Metropolitan (955 sq km). Most populous: Nagaon (2.82 million). Least populous: Dima Hasao (2.14 lakh).
VERIFY: the English textbook exercise has 29 questions (Q29 has 6 short-note parts); the Assamese edition has 30.`,
      sections: [
        { title: "Exercise", questions: [
          {"id":"ss9en9-a1","no":1,"label":"1.","text":"What are the physiographic divisions of Assam?"},
          {"id":"ss9en9-a2","no":2,"label":"2.","text":"What are the physiographic regions of the Brahmaputra Valley?"},
          {"id":"ss9en9-a3","no":3,"label":"3.","text":"Write four names each of the north-bank and south-bank tributaries of the Brahmaputra river."},
          {"id":"ss9en9-a4","no":4,"label":"4.","text":"Give a brief description of the Brahmaputra plain region."},
          {"id":"ss9en9-a5","no":5,"label":"5.","text":"Give a brief description of the floodplain region of the Brahmaputra."},
          {"id":"ss9en9-a6","no":6,"label":"6.","text":"Write about the geographic location and origin of Majuli."},
          {"id":"ss9en9-a7","no":7,"label":"7.","text":"Write briefly about the boundaries and characteristics of the Barak Valley."},
          {"id":"ss9en9-a8","no":8,"label":"8.","text":"Write briefly about the boundaries and characteristics of the Karbi Plateau."},
          {"id":"ss9en9-a9","no":9,"label":"9.","text":"Write briefly the characteristics of the Barail Range and Southern Hills."},
          {"id":"ss9en9-a10","no":10,"label":"10.","text":"What is the type of Assam’s climate? Write briefly about its characteristics."},
          {"id":"ss9en9-a11","no":11,"label":"11.","text":"What is the main reason behind occurrence of rainfall in Assam during summer season?"},
          {"id":"ss9en9-a12","no":12,"label":"12.","text":"Discuss briefly about the geographical factors influencing the climate of Assam."},
          {"id":"ss9en9-a13","no":13,"label":"13.","text":"What are the main seasons of Assam? Write in brief about the seasonal variation in the distribution of temperature and rainfall in Assam."},
          {"id":"ss9en9-a14","no":14,"label":"14.","text":"Write the names of place in Assam witnessing the highest and lowest rainfall along with their amount of rainfall."},
          {"id":"ss9en9-a15","no":15,"label":"15.","text":"Why does the amount of rainfall not uniform in all places of Assam?"},
          {"id":"ss9en9-a16","no":16,"label":"16.","text":"Write in brief about the spatial distribution of rainfall in Assam."},
          {"id":"ss9en9-a17","no":17,"label":"17.","text":"Give a short account of different types of soil found in Assam."},
          {"id":"ss9en9-a18","no":18,"label":"18.","text":"What are the reasons behind soil erosion in Assam?"},
          {"id":"ss9en9-a19","no":19,"label":"19.","text":"What are the different types of forest in Assam?"},
          {"id":"ss9en9-a20","no":20,"label":"20.","text":"What is rain forest? Describe the characteristics of rain forest in Assam."},
          {"id":"ss9en9-a21","no":21,"label":"21.","text":"Write in brief about the importance and characteristics of riverine vegetation."},
          {"id":"ss9en9-a22","no":22,"label":"22.","text":"State the location and land area of Kaziranga National Park."},
          {"id":"ss9en9-a23","no":23,"label":"23.","text":"Write the names and location of the national parks of Assam."},
          {"id":"ss9en9-a24","no":24,"label":"24.","text":"Write how the wildlife sanctuaries maintain the ecological balance."},
          {"id":"ss9en9-a25","no":25,"label":"25.","text":"Write about the changes in administrative boundaries in Assam during the post-independence period."},
          {"id":"ss9en9-a26","no":26,"label":"26.","text":"Write the names of the present districts of Assam and their headquarters."},
          {"id":"ss9en9-a27","no":27,"label":"27.","text":"What is the land area of Assam? Where is the state’s capital located? Write the names of the largest and smallest districts of Assam in respect of land area."},
          {"id":"ss9en9-a28","no":28,"label":"28.","text":"What is the population of Assam according to 2011 Census? Write the names of the largest and smallest districts of Assam in terms of population size."},
          {"id":"ss9en9-a29","no":29,"label":"29.","text":"Write Short Notes :","parts":["Assam and Monsoon Climate","South-West Monsoon Wind","North-East Monsoon Wind","Summer Season of Assam","Pre-Monsoon Season of Assam","Spatial Distribution of Rainfall in Assam"]}
        ] }
      ]
    },
    {
      no: 10, title: "Political Parties in India", kind: "Political Science and Economics",
      context: `Chapter 10: political parties of India (Class 9 Political Science, chapter 1). Notes in our own words from the textbook. Write every answer in simple English, exam-friendly: 1 mark = one full sentence, 3 to 5 marks = a short paragraph or 4 to 6 points, long answers = intro, main points, short ending. Use only the facts listed here and facts you are sure of. If you are not sure of a name, number or year, say so and ask the student to check the textbook.

WHY PARTIES: democracy and parties arrived together; without parties democracy is empty. A party links the rulers and the people and watches the administration. Party systems: one-party (China and other communist states), two-party (England, USA), multi-party (India, Bangladesh, Pakistan). The book says India's multi-party system is a true democracy, and that multi-party democracies are more stable than two-party ones. Four needed features of a party: (a) organisation, (b) policy and ideals, (c) ambition to win power, (d) respect for national interest. Functions: give political education, raise political awareness, form public opinion, give the people a way to form the government; the opposition watches the government.

INDIAN PARTIES: 1876 Indian Association led by Surendranath Banerjee (a political body, not a party). First party: Indian National Congress, 1885, started by A.O. Hume (retired ICS officer); first president W.C. Bonnerjee (Umesh Chandra Banerjee); first session Bombay. Muslim League 1906; Hindu Mahasabha 1916; Swaraj Party 1922 (C.R. Das and Motilal Nehru, later joined Congress); Communist Party of India 1924 (first leftist party, based on Karl Marx; the fifth party); Congress Socialist Party formed inside Congress in 1938. First general election 1952: over 50 parties, only 14 national. Later: Swatantra Party, Bharatiya Kranti Dal, Jana Sangh, CPI(M), Janata Dal, Bharatiya Lok Dal, BJP. National parties named in the book: Congress, BJP, CPI, CPI(M), Trinamool Congress, Aam Aadmi Party.

REGIONAL PARTIES: the first was DMK (Dravida Munnetra Kazhagam), 1960s. The 1980s are called the golden decade of regional parties. After the fourth general election (1967) regionalism grew. Causes: unfair policy of all-India parties, fear of minorities and language groups, centre's tendency to hold power and resources, lack of equal treatment of states, weak state leaders of national parties. Examples: DMK and AIADMK (Tamil Nadu), Akali Dal (Punjab), Telugu Desam (Andhra Pradesh), National Conference (J&K), Asom Gana Parishad (Assam), Mizo National Front (Mizoram), Shiv Sena (Maharashtra), Naga People's Convention (Nagaland), Jharkhand Mukti Morcha (Jharkhand). Contribution: ended single-party dominance; improved Centre-State relations and ideas of federalism; raised grass-roots participation; made national parties more careful.

OPPOSITION: Strong opposition is vital for democracy; best examples are USA and England. Until the fourth general election India had no recognised opposition. Duties: protect public interest and the constitution, watch the government, criticise policies in parliament, voice grievances, form public opinion, be ready as an alternative government, prevent dictatorial rule.

COALITION GOVERNMENT: formed when no party wins a majority and parties join. First at the Centre: 1977 under Morarji Desai (Janata Party); fell in 1979, then Charan Singh led another coalition in October 1979. From 1989 to 2014 coalitions ruled the Centre (United Front, UPA = United Progressive Alliance, NDA = National Democratic Alliance). In 2014 BJP won a majority alone; Narendra Modi took oath on 26 May 2014 and the UPA government of Manmohan Singh ended. Causes: growing number of parties, decline of single dominant party, high election cost, regional representation. Demerits: unstable, weak, difficulty making long-term laws, partners' ambitions, risk to national interest, high expenses. Merits: suits the times, less chance of a dictator, regional representation, national unity, less waste of public money on elections.`,
      sections: [
        { title: "Give very short answer :", questions: [
          {"id":"ss9en10-a1","no":1,"label":"1.","text":"Give the name of a country having one party rule."},
          {"id":"ss9en10-a2","no":2,"label":"2.","text":"What is the party system that is found in the United States of America?"},
          {"id":"ss9en10-a3","no":3,"label":"3.","text":"Mention the two characteristics of political party."},
          {"id":"ss9en10-a4","no":4,"label":"4.","text":"Mention a chief function of political party."},
          {"id":"ss9en10-a5","no":5,"label":"5.","text":"Mention the name of a regional party of Assam."},
          {"id":"ss9en10-a6","no":6,"label":"6.","text":"What is the name of the chief regional party of Jharkhand?"},
          {"id":"ss9en10-a7","no":7,"label":"7.","text":"Give the full term of UPA."},
          {"id":"ss9en10-a8","no":8,"label":"8.","text":"Which is the first political party of India?"},
          {"id":"ss9en10-a9","no":9,"label":"9.","text":"Under whose leadership the Indian Association was formed?"},
          {"id":"ss9en10-a10","no":10,"label":"10.","text":"Who was the first President of the Indian National Congress?"}
        ] },
        { title: "Give short answer :", questions: [
          {"id":"ss9en10-b1","no":1,"label":"1.","text":"What is the chief characteristic of the Indian political system?"},
          {"id":"ss9en10-b2","no":2,"label":"2.","text":"Which party system is particularly useful for a democratic state?"},
          {"id":"ss9en10-b3","no":3,"label":"3.","text":"Mention four chief characteristics of political party."},
          {"id":"ss9en10-b4","no":4,"label":"4.","text":"Give the name of five regional political parties of India."},
          {"id":"ss9en10-b5","no":5,"label":"5.","text":"What is meant by the term Alliance government?"}
        ] },
        { title: "Give long answer :", questions: [
          {"id":"ss9en10-c1","no":1,"label":"1.","text":"What is meant by Alliance government?"},
          {"id":"ss9en10-c2","no":2,"label":"2.","text":"Discuss two merits and two demerits of the Coalition or the Alliance government."},
          {"id":"ss9en10-c3","no":3,"label":"3.","text":"Discuss the role of the opposition in democracy."},
          {"id":"ss9en10-c4","no":4,"label":"4.","text":"Discuss the main reasons for the birth of the regional parties."},
          {"id":"ss9en10-c5","no":5,"label":"5.","text":"Write about the necessity of political parties in a democratic state."},
          {"id":"ss9en10-c6","no":6,"label":"6.","text":"Mention the characteristics and the functions of the political party."},
          {"id":"ss9en10-c7","no":7,"label":"7.","text":"Discuss the reasons for getting special significance by the system of the Alliance government at present."}
        ] }
      ]
    },
    {
      no: 11, title: "Types or Classification of Government", kind: "Political Science and Economics",
      context: `Chapter 11: types of government (Class 9 Political Science, chapter 2). Notes in our own words from the textbook. Write every answer in simple English, exam-friendly: 1 mark = one full sentence, 3 to 5 marks = a short paragraph or 4 to 6 points, long answers = intro, main points, short ending. Use only the facts listed here and facts you are sure of. If you are not sure of a name, number or year, say so and ask the student to check the textbook.

CLASSIFICATION: Plato first classified governments; Aristotle then classified by number of rulers and aim. Rule of one for public good: monarchy; for self: tyranny. Rule of a few for good: aristocracy; for self: oligarchy. Rule of many for good: polity; for self: democracy (Aristotle did not think democracy a good form). Today monarchy and aristocracy have faded; Britain, Nepal, Bhutan have a king or queen without real power (limited monarchy). Modern writer Lipson divides governments into dictatorship and democracy. Democracy is rule by the people for the people; the ancient Greek city states had direct democracy; modern democracy is indirect (through representatives). Modern democracy is split into limited monarchy and republic; each can be unitary or federal; and each of these can be parliamentary or presidential. Four popular democratic types: unitary, federal, parliamentary, presidential.

PARLIAMENTARY (Britain is home, also called Westminster or best minister model; India, Britain, Canada). Features: (1) two heads: the real executive is the council of ministers led by the prime minister, the nominal executive is the head of state (king, queen or president); (2) executive members are also members of the legislature; (3) close link between the legislature and the executive; (4) ministers are answerable to the legislature, which can force them to resign by a no-confidence motion; (5) collective responsibility. Merits: cooperation of executive and legislature, responsible government, no arbitrary rule, public opinion respected, flexible (easy to change). Demerits: coalition governments are unstable when no majority; ministers depend on advisers (bureaucrats); no strict separation of powers so risk of dictatorship; party politics gets too much weight; voters cannot act until next election.

PRESIDENTIAL (USA, White House): (1) head of state and head of government are one person, the president; (2) separation of powers: executive not responsible to the legislature, and the members of one are not members of the other; (3) fixed term for the president, removable only by impeachment; (4) the legislature also has a fixed term and the president cannot dissolve it; (5) the cabinet is only an advisory body, secretaries are not bound; (6) rigid constitution. Merits: stable, checks and balances, good in an emergency, executive is strong, president is free of party majority pressure. Demerits: president can become autocratic since the legislature cannot control him, no cooperation between organs, rigid constitution hard to amend, conflict if different parties hold the two branches, personal loyalty over merit.

UNITARY (Britain, France, Japan, Italy, Nepal): all power with the central government; local bodies exist but are not constitutional and depend on the centre. Features: strong centre, written or unwritten constitution (Britain's is unwritten, Nepal's written), single citizenship, weak judiciary (parliament's laws cannot be struck down), flexible constitution. Merits: uniform administration, simple, centre responsible, cheaper, quick action in emergency, easy amendment, less conflict. Demerits: unsuitable for big states, little public participation, overload at the centre and neglect of regions, bureaucratic, risk of despotism.

FEDERAL (USA is the homeland of federation; also Switzerland, Australia, Africa, India): features: division of power between centre and states, separation of powers, written rigid constitution, two sets of governments each with its own constitution, dual citizenship (in the textbook's description of a federation), independent judiciary as guardian of the constitution. India, however, has single citizenship. Merits: each state has self-rule, suits a large diverse country, local problems solved locally, less danger of revolt, democratic. Demerits: conflict of centre and states, hard to balance powers, rigid constitution, regionalism, costly.`,
      sections: [
        { title: "Give very short answer :", questions: [
          {"id":"ss9en11-a1","no":1,"label":"1.","text":"Who was the first political philosopher to classify the government?"},
          {"id":"ss9en11-a2","no":2,"label":"2.","text":"Which is the most popular government in the world at present?"},
          {"id":"ss9en11-a3","no":3,"label":"3.","text":"Give the name of a state having Parliamentary form of government."},
          {"id":"ss9en11-a4","no":4,"label":"4.","text":"Who is the Head of the government and the Head of the state in the Parliamentary form of government?"},
          {"id":"ss9en11-a5","no":5,"label":"5.","text":"In what type of government Principle of Separation of Power is found?"},
          {"id":"ss9en11-a6","no":6,"label":"6.","text":"Give the name of a state having Presidential form of government."},
          {"id":"ss9en11-a7","no":7,"label":"7.","text":"Give the name of a state having Unitary form of government."},
          {"id":"ss9en11-a8","no":8,"label":"8.","text":"What are the two governments found in the Federal form of government?"},
          {"id":"ss9en11-a9","no":9,"label":"9.","text":"Which type of government is found in Switzerland?"},
          {"id":"ss9en11-a10","no":10,"label":"10.","text":"Is there the system of Dual citizenship in India?"}
        ] },
        { title: "Give short answer :", questions: [
          {"id":"ss9en11-b1","no":1,"label":"1.","text":"What are the different types of government prevalent in the world at present?"},
          {"id":"ss9en11-b2","no":2,"label":"2.","text":"Give the two characteristics of the Parliamentary form of government."},
          {"id":"ss9en11-b3","no":3,"label":"3.","text":"Write briefly about the two merits and two demerits of the Parliamentary form of government."},
          {"id":"ss9en11-b4","no":4,"label":"4.","text":"What is meant by the Principle of Separation of Power?"},
          {"id":"ss9en11-b5","no":5,"label":"5.","text":"Give the two characteristics of the Presidential form of government."},
          {"id":"ss9en11-b6","no":6,"label":"6.","text":"Write briefly about two merits and two demerits of the Unitary form of government."}
        ] },
        { title: "Give long answer :", questions: [
          {"id":"ss9en11-c1","no":1,"label":"1.","text":"Write the merits and demerits of the Presidential form of government."},
          {"id":"ss9en11-c2","no":2,"label":"2.","text":"Write the characteristics of the Parliamentary form of government."},
          {"id":"ss9en11-c3","no":3,"label":"3.","text":"Discuss with examples why the Federal form of government has become popular at present?"},
          {"id":"ss9en11-c4","no":4,"label":"4.","text":"Write the characteristics of the Unitary form of government."},
          {"id":"ss9en11-c5","no":5,"label":"5.","text":"Is the Unitary form of government really democratic? Give a critical analysis."}
        ] }
      ]
    },
    {
      no: 12, title: "Basic Concepts of Economics", kind: "Political Science and Economics",
      context: `Chapter 12: Basic Concepts of Economics (Class 9 Political Science and Economics, textbook Economics Chapter 1, including section 1.6 on challenges of the Indian economy). Notes in our own words from textbook pages 30-49. Write every answer in simple English, exam-friendly: 1 mark = one full sentence, 3 to 5 marks = a short paragraph or 4 to 6 points, long answers = intro, main points, short ending. Use only the facts listed here and facts you are sure of. If you are not sure of a name, number or year, say so and ask the student to check the textbook.

WORD: Economics comes from Greek Oikonomia (oikos = household, nomos = management). Need: good citizenship, understanding poverty and price rise, globalisation, development, environment.
DEFINITIONS: Adam Smith (father of economics; 'An Enquiry into the Nature and Causes of the Wealth of Nations', 1776): science of wealth; Carlyle and Ruskin called it the 'gospel of mammon'. Alfred Marshall ('Principles of Economics', 1890): welfare-based; studies mankind in the ordinary business of life; weakness: only material welfare, ignores services. Lionel Robbins ('An Essay on the Nature and Significance of Economic Science', 1932): scarcity-based; human behaviour as a relation between unlimited ends and scarce means with alternative uses; the book treats it as the most acceptable. Samuelson adds efficiency.
SCOPE: consumption, production, distribution, exchange (Jonbeel mela, Morigaon, a barter fair), money, income, public finance, welfare economics (Pigou, Pareto, Hicks, Amartya Sen: Nobel 1998, Bharat Ratna 1999), environment, efficiency; new: globalisation, sustainable development.
IDEAS: Goods = things and services that satisfy wants. Free goods (air, sunlight, rain) have no price; economic goods have price because supply is limited; consumer goods satisfy wants directly; producer/capital goods are used to produce. Utility = power to satisfy a want. Wealth needs utility, scarcity, transferability, externality. Welfare: economic or non-economic. Price = value in money. Demand = want backed by buying power. Supply = quantity offered for sale (FCI supplies foodgrain). Market = buyers and sellers dealing at one price, not only a place. Capital = produced means of production (tractor, loom). Savings = income minus consumption. Investment = use of capital in production. National income = money value of all goods and services produced in a country in a year. Per capita income = national income / population. Micro (mikros = small) studies the individual unit; macro (makros = large) studies the whole economy (employment, population, agriculture).
CHALLENGES (1.6): Poverty = not meeting basic needs; poverty line is calorie based: 2,400 calories a day rural, 2,100 urban (villagers do heavier work); Tendulkar committee 29.8 per cent poor in India (2009-10), Rangarajan 29.5 (2011-12); data from NSSO. Causes: historical (drain of wealth), no land, seasonal unemployment, low wages, population growth, caste and class exclusion.
Population (2011 census): India 121 crore, second after China; 2.4 per cent of world area, 17.5 per cent of world people; density 382 per sq km; sex ratio 940 (Kerala highest 1,084; Haryana lowest 877); decadal growth 17.64 per cent; Uttar Pradesh largest state. Assam: density 397; sex ratio 954 (Morigaon highest 974). Causes of growth: high birth rate, illiteracy, poverty, migration.
Unemployment: able and willing to work but no job. Disguised = more workers than needed; seasonal = idle part of the year; also industrial, educated. Causes: population growth, slow industry, faulty education.
Inflation: rise in prices, fall in value of money. Causes: demand-pull and cost-push. Effects: hurts fixed-income people, lowers savings and exports. Control: monetary (bank rate), fiscal, more output.

ANSWER KEYS. Exercise 1 very short: 1 Greek; 2 Oikonomia; 3 Adam Smith; 4 Greek mikros and makros; 5 Adam Smith; 6 Marshall; 7 Wealth of Nations, 1776; 8 Principles of Economics, 1890; 9 Essay on the Nature and Significance of Economic Science, 1932; 10 Carlyle and Ruskin; 11 utility; 12 capital; 13 same as 4. Short: definitions as above; free goods have no price, economic goods have price and are scarce; national income and per capita income as above. Long: importance (citizenship, prices, poverty, development), most acceptable definition = Robbins (scarcity, choice), scope = ten topics. Exercise 2: 1 poverty = cannot meet basic needs, unemployment = able and willing but no work, density = people per sq km, sex ratio = females per 1,000 males; 2 as above; 3 about 2.4 per cent; 4 Kerala, 1,084; 5 397; 6 disguised unemployment; 7 and 8 inflation. VERIFY: Assam census figures follow the Assamese edition notes.`,
      sections: [
        { title: "Give very short answer:", questions: [
          {"id":"ss9en12-a1","no":1,"label":"1.","text":"The word 'Economics' has been derived from the word of which language?"},
          {"id":"ss9en12-a2","no":2,"label":"2.","text":"The word 'Economics' has been derived from which word?"},
          {"id":"ss9en12-a3","no":3,"label":"3.","text":"Who is the father of Economics?"},
          {"id":"ss9en12-a4","no":4,"label":"4.","text":"The words 'micro' and 'macro' have been derived from which words?"},
          {"id":"ss9en12-a5","no":5,"label":"5.","text":"Who has given the wealth-based definition of Economics?"},
          {"id":"ss9en12-a6","no":6,"label":"6.","text":"Who has given the welfare-based definition of Economics?"},
          {"id":"ss9en12-a7","no":7,"label":"7.","text":"In which book and when did Adam Smith give his definition of Economics?"},
          {"id":"ss9en12-a8","no":8,"label":"8.","text":"In which book and when did Alfred Marshall give his definition of Economics?"},
          {"id":"ss9en12-a9","no":9,"label":"9.","text":"In which book and when did Lionel Robbins give his definition of Economics?"},
          {"id":"ss9en12-a10","no":10,"label":"10.","text":"Who said that the definition of economics given by Adam Smith is the 'Gospel of Mammon'?"},
          {"id":"ss9en12-a11","no":11,"label":"11.","text":"What is the power of a commodity to satisfy human wants called?"},
          {"id":"ss9en12-a12","no":12,"label":"12.","text":"What are the produced means of production called?"},
          {"id":"ss9en12-a13","no":13,"label":"13.","text":"The words 'micro' and 'macro' have been derived from which words?"}
        ] },
        { title: "Give short answer:", questions: [
          {"id":"ss9en12-b1","no":1,"label":"1.","text":"Write the definition of economics given by Adam Smith."},
          {"id":"ss9en12-b2","no":2,"label":"2.","text":"Write the definition of economics given by Marshall."},
          {"id":"ss9en12-b3","no":3,"label":"3.","text":"Write the definition of economics given by Robbins."},
          {"id":"ss9en12-b4","no":4,"label":"4.","text":"What are the basic concepts of the definition of economics given by Robbins?"},
          {"id":"ss9en12-b5","no":5,"label":"5.","text":"What is Micro economics?"},
          {"id":"ss9en12-b6","no":6,"label":"6.","text":"What is Macro economics?"},
          {"id":"ss9en12-b7","no":7,"label":"7.","text":"Show the differences between free goods and economic goods."},
          {"id":"ss9en12-b8","no":8,"label":"8.","text":"What is National Income?"},
          {"id":"ss9en12-b9","no":9,"label":"9.","text":"What is Per Capita Income?"}
        ] },
        { title: "Give long answers:", questions: [
          {"id":"ss9en12-c1","no":1,"label":"1.","text":"Explain with examples, the importance of the study of economics."},
          {"id":"ss9en12-c2","no":2,"label":"2.","text":"Which definition of economics is the most acceptable and why? Explain."},
          {"id":"ss9en12-c3","no":3,"label":"3.","text":"Write about the scope of economics."}
        ] },
        { title: "Challenges of the Indian economy: give very short answer", questions: [
          {"id":"ss9en12-d1","no":1,"label":"1.","text":"Define:","parts":["Poverty","Unemployment","Density of population","Sex ratio"]},
          {"id":"ss9en12-d2","no":2,"label":"2.","text":"What is poverty line? What is the poverty line in rural and urban areas?"},
          {"id":"ss9en12-d3","no":3,"label":"3.","text":"What percentage of the total land area of the world is in India?"},
          {"id":"ss9en12-d4","no":4,"label":"4.","text":"Which state of India has the highest sex ratio and how much it is?"},
          {"id":"ss9en12-d5","no":5,"label":"5.","text":"What is the density of population of Assam?"},
          {"id":"ss9en12-d6","no":6,"label":"6.","text":"What is disguised unemployment?"},
          {"id":"ss9en12-d7","no":7,"label":"7.","text":"What is inflation?"},
          {"id":"ss9en12-d8","no":8,"label":"8.","text":"What are the causes of inflation?"}
        ] },
        { title: "Challenges of the Indian economy: give long answers", questions: [
          {"id":"ss9en12-e1","no":1,"label":"1.","text":"Discuss the main causes for the problem of rapid growth of population in India."},
          {"id":"ss9en12-e2","no":2,"label":"2.","text":"What is poverty? Explain how the poverty line determines poverty?"},
          {"id":"ss9en12-e3","no":3,"label":"3.","text":"What is inflation? Discuss the main effects of inflation."},
          {"id":"ss9en12-e4","no":4,"label":"4.","text":"What is unemployment? What are its different types? Mention the main causes of this problem."},
          {"id":"ss9en12-e5","no":5,"label":"5.","text":"Write short notes:","parts":["Seasonal unemployment","Demand-pull and cost-push inflation"]}
        ] }
      ]
    },
    {
      no: 13, title: "An Introduction to Financial Literacy", kind: "Political Science and Economics",
      context: `Chapter 13: An Introduction to Financial Literacy (Class 9 Political Science and Economics, textbook Economics Chapter 2). Notes in our own words from textbook pages 50-70 plus the appendix. Write every answer in simple English, exam-friendly: 1 mark = one full sentence, 3 to 5 marks = a short paragraph or 4 to 6 points, long answers = intro, main points, short ending. Use only the facts listed here and facts you are sure of. If you are not sure of a name, number or year, say so and ask the student to check the textbook.

PART 1 MONEY. Money = anything generally accepted as a means of exchange that also measures and stores value (Crowther: the most acceptable definition; Walker: "money is what money does"). Two features: it is defined by its function, and its key feature is general acceptability. A cheque works as money but is not generally acceptable, so it is "near money" (non-legal tender).
Evolution (six stages): 1 barter (commodity for commodity; fails: no double coincidence of wants, poor portability and divisibility), 2 animal standard (animals differ in quality, die in epidemics, cannot be divided), 3 metallic standard (gold, silver; purity must be checked, unsafe to carry), 4 coinage (coins from bars; metal supply inelastic, heavy to carry), 5 paper money (first convertible/representative, then inconvertible: today's notes), 6 digital money. Plastic money = payments by credit/debit cards. Digital money = entirely electronic payment, no physical form. Cash suits small payments; digital payment is safe, fast, better for large amounts. UPI (Unified Payment Interface) apps: Google Pay, PhonePe, BHIM, Paytm, Amazon Pay, CRED.
Role: makes exchange easy, supports the price system, every economic system expresses value in money. Four functions (primary: medium of exchange, measure/standard of value; secondary: standard of deferred payments, store of value). Robertson: money is a blessing but a peril if not controlled; Bacon: good servant, bad master.
Types: money-of-account (an abstract unit, never changes, like the office of the Prime Minister) and money proper (the actual form that changes with time, like the person holding the office). Money proper includes commodity, animal, metallic, paper, legal tender, non-legal tender, fiat, token, cheque, standard, hot, dear, easy, black, high powered, plastic, digital money. Legal tender: backed by law, refusal is a legal violation; limited (accepted up to a set value, e.g. coins) or unlimited (any amount, e.g. notes). Non-legal tender: refusal is no offence (cheque). Fiat = backed by the state's authority. Token = face value above the metal/paper value (all today's notes). Standard money = the unit; the Rupee in India. Black money = money from an economic offence such as tax evasion. High powered money = the part of money supply under the Central Bank's direct control.

PART 2 FINANCIAL LITERACY. Only 27% of Indians were financially literate (National Centre for Financial Education, 2019). OECD: awareness, knowledge, skills, attitude and behaviour needed for sound financial decisions and well-being. Importance: decision skills and discipline, financial well-being, avoid mistakes, achieve goals, prepare for emergencies, know spending, saving, investing. Financial fraud = being deprived of money or capital by deceptive or illegal acts (identity theft, investment fraud). Precautions: never share ATM PIN, OTP, CVV, passwords or Aadhaar/PAN; do not click links asking for bank details; avoid schemes promising very high quick returns; never give UPI PIN to receive money (only to pay); follow RBI and SEBI guidance; avoid online gaming and gambling; get the bank's number only from the card or official site.
Income = money earned regularly (salary, rent, interest, profit); income tax heads: salaries, house property, business or profession, capital gains, other sources. Expense = spending on needs (food, clothes, house) and wants (designer furniture, foreign trip); recurring (rent, electricity, planned) vs non-recurring (sudden repairs). Savings = income minus expenses; keep in a bank or post office savings account (safe, earns interest, flexible); use for future investment and emergencies. Investment = putting money in financial products (fixed deposit, mutual funds, stocks, PPF) or non-financial (land, gold) for higher returns. Principles: safety, liquidity, return, risk. Importance: better return than savings interest, beats inflation, meets goals (house, education, marriage), tax benefits (PPF, long-term FD). SEBI = Securities and Exchange Board of India.
Financial planning = deciding how much to save, spend and invest. Goals: short term (within 1 year, low risk, e.g. phone), medium (1 to 5 years, moderate risk, e.g. car), long (over 5 years, high risk, e.g. house, retirement). SMART = Specific, Measurable, Achievable, Realistic, Time-bound (examples: keep Rs 1000 for sister's birthday; save Rs 500 a month to repay Rs 1000 in 2 months; Rs 50,000 in 10 months from Rs 25,000 income at Rs 5,000 a month). Five steps: 1 find current financial position (income, expenses, assets, liabilities), 2 set goals, 3 choose investment options, 4 implement (with a budget), 5 review.
Appendix: Right to Public Services Act gives time-bound, transparent, accountable government services; Madhya Pradesh first (18 Aug 2010), Assam in 2012.

Answer keys. Money: very short 1 anything generally accepted as medium of exchange, measure and store of value; 2 cheque; 3 Crowther; 4 paper money (stage 5 of the 6 listed); 5 Google Pay, PhonePe (also BHIM, Paytm); 6 the Rupee; 7 legal tender. Financial literacy: 2 27%; 7 Securities and Exchange Board of India; 5 Specific, Measurable, Achievable, Realistic, Time-bound; 6 fixed deposit, mutual funds, PPF, stocks, gold; 4 wants e.g. foreign trip. Short and long: use the notes above.
VERIFY: the book's long Q numbering in the Financial Literacy exercise is lost in the scan; there are 7 long questions.`,
      sections: [
        { title: "Money: very short answer type questions", questions: [
          {"id":"ss9en13-a1","no":1,"label":"1.","text":"What is money?"},
          {"id":"ss9en13-a2","no":2,"label":"2.","text":"Give an example of non-legal tender money."},
          {"id":"ss9en13-a3","no":3,"label":"3.","text":"Whose definition of money is the most acceptable?"},
          {"id":"ss9en13-a4","no":4,"label":"4.","text":"What is the fifth stage in the evolution of money?"},
          {"id":"ss9en13-a5","no":5,"label":"5.","text":"Give two examples of UPI payment app."},
          {"id":"ss9en13-a6","no":6,"label":"6.","text":"What is the standard money in India?"},
          {"id":"ss9en13-a7","no":7,"label":"7.","text":"The refusal of which type of money will be violation of law?"}
        ] },
        { title: "Money: short answer type questions", questions: [
          {"id":"ss9en13-b1","no":1,"label":"1.","text":"What are the characteristics of money?"},
          {"id":"ss9en13-b2","no":2,"label":"2.","text":"How does the lack of double coincidence of wants create problems in the barter system?"},
          {"id":"ss9en13-b3","no":3,"label":"3.","text":"What is money-of-account and money proper?"},
          {"id":"ss9en13-b4","no":4,"label":"4.","text":"What is meant by store of value?"},
          {"id":"ss9en13-b5","no":5,"label":"5.","text":"Why is money the common unit of measurement of the value of goods and services?"},
          {"id":"ss9en13-b6","no":6,"label":"6.","text":"What is the difference between limited and unlimited legal tender?"},
          {"id":"ss9en13-b7","no":7,"label":"7.","text":"What is plastic money and digital money?"}
        ] },
        { title: "Money: long answer type questions", questions: [
          {"id":"ss9en13-c1","no":1,"label":"1.","text":"Explain the types of money."},
          {"id":"ss9en13-c2","no":2,"label":"2.","text":"Is cheque money? Give reasons for your answer."},
          {"id":"ss9en13-c3","no":3,"label":"3.","text":"What are the stages in the evolution of money?"},
          {"id":"ss9en13-c4","no":4,"label":"4.","text":"'Financial transactions have undergone a major shift from Cash Payment to Digital Payment.' Explain."},
          {"id":"ss9en13-c5","no":5,"label":"5.","text":"What are the functions of money?"},
          {"id":"ss9en13-c6","no":6,"label":"6.","text":"State the role of money in an economy."}
        ] },
        { title: "Financial literacy: very short answer type questions", questions: [
          {"id":"ss9en13-d1","no":1,"label":"1.","text":"Give the meaning of the following:","parts":["Financial literacy","Income","Expense","Savings","Investment","Financial goals"]},
          {"id":"ss9en13-d2","no":2,"label":"2.","text":"What percentage of the population is financially literate in India?"},
          {"id":"ss9en13-d3","no":3,"label":"3.","text":"Define financial fraud."},
          {"id":"ss9en13-d4","no":4,"label":"4.","text":"Give an example of wants of an individual."},
          {"id":"ss9en13-d5","no":5,"label":"5.","text":"Define the acronym SMART."},
          {"id":"ss9en13-d6","no":6,"label":"6.","text":"Mention two investment options."},
          {"id":"ss9en13-d7","no":7,"label":"7.","text":"Give the full form of SEBI."}
        ] },
        { title: "Financial literacy: short answer type questions", questions: [
          {"id":"ss9en13-e1","no":1,"label":"1.","text":"What is the importance of financial literacy?"},
          {"id":"ss9en13-e2","no":2,"label":"2.","text":"Why is savings important for an individual?"},
          {"id":"ss9en13-e3","no":3,"label":"3.","text":"What are the types of expenses?"},
          {"id":"ss9en13-e4","no":4,"label":"4.","text":"Why should financial goals be achievable? Give an example."},
          {"id":"ss9en13-e5","no":5,"label":"5.","text":"What are the sources from which a person can earn income?"},
          {"id":"ss9en13-e6","no":6,"label":"6.","text":"What is financial planning?"},
          {"id":"ss9en13-e7","no":7,"label":"7.","text":"Where should savings amount be kept and why?"}
        ] },
        { title: "Financial literacy: long answer type questions", questions: [
          {"id":"ss9en13-f1","no":1,"label":"1.","text":"What are the goals of financial planning?"},
          {"id":"ss9en13-f2","no":2,"label":"2.","text":"Explain the importance of investment."},
          {"id":"ss9en13-f3","no":3,"label":"3.","text":"What precautions should a person take against financial fraud?"},
          {"id":"ss9en13-f4","no":4,"label":"4.","text":"Explain the principles that can guide an individual in taking investment decisions."},
          {"id":"ss9en13-f5","no":5,"label":"5.","text":"What are the steps of financial planning?"},
          {"id":"ss9en13-f6","no":6,"label":"6.","text":"How can an individual be prepared for financial emergencies?"},
          {"id":"ss9en13-f7","no":7,"label":"7.","text":"Explain how to set SMART goals."}
        ] }
      ]
    }
  ]
};
