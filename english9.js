// SEBA Class 9 English (Beehive and Moments), English medium. Chapters 1-12 (prose) and 13-21 (poems) of Units 1-12 are built; the four Moments chapters are out of the syllabus, so they are not listed. Same format as english10.js: `words` and a hidden `context` per chapter.
// Chapter names checked against the Beehive Class IX (SEBA) contents page. The Assamese-medium course c9-english-as (english9as.js) is built from this file, so both mediums have the same content.
// Question ids start with en9c<chapter>- so they never clash with other courses.
module.exports = {
  id: "c9-english",
  subject: "English",
  class: 9,
  medium: "English",
  chapters: [
    {
      no: 1, title: "The Fun They Had", kind: "Beehive · Prose", author: "Isaac Asimov",
      words: [
        ["scornful", "showing that you think something is worthless"],
        ["attic", "a space just below the roof, used as a storeroom"],
        ["sorrowfully", "in a sad way"],
        ["geared", "adjusted to a particular standard or level"],
        ["loftily", "in a superior way, as if better than others"],
        ["dispute", "to disagree with someone or something"],
        ["nonchalantly", "in a careless way, showing little interest"],
        ["sector", "one part of something (here, a part of the teacher's programme)"],
        ["mechanical", "worked by a machine, not by a person"],
        ["crinkly", "full of small folds or creases"]
      ],
      context: `Chapter 1 "The Fun They Had" (prose, Beehive, by Isaac Asimov, a science-fiction story). Notes for the AI, written in our own words. Do NOT reproduce the story's lines; quote at most a few words.
- Setting: the year 2157 (Margie's diary page is dated 17 May 2157; the textbook activity asks students to work out how many years and months ahead of today that is). Children study at home with a mechanical teacher, a computer with a large screen, a slot for homework written in punch code, and lessons set to each child's level.
- Characters: Margie (11 years old, dislikes school) and Tommy (13 years old, her friend and neighbour). Margie's mother, Mrs Jones. The County Inspector, a round little man with a red face, who repairs the mechanical teacher.
- Story: Tommy finds a real paper book in his attic. Margie has never seen a printed book; the words stay still on the page instead of moving on a screen, and the pages are yellow and crinkly. The book is about schools of long ago. Margie is scornful at first, because she hates school and her mechanical teacher has been giving her test after test in geography, and her marks fell. Her mother sent for the County Inspector, who took the teacher apart, put it together again and slowed the geography sector to an average ten-year level. Margie had hoped the teacher would be taken away altogether (Tommy's history sector once blanked out and his teacher was taken away for about a month).
- Old schools: Tommy explains that schools were special buildings, teachers were people (men), all children of the same age learned the same lessons, and they learned together. Margie finds this strange but starts to like the idea. Her mother calls her to the schoolroom next to her bedroom, which is always on at the same hours (not weekends). Margie sighs and thinks about the children of old days playing, laughing and helping each other with homework: the fun they had.
- Themes: technology versus human contact, loneliness of learning alone, the value of a human teacher, school as a social place, how the future may look; irony: the children of the story think old schools are fun, while we may think the same about their future schools. Genre: science fiction, with gentle humour.
- Margie's feelings: she hates school and the machine, is curious about the book, and envies the old schoolchildren. Tommy: superior, proud of finding the book, a little condescending but friendly.
- Telebook: in the story it means a book shown on a screen (a "television book"), that is, an e-book.
- Grammar in this chapter: adverbs formed with -ly (awfully, sorrowfully, completely, loftily, carefully, differently, quickly, nonchalantly); negative conditionals with "if not" and "unless" (present tense in the condition part, future in the result part).`,
      sections: [
        { title: "Activity (page 10)", questions: [
          { id: "en9c1-a1", no: 1, text: "Calculate how many years and months ahead from now Margie's diary entry is." }
        ] },
        { title: "Thinking about the Text I: Answer in a few words or a couple of sentences", questions: [
          { id: "en9c1-t1", no: 1, text: "How old are Margie and Tommy?" },
          { id: "en9c1-t2", no: 2, text: "What did Margie write in her diary?" },
          { id: "en9c1-t3", no: 3, text: "Had Margie ever seen a book before?" },
          { id: "en9c1-t4", no: 4, text: "What things about the book did she find strange?" },
          { id: "en9c1-t5", no: 5, text: "What do you think a telebook is?" },
          { id: "en9c1-t6", no: 6, text: "Where was Margie's school? Did she have any classmates?" },
          { id: "en9c1-t7", no: 7, text: "What subjects did Margie and Tommy learn?" }
        ] },
        { title: "Thinking about the Text II: With reference to the story", questions: [
          { id: "en9c1-r1", no: 1, text: "\"I wouldn't throw it away.\"", parts: ["(i) Who says these words?", "(ii) What does 'it' refer to?", "(iii) What is it being compared with by the speaker?"] },
          { id: "en9c1-r2", no: 2, text: "\"Sure they had a teacher, but it wasn't a regular teacher. It was a man.\"", parts: ["(i) Who does 'they' refer to?", "(ii) What does 'regular' mean here?", "(iii) What is it contrasted with?"] }
        ] },
        { title: "Thinking about the Text III: Short paragraph (about 30 words)", questions: [
          { id: "en9c1-s1", no: 1, text: "What kind of teachers did Margie and Tommy have?" },
          { id: "en9c1-s2", no: 2, text: "Why did Margie's mother send for the County Inspector?" },
          { id: "en9c1-s3", no: 3, text: "What did the County Inspector do?" },
          { id: "en9c1-s4", no: 4, text: "Why was Margie doing badly in geography? What did the County Inspector do to help her?" },
          { id: "en9c1-s5", no: 5, text: "What had once happened to Tommy's teacher?" },
          { id: "en9c1-s6", no: 6, text: "Did Margie have regular days and hours for school? If so, why?" },
          { id: "en9c1-s7", no: 7, text: "How does Tommy describe the old kind of school?" },
          { id: "en9c1-s8", no: 8, text: "How does he describe the old kind of teachers?" }
        ] },
        { title: "Thinking about the Text IV: Two or three paragraphs (100-150 words)", questions: [
          { id: "en9c1-l1", no: 1, text: "What are the main features of the mechanical teachers and the schoolrooms that Margie and Tommy have in the story?" },
          { id: "en9c1-l2", no: 2, text: "Why did Margie hate school? Why did she think the old kind of school must have been fun?" },
          { id: "en9c1-l3", no: 3, text: "Do you agree with Margie that schools today are more fun than the school in the story? Give reasons for your answer." }
        ] },
        { title: "Thinking about Language: Adverbs and If Not / Unless", questions: [
          { id: "en9c1-g1", no: 1, text: "Find the sentences in the lesson which have these adverbs: awfully, sorrowfully, completely, loftily, carefully, differently, quickly, nonchalantly." },
          { id: "en9c1-g2", no: 2, text: "Use the adverbs awfully, sorrowfully, completely, loftily, carefully, differently, quickly, nonchalantly to fill in the blanks.",
            parts: ["(i) The report must be read ____ so that performance can be improved.", "(ii) At the interview, Sameer answered our questions ____, shrugging his shoulders.", "(iii) We all behave ____ when we are tired or hungry.", "(iv) The teacher shook her head ____ when Ravi lied to her.", "(v) I ____ forgot about it.", "(vi) When I complimented Revathi on her success, she just smiled ____ and turned away.", "(vii) The President of the Company is ____ busy and will not be able to meet you.", "(viii) I finished my work ____ so that I could go out to play."] },
          { id: "en9c1-g3", no: 3, text: "Make adverbs from these adjectives.", parts: ["(i) angry", "(ii) happy", "(iii) merry", "(iv) sleepy", "(v) easy", "(vi) noisy", "(vii) tidy", "(viii) gloomy"] },
          { id: "en9c1-g4", no: 4, text: "Complete the following conditional sentences. Use the correct form of the verb.",
            parts: ["1. If I don't go to Anu's party tonight, ____", "2. If you don't telephone the hotel to order food, ____", "3. Unless you promise to write back, I ____", "4. If she doesn't play any games, ____", "5. Unless that little bird flies away quickly, the cat ____"] }
        ] },
        { title: "Writing and Speaking Tasks", questions: [
          { id: "en9c1-w1", no: 1, text: "A new revised volume of Isaac Asimov's short stories has just been released. Order one set. Write a letter to the publisher, Mindfame Private Limited, 1632 Asaf Ali Road, New Delhi, requesting that a set be sent to you by Value Payable Post (VPP), and giving your address." },
          { id: "en9c1-w2", no: 2, text: "Debate: 'The Schools of the Future Will Have No Books and No Teachers!' Prepare points to speak for or against the motion." }
        ] },
        { title: "Important Exam Questions", questions: [
          { id: "en9c1-x1", no: 1, text: "Write a character sketch of Margie." },
          { id: "en9c1-x2", no: 2, text: "Why is the story called 'The Fun They Had'? Who had the fun, and what was it?" },
          { id: "en9c1-x3", no: 3, text: "Compare the school of the future in the story with the school of today." },
          { id: "en9c1-x4", no: 4, text: "What is the central idea (theme) of 'The Fun They Had'?" },
          { id: "en9c1-x5", no: 5, text: "Summarise the story 'The Fun They Had' in your own words." }
        ] }
      ]
    },
    {
      no: 2, title: "The Sound of Music", kind: "Beehive · Prose", author: "Deborah Cowley",
      words: [
        ["jostle", "to push roughly against others in a crowd"],
        ["aspiring", "wanting to become successful in a career"],
        ["profoundly", "very deeply or completely"],
        ["impaired", "weakened or damaged"],
        ["percussionist", "a person who plays drums or similar instruments"],
        ["xylophone", "a musical instrument with a row of wooden bars of different lengths"],
        ["audition", "a short performance given to show whether you are good enough"],
        ["intriguing", "fascinating and curious"],
        ["workaholic", "a person who finds it hard to stop working"],
        ["auspicious", "promising good fortune"],
        ["ensemble", "a group of musicians or things considered together"],
        ["maestro", "a great expert, especially in music"],
        ["revive", "to bring back to life or use again"],
        ["solitude", "the state of being alone"]
      ],
      context: `Chapter 2 "The Sound of Music" (prose, Beehive). Part I: "Evelyn Glennie Listens to Sound without Hearing It" by Deborah Cowley. Part II: "The Shehnai of Bismillah Khan". Notes for the AI, written in our own words. Do NOT reproduce the text; quote at most a few words.
PART I, Evelyn Glennie:
- A Scottish girl of seventeen, profoundly deaf, arrives for her first day at the Royal Academy of Music in London. Her hearing loss was gradual: her mother noticed at about age eight that she did not react when her name was called at the piano. She hid it for some time, but by eleven her marks fell, the headmistress told her parents, and a specialist found severe hearing damage from nerve damage. She was advised hearing aids and a school for the deaf, and felt that everything looked black.
- She was determined to live normally and follow music. She saw a girl playing a xylophone and wanted to play. Most teachers discouraged her, but the percussionist Ron Forbes saw her potential. He tuned two big drums to different notes and told her not to listen through her ears but to sense it another way. She learned to feel the higher drum in the upper body and the lower drum in the lower body, and to open her mind and body to sounds and vibrations.
- She toured the UK with a youth orchestra, decided at sixteen to make music her life, auditioned for the Royal Academy and scored among the highest marks in its history, and won most top awards in three years. She moved from orchestral work to solo performance, became a leading multi-percussionist playing about a thousand instruments, and won the Royal Philharmonic Society Soloist of the Year award in 1991.
- She reads lips and faces (the whole face, especially the eyes), speaks clearly because she could hear until eleven, and also learned French and basic Japanese. She says music pours in through every part of her body, and she plays barefoot on a wooden platform to feel vibrations through her feet and legs. James Blades says that what we hear, she feels more deeply.
- She calls herself a workaholic, gives free concerts in prisons and hospitals, and teaches young musicians. She inspires deaf children (Ann Richlin) and others with disabilities; the message is "if she can do it, I can".
PART II, Bismillah Khan:
- Emperor Aurangzeb banned the pungi, a shrill reeded instrument, from the royal residence. A barber from a family of musicians (a nai) with access to the palace improved it: a longer, broader natural hollow pipe with seven holes, giving soft sweet sound. Played first in the Shah's chambers by the nai, it was named the shehnai. Its sound is considered auspicious; it is played at temples and North Indian weddings, and was part of the naubat (a royal ensemble of nine instruments). Ustad Bismillah Khan brought it to the classical stage.
- Bismillah Khan: born 21 March 1916 in a family of musicians in Bihar (Dumraon); as a child he played gilli-danda and sang Chaita at the Bihariji temple for a big laddu from the Maharaja. His grandfather and father were court shehnai players. From age three he was in Benaras with his maternal uncle Ali Bux, who played at the Vishnu temple, and he practised for years at temples and by the Ganga, where he improvised and invented ragas thought beyond the shehnai.
- At fourteen, he played at the Allahabad Music Conference, where Ustad Faiyaz Khan encouraged him ("Work hard and you shall make it"). His big break came with All India Radio, Lucknow in 1938. On 15 August 1947 he was the first to greet independent India with his shehnai from the Red Fort, playing Raag Kafi before Pandit Nehru. First trip abroad: Afghanistan, where King Zahir Shah gifted him carpets. The film Gunj Uthi Shehnai (director Vijay Bhatt) was a hit, but he did only two films because he could not accept the artificiality of the film world.
- Honours: Lincoln Centre Hall (USA), World Exposition in Montreal, Cannes Art Festival, Osaka Trade Fair, an auditorium in Teheran named for him; Padmashri, Padma Bhushan, Padma Vibhushan, and the Bharat Ratna in 2001. He asked that children be taught music, India's richest tradition. He loved Benaras and Dumraon: when a student asked him to set up a school in the USA, he asked whether the Ganga could be brought too. He refused to migrate or move to Pakistan after Partition. A devout Muslim who played the shehnai at the Kashi Vishwanath temple, he stands for India's rich shared culture. He died on 21 August 2006 aged ninety; a state funeral was held.
Themes: determination, hard work, overcoming disability, and the rich heritage of Indian music. Both artists show "if you work hard and know where you are going, you'll get there" (Evelyn's words).
Grammar and language work: to-infinitive phrases (to live, to conceal); adjectives used only before a noun, only after a verb, or both (dictionary work); introducing a guest speaker (Kishori Amonkar notes).`,
      sections: [
        { title: "Part I: Thinking about the Text (I) A few words or sentences", questions: [
          { id: "en9c2-p1", no: 1, text: "How old was Evelyn when she went to the Royal Academy of Music?" },
          { id: "en9c2-p2", no: 2, text: "When was her deafness first noticed? When was it confirmed?" }
        ] },
        { title: "Part I: Thinking about the Text (II) Short paragraph (30-40 words)", questions: [
          { id: "en9c2-p3", no: 1, text: "Who helped her to continue with music? What did he do and say?" },
          { id: "en9c2-p4", no: 2, text: "Name the various places and causes for which Evelyn performs." }
        ] },
        { title: "Part I: Thinking about the Text (III) Two or three paragraphs (100-150 words)", questions: [
          { id: "en9c2-p5", no: 1, text: "How does Evelyn hear music?" }
        ] },
        { title: "Part II: Thinking about the Text (I) Tick the right answer", questions: [
          { id: "en9c2-q1", no: 1, text: "Tick the right answer: The (shehnai, pungi) was a 'reeded noisemaker'." },
          { id: "en9c2-q2", no: 2, text: "Tick the right answer: (Bismillah Khan, A barber, Ali Bux) transformed the pungi into a shehnai." },
          { id: "en9c2-q3", no: 3, text: "Tick the right answer: Bismillah Khan's paternal ancestors were (barbers, professional musicians)." },
          { id: "en9c2-q4", no: 4, text: "Tick the right answer: Bismillah Khan learnt to play the shehnai from (Ali Bux, Paigambar Bux, Ustad Faiyaaz Khan)." },
          { id: "en9c2-q5", no: 5, text: "Tick the right answer: Bismillah Khan's first trip abroad was to (Afghanistan, U.S.A., Canada)." },
          { id: "en9c2-q6", no: 6, text: "Find the words in the text which show Ustad Bismillah Khan's feelings about the items below. Mark them as positive, negative or neutral.",
            table: { head: ["Bismillah Khan's feelings about", "Positive / Negative / Neutral"], rows: [["1. teaching children music", ""], ["2. the film world", ""], ["3. migrating to the U.S.A.", ""], ["4. playing at temples", ""], ["5. getting the Bharat Ratna", ""], ["6. the banks of the Ganga", ""], ["7. leaving Benaras and Dumraon", ""]] } }
        ] },
        { title: "Part II: Thinking about the Text (II) Answer in 30-40 words", questions: [
          { id: "en9c2-q7", no: 1, text: "Why did Aurangzeb ban the playing of the pungi?" },
          { id: "en9c2-q8", no: 2, text: "How is a shehnai different from a pungi?" },
          { id: "en9c2-q9", no: 3, text: "Where was the shehnai played traditionally? How did Bismillah Khan change this?" },
          { id: "en9c2-q10", no: 4, text: "When and how did Bismillah Khan get his big break?" },
          { id: "en9c2-q11", no: 5, text: "Where did Bismillah Khan play the shehnai on 15 August 1947? Why was the event historic?" },
          { id: "en9c2-q12", no: 6, text: "Why did Bismillah Khan refuse to start a shehnai school in the U.S.A.?" },
          { id: "en9c2-q13", no: 7, text: "Find at least two instances in the text which tell you that Bismillah Khan loves India and Benaras." }
        ] },
        { title: "Thinking about Language", questions: [
          { id: "en9c2-g1", no: 1, text: "Complete the following sentences beginning with a to-verb. Answer the questions in brackets.",
            parts: ["1. The school sports team hopes ____ (What does it hope to do?)", "2. We all want ____ (What do we all want to do?)", "3. They advised the hearing-impaired child's mother ____ (What did they advise her to do?)", "4. The authorities permitted us to ____ (What did the authorities permit us to do?)", "5. A musician decided to ____ (What did the musician decide to do?)"] },
          { id: "en9c2-g2", no: 2, text: "From the text on Bismillah Khan, find the words and phrases that match these definitions (paragraph numbers in brackets).",
            parts: ["1. the home of royal people (1)", "2. the state of being alone (5)", "3. a part which is absolutely necessary (2)", "4. to do something not done before (5)", "5. without much effort (13)", "6. quickly and in large quantities (9)"] },
          { id: "en9c2-g3", no: 3, text: "Tick the right answer.",
            parts: ["1. When something is revived, it (remains dead / lives again).", "2. When a government bans something, it wants it (stopped / started).", "3. When something is considered auspicious, (welcome it / avoid it).", "4. When we take to something, we find it (boring / interesting).", "5. When you appreciate something, you (find it good and useful / find it of no use).", "6. When you replicate something, you do it (for the first time / for the second time).", "7. When we come to terms with something, it is (still upsetting / no longer upsetting)."] },
          { id: "en9c2-g4", no: 4, text: "Dictionary work: Consult your dictionary and say whether each adjective is used only before a noun, only after the verb be (not before a noun), or both: indispensable, impressed, afraid, outdoor, paternal, countless, priceless. Use these words in phrases or sentences of your own." }
        ] },
        { title: "Speaking and Writing Tasks", questions: [
          { id: "en9c2-w1", no: 1, text: "Speaking: Imagine the famous singer Kishori Amonkar is going to visit your school. You have been asked to introduce her to the audience before her performance. Make notes on her parentage, the school of music she belongs to, her achievements, her inspiration and awards, and then introduce her. You may use phrases such as 'I am honoured to introduce...', 'I feel privileged to introduce...' or 'We welcome you...'." },
          { id: "en9c2-w2", no: 2, text: "Writing: 'If you work hard and know where you're going, you'll get there,' says Evelyn Glennie. Do you think Evelyn Glennie and Ustad Bismillah Khan both worked hard? Where did they want to 'go'? Answer in two paragraphs, one on each of the two musicians." }
        ] },
        { title: "Important Exam Questions", questions: [
          { id: "en9c2-x1", no: 1, text: "How did Evelyn Glennie overcome her deafness and become a successful musician?" },
          { id: "en9c2-x2", no: 2, text: "Write a short note on how the shehnai got its name." },
          { id: "en9c2-x3", no: 3, text: "How did Ustad Bismillah Khan bring the shehnai to the classical stage?" },
          { id: "en9c2-x4", no: 4, text: "What do Evelyn Glennie and Bismillah Khan have in common? Compare the two musicians." },
          { id: "en9c2-x5", no: 5, text: "What is the central idea of 'The Sound of Music'?" }
        ] }
      ]
    },
    {
      no: 3, title: "The Little Girl", kind: "Beehive · Prose", author: "Katherine Mansfield",
      words: [
        ["wretched", "very unhappy or miserable"],
        ["brink", "the edge, the point just before something happens"],
        ["laboriously", "with a lot of effort or difficulty"],
        ["scraps", "small pieces of cloth or paper left over and not needed"],
        ["hue and cry", "an angry protest or noisy search"],
        ["pacing", "walking up and down again and again"],
        ["tag", "a children's game of catching one another"],
        ["nightmare", "a bad dream"],
        ["snuggled", "moved into a warm, comfortable position close to someone"],
        ["tucked up", "covered up nicely in bed"]
      ],
      context: `Chapter 3 "The Little Girl" (prose, Beehive, by Katherine Mansfield, a short story). Notes for the AI, written in our own words. Do NOT reproduce the story's lines; quote at most a few words.
- Characters: Kezia (the little girl), her Father (a strict, loud, hard-working man who frightens her), her Mother, her Grandmother (kind, comforting), Alice the cook, and the Macdonalds next door (a cheerful family; their father plays with his five children).
- Story: Kezia fears her father. In the morning he gives her a casual kiss before work and she says "Goodbye, Father", glad when his carriage fades away. In the evening his loud voice fills the house and she is asked to take off his boots; she stutters only with him. On Sundays he sleeps on the sofa. He calls her a little brown owl when she stares.
- Pin-cushion: before his birthday, her grandmother suggests she make him a pin-cushion from yellow silk. She sews three sides, needs stuffing, finds sheets of fine paper in her mother's bedroom, tears them up and stuffs the cushion. The papers were her father's important speech for the Port Authority, so there is a hue and cry. Kezia first denies it out of fear, then explains it was a surprise, but her father beats her palms with a ruler to teach her not to touch what does not belong to her. She asks her grandmother what God made fathers for, and never forgets the punishment.
- Different fathers: Looking through a gap in the fence, she sees Mr Macdonald playing tag with his children (the baby on his shoulders, boys turning a hose on him) and decides there are different sorts of fathers.
- Change: Mother falls ill and goes to hospital with Grandmother, leaving Kezia with Alice. Kezia has her old nightmare (a butcher with a knife and a rope) and screams; Father comes with a candle, carries her to his big bed, tucks her in and lets her warm her feet on his legs. He falls asleep tired. She sees that he is not so big after all, has no one to look after him, works hard and is too tired to be like Mr Macdonald, and she regrets tearing his writing. Hearing his heart, she says what a big heart he has: her fear turns into love and understanding.
- Themes: a child's changing view of a parent, from fear to understanding; the gap between a strict father's outward behaviour and his hidden love; misunderstanding between adults and children; good intentions ending badly; the comfort of family in crisis. Title: Kezia is a little girl whose point of view we see. Style: simple language, third person, a child's viewpoint, symbolism (the big heart, the dark/nightmare).
- Father: undemonstrative, strict, short-tempered, hard-working, responsible, disciplinarian, but also caring (he comforts her during the nightmare).
- Grammar: synonyms of "glad" (pleased, delighted, thrilled, overjoyed) and the many meanings of "big"; verbs of reporting (screamed, whispered, ordered, mentioned, apologised, suggested, etc.).`,
      sections: [
        { title: "Thinking about the Text I: Match the emotions", questions: [
          { id: "en9c3-m1", no: 1, text: "Match the emotions Kezia felt (Column A) with the items in Column B.",
            table: { head: ["A: Emotion", "B: Items"], rows: [["1. fear or terror", "(i) father comes into her room to give her a goodbye kiss"], ["2. glad sense of relief", "(ii) noise of the carriage grows fainter"], ["3. a 'funny' feeling, perhaps of understanding", "(iii) father comes home"], ["", "(iv) speaking to father"], ["", "(v) going to bed when alone at home"], ["", "(vi) father comforts her and falls asleep"], ["", "(vii) father stretched out on the sofa, snoring"]] } }
        ] },
        { title: "Thinking about the Text II: One or two sentences", questions: [
          { id: "en9c3-s1", no: 1, text: "Why was Kezia afraid of her father?" },
          { id: "en9c3-s2", no: 2, text: "Who were the people in Kezia's family?" },
          { id: "en9c3-s3", no: 3, text: "What was Kezia's father's routine (i) before going to his office? (ii) after coming back from his office? (iii) on Sundays?" },
          { id: "en9c3-s4", no: 4, text: "In what ways did Kezia's grandmother encourage her to get to know her father better?" }
        ] },
        { title: "Thinking about the Text III: Two or three paragraphs", questions: [
          { id: "en9c3-l1", no: 1, text: "Kezia's efforts to please her father resulted in displeasing him very much. How did this happen?" },
          { id: "en9c3-l2", no: 2, text: "Kezia decides that there are 'different kinds of fathers'. What kind of father was Mr Macdonald, and how was he different from Kezia's father?" },
          { id: "en9c3-l3", no: 3, text: "How does Kezia begin to see her father as a human being who needs her sympathy?" }
        ] },
        { title: "Thinking about Language", questions: [
          { id: "en9c3-g1", no: 1, text: "Use an appropriate word from glad, happy, pleased, delighted, thrilled, overjoyed in each sentence. Clues are given in brackets.",
            parts: ["(i) She was ____ by the news of her brother's wedding. (very pleased)", "(ii) I was ____ to be invited to the party. (extremely pleased and excited about)", "(iii) She was ____ at the birth of her granddaughter. (extremely happy)", "(iv) The coach was ____ with his performance. (satisfied about)", "(v) She was very ____ with her results. (happy about something that has happened)"] },
          { id: "en9c3-g2", no: 2, text: "Consult a dictionary and find the meaning of 'big' in each sentence. The first is done: 'older'.",
            parts: ["(i) You are a big girl now. (older)", "(ii) Today you are going to take the biggest decision of your career.", "(iii) Their project is full of big ideas.", "(iv) Cricket is a big game in our country.", "(v) I am a big fan of Lata Mangeshkar.", "(vi) You have to cook a bit more as my friend is a big eater.", "(vii) What a big heart you've got, Father dear."] },
          { id: "en9c3-g3", no: 3, text: "Underline the verbs of reporting in the following sentences.",
            parts: ["(i) He says he will enjoy the ride.", "(ii) Father mentioned that he was going on a holiday.", "(iii) No one told us that the shop was closed.", "(iv) He answered that the price would go up.", "(v) I wondered why he was screaming.", "(vi) Ben told her to wake him up.", "(vii) Ratan apologised for coming late to the party."] },
          { id: "en9c3-g4", no: 4, text: "Choose from the box (were complaining, shouted, replied, remarked, ordered, suggested) the appropriate verb of reporting for each blank.",
            parts: ["(i) \"I am not afraid,\" the woman ____.", "(ii) \"Leave me alone,\" my mother ____.", "(iii) The children ____ that the roads were crowded and noisy.", "(iv) \"Perhaps he isn't a bad sort of a chap after all,\" the master ____.", "(v) \"Let's go and look at the school ground,\" the sports teacher ____.", "(vi) The traffic police ____ all the passers-by to keep off the road."] }
        ] },
        { title: "Speaking and Writing", questions: [
          { id: "en9c3-w1", no: 1, text: "Do you think there are fathers, mothers and grandmothers like the ones portrayed in the story in our own country? (Discuss in pairs or groups.)" },
          { id: "en9c3-w2", no: 2, text: "Was Kezia's father right to punish her? What kind of a person was he? You might use words such as undemonstrative, loving, strict, hard-working, responsible, unkind, disciplinarian, short-tempered, affectionate, caring, indifferent." },
          { id: "en9c3-w3", no: 3, text: "Has your life been different from or similar to that of Kezia when you were a child? Has your perception of your parents changed now? Who has become more understanding? Write three or four paragraphs (150-200 words) from your own experience." }
        ] },
        { title: "Important Exam Questions", questions: [
          { id: "en9c3-x1", no: 1, text: "Write a character sketch of Kezia's father." },
          { id: "en9c3-x2", no: 2, text: "Write a character sketch of Kezia." },
          { id: "en9c3-x3", no: 3, text: "Describe how Kezia's feelings for her father change from fear to love in 'The Little Girl'." },
          { id: "en9c3-x4", no: 4, text: "What is the central idea (theme) of 'The Little Girl'?" },
          { id: "en9c3-x5", no: 5, text: "Summarise the story 'The Little Girl' in your own words." }
        ] }
      ]
    },
    {
      no: 4, title: "A Truly Beautiful Mind", kind: "Beehive · Prose", author: "Beehive (biography of Albert Einstein)",
      words: [
        ["freak", "a word used disapprovingly about a person who behaves, looks or thinks differently from others"],
        ["regimentation", "order or discipline taken to an extreme"],
        ["stifled", "unable to breathe; suffocated"],
        ["liberal", "willing to understand and respect others' opinions"],
        ["ally", "a friend or an associate"],
        ["philistines", "people who do not like or understand art, literature or music"],
        ["patent", "a document giving an inventor the rights to an invention"],
        ["absolute", "measured in itself, not in relation to anything else"],
        ["faltered", "became weak or failed"],
        ["missive", "a letter, especially a long or official one"],
        ["visionary", "a person who thinks about the future in an imaginative and intelligent way"]
      ],
      context: `Chapter 4 "A Truly Beautiful Mind" (prose, Beehive; a biographical account of Albert Einstein). Notes for the AI, written in our own words. Do NOT reproduce the text; quote at most a few words.
- Einstein, born 14 March 1879 in Ulm, Germany. As a baby his mother thought his head too large. He spoke late (about two and a half), repeated everything twice, played alone, and was called "Brother Boring" by playmates. A "legend" tells that his first sentence was that the soup was too hot, because until then everything had been in order. He loved mechanical toys. A headmaster told his father that he would never succeed at anything. He learnt the violin from age six at his mother's wish and stayed a gifted amateur violinist all his life.
- He was not a bad pupil: good marks in nearly all subjects at school in Munich, but he hated regimentation and clashed with teachers. At fifteen he left the school because he felt stifled. His parents had moved to Milan; after discussion he was allowed to continue studies in more liberal German-speaking Switzerland. He was gifted at mathematics, studied at a university in Zurich, and met Mileva Maric, a clever Serb (Zurich was one of the few places where women could get degrees). He saw her as an ally against the philistines, and they wrote loving letters mixing science with tenderness.
- 1900: graduate, unemployed; teaching assistant and private lessons; in 1902 a technical expert at the patent office in Bern, where he secretly developed his own ideas and joked that his desk drawer was the "bureau of theoretical physics". In 1905 he published four ground-breaking papers, including the Special Theory of Relativity (time and distance are not absolute; two accurate clocks can differ if one moves very fast) and E = mc squared (energy, mass and the speed of light).
- Private life: his mother opposed Mileva (three years older, "a book like you"). They married in January 1903, had two sons, the marriage faltered and ended in divorce in 1919, the year he married his cousin Elsa. 1915: General Theory of Relativity (a new interpretation of gravity); an eclipse in 1919 proved his calculation of the bending of starlight; newspapers called it a scientific revolution. Nobel Prize for Physics in 1921.
- 1933: when the Nazis came to power he emigrated to the USA. After nuclear fission was discovered in Berlin (1938), at a colleague's urging he wrote to President Roosevelt on 2 August 1939 warning about a bomb of great destructive power. The USA built the atomic bomb and used it on Hiroshima and Nagasaki in August 1945. Einstein was deeply shaken, wrote a public letter to the United Nations proposing a world government (it had no impact), and campaigned for peace, democracy and an end to the arms buildup. He died in 1955 aged 76, remembered as a visionary and world citizen as much as a scientific genius.
- Themes: genius is not always recognised early; great people have ordinary human sides; curiosity, independence, rebellion against rigid schooling, and responsibility of scientists; peace.
- Text features: matching paragraph headings, chronological order, participial phrases (-ing phrases that add information, e.g. "maintaining this skill throughout his life"), writing a newspaper report (headline, byline, place/date, introduction, details, conclusion; passives for past action, present tense for statements), dictation of two anecdotes (Chaplin and Einstein; Einstein and the telephone directory).
- Paragraph headings answers (for the AI to check): (i) Einstein's equation: 9 (E = mc squared paragraph, the one already given as done); (ii) Einstein meets his future wife: 7; (iii) the making of a violinist: 3; (iv) Mileva and Einstein's mother: 10; (v) a letter that launched the arms race: 15; (vi) a desk drawer full of ideas: 8; (vii) marriage and divorce: 11. Students should check these against their own book numbering if the paragraph numbering differs.`,
      sections: [
        { title: "Thinking about the Text (I): Paragraph headings", questions: [
          { id: "en9c4-p1", no: 1, text: "Write the number(s) of the paragraph(s) for each heading. The first one is done for you: (i) Einstein's equation: 9.",
            parts: ["(i) Einstein's equation (9)", "(ii) Einstein meets his future wife", "(iii) The making of a violinist", "(iv) Mileva and Einstein's mother", "(v) A letter that launched the arms race", "(vi) A desk drawer full of ideas", "(vii) Marriage and divorce"] }
        ] },
        { title: "Thinking about the Text (II)", questions: [
          { id: "en9c4-t1", no: 1, text: "Who had these opinions about Einstein? (i) He was boring. (ii) He was stupid and would never succeed in life. (iii) He was a freak." },
          { id: "en9c4-t2", no: 2, text: "Explain what the reasons for the following are.", parts: ["(i) Einstein leaving the school in Munich for good.", "(ii) Einstein wanting to study in Switzerland rather than in Munich.", "(iii) Einstein seeing in Mileva an ally.", "(iv) What do these tell you about Einstein?"] },
          { id: "en9c4-t3", no: 3, text: "What did Einstein call his desk drawer at the patent office? Why?" },
          { id: "en9c4-t4", no: 4, text: "Why did Einstein write a letter to Franklin Roosevelt?" },
          { id: "en9c4-t5", no: 5, text: "How did Einstein react to the bombing of Hiroshima and Nagasaki?" },
          { id: "en9c4-t6", no: 6, text: "Why does the world remember Einstein as a 'world citizen'?" },
          { id: "en9c4-t7", no: 7, text: "Arrange these facts from Einstein's life in chronological order: he publishes his special theory of relativity; he is awarded the Nobel Prize in Physics; he writes to President Roosevelt warning about Germany building an atomic bomb; he attends a high school in Munich; his family moves to Milan; he is born in Ulm; he joins a university in Zurich and meets Mileva; he dies; he provides a new interpretation of gravity; tired of the regimentation, he withdraws from school; he works in a patent office as a technical expert; when Hitler comes to power he leaves Germany for the United States." }
        ] },
        { title: "Thinking about Language", questions: [
          { id: "en9c4-g1", no: 1, text: "Choose the word from the brackets which can replace the italicised words.",
            parts: ["1. A few years later, the marriage faltered. (failed, broke, became weak)", "2. Einstein was constantly at odds with people at the university. (on bad terms, in disagreement, unhappy)", "3. The newspapers proclaimed his work as 'a scientific revolution'. (declared, praised, showed)", "4. Einstein got ever more involved in politics, agitating for an end to the arms buildup. (campaigning, fighting, supporting)", "5. At the age of 15, Einstein felt so stifled that he left the school for good. (permanently, for his benefit, for a short time)", "6. The discovery of nuclear fission in Berlin had American physicists in an uproar. (in a state of commotion, full of criticism, in a desperate state)", "7. Science wasn't the only thing that appealed to the dashing young man with the walrus moustache. (interested, challenged, worried)"] },
          { id: "en9c4-g2", no: 2, text: "Participial phrases: complete each sentence with a suitable participial phrase using the information in brackets.",
            parts: ["1. ____, the firefighters finally put out the fire. (They worked round the clock.)", "2. She watched the sunset above the mountain, ____. (She noticed the colours blending softly into one another.)", "3. The excited horse pawed the ground rapidly, ____. (While it neighed continually.)", "4. ____, I found myself in Bangalore, instead of Benaras. (I had taken the wrong train.)", "5. ____, I was desperate to get to the bathroom. (I had not bathed for two days.)", "6. The stone steps, ____, needed to be replaced. (They were worn down.)", "7. The actor received hundreds of letters from his fans, ____. (They asked him to send them his photograph.)"] }
        ] },
        { title: "Writing and Dictation", questions: [
          { id: "en9c4-w1", no: 1, text: "Writing: Use these notes to write a newspaper report of four paragraphs (what was unearthed, who unearthed it and when, what the document contained, where it will be kept). Begin: 'Student Unearths Einstein Manuscript'. Notes: 21 August 2005; original handwritten manuscript of Albert Einstein unearthed; student Rowdy Boeynik, University of the Netherlands; researching papers of an old friend of Einstein; Einstein's fingerprints on the papers; 16-page document dated 1924; Einstein's work on behaviour of atoms at low temperature, now known as the Bose-Einstein condensation; to be kept at Leyden University, where Einstein received the Nobel Prize." }
        ] },
        { title: "Important Exam Questions", questions: [
          { id: "en9c4-x1", no: 1, text: "Describe Einstein's childhood and school days." },
          { id: "en9c4-x2", no: 2, text: "Write a short character sketch of Albert Einstein." },
          { id: "en9c4-x3", no: 3, text: "What was Einstein's contribution to science? Mention the work of 1905, 1915 and 1921." },
          { id: "en9c4-x4", no: 4, text: "How did Einstein get involved in politics and peace work in his later years?" },
          { id: "en9c4-x5", no: 5, text: "Why is the chapter titled 'A Truly Beautiful Mind'?" }
        ] }
      ]
    },
    {
      no: 5, title: "The Snake and the Mirror", kind: "Beehive · Prose", author: "Vaikom Muhammad Basheer",
      words: [
        ["meagre", "small in quantity"],
        ["solitary", "single, only one"],
        ["gable", "the upper part of a wall below a sloping roof"],
        ["homeopath", "a doctor who practises homeopathy"],
        ["simultaneous", "happening at the same time"],
        ["coiled", "wound round in a circle or spiral"],
        ["lurked", "stayed hidden, ready to attack"],
        ["slithered", "slid along smoothly like a snake"],
        ["granite", "a very hard rock"],
        ["vermilion", "a bright red powder used for marking the forehead"]
      ],
      context: `Chapter 5 "The Snake and the Mirror" (prose, Beehive, by Vaikom Muhammad Basheer, translated from Malayalam by V. Abdulla). Notes for the AI, written in our own words. Do NOT reproduce the story's lines; quote at most a few words.
- Frame: a homeopath doctor tells friends a story after asking if a cobra has ever coiled round their bodies. Setting: a hot summer night, about ten o'clock, in his small rented room with no electricity, with a tiled roof, a beam, and rats running overhead. He had newly started practice, earned little and had about sixty rupees, a few clothes and a single black coat.
- He takes out the Materia Medica, but is tempted by a mirror on the table. He is vain and unmarried, so he combs his hair, then makes two "earth-shaking" decisions: to shave daily and grow a thin moustache, and to keep an attractive smile always, all to look handsome (he is, after all, a bachelor and a doctor). Every time he hears a noise from above. He then dreams of marrying a rich woman doctor with a good practice, and she must be fat so that she cannot run after him if he needs to run away. After this the noises from above stop.
- A dull thud, and a fat cobra falls on his shoulder, then coils round his left arm above the elbow, its hood spread, head three or four inches from his face. He is turned to stone but his mind races. He feels God's presence and imagines writing "O God" outside his heart. The arm hurts as if crushed by a rod of molten fire. He realises that he has no medicine and that he is only a poor, foolish and stupid doctor, and he smiles feebly at himself.
- The snake looks into the mirror at its reflection, as if admiring its own beauty. It unwinds, slithers over his lap and onto the table towards the mirror. The doctor, now "flesh and blood" again, quietly leaves, leaps into the yard and runs away to a friend's house. Next morning a thief had taken nearly everything, leaving only the doctor's dirty vest. He never saw the snake again: it was "taken with its own beauty". His real wife is thin and reedy and a sprinter, not fat.
- Humour: the contrast between his dreams (handsome, rich fat wife) and reality (poor, scared, thin wife); his vain thoughts in front of the mirror versus the terror when the snake coils round him; the vain snake; the thief who left the vest. Style: first-person narration with an interrupted frame story, understatement and self-mockery.
- Sentences showing fear: "I was turned to stone", "the arm was beginning to be drained of strength", writing "O God". Pride in appearance: "attractive smile", "bachelor and a doctor". Humour: the thief's cleanliness joke, the snake's moustache/eye shadow/vermilion. No longer afraid: "I was suddenly a man of flesh and blood" and the smile at himself. (Exercise on which sentences show a, b, c, d.)
- Grammar in this chapter: expressions of fear (scared out of my wits, got a fright, jumped out of his skin, hair stand on end, paralysed with fear, not moving a muscle); reported questions (if/whether for yes-no questions; why/when/where/how for wh-questions; tense changes and pronoun/time word changes; reporting verbs ask, inquire, wonder). Translation: a translated text keeps content but style may differ (Murakami example, past versus present tense and sentence length).`,
      sections: [
        { title: "Thinking about the Text (I): Short paragraph (30-40 words)", questions: [
          { id: "en9c5-t1", no: 1, text: "'The sound was a familiar one.' What sound did the doctor hear? What did he think it was? How many times did he hear it? (Find the places in the text.) When and why did the sounds stop?" },
          { id: "en9c5-t2", no: 2, text: "What two 'important' and 'earth-shaking' decisions did the doctor take while he was looking into the mirror?" },
          { id: "en9c5-t3", no: 3, text: "'I looked into the mirror and smiled,' says the doctor. A little later he says, 'I forgot my danger and smiled feebly at myself.' What is the doctor's opinion about himself when (i) he first smiles, and (ii) he smiles again? In what way do his thoughts change in between, and why?" }
        ] },
        { title: "Thinking about the Text (II): Humour", questions: [
          { id: "en9c5-h1", no: 1, text: "This story about a frightening incident is narrated in a humorous way. What makes it humorous? Think of the contrasts between dreams and reality. Write short paragraphs on each of these:",
            parts: ["1. (i) The kind of person the doctor is (money, possessions) (ii) The kind of person he wants to be (appearance, ambition)", "2. (i) The person he wants to marry (ii) The person he actually marries", "3. (i) His thoughts when he looks into the mirror (ii) His thoughts when the snake is coiled around his arm"] },
          { id: "en9c5-h2", no: 2, text: "Which of these sentences tell you that the author (a) was afraid of the snake, (b) was proud of his appearance, (c) had a sense of humour, (d) was no longer afraid of the snake?",
            parts: ["1. I was turned to stone.", "2. I was no mere image cut in granite.", "3. The arm was beginning to be drained of strength.", "4. I tried in my imagination to write in bright letters outside my little heart the words 'O God'.", "5. I didn't tremble. I didn't cry out.", "6. I looked into the mirror and smiled. It was an attractive smile.", "7. I was suddenly a man of flesh and blood.", "8. I was after all a bachelor, and a doctor too on top of it!", "9. The fellow had such a sense of cleanliness... The rascal could have taken it and used it after washing it with soap and water.", "10. Was it trying to make an important decision about growing a moustache or using eye shadow and mascara or wearing a vermilion spot on its forehead?"] }
        ] },
        { title: "Thinking about Language", questions: [
          { id: "en9c5-g1", no: 1, text: "Expressions used to show fear: complete the sentences from the story. 1. I was turned ____. 2. I sat there holding ____. 3. In the light of the lamp I sat there like ____." },
          { id: "en9c5-g2", no: 2, text: "Match the meanings (very frightened; too scared to move; frightened by something that happens suddenly; makes another feel frightened) with the expressions in italics. The first is done: 'scared out of my wits = very frightened'.",
            parts: ["1. I knew a man was following me, I was scared out of my wits.", "2. I got a fright when I realised how close I was to the cliff edge.", "3. He nearly jumped out of his skin when he saw the bull coming towards him.", "4. You really gave me a fright when you crept up behind me like that.", "5. Wait until I tell his story, it will make your hair stand on end.", "6. Paralysed with fear, the boy faced his abductors.", "7. The boy hid behind the door, not moving a muscle."] },
          { id: "en9c5-g3", no: 3, text: "Report these questions using if/whether or why/when/where/how/which/what.",
            parts: ["1. Meena asked her friend, \"Do you think your teacher will come today?\"", "2. David asked his colleague, \"Where will you go this summer?\"", "3. He asked the little boy, \"Why are you studying English?\"", "4. She asked me, \"When are we going to leave?\"", "5. Arun asked me, \"Have you finished reading the newspaper?\"", "6. Seema asked her, \"How long have you lived here?\"", "7. Sheila asked the children, \"Are you ready to do the work?\""] }
        ] },
        { title: "Speaking and Writing", questions: [
          { id: "en9c5-w1", no: 1, text: "Speaking: Using some of the fear expressions above, talk about an incident when you were very scared." },
          { id: "en9c5-w2", no: 2, text: "Try to rewrite the story without its humour, merely as a frightening incident. What details or parts of the story would you leave out?" },
          { id: "en9c5-w3", no: 3, text: "A newspaper photograph shows a monkey preening itself with a piece of mirror ('The Fairest of Them All'). Make up a story about what the monkey is thinking, or why it is looking into a mirror. Write a paragraph about it." },
          { id: "en9c5-w4", no: 4, text: "Compare the two translations of the opening of a Murakami novel on the tense of narration, short incomplete sentences and sentence length. Which do you like? Give reasons." }
        ] },
        { title: "Important Exam Questions", questions: [
          { id: "en9c5-x1", no: 1, text: "Write a character sketch of the doctor in 'The Snake and the Mirror'." },
          { id: "en9c5-x2", no: 2, text: "Why was the doctor 'turned to stone'? How did he escape from the snake?" },
          { id: "en9c5-x3", no: 3, text: "What happened to the doctor's room and belongings the next morning? What did the thief leave behind?" },
          { id: "en9c5-x4", no: 4, text: "Why does the doctor wish to marry a fat woman? What is his actual wife like?" },
          { id: "en9c5-x5", no: 5, text: "Summarise the story 'The Snake and the Mirror' in your own words." }
        ] }
      ]
    },
    {
      no: 6, title: "My Childhood", kind: "Beehive · Prose", author: "A. P. J. Abdul Kalam",
      words: [
        ["erstwhile", "former"],
        ["innate", "inborn; (a quality) in one's nature"],
        ["austere", "simple, strict and severe"],
        ["princely sum", "a generous amount (used here ironically for one anna)"],
        ["anna", "an old Indian coin, worth about six paise"],
        ["Allied Forces", "the armies of the U.K., U.S.A. and Russia in the Second World War"],
        ["orthodox", "keeping strictly to the old rules of a religion"],
        ["could not stomach", "could not tolerate"],
        ["downcast", "sad or depressed"],
        ["conviction", "a strong opinion or belief"],
        ["segregation", "keeping groups of people apart"],
        ["imminent", "about to happen"]
      ],
      context: `Chapter 6 "My Childhood" (prose, Beehive; an extract from Wings of Fire, the autobiography of A. P. J. Abdul Kalam, scientist and eleventh President of India from 2002). Notes for the AI, written in our own words. Do NOT reproduce the text; quote at most a few words.
- Kalam was born in a middle-class Tamil family in Rameswaram (Madras State) on Pamban Island. His father Jainulabdeen had little formal education or wealth but great innate wisdom and generosity of spirit; his mother Ashiamma fed many outsiders every day, more than the family members. Kalam describes himself as a short boy with undistinguished looks, born to tall, handsome parents. They lived in the ancestral pucca house of limestone and brick on Mosque Street. His austere father avoided inessential comforts, but all needs (food, medicine, clothes) were met, so it was a secure childhood materially and emotionally.
- At eight, when the Second World War broke out (1939), he collected tamarind seeds and sold them to a provision shop on Mosque Street for one anna a day: his first earning. Brother-in-law Jallaluddin told him war stories, which he traced in the Tamil paper Dinamani. The train halt at Rameswaram was suspended, so newspapers were thrown in bundles from the moving train; Kalam helped his cousin Samsuddin catch them and earned his first wages, with great pride. He inherited honesty and self-discipline from his father and kindness and faith in goodness from his mother.
- His three close friends, Ramanadha Sastry, Aravindan and Sivaprakasan, were from orthodox Hindu Brahmin families; no one felt any religious difference. Ramanadha Sastry was the son of the high priest of the Rameswaram temple and later became priest himself; Aravindan went into arranging transport for pilgrims; Sivaprakasan became a catering contractor for Southern Railways. Kalam's family arranged boats carrying the idols to the marriage site in the middle of the Rama Tirtha pond during the Shri Sita Rama Kalyanam ceremony. Bedtime stories from the Ramayana and the life of the Prophet came from his mother and grandmother.
- Incident 1: in class five a new teacher could not bear a Hindu priest's son sitting beside a Muslim boy (Kalam wore a cap) and sent Kalam to the back bench. Both boys were sad. Ramanadha Sastry's father, Lakshmana Sastry, called the teacher and told him not to spread social inequality and communal intolerance, and to apologise or leave the school and island. The teacher regretted it and reformed.
- Incident 2: his science teacher Sivasubramania Iyer, an orthodox Brahmin but a rebel against social barriers, invited Kalam home for a meal. His wife refused to serve a Muslim boy in her ritually pure kitchen. Iyer was not angry, served Kalam himself and ate beside him. He said that when you decide to change the system, such problems must be confronted. The next week the wife herself served Kalam inside the kitchen, showing that attitudes can change.
- Leaving Rameswaram: after the war, with freedom near and Gandhiji saying Indians would build their own India, Kalam asked his father's permission to study at the district headquarters in Ramanathapuram. His father, as if thinking aloud, said he knew Kalam had to go away to grow, asked whether the seagull does not fly across the sun alone and without a nest, and quoted Khalil Gibran (children are the sons and daughters of Life's longing for itself; they come through you but not from you). He meant that children must be free to follow their own path, and he said it to comfort the hesitant mother.
- Themes: communal harmony, tolerance and the role of good teachers and parents, humble beginnings, a child's early work, change of attitudes and breaking social barriers.
- Grammar: un-/in- prefixes for opposites (il-, ir-, im- variants), passive voice (be + past participle; by-phrase for doer when needed), exercises with passive sentences and passages (Nari Contractor and helmets; oil from seeds). Activity: "To Sir, with Love", Kalam's bird lesson from Sivasubramania Iyer, where theory was joined with a live example at the seashore.
- Opposites key (for the AI to check): inadequate, unacceptable, irregular, intolerant, undemanding, inactive, untrue, impermanent, unpatriotic, undisputed, inaccessible, incoherent, illogical, illegal, irresponsible, impossible.`,
      sections: [
        { title: "Thinking about the Text (I): One or two sentences", questions: [
          { id: "en9c6-t1", no: 1, text: "Where was Abdul Kalam's house?" },
          { id: "en9c6-t2", no: 2, text: "What do you think Dinamani is the name of? Give a reason for your answer." },
          { id: "en9c6-t3", no: 3, text: "Who were Abdul Kalam's school friends? What did they later become?" },
          { id: "en9c6-t4", no: 4, text: "How did Abdul Kalam earn his first wages?" },
          { id: "en9c6-t5", no: 5, text: "Had he earned any money before that? In what way?" }
        ] },
        { title: "Thinking about the Text (II): A short paragraph (about 30 words)", questions: [
          { id: "en9c6-s1", no: 1, text: "How does the author describe (i) his father, (ii) his mother, (iii) himself?" },
          { id: "en9c6-s2", no: 2, text: "What characteristics does he say he inherited from his parents?" }
        ] },
        { title: "Thinking about the Text (III): Two or three paragraphs", questions: [
          { id: "en9c6-l1", no: 1, text: "'On the whole, the small society of Rameswaram was very rigid in terms of the segregation of different social groups,' says the author.",
            parts: ["(i) Which social groups does he mention? Were these groups easily identifiable (for example, by the way they dressed)?", "(ii) Were they aware only of their differences or did they also naturally share friendships and experiences? (Think of the bedtime stories in Kalam's house; of who his friends were; and of what used to take place in the pond near his house.)", "(iii) The author speaks both of people who were very aware of the differences among them and those who tried to bridge these differences. Can you identify such people in the text?", "(iv) Narrate two incidents that show how differences can be created, and also how they can be resolved. How can people change their attitudes?"] },
          { id: "en9c6-l2", no: 2, text: "Why did Abdul Kalam want to leave Rameswaram? What did his father say to this? What do you think his words mean? Why do you think he spoke those words?" }
        ] },
        { title: "Thinking about Language", questions: [
          { id: "en9c6-g1", no: 1, text: "Find the sentences in the text where these words occur: erupt, surge, trace, undistinguished, casualty. Look them up in a dictionary. What things can erupt? What things can surge? What are the meanings of trace and which is closest to the text? What must undistinguished mean?" },
          { id: "en9c6-g2", no: 2, text: "Match the phrases in Column A with their meanings in Column B.",
            table: { head: ["A", "B"], rows: [["(i) broke out", "(a) an attitude of kindness, a readiness to give freely"], ["(ii) in accordance with", "(b) was not able to tolerate"], ["(iii) a helping hand", "(c) began suddenly in a violent way"], ["(iv) could not stomach", "(d) assistance"], ["(v) generosity of spirit", "(e) persons with power to make decisions"], ["(vi) figures of authority", "(f) according to a particular rule, principle or system"]] } },
          { id: "en9c6-g3", no: 3, text: "Form the opposites by prefixing un- or in- (il-, ir-, im- are also forms of in-).", parts: ["adequate", "acceptable", "regular", "tolerant", "demanding", "active", "true", "permanent", "patriotic", "disputed", "accessible", "coherent", "logical", "legal", "responsible", "possible"] },
          { id: "en9c6-g4", no: 4, text: "Rewrite the sentences, changing the verbs in brackets into the passive form.",
            parts: ["1. In yesterday's competition the prizes (give away) by the Principal.", "2. In spite of financial difficulties, the labourers (pay) on time.", "3. On Republic Day, vehicles (not allow) beyond this point.", "4. Second-hand books (buy and sell) on the pavement every Saturday.", "5. Elections to the Lok Sabha (hold) every five years.", "6. Our National Anthem (compose) Rabindranath Tagore."] },
          { id: "en9c6-g5", no: 5, text: "Rewrite the paragraph 'How Helmets Came To Be Used in Cricket' using the correct form of the verbs in brackets (Nari Contractor was seriously injured and collapsed; helmets were not worn; and so on)." },
          { id: "en9c6-g6", no: 6, text: "Rewrite the paragraph 'Oil from Seeds' using the correct (passive) form of the verbs in brackets (Vegetable oils are made from seeds and fruits; oil is produced from cotton seeds...)." }
        ] },
        { title: "Speaking and Writing", questions: [
          { id: "en9c6-w1", no: 1, text: "Speaking: Discuss and find out what other people think about 'Career Building Is the Only Goal of Education' and 'Getting a Good Job Is More Important than Being a Good Human Being'. Ask friends, seniors and parents, and report their opinions." },
          { id: "en9c6-w2", no: 2, text: "Think and write a short account of what life in Rameswaram in the 1940s must have been like. (Were people rich or poor? Hard working or lazy? Hopeful of change, or resistant to it?)" }
        ] },
        { title: "Important Exam Questions", questions: [
          { id: "en9c6-x1", no: 1, text: "Describe Abdul Kalam's family and childhood in Rameswaram." },
          { id: "en9c6-x2", no: 2, text: "How did Kalam's teacher Sivasubramania Iyer try to break social barriers?" },
          { id: "en9c6-x3", no: 3, text: "What did Ramanadha Sastry's father do when the new teacher sent Kalam to the back bench? What was the result?" },
          { id: "en9c6-x4", no: 4, text: "What is the central idea of the lesson 'My Childhood'?" },
          { id: "en9c6-x5", no: 5, text: "Explain: 'Does the seagull not fly across the sun, alone and without a nest?'" }
        ] }
      ]
    },
    {
      no: 7, title: "Packing", kind: "Beehive · Prose", author: "Jerome K. Jerome",
      words: [
        ["uncanny", "strange, mysterious, difficult to explain"],
        ["potter about", "to spend time doing small unimportant things"],
        ["loll", "to sit or lie in a lazy, relaxed way"],
        ["slaving", "working very hard"],
        ["superintend", "to be in charge of; to supervise"],
        ["rummage", "to search by moving things around hurriedly or carelessly"],
        ["chaos", "complete confusion and disorder"],
        ["hamper", "a large basket for carrying food"],
        ["row", "a quarrel or an argument"],
        ["conceit", "here, great pride in oneself"],
        ["accomplish", "to finish successfully; to achieve"]
      ],
      context: `Chapter 7 "Packing" (prose, Beehive; an extract from Three Men in a Boat by Jerome K. Jerome, a humorous novel). Notes for the AI, written in our own words. Do NOT reproduce the text; quote at most a few words.
- Characters: the narrator Jerome (J.), his friends George and Harris, and the dog Montmorency (four characters including the dog).
- Story: before a trip, Jerome proudly says he knows more about packing than anyone and tells George and Harris to leave it all to him. They agree too readily: George sprawls in an armchair with a pipe, Harris puts his legs on the table and lights a cigar. Jerome had really meant to boss the job while they potter about under his directions, so he is irritated to see them idle while he works (he claims it is his energetic nature to superintend).
- Jerome packs the bag, sits on it and straps it; only then does Harris ask if the boots are in. They are not, and George laughs. Jerome repacks the boots, then worries about his toothbrush, which always troubles him on trips (he dreams about it). He empties the bag, searches in a hurry and finally finds it inside a boot. He repacks, then finds his tobacco pouch in the bag and has to reopen it again. At 10.05 pm the bag is done, and George and Harris say they will pack the hamper (the large basket of food and crockery). Harris says they will need to start in under twelve hours and thinks he and George had better do the rest; Jerome agrees and sits down to watch.
- George and Harris start by breaking a cup, then Harris packs strawberry jam on top of a tomato and squashes it, George treads on the butter, they upset salt, put pies at the bottom and heavy things on top, lose things they have just put down, and in one funny scene they lose the butter, which Harris has sat on, and finally pack it in the teapot. Montmorency, the dog, gets in the way on purpose (his ambition is to be in the way and be sworn at), puts his leg in the jam, worries the teaspoons and kills three of the lemons, pretending they were rats, before Harris tries to hit him with the frying pan.
- The packing is finished at 12.50. They go to bed; Harris sleeps with Jerome. They quarrel about wake-up time (Harris says seven, Jerome six, they settle on half past six) and find that George has already fallen asleep, so they put the bath where he will tumble into it in the morning.
- Humour: Jerome's pride in his packing versus his many mistakes; his self-praise and complaint about lazy friends; exaggeration and understatement; the butter that cannot be found; the dog's "ambition"; the comic narration in first person. Pointers from the teacher notes: the toothbrush found in a boot, tomatoes squashed by Harris, Montmorency, and the opening line about knowing more about packing than any person living.
- Who is the best or worst packer: students may argue; in the text Jerome packs the bag with mistakes (forgets boots, toothbrush, tobacco pouch), but is the only one with some success, while George and Harris are said to be among the worst packers in the world (Jerome says Harris is the worst except George). The narrator is biased and an unreliable judge of himself.
- Language: noun phrases and verb phrases (rummage, slave), the bare form of the verb for commands, directions, dos and don'ts, instructions (recipe for fruit salad); proverbs (Look before you leap, Live and let live, Don't make a mountain out of a molehill, Don't put all your eggs in one basket); "had better" for advice, order, threat. Activity: collecting instructions and directions from notice boards and pamphlets.
- Match answers (for the AI): slaving (viii) working hard; chaos (vi); rummage (v); scrape out (ii); stumble over/tumble into (vii); accomplish (iv); uncanny (iii); row (i). The Traffic Jam paragraph answers: chaos; getting into a row (arguing); slaving (away); accomplished.`,
      sections: [
        { title: "Thinking about the Text (I): Short paragraph (30-40 words)", questions: [
          { id: "en9c7-t1", no: 1, text: "How many characters are there in the narrative? Name them. (Don't forget the dog!)" },
          { id: "en9c7-t2", no: 2, text: "Why did the narrator (Jerome) volunteer to do the packing?" },
          { id: "en9c7-t3", no: 3, text: "How did George and Harris react to this? Did Jerome like their reaction?" },
          { id: "en9c7-t4", no: 4, text: "What was Jerome's real intention when he offered to pack?" },
          { id: "en9c7-t5", no: 5, text: "What did Harris say after the bag was shut and strapped? Why do you think he waited till then to ask?" },
          { id: "en9c7-t6", no: 6, text: "What 'horrible idea' occurred to Jerome a little later?" },
          { id: "en9c7-t7", no: 7, text: "Where did Jerome finally find the toothbrush?" },
          { id: "en9c7-t8", no: 8, text: "Why did Jerome have to reopen the packed bag?" },
          { id: "en9c7-t9", no: 9, text: "What did George and Harris offer to pack and why?" },
          { id: "en9c7-t10", no: 10, text: "While packing the hamper, George and Harris do a number of foolish and funny things. Tick the statements that are true: (i) They started with breaking a cup. (ii) They also broke a plate. (iii) They squashed a tomato. (iv) They trod on the butter. (v) They stepped on a banana. (vi) They put things behind them, and couldn't find them. (vii) They stepped on things. (viii) They packed the pictures at the bottom and put heavy things on top. (ix) They upset almost everything. (x) They were very good at packing." }
        ] },
        { title: "Thinking about the Text (II)", questions: [
          { id: "en9c7-m1", no: 1, text: "What does Jerome say was Montmorency's ambition in life? What do you think of Montmorency and why?" }
        ] },
        { title: "Thinking about the Text (III): Two or three paragraphs (100-150 words)", questions: [
          { id: "en9c7-l1", no: 1, text: "Of the three, Jerome, George and Harris, who do you think is the best or worst packer? Support your answer with details from the text." },
          { id: "en9c7-l2", no: 2, text: "How did Montmorency 'contribute' to the packing?" },
          { id: "en9c7-l3", no: 3, text: "Do you find this story funny? What are the humorous elements in it? (Pick out at least three, think about what happens, as well as how it is described.)" }
        ] },
        { title: "Thinking about Language", questions: [
          { id: "en9c7-g1", no: 1, text: "Match the words or phrases in Column A with their meanings in Column B.",
            table: { head: ["A", "B"], rows: [["1. slaving", "(i) a quarrel or an argument"], ["2. chaos", "(ii) remove something from inside another thing using a sharp tool"], ["3. rummage", "(iii) strange, mysterious, difficult to explain"], ["4. scrape out", "(iv) finish successfully, achieve"], ["5. stumble over, tumble into", "(v) search for something by moving things around hurriedly or carelessly"], ["6. accomplish", "(vi) complete confusion and disorder"], ["7. uncanny", "(vii) fall, or step awkwardly while walking"], ["8. (to have or get into) a row", "(viii) working hard"]] } },
          { id: "en9c7-g2", no: 2, text: "Use suitable words or phrases from Column A to complete the paragraph 'A Traffic Jam': During power cuts, when traffic lights go off, there is utter ____ at crossroads. Drivers add to the confusion by ____ over their right of way, and nearly come to blows. Sometimes passers-by, seeing a few policemen at ____ regulating traffic, step in to help. This gives them a feeling of having ____ something." },
          { id: "en9c7-g3", no: 3, text: "Work in pairs. Give (i) two commands to your partner, (ii) two dos and don'ts to a new student in your class, (iii) directions to get to each other's houses, (iv) instructions for moving the body in an exercise or a dance, or for cooking something." },
          { id: "en9c7-g4", no: 4, text: "Fill in the blanks in the proverb table and add a few more: Positive: Save for a rainy day; Make hay while the sun shines; ____ before you leap; ____ and let live. Negative: Don't cry over spilt milk; Don't put the cart before the horse; Don't make a mountain out of a molehill (blank); Don't put all your eggs in one basket (blank)." },
          { id: "en9c7-g5", no: 5, text: "Complete the paragraph with tips for packing: 'First pack all the heavy items, especially the ones you don't need right away. Then ...' Use words like Then, Next, Now, Remember, Don't forget, At last/Finally." },
          { id: "en9c7-g6", no: 6, text: "The words 'had better' are used for advice, an order and a threat. Work in pairs to give each other advice, orders or suggestions, or even to threaten each other. Imagine your partner (1) hasn't returned a book to the library, (2) has forgotten to bring lunch, (3) hasn't got enough change for bus fare, (4) has found out a secret about you, (5) has misplaced your English textbook." }
        ] },
        { title: "Important Exam Questions", questions: [
          { id: "en9c7-x1", no: 1, text: "Write a character sketch of Jerome, the narrator of 'Packing'." },
          { id: "en9c7-x2", no: 2, text: "Describe how George and Harris packed the hamper." },
          { id: "en9c7-x3", no: 3, text: "Write a short note on Montmorency." },
          { id: "en9c7-x4", no: 4, text: "What are the humorous elements in the story 'Packing'?" },
          { id: "en9c7-x5", no: 5, text: "Why did Jerome say 'I rather pride myself on my packing'? Did he really pack well?" }
        ] }
      ]
    },
    {
      no: 8, title: "Reach for the Top", kind: "Beehive · Prose", author: "Santosh Yadav; Maria Sharapova (newspaper profile)",
      words: [
        ["affluent", "wealthy"],
        ["rational", "based on reason; sensible"],
        ["prevailing", "existing at a particular time; usual"],
        ["urge", "a strong desire arising from within"],
        ["endurance", "the power to bear difficulty or pain without falling ill"],
        ["culmination", "the highest or final point"],
        ["annals", "a record of events year by year; history"],
        ["fervent", "having strong and sincere feelings"],
        ["disarming", "removing suspicion; making you feel friendly"],
        ["pinnacle", "the highest point; the summit"],
        ["meteoric", "very fast and successful"],
        ["steadfastly", "firmly, without changing"]
      ],
      context: `Chapter 8 "Reach for the Top" (prose, Beehive; two biographical pieces). Part I: Santosh Yadav. Part II: Maria Sharapova. Notes for the AI, written in our own words. Do NOT reproduce the text; quote at most a few words.
PART I, Santosh Yadav:
- She is the only woman in the world to have scaled Mount Everest twice. She was born in Joniyawas village, Rewari district, Haryana, the sixth child and the only girl among five brothers. A travelling holy man blessed her mother and assumed she wanted a son, but Santosh's grandmother said they did not want a son, which surprised him. The name Santosh means contentment, but she was never content with a traditional life. She liked shorts when other girls wore traditional dress, and she said that if she chose a correct, rational path, others would have to change, not her.
- Her parents were affluent landowners who could afford good schools in Delhi, but by family custom she had to attend the local village school. At sixteen, when village girls married, she refused early marriage and threatened never to marry unless she got a proper education. She left home, enrolled in a school in Delhi, and said she would earn money by part-time work to pay fees; her parents then agreed to pay. This shows her determination and courage.
- She went to Maharani College, Jaipur, living at Kasturba Hostel facing the Aravalli Hills. She watched villagers vanish up the hill, went to check it out and met mountaineers, who motivated her to take up climbing. She saved money and joined a course at the Nehru Institute of Mountaineering, Uttarkashi, going straight from college without her father's permission, so she wrote him a letter of apology.
- She went on an expedition every year. In 1992, only four years after she began climbing, aged barely twenty, she scaled Mt Everest, the youngest woman in the world to do it. She showed concern for team-mates: she cared for a dying climber at the South Col (unsuccessfully) and saved Mohan Singh by sharing her own oxygen. Within twelve months she joined an Indo-Nepalese Women's Expedition and climbed Everest a second time, setting a record as the only woman to do so, and was awarded the Padmashri. At the summit, she unfurled the Indian tricolour; the feeling was indescribable, a spiritual moment, and she was proud to be Indian. She is a fervent environmentalist who brought down 500 kg of garbage from the Himalayas.
PART II, Maria Sharapova:
- A Siberian-born Russian, she became world number one in women's tennis on 22 August 2005 (aged eighteen), four years after turning professional, and had won Wimbledon in 2004. Before her tenth birthday, she was sent with her father Yuri to train in Florida, USA; her mother Yelena had to stay in Siberia for two years because of visa restrictions. She felt very lonely, but this made her mentally tough and determined: she never thought of quitting, because when you come from nothing you are very hungry and determined.
- She speaks with an American accent but proudly says she is Russian and would play for Russia at the Olympics. Hobbies: fashion, singing, dancing; she loves Arthur Conan Doyle novels; she likes evening gowns but also pancakes with chocolate spread and fizzy orange. She is highly competitive and says tennis is her job. She admits money is a motivation, but the most important thing is to become number one in the world.
- Comparison: both come from humble or ordinary beginnings (Santosh from a village; Maria from Siberia with little money), both left home young for their goals, both showed grit and patriotism. Parents: Santosh's parents first resisted but finally supported; Maria's parents sacrificed (father worked hard to pay for training, mother separated).
- Grammar: clauses of time and reason (when, because, ever since); combining pairs of sentences into one; dictation of "The Raincoat" (boy's faith); writing a speech for a girls' athletic meet; writing an article comparing top-ranked women tennis players by weeks at No. 1 (Steffi Graf 377 weeks, Chris Evert 362, Martina Navratilova 331, Martina Hingis 209, Monica Seles 178, Lindsay Davenport 82, Serena Williams 57, Justine Henin 45, Jennifer Capriati 17, Kim Clijsters 12, Venus Williams 11, Amelie Mauresmo 5, Maria Sharapova 1 at the time).
- Answers for the AI: the holy man was surprised because the grandmother said they did not want a son (1); at sixteen she left home for a Delhi school (4); she wrote an apology because she had joined the Uttarkashi course without her father's permission; the language items: assumed (1), rational (2), custom (3), urge (5), endurance (7).`,
      sections: [
        { title: "Part I: Thinking about the Text (I): One or two sentences", questions: [
          { id: "en9c8-a1", no: 1, text: "Why was the 'holy man' who gave Santosh's mother his blessings surprised? (para 1)" },
          { id: "en9c8-a2", no: 2, text: "Give an example to show that even as a young girl Santosh was not ready to accept anything unreasonable. (para 2)" },
          { id: "en9c8-a3", no: 3, text: "Why was Santosh sent to the local school? (para 3)" },
          { id: "en9c8-a4", no: 4, text: "When did she leave home for Delhi, and why? (para 4)" },
          { id: "en9c8-a5", no: 5, text: "Why did Santosh's parents agree to pay for her schooling in Delhi? What mental qualities of Santosh are brought into light by this incident? (para 4)" }
        ] },
        { title: "Part I: Thinking about the Text (II): A short paragraph (about 30 words)", questions: [
          { id: "en9c8-b1", no: 1, text: "How did Santosh begin to climb mountains?" },
          { id: "en9c8-b2", no: 2, text: "What incidents during the Everest expedition show Santosh's concern for her team-mates?" },
          { id: "en9c8-b3", no: 3, text: "What shows her concern for the environment?" },
          { id: "en9c8-b4", no: 4, text: "How does she describe her feelings at the summit of the Everest?" },
          { id: "en9c8-b5", no: 5, text: "Santosh Yadav got into the record books both times she scaled Mt Everest. What were the reasons for this?" }
        ] },
        { title: "Part I: Thinking about the Text (III) and Vocabulary", questions: [
          { id: "en9c8-c1", no: 1, text: "Complete the following statements.", parts: ["1. From her room in Kasturba Hostel, Santosh used to ____", "2. When she finished college, Santosh had to write a letter of apology to her father because ____", "3. During the Everest expedition, her seniors in the team admired her ____ while ____ endeared her to fellow climbers."] },
          { id: "en9c8-c2", no: 2, text: "Pick out words from the text that mean the same as: 1. took to be true without proof (para 1); 2. based on reason; sensible; reasonable (para 2); 3. the usual way of doing things (para 3); 4. a strong desire arising from within (para 5); 5. the power to endure, without falling ill (para 7)." }
        ] },
        { title: "Part II: Maria Sharapova", questions: [
          { id: "en9c8-d1", no: 1, text: "Why was Maria sent to the United States? Why didn't her mother go with her?" },
          { id: "en9c8-d2", no: 2, text: "What are Maria's hobbies? What does she like?" },
          { id: "en9c8-d3", no: 3, text: "What motivates Maria to keep going?" },
          { id: "en9c8-d4", no: 4, text: "Working in small groups, complete a table comparing Santosh Yadav and Maria Sharapova on: 1. their humble beginning; 2. their parents' approach; 3. their will power and strong desire to succeed; 4. evidence of their mental toughness; 5. their patriotism.",
            table: { head: ["Points of comparison/contrast", "Santosh Yadav", "Maria Sharapova"], rows: [["1. Their humble beginning", "", ""], ["2. Their parents' approach", "", ""], ["3. Their will power and strong desire to succeed", "", ""], ["4. Evidence of their mental toughness", "", ""], ["5. Their patriotism", "", ""]] } }
        ] },
        { title: "Thinking about Language", questions: [
          { id: "en9c8-g1", no: 1, text: "Identify the two parts in each sentence by underlining the part that gives the information in brackets.",
            parts: ["1. Where other girls wore traditional Indian dresses, Santosh preferred shorts. (Contrasts her dress with that of others)", "2. She left home and got herself enrolled in a school in Delhi. (Tells us what happened after the first action.)", "3. She decided to fight the system when the right moment arrived. (Tells us when she was going to fight the system.)", "4. Little Maria had not yet celebrated her tenth birthday when she was packed off to train in the United States. (Tells us when Maria was sent to the U.S.)"] },
          { id: "en9c8-g2", no: 2, text: "Rewrite each pair of sentences as one sentence.",
            parts: ["1. Grandfather told me about the old days. All books were printed on paper then.", "2. What do you do after you finish the book? Perhaps you just throw it away.", "3. He gave the little girl an apple. He took the computer apart.", "4. You have nothing. That makes you very determined.", "5. I never thought of quitting. I knew what I wanted."] }
        ] },
        { title: "Speaking and Writing", questions: [
          { id: "en9c8-w1", no: 1, text: "Imagine you are Santosh Yadav or Maria Sharapova, invited as chief guest to an All India Girls' Athletic Meet. Prepare a short speech to motivate the girls to think and dream big and make an effort to fulfil their dreams, not allowing difficulties or defeat to discourage them." },
          { id: "en9c8-w2", no: 2, text: "Write a short article for your school magazine comparing and contrasting the top-ranked women tennis players (using the table of weeks as No. 1). Mention qualities that may be responsible for their brief or long stay at the top." },
          { id: "en9c8-w3", no: 3, text: "Which of these words would you use to describe Santosh Yadav: contented, determined, resourceful, weak-willed, polite, adventurous, considerate, fearful, independent, pessimistic, patient, persevering? Find reasons in the text and write a couple of paragraphs describing Santosh's character." }
        ] },
        { title: "Important Exam Questions", questions: [
          { id: "en9c8-x1", no: 1, text: "Write a character sketch of Santosh Yadav." },
          { id: "en9c8-x2", no: 2, text: "How did Maria Sharapova reach the top of women's tennis? What sacrifices did she make?" },
          { id: "en9c8-x3", no: 3, text: "What qualities do Santosh Yadav and Maria Sharapova have in common?" },
          { id: "en9c8-x4", no: 4, text: "What is the central idea of the lesson 'Reach for the Top'?" },
          { id: "en9c8-x5", no: 5, text: "How did Santosh Yadav show humanity during the Everest expedition?" }
        ] }
      ]
    },
    {
      no: 9, title: "The Bond of Love", kind: "Beehive · Prose", author: "Kenneth Anderson",
      words: [
        ["wantonly", "for no good reason; cruelly and without need"],
        ["prostrate", "lying flat on the ground, face downwards"],
        ["scruff", "the back of the neck"],
        ["condiments", "spices and sauces that give flavour to food"],
        ["floundering", "struggling to move along"],
        ["hypodermic", "a needle used to give an injection under the skin"],
        ["stertorous", "noisy (as in snoring) breathing"],
        ["disdainfully", "with scorn, as if something is not worth notice"],
        ["curator", "the person in charge of a zoo or museum"],
        ["fretting", "worried or unhappy; not relaxed"],
        ["conjectured", "formed an opinion by guessing"],
        ["gnarled", "rough and twisted (like an old tree stump)"]
      ],
      context: `Chapter 9 "The Bond of Love" (prose, Beehive, by Kenneth Anderson, a hunter-turned-naturalist writer in India). Notes for the AI, written in our own words. Do NOT reproduce the text; quote at most a few words.
- Opening facts: sloth bears live in forests and grasslands in India, have shaggy hair and long muzzles, and feed mainly on termites, sucking them up with a tube made by their lips.
- Story: near sugarcane fields at Mysore, villagers drive away wild pigs by shooting. A sloth bear comes out panting and one of the author's companions shoots her. A baby bear that had been riding on her back runs around the body making pitiful noises. The author catches it by the scruff of the neck and takes it in a gunny-bag to Bangalore, giving it to his wife, who ties a ribbon on it and names it Bruno.
- Bruno drinks milk from a bottle and soon eats and drinks everything, including curry, sweets, ice cream, tea, beer and anything liquid. He becomes attached to the family's two Alsatian dogs and the tenants' children, runs into the kitchen and sleeps in the beds.
- Poisoning: Bruno eats barium carbonate rat poison in the library, becomes paralysed, and drags himself to the wife. The author rushes to a vet, who looks in the index of his medical books for the antidote. They inject 10 c.c. twice; after thirty minutes Bruno gets up and eats heartily. Another time he drinks about a gallon of old engine oil without ill effect.
- Playful Baba: the wife renames him Baba (Hindustani for small boy). He grows as big as the Alsatians and bigger, does tricks on command (wrestle, box, hold gun using a stick, and cradle his "baby", a stump of wood he hides in his straw bed). Because of the tenants' children he is kept chained most of the time. The family decides he is too big and gives him to the Mysore zoo (87 miles away). Everyone misses him, though relieved; the wife is inconsolable and fretful, the bear refuses food at the zoo. After three months she insists on visiting. Baba recognises her from a distance, howls with happiness, and stands on his head. She stays with him for three hours; at closing time both cry; even the curator and keepers are depressed.
- She asks the curator to return Baba; he says he is government property and needs the superintendent in Bangalore. After a tearful plea, the superintendent kindly agrees and lends a cage. The bear is brought back to Bangalore; coolies make an island 20 ft by 15 ft in the compound, surrounded by a dry pit (moat) 6 ft wide and 7 ft deep, with a wooden fowl-box to sleep in and his stump and bamboo gun. Baba is delighted and sits on her lap though fifteen months old and heavy. She crosses the moat on a rope loop tied to a mango tree branch. The author ends by asking who can say a sloth bear has no affection, memory or individual character.
- Theme: the bond of love between humans and wild animals; animals feel affection and pain of separation; the author's wry humour. Narrative present: the vet scene uses incomplete sentences and present tense for drama (dash back to the car, in goes the hypodermic).
- Grammar and other language: spellings with ie/ei (the rule "i before e except after c" with exceptions); silent letters; how to use an index (French Revolution and Third Estate pages 393, 404-405 etc.); adverbs (suddenly, wantonly, promptly); dictation of the grasshopper and ant story; points for discussion on pets and snake charmers.`,
      sections: [
        { title: "Thinking about the Text (I): Headings", questions: [
          { id: "en9c9-h1", no: 1, text: "Find the relevant paragraphs in the text to match the headings: An Orphaned Cub; Bruno's Food-chart; An Accidental Case of Poisoning; Playful Baba; Pain of Separation; Joy of Reunion; A Request to the Zoo; An Island in the Courtyard." }
        ] },
        { title: "Thinking about the Text (II): With reference to the story", questions: [
          { id: "en9c9-r1", no: 1, text: "'I got him for her by accident.'", parts: ["(i) Who says this?", "(ii) Who do 'him' and 'her' refer to?", "(iii) What is the incident referred to here?"] },
          { id: "en9c9-r2", no: 2, text: "'He stood on his head in delight.'", parts: ["(i) Who does 'he' refer to?", "(ii) Why was he delighted?"] },
          { id: "en9c9-r3", no: 3, text: "'We all missed him greatly: but in a sense we were relieved.'", parts: ["(i) Who does 'we all' stand for?", "(ii) Who did they miss?", "(iii) Why did they nevertheless feel relieved?"] }
        ] },
        { title: "Thinking about the Text (III): 30 to 40 words each", questions: [
          { id: "en9c9-s1", no: 1, text: "On two occasions Bruno ate/drank something that should not be eaten/drunk. What happened to him on these occasions?" },
          { id: "en9c9-s2", no: 2, text: "Was Bruno a loving and playful pet? Why, then, did he have to be sent away?" },
          { id: "en9c9-s3", no: 3, text: "How was the problem of what to do with Bruno finally solved?" }
        ] },
        { title: "Thinking about Language", questions: [
          { id: "en9c9-g1", no: 1, text: "Find these words in the lesson (they all have ie or ei): f__ld, ingred__nts, h__ght, mischiev__ous, fr__nds, __ghty-seven, rel__ved, p__ce. Then complete these with ei or ie: bel__ve, rec__ve, w__rd, __sure, s__ze, w__ght, r__gn, f__gn, gr__f, p__ce. Is the rule 'i before e except after c' true?" },
          { id: "en9c9-g2", no: 2, text: "Silent letters: learn the spelling of knock, wrestle, walk, wrong, knee, half, honest, daughter, hours, return, hornet, calm, could, sign, island, button, and underline the silent letters." },
          { id: "en9c9-g3", no: 3, text: "Using an index: (1) On which pages of Living World History will you find information about the French Revolution and the Third Estate? (2) Under which heading in an index of Poverty and Famines would you look for 'Food Security' and 'Minimum Support Price'? (3) From the entries of French's Index of Differential Diagnosis, find out whether the book discusses (i) bronchitis due to cigarette smoking, (ii) heart failure due to bronchitis, (iii) bronchitis in children." },
          { id: "en9c9-g4", no: 4, text: "The narrative present: rewrite the paragraph beginning 'A dash back to the car. Bruno still floundering about on his stumps...' in complete sentences, beginning 'The vet and I made a dash back to the car. Bruno was still floundering...'." },
          { id: "en9c9-g5", no: 5, text: "Adverbs: (i) Complete the sentences using a suitable adverb ending in -ly: (a) Rana does her homework ____. (b) It rains ____ in Mumbai in June. (c) He does his work ____. (d) The dog serves his master ____. (ii) Choose the most suitable adverb or adverbial phrase: (a) We should ____ get down from a moving train. (never, sometimes, often) (b) I was ____ in need of support after my poor performance. (badly, occasionally, sometimes) (c) Rita met with an accident. The doctor examined her ____. (suddenly, seriously, immediately)" }
        ] },
        { title: "Speaking and Writing", questions: [
          { id: "en9c9-w1", no: 1, text: "'Animals also feel the pleasure of love and the pain of separation.' Make a presentation by giving examples from your own experience." },
          { id: "en9c9-w2", no: 2, text: "'Pets have unique care and handling requirements and should only be kept by those with the commitment to understand and meet their needs.' Give your argument in support of or against this statement." },
          { id: "en9c9-w3", no: 3, text: "There is an on-going debate on whether snake charmers should continue in their profession. After reading the newspaper clipping (The Hindu, 16 June 2004), discuss in pairs or groups and write either for or against the profession of snake charmers." }
        ] },
        { title: "Important Exam Questions", questions: [
          { id: "en9c9-x1", no: 1, text: "How did Bruno come into the author's family?" },
          { id: "en9c9-x2", no: 2, text: "Describe how Bruno was saved from poisoning." },
          { id: "en9c9-x3", no: 3, text: "How did the author's wife get Baba back from the zoo?" },
          { id: "en9c9-x4", no: 4, text: "Describe the island that was made for Baba." },
          { id: "en9c9-x5", no: 5, text: "What is the central idea of 'The Bond of Love'?" }
        ] }
      ]
    },
    {
      no: 10, title: "Kathmandu", kind: "Beehive · Prose", author: "Vikram Seth",
      words: [
        ["proclaim", "to make known publicly or officially"],
        ["febrile", "feverish; hurried and restless"],
        ["hawkers", "people who sell goods by calling out in the street"],
        ["devotees", "people who are very religious and worship with love"],
        ["haven", "a safe place"],
        ["mercenary", "interested only in money"],
        ["brazier", "an open stove for burning charcoal"],
        ["nauseating", "sickening"],
        ["meditatively", "in a thoughtful, calm way"],
        ["offhanded", "casual, showing little interest"],
        ["commonality", "the state of sharing features with others"]
      ],
      context: `Chapter 10 "Kathmandu" (prose, Beehive; an extract from Vikram Seth's travelogue Heaven Lake, about a journey from China to India via Tibet and Nepal). Notes for the AI, written in our own words. Do NOT reproduce the text; quote at most a few words.
- Seth arrives in Kathmandu, takes a cheap room in the town centre and sleeps for hours. Next morning, with Mr Shah's son and nephew, he visits the two temples most sacred to Hindus and Buddhists.
- Pashupatinath (Hindu): a sign says entry only for Hindus. The mood is "febrile confusion": priests, hawkers, devotees, tourists, cows, monkeys, pigeons and dogs roam; worshippers elbow each other to reach the priest; a Nepalese princess appears and everyone bows and makes way; saffron-clad Westerners argue with a policeman to be allowed in; two monkeys fight, one jumps on a shivalinga and runs down to the holy Bagmati river, where a corpse is being cremated, washerwomen work and children bathe; wilted offerings are dropped from a balcony. A small shrine half sticks out of the stone platform on the bank: when it fully emerges, the goddess inside will escape and the Kaliyug (the evil age) will end.
- Baudhnath stupa (Buddhist): in contrast a sense of stillness, a huge white dome ringed by a road with small shops (many Tibetan immigrants selling felt bags, prints, silver jewellery), no crowds, a haven of quiet amid the busy streets.
- The city: Kathmandu is vivid, mercenary and religious, with small shrines to flower-decked gods along the narrowest, busiest streets; fruit sellers, flute sellers, postcard hawkers; shops selling Western cosmetics, film rolls, chocolate, copper utensils and antiques; film songs blaring from radios, car horns, bicycle bells, stray cows lowing at motorcycles, vendors shouting. Seth indulges himself: marzipan, roast corn-on-the-cob with salt, chilli and lemon, love-story comics, a Reader's Digest, washed down with Coca-Cola and a sickly orange drink.
- Route home: if he loved travel for its own sake he would go by bus and train to Patna, then sail up the Ganges past Benaras to Allahabad, then up the Yamuna past Agra to Delhi (the unused route to mark on the map). But he is tired and homesick (the last day of August), so he buys a Nepal Airlines ticket for the next day's flight.
- The flute seller: a man in the square with a pole bearing fifty or sixty bansuris sticking out like a porcupine's quills (cross-flutes and recorders). He plays slowly and thoughtfully, does not shout his wares like others, and sells casually, as if selling were incidental. The sound rises clearly above the noise. Seth finds it hard to leave: flute music is universal (reed neh, recorder, Japanese shakuhachi, bansuri, South American, Chinese flutes), the closest instrument to the human voice, with breath as its force. Hearing any flute draws one into the commonality of all mankind. He is surprised he is so affected, since after earlier long trips he had hardly noticed such details.
- Language: simple present used for narration (dramatic, immediate), for facts, universal truths and habitual actions; phrasal verbs with break (break out, break off, break down, break away, break up, break into); noun suffixes -ion/-tion; punctuation of the lion, tiger and elephant story; travelogue and diary writing (Agra diary notes).
- Answers for the AI: five flutes: reed neh, recorder, Japanese shakuhachi, bansuri, South American, Chinese flutes (any five); two temples: Pashupatinath and Baudhnath (stupa); "porcupine's quills" are the bansuris sticking from the flute seller's pole; "all this" refers to the marzipan, corn-on-the-cob, comics and the Reader's Digest. Phrasal verb answers: (i) break out (d), (ii) break off (a), (iii) break down (f), (iv) break away (e), (v) break up (b), (vi) break into (c).`,
      sections: [
        { title: "Thinking about the Text (I): One or two words or short phrases", questions: [
          { id: "en9c10-a1", no: 1, text: "Name the two temples the author visited in Kathmandu." },
          { id: "en9c10-a2", no: 2, text: "The writer says, 'All this I wash down with Coca Cola.' What does 'all this' refer to?" },
          { id: "en9c10-a3", no: 3, text: "What does Vikram Seth compare to the quills of a porcupine?" },
          { id: "en9c10-a4", no: 4, text: "Name five kinds of flutes." }
        ] },
        { title: "Thinking about the Text (II): A short paragraph", questions: [
          { id: "en9c10-b1", no: 1, text: "What difference does the author note between the flute seller and the other hawkers?" },
          { id: "en9c10-b2", no: 2, text: "What is the belief at Pashupatinath about the end of Kaliyug?" },
          { id: "en9c10-b3", no: 3, text: "The author has drawn powerful images and pictures. Pick out three examples each of (i) the atmosphere of 'febrile confusion' outside the temple of Pashupatinath, (ii) the things he sees, (iii) the sounds he hears." }
        ] },
        { title: "Thinking about the Text (III): 100-150 words each", questions: [
          { id: "en9c10-c1", no: 1, text: "Compare and contrast the atmosphere in and around the Baudhnath shrine with the Pashupatinath temple." },
          { id: "en9c10-c2", no: 2, text: "How does the author describe Kathmandu's busiest streets?" },
          { id: "en9c10-c3", no: 3, text: "'To hear any flute is to be drawn into the commonality of all mankind.' Why does the author say this?" }
        ] },
        { title: "Activity and Thinking about Language", questions: [
          { id: "en9c10-m1", no: 1, text: "On a map, mark the route to Delhi which the author thought of but did not take. Then find out the possible routes (by rail, road or air) from Kathmandu to New Delhi, Mumbai, Kolkata and Chennai." },
          { id: "en9c10-g1", no: 2, text: "Match the phrasal verbs in Column A with their meanings in Column B.",
            table: { head: ["A", "B"], rows: [["(i) break out", "(a) to come apart due to force"], ["(ii) break off", "(b) end a relationship"], ["(iii) break down", "(c) break and enter illegally; unlawful trespassing"], ["(iv) break away (from someone)", "(d) start suddenly (usually a fight, a war or a disease)"], ["(v) break up", "(e) to escape from someone's grip"], ["(vi) break into", "(f) stop working"]] } },
          { id: "en9c10-g2", no: 3, text: "Use the suffixes -ion or -tion to form nouns from: cremate, act, exhaust, invent, tempt, immigrate, direct, meditate, imagine, dislocate, associate, dedicate (make the necessary changes in spelling). Then fill in the blanks: (i) Mass literacy was possible only after the ____ of the printing machine. (ii) Ramesh is unable to tackle the situation as he lacks ____. (iii) I could not resist the ____ to open the letter. (iv) Hard work and ____ are the main keys to success. (v) The children were almost fainting with ____ after being made to stand in the sun." },
          { id: "en9c10-g3", no: 4, text: "Punctuation: use capital letters, full stops, question marks, commas and inverted commas in the paragraph beginning 'an arrogant lion was wandering through the jungle one day he asked the tiger who is stronger than you...'." },
          { id: "en9c10-g4", no: 5, text: "Simple present tense: fill in the blanks with the correct form of the verb in brackets (the heart pumping blood; the African lungfish digging a pit in a drought; the dialogue between Mahesh and Vipul about the class party)." }
        ] },
        { title: "Speaking and Writing", questions: [
          { id: "en9c10-w1", no: 1, text: "Discuss in class the shrines you have visited or know about. Speak about one of them." },
          { id: "en9c10-w2", no: 2, text: "Imagine you are giving an eyewitness account or a running commentary of (i) a game of football, cricket or hockey, or (ii) a parade (e.g. Republic Day). Speak a few sentences using the simple present and the present continuous." },
          { id: "en9c10-w3", no: 3, text: "Imagine you were with Vikram Seth at the Pashupatinath temple. Record in point form what you see when you reach the temple, what you see happening inside, what you do inside, what you see outside, and your impressions. Then write a diary entry for a travelogue." },
          { id: "en9c10-w4", no: 4, text: "Use the diary points of a January 2003 visit to Agra (Shatabdi Express at 6.15 a.m., a newly-married couple on the train, twisted alleys, dense traffic, vendors, the Taj Mahal in white marble changing colour with the light, its reflection in the pond, school-children, tourists, guides) to write a travelogue describing the visit to Agra and the Taj Mahal." }
        ] },
        { title: "Important Exam Questions", questions: [
          { id: "en9c10-x1", no: 1, text: "Describe the Pashupatinath temple as seen by Vikram Seth." },
          { id: "en9c10-x2", no: 2, text: "Why did Vikram Seth decide to take a flight back home instead of the longer route?" },
          { id: "en9c10-x3", no: 3, text: "Write a note on the flute seller in Kathmandu." },
          { id: "en9c10-x4", no: 4, text: "Why does the author find it difficult to tear himself away from the square?" },
          { id: "en9c10-x5", no: 5, text: "What is the central idea of the lesson 'Kathmandu'?" }
        ] }
      ]
    },
    {
      no: 11, title: "If I Were You", kind: "Beehive · Prose", author: "Douglas James",
      words: [
        ["cultured", "sophisticated and well mannered"],
        ["count on", "depend on; rely on"],
        ["engaged", "occupied; busy"],
        ["melodramatic", "exaggerated, over-dramatic"],
        ["inflection", "a change in the tone of voice"],
        ["wise guy", "(American) a person who pretends to know a lot"],
        ["dandy bus", "(informal) a fashionable vehicle"],
        ["gratuitous", "unnecessary and usually harmful"],
        ["dodge", "to avoid"],
        ["lucky break", "an unexpected opportunity for success"],
        ["frame", "(American) to make an innocent person look guilty"],
        ["Sunday-school teacher", "a Christian religious teacher who teaches on Sundays in church"]
      ],
      context: `Chapter 11 "If I Were You" (a one-act play, Beehive, by Douglas James). Notes for the AI, written in our own words. Do NOT reproduce the dialogue; quote at most a few words.
- Characters: Gerrard (a cultured man of about medium height, horn-rimmed glasses, living alone in a lonely cottage in Essex) and the Intruder (a flashily dressed criminal with a revolver). Setting: a small cottage interior with a table, chairs, a divan and a telephone, a cupboard, and Gerrard's packed travelling bag.
- Plot: Gerrard is on the phone and then packing a bag when the Intruder enters with a revolver. Gerrard stays calm and witty (he calls the situation melodramatic, supplies the word "nonchalant", and jokes), making the intruder angry. The Intruder interrogates him: lives alone? car? visitors? He says he is a jewel thief, wanted for murder after killing a policeman, and has heard that Gerrard is a mystery man who comes and goes and never sees tradespeople. He plans to kill Gerrard and take his identity (wear spectacles, wear his clothes, copy his posh voice), so he can live quietly and use the car.
- Gerrard says the Intruder will not kill him, and reveals his "big surprise": his habits are those of a criminal too. He claims that things went wrong for him, that he "said it with bullets" and got away, that police are close tonight, and shows the disguise outfit (false moustaches) in his bag. He suggests they escape together in his car. The Intruder, confused, half believes. A telephone rings; Gerrard says police are coming and tells him to go through to the garage. When the Intruder leans in to check the cupboard, Gerrard pushes him in, knocks the revolver away, locks the door, takes the gun and phones. He actually is a playwright: he says he cannot send the props in time for rehearsal, that the incident is "quite amusing" and he will put it in his next play, and asks the Sergeant (in the Public Bar) to come at once.
- Answers for exercise questions: "At last a sympathetic audience" is said by Gerrard (to the Intruder), ironically (sarcastic), pretending the Intruder wants to hear his life story, while the Intruder is actually interrogating him. The Intruder chooses Gerrard because Gerrard has a mysterious way of life, lives alone, sees no one, makes phone calls, goes away and returns, and resembles him in build, so he could take his place. "I said it with bullets" is said by Gerrard; it is a lie (he invented that he shot someone), told to make the Intruder believe he is also a criminal so he can trick him. Gerrard's profession: he is a playwright (the props, rehearsal, "my next play" at the end; earlier hints: melodramatic, "in most melodramas the villain...", his story-telling remarks). "You'll soon stop being smart" is said by the Intruder, because Gerrard is joking at the intruder's expense; he thinks fear of the gun and being hurt will stop it. "They can't hang me twice" is said by the Intruder, meaning he has nothing to lose: he is already wanted for murder, so another murder cannot worsen his punishment. "A mystery I propose to explain": why Gerrard comes and goes mysteriously, never sees tradespeople (he is supposedly a criminal too). "This is your big surprise": said twice in the play, first by the Intruder (when he says he is going to kill Gerrard) and then by Gerrard (when he says the Intruder will not kill him); the first surprise is the intended murder and identity theft; the second is that Gerrard claims to be a criminal like him, which is a trick.
- Irony: saying one thing and meaning another. Examples in the play: "Why, this is a surprise, Mr— er—" (pretends to welcome a guest, hides fear); "At last a sympathetic audience!" (pretending the intruder will listen to his life story); "A little harsh, isn't it?" (understatement about being killed); "I'm afraid jewels are few and far between in the wilds of Essex" (mocking); "You're not particularly decorative" (mocking); "Surprisingly few people take the trouble to visit me" (mocking the intruder's visit).
- Characters: Gerrard is clever, witty, cool, confident, humorous, nonchalant and quick-thinking; the Intruder is flashy, cunning but not as smart, arrogant, ruthless and gullible.
- Dictionary exercise: choose the right word: site (place of the accident) and ghastly; principal; continuously; effect; artist; collage; host; shake. Table words: sympathy (noun, adjective sympathetic, adverb sympathetically, verb sympathise), familiarity (familiar, familiarly, familiarise), comfort (comfortable/comforting, comfortably, comfort), care (careful/careless, carefully, care), surprise (surprised/surprising, surprisingly, surprise).`,
      sections: [
        { title: "Thinking about the Text (I)", questions: [
          { id: "en9c11-a1", no: 1, text: "'At last a sympathetic audience.'", parts: ["(i) Who says this?", "(ii) Why does he say it?", "(iii) Is he sarcastic or serious?"] },
          { id: "en9c11-a2", no: 2, text: "Why does the intruder choose Gerrard as the man whose identity he wants to take on?" },
          { id: "en9c11-a3", no: 3, text: "'I said it with bullets.'", parts: ["(i) Who says this?", "(ii) What does it mean?", "(iii) Is it the truth? What is the speaker's reason for saying this?"] },
          { id: "en9c11-a4", no: 4, text: "What is Gerrard's profession? Quote the parts of the play that support your answer." },
          { id: "en9c11-a5", no: 5, text: "'You'll soon stop being smart.'", parts: ["(i) Who says this?", "(ii) Why does the speaker say it?", "(iii) What according to the speaker will stop Gerrard from being smart?"] },
          { id: "en9c11-a6", no: 6, text: "'They can't hang me twice.'", parts: ["(i) Who says this?", "(ii) Why does the speaker say it?"] },
          { id: "en9c11-a7", no: 7, text: "'A mystery I propose to explain.' What is the mystery the speaker proposes to explain?" },
          { id: "en9c11-a8", no: 8, text: "'This is your big surprise.'", parts: ["(i) Where has this been said in the play?", "(ii) What is the surprise?"] }
        ] },
        { title: "Thinking about Language", questions: [
          { id: "en9c11-g1", no: 1, text: "Consult your dictionary and choose the correct word from each pair: (1) The (site, cite) of the accident was (ghastly / ghostly). (2) Our college (principle / principal) is very strict. (3) I studied (continuously / continually) for eight hours. (4) The fog had an adverse (affect / effect) on the traffic. (5) Cezanne, the famous French painter, was a brilliant (artist / artiste). (6) The book you gave me is an extraordinary (collage / college) of science fiction and mystery. (7) Our school will (host / hoist) an exhibition on cruelty to animals and wildlife conservation. (8) Screw the lid tightly onto the top of the bottle and (shake / shape) well before using the contents." },
          { id: "en9c11-g2", no: 2, text: "Irony: read the play carefully and find the words and expressions Gerrard uses in an ironic way. Say what they really mean. Two are given ('Why, this is a surprise, Mr-er-' and 'At last a sympathetic audience!'). Write down three more." },
          { id: "en9c11-g3", no: 3, text: "Look up the dictionary entries for sympathy, familiarity, comfort, care and surprise. Complete the table of noun, adjective, adverb, verb and meaning for each." }
        ] },
        { title: "Speaking and Writing", questions: [
          { id: "en9c11-w1", no: 1, text: "Imagine you are Gerrard. Tell your friend what happened when the Intruder broke into your house. (Describe the intruder, his appearance, the way he spoke, his plan, his movements, and how you outwitted him.)" },
          { id: "en9c11-w2", no: 2, text: "Enact the play in the class. Pay special attention to the stage directions in italics." },
          { id: "en9c11-w3", no: 3, text: "Which of these words describe Gerrard and which describe the Intruder: smart, humorous, clever, beautiful, cool, confident, flashy, witty, nonchalant? Write a paragraph each about Gerrard and the Intruder." },
          { id: "en9c11-w4", no: 4, text: "Convert the play into a story (150-200 words). Your story should be as exciting and as witty as the play. Provide a suitable title to it." }
        ] },
        { title: "Important Exam Questions", questions: [
          { id: "en9c11-x1", no: 1, text: "Write a character sketch of Gerrard." },
          { id: "en9c11-x2", no: 2, text: "Describe the Intruder's plan. How did Gerrard turn the tables on him?" },
          { id: "en9c11-x3", no: 3, text: "Why is the play called 'If I Were You'?" },
          { id: "en9c11-x4", no: 4, text: "How does the author use irony and humour in the play? Give examples." },
          { id: "en9c11-x5", no: 5, text: "What is the surprise at the end of the play?" }
        ] }
      ]
    },
    {
      no: 12, title: "A Visit to Kaziranga and Sivasagar", kind: "Beehive · Supplementary", author: "Srutimala Duara",
      words: [
        ["conserve", "to preserve; to protect from harm or loss"],
        ["herbivorous", "feeding only on plants and grass"],
        ["excavate", "to dig out"],
        ["indigenous", "native to a land; local"],
        ["amphitheatre", "a round, open-air place for games and shows"],
        ["maidam", "a burial mound of the Ahom kings and nobles"],
        ["dol", "a temple (Assamese word)"],
        ["flora and fauna", "plants and animals of a place"],
        ["camouflage", "natural colouring or covering that hides an animal"],
        ["tomb vault", "a burial chamber"]
      ],
      context: `Chapter 12 "A Visit to Kaziranga and Sivasagar" (supplementary section of the SEBA Class 9 English textbook, written by Dr Srutimala Duara). Notes for the AI, written in our own words. Do NOT reproduce the text; quote at most a few words.
- Characters: Lohit and Trisha (brother and sister) and their parents. They wake early, excited, as their father is taking them to Sivasagar, with a night at Kaziranga on the way. Father says Assam is a unique land of tea gardens, ancient temples, national parks and historical monuments, and children should know their own state. Lohit wanted to go to their uncle's house in Tezpur instead, but father insists on a new place.
- Kaziranga: a national park (used for conservation, here of the rare one-horned rhinoceros) with a wide variety of flora and fauna: wild water buffalo, wild boar, sambar, barking deer, hog deer, leopard, mongoose, gibbon, capped langur, snakes, tortoises, birds. UNESCO (United Nations Educational, Scientific and Cultural Organisation) declared it a World Heritage Site in 1985. History: in 1904 Mary Curzon, wife of Viceroy Lord Curzon, visited but found no rhino, and asked her husband to protect them. 1905: Kaziranga Proposed Reserve Forest. 1916: Kaziranga Game Sanctuary (hunting prohibited, visitors allowed). 1950: renamed Kaziranga Wild Life Sanctuary by P. D. Stracey ("game" also means hunted animals). 1974: National Park. 2006: Tiger Reserve (the highest density of tigers among protected areas). It holds about two-thirds of the world's great one-horned rhinoceroses.
- Elephant ride next morning: tall grass, marshes, a mother rhino with her baby (protective, not to be approached), birds near water, deer, rhinos are herbivorous (grass, leaves, fruits, water plants) and good swimmers. Flowers: water lily, lotus, water hyacinth. Tigers are not seen but leave pug marks.
- Sivasagar: formerly Rangpur, the Ahom capital from 1699 to 1788. Namdang Stone Bridge (Silor Saaku): 60 metres, built from a single stone by king Rudra Singha in 1703 (named after the Ahom general Kolia Bhomora Phukan as in the language exercise). Why "Sivasagar"? Ahom tanks were named with "sagar": Sivasagar, Joysagar, Gaurisagar. Sivasagar tank (Borpukhuri) was dug by Queen Ambika, consort of Shiva Singha; on its bank are three temples built by her: Shiva Dol (104 feet tall, with a golden dome and a seven-foot kolosi), Vishnu Dol and Devi Dol. The Tai Museum shows swords, clothes, manuscripts, goblets, plates and antiques.
- Joysagar tank: dug by Rudra Singha in memory of his mother Sati Joymoti, who refused to reveal where her husband Gadadhar Singha was hiding from the cruel king Lora Roja (who maimed or killed young men, as the Ahoms believed that only a physically perfect person could be king); she died after fourteen days of torture, and Gadadhar Singha later became king.
- Rang-ghar: roof shaped like an inverted boat; an amphitheatre built by king Pramatta Singha for royal sports (bird and buffalo fights); a unique monument in Asia. Talatal Ghar: remains of a building with four storeys above ground and three underground, with two secret tunnels (16 km to Gargaon Palace and 3 km to the Dikhow river), now closed. Rudrasagar tank. Gargaon Palace (about 15 km away): four-storeyed, tiers receding, dome-like top roof; first built by Suklengmung in 1540 with wood, rebuilt by Rajeswar Singha in 1752. Charaideo (22 km): Siu-Ka-Pha, founder of the Ahom dynasty, made it his first capital; it has about a hundred maidams (burial grounds of kings and nobles with tomb vaults like the pyramids of Egypt), on a hillock sacred to the Ahoms as home of ancestral gods.
- Answers: kids woke early because they were excited to travel to Sivasagar; Assam is unique for its tea gardens, temples, national parks and monuments; the national park is for conservation; designated national park in 1974; Silor Saaku/Namdang Stone Bridge; temples are Shiva Dol, Vishnu Dol and Devi Dol; Rang-ghar built by Pramatta Singha. Fill in: Mary Curzon; Rudra Singha; Charaideo. Vocabulary: conserved = preserved; herbivorous = grass; excavate = dig out; historical site = old monuments; indigenous = local.
- Language: direct to indirect speech and reporting verbs (explained, pleaded, suggested, asked, shouted, exclaimed, said). Speaking about conservation, dols, amphitheatre, indigenous. Writing projects on Kaziranga and Sivasagar, and information about Manas, Dibru-Saikhowa, Nameri and Orang National Parks.`,
      sections: [
        { title: "Thinking about the Text (I): Choose the right answer", questions: [
          { id: "en9c12-c1", no: 1, text: "Choose the right answer: (i) When something is conserved, it is preserved / destroyed. (ii) Herbivorous animals eat flesh / grass. (iii) When you excavate, you dig out / cover up something. (iv) When you visit a historical site, you see new / old monuments. (v) When you play an indigenous game, it is a foreign / local game." }
        ] },
        { title: "Thinking about the Text (II): One or two short sentences", questions: [
          { id: "en9c12-s1", no: 1, text: "Why did the children wake up early in the morning?" },
          { id: "en9c12-s2", no: 2, text: "Why is Assam unique?" },
          { id: "en9c12-s3", no: 3, text: "What is a national park?" },
          { id: "en9c12-s4", no: 4, text: "When was Kaziranga designated a National Park?" },
          { id: "en9c12-s5", no: 5, text: "What is the full form of the UNESCO?" },
          { id: "en9c12-s6", no: 6, text: "Why was Kaziranga Game Sanctuary renamed Kaziranga Wild Life Sanctuary?" },
          { id: "en9c12-s7", no: 7, text: "What does the rhinoceros eat?" },
          { id: "en9c12-s8", no: 8, text: "'On their way to Sivasagar, they crossed a stone bridge.' What is the name of this bridge?" },
          { id: "en9c12-s9", no: 9, text: "Name the three temples on the bank of the Sivasagar tank." },
          { id: "en9c12-s10", no: 10, text: "Who built the Rang-ghar?" }
        ] },
        { title: "Thinking about the Text (III) and (IV)", questions: [
          { id: "en9c12-f1", no: 1, text: "Fill in the blanks: 1. Well, in 1904 ____ visited Kaziranga. 2. The Namdang Stone Bridge was built by the Ahom king ____. 3. Siu-Ka-Pha made ____ his first capital." },
          { id: "en9c12-p1", no: 2, text: "Write briefly the history of Kaziranga as a protected area." },
          { id: "en9c12-p2", no: 3, text: "Write a short note on Talatal Ghar." },
          { id: "en9c12-p3", no: 4, text: "Write a note on Charaideo Maidam." }
        ] },
        { title: "Thinking about Language", questions: [
          { id: "en9c12-g1", no: 1, text: "Change the following sentences from direct to indirect speech: 1. 'Do you know Kaziranga is a World Heritage Site?' their father said. 2. 'On our way we can stay for a night at Kaziranga,' their mother suggested. 3. 'Can we go to see the rhino now?' Lohit asked. 4. 'I wish there was really a sagar here!' Lohit said." },
          { id: "en9c12-g2", no: 2, text: "Choose the words from the brackets which can be substituted for the italicised words: 1. They checked in at a hotel that had a large compound. (registered, corrected) 2. She requested her husband to take measures immediately to protect the rhinos. (take steps, calculate) 3. Further in, they spotted a deer. (dotted, saw) 4. In the heart of the town was the Sivasagar tank. (centre of, mind of) 5. The maidams have tomb vaults just like the pyramids in Egypt. (burial chambers, lumps)" },
          { id: "en9c12-g3", no: 3, text: "Underline the verbs of reporting in these sentences: 1. Their father had explained to them, 'This bridge is named after the Ahom General Kolia Bhomora Phukan.' 2. 'What's there to see in Sivasagar? Let's go to uncle's house in Tezpur instead,' Lohit pleaded. 3. 'On our way we can stay for a night at Kaziranga,' their mother suggested. 4. 'Can we go to see the rhino now?' Lohit asked. 5. 'Look, look,' Lohit shouted excitedly, 'there's a rhino.' 6. 'Wow!' Trisha exclaimed, looking through the binocular. 7. 'I will take you to Charaideo,' said their father." }
        ] },
        { title: "Speaking and Writing", questions: [
          { id: "en9c12-w1", no: 1, text: "Speaking: discuss conservation, dol, amphitheatre and indigenous with your teacher. Mention some places of Assam which need to be conserved well. Have a speech competition on the temples of Assam. Discuss the traditional food of Assam." },
          { id: "en9c12-w2", no: 2, text: "Writing: prepare a project on Kaziranga National Park and on the historical sites of Sivasagar." },
          { id: "en9c12-w3", no: 3, text: "Collect information about Manas, Dibru-Saikhowa, Nameri and Orang National Parks and discuss in groups." }
        ] },
        { title: "Important Exam Questions", questions: [
          { id: "en9c12-x1", no: 1, text: "Describe the elephant ride in Kaziranga National Park as described in the lesson." },
          { id: "en9c12-x2", no: 2, text: "Why is Kaziranga a World Heritage Site? Mention some of its main attractions." },
          { id: "en9c12-x3", no: 3, text: "Why is the town called Sivasagar? Describe the Sivasagar tank and the temples on its bank." },
          { id: "en9c12-x4", no: 4, text: "Who was Sati Joymoti? Why is the Joysagar tank important?" },
          { id: "en9c12-x5", no: 5, text: "Write a short note on the Rang-ghar." }
        ] }
      ]
    },
    {
      no: 13, title: "The Road Not Taken", kind: "Beehive · Poetry", author: "Robert Frost",
      words: [
        ["diverged", "separated and took a different direction"],
        ["undergrowth", "dense growth of plants and bushes"],
        ["wanted wear", "had not been used much"],
        ["hence", "here, in the future"],
        ["trodden", "walked on"],
        ["claim", "a reason for being chosen"]
      ],
      context: `Poem "The Road Not Taken" (Beehive, by Robert Frost, an American poet who writes simply but insightfully about ordinary experiences). Notes for the AI, written in our own words. Do NOT reproduce the poem's lines; quote at most a few words.
- Situation: a traveller walking in an autumn wood (yellow leaves) comes to a fork where two roads go different ways. He is sorry he cannot travel both and be one traveller. He stands a long time, looking down one road as far as he can to where it bends in the undergrowth.
- Choice: he takes the other road, which seems just as fair and perhaps has a better claim because it looks grassy and less used. But he admits that the traffic has worn both roads about the same. Both roads that morning were covered with fresh leaves that no foot had yet blackened.
- He tells himself he will keep the first road for another day, but knows one way leads on to another, so he doubts he will ever come back.
- Last stanza: he imagines telling this story with a sigh, ages and ages from now: two roads in a wood, and he took the one less travelled by, and that made all the difference.
- Meaning: the roads stand for choices in life. Every choice closes other possibilities (we cannot travel both roads). Choices shape the person we become. The poet hints with irony that the roads were really almost the same; people often later give a reason or a story to the choice they made, saying it was the less ordinary path.
- Difference between stanzas: in stanza two the second road appears grassy and less worn; in stanza three the poet says both were equally untrodden that morning; in the last stanza he says (in the future) he took the road less travelled by. So the "difference" is partly in the way he will later tell it.
- Regret or acceptance: the sigh may suggest regret or wistfulness, or a satisfied remembering; the poem leaves this open. Students may argue either way if they give reasons.
- Tone: thoughtful, quiet, a little wistful. Style: four stanzas of five lines with a regular rhyme pattern (abaab), simple words, a metaphor (the road for life's choices), imagery of the yellow wood, repetition of "and".
- Poetic devices: extended metaphor (road = life choice), imagery, symbolism, alliteration, rhyme.
- Phrase meanings: "a yellow wood" a forest in autumn, with yellow leaves (also may suggest the middle or later stage of life); "grassy and wanted wear" the road looked less used; "the passing there" people walking on it; "leaves no step had trodden black" fresh leaves not yet crushed by footsteps; "how way leads on to way" one choice leads to the next, so you rarely return to where you began.`,
      sections: [
        { title: "Thinking about the Poem (I)", questions: [
          { id: "en9c13-t1", no: 1, text: "Where does the traveller find himself? What problem does he face?" },
          { id: "en9c13-t2", no: 2, text: "Discuss what these phrases mean to you.", parts: ["(i) a yellow wood", "(ii) it was grassy and wanted wear", "(iii) the passing there", "(iv) leaves no step had trodden black", "(v) how way leads on to way"] },
          { id: "en9c13-t3", no: 3, text: "Is there any difference between the two roads as the poet describes them (i) in stanzas two and three? (ii) in the last two lines of the poem?" },
          { id: "en9c13-t4", no: 4, text: "What do you think the last two lines of the poem mean? (Looking back, does the poet regret his choice or accept it?)" }
        ] },
        { title: "Thinking about the Poem (II): Your own experience", questions: [
          { id: "en9c13-u1", no: 1, text: "Have you ever had to make a difficult choice (or do you think you will have difficult choices to make)? How will you make the choice (for what reasons)?" },
          { id: "en9c13-u2", no: 2, text: "After you have made a choice do you always think about what might have been, or do you accept the reality?" }
        ] },
        { title: "Important Exam Questions", questions: [
          { id: "en9c13-x1", no: 1, text: "What is the central idea (message) of the poem 'The Road Not Taken'?" },
          { id: "en9c13-x2", no: 2, text: "What do the two roads stand for in the poem?" },
          { id: "en9c13-x3", no: 3, text: "Why does the poet say he 'kept the first for another day'? Why does he doubt that he will ever come back?" },
          { id: "en9c13-x4", no: 4, text: "What poetic devices has Robert Frost used in the poem? Give examples." },
          { id: "en9c13-x5", no: 5, text: "Write a summary of the poem 'The Road Not Taken' in your own words." }
        ] }
      ]
    },
    {
      no: 14, title: "Wind", kind: "Beehive · Poetry", author: "Subramania Bharati",
      words: [
        ["poking fun", "making fun of"],
        ["rafters", "sloping beams supporting a roof"],
        ["winnow", "to blow grain free of chaff; to separate grain from husk by blowing on it"],
        ["frail", "weak and easily damaged"],
        ["crumbling", "breaking into small pieces"],
        ["steadfast", "firm and not changing"],
        ["flourish", "to grow or burn strongly and well"]
      ],
      context: `Poem "Wind" (Beehive, by Subramania Bharati, 1882 to 1921, a great Tamil poet famous for his patriotism before Independence; translated from the Tamil by A. K. Ramanujan, a Kannada and English poet). Notes for the AI, written in our own words. Do NOT reproduce the poem's lines; quote at most a few words.
- The poet speaks to the wind like a person (personification), first asking it gently to come softly: not to break the window shutters, not to scatter papers, not to throw the books off the shelf. Then he notices it has already done these things, torn the pages and brought rain again. He says the wind is clever at mocking weak things.
- The wind god winnows (blows away and breaks up) frail, crumbling things: weak houses, doors, rafters, wood, bodies, lives and hearts. The wind will not obey a human request.
- The lesson: we should build strong homes, join the doors firmly, train and strengthen the body and make the heart steadfast. Then the wind will be our friend: it blows out weak fires but makes strong fires roar and flourish. So the poet praises the wind's friendship every day.
- Message: the forces of nature (the wind, and by extension hardships) are not our enemies; they test the weak and help the strong. We should become strong in body and mind rather than blame or beg nature. Strength brings friendship with difficulty. The poem links physical strength with strength of will.
- Tone: gentle and humorous at first, like talking to a naughty child, then serious and encouraging. Style: free verse, personification, repetition ("crumbling"), contrast (weak fire and strong fire), imagery.
- Winnowing: in villages grain is thrown up in a flat basket or tray (the student can give the word in their own language) so the wind blows away the chaff and the heavy grain falls down. In the poem, the wind winnows weak things and crushes them.
- Last four lines: the wind blows out weak fires but makes strong fires roar and flourish; his friendship is good; we praise him every day. That is, the same wind can destroy the weak and help the strong, so we should be strong to benefit from it. The poet's final attitude is praise and acceptance.`,
      sections: [
        { title: "Thinking about the Poem (I)", questions: [
          { id: "en9c14-t1", no: 1, text: "What are the things the wind does in the first stanza?" },
          { id: "en9c14-t2", no: 2, text: "Have you seen anybody winnow grain at home or in a paddy field? What is the word in your language for winnowing? What do people use for winnowing? (Give the words in your language, if you know them.)" },
          { id: "en9c14-t3", no: 3, text: "What does the poet say the wind god winnows?" },
          { id: "en9c14-t4", no: 4, text: "What should we do to make friends with the wind?" },
          { id: "en9c14-t5", no: 5, text: "What do the last four lines of the poem mean to you?" },
          { id: "en9c14-t6", no: 6, text: "How does the poet speak to the wind: in anger or with humour? You must also have seen or heard of the wind 'crumbling lives'. What is your response to this? Is it like the poet's?" }
        ] },
        { title: "Thinking about the Poem (II)", questions: [
          { id: "en9c14-u1", no: 1, text: "The poem you have just read is originally in Tamil. Do you know any such poems in your language?" }
        ] },
        { title: "Important Exam Questions", questions: [
          { id: "en9c14-x1", no: 1, text: "What is the central idea (message) of the poem 'Wind'?" },
          { id: "en9c14-x2", no: 2, text: "How does the poet use personification in the poem 'Wind'?" },
          { id: "en9c14-x3", no: 3, text: "Why does the poet say 'let's build strong homes'? What else does he want us to strengthen?" },
          { id: "en9c14-x4", no: 4, text: "Explain: 'The wind blows out weak fires. He makes strong fires roar and flourish.'" },
          { id: "en9c14-x5", no: 5, text: "Write a summary of the poem 'Wind' in your own words." }
        ] }
      ]
    },
    {
      no: 15, title: "Rain on The Roof", kind: "Beehive · Poetry", author: "Coates Kinney",
      words: [
        ["humid", "slightly wet; with water in the air"],
        ["melancholy", "sad and thoughtful"],
        ["bliss", "perfect happiness"],
        ["tinkle", "short, light ringing sounds"],
        ["shingles", "rectangular wooden tiles used on roofs"],
        ["woof", "weft, the threads woven across the loom"],
        ["ere", "old poetic word for 'before'"],
        ["refrain", "a repeated part of a song or poem; here, the sound of the rain"],
        ["list", "old poetic word for 'listen'"]
      ],
      context: `Poem "Rain on the Roof" (Beehive, by Coates Kinney, an American poet). Notes for the AI, written in our own words. Do NOT reproduce the poem's lines; quote at most a few words.
- Situation: it is a dark, rainy evening. The sky is covered with damp shadows above the starry spheres, and the sad darkness seems to weep in rain. The poet lies in bed in a small cottage room, with his head on the pillow, listening to the soft patter of rain on the roof. He calls it a bliss.
- Every tinkle of the raindrops on the wooden shingles has an echo in his heart. A thousand dreamy fancies (imaginings) and a thousand recollections (memories) rise in his mind and weave together like threads in a woven cloth, while he listens to the rain on the roof.
- The single major memory: his mother. He remembers how, years ago, she used to look at her darling dreamers, her sleeping children, before leaving them till dawn. He feels her fond look upon him as he listens to this tune that the patter of the rain plays on the shingles.
- Is the poet a child now? No. He is a grown man looking back ("in years agone"); the rain brings back his childhood. His mother is probably no longer alive (she is a memory), though the poem does not say so directly.
- "Darling dreamers": the poet and his brothers/sisters as sleeping children whom the mother looked at lovingly before leaving the room.
- Phrases: "humid shadows": damp, heavy shadows of the rainy sky; "starry spheres": the sky/heavens with stars; "what a bliss": what great happiness; "a thousand dreamy fancies into busy being start": many imaginations suddenly come alive; "a thousand recollections weave their air-threads into woof": many memories join together like fine threads woven into a cloth.
- Mood: peaceful, nostalgic, tender, sad-sweet. Style: musical rhythm and rhyme (the rhymes imitate rainfall), imagery (sound and touch), metaphor (memories like threads woven into cloth), personification (darkness weeps), repetition (patter).
- Theme: the power of a simple natural sound to bring back precious memories, especially of a mother's love.`,
      sections: [
        { title: "Thinking about the Poem (I)", questions: [
          { id: "en9c15-t1", no: 1, text: "What do the following phrases mean to you? Discuss in class.", parts: ["(i) humid shadows", "(ii) starry spheres", "(iii) what a bliss", "(iv) a thousand dreamy fancies into busy being start", "(v) a thousand recollections weave their air-threads into woof"] },
          { id: "en9c15-t2", no: 2, text: "What does the poet like to do when it rains?" },
          { id: "en9c15-t3", no: 3, text: "What is the single major memory that comes to the poet? Who are the 'darling dreamers' he refers to?" },
          { id: "en9c15-t4", no: 4, text: "Is the poet now a child? Is his mother still alive?" }
        ] },
        { title: "Thinking about the Poem (II): Your own experience", questions: [
          { id: "en9c15-u1", no: 1, text: "When you were a young child, did your mother tuck you in, as the poet's did?" },
          { id: "en9c15-u2", no: 2, text: "Do you like rain? What do you do when it rains steadily or heavily as described in the poem?" },
          { id: "en9c15-u3", no: 3, text: "Does everybody have a cosy bed to lie in when it rains? Look around you and describe how different kinds of people or animals spend time, seek shelter etc. during rain." }
        ] },
        { title: "Important Exam Questions", questions: [
          { id: "en9c15-x1", no: 1, text: "What is the central idea (theme) of the poem 'Rain on the Roof'?" },
          { id: "en9c15-x2", no: 2, text: "How does the sound of rain bring back memories for the poet?" },
          { id: "en9c15-x3", no: 3, text: "Describe the poet's memory of his mother as presented in the poem." },
          { id: "en9c15-x4", no: 4, text: "What poetic devices has the poet used in 'Rain on the Roof'? Give examples." },
          { id: "en9c15-x5", no: 5, text: "Write a summary of the poem 'Rain on the Roof' in your own words." }
        ] }
      ]
    },
    {
      no: 16, title: "The Lake Isle of Innisfree", kind: "Beehive · Poetry", author: "William Butler Yeats",
      words: [
        ["wattles", "twisted sticks used for making fences or walls"],
        ["glade", "a clearing; an open space in a wood"],
        ["linnet", "a small brown and grey bird with a short beak"],
        ["cabin", "a small simple house"],
        ["lapping", "making a gentle splashing sound"],
        ["tranquillity", "calmness and peace"]
      ],
      context: `Poem "The Lake Isle of Innisfree" (Beehive, by William Butler Yeats, Irish poet, 1865 to 1939). It is a lyric: a short poem expressing the poet's feelings. Notes for the AI, written in our own words. Do NOT reproduce the poem's lines; quote at most a few words.
- Speaker: living in a busy city (standing on roadways and grey pavements), he longs to go to Innisfree, a small island in a lake in Ireland where he spent time as a boy.
- Stanza 1 (what he will do): he will get up and go, build a small cabin of clay and wattles, plant nine rows of beans, keep a hive for honeybees and live alone in a glade full of the humming of bees.
- Stanza 2 (what he hears and sees): there he will find peace, which comes slowly from the morning's veils to where the cricket sings. Midnight there is full of shimmering light, noon has a purple glow, and evenings are full of the wings of linnets. These are images of calm and natural beauty.
- Stanza 3: night and day he always hears the lake water lapping gently on the shore, even when he stands on city roads and grey pavements; he hears it in his deep heart's core. So the island lives in his mind.
- Contrast: Innisfree is simple, natural, peaceful, green and full of sounds of nature; the city is grey, noisy and lifeless. Innisfree may be a real place and also a state of mind: the longing for peace and a simple life, a dream of escape which the poet keeps in his heart.
- Images: "bee-loud glade" (a clearing filled with the sound of bees), "evenings full of the linnet's wings" (many small birds flying at sunset), "lake water lapping with low sounds" (soft, gentle waves). "Peace comes dropping slow from the veils of the morning to where the cricket sings": peace falls gently, like dew or mist, from the early-morning haze down to the ground where crickets chirp; "to where the cricket sings" is the place near the ground where the cricket is heard.
- Tone: nostalgic, yearning, peaceful. Style: three stanzas with long flowing lines and a regular rhyme (abab), repetition of "I will arise and go now", sensory imagery (sound, sight), contrast of city and island.
- Central idea: the importance of peace, simple living and nature; the heart's longing for a quiet place even while living amid the noise of the city.`,
      sections: [
        { title: "Thinking about the Poem", questions: [
          { id: "en9c16-t1", no: 1, text: "What kind of place is Innisfree? Think about: (i) the three things the poet wants to do when he goes back there (stanza I); (ii) what he hears and sees there and its effect on him (stanza II); (iii) what he hears in his 'heart's core' even when he is far away from Innisfree (stanza III)." },
          { id: "en9c16-t2", no: 2, text: "By now you may have concluded that Innisfree is a simple, natural place, full of beauty and peace. How does the poet contrast it with where he now stands? (Read stanza III.)" },
          { id: "en9c16-t3", no: 3, text: "Do you think Innisfree is only a place, or a state of mind? Does the poet actually miss the place of his boyhood days?" },
          { id: "en9c16-t4", no: 4, text: "Look at the words the poet uses to describe what he sees and hears at Innisfree: (i) bee-loud glade (ii) evenings full of the linnet's wings (iii) lake water lapping with low sounds. What pictures do these words create in your mind?" },
          { id: "en9c16-t5", no: 5, text: "Look at these words: '... peace comes dropping slow / Dropping from the veils of the morning to where the cricket sings'. What do these words mean to you? What do you think 'comes dropping slow ... from the veils of the morning'? What does 'to where the cricket sings' mean?" }
        ] },
        { title: "Important Exam Questions", questions: [
          { id: "en9c16-x1", no: 1, text: "What is the central idea (theme) of the poem 'The Lake Isle of Innisfree'?" },
          { id: "en9c16-x2", no: 2, text: "Why does the poet long to go to Innisfree?" },
          { id: "en9c16-x3", no: 3, text: "Compare the poet's present surroundings with Innisfree." },
          { id: "en9c16-x4", no: 4, text: "What poetic devices has Yeats used in the poem? Give examples." },
          { id: "en9c16-x5", no: 5, text: "Write a summary of the poem in your own words." }
        ] }
      ]
    },
    {
      no: 17, title: "A Legend of The Northland", kind: "Beehive · Poetry", author: "Phoebe Cary",
      words: [
        ["legend", "an old traditional story"],
        ["Saint Peter", "an apostle of Christ"],
        ["provoke", "to make angry"],
        ["hearth", "the floor of a fireplace"],
        ["scanty", "very small in amount"],
        ["knead", "to press and fold dough with the hands"],
        ["wafer", "a very thin, light biscuit or slice"]
      ],
      context: `Poem "A Legend of the Northland" (Beehive, by Phoebe Cary). It is a ballad: a song narrating a story in short stanzas, part of folk culture and passed on orally. Notes for the AI, written in our own words. Do NOT reproduce the poem's lines; quote at most a few words.
- Opening: in the far Northland (a cold northern land with short days, long winter nights, reindeer-drawn sledges, and children dressed like bear cubs in furry clothes) people tell a curious story. The poet says she does not believe it is true, but it teaches a lesson.
- Story: Saint Peter, when he lived on earth preaching, came faint with fasting to a cottage where a little old woman was baking cakes on the hearth, and asked for a single cake. She made a very small cake, but it looked too large to give away, so she made another, smaller one, which on turning looked as big as the first. Then she rolled a tiny scrap of dough flat and baked it as thin as a wafer, but could not give even that. She put them all on the shelf.
- Punishment: Saint Peter, hungry and angry, said she was too selfish to live in a human form with food, shelter and fire. She would instead build like the birds and find scanty food by boring all day in hard, dry wood. She went up the chimney without a word, and a woodpecker flew out of the top. Her red cap stayed as the scarlet crest, but her clothes were burned black like coal. Every country schoolboy has seen her in the woods, boring and boring for food.
- Answers to likely questions: "Northland" probably means the cold lands of the far north, such as Scandinavia, Finland, northern Russia or Canada (the poem does not name it). The old lady was selfish and greedy, so Peter turned her into a woodpecker. The woodpecker gets food by boring (drilling) into hard, dry wood for insects. The woman did not know he was a saint; students may debate whether she would have given the cake if she had known (the lesson is that one should be generous to everyone, not only to important people). It is not a true story, but a legend: an old, traditional tale handed down from generation to generation that explains something in nature (here, why the woodpecker has a red cap and black body and bores into trees).
- Rhyme: the second and fourth lines of each stanza rhyme (snows/clothes, true/you, below/know). Students are asked to find more rhyming words and to collect legends from their own language.
- Theme/moral: selfishness is punished; generosity matters; ballads and legends teach lessons. Tone: light, storytelling, gently humorous. Style: ballad, simple rhyme scheme, repetition of "boring", direct speech.`,
      sections: [
        { title: "Thinking about the Poem (I)", questions: [
          { id: "en9c17-t1", no: 1, text: "Which country or countries do you think 'the Northland' refers to?" },
          { id: "en9c17-t2", no: 2, text: "What did Saint Peter ask the old lady for? What was the lady's reaction? How did he punish her?" },
          { id: "en9c17-t3", no: 3, text: "How does the woodpecker get her food?" },
          { id: "en9c17-t4", no: 4, text: "Do you think that the old lady would have been so ungenerous if she had known who Saint Peter really was? What would she have done then?" },
          { id: "en9c17-t5", no: 5, text: "Is this a true story? Which part of this poem do you feel is the most important? What is a legend? Why is this poem called a legend?" },
          { id: "en9c17-t6", no: 6, text: "Write the story of 'A Legend of the Northland' in about ten sentences." }
        ] },
        { title: "Thinking about the Poem (II)", questions: [
          { id: "en9c17-u1", no: 1, text: "Look at the words at the end of the second and fourth lines: 'snows' and 'clothes', 'true' and 'you', 'below' and 'know'. They rhyme. Find more such rhyming words." },
          { id: "en9c17-u2", no: 2, text: "Go to the local library or talk to older persons in your locality and find legends in your own language. Tell the class these legends." }
        ] },
        { title: "Important Exam Questions", questions: [
          { id: "en9c17-x1", no: 1, text: "What is the moral (message) of 'A Legend of the Northland'?" },
          { id: "en9c17-x2", no: 2, text: "Why did the old woman keep making smaller and smaller cakes?" },
          { id: "en9c17-x3", no: 3, text: "What is a ballad? Why is this poem called a ballad?" },
          { id: "en9c17-x4", no: 4, text: "Describe the Northland as given in the first stanzas of the poem." },
          { id: "en9c17-x5", no: 5, text: "Do you think the old woman's punishment was fair? Give reasons." }
        ] }
      ]
    },
    {
      no: 18, title: "No Men Are Foreign", kind: "Beehive · Poetry", author: "James Kirkup",
      words: [
        ["foreign", "from another country; strange"],
        ["dispossess", "to dislodge; to deprive of something"],
        ["defile", "to make dirty; to pollute"],
        ["outrage the innocence of", "to violate the purity of"],
        ["betray", "to be disloyal to; to harm by breaking trust"],
        ["condemn", "to declare something to be wrong or bad"],
        ["harvest", "the crops gathered from the fields"]
      ],
      context: `Poem "No Men Are Foreign" (Beehive, by James Kirkup, an English poet). Notes for the AI, written in our own words. Do NOT reproduce the poem's lines; quote at most a few words.
- Message: all people are alike because they are human, whatever country they belong to; so no man is a stranger and no country is foreign. Hatred of others is hatred of ourselves.
- Stanza 1: beneath all uniforms (of soldiers, armies or different groups) a single body breathes like ours. The land our brothers walk upon is earth like ours, in which we shall all lie after death. They too are aware of sun, air and water; they are fed by peaceful harvests and starved by the long winter of war.
- Stanza 2: their hands are like ours and in their palm lines we read labour no different from our own. They have eyes like ours that wake or sleep, and strength that can be won by love. In every land there is a common life which everyone can understand.
- Stanza 3: whenever we are told to hate our brothers, it is ourselves we shall dispossess, betray and condemn. When we take arms against each other, it is the human earth we defile. Our hells of fire and dust (bombs, war) outrage the innocence of the air, which is everywhere our own. The poem ends by repeating that no men are foreign and no countries strange.
- "Uniforms": the uniforms of soldiers and armies, and by extension the dress, titles and labels (nationality, religion, race, class) that divide people. All people breathe, eat, work, sleep, love and die in the same way.
- Five likeness words in stanza 1 (the exercise asks for five ways in which we are alike): a single body breathes; the same earth (walk upon, lie in); aware of sun, air and water; fed by peaceful harvests; starved by war. Stanza 2: hands (labour), eyes, wake or sleep, strength won by love, common life. (The student should pick the words themselves.)
- "Whenever we are told to hate our brothers": in times of war or conflict, rulers, politicians, media or leaders of groups tell people to hate others for political or selfish reasons. The poet says we should not obey such orders, because hating others harms ourselves and the earth.
- Tone: serious, earnest, persuasive. Style: free verse, direct address ("Remember"), repetition of "remember" and "no men are foreign", plural pronouns we/our/us to include everyone, strong imagery of the earth, air and fire.
- Quote in the book: Socrates says he is a citizen not of Athens or Greece but of the world.`,
      sections: [
        { title: "Thinking about the Poem", questions: [
          { id: "en9c18-t1", no: 1, text: "(i) 'Beneath all uniforms ...' What uniforms do you think the poet is speaking about? (ii) How does the poet suggest that all people on earth are the same?" },
          { id: "en9c18-t2", no: 2, text: "In stanza 1, find five ways in which we all are alike. Pick out the words." },
          { id: "en9c18-t3", no: 3, text: "How many common features can you find in stanza 2? Pick out the words." },
          { id: "en9c18-t4", no: 4, text: "'...whenever we are told to hate our brothers...' When do you think this happens? Why? Who 'tells' us? Should we do as we are told at such times? What does the poet say?" }
        ] },
        { title: "Important Exam Questions", questions: [
          { id: "en9c18-x1", no: 1, text: "What is the central idea (message) of the poem 'No Men Are Foreign'?" },
          { id: "en9c18-x2", no: 2, text: "Why does the poet say that hatred for others is hatred for ourselves?" },
          { id: "en9c18-x3", no: 3, text: "What does the poet say about war and its effects on the earth and the air?" },
          { id: "en9c18-x4", no: 4, text: "Explain the line: 'Their hands are ours, and in their lines we read a labour not different from our own.'" },
          { id: "en9c18-x5", no: 5, text: "Write a summary of the poem in your own words." }
        ] }
      ]
    },
    {
      no: 19, title: "On Killing a Tree", kind: "Beehive · Poetry", author: "Gieve Patel",
      words: [
        ["jab", "a sudden rough blow"],
        ["leprous hide", "discoloured, rough bark"],
        ["hack", "to cut roughly by striking heavy blows"],
        ["boughs", "large branches"],
        ["anchoring earth", "the earth that holds the tree firmly through its roots"],
        ["snapped out", "chopped or broken out"],
        ["scorching and choking", "the drying up of the tree after it is uprooted"],
        ["withering", "drying up and dying"]
      ],
      context: `Poem "On Killing a Tree" (Beehive, by Gieve Patel, an Indian poet and painter). Notes for the AI, written in our own words. Do NOT reproduce the poem's lines; quote at most a few words.
- Idea: killing a tree is not easy or quick. A simple jab of the knife will not do it. The tree has grown slowly over many years, consuming the earth, rising out of it, feeding on its crust, absorbing years of sunlight, air and water, and sprouting leaves from its rough, discoloured bark (hide).
- Hacking and chopping will not kill it either: the bleeding bark (the cut trunk oozing sap) will heal, and from near the ground curled green twigs, small boughs, will rise and may grow back to the former size if unchecked.
- The word "No" at the start of the third stanza says that even this is not enough. The root must be pulled out of the anchoring earth (the soil that holds it firm): roped, tied, pulled and snapped out of the "earth-cave" (the hollow in the ground where the roots lay hidden). Then the tree's strength is exposed: the white, wet, sensitive root hidden for years inside the earth.
- Final stage: the exposed root is left to scorching and choking in the sun and air: browning, hardening, twisting, withering. "And then it is done": the tree is finally dead.
- Meaning: a tree is a strong living thing with great power to survive; killing it takes time and cruelty. The poet draws attention to the violence of destroying nature and also hints at human resilience. Tone: matter-of-fact, grim, controlled. Style: free verse, enjambment, strong action verbs, many present participles (consuming, rising, feeding, absorbing, sprouting) to show growth, then harsh words (hack, chop, pulled, snapped, scorching, choking, withering) to show destruction.
- Words suggesting the tree's life and activity: slowly consuming the earth, rising, feeding, absorbing, sprouting. "Bleeding bark": the sap flowing from the wounds, which look like blood; the cut or chopped bark bleeds. "Strength of the tree exposed": the root, which is the source of the tree's life, is shown when pulled out of the earth, white and wet and sensitive. What finally kills it: being uprooted and left to dry in the sun and air.`,
      sections: [
        { title: "Thinking about the Poem", questions: [
          { id: "en9c19-t1", no: 1, text: "Can a 'simple jab of the knife' kill a tree? Why not?" },
          { id: "en9c19-t2", no: 2, text: "How has the tree grown to its full size? List the words suggestive of its life and activity." },
          { id: "en9c19-t3", no: 3, text: "What is the meaning of 'bleeding bark'? What makes it bleed?" },
          { id: "en9c19-t4", no: 4, text: "The poet says 'No' in the beginning of the third stanza. What does he mean by this?" },
          { id: "en9c19-t5", no: 5, text: "What is the meaning of 'anchoring earth' and 'earth cave'?" },
          { id: "en9c19-t6", no: 6, text: "What does he mean by 'the strength of the tree exposed'?" },
          { id: "en9c19-t7", no: 7, text: "What finally kills the tree?" }
        ] },
        { title: "Important Exam Questions", questions: [
          { id: "en9c19-x1", no: 1, text: "What is the central idea (message) of the poem 'On Killing a Tree'?" },
          { id: "en9c19-x2", no: 2, text: "Why does the poet say that it takes much time to kill a tree?" },
          { id: "en9c19-x3", no: 3, text: "Describe the stages in which a tree is killed according to the poem." },
          { id: "en9c19-x4", no: 4, text: "What poetic devices has the poet used in the poem? Give examples." },
          { id: "en9c19-x5", no: 5, text: "Write a summary of the poem in your own words." }
        ] }
      ]
    },
    {
      no: 20, title: "The Snake Trying", kind: "Beehive · Poetry", author: "W. W. E. Ross",
      words: [
        ["pursuing", "chasing"],
        ["curvings", "bends and turns of a body"],
        ["glides", "moves smoothly and easily"],
        ["reeds", "water or marsh plants with thick stems"],
        ["ripples", "small waves on the surface of water"],
        ["harmless", "not able to cause injury"],
        ["vanishes", "goes out of sight; disappears"]
      ],
      context: `Poem "The Snake Trying" (Beehive, by W. W. E. Ross, a Canadian poet). It is a short poem about a snake that is itself a victim, not a symbol of death. Notes for the AI, written in our own words. Do NOT reproduce the poem's lines; quote at most a few words.
- The snake is trying to escape from a stick that is chasing it. It makes sudden curves with its thin, long body. The poet admires how beautiful and graceful its shapes are. It glides through the water away from the stroke. The poet says "O let him go" over the water into the reeds, to hide without being hurt.
- The snake is small and green and harmless even to children, so it deserves no harm. It had been lying along the sand until it was seen and chased away. Now it disappears in the ripples among the green, slim reeds.
- Answers: the snake is escaping from a stick (the person chasing it with a stick); no, it is not harmful: small, green and harmless even to children; words of beauty: beautiful and graceful, "sudden curvings of thin long body", "glides"; the poet wishes it to escape without hurt, into the reeds; before anyone saw it, it was lying on the sand; it disappears into the ripples among the green slim reeds.
- Theme: kindness to harmless creatures, compassion for animals; a fresh view of snakes as graceful, not evil; fear leads people to hurt harmless creatures. Tone: gentle, sympathetic, admiring. Style: short free verse, direct address (O let him go), imagery of movement, sensory words.
- Supplementary poem in the textbook: "Green Snake" (B. R. Lakshman Rao, translated by A. K. Ramanujan), a poem about a child who sees a baby green snake and says it is harmless, while the parents say a snake is a snake and kill it with a firewood stick; it contrasts a child's compassion with the adults' fear.
- Activities in the book: find out about kinds of snakes, which are poisonous, how to tell if a snake is harmful, and the traditional knowledge of snake catchers.`,
      sections: [
        { title: "Thinking about the Poem (I)", questions: [
          { id: "en9c20-t1", no: 1, text: "What is the snake trying to escape from?" },
          { id: "en9c20-t2", no: 2, text: "Is it a harmful snake? What is its colour?" },
          { id: "en9c20-t3", no: 3, text: "The poet finds the snake beautiful. Find the words he uses to convey its beauty." },
          { id: "en9c20-t4", no: 4, text: "What does the poet wish for the snake?" },
          { id: "en9c20-t5", no: 5, text: "Where was the snake before anyone saw it and chased it away? Where does the snake disappear?" }
        ] },
        { title: "Thinking about the Poem (II)", questions: [
          { id: "en9c20-u1", no: 1, text: "Find out as much as you can about different kinds of snakes. Are they all poisonous? Find out the names of some poisonous snakes." },
          { id: "en9c20-u2", no: 2, text: "Look for information on how to find out whether a snake is harmful." },
          { id: "en9c20-u3", no: 3, text: "There are people in our country who have traditional knowledge about snakes and even catch poisonous snakes with practically bare hands. Can you find out something more about them?" }
        ] },
        { title: "Important Exam Questions", questions: [
          { id: "en9c20-x1", no: 1, text: "What is the central idea (message) of the poem 'The Snake Trying'?" },
          { id: "en9c20-x2", no: 2, text: "How does the poet show his sympathy for the snake?" },
          { id: "en9c20-x3", no: 3, text: "Why is the snake described as 'a victim' in the poem?" },
          { id: "en9c20-x4", no: 4, text: "Write a summary of the poem in your own words." }
        ] }
      ]
    },
    {
      no: 21, title: "A Slumber Did My Spirit Seal", kind: "Beehive · Poetry", author: "William Wordsworth",
      words: [
        ["slumber", "a deep sleep"],
        ["spirit", "soul; mind"],
        ["seal", "to close off completely"],
        ["earthly years", "the passing of time on earth"],
        ["diurnal", "daily"],
        ["motion", "movement"]
      ],
      context: `Poem "A Slumber Did My Spirit Seal" (Beehive, by William Wordsworth). It is a short poem about the death of a loved one. Notes for the AI, written in our own words. Do NOT reproduce the poem's lines; quote at most a few words.
- Stanza 1: "A slumber did my spirit seal" means a deep sleep closed off the poet's soul or mind, so he had no human fears. The woman he loved seemed a thing that could not feel the touch of earthly years: he thought she would never age or die.
- Stanza 2: now she has no motion, no force; she neither hears nor sees. She is rolled round in the earth's daily course (the earth's daily rotation) along with rocks, stones and trees. She has become part of nature.
- The poet's reaction: not bitter grief or loud mourning, but a stunned, numb calm, a kind of deep peace or shock; the slumber of the spirit has passed and he now sees death's reality quietly. The passing of time will no longer affect her: lines "She seemed a thing that could not feel the touch of earthly years" (while alive) and the second stanza, where she is beyond hearing, seeing, motion and force.
- How does he imagine her after death? Not in heaven or a happy state, but as a part of nature: rolled round with rocks, stones and trees in the earth's daily course. The lines "Rolled round in earth's diurnal course / With rocks and stones and trees" show this.
- Style: two four-line stanzas, simple words, an abab rhyme scheme, contrast between the two stanzas (before and after, the illusion of immortality versus the fact of death), understated emotion, personal and quiet tone. Central idea: the shock of death, the realisation that all things return to nature; calm acceptance.
- Related poem in the book: "Fear No More" by William Shakespeare, a song comforting the dead: they need no longer fear heat, winter, tyrants' frowns, lightning, slander; all, golden lads and chimney-sweepers, come to dust.`,
      sections: [
        { title: "Thinking about the Poem", questions: [
          { id: "en9c21-t1", no: 1, text: "'A slumber did my spirit seal,' says the poet. That is, a deep sleep 'closed off' his soul (or mind). How does the poet react to his loved one's death? Does he feel bitter grief? Or does he feel a great peace?" },
          { id: "en9c21-t2", no: 2, text: "The passing of time will no longer affect her, says the poet. Which lines of the poem say this?" },
          { id: "en9c21-t3", no: 3, text: "How does the poet imagine her to be, after death? Does he think of her as a person living in a very happy state (a 'heaven')? Or does he see her now as a part of nature? In which lines of the poem do you find your answer?" }
        ] },
        { title: "Important Exam Questions", questions: [
          { id: "en9c21-x1", no: 1, text: "What is the central idea of the poem 'A Slumber Did My Spirit Seal'?" },
          { id: "en9c21-x2", no: 2, text: "What is the difference between the two stanzas of the poem?" },
          { id: "en9c21-x3", no: 3, text: "Explain: 'Rolled round in earth's diurnal course / With rocks and stones and trees.'" },
          { id: "en9c21-x4", no: 4, text: "Write a summary of the poem in your own words." }
        ] }
      ]
    }
  ]
};
