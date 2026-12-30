// Free notes: shown to anyone WITHOUT login (button "Free contents" on the login page) and as static pages for Google (public/notes/<id>.html).
// Only what is written here becomes public. Write in our own words (never copy textbook text), and never put exercise answers here.
// Both English (below) and Assamese (freenotes-as.js) are required for every note.
// Fields: id (unique, letters/digits/-), course (course id in questions.js, e.g. c7-maths; with no it links the note to its chapter page), cls, subject, medium ('English' if not given), no (chapter number), title, summary, points[].
const NOTES = [
  {
    id: 'class-7-maths-integers', course: 'c7-maths',
    cls: 7, subject: 'Mathematics', medium: 'English', no: 1, title: 'Integers',
    summary: 'Integers are the whole numbers together with their negatives: ..., -3, -2, -1, 0, 1, 2, 3, ... This chapter shows how to compare integers, do the four operations with them, use their properties and simplify expressions with BODMAS.',
    points: [
      'Zero is an integer, but it is neither positive nor negative.',
      'On a number line the number on the right is always greater. Every positive integer is greater than 0, and 0 is greater than every negative integer. The greatest negative integer is -1.',
      'Absolute value |a| is the distance of a from 0, so it is never negative. For example |-7| = 7 and |7| = 7.',
      'Successor of a is a + 1 and predecessor of a is a - 1. For example the successor of 5 is 6 and the predecessor of 0 is -1.',
      'Addition: with the same signs, add the absolute values and keep the sign: (-8) + (-5) = -13. With different signs, subtract the smaller absolute value from the larger and keep the sign of the larger: (-8) + 5 = -3.',
      'Subtraction: a - b = a + (-b). Subtracting an integer means adding its opposite, so 5 - (-3) = 5 + 3 = 8.',
      'Multiplication and division: same signs give a positive result, different signs give a negative result. Any number times 0 is 0, 0 divided by a non-zero integer is 0, and division by 0 is not allowed.',
      'Closure: integers are closed under addition, subtraction and multiplication, but not under division (1 / 2 is not an integer).',
      'Addition and multiplication are commutative and associative. Subtraction and division are not.',
      'Identities: 0 for addition (a + 0 = a) and 1 for multiplication (a x 1 = a). The additive inverse of a is -a.',
      'Distributive property: a x (b + c) = a x b + a x c, and the same works with subtraction.',
      '(-1) raised to an even power is 1 and raised to an odd power is -1.',
      'BODMAS order: Brackets first (small ( ), then curly { }, then square [ ]), then Of, Division, Multiplication, Addition, Subtraction. "Of" means multiplication.'
    ]
  },
  {
    id: 'class-7-science-nutrition-in-plants', course: 'c7-science',
    cls: 7, subject: 'Science', medium: 'English', no: 1, title: 'Nutrition in Plants',
    summary: 'Nutrition is how a living thing gets and uses food for energy, growth and repair. Green plants make their own food by photosynthesis, while other plants depend on other living things or on dead matter.',
    points: [
      'Nutrients are the useful substances in food: carbohydrates, proteins, fats, vitamins and minerals.',
      'Autotrophs make their own food (green plants, algae). Heterotrophs depend on others for food (animals, mushrooms, yeast, bread mould and some bacteria).',
      'Photosynthesis: green plants make glucose from carbon dioxide and water in sunlight, using chlorophyll. Short form: carbon dioxide + water -> glucose + oxygen. Four things are needed: sunlight, chlorophyll, carbon dioxide and water.',
      'Chlorophyll is the green pigment inside chloroplasts, found mainly in leaves. Water reaches the leaves from the soil through xylem vessels.',
      'Carbon dioxide enters (and oxygen leaves) through stomata, tiny pores on the underside of leaves. Guard cells open and close each stoma.',
      'Extra glucose is changed into starch and stored in roots, stems and leaves.',
      'Starch test: boil the leaf, remove its colour in alcohol kept in a water bath, wash it and add iodine solution. A blue-black colour shows that starch is present.',
      'Why photosynthesis matters: it changes the energy of sunlight into the chemical energy of food, and it puts oxygen into the air.',
      'Red, violet or brown leaves also contain chlorophyll; the other pigments hide the green colour. In a cactus the leaves are tiny spines (they cut down water loss) and the green stem does the photosynthesis.',
      'Parasites take food from a living host: Cuscuta (yellow, thread-like, no chlorophyll) and Rafflesia. Mistletoe has green leaves, so it is a partial parasite and only takes water and minerals from its host.',
      'Saprotrophs feed on dead and rotting matter: mushrooms, bread mould, yeast and some bacteria.',
      'Symbiosis means two organisms living together and helping each other. A lichen is an alga plus a fungus (the fungus gives water and minerals, the alga gives food). Rhizobium bacteria live in the root nodules of pulses and change nitrogen from the air into a form the plant can use.',
      'Insectivorous plants (pitcher plant, sundew, Venus flytrap, bladderwort) grow in soil poor in nitrogen, so they trap and digest insects. They can still make their own food.',
      'Soil loses nitrogen, phosphorus and potassium as crops use them. Farmers replace them with fertilisers (for example NPK), manure, and by growing pulses, which add nitrogen to the soil.'
    ]
  },
  {
    id: 'class-6-maths-patterns-in-mathematics', course: 'c6-maths',
    cls: 6, subject: 'Mathematics', medium: 'English', no: 1, title: 'Patterns in Mathematics',
    summary: 'This chapter looks at number patterns and sequences, and at the rules whole numbers follow when we add, subtract, multiply and divide them. Spotting the rule in a pattern helps you find the next terms and do sums faster.',
    points: [
      'Natural numbers start from 1 (1, 2, 3, ...). Whole numbers start from 0 (0, 1, 2, 3, ...). Every natural number is a whole number, but 0 is a whole number that is not natural. There is no largest whole number.',
      'On the number line the number on the right is greater.',
      'Closure: whole numbers are closed under addition and multiplication, but not under subtraction (8 - 15) or division (8 / 3).',
      'Addition and multiplication are commutative (a + b = b + a, a x b = b x a) and associative. Subtraction and division are neither.',
      'Identities: 0 for addition (a + 0 = a) and 1 for multiplication (a x 1 = a). Also a x 0 = 0, and 0 / a = 0 when a is not 0. Division by 0 has no meaning.',
      'Distributive property: a x (b + c) = a x b + a x c, and a x (b - c) = a x b - a x c. Use it to split a big multiplication into easy parts.',
      'For quick sums, group numbers whose product is round, such as 4 x 25 = 100, 2 x 50 = 100 and 8 x 125 = 1000.',
      'Inverse operations undo each other: addition and subtraction, multiplication and division. Dividend = divisor x quotient + remainder.',
      'In an arithmetic sequence the same number is added every time. In a geometric sequence the same number is multiplied every time. Some patterns use two steps, for example multiply by 4 and then divide by 2.',
      'Special sequences: even, odd, prime and composite numbers; squares (1, 4, 9, 16, ...); cubes (1, 8, 27, 64, ...); triangular numbers (1, 3, 6, 10, 15, ...); Virahanka numbers (1, 2, 3, 5, 8, 13, ...), where each term is the sum of the two before it.',
      'Shortcut: adding 9, 99 or 999 is the same as adding 10, 100 or 1000 and then taking away 1. Multiplying by 99 means multiplying by (100 - 1).'
    ]
  },
  {
    id: 'class-6-science-the-wonderful-world-of-science', course: 'c6-science',
    cls: 6, subject: 'Science', medium: 'English', no: 1, title: 'The Wonderful World of Science',
    summary: 'Science is a way of thinking, observing and asking questions to understand the world around us. It starts with curiosity and it is found everywhere, from the kitchen to outer space.',
    points: [
      'Curiosity is the most important tool of science. Science always begins with asking questions such as why, how and what.',
      'Observation is what we notice with our senses. Inference is the conclusion or explanation we draw from what we observed.',
      'Science is not only a school subject or something done in a lab. It is a way of thinking that helps us solve problems and improve life.',
      'Science is everywhere. In cooking, yeast makes dough rise by producing carbon dioxide gas, and heat changes the taste and texture of food.',
      'Changes of state: heat makes ice melt, makes water boil into steam, and taking heat away freezes water into ice.',
      'Water cycle: evaporation (water rises as vapour), condensation (vapour cools and forms clouds), precipitation (rain or snow), then runoff and groundwater.',
      'Science is like a giant jigsaw puzzle: every discovery is one more piece and raises new questions, so science never ends.',
      'Sometimes new evidence changes what we believed. Pluto was once called the ninth planet and is now classed as a dwarf planet.',
      'Earth is the only planet we know that supports life. Living things adapt to where they live: a cactus has thick stems that store water and spines instead of leaves to lose less water.',
      'A butterfly passes through four stages: egg, caterpillar (larva), pupa and adult.',
      'All living things need food and water. Food gives nutrients for energy and growth, and a healthy diet depends on age, activity and needs.'
    ]
  },
  {
    id: 'class-6-social-science-locating-places-and-reading-maps', course: 'c6-social',
    cls: 6, subject: 'Social Science', medium: 'English', no: 1, title: 'Locating Places and Reading Maps',
    summary: 'Earth is too large to see all at once, so we use globes and maps. This chapter explains the shape of Earth, latitudes and longitudes, and how they help us fix the exact position of any place.',
    points: [
      'Earth is slightly flattened at the poles and bulges at the equator, so its shape is called an oblate spheroid. Its equatorial diameter (about 12,756 km) is a little more than its polar diameter (about 12,714 km).',
      'A globe is a small 3D model of Earth. It shows true shapes, directions, distances and areas, and also day and night and rotation.',
      'Limits of a globe: it is bulky and costly, it cannot be folded or carried easily, it cannot show small areas in detail and it cannot show the whole Earth at one glance.',
      'Earth spins on its axis, an imaginary line through its centre. The ends of the axis are the North Pole and the South Pole. The axis is tilted by 23.5 degrees from the vertical.',
      'Latitudes (parallels) are imaginary circles that run parallel to each other around the globe. They are measured in degrees from the Equator, which is 0 degrees and splits Earth into the Northern and Southern Hemispheres.',
      'Important latitudes: Equator (0), Tropic of Cancer (23.5 N), Tropic of Capricorn (23.5 S), Arctic Circle (66.5 N), Antarctic Circle (66.5 S), and the poles (90 N and 90 S).',
      'Latitudes help us divide Earth into heat zones.',
      'Longitudes (meridians) are imaginary lines running from the North Pole to the South Pole. They are all equal in length, they are not parallel, and they meet at the poles.',
      'The Prime Meridian is 0 degrees longitude and passes through the Royal Observatory at Greenwich near London. It splits Earth into the Eastern and Western Hemispheres.',
      'The International Date Line lies near 180 degrees, opposite the Prime Meridian, and marks where one calendar day changes to the next. Crossing it going west adds a day and going east takes away a day.',
      'Latitude and longitude together form the geographic coordinates that give the exact location of a place.'
    ]
  },
  {
    id: 'class-6-english-grammar-the-sentence', course: 'c6-grammar',
    cls: 6, subject: 'English Grammar', medium: 'English', no: 1, title: 'The Sentence',
    summary: 'A sentence is a group of words in a proper order that gives a complete meaning. This chapter covers sentences and phrases, the four types of sentences, how to make exclamatory sentences, and subject and predicate.',
    points: [
      'A sentence has a verb, gives a complete meaning, begins with a capital letter and ends with a full stop, question mark or exclamation mark.',
      'A phrase is a group of words that gives an incomplete meaning. It is only a part of a sentence and may have no verb. For example, "On the phone" is a phrase, while "I am on the phone." is a sentence.',
      'Declarative (assertive) sentences give information or state a fact and end with a full stop.',
      'Imperative sentences give a request, advice, instruction or command. They usually start with a verb, and the subject "you" is understood but not written.',
      'Interrogative sentences ask a question, often begin with who, what, where, when, how, which, whose or why, and end with a question mark.',
      'Exclamatory sentences show strong feeling and end with an exclamation mark.',
      'To change a statement into an exclamation, use "What" when there is a/an before the adjective: "She is a graceful dancer." becomes "What a graceful dancer she is!"',
      'Use "How" when there is no a/an, with an adjective or adverb: "She dances gracefully." becomes "How gracefully she dances!"',
      'Every sentence has two parts. The subject tells who or what the sentence is about. The predicate tells something about the subject and always contains the verb.',
      'Example: in "The brown jacket was very warm.", the subject is "The brown jacket" and the predicate is "was very warm".'
    ]
  },
  {
    id: 'class-10-maths-real-numbers', course: 'c10-maths',
    cls: 10, subject: 'Mathematics', medium: 'Assamese', no: 1, title: 'Real Numbers',
    summary: 'This chapter has two big ideas: the Fundamental Theorem of Arithmetic, which says every composite number breaks into primes in only one way, and the proofs that numbers like the square root of 2 are irrational.',
    points: [
      'Fundamental Theorem of Arithmetic: every composite number can be written as a product of primes, and this prime factorisation is unique except for the order of the factors.',
      'HCF is the product of the smallest power of each common prime factor. LCM is the product of the greatest power of every prime that appears in either number.',
      'For two positive integers a and b: HCF(a, b) x LCM(a, b) = a x b. This rule works for two numbers only, not for three.',
      'A number ending in 0 must have both 2 and 5 among its prime factors. So 6 raised to any power n can never end in 0, because 6 has only the prime factors 2 and 3.',
      'To show a number is composite, rewrite it as a product of two numbers that are both greater than 1 (take out a common factor).',
      'A rational number can be written as p/q with integers p and q (q not 0). An irrational number cannot.',
      'Key fact: if a prime p divides a squared, then p also divides a.',
      'Proof of irrationality is by contradiction. Assume the square root of p equals a/b in lowest terms, square both sides, show that p divides a and then that p divides b, which contradicts "a and b have no common factor".',
      'The sum or difference of a rational number and an irrational number is irrational.',
      'The product or quotient of a non-zero rational number and an irrational number is irrational.'
    ]
  },
  {
    id: 'class-10-social-science-partition-of-bengal-and-swadeshi-movement', course: 'c10-social',
    cls: 10, subject: 'Social Science (History)', medium: 'Assamese', no: 1, title: 'Partition of Bengal and Swadeshi Movement',
    summary: 'In 1905 the British divided Bengal, which led to a wide protest movement based on using Indian-made goods. The movement shaped later nationalism in India, and the partition was cancelled in 1911.',
    points: [
      'The partition of Bengal was announced in July 1905 by Viceroy Lord Curzon and took effect on 16 October 1905.',
      'It created Eastern Bengal and Assam (capital Dhaka) and a separate Bengal with Calcutta as its capital.',
      'The official reason was that Bengal was too large to govern well. The real aim was to weaken Bengali nationalism and divide Hindus and Muslims (divide and rule).',
      'On 7 August 1905 a meeting at the Town Hall, Calcutta, passed the resolution to boycott foreign goods.',
      'On 16 October 1905 Rabindranath Tagore led the Rakhi Bandhan programme as a sign of Hindu-Muslim unity.',
      'It is called the Swadeshi movement because people were asked to use goods made in their own country (swa = own, desh = country) and to boycott foreign goods.',
      'Education: the National Council of Education was set up in 1906, and Aurobindo Ghose became the first principal of the Bengal National College.',
      'Industry: Acharya Prafulla Chandra Ray founded the Bengal Chemical and Pharmaceutical Works. Swadeshi cotton mills, handloom, soap and pottery works and swadeshi stores were also started.',
      'The government tried to stop the movement with the Carlyle circular against students, bans on meetings and slogans, the Seditious Meetings Act (1907), the Newspapers (Incitement to Offences) Act (1908), the Indian Press Act (1910) and arrests of leaders.',
      'At the Calcutta session of the Indian National Congress in 1906, presided over by Dadabhai Naoroji, Swaraj was declared the goal. In 1907, at Surat, the Congress split into Moderates and Extremists.',
      'The Muslim League was founded at Dhaka in December 1906 under the lead of Nawab Salimullah.',
      'The partition was annulled in 1911, announced at the Delhi Durbar on 12 December 1911, and the capital was moved from Calcutta to Delhi. Assam became a separate Chief Commissioner\'s province in 1912.'
    ]
  }
  ,{
    id: 'class-10-science-chemical-reactions-and-equations', course: 'c10-science',
    cls: 10, subject: 'Science', medium: 'English', no: 1, title: 'Chemical Reactions and Equations',
    summary: 'In a chemical reaction, substances change into new substances with new properties. We write a reaction as a balanced chemical equation, and we sort reactions into types such as combination, decomposition, displacement, double displacement and redox.',
    points: [
      'Signs that a chemical reaction has happened: a change of state, a change of colour, a gas given off, a change of temperature, or a precipitate (an insoluble solid) forming.',
      'A chemical equation shows reactants on the left and products on the right with an arrow between them. An equation written without balancing is called a skeletal equation.',
      'Law of conservation of mass: the total mass of the reactants equals the total mass of the products. So each element must have the same number of atoms on both sides, and that is why equations are balanced.',
      'Balance an equation by changing the coefficients (the numbers in front of the formulas), never the formulas themselves. Example: 3Fe + 4H2O -> Fe3O4 + 4H2.',
      'State symbols: (s) solid, (l) liquid, (g) gas and (aq) dissolved in water. Conditions such as heat, light or a catalyst are written above or below the arrow.',
      'Combination reaction: two or more substances join to form one product. CaO + H2O -> Ca(OH)2 (slaking of lime) gives out heat. Reactions that give out heat are exothermic; burning of fuels and respiration are also exothermic.',
      'Decomposition reaction: one substance breaks into two or more. It can be done by heat (CaCO3 -> CaO + CO2), by electricity (2H2O -> 2H2 + O2) or by light (2AgCl -> 2Ag + Cl2). These reactions take in energy, so they are endothermic.',
      'Displacement reaction: a more reactive element pushes a less reactive element out of its compound. Fe + CuSO4 -> FeSO4 + Cu: the blue colour fades and brown copper settles on the iron.',
      'Double displacement reaction: two compounds swap their ions. Na2SO4 + BaCl2 -> BaSO4 + 2NaCl, where BaSO4 is a white precipitate, so this is also a precipitation reaction.',
      'Oxidation is the gain of oxygen or loss of hydrogen. Reduction is the loss of oxygen or gain of hydrogen. When both happen together it is a redox reaction: in CuO + H2 -> Cu + H2O, copper oxide is reduced and hydrogen is oxidised.',
      'Corrosion is the slow damage of a metal by air and moisture: iron rusts, silver turns black and copper gets a green coating. Painting, oiling, galvanising (a zinc coat) and alloying help prevent it.',
      'Rancidity is the bad smell and taste of oils and fats that have been oxidised. Antioxidants, airtight containers and flushing packets with nitrogen gas slow it down.'
    ]
  },
  {
    id: 'class-10-science-acids-bases-and-salts', course: 'c10-science',
    cls: 10, subject: 'Science', medium: 'English', no: 2, title: 'Acids, Bases and Salts',
    summary: 'Acids taste sour and turn blue litmus red, while bases taste bitter and feel soapy. An acid and a base react to make a salt and water. The pH scale tells how acidic or basic a solution is, and several important salts have everyday uses.',
    points: [
      'Acids turn blue litmus red and bases turn red litmus blue. Phenolphthalein is colourless in acid and pink in base. Methyl orange is red in acid and yellow in base.',
      'Acid + metal -> salt + hydrogen gas, which burns with a pop sound. Zn + H2SO4 -> ZnSO4 + H2.',
      'Acid + metal carbonate or hydrogencarbonate -> salt + carbon dioxide + water. Carbon dioxide turns lime water milky: Ca(OH)2 + CO2 -> CaCO3 + H2O.',
      'Neutralisation: acid + base -> salt + water, for example HCl + NaOH -> NaCl + H2O. Metal oxides are basic and non-metal oxides are acidic.',
      'In water an acid gives hydrogen ions (H+) and a base gives hydroxide ions (OH-). A base that dissolves in water is called an alkali.',
      'Dissolving an acid or a base in water gives out a lot of heat. Always add the acid slowly to water, never water to the acid.',
      'The pH scale runs from 0 to 14. pH 7 is neutral, below 7 is acidic and above 7 is basic. The lower the pH, the stronger the acid. It is measured with universal indicator or pH paper.',
      'pH in daily life: tooth decay starts when the pH of the mouth falls below 5.5, rain with pH below 5.6 is acid rain, and antacids (bases) cure acidity. The sting of an ant or nettle contains methanoic acid, and baking soda eases it.',
      'Common salt (NaCl) is the raw material for NaOH, chlorine, hydrogen, baking soda, washing soda and bleaching powder. Electrolysis of brine is the chlor-alkali process: 2NaCl + 2H2O -> 2NaOH + Cl2 + H2.',
      'Bleaching powder (CaOCl2) is made by passing chlorine over dry slaked lime. It is used for bleaching and for disinfecting drinking water.',
      'Baking soda (NaHCO3) is used as an antacid and in baking powder. On heating it gives sodium carbonate: 2NaHCO3 -> Na2CO3 + H2O + CO2.',
      'Washing soda (Na2CO3.10H2O) is made by recrystallising sodium carbonate. It is used in making glass, soap and paper and for removing the hardness of water.',
      'Water of crystallisation is the fixed number of water molecules in one formula unit of a salt. Blue copper sulphate (CuSO4.5H2O) turns white when heated because it loses this water.',
      'Plaster of Paris (CaSO4.1/2H2O) is made by heating gypsum (CaSO4.2H2O). When mixed with water it sets hard as gypsum again, so it is used for supporting fractured bones and making toys and smooth surfaces.'
    ]
  },
  {
    id: 'class-10-science-metals-and-non-metals', course: 'c10-science',
    cls: 10, subject: 'Science', medium: 'English', no: 3, title: 'Metals and Non-metals',
    summary: 'Metals and non-metals differ in their physical and chemical properties. The reactivity series shows which metals displace others, the way a metal is extracted depends on its reactivity, and corrosion can be prevented in several ways.',
    points: [
      'Metals are lustrous, hard (but sodium and potassium are soft), malleable, ductile, sonorous and good conductors of heat and electricity. Most are solid with high melting points; mercury is a liquid.',
      'Non-metals are usually dull, brittle and poor conductors. Exceptions: graphite (a form of carbon) conducts electricity, diamond is the hardest natural substance, and iodine is lustrous.',
      'Metals burn in oxygen to form metal oxides, which are basic. Aluminium oxide and zinc oxide react with both acids and bases, so they are called amphoteric oxides.',
      'Reaction with water: sodium and potassium react violently, magnesium reacts with hot water, aluminium, iron and zinc react with steam, while lead, copper, silver and gold do not react.',
      'Reactivity series, from most to least reactive: K, Na, Ca, Mg, Al, Zn, Fe, Pb, H, Cu, Hg, Ag, Au.',
      'Metals above hydrogen in the series react with dilute acids and give hydrogen gas. Copper does not react with dilute acids.',
      'Displacement: a more reactive metal displaces a less reactive metal from its salt solution, for example Zn + CuSO4 -> ZnSO4 + Cu.',
      'Ionic compounds form when a metal gives electrons to a non-metal, as in sodium chloride. They are hard, brittle solids with high melting and boiling points, they dissolve in water, and they conduct electricity when molten or dissolved but not as solids.',
      'An ore is a mineral from which a metal can be extracted profitably. The earthy impurities in it are called gangue.',
      'Extraction depends on reactivity. Very reactive metals (K to Al) are obtained by electrolysis of their molten compounds. Metals in the middle (Zn, Fe, Pb) are changed to oxides by roasting (for sulphides) or calcination (for carbonates) and then reduced with carbon. Metals low in the series (Hg, Cu) are got just by heating the ore.',
      'Thermit reaction: Fe2O3 + 2Al -> 2Fe + Al2O3 gives out so much heat that the iron is molten; it is used to join railway tracks.',
      'Electrolytic refining gives pure metal: the impure metal is the anode, a thin strip of pure metal is the cathode and a solution of the metal salt is the electrolyte.',
      'Rusting of iron needs both oxygen and moisture. Prevent it by painting, oiling, greasing, galvanising (zinc coat), chrome plating or making alloys.',
      'An alloy is a homogeneous mixture of a metal with other metals or non-metals. Brass is copper and zinc, bronze is copper and tin, and stainless steel is iron with nickel and chromium.'
    ]
  },
  {
    id: 'class-10-maths-pair-of-linear-equations-in-two-variables', course: 'c10-maths',
    cls: 10, subject: 'Mathematics', medium: 'Assamese', no: 3, title: 'Pair of Linear Equations in Two Variables',
    summary: 'A pair of linear equations in two variables can be solved by drawing graphs or by algebraic methods. The ratios of the coefficients tell us in advance whether the pair has one solution, many solutions or none.',
    points: [
      'The standard form of a pair is a1x + b1y + c1 = 0 and a2x + b2y + c2 = 0, where in each equation a and b are not both zero.',
      'The graph of each equation is a straight line. A solution of the pair is a point that lies on both lines.',
      'If a1/a2 is not equal to b1/b2, the lines intersect at one point, so there is exactly one solution. The pair is consistent.',
      'If a1/a2 = b1/b2 = c1/c2, the lines coincide, so there are infinitely many solutions. The pair is consistent (also called dependent).',
      'If a1/a2 = b1/b2 but c1/c2 is different, the lines are parallel, so there is no solution. The pair is inconsistent.',
      'Substitution method: write one variable in terms of the other from one equation, put it into the other equation, solve for one variable, then find the second.',
      'Elimination method: multiply the equations so that the coefficients of one variable become equal, add or subtract to remove that variable, solve, then back-substitute.',
      'Cross-multiplication method: x/(b1c2 - b2c1) = y/(c1a2 - c2a1) = 1/(a1b2 - a2b1), which works when a1b2 - a2b1 is not zero.',
      'For word problems, take two unknowns as x and y, turn the two conditions into two equations, solve them and check the answer against the story.'
    ]
  },
  {
    id: 'class-10-maths-quadratic-equations', course: 'c10-maths',
    cls: 10, subject: 'Mathematics', medium: 'Assamese', no: 4, title: 'Quadratic Equations',
    summary: 'A quadratic equation has the form ax^2 + bx + c = 0. We can find its roots by factorisation, by completing the square or by the quadratic formula, and the discriminant tells what kind of roots to expect.',
    points: [
      'The standard form is ax^2 + bx + c = 0 where a, b, c are real numbers and a is not 0. If a were 0 the equation would be linear.',
      'The roots (zeroes) of the equation are the values of x that satisfy it. A quadratic equation has at most two real roots.',
      'Factorisation: split the middle term using two numbers whose product is ac and whose sum is b, factorise by grouping, then put each factor equal to zero.',
      'Completing the square: divide by a, move the constant to the right side, add the square of half the coefficient of x to both sides, then take the square root.',
      'Quadratic formula: x = (-b +/- sqrt(b^2 - 4ac)) / 2a. It works for every quadratic equation that has real roots.',
      'Discriminant D = b^2 - 4ac. If D > 0 there are two distinct real roots, if D = 0 there are two equal real roots, and if D < 0 there are no real roots.',
      'In word problems, form the equation from the conditions, solve it, and reject any root that does not fit the situation, such as a negative length or age.'
    ]
  },
  {
    id: 'class-10-maths-arithmetic-progressions', course: 'c10-maths',
    cls: 10, subject: 'Mathematics', medium: 'Assamese', no: 5, title: 'Arithmetic Progressions',
    summary: 'An arithmetic progression (AP) is a list of numbers in which each term comes from the previous one by adding the same fixed number. This chapter gives formulas for the nth term and for the sum of the first n terms.',
    points: [
      'In an AP the difference between any term and the one before it is always the same. This fixed number is the common difference d, so d = a(n+1) - a(n).',
      'An AP with first term a and common difference d is a, a + d, a + 2d, a + 3d, and so on.',
      'If d is positive the AP increases, if d is negative it decreases, and if d is 0 all the terms are equal.',
      'The nth term is a(n) = a + (n - 1)d.',
      'A finite AP has a last term, usually written l. An infinite AP never ends.',
      'The sum of the first n terms is S(n) = n/2 x [2a + (n - 1)d]. When the last term l is known, S(n) = n/2 x (a + l).',
      'The nth term can also be found from sums: a(n) = S(n) - S(n - 1).',
      'Three numbers a, b, c are in AP exactly when 2b = a + c, that is, the middle term is the average of the other two.'
    ]
  },
  {
    id: 'class-11-chemistry-redox-reactions', course: 'c11-chemistry',
    cls: 11, subject: 'Chemistry', medium: 'English', no: 7, title: 'Redox Reactions',
    summary: 'A redox reaction is one in which oxidation and reduction happen together. This chapter explains them through electron transfer and oxidation numbers, shows how to balance such equations and links them to electrochemical cells.',
    points: [
      'Oxidation is loss of electrons (oxidation number rises). Reduction is gain of electrons (oxidation number falls).',
      'The oxidising agent accepts electrons and is itself reduced. The reducing agent gives electrons and is itself oxidised.',
      'A free element has oxidation number 0. In a neutral compound the sum of oxidation numbers is 0, and in an ion it equals the charge.',
      'Oxygen is usually -2 (-1 in peroxides). Hydrogen is usually +1 (-1 in metal hydrides). Fluorine is always -1 in compounds.',
      'Redox reactions can be combination, decomposition, displacement or disproportionation reactions.',
      'In disproportionation the same element is both oxidised and reduced.',
      'Equations can be balanced by the oxidation number method or the half reaction (ion-electron) method. Both atoms and charge must balance.',
      'In a galvanic cell oxidation happens at the anode (negative) and reduction at the cathode (positive). Electrons flow from anode to cathode through the wire.'
    ]
  },
  {
    "id": "class-11-chemistry-some-basic-concepts-of-chemistry",
    "course": "c11-chemistry",
    "cls": 11,
    "subject": "Chemistry",
    "medium": "English",
    "no": 1,
    "title": "Some Basic Concepts of Chemistry",
    "summary": "This unit covers matter, measurement, the laws of chemical combination, the mole, chemical formulas and calculations based on balanced equations.",
    "points": [
      "Matter is classified into elements, compounds and mixtures.",
      "Measurements use SI units; significant figures show their precision.",
      "Laws: conservation of mass, definite and multiple proportions, gaseous volumes, Avogadro.",
      "Dalton’s theory says matter is made of atoms.",
      "Atomic masses are measured relative to carbon-12; molecular mass is the sum of atomic masses.",
      "One mole contains 6.022 × 10²³ particles; moles = mass ÷ molar mass.",
      "Mass per cent gives the empirical formula; molar mass then gives the molecular formula.",
      "A balanced equation gives mole ratios of reactants and products.",
      "The limiting reagent decides how much product is formed.",
      "Concentration: mass per cent, mole fraction, molarity and molality."
    ]
  },
  {"id": "class-9-science-matter-in-our-surroundings", "course": "c9-science", "cls": 9, "subject": "Science", "medium": "English", "no": 1, "title": "Matter in Our Surroundings", "summary": "Matter is anything that has mass and occupies space, and it is made of tiny particles with space between them that move constantly and attract each other. Matter exists as solid, liquid and gas, and can change state with temperature and pressure. Evaporation, boiling, sublimation and diffusion are important processes in daily life.", "points": ["Matter is anything that has mass and occupies space; light, heat, sound and feelings are not matter.", "Matter is made of extremely small particles, as shown by dissolving sugar or salt in water.", "Particles of matter have space between them, are always moving, and attract each other.", "Diffusion is the mixing of particles of different substances on their own, and it is faster at higher temperature.", "Solids have a fixed shape and volume, liquids have a fixed volume but no fixed shape, and gases have neither.", "Density is mass per unit volume, and its SI unit is kg m⁻³.", "During melting or boiling the temperature stays constant because the heat supplied is used as latent heat; K = °C + 273.", "Sublimation is the direct change of a solid into gas, as in camphor and naphthalene; solid CO₂ is called dry ice.", "Evaporation happens at the surface at any temperature and causes cooling, while boiling happens throughout the liquid at the boiling point.", "Plasma and Bose-Einstein condensate are the fourth and fifth states of matter."]},
  {"id": "class-9-science-is-matter-around-us-pure", "course": "c9-science", "cls": 9, "subject": "Science", "medium": "English", "no": 2, "title": "Is Matter Around Us Pure?", "summary": "In science a pure substance has only one kind of particle, while most things around us are mixtures. Mixtures can be solutions, suspensions or colloids and their parts are separated by physical methods such as filtration, distillation and chromatography. Pure substances are elements or compounds, and compounds can be broken down only by chemical methods.", "points": ["A pure substance has only one kind of particle with fixed composition; milk, ghee, air and sea water are mixtures.", "A homogeneous mixture has uniform composition, while a heterogeneous mixture has visibly different parts.", "A solution is a homogeneous mixture of a solute dissolved in a solvent, and its particles do not scatter light or settle.", "Mass percent of a solution = (mass of solute / mass of solution) × 100.", "A suspension has visible particles that settle and can be filtered, while a colloid is stable and shows the Tyndall effect.", "Mixtures are separated by suitable methods: filtration, evaporation, centrifugation, separating funnel, sublimation, chromatography and distillation.", "Fractional distillation is used when boiling points differ by less than 25 K, for example to separate the gases of air.", "A physical change forms no new substance, but a chemical change forms a new substance.", "An element cannot be broken into simpler substances, and elements are metals, non-metals or metalloids.", "A compound has fixed composition and new properties, unlike a mixture, whose components keep their properties."]},
  {"id": "class-9-science-atoms-and-molecules", "course": "c9-science", "cls": 9, "subject": "Science", "medium": "English", "no": 3, "title": "Atoms and Molecules", "summary": "Chemical combination follows the laws of conservation of mass and constant proportions, which Dalton's atomic theory explains. Atoms combine to form molecules and ions, and formulae are written using valency. Atomic mass, molecular mass and the mole concept let us count particles by weighing.", "points": ["The law of conservation of mass says mass is neither created nor destroyed in a chemical reaction.", "The law of constant proportions says a compound always has its elements in a fixed ratio by mass; in water H : O = 1 : 8.", "Dalton's atomic theory says matter is made of atoms that cannot be created or destroyed in a chemical reaction.", "Symbols of elements use one or two letters, the first capital and the second small; some come from Latin names like Na, K, Fe.", "The atomic mass unit is 1/12 of the mass of a carbon-12 atom.", "A molecule is two or more atoms bonded together, and atomicity is the number of atoms in it.", "Ions are charged particles: cations are positive and anions are negative, and polyatomic ions are charged groups of atoms.", "Valency is the combining capacity of an element, and chemical formulae are written by criss-crossing valencies.", "Molecular mass or formula unit mass is the sum of the atomic masses of all the atoms in the formula.", "One mole contains 6.022 × 10²³ particles, and its mass in grams equals the atomic or molecular mass in u."]},
  {"id": "class-9-science-structure-of-the-atom", "course": "c9-science", "cls": 9, "subject": "Science", "medium": "English", "no": 4, "title": "Structure of the Atom", "summary": "Atoms contain electrons, protons and neutrons, and the model of the atom developed from Thomson to Rutherford to Bohr. Electrons are arranged in shells, and this decides the valency of an atom. Atomic number, mass number, isotopes and isobars describe the differences between atoms.", "points": ["Atoms contain charged particles: the electron (−1) was found by Thomson, the proton (+1) came from Goldstein's canal rays, and the neutron (no charge) by Chadwick.", "An atom is neutral because the number of electrons equals the number of protons.", "Thomson's model pictured an atom as a positive sphere with electrons embedded in it, but it had no nucleus.", "In Rutherford's gold foil experiment most alpha particles passed straight, which showed that most of the atom is empty space.", "Rutherford's model has a tiny dense positive nucleus with electrons revolving around it, but it could not explain the stability of the atom.", "Bohr's model says electrons move in fixed shells without radiating energy.", "A shell can hold a maximum of 2n² electrons, and the outermost shell can hold at most 8.", "Valency depends on the valence electrons: atoms gain, lose or share electrons to get a full outer shell, and noble gases have valency zero.", "Atomic number is the number of protons, mass number is protons plus neutrons, and neutrons = A − Z.", "Isotopes have the same atomic number but different mass numbers, while isobars have the same mass number but different atomic numbers."]},
  {"id": "class-9-science-the-fundamental-unit-of-life", "course": "c9-science", "cls": 9, "subject": "Science", "medium": "English", "no": 5, "title": "The Fundamental Unit of Life", "summary": "The cell is the basic structural and functional unit of all living organisms. Every cell has a plasma membrane, cytoplasm and a nucleus, and special organelles in the cytoplasm share the work of the cell. Plant and animal cells have some common and some different parts.", "points": ["Robert Hooke saw the first cells in a thin slice of cork in 1665 and named them cells.", "The cell theory of Schleiden and Schwann says that all plants and animals are made of cells, and Virchow added that new cells arise only from existing cells.", "Unicellular organisms have one cell that does all the work, while multicellular organisms have many cells with division of labour.", "The plasma membrane is selectively permeable, and substances move across it by diffusion and osmosis.", "A cell kept in a hypotonic solution swells, in an isotonic solution stays the same, and in a hypertonic solution shrinks.", "The cell wall, made of cellulose, is found in plant cells and gives them shape and strength; plasmolysis is the shrinking of cell contents away from it.", "The nucleus has a double-layered membrane and chromosomes of DNA and protein, and it controls the activities and division of the cell.", "Prokaryotic cells have no nuclear membrane or membrane-bound organelles, while eukaryotic cells have both.", "Ribosomes make proteins, the endoplasmic reticulum carries materials, the Golgi apparatus packages them, and lysosomes digest waste.", "Mitochondria release energy as ATP, plastids are found only in plant cells, and vacuoles store substances."]},
  {"id": "class-9-science-tissues", "course": "c9-science", "cls": 9, "subject": "Science", "medium": "English", "no": 6, "title": "Tissues", "summary": "A tissue is a group of similar cells that work together for a particular function. Plants have meristematic and permanent tissues, while animals have epithelial, connective, muscular and nervous tissues. Tissues give division of labour in multicellular organisms.", "points": ["A tissue is a group of cells similar in structure that work together to do a particular function.", "Plant tissues are of two kinds, meristematic tissue that divides and permanent tissue that does not.", "Apical meristem increases length, lateral meristem (cambium) increases girth, and intercalary meristem helps regrowth at the base of leaves.", "Parenchyma, collenchyma and sclerenchyma are simple permanent tissues that store food, give flexibility and give hardness respectively.", "The epidermis protects the plant, stomata with guard cells allow gas exchange and transpiration, and cork forms the protective bark of old stems.", "Xylem carries water and minerals upward, while phloem carries food from the leaves to other parts.", "Epithelial tissue covers and lines the body and organs, and it has squamous, cuboidal, columnar, ciliated and glandular types.", "Connective tissues such as blood, bone, ligament, tendon, cartilage, areolar and adipose tissue join, support and protect parts of the body.", "Striated, smooth and cardiac are the three kinds of muscle, and muscles move the body by contracting and relaxing.", "Nervous tissue is made of neurons, which have a cell body, dendrites and an axon and carry messages quickly."]},
  {"id": "class-9-science-diversity-in-living-organisms", "course": "c9-science", "cls": 9, "subject": "Science", "medium": "English", "no": 7, "title": "Diversity in Living Organisms", "summary": "Living organisms are classified into groups on the basis of similarities, starting from basic characteristics such as the type of cell. Whittaker's five kingdoms, the plant and animal groups and the binomial system of naming help us study the great variety of life. Biodiversity is richest in the warm, humid tropics.", "points": ["Classification arranges organisms into groups on the basis of similarities, which makes the study of millions of organisms easy.", "Basic characteristics such as the type of cell, number of cells, cell wall and mode of nutrition are used first, and later features are used for sub-groups.", "Evolution is the gradual change in organisms over a long time, and older groups are not 'lower' than recent ones.", "Biodiversity is the variety of life in a region, and it is highest in the tropics between the Tropic of Cancer and the Tropic of Capricorn.", "The hierarchy of classification is kingdom, phylum or division, class, order, family, genus and species.", "Whittaker's five kingdoms are Monera, Protista, Fungi, Plantae and Animalia.", "Plants are divided into thallophytes, bryophytes, pteridophytes, gymnosperms and angiosperms, and angiosperms are monocots or dicots.", "Animals are divided into phyla such as Porifera, Coelenterata, Platyhelminthes, Nematoda, Annelida, Arthropoda, Mollusca, Echinodermata, Protochordata and Vertebrata.", "Vertebrates have five classes: Pisces, Amphibia, Reptilia, Aves and Mammalia, which differ in body covering, breathing, heart and body temperature.", "Linnaeus gave the binomial system, in which a scientific name has a genus name and a species name written in Latin, as in Homo sapiens."]},
  {"id": "class-9-science-motion", "course": "c9-science", "cls": 9, "subject": "Science", "medium": "English", "no": 8, "title": "Motion", "summary": "Motion is the change in position of an object with time with respect to a reference point. This chapter explains distance, displacement, speed, velocity and acceleration, their graphs, the three equations of motion and uniform circular motion.", "points": ["An object is in motion when its position changes with time with respect to a reference point, and motion is relative to the observer.", "Distance is the total path length (a scalar), while displacement is the shortest straight-line distance from start to end with direction (a vector).", "Displacement can be zero even when the distance is not, for example when an object returns to its starting point.", "Uniform motion means equal distances in equal time intervals; non-uniform motion means unequal distances in equal time intervals.", "Speed = distance/time is a scalar, and velocity = displacement/time is a vector; both are measured in m s⁻¹, and 1 m s⁻¹ = 3.6 km/h.", "Acceleration is the rate of change of velocity, a = (v – u)/t, with SI unit m s⁻²; it is negative (retardation) when velocity decreases.", "On a distance-time graph the slope gives speed; on a velocity-time graph the slope gives acceleration and the area under the graph gives distance.", "For uniform acceleration in a straight line: v = u + at, s = ut + ½at² and v² = u² + 2as.", "In uniform circular motion the speed is constant but the direction keeps changing, so the motion is accelerated; v = 2πr/t."]},
  {"id": "class-9-science-force-and-laws-of-motion", "course": "c9-science", "cls": 9, "subject": "Science", "medium": "English", "no": 9, "title": "Force and Laws of Motion", "summary": "A force is a push, pull or hit that can change the state of motion or the shape of a body. Newton's three laws of motion explain inertia, the relation F = ma, action and reaction, and the conservation of momentum.", "points": ["A force is a push, pull or hit; it can start, stop or change the speed, direction or shape of a body.", "Balanced forces are equal and opposite and do not change the motion, while unbalanced forces change the velocity of a body.", "Galileo's inclined-plane experiments showed that no force is needed to keep a body in uniform motion; a force is needed only to change the motion, and friction is what slows objects down.", "Newton's first law (law of inertia): a body stays at rest or in uniform motion in a straight line unless an external unbalanced force acts on it.", "Inertia is the tendency of a body to resist a change in its state, and mass is the measure of inertia.", "Momentum is the product of mass and velocity, p = mv, with SI unit kg m s⁻¹.", "Newton's second law: the rate of change of momentum is proportional to the unbalanced force, which gives F = ma; one newton is 1 kg m s⁻².", "Newton's third law: to every action there is an equal and opposite reaction, and the two forces act on different bodies.", "The law of conservation of momentum says that the total momentum of an isolated system stays the same before and after a collision, as seen in gun recoil and rocket motion."]},
  {"id": "class-9-science-gravitation", "course": "c9-science", "cls": 9, "subject": "Science", "medium": "English", "no": 10, "title": "Gravitation", "summary": "Every object in the universe attracts every other object with a gravitational force. This chapter covers the universal law of gravitation, free fall and g, mass and weight, thrust and pressure, buoyancy, Archimedes' principle and relative density.", "points": ["The centripetal force keeps a body moving in a circle, and the Earth's gravitational pull supplies it for the Moon's orbit.", "The universal law of gravitation states F = GMm/d²: the force is proportional to the product of the masses and inversely proportional to the square of the distance.", "The universal gravitational constant G = 6.67 × 10⁻¹¹ N m² kg⁻² is the same everywhere and was first measured by Cavendish.", "Kepler's laws say that planets move in ellipses with the Sun at a focus, sweep equal areas in equal times, and obey r³ ∝ T².", "Free fall is motion under gravity alone, with acceleration g = GM/R² ≈ 9.8 m s⁻², which does not depend on the mass of the object.", "The value of g is greater at the poles than at the equator and decreases as we go higher above the Earth.", "Mass is the quantity of matter and stays constant everywhere, while weight W = mg is a force that changes with g; the weight on the Moon is 1/6 of that on the Earth.", "Pressure = thrust/area has the SI unit pascal (N m⁻²); the same force on a smaller area gives greater pressure.", "By Archimedes' principle, a body immersed in a fluid feels an upward force equal to the weight of the fluid displaced, so a body floats if its density is less than that of the liquid.", "Relative density is the ratio of the density of a substance to the density of water and has no unit."]},
  {"id": "class-9-science-work-and-energy", "course": "c9-science", "cls": 9, "subject": "Science", "medium": "English", "no": 11, "title": "Work and Energy", "summary": "In science, work is done only when a force acts on an object and the object is displaced. Energy is the capacity to do work and it changes from one form to another without any loss in total, while power is the rate of doing work.", "points": ["Work is done only when a force acts on an object and the object moves through a distance.", "Work done by a constant force is W = F × s, and its SI unit is the joule (1 J = 1 N m).", "Work is positive if force and displacement are in the same direction, negative if they are opposite, and zero if there is no displacement or the force is perpendicular to it.", "Energy is the capacity of a body to do work and is measured in joules; the Sun is the biggest natural source of energy.", "Kinetic energy is the energy of motion, Eₖ = ½mv², so doubling the speed makes it four times.", "Potential energy is the energy due to position or shape, and gravitational potential energy is Eₚ = mgh.", "The work done against gravity depends only on the vertical height and not on the path.", "The law of conservation of energy says energy can neither be created nor destroyed, only changed from one form to another.", "For a freely falling body the sum of potential and kinetic energy stays constant at every point.", "Power is the rate of doing work, P = W/t, measured in watts, and the commercial unit of energy is the kilowatt hour (1 kWh = 3.6 × 10⁶ J)."]},
  {"id": "class-9-science-sound", "course": "c9-science", "cls": 9, "subject": "Science", "medium": "English", "no": 12, "title": "Sound", "summary": "Sound is produced by vibrating objects and travels as longitudinal waves of compressions and rarefactions through a material medium. Its pitch, loudness and quality depend on frequency, amplitude and the nature of the source, and it has useful applications such as echo, SONAR and ultrasound.", "points": ["Sound is produced when an object vibrates, and it produces the sensation of hearing in the ear.", "Sound needs a material medium such as air, water or a solid, and cannot travel through a vacuum.", "In a sound wave the particles only vibrate about their mean positions and only the disturbance travels forward.", "Sound is a longitudinal wave made of compressions (high pressure) and rarefactions (low pressure).", "The wavelength, frequency, time period and amplitude describe a wave, and speed v = frequency × wavelength.", "Pitch depends on frequency, loudness depends on amplitude, and quality (timbre) lets us tell two sounds of the same pitch and loudness apart.", "The speed of sound is greatest in solids, less in liquids and least in gases, and it increases with temperature.", "An echo is heard when the reflected sound arrives at least 0.1 s after the original, so the reflector must be at least about 17.2 m away.", "The audible range of humans is 20 Hz to 20 kHz; sound below it is infrasound and above it is ultrasound.", "Ultrasound is used in SONAR (d = vt/2), cleaning, finding cracks in metals and medical imaging, and the human ear changes sound vibrations into signals for the brain."]},
  {"id": "class-9-science-why-do-we-fall-ill", "course": "c9-science", "cls": 9, "subject": "Science", "medium": "English", "no": 13, "title": "Why Do We Fall Ill?", "summary": "Health means physical, mental and social well-being, and it depends on our surroundings as well as on ourselves. Diseases are caused by infectious agents and other causes, spread in different ways, and are best controlled by prevention, good nutrition and vaccination.", "points": ["Health is a state of physical, mental and social well-being and not just the absence of disease.", "Our health depends on clean surroundings, safe water, food, economic condition and social harmony.", "Symptoms show that someone is ill but not which disease it is, so doctors use laboratory tests to confirm it.", "Acute diseases last a short time, while chronic diseases such as tuberculosis last long and weaken the body.", "Most diseases have an immediate cause and also contributory causes such as poor nutrition, poverty and unclean water.", "Infectious agents are viruses, bacteria, fungi, protozoa and worms, and each group needs a different treatment.", "Antibiotics such as penicillin act on bacteria by blocking their life processes, but they do not work on viruses.", "Infectious diseases spread through air, water, direct contact and vectors such as the Anopheles mosquito.", "The symptoms of a disease depend on the organ attacked, and the immune system responds with inflammation; HIV destroys this immune system.", "Prevention is better than cure: clean surroundings avoid exposure to microbes, and vaccination (started by Edward Jenner) builds immunity against specific diseases."]},
  {"id": "class-9-science-natural-resources", "course": "c9-science", "cls": 9, "subject": "Science", "medium": "English", "no": 14, "title": "Natural Resources", "summary": "Life on Earth depends on the soil, water and air of the Earth and the energy of the Sun. These resources interact with living things and move in cycles such as the water, nitrogen, carbon and oxygen cycles. Human activities pollute air, water and soil and damage the ozone layer, so we must use resources carefully.", "points": ["The lithosphere (soil and rocks), hydrosphere (water) and atmosphere (air) meet in the biosphere, where life exists.", "Living things are the biotic components, and air, water, soil and sunlight are the abiotic components of the environment.", "Air is mainly nitrogen (about 78 percent) and oxygen (about 21 percent); the level of carbon dioxide stays balanced by photosynthesis and by shell formation in marine animals.", "Winds are caused by uneven heating of land and sea, and rain forms when water vapour condenses on dust particles to make clouds.", "Burning of fossil fuels releases oxides of sulphur and nitrogen, which cause acid rain, smog and diseases, and lichens act as indicators of air pollution.", "Water is essential for all life processes, and it is polluted by fertilisers, pesticides, sewage, factory wastes and hot water (thermal pollution).", "Soil forms from rocks broken down by the Sun, water, wind and living organisms, and humus and microorganisms make the topsoil fertile.", "Soil erosion removes the topsoil, and plant roots, forests, terraces and cover crops help to prevent it.", "Biogeochemical cycles (water, nitrogen, carbon and oxygen) move materials between living things and the surroundings and keep nature in balance.", "Increase of carbon dioxide causes the greenhouse effect and global warming, and CFCs destroy the ozone layer that protects us from ultraviolet rays."]},
  {"id": "class-9-science-improvement-in-food-resources", "course": "c9-science", "cls": 9, "subject": "Science", "medium": "English", "no": 15, "title": "Improvement in Food Resources", "summary": "As the population grows, we must raise the production of crops and animal products without damaging natural resources. This is done by improving crop varieties, managing nutrients, irrigation and cropping patterns, and protecting crops and stored grain. Animal husbandry, poultry, fisheries and bee-keeping give more food and income.", "points": ["Food production must increase because the population is growing and cultivable land cannot be increased much; the Green Revolution raised grain output and the White Revolution raised milk output.", "Cereals give carbohydrates, pulses give proteins, oilseeds give fats, and fruits and vegetables give vitamins and minerals.", "Kharif crops are grown in the rainy season and rabi crops in winter, and crop improvement includes variety improvement, production management and crop protection.", "New varieties are developed by hybridisation or by genetic modification for high yield, good quality, resistance to stress, shorter duration and wide adaptability.", "Plants need 16 nutrients: six macronutrients and seven micronutrients come from the soil, while air and water supply carbon, hydrogen and oxygen.", "Manure, compost, vermicompost and green manure improve the soil, while fertilisers give quick nutrients but harm soil and water if overused.", "Irrigation by wells, canals, river lift systems and tanks, together with rainwater harvesting, supplies water to crops.", "Mixed cropping, intercropping and crop rotation improve the use of nutrients and reduce risk, pests and diseases.", "Weeds, insect pests and diseases reduce yield and are controlled by preventive, biological and careful chemical methods, and stored grain needs cleaning, drying and fumigation.", "Cattle farming, poultry, composite fish culture, mariculture and bee-keeping provide milk, eggs, meat, fish, honey and wax with good management."]},
  {
    "id": "class-11-biology-the-living-world",
    "course": "c11-biology",
    "cls": 11,
    "subject": "Biology",
    "medium": "English",
    "no": 1,
    "title": "The Living World",
    "summary": "This chapter is about the diversity of living organisms and how biologists identify, name and classify them.",
    "points": [
      "About 1.7–1.8 million species are known and described; this variety is called biodiversity.",
      "Nomenclature gives each organism one name accepted all over the world.",
      "Plant names follow ICBN and animal names follow ICZN.",
      "Binomial nomenclature, given by Carolus Linnaeus, uses a generic name and a specific epithet.",
      "The genus starts with a capital letter and the epithet with a small letter; printed names are in italics.",
      "Characterisation, identification, classification and nomenclature are the basic processes of taxonomy.",
      "Systematics also studies the evolutionary relationships among organisms.",
      "Categories in ascending order: species, genus, family, order, class, phylum or division, kingdom.",
      "The higher the category, the fewer the characters shared by its members."
    ]
  },
  {
    "id": "class-11-biology-biological-classification",
    "course": "c11-biology",
    "cls": 11,
    "subject": "Biology",
    "medium": "English",
    "no": 2,
    "title": "Biological Classification",
    "summary": "This chapter explains the five kingdom classification, with a closer look at Monera, Protista and Fungi, and introduces viruses, viroids, prions and lichens.",
    "points": [
      "Whittaker (1969) proposed five kingdoms: Monera, Protista, Fungi, Plantae and Animalia.",
      "His criteria were cell structure, body organisation, nutrition, reproduction and phylogenetic relationships.",
      "Monera contains bacteria, which are prokaryotic and show the greatest metabolic diversity.",
      "Archaebacteria live in harsh habitats; eubacteria include cyanobacteria. Mycoplasma lack a cell wall.",
      "Protista includes single-celled eukaryotes: chrysophytes, dinoflagellates, euglenoids, slime moulds and protozoans.",
      "Fungi are heterotrophs with chitin cell walls; their body is usually made of hyphae forming a mycelium.",
      "Fungal classes: Phycomycetes, Ascomycetes, Basidiomycetes and Deuteromycetes.",
      "Viruses are nucleoproteins; viroids are free RNA; prions are abnormally folded proteins.",
      "Lichens are symbiotic associations of algae and fungi and indicate clean air."
    ]
  },
  {
    "id": "class-11-biology-plant-kingdom",
    "course": "c11-biology",
    "cls": 11,
    "subject": "Biology",
    "medium": "English",
    "no": 3,
    "title": "Plant Kingdom",
    "summary": "This chapter describes the main groups of the plant kingdom: algae, bryophytes, pteridophytes, gymnosperms and angiosperms.",
    "points": [
      "Classification systems are artificial, natural or phylogenetic.",
      "Algae are simple, thalloid, autotrophic and mostly aquatic.",
      "Algae have three classes: Chlorophyceae, Phaeophyceae and Rhodophyceae.",
      "Bryophytes live on soil but need water for sexual reproduction; their main body is a gametophyte.",
      "Liverworts and mosses are the two groups of bryophytes.",
      "Pteridophytes have a sporophyte with true roots, stem, leaves and vascular tissues.",
      "Gymnosperms have naked ovules and seeds.",
      "Angiosperms have flowers and seeds enclosed in fruits; they are dicots and monocots."
    ]
  },
  {
    "id": "class-11-biology-animal-kingdom",
    "course": "c11-biology",
    "cls": 11,
    "subject": "Biology",
    "medium": "English",
    "no": 4,
    "title": "Animal Kingdom",
    "summary": "This chapter explains how animals are classified using basic features and describes the main phyla and the classes of vertebrates.",
    "points": [
      "Animals are classified by level of organisation, symmetry, germ layers, coelom, segmentation and notochord.",
      "Porifera (sponges) have a canal system and choanocytes.",
      "Cnidarians have cnidoblasts; ctenophores have comb plates.",
      "Platyhelminthes are flat and acoelomate; aschelminthes are round and pseudocoelomate.",
      "Annelids are segmented; arthropods, the largest phylum, have jointed appendages.",
      "Molluscs have a mantle and usually a shell; echinoderms have a water vascular system.",
      "Hemichordates are worm-like marine animals with proboscis, collar and trunk.",
      "Chordates have a notochord, a dorsal hollow nerve cord and pharyngeal gill slits.",
      "Vertebrates include cyclostomes, two classes of fishes, amphibians, reptiles, birds and mammals."
    ]
  },
  {
    "id": "class-11-biology-morphology-of-flowering-plants",
    "course": "c11-biology",
    "cls": 11,
    "subject": "Biology",
    "medium": "English",
    "no": 5,
    "title": "Morphology of Flowering Plants",
    "summary": "This chapter gives the standard terms used to describe the root, stem, leaf, inflorescence, flower, fruit and seed, and describes the family Solanaceae.",
    "points": [
      "Roots are of tap, fibrous or adventitious type.",
      "The stem has nodes, internodes and buds, and develops from the plumule.",
      "A leaf has a leaf base, petiole and lamina; venation is reticulate or parallel.",
      "Phyllotaxy may be alternate, opposite or whorled.",
      "Inflorescence is of two main types: racemose and cymose.",
      "A flower has four whorls: calyx, corolla, androecium and gynoecium.",
      "Flowers are hypogynous, perigynous or epigynous, according to the position of the ovary.",
      "Placentation may be marginal, axile, parietal, free central or basal.",
      "The ripened ovary forms the fruit and the ovules form seeds.",
      "Solanaceae, the potato family, includes tomato, brinjal, potato and chilli."
    ]
  },
  {
    "id": "class-11-biology-anatomy-of-flowering-plants",
    "course": "c11-biology",
    "cls": 11,
    "subject": "Biology",
    "medium": "English",
    "no": 6,
    "title": "Anatomy of Flowering Plants",
    "summary": "This chapter describes the three tissue systems of flowering plants and the internal structure of the roots, stems and leaves of dicots and monocots.",
    "points": [
      "Anatomy is the study of the internal structure of organisms.",
      "The three tissue systems are epidermal, ground and vascular.",
      "Stomata have two guard cells and regulate transpiration and gaseous exchange.",
      "Vascular bundles are radial in roots and usually conjoint in stems and leaves.",
      "Open bundles have cambium; closed bundles do not.",
      "A monocot root has more than six xylem bundles and a large pith.",
      "A dicot stem has vascular bundles arranged in a ring.",
      "A monocot stem has scattered vascular bundles with sclerenchymatous sheaths.",
      "A dorsiventral leaf has palisade and spongy parenchyma; an isobilateral leaf does not."
    ]
  },
  {
    "id": "class-11-biology-structural-organisation-in-animals",
    "course": "c11-biology",
    "cls": 11,
    "subject": "Biology",
    "medium": "English",
    "no": 7,
    "title": "Structural Organisation in Animals",
    "summary": "This chapter explains how cells form tissues, organs and organ systems, and describes the external features and internal organ systems of the frog.",
    "points": [
      "A tissue is a group of similar cells with intercellular substances that performs a function.",
      "Two or more organs doing a common function form an organ system.",
      "The common Indian frog is Rana tigrina, a cold blooded amphibian.",
      "The body of a frog has a head and trunk, with no neck or tail.",
      "The alimentary canal ends in the cloaca; liver and pancreas are digestive glands.",
      "Frogs breathe through skin in water, and through skin, buccal cavity and lungs on land.",
      "The circulatory system is closed and the heart has three chambers.",
      "Frogs excrete urea through a pair of kidneys and ureters.",
      "Fertilisation is external and the tadpole changes into the adult by metamorphosis."
    ]
  },
  {
    "id": "class-11-biology-cell-the-unit-of-life",
    "course": "c11-biology",
    "cls": 11,
    "subject": "Biology",
    "medium": "English",
    "no": 8,
    "title": "Cell: The Unit of Life",
    "summary": "This chapter describes the cell theory, the structure of prokaryotic and eukaryotic cells and the structure and functions of cell organelles.",
    "points": [
      "The cell is the basic structural and functional unit of life.",
      "All organisms are made of cells, and all cells arise from pre-existing cells.",
      "Prokaryotic cells lack a membrane bound nucleus and organelles.",
      "The cell membrane is explained by the fluid mosaic model of Singer and Nicolson.",
      "The endomembrane system includes ER, Golgi apparatus, lysosomes and vacuoles.",
      "Mitochondria are the sites of aerobic respiration and produce ATP.",
      "Chloroplasts trap light energy for photosynthesis.",
      "Ribosomes are 70S in prokaryotes and 80S in eukaryotes.",
      "Cilia and flagella of eukaryotes have a 9+2 arrangement of microtubules.",
      "The nucleus contains chromatin and nucleoli and controls cell activities."
    ]
  },
  {
    "id": "class-11-biology-biomolecules",
    "course": "c11-biology",
    "cls": 11,
    "subject": "Biology",
    "medium": "English",
    "no": 9,
    "title": "Biomolecules",
    "summary": "This chapter describes the chemical compounds found in living tissues, mainly proteins, polysaccharides, nucleic acids and lipids, and explains how enzymes work.",
    "points": [
      "Water is the most abundant chemical in living organisms.",
      "Grinding tissue in trichloroacetic acid gives acid soluble and acid insoluble fractions.",
      "Primary metabolites have known roles; secondary metabolites include pigments, alkaloids and toxins.",
      "Proteins are polymers of amino acids joined by peptide bonds.",
      "Proteins have primary, secondary, tertiary and quaternary structure.",
      "Polysaccharides such as starch, glycogen, cellulose and chitin are long chains of sugars.",
      "Nucleic acids, DNA and RNA, are polymers of nucleotides.",
      "Enzymes lower the activation energy of reactions.",
      "Enzyme activity depends on temperature, pH and substrate concentration.",
      "Enzymes are grouped into six classes; some need cofactors."
    ]
  },
  {
    "id": "class-11-biology-cell-cycle-and-cell-division",
    "course": "c11-biology",
    "cls": 11,
    "subject": "Biology",
    "medium": "English",
    "no": 10,
    "title": "Cell Cycle and Cell Division",
    "summary": "This chapter describes the phases of the cell cycle and explains mitosis and meiosis and their significance.",
    "points": [
      "The cell cycle has two basic phases: interphase and M phase.",
      "Interphase has G1, S and G2 phases; DNA replicates in the S phase.",
      "Cells that stop dividing enter the quiescent G0 stage.",
      "Mitosis has prophase, metaphase, anaphase and telophase.",
      "Cytokinesis occurs by a furrow in animal cells and a cell plate in plant cells.",
      "Mitosis keeps the chromosome number the same and helps in growth and repair.",
      "Meiosis has two divisions and gives four haploid cells.",
      "Prophase I has leptotene, zygotene, pachytene, diplotene and diakinesis.",
      "Crossing over occurs in pachytene.",
      "Meiosis keeps the species chromosome number constant and creates variation."
    ]
  },
  {
    "id": "class-11-biology-photosynthesis-in-higher-plants",
    "course": "c11-biology",
    "cls": 11,
    "subject": "Biology",
    "medium": "English",
    "no": 11,
    "title": "Photosynthesis in Higher Plants",
    "summary": "This chapter explains how green plants use light energy to make sugar, covering the light reaction, the Calvin cycle, the C4 pathway and the factors affecting photosynthesis.",
    "points": [
      "Photosynthesis is the main source of food on earth and releases oxygen.",
      "The oxygen released comes from water, not from carbon dioxide.",
      "Light reactions occur in the membranes of chloroplasts; sugar is made in the stroma.",
      "Chlorophyll a is the chief pigment; the others are accessory pigments.",
      "PS II has the reaction centre P680 and PS I has P700.",
      "Splitting of water at PS II gives protons, electrons and oxygen.",
      "ATP is made by chemiosmosis using a proton gradient.",
      "The Calvin cycle has carboxylation, reduction and regeneration stages.",
      "One glucose needs 6 CO2, 18 ATP and 12 NADPH.",
      "C4 plants have Kranz anatomy and no photorespiration.",
      "Light, CO2, temperature and water affect the rate of photosynthesis."
    ]
  },
  {
    "id": "class-11-biology-respiration-in-plants",
    "course": "c11-biology",
    "cls": 11,
    "subject": "Biology",
    "medium": "English",
    "no": 12,
    "title": "Respiration in Plants",
    "summary": "This chapter explains how plant cells break down food to release energy and store it as ATP, through glycolysis, fermentation, the Krebs cycle and the electron transport system.",
    "points": [
      "Respiration is the oxidation of food in cells with the release of energy.",
      "Plants exchange gases through stomata and lenticels.",
      "ATP is the energy currency of the cell.",
      "Glycolysis occurs in the cytoplasm and gives two pyruvic acids from one glucose.",
      "Fermentation occurs without oxygen and gives ethanol or lactic acid.",
      "Pyruvate is converted to acetyl CoA before the Krebs cycle.",
      "The Krebs cycle occurs in the mitochondrial matrix.",
      "The electron transport system is on the inner mitochondrial membrane.",
      "The respiratory pathway is amphibolic.",
      "RQ is 1 for carbohydrates and less than 1 for fats."
    ]
  },
  {
    "id": "class-11-biology-plant-growth-and-development",
    "course": "c11-biology",
    "cls": 11,
    "subject": "Biology",
    "medium": "English",
    "no": 13,
    "title": "Plant Growth and Development",
    "summary": "This chapter describes how plants grow and develop, and how growth regulators such as auxins, gibberellins, cytokinins, ethylene and abscisic acid control these processes.",
    "points": [
      "Growth is an irreversible permanent increase in size.",
      "Plant growth is open because meristems remain active throughout life.",
      "Growth has meristematic, elongation and maturation phases.",
      "Growth may be arithmetic or geometric; a sigmoid curve is typical.",
      "Differentiated cells can dedifferentiate and redifferentiate.",
      "Development is the sum of growth and differentiation.",
      "Auxins cause apical dominance and help rooting.",
      "Gibberellins increase stem length and cause bolting.",
      "Cytokinins promote cell division and delay senescence.",
      "Ethylene ripens fruits; abscisic acid is the stress hormone."
    ]
  },
  {
    "id": "class-11-biology-breathing-and-exchange-of-gases",
    "course": "c11-biology",
    "cls": 11,
    "subject": "Biology",
    "medium": "English",
    "no": 14,
    "title": "Breathing and Exchange of Gases",
    "summary": "This chapter describes the human respiratory system, how we breathe, how gases are exchanged and carried by the blood, and some respiratory disorders.",
    "points": [
      "Breathing exchanges oxygen from the air with carbon dioxide from the body.",
      "Alveoli are the primary sites of gas exchange.",
      "Inspiration and expiration occur because of pressure differences.",
      "The diaphragm and intercostal muscles help in breathing.",
      "Tidal volume is about 500 mL.",
      "Vital capacity equals ERV plus TV plus IRV.",
      "Gases are exchanged by diffusion according to partial pressures.",
      "About 97 per cent of oxygen is carried by red blood cells.",
      "About 70 per cent of carbon dioxide is carried as bicarbonate.",
      "The respiratory rhythm centre is in the medulla.",
      "Asthma, emphysema and occupational disorders affect the respiratory system."
    ]
  },
  {
    "id": "class-11-biology-body-fluids-and-circulation",
    "course": "c11-biology",
    "cls": 11,
    "subject": "Biology",
    "medium": "English",
    "no": 15,
    "title": "Body Fluids and Circulation",
    "summary": "This chapter describes blood and lymph, blood groups, clotting, the human heart and circulation, the ECG and common disorders of the circulatory system.",
    "points": [
      "Blood is a connective tissue made of plasma and formed elements.",
      "RBCs carry respiratory gases using haemoglobin.",
      "WBCs defend the body and platelets help in clotting.",
      "ABO grouping depends on antigens A and B on red cells.",
      "Rh incompatibility can harm the foetus in a later pregnancy.",
      "Lymph is a colourless fluid that carries fats and lymphocytes.",
      "The human heart has four chambers and is myogenic.",
      "The sino-atrial node is the pacemaker.",
      "Cardiac output is about 5 litres per minute.",
      "Humans have double circulation: pulmonary and systemic.",
      "ECG records the electrical activity of the heart."
    ]
  },
  {
    "id": "class-11-biology-excretory-products-and-their-elimination",
    "course": "c11-biology",
    "cls": 11,
    "subject": "Biology",
    "medium": "English",
    "no": 16,
    "title": "Excretory Products and their Elimination",
    "summary": "This chapter describes nitrogenous wastes, the human excretory system, how urine is formed and concentrated, how kidney function is regulated and some kidney disorders.",
    "points": [
      "Ammonia, urea and uric acid are the main nitrogenous wastes.",
      "Animals are ammonotelic, ureotelic or uricotelic.",
      "The nephron is the functional unit of the kidney.",
      "Urine forms by filtration, reabsorption and secretion.",
      "GFR is about 125 mL per minute.",
      "Nearly 99 per cent of the filtrate is reabsorbed.",
      "The counter current mechanism concentrates urine.",
      "ADH and the renin-angiotensin mechanism regulate kidney function.",
      "Micturition is the release of urine by a reflex.",
      "Lungs, liver and skin also help in excretion.",
      "Haemodialysis and kidney transplant treat kidney failure."
    ]
  },
  {
    "id": "class-11-biology-locomotion-and-movement",
    "course": "c11-biology",
    "cls": 11,
    "subject": "Biology",
    "medium": "English",
    "no": 17,
    "title": "Locomotion and Movement",
    "summary": "This chapter describes the types of movement, the structure and contraction of muscles, the human skeleton, joints and disorders of muscles and bones.",
    "points": [
      "Cells of the human body show amoeboid, ciliary and muscular movement; all locomotion is movement, but not all movement is locomotion.",
      "Skeletal muscle is striated and voluntary, visceral muscle is smooth and involuntary, and cardiac muscle is striated, branched and involuntary.",
      "A sarcomere, between two Z lines, is the functional unit of contraction; thin filaments are actin and thick filaments are myosin.",
      "The thin filament has F actin, tropomyosin and troponin; the thick filament is made of meromyosins whose heads act as ATPase.",
      "Sliding filament theory: Ca++ uncovers the sites on actin, myosin forms cross bridges and pulls actin, so the sarcomere shortens.",
      "Red fibres have much myoglobin and many mitochondria; white fibres have little myoglobin and depend on anaerobic respiration.",
      "The human skeleton has 206 bones: 80 in the axial skeleton (skull, vertebral column, sternum, ribs) and the rest in the appendicular skeleton (limbs and girdles).",
      "The vertebral column has 26 vertebrae, and there are 12 pairs of ribs: true, false and floating.",
      "Joints are fibrous (immovable), cartilaginous (slightly movable) or synovial (freely movable).",
      "Disorders include myasthenia gravis, muscular dystrophy, tetany, arthritis, osteoporosis and gout."
    ]
  },
  {
    "id": "class-11-biology-neural-control-and-coordination",
    "course": "c11-biology",
    "cls": 11,
    "subject": "Biology",
    "medium": "English",
    "no": 18,
    "title": "Neural Control and Coordination",
    "summary": "This chapter describes the human neural system, the structure of a neuron, how nerve impulses are generated and transmitted, and the parts of the brain.",
    "points": [
      "The neural system gives quick point-to-point coordination; the endocrine system gives chemical coordination through hormones.",
      "The human neural system has the CNS (brain and spinal cord) and the PNS; the PNS has somatic and autonomic divisions.",
      "A neuron has a cell body, dendrites and an axon; neurons may be multipolar, bipolar or unipolar.",
      "Axons are myelinated or non-myelinated; gaps in the myelin sheath are the nodes of Ranvier.",
      "At rest the membrane is polarised (outside positive) and the sodium-potassium pump sends out 3 Na+ for every 2 K+ taken in.",
      "A stimulus lets Na+ rush in, producing an action potential that travels along the axon as the nerve impulse.",
      "Synapses are electrical or chemical; at chemical synapses neurotransmitters cross the synaptic cleft.",
      "The brain is covered by three meninges: dura mater, arachnoid and pia mater.",
      "The forebrain has the cerebrum, thalamus and hypothalamus; the two cerebral hemispheres are joined by the corpus callosum.",
      "The hindbrain has the pons, cerebellum and medulla; the midbrain, pons and medulla form the brain stem."
    ]
  },
  {
    "id": "class-11-biology-chemical-coordination-and-integration",
    "course": "c11-biology",
    "cls": 11,
    "subject": "Biology",
    "medium": "English",
    "no": 19,
    "title": "Chemical Coordination and Integration",
    "summary": "This chapter describes the human endocrine glands, the hormones they secrete and their functions, hormones of other tissues and how hormones act.",
    "points": [
      "Hormones are non-nutrient chemicals that act as intercellular messengers and are produced in trace amounts.",
      "Endocrine glands are ductless; the main ones are pituitary, pineal, thyroid, parathyroid, thymus, adrenal, pancreas, testis and ovary.",
      "The hypothalamus controls the pituitary by releasing and inhibiting hormones.",
      "The anterior pituitary secretes GH, PRL, TSH, ACTH, LH and FSH; the posterior pituitary releases oxytocin and vasopressin.",
      "The pineal gland secretes melatonin, which regulates the 24-hour rhythm; iodine deficiency causes goitre.",
      "PTH raises blood calcium, thyrocalcitonin lowers it, and thymosins help develop immunity.",
      "The adrenal medulla secretes adrenaline and noradrenaline; the cortex secretes glucocorticoids and mineralocorticoids.",
      "Insulin lowers and glucagon raises blood glucose; insulin deficiency or resistance causes diabetes mellitus.",
      "Testes secrete androgens; ovaries secrete estrogen and progesterone; the heart, kidney and gut also make hormones.",
      "Protein hormones act through membrane receptors and second messengers; steroid and thyroid hormones act through intracellular receptors and control genes."
    ]
  },
  {
    "id": "class-11-physics-units-and-measurement",
    "course": "c11-physics",
    "cls": 11,
    "subject": "Physics",
    "medium": "English",
    "no": 1,
    "title": "Units and Measurement",
    "summary": "Measurement compares a physical quantity with a fixed standard called a unit. This chapter covers SI units, significant figures and dimensional analysis.",
    "points": [
      "SI has seven base units: metre, kilogram, second, ampere, kelvin, mole and candela.",
      "Plane angle (radian) and solid angle (steradian) are dimensionless.",
      "Significant figures are all the reliable digits plus the first uncertain one; changing units does not change their number.",
      "In multiplication or division keep as many significant figures as the least precise value; in addition or subtraction keep the least number of decimal places.",
      "The dimensions of a quantity are the powers of the base quantities in it, for example force is [M L T⁻²].",
      "Only quantities with the same dimensions can be added, subtracted or equated.",
      "Dimensional analysis can check equations and deduce relations, but cannot find pure numbers such as 2π."
    ]
  },
  {
    "id": "class-11-physics-motion-in-a-straight-line",
    "course": "c11-physics",
    "cls": 11,
    "subject": "Physics",
    "medium": "English",
    "no": 2,
    "title": "Motion in a Straight Line",
    "summary": "This chapter describes motion along a line using velocity and acceleration, with graphs and the equations for uniform acceleration.",
    "points": [
      "Instantaneous velocity is v = dx/dt, the slope of the position-time graph.",
      "Acceleration is a = dv/dt, the slope of the velocity-time graph.",
      "The area under a velocity-time graph gives displacement.",
      "Average speed (path length / time) is never less than the magnitude of average velocity.",
      "For uniform acceleration: v = v₀ + at, x = v₀t + ½at², v² = v₀² + 2ax.",
      "In free fall the acceleration is g = 9.8 m s⁻² downward.",
      "The sign of velocity or acceleration depends on the chosen positive direction."
    ]
  },
  {
    "id": "class-11-physics-motion-in-a-plane",
    "course": "c11-physics",
    "cls": 11,
    "subject": "Physics",
    "medium": "English",
    "no": 3,
    "title": "Motion in a Plane",
    "summary": "This chapter introduces vectors and uses them to describe motion in two dimensions, including projectile and uniform circular motion.",
    "points": [
      "A scalar has only magnitude; a vector has magnitude and direction.",
      "Vectors add by the triangle or parallelogram law; R² = A² + B² + 2AB cos θ.",
      "A vector resolves into components Ax = A cos θ and Ay = A sin θ.",
      "Motion in a plane can be treated as two independent motions along perpendicular axes.",
      "A projectile follows a parabola: time of flight 2u sin θ/g, maximum height u² sin²θ/2g, range u² sin 2θ/g.",
      "Range is maximum at 45°.",
      "Uniform circular motion has centripetal acceleration v²/r = ω²r towards the centre."
    ]
  },
  {
    "id": "class-12-biology-sexual-reproduction-in-flowering-plants",
    "course": "c12-biology",
    "cls": 12,
    "subject": "Biology",
    "medium": "English",
    "no": 1,
    "title": "Sexual Reproduction in Flowering Plants",
    "summary": "Flowers are the organs of sexual reproduction in angiosperms. This chapter covers the stamen and pistil, pollination, double fertilisation, the development of endosperm, embryo, seed and fruit, and apomixis and polyembryony.",
    "points": [
      "The stamen is the male reproductive organ (filament and anther). A typical anther is bilobed and has four microsporangia.",
      "The wall of a microsporangium has four layers: epidermis, endothecium, middle layers and tapetum. The tapetum nourishes the developing pollen grains.",
      "The pollen grain is the male gametophyte. Its outer exine is made of sporopollenin and its inner intine of cellulose and pectin.",
      "The pistil has a stigma, style and ovary. Ovules are attached to the placenta inside the ovary.",
      "A typical mature embryo sac has 7 cells and 8 nuclei.",
      "Pollination is of three types: autogamy, geitonogamy and xenogamy (cross-pollination).",
      "Pollen is carried by wind, water or animals. Most flowering plants use animals, especially insects.",
      "In double fertilisation, syngamy gives a diploid zygote and triple fusion gives a triploid primary endosperm nucleus.",
      "After fertilisation the ovule becomes the seed and the ovary becomes the fruit. A fruit in which the thalamus also takes part is a false fruit.",
      "Apomixis is the formation of seeds without fertilisation. Polyembryony is the presence of more than one embryo in a seed."
    ]
  },
  {
    "id": "class-11-physics-laws-of-motion",
    "course": "c11-physics",
    "cls": 11,
    "subject": "Physics",
    "medium": "English",
    "no": 4,
    "title": "Laws of Motion",
    "summary": "This chapter explains how forces change motion using Newton's three laws, momentum, friction and circular motion.",
    "points": [
      "First law: with no net external force, a body stays at rest or in uniform motion.",
      "Second law: F = dp/dt = ma.",
      "Third law: forces occur in equal and opposite pairs acting on different bodies.",
      "Impulse = force × time = change in momentum.",
      "Total momentum of an isolated system is conserved.",
      "Static friction is at most μs N; kinetic friction is μk N.",
      "Centripetal force mv²/R is supplied by a real force such as tension or friction."
    ]
  },
  {
    "id": "class-11-physics-work-energy-and-power",
    "course": "c11-physics",
    "cls": 11,
    "subject": "Physics",
    "medium": "English",
    "no": 5,
    "title": "Work, Energy and Power",
    "summary": "This chapter defines work, kinetic and potential energy and power, and applies energy and momentum conservation to collisions.",
    "points": [
      "Work by a constant force is W = F · d = Fd cos θ.",
      "Work-energy theorem: net work equals the change in kinetic energy.",
      "Gravitational potential energy is mgh; spring potential energy is ½kx².",
      "Mechanical energy is conserved when only conservative forces do work.",
      "Power is the rate of doing work: P = F · v.",
      "Momentum is conserved in all collisions; kinetic energy only in elastic ones.",
      "Equal masses in a head-on elastic collision exchange velocities."
    ]
  },
  {
    "id": "class-11-physics-rotational-motion",
    "course": "c11-physics",
    "cls": 11,
    "subject": "Physics",
    "medium": "English",
    "no": 6,
    "title": "System of Particles and Rotational Motion",
    "summary": "This chapter studies the centre of mass, torque, angular momentum and the rotation of rigid bodies.",
    "points": [
      "The centre of mass moves as if all mass and external force act there.",
      "The magnitude of a × b is ab sin θ, directed by the right-hand rule.",
      "Torque is τ = r × F and angular momentum is l = r × p.",
      "τ = dL/dt, so angular momentum is conserved when external torque is zero.",
      "A rigid body in equilibrium has zero net force and zero net torque.",
      "Moment of inertia I = Σmr²; rotational kinetic energy is ½Iω².",
      "For rotation about a fixed axis τ = Iα."
    ]
  },
  {
    "id": "class-11-chemistry-structure-of-atom",
    "course": "c11-chemistry",
    "cls": 11,
    "subject": "Chemistry",
    "medium": "English",
    "no": 2,
    "title": "Structure of Atom",
    "summary": "This unit describes the sub-atomic particles, atomic models, the nature of light, Bohr’s model, the dual behaviour of matter, quantum numbers and electronic configuration.",
    "points": [
      "An atom has electrons, protons and neutrons; Z is the number of protons and A is protons plus neutrons.",
      "Isotopes have the same Z but different A; isobars have the same A but different Z.",
      "Thomson proposed the plum pudding model; Rutherford showed that the atom has a small, dense, positive nucleus.",
      "Light behaves as a wave (c = νλ) and as particles called photons (E = hν).",
      "In the photoelectric effect hν = W₀ + ½mv²; no electron is emitted below the threshold frequency.",
      "Bohr: energy of hydrogen orbits is quantised, Eₙ = −2.18×10⁻¹⁸/n² J, and radius rₙ = 52.9 n² pm.",
      "Matter has a wave nature (λ = h/mv), and position and momentum cannot both be known exactly (Δx·Δp ≥ h/4π).",
      "The quantum numbers n, l, mₗ and mₛ describe an electron in an atom.",
      "Electrons fill orbitals by the Aufbau principle, the Pauli exclusion principle and Hund’s rule.",
      "Half filled and completely filled subshells have extra stability, as in chromium and copper."
    ]
  },
  {
    "id": "class-11-chemistry-classification-of-elements-and-periodicity-in-properties",
    "course": "c11-chemistry",
    "cls": 11,
    "subject": "Chemistry",
    "medium": "English",
    "no": 3,
    "title": "Classification of Elements and Periodicity in Properties",
    "summary": "This unit describes how the periodic table developed, its modern form and the trends in the properties of elements.",
    "points": [
      "Mendeleev arranged elements by atomic mass; the Modern Periodic Law is based on atomic number.",
      "The long form has 7 periods and 18 groups; elements of a group have the same valence configuration.",
      "The s, p, d and f blocks are named after the subshell being filled.",
      "Atomic radius decreases across a period and increases down a group.",
      "Cations are smaller and anions larger than their parent atoms.",
      "Ionisation enthalpy generally increases across a period and decreases down a group.",
      "Be and N have higher ionisation enthalpies than expected because of filled and half filled subshells.",
      "Chlorine has a more negative electron gain enthalpy than fluorine.",
      "Electronegativity increases across a period and decreases down a group.",
      "Metallic character increases down a group and decreases across a period."
    ]
  },
  {
    "id": "class-11-chemistry-chemical-bonding-and-molecular-structure",
    "course": "c11-chemistry",
    "cls": 11,
    "subject": "Chemistry",
    "medium": "English",
    "no": 4,
    "title": "Chemical Bonding and Molecular Structure",
    "summary": "This unit explains why atoms combine, the types of chemical bonds, the shapes of molecules and the theories of bonding.",
    "points": [
      "Atoms bond to become more stable, often reaching an octet by transferring or sharing electrons.",
      "An ionic bond is favoured by low ionisation enthalpy, negative electron gain enthalpy and high lattice enthalpy.",
      "Higher bond order means a stronger and shorter bond.",
      "Resonance is used when one Lewis structure cannot describe a molecule.",
      "VSEPR theory predicts shape from repulsion between lone pairs and bond pairs.",
      "Dipole moment shows the polarity of bonds and molecules and helps find shapes.",
      "Head-on overlap gives sigma bonds and sideways overlap gives pi bonds.",
      "sp, sp² and sp³ hybridisation give linear, trigonal planar and tetrahedral arrangements.",
      "In molecular orbital theory, bond order is half the difference of bonding and antibonding electrons; O₂ is paramagnetic.",
      "A hydrogen bond forms between H bonded to F, O or N and another such atom."
    ]
  },
  {
    "id": "class-11-chemistry-thermodynamics",
    "course": "c11-chemistry",
    "cls": 11,
    "subject": "Chemistry",
    "medium": "English",
    "no": 5,
    "title": "Thermodynamics",
    "summary": "This unit describes systems and state functions, the first law, enthalpy changes, and the conditions for a reaction to be spontaneous.",
    "points": [
      "A system can be open, closed or isolated; everything else is the surroundings.",
      "State functions such as U, H, S and G depend only on the state, not on the path.",
      "First law: ΔU = q + w; energy is neither created nor destroyed.",
      "ΔH = ΔU + Δn(g)RT for reactions involving gases.",
      "Heat capacity links heat and temperature change: q = nCΔT.",
      "Hess’s law: the total enthalpy change is the same by any route.",
      "ΔrH can be found from enthalpies of formation or from bond enthalpies.",
      "Entropy measures disorder; it increases in a spontaneous change of an isolated system.",
      "A process is spontaneous at constant T and p when ΔG = ΔH − TΔS is negative.",
      "ΔG° = −2.303RT log K connects free energy and the equilibrium constant."
    ]
  },
  {
    "id": "class-11-chemistry-equilibrium",
    "course": "c11-chemistry",
    "cls": 11,
    "subject": "Chemistry",
    "medium": "English",
    "no": 6,
    "title": "Equilibrium",
    "summary": "This unit describes physical and chemical equilibrium, equilibrium constants, Le Chatelier’s principle and ionic equilibrium in solutions.",
    "points": [
      "At equilibrium the forward and backward rates are equal; it is dynamic.",
      "Kc is written with concentrations and Kp with partial pressures; Kp = Kc(RT)^Δn.",
      "Comparing Q with K shows the direction of the reaction.",
      "ΔG° = −2.303RT log K.",
      "Le Chatelier: a system opposes changes of concentration, pressure or temperature; a catalyst does not shift equilibrium.",
      "Brønsted acids donate protons; Lewis acids accept electron pairs.",
      "pH = −log[H⁺]; at 298 K Kw = 10⁻¹⁴ and pH + pOH = 14.",
      "Weak acids and bases ionise partly, described by Ka and Kb; a common ion suppresses ionisation.",
      "Buffer solutions resist change of pH; salts of weak acids or bases hydrolyse.",
      "A salt precipitates when the ionic product exceeds the solubility product Ksp."
    ]
  },
  {
    "id": "class-11-chemistry-organic-chemistry-some-basic-principles-and-techniques",
    "course": "c11-chemistry",
    "cls": 11,
    "subject": "Chemistry",
    "medium": "English",
    "no": 8,
    "title": "Organic Chemistry: Some Basic Principles and Techniques",
    "summary": "This unit describes the bonding, representation, naming and reactions of organic compounds, and how they are purified and analysed.",
    "points": [
      "Carbon uses sp³, sp² and sp hybrid orbitals, giving tetrahedral, planar and linear shapes.",
      "Organic compounds are written as complete, condensed or bond-line structures.",
      "A functional group decides the chemical properties; a homologous series differs by CH₂.",
      "IUPAC names use the longest chain, lowest locants and alphabetical order of substituents.",
      "Isomers have the same molecular formula but different structures or arrangements.",
      "Homolytic fission gives free radicals; heterolytic fission gives carbocations and carbanions.",
      "Nucleophiles donate electron pairs; electrophiles accept them.",
      "Inductive, electromeric, resonance and hyperconjugation effects explain reactivity.",
      "Compounds are purified by crystallisation, distillation, extraction, sublimation and chromatography.",
      "Elements are detected by Lassaigne’s test and estimated by Dumas, Kjeldahl and Carius methods."
    ]
  },
  {
    "id": "class-11-chemistry-hydrocarbons",
    "course": "c11-chemistry",
    "cls": 11,
    "subject": "Chemistry",
    "medium": "English",
    "no": 9,
    "title": "Hydrocarbons",
    "summary": "This unit describes alkanes, alkenes, alkynes and aromatic hydrocarbons, their preparation, properties and reactions.",
    "points": [
      "Hydrocarbons contain only carbon and hydrogen; petroleum and coal are the main sources.",
      "Alkanes are saturated and undergo free radical substitution; they show conformations.",
      "Staggered ethane is more stable than eclipsed ethane.",
      "Alkenes show geometrical (cis-trans) isomerism and undergo electrophilic addition.",
      "Addition of HX follows Markovnikov’s rule; with peroxide, HBr adds the opposite way.",
      "Ozonolysis helps to find the position of a double bond.",
      "Terminal alkynes are weakly acidic.",
      "Aromatic compounds are planar, cyclic, delocalised and have (4n + 2) π electrons.",
      "Benzene mainly undergoes electrophilic substitution; groups already present direct the next one.",
      "Many fused ring hydrocarbons are carcinogenic."
    ]
  },
  {
    "id": "class-11-physics-mechanical-properties-of-solids",
    "course": "c11-physics",
    "cls": 11,
    "subject": "Physics",
    "medium": "English",
    "no": 8,
    "title": "Mechanical Properties of Solids",
    "summary": "This chapter describes how solids deform under force and how elastic moduli measure their stiffness.",
    "points": [
      "Stress is restoring force per unit area; strain is the fractional change in dimension.",
      "Hooke’s law: for small deformation, stress is proportional to strain.",
      "Young’s modulus Y = FL/(AΔL).",
      "Shear modulus is shearing stress divided by shearing strain.",
      "Bulk modulus B = −p/(ΔV/V); compressibility is 1/B.",
      "The stress-strain curve shows the proportional limit, yield point and fracture point.",
      "Steel is more elastic than rubber."
    ]
  },
  {
    "id": "class-11-physics-mechanical-properties-of-fluids",
    "course": "c11-physics",
    "cls": 11,
    "subject": "Physics",
    "medium": "English",
    "no": 9,
    "title": "Mechanical Properties of Fluids",
    "summary": "This chapter covers pressure in fluids, fluid flow, viscosity and surface tension.",
    "points": [
      "Pressure at depth h is P = Pa + ρgh.",
      "Pascal’s law: pressure applied to an enclosed fluid is transmitted equally.",
      "Continuity: Av = constant for an incompressible fluid.",
      "Bernoulli: P + ½ρv² + ρgh is constant along a streamline.",
      "Viscosity is internal friction; Stokes’ law gives F = 6πηrv.",
      "Surface tension is force per unit length of a liquid surface.",
      "Excess pressure is 2S/r in a drop and 4S/r in a soap bubble."
    ]
  },
  {
    "id": "class-11-maths-sets", "course": "c11-maths",
    "cls": 11, "subject": "Mathematics", "medium": "English", "no": 1, "title": "Sets",
    "summary": "A set is a well-defined collection of objects. This chapter explains how to write sets, the kinds of sets, subsets and intervals, Venn diagrams, and the operations of union, intersection, difference and complement.",
    "points": [
      "A collection is a set only if we can decide definitely whether an object belongs to it.",
      "Roster form lists the elements, as in {2, 4, 6}. Set-builder form states their common property.",
      "The order of elements does not matter, and a repeated element is counted once.",
      "The empty set has no element. A finite set has a definite number of elements; otherwise the set is infinite.",
      "Two sets are equal when they have exactly the same elements.",
      "A is a subset of B if every element of A is in B. The empty set is a subset of every set.",
      "A set with n elements has 2ⁿ subsets.",
      "In an interval, a round bracket leaves the end point out and a square bracket includes it.",
      "A ∪ B has the elements in A or B; A ∩ B has the common elements; A – B has the elements of A that are not in B.",
      "The complement A′ is U – A.",
      "De Morgan's laws: (A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′."
    ]
  },
  {
    "id": "class-11-maths-relations-and-functions",
    "course": "c11-maths",
    "cls": 11,
    "subject": "Mathematics",
    "medium": "English",
    "no": 2,
    "title": "Relations and Functions",
    "summary": "This chapter starts with ordered pairs and the Cartesian product of two sets, then explains relations and the special relations called functions, with common real functions and their graphs.",
    "points": [
      "Two ordered pairs are equal only when their first elements are equal and their second elements are equal.",
      "A × B is the set of all ordered pairs (a, b) with a in A and b in B. If n(A) = p and n(B) = q, then n(A × B) = pq.",
      "A relation from A to B is any subset of A × B, so there are 2^(pq) relations.",
      "The domain is the set of first elements, the range is the set of second elements, and the whole set B is the codomain.",
      "A function from A to B gives every element of A exactly one image in B.",
      "An arrow diagram helps to check a relation: in a function exactly one arrow leaves each element of the first set.",
      "Common real functions are the identity, constant, polynomial, rational, modulus, signum and greatest integer functions.",
      "A real function is defined only where its formula makes sense: no zero denominator and no square root of a negative number.",
      "Real functions can be added, subtracted and multiplied; f/g is defined only where g(x) is not zero."
    ]
  },
  {
    "id": "class-12-english-the-last-lesson",
    "course": "c12-english",
    "cls": 12,
    "subject": "English",
    "medium": "English",
    "no": 1,
    "title": "The Last Lesson",
    "summary": "Alphonse Daudet’s story shows a French schoolboy, Franz, learning that French will no longer be taught after Prussia takes over Alsace and Lorraine. His teacher’s final class makes him value the language and the lessons he had neglected.",
    "points": [
      "The story is set at the time of the Franco-Prussian War of 1870–71.",
      "Franz is late and afraid because he has not learnt participles, but M. Hamel treats him gently.",
      "An order from Berlin says that only German is to be taught in the schools of Alsace and Lorraine.",
      "Village elders attend the class to honour the teacher and their country.",
      "M. Hamel says that putting learning off till tomorrow has cost the people dearly.",
      "Main themes: love of one’s mother tongue, loss of freedom, and regret for wasted chances."
    ]
  },
  {
    "id": "class-11-maths-trigonometric-functions",
    "course": "c11-maths",
    "cls": 11,
    "subject": "Mathematics",
    "medium": "English",
    "no": 3,
    "title": "Trigonometric Functions",
    "summary": "This chapter extends trigonometry from acute angles to angles of any size. It covers radian measure, the unit circle, the signs and periods of the functions and the identities for sums, differences and multiples of angles.",
    "points": [
      "π radians equal 180°, so radian measure = degree measure × π/180.",
      "An arc of length l in a circle of radius r subtends an angle θ = l/r radians at the centre.",
      "On the unit circle, the point reached by the angle x has coordinates (cos x, sin x).",
      "sin²x + cos²x = 1, 1 + tan²x = sec²x and 1 + cot²x = cosec²x.",
      "All ratios are positive in quadrant I, sin in II, tan in III and cos in IV (with their reciprocals).",
      "sin and cos repeat after 2π; tan repeats after π.",
      "cos(x + y) = cos x cos y – sin x sin y and sin(x + y) = sin x cos y + cos x sin y.",
      "cos 2x = cos²x – sin²x = 2cos²x – 1 = 1 – 2sin²x, and sin 2x = 2 sin x cos x.",
      "sin 3x = 3 sin x – 4 sin³x and cos 3x = 4 cos³x – 3 cos x.",
      "Sum-to-product formulas turn sums such as sin x + sin y into products, which helps in proofs."
    ]
  },
  {
    "id": "class-12-english-lost-spring",
    "course": "c12-english",
    "cls": 12,
    "subject": "English",
    "medium": "English",
    "no": 2,
    "title": "Lost Spring",
    "summary": "Anees Jung describes children who lose their childhood to poverty: Saheb, a ragpicker in Seemapuri, and Mukesh, from a bangle-making family in Firozabad. It shows how poverty, custom and exploitation trap them, and how Mukesh still dares to dream.",
    "points": [
      "The chapter is an excerpt from the book Lost Spring, Stories of Stolen Childhood.",
      "Saheb’s family came from Bangladesh and lives by ragpicking in Seemapuri, on the edge of Delhi.",
      "For the elders garbage means survival, while for the children it also holds hope and wonder.",
      "Saheb loses his freedom when he starts working at a tea stall.",
      "In Firozabad children work in unsafe bangle furnaces and risk losing their eyesight.",
      "Mukesh wants to be a motor mechanic, a sign that he is ready to break the family tradition."
    ]
  },
  {
    "id": "class-12-english-deep-water",
    "course": "c12-english",
    "cls": 12,
    "subject": "English",
    "medium": "English",
    "no": 3,
    "title": "Deep Water",
    "summary": "William Douglas tells how he nearly drowned in a swimming pool as a boy, lived with a deep fear of water for years, and finally overcame it through patient training and his own determination.",
    "points": [
      "The chapter is taken from the book Of Men and Mountains by William O. Douglas.",
      "Being knocked down by waves on a California beach at three or four first made him fear water.",
      "At the Y.M.C.A. pool in Yakima, a big boy threw him into the deep end and he nearly drowned.",
      "The fear stayed with him for years and spoiled fishing, boating and swimming.",
      "An instructor trained him step by step, and he then tested himself in lakes.",
      "The message: fear can be conquered with courage, practice and a strong will."
    ]
  },
  {
    "id": "class-11-maths-complex-numbers-and-quadratic-equations",
    "course": "c11-maths",
    "cls": 11,
    "subject": "Mathematics",
    "medium": "English",
    "no": 4,
    "title": "Complex Numbers and Quadratic Equations",
    "summary": "This chapter introduces the number i, whose square is –1, so that equations with no real root can be solved. It covers the algebra of complex numbers, conjugate and modulus, and the Argand plane.",
    "points": [
      "A complex number is z = a + ib, where a is the real part, b is the imaginary part and i² = –1.",
      "a + ib = c + id only when a = c and b = d.",
      "Powers of i repeat in a cycle of four: i, –1, –i, 1.",
      "(a + ib)(c + id) = (ac – bd) + i(ad + bc).",
      "The conjugate of a + ib is a – ib, and the modulus is |z| = √(a² + b²).",
      "z z̄ = |z|², so for z ≠ 0 the multiplicative inverse is z̄ / |z|².",
      "The modulus of a product or quotient equals the product or quotient of the moduli.",
      "On the Argand plane, a + ib is the point (a, b); the conjugate is its mirror image in the real axis."
    ]
  },
  {
    "id": "class-12-english-the-rattrap",
    "course": "c12-english",
    "cls": 12,
    "subject": "English",
    "medium": "English",
    "no": 4,
    "title": "The Rattrap",
    "summary": "Selma Lagerlöf tells of a poor rattrap seller who thinks the whole world is a rattrap. He robs a kind old crofter, but the trust and compassion of Edla, an ironmaster’s daughter, awaken the goodness in him.",
    "points": [
      "The story is set among the iron mines and ironworks of Sweden.",
      "The peddler thinks that riches and comforts are only baits in the great rattrap of the world.",
      "He steals thirty kronor from the crofter who had given him food and shelter.",
      "The ironmaster mistakes him for an old regimental comrade, Captain von Stahle.",
      "Edla treats him with kindness even after learning that he is not the Captain.",
      "He leaves the money to be returned, showing that love and respect can change a person."
    ]
  },
  {
    "id": "class-11-physics-gravitation",
    "course": "c11-physics",
    "cls": 11,
    "subject": "Physics",
    "medium": "English",
    "no": 7,
    "title": "Gravitation",
    "summary": "This chapter covers Kepler's laws, Newton's law of gravitation and the motion of planets and satellites.",
    "points": [
      "Planets move in ellipses with the sun at a focus, and T² ∝ a³.",
      "F = Gm₁m₂/r², attractive along the line joining the masses.",
      "g = GM/R² at the surface; it decreases with height and with depth.",
      "Gravitational potential energy is U = −GMm/r.",
      "Escape speed is √(2GM/R), about 11.2 km/s for the earth.",
      "Orbital speed near the surface is √(GM/R).",
      "An orbiting satellite has negative total energy."
    ]
  },
  {
    "id": "class-11-physics-thermal-properties-of-matter",
    "course": "c11-physics",
    "cls": 11,
    "subject": "Physics",
    "medium": "English",
    "no": 10,
    "title": "Thermal Properties of Matter",
    "summary": "This chapter deals with temperature, thermal expansion, heat capacity, change of state and heat transfer.",
    "points": [
      "t(C)/100 = (t(F) − 32)/180 and T = t(C) + 273.15.",
      "Linear expansion ΔL = αLΔT; volume coefficient is about 3α.",
      "Heat for temperature change Q = msΔT; for change of state Q = mL.",
      "Conduction rate H = KA(T₁ − T₂)/L.",
      "Convection moves heat with the fluid; radiation needs no medium.",
      "Wien’s law: λm T is constant.",
      "Newton’s law of cooling: rate of cooling is proportional to the excess temperature, for small differences."
    ]
  },
  {
    "id": "class-11-physics-thermodynamics",
    "course": "c11-physics",
    "cls": 11,
    "subject": "Physics",
    "medium": "English",
    "no": 11,
    "title": "Thermodynamics",
    "summary": "This chapter studies the relation between heat, work and internal energy, and the limits on heat engines.",
    "points": [
      "Zeroth law: two systems in equilibrium with a third are in equilibrium with each other.",
      "First law: ΔQ = ΔU + ΔW.",
      "For an ideal gas Cp − Cv = R.",
      "Isothermal work is nRT ln(V₂/V₁); adiabatic change obeys PV^γ = constant.",
      "Free expansion of an ideal gas does not change its temperature.",
      "Second law: no engine can turn heat completely into work in a cycle.",
      "Carnot efficiency is 1 − T₂/T₁."
    ]
  },
  {
    "id": "class-11-physics-kinetic-theory",
    "course": "c11-physics",
    "cls": 11,
    "subject": "Physics",
    "medium": "English",
    "no": 12,
    "title": "Kinetic Theory",
    "summary": "This chapter explains the behaviour of gases through the motion of their molecules.",
    "points": [
      "Ideal gas: PV = μRT = NkT.",
      "Pressure P = (1/3) n m v̄², the mean square speed.",
      "Average translational kinetic energy per molecule is (3/2)kT.",
      "v(rms) = √(3kT/m).",
      "Equipartition: each degree of freedom has average energy ½kT.",
      "Monatomic Cv = (3/2)R; rigid diatomic Cv = (5/2)R.",
      "Mean free path l = 1/(√2 π n d²)."
    ]
  },
  {
    "id": "class-11-physics-oscillations",
    "course": "c11-physics",
    "cls": 11,
    "subject": "Physics",
    "medium": "English",
    "no": 13,
    "title": "Oscillations",
    "summary": "This chapter studies periodic motion, especially simple harmonic motion, with springs and pendulums.",
    "points": [
      "Every SHM is periodic, but not every periodic motion is SHM.",
      "In SHM the force is F = −kx, directed to the mean position.",
      "x = A cos(ωt + φ) with ω = 2π/T.",
      "SHM is the projection of uniform circular motion on a diameter.",
      "Total energy ½kA² is constant.",
      "Spring-mass period T = 2π√(m/k).",
      "Simple pendulum period T = 2π√(L/g) for small swings."
    ]
  },
  {
    "id": "class-11-physics-waves",
    "course": "c11-physics",
    "cls": 11,
    "subject": "Physics",
    "medium": "English",
    "no": 14,
    "title": "Waves",
    "summary": "This chapter describes how disturbances travel as waves, and how they combine to form standing waves and beats.",
    "points": [
      "Transverse waves oscillate across the direction of travel; longitudinal waves along it.",
      "y = a sin(kx − ωt + φ), with v = ω/k = νλ.",
      "Speed on a string v = √(T/μ).",
      "Speed of sound in a gas v = √(γP/ρ).",
      "Superposition: displacements add.",
      "A stretched string has harmonics nv/2L; a closed pipe only odd multiples of v/4L.",
      "Beat frequency equals the difference of the two frequencies."
    ]
  },
  {
    "id": "class-12-english-indigo",
    "course": "c12-english",
    "cls": 12,
    "subject": "English",
    "medium": "English",
    "no": 5,
    "title": "Indigo",
    "summary": "Louis Fischer narrates how Gandhi, urged by the peasant Rajkumar Shukla, went to Champaran in 1917 to help indigo sharecroppers. His peaceful resistance won them justice and taught them courage and self-reliance.",
    "points": [
      "The chapter is an excerpt from Louis Fischer’s book The Life of Mahatma Gandhi.",
      "Rajkumar Shukla, a poor and illiterate but determined sharecropper, brought Gandhi to Champaran.",
      "British landlords forced tenants to grow indigo on 15 per cent of their land and give up the harvest as rent.",
      "Gandhi refused to obey the order to leave, and the case against him was later dropped.",
      "The planters agreed to refund 25 per cent, which broke their prestige and removed the peasants’ fear.",
      "Gandhi also worked for schools, sanitation and health, and taught people to rely on themselves."
    ]
  },
  {
    "id": "class-12-english-poets-and-pancakes",
    "course": "c12-english",
    "cls": 12,
    "subject": "English",
    "medium": "English",
    "no": 6,
    "title": "Poets and Pancakes",
    "summary": "Asokamitran recalls life at Gemini Studios in Madras with gentle humour: the make-up department, the talented Subbu, the poets, the legal adviser and a puzzling visit by the English poet Stephen Spender.",
    "points": [
      "The chapter is an excerpt from Asokamitran’s book My Years with Boss.",
      "Pancake was the brand of make-up material that Gemini Studios bought in large quantities.",
      "Kothamangalam Subbu was a gifted and loyal man who was No. 2 at the Studios.",
      "Most people there wore khadi and admired Gandhiji but knew little about politics.",
      "The Moral Re-Armament army staged two plays that impressed the Tamil drama world.",
      "Later the author learnt that the visiting Englishman was Stephen Spender, editor of The Encounter and a writer in The God That Failed."
    ]
  },
  {
    "id": "class-12-english-the-interview",
    "course": "c12-english",
    "cls": 12,
    "subject": "English",
    "medium": "English",
    "no": 7,
    "title": "The Interview",
    "summary": "The chapter first presents Christopher Silvester’s account of the interview and the different views about it. The second part is Mukund Padmanabhan’s interview with Umberto Eco, a scholar who also wrote famous novels.",
    "points": [
      "The interview was invented a little over 130 years ago and is now common in journalism.",
      "Some see it as a source of truth and an art, while many celebrities see it as an intrusion.",
      "It is still a very useful medium and gives the interviewer great power and influence.",
      "Eco says that he uses the empty spaces, or interstices, of life to work.",
      "His scholarly writing has a narrative style, telling the story of the research.",
      "He sees himself as a professor who writes novels on Sundays, although The Name of the Rose made him famous."
    ]
  },
  {
    "id": "class-12-english-going-places",
    "course": "c12-english",
    "cls": 12,
    "subject": "English",
    "medium": "English",
    "no": 8,
    "title": "Going Places",
    "summary": "A. R. Barton tells of Sophie, a school-going girl from a working-class family, who dreams of a glamorous future and imagines meeting the young football star Danny Casey. The story explores teenage fantasy and hero worship.",
    "points": [
      "Sophie dreams of owning a boutique or becoming an actress or fashion designer.",
      "Her friend Jansie is practical and knows that both are likely to work in a biscuit factory.",
      "Sophie is close to her brother Geoff, a quiet apprentice mechanic who stands for the wider world.",
      "She says that she met Danny Casey, a young Irish footballer, in the arcade.",
      "She waits for him by the canal, but he does not come.",
      "The meeting is a product of her imagination, which gives her an escape from her dull life."
    ]
  },
  {
    "id": "class-12-english-my-mother-at-sixty-six",
    "course": "c12-english",
    "cls": 12,
    "subject": "English",
    "medium": "English",
    "no": 9,
    "title": "My Mother at Sixty-six",
    "summary": "In this poem Kamala Das describes a drive to the airport during which she notices how old and weak her mother has become. She feels the fear of losing her, but hides it behind a cheerful goodbye and a smile.",
    "points": [
      "The poem is written by Kamala Das.",
      "The poet sees her mother dozing beside her in the car, looking pale and lifeless.",
      "The running trees and playing children stand for youth and energy, in contrast with old age.",
      "The mother is compared to a late winter’s moon, faded and dim.",
      "The poet’s childhood fear of being separated from her mother returns.",
      "The whole poem is a single sentence, showing one continuous flow of thought."
    ]
  },
  {
    "id": "class-12-english-keeping-quiet",
    "course": "c12-english",
    "cls": 12,
    "subject": "English",
    "medium": "English",
    "no": 10,
    "title": "Keeping Quiet",
    "summary": "Pablo Neruda asks everyone to stop and be still for a short while. This silence can help people to look within, understand one another and give up violence against each other and against nature.",
    "points": [
      "The poet is Pablo Neruda of Chile, winner of the Nobel Prize for Literature.",
      "He asks people to count to twelve and keep quiet.",
      "A moment of stillness would bring a feeling of unity and brotherhood.",
      "He speaks against wars and the harm done to nature.",
      "Keeping quiet does not mean total inactivity or death.",
      "The Earth teaches that there can be life under apparent stillness."
    ]
  },
  {
    "id": "class-12-english-a-thing-of-beauty",
    "course": "c12-english",
    "cls": 12,
    "subject": "English",
    "medium": "English",
    "no": 11,
    "title": "A Thing of Beauty",
    "summary": "John Keats says that beauty gives lasting joy. In spite of sorrow and disappointment, beautiful things in nature and great stories remove gloom from our minds and make us love life.",
    "points": [
      "The lines are an excerpt from Keats’s poem Endymion, based on a Greek legend.",
      "A beautiful thing gives joy that increases and never fades away.",
      "Beauty gives us peace, sweet dreams and good health.",
      "Human life has despair, a lack of noble people and gloomy days.",
      "The sun, moon, trees, sheep, daffodils, streams and musk-roses are things of beauty.",
      "Beauty is like an endless fountain of immortal drink poured from heaven."
    ]
  },
  {
    "id": "class-12-english-a-roadside-stand",
    "course": "c12-english",
    "cls": 12,
    "subject": "English",
    "medium": "English",
    "no": 12,
    "title": "A Roadside Stand",
    "summary": "Robert Frost describes poor rural people who set up a stand by the road hoping to earn some city money. Passing city people ignore them, and so-called helpers exploit them. The poet feels deep pain at their plight.",
    "points": [
      "The poet is Robert Frost of America.",
      "A farmer’s family puts up a new shed at the edge of the road to sell berries and squash.",
      "City people rush past, and some only complain that the signs spoil the landscape.",
      "The rural poor want city money so that they can live a better life.",
      "The poet criticises greedy people who claim to help but take away their independence.",
      "The poem shows the gap between city and village life."
    ]
  },
  {
    "id": "class-12-english-aunt-jennifers-tigers",
    "course": "c12-english",
    "cls": 12,
    "subject": "English",
    "medium": "English",
    "no": 13,
    "title": "Aunt Jennifer’s Tigers",
    "summary": "Adrienne Rich presents Aunt Jennifer, a woman burdened by her married life, who embroiders bold and fearless tigers. Her art expresses the freedom and courage that she lacks, and it will live on after her.",
    "points": [
      "The poet is Adrienne Rich of the United States.",
      "The tigers on the embroidered panel are bright, proud and unafraid of men.",
      "Aunt Jennifer’s nervous fingers find it hard to pull even a light ivory needle.",
      "The wedding band stands for the burden of marriage and male control.",
      "Even after death her hands will carry the mark of her hardships.",
      "Her tigers will continue to prance, showing that art outlives the artist."
    ]
  },
  {
    "id": "class-11-maths-linear-inequalities",
    "course": "c11-maths",
    "cls": 11,
    "subject": "Mathematics",
    "medium": "English",
    "no": 5,
    "title": "Linear Inequalities",
    "summary": "This chapter is about statements that compare two expressions with <, >, ≤ or ≥. It explains how to solve linear inequalities in one variable, show the solutions on a number line and use them in word problems.",
    "points": [
      "An inequality with < or > is strict; one with ≤ or ≥ is slack.",
      "Adding or subtracting the same number on both sides keeps the sign.",
      "Multiplying or dividing both sides by a positive number keeps the sign.",
      "Multiplying or dividing by a negative number reverses the sign.",
      "The solution depends on the set allowed for x: natural numbers, integers or real numbers.",
      "On a number line, an open circle leaves the end point out and a filled circle includes it.",
      "For a system of inequalities, take only the values that satisfy all of them.",
      "In word problems, phrases like \"at least\" mean ≥ and \"at most\" mean ≤."
    ]
  },
  {
    "id": "class-11-maths-permutations-and-combinations",
    "course": "c11-maths",
    "cls": 11,
    "subject": "Mathematics",
    "medium": "English",
    "no": 6,
    "title": "Permutations and Combinations",
    "summary": "This chapter is about counting arrangements and selections without listing them one by one. It covers the multiplication principle, factorials, permutations where order matters and combinations where it does not.",
    "points": [
      "If one job can be done in m ways and then another in n ways, both can be done in m × n ways.",
      "n! is the product of the natural numbers from 1 to n, and 0! = 1.",
      "ⁿPᵣ = n!/(n – r)! counts arrangements of r things out of n different things.",
      "If repetition is allowed, the number of arrangements is nʳ.",
      "For identical objects, divide n! by the factorial of each repeated count.",
      "ⁿCᵣ = n!/(r!(n – r)!) counts selections where order does not matter.",
      "ⁿCᵣ = ⁿCₙ₋ᵣ.",
      "Objects that must stay together can be treated as one block."
    ]
  },
  {
    "id": "class-11-maths-binomial-theorem",
    "course": "c11-maths",
    "cls": 11,
    "subject": "Mathematics",
    "medium": "English",
    "no": 7,
    "title": "Binomial Theorem",
    "summary": "This chapter gives a direct way to expand a power of a sum of two terms, such as (a + b)ⁿ, when n is a positive integer. It uses binomial coefficients, which also appear in Pascal’s triangle.",
    "points": [
      "(a + b)ⁿ = ⁿC₀aⁿ + ⁿC₁aⁿ⁻¹b + … + ⁿCₙbⁿ.",
      "The expansion of (a + b)ⁿ has n + 1 terms.",
      "From term to term the power of a falls by 1 and the power of b rises by 1; their sum is always n.",
      "In Pascal’s triangle each inner number is the sum of the two numbers above it.",
      "In (a – b)ⁿ the signs of the terms alternate.",
      "(1 + x)ⁿ = ⁿC₀ + ⁿC₁x + ⁿC₂x² + … + ⁿCₙxⁿ.",
      "Putting x = 1 shows that the coefficients add up to 2ⁿ.",
      "Large powers such as 99⁵ are easier after writing the base as 100 – 1."
    ]
  },
  {
    "id": "class-11-maths-sequences-and-series",
    "course": "c11-maths",
    "cls": 11,
    "subject": "Mathematics",
    "medium": "English",
    "no": 8,
    "title": "Sequences and Series",
    "summary": "This chapter studies lists of numbers that follow a rule, and the sums of their terms. It concentrates on geometric progressions, the geometric mean and its relation with the arithmetic mean.",
    "points": [
      "A sequence is a list of numbers in a definite order; adding its terms gives a series.",
      "A sequence may be given by a formula for the nth term or by a rule that uses earlier terms.",
      "In a geometric progression each term is the previous one multiplied by the common ratio r.",
      "The nth term of a G.P. with first term a is aₙ = arⁿ⁻¹.",
      "For r ≠ 1, Sₙ = a(rⁿ – 1)/(r – 1); for r = 1, Sₙ = na.",
      "The geometric mean of two positive numbers a and b is √(ab).",
      "For positive numbers, A.M. ≥ G.M., with equality only when the numbers are equal.",
      "Three terms in G.P. can be taken as a/r, a, ar, which makes their product a³."
    ]
  },
  {
    "id": "class-11-maths-straight-lines",
    "course": "c11-maths",
    "cls": 11,
    "subject": "Mathematics",
    "medium": "English",
    "no": 9,
    "title": "Straight Lines",
    "summary": "This chapter describes straight lines with algebra. It covers slope, the angle between two lines, the common forms of the equation of a line and the distance of a point from a line.",
    "points": [
      "If a line makes an angle θ with the positive x-axis, its slope is m = tan θ (θ ≠ 90°).",
      "The slope through (x₁, y₁) and (x₂, y₂) is (y₂ – y₁)/(x₂ – x₁), when x₁ ≠ x₂.",
      "Parallel lines have equal slopes; perpendicular lines with slopes m₁ and m₂ satisfy m₁m₂ = –1.",
      "For the acute angle between two lines, tan θ = |(m₂ – m₁)/(1 + m₁m₂)|.",
      "Point-slope form: y – y₁ = m(x – x₁). Slope-intercept form: y = mx + c.",
      "Intercept form: x/a + y/b = 1, where a and b are the intercepts.",
      "The distance of (x₁, y₁) from Ax + By + C = 0 is |Ax₁ + By₁ + C|/√(A² + B²).",
      "The distance between Ax + By + C₁ = 0 and Ax + By + C₂ = 0 is |C₁ – C₂|/√(A² + B²)."
    ]
  },
  {
    "id": "class-11-maths-conic-sections",
    "course": "c11-maths",
    "cls": 11,
    "subject": "Mathematics",
    "medium": "English",
    "no": 10,
    "title": "Conic Sections",
    "summary": "This chapter studies the circle, parabola, ellipse and hyperbola, the curves obtained by cutting a double cone with a plane. Each is described by a distance property and a standard equation.",
    "points": [
      "A circle with centre (h, k) and radius r has the equation (x – h)² + (y – k)² = r².",
      "A parabola is the set of points equally distant from a fixed point (focus) and a fixed line (directrix).",
      "For y² = 4ax the focus is (a, 0), the directrix is x = –a and the latus rectum is 4a.",
      "For an ellipse, the sum of the distances from the two foci is constant.",
      "For x²/a² + y²/b² = 1 with a > b, c² = a² – b² and e = c/a < 1.",
      "For a hyperbola, the difference of the distances from the two foci is constant.",
      "For x²/a² – y²/b² = 1, c² = a² + b² and e = c/a > 1.",
      "The latus rectum of the standard ellipse and hyperbola has length 2b²/a."
    ]
  },
  {
    "id": "class-11-maths-introduction-to-three-dimensional-geometry",
    "course": "c11-maths",
    "cls": 11,
    "subject": "Mathematics",
    "medium": "English",
    "no": 11,
    "title": "Introduction to Three Dimensional Geometry",
    "summary": "This chapter extends coordinate geometry from the plane to space. It introduces three coordinate axes, coordinate planes and octants, and gives the formula for the distance between two points.",
    "points": [
      "Three mutually perpendicular lines through one point O are the x, y and z axes.",
      "The XY, YZ and ZX planes divide space into eight octants.",
      "A point is written as (x, y, z): its signed distances from the YZ, ZX and XY planes.",
      "On the x-axis a point is (x, 0, 0); in the XY-plane it is (x, y, 0).",
      "The signs of x, y and z tell the octant of a point.",
      "Distance PQ = √[(x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²].",
      "Distance of (x, y, z) from the origin is √(x² + y² + z²).",
      "Three points are collinear if one of the three distances equals the sum of the other two."
    ]
  },
  {
    "id": "class-11-maths-limits-and-derivatives",
    "course": "c11-maths",
    "cls": 11,
    "subject": "Mathematics",
    "medium": "English",
    "no": 12,
    "title": "Limits and Derivatives",
    "summary": "This chapter introduces calculus. It explains the limit of a function at a point, including left and right limits, and defines the derivative as a rate of change, with rules for differentiating common functions.",
    "points": [
      "A limit exists at a point only when the left and right limits are equal.",
      "For a polynomial, the limit at a point is its value there.",
      "For a 0/0 form, factorise and cancel the common factor before putting the value.",
      "lim (xⁿ − aⁿ)/(x − a) = naⁿ⁻¹ as x → a.",
      "lim sin x / x = 1 and lim (1 − cos x)/x = 0 as x → 0.",
      "f′(x) = lim [f(x + h) − f(x)]/h as h → 0.",
      "(uv)′ = u′v + uv′ and (u/v)′ = (u′v − uv′)/v².",
      "d(xⁿ) = nxⁿ⁻¹, d(sin x) = cos x, d(cos x) = −sin x, d(tan x) = sec² x."
    ]
  },
  {
    "id": "class-11-maths-statistics",
    "course": "c11-maths",
    "cls": 11,
    "subject": "Mathematics",
    "medium": "English",
    "no": 13,
    "title": "Statistics",
    "summary": "This chapter studies measures of dispersion, which tell how spread out data is. It covers mean deviation about the mean and median, and variance and standard deviation for ungrouped and grouped data.",
    "points": [
      "Range = largest value − smallest value.",
      "Mean deviation about a value a: Σf|x − a| / N.",
      "Median of grouped data = l + (N/2 − C)/f × h.",
      "Variance σ² = Σf(x − x̄)² / N.",
      "Standard deviation σ is the positive square root of the variance.",
      "Short-cut method: y = (x − A)/h, then σ² = (h²/N²)[NΣfy² − (Σfy)²].",
      "Adding a constant to every value does not change the variance.",
      "Multiplying every value by a multiplies the variance by a² and σ by |a|."
    ]
  },
  {
    "id": "class-11-maths-probability",
    "course": "c11-maths",
    "cls": 11,
    "subject": "Mathematics",
    "medium": "English",
    "no": 14,
    "title": "Probability",
    "summary": "This chapter studies events as sets of outcomes and the axiomatic approach to probability. It covers types of events, operations on events and the rules for finding probabilities.",
    "points": [
      "An event is a subset of the sample space S.",
      "A and B are mutually exclusive if A ∩ B = φ.",
      "Events are exhaustive if their union is S.",
      "Axioms: P(E) ≥ 0, P(S) = 1, and P(E ∪ F) = P(E) + P(F) for mutually exclusive E and F.",
      "For equally likely outcomes, P(A) = n(A)/n(S).",
      "P(A ∪ B) = P(A) + P(B) − P(A ∩ B).",
      "P(not A) = 1 − P(A).",
      "P(A′ ∩ B′) = 1 − P(A ∪ B)."
    ]
  }
];

// Each note also carries its Assamese version (freenotes-as.js): as = { title, summary, points[] }.
// Assamese-medium notes open in Assamese first in the app; every note has both languages.
const AS = require('./freenotes-as');
module.exports = NOTES.map(n => Object.assign({}, n, { as: AS[n.id] }));
