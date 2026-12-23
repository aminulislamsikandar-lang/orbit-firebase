// SSC CHSL (Combined Higher Secondary Level) Tier-I practice courses, English medium. They sit in the "Custom" group.
// All questions are ORIGINAL practice questions written for Jonaki (not previous year questions, not copied).
// Each row: [question, [4 options], index of the right option, short explanation].
// `context` holds the answer key: hidden from students on the page, used by the AI. The same rows feed public/chsl-bank.js (chapter Test).
const DATA = [
  { key: 'gi', base: 'reasoning', badge: 'R', name: 'General Intelligence',
    topics: 'analogies, classification, series, coding-decoding, Venn diagrams, drawing inferences, word building, symbolic and number operations, space orientation, figure based reasoning, problem solving, critical thinking',
    rows: [
      ['Book is to Library as Painting is to:', ['Artist', 'Gallery', 'Brush', 'Colour'], 1, 'Books are kept and shown in a library; paintings are kept and shown in a gallery.'],
      ['Find the next number: 3, 8, 15, 24, 35, ?', ['46', '47', '48', '50'], 2, 'The differences are 5, 7, 9, 11, so the next is 13: 35 + 13 = 48.'],
      ['Choose the odd one out.', ['Copper', 'Iron', 'Zinc', 'Brass'], 3, 'Brass is an alloy of copper and zinc; the others are elements.'],
      ['In a code, ROAD is written as URDG. How is SWAN written in that code?', ['VZDQ', 'VZCP', 'UYCP', 'VYDQ'], 0, 'Each letter moves 3 places forward: S-V, W-Z, A-D, N-Q.'],
      ['Find the next term: AZ, BY, CX, ?', ['DV', 'EW', 'DW', 'DX'], 2, 'The first letter goes forward one step and the second goes back one step.'],
      ['Ravi walks 6 km north, turns right and walks 8 km. How far is he from the starting point?', ['14 km', '10 km', '2 km', '12 km'], 1, 'The two legs are at right angles: the square root of 36 + 64 is 10.'],
      ['Pointing to a man, Mina says, "He is the son of my father\'s only son." Mina has one brother. How is the man related to Mina?', ['Brother', 'Cousin', 'Son', 'Nephew'], 3, "Her father's only son is her brother, so the man is her brother's son."],
      ['Statements: All pens are tools. All tools are useful things. Which conclusion follows?', ['All pens are useful things', 'All useful things are pens', 'No pen is a useful thing', 'All tools are pens'], 0, 'Pens are inside tools and tools are inside useful things.'],
      ['If + means ×, × means −, − means ÷ and ÷ means +, find 8 + 6 × 10 − 2 ÷ 3.', ['39', '46', '43', '50'], 1, 'It becomes 8 × 6 − 10 ÷ 2 + 3 = 48 − 5 + 3 = 46.'],
      ['Which word can NOT be formed from the letters of EXAMINATION?', ['NATION', 'ANIMAL', 'MINE', 'NOTE'], 1, 'ANIMAL needs the letter L, which EXAMINATION does not have.']
    ] },
  { key: 'ga', base: 'gk', badge: 'G', name: 'General Awareness',
    topics: 'current events, India and neighbouring countries: history, culture, geography, economic scene, general policy, science, sports',
    rows: [
      ['Who is known as the chief architect of the Constitution of India?', ['Jawaharlal Nehru', 'B. R. Ambedkar', 'Rajendra Prasad', 'Vallabhbhai Patel'], 1, 'Dr B. R. Ambedkar chaired the Drafting Committee.'],
      ['Which Article of the Indian Constitution abolishes untouchability?', ['Article 14', 'Article 19', 'Article 17', 'Article 21'], 2, 'Article 17 abolishes untouchability.'],
      ['The Battle of Plassey was fought in which year?', ['1757', '1764', '1857', '1526'], 0, 'Plassey was fought in 1757; Buxar in 1764.'],
      ['Which gas is most abundant in the atmosphere of the Earth?', ['Oxygen', 'Carbon dioxide', 'Argon', 'Nitrogen'], 3, 'Nitrogen is about 78 percent of dry air.'],
      ['Which vitamin is mainly made in the skin with the help of sunlight?', ['Vitamin A', 'Vitamin C', 'Vitamin D', 'Vitamin K'], 2, 'Ultraviolet B light helps the skin make vitamin D.'],
      ['The Tropic of Cancer does NOT pass through which state?', ['Gujarat', 'Odisha', 'Tripura', 'Mizoram'], 1, 'It passes through eight states, including Gujarat, Tripura and Mizoram, but not Odisha.'],
      ['Which institution issues currency notes of two rupees and above in India?', ['Reserve Bank of India', 'State Bank of India', 'Ministry of Finance', 'SEBI'], 0, 'The RBI issues bank notes; the one rupee note is issued by the Government of India.'],
      ['The Thomas Cup is associated with which sport?', ['Tennis', 'Hockey', 'Badminton', 'Table tennis'], 2, "The Thomas Cup is the men's world team championship in badminton."],
      ['Which classical dance form belongs to Kerala?', ['Kuchipudi', 'Kathakali', 'Odissi', 'Sattriya'], 1, 'Kathakali is from Kerala.'],
      ['Which country shares the longest land border with India?', ['China', 'Pakistan', 'Nepal', 'Bangladesh'], 3, 'The India and Bangladesh border is a little over 4,000 km long.']
    ] },
  { key: 'qa', base: 'maths', badge: 'M', name: 'Quantitative Aptitude',
    topics: 'number system, percentage, ratio and proportion, square roots, averages, interest, profit and loss, discount, partnership, mixture and alligation, time and distance, time and work, algebra, geometry, mensuration, trigonometry, statistics and charts',
    rows: [
      ['What is 15% of 640?', ['86', '96', '106', '90'], 1, '10% is 64 and 5% is 32, so 15% is 96.'],
      ['An article bought for ₹400 is sold for ₹460. The profit percentage is:', ['12%', '13%', '15%', '60%'], 2, 'Profit 60 on cost 400 is 15%.'],
      ['Find the simple interest on ₹5,000 at 8% per year for 3 years.', ['₹1,200', '₹1,000', '₹1,500', '₹800'], 0, '5000 × 8 × 3 / 100 = 1200.'],
      ['A can do a work in 12 days and B in 24 days. Working together they finish it in:', ['6 days', '9 days', '10 days', '8 days'], 3, '1/12 + 1/24 = 1/8, so 8 days.'],
      ['A train 150 m long runs at 54 km/h. In how much time does it pass a pole?', ['8 seconds', '10 seconds', '12 seconds', '15 seconds'], 1, '54 km/h is 15 m/s; 150 / 15 = 10 seconds.'],
      ['The average of five numbers is 20. If one number is removed, the average of the rest is 18. The removed number is:', ['22', '26', '28', '30'], 2, '5 × 20 − 4 × 18 = 100 − 72 = 28.'],
      ['Two numbers are in the ratio 3 : 5 and their sum is 96. The larger number is:', ['60', '36', '56', '64'], 0, 'One part is 96 / 8 = 12, so the larger is 5 × 12 = 60.'],
      ['If x + 1/x = 5, then x² + 1/x² equals:', ['25', '27', '21', '23'], 3, 'Square both sides: x² + 2 + 1/x² = 25, so the value is 23.'],
      ['The area of a circle of radius 7 cm is (use π = 22/7):', ['44 cm²', '154 cm²', '147 cm²', '308 cm²'], 1, '22/7 × 49 = 154.'],
      ['Two successive discounts of 20% and 10% are equal to a single discount of:', ['30%', '25%', '28%', '32%'], 2, '0.8 × 0.9 = 0.72, so the discount is 28%.']
    ] },
  { key: 'en', base: 'english', badge: 'E', name: 'English Language',
    topics: 'spot the error, fill in the blanks, synonyms and antonyms, spelling, idioms and phrases, one word substitution, sentence improvement, active and passive voice, direct and indirect narration, sentence and passage arrangement, cloze test, comprehension',
    rows: [
      ['Choose the synonym of "Abundant".', ['Scarce', 'Plentiful', 'Costly', 'Hidden'], 1, 'Abundant means plentiful.'],
      ['Choose the antonym of "Expand".', ['Contract', 'Extend', 'Enlarge', 'Spread'], 0, 'Contract means to become smaller.'],
      ['Choose the correctly spelt word.', ['Accomodate', 'Acommodate', 'Accommodate', 'Accommadate'], 2, 'Accommodate has double c and double m.'],
      ['Fill in the blank: She has been living here ______ 2019.', ['for', 'from', 'at', 'since'], 3, '"Since" is used with a point of time.'],
      ['Find the part with an error: "Each of the boys / have finished / his homework."', ['Each of the boys', 'have finished', 'his homework', 'No error'], 1, '"Each" takes a singular verb: has finished.'],
      ['The idiom "once in a blue moon" means:', ['Every night', 'At midnight', 'Very rarely', 'Very happily'], 2, 'It means very rarely.'],
      ['One word for "a person who cannot read or write":', ['Illiterate', 'Illegible', 'Ignorant', 'Invisible'], 0, 'An illiterate person cannot read or write.'],
      ['Change into passive voice: "The boy broke the window."', ['The window is broken by the boy.', 'The window was broken by the boy.', 'The window has broken by the boy.', 'The window was being broken by the boy.'], 1, 'Simple past becomes was or were plus the past participle.'],
      ['Change into indirect speech: He said, "I am tired."', ['He said that he is tired.', 'He said that I was tired.', 'He told that he has been tired.', 'He said that he was tired.'], 3, 'The pronoun and the tense shift: I am becomes he was.'],
      ['Fill in the blank: If it rains, we ______ at home.', ['will stay', 'would stay', 'stayed', 'had stayed'], 0, 'A real condition takes "will" in the main clause.']
    ] }
];

const L = 'ABCD';
module.exports = DATA.map(d => {
  const id = 'chsl-' + d.key;
  return { id, class: 19, group: 'Custom', exam: 'SSC CHSL', medium: 'English', base: d.base, subject: `SSC CHSL ${d.name}`, badge: d.badge,
    chapters: [{
      no: 1, title: `${d.name}: Practice set 1`, kind: 'Tier-I · Original practice',
      context: `Answer key (source of truth), SSC CHSL Tier-I ${d.name}. Syllabus topics: ${d.topics}.\n` + d.rows.map((r, i) => `Q${i + 1} = ${L[r[2]]}. ${r[3]}`).join('\n'),
      sections: [{ title: 'Practice set 1', questions: d.rows.map((r, i) => ({ id: `ssc${d.key}1-${i + 1}`, no: i + 1, label: `Q${i + 1}.`, text: r[0], options: r[1].map((o, j) => `${L[j]}) ${o}`) })) }]
    }] };
});
module.exports.bank = Object.fromEntries(DATA.map(d => [`chsl-${d.key}|1`, d.rows.map(r => ({ q: r[0], o: r[1], a: r[2], e: r[3], l: 'medium' }))]));
