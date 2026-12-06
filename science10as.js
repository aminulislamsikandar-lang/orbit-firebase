// Class 10 General Science, SEBA, Assamese medium. Question ids start with sc10c<chapter>- so they never clash with other courses.
// Chapters 1 to 5 questions were checked against the textbook exercise pages. Chapters 13-16 are built from the textbook pages (in-text questions "প্ৰশ্নাৱলী" + chapter-end "অনুশীলনী").
// `context` on a chapter is hidden from students and only sent to the AI (chapter notes and the textbook answer key).
// VERIFY against the textbook photos (textbook wording wins):
//  - Ch14 p.253 Q3 prints "তাপীয় শক্তি কি?"; typed here as "ভূ-তাপীয় শক্তি কি?" (NCERT: What is geothermal energy?).
//  - Ch14 Ex 3: book key says (c) only; geothermal energy is also not solar-based (see chapter context).
//  - Ch15 Ex 1: book key gives (a), (c) and (d) as correct.
//  - Ch15 p.259 prints about 10% of sunlight captured by producers (NCERT says about 1%); the context tells the AI not to quote a number.
module.exports = {
  "id": "c10-science-as",
  "subject": "Science",
  "class": 10,
  "medium": "Assamese",
  "sourceLang": "Assamese",
  "chapters": [
    {
      "no": 1,
      "title": "ৰাসায়নিক বিক্ৰিয়া আৰু সমীকৰণ (Chemical Reactions and Equations)",
      "kind": "প্ৰশ্নাৱলী আৰু অনুশীলনী",
      "words": [
        [
          "ৰাসায়নিক বিক্ৰিয়া",
          "chemical reaction"
        ],
        [
          "ৰাসায়নিক সমীকৰণ",
          "chemical equation"
        ],
        [
          "বিক্ৰিয়ক",
          "reactant"
        ],
        [
          "বিক্ৰিয়াজাত পদাৰ্থ",
          "product"
        ],
        [
          "সন্তুলিত সমীকৰণ",
          "balanced equation"
        ],
        [
          "সংযোজন বিক্ৰিয়া",
          "combination reaction"
        ],
        [
          "বিয়োজন বিক্ৰিয়া",
          "decomposition reaction"
        ],
        [
          "তাপবৰ্জী বিক্ৰিয়া",
          "exothermic reaction"
        ],
        [
          "তাপগ্ৰাহী বিক্ৰিয়া",
          "endothermic reaction"
        ],
        [
          "অপসৰণ বিক্ৰিয়া",
          "displacement reaction"
        ],
        [
          "দ্বিঅপসৰণ বিক্ৰিয়া",
          "double displacement reaction"
        ],
        [
          "অধঃক্ষেপণ",
          "precipitation"
        ],
        [
          "অধঃক্ষেপ",
          "precipitate"
        ],
        [
          "জাৰণ",
          "oxidation"
        ],
        [
          "বিজাৰণ",
          "reduction"
        ],
        [
          "ৰেডক্স বিক্ৰিয়া",
          "redox reaction"
        ],
        [
          "ক্ষয়ীভৱন",
          "corrosion"
        ],
        [
          "দুৰ্গন্ধিতা",
          "rancidity"
        ],
        [
          "প্ৰতিজাৰক",
          "antioxidant"
        ],
        [
          "পোৰা চূণ",
          "quicklime"
        ],
        [
          "শ্লাইকড লাইম",
          "slaked lime"
        ]
      ],
      "context": "Chapter 1: Chemical Reactions and Equations (ৰাসায়নিক বিক্ৰিয়া আৰু সমীকৰণ). Chemical changes involve transformation of reactants into products accompanied by change in state, colour, temperature, or evolution of gas. Chemical equations must be balanced to satisfy the Law of Conservation of Mass (total mass and number of atoms of each element must remain equal on both sides). Magnesium ribbon is cleaned with sandpaper before burning to remove the protective layer of magnesium oxide / basic magnesium carbonate so that it can burn smoothly in air: 2Mg + O₂ → 2MgO. Types of Chemical Reactions: 1. Combination Reaction (সংযোজন বিক্ৰিয়া): Two or more substances combine to form a single product. Quicklime (পোৰা চূণ, CaO) vigorously reacts with water to form slaked lime (Ca(OH)₂, calcium hydroxide): CaO(s) + H₂O(l) → Ca(OH)₂(aq) + heat. Substance 'X' used for white washing is calcium oxide (CaO). When applied to walls, Ca(OH)₂ reacts with atmospheric CO₂ to form a thin shiny layer of calcium carbonate: Ca(OH)₂ + CO₂ → CaCO₃ + H₂O. 2. Exothermic Reaction (তাপবৰ্জী বিক্ৰিয়া): Heat is released along with products. Respiration is exothermic because glucose is oxidised to release energy: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy. Burning of methane: CH₄ + 2O₂ → CO₂ + 2H₂O + heat. 3. Endothermic Reaction (তাপগ্ৰাহী বিক্ৰিয়া): Energy is absorbed. Decomposition reactions are endothermic. 4. Decomposition Reaction (বিয়োজন বিক্ৰিয়া): A single reactant breaks down into simpler products. Thermal: 2FeSO₄(s) → Fe₂O₃(s) + SO₂(g) + SO₃(g); CaCO₃(s) → CaO(s) + CO₂(g); 2Pb(NO₃)₂(s) → 2PbO(s) + 4NO₂(g) + O₂(g). Electrolytic: 2H₂O(l) → 2H₂(g) + O₂(g). In electrolysis of water, the volume of hydrogen collected is twice that of oxygen because water consists of 2 parts hydrogen to 1 part oxygen by volume. Photolytic: 2AgCl(s) → 2Ag(s) + Cl₂(g) and 2AgBr(s) → 2Ag(s) + Br₂(g) (used in black-and-white photography). 5. Displacement Reaction (অপসৰণ বিক্ৰিয়া): A more reactive element displaces a less reactive element from its salt solution. Iron nail dipped in blue CuSO₄ solution turns the solution green (FeSO₄) with a reddish-brown coating of copper: Fe + CuSO₄ → FeSO₄ + Cu. In silver refining, copper displaces silver: Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag. Reaction of iron filings with dilute HCl produces FeCl₂ and hydrogen gas: Fe + 2HCl → FeCl₂ + H₂↑. 6. Double Displacement Reaction (দ্বিঅপসৰণ বিক্ৰিয়া) & Precipitation (অধঃক্ষেপণ): Exchange of ions occurs. Na₂SO₄(aq) + BaCl₂(aq) → BaSO₄(s)↓ + 2NaCl(aq). Insoluble white precipitate of BaSO₄ forms. Another example: Pb(NO₃)₂ + 2KI → PbI₂↓ (yellow) + 2KNO₃. 7. Oxidation and Reduction (জাৰণ আৰু বিজাৰণ): Oxidation is gain of oxygen or loss of hydrogen; reduction is loss of oxygen or gain of hydrogen. In 2PbO + C → 2Pb + CO₂, PbO is reduced to Pb, and C is oxidised to CO₂ (statements a and b are incorrect). A shiny brown element 'X' heated in air is Copper (Cu); the black coating is copper(II) oxide (CuO): 2Cu + O₂ → 2CuO. 8. Corrosion (ক্ষয়ীভৱন): Deterioration of metals by air, moisture, and acids. Iron rusts forming hydrated iron oxide; painting prevents contact with oxygen and water. 9. Rancidity (দুৰ্গন্ধিতা): Oxidation of fats and oils alters food smell and taste. Prevented by airtight containers, antioxidants, and packaging in nitrogen gas.\nActivity 1.7 (electrolysis of water): the gas with double volume is hydrogen, the other is oxygen.\nOxidation and reduction examples: 2Cu + O₂ → 2CuO (copper oxidised); CuO + H₂ → Cu + H₂O (CuO reduced, H₂ oxidised); ZnO + C → Zn + CO (ZnO reduced, C oxidised); MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂ (HCl oxidised, MnO₂ reduced). In 4Na + O₂ → 2Na₂O, Na is oxidised and O₂ is reduced.\nAnswer key for balancing: H₂ + Cl₂ → 2HCl; 3BaCl₂ + Al₂(SO₄)₃ → 3BaSO₄ + 2AlCl₃; 2Na + 2H₂O → 2NaOH + H₂; BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄(s) + 2NaCl(aq); NaOH(aq) + HCl(aq) → NaCl(aq) + H₂O(l); N₂ + 3H₂ → 2NH₃; 2H₂S + 3O₂ → 2H₂O + 2SO₂; 2K + 2H₂O → 2KOH + H₂; 2HNO₃ + Ca(OH)₂ → Ca(NO₃)₂ + 2H₂O; 2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O; NaCl + AgNO₃ → AgCl + NaNO₃; BaCl₂ + H₂SO₄ → BaSO₄ + 2HCl; Ca(OH)₂ + CO₂ → CaCO₃ + H₂O; Zn + 2AgNO₃ → Zn(NO₃)₂ + 2Ag; 2Al + 3CuCl₂ → 2AlCl₃ + 3Cu; BaCl₂ + K₂SO₄ → BaSO₄ + 2KCl; 2KBr(aq) + BaI₂(aq) → 2KI(aq) + BaBr₂(s) (double displacement, as the book states BaBr₂ as solid); ZnCO₃(s) → ZnO(s) + CO₂(g) (decomposition); H₂(g) + Cl₂(g) → 2HCl(g) (combination); Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g) (displacement).\nExercise answers: Q1 (i) (a) and (b); Q2 (d) displacement; Q3 (a).",
      "sections": [
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 6)",
          "questions": [
            {
              "id": "sc10c1-s1-1",
              "no": 1,
              "label": "1.",
              "text": "বায়ুত দহনৰ আগতে মেগনেছিয়ামৰ ফিটা এডাল পৰিষ্কাৰ কৰি ল'ব লাগে কিয় ?"
            },
            {
              "id": "sc10c1-s1-2",
              "no": 2,
              "label": "2.",
              "text": "তলৰ ৰাসায়নিক বিক্ৰিয়াবোৰৰ বাবে সন্তুলিত সমীকৰণ লিখা।",
              "parts": [
                "(i) হাইড্ৰ'জেন + ক্ল'ৰিন → হাইড্ৰ'জেন ক্ল'ৰাইড",
                "(ii) বেৰিয়াম ক্ল'ৰাইড + এলুমিনিয়াম ছালফেট → বেৰিয়াম ছালফেট + এলুমিনিয়াম ক্ল'ৰাইড",
                "(iii) ছ'ডিয়াম + পানী → ছ'ডিয়াম হাইড্ৰ'ক্সাইড + হাইড্ৰ'জেন।"
              ]
            },
            {
              "id": "sc10c1-s1-3",
              "no": 3,
              "label": "3.",
              "text": "তলৰ বিক্ৰিয়াবোৰৰ বাবে অৱস্থা চিহ্ন (State symbols) সহ একোটা সন্তুলিত ৰাসায়নিক সমীকৰণ লিখা।",
              "parts": [
                "(i) বেৰিয়াম ক্ল'ৰাইড আৰু ছ'ডিয়াম ছালফেটৰ জলীয় দ্ৰৱৰ মাজত বিক্ৰিয়া ঘটি অদ্ৰাব্য বেৰিয়াম ছালফেট আৰু ছ'ডিয়াম ক্ল'ৰাইডৰ দ্ৰৱ প্ৰস্তুত হয়।",
                "(ii) ছ'ডিয়াম হাইড্ৰ'ক্সাইডৰ দ্ৰৱ (পানীত) হাইড্ৰ'ক্ল'ৰিক এছিডৰ দ্ৰৱ (পানীত) ৰে সৈতে বিক্ৰিয়া কৰি ছ'ডিয়াম ক্ল'ৰাইডৰ দ্ৰৱ আৰু পানী উৎপন্ন কৰে।"
              ]
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 10)",
          "questions": [
            {
              "id": "sc10c1-s2-1",
              "no": 1,
              "label": "1.",
              "text": "এটা পদাৰ্থ 'X' ৰ দ্ৰৱক বগা সানিবলৈ (White washing) ব্যৱহাৰ কৰা হয়।",
              "parts": [
                "(i) পদাৰ্থ 'X' ৰ নাম আৰু সংকেত লিখা।",
                "(ii) পানীৰে সৈতে পদাৰ্থ 'X' এ কৰা বিক্ৰিয়াটো লিখা।"
              ]
            },
            {
              "id": "sc10c1-s2-2",
              "no": 2,
              "label": "2.",
              "text": "কাৰ্যকলাপ 1.7 ত এটা পৰীক্ষানলত, সংগ্ৰহ কৰা গেছৰ পৰিমাণ আনটো পৰীক্ষানলত সংগ্ৰহ কৰা গেছৰ পৰিমাণৰ দুগুণ কিয়? এই গেছটোৰ নাম লিখা।"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 13)",
          "questions": [
            {
              "id": "sc10c1-s3-1",
              "no": 1,
              "label": "1.",
              "text": "লোৰ গজাল এটা ডুবাই ৰাখিলে ক'পাৰ ছালফেট দ্ৰৱ এটাৰ ৰঙৰ পৰিবৰ্তন ঘটে কিয় ?"
            },
            {
              "id": "sc10c1-s3-2",
              "no": 2,
              "label": "2.",
              "text": "কাৰ্যকলাপ 1.10 ত দিয়া বিক্ৰিয়াটোৰ বাহিৰে আন এটা দ্বিঅপসৰণ বিক্ৰিয়াৰ উদাহৰণ দিয়া।"
            },
            {
              "id": "sc10c1-s3-3",
              "no": 3,
              "label": "3.",
              "text": "তলৰ বিক্ৰিয়া কেইটাত জাৰিত আৰু বিজাৰিত হোৱা পদাৰ্থসমূহ বাছি উলিওৱা।",
              "parts": [
                "(i) 4Na(s) + O₂(g) → 2Na₂O(s)",
                "(ii) CuO(s) + H₂(g) → Cu(s) + H₂O(l)"
              ]
            }
          ]
        },
        {
          "title": "অনুশীলনী",
          "questions": [
            {
              "id": "sc10c1-s4-1",
              "no": 1,
              "label": "1.",
              "text": "তলৰ বিক্ৰিয়াটোৰ বাবে উক্তিসমূহৰ কোনকেইটা অশুদ্ধ?\n2PbO(s) + C(s) → 2Pb(s) + CO₂(g)\n(a) লেড বিজাৰিত হৈছে।\n(b) কাৰ্বন ডাইঅক্সাইড জাৰিত হৈছে।\n(c) কাৰ্বন জাৰিত হৈছে।\n(d) লেড অক্সাইড বিজাৰিত হৈছে।",
              "parts": [
                "(i) (a) আৰু (b)",
                "(ii) (a) আৰু (c)",
                "(iii) (a), (b) আৰু (c)",
                "(iv) সকলো"
              ]
            },
            {
              "id": "sc10c1-s4-2",
              "no": 2,
              "label": "2.",
              "text": "Fe₂O₃ + 2Al → Al₂O₃ + 2Fe\nওপৰৰ বিক্ৰিয়াটো এটা উদাহৰণ",
              "parts": [
                "(a) এটা সংযোজন বিক্ৰিয়াৰ",
                "(b) এটা দ্বিঅপসৰণ বিক্ৰিয়াৰ",
                "(c) এটা বিয়োজন বিক্ৰিয়াৰ",
                "(d) এটা অপসৰণ বিক্ৰিয়াৰ"
              ]
            },
            {
              "id": "sc10c1-s4-3",
              "no": 3,
              "label": "3.",
              "text": "কি ঘটে যেতিয়া লঘু হাইড্ৰ'ক্ল'ৰিক এছিড লোৰ গুড়িত যোগ কৰা হয়? শুদ্ধ উত্তৰটোত টিক চিন দিয়া।",
              "parts": [
                "(a) হাইড্ৰ'জেন গেছ আৰু আইৰন ক্ল'ৰাইড উৎপন্ন হয়।",
                "(b) ক্ল'ৰি গেছ আৰু আইৰন হাইড্ৰ'ক্সাইড উৎপন্ন হয়।",
                "(c) বিক্ৰিয়া নঘটে।",
                "(d) আইৰন লৱণ আৰু পানী উৎপন্ন হয়।"
              ]
            },
            {
              "id": "sc10c1-s4-4",
              "no": 4,
              "label": "4.",
              "text": "সন্তুলিত ৰাসায়নিক সমীকৰণ কি? ৰাসায়নিক সমীকৰণসমূহ কিয় সন্তুলিত কৰিব লাগে?"
            },
            {
              "id": "sc10c1-s4-5",
              "no": 5,
              "label": "5.",
              "text": "তলৰ উক্তিসমূহ ৰাসায়নিক সমীকৰণৰ ৰূপত লিখা আৰু সন্তুলন কৰা।",
              "parts": [
                "(a) হাইড্ৰ'জেন গেছে নাইট্ৰ'জেনেৰে সৈতে লগ হৈ এমনিয়া প্ৰস্তুত কৰে।",
                "(b) হাইড্ৰ'জেন ছালফাইডে বায়ুত দহিত হৈ পানী আৰু ছালফাৰ ডাই অক্সাইড উৎপন্ন কৰে।",
                "(c) বেৰিয়াম ক্ল'ৰাইডে এলুমিনিয়াম ছালফেটেৰে সৈতে বিক্ৰিয়া কৰি এলুমিনিয়াম ক্ল'ৰাইড আৰু বেৰিয়াম ছালফেটৰ অধঃক্ষেপ উৎপন্ন কৰে।",
                "(d) পটেছিয়াম ধাতুৱে পানীৰে সৈতে বিক্ৰিয়া কৰি পটেছিয়াম হাইড্ৰ'ক্সাইড আৰু হাইড্ৰ'জেন গেছ উৎপন্ন কৰে।"
              ]
            },
            {
              "id": "sc10c1-s4-6",
              "no": 6,
              "label": "6.",
              "text": "তলৰ ৰাসায়নিক সমীকৰণসমূহ সন্তুলন কৰা।",
              "parts": [
                "(a) HNO₃ + Ca(OH)₂ → Ca(NO₃)₂ + H₂O",
                "(b) NaOH + H₂SO₄ → Na₂SO₄ + H₂O",
                "(c) NaCl + AgNO₃ → AgCl + NaNO₃",
                "(d) BaCl₂ + H₂SO₄ → BaSO₄ + HCl"
              ]
            },
            {
              "id": "sc10c1-s4-7",
              "no": 7,
              "label": "7.",
              "text": "তলৰ বিক্ৰিয়াবোৰৰ বাবে সন্তুলিত ৰাসায়নিক সমীকৰণবোৰ লিখা।",
              "parts": [
                "(a) কেলছিয়াম হাইড্ৰ'ক্সাইড + কাৰ্বন ডাই অক্সাইড → কেলছিয়াম কাৰ্বনেট + পানী।",
                "(b) যিংক + ছিলভাৰ নাইট্ৰেট → যিংক নাইট্ৰেট + ছিলভাৰ।",
                "(c) এলুমিনিয়াম + ক'পাৰ ক্ল'ৰাইড → এলুমিনিয়াম ক্ল'ৰাইড + ক'পাৰ।",
                "(d) বেৰিয়াম ক্ল'ৰাইড + পটেছিয়াম ছালফেট → বেৰিয়াম ছালফেট + পটেছিয়াম ক্ল'ৰাইড।"
              ]
            },
            {
              "id": "sc10c1-s4-8",
              "no": 8,
              "label": "8.",
              "text": "তলত দিয়াবোৰৰ বাবে সন্তুলিত ৰাসায়নিক সমীকৰণ লিখা আৰু প্ৰতিটো কোন প্ৰকাৰৰ বিক্ৰিয়া চিনাক্ত কৰা।",
              "parts": [
                "(a) পটেছিয়াম ব্ৰ'মাইড (aq) + বেৰিয়াম আয়'ডাইড (aq) → পটেছিয়াম আয়'ডাইড (aq) + বেৰিয়াম ব্ৰ'মাইড (s)",
                "(b) যিংক কাৰ্বনেট (s) → যিংক অক্সাইড (s) + কাৰ্বন ডাই অক্সাইড (g)",
                "(c) হাইড্ৰ'জেন (g) + ক্ল'ৰিন (g) → হাইড্ৰ'জেন ক্ল'ৰাইড (g)",
                "(d) মেগনেছিয়াম (s) + হাইড্ৰ'ক্ল'ৰিক এছিড (aq) → মেগনেছিয়াম ক্ল'ৰাইড (aq) + হাইড্ৰ'জেন (g)"
              ]
            },
            {
              "id": "sc10c1-s4-9",
              "no": 9,
              "label": "9.",
              "text": "তাপবৰ্জী আৰু তাপগ্ৰাহী বিক্ৰিয়া বুলিলে কি বুজা? উদাহৰণ দিয়া।"
            },
            {
              "id": "sc10c1-s4-10",
              "no": 10,
              "label": "10.",
              "text": "শ্বসনক এটা তাপবৰ্জী বিক্ৰিয়া বুলি কিয় বিবেচনা কৰা হৈছে? ব্যাখ্যা কৰা।"
            },
            {
              "id": "sc10c1-s4-11",
              "no": 11,
              "label": "11.",
              "text": "বিয়োজন বিক্ৰিয়াক সংযোজন বিক্ৰিয়াৰ বিপৰীত বোলা হয় কিয়? এই সমূহ বিক্ৰিয়াৰ বাবে সমীকৰণ লিখা।"
            },
            {
              "id": "sc10c1-s4-12",
              "no": 12,
              "label": "12.",
              "text": "তাপ, পোহৰ আৰু বিদ্যুৎ শক্তিৰে সংঘটিত বিয়োজন বিক্ৰিয়াৰ একোটাকৈ সমীকৰণ লিখা।"
            },
            {
              "id": "sc10c1-s4-13",
              "no": 13,
              "label": "13.",
              "text": "অপসৰণ আৰু দ্বিঅপসৰণ বিক্ৰিয়াৰ মাজত পাৰ্থক্য কি? এই বিক্ৰিয়াবোৰৰ বাবে সমীকৰণ লিখা।"
            },
            {
              "id": "sc10c1-s4-14",
              "no": 14,
              "label": "14.",
              "text": "ছিলভাৰৰ পৰিশোধনত ছিলভাৰ নাইট্ৰেট দ্ৰৱৰ পৰা ছিলভাৰ আহৰণ কৰোঁতে ক'পাৰ ধাতুদ্বাৰা অপসাৰণ সংঘটিত কৰা হয়। জড়িত বিক্ৰিয়াটো লিখা।"
            },
            {
              "id": "sc10c1-s4-15",
              "no": 15,
              "label": "15.",
              "text": "অধঃক্ষেপণ বিক্ৰিয়া মানে কি বুজা? উদাহৰণ দি ব্যাখ্যা কৰা।"
            },
            {
              "id": "sc10c1-s4-16",
              "no": 16,
              "label": "16.",
              "text": "অক্সিজেন লাভ আৰু হেৰুৱা সংজ্ঞাৰে তলৰ পদসমূহ দুটাকৈ উদাহৰণসহ ব্যাখ্যা কৰা।",
              "parts": [
                "(a) জাৰণ।",
                "(b) বিজাৰণ।"
              ]
            },
            {
              "id": "sc10c1-s4-17",
              "no": 17,
              "label": "17.",
              "text": "এটা উজ্জ্বল মুগা ৰঙৰ মৌল 'X' ক বায়ুত গৰম কৰাত ক'লা হৈ পৰিল। মৌল 'X' আৰু উৎপন্ন হোৱা ক'লা ৰঙৰ যৌগটোৰ নাম লিখা।"
            },
            {
              "id": "sc10c1-s4-18",
              "no": 18,
              "label": "18.",
              "text": "লোৰ বস্তুত ৰঙৰ প্ৰলেপ দিও কিয় ?"
            },
            {
              "id": "sc10c1-s4-19",
              "no": 19,
              "label": "19.",
              "text": "তেল আৰু চৰ্বি থকা খাদ্যবস্তু নাইট্ৰ'জেনৰ পৰিবেশত পেকেটত ভৰোৱা হয় কিয় ?"
            },
            {
              "id": "sc10c1-s4-20",
              "no": 20,
              "label": "20.",
              "text": "এটা উদাহৰণেৰে সৈতে তলৰ পদসমূহ ব্যাখ্যা কৰা।",
              "parts": [
                "(a) ক্ষয়ীভৱন।",
                "(b) চৰ্বিৰ দুৰ্গন্ধিতা।"
              ]
            }
          ]
        }
      ]
    },
    {
      "no": 2,
      "title": "এছিড, ক্ষাৰক আৰু লৱণ (Acids, Bases and Salts)",
      "kind": "প্ৰশ্নাৱলী আৰু অনুশীলনী",
      "words": [
        [
          "এছিড",
          "acid"
        ],
        [
          "ক্ষাৰক",
          "base"
        ],
        [
          "ক্ষাৰ",
          "alkali"
        ],
        [
          "লৱণ",
          "salt"
        ],
        [
          "সূচক",
          "indicator"
        ],
        [
          "লিটমাছ",
          "litmus"
        ],
        [
          "প্ৰশমন বিক্ৰিয়া",
          "neutralisation reaction"
        ],
        [
          "আম্লিক",
          "acidic"
        ],
        [
          "ক্ষাৰকীয়",
          "basic"
        ],
        [
          "প্ৰশম",
          "neutral"
        ],
        [
          "সাৰ্বজনীন সূচক",
          "universal indicator"
        ],
        [
          "হাইড্ৰ'নিয়াম আয়ন",
          "hydronium ion"
        ],
        [
          "গাঢ়তা",
          "concentration"
        ],
        [
          "লঘুকৰণ",
          "dilution"
        ],
        [
          "ব্লিচিং পাউদাৰ",
          "bleaching powder"
        ],
        [
          "বেকিং ছ'ডা",
          "baking soda"
        ],
        [
          "কাপোৰ ধোৱা ছ'ডা",
          "washing soda"
        ],
        [
          "প্লাষ্টাৰ অব পেৰিছ",
          "Plaster of Paris"
        ],
        [
          "স্ফটিকাবদ্ধ জল",
          "water of crystallisation"
        ],
        [
          "অম্লনাশক",
          "antacid"
        ]
      ],
      "context": "Chapter 2: Acids, Bases and Salts (এছিড, ক্ষাৰক আৰু লৱণ). Acids taste sour and turn blue litmus red. Bases taste bitter, feel soapy, and turn red litmus blue. Natural indicators include litmus (extracted from lichen, a thallophyte, naturally purple), turmeric, red cabbage leaves, and petals of Hydrangea, Petunia, and Geranium. Synthetic indicators include methyl orange and phenolphthalein. Olfactory indicators change odour in acidic or basic media (e.g., onion, vanilla, clove oil). Chemical properties: Acids react with metals to produce salt and hydrogen gas (Metal + Acid -> Salt + H₂). Hydrogen gas burns with a pop sound when tested with a burning candle. Zinc reacts with dilute H₂SO₄ to give ZnSO₄ and H₂; with HCl to give ZnCl₂ and H₂. Magnesium reacts with HCl to give MgCl₂ and H₂; with dilute H₂SO₄ to give MgSO₄ and H₂. Aluminum reacts with dilute H₂SO₄ to give Al₂(SO₄)₃ and H₂. Iron reacts with dilute HCl to give FeCl₂ and H₂. Bases also react with certain metals to release H₂ (e.g., 2NaOH + Zn -> Na₂ZnO₂ + H₂). Metal carbonates and metal hydrogen carbonates react with acids to form salt, CO₂, and H₂O. CO₂ turns lime water milky due to CaCO₃ formation; excess CO₂ makes it clear again by forming soluble Ca(HCO₃)₂. Eggshells contain CaCO₃, which reacts with HCl producing CO₂. Neutralisation reaction: Acid + Base -> Salt + Water (e.g., HCl + NaOH -> NaCl + H₂O). Metallic oxides are basic oxides (react with acids to form salt and water). Non-metallic oxides are acidic oxides (react with bases to form salt and water). Why all acids produce H⁺: In aqueous solution, acids dissociate to produce H⁺(aq) or hydronium ions (H₃O⁺). Without water, acids do not show acidic behavior because H⁺ ions are not separated (e.g., dry HCl gas does not affect dry litmus). Glucose and alcohol contain hydrogen but do not dissociate into H⁺ ions in water, so their solutions do not conduct electricity or show acidic properties. Rainwater conducts electricity because dissolved acidic gases (like CO₂, SO₂) form acids that produce ions, whereas distilled water has no ions. Dilution: Diluting an acid or base is highly exothermic; acid must always be added slowly to water with constant stirring, never water to acid, to prevent boiling and splashing. Dilution decreases the concentration of H₃O⁺ or OH⁻ per unit volume. pH scale: Measures hydrogen ion concentration; ranges from 0 (very acidic) to 14 (very alkaline). Neutral solution pH = 7; acidic pH < 7 (lower pH means higher H⁺ concentration); basic pH > 7. Strong acids (e.g., HCl, H₂SO₄, HNO₃) ionise completely; weak acids (e.g., CH₃COOH) ionise partially. Magnesium reacts faster with HCl than CH₃COOH because HCl is stronger and produces a higher concentration of H⁺ ions. Fresh milk has pH 6; when turned to curd, lactic acid forms, decreasing pH. Baking soda added to milk makes it slightly alkaline, preventing it from souring quickly, but it takes longer to set into curd because the base neutralises the formed acid first. Important salts and chemicals: 1. Bleaching powder (ব্লিচিং পাউদাৰ): CaOCl₂; prepared by the action of chlorine on dry slaked lime: Ca(OH)₂ + Cl₂ -> CaOCl₂ + H₂O. Used as disinfectant, bleaching agent. 2. Baking soda (বেকিং ছ'ডা): NaHCO₃ (ছ'ডিয়াম হাইড্ৰ'জেনকাৰ্বনেট); mild non-corrosive base. On heating: 2NaHCO₃ -> Na₂CO₃ + H₂O + CO₂. Used in baking powder (mixed with tartaric acid), antacids, soda-acid fire extinguishers. 3. Washing soda (কাপোৰ ধোৱা ছ'ডা): Na₂CO₃·10H₂O; prepared by recrystallisation of sodium carbonate. Used in glass, soap, paper industries, and to remove permanent hardness of water. 4. Plaster of Paris: CaSO₄·1/2H₂O (কেলছিয়াম ছালফেট হেমিহাইড্ৰেট); prepared by heating gypsum (CaSO₄·2H₂O) at 373 K. It must be kept in moisture-proof containers because it absorbs water and hardens back into gypsum: CaSO₄·1/2H₂O + 1 1/2 H₂O -> CaSO₄·2H₂O.\nAnswer key: MCQ 1 (d) 10; 2 (b) HCl; 3 (d) 16 mL; 4 (c) antacid. Q5: Zn + H₂SO₄ → ZnSO₄ + H₂; Mg + 2HCl → MgCl₂ + H₂; 2Al + 3H₂SO₄ → Al₂(SO₄)₃ + 3H₂; Fe + 2HCl → FeCl₂ + H₂. Q9: neutral D (pH 7), strongly alkaline C (11), strongly acidic B (1), weakly acidic A (4), weakly alkaline E (9); increasing H⁺ concentration: pH 11 < 9 < 7 < 4 < 1. Metal compound A with HCl giving CaCl₂ and a gas that puts out a candle: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂. Curd and sour food are not kept in brass or copper vessels because their acids react with the metal and form harmful compounds. A farmer adds quicklime, slaked lime or chalk when the soil is acidic. A basic solution also contains H⁺ ions, but fewer than OH⁻ ions. With only red litmus: the paper that turns blue marks the base; use that blue paper on the other two, the one turning it red is the acid, the remaining one is distilled water.",
      "sections": [
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 18)",
          "questions": [
            {
              "id": "sc10c2-s1-1",
              "no": 1,
              "label": "1.",
              "text": "তোমাক তিনিটা পৰীক্ষানলী দিয়া হৈছে। সিহঁতৰ এটাত পাতিত পানী আৰু আন দুটাত ক্ৰমে এছিড দ্ৰৱ আৰু ক্ষাৰকীয় দ্ৰৱ আছে। যদি তোমাক কেৱল ৰঙা লিটমাছ কাগজ দিয়া হয়, তেন্তে প্ৰতিটো পৰীক্ষানলীত থকা দ্ৰৱসমূহ কিদৰে চিনাক্ত কৰিবা?"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 22)",
          "questions": [
            {
              "id": "sc10c2-s2-1",
              "no": 1,
              "label": "1.",
              "text": "দৈ আৰু টেঙা খাদ্যবস্তু পিতল আৰু তামৰ পাত্ৰত থোৱা নহয় কিয়?"
            },
            {
              "id": "sc10c2-s2-2",
              "no": 2,
              "label": "2.",
              "text": "এছিড এটা ধাতুৰ সৈতে বিক্ৰিয়া কৰিলে সাধাৰণতে কোনটো গেছ নিৰ্গত হয়? এটা উদাহৰণেৰে সৈতে বুজাই লিখা। এই গেছটোৰ উপস্থিতি কিদৰে পৰীক্ষা কৰিবা?"
            },
            {
              "id": "sc10c2-s2-3",
              "no": 3,
              "label": "3.",
              "text": "এটা ধাতৱ যৌগ A লঘু হাইড্ৰ'ক্লৰিক এছিডৰে সৈতে বিক্ৰিয়া কৰি বুৰবুৰণি সৃষ্টি কৰে। উৎপন্ন হোৱা গেছটোৱে এডাল জ্বলি থকা মম নুমুৱায়। বিক্ৰিয়াটোত উৎপন্ন হোৱা এটা যৌগ কেলছিয়াম ক্ল'ৰাইড হ'লে বিক্ৰিয়াটোৰ বাবে সন্তুলিত সমীকৰণটো লিখা।"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 25)",
          "questions": [
            {
              "id": "sc10c2-s3-1",
              "no": 1,
              "label": "1.",
              "text": "জলীয় দ্ৰৱত HCl, HNO₃ ইত্যাদিবোৰে কিয় আম্লিক ধৰ্ম দেখুৱায় কিন্তু এলক'হল আৰু গ্লুক'জৰ দৰে যৌগৰ জলীয় দ্ৰৱই কিয় আম্লিক ধৰ্ম নেদেখুৱায়?"
            },
            {
              "id": "sc10c2-s3-2",
              "no": 2,
              "label": "2.",
              "text": "এছিড এটাৰ জলীয় দ্ৰৱই কিয় বিদ্যুৎ পৰিবহণ কৰে?"
            },
            {
              "id": "sc10c2-s3-3",
              "no": 3,
              "label": "3.",
              "text": "শুকান HCl গেছে কিয় শুকান লিটমাছ কাগজৰ ৰঙৰ পৰিবৰ্তন নঘটায়?"
            },
            {
              "id": "sc10c2-s3-4",
              "no": 4,
              "label": "4.",
              "text": "এছিড এটা লঘু কৰোঁতে এছিড পানীত যোগ কৰিবলৈ কোৱা হয় কিন্তু পানী এছিডত যোগ কৰিবলৈ কোৱা নহয় কিয়?"
            },
            {
              "id": "sc10c2-s3-5",
              "no": 5,
              "label": "5.",
              "text": "এছিডৰ দ্ৰৱ এটা লঘু কৰোঁতে হাইড্ৰ'নিয়াম আয়ন (H₃O⁺) ৰ গাঢ়তা কিদৰে পৰিৱৰ্তিত হয়?"
            },
            {
              "id": "sc10c2-s3-6",
              "no": 6,
              "label": "6.",
              "text": "ছ'ডিয়াম হাইড্ৰ'ক্সাইডৰ দ্ৰৱ এটাত অধিক ক্ষাৰক দ্ৰৱীভূত কৰিলে হাইড্ৰ'ক্সাইড আয়ন (OH⁻) ৰ গাঢ়তা কিদৰে পৰিৱৰ্তিত হ'ব?"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 28)",
          "questions": [
            {
              "id": "sc10c2-s4-1",
              "no": 1,
              "label": "1.",
              "text": "তোমাৰ হাতত A আৰু B টা দ্ৰৱ আছে। দ্ৰৱ A ৰ pH ৰ মান 6 আৰু দ্ৰৱ B ৰ pH ৰ মান 8। কোনটো দ্ৰৱত হাইড্ৰ'জেন আয়নৰ গাঢ়তা বেছি? কোনটো আম্লিক আৰু কোনটো ক্ষাৰকীয়?"
            },
            {
              "id": "sc10c2-s4-2",
              "no": 2,
              "label": "2.",
              "text": "দ্ৰৱ এটাৰ প্ৰকৃতিৰ ওপৰত H⁺(aq) আয়নৰ গাঢ়তাৰ কি প্ৰভাৱ থাকে?"
            },
            {
              "id": "sc10c2-s4-3",
              "no": 3,
              "label": "3.",
              "text": "ক্ষাৰকীয় দ্ৰৱত H⁺(aq) আয়ন থাকেনে? যদি থাকে, তেন্তে ইহঁত কিয় ক্ষাৰকীয়?"
            },
            {
              "id": "sc10c2-s4-4",
              "no": 4,
              "label": "4.",
              "text": "মাটিত কি অৱস্থাত কৃষক এজনে পোৰা চূণ (কেলছিয়াম অক্সাইড) বা শিথিলিত চূণ (কেলছিয়াম হাইড্ৰ'ক্সাইড) বা চক (কেলছিয়াম কাৰ্বনেট) প্ৰয়োগ কৰিব বুলি তোমালোকে ভাবা?"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 33)",
          "questions": [
            {
              "id": "sc10c2-s5-1",
              "no": 1,
              "label": "1.",
              "text": "যৌগ CaOCl₂ ৰ সাধাৰণ নামটো কি?"
            },
            {
              "id": "sc10c2-s5-2",
              "no": 2,
              "label": "2.",
              "text": "ক্ল'ৰিনৰ সৈতে বিক্ৰিয়া কৰালে ব্লিচিং পাউদাৰ উৎপন্ন কৰা যৌগটোৰ নাম লিখা।"
            },
            {
              "id": "sc10c2-s5-3",
              "no": 3,
              "label": "3.",
              "text": "কঠিন পানী কোমল কৰাৰ কাৰণে ব্যৱহাৰ কৰা ছ'ডিয়াম যৌগটোৰ নাম লিখা।"
            },
            {
              "id": "sc10c2-s5-4",
              "no": 4,
              "label": "4.",
              "text": "ছ'ডিয়াম হাইড্ৰ'জেনকাৰ্বনেটৰ দ্ৰৱ এটা উত্তপ্ত কৰিলে কি হয়? বিক্ৰিয়াটোৰ সমীকৰণটো দিয়া।"
            },
            {
              "id": "sc10c2-s5-5",
              "no": 5,
              "label": "5.",
              "text": "প্লাষ্টাৰ অব পেৰিছ আৰু পানীৰ মাজৰ বিক্ৰিয়াটো দেখুৱাবলৈ এটা সমীকৰণ লিখা।"
            }
          ]
        },
        {
          "title": "অনুশীলনী",
          "questions": [
            {
              "id": "sc10c2-s6-1",
              "no": 1,
              "label": "1.",
              "text": "এটা দ্ৰৱই ৰঙা লিটমাছ নীলা কৰিছে। ইয়াত pH হ'ব পাৰে—",
              "parts": [
                "(a) 1",
                "(b) 4",
                "(c) 5",
                "(d) 10"
              ]
            },
            {
              "id": "sc10c2-s6-2",
              "no": 2,
              "label": "2.",
              "text": "এটা দ্ৰৱই গুড়ি কৰি লোৱা কণীৰ খোলাৰে সৈতে বিক্ৰিয়া কৰি এটা গেছ উৎপন্ন কৰে। গেছটোৱে চূণপানী ঘোলা কৰে। দ্ৰৱটোত থাকে—",
              "parts": [
                "(a) NaCl",
                "(b) HCl",
                "(c) LiCl",
                "(d) KCl"
              ]
            },
            {
              "id": "sc10c2-s6-3",
              "no": 3,
              "label": "3.",
              "text": "NaOH দ্ৰৱ এটাৰ 10mL এ HCl দ্ৰৱএটাৰ 8mL সম্পূৰ্ণৰূপে প্ৰশমিত কৰে। যদি আমি একেটা NaOH দ্ৰৱৰ 20mL লওঁ তেন্তে এইখিনি প্ৰশমিত কৰিবলৈ লগা HCl দ্ৰৱৰ (আগৰ সৈতে একেটা দ্ৰৱ) পৰিমাণ হ'ব—",
              "parts": [
                "(a) 4mL",
                "(b) 8mL",
                "(c) 12mL",
                "(d) 16mL"
              ]
            },
            {
              "id": "sc10c2-s6-4",
              "no": 4,
              "label": "4.",
              "text": "অজীৰ্ণতাৰ চিকিৎসাৰ বাবে তলৰ কোন ধৰণৰ ঔষধ ব্যৱহাৰ কৰা হয়?",
              "parts": [
                "(a) এন্টিবায়টিক",
                "(b) বেদনানাশক (analgesic)",
                "(c) অম্লনাশক",
                "(d) বীজাণুবাৰক (antiseptic)"
              ]
            },
            {
              "id": "sc10c2-s6-5",
              "no": 5,
              "label": "5.",
              "text": "সংঘটিত বিক্ৰিয়াৰ বাবে শব্দ সমীকৰণ আৰু সন্তুলিত সমীকৰণ লিখা যেতিয়া —",
              "parts": [
                "(a) লঘু ছালফিউৰিক এছিডে যিংকৰ গুড়িৰে সৈতে বিক্ৰিয়া কৰে।",
                "(b) লঘু হাইড্ৰ'ক্ল'ৰিক এছিডে মেগনেছিয়াম ফিটাৰে সৈতে বিক্ৰিয়া কৰে।",
                "(c) লঘু ছালফিউৰিক এছিডে এলুমিনিয়াম পাউদাৰৰ সৈতে বিক্ৰিয়া কৰে।",
                "(d) লঘু হাইড্ৰ'ক্ল'ৰিক এছিডে লোৰ গুড়িৰে সৈতে বিক্ৰিয়া কৰে।"
              ]
            },
            {
              "id": "sc10c2-s6-6",
              "no": 6,
              "label": "6.",
              "text": "এলক'হল আৰু গ্লুক'জৰ দৰে যৌগবোৰতো হাইড্ৰ'জেন থাকে। কিন্তু সিহঁতক এছিড হিচাপে শ্ৰেণীভুক্ত কৰা হোৱা নাই। ইয়াক প্ৰমাণ কৰিবলৈ এটা পৰীক্ষা বৰ্ণনা কৰা।"
            },
            {
              "id": "sc10c2-s6-7",
              "no": 7,
              "label": "7.",
              "text": "পাতিত পানীয়ে বিদ্যুৎ সৰবৰাহ নকৰে কিন্তু বৰষুণৰ পানীয়ে কৰে কিয়?"
            },
            {
              "id": "sc10c2-s6-8",
              "no": 8,
              "label": "8.",
              "text": "পানীৰ অনুপস্থিতিত এছিডে এছিড ধৰ্ম প্ৰদৰ্শন নকৰে কিয়?"
            },
            {
              "id": "sc10c2-s6-9",
              "no": 9,
              "label": "9.",
              "text": "পাঁচটা দ্ৰৱ A, B, C, D আৰু E ক সাৰ্বজনীন সূচকেৰে পৰীক্ষা কৰাত pH ৰ মান ক্ৰমে 4, 1, 11, 7 আৰু 9 দেখুৱাইছিল। কোনটো দ্ৰৱ",
              "parts": [
                "(a) প্ৰশম",
                "(b) তীব্ৰ ক্ষাৰকীয়",
                "(c) তীব্ৰ আম্লিক",
                "(d) মৃদু আম্লিক",
                "(e) মৃদু ক্ষাৰকীয়",
                "হাইড্ৰ'জেন আয়নৰ গাঢ়তাৰ বৰ্ধিত ক্ৰমত pH মানবোৰ সজোৱা।"
              ]
            },
            {
              "id": "sc10c2-s6-10",
              "no": 10,
              "label": "10.",
              "text": "পৰীক্ষানল A আৰু B ত সমান সমান দৈৰ্ঘ্যৰ দুডাল মেগনেছিয়ামৰ ফিতা লোৱা হ'ল। পৰীক্ষানল A ত হাইড্ৰ'ক্ল'ৰিক এছিড (HCl) আৰু পৰীক্ষানল B ত এচেটিক এছিড যোগ কৰা হ'ল। এছিড দুটাৰ গাঢ়তা একে আৰু একে পৰিমাণেই লোৱা হৈছে। কোনটো পৰীক্ষানলত বেছি বেগেৰে বুৰবুৰণি ওলাব আৰু কিয়?"
            },
            {
              "id": "sc10c2-s6-11",
              "no": 11,
              "label": "11.",
              "text": "কেঁচা গাখীৰৰ pH ৰ মান 6। ই দৈত পৰিণত হ'লে pH সলনি হ'বনে? ব্যাখ্যা কৰা।"
            },
            {
              "id": "sc10c2-s6-12",
              "no": 12,
              "label": "12.",
              "text": "এজন গোৱালে কেঁচা গাখীৰত সামান্য পৰিমাণৰ বেকিং ছ'ডা যোগ কৰিলে।",
              "parts": [
                "(a) কিয় তেওঁ কেঁচা গাখীৰৰ pH ৰ মান 6 ৰ পৰা সামান্যভাৱে ক্ষাৰকীয় কৰি ল'লে?",
                "(b) এই গাখীৰখিনি দৈত পৰিণত হ'বলৈ বেছি সময় লাগে কিয়?"
              ]
            },
            {
              "id": "sc10c2-s6-13",
              "no": 13,
              "label": "13.",
              "text": "প্লাষ্টাৰ অব পেৰিছক জলীয় বাষ্প সোমাব নোৱাৰা পাত্ৰত থ'ব লাগে। কিয়? ব্যাখ্যা কৰা।"
            },
            {
              "id": "sc10c2-s6-14",
              "no": 14,
              "label": "14.",
              "text": "প্ৰশমন বিক্ৰিয়া কি? দুটা উদাহৰণ দিয়া। কাপোৰ ধোৱা ছ'ডা আৰু বেকিং ছ'ডাৰ দুটাকৈ গুৰুত্বপূৰ্ণ ব্যৱহাৰ লিখা।"
            }
          ]
        }
      ]
    },
    {
      "no": 3,
      "title": "ধাতু আৰু অধাতু (Metals and Non-metals)",
      "kind": "প্ৰশ্নাৱলী আৰু অনুশীলনী",
      "words": [
        [
          "ধাতৱ দ্যুতি",
          "metallic lustre"
        ],
        [
          "ঘাত সহনীয়তা",
          "malleability"
        ],
        [
          "নমনীয়তা",
          "ductility"
        ],
        [
          "সুপৰিবাহী",
          "good conductor"
        ],
        [
          "উভধৰ্মী অক্সাইড",
          "amphoteric oxide"
        ],
        [
          "সক্ৰিয়তা শ্ৰেণী",
          "reactivity series"
        ],
        [
          "প্ৰতিস্থাপন বিক্ৰিয়া",
          "displacement reaction"
        ],
        [
          "আয়নীয় যৌগ",
          "ionic compound"
        ],
        [
          "গলনাংক",
          "melting point"
        ],
        [
          "উতলাংক",
          "boiling point"
        ],
        [
          "ইলেক্ট্ৰন বিন্দু গঠন",
          "electron dot structure"
        ],
        [
          "খনিজ",
          "mineral"
        ],
        [
          "আকৰ",
          "ore"
        ],
        [
          "খনিজ মল",
          "gangue"
        ],
        [
          "নিষ্কাশন",
          "extraction"
        ],
        [
          "তাপজাৰণ",
          "roasting"
        ],
        [
          "ভস্মীকৰণ",
          "calcination"
        ],
        [
          "বৈদ্যুতিক শোধন",
          "electrolytic refining"
        ],
        [
          "এন'ড বোকা",
          "anode mud"
        ],
        [
          "ক্ষয়ীভৱন",
          "corrosion"
        ],
        [
          "মামৰ",
          "rust"
        ],
        [
          "জিংকৰ প্ৰলেপ",
          "galvanisation"
        ],
        [
          "সংকৰ ধাতু",
          "alloy"
        ],
        [
          "ৰাজঅম্ল",
          "aqua regia"
        ]
      ],
      "context": "Chapter 3: Metals and Non-Metals (ধাতু আৰু অধাতু). 1. Physical Properties: Metals have metallic lustre (ধাতৱ দ্যুতি), are generally hard, malleable (can be beaten into thin sheets; gold and silver are the most malleable), ductile (can be drawn into thin wires; gold is the most ductile), and are good conductors of heat and electricity. Silver and copper are the best conductors of heat; lead and mercury are comparatively poor conductors. Metals generally have high melting points. Sodium (Na), potassium (K), and lithium (Li) are soft metals that can be easily cut with a knife and have low densities. Mercury is the only metal liquid at room temperature. Non-metals exist as solids or gases, except bromine which is liquid. They are poor conductors of heat and electricity, except graphite (an allotrope of carbon). Carbon allotrope diamond is the hardest natural substance with a very high melting and boiling point. Iodine is a lustrous non-metal. 2. Chemical Properties of Metals: Metals react with oxygen to form metal oxides, which are basic. Some metal oxides, such as aluminium oxide (Al₂O₃) and zinc oxide (ZnO), react with both acids and bases to produce salt and water; these are called amphoteric oxides (উভধৰ্মী অক্সাইড). Reactions: Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O and Al₂O₃ + 2NaOH → 2NaAlO₂ + H₂O. Most non-metal oxides produce acidic oxides when dissolved in water (e.g. SO₂ + H₂O → H₂SO₃), turning moist blue litmus paper red. Metals like sodium and potassium react violently with cold water, releasing hydrogen gas which immediately catches fire; hence they are stored under kerosene oil. Calcium reacts less violently, and hydrogen bubbles stick to its surface making it float. Aluminium, iron, and zinc react only with steam: 3Fe(s) + 4H₂O(g) → Fe₃O₄(s) + 4H₂(g). Active metals react with dilute acids to produce metal salt and hydrogen gas: Fe + H₂SO₄ → FeSO₄ + H₂. Copper, silver, and gold do not react with dilute acids. Reactivity series: K > Na > Ca > Mg > Al > Zn > Fe > Pb > [H] > Cu > Hg > Ag > Au. A more reactive metal displaces a less reactive metal from its salt solution (displacement reaction). For example, zinc displaces iron from FeSO₄ solution (Zn + FeSO₄ → ZnSO₄ + Fe), and copper displaces silver from AgNO₃ solution (Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag). 3. Formation and Properties of Ionic Compounds: Electron transfer forms ions: Na (2,8,1) loses 1 electron to become Na⁺; Cl (2,8,7) gains 1 electron to become Cl⁻, forming NaCl. Mg (2,8,2) transfers 2 electrons to O (2,6) to form MgO (Mg²⁺ and O²⁻). Two Na atoms transfer 1 electron each to O to form Na₂O (2Na⁺ and O²⁻). Ionic compounds have high melting and boiling points due to strong electrostatic attraction between oppositely charged ions, requiring large amounts of energy to break. They are hard and brittle, soluble in water but insoluble in solvents like kerosene and petrol. They conduct electricity when molten or dissolved in water because ions are free to move, but do not conduct electricity in solid state. 4. Extraction of Metals: Minerals (খনিজ) are naturally occurring elements or compounds in the earth's crust. Minerals from which metals can be profitably extracted are ores (আকৰ). Unwanted impurities in ores like sand and clay are gangue (খনিজ মল). Unreactive metals (Au, Ag, Pt) occur in native/free state. Moderate reactivity metal carbonates are converted to oxides by calcination (heating in limited air) and sulphides by roasting (heating in excess air), then reduced using carbon (e.g., ZnO + C → Zn + CO). Highly reactive metals (Na, Mg, Al) are extracted by electrolytic reduction of molten salts. In electrolytic refining of metal M: anode = impure metal M, cathode = thin strip of pure metal M, electrolyte = acidified aqueous solution of salt of metal M. Insoluble impurities settle at the bottom of the anode as anode mud (এন'ড বোকা). 5. Corrosion: Rusting of iron requires both oxygen and water. Prevention: painting, applying grease, galvanisation (coating with zinc), and alloying. For an iron frying pan, applying a zinc coating (galvanisation) or greasing during storage prevents rust. Food cans are coated with tin rather than zinc because zinc is more reactive than tin and can react with food acids. Copper forms a green layer of basic copper carbonate [CuCO₃·Cu(OH)₂] in moist air containing CO₂. Tartaric acid (tamarind) or citric acid (lemon) neutralises and dissolves this basic layer, cleaning the vessel. Aqua regia (ৰাজঅম্ল) is a 3:1 mixture of concentrated HCl and concentrated HNO₃ that dissolves noble metals like gold and platinum, causing loss of weight. Copper is used for hot water tanks because it does not react with water or steam, whereas steel (iron alloy) reacts with steam.\nPage 40 answers: liquid metal mercury; cut with knife sodium (also Li, K); best heat conductor silver; poor heat conductor lead (or mercury).\nPage 46 table: B is the most reactive; B displaces copper from copper(II) sulphate (brown deposit); order B > A > C > D.\nPage 55: heating metal oxides with metals, displacement happens for ZnO + Mg → MgO + Zn, CuO + Mg → MgO + Cu, CuO + Zn → ZnO + Cu. Metals that do not corrode easily: gold, platinum. An alloy is a homogeneous mixture of two or more metals, or a metal and a non-metal.\nExercise answers: Q1 (d); Q2 (c) galvanising with zinc (the usual textbook key; greasing and paint do not suit a pan used on heat); Q3 (a) calcium; Q4 (c). Q9 figure: sulphur powder is heated on a spoon over a burner and the gas is collected in an inverted test tube; the gas SO₂ has no effect on dry litmus and turns moist blue litmus red; S + O₂ → SO₂. Q15: aqua regia.",
      "sections": [
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 40)",
          "questions": [
            {
              "id": "sc10c3-s1-1",
              "no": 1,
              "label": "1.",
              "text": "ধাতু একোটাৰ উদাহৰণ দিয়া যি ধাতু",
              "parts": [
                "(i) সাধাৰণ উষ্ণতাত (room temperature) জুলীয়া।",
                "(ii) কটাৰিৰে সহজে কাটিব পাৰি।",
                "(iii) তাপৰ আটাইতকৈ সুপৰিবাহী।",
                "(iv) তাপৰ কম পৰিবাহী।"
              ]
            },
            {
              "id": "sc10c3-s1-2",
              "no": 2,
              "label": "2.",
              "text": "ধাতুৰ ঘাত সহনীয়তা আৰু নমনীয়তাৰ অৰ্থ বহলাই আলোচনা কৰা।"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 46)",
          "questions": [
            {
              "id": "sc10c3-s2-1",
              "no": 1,
              "label": "1.",
              "text": "ছ'ডিয়াম ধাতু কিয় কেৰাচিন তেলত ডুবাই ৰখা হয়?"
            },
            {
              "id": "sc10c3-s2-2",
              "no": 2,
              "label": "2.",
              "text": "তলৰ বিক্ৰিয়াবিলাকৰ ৰাসায়নিক সমীকৰণ লিখা—",
              "parts": [
                "(i) উত্তপ্ত জলীয় বাষ্পৰ লগত আইৰনৰ বিক্ৰিয়া।",
                "(ii) পানীৰ লগত কেলছিয়াম আৰু পটাছিয়ামৰ বিক্ৰিয়া।"
              ]
            },
            {
              "id": "sc10c3-s2-3",
              "no": 3,
              "label": "3.",
              "text": "A, B, C, D চাৰিটা ধাতু লৈ তলৰ দ্ৰৱণ বিলাকত এটা এটাকৈ দিয়া হৈছিল। ফলাফলবিলাক তলৰ তালিকাত লিপিবদ্ধ কৰা হৈছে। ওপৰৰ তালিকা ব্যৱহাৰ কৰি A B C D ধাতু সম্বন্ধে তলৰ প্ৰশ্নবিলাকৰ উত্তৰ দিয়া।",
              "parts": [
                "(i) আটাইতকৈ সক্ৰিয় ধাতু কোনটো?",
                "(ii) কপাৰ (II) ছালফেট লৱণত B ধাতু দিলে কি হ'ব?",
                "(iii) A, B, C, D ধাতুক সক্ৰিয়তাৰ নিম্নক্ৰমত সজোৱা।"
              ],
              "table": {
                "head": [
                  "ধাতু",
                  "আইৰন(II) ছালফেট",
                  "কপাৰ (II) ছালফেট",
                  "জিংক ছালফেট",
                  "ছিলভাৰ নাইট্ৰেট"
                ],
                "rows": [
                  [
                    "A",
                    "বিক্ৰিয়া নহয়",
                    "প্ৰতিস্থাপন",
                    "",
                    ""
                  ],
                  [
                    "B",
                    "প্ৰতিষ্ঠাপন",
                    "",
                    "বিক্ৰিয়া নহয়",
                    ""
                  ],
                  [
                    "C",
                    "বিক্ৰিয়া নহয়",
                    "বিক্ৰিয়া নহয়",
                    "বিক্ৰিয়া নহয়",
                    "প্ৰতিস্থাপন"
                  ],
                  [
                    "D",
                    "বিক্ৰিয়া নহয়",
                    "বিক্ৰিয়া নহয়",
                    "বিক্ৰিয়া নহয়",
                    "বিক্ৰিয়া নহয়"
                  ]
                ]
              }
            },
            {
              "id": "sc10c3-s2-4",
              "no": 4,
              "label": "4.",
              "text": "লঘু হাইড্ৰ'ক্ল'ৰিক এছিডত (HCl) এটা সক্ৰিয় ধাতু দিলে কি গেছ উৎপন্ন হয়? আইৰনে লঘু H₂SO₄ ৰ লগত কৰা বিক্ৰিয়াটোৰ সমীকৰণ লিখা।"
            },
            {
              "id": "sc10c3-s2-5",
              "no": 5,
              "label": "5.",
              "text": "আইৰন (II) ছালফেট দ্ৰৱণত জিংক ধাতু দিলে কি দেখিবা? সংঘটিত হোৱা বিক্ৰিয়াটো লিখা।"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 49)",
          "questions": [
            {
              "id": "sc10c3-s3-1",
              "no": 1,
              "label": "1.",
              "text": "",
              "parts": [
                "(i) ছডিয়াম, অক্সিজেন আৰু মেগনেছিয়ামৰ ইলেক্ট্ৰন বিন্দু গঠন (electron dot structure) লিখা।",
                "(ii) ইলেক্ট্ৰন স্থানান্তৰৰ জৰিয়তে Na₂O আৰু MgO ৰ গঠন লিখা।",
                "(iii) এই যৌগটোত থকা আয়নসমূহ কি কি?"
              ]
            },
            {
              "id": "sc10c3-s3-2",
              "no": 2,
              "label": "2.",
              "text": "আয়নীয় যৌগৰ গলনাংক কিয় বেছি?"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 53)",
          "questions": [
            {
              "id": "sc10c3-s4-1",
              "no": 1,
              "label": "1.",
              "text": "তলত দিয়াবোৰৰ সংজ্ঞা লিখা।",
              "parts": [
                "(i) মণিক (mineral)",
                "(ii) আকৰ (ore)",
                "(iii) খনিজ মল (gangue)"
              ]
            },
            {
              "id": "sc10c3-s4-2",
              "no": 2,
              "label": "2.",
              "text": "প্ৰকৃতিত মুক্ত অৱস্থাত পোৱা দুটা ধাতুৰ নাম লিখা।"
            },
            {
              "id": "sc10c3-s4-3",
              "no": 3,
              "label": "3.",
              "text": "অক্সাইডৰ পৰা ধাতু উৎপন্ন কৰিবলৈ কি ৰাসায়নিক পদ্ধতি প্ৰয়োগ কৰা হয়?"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 55)",
          "questions": [
            {
              "no": 1,
              "text": "যিংক, মেগনেছিয়াম আৰু কপাৰৰ ধাতৱ অক্সাইড তলত দিয়া ধাতুবোৰৰ লগত উত্তপ্ত কৰা হ'ল। কোনবিলাক ক্ষেত্ৰত প্ৰতিস্থাপন বিক্ৰিয়া ঘটিব?",
              "table": {
                "head": [
                  "ধাতু",
                  "যিংক",
                  "মেগনেছিয়াম",
                  "কপাৰ"
                ],
                "rows": [
                  [
                    "যিংক অক্সাইড",
                    "",
                    "",
                    ""
                  ],
                  [
                    "মেগনেছিয়াম অক্সাইড",
                    "",
                    "",
                    ""
                  ],
                  [
                    "কপাৰ অক্সাইড",
                    "",
                    "",
                    ""
                  ]
                ]
              },
              "id": "sc10c3-s5-1",
              "label": "1."
            },
            {
              "no": 2,
              "text": "কোনবোৰ ধাতু সহজে ক্ষয় নহয়?",
              "id": "sc10c3-s5-2",
              "label": "2."
            },
            {
              "no": 3,
              "text": "সংকৰ ধাতু কি?",
              "id": "sc10c3-s5-3",
              "label": "3."
            }
          ]
        },
        {
          "title": "অনুশীলনী",
          "questions": [
            {
              "id": "sc10c3-s6-1",
              "no": 1,
              "label": "1.",
              "text": "তলৰ কোনবোৰ ক্ষেত্ৰত প্ৰতিস্থাপন বিক্ৰিয়া ঘটিব?",
              "parts": [
                "(a) NaCl ৰ দ্ৰৱ আৰু কপাৰ ধাতু।",
                "(b) MgCl₂ ৰ দ্ৰৱ আৰু এলুমিনিয়াম ধাতু।",
                "(c) FeSO₄ ৰ দ্ৰৱ আৰু ছিলভাৰ ধাতু।",
                "(d) AgNO₃ ৰ দ্ৰৱ আৰু কপাৰ ধাতু।"
              ]
            },
            {
              "id": "sc10c3-s6-2",
              "no": 2,
              "label": "2.",
              "text": "লোৰ টাৱা (iron frying pan) এখন মামৰে ধৰাৰ পৰা বচাই ৰাখিবলৈ তলৰ কোনটো পদ্ধতি উপযুক্ত হব?",
              "parts": [
                "(a) গ্ৰীজ ব্যৱহাৰ কৰি",
                "(b) ৰং ব্যৱহাৰ কৰি",
                "(c) যিংকৰ প্ৰলেপ দি",
                "(d) ওপৰৰ সকলো"
              ]
            },
            {
              "id": "sc10c3-s6-3",
              "no": 3,
              "label": "3.",
              "text": "এটা মৌলই অক্সিজেনৰ লগত বিক্ৰিয়া কৰি উচ্চ গলনাংকৰ যৌগ উৎপন্ন কৰে। যৌগটো পানীত দ্ৰৱণীয়। সম্ভৱপৰ মৌলটো",
              "parts": [
                "(a) কেলছিয়াম",
                "(b) কাৰ্বন",
                "(c) ছিলিকন",
                "(d) আইৰন"
              ]
            },
            {
              "id": "sc10c3-s6-4",
              "no": 4,
              "label": "4.",
              "text": "খাদ্যবস্তু ভৰাই ৰখা পাত্ৰবোৰত টিনৰ প্ৰলেপ দিয়া হয়; যিংকৰ নহয়। কিয়নো—",
              "parts": [
                "(a) টিনতকৈ যিংক দামী।",
                "(b) যিংকৰ গলনাংক টিনতকৈ বেছি।",
                "(c) যিংক টিনতকৈ অধিক সক্ৰিয়।",
                "(d) যিংক টিনতকৈ কম সক্ৰিয়।"
              ]
            },
            {
              "id": "sc10c3-s6-5",
              "no": 5,
              "label": "5.",
              "text": "তোমাক এটা হাতুৰী, এটা বেটাৰী, অলপ তাঁৰ আৰু এটা ছুইচ দিয়া হ'ল।",
              "parts": [
                "(a) এই বস্তুবোৰ ব্যৱহাৰ কৰি ধাতু আৰু অধাতু কেনেকৈ চিনাক্ত কৰিবা?",
                "(b) ধাতু/অধাতুৰ চিনাক্তকৰণত এই পৰীক্ষাবোৰৰ উপযোগিতা মূল্যাংকন কৰা।"
              ]
            },
            {
              "id": "sc10c3-s6-6",
              "no": 6,
              "label": "6.",
              "text": "উভধৰ্মী অক্সাইড কাক বোলে? দুটা উভধৰ্মী অক্সাইডৰ উদাহৰণ দিয়া।"
            },
            {
              "id": "sc10c3-s6-7",
              "no": 7,
              "label": "7.",
              "text": "দুটাকৈ ধাতুৰ নাম লিখা যিয়ে লঘু এছিডৰ পৰা হাইড্ৰ'জেন অপসাৰণ কৰে আৰু যিয়ে নকৰে।"
            },
            {
              "id": "sc10c3-s6-8",
              "no": 8,
              "label": "8.",
              "text": "M ধাতুৰ বৈদ্যুতিক শোধনৰ বেলিকা এন'ড, কেথ'ড আৰু বিদ্যুৎবিশ্লেষ্য কি লব লাগিব?"
            },
            {
              "id": "sc10c3-s6-9",
              "no": 9,
              "label": "9.",
              "text": "প্ৰত্যুষে সৰু চামুচ এখনত ছালফাৰ গুড়ি লৈ উত্তাপিত কৰিলে। উদ্ভৱ হোৱা গেছটো তেওঁ কাষৰ চিত্ৰত দেখুৱা ধৰণে এটা পৰীক্ষানলী ওভোটাকৈ ধৰি সংগ্ৰহ কৰিলে।",
              "parts": [
                "(a) (i) শুষ্ক লিটমাচ কাগজৰ লগত (ii) সিক্ত লিটমাচ কাগজৰ লগত গেছটোৰ বিক্ৰিয়া কেনে হ'ব?",
                "(b) ইয়াত বিক্ৰিয়াটোৰ সন্তুলিত সমীকৰণ লিখা।"
              ]
            },
            {
              "id": "sc10c3-s6-10",
              "no": 10,
              "label": "10.",
              "text": "লোত মামৰ ধৰা ৰোধ কৰিবলৈ দুটা উপায় বৰ্ণনা কৰা।"
            },
            {
              "id": "sc10c3-s6-11",
              "no": 11,
              "label": "11.",
              "text": "অক্সিজেনৰ লগত বিক্ৰিয়া কৰি অধাতুবিলাকে কেনে অক্সাইড উৎপন্ন কৰে?"
            },
            {
              "id": "sc10c3-s6-12",
              "no": 12,
              "label": "12.",
              "text": "কাৰণ দৰ্শোৱা",
              "parts": [
                "(a) গহনা তৈয়াৰ কৰিবলৈ প্লেটিনাম, গ'ল্ড আৰু ছিলভাৰ ব্যৱহাৰ কৰা হয়।",
                "(b) ছ'ডিয়াম, পটাছিয়াম আৰু লিথিয়াম ধাতু তেলত ডুবাই ৰখা হয়।",
                "(c) এলুমিনিয়াম যথেষ্ট সক্ৰিয় ধাতু তথাপি ইয়াক ৰন্ধনত ব্যৱহাৰ কৰা বৰ্তন তৈয়াৰ কৰিবলৈ ব্যৱহাৰ কৰা হয়।",
                "(d) ধাতু নিষ্কাশনৰ সময়ত কাৰ্বনেট আৰু ছালফাইড আকৰক অক্সাইডলৈ ৰূপান্তৰ কৰা হয়।"
              ]
            },
            {
              "id": "sc10c3-s6-13",
              "no": 13,
              "label": "13.",
              "text": "চেকা লগা কপাৰৰ পাত্ৰ নেমু বা তেতেলী (tamarind) ৰসেৰে পৰিষ্কাৰ কৰা দেখিছানে? পাত্ৰবিলাক পৰিষ্কাৰ কৰিবলৈ টেঙাজাতীয় বস্তু কিয় ব্যৱহাৰ কৰে?"
            },
            {
              "id": "sc10c3-s6-14",
              "no": 14,
              "label": "14.",
              "text": "ৰাসায়নিক ধৰ্মৰ ভিত্তিত ধাতু আৰু অধাতুৰ পাৰ্থক্য লিখা?"
            },
            {
              "id": "sc10c3-s6-15",
              "no": 15,
              "label": "15.",
              "text": "এজন ভণ্ড মানুহ স্বৰ্ণকাৰৰ ভাও ধৰি ঘৰে ঘৰে ঘূৰি ফুৰিছিল। তেওঁ ম্লান পৰি যোৱা অলংকাৰৰ চিকমিকনি পুনৰ ঘূৰাই অনাৰ প্ৰতিশ্ৰুতি দি ফুৰিছিল। এগৰাকী মহিলাই কোনো সন্দেহ নকৰি হাতৰ খাৰুযোৰ খুলি তেওঁক দিছিল। মানুহজনে খাৰুযোৰ এটা বিশেষ দ্ৰাৱকত ডুবাই ধৰিছিল। খাৰুযোৰ নতুনৰ লেখিয়াকৈ উজ্জ্বল হৈ পৰিছিল; পিছে খাৰুযোৰৰ ওজন বহুখিনি কমি গৈছিল। মহিলাগৰাকী অপ্ৰস্তুত হৈ পৰিছিল আৰু অনৰ্থক বাকবিতণ্ডাৰ মূৰকত মানুহজন সেই ঠাইৰ পৰা পলাইছিল। মানুহজনে ব্যৱহাৰ কৰা দ্ৰাৱকটো কি আছিল অনুমান কৰি কব পাৰিবা নে?"
            },
            {
              "id": "sc10c3-s6-16",
              "no": 16,
              "label": "16.",
              "text": "গৰম পানীৰ জলাধাৰ (hot water tanks) তৈয়াৰ কৰিবলৈ কপাৰ ব্যৱহাৰ কৰা হয়। কিন্তু ষ্টিল (আইৰনৰ সংকৰ ধাতু) ব্যৱহাৰ কৰা নহয়। কিয়?"
            }
          ]
        }
      ]
    },
    {
      "no": 4,
      "title": "কাৰ্বন আৰু তাৰ যৌগ (Carbon and its Compounds)",
      "kind": "প্ৰশ্নাৱলী আৰু অনুশীলনী",
      "words": [
        [
          "সহযোজী বান্ধনি",
          "covalent bond"
        ],
        [
          "কেটিনেছন",
          "catenation"
        ],
        [
          "চতুৰ্যোজ্যতা",
          "tetravalency"
        ],
        [
          "হাইড্ৰ'কাৰ্বন",
          "hydrocarbon"
        ],
        [
          "সংপৃক্ত",
          "saturated"
        ],
        [
          "অসংপৃক্ত",
          "unsaturated"
        ],
        [
          "সমগনীয় শ্ৰেণী",
          "homologous series"
        ],
        [
          "সমযোগিতা",
          "isomerism"
        ],
        [
          "গঠন সমযোগী",
          "structural isomer"
        ],
        [
          "কাৰ্যকৰী মূলক",
          "functional group"
        ],
        [
          "কাৰ্বক্সিলিক এছিড",
          "carboxylic acid"
        ],
        [
          "এলডিহাইড",
          "aldehyde"
        ],
        [
          "কিট'ন",
          "ketone"
        ],
        [
          "এলক'হল",
          "alcohol"
        ],
        [
          "দহন",
          "combustion"
        ],
        [
          "জাৰণ",
          "oxidation"
        ],
        [
          "জাৰক দ্ৰব্য",
          "oxidising agent"
        ],
        [
          "যোগাত্মক বিক্ৰিয়া",
          "addition reaction"
        ],
        [
          "প্ৰতিস্থাপন বিক্ৰিয়া",
          "substitution reaction"
        ],
        [
          "হাইড্ৰ'জেনেচন",
          "hydrogenation"
        ],
        [
          "চাবোন",
          "soap"
        ],
        [
          "অপমাৰ্জক",
          "detergent"
        ],
        [
          "মিচেল",
          "micelle"
        ],
        [
          "কঠিন পানী",
          "hard water"
        ],
        [
          "গেদ",
          "scum"
        ]
      ],
      "context": "Chapter 4: Carbon and Its Compounds (কাৰ্বন আৰু তাৰ যৌগ).\n\n1. Bonding in Carbon - The Covalent Bond:\n- Carbon atomic number 6, electronic configuration (2, 4). Cannot gain 4 electrons (C⁴⁻ nucleus with 6 protons cannot hold 10 electrons) or lose 4 electrons (C⁴⁺ formation requires huge energy). Hence, carbon forms covalent bonds by sharing electrons.\n- Covalent molecules: H₂, O₂, N₂, CH₄, CO₂ (carbon shares two pairs of electrons with each oxygen atom: O=C=O), S₈ (eight sulfur atoms arranged in a ring/crown shape).\n- In CH₃Cl (chloromethane), carbon shares 3 single electrons with three H atoms and 1 electron with Cl, forming 4 covalent bonds. Covalent bonds have strong intramolecular bonds but weak intermolecular forces, leading to low melting and boiling points, and they do not conduct electricity because no free ions or electrons are formed.\n- Allotropes of carbon: Diamond (rigid 3D structure, hardest substance, non-conductor); Graphite (hexagonal layers bonded by weak van der Waals forces, slippery, good conductor due to one free delocalised electron per carbon atom); Fullerenes (e.g., C-60, soccer ball/geodesic dome structure identified by Buckminster Fuller).\n\n2. Versatile Nature of Carbon:\n- Two main reasons for the enormous number of carbon compounds: (i) Catenation (কেটিনেছন) - carbon's unique ability to form bonds with other carbon atoms in long straight chains, branched chains, or cyclic rings; (ii) Tetravalency (চতুৰ্যোজ্যতা) - carbon has four valence electrons, capable of bonding with 4 other monovalent atoms (H, halogens) or atoms like O, N, S.\n- Saturated hydrocarbons (alkanes): single C-C bonds (CₙH₂ₙ₊₂). Ethane (C₂H₆) has 7 single covalent bonds (one C-C bond and six C-H bonds).\n- Unsaturated hydrocarbons: double bonds (alkenes, CₙH₂ₙ) or triple bonds (alkynes, CₙH₂ₙ₋₂).\n- Structural isomers (গঠন সমযোগী): compounds having identical molecular formulas but different structures. Pentane (C₅H₁₂) has 3 structural isomers: n-pentane, isopentane (2-methylbutane), and neopentane (2,2-dimethylpropane). Cyclopentane formula is C₅H₁₀ (a 5-carbon ring, each carbon bonded to two H atoms).\n- Functional groups and naming: -OH (alcohol), -CHO (aldehyde), >C=O (ketone), -COOH (carboxylic acid), -Cl/-Br (haloalkanes). Examples: CH₃-CH₂-Br is bromoethane; H-CHO is methanal; CH₃-CH₂-CH₂-CH₂-C≡CH is hex-1-yne. Butanone (CH₃-CO-CH₂-CH₃) has ketone as its functional group.\n\n3. Homologous Series (সমগনীয় শ্ৰেণী):\n- A series of carbon compounds having the same functional group and similar chemical properties, in which each successive member differs from the previous one by a -CH₂- unit and 14 u molecular mass. Example: Alkanes (CH₄, C₂H₆, C₃H₈).\n\n4. Chemical Properties:\n- Combustion: Carbon and its compounds burn in oxygen releasing CO₂, H₂O, heat, and light. Saturated hydrocarbons undergo complete combustion with excess air, giving a clean blue flame. Incomplete combustion due to limited air supply or unsaturated compounds yields a yellow sooty flame that deposits black carbon soot on the bottom of cooking vessels. Carbon compounds are used as fuels because they burn with high calorific value, releasing large amounts of energy per unit mass without releasing undesirable ash in gas fuels.\n- Oxidation: Ethanol (CH₃CH₂OH) oxidises to ethanoic acid (CH₃COOH) by the addition of oxygen using oxidising agents like alkaline KMnO₄ (potassium permanganate) or acidified K₂Cr₂O₇ (potassium dichromate). An oxidising agent (জাৰক দ্ৰব্য) is a substance capable of donating oxygen to other substances.\n- Addition Reaction: Unsaturated hydrocarbons (e.g., C₃H₆, C₂H₂) add hydrogen in the presence of nickel (Ni) or palladium catalyst to form saturated hydrocarbons (hydrogenation). Saturated hydrocarbons (CH₄, C₂H₆, C₃H₈) do not undergo addition reactions. Industrial application: hydrogenation of liquid unsaturated vegetable oils into solid saturated fats (vanaspati ghee).\n- Ethyne (acetylene) burns with air with a sooty, low-temperature flame due to incomplete combustion. When burned with pure oxygen, it undergoes complete combustion, producing an extremely hot flame (about 3000°C) suitable for welding metals.\n- Substitution Reaction: Saturated alkanes react with chlorine in the presence of sunlight (e.g., CH₄ + Cl₂ → CH₃Cl + HCl).\n\n5. Distinguishing Tests:\n- Ethanol vs Ethanoic acid: (i) Physical: Ethanol is a pleasant-smelling liquid (boiling point 78°C); ethanoic acid has a pungent vinegar-like smell and freezes at 16.6°C (glacial acetic acid). (ii) Chemical: Ethanoic acid turns blue litmus red; ethanol does not. Ethanoic acid reacts with sodium hydrogen carbonate (NaHCO₃) or sodium carbonate to release CO₂ gas with brisk effervescence (turns lime water milky); ethanol does not.\n- Butter vs Cooking oil: Cooking oil is unsaturated and rapidly decolourises red-brown bromine water; butter is saturated fat and does not decolourise bromine water.\n\n6. Soaps and Detergents:\n- Soaps are sodium or potassium salts of long-chain fatty acids (carboxylic acids). A soap molecule consists of an ionic hydrophilic head (-COO⁻Na⁺) attracted to water and a long hydrocarbon hydrophobic tail attracted to oil and grease.\n- Cleansing action: In water, soap forms spherical clusters called micelles (মিচেল). The hydrophobic tails face inward dissolving oil/grease, while ionic heads face outwards in water. Mechanical agitation (rubbing, beating, washing machine spinning) is needed to physically pull the micelles containing trapped oily dirt away from fabric fibres into the water.\n- Micelles do not form in ethanol because the hydrophobic tail also dissolves readily in non-polar/organic solvents like ethanol.\n- Soap solution is basic/alkaline: it turns red litmus paper blue, but has no effect on blue litmus paper.\n- Hard water contains Ca²⁺ and Mg²⁺ salts. Soap reacts with these ions to form an insoluble curdy white precipitate called scum (গেদ), wasting soap.\n- Detergents are sodium salts of sulfonic acids or ammonium salts with chloride/bromide ions. They do not form insoluble scum with Ca²⁺ and Mg²⁺, cleaning effectively and foaming easily in both soft and hard water. Therefore, detergents cannot be used to determine whether water is hard or soft.\nAnswer key: MCQ 1 (b) 7 covalent bonds; 2 (c) ketone; 3 (b) the fuel is not burning completely. Addition reactions are shown by C₃H₆ and C₂H₂. Names: bromoethane; methanal; hex-1-yne. Pentane has 3 structural isomers. Cyclopentane is C₅H₁₀. Bromopentane has isomers: 1-bromopentane, 2-bromopentane, 3-bromopentane (and more with branched chains). Structures: ethanoic acid CH₃COOH; butanone CH₃COCH₂CH₃; hexanal CH₃CH₂CH₂CH₂CH₂CHO. Where an electron dot structure or drawing is asked, describe the shared electron pairs and lone pairs atom by atom.",
      "sections": [
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 61)",
          "questions": [
            {
              "id": "sc10c4-s1-1",
              "no": 1,
              "label": "1.",
              "text": "কাৰ্বন ডাই অক্সাইডৰ (CO₂) ৰ ইলেক্ট্ৰন বিন্দু গঠন কি হব?"
            },
            {
              "id": "sc10c4-s1-2",
              "no": 2,
              "label": "2.",
              "text": "আঠোটা ছালফাৰ পৰমাণুৰে গঠিত এটা ছালফাৰ অণুৰ ইলেক্ট্ৰন বিন্দু গঠন কি হব? (ইঙ্গিত—আঠটাকৈ ছালফাৰ পৰমাণু এটা বলয় আকৃতিত আছে।)"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 68-69)",
          "questions": [
            {
              "id": "sc10c4-s2-1",
              "no": 1,
              "label": "1.",
              "text": "পেণ্টেনৰ বাবে কেইটা গঠন সমযোগী আঁকিব পাৰিবা?"
            },
            {
              "id": "sc10c4-s2-2",
              "no": 2,
              "label": "2.",
              "text": "কাৰ্বনৰ কোন দুটা ধৰ্মৰ বাবে আমি আমাৰ চাৰিওফালে অজস্ৰ কাৰ্বন-যৌগ পাওঁ?"
            },
            {
              "id": "sc10c4-s2-3",
              "no": 3,
              "label": "3.",
              "text": "চাইক্ল'পেণ্টেনৰ সংকেত আৰু ইলেক্ট্ৰনীয় বিন্দু গঠন লিখা।"
            },
            {
              "id": "sc10c4-s2-4",
              "no": 4,
              "label": "4.",
              "text": "তলৰ যৌগবোৰৰ গঠন আঁকি দেখুওৱা— (*ব্ৰম'পেণ্টেনৰ সমযোগী সম্ভৱনে?)",
              "parts": [
                "(i) ইথান'য়িক এছিড",
                "(ii) ব্ৰ'ম'পেণ্টেন*",
                "(iii) বিউটান'ন",
                "(iv) হেক্সানেল"
              ]
            },
            {
              "id": "sc10c4-s2-5",
              "no": 5,
              "label": "5.",
              "text": "তলৰ যৌগবোৰৰ নাম লিখা—",
              "parts": [
                "(i) CH₃—CH₂—Br",
                "(ii) H—C(=O)—H",
                "(iii) CH₃—CH₂—CH₂—CH₂—C≡C—H"
              ]
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 71)",
          "questions": [
            {
              "id": "sc10c4-s3-1",
              "no": 1,
              "label": "1.",
              "text": "ইথানলক ইথানয়িক এছিডলৈ ৰূপান্তৰ কৰাটো কিয় এটা জাৰণ বিক্ৰিয়া?"
            },
            {
              "id": "sc10c4-s3-2",
              "no": 2,
              "label": "2.",
              "text": "লোহা জোৰা দিয়া সময়ত (welding) অক্সিজেন আৰু ইথাইনৰ দহন কৰা হয়। ইথাইনৰ লগত বায়ু কিয় ব্যৱহাৰ কৰা নহয়?"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 74)",
          "questions": [
            {
              "id": "sc10c4-s4-1",
              "no": 1,
              "label": "1.",
              "text": "পৰীক্ষাৰ সহায়ত এলক'হল আৰু কাৰ্বক্সিলিক এছিডৰ মাজৰ প্ৰভেদ কিদৰে দেখুৱাব পাৰি?"
            },
            {
              "id": "sc10c4-s4-2",
              "no": 2,
              "label": "2.",
              "text": "জাৰক দ্ৰব্য কি?"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 76)",
          "questions": [
            {
              "id": "sc10c4-s5-1",
              "no": 1,
              "label": "1.",
              "text": "অপমাৰ্জক ব্যৱহাৰ কৰি পানী কঠিন হয় নে নহয় ক'ব পাৰিবানে?"
            },
            {
              "id": "sc10c4-s5-2",
              "no": 2,
              "label": "2.",
              "text": "কাপোৰ ধুবলৈ মানুহে বিভিন্ন পদ্ধতি অৱলম্বন কৰে। সাধাৰণতে চাবোন ঘঁহি কাপোৰখন শিল এচলাত থুকুচে বা ভৰিৰে গছকে, ব্ৰাছ কৰে নাইবা কাপোৰ ধোৱা যন্ত্ৰত (washing machine) ভৰাই জোকাৰি দিয়ে। কাপোৰ পৰিষ্কাৰ কৰিবলৈ কিয় জোকাৰিব লাগে?"
            }
          ]
        },
        {
          "title": "অনুশীলনী",
          "questions": [
            {
              "id": "sc10c4-s6-1",
              "no": 1,
              "label": "1.",
              "text": "ইথেন (C₂H₆) অণু এটাত",
              "parts": [
                "(a) 6 টা সহযোজী বান্ধনি আছে।",
                "(b) 7 টা সহযোজী বান্ধনি আছে।",
                "(c) 8 টা সহযোজী বান্ধনি আছে।",
                "(d) 9 টা সহযোজী বান্ধনি আছে।"
              ]
            },
            {
              "id": "sc10c4-s6-2",
              "no": 2,
              "label": "2.",
              "text": "চাৰিটা কাৰ্বনৰ যৌগ বিউটান'নত থকা কাৰ্যকৰী মূলক হ'ল—",
              "parts": [
                "(a) কাৰ্বক্সিলিক এছিড",
                "(b) এলডিহাইড",
                "(c) কিট'ন",
                "(d) এলকহল"
              ]
            },
            {
              "id": "sc10c4-s6-3",
              "no": 3,
              "label": "3.",
              "text": "ৰন্ধনৰ সময়ত ব্যৱহৃত বৰ্তনৰ তলফালে (বাহিৰত) ক'লা পৰে কিয়নো—",
              "parts": [
                "(a) খাদ্য ভালদৰে নিসিজিল।",
                "(b) ইন্ধন সম্পূৰ্ণৰূপে দহন নহয়।",
                "(c) ইন্ধনটো সিক্ত।",
                "(d) ইন্ধনটো সম্পূৰ্ণকৈ দহন হয়।"
              ]
            },
            {
              "id": "sc10c4-s6-4",
              "no": 4,
              "label": "4.",
              "text": "CH₃Cl ৰ উদাহৰণ লৈ সহযোজী বান্ধনিৰ স্বৰূপ (nature) ব্যাখ্যা কৰা।"
            },
            {
              "id": "sc10c4-s6-5",
              "no": 5,
              "label": "5.",
              "text": "তলত দিয়াবিলাকৰ ইলেকট্ৰন বিন্দু গঠন লিখা—",
              "parts": [
                "(a) ইথানয়িক এছিড",
                "(b) H₂S",
                "(c) প্ৰ'পান'ন",
                "(d) F₂"
              ]
            },
            {
              "id": "sc10c4-s6-6",
              "no": 6,
              "label": "6.",
              "text": "সমগনীয় শ্ৰেণী কাক বোলে? উদাহৰণ দি বুজাই লিখা।"
            },
            {
              "id": "sc10c4-s6-7",
              "no": 7,
              "label": "7.",
              "text": "ভৌতিক আৰু ৰাসায়নিক ধৰ্মৰ ওপৰত ভিত্তি কৰি ইথানল আৰু ইথানয়িক এছিডৰ পাৰ্থক্য লিখা।"
            },
            {
              "id": "sc10c4-s6-8",
              "no": 8,
              "label": "8.",
              "text": "পানীত চাবোন দিলে কিয় ফেন উঠে? বেলেগ দ্ৰাৱক যেনে ইথানলত ফেন উঠিবনে?"
            },
            {
              "id": "sc10c4-s6-9",
              "no": 9,
              "label": "9.",
              "text": "প্ৰায় সকলো ক্ষেত্ৰতে কাৰ্বন আৰু ইয়াৰ যৌগ ইন্ধন হিচাপে ব্যৱহাৰ হয়। কিয়?"
            },
            {
              "id": "sc10c4-s6-10",
              "no": 10,
              "label": "10.",
              "text": "কঠিন পানীত চাবোন ব্যৱহাৰ কৰিলে গেদ (scum) কিদৰে সৃষ্টি হয় ব্যাখ্যা কৰা।"
            },
            {
              "id": "sc10c4-s6-11",
              "no": 11,
              "label": "11.",
              "text": "নীলা আৰু ৰঙা লিটমাছ কাগজেৰে চাবোন পৰীক্ষা কৰিলে কি দেখিবা?"
            },
            {
              "id": "sc10c4-s6-12",
              "no": 12,
              "label": "12.",
              "text": "হাইড্ৰ'জেনেচন মানে কি? ইয়াৰ ঔদ্যোগিক প্ৰয়োগ লিখা।"
            },
            {
              "id": "sc10c4-s6-13",
              "no": 13,
              "label": "13.",
              "text": "তলৰ কোনবিলাক হাইড্ৰ'কাৰ্বন যোগাত্মক বিক্ৰিয়া দেখুৱায়?\nC₂H₆, C₃H₈, C₃H₆, C₂H₂ আৰু CH₄"
            },
            {
              "id": "sc10c4-s6-14",
              "no": 14,
              "label": "14.",
              "text": "মাখন (butter) আৰু খোৱাতেলৰ (cooking oil) মাজত পাৰ্থক্য দেখুৱাব পৰা এটা পৰীক্ষা বৰ্ণনা কৰা।"
            },
            {
              "id": "sc10c4-s6-15",
              "no": 15,
              "label": "15.",
              "text": "চাবোনৰ মলি আঁতৰোৱাৰ প্ৰক্ৰিয়া (cleaning action) ব্যাখ্যা কৰা।"
            }
          ]
        }
      ]
    },
    {
      "no": 5,
      "title": "মৌলৰ পৰ্যাবৃত্ত শ্ৰেণীবিভাজন (Periodic Classification of Elements)",
      "kind": "প্ৰশ্নাৱলী আৰু অনুশীলনী",
      "words": [
        [
          "ট্ৰায়াড",
          "triad"
        ],
        [
          "অষ্টক সূত্ৰ",
          "law of octaves"
        ],
        [
          "পৰ্যাবৃত্ত তালিকা",
          "periodic table"
        ],
        [
          "পৰ্যায়",
          "period"
        ],
        [
          "বৰ্গ",
          "group"
        ],
        [
          "পাৰমাণৱিক ভৰ",
          "atomic mass"
        ],
        [
          "পাৰমাণৱিক সংখ্যা",
          "atomic number"
        ],
        [
          "যোজ্যতা",
          "valency"
        ],
        [
          "যোজক ইলেক্ট্ৰন",
          "valence electron"
        ],
        [
          "ধাতুধৰ্মী",
          "metallic character"
        ],
        [
          "অধাতু",
          "non-metal"
        ],
        [
          "বিদ্যুৎঋণাত্মক",
          "electronegative"
        ],
        [
          "সম্ভ্ৰান্ত গেছ",
          "noble gas"
        ],
        [
          "সমস্থানিক",
          "isotope"
        ],
        [
          "ইলেক্ট্ৰনীয় বিন্যাস",
          "electronic configuration"
        ],
        [
          "অক্সাইড",
          "oxide"
        ],
        [
          "হাইড্ৰাইড",
          "hydride"
        ],
        [
          "পাৰমাণৱিক ব্যাসাৰ্ধ",
          "atomic radius"
        ],
        [
          "নিষ্ক্ৰিয় গেছ",
          "inert gas"
        ],
        [
          "শ্ৰেণীবিভাজন",
          "classification"
        ],
        [
          "কেটায়ন",
          "cation"
        ],
        [
          "এনায়ন",
          "anion"
        ],
        [
          "গলনাংক",
          "melting point"
        ]
      ],
      "context": "Chapter 5: Periodic Classification of Elements (মৌলৰ পৰ্যাবৃত্ত শ্ৰেণীবিভাজন). Early Attempts at Classification: 1. Döbereiner's Triads (ড'বাৰেইনাৰৰ ট্ৰায়াড): In 1817, German chemist Johann Wolfgang Döbereiner arranged elements with similar chemical properties into groups of three called triads. When arranged in increasing order of atomic masses, the atomic mass of the middle element was roughly the arithmetic mean of the atomic masses of the other two elements. Example: Li (6.9), Na (23.0), K (39.0). Limitation: Döbereiner could identify only three triads from the elements known at that time, so this system was not broadly useful. 2. Newlands' Law of Octaves (নিউলেণ্ডছৰ অষ্টক সূত্ৰ): In 1866, John Newlands arranged elements in order of increasing atomic masses, starting from hydrogen (lowest atomic mass) to thorium (56th element). He found that every eighth element had properties similar to that of the first, analogous to musical octaves (Sa, Re, Ga, Ma, Pa, Dha, Ni). Limitations: It was applicable only up to calcium; after calcium, every eighth element did not possess similar properties. Newlands assumed only 56 elements existed and no more would be discovered. To fit elements into his table, he placed two elements in the same slot (e.g., Co and Ni) and put them in the same column as fluorine, chlorine, and bromine, which have entirely different properties, while iron (Fe), resembling Co and Ni, was kept far away. 3. Mendeleev's Periodic Table (মেণ্ডেলিভৰ পৰ্যাবৃত্ত তালিকা): Dmitri Ivanovich Mendeleev classified the 63 known elements based on atomic mass and chemical properties, focusing on compounds formed with hydrogen (hydrides) and oxygen (oxides). Mendeleev's Periodic Law states: 'The properties of elements are the periodic function of their atomic masses.' Merits: Mendeleev left gaps for undiscovered elements and predicted their properties accurately, such as Eka-boron (later scandium), Eka-aluminium (gallium), and Eka-silicon (germanium). Noble gases (helium, neon, argon) could be placed in a new group without disturbing the existing order when discovered. Limitations: Hydrogen could not be assigned a fixed position because it showed resemblance to both alkali metals and halogens. Isotopes of elements could not be given separate positions based on atomic mass. Atomic masses did not increase in a regular manner. 4. Modern Periodic Table (আধুনিক পৰ্যাবৃত্ত তালিকা): In 1913, Henry Moseley showed that atomic number (Z), representing the number of protons in an atom, is a more fundamental property than atomic mass. Modern Periodic Law: 'Properties of elements are a periodic function of their atomic number.' The modern table has 18 vertical columns called groups (বৰ্গ) and 7 horizontal rows called periods (পৰ্যায়). Trends in the Modern Periodic Table: Across a period (left to right): valence electrons increase from 1 to 8; valency increases from 1 to 4 and then decreases to 0; atomic radius decreases due to increased nuclear charge pulling electrons inward; metallic character decreases and non-metallic character increases; oxides change from basic to amphoteric and acidic; ability to lose electrons decreases. Down a group (top to bottom): number of valence electrons remains identical, hence chemical reactivity is similar; number of shells increases by one with each step; atomic size increases; metallic character increases as valence electrons are held less tightly and lost more easily.\nAnswer key. Page 81: yes, some Döbereiner triads appear in Newlands' columns, for example Li, Na, K and Be, Mg, Ca. Page 85: oxides K₂O, CO₂, Al₂O₃, SiO₂, BaO; gaps were also left for scandium (eka-boron) and germanium (eka-silicon). Page 90: elements reacting like magnesium are calcium and beryllium (two valence electrons, same group); one valence electron: Li, Na, K; two: Mg, Ca; filled outer shell: He, Ne, Ar; metals among the first ten elements: Li and Be; most metallic of Ga, Ge, As, Se, Be: Ga is the usual textbook key.\nExercise: Q1 (c); Q2 (b) Mg; Q3 (a) Ne (b) Mg (c) Si (d) B (e) C; Q4 boron group elements have 3 valence electrons and valency 3, fluorine group elements have 7 valence electrons and valency 1; Q5 atomic number 17, similar to F(9); Q6 A is a non-metal, C is less reactive than A, C is smaller than B, A forms an anion; Q7 N 2,5 and P 2,8,5, nitrogen is more electronegative because it is smaller; Q9 elements 12 (Mg) and 38 (Sr).",
      "sections": [
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 81)",
          "questions": [
            {
              "id": "sc10c5-s1-1",
              "no": 1,
              "label": "1.",
              "text": "নিউলেণ্ডছৰ অষ্টকৰ স্তম্ভবোৰত ড'বাৰেইনাৰৰ ট্ৰায়াড আছিলনে? তুলনা কৰা আৰু বিচাৰি উলিওৱা।"
            },
            {
              "id": "sc10c5-s1-2",
              "no": 2,
              "label": "2.",
              "text": "ড'বাৰেইনাৰৰ শ্ৰেণীবিভাজনৰ সীমাবদ্ধতাবোৰ কি কি আছিল?"
            },
            {
              "id": "sc10c5-s1-3",
              "no": 3,
              "label": "3.",
              "text": "নিউলেণ্ডছৰ অষ্টক সূত্ৰৰ সীমাবদ্ধতাবোৰ কি কি আছিল?"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 85)",
          "questions": [
            {
              "id": "sc10c5-s2-1",
              "no": 1,
              "label": "1.",
              "text": "মেণ্ডেলিভৰ পৰ্যাবৃত্ত তালিকাখন ব্যৱহাৰ কৰি তলত দিয়া মৌলকেইটাৰ অক্সাইডৰ সংকেত নিৰ্ণয় কৰা— K, C, Al, Si, Ba।"
            },
            {
              "id": "sc10c5-s2-2",
              "no": 2,
              "label": "2.",
              "text": "গেলিয়ামৰ উপৰিও আন কোনকেইটা মৌলৰ বাবে মৌলকেইটা আৱিষ্কাৰ হোৱাৰ পূৰ্বেই মেণ্ডেলিভে তেওঁৰ তালিকাত ঠাই ৰাখি থৈ গৈছিল? (যিকোনো দুটা)"
            },
            {
              "id": "sc10c5-s2-3",
              "no": 3,
              "label": "3.",
              "text": "মেণ্ডেলিভে তেওঁৰ পৰ্যাবৃত্ত তালিকাখন যুগুতাওঁতে মানি চলা নীতিবোৰ (criteria) কি কি আছিল?"
            },
            {
              "id": "sc10c5-s2-4",
              "no": 4,
              "label": "4.",
              "text": "সম্ভ্ৰান্ত গেছবোৰক এটা সুকীয়া বৰ্গত কিয় স্থান দিয়া হৈছে?"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 90)",
          "questions": [
            {
              "id": "sc10c5-s3-1",
              "no": 1,
              "label": "1.",
              "text": "আধুনিক পৰ্যাবৃত্ত তালিকাই মেণ্ডেলিভৰ পৰ্যাবৃত্ত তালিকাত থকা আঁসোৱাহবোৰ কি দৰে দূৰ কৰিছিল?"
            },
            {
              "id": "sc10c5-s3-2",
              "no": 2,
              "label": "2.",
              "text": "মেগনেছিয়ামৰ দৰে ৰাসায়নিক বিক্ৰিয়া দেখুৱাব বুলি ভবা দুটা মৌলৰ নাম লিখা। তোমাৰ এই বাচনিৰ ভিত্তি কি?"
            },
            {
              "id": "sc10c5-s3-3",
              "no": 3,
              "label": "3.",
              "text": "নাম লিখা",
              "parts": [
                "(a) বহিৰতম কক্ষত এটাকৈ ইলেক্ট্ৰন থকা তিনিটা মৌলৰ।",
                "(b) বহিৰতম কক্ষত দুটাকৈ ইলেক্ট্ৰন থকা দুটা মৌলৰ।",
                "(c) পৰিপূৰ্ণ বহিৰতম কক্ষ থকা তিনিটা মৌলৰ।"
              ]
            },
            {
              "id": "sc10c5-s3-4",
              "no": 4,
              "label": "4.",
              "text": "",
              "parts": [
                "(a) লিথিয়াম, ছডিয়াম, পটেছিয়াম—এই আটাইকেইটা ধাতু। ইহঁতে পানীৰে সৈতে বিক্ৰিয়া কৰি হাইড্ৰ'জেন গেছ মুক্ত কৰে। এই মৌলকেইটাৰ পৰমাণুৰ কিবা সাদৃশ্য আছেনে?",
                "(b) হিলিয়াম এটা নিষ্ক্ৰিয় গেছ আৰু নিয়নো এটা প্রায় নিষ্ক্ৰিয় গেছ। ইহঁতৰ পৰমাণুবোৰৰ মাজত কি মিল থকা দেখা যায়?"
              ]
            },
            {
              "id": "sc10c5-s3-5",
              "no": 5,
              "label": "5.",
              "text": "আধুনিক পৰ্যাবৃত্ত তালিকাত থকা প্ৰথম দহোটা মৌলৰ ভিতৰত কোনকেইটা ধাতু?"
            },
            {
              "id": "sc10c5-s3-6",
              "no": 6,
              "label": "6.",
              "text": "পৰ্যাবৃত্ত তালিকাত স্থান বিবেচনা কৰি তলৰ মৌলকেইটাৰ কোনটো আটাইতকৈ বেছি ধাতুধৰ্মী হ'ব বুলি অনুমান কৰিবা? Ga, Ge, As, Se, Be।"
            }
          ]
        },
        {
          "title": "অনুশীলনী",
          "questions": [
            {
              "id": "sc10c5-s4-1",
              "no": 1,
              "label": "1.",
              "text": "পৰ্যাবৃত্ত তালিকাৰ পৰ্যায়বোৰত বাওঁফালৰ পৰা সোঁফাললৈ যাওঁতে ঘটা পৰিৱৰ্তনৰ প্ৰকৃতিৰ ওপৰত আগবঢ়োৱা তলৰ উক্তি সমূহৰ কোনটো উক্তি শুদ্ধ নহয়?",
              "parts": [
                "(a) মৌলবোৰ কম ধাতুধৰ্মী হৈ পৰে।",
                "(b) যোজক ইলেক্ট্ৰনৰ সংখ্যা বাঢ়ে।",
                "(c) পৰমাণুবোৰে সিহঁতৰ যোজক ইলেক্ট্ৰন অধিক সহজে হেৰুৱায়।",
                "(d) অক্সাইডবোৰ বেছি আম্লিক হৈ পৰে।"
              ]
            },
            {
              "id": "sc10c5-s4-2",
              "no": 2,
              "label": "2.",
              "text": "মৌল X য়ে XCl₂ সংকেতৰ ক্ল'ৰাইড গঠন কৰে। ই উচ্চ গলনাংকযুক্ত এটা গোটা পদাৰ্থ। মৌল X তলৰ কোনটোৰে সৈতে একেটা বৰ্গতে থকাৰ সম্ভাৱনা সবাতোকৈ বেছি?",
              "parts": [
                "(a) Na",
                "(b) Mg",
                "(c) Al",
                "(d) Si"
              ]
            },
            {
              "id": "sc10c5-s4-3",
              "no": 3,
              "label": "3.",
              "text": "কোনটো মৌলৰ আছে",
              "parts": [
                "(a) ইলেক্ট্ৰনপূৰ্ণ দুটা কক্ষ?",
                "(b) 2, 8, 2 ইলেক্ট্ৰনীয় বিন্যাস?",
                "(c) যোজক কক্ষত চাৰিটা ইলেক্ট্ৰনৰে সৈতে মুঠ তিনিটা কক্ষ?",
                "(d) যোজক কক্ষত তিনিটা ইলেক্ট্ৰনৰে সৈতে মুঠ দুটা কক্ষ?",
                "(e) দ্বিতীয় কক্ষত প্ৰথম কক্ষৰ দুগুণ ইলেক্ট্ৰন?"
              ]
            },
            {
              "id": "sc10c5-s4-4",
              "no": 4,
              "label": "4.",
              "text": "",
              "parts": [
                "a. পৰ্যাবৃত্ত তালিকাত ব'ৰনৰ সৈতে একেটা স্তম্ভতে থকা মৌলবোৰৰ কি কি সাধাৰণ ধৰ্ম আছে?",
                "b. পৰ্যাবৃত্ত তালিকাত ফ্লুৰিনৰ সৈতে একেটা স্তম্ভতে থকা মৌলবোৰৰ কি কি সাধাৰণ ধৰ্ম আছে?"
              ]
            },
            {
              "id": "sc10c5-s4-5",
              "no": 5,
              "label": "5.",
              "text": "এটা পৰমাণুৰ ইলেক্ট্ৰনীয় বিন্যাস হ'ল 2, 8, 7",
              "parts": [
                "a. এই মৌলটোৰ পাৰমাণৱিক সংখ্যা কি?",
                "b. তলৰ মৌলবোৰৰ কোনটোৰে সৈতে ইয়াৰ ৰাসায়নিক সাদৃশ্য থাকিব? (বন্ধনীৰ ভিতৰত পাৰমাণৱিক সংখ্যাবোৰ দিয়া হৈছে) N (7) F (9) P (15) Ar (18)"
              ]
            },
            {
              "id": "sc10c5-s4-6",
              "no": 6,
              "label": "6.",
              "text": "পৰ্যাবৃত্ত তালিকাত তিনিটা মৌল A, B আৰু C ৰ স্থানসমূহ তলত দেখুওৱা হৈছে।",
              "parts": [
                "(a) মৌল A ধাতুনে অধাতু?",
                "(b) C মৌলটো A তকৈ বেছি সক্ৰিয়নে কম সক্ৰিয়?",
                "(c) C মৌলটো আকাৰত B তকৈ ডাঙৰনে সৰু?",
                "(d) মৌল A এ কেনে ধৰণৰ আয়ন, কেটায়ন বা এনায়ন গঠন কৰিব?"
              ],
              "table": {
                "head": [
                  "16 বৰ্গ",
                  "17 বৰ্গ"
                ],
                "rows": [
                  [
                    "-",
                    "-"
                  ],
                  [
                    "-",
                    "A"
                  ],
                  [
                    "-",
                    "-"
                  ],
                  [
                    "B",
                    "C"
                  ]
                ]
              }
            },
            {
              "id": "sc10c5-s4-7",
              "no": 7,
              "label": "7.",
              "text": "নাইট্ৰ'জেন (পাৰমাণৱিক সংখ্যা 7) আৰু ফছফৰাছ (পাৰমাণৱিক সংখ্যা 15) পৰ্যাবৃত্ত তালিকাৰ বৰ্গ 15 ত থাকে। এই মৌল দুটাৰ ইলেক্ট্ৰনীয় বিন্যাস লিখা। ইহঁতৰ কোনটো বেছি বিদ্যুৎঋণাত্মক হ'ব আৰু কিয়?"
            },
            {
              "id": "sc10c5-s4-8",
              "no": 8,
              "label": "8.",
              "text": "পৰমাণু এটাৰ ইলেক্ট্ৰনীয় বিন্যাস আধুনিক পৰ্যাবৃত্ত তালিকাত তাৰ স্থানৰ সৈতে কিদৰে জড়িত হৈ আছে?"
            },
            {
              "id": "sc10c5-s4-9",
              "no": 9,
              "label": "9.",
              "text": "আধুনিক পৰ্যাবৃত্ত তালিকাত কেলছিয়াম (পাৰমাণৱিক সংখ্যা 20) 12, 19, 21 আৰু 38 পাৰমাণৱিক সংখ্যা বিশিষ্ট মৌলকেইটাদ্বাৰা পৰিবেষ্টিত হৈ আছে। এইকেইটাৰ কাৰ কাৰ ভৌতিক আৰু ৰাসায়নিক ধৰ্মসমূহ কেলছিয়ামৰ সৈতে মিলে?"
            },
            {
              "id": "sc10c5-s4-10",
              "no": 10,
              "label": "10.",
              "text": "মেণ্ডেলিভৰ পৰ্যাবৃত্ত তালিকা আৰু আধুনিক পৰ্যাবৃত্ত তালিকাৰ মৌলৰ শ্ৰেণীবিভাজন (arrangement) ৰ তুলনা কৰা।"
            }
          ]
        }
      ]
    },
    {
      "no": 6,
      "title": "জীৱন প্ৰক্ৰিয়া (Life Processes)",
      "kind": "প্ৰশ্নাৱলী আৰু অনুশীলনী",
      "context": "Chapter 6: Life Processes (জীৱন প্ৰক্ৰিয়া). Write every answer in simple Assamese (Assamese script), exam-friendly: 1 mark = one line, 2 to 3 marks = 3 to 5 lines, 4 to 5 marks = short structured points. Use only the facts listed here.\nজীৱন প্ৰক্ৰিয়া কি: জীৱ নিদ্ৰিত থাকিলেও চলি থকা ৰক্ষণাবেক্ষণৰ কাৰ্যই জীৱন প্ৰক্ৰিয়া। কেৱল দৃশ্যমান চলনেৰে জীৱন সংজ্ঞায়িত নহয়, আণৱিক চলন অপৰিহাৰ্য। মূল প্ৰক্ৰিয়া: পৰিপুষ্টি, শ্বসন, পৰিবহন, বেচন।\nপৰিপুষ্টি: স্বপোষী: সালোক সংশ্লেষণ, 6CO2 + 12H2O -> C6H12O6 + 6O2 + 6H2O (পত্ৰহৰিৎ আৰু সূৰ্যৰ পোহৰত)। পত্ৰৰন্ধ্ৰ আৰু বক্ষীকোষে গেছ বিনিময় নিয়ন্ত্ৰণ কৰে; শ্বেতসাৰ আয়'ডিনেৰে পৰীক্ষা কৰা হয়। পৰপোষী: ভেঁকুৰে দেহৰ বাহিৰত, প্ৰাণীয়ে দেহৰ ভিতৰত, আৰু পৰজীৱীয়ে (আকাশী লতা, জোঁক, ফিতাপেলু) আনৰ পৰা খাদ্য লয়। এমিবাত কৃটপাদ আৰু খাদ্য বিক্তিকা; পেৰামেছিয়ামত চিলিয়াই খাদ্য নিয়ে।\nমানুহৰ পাচন: মুখ: লালটি এমাইলেজে শ্বেতসাৰক চেনিলৈ ভাঙে। পাকস্থলী: HCl, পেপছিন, শ্লেষ্মা। ক্ষুদ্ৰান্ত্ৰ: পিত্তৰসে চৰ্বি ইমালচিফাই কৰে, অগ্ন্যাশয়ৰ ট্ৰিপছিন আৰু লাইপেজ, আন্ত্ৰিক ৰসে পাচন সম্পূৰ্ণ কৰে; ভিলাইয়ে শোষণ কৰে। বৃহদান্ত্ৰই পানী শোষণ কৰে; মল পায়ুৰে ওলায়। দন্তক্ষয়: বেক্টেৰিয়াই চেনিৰ পৰা এছিড বনায়; খোৱাৰ পিছত দাঁত ব্ৰাছ কৰা উচিত।\nশ্বসন: গ্লুক'জ (6C) -> পাইৰুভেট (3C) চাইট'প্লাজমত। ইষ্টত অক্সিজেন অবিহনে: ইথানল + CO2 + শক্তি; পেশীত অক্সিজেন কম হ'লে: লেক্টিক এছিড (কাঁপনি); অক্সিজেনৰ উপস্থিতিত মাইট'কণ্ড্ৰিয়াত: CO2 + পানী + বহু শক্তি। ATP কোষৰ শক্তিৰ মুদ্ৰা। উদ্ভিদে পত্ৰৰন্ধ্ৰৰে, মাছে ফুলকাৰে আৰু মানুহে নাক, শ্বাসনলী, হাঁওফাঁও আৰু বায়ুকূপৰে শ্বসন কৰে। হিম'গ্লবিনে অক্সিজেন বহন কৰে; CO2 ৰক্তত দ্ৰবীভূত হৈ যায়; বায়ুকূপৰ মুঠ পৃষ্ঠ প্ৰায় 80 বৰ্গমিটাৰ।\nপৰিবহন: হৃদযন্ত্ৰ: চাৰিটা কোঠালি (দুটা অলিন্দ, দুটা নিলয়) আৰু কপাট; দ্বৈত সংবহন। ধমনী: থিয় আৰু স্থিতিস্থাপক বেৰ, হৃদযন্ত্ৰৰ পৰা বাহিৰলৈ; শিৰা: কপাট থাকে, হৃদযন্ত্ৰলৈ; কৈশিকা: এক কোষ পাতল বেৰ, বিনিময়। স্বাভাৱিক ৰক্তচাপ প্ৰায় 120/80 mm Hg; অণুচক্ৰিকাই ৰক্ত জমাট বান্ধে; লসিকাই চৰ্বি বহন কৰে আৰু অতিৰিক্ত তৰল ৰক্তলৈ ঘূৰাই নিয়ে। উদ্ভিদত জাইলেমে পানী আৰু খনিজ (মূল চাপ আৰু বাষ্পমোচন টান), ফ্ল'ৰেমে খাদ্য (ATPৰ শক্তিৰে, স্থানান্তৰণ) বহন কৰে।\nবেচন: মানুহৰ বেচন তন্ত্ৰ: বৃক্ক, মূত্ৰনলী, মূত্ৰথলী, মূত্ৰ নিষ্কাশন নলী। নেফ্ৰন ছেকনি একক: গ্ল'মেৰুলাছ, বাউমেন কেপচুল, নলিকা; প্ৰতিদিনে প্ৰায় 180 L ছেকনি, কিন্তু মাত্ৰ 1-2 L মূত্ৰ। বৃক্ক বিকল হ'লে কৃত্ৰিম বৃক্ক (ডায়েলাইছিছ) ব্যৱহাৰ হয়। উদ্ভিদে বাষ্পমোচন, ৰসধানী, সৰি পৰা পাত, ৰেজিন আৰু আঠা আৰু মাটিলৈ নিঃসৰণৰ দ্বাৰা বৰ্জ্য ত্যাগ কৰে।\nAnswer key, in-text questions: 6.1-1 বহুকোষী জীৱৰ সকলো কোষ পৰিবেশৰ প্ৰত্যক্ষ সংস্পৰ্শত নাথাকে আৰু দীঘল দূৰত্বত ব্যাপন অতি লেহেমীয়া। সেয়ে ব্যাপনে সকলো কোষলৈ পৰ্যাপ্ত অক্সিজেন যোগান ধৰিব নোৱাৰে; গতিকে বিশেষ শ্বাসাংগ আৰু পৰিবহন তন্ত্ৰৰ প্ৰয়োজন হয়। | 6.1-2 গতি বা চলন (চকুৰে দেখা আৰু আণৱিক চলন), বৃদ্ধি, শ্বাস-প্ৰশ্বাস আৰু পৰিপুষ্টি, শ্বসন, পৰিবহন, বেচন আদি জীৱন প্ৰক্ৰিয়াৰ ওপৰত। কেৱল দৃশ্যমান চলনেৰে নহয়, আণৱিক চলনো জীৱনৰ বাবে অপৰিহাৰ্য। | 6.1-3 শক্তি লাভৰ বাবে খাদ্য, দেহৰ বৃদ্ধি আৰু ক্ষয়পূৰণৰ বাবে কেঁচা সামগ্ৰী, প্ৰ'টিন আদি সংশ্লেষণৰ উপাদান আৰু শ্বসনৰ বাবে অক্সিজেন। | 6.1-4 পৰিপুষ্টি, শ্বসন, পৰিবহন আৰু বেচন। | 6.2-1 স্বপোষী জীৱই অজৈৱ পদাৰ্থ (CO2 আৰু পানী)ৰ পৰা সূৰ্যৰ পোহৰ আৰু পত্ৰহৰিতৰ সহায়ত নিজৰ খাদ্য প্ৰস্তুত কৰে, যেনে সেউজীয়া উদ্ভিদ। পৰপোষী জীৱই খাদ্যৰ বাবে প্ৰত্যক্ষ বা পৰোক্ষভাৱে স্বপোষী জীৱৰ ওপৰত নিৰ্ভৰ কৰে আৰু জটিল খাদ্যক উৎসেচকৰ সহায়ত ভাঙি লয়, যেনে প্ৰাণী আৰু ভেঁকুৰ। | 6.2-2 কাৰ্বন ডাই অক্সাইড বায়ুমণ্ডলৰ পৰা পত্ৰৰন্ধ্ৰৰ যোগেদি; পানী আৰু নাইট্ৰেজেন, ফছফৰাছ, আইৰন, মেগনেছিয়াম আদি খনিজ মাটিৰ পৰা শিপাৰ যোগেদি; শক্তি সূৰ্যৰ পোহৰৰ পৰা; আৰু পত্ৰহৰিৎ পাতৰ হৰিৎকণাত থাকে। | 6.2-3 হাইড্ৰ'ক্ল'ৰিক এছিডে পাকস্থলীৰ মাধ্যম আম্লিক কৰি পেপছিন উৎসেচকৰ ক্ৰিয়া সহজ কৰে আৰু খাদ্যৰ সৈতে অহা জীৱাণু মাৰে। শ্লেষ্মাই পাকস্থলীৰ বেৰক এছিডৰ পৰা বচায়। | 6.2-4 পাচক উৎসেচকে জটিল খাদ্য (কাৰ্বহাইড্ৰেট, প্ৰ'টিন, চৰ্বি)ক সৰল অণুলৈ ভাঙে, যাতে সেইবোৰ দেহে শোষণ কৰিব পাৰে। | 6.2-5 ক্ষুদ্ৰান্ত্ৰত যকৃতৰ পিত্তৰসে চৰ্বিক সৰু সৰু কণিকালৈ ভাঙে আৰু অগ্ন্যাশয়ৰ ট্ৰিপছিন (প্ৰ'টিনৰ বাবে) আৰু লাইপেজ (চৰ্বিৰ বাবে) আৰু আন্ত্ৰিক ৰসৰ উৎসেচকে প্ৰ'টিনক এমিন' এছিড, জটিল কাৰ্বহাইড্ৰেটক গ্লুক'জ আৰু চৰ্বিক ফেটি এছিড আৰু গ্লিচেৰলত ৰূপান্তৰিত কৰে। ক্ষুদ্ৰান্ত্ৰৰ ভিলাইয়ে শোষণ কৰে। | 6.3-1 বায়ুত অক্সিজেনৰ পৰিমাণ পানীত দ্ৰবীভূত অক্সিজেনতকৈ বহুত বেছি। সেয়ে স্থলচৰ প্ৰাণীয়ে খৰকৈ উশাহ ল'ব লগা নহয়, কম শক্তি খৰচ হয়; জলচৰ প্ৰাণীয়ে বেছি খৰকৈ উশাহ ল'ব লাগে। | 6.3-2 গ্লুক'জ প্ৰথমে কোষপ্ৰসত পাইৰুভেটত ভাঙে। তাৰ পিছত (i) অক্সিজেন অবিহনে (ইষ্টত) ইথানল + CO2 + শক্তি; (ii) পেশী কোষত অক্সিজেন কম হ'লে লেক্টিক এছিড + শক্তি; (iii) অক্সিজেনৰ উপস্থিতিত মাইট'কণ্ড্ৰিয়াত CO2 + পানী + বহু শক্তি। | 6.3-3 অক্সিজেন ৰঙা ৰক্ত কণিকাত থকা হিম'গ্লবিনে বহন কৰে। কাৰ্বন ডাই অক্সাইড পানীত অধিক দ্ৰৱণীয়, সেয়ে বেছিভাগ ৰক্তৰ প্লাজমাত দ্ৰবীভূত অৱস্থাত পৰিবাহিত হয়। | 6.3-4 হাওঁফাওঁত শ্বসননলী সৰু সৰু শাখাত বিভক্ত হৈ শেষত বেলুনসদৃশ বায়ুকূপত (alveoli) সমাপ্ত হয়। বায়ুকূপৰ বেৰ পাতল আৰু ৰক্ত কৈশিকাৰ জালিকাৰে আবৃত; সকলোবোৰ বায়ুকূপৰ মুঠ পৃষ্ঠক্ষেত্ৰ প্ৰায় 80 বৰ্গমিটাৰ, ফলত গেছ বিনিময় দক্ষ হয়। | 6.4-1 হৃদযন্ত্ৰ, ৰক্ত আৰু ৰক্তবাহ। হৃদযন্ত্ৰই ৰক্ত পম্প কৰে; ৰক্তই খাদ্য, অক্সিজেন, CO2 আৰু বেচন পদাৰ্থ বহন কৰে; ধমনীয়ে হৃদযন্ত্ৰৰ পৰা ৰক্ত দেহলৈ নিয়ে, শিৰাই হৃদযন্ত্ৰলৈ ৰক্ত আনে, কৈশিকাত পদাৰ্থ বিনিময় হয়। অণুচক্ৰিকাই ৰক্তক্ষৰণ বন্ধ কৰে আৰু লসিকাই চৰ্বি বহন কৰে আৰু অতিৰিক্ত তৰল ৰক্তলৈ ঘূৰাই আনে। | 6.4-2 পক্ষী আৰু স্তন্যপায়ীয়ে দেহৰ উষ্ণতা নিয়ন্ত্ৰণ কৰিবলৈ বেছি শক্তি লাগে। দুই প্ৰকাৰৰ ৰক্ত মিহলি নহ'লে দেহলৈ অক্সিজেনৰ যোগান অতি দক্ষ হয়। | 6.4-3 সংবহনী কলা: জাইলেম (পানী আৰু খনিজ লৱণ পৰিবহন) আৰু ফ্ল'ৰেম (খাদ্য পৰিবহন)। | 6.4-4 শিপাৰ কোষে আয়ন শোষণ কৰাত পানী শিপাৰ জাইলেমত সোমাই ওপৰলৈ ঠেলি দিয়ে (মূল চাপ)। দিনত মুখ্যকৈ পাতৰ পত্ৰৰন্ধ্ৰৰ পৰা হোৱা বাষ্পমোচনে (transpiration) চোষণ সৃষ্টি কৰি জাইলেমৰ যোগেদি পানী আৰু খনিজ লৱণ পাতলৈ টানি আনে। | 6.4-5 ফ্ল'ৰেমৰ যোগেদি স্থানান্তৰণ (translocation) হয়। চুক্ৰ'জ আদি পদাৰ্থ ATPৰ শক্তিৰে ফ্ল'ৰেমলৈ যায়, ফলত অসমোটিক চাপ বাঢ়ি পানী সোমায়; চাপে খাদ্যক কম চাপৰ অংশলৈ ঠেলি নিয়ে। ই চালনী নলিকা আৰু সংগী কোষৰ সহায়ত ওপৰ আৰু তল দুয়ো দিশত হয়। | 6.5-1 নেফ্ৰনত ৰক্ত কৈশিকাৰ গুচ্ছ (গ্ল'মেৰুলাছ) আৰু ইয়াক আবৰি থকা পেয়ালা সদৃশ বাউমেন কেপচুল, দীঘল নেফ্ৰনৰ নলিকা আৰু সংগ্ৰাহী নলিকা থাকে। বাউমেন কেপচুলত ৰক্ত ছেকি লোৱা হয়, নলিকাত গ্লুক'জ, এমিন' এছিড, লৱণ আৰু পানীৰ বেছিভাগ পুনৰ শোষণ হয় আৰু ইউৰিয়া আদি বৰ্জ্য পদাৰ্থ মূত্ৰ হিচাপে নিৰ্গত হয়। | 6.5-2 বাষ্পমোচনৰ দ্বাৰা অতিৰিক্ত পানী; কোষ ৰসধানীত বৰ্জ্য সঞ্চয়; সৰি পৰা পাতত বৰ্জ্য সঞ্চয়; পুৰণি জাইলেমত ৰেজিন আৰু আঠা হিচাপে সঞ্চয়; আৰু মাটিলৈ নিঃসৰণ। | 6.5-3 নলিকাত পুনঃশোষণ হোৱা পানীৰ পৰিমাণ দেহত থকা অতিৰিক্ত পানী আৰু ত্যাগ কৰিবলগীয়া দ্ৰবীভূত বৰ্জ্য পদাৰ্থৰ পৰিমাণৰ ওপৰত নিৰ্ভৰ কৰে। সেইদৰে মূত্ৰৰ পৰিমাণ নিয়ন্ত্ৰিত হয়।\nAnswer key, exercise: MCQ 1 বেচন; MCQ 2 পানীৰ পৰিবহন; MCQ 3 ওপৰৰ আটাইকেইটা; MCQ 4 মাইট'কণ্ড্ৰিয়াত. Q5 চৰ্বি পাচন ক্ষুদ্ৰান্ত্ৰত হয়। যকৃতৰ পিত্ত ৰসে চৰ্বিৰ ডাঙৰ কণিকাক সৰু সৰু কণিকালৈ ভাঙে (ইমালচিফিকেচন)। তাৰ পিছত অগ্ন্যাশয়ৰ লাইপেজ উৎসেচকে ইয়াক পাচন কৰে আৰু আন্ত্ৰিক ৰসে শেষত চৰ্বিক ফেটি এছিড আৰু গ্লিচেৰলত ৰূপান্তৰিত কৰে। | Q6 লালটিয়ে খাদ্য তিয়াই নৰম কৰে যাতে সহজে গ্ৰাসনলীলৈ যাব পাৰে, আৰু ইয়াত থকা লালটি এমাইলেজ উৎসেচকে শ্বেতসাৰক সৰল চেনিলৈ ভাঙি দিয়ে। | Q7 কাৰ্বন ডাই অক্সাইড, পানী, সূৰ্যৰ পোহৰ আৰু পত্ৰহৰিৎ। ইয়াৰ ফলত কাৰ্বহাইড্ৰেট (গ্লুক'জ, শ্বেতসাৰ হিচাপে সঞ্চিত) আৰু উপজাত হিচাপে অক্সিজেন আৰু পানী পোৱা যায়। | Q8 সবাত শ্বসনত অক্সিজেন লাগে, মাইট'কণ্ড্ৰিয়াত ঘটে, পাইৰুভেট সম্পূৰ্ণকৈ CO2 আৰু পানীলৈ ভাঙে আৰু বহুত বেছি শক্তি উৎপন্ন হয়। অবাত শ্বসনত অক্সিজেন নালাগে, চাইট'প্লাজমত ঘটে, আংশিক ভাঙনত ইথানল + CO2 (বা লেক্টিক এছিড) পোৱা যায় আৰু শক্তি কম। সবাত শ্বসন: মানুহ, গৰু আদি বেছিভাগ প্ৰাণী। অবাত শ্বসন: ইষ্ট আৰু কিছুমান বেক্টেৰিয়া। | Q9 বায়ুকোষ বেলুনসদৃশ, বেৰ অতি পাতল আৰু ৰক্ত কৈশিকাৰ জালিকাৰে আবৃত। বিস্তৃত মুঠ পৃষ্ঠক্ষেত্ৰ (প্ৰায় 80 বৰ্গমিটাৰ) থকাৰ বাবে অক্সিজেন আৰু কাৰ্বন ডাই অক্সাইডৰ বিনিময় দ্ৰুত হয়। | Q10 কোষত সবাত শ্বসন কমি শক্তি কম উৎপন্ন হয়। ফলত দুৰ্বলতা আৰু ভাগৰ অনুভৱ হয়, পেশীত লেক্টিক এছিড জমি কাঁপনি ধৰে। হিম'গ্লবিন কম হ'লে অক্সিজেন বহন কম হয় আৰু ৰক্তাল্পতা হ'ব পাৰে। | Q11 এটা সম্পূৰ্ণ চক্ৰত ৰক্ত হৃদযন্ত্ৰৰ মাজেদি দুবাৰ যায়। দেহৰ পৰা অশুদ্ধ ৰক্ত সোঁফালৰ কোঠালিলৈ আহি ফুসফুছলৈ যায়; ফুসফুছৰ পৰা শুদ্ধ ৰক্ত বাঁওফালৰ কোঠালিলৈ আহি দেহলৈ পম্প হয়। শুদ্ধ আৰু অশুদ্ধ ৰক্ত পৃথক ৰখা আৰু বেছি শক্তিৰ প্ৰয়োজন থকা মানুহৰ দেহলৈ দক্ষতাৰে অক্সিজেন যোগান ধৰাৰ বাবে ইয়াৰ প্ৰয়োজন। | Q12 জাইলেমে শিপাৰ পৰা পানী আৰু খনিজ লৱণ ওপৰলৈ কঢ়িয়ায়; ইয়াৰ কোষ মূলতঃ মৃত (ট্ৰেকীদ, নলিকা) আৰু ভৌতিক বল (মূল চাপ, বাষ্পমোচন টান)ৰে কাম কৰে। ফ্ল'ৰেমে পাতত তৈয়াৰ হোৱা খাদ্য (চুক্ৰ'জ, এমিন' এছিড) আন অংশলৈ ওপৰ-তল দুয়ো দিশত কঢ়িয়ায়; ইয়াৰ চালনী নলিকা আৰু সংগী কোষ জীৱিত আৰু ATPৰ শক্তি ব্যৱহাৰ হয়। | Q13 দুয়োটাৰে বেৰ পাতল, ৰক্ত কৈশিকাৰে আবৃত আৰু বিস্তৃত পৃষ্ঠ আছে। বায়ুকোষ বেলুনসদৃশ থলী, য'ত ব্যাপনৰ দ্বাৰা ৰক্তলৈ অক্সিজেন যায় আৰু CO2 বাহিৰ হয়। নেফ্ৰন গ্ল'মেৰুলাছ, বাউমেন কেপচুল আৰু দীঘল নলিকাৰে গঠিত, য'ত ৰক্ত ছেকি, প্ৰয়োজনীয় পদাৰ্থ পুনঃশোষণ কৰি ইউৰিয়া আৰু অতিৰিক্ত পানী মূত্ৰ হিচাপে নিৰ্গত কৰে।",
      "sections": [
        {
          "title": "প্ৰশ্নাৱলী (অনুচ্ছেদ 6.1)",
          "questions": [
            {
              "id": "sc10c6-s1-1",
              "no": 1,
              "label": "1.",
              "text": "মানুহৰ দৰে বহুকোষী জীৱৰ বাবে লাগতিয়াল অক্সিজেন কেৱল ব্যাপন প্ৰক্ৰিয়াৰে আহৰণ কৰি লোৱাটো কিয় পৰ্যাপ্ত নহয়?"
            },
            {
              "id": "sc10c6-s1-2",
              "no": 2,
              "label": "2.",
              "text": "কিহৰ ওপৰত ভিত্তি কৰি কোনো এটা জীৱ জীৱিত নে মৃত তাক ঠাৱৰ কৰিম?"
            },
            {
              "id": "sc10c6-s1-3",
              "no": 3,
              "label": "3.",
              "text": "জীৱৰ বাবে প্ৰয়োজনীয় কোনবিলাক কেঁচা সামগ্ৰী সিহঁতে বাহিৰৰ পৰিবেশৰ পৰা আহৰণ কৰি লয়?"
            },
            {
              "id": "sc10c6-s1-4",
              "no": 4,
              "label": "4.",
              "text": "জীৱৰ জীৱন বৰ্তি থাকিবলৈ তুমি কোনবিলাক প্ৰক্ৰিয়াক অতি প্ৰয়োজনীয় বুলি গণ্য কৰিবা?"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (অনুচ্ছেদ 6.2)",
          "questions": [
            {
              "id": "sc10c6-s2-1",
              "no": 1,
              "label": "1.",
              "text": "স্বপোষিত পুষ্টি আৰু পৰপোষিত পুষ্টিৰ মাজৰ পাৰ্থক্য কি কি?"
            },
            {
              "id": "sc10c6-s2-2",
              "no": 2,
              "label": "2.",
              "text": "সালোক সংশ্লেষণত প্ৰয়োজনীয় প্ৰতিটো উপাদান উদ্ভিদে ক'ৰ পৰা পায়?"
            },
            {
              "id": "sc10c6-s2-3",
              "no": 3,
              "label": "3.",
              "text": "আমাৰ পাকস্থলীত এছিডৰ ভূমিকা কি?"
            },
            {
              "id": "sc10c6-s2-4",
              "no": 4,
              "label": "4.",
              "text": "পাচক উৎসেচকৰ কাম কি?"
            },
            {
              "id": "sc10c6-s2-5",
              "no": 5,
              "label": "5.",
              "text": "শোষণ হ'ব পৰাকৈ ক্ষুদ্ৰান্ত্ৰত খাদ্য কেনেকৈ পাচন হয়?"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (অনুচ্ছেদ 6.3)",
          "questions": [
            {
              "id": "sc10c6-s3-1",
              "no": 1,
              "label": "1.",
              "text": "শ্বাস-প্ৰশ্বাসত অক্সিজেন আহৰণ কৰিবৰ বাবে স্থলচৰ জীৱক জলচৰ জীৱসমূহতকৈ সুবিধা কি?"
            },
            {
              "id": "sc10c6-s3-2",
              "no": 2,
              "label": "2.",
              "text": "কি কি প্ৰথাৰে বিভিন্ন জীৱদেহত গ্লুক'জ জাৰিত হৈ শক্তি উৎপন্ন হয়?"
            },
            {
              "id": "sc10c6-s3-3",
              "no": 3,
              "label": "3.",
              "text": "মানুহৰ দেহত অক্সিজেন আৰু কাৰ্বন ডাই অক্সাইড কেনেকৈ পৰিবহন হয়?"
            },
            {
              "id": "sc10c6-s3-4",
              "no": 4,
              "label": "4.",
              "text": "প্ৰচুৰ গেছ বিনিময়ৰ কাৰণে মানুহৰ হাওঁফাওঁ কিদৰে গঠিত হৈছে?"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (অনুচ্ছেদ 6.4)",
          "questions": [
            {
              "id": "sc10c6-s4-1",
              "no": 1,
              "label": "1.",
              "text": "মানুহৰ পৰিবহন তন্ত্ৰৰ মুখ্য ভাগ কেইটা কি কি? ইয়াৰ কাৰ্যসমূহ কি কি?"
            },
            {
              "id": "sc10c6-s4-2",
              "no": 2,
              "label": "2.",
              "text": "পক্ষী আৰু স্তন্যপায়ী প্ৰাণীৰ বিশুদ্ধ আৰু অশুদ্ধ ৰক্ত কিয় পৃথক কৰি ৰখাৰ প্ৰয়োজন?"
            },
            {
              "id": "sc10c6-s4-3",
              "no": 3,
              "label": "3.",
              "text": "উচ্চমাপৰ উদ্ভিদৰ পৰিবহন তন্ত্ৰৰ অংগসমূহ কি কি?"
            },
            {
              "id": "sc10c6-s4-4",
              "no": 4,
              "label": "4.",
              "text": "উদ্ভিদৰ দেহত পানী আৰু খনিজ লৱণ কেনেদৰে পৰিবহন হয়?"
            },
            {
              "id": "sc10c6-s4-5",
              "no": 5,
              "label": "5.",
              "text": "উদ্ভিদৰ দেহত খাদ্যৰ কেনেদৰে সংবহন ঘটে?"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (অনুচ্ছেদ 6.5)",
          "questions": [
            {
              "id": "sc10c6-s5-1",
              "no": 1,
              "label": "1.",
              "text": "নেফ্ৰনৰ গঠন আৰু কাৰ্য বৰ্ণনা কৰা।"
            },
            {
              "id": "sc10c6-s5-2",
              "no": 2,
              "label": "2.",
              "text": "উদ্ভিদে কি কি উপায়ে বৰ্জিত পদাৰ্থ ত্যাগ কৰে?"
            },
            {
              "id": "sc10c6-s5-3",
              "no": 3,
              "label": "3.",
              "text": "কেনেকৈ মূত্ৰ উৎপন্ন পৰিমান নিয়ন্ত্ৰণ কৰিব পাৰি?"
            }
          ]
        },
        {
          "title": "অনুশীলনী",
          "questions": [
            {
              "id": "sc10c6-s6-1",
              "no": 1,
              "label": "1.",
              "text": "মানুহৰ বৃক্ক দুটা কোনটো তন্ত্ৰৰ অংশ?",
              "parts": [
                "(a) পৰিপুষ্টি",
                "(b) শ্বসন",
                "(c) বেচন",
                "(d) পৰিবহন"
              ]
            },
            {
              "id": "sc10c6-s6-2",
              "no": 2,
              "label": "2.",
              "text": "উদ্ভিদৰ দেহত জাইলেমৰ কাম হ'ল —",
              "parts": [
                "(a) পানীৰ পৰিবহন",
                "(b) খাদ্যৰ পৰিবহন",
                "(c) এমিন' এছিডৰ পৰিবহন",
                "(d) অক্সিজেনৰ পৰিবহন"
              ]
            },
            {
              "id": "sc10c6-s6-3",
              "no": 3,
              "label": "3.",
              "text": "স্বপোষীয় পৰিপুষ্টিত প্ৰয়োজন হয় —",
              "parts": [
                "(a) কাৰ্বন ডাই অক্সাইড আৰু পানী",
                "(b) পত্ৰহৰিৎ",
                "(c) সূৰ্যৰ পোহৰ",
                "(d) ওপৰৰ আটাইকেইটা"
              ]
            },
            {
              "id": "sc10c6-s6-4",
              "no": 4,
              "label": "4.",
              "text": "পাইৰুভেট অণু ভাঙি কাৰ্বন ডাই অক্সাইড, পানী আৰু শক্তি উৎপন্ন হোৱা বিক্ৰিয়াটো সম্পাদিত হয় —",
              "parts": [
                "(a) চাইট'প্লাজমত",
                "(b) মাইট'কণ্ড্ৰিয়াত",
                "(c) ক্ল'ৰ'প্লাষ্টত",
                "(d) কোষকেন্দ্ৰত"
              ]
            },
            {
              "id": "sc10c6-s6-5",
              "no": 5,
              "label": "5.",
              "text": "আমাৰ দেহত চৰ্বি কেনেকৈ পাচন হয়? এই প্ৰক্ৰিয়া ক'ত ঘটে? (স্কেনত এই প্ৰশ্নৰ পৃষ্ঠা অস্পষ্ট; ইংৰাজী সংস্কৰণৰ প্ৰশ্ন অনুসৰি)"
            },
            {
              "id": "sc10c6-s6-6",
              "no": 6,
              "label": "6.",
              "text": "পাচনত লালটিৰ ভূমিকা কি?"
            },
            {
              "id": "sc10c6-s6-7",
              "no": 7,
              "label": "7.",
              "text": "স্বপোষীয় পুষ্টিৰ কাৰণে কি কি কাৰকৰ প্ৰয়োজন? ইয়াৰ উপজাত পদাৰ্থবোৰ কি কি?"
            },
            {
              "id": "sc10c6-s6-8",
              "no": 8,
              "label": "8.",
              "text": "সবাত আৰু অবাত শ্বসনৰ মাজত পাৰ্থক্য কি কি? সবাত আৰু অবাত শ্বসন সম্পাদন কৰা প্ৰাণীৰ নাম লিখা।"
            },
            {
              "id": "sc10c6-s6-9",
              "no": 9,
              "label": "9.",
              "text": "প্ৰচুৰ গেছ বিনিময় কৰিবৰ বাবে বায়ুকোষবিলাক কেনেকৈ গঠিত হৈছে?"
            },
            {
              "id": "sc10c6-s6-10",
              "no": 10,
              "label": "10.",
              "text": "আমাৰ দেহত অক্সিজেনৰ পৰিমাণ কমি গ'লে কি হ'ব?"
            },
            {
              "id": "sc10c6-s6-11",
              "no": 11,
              "label": "11.",
              "text": "মানুহৰ দেহত থকা দ্বৈত ৰক্ত সংবহন তন্ত্ৰটো বৰ্ণনা কৰা। ইয়াৰ প্ৰয়োজন কি?"
            },
            {
              "id": "sc10c6-s6-12",
              "no": 12,
              "label": "12.",
              "text": "জাইলেম আৰু ফ্ল'ৰেম দ্ৰব্যৰ পৰিবহনৰ পাৰ্থক্যবোৰ কি কি?"
            },
            {
              "id": "sc10c6-s6-13",
              "no": 13,
              "label": "13.",
              "text": "হাঁওফাঁওৰ বায়ুকোষ আৰু বৃক্কৰ নেফ্ৰনৰ গঠন আৰু কাৰ্যৰ মাজত তুলনা কৰা।"
            }
          ]
        }
      ]
    },
    {
      "no": 7,
      "title": "নিয়ন্ত্ৰণ আৰু সমন্বয় (Control and Coordination)",
      "kind": "প্ৰশ্নাৱলী আৰু অনুশীলনী",
      "context": "Chapter 7: Control and Coordination (নিয়ন্ত্ৰণ আৰু সমন্বয়). Write every answer in simple Assamese (Assamese script), exam-friendly: 1 mark = one line, 2 to 3 marks = 3 to 5 lines, 4 to 5 marks = short structured points. Use only the facts listed here.\nস্নায়ুতন্ত্ৰ: নিউৰণ: ডেণ্ড্ৰাইট, কোষদেহ, এক্সন, স্নায়ু প্ৰান্ত; প্ৰেৰণা নিউৰণত বৈদ্যুতিক আৰু চাইনেপ্ছত ৰাসায়নিক। প্ৰতীপ ধনু: গ্ৰাহক, সংজ্ঞাবাহী নিউৰণ, স্নায়ুৰজ্জু (অন্তৰ্বৰ্তী নিউৰণ), আজ্ঞাবাহী নিউৰণ, কাৰ্যকৰী পেশী। মগজু: প্ৰমস্তিষ্ক (চিন্তা, ইন্দ্ৰিয়, ভোক), মধ্য মস্তিষ্ক, পশ্চাৎ মস্তিষ্ক (মেডুলা, চেৰিবেলাম, পনচ)। মগজু আৰু স্নায়ুৰজ্জু মিলি কেন্দ্ৰীয় স্নায়ুতন্ত্ৰ; কৰোটিয়ে মগজু আৰু মেৰুদণ্ডই স্নায়ুৰজ্জু সুৰক্ষিত কৰে।\nউদ্ভিদৰ সমন্বয়: নিলাজী বনৰ পাতৰ চলন কোষৰ পানীৰ পৰিৱৰ্তনৰ বাবে, বৃদ্ধি জড়িত নহয়। বৃদ্ধিৰ ফলত হোৱা চলন (অনুবৰ্তন): আলোকানুবৰ্তন, ভূ-অনুবৰ্তন, জলানুবৰ্তন, ৰসায়নানুবৰ্তন। হৰ্মোন: অক্সিন, জিব্ৰেলিন, চাইট'কাইনিন, এবছিছিক এছিড।\nপ্ৰাণী হৰ্মোন: এড্ৰিনেলিন: যুঁজ বা পলায়ন; থাইৰক্সিন (আয়ডিন লাগে): বিপাক; ইনচুলিন: তেজৰ চিনি; বৃদ্ধি হৰ্মোন: বৃদ্ধি (অভাৱত বাউনা); টেষ্ট'ষ্টেৰন আৰু ইষ্ট্ৰ'জেন: কৈশোৰ। ফিড-বেক পদ্ধতিয়ে হৰ্মোনৰ সময় আৰু পৰিমাণ নিয়ন্ত্ৰণ কৰে।\nAnswer key, in-text questions: 7.1-1 প্ৰতীপ ক্ৰিয়া হঠাতে হোৱা স্বয়ংক্ৰিয় ক্ৰিয়া, চিন্তা নকৰাকৈ হয় আৰু স্নায়ুৰজ্জুৰ প্ৰতীপ ধনুৰ দ্বাৰা নিয়ন্ত্ৰিত হয়। খোজ কঢ়া ঐচ্ছিক ক্ৰিয়া, ইয়াত মগজুৰ চিন্তা জড়িত থাকে আৰু চেৰিবেলামে দেহৰ সমতা আৰু সঠিকতা ৰক্ষা কৰে। | 7.1-2 বৈদ্যুতিক প্ৰেৰণা এক্সনৰ শেষ প্ৰান্তত পোৱাত তাৰ পৰা কিছুমান ৰাসায়নিক পদাৰ্থ মুক্ত হয়। এই ৰাসায়নিক পদাৰ্থ চাইনেপ্ছৰ ফাঁকৰ মাজেদি গৈ পৰৱৰ্তী নিউৰণৰ ডেণ্ড্ৰাইটত একেধৰণৰ বৈদ্যুতিক প্ৰেৰণা আৰম্ভ কৰে। | 7.1-3 পশ্চাৎ মস্তিষ্কৰ অংশ চেৰিবেলাম। | 7.1-4 নাকত থকা ঘ্ৰাণ গ্ৰাহকে গোন্ধ চিনাক্ত কৰি বৈদ্যুতিক প্ৰেৰণা সৃষ্টি কৰে। এই প্ৰেৰণা স্নায়ুৰ যোগেদি প্ৰমস্তিষ্কৰ ঘ্ৰাণ অঞ্চললৈ যায়, য'ত গোন্ধ অনুভৱ কৰা হয়। | 7.1-5 প্ৰতীপ ক্ৰিয়াৰ খৰকৈ হোৱা সঁহাৰি স্নায়ুৰজ্জুৰ প্ৰতীপ ধনুৱে সম্পন্ন কৰে, মগজুৱে নহয়। কিন্তু বাৰ্তাটো মগজুলৈও যায়, ফলত আমি ঘটনাটোৰ বিষয়ে সচেতন হওঁ। | 7.2-1 উদ্ভিদ হৰ্মোন হৈছে ৰাসায়নিক পদাৰ্থ, যেনে অক্সিন, জিব্ৰেলিন, চাইট'কাইনিন আৰু এবছিছিক এছিড। এইবোৰ এঠাইত তৈয়াৰ হৈ আন ঠাইলৈ ব্যাপিত হৈ উদ্ভিদৰ বৃদ্ধি, বিকাশ আৰু পৰিবেশৰ প্ৰতি সঁহাৰি সমন্বয় কৰে। | 7.2-2 নিলাজী বনৰ পাতৰ চলন অতি দ্ৰুত, বৃদ্ধি জড়িত নহয় আৰু কোষত পানী হ্ৰাস-বৃদ্ধি হোৱাৰ বাবে হয়। কাণ্ডে পোহৰৰ দিশত বেঁকা হোৱাটো লেহেমীয়া আৰু বৃদ্ধিৰ ফল, কাৰণ অক্সিনৰ প্ৰভাৱত ছাঁযুক্ত পিনৰ কোষবোৰ দীঘল হয়। | 7.2-3 অক্সিন (জিব্ৰেলিন আৰু চাইট'কাইনিনো বৃদ্ধিত সহায় কৰে)। | 7.2-4 আকৰ্ষই আধাৰ স্পৰ্শ কৰিলে অক্সিন আধাৰৰ বিপৰীত পিনত গোট খায়। সেই পিনৰ কোষবোৰ বেছি বাঢ়ে, আধাৰৰ সংস্পৰ্শত থকা পিন কম বাঢ়ে, ফলত আকৰ্ষ আধাৰটোৰ চাৰিওফালে বেঢ়ি ধৰে। | 7.2-5 মাটিত অংকুৰিত হোৱা বীজ থোৱা। মাটিৰ এটা ফালে পানী ভৰোৱা সৰু ছিদ্ৰযুক্ত মাটিৰ পাত্ৰ পুতি থোৱা (বা এফালেহে মাটি তিয়াই ৰখা), আনফাল শুকান ৰখা। কেইদিনমান পিছত লাহেকৈ মাটি খান্দিলে দেখা যাব শিপাবোৰ পানী থকা ফালে বঢ়িছে; ই জলানুবৰ্তন প্ৰমাণ কৰে। | 7.3-1 অন্তঃস্ৰাৱী গ্ৰন্থিৰ পৰা হৰ্মোন পোনপটীয়াকৈ তেজলৈ মুক্ত হয়। তেজে সেইবোৰ লক্ষ্য অংগ বা কলালৈ কঢ়িয়াই নিয়ে আৰু সিহঁতে সঁহাৰি জনায়, যেনে এড্ৰিনেলিন, ইনচুলিন, থাইৰক্সিন আৰু বৃদ্ধি হৰ্মোন। ফিড-বেক পদ্ধতিয়ে হৰ্মোনৰ পৰিমাণ নিয়ন্ত্ৰণ কৰে। | 7.3-2 থাইৰয়েড গ্ৰন্থিয়ে থাইৰক্সিন হৰ্মোন প্ৰস্তুত কৰিবলৈ আয়ডিন লাগে, আৰু থাইৰক্সিনে বৃদ্ধিৰ বাবে বিপাকক্ৰিয়া নিয়ন্ত্ৰণ কৰে। আয়ডিনৰ অভাৱত গলগণ্ড (গৰলবোগ) হ'ব পাৰে। | 7.3-3 হৃদস্পন্দন বাঢ়ে আৰু পেশীলৈ অধিক অক্সিজেন যায়; পাচনতন্ত্ৰ আৰু ছালৰ তেজ প্ৰবাহ কমি কংকাল পেশীলৈ যায়; উশাহ-নিশাহৰ হাৰ বাঢ়ে। ফলত দেহ যুঁজিবলৈ বা পলাবলৈ প্ৰস্তুত হয়। | 7.3-4 ইনচুলিন অগ্ন্যাশয়ৰ হৰ্মোন, ই তেজৰ গ্লুক'জ নিয়ন্ত্ৰণ কৰে। ডায়েবেটিছ ৰোগীৰ ইনচুলিন পৰ্যাপ্ত পৰিমাণে নিঃসৰণ নহয়, গতিকে তেজৰ চিনি বাঢ়ি যায়। বেজীৰ দ্বাৰা ইনচুলিন দিলে চিনি নিয়ন্ত্ৰণ হয়।\nAnswer key, exercise: MCQ 1 চাইট'কাইনিন; MCQ 2 চাইনেপ্ছ; MCQ 3 ওপৰৰ আটাইকেইটা. Q4 জ্ঞানেন্দ্ৰিয়ৰ গ্ৰাহকে পৰিবেশৰ উদ্দীপনা চিনাক্ত কৰি স্নায়ু প্ৰেৰণা আৰম্ভ কৰে। ই কাম নকৰিলে আমি তাপ, শব্দ, গোন্ধ, দৃশ্য আদি উপলব্ধি কৰিব নোৱাৰোঁ, যেনে গৰম বস্তুত হাত লাগিলেও গম নাপাই পুৰিব পাৰোঁ, বা দুৰ্ঘটনা ঘটিব পাৰে। | Q5 কোষদেহ (কোষকেন্দ্ৰসহ), ডেণ্ড্ৰাইট, এক্সন আৰু স্নায়ু প্ৰান্ত আঁকি নামকৰণ কৰিব লাগে। কাৰ্য: ডেণ্ড্ৰাইটৰ আগত বাৰ্তা সংগ্ৰহ হৈ বৈদ্যুতিক প্ৰেৰণা সৃষ্টি হয়; ই কোষদেহলৈ আৰু এক্সনৰ মাজেদি যায়; এক্সনৰ আগত ৰাসায়নিক পদাৰ্থ মুক্ত হৈ চাইনেপ্ছৰ মাজেৰে পৰৱৰ্তী নিউৰণ, পেশী বা গ্ৰন্থিলৈ প্ৰেৰিত হয়। | Q6 পোহৰ এফালৰ পৰা আহিলে কাণ্ডৰ আগত তৈয়াৰ হোৱা অক্সিন ছাঁ থকা পিনলৈ ব্যাপিত হয়। সেই পিনৰ কোষ বেছি দীঘল হয়, ফলত কাণ্ড পোহৰৰ ফালে বেঁকা হয়। | Q7 আঘাতৰ তলৰ অংশৰ পৰা মগজুলৈ যোৱা সংবেদনৰ বাৰ্তা আৰু মগজুৰ পৰা পেশীলৈ অহা আদেশ বাধাপ্ৰাপ্ত হয়, ফলত সেই অংশত অনুভূতি আৰু ঐচ্ছিক চলন নোহোৱা হয়। | Q8 উদ্ভিদ হৰ্মোনৰ দ্বাৰা: অক্সিন আৰু জিব্ৰেলিনে কাণ্ডৰ বৃদ্ধিত সহায় কৰে, চাইট'কাইনিনে কোষ বিভাজন বঢ়ায়, এবছিছিক এছিডে বৃদ্ধি বাধা দিয়ে (পাত শুকুৱায়)। এইবোৰ এঠাইত তৈয়াৰ হৈ আন ঠাইলৈ ব্যাপিত হয়। | Q9 পৰিবেশৰ পৰিৱৰ্তন চিনাক্ত কৰি সঠিক সঁহাৰি জনাবলৈ আৰু দেহৰ বিভিন্ন অংগই সুশৃংখলভাৱে একেলগে কাম কৰিবলৈ নিয়ন্ত্ৰণ আৰু সমন্বয় তন্ত্ৰ (স্নায়ুতন্ত্ৰ আৰু হৰ্মোন) প্ৰয়োজন। | Q10 ঐচ্ছিক ক্ৰিয়া (লিখা, কথা কোৱা, চকী লৰোৱা) আমি ভাবি-চিন্তি কৰোঁ আৰু মগজুৱে নিয়ন্ত্ৰণ কৰে। প্ৰতীপ ক্ৰিয়া হঠাতে চিন্তা নকৰাকৈ হয় আৰু স্নায়ুৰজ্জুৰ প্ৰতীপ ধনুৰে সম্পন্ন হয়। অনৈচ্ছিক ক্ৰিয়া (হৃদস্পন্দন, শ্বাস-প্ৰশ্বাস, পাচন) মধ্য আৰু পশ্চাৎ মস্তিষ্কে (মেডুলা) নিয়ন্ত্ৰণ কৰে আৰু আমি ইচ্ছা কৰিলেও নিয়ন্ত্ৰণ কৰিব নোৱাৰোঁ। | Q11 স্নায়ুতন্ত্ৰ: নিউৰণৰ যোগেদি বৈদ্যুতিক প্ৰেৰণা, অতি দ্ৰুত, ক্ষণস্থায়ী ফল, স্নায়ুৰে সংযুক্ত কোষলৈহে যায়। হৰ্মোন: তেজৰ যোগেদি ৰাসায়নিক পদাৰ্থ, লেহেমীয়া, দীৰ্ঘস্থায়ী ফল, দেহৰ সকলো কোষলৈ যাব পাৰে আৰু ফিড-বেকে নিয়ন্ত্ৰণ কৰে। | Q12 নিলাজী বনত স্নায়ু বা পেশী কলা নাই; স্পৰ্শৰ বাৰ্তা বৈদ্যুতিক-ৰাসায়নিক উপায়ে যায় আৰু কোষৰ পানীৰ পৰিমাণ হ্ৰাস-বৃদ্ধি হৈ কোষৰ আকৃতি সলনি হয়। আমাৰ ভবিত স্নায়ু প্ৰেৰণা পেশী কোষত পোৱাত তাত থকা বিশেষ প্ৰ'টিনে আকৃতি আৰু সজ্জা সলনি কৰি পেশী চুটি কৰে।",
      "sections": [
        {
          "title": "প্ৰশ্নাৱলী (অনুচ্ছেদ 7.1)",
          "questions": [
            {
              "id": "sc10c7-s1-1",
              "no": 1,
              "label": "1.",
              "text": "প্ৰতীপ ক্ৰিয়া আৰু খোজ কঢ়াৰ মাজত পাৰ্থক্য কি?"
            },
            {
              "id": "sc10c7-s1-2",
              "no": 2,
              "label": "2.",
              "text": "দুটা নিউৰণৰ মাজৰ সংযোগী পথ বা চাইনেপ্ছত কি ঘটে?"
            },
            {
              "id": "sc10c7-s1-3",
              "no": 3,
              "label": "3.",
              "text": "মগজুৰ কোন অংশই দেহৰ লবালব আৰু সমতা ৰক্ষা কৰাত অংশ লয়?"
            },
            {
              "id": "sc10c7-s1-4",
              "no": 4,
              "label": "4.",
              "text": "আমি ধূপকাঠিৰ গোন্ধ কেনেকৈ লওঁ?"
            },
            {
              "id": "sc10c7-s1-5",
              "no": 5,
              "label": "5.",
              "text": "প্ৰতীপ ক্ৰিয়াত মগজুৰ ভূমিকা কি?"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (অনুচ্ছেদ 7.2)",
          "questions": [
            {
              "id": "sc10c7-s2-1",
              "no": 1,
              "label": "1.",
              "text": "উদ্ভিদৰ সঞ্জীৱনী পদাৰ্থ (Plant Hormone) বিলাক কি কি?"
            },
            {
              "id": "sc10c7-s2-2",
              "no": 2,
              "label": "2.",
              "text": "নিলাজী বনৰ পাতৰ চলন পৰিঘটনাটো কাণ্ডৰ কুমলীয়া আগৰ পোহৰৰ দিশত গতি কৰা পৰিঘটনাৰ মাজত কি পাৰ্থক্য আছে?"
            },
            {
              "id": "sc10c7-s2-3",
              "no": 3,
              "label": "3.",
              "text": "উদ্ভিদৰ বৃদ্ধি অবিহণা যোগোৱা এটা সঞ্জীৱনী পদাৰ্থৰ উদাহৰণ দিয়া।"
            },
            {
              "id": "sc10c7-s2-4",
              "no": 4,
              "label": "4.",
              "text": "কোনো এক আধাৰৰ চাবিওপাশে আকৰ্ষৰ বৃদ্ধি অক্সিনে কেনেকৈ সহায় কৰে?"
            },
            {
              "id": "sc10c7-s2-5",
              "no": 5,
              "label": "5.",
              "text": "জলানুবেগী (Hydrotropism)ৰ পৰীক্ষামূলক আৰ্হি এটা প্ৰস্তুত কৰা।"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (অনুচ্ছেদ 7.3)",
          "questions": [
            {
              "id": "sc10c7-s3-1",
              "no": 1,
              "label": "1.",
              "text": "প্ৰাণীদেহৰ ৰাসায়নিক সমন্বয় কেনেকৈ সংঘটিত হয়?"
            },
            {
              "id": "sc10c7-s3-2",
              "no": 2,
              "label": "2.",
              "text": "আয়ডিন পুষ্ট নিমখ খোৱাটো কিয় আৱশ্যক?"
            },
            {
              "id": "sc10c7-s3-3",
              "no": 3,
              "label": "3.",
              "text": "আমাৰ দেহৰ তেজত এড্ৰিনেলিন নিঃসৰণ ঘটিলে দেহত কেনে প্ৰতিক্ৰিয়া হয়?"
            },
            {
              "id": "sc10c7-s3-4",
              "no": 4,
              "label": "4.",
              "text": "কিছুমান ডায়েবেটিছ ৰোগীক ইনচুলিন বেজী দিয়া হয় কিয়?"
            }
          ]
        },
        {
          "title": "অনুশীলনী",
          "questions": [
            {
              "id": "sc10c7-s4-1",
              "no": 1,
              "label": "1.",
              "text": "তলত উল্লেখ কৰা কোনবিধ উদ্ভিদৰ সঞ্জীৱনী পদাৰ্থ?",
              "parts": [
                "(a) ইনচুলিন",
                "(b) থাইৰক্সিন",
                "(c) অ'ৱেষ্ট্ৰেজেন",
                "(d) চাইট'কাইনিন"
              ]
            },
            {
              "id": "sc10c7-s4-2",
              "no": 2,
              "label": "2.",
              "text": "দুটা নিউৰণৰ খালী ঠাইক কি বুলি কয়?",
              "parts": [
                "(a) ডেণ্ড্ৰাইট",
                "(b) চাইনেপ্ছ",
                "(c) এক্সন",
                "(d) প্ৰেৰণা"
              ]
            },
            {
              "id": "sc10c7-s4-3",
              "no": 3,
              "label": "3.",
              "text": "মগজুৱে কি কাম কৰে?",
              "parts": [
                "(a) ভাব আৰু চিন্তা কৰা",
                "(b) হৃদপিণ্ড স্পন্দন নিয়ন্ত্ৰণ",
                "(c) দেহৰ সমতা ৰক্ষা",
                "(d) ওপৰৰ আটাইকেইটা"
              ]
            },
            {
              "id": "sc10c7-s4-4",
              "no": 4,
              "label": "4.",
              "text": "আমাৰ দেহৰ গ্ৰাহক অংগৰ কাম কি? গ্ৰাহক অংগই যথাযথভাৱে কাম নকৰিলে কেনে পৰিস্থিতিৰ সৃষ্টি হ'ব ভাবাচোন। ইয়াৰ ফলত কি সমস্যা হ'ব পাৰে?"
            },
            {
              "id": "sc10c7-s4-5",
              "no": 5,
              "label": "5.",
              "text": "নিউৰণ গঠনৰ এটা চিত্ৰ আঁকা। ইয়াৰ কাৰ্য বৰ্ণনা কৰা।"
            },
            {
              "id": "sc10c7-s4-6",
              "no": 6,
              "label": "6.",
              "text": "উদ্ভিদৰ দীপ্তিকাল প্ৰতিক্ৰিয়া (আলোকানুবৰ্তন) কেনেকৈ সংঘটিত হয়?"
            },
            {
              "id": "sc10c7-s4-7",
              "no": 7,
              "label": "7.",
              "text": "স্নায়ুৰজ্জুত আঘাত হ'লে কেনে বাৰ্তাত ব্যাঘাট ঘটে?"
            },
            {
              "id": "sc10c7-s4-8",
              "no": 8,
              "label": "8.",
              "text": "উদ্ভিদৰ ৰাসায়নিক সমন্বয় কেনেদৰে সংঘটিত হয়?"
            },
            {
              "id": "sc10c7-s4-9",
              "no": 9,
              "label": "9.",
              "text": "জীৱদেহৰ নিয়ন্ত্ৰণ আৰু সমন্বয়ৰ কাৰণে কি প্ৰয়োজন?"
            },
            {
              "id": "sc10c7-s4-10",
              "no": 10,
              "label": "10.",
              "text": "ঐচ্ছিক ক্ৰিয়া আৰু প্ৰতীপ ক্ৰিয়াৰ মাজত পাৰ্থক্য কেনেকৈ উলিয়াবা? (ইংৰাজী সংস্কৰণত: অনৈচ্ছিক ক্ৰিয়া আৰু প্ৰতীপ ক্ৰিয়া)"
            },
            {
              "id": "sc10c7-s4-11",
              "no": 11,
              "label": "11.",
              "text": "প্ৰাণীৰ নিয়ন্ত্ৰণ আৰু সমন্বয়ৰ স্নায়ুতন্ত্ৰ আৰু হৰ্মোনৰ ক্ৰিয়াৰ মাজত তুলনামূলক আলোকপাত কৰা।"
            },
            {
              "id": "sc10c7-s4-12",
              "no": 12,
              "label": "12.",
              "text": "নিলাজী বনৰ পাতৰ চলনৰ লগত আমাৰ ভবিৰ চলনৰ আচৰণৰ মাজত পাৰ্থক্য কি?"
            }
          ]
        }
      ]
    },
    {
      "no": 8,
      "title": "জীৱই কেনেকৈ বংশবিস্তাৰ কৰে? (How do Organisms Reproduce?)",
      "kind": "প্ৰশ্নাৱলী আৰু অনুশীলনী",
      "words": [
        [
          "প্ৰজনন",
          "reproduction"
        ],
        [
          "বংশবৃদ্ধি",
          "reproduction (multiplication)"
        ],
        [
          "ভিন্নতা / বৈসাদৃশ্যতা",
          "variation"
        ],
        [
          "অযৌন প্ৰজনন",
          "asexual reproduction"
        ],
        [
          "যৌন প্ৰজনন",
          "sexual reproduction"
        ],
        [
          "দ্বিখণ্ডন",
          "binary fission"
        ],
        [
          "বহুবিভাজন",
          "multiple fission"
        ],
        [
          "বিভংগন",
          "fragmentation"
        ],
        [
          "পুনৰ্জীৱন",
          "regeneration"
        ],
        [
          "মুকুলোদ্গম",
          "budding"
        ],
        [
          "আংশিক বিস্তাৰণ",
          "vegetative propagation"
        ],
        [
          "কলাকৰ্ষণ",
          "tissue culture"
        ],
        [
          "বেণু",
          "spore"
        ],
        [
          "বেণুধানী",
          "sporangium"
        ],
        [
          "পৰাগযোগ",
          "pollination"
        ],
        [
          "নিষেচন",
          "fertilisation"
        ],
        [
          "যোজন কোষ",
          "zygote"
        ],
        [
          "ভ্ৰূণ",
          "embryo"
        ],
        [
          "পৰাগধানী",
          "anther"
        ],
        [
          "গৰ্ভমুণ্ড",
          "stigma"
        ],
        [
          "গৰ্ভদণ্ড",
          "style"
        ],
        [
          "গৰ্ভাশয়",
          "ovary"
        ],
        [
          "ডিম্বক",
          "ovule"
        ],
        [
          "শুক্ৰাশয়",
          "testis"
        ],
        [
          "ডিম্বাশয়",
          "ovary (human)"
        ],
        [
          "জৰায়ু",
          "uterus"
        ],
        [
          "অমৰা / প্লেচেণ্টা",
          "placenta"
        ],
        [
          "ঋতুচক্ৰ",
          "menstrual cycle"
        ],
        [
          "কৈশোৰ কাল / যৌবনাৰম্ভ",
          "puberty"
        ],
        [
          "গৰ্ভনিৰোধ",
          "contraception"
        ]
      ],
      "context": "Chapter 8: How do Organisms Reproduce? (জীৱই কেনেকৈ বংশবিস্তাৰ কৰে?). Reproduction makes new individuals of the same species. The basic event is copying of DNA inside the cell (with a cell-division machinery); DNA copying is never 100% perfect, so small variations appear. Variation is important for the survival of a SPECIES in a changing environment (e.g. some heat-resistant bacteria survive global warming) but is not essential for one individual. ASEXUAL methods (a single parent): (1) Fission - Amoeba divides into two (binary fission, in any plane); Leishmania has a whip-like flagellum at one end so division follows a definite orientation; Plasmodium (malaria parasite) divides into many daughter cells at once (multiple fission). (2) Fragmentation - Spirogyra (filamentous green alga) breaks into pieces and each piece grows into a new filament. (3) Regeneration - Hydra and Planaria cut into pieces: each piece grows into a complete new organism through specialised cells that divide rapidly and then change into different cell types (development is organised). Regeneration is not the same as reproduction because most organisms do not depend on being cut to multiply. (4) Budding - Hydra forms a bud (a bulge) at one spot by repeated cell division; it grows into a small Hydra and detaches; yeast also buds. (5) Vegetative propagation - roots, stems and leaves give new plants: potato eyes, Bryophyllum leaf notches, money plant stem cuttings (node needed), sugarcane, rose, grapes (cutting, layering, grafting). Advantages: plants without seeds (banana, orange, jasmine, rose) can be grown; new plants flower and fruit earlier; they are genetically identical to the parent. (6) Tissue culture - a few cells from the growing tip are put in an artificial medium with hormones to form callus, then moved to another medium to grow into plantlets; used for ornamental plants and disease-free plants. (7) Spore formation - Rhizopus (bread mould) has thread-like hyphae; the sporangia (blob-like) contain spores with thick protective walls; spores germinate on a moist surface. Asexual methods involve one parent only. SEXUAL reproduction: two individuals (male and female) produce gametes; DNA of two parents combines so variation is greater and the chromosome number and DNA amount are kept constant because gametes have half the number of chromosomes (germ cells are formed by special cell division). Male gamete (motile) and female gamete (stores food, larger). Zygote forms after fertilisation. FLOWERING PLANTS: flower parts - sepals (calyx), petals (corolla), stamens (male: anther + filament; anther makes pollen), pistil/carpel (female: stigma, style, ovary; ovary has ovules; each ovule has an egg cell). Unisexual flowers (papaya, watermelon) vs bisexual flowers (Hibiscus, mustard). Pollination = transfer of pollen from anther to stigma (self-pollination within the same flower; cross-pollination to another flower, by wind, water, animals). After landing, pollen grain grows a pollen tube through the style to the ovule; the male gamete fuses with the egg = fertilisation, giving the zygote, which divides to form the embryo. Ovule becomes the seed, ovary becomes the fruit; petals, sepals, stamens, style and stigma usually wither. Seed germination: the seed has the embryo and food store (cotyledons); under suitable conditions the embryo grows into a seedling. Activity 8.8: soaked gram/pea seeds show seed coat, cotyledons, plumule (future shoot) and radicle (future root). HUMAN REPRODUCTION: puberty (adolescence) changes - hair in armpits and genital area, skin becomes oily (pimples), voice changes; in girls breast size increases, nipple skin darkens, menstrual cycle begins; in boys moustache and beard appear, voice cracks/deepens. Male system: testes (inside scrotum, which is outside the abdomen because sperm formation needs a lower temperature; testes make sperm and testosterone), vas deferens, urethra (common path for sperm and urine), prostate gland and seminal vesicle (secrete fluid giving nourishment and fluid medium for sperm), penis. Sperm are tiny with a tail. Female system: ovaries (make eggs and hormones; many immature eggs at birth, one egg is released from one ovary every month after puberty), oviducts/fallopian tubes (fertilisation occurs here), uterus (womb; embryo implants and grows), cervix, vagina. During intercourse sperm are deposited in the vagina, travel up to the oviduct and may fertilise the egg. The zygote divides to form an embryo that is implanted in the thick, spongy lining of the uterus. The placenta (disc-like tissue with villi) connects embryo to mother's blood supply: glucose, oxygen go to the embryo; waste goes to the mother; gestation is about nine months; birth happens by contraction of the uterine muscles. If the egg is not fertilised, it lives about a day; the thick uterine lining breaks down and leaves the body through the vagina as blood and mucus: menstruation, about every month, 2 to 8 days. REPRODUCTIVE HEALTH: sexually transmitted diseases (bacterial: gonorrhoea, syphilis; viral: warts, HIV-AIDS). Condoms prevent many STDs and pregnancy (mechanical barrier). Contraception methods: mechanical barrier (condom, diaphragm), oral pills (hormonal changes stop the release of eggs; may have side effects), Copper-T / IUD placed in the uterus (does NOT protect against STDs), surgical methods - vasectomy (blocking vas deferens in men) and tubectomy (blocking fallopian tubes in women). Surgical abortion has risks and misuse such as female foeticide (sex determination before birth) is illegal and harms the sex ratio. Population growth makes it hard to maintain a decent standard of living; contraception helps keep families small and healthy.",
      "sections": [
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 128)",
          "questions": [
            {
              "id": "sc10c8-s1-1",
              "no": 1,
              "label": "1.",
              "text": "প্ৰজনন প্ৰক্ৰিয়াত DNA প্ৰতিলিপিৰ আৱশ্যক কিয়?"
            },
            {
              "id": "sc10c8-s1-2",
              "no": 2,
              "label": "2.",
              "text": "প্ৰজাতিৰ কাৰণে ভিন্নতা প্ৰয়োজন কিন্তু একক জীৱৰ কাৰণে গুৰুত্বপূৰ্ণ নহয় কিয়?"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 133)",
          "questions": [
            {
              "id": "sc10c8-s2-1",
              "no": 1,
              "label": "1.",
              "text": "দ্বিখণ্ডন বা বিভাজন আৰু বহুবিভাজনৰ মাজত পাৰ্থক্য কি?"
            },
            {
              "id": "sc10c8-s2-2",
              "no": 2,
              "label": "2.",
              "text": "যদি কোনো জীৱই বেণুবৃদ্ধিৰ দ্বাৰা বংশ বিস্তাৰ কৰে তেন্তে সি কেনেদৰে লাভান্বিত হ'ব?"
            },
            {
              "id": "sc10c8-s2-3",
              "no": 3,
              "label": "3.",
              "text": "উচ্চ স্তৰৰ জীৱই কিয় পুনৰ্জীৱন পদ্ধতিৰে নতুন জীৱ সৃষ্টি কৰিব নোৱাৰে তাৰ কাৰণ দৰ্শাব পাৰিবানে?"
            },
            {
              "id": "sc10c8-s2-4",
              "no": 4,
              "label": "4.",
              "text": "বিশেষ কিছুমান উদ্ভিদ উৎপত্তিৰ বাবে কিয় আংশিক বিস্তাৰণ প্ৰয়োগ কৰা হয়?"
            },
            {
              "id": "sc10c8-s2-5",
              "no": 5,
              "label": "5.",
              "text": "প্ৰজনন প্ৰক্ৰিয়াৰ এটা অংশ হিচাপে ডি.এন.এ. (DNA) ৰ প্ৰতিলিপিকৰণ কিয় প্ৰয়োজন?"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 140)",
          "questions": [
            {
              "id": "sc10c8-s3-1",
              "no": 1,
              "label": "1.",
              "text": "নিষেচন আৰু পৰাগযোগৰ পাৰ্থক্য কেনেধৰণৰ?"
            },
            {
              "id": "sc10c8-s3-2",
              "no": 2,
              "label": "2.",
              "text": "শুক্ৰাশয় আৰু প্ৰষ্টেট গ্ৰন্থিৰ ভূমিকা কি?"
            },
            {
              "id": "sc10c8-s3-3",
              "no": 3,
              "label": "3.",
              "text": "কৈশোৰ কালত ছোৱালীৰ দেহত কেনেধৰণৰ পৰিৱৰ্তন দেখা যায়?"
            },
            {
              "id": "sc10c8-s3-4",
              "no": 4,
              "label": "4.",
              "text": "মাতৃদেহত ভ্ৰূণই কেনেকৈ পুষ্টি লাভ কৰে?"
            },
            {
              "id": "sc10c8-s3-5",
              "no": 5,
              "label": "5.",
              "text": "যদি মহিলা এগৰাকীয়ে কপাৰ-টি (Copper-T) ব্যৱহাৰ কৰে, তেনেহ'লে সি যৌন ৰোগ সঞ্চাৰণ প্ৰতিৰোধী হ'বনে?"
            }
          ]
        },
        {
          "title": "অনুশীলনী",
          "questions": [
            {
              "id": "sc10c8-s4-1",
              "no": 1,
              "label": "1.",
              "text": "অযৌন প্ৰজননৰ মুকুলোদ্গম সংঘটিত হয় —",
              "parts": [
                "(ক) এমিবাত",
                "(খ) ইষ্ট",
                "(গ) প্লাজম'ডিয়ামত",
                "(ঘ) লেইচমেনিয়াত"
              ]
            },
            {
              "id": "sc10c8-s4-2",
              "no": 2,
              "label": "2.",
              "text": "তলৰ কোনটো মানুহৰ দেহৰ স্ত্ৰীজনন অংগ নহয়?",
              "parts": [
                "(ক) ডিম্বাশয়",
                "(খ) জৰায়ু",
                "(গ) শুক্ৰবাহী নলী",
                "(ঘ) ফেলোপিয়ান নলী"
              ]
            },
            {
              "id": "sc10c8-s4-3",
              "no": 3,
              "label": "3.",
              "text": "পৰাগধানীত পোৱা হয় —",
              "parts": [
                "(ক) বেটুপাত",
                "(খ) ডিম্বক",
                "(গ) স্ত্ৰীকেশৰ",
                "(ঘ) পৰাগ বেণু"
              ]
            },
            {
              "id": "sc10c8-s4-4",
              "no": 4,
              "label": "4.",
              "text": "অযৌন প্ৰজনন প্ৰক্ৰিয়াতকৈ যৌন প্ৰজনন প্ৰক্ৰিয়াৰ সুবিধাসমূহ কি কি?"
            },
            {
              "id": "sc10c8-s4-5",
              "no": 5,
              "label": "5.",
              "text": "মানুহৰ শুক্ৰাশয় কেইটাই কি কি কাম কৰে?"
            },
            {
              "id": "sc10c8-s4-6",
              "no": 6,
              "label": "6.",
              "text": "ঋতুস্ৰাৱ কিয় হয়?"
            },
            {
              "id": "sc10c8-s4-7",
              "no": 7,
              "label": "7.",
              "text": "দীৰ্ঘচ্ছেদত এপাহ ফুলৰ চিত্ৰ আঁকি বিভিন্ন অংশসমূহ চিহ্নিত কৰা।"
            },
            {
              "id": "sc10c8-s4-8",
              "no": 8,
              "label": "8.",
              "text": "বিভিন্ন প্ৰকাৰৰ গৰ্ভনিৰোধ পদ্ধতিসমূহ কি কি?"
            },
            {
              "id": "sc10c8-s4-9",
              "no": 9,
              "label": "9.",
              "text": "এককোষী আৰু বহুকোষী জীৱৰ বিভিন্ন প্ৰকাৰৰ অযৌন আৰু যৌন প্ৰজনন প্ৰক্ৰিয়াৰ কৌশলসমূহ কেনেধৰণৰ?"
            },
            {
              "id": "sc10c8-s4-10",
              "no": 10,
              "label": "10.",
              "text": "প্ৰজনন প্ৰক্ৰিয়াই কোনো প্ৰজাতিৰ জীৱৰ আৱাদীৰ স্থিতি কেনেকৈ ৰক্ষাত সহায় কৰে?"
            },
            {
              "id": "sc10c8-s4-11",
              "no": 11,
              "label": "11.",
              "text": "গৰ্ভনিৰোধ পদ্ধতি অৱলম্বন কৰাৰ কাৰণ কি?"
            }
          ]
        }
      ]
    },
    {
      "no": 9,
      "title": "বংশগতি আৰু ক্ৰমবিকাশ (Heredity and Evolution)",
      "kind": "প্ৰশ্নাৱলী আৰু অনুশীলনী",
      "words": [
        [
          "বংশগতি",
          "heredity"
        ],
        [
          "ভিন্নতা / বৈসাদৃশ্যতা",
          "variation"
        ],
        [
          "চাৰিত্ৰিক বৈশিষ্ট্য",
          "trait"
        ],
        [
          "জিন",
          "gene"
        ],
        [
          "ক্ৰ'মজ'ম",
          "chromosome"
        ],
        [
          "প্ৰভাৱী",
          "dominant"
        ],
        [
          "অপ্ৰভাৱী",
          "recessive"
        ],
        [
          "সংকৰণ",
          "cross / hybridisation"
        ],
        [
          "পৈতৃক প্ৰজন্ম",
          "parental generation (P)"
        ],
        [
          "প্ৰথম অপত্য প্ৰজন্ম",
          "F1 generation"
        ],
        [
          "দ্বিতীয় অপত্য প্ৰজন্ম",
          "F2 generation"
        ],
        [
          "ক্ৰমবিকাশ / বিৱৰ্তন",
          "evolution"
        ],
        [
          "প্ৰাকৃতিক নিৰ্বাচন",
          "natural selection"
        ],
        [
          "জিনীয় পথচ্যুতি",
          "genetic drift"
        ],
        [
          "প্ৰজাতিকৰণ",
          "speciation"
        ],
        [
          "সমসংস্থ অংগ",
          "homologous organs"
        ],
        [
          "সমবৃত্তিক অংগ",
          "analogous organs"
        ],
        [
          "জীৱাশ্ম",
          "fossil"
        ],
        [
          "আৰ্জিত চৰিত্ৰ",
          "acquired trait"
        ],
        [
          "বংশানুক্ৰমিক চৰিত্ৰ",
          "inherited trait"
        ],
        [
          "লিংগ ক্ৰ'মজ'ম",
          "sex chromosome"
        ],
        [
          "মেণ্ডেল",
          "Mendel"
        ],
        [
          "ডাৰউইন",
          "Darwin"
        ],
        [
          "আণৱিক বংশবৃত্তান্ত",
          "molecular phylogeny"
        ]
      ],
      "context": "Chapter 9: Heredity and Evolution (বংশগতি আৰু ক্ৰমবিকাশ). Asexual reproduction gives only small variations (from DNA copying errors); sexual reproduction gives much more variation. Variations that help an organism survive in its environment are naturally selected. Heredity = transmission of traits from parents to offspring; the two parents contribute equal genetic material (so each trait has two versions in the child). MENDEL (Gregor Johann Mendel, 1822-1884, Austrian monk, worked on garden pea Pisum sativum for about seven years): Monohybrid cross: tall (TT) x dwarf (tt). F1: all tall (Tt) - so tallness is dominant and dwarfness recessive. Self-pollination of F1 gives F2 with tall and dwarf in the ratio 3:1; genotype ratio TT:Tt:tt = 1:2:1. Trait that shows up in F1 = dominant; trait that disappears in F1 but reappears in F2 = recessive. T needs only one copy to make the plant tall, t needs two copies to make it dwarf. Dihybrid cross: round yellow seeds (RRYY) x wrinkled green seeds (rryy). F1: all round yellow (RrYy), so round and yellow are dominant. F1 self-pollinated: F2 gives round yellow 315 : round green 108 : wrinkled yellow 101 : wrinkled green 32 (total 556), about 9:3:3:1. The new combinations (round green, wrinkled yellow) show that seed shape and seed colour are inherited INDEPENDENTLY. Traits: genes are segments of DNA that code for proteins. Example: height in plants is controlled by an enzyme that helps make a plant hormone; an efficient enzyme gives more hormone and a tall plant, an inefficient enzyme gives a dwarf plant. Both parents contribute equally a copy of each gene; each germ cell has one copy of each chromosome so the chromosome number is restored at fertilisation. Chromosomes carry genes; each cell has pairs of chromosomes, one of each pair from each parent. SEX DETERMINATION in humans: 23 pairs of chromosomes; 22 pairs are autosomes, the 23rd pair is the sex chromosomes. Women have XX, men have XY. All eggs carry X; sperm carry either X or Y. If an X sperm fertilises the egg the child is a girl (XX); if a Y sperm fertilises the egg the child is a boy (XY). So the sex of a child is determined by the father's sperm, not the mother. In some animals (some reptiles) temperature of incubation decides sex; in snails sex can change. EVOLUTION: Example of beetles - a population of red beetles living on green bushes; crows eat red ones easily. A colour variation (green) arises by chance in reproduction; green beetles are not seen by crows so their number increases: natural selection. In another case a blue beetle appears but a variation arises only by chance; an elephant stepping on the bushes kills most beetles - the survivors are by chance mostly blue: genetic drift (accidental change in gene frequency in small populations, not due to survival advantage). In a third case, beetles' food plants get diseased, so beetles are poorly nourished, weight falls, but their genes for weight do not change - the acquired trait (low weight) is not inherited. Acquired traits (like cutting tails of rats for generations) do not change the DNA of germ cells and are not passed to offspring; only changes in germ-cell DNA are inherited. Charles Darwin (1809-1882): at age 22 he went on a 5-year voyage on HMS Beagle (South America, islands); he proposed natural selection as the mechanism of evolution but did not know how variations arise, because Mendel's work (unknown to him) explained it. Origin of life: J.B.S. Haldane (1929) suggested life came from inorganic molecules. Stanley L. Miller and Harold C. Urey (1953) built an apparatus with ammonia, methane and hydrogen sulphide (no oxygen) in water at about 100 degrees Celsius with sparks (like lightning) and found after a week that 15% of the carbon had converted to simple compounds including amino acids which make proteins. SPECIATION: formation of a new species when populations are separated and cannot interbreed. Factors: geographical isolation (rivers, mountains), gene flow stopped, genetic drift, natural selection. In asexually reproducing organisms geographical isolation is not the main factor because they do not need a mate; in self-pollinating plants too it is not a major factor. Over time DNA changes accumulate. EVOLUTIONARY RELATIONSHIPS: Characteristics (morphology, body design, e.g. skeletal presence) help to classify and trace relationships. Homologous organs = same basic structure but different functions (forelimbs of frog, lizard, bird, human; the common ancestor). Analogous organs = different origin and structure but similar function (wings of a bat and a bird; the bat's wing is skin stretched over elongated fingers, bird's wing is covered with feathers). Fossils (hardened remains or impressions of dead organisms in rocks) show extinct organisms and evolution; the depth of the rock layer (and radioactive dating such as carbon-14) tells their age; examples shown: ammonite, trilobite, fish fossil (Knightia), dinosaur skull from Narmada valley. Artificial selection: wild cabbage gave cabbage, broccoli, cauliflower, kohlrabi and kale. Molecular phylogeny: comparing DNA of species shows how closely related they are. Evolution should not be equated with 'progress': it is the generation of diversity and shaping by selection; no real progress. Bacteria are the most successful in many environments; humans are not the 'pinnacle'. HUMAN EVOLUTION: all humans belong to one species Homo sapiens, which originated in Africa; groups migrated to West Asia, Central Asia, Eurasia, South Asia, East Asia, then to the Indonesian islands, the Philippines, Australia and via the Bering land to America. Skin colour and other differences are variations; there is no biological basis for 'races'. Methods to trace human evolution: excavating, time-dating, studying fossils, DNA sequencing.",
      "sections": [
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 143)",
          "questions": [
            {
              "id": "sc10c9-s1-1",
              "no": 1,
              "label": "1.",
              "text": "যদি অযৌন প্ৰজনন প্ৰক্ৰিয়াৰে বংশ বিস্তাৰ কৰা কোনো এটা প্ৰজাতিৰ জনসংখ্যা 'A' চাৰিত্ৰিক বৈশিষ্ট্যৰ পৰিমাণ 10% আৰু সেই একে জনসংখ্যাৰ মাজত 'B' চাৰিত্ৰিক বৈশিষ্ট্যৰ পৰিমাণ 60% হয় তেন্তে কোনটো চাৰিত্ৰিক বৈশিষ্ট্য আগতীয়াকৈ উৎপত্তি হৈছিল?"
            },
            {
              "id": "sc10c9-s1-2",
              "no": 2,
              "label": "2.",
              "text": "এটা প্ৰজাতিত সৃষ্টি হোৱা বৈসাদৃশ্যতাৰ চৰিত্ৰবিলাকে কেনেকৈ জীৱক বৰ্তাই ৰাখে?"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 146)",
          "questions": [
            {
              "id": "sc10c9-s2-1",
              "no": 1,
              "label": "1.",
              "text": "মেণ্ডেলে তেখেতৰ পৰীক্ষাৰ যোগেদি বংশানুক্ৰমিকভাৱে প্ৰবাহিত চৰিত্ৰবিলাকৰ কোনটো প্ৰভাৱী (Dominant) আৰু কোনটো অপ্ৰভাৱী (Recessive) তাক কেনেকৈ নিৰ্ণয় কৰিছিল?"
            },
            {
              "id": "sc10c9-s2-2",
              "no": 2,
              "label": "2.",
              "text": "মেণ্ডেলে তেখেতৰ পৰীক্ষাৰ যোগেদি বংশানুক্ৰমিকভাৱে প্ৰবাহিত চৰিত্ৰবিলাক স্বতন্ত্ৰভাৱে প্ৰবাহিত হয় বুলি কেনেকৈ নিৰ্ণয় কৰিছিল?"
            },
            {
              "id": "sc10c9-s2-3",
              "no": 3,
              "label": "3.",
              "text": "\"A\" গ্ৰুপৰ তেজৰ এজন মানুহে \"O\" গ্ৰুপ মানুহক বিয়া কৰালে আৰু তেখেতসকলৰ ছোৱালীৰ তেজৰ গ্ৰুপ হ'ল \"O\"। এই তথ্যৰ পৰা তোমালোকে \"A\" আৰু \"O\" তেজৰ গ্ৰুপৰ কোনটো প্ৰভাৱী তাক ঠাৱৰ কৰিব পাৰিবানে? যদি পাৰা কেনেকৈ আৰু যদি নোৱাৰা কিয় নোৱাৰা?"
            },
            {
              "id": "sc10c9-s2-4",
              "no": 4,
              "label": "4.",
              "text": "মানুহৰ সন্তানৰ লিংগ নিৰ্ধাৰণ কিদৰে কৰা হয়?"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 150)",
          "questions": [
            {
              "id": "sc10c9-s3-1",
              "no": 1,
              "label": "1.",
              "text": "কি কি প্ৰকাৰে কোনো এটা জীৱৰ নিৰ্দিষ্ট এটা চাৰিত্ৰিক বৈশিষ্ট্য তাৰ জনসংখ্যাত ক্ৰমাগতভাৱে বাঢ়ি যায়?"
            },
            {
              "id": "sc10c9-s3-2",
              "no": 2,
              "label": "2.",
              "text": "জীৱৰ জীৱন কালত আৰ্জিত চৰিত্ৰবিলাকৰ তাৰ সতি সন্ততিলৈ কিয় বংশানুক্ৰমিক প্ৰবাহ নঘটে?"
            },
            {
              "id": "sc10c9-s3-3",
              "no": 3,
              "label": "3.",
              "text": "বংশগতি বিজ্ঞানৰ দিশৰ পৰা জীৱিত বাঘৰ সংখ্যা ক্ৰমে হ্ৰাস পাই গৈ থকাটো কিয় চিন্তাৰ বিষয় বুলি ভাৱা?"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 151)",
          "questions": [
            {
              "id": "sc10c9-s4-1",
              "no": 1,
              "label": "1.",
              "text": "নতুন এটা প্ৰজাতিৰ উৎপত্তিৰ কাৰণে কি কি উপাদানে অৱিহণা যোগায়?"
            },
            {
              "id": "sc10c9-s4-2",
              "no": 2,
              "label": "2.",
              "text": "স্ব-পৰাগযোগ ঘটা উদ্ভিদৰ প্ৰজাতিকৰণৰ বাবে ভৌগোলিকভাৱে পৃথকীকৰণ হৈ থকা অৱস্থাটো প্ৰধান কাৰক হ'ব পাৰেনে? যদি পাৰে কিয় পাৰে আৰু যদি নোৱাৰে কিয় নোৱাৰে?"
            },
            {
              "id": "sc10c9-s4-3",
              "no": 3,
              "label": "3.",
              "text": "অযৌন প্ৰক্ৰিয়াৰে বংশ বিস্তাৰ কৰা জীৱৰ বাবে প্ৰজাতিকৰণৰ বাবে ভৌগোলিকভাৱে পৃথকীকৰণ হৈ থকা অৱস্থাটো প্ৰধান কাৰক হ'ব পাৰেনে? যদি পাৰে কিয় পাৰে আৰু যদি নোৱাৰে কিয় নোৱাৰে?"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 156)",
          "questions": [
            {
              "id": "sc10c9-s5-1",
              "no": 1,
              "label": "1.",
              "text": "দুটা প্ৰজাতিৰ মাজত বিৱৰ্তন সম্পৰ্ক স্থাপন কৰিবলৈ ব্যৱহাৰ হোৱা চাৰিত্ৰিক বৈশিষ্ট্য এটাৰ উদাহৰণ দিয়া।"
            },
            {
              "id": "sc10c9-s5-2",
              "no": 2,
              "label": "2.",
              "text": "পখিলাৰ পাখি আৰু বাদুলিৰ ডেউকাক সমসংস্থ অংগ বুলি ক'ব পাৰোনে? কিয় পাৰি বা কিয় নোৱাৰি?"
            },
            {
              "id": "sc10c9-s5-3",
              "no": 3,
              "label": "3.",
              "text": "জীৱাশ্মসমূহ কি? বিৱৰ্তন সম্পৰ্কে জীৱাশ্মসমূহে আমাক কি কয়?"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 158)",
          "questions": [
            {
              "id": "sc10c9-s6-1",
              "no": 1,
              "label": "1.",
              "text": "বিভিন্ন মানুহৰ আকৃতি, বৰ্ণ আৰু অৱয়ৱ ভিন্ন যদিও একেটা প্ৰজাতিত অন্তৰ্ভুক্ত কিয়?"
            },
            {
              "id": "sc10c9-s6-2",
              "no": 2,
              "label": "2.",
              "text": "বেক্টেৰিয়া, মকৰা, মাছ আৰু চিম্পাঞ্জীৰ ভিতৰত কোন প্ৰজাতিৰ জীৱৰ দেহৰ গঠন বিৱৰ্তনৰ দিশত অতি উচ্চস্তৰৰ? কিয় উচ্চ স্তৰ?"
            }
          ]
        },
        {
          "title": "অনুশীলনী",
          "questions": [
            {
              "id": "sc10c9-s7-1",
              "no": 1,
              "label": "1.",
              "text": "মেণ্ডেলৰ পৰীক্ষা মতে মটৰ মাহৰ ওখ গছৰ সৈতে বেঙুনীয়া ফুল আৰু চাপৰ গছৰ সৈতে বগা ফুল, এই দুই জোপাৰ মাজত সংকৰণ ঘটোৱা হ'ল। উৎপাদিত গছবোৰৰ বেঙুনীয়া ফুল হ'ল যদিও আধা সংখ্যক মটৰ মাহৰ গছ চাপৰ হ'ল। ইয়াৰ আভাসত পৈতৃক পুৰুষৰ মটৰ মাহ গছ জোপাৰ তলৰ কোনটো জিনীয় সংযুক্তি (Genetic make up) বৰ্ণনা কৰিব পৰা হ'ব?",
              "parts": [
                "(a) TTWW",
                "(b) TTww",
                "(c) TtWW",
                "(d) TtWw"
              ]
            },
            {
              "id": "sc10c9-s7-2",
              "no": 2,
              "label": "2.",
              "text": "সমসংস্থ অংগৰ এটা উদাহৰণ হ'ল —",
              "parts": [
                "(a) আমাৰ বাহু আৰু কুকুৰৰ আগ ঠেং",
                "(b) আমাৰ দাঁত আৰু হাতীৰ দাঁত",
                "(c) আলু আৰু ঘাঁহৰ শিপা",
                "(d) ওপৰৰ আটাইকেইটা"
              ]
            },
            {
              "id": "sc10c9-s7-3",
              "no": 3,
              "label": "3.",
              "text": "বিৱৰ্তনৰ লগত তলৰ কোনটো সাধাৰণভাৱে জড়িত —",
              "parts": [
                "(a) এজন চীনা স্কুলীয়া ছাত্ৰ",
                "(b) এটা চিম্পাঞ্জী",
                "(c) এটা মকৰা",
                "(d) এটা বেক্টেৰিয়া"
              ]
            },
            {
              "id": "sc10c9-s7-4",
              "no": 4,
              "label": "4.",
              "text": "এটা অধ্যয়নৰ পৰা দেখা গ'ল যে পাতল বৰণৰ চকুৰ ল'ৰা-ছোৱালীৰ মাক-দেউতাকৰ চকুৰ বৰণো পাতল ৰঙৰ হয়। ইয়াৰ ভিত্তিত চকুৰ পাতল ৰঙটো প্ৰভাৱী নে অপ্ৰভাৱী চৰিত্ৰ সেইবিষয়ে মতামত দিব পাৰিবানে? যদি পাৰি কিয় আৰু যদি নোৱাৰি কিয়?"
            },
            {
              "id": "sc10c9-s7-5",
              "no": 5,
              "label": "5.",
              "text": "বিৱৰ্তন আৰু শ্ৰেণীবিভাজনৰ অধ্যয়ন কেনেকৈ পৰস্পৰে পৰস্পৰৰ লগত সংযোগ হৈ আছে?"
            },
            {
              "id": "sc10c9-s7-6",
              "no": 6,
              "label": "6.",
              "text": "উদাহৰণসহ সমসংস্থ আৰু সমবৃত্তিক অংগৰ বিষয়ে ব্যাখ্যা কৰা।"
            },
            {
              "id": "sc10c9-s7-7",
              "no": 7,
              "label": "7.",
              "text": "কুকুৰৰ ৰঙবিলাকৰ প্ৰভাৱী চৰিত্ৰ বিচাৰি উলিওৱাৰ প্ৰতি লক্ষ্য ৰাখি এটা প্ৰকল্পৰ পৰিকল্পনা কৰা।"
            },
            {
              "id": "sc10c9-s7-8",
              "no": 8,
              "label": "8.",
              "text": "বিৱৰ্তন প্ৰক্ৰিয়াত জীৱাশ্মৰ গুৰুত্ব সম্বন্ধে ব্যাখ্যা কৰা।"
            },
            {
              "id": "sc10c9-s7-9",
              "no": 9,
              "label": "9.",
              "text": "কি স্বাক্ষ্যৰ ওপৰত ভিত্তি কৰি অজৈৱিক পদাৰ্থৰ পৰা জীৱৰ উৎপত্তি হৈছে বুলি ভাবিব পাৰি?"
            },
            {
              "id": "sc10c9-s7-10",
              "no": 10,
              "label": "10.",
              "text": "অযৌন প্ৰজননৰ প্ৰক্ৰিয়াতকৈ যৌন প্ৰজননৰ প্ৰক্ৰিয়াৰ দ্বাৰা বেছি বিকাশসহ (viable) ভিন্নতা সৃষ্টি হয় কেনেকৈ ব্যাখ্যা কৰা? ই বিৱৰ্তনত কেনেদৰে প্ৰভাৱ পেলায়?"
            },
            {
              "id": "sc10c9-s7-11",
              "no": 11,
              "label": "11.",
              "text": "কেনেকৈ পিতৃপুৰুষ আৰু মাতৃ পুৰুষ সমান জিনীয় অৱদান অপত্যজনুলৈ হস্তান্তৰ কৰে?"
            },
            {
              "id": "sc10c9-s7-12",
              "no": 12,
              "label": "12.",
              "text": "'কোনো এটা প্ৰজাতিৰ জীৱক ভিন্নতাইহে আৱাদীত জীয়াই থাকিবৰ বাবে সুবিধা কৰি তুলে।' এই উক্তিৰ সৈতে একমতনে? যদি হয় কিয় আৰু যদি নহয় কিয়?"
            }
          ]
        }
      ]
    },
    {
      "no": 10,
      "title": "পোহৰ - প্ৰতিফলন আৰু প্ৰতিসৰণ (Light – Reflection and Refraction)",
      "kind": "প্ৰশ্নাৱলী আৰু অনুশীলনী",
      "words": [
        [
          "প্ৰতিফলন",
          "reflection"
        ],
        [
          "প্ৰতিসৰণ",
          "refraction"
        ],
        [
          "গোলাকাৰ দাপোণ",
          "spherical mirror"
        ],
        [
          "অৱতল দাপোণ",
          "concave mirror"
        ],
        [
          "উত্তল দাপোণ",
          "convex mirror"
        ],
        [
          "মেৰু",
          "pole"
        ],
        [
          "ভাঁজ কেন্দ্ৰ",
          "centre of curvature"
        ],
        [
          "ভাঁজ ব্যাসাৰ্ধ",
          "radius of curvature"
        ],
        [
          "মুখ্য অক্ষ",
          "principal axis"
        ],
        [
          "মুখ্য ফ'কাছ",
          "principal focus"
        ],
        [
          "ফ'কাছ দৈৰ্ঘ্য",
          "focal length"
        ],
        [
          "গৱাক্ষ",
          "aperture"
        ],
        [
          "সৎ প্ৰতিবিম্ব",
          "real image"
        ],
        [
          "অসৎ প্ৰতিবিম্ব",
          "virtual image"
        ],
        [
          "বিবৰ্ধন",
          "magnification"
        ],
        [
          "প্ৰতিসৰণাংক",
          "refractive index"
        ],
        [
          "আপতিত ৰশ্মি",
          "incident ray"
        ],
        [
          "প্ৰতিফলিত ৰশ্মি",
          "reflected ray"
        ],
        [
          "লেন্ছ",
          "lens"
        ],
        [
          "উত্তল লেন্ছ",
          "convex lens"
        ],
        [
          "অৱতল লেন্ছ",
          "concave lens"
        ],
        [
          "আলোক কেন্দ্ৰ",
          "optical centre"
        ],
        [
          "লেন্ছৰ ক্ষমতা",
          "power of a lens"
        ],
        [
          "ডায়'প্টাৰ",
          "dioptre"
        ]
      ],
      "context": "Chapter 10: Light - Reflection and Refraction (পোহৰ - প্ৰতিফলন আৰু প্ৰতিসৰণ). Laws of reflection: (1) angle of incidence = angle of reflection; (2) incident ray, the normal at the point of incidence and the reflected ray lie in the same plane. They hold for all reflecting surfaces including spherical. Image in a plane mirror: virtual, erect, same size as object, as far behind the mirror as the object is in front, laterally inverted. SPHERICAL MIRRORS: part of a hollow sphere. Concave mirror: reflecting surface curved inwards (towards the centre of the sphere); convex mirror: reflecting surface curved outwards. Terms: pole P (centre of the mirror surface), centre of curvature C (centre of the sphere of which the mirror is a part; lies in front of a concave mirror and behind a convex mirror), radius of curvature R (PC), principal axis (line through P and C), aperture (diameter of the reflecting surface; MN), principal focus F (point where rays parallel to principal axis meet after reflection from a concave mirror, or appear to diverge from for a convex mirror), focal length f = PF. For small aperture: R = 2f, i.e. f = R/2. Sunlight focused by a concave mirror on paper burns it (Activity 10.2): the sharp bright spot is the real image of the Sun at the focus. Image formation by a concave mirror (Table 10.1): object at infinity -> image at F, highly diminished (point-sized), real and inverted; object beyond C -> image between F and C, diminished, real, inverted; object at C -> image at C, same size, real, inverted; object between C and F -> image beyond C, enlarged, real, inverted; object at F -> image at infinity, highly enlarged, real, inverted; object between P and F -> image behind the mirror, enlarged, virtual and erect. Uses of concave mirrors: torches, searchlights, vehicle headlights (powerful parallel beam), shaving mirrors, dentists' mirrors (large upright image of teeth), solar furnaces. Convex mirror (Table 10.2): object at infinity -> image at F behind the mirror, highly diminished, point-sized, virtual and erect; object between infinity and P -> image between P and F behind the mirror, diminished, virtual, erect. Uses: rear-view (wing) mirrors of vehicles - always give an erect, diminished image and a wider field of view. Rules for ray diagrams: (i) ray parallel to the principal axis passes through F (concave) or appears to come from F (convex) after reflection; (ii) ray through F (concave) or directed towards F (convex) emerges parallel to the principal axis; (iii) ray through C (or directed towards C) retraces its path; (iv) ray incident at P is reflected making equal angles with the principal axis. New Cartesian sign convention: object always on the left of the mirror; distances parallel to the principal axis measured from the pole P; distances to the right of P (+x) are positive, to the left (-x) negative; heights above the axis positive, below negative. Concave mirror f is negative, convex mirror f is positive. Mirror formula: 1/v + 1/u = 1/f. Magnification m = h'/h = -v/u; negative m = real, inverted image, positive m = virtual, erect image. Worked examples: convex mirror R = +3.00 m, u = -5.00 m gives f = +1.50 m, v = +1.15 m, m = +0.23 (virtual, erect, smaller). Concave mirror f = -15 cm, u = -25 cm, h = 4 cm gives v = -37.5 cm (screen 37.5 cm in front of mirror), h' = -6.0 cm (real, inverted, enlarged). REFRACTION: bending of light when it goes from one transparent medium to another because the speed of light changes. Light going from rarer to denser medium bends towards the normal; from denser to rarer bends away from the normal. Activities: coin in bucket appears raised, pencil in water looks bent, glass slab shifts lines. Rectangular glass slab: emergent ray is parallel to the incident ray but laterally displaced; the angles of incidence and emergence are equal; a ray incident normally goes straight. Laws of refraction: (1) incident ray, refracted ray and normal at the point of incidence lie in the same plane; (2) Snell's law: sin i / sin r = constant (for a given pair of media and given colour). The constant is the refractive index of the second medium with respect to the first. n21 = speed of light in medium 1 / speed in medium 2 = v1/v2. Absolute refractive index n = c/v, where c = 3 x 10^8 m/s in vacuum. Table 10.3 (absolute refractive index): air 1.0003; ice 1.31; water 1.33; alcohol 1.36; kerosene 1.44; fused quartz 1.46; turpentine oil 1.47; benzene 1.50; crown glass 1.52; Canada balsam 1.53; rock salt 1.54; carbon disulphide 1.63; dense flint glass 1.65; ruby 1.71; sapphire 1.77; diamond 2.42. Optically denser = higher refractive index (not the same as mass density; e.g. kerosene is optically denser than water though its mass density is lower). Light travels slower in the optically denser medium. Diamond 2.42 means the speed of light in diamond is 1/2.42 of its speed in air/vacuum. LENSES: transparent material bounded by two surfaces, at least one spherical. Convex (double convex) lens converges parallel rays (converging lens), thicker in the middle; concave (double concave) lens diverges parallel rays (diverging lens), thinner in the middle. Terms: centres of curvature C1, C2, principal axis, optical centre O (a ray through O goes undeviated), aperture, principal foci F1 and F2 (on both sides), focal length f = distance from O to the principal focus. Convex lens (Table 10.4): object at infinity -> image at F2, highly diminished, real, inverted; beyond 2F1 -> between F2 and 2F2, diminished, real, inverted; at 2F1 -> at 2F2, same size, real, inverted; between F1 and 2F1 -> beyond 2F2, enlarged, real, inverted; at F1 -> at infinity, highly enlarged, real, inverted; between F1 and O -> same side as object, enlarged, virtual, erect (magnifying glass). Concave lens (Table 10.5): always gives a virtual, erect, diminished image between the focus F1 and optical centre (for object at infinity image is at F1, highly diminished, point-sized). Ray rules for lenses: ray parallel to the principal axis passes through the second focus F2 (convex) or appears to diverge from F1 (concave); ray through the first focus F1 emerges parallel to the axis (convex); ray through the optical centre goes straight. Sign convention for lenses: same as mirrors, but all distances measured from the optical centre; convex lens f positive, concave lens f negative. Lens formula: 1/v - 1/u = 1/f. Magnification m = h'/h = v/u. Power of a lens P = 1/f (f in metres), SI unit dioptre (D); 1 D is the power of a lens of focal length 1 m. Convex lens has positive power, concave lens negative power. Powers of lenses in contact add: P = P1 + P2 + P3 ... Worked examples: concave lens f = -15 cm, image at v = -10 cm gives u = -30 cm and m = +1/3; convex lens f = +10 cm, h = 2.0 cm, u = -15 cm gives v = +30 cm, m = -2, h' = -4.0 cm. Printing notes for the exercise (anuxilani): Q6 option (b) is printed as '5 cm concave' in the book copy, same as (d); the intended option is 50 cm concave lens (the correct answer is the 5 cm convex lens, option c). Q7 prints focal length 50 cm in this copy (the standard version has 15 cm); answer with the printed value and show the method (object between P and F gives a virtual, erect, enlarged image).",
      "sections": [
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 168)",
          "questions": [
            {
              "id": "sc10c10-s1-1",
              "no": 1,
              "label": "1.",
              "text": "অৱতল দাপোণৰ মুখ্য ফ'কাছৰ সংজ্ঞা দিয়া।"
            },
            {
              "id": "sc10c10-s1-2",
              "no": 2,
              "label": "2.",
              "text": "গোলাকাৰ দাপোণ এখনৰ ভাঁজ ব্যাসাৰ্ধ 20 ছেমি। ইয়াৰ ফ'কাছ দৈৰ্ঘ্য কিমান?"
            },
            {
              "id": "sc10c10-s1-3",
              "no": 3,
              "label": "3.",
              "text": "এখন দাপোণৰ নাম কোৱা, যিখনে থিৰ আৰু বিবৰ্ধিত প্ৰতিবিম্ব গঠন কৰে।"
            },
            {
              "id": "sc10c10-s1-4",
              "no": 4,
              "label": "4.",
              "text": "গাড়ীৰ পিছফালে চোৱা দাপোণ হিচাপে উত্তল দাপোণ কিয় পছন্দ কৰা হয়?"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 171)",
          "questions": [
            {
              "id": "sc10c10-s2-1",
              "no": 1,
              "label": "1.",
              "text": "32 cm ভাঁজ ব্যাসাৰ্ধৰ উত্তল দাপোণ এখনৰ ফ'কাছ দৈৰ্ঘ্য নিৰ্ণয় কৰা।"
            },
            {
              "id": "sc10c10-s2-2",
              "no": 2,
              "label": "2.",
              "text": "অৱতল দাপোণ এখনে ইয়াৰ সন্মুখত 10 cm দূৰত্বত ৰখা বস্তু এটাৰ তিনিগুণে বিবৰ্ধিত সৎ প্ৰতিবিম্ব গঠন কৰে। প্ৰতিবিম্বটোৰ অৱস্থান কি?"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 176)",
          "questions": [
            {
              "id": "sc10c10-s3-1",
              "no": 1,
              "label": "1.",
              "text": "পোহৰৰ ৰশ্মি এডাল বায়ুৰ পৰা হেলনীয়াকৈ পানীত প্ৰৱেশ কৰিছে। পোহৰৰ ৰশ্মিডাল উলম্বৰ ফালে নে উলম্বৰ পৰা আঁতৰলৈ বেঁকা হ'ব? কিয়?"
            },
            {
              "id": "sc10c10-s3-2",
              "no": 2,
              "label": "2.",
              "text": "পোহৰ বায়ুৰ পৰা 1.5 প্ৰতিসৰণাংকৰ কাঁচ মাধ্যমলৈ প্ৰৱেশ কৰিছে। কাঁচত পোহৰৰ দ্ৰুতি কিমান হ'ব? শূন্যত পোহৰৰ দ্ৰুতি 3 × 10⁸ m প্ৰতি ছেকেণ্ড।"
            },
            {
              "id": "sc10c10-s3-3",
              "no": 3,
              "label": "3.",
              "text": "তালিকা 10.3 ৰ পৰা সৰ্বোচ্চ আলোকী ঘনত্বৰ মাধ্যমটো নিৰ্ণয় কৰা। আটাইতকৈ কম আলোকী ঘনত্বৰ মাধ্যমটোও নিৰ্ণয় কৰা।"
            },
            {
              "id": "sc10c10-s3-4",
              "no": 4,
              "label": "4.",
              "text": "তোমাক কেৰাচিন, টাৰপেনটাইন আৰু পানী দিয়া হৈছে। এই মাধ্যম কেইটাৰ কোনটোত পোহৰৰ দ্ৰুতি সৰ্বোচ্চ? তালিকা 10.3 ত দিয়া তথ্য ব্যৱহাৰ কৰা।"
            },
            {
              "id": "sc10c10-s3-5",
              "no": 5,
              "label": "5.",
              "text": "হীৰাৰ প্ৰতিসৰণাংক 2.42। এই উক্তিটোৰ অৰ্থ কি?"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 184)",
          "questions": [
            {
              "id": "sc10c10-s4-1",
              "no": 1,
              "label": "1.",
              "text": "লেন্ছ এখনৰ 1 ডায়'প্টাৰ ক্ষমতাৰ সংজ্ঞা দিয়া।"
            },
            {
              "id": "sc10c10-s4-2",
              "no": 2,
              "label": "2.",
              "text": "উত্তল লেন্ছ এখনে বেজী এটাৰ সৎ আৰু ওলোটা প্ৰতিবিম্ব তাৰ পৰা 50 ছেমি দূৰত্বত গঠন কৰে। যদি প্ৰতিবিম্বৰ আকাৰ লক্ষ্যবস্তুৰ আকাৰৰ সমান হয়, তেন্তে লক্ষ্যবস্তুটো উত্তল লেন্ছৰ সন্মুখত ক'ত ৰখা হৈছিল? নিৰ্ণয় কৰা।"
            },
            {
              "id": "sc10c10-s4-3",
              "no": 3,
              "label": "3.",
              "text": "2 m ফ'কাছ দৈৰ্ঘ্যৰ অৱতল লেন্ছ এখনৰ ক্ষমতা নিৰ্ণয় কৰা।"
            }
          ]
        },
        {
          "title": "অনুশীলনী",
          "questions": [
            {
              "id": "sc10c10-s5-1",
              "no": 1,
              "label": "1.",
              "text": "তলত দিয়া কোনটো পদাৰ্থ লেন্ছ তৈয়াৰ কৰিবলৈ ব্যৱহাৰ কৰিব নোৱাৰি?",
              "parts": [
                "(a) পানী",
                "(b) কাঁচ",
                "(c) প্লাষ্টিক",
                "(d) মৃত্তিকা (clay)"
              ]
            },
            {
              "id": "sc10c10-s5-2",
              "no": 2,
              "label": "2.",
              "text": "অৱতল দাপোণ এখনে গঠন কৰা প্ৰতিবিম্বটো অসৎ, থিৰ আৰু লক্ষ্যবস্তুকৈ ডাঙৰ পোৱা গ'ল। লক্ষ্যবস্তুৰ অৱস্থান ক'ত হ'ব লাগিব?",
              "parts": [
                "(a) মুখ্য ফ'কাছ আৰু ভাঁজ ব্যাসাৰ্ধৰ মাজত",
                "(b) ভাঁজ কেন্দ্ৰত",
                "(c) ভাঁজ কেন্দ্ৰৰ বাহিৰত",
                "(d) দাপোণৰ মেৰু আৰু তাৰ মুখ্য ফ'কাছৰ মাজত"
              ]
            },
            {
              "id": "sc10c10-s5-3",
              "no": 3,
              "label": "3.",
              "text": "লক্ষ্যবস্তুৰ সমান আকাৰৰ সৎ প্ৰতিবিম্ব পাবলৈ হ'লে লক্ষ্যবস্তুটো উত্তল লেন্ছৰ সন্মুখত কোন স্থানত ৰাখিব লাগিব?",
              "parts": [
                "(a) লেন্ছৰ মুখ্য ফ'কাছত",
                "(b) ফ'কাছ দৈৰ্ঘ্যৰ দুগুণ দূৰত্বত",
                "(c) অসীমত",
                "(d) লেন্ছৰ আলোক কেন্দ্ৰ আৰু মুখ্য ফ'কাছৰ মাজত"
              ]
            },
            {
              "id": "sc10c10-s5-4",
              "no": 4,
              "label": "4.",
              "text": "এখন গোলাকাৰ দাপোণ আৰু এখন ক্ষীণ গোলাকাৰ লেন্ছ প্ৰত্যেকৰে ফ'কাছ দৈৰ্ঘ্য –15 cm। দাপোণ আৰু লেন্ছৰ প্ৰকৃতি কেনেকুৱা হ'ব পাৰে?",
              "parts": [
                "(a) দুয়োখন অৱতল",
                "(b) দুয়োখন উত্তল",
                "(c) দাপোণখন অৱতল লেন্ছখন উত্তল",
                "(d) দাপোণখন উত্তল লেন্ছখন অৱতল"
              ]
            },
            {
              "id": "sc10c10-s5-5",
              "no": 5,
              "label": "5.",
              "text": "দাপোণ এখনৰ পৰা যিমানে দূৰত থিয় নোহোৱা লাগে প্ৰতিবিম্বটো সদায় থিৰ হয়। দাপোণখন কেনেকুৱা হ'ব পাৰে?",
              "parts": [
                "(a) সমতল",
                "(b) অৱতল",
                "(c) উত্তল",
                "(d) হয় সমতল নতুবা উত্তল"
              ]
            },
            {
              "id": "sc10c10-s5-6",
              "no": 6,
              "label": "6.",
              "text": "অভিধানত থকা সৰু সৰু আখৰবোৰ পঢ়িবলৈ তুমি কেনে ধৰণৰ লেন্ছ ব্যৱহাৰ কৰিবলৈ বিচাৰিবা?",
              "parts": [
                "(a) 50 cm ফ'কাছ দৈৰ্ঘ্যৰ উত্তল লেন্ছ",
                "(b) 50 cm ফ'কাছ দৈৰ্ঘ্যৰ অৱতল লেন্ছ",
                "(c) 5 cm ফ'কাছ দৈৰ্ঘ্যৰ উত্তল লেন্ছ",
                "(d) 5 cm ফ'কাছ দৈৰ্ঘ্যৰ অৱতল লেন্ছ"
              ]
            },
            {
              "id": "sc10c10-s5-7",
              "no": 7,
              "label": "7.",
              "text": "50 ছেমি ফ'কাছ দৈৰ্ঘ্যৰ অৱতল দাপোণ এখন ব্যৱহাৰ কৰি আমি লক্ষ্যবস্তু এটাৰ থিৰ প্ৰতিবিম্ব পাব বিচাৰিছো। দাপোণৰ পৰা লক্ষ্যবস্তুৰ দূৰত্বৰ পৰিসৰ কিমান হোৱা উচিত? প্ৰতিবিম্বৰ প্ৰকৃতি কি হ'ব? প্ৰতিবিম্বটো লক্ষ্যবস্তুকৈ ডাঙৰ নে সৰু? এই ক্ষেত্ৰত প্ৰতিবিম্ব গঠন দেখুৱাবৰ বাবে এটা ৰশ্মিচিত্ৰ আঁকা।"
            },
            {
              "id": "sc10c10-s5-8",
              "no": 8,
              "label": "8.",
              "text": "তলত দিয়া পৰিস্থিতি সমূহত ব্যৱহাৰ কৰা দাপোণৰ প্ৰকাৰ লিখা —",
              "parts": [
                "(a) গাড়ীৰ হেডলাইট",
                "(b) গাড়ীৰ পিছলৈ চোৱা দাপোণ",
                "(c) সৌৰ ভাতি"
              ]
            },
            {
              "id": "sc10c10-s5-9",
              "no": 9,
              "label": "9.",
              "text": "উত্তল লেন্ছ এখনৰ অৰ্ধাংশ কলা কাগজেৰে ঢাকি দিয়া হ'ল। এই লেন্ছখনে বস্তু এটাৰ সম্পূৰ্ণ প্ৰতিবিম্ব গঠন কৰিবনে? তোমাৰ উত্তৰ পৰীক্ষাৰ যোগেদি প্ৰতিপন্ন কৰা। তোমাৰ পৰ্যবেক্ষণসমূহ ব্যাখ্যা কৰা।"
            },
            {
              "id": "sc10c10-s5-10",
              "no": 10,
              "label": "10.",
              "text": "5 cm দৈৰ্ঘ্যৰ বস্তু এটা 10 cm ফ'কাছ দৈৰ্ঘ্যৰ অভিসাৰী লেন্ছ এখনৰ পৰা 25 cm দূৰত্বত ৰখা হ'ল। ইয়াৰ ৰশ্মিচিত্ৰ আঁকা আৰু গঠিত প্ৰতিবিম্বৰ অৱস্থান, আকাৰ আৰু প্ৰকৃতি নিৰ্ণয় কৰা।"
            },
            {
              "id": "sc10c10-s5-11",
              "no": 11,
              "label": "11.",
              "text": "15 cm ফ'কাছ দৈৰ্ঘ্যৰ অৱতল লেন্ছ এখনে তাৰ পৰা 10 cm দূৰত্বত প্ৰতিবিম্ব এটা গঠন কৰে। লক্ষ্যবস্তুটো লেন্ছৰ পৰা কিমান দূৰত্বত আছে? ৰশ্মিচিত্ৰ আঁকা।"
            },
            {
              "id": "sc10c10-s5-12",
              "no": 12,
              "label": "12.",
              "text": "15 cm ফ'কাছ দৈৰ্ঘ্যৰ উত্তল দাপোণ এখনৰ পৰা 10 cm দূৰত্বত বস্তু এটা ৰখা হ'ল। প্ৰতিবিম্বৰ অৱস্থান আৰু প্ৰকৃতি নিৰ্ণয় কৰা।"
            },
            {
              "id": "sc10c10-s5-13",
              "no": 13,
              "label": "13.",
              "text": "সমতল দাপোণে +1 বিবৰ্ধন দিয়ে। ইয়াৰ অৰ্থ কি?"
            },
            {
              "id": "sc10c10-s5-14",
              "no": 14,
              "label": "14.",
              "text": "30 cm ভাঁজ ব্যাসাৰ্ধৰ উত্তল দাপোণ এখনৰ সন্মুখত 20 cm দূৰত্বত 5 ছেমি দৈৰ্ঘ্যৰ বস্তু এটা ৰখা হ'ল। প্ৰতিবিম্বৰ অৱস্থান, ইয়াৰ প্ৰকৃতি আৰু আকাৰ নিৰ্ণয় কৰা।"
            },
            {
              "id": "sc10c10-s5-15",
              "no": 15,
              "label": "15.",
              "text": "18 cm ফ'কাছ দৈৰ্ঘ্যৰ অৱতল দাপোণ এখনৰ সন্মুখত 27 cm দূৰত্বত 7 cm আকাৰৰ বস্তু এটা ৰখা হৈছে। দাপোণখনৰ পৰা কিমান দূৰত্বত পৰ্দা এখন ৰাখিলে তাত স্পষ্টকৈ গঠন হোৱা প্ৰতিবিম্ব এটা পোৱা যাব? প্ৰতিবিম্বৰ আকাৰ আৰু প্ৰকৃতি নিৰ্ণয় কৰা।"
            },
            {
              "id": "sc10c10-s5-16",
              "no": 16,
              "label": "16.",
              "text": "–2.0 D ক্ষমতাৰ লেন্ছ এখনৰ ফ'কাছ দৈৰ্ঘ্য কিমান? লেন্ছখনৰ প্ৰকৃতি কেনেকুৱা?"
            },
            {
              "id": "sc10c10-s5-17",
              "no": 17,
              "label": "17.",
              "text": "ডাক্তৰে এজনে বিধান দিয়া সংশোধনীমূলক লেন্ছৰ ক্ষমতা +1.5 D। লেন্ছখনৰ ফ'কাছ দৈৰ্ঘ্য নিৰ্ণয় কৰা। এই লেন্ছখন অভিসাৰী নে অপসাৰী?"
            }
          ]
        }
      ]
    },
    {
      "no": 11,
      "title": "মানুহৰ চকু আৰু বাৰেবৰণীয়া পৃথিৱী (The Human Eye and the Colourful World)",
      "kind": "প্ৰশ্নাৱলী আৰু অনুশীলনী",
      "words": [
        [
          "মানুহৰ চকু",
          "human eye"
        ],
        [
          "কৰ্ণিয়া",
          "cornea"
        ],
        [
          "চকুৰ পতা",
          "iris"
        ],
        [
          "চকুৰ মণি",
          "pupil"
        ],
        [
          "চকুৰ লেন্ছ",
          "eye lens"
        ],
        [
          "অক্ষিপট / ৰেটিনা",
          "retina"
        ],
        [
          "নেত্ৰ-স্নায়ু",
          "optic nerve"
        ],
        [
          "চিলিয়াৰী পেশী",
          "ciliary muscles"
        ],
        [
          "নেত্ৰবস",
          "aqueous humour"
        ],
        [
          "নেত্ৰমেদ",
          "vitreous humour"
        ],
        [
          "উপযোজন ক্ষমতা",
          "power of accommodation"
        ],
        [
          "নিকট বিন্দু",
          "near point"
        ],
        [
          "দূৰ বিন্দু",
          "far point"
        ],
        [
          "মায়'পিয়া / নিকট দৃষ্টিগ্ৰস্ততা",
          "myopia"
        ],
        [
          "হাইপাৰমেট্ৰ'পিয়া / দূৰ দৃষ্টিগ্ৰস্ততা",
          "hypermetropia"
        ],
        [
          "প্ৰেছবায়'পিয়া",
          "presbyopia"
        ],
        [
          "ছানি (কেটাৰেক্ট)",
          "cataract"
        ],
        [
          "প্ৰিজম",
          "prism"
        ],
        [
          "বিচ্যুতি কোণ",
          "angle of deviation"
        ],
        [
          "বিচ্ছুৰণ",
          "dispersion"
        ],
        [
          "বৰ্ণালী",
          "spectrum"
        ],
        [
          "বামধেনু",
          "rainbow"
        ],
        [
          "বায়ুমণ্ডলীয় প্ৰতিসৰণ",
          "atmospheric refraction"
        ],
        [
          "বিক্ষেপণ",
          "scattering"
        ]
      ],
      "context": "Chapter 11: The Human Eye and the Colourful World (মানুহৰ চকু আৰু বাৰেবৰণীয়া পৃথিৱী). THE HUMAN EYE: nearly spherical eyeball of diameter about 2.3 cm. Light enters through the transparent cornea (most of the refraction occurs at its outer surface), then aqueous humour, pupil (opening in the iris), the crystalline eye lens (fibrous jelly-like, converging) and vitreous humour, and an inverted real image forms on the retina (light-sensitive screen with rod and cone cells). Retina converts the image to electrical signals sent by the optic nerve to the brain, which interprets them so that we see objects erect. Iris is a dark muscular diaphragm that controls the size of the pupil and so the amount of light: in bright light the pupil contracts, in dim light it dilates. The ciliary muscles change the curvature (and hence focal length) of the eye lens. POWER OF ACCOMMODATION: the ability of the eye lens to adjust its focal length. To see distant objects the ciliary muscles relax, the lens becomes thinner and its focal length increases. To see nearby objects the ciliary muscles contract, the lens becomes thicker (more curved) and its focal length decreases. The least distance of distinct vision (near point) for a young adult with normal vision is about 25 cm. The far point of a normal eye is infinity. The eye cannot focus closer than the near point. DEFECTS OF VISION: (a) Myopia (near-sightedness): can see near objects clearly but not distant ones; the far point is nearer than infinity; the image of a distant object is formed in front of the retina; causes: excessive curvature of the eye lens or elongation of the eyeball; corrected with a concave (diverging) lens of suitable power, whose focal length equals the distance of the far point (f = -far point distance). (b) Hypermetropia (far-sightedness): can see distant objects but not nearby ones; the near point is farther than 25 cm; image of a nearby object forms behind the retina; causes: focal length of the eye lens too long or eyeball too small; corrected with a convex (converging) lens of suitable power. (c) Presbyopia: with age the power of accommodation weakens (ciliary muscles weaken, lens loses flexibility); near point recedes; corrected with bifocal lenses (upper part concave for distant vision, lower part convex for near vision). Cataract: lens becomes milky and cloudy in old age, vision is partly or fully lost; cured by surgery. Contact lenses and surgery are also used. Lens correction (concave) for myopia: lens forms a virtual image of the distant object at the far point of the eye. Eye donation facts in the book: about 35 million blind people in developing countries, about 4.5 million have corneal blindness curable by corneal transplant; eyes should be removed within 4-5 hours after death; eye removal takes only 10-15 minutes; people with spectacles, cataract operation, diabetes, hypertension, asthma can donate; people with AIDS, hepatitis B/C, rabies, leukaemia, tetanus, cholera, meningitis or encephalitis cannot. REFRACTION BY A PRISM: a triangular glass prism has two triangular bases and three rectangular lateral surfaces, inclined to each other; the angle between two lateral faces is the angle of the prism. Light bends towards the normal at the first surface (air to glass) and away from the normal at the second surface (glass to air); the emergent ray is deviated from the incident direction toward the base; this angle is the angle of deviation (angle D). Angles: i = angle of incidence, r = angle of refraction, e = angle of emergence. DISPERSION OF WHITE LIGHT: splitting of white light into its component colours (VIBGYOR: violet, indigo, blue, green, yellow, orange, red) on passing through a prism; the band is the spectrum. Different colours bend at different angles; red bends the least and violet the most (violet has the lowest speed in glass). Isaac Newton first used a prism to get the spectrum; a second inverted prism recombined the colours into white light, so sunlight is made of seven colours. Rainbow: natural spectrum appearing in the sky after rain, formed by dispersion of sunlight by tiny water droplets in the atmosphere; the droplets act like small prisms: refraction and dispersion on entering, internal reflection inside the drop, and refraction again as the light leaves; rainbow is always formed in the direction opposite to the Sun (Sun behind the observer). Also seen in waterfall or fountain spray. ATMOSPHERIC REFRACTION: light from the Sun/stars passes through layers of air of changing optical density, so it bends continuously. Hot air is rarer and has a slightly lower refractive index than cooler air above it; this makes objects seen through the hot air above a fire or radiator appear to shake or waver. Twinkling of stars: starlight is refracted continuously towards the normal as it enters the atmosphere (the refractive index increases with depth); the apparent position of the star is slightly different from its real position (it appears higher), and since the atmosphere is not steady (changing temperature and density) the apparent position keeps changing, and the amount of starlight entering the eye also fluctuates: the star twinkles (sometimes bright, sometimes faint). Planets do not twinkle because they are much nearer and can be regarded as extended sources made of a large number of point-sized sources; the total variation of light from all points averages out to nearly zero, so the twinkling effect cancels. Advance sunrise and delayed sunset about 2 minutes because of atmospheric refraction. SCATTERING OF LIGHT (pages 195-196 are not in the photos; use standard knowledge consistent with page 197): the blue colour of the sky is due to scattering of sunlight by air molecules and fine particles; the atoms/particles of size smaller than the wavelength of visible light scatter shorter wavelengths (blue) more strongly than longer wavelengths (red) (Rayleigh scattering); the Tyndall effect is the scattering of light by colloidal particles. At sunrise and sunset the Sun is near the horizon and light travels a longer path through the atmosphere, most of the blue and shorter wavelengths are scattered away, so the light reaching the eye is mostly red and the Sun looks reddish. At noon the Sun is overhead, the path is shorter and only a little blue/violet is scattered, so the Sun looks white. To an astronaut in space there is no atmosphere to scatter light, so the sky appears dark/black instead of blue. Danger signals are red because red is scattered the least by fog and smoke so it can be seen from far away. Printing note for the exercise: Q5 in this copy shows the near-vision lens power with a minus sign (-1.5 D); the standard NCERT question uses +1.5 D for near vision (hypermetropia). When answering, solve with the value as printed in the question text and mention if the usual version is +1.5 D.",
      "sections": [
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 190)",
          "questions": [
            {
              "id": "sc10c11-s1-1",
              "no": 1,
              "label": "1.",
              "text": "চকুৰ উপযোজন ক্ষমতা কি?"
            },
            {
              "id": "sc10c11-s1-2",
              "no": 2,
              "label": "2.",
              "text": "মায়'পিয়াগ্ৰস্ত চকু থকা মানুহ এজনে 1.2 m তকৈ বেছি দূৰৰ বস্তু স্পষ্টকৈ দেখা নাপায়। যথোচিত দৃষ্টি ঘূৰাই আনিবলৈ কেনেধৰণৰ লেন্ছ ব্যৱহাৰ কৰিব লাগিব?"
            },
            {
              "id": "sc10c11-s1-3",
              "no": 3,
              "label": "3.",
              "text": "স্বাভাৱিক দৃষ্টিৰ এজন মানুহ এজনৰ বাবে দূৰ-বিন্দু আৰু নিকট-বিন্দু কি?"
            },
            {
              "id": "sc10c11-s1-4",
              "no": 4,
              "label": "4.",
              "text": "ছাত্ৰ এজনে শেষৰ বেঞ্চত বহিলে বৰ্ডখন চোৱাত অসুবিধা পায়। ল'ৰাজনে ভোগা বিকাৰটো কি হ'ব পাৰে? ইয়াৰ সংশোধন কেনেকৈ কৰিব পাৰি?"
            }
          ]
        },
        {
          "title": "অনুশীলনী",
          "questions": [
            {
              "id": "sc10c11-s2-1",
              "no": 1,
              "label": "1.",
              "text": "মানুহৰ চকুৱে চকুৰ লেন্ছৰ ফ'কাছ দৈৰ্ঘ্য সালসলনি কৰি বিভিন্ন দূৰত্বত অৱস্থিত বস্তু ফ'কাছ কৰিব পাৰে। ইয়াৰ কাৰণ হ'ল —",
              "parts": [
                "(a) প্ৰেছবায়'পিয়া",
                "(b) উপযোজন ক্ষমতা",
                "(c) নিকট দৃষ্টিগ্ৰস্ততা",
                "(d) দূৰ দৃষ্টিগ্ৰস্ততা"
              ]
            },
            {
              "id": "sc10c11-s2-2",
              "no": 2,
              "label": "2.",
              "text": "মানুহৰ চকুৱে বস্তু এটাৰ প্ৰতিবিম্ব গঠন কৰাৰ স্থান —",
              "parts": [
                "(a) কৰ্ণিয়া (Cornea)",
                "(b) চকুৰ পতা (Iris)",
                "(c) চকুৰ মণি (Pupil)",
                "(d) অক্ষিপট (Retina)"
              ]
            },
            {
              "id": "sc10c11-s2-3",
              "no": 3,
              "label": "3.",
              "text": "নিয়মীয়া দৃষ্টিৰ সদ্য প্ৰাপ্তবয়স্কৰ বাবে স্পষ্টকৈ দেখা ন্যূনতম দূৰত্ব —",
              "parts": [
                "(a) 25 m",
                "(b) 2.5 cm",
                "(c) 25 cm",
                "(d) 2.5 m"
              ]
            },
            {
              "id": "sc10c11-s2-4",
              "no": 4,
              "label": "4.",
              "text": "চকুৰ কি অংগৰ ক্ৰিয়াৰ বাবে চকুৰ লেন্ছৰ ফ'কাছ দৈৰ্ঘ্যৰ পৰিৱৰ্তন হয়?",
              "parts": [
                "(a) চকুৰ মণি",
                "(b) অক্ষিপট",
                "(c) চিলিয়াৰী পেশী",
                "(d) চকুৰ পতা"
              ]
            },
            {
              "id": "sc10c11-s2-5",
              "no": 5,
              "label": "5.",
              "text": "এজন মানুহৰ দূৰ দৃষ্টিগ্ৰস্ততা সংশোধনৰ বাবে –5.5 ডায়'প্টাৰ ক্ষমতাৰ লেন্ছ আৱশ্যক। তেওঁৰ নিকট দৃষ্টিগ্ৰস্ততা সংশোধনৰ বাবে আৱশ্যকীয় লেন্ছৰ ক্ষমতা –1.5 ডায়'প্টাৰ হ'লে (i) দূৰ দৃষ্টিগ্ৰস্ততা (ii) নিকট দৃষ্টিগ্ৰস্ততা সংশোধনৰ বাবে আৱশ্যক হোৱা লেন্ছৰ ফ'কাছ দৈৰ্ঘ্য কিমান?"
            },
            {
              "id": "sc10c11-s2-6",
              "no": 6,
              "label": "6.",
              "text": "নিকট দৃষ্টিগ্ৰস্ত মানুহ এজনৰ দূৰ বিন্দু চকুৰ সন্মুখত 80 cm দূৰত্বত। এই বিকাৰৰ সংশোধনৰ বাবে প্ৰয়োজন হোৱা লেন্ছৰ প্ৰকৃতি কি আৰু ক্ষমতা কিমান?"
            },
            {
              "id": "sc10c11-s2-7",
              "no": 7,
              "label": "7.",
              "text": "দূৰ দৃষ্টিগ্ৰস্ততাৰ সংশোধন দেখুৱাই ৰশ্মিচিত্ৰ অংকন কৰা। দূৰ দৃষ্টিগ্ৰস্ত চকু এটাৰ বাবে নিকট বিন্দু 1 m। এই বিকাৰৰ সংশোধনৰ বাবে প্ৰয়োজন হোৱা লেন্ছৰ ক্ষমতা কিমান? ধৰি লোৱা স্বাভাৱিক চকুৰ বাবে নিকট বিন্দু 25 cm।"
            },
            {
              "id": "sc10c11-s2-8",
              "no": 8,
              "label": "8.",
              "text": "সাধাৰণ চকুৱে এটা 25 cm তকৈ ওচৰত থকা বস্তু দেখা নাপায় কিয়?"
            },
            {
              "id": "sc10c11-s2-9",
              "no": 9,
              "label": "9.",
              "text": "চকুৰ পৰা লক্ষ্যবস্তুৰ দূৰত্ব বঢ়াই নিলে চকুৰ ভিতৰত প্ৰতিবিম্ব দূৰত্বৰ কি হয়?"
            },
            {
              "id": "sc10c11-s2-10",
              "no": 10,
              "label": "10.",
              "text": "তৰাই তিৰবিৰাই কিয়?"
            },
            {
              "id": "sc10c11-s2-11",
              "no": 11,
              "label": "11.",
              "text": "গ্ৰহই তিৰবিৰাই নাথাকে কিয়?"
            },
            {
              "id": "sc10c11-s2-12",
              "no": 12,
              "label": "12.",
              "text": "বাতিপুৱা সূৰ্যক ৰঙচুৱা দেখি কিয়?"
            },
            {
              "id": "sc10c11-s2-13",
              "no": 13,
              "label": "13.",
              "text": "মহাকাশচাৰী এজনে আকাশৰ ৰং নীলাৰ পৰিবৰ্তে কলা দেখে কিয়?"
            }
          ]
        }
      ]
    },
    {
      "no": 12,
      "title": "বিদ্যুৎ (Electricity)",
      "kind": "প্ৰশ্নাৱলী আৰু অনুশীলনী",
      "words": [
        [
          "বিদ্যুৎ প্ৰবাহ",
          "electric current"
        ],
        [
          "বৰ্তনী",
          "circuit"
        ],
        [
          "আধান",
          "charge"
        ],
        [
          "কুলম্ব",
          "coulomb"
        ],
        [
          "এম্পিয়াৰ",
          "ampere"
        ],
        [
          "এমিটাৰ",
          "ammeter"
        ],
        [
          "বিভৱভেদ",
          "potential difference"
        ],
        [
          "ভল্ট",
          "volt"
        ],
        [
          "ভল্টমিটাৰ",
          "voltmeter"
        ],
        [
          "কোষ / বেটেৰী",
          "cell / battery"
        ],
        [
          "প্লাগ চাবি",
          "plug key"
        ],
        [
          "বোধ",
          "resistance"
        ],
        [
          "ওম",
          "ohm"
        ],
        [
          "ওমৰ সূত্ৰ",
          "Ohm's law"
        ],
        [
          "বোধক",
          "resistor"
        ],
        [
          "ৰোধকতা",
          "resistivity"
        ],
        [
          "পৰিৱৰ্তনশীল বোধ / ৰিঅ'ষ্টেট",
          "rheostat"
        ],
        [
          "শ্ৰেণীবদ্ধ সজ্জা",
          "series arrangement"
        ],
        [
          "সমান্তৰাল সজ্জা",
          "parallel arrangement"
        ],
        [
          "সমতুল্য বোধ",
          "equivalent resistance"
        ],
        [
          "তাপীয় ক্ৰিয়া",
          "heating effect"
        ],
        [
          "জুলৰ সূত্ৰ",
          "Joule's law of heating"
        ],
        [
          "ক্ষমতা",
          "power"
        ],
        [
          "ৱাট",
          "watt"
        ],
        [
          "কিলোৱাট ঘণ্টা",
          "kilowatt hour"
        ],
        [
          "ফিউজ",
          "fuse"
        ],
        [
          "ফিলামেণ্ট",
          "filament"
        ],
        [
          "সংকৰ ধাতু",
          "alloy"
        ]
      ],
      "context": "Chapter 12: Electricity (বিদ্যুৎ). Electric current is the rate of flow of electric charge through a cross-section of a conductor: I = Q/t. SI unit of charge is the coulomb (C); 1 C is the charge on about 6 x 10^18 electrons (charge of one electron = 1.6 x 10^-19 C). SI unit of current is the ampere (A): 1 A = 1 C/s. Small currents are in mA (10^-3 A) and microamp (10^-6 A). Current is measured by an ammeter, always connected in SERIES in the circuit. By convention the direction of current is opposite to the direction of electron flow (from the positive terminal to the negative terminal outside the cell). Example 12.1: a filament draws 0.5 A for 10 minutes: Q = It = 0.5 x 600 = 300 C. Number of electrons in 1 C = 1/(1.6 x 10^-19) = 6.25 x 10^18. Drift speed of electrons in a wire is very small, about 1 mm/s; the electric signal travels quickly because the field is set up almost at the speed of light. POTENTIAL DIFFERENCE: charges flow only if there is a potential difference (like water flowing due to a pressure/height difference); a cell or battery creates it through chemical reaction. The potential difference between two points = work done to move a unit charge from one to the other: V = W/Q. SI unit volt (V); 1 V = 1 J/C. A voltmeter measures potential difference and is always connected in PARALLEL across the points. Example 12.2: moving 2 C across 12 V needs W = VQ = 24 J. 6 V battery gives 6 J per coulomb. Circuit diagram symbols (Table 12.1): cell, battery (combination of cells), plug key open ( ) and closed (.), wire joint, wires crossing without joining, electric bulb, resistor (zigzag), variable resistance/rheostat, ammeter (circle A), voltmeter (circle V). OHM'S LAW: at constant temperature the potential difference V across the ends of a metallic wire is directly proportional to the current I through it: V proportional to I, so V/I = R (constant), V = IR. R is resistance, SI unit ohm (Ω): 1 Ω = 1 V/A. V-I graph for a metallic conductor is a straight line through the origin. I = V/R, so current is inversely proportional to resistance (halving R doubles I). A rheostat (variable resistance) is used to regulate current without changing the voltage source. Components of high resistance are poor conductors (resistors); low resistance good conductors. FACTORS: resistance of a conductor depends on (i) its length l (R proportional to l), (ii) its area of cross-section A (R proportional to 1/A), and (iii) the nature of the material. R = ρ l/A where ρ (rho) is the electrical resistivity of the material, SI unit Ω m. Resistivity is characteristic of the material; resistance and resistivity both vary with temperature. Metals and alloys have low resistivity (10^-8 to 10^-6 Ω m); insulators very high (10^12 to 10^17 Ω m). Alloys have higher resistivity than the metals they are made of and do not oxidise (burn) readily at high temperatures, so they are used in heating devices (electric iron, toaster). Tungsten is used for bulb filaments; copper and aluminium for electrical transmission lines. Table 12.2 (resistivity at 20 degrees C, in Ω m): silver 1.60 x 10^-8; copper 1.62 x 10^-8; aluminium 2.63 x 10^-8; tungsten 5.20 x 10^-8; nickel 6.84 x 10^-8; iron 10.0 x 10^-8; chromium 12.9 x 10^-8; mercury 94.0 x 10^-8; manganese 1.84 x 10^-6; alloys: constantan (Cu+Ni) 49 x 10^-6; manganin (Cu+Mn+Ni) 44 x 10^-6; nichrome (Ni+Cr+Mn+Fe) 100 x 10^-6; insulators: glass 10^10 to 10^14; hard rubber 10^13 to 10^16; ebonite 10^15 to 10^17; diamond 10^12 to 10^13; paper (dry) 10^12. Examples: 12.3: bulb of 1200 Ω on 220 V draws 0.18 A; heater of 100 Ω draws 2.2 A. 12.4: heater with V = 60 V and I = 4 A has R = 15 Ω; at 120 V current = 8 A. 12.5: wire 1 m long, R = 26 Ω, diameter 0.3 mm: ρ = RA/l = 1.84 x 10^-6 Ω m (manganese). 12.6: wire of R = 4 Ω; another wire of same material with length l/2 and cross-section 2A has R = 1 Ω. RESISTORS IN SERIES: same current flows through all; total potential difference V = V1 + V2 + V3; equivalent resistance Rs = R1 + R2 + R3 (greater than any individual resistance). Example 12.7: 20 Ω bulb and 4 Ω conductor in series with a 6 V battery: R = 24 Ω, I = 0.25 A, V across bulb = 5 V, across conductor = 1 V. In a series circuit if one component fails the circuit breaks, so household circuits are not wired in series; also different appliances need different currents. RESISTORS IN PARALLEL: same potential difference across each; total current I = I1 + I2 + I3; 1/Rp = 1/R1 + 1/R2 + 1/R3 (equivalent resistance is less than the smallest resistance). Example 12.8: 5 Ω, 10 Ω, 30 Ω across 12 V: currents 2.4 A, 1.2 A, 0.4 A; total I = 4 A; Rp = 3 Ω. Example 12.9: R1 = 10, R2 = 40 in parallel gives 8 Ω; R3 = 30, R4 = 20, R5 = 60 in parallel gives 10 Ω; series total 18 Ω; I with 12 V = 0.67 A. Advantages of parallel connection: each appliance works independently with its own on/off, each gets the same voltage, a fault in one does not break the others, and the total resistance is lower so the required current is available; fairy lights in series fail when one bulb fails. HEATING EFFECT: electrical energy is converted to heat in a resistor. Power P = VI = I²R = V²/R. Heat produced H = I² R t (Joule's law): H proportional to the square of the current, to the resistance, and to the time. With Ohm's law H = VIt. Applications: electric heater, iron, toaster, oven, kettle; the bulb filament (tungsten, melting point 3380 degrees C) becomes white hot and emits light; bulbs are filled with chemically inactive nitrogen and argon to prolong the filament life; most energy is lost as heat. Fuse: a wire of a low melting point material (aluminium, copper, iron, lead) in series; if the current exceeds a safe value the fuse wire heats up, melts and breaks the circuit; fuses of 1 A, 2 A, 3 A, 5 A, 10 A are used at home; for a 1 kW heater on 220 V current is 4.54 A so a 5 A fuse is needed. Connecting wires do not glow because their resistance is very small, so the heat I²Rt produced in them is negligible compared with the heating element of high resistance. Example 12.10: heater at max 840 W and min 360 W on 220 V: I = 3.82 A, R = 57.60 Ω; and I = 1.64 A, R = 134.15 Ω. 12.11: 100 J in 1 s in 4 Ω gives I = 5 A, V = 20 V. ELECTRIC POWER: rate of consumption of electric energy; SI unit watt (W): 1 W = 1 V x 1 A = 1 J/s. Commercial unit of electrical energy is kilowatt-hour (kWh), also called a 'unit': 1 kWh = 3.6 x 10^6 J. Energy = power x time. Example 12.12: bulb on 220 V with 0.50 A has P = 110 W. Example 12.13: 400 W refrigerator for 8 h/day for 30 days uses 96 kWh, cost at Rs 3.00 per kWh = Rs 288.00. Electricity is bought from the electricity board for the energy used to make electrons move, not for the electrons themselves. Printing notes for the exercise (anushilani): Q10 asks how many 176 Ω resistors must be connected in PARALLEL to carry 5 A from a 220 V line (answer 4). Q13 asks the current in the three cases: coil A alone, coil B alone, A and B in series, A and B in parallel (each 24 Ω on 220 V). Page 209 prashnabali in the photo is blurred; its five questions are the standard ones on factors affecting resistance, thick vs thin wire, current when potential difference halves, why alloys are used in heating devices, and iron vs mercury / best conductor from Table 12.2 (best conductor: silver; iron is a better conductor than mercury).",
      "sections": [
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 200)",
          "questions": [
            {
              "id": "sc10c12-s1-1",
              "no": 1,
              "label": "1.",
              "text": "এখন বৈদ্যুতিক বৰ্তনী বুলিলে কি বুজা?"
            },
            {
              "id": "sc10c12-s1-2",
              "no": 2,
              "label": "2.",
              "text": "প্ৰবাহৰ এককৰ সংজ্ঞা দিয়া।"
            },
            {
              "id": "sc10c12-s1-3",
              "no": 3,
              "label": "3.",
              "text": "এক কুলম্ব আধান গঠন কৰিবলৈ প্ৰয়োজন হোৱা ইলেকট্ৰনৰ সংখ্যা গণনা কৰা।"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 202)",
          "questions": [
            {
              "id": "sc10c12-s2-1",
              "no": 1,
              "label": "1.",
              "text": "পৰিবাহীত বিভৱভেদ বৰ্তাই ৰখা সঞ্জুলি এটাৰ নাম লিখা।"
            },
            {
              "id": "sc10c12-s2-2",
              "no": 2,
              "label": "2.",
              "text": "দুটা বিন্দুৰ মাজৰ বিভৱভেদ 1V বুলি ক'লে কি বুজায়?"
            },
            {
              "id": "sc10c12-s2-3",
              "no": 3,
              "label": "3.",
              "text": "6V বেটেৰী এটাৰ মাজেৰে চালিত হওঁতে প্ৰতি কুলম্ব আধানক কিমান শক্তি দিয়া হয়?"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 209)",
          "questions": [
            {
              "id": "sc10c12-s3-1",
              "no": 1,
              "label": "1.",
              "text": "পৰিবাহীৰ বোধ কি কি কাৰকৰ ওপৰত নিৰ্ভৰ কৰে?"
            },
            {
              "id": "sc10c12-s3-2",
              "no": 2,
              "label": "2.",
              "text": "একে পদাৰ্থৰ শকত আৰু সৰু তাঁৰ এডালৰ লগত একে উৎস সংযোগ কৰিলে কোনডালৰ মাজেৰে প্ৰবাহ সহজে চালিত হ'ব? আৰু কিয়?"
            },
            {
              "id": "sc10c12-s3-3",
              "no": 3,
              "label": "3.",
              "text": "ধৰা হ'ল বৈদ্যুতিক উপাদান এটাৰ বোধ ধ্ৰুৱক হৈ আছে আৰু ইয়াৰ দুই মূৰৰ মাজৰ বিভৱভেদ আগৰ মানৰ আধালৈ হ্ৰাস কৰা হ'ল। ইয়াৰ মাজেৰে চালিত প্ৰবাহৰ কি পৰিৱৰ্তন হ'ব?"
            },
            {
              "id": "sc10c12-s3-4",
              "no": 4,
              "label": "4.",
              "text": "পাউৰুটি সেকা বৈদ্যুতিক সঞ্জুলি আৰু বৈদ্যুতিক ইস্ত্ৰিৰ কুণ্ডলী বিশুদ্ধ ধাতুৰ পৰিবৰ্তে সংকৰ ধাতুৰে কিয় তৈয়াৰ কৰা হয়?"
            },
            {
              "id": "sc10c12-s3-5",
              "no": 5,
              "label": "5.",
              "text": "তালিকা 12.2 ৰ পৰা দিয়া তথ্যৰ ভিত্তিত তলৰ প্ৰশ্নসমূহৰ উত্তৰ দিয়া।",
              "parts": [
                "(a) লো আৰু পাৰাৰ ভিতৰত কোনটো অধিক ভাল পৰিবাহী?",
                "(b) কোনটো পদাৰ্থ আটাইতকৈ ভাল পৰিবাহী?"
              ]
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 213)",
          "questions": [
            {
              "id": "sc10c12-s4-1",
              "no": 1,
              "label": "1.",
              "text": "প্ৰতিটোৱে 2V কৈ তিনিটা কোষৰ এটা বেটেৰী, এটা 5 Ω ৰ বোধক, এটা 8 Ω ৰ বোধক, এটা 12 Ω ৰ বোধক আৰু এটা প্লাগ চাবি শ্ৰেণীবদ্ধভাৱে সংযোগ কৰি এটা বৰ্তনীৰ নক্সা অংকন কৰা।"
            },
            {
              "id": "sc10c12-s4-2",
              "no": 2,
              "label": "2.",
              "text": "বোধক কেইটাৰ মাজেৰে যোৱা প্ৰবাহ জুখিবৰ বাবে এটা এমিটাৰ আৰু 12 Ω বোধকটোৰ দুই মূৰৰ মাজৰ বিভৱভেদ জুখিবৰ বাবে এটা ভল্টমিটাৰ সংযোগ কৰি 1 নং প্ৰশ্নত দিয়া বৰ্তনীটো পুনৰ অংকন কৰা। এমিটাৰ আৰু ভল্টমিটাৰৰ পাঠ কি হ'ব?"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 216)",
          "questions": [
            {
              "id": "sc10c12-s5-1",
              "no": 1,
              "label": "1.",
              "text": "নিম্নোক্তবোৰৰ সমান্তৰাল সংযোজন বোধ নিৰ্ণয় কৰা।",
              "parts": [
                "(a) 1 Ω আৰু 10⁶ Ω",
                "(b) 1 Ω, 10³ Ω আৰু 10⁶ Ω"
              ]
            },
            {
              "id": "sc10c12-s5-2",
              "no": 2,
              "label": "2.",
              "text": "100 Ω ৰ এটা বৈদ্যুতিক বাল্ব, 50 Ω ৰ এটা পাউৰুটি সেকা সঞ্জুলি আৰু 500 Ω বোধৰ এটা পানীৰ ফিল্টাৰ 220 V উৎসৰ লগত সমান্তৰালভাৱে সংযোগ কৰা হৈছে। যদি এটা বৈদ্যুতিক ইস্ত্ৰি একেটা উৎসৰ লগত সংযোগ কৰা হয় আৰু যদি ই আন তিনিওটাই লোৱাৰ সমান প্ৰবাহ লয় তেন্তে ইস্ত্ৰিটোৰ বোধ কিমান হ'ব আৰু ইয়াৰ মাজেৰে চালিত প্ৰবাহ কিমান হ'ব?"
            },
            {
              "id": "sc10c12-s5-3",
              "no": 3,
              "label": "3.",
              "text": "এটা বেটেৰীৰ লগত বৈদ্যুতিক সঞ্জুলিবোৰ শ্ৰেণীবদ্ধ সজ্জাত সংযোগ কৰাতকৈ সমান্তৰাল সজ্জাত সংযোগ কৰিলে কি কি সুবিধা হয়?"
            },
            {
              "id": "sc10c12-s5-4",
              "no": 4,
              "label": "4.",
              "text": "2 Ω, 3 Ω আৰু 6 Ω ৰ তিনিটা বোধক কেনেকৈ সংযোগ কৰিলে সিহঁতৰ মুঠ বোধ (a) 4 Ω আৰু (b) 1 Ω পোৱা যাব?"
            },
            {
              "id": "sc10c12-s5-5",
              "no": 5,
              "label": "5.",
              "text": "5 Ω, 8 Ω, 12 Ω আৰু 24 Ω বোধৰ চাৰিটা কুণ্ডলী লগ লগাই পাব পৰা (a) সৰ্বোচ্চ আৰু (b) সৰ্বনিম্ন মুঠ বোধৰ মান কিমান হ'ব?"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 218)",
          "questions": [
            {
              "id": "sc10c12-s6-1",
              "no": 1,
              "label": "1.",
              "text": "বৈদ্যুতিক হিটাৰৰ তাপ উপাদানডাল (heating element) দীপ্ত হয়; কিন্তু সংযোগী তাঁৰবোৰ এনে নহয়, কিয়?"
            },
            {
              "id": "sc10c12-s6-2",
              "no": 2,
              "label": "2.",
              "text": "9600 কুলম্ব আধান 1 ঘণ্টাত 50 V বিভৱভেদৰ মাজেৰে সঞ্চালিত হ'লে, উৎপাদিত তাপৰ পৰিমাণ উলিওৱা।"
            },
            {
              "id": "sc10c12-s6-3",
              "no": 3,
              "label": "3.",
              "text": "20 Ω বোধৰ এটা বৈদ্যুতিক ইস্ত্ৰিয়ে 5 A প্ৰবাহ লয়। 30 ছেকেণ্ডত উৎপন্ন হোৱা তাপৰ পৰিমাণ গণনা কৰা।"
            }
          ]
        },
        {
          "title": "প্ৰশ্নাৱলী (পৃষ্ঠা 220)",
          "questions": [
            {
              "id": "sc10c12-s7-1",
              "no": 1,
              "label": "1.",
              "text": "এটা বৈদ্যুতিক প্ৰবাহে যোগান ধৰা শক্তিৰ হাৰ কিহে নিৰ্ধাৰণ কৰে?"
            },
            {
              "id": "sc10c12-s7-2",
              "no": 2,
              "label": "2.",
              "text": "এটা বৈদ্যুতিক মটৰে 220 V লাইনৰ পৰা 5 A প্ৰবাহ লয়। মটৰটোৰ ক্ষমতা আৰু 2 ঘণ্টাত ই ব্যয় কৰা শক্তি উলিওৱা।"
            }
          ]
        },
        {
          "title": "অনুশীলনী",
          "questions": [
            {
              "id": "sc10c12-s8-1",
              "no": 1,
              "label": "1.",
              "text": "R বোধৰ এডাল তাঁৰ পাঁচটা সমান ভাগলৈ বিভক্ত কৰা হ'ল। এই অংশবোৰ সমান্তৰালভাৱে সংযোগ কৰা হ'ল। যদি সজ্জাটোৰ সমতুল্য বোধ R' হয়, তেতিয়া R/R' অনুপাত হ'ব —",
              "parts": [
                "(a) 1/25",
                "(b) 1/5",
                "(c) 5",
                "(d) 25"
              ]
            },
            {
              "id": "sc10c12-s8-2",
              "no": 2,
              "label": "2.",
              "text": "তলৰ কোনটো ৰাশিয়ে বৈদ্যুতিক ক্ষমতা নিৰ্দেশ নকৰে?",
              "parts": [
                "(a) I²R",
                "(b) IR²",
                "(c) VI",
                "(d) V²/R"
              ]
            },
            {
              "id": "sc10c12-s8-3",
              "no": 3,
              "label": "3.",
              "text": "এটা বৈদ্যুতিক বাল্বত 220 V আৰু 100 W চিহ্নিত কৰা আছে। যেতিয়া ইয়াক 110 V ত ব্যৱহাৰ কৰা হয়, ই লোৱা ক্ষমতা হ'ব —",
              "parts": [
                "(a) 100 W",
                "(b) 75 W",
                "(c) 50 W",
                "(d) 25 W"
              ]
            },
            {
              "id": "sc10c12-s8-4",
              "no": 4,
              "label": "4.",
              "text": "একে পদাৰ্থৰ দুডাল একে দৈৰ্ঘ্যৰ আৰু একে ব্যাসৰ পৰিবাহী তাঁৰ প্ৰথমে শ্ৰেণীবদ্ধ সজ্জাত আৰু পিছত সমান্তৰাল সজ্জাত এটা বৰ্তনীৰ একেটা বিভৱভেদত সংযোগ কৰা হ'ল। শ্ৰেণীবদ্ধ আৰু সমান্তৰাল সজ্জাত সৃষ্টি হোৱা তাপৰ অনুপাত হ'ব —",
              "parts": [
                "(a) 1:2",
                "(b) 2:1",
                "(c) 1:4",
                "(d) 4:1"
              ]
            },
            {
              "id": "sc10c12-s8-5",
              "no": 5,
              "label": "5.",
              "text": "দুটা বিন্দুৰ মাজৰ বিভৱভেদ জুখিবলৈ বৰ্তনী এটাত ভল্টমিটাৰ কেনেকৈ সংযোগ কৰিবা?"
            },
            {
              "id": "sc10c12-s8-6",
              "no": 6,
              "label": "6.",
              "text": "এডাল তামৰ তাঁৰৰ ব্যাস 0.5 mm আৰু ৰোধকতা 1.6 × 10⁻⁸ Ω m। 10 Ω বোধ পাবৰ বাবে এই তাঁৰডালৰ দৈৰ্ঘ্য কিমান হ'ব লাগিব? যদি তাঁৰডালৰ ব্যাস দুগুণ কৰা হ'ল, বোধৰ পৰিবৰ্তন কিমান হ'ব?"
            },
            {
              "id": "sc10c12-s8-7",
              "no": 7,
              "label": "7.",
              "text": "এটা প্ৰদত্ত বোধকৰ মাজেৰে প্ৰবাহিত প্ৰবাহ I ৰ মান আৰু পাৰস্পৰিক বিভৱভেদ V ৰ মান তলত দিয়া হ'ল। V আৰু I ৰ মাজৰ লেখ এটা অংকন কৰা আৰু বোধকটোৰ বোধ উলিওৱা।",
              "table": {
                "head": [
                  "I (এম্পিয়াৰ)",
                  "0.5",
                  "1.0",
                  "2.0",
                  "3.0",
                  "4.0"
                ],
                "rows": [
                  [
                    "V (ভল্ট)",
                    "1.6",
                    "3.4",
                    "6.7",
                    "10.2",
                    "13.2"
                  ]
                ]
              }
            },
            {
              "id": "sc10c12-s8-8",
              "no": 8,
              "label": "8.",
              "text": "যেতিয়া এটা অজ্ঞাত বোধ 12 V ৰ এটা বেটেৰীৰ লগত সংযোগ কৰা হয় তাত 2.5 mA প্ৰবাহ চালিত হয়। বোধকটোৰ বোধ উলিওৱা।"
            },
            {
              "id": "sc10c12-s8-9",
              "no": 9,
              "label": "9.",
              "text": "এটা 9 V বেটেৰীৰ লগত 0.2 Ω, 0.3 Ω, 0.4 Ω, 0.5 Ω আৰু 12 Ω বোধৰ বোধক কেইটা শ্ৰেণীবদ্ধভাৱে সংযোগ কৰা হৈছে। 12 Ω বোধৰ বোধকটোৰ মাজেৰে কিমান প্ৰবাহ চালিত হৈছে?"
            },
            {
              "id": "sc10c12-s8-10",
              "no": 10,
              "label": "10.",
              "text": "176 Ω ৰ কিমানটা বোধক সমান্তৰালভাৱে সংযোগ কৰিলে 220 V ৰ লাইন এটাত 5 A প্ৰবাহ পোৱা যাব?"
            },
            {
              "id": "sc10c12-s8-11",
              "no": 11,
              "label": "11.",
              "text": "প্ৰতিটো 6 Ω ৰ তিনিটা বোধক কেনেদৰে সংযোগ কৰিলে সজ্জাটোৰ সমতুল্য বোধ (i) 9 Ω, আৰু (ii) 4 Ω হ'ব?"
            },
            {
              "id": "sc10c12-s8-12",
              "no": 12,
              "label": "12.",
              "text": "বহুকেইটা বৈদ্যুতিক বাল্ব 220 V লাইনত ব্যৱহাৰৰ বাবে তৈয়াৰ কৰা হৈছে আৰু 10 W ৰে চিহ্নিত কৰা হৈছে। যদি চালিত হোৱা সৰ্বোচ্চ প্ৰবাহ 5 A হয় কিমানটা বাল্ব 220 V লাইনৰ লগত সমান্তৰালভাৱে সংযোগ কৰিব লাগিব?"
            },
            {
              "id": "sc10c12-s8-13",
              "no": 13,
              "label": "13.",
              "text": "220 V লাইনৰ লগত সংযোগ কৰা এটা বৈদ্যুতিক চুলাৰ গৰম ফলিখনৰ দুটা বোধ কুণ্ডলী A আৰু B আছে আৰু প্ৰত্যেকৰে বোধৰ মান 24 Ω, যিকেইটা পৃথকে পৃথকে, শ্ৰেণীবদ্ধভাৱে আৰু সমান্তৰালভাৱে সংযোগ কৰিব পাৰি। এই তিনিও ক্ষেত্ৰত প্ৰবাহ কি হ'ব?"
            },
            {
              "id": "sc10c12-s8-14",
              "no": 14,
              "label": "14.",
              "text": "2 Ω বোধক এটাত ব্যৱহৃত ক্ষমতা তলৰ প্ৰতিটো ক্ষেত্ৰত উলিওৱা (i) 1 Ω আৰু 2 Ω ৰ দুটা বোধক 6 V ৰ বেটেৰী এটাৰ লগত শ্ৰেণীবদ্ধভাৱে, আৰু (ii) 12 Ω আৰু 2 Ω ৰ বোধক এটা 4 V ৰ বেটেৰীৰ লগত সমান্তৰালভাৱে সংযোগ কৰিলে।"
            },
            {
              "id": "sc10c12-s8-15",
              "no": 15,
              "label": "15.",
              "text": "এটা 220 V ত 100 W চিহ্নিত আৰু অন্যটো 220 V ত 60 W চিহ্নিত দুটা বৈদ্যুতিক চাকি বৈদ্যুতিক যোগানৰ লগত সমান্তৰালভাৱে সংযোগ কৰা হৈছে। যদি যোগান বিভৱ 220 V হয়, কিমান প্ৰবাহ লব?"
            },
            {
              "id": "sc10c12-s8-16",
              "no": 16,
              "label": "16.",
              "text": "কোনটোৱে বেছি শক্তি ব্যৱহাৰ কৰিব, এটা 250 W ৰ TV চেট 1 ঘণ্টা চলিলে বা এটা 1200 W ৰ পাউৰুটি সেকা সঞ্জুলি 10 মিনিট চলিলে?"
            },
            {
              "id": "sc10c12-s8-17",
              "no": 17,
              "label": "17.",
              "text": "8 Ω বোধৰ এটা বৈদ্যুতিক চুলাই 2 ঘণ্টা চলোতে মেইনৰ পৰা 15 A প্ৰবাহ লয়। চুলাটোত তাপ উৎপন্ন হোৱা হাৰ উলিওৱা।"
            },
            {
              "id": "sc10c12-s8-18",
              "no": 18,
              "label": "18.",
              "text": "ব্যাখ্যা কৰা :",
              "parts": [
                "(a) বৈদ্যুতিক চাকিত বেছিভাগ টাংষ্টেনৰ ফিলামেণ্ট কিয় ব্যৱহাৰ হয়?",
                "(b) বিদ্যুত তাপীয় সঞ্জুলি যেনে ৰুটি সেকা সঞ্জুলি আৰু ইস্ত্ৰিৰ বিশুদ্ধ ধাতুৰ পৰিবৰ্তে সংকৰধাতু কিয় ব্যৱহাৰ কৰা হয়?",
                "(c) ঘৰুৱা বৰ্তনীবিলাকত শ্ৰেণীবদ্ধ সজ্জা কিয় ব্যৱহাৰ কৰা নহয়?",
                "(d) এডাল পৰিবাহীৰ বোধ ইয়াৰ প্ৰস্থচ্ছেদৰ কালিৰ লগত কিদৰে পৰিবৰ্তন হয়?",
                "(e) বৈদ্যুতিক সৰবৰাহৰ বাবে সাধাৰণতে তাম আৰু এলুমিনিয়াম তাঁৰ কিয় ব্যৱহাৰ কৰা হয়?"
              ]
            }
          ]
        }
      ]
    },
    {
      "no": 13,
      "title": "বিদ্যুত-প্ৰবাহৰ চুম্বকীয় ক্ৰিয়া (Magnetic Effects of Electric Current)",
      "context": "Chapter notes (SEBA Class 10 Science, Chapter 13: Magnetic Effects of Electric Current; in-text questions on pages 224-238, exercise on pages 240-241). Write every answer in simple Assamese (Assamese script), exam-friendly, textbook style: 1 mark = one line, 2 to 3 marks = 3 to 5 lines, 4 to 5 marks = short structured points. Use only the facts listed here; for diagram questions describe the diagram clearly in words (labels and directions).\nKey facts: Oersted (1820) found that a current-carrying wire deflects a compass needle: electricity and magnetism are linked. A compass needle is a small bar magnet; its end pointing north is the north-seeking (north) pole. Like poles repel, unlike poles attract. Magnetic field = region around a magnet where its force is felt; shown by field lines (iron filings pattern). Properties of field lines: they emerge from the north pole and merge at the south pole outside the magnet, and run from south to north inside, so they are closed curves; the direction of the field at a point is the direction a free north pole would move (direction of the compass north pole); closer lines = stronger field; two field lines never cross each other (otherwise the compass needle would show two directions at that point, which is impossible).\nField due to a straight current-carrying wire: concentric circles around the wire in a plane perpendicular to it; field strength increases with current and decreases with distance (circles get larger/farther apart). Right-hand thumb rule: hold the wire in the right hand with the thumb along the current; the curled fingers show the direction of the field lines. (Maxwell's corkscrew rule is the same.) Reversing the current reverses the field. Example 13.1 (book): current flows east to west in a horizontal wire; by the right-hand thumb rule the field lines (in a plane perpendicular to the wire, at any point above or below it) go clockwise when seen from the east and anticlockwise when seen from the west. Circular loop: field lines near the wire are circles that get larger away from it; at the centre of the loop they are straight lines perpendicular to the plane of the loop; every part of the loop gives field in the same direction inside; for n turns the field is n times larger; field at the centre of a circular loop is perpendicular to the plane of the loop. For a clockwise current seen from above (loop on a table), the field inside the loop is downward (into the table) and outside it is upward.\nSolenoid: a coil of many circular turns of insulated copper wire wound like a cylinder. Its field pattern is like a bar magnet: one end behaves as north pole, the other as south pole. Inside the solenoid the field lines are parallel straight lines, so the field is uniform (same at all points). A soft iron core inside makes a strong electromagnet. An electromagnet is made by winding insulated copper wire on a soft iron core. Identifying poles of a solenoid with a bar magnet: bring the north pole of the bar magnet near one end; the end that repels it is the north pole of the solenoid, the end that attracts it is the south pole (repulsion is the sure test).\nForce on a current-carrying conductor in a magnetic field (Ampere's idea; Activity 13.7: aluminium rod AB hung in a horseshoe magnet's field is displaced). The force is largest when the current is perpendicular to the field. Reversing the current or the field reverses the force. Force increases with larger current, stronger magnet, and longer rod (length in the field). Fleming's left-hand rule: stretch the thumb, forefinger and middle finger of the left hand mutually perpendicular; forefinger = direction of the magnetic field, middle finger = direction of the current, thumb = direction of the force (motion). Used in electric motor, loudspeaker, microphone, measuring instruments. Moving charged particle in a field: a proton moving freely in a magnetic field keeps the same mass and speed; its velocity (direction) and momentum change because the force is perpendicular to the motion. Magnetism in medicine: heart and brain produce weak magnetic fields; MRI (magnetic resonance imaging).\nElectric motor: converts electrical energy into mechanical energy. Parts: rectangular coil ABCD, strong permanent magnet (two poles), split-ring commutator (two half rings P and Q), two carbon brushes X and Y, axle, battery. Principle: a current-carrying coil in a magnetic field experiences a force (torque) and rotates. Working: current from the battery goes through brush X into the coil along ABCD; by Fleming's left-hand rule arm AB is pushed down and arm CD is pushed up, so the coil rotates (anticlockwise as in the figure). After half a turn the half ring Q touches brush X and P touches Y, so the current in the coil is reversed (DCBA); the forces on the arms again act in the direction that keeps rotating the coil the same way. Role of the split ring (commutator): it reverses the direction of current in the coil after every half rotation, so the coil keeps rotating in the same direction. Brushes: they connect the rotating split rings to the battery (they carry current to the commutator while the coil rotates). Commercial motors: electromagnet instead of permanent magnet, many turns of coil, soft iron core; coil + core = armature; this increases the power. Motors are used in electric fans, refrigerators, mixers, washing machines, computers, MP3 players, water pumps.\nElectromagnetic induction (Faraday, 1831): a changing magnetic field around a coil induces a current in it. Activities: moving a bar magnet into or out of a coil connected to a galvanometer gives a momentary deflection (opposite directions for in and out, no deflection when the magnet is at rest); a primary coil and a secondary coil: current changing in the primary (switch on/off) induces current in the secondary. Induced current is largest when the direction of motion is perpendicular to the field. Ways to induce current in a coil: (1) move a magnet towards or away from the coil; (2) move the coil near a fixed magnet; (3) change the current in a nearby coil (primary-secondary); (4) rotate the coil in a magnetic field. Fleming's right-hand rule gives the direction of induced current: thumb = direction of motion of the conductor, forefinger = direction of the field, middle finger = direction of induced current (all mutually perpendicular). Galvanometer: detects the presence of current in a circuit; zero in the centre of the scale, deflects left or right according to the direction of current.\nElectric generator: converts mechanical energy into electrical energy; works on electromagnetic induction. Construction: rectangular coil ABCD rotated between the poles of a permanent magnet; ends of the coil joined to two slip rings R1 and R2 that rotate with the axle; two fixed carbon brushes B1 and B2 press on the rings and connect to a galvanometer / external circuit. AC generator: after every half rotation the direction of the induced current reverses (alternating current); in India AC reverses direction every 1/100 s, i.e. frequency 50 Hz. DC generator: uses a split-ring commutator instead of slip rings, so the current in the external circuit is always in one direction. Advantage of AC: can be transmitted over long distances without much energy loss. Sources of direct current: cell, battery, DC generator. Sources of alternating current: AC generators (power stations, dynamo, hydro, thermal, wind and nuclear power plants).\nDomestic electric circuits: India supplies 220 V AC at 50 Hz. Live wire (positive) has red insulation, neutral wire (negative) has black insulation, earth wire has green insulation; potential difference between live and neutral is 220 V. The main supply goes through the pole/underground cable to the house: fuse, electricity meter, main switch, then distribution box to separate circuits: a 5 A circuit for bulbs, fans etc. and a 15 A circuit for heavy appliances like geyser, air cooler, AC. Appliances are connected in parallel so each gets the same 220 V. Earth wire: connected to a metal plate deep in the earth near the house; the metal body of appliances (electric iron, toaster, table fan, refrigerator) is connected to it; it gives a low-resistance path for leakage current so the user does not get an electric shock. Safety devices: fuse, earthing, MCB. Fuse: a wire of a material with low melting point (tin-lead alloy) connected in series; when current exceeds the rated value the wire heats and melts, breaking the circuit and protecting the appliance. Short circuit: when the live and neutral wires touch each other directly (damaged insulation or a fault in the appliance), the resistance becomes very small and the current in the circuit suddenly becomes very large. Overloading: too much current drawn, e.g. many appliances on one socket, or a sudden rise in supply voltage. Precautions against overloading: do not connect too many appliances to one socket; do not connect high-power appliances (geyser, heater) to a 5 A line; use fuse of correct rating; do not use damaged wires; switch off appliances not in use.\nTextbook answer key (Exercise): Q1 (d); Q2 (c); Q3 (a); Q4 (d); Q5 (c); Q6 (a) false, (b) true, (c) true, (d) false; Q10 vertically downward; Q13 (i) the galvanometer shows a momentary deflection in one direction, (ii) it shows a momentary deflection in the opposite direction, (iii) no deflection; Q15 (i) right-hand thumb rule, (ii) Fleming's left-hand rule, (iii) Fleming's right-hand rule. In-text Q (p.231) Q1: velocity and momentum, i.e. options (c) and (d); Q3: upward, option (d). In-text Q (p.229) Q3: option (d). In-text Q (p.237) Q4: the induced current in a coil rotated in a magnetic field changes direction after every half rotation, so the answer is (c). Oven question (p.238 Q2): current drawn I = P/V = 2000 W / 220 V = about 9.1 A, which is more than the 5 A rating, so the circuit is overloaded: the fuse wire will melt and cut off the supply (or wires overheat).",
      "sections": [
        {
          "title": "পাঠভিত্তিক প্ৰশ্ন (In-text Questions, page 224)",
          "questions": [
            {
              "video": "magnetic field of bar magnet compass needle class 10",
              "id": "sc10c13-p224-1",
              "no": 1,
              "text": "দণ্ডচুম্বকৰ কাষলৈ আনিলে দিগদৰ্শন যন্ত্ৰৰ কাঁটাডাল কিয় বিক্ষেপিত হয়?"
            }
          ]
        },
        {
          "title": "পাঠভিত্তিক প্ৰশ্ন (In-text Questions, page 228)",
          "questions": [
            {
              "video": "magnetic field lines properties right hand thumb rule class 10",
              "id": "sc10c13-p228-1",
              "no": 1,
              "text": "এডাল দণ্ডচুম্বকৰ কেউকাষৰ চৌম্বক বলৰেখাবোৰ অংকন কৰা।"
            },
            {
              "video": "magnetic field lines properties right hand thumb rule class 10",
              "id": "sc10c13-p228-2",
              "no": 2,
              "text": "চৌম্বক বলৰেখাৰ ধৰ্মসমূহ তালিকাভুক্ত কৰা।"
            },
            {
              "video": "magnetic field lines properties right hand thumb rule class 10",
              "id": "sc10c13-p228-3",
              "no": 3,
              "text": "দুডাল চৌম্বক বলৰেখাই কিয় পৰস্পৰ কটাকটি কৰিব নোৱাৰে?"
            }
          ]
        },
        {
          "title": "পাঠভিত্তিক প্ৰশ্ন (In-text Questions, page 229-230)",
          "questions": [
            {
              "video": "solenoid magnetic field right hand thumb rule class 10",
              "id": "sc10c13-p229-1",
              "no": 1,
              "text": "এখন টেবুলৰ সমতলত তাঁৰৰ বৃত্তাকাৰ কুণ্ডলী এটা বিবেচনা কৰা। ধৰা হওক, ঘড়ীৰ কাঁটাৰ দিশত ইয়াৰ মাজেদি প্ৰবাহ চালিত হৈছে। কুণ্ডলীটোৰ ভিতৰত আৰু বাহিৰত চৌম্বক ক্ষেত্ৰৰ দিশ উলিয়াবলৈ সোঁহাতৰ নীতি প্ৰয়োগ কৰা।"
            },
            {
              "video": "solenoid magnetic field right hand thumb rule class 10",
              "id": "sc10c13-p229-2",
              "no": 2,
              "text": "এটা প্ৰদত্ত অঞ্চলত চৌম্বক ক্ষেত্ৰৰ প্ৰকৃতি সুষম। ইয়াক প্ৰদৰ্শন কৰি চিত্ৰ অংকন কৰা।"
            },
            {
              "video": "solenoid magnetic field right hand thumb rule class 10",
              "id": "sc10c13-p229-3",
              "no": 3,
              "text": "শুদ্ধ উত্তৰ বাছি উলিওৱা। প্ৰবাহযুক্ত দীঘল চ'লেনইড এটাৰ ভিতৰত চৌম্বক ক্ষেত্ৰ",
              "parts": [
                "(a) শূন্য",
                "(b) ইয়াৰ প্ৰান্তৰ ফালে ক্ৰমে কমি যায়।",
                "(c) ইয়াৰ প্ৰান্তৰ ফালে ক্ৰমে বাঢ়ি যায়।",
                "(d) সকলো বিন্দুতে একে থাকে।"
              ]
            }
          ]
        },
        {
          "title": "পাঠভিত্তিক প্ৰশ্ন (In-text Questions, page 231-232)",
          "questions": [
            {
              "video": "fleming's left hand rule force on current carrying conductor class 10",
              "id": "sc10c13-p231-1",
              "no": 1,
              "text": "চৌম্বক ক্ষেত্ৰত মুক্তভাৱে গতি কৰা অৱস্থাত প্ৰ'টন এটাৰ নিম্নোক্ত কোনটো ধৰ্ম সলনি হ'ব পাৰে? (ইয়াত এটাতকৈ বেছি শুদ্ধ উত্তৰ থাকিব পাৰে)",
              "parts": [
                "(a) ভৰ",
                "(b) দ্ৰুতি",
                "(c) বেগ",
                "(d) ভৰবেগ"
              ]
            },
            {
              "video": "fleming's left hand rule force on current carrying conductor class 10",
              "id": "sc10c13-p231-2",
              "no": 2,
              "text": "কাৰ্যকলাপ 13.7 ত AB দণ্ডৰ সৰণ কেনেদৰে প্ৰভাৱিত হ'ব যদি (i) AB দণ্ডত প্ৰবাহ বৃদ্ধি কৰা হয়, (ii) পূৰ্বতকৈ অধিক শক্তিশালী অশ্ব-খুৰা চুম্বক ব্যৱহাৰ কৰা হয়, আৰু (iii) AB দণ্ডৰ দৈৰ্ঘ্য বৃদ্ধি কৰা হয়?",
              "context": "Activity 13.7 in the textbook: an aluminium rod AB (about 5 cm) is suspended by two connecting wires in the field of a strong horseshoe magnet (north pole above, south pole below, field vertical) and current is passed through it from B to A; the rod is displaced (forced out of the magnet); reversing the current reverses the displacement."
            },
            {
              "video": "fleming's left hand rule force on current carrying conductor class 10",
              "id": "sc10c13-p231-3",
              "no": 3,
              "text": "পশ্চিম দিশলৈ উৎক্ষেপিত ধনাত্মক আধানেৰে আহিত কণা এটা (আলফা-কণা) চৌম্বক ক্ষেত্ৰ এখনত উত্তৰ দিশলৈ বিচ্যুত হ'ল। চৌম্বক ক্ষেত্ৰৰ দিশ হ'ব—",
              "parts": [
                "(a) দক্ষিণমুৱা",
                "(b) পূবমুৱা",
                "(c) নিম্নমুখী",
                "(d) ঊৰ্ধ্বমুখী"
              ]
            }
          ]
        },
        {
          "title": "পাঠভিত্তিক প্ৰশ্ন (In-text Questions, page 233)",
          "questions": [
            {
              "video": "electric motor working split ring commutator class 10",
              "id": "sc10c13-p233-1",
              "no": 1,
              "text": "ফ্লেমিঙৰ বাওঁহাতীয়া নিয়মটো লিখা।"
            },
            {
              "video": "electric motor working split ring commutator class 10",
              "id": "sc10c13-p233-2",
              "no": 2,
              "text": "বৈদ্যুতিক মটৰৰ মূলনীতিটো কি?"
            },
            {
              "video": "electric motor working split ring commutator class 10",
              "id": "sc10c13-p233-3",
              "no": 3,
              "text": "বৈদ্যুতিক মটৰত ফলা আঙঠিৰ ভূমিকা কি?"
            }
          ]
        },
        {
          "title": "পাঠভিত্তিক প্ৰশ্ন (In-text Questions, page 236)",
          "questions": [
            {
              "video": "electromagnetic induction faraday galvanometer class 10",
              "id": "sc10c13-p236-1",
              "no": 1,
              "text": "কুণ্ডলীত প্ৰবাহ আৱিষ্ট কৰা বিভিন্ন উপায়বোৰ ব্যাখ্যা কৰা।"
            }
          ]
        },
        {
          "title": "পাঠভিত্তিক প্ৰশ্ন (In-text Questions, page 237)",
          "questions": [
            {
              "video": "electric generator AC DC class 10",
              "id": "sc10c13-p237-1",
              "no": 1,
              "text": "এটা বৈদ্যুতিক জেনেৰেটৰৰ মূলনীতি লিখা।"
            },
            {
              "video": "electric generator AC DC class 10",
              "id": "sc10c13-p237-2",
              "no": 2,
              "text": "প্ৰত্যক্ষ প্ৰবাহৰ উৎস কেইটামানৰ নাম লিখা।"
            },
            {
              "video": "electric generator AC DC class 10",
              "id": "sc10c13-p237-3",
              "no": 3,
              "text": "পৰিবৰ্তী প্ৰবাহ কোনবিলাক উৎসই উৎপন্ন কৰে?"
            },
            {
              "video": "electric generator AC DC class 10",
              "id": "sc10c13-p237-4",
              "no": 4,
              "text": "শুদ্ধটো বাছি উলিওৱা। তামৰ তাঁৰৰ আয়তাকাৰ কুণ্ডলী এটা চৌম্বক ক্ষেত্ৰ এখনত ঘূৰোৱা হৈছে। আৱিষ্ট প্ৰবাহৰ দিশ প্ৰতি —",
              "parts": [
                "(a) দুপাকত সলনি হ'ব।",
                "(b) এপাকত সলনি হ'ব।",
                "(c) আধা পাকত সলনি হ'ব।",
                "(d) এপাকৰ চাৰিভাগৰ এভাগত সলনি হ'ব।"
              ]
            }
          ]
        },
        {
          "title": "পাঠভিত্তিক প্ৰশ্ন (In-text Questions, page 238)",
          "questions": [
            {
              "video": "domestic electric circuit fuse earthing short circuit overloading class 10",
              "id": "sc10c13-p238-1",
              "no": 1,
              "text": "বৈদ্যুতিক বৰ্তনী আৰু সঁজুলিত সাধাৰণতে ব্যৱহাৰ হোৱা দুটা নিৰাপত্তা ব্যৱস্থাৰ নাম লিখা।"
            },
            {
              "video": "domestic electric circuit fuse earthing short circuit overloading class 10",
              "id": "sc10c13-p238-2",
              "no": 2,
              "text": "এটা বৈদ্যুতিক ওভেনৰ ক্ষমতা 2 kW আৰু ইয়াক 5 A প্ৰবাহ ক্ষমতাৰ ঘৰুৱা বৰ্তনী এটাৰ (220 V ৰ) লগত সংযোগ কৰা হৈছে। কি ফলাফল তুমি আশা কৰিবা? আলোচনা কৰা।"
            },
            {
              "video": "domestic electric circuit fuse earthing short circuit overloading class 10",
              "id": "sc10c13-p238-3",
              "no": 3,
              "text": "ঘৰুৱা বৈদ্যুতিক বৰ্তনীবোৰক অত্যধিক বোজাৰ পৰা ৰক্ষা কৰিবলৈ কি সাৱধানতা ল'বা?"
            }
          ]
        },
        {
          "title": "অনুশীলনী (Exercises, pages 240-241)",
          "questions": [
            {
              "video": "magnetic effects of electric current class 10 exercise",
              "id": "sc10c13-ex-1",
              "no": 1,
              "text": "তলৰ কোনটোৱে এডাল পোন, দীঘল পৰিবাহীৰ ওচৰৰ চৌম্বক ক্ষেত্ৰ শুদ্ধভাৱে বৰ্ণনা কৰে?",
              "parts": [
                "(a) ক্ষেত্ৰখন তাঁৰডালৰ লম্ব সৰল ৰেখাৰে গঠিত।",
                "(b) ক্ষেত্ৰখন তাঁৰডালৰ সমান্তৰাল সৰল ৰেখাৰে গঠিত।",
                "(c) ক্ষেত্ৰখন তাঁৰডালৰ পৰা ওলোৱা কিছুমান পৰিধিমুখী (radial) ৰেখাৰে গঠিত।",
                "(d) ক্ষেত্ৰখন তাঁৰডালত কেন্দ্ৰ থকা এককেন্দ্ৰিক বৃত্তৰে গঠিত।"
              ]
            },
            {
              "video": "magnetic effects of electric current class 10 exercise",
              "id": "sc10c13-ex-2",
              "no": 2,
              "text": "বিদ্যুৎ আৱেশৰ পৰিঘটনা হৈছে",
              "parts": [
                "(a) বস্তু আহিতকৰণৰ প্ৰক্ৰিয়া",
                "(b) কুণ্ডলীত চালিত প্ৰবাহে চৌম্বক ক্ষেত্ৰ সৃষ্টি কৰা প্ৰক্ৰিয়া",
                "(c) চুম্বক আৰু কুণ্ডলীৰ মাজৰ আপেক্ষিক গতিৰ বাবে এটা কুণ্ডলীত আৱিষ্ট প্ৰবাহ সৃষ্টি হোৱাৰ প্ৰক্ৰিয়া",
                "(d) বৈদ্যুতিক মটৰৰ কুণ্ডলীৰ ঘূৰ্ণনৰ প্ৰক্ৰিয়া"
              ]
            },
            {
              "video": "magnetic effects of electric current class 10 exercise",
              "id": "sc10c13-ex-3",
              "no": 3,
              "text": "বৈদ্যুতিক প্ৰবাহ উৎপন্ন কৰা সঁজুলিক",
              "parts": [
                "(a) জেনেৰেটৰ বোলা হয়।",
                "(b) গেলভেনমিটাৰ বোলা হয়।",
                "(c) এমিটাৰ বোলা হয়।",
                "(d) মটৰ বোলা হয়।"
              ]
            },
            {
              "video": "magnetic effects of electric current class 10 exercise",
              "id": "sc10c13-ex-4",
              "no": 4,
              "text": "পৰিবৰ্তী প্ৰবাহ জেনেৰেটৰ আৰু প্ৰত্যক্ষ প্ৰবাহ জেনেৰেটৰৰ মাজৰ আৱশ্যকীয় পাৰ্থক্যটো হৈছে",
              "parts": [
                "(a) পৰিবৰ্তী প্ৰবাহ জেনেৰেটৰত বিদ্যুৎ চুম্বক থাকে কিন্তু প্ৰত্যক্ষ প্ৰবাহ জেনেৰেটৰত স্থায়ী চুম্বক থাকে।",
                "(b) প্ৰত্যক্ষ প্ৰবাহ জেনেৰেটৰে উচ্চ বিভৱ ভেদ উৎপন্ন কৰে।",
                "(c) পৰিবৰ্তী প্ৰবাহ জেনেৰেটৰে উচ্চ বিভৱ ভেদ উৎপন্ন কৰে।",
                "(d) পৰিবৰ্তী প্ৰবাহ জেনেৰেটৰত ফলা আঙঠি থাকে কিন্তু প্ৰত্যক্ষ প্ৰবাহ জেনেৰেটৰত এটা দিক্ পৰিবৰ্তক থাকে।"
              ]
            },
            {
              "video": "magnetic effects of electric current class 10 exercise",
              "id": "sc10c13-ex-5",
              "no": 5,
              "text": "হ্ৰস্ববৰ্তনী (Short Circuit) হোৱাৰ সময়ত বৰ্তনীটোত প্ৰবাহ",
              "parts": [
                "(a) বুজন পৰিমাণে কমি যায়।",
                "(b) সলনি নহয়।",
                "(c) বুজন পৰিমাণে বৃদ্ধি পায়।",
                "(d) অবিৰতভাৱে সলনি হয়।"
              ]
            },
            {
              "video": "magnetic effects of electric current class 10 exercise",
              "id": "sc10c13-ex-6",
              "no": 6,
              "text": "তলৰ উক্তিসমূহ শুদ্ধ নে ভুল কোৱা।",
              "parts": [
                "(a) এটা বৈদ্যুতিক মটৰে যান্ত্ৰিক শক্তিক বৈদ্যুতিক শক্তিলৈ ৰূপান্তৰ কৰে।",
                "(b) এটা বৈদ্যুতিক জেনেৰেটৰে বিদ্যুৎ-চুম্বকীয় আৱেশৰ মূলনীতি অনুসৰি কাৰ্য সম্পাদন কৰে।",
                "(c) এডাল দীঘল বৃত্তাকাৰ প্ৰবাহযুক্ত পৰিবাহীৰ কেন্দ্ৰত চৌম্বক ক্ষেত্ৰখন সমান্তৰাল সৰল ৰেখা হ'ব।",
                "(d) সেউজীয়া অন্তৰকযুক্ত তাঁৰক সাধাৰণতে বৈদ্যুতিক যোগানৰ সজীৱ তাঁৰ বোলে।"
              ]
            },
            {
              "video": "magnetic effects of electric current class 10 exercise",
              "id": "sc10c13-ex-7",
              "no": 7,
              "text": "চৌম্বক ক্ষেত্ৰ উৎপন্ন কৰা দুটা পদ্ধতি উল্লেখ কৰা।"
            },
            {
              "video": "magnetic effects of electric current class 10 exercise",
              "id": "sc10c13-ex-8",
              "no": 8,
              "text": "চ'লেনইডে কেনেদৰে চুম্বকৰ দৰে আচৰণ কৰে? এডাল দণ্ডচুম্বকৰ সহায়ত তুমি প্ৰবাহযুক্ত চ'লেনইড এটাৰ উত্তৰ মেৰু আৰু দক্ষিণ মেৰু নিৰ্ণয় কৰিব পাৰিবানে? ব্যাখ্যা কৰা।"
            },
            {
              "video": "magnetic effects of electric current class 10 exercise",
              "id": "sc10c13-ex-9",
              "no": 9,
              "text": "চৌম্বক ক্ষেত্ৰত স্থাপন কৰা প্ৰবাহযুক্ত পৰিবাহী এডালে অনুভৱ কৰা বল কেতিয়া সৰ্বোচ্চ হয়?"
            },
            {
              "video": "magnetic effects of electric current class 10 exercise",
              "id": "sc10c13-ex-10",
              "no": 10,
              "text": "ধৰা হওক তুমি কোঠা এটাত বেৰৰ ফালে পিঠি দি বহি আছা। ইলেকট্ৰনৰ কিৰণ এডাল পিছফালৰ বেৰৰ পৰা সমুখৰ বেৰলৈ অনুভূমিকভাৱে আহিছে। এই কিৰণডাল শক্তিশালী চুম্বকৰ দ্বাৰা সোঁফালে বিচ্যুত হৈছে। চৌম্বক ক্ষেত্ৰৰ দিশ কি হ'ব?"
            },
            {
              "video": "magnetic effects of electric current class 10 exercise",
              "id": "sc10c13-ex-11",
              "no": 11,
              "text": "বৈদ্যুতিক মটৰৰ চিহ্নিত চিত্ৰ অংকন কৰা। ইয়াৰ মূলনীতি আৰু কাৰ্যপ্ৰণালী ব্যাখ্যা কৰা। বৈদ্যুতিক মটৰত ফলা আঙঠিৰ কাম কি?"
            },
            {
              "video": "magnetic effects of electric current class 10 exercise",
              "id": "sc10c13-ex-12",
              "no": 12,
              "text": "বৈদ্যুতিক মটৰ ব্যৱহৃত হোৱা কেইবিধমান সঁজুলিৰ নাম লিখা।"
            },
            {
              "video": "magnetic effects of electric current class 10 exercise",
              "id": "sc10c13-ex-13",
              "no": 13,
              "text": "অন্তৰিত তামৰ তাঁৰৰ কুণ্ডলী এটা গেলভেনমিটাৰ এটাৰ লগত সংযোগ কৰা হৈছে। যদি এডাল দণ্ডচুম্বক (i) কুণ্ডলীৰ ভিতৰলৈ ঠেলি দিয়ে, (ii) কুণ্ডলীৰ ভিতৰৰ পৰা আঁতৰাই আনে, (iii) কুণ্ডলীৰ অন্তৰ্ভাগত স্থিতিশীল অৱস্থাত ৰাখে, তেন্তে কি হ'ব?"
            },
            {
              "video": "magnetic effects of electric current class 10 exercise",
              "id": "sc10c13-ex-14",
              "no": 14,
              "text": "দুটা বৃত্তাকাৰ কুণ্ডলী A আৰু B পৰস্পৰ ওচৰা-ওচৰিকৈ ৰখা হৈছে। A কুণ্ডলীত প্ৰবাহ পৰিৱৰ্তন হ'লে B কুণ্ডলীত প্ৰবাহ আৱিষ্ট হ'বনে? কাৰণ দৰ্শোৱা।"
            },
            {
              "video": "magnetic effects of electric current class 10 exercise",
              "id": "sc10c13-ex-15",
              "no": 15,
              "text": "(i) প্ৰবাহযুক্ত পোন পৰিবাহীৰ কেউকাষে সৃষ্টি হোৱা চৌম্বক ক্ষেত্ৰৰ, (ii) চৌম্বক ক্ষেত্ৰ এখনৰ লম্বভাৱে স্থাপন কৰা প্ৰবাহযুক্ত পোন পৰিবাহী এডালে অনুভৱ কৰা বলৰ, আৰু (iii) চৌম্বক ক্ষেত্ৰ এখনত ঘূৰাওঁতে কুণ্ডলী এটাত আৱিষ্ট হোৱা প্ৰবাহৰ দিশ নিৰ্ণয় কৰাৰ নিয়ম উল্লেখ কৰা।"
            },
            {
              "video": "magnetic effects of electric current class 10 exercise",
              "id": "sc10c13-ex-16",
              "no": 16,
              "text": "চিহ্নিত চিত্ৰৰ সহায়ত এটা বৈদ্যুতিক মটৰৰ মূলনীতি আৰু কাৰ্যপ্ৰণালী বৰ্ণনা কৰা। ইয়াত ব্ৰাছদুডালৰ কাম কি?"
            },
            {
              "video": "magnetic effects of electric current class 10 exercise",
              "id": "sc10c13-ex-17",
              "no": 17,
              "text": "এটা বৈদ্যুতিক হ্ৰস্ববৰ্তনী (Short Circuit) কেতিয়া সংঘটিত হয়?"
            },
            {
              "video": "magnetic effects of electric current class 10 exercise",
              "id": "sc10c13-ex-18",
              "no": 18,
              "text": "ভূমি সংলগ্ন তাঁৰৰ কাম কি? ধাতুৰ সঁজুলিবোৰত ভূমি সংলগ্ন কৰাৰ প্ৰয়োজন কিয়?"
            }
          ]
        }
      ]
    },
    {
      "no": 14,
      "title": "শক্তিৰ উৎসসমূহ (Sources of Energy)",
      "context": "Chapter notes (SEBA Class 10 Science, Chapter 14: Sources of Energy; in-text questions on pages 243-254, exercise on pages 254-255). Write every answer in simple Assamese (Assamese script), exam-friendly, textbook style: 1 mark = one line, 2 to 3 marks = 3 to 5 lines, 4 to 5 marks = short structured points. Use only the facts listed here.\nKey facts: A good source of energy: does a large amount of work per unit volume or mass, is easily accessible, is easy to store and transport, and is economical. A good fuel: high calorific value (heat produced per unit mass), burns without much smoke / harmful gases, easily available, easy to store and transport, cheap, burns at a moderate rate with controlled ignition.\nConventional sources: fossil fuels (coal, petroleum, natural gas), thermal power plants, hydro power plants, wood. Fossil fuels were formed over millions of years from the remains of living organisms; they are non-renewable and will be exhausted (petroleum in about 40 years and coal in about 200 years as estimated in the book), so we should conserve them. Disadvantages of fossil fuels: burning causes air pollution (oxides of carbon, nitrogen and sulphur; the oxides of sulphur and nitrogen are acidic oxides that cause acid rain damaging water and soil resources); carbon dioxide gives the greenhouse effect and global warming; they are non-renewable and limited in stock. Efficiency of burning can be improved and pollution reduced by technology (e.g. cleaner burning, removing harmful gases from the exhaust). Thermal power plant: fuel (coal or oil) is burnt to heat water into steam, the steam turns a turbine and the turbine runs a generator to make electricity; it is called thermal because heat is produced by burning fuel and converted into electricity; plants are set up near coal or oil fields because transporting electricity is easier than transporting coal or petroleum. Hydro power plant: kinetic energy of flowing water or potential energy of water stored at a height is converted into electricity; dams are built across rivers to store water in a reservoir; water falls through pipes onto turbines that turn the generator; hydropower is renewable, India gets about one fourth of its electricity from it (figure 14.1). Problems of big dams: they can be built only at limited places, mostly hilly areas; submerge large areas of agricultural land and forests, destroy ecosystems; submerged vegetation rots anaerobically and releases methane (a greenhouse gas); people living there are displaced and rehabilitation is a big problem.\nImproved technology for conventional sources: Bio-mass: wood, cow dung, agricultural waste (plant and animal products) used as fuel; it produces much smoke and little heat; efficiency is improved by making charcoal (wood burnt in limited oxygen: water and volatile substances are driven off, charcoal burns without flames, is almost smokeless and has a higher heating capacity). Bio-gas (gobar gas): cow dung, plant waste, sewage decomposed by anaerobic micro-organisms in a closed digester without oxygen; main constituent methane (up to about 75%), also carbon dioxide, hydrogen and hydrogen sulphide; burns without smoke, leaves no residue like ash, high heating capacity; used for cooking and lighting; the leftover slurry is a good manure rich in nitrogen and phosphorus; it also safely disposes of waste and sewage. Biomass is a renewable source. Wind energy: kinetic energy of wind turns the blades of a windmill, which drive a turbine and generator; a wind energy farm has many windmills; a wind farm needs wind speed above 15 km/h; needs about 2 hectares of land per 1 MW; the cost of setting up is high; limited to certain places; needs storage cells for steady supply; also storms and cyclones can damage the towers; Denmark gets about 25% of its electricity from wind; Germany ranks first and India fifth in wind power; India's potential is about 45,000 MW; the largest wind farm is near Kanyakumari (Tamil Nadu), 380 MW. Traditional use of wind and flowing water has been improved (windmills to wind turbines; water wheels to modern hydro turbines).\nAlternative (non-conventional) sources. Solar energy: the Sun radiates a huge amount of energy; the solar constant is about 1.4 kJ per second per square metre (1.4 kW/m2) at the outer edge of the atmosphere; black surfaces absorb more heat than white or shining ones. Solar cooker: a box painted black inside with a glass sheet on top and a reflector mirror; the glass lid traps heat (greenhouse effect); a plane mirror reflector used in box cookers; a concave mirror is the best for a solar cooker / for concentrating sunlight because it converges (focuses) the sun's rays to a point, giving a high temperature; a plane mirror does not concentrate and a convex mirror diverges the rays. Solar water heater uses the same principle. Limitations: they work only in sunshine and cannot be used on cloudy days or at night, and some places have little sun. Solar cell: converts solar energy directly into electricity; a typical cell gives 0.5-1 V and about 0.7 W; many cells joined make a solar cell panel; advantages: no moving parts, little maintenance, work without focussing devices, can be installed in remote areas, long life; limitations: manufacture is costly (silicon of high grade, silver for connections), cost of panels is high; uses: artificial satellites, Mars orbiters, space probes, radio and wireless transmission, TV relay stations in remote areas, traffic signals, calculators, toys.\nEnergy from the sea: tidal energy: the rise and fall of sea level due to the gravitational pull of the moon; a dam is built across a narrow opening to the sea and the turbine in the dam turns the tidal energy into electricity; suitable sites are limited. Wave energy: kinetic energy of fast-moving waves near the sea shore is used to turn a turbine; practical only where waves are very strong. Ocean thermal energy: the surface water of the sea is warm and deep water is cold; an Ocean Thermal Energy Conversion (OTEC) plant works when the temperature difference between the surface and water about 2 km deep is 293 K (20 degrees C) or more; the warm surface water boils a volatile liquid like ammonia; the vapour turns the turbine; the cold deep water condenses the vapour back to liquid. Limitations of energy from the ocean: tidal energy needs suitable sites for dams; wave energy needs very strong waves; ocean thermal energy needs a large temperature difference; the efficiency is low and the cost is high. Geothermal energy: due to geological changes, molten rocks from the deep inside the earth are pushed up and trapped in hot spots; when underground water comes in contact with the hot spot it becomes steam; this steam is trapped in rocks and a pipe is inserted to bring it out to turn a turbine and produce electricity; cost of production is not high, but few commercially viable sites exist; New Zealand and the United States have many such plants.\nNuclear energy: nuclear fission: the nucleus of a heavy atom (uranium, plutonium, thorium) is bombarded with low-energy neutrons and breaks into two lighter nuclei, and the mass of the products is slightly less than the original; this mass difference (delta m) is converted into a large amount of energy by Einstein's equation E = mc2 (1905); 1 atomic mass unit corresponds to about 931 MeV. the fission of one uranium nucleus gives about ten million (10 to the power 7) times as much energy as the burning of one carbon atom of coal (book); in a nuclear reactor the chain reaction is controlled and the energy heats water into steam to run a turbine; nuclear power stations in India: Tarapur (Maharashtra), Rana Pratap Sagar (Rajasthan), Kalpakkam (Tamil Nadu), Narora (Uttar Pradesh), Kakrapar (Gujarat), Kaiga (Karnataka); nuclear energy is about 3% of India's electricity. Advantages of nuclear energy: a huge amount of energy from a small quantity of fuel; no air pollution of the fossil fuel type or greenhouse gases; continuous power. Hazards: storage and disposal of used fuel is a major problem because radioactive nuclear waste (harmful sub-atomic particles / radiation) can cause environmental contamination; risk of accidental leakage of nuclear radiation; very high cost of installation; limited availability of uranium. Nuclear fusion: two light nuclei (e.g. hydrogen isotopes, 2H + 2H gives 3He + neutron) combine to form a heavier nucleus with release of a huge amount of energy; it is the source of energy of the Sun and stars; it needs very high temperatures (millions of degrees) and pressure; hydrogen bomb is based on fusion.\nEnvironmental consequences: every energy source affects the environment in some way; even solar cells have no pollution in use but their manufacture causes some harm; CNG is cleaner than coal/petroleum but still a fossil fuel. How long will an energy source last: exhaustible sources (coal, petroleum) vs inexhaustible (sun); renewable sources (can be regenerated or replenished: solar, wind, hydro, bio-mass, tidal) vs non-renewable (coal, petroleum, natural gas, nuclear fuel). For Ex Q7: both classifications use the same basis, whether the source can be replenished or will be used up; so renewable = inexhaustible and non-renewable = exhaustible, and the options in (a) and (b) are the same. Ideal source of energy qualities are the same as a good source (above). Hydrogen as rocket fuel: very high energy per unit mass and burns to give only water (no CO2), so it is cleaner than CNG, but it is very costly to produce and store and is highly inflammable and explosive.\nTextbook answer key (Exercise): Q1 (b) a cloudy day; Q2 (c) nuclear energy; Q3 (c) nuclear energy (note: geothermal energy also does not come from the Sun, mention this); the rest are descriptive. Energy conservation measures (Q10): switch off lights and fans when not in use, use CFL/LED lamps, use public transport, cycling or walking, use solar water heaters and solar cookers, use renewable sources, maintain machines and vehicles. Effect of increasing energy demand on the environment: more burning of fossil fuels, so more air pollution, acid rain and global warming; more dams and thermal plants damage forests and ecosystems; nuclear waste.",
      "sections": [
        {
          "title": "পাঠভিত্তিক প্ৰশ্ন (In-text Questions, page 243)",
          "questions": [
            {
              "video": "good source of energy good fuel class 10",
              "id": "sc10c14-p243-1",
              "no": 1,
              "text": "শক্তিৰ ভাল উৎস কি?"
            },
            {
              "video": "good source of energy good fuel class 10",
              "id": "sc10c14-p243-2",
              "no": 2,
              "text": "ভাল ইন্ধন কি?"
            },
            {
              "video": "good source of energy good fuel class 10",
              "id": "sc10c14-p243-3",
              "no": 3,
              "text": "যদি তুমি আহাৰ গৰম কৰিবলৈ যিকোনো শক্তিৰ ব্যৱহাৰ কৰিবলৈ সক্ষম, তেন্তে কোনটো কৰিবা আৰু কিয়?"
            }
          ]
        },
        {
          "title": "পাঠভিত্তিক প্ৰশ্ন (In-text Questions, page 248)",
          "questions": [
            {
              "video": "fossil fuels disadvantages hydro power wind energy class 10",
              "id": "sc10c14-p248-1",
              "no": 1,
              "text": "জীৱাশ্মজাত ইন্ধনৰ অসুবিধাসমূহ কি কি?"
            },
            {
              "video": "fossil fuels disadvantages hydro power wind energy class 10",
              "id": "sc10c14-p248-2",
              "no": 2,
              "text": "আমি শক্তিৰ বিকল্প উৎস বিচাৰো কিয়?"
            },
            {
              "video": "fossil fuels disadvantages hydro power wind energy class 10",
              "id": "sc10c14-p248-3",
              "no": 3,
              "text": "আমাৰ সুবিধাৰ বাবে বায়ু আৰু জল শক্তিৰ পৰম্পৰাগত ব্যৱহাৰৰ কি পৰিৱৰ্তন অনা হৈছে?"
            }
          ]
        },
        {
          "title": "পাঠভিত্তিক প্ৰশ্ন (In-text Questions, page 253)",
          "questions": [
            {
              "video": "solar cooker ocean energy geothermal nuclear energy class 10",
              "id": "sc10c14-p253-1",
              "no": 1,
              "text": "কোন ধৰণৰ দাপোণ—অৱতল, উত্তল নে সমতল সৌৰ কুকাৰত ব্যৱহাৰৰ বাবে উৎকৃষ্ট? কিয়?"
            },
            {
              "video": "solar cooker ocean energy geothermal nuclear energy class 10",
              "id": "sc10c14-p253-2",
              "no": 2,
              "text": "মহাসমুদ্ৰৰ পৰা পাব পৰা শক্তিৰ সীমাবদ্ধতা কি কি?"
            },
            {
              "video": "solar cooker ocean energy geothermal nuclear energy class 10",
              "id": "sc10c14-p253-3",
              "no": 3,
              "text": "ভূ-তাপীয় শক্তি কি?"
            },
            {
              "video": "solar cooker ocean energy geothermal nuclear energy class 10",
              "id": "sc10c14-p253-4",
              "no": 4,
              "text": "নিউক্লীয় শক্তিৰ সুবিধাসমূহ কি কি?"
            },
            {
              "video": "solar cooker ocean energy geothermal nuclear energy class 10",
              "id": "sc10c14-p253-5",
              "no": 5,
              "text": "শক্তিৰ উৎস এটা প্ৰদূষণমুক্ত হ'ব পাৰেনে? কিয় পাৰে বা কিয় নোৱাৰে?"
            },
            {
              "video": "solar cooker ocean energy geothermal nuclear energy class 10",
              "id": "sc10c14-p253-6",
              "no": 6,
              "text": "ৰকেটৰ ইন্ধন হিচাপে হাইড্ৰ'জেন ব্যৱহৃত হয়। তোমালোকে ইয়াক CNG তকৈ পৰিষ্কাৰ ইন্ধন বুলি গণ্য কৰিবানে? কিয় কৰিবা বা কিয় নকৰা?"
            }
          ]
        },
        {
          "title": "পাঠভিত্তিক প্ৰশ্ন (In-text Questions, page 254)",
          "questions": [
            {
              "video": "renewable and exhaustible sources of energy class 10",
              "id": "sc10c14-p254-1",
              "no": 1,
              "text": "তুমি নবীকৰণযোগ্য বুলি বিবেচনা কৰা শক্তিৰ দুটা উৎসৰ নাম লিখা। তোমাৰ পছন্দৰ কাৰণ দৰ্শোৱা।"
            },
            {
              "video": "renewable and exhaustible sources of energy class 10",
              "id": "sc10c14-p254-2",
              "no": 2,
              "text": "তুমি ক্ষয়িষ্ণু বুলি বিবেচনা কৰা শক্তিৰ দুটা উৎসৰ নাম উল্লেখ কৰা। তোমাৰ পছন্দৰ কাৰণ দৰ্শোৱা।"
            }
          ]
        },
        {
          "title": "অনুশীলনী (Exercises, pages 254-255)",
          "questions": [
            {
              "video": "sources of energy class 10 exercise",
              "id": "sc10c14-ex-1",
              "no": 1,
              "text": "পানী গৰম কৰিবলৈ সৌৰ জল হীটাৰ এটা ব্যৱহাৰ কৰিব নোৱাৰা দিনটো হৈছে এটা —",
              "parts": [
                "(a) ৰ'দজ্বল দিন",
                "(b) ডাবৰীয়া দিন",
                "(c) গৰম দিন",
                "(d) বতাহে কোবোৱা দিন"
              ]
            },
            {
              "video": "sources of energy class 10 exercise",
              "id": "sc10c14-ex-2",
              "no": 2,
              "text": "তলৰ কোনটো জীৱ ভৰ শক্তিৰ উৎসৰ উদাহৰণ নহয়?",
              "parts": [
                "(a) খিৰি",
                "(b) গোবৰ গেছ",
                "(c) নিউক্লীয় শক্তি",
                "(d) কয়লা"
              ]
            },
            {
              "video": "sources of energy class 10 exercise",
              "id": "sc10c14-ex-3",
              "no": 3,
              "text": "আমি ব্যৱহাৰ কৰা শক্তিৰ বহু সংখ্যক উৎসৰ শক্তি হ'ল সঞ্চিত সৌৰশক্তি। তলৰ কোনটো সৌৰ শক্তি আধাৰিত নহয়?",
              "parts": [
                "(a) ভূ-তাপীয় শক্তি",
                "(b) বায়ু শক্তি",
                "(c) নিউক্লীয় শক্তি",
                "(d) জৈৱ উপাদান"
              ]
            },
            {
              "video": "sources of energy class 10 exercise",
              "id": "sc10c14-ex-4",
              "no": 4,
              "text": "শক্তিৰ প্ৰত্যক্ষ উৎস হিচাপে জীৱাশ্মজাত ইন্ধন আৰু সৌৰশক্তিৰ তুলনা কৰা আৰু সিহঁতৰ পাৰ্থক্য দেখুওৱা।"
            },
            {
              "video": "sources of energy class 10 exercise",
              "id": "sc10c14-ex-5",
              "no": 5,
              "text": "শক্তিৰ উৎস হিচাপে জৈৱ উপাদান আৰু জলবিদ্যুতৰ তুলনা কৰা আৰু সিহঁতৰ পাৰ্থক্য দেখুওৱা।"
            },
            {
              "video": "sources of energy class 10 exercise",
              "id": "sc10c14-ex-6",
              "no": 6,
              "text": "তলত দিয়া উৎসসমূহৰ পৰা শক্তি আহৰণ কৰাৰ সীমাবদ্ধতা কি কি?",
              "parts": [
                "(a) বতাহ",
                "(b) তৰংগ",
                "(c) জোৱাৰ-ভাটা"
              ]
            },
            {
              "video": "sources of energy class 10 exercise",
              "id": "sc10c14-ex-7",
              "no": 7,
              "text": "কি আধাৰত শক্তিৰ উৎসসমূহক (a) নবীকৰণযোগ্য আৰু অনবীকৰণযোগ্য, (b) ক্ষয়িষ্ণু আৰু অক্ষয়িষ্ণু বুলি শ্ৰেণীভুক্ত কৰিবা? (a) আৰু (b) ত উল্লেখ কৰা বাছনি (option) একেই নে?"
            },
            {
              "video": "sources of energy class 10 exercise",
              "id": "sc10c14-ex-8",
              "no": 8,
              "text": "এটা আদৰ্শ শক্তি উৎসৰ গুণসমূহ কি কি?"
            },
            {
              "video": "sources of energy class 10 exercise",
              "id": "sc10c14-ex-9",
              "no": 9,
              "text": "সৌৰ চুলা ব্যৱহাৰৰ সুবিধা আৰু অসুবিধাসমূহ কি কি? এনে স্থান আছেনে য'ত সৌৰ চুলাৰ ব্যৱহাৰ সীমিত?"
            },
            {
              "video": "sources of energy class 10 exercise",
              "id": "sc10c14-ex-10",
              "no": 10,
              "text": "পৰিবেশৰ ওপৰত শক্তিৰ বৰ্ধিত চাহিদাৰ প্ৰভাৱ কি কি? শক্তিৰ ব্যয় হ্ৰাস কৰিবলৈ তুমি কি কি পদক্ষেপ লোৱাৰ পৰামৰ্শ দিবা?"
            }
          ]
        }
      ]
    },
    {
      "no": 15,
      "title": "আমাৰ পৰিৱেশ (Our Environment)",
      "context": "Chapter notes (SEBA Class 10 Science, Chapter 15: Our Environment; in-text questions on pages 257-264, exercise on pages 264-265). Write every answer in simple Assamese (Assamese script), exam-friendly, textbook style: 1 mark = one line, 2 to 3 marks = 3 to 5 lines, 4 to 5 marks = short structured points. Use only the facts listed here. Note: the Assamese textbook uses the words 'জীৱ নিম্নিকৰণ' for biodegradable and 'জীৱ অনিম্নিকৰণ' for non-biodegradable; keep the textbook's words.\nKey facts: Environment: the biotic (living) and abiotic (non-living) surroundings; its parts affect one another. Waste dumped into the environment (Activity 15.1: buried waste observed for weeks: vegetable peels, paper decompose; plastic, polythene, glass, metal do not). Biodegradable substances: broken down by biological processes (enzymes of bacteria, saprophytes and other decomposers), e.g. kitchen waste, fruit and vegetable peels, paper, cotton, jute, wood, dung, grass, leather, dead plants and animals. Non-biodegradable substances: not broken down by biological processes, e.g. plastic, polythene, glass, metals, DDT, aluminium cans, synthetic fibres; they remain in the environment for long. Why: enzymes are specific, so an enzyme that digests one substance cannot act on another (e.g. no enzyme to break down man-made plastic); also physical conditions like heat and pressure can change some substances slowly. Effects of biodegradable waste on the environment: it is decomposed and returns nutrients to the soil, but too much of it causes foul smell and disease through flies and rats (breeding ground for pathogens), uses up oxygen in water (water pollution) and increases bacteria growth. Effects of non-biodegradable substances: they remain in the environment for a very long time and are harmful to the environment and living things; they are not decomposed so they accumulate, block drains and sewers, pollute soil and water, harm animals that swallow them (plastic bags kill cattle), and reduce soil fertility; harmful chemicals can enter the food chain (biological magnification); they can be inert and pass into the soil and water.\nEcosystem: all interacting organisms in an area together with the non-living components (temperature, rainfall, wind, soil, minerals). Biotic components: producers (green plants and blue-green algae: make food by photosynthesis using sunlight), consumers (herbivores, carnivores, omnivores, parasites), decomposers (bacteria and fungi: break down dead remains and wastes into simple inorganic substances that go to the soil and are taken up by plants). Natural ecosystems: forest, pond, lake, river; man-made (artificial) ecosystems: garden, crop field, aquarium. Role of decomposers: they break down the dead remains of plants and animals and waste into simple substances, which enrich the soil with nutrients; they keep the environment clean and recycle materials; without them dead bodies would pile up and the soil would not get nutrients.\nFood chain: a sequence of organisms in which each eats the one below it and is eaten by the one above it, e.g. grass, deer, lion; grass, insect, frog, snake, hawk; the steps are called trophic levels: producers are the first trophic level, herbivores (primary consumers) the second, small carnivores (secondary consumers) the third, large carnivores (tertiary consumers) the fourth. Energy flow: the sun's energy is captured by producers (do not quote a percentage for how much sunlight plants capture, say only 'a small part'; the 10 percent law applies to transfer between trophic levels): only about 10% of the energy of one trophic level is passed on to the next level; the rest is lost as heat during respiration and other activities; so the chain has only 3-4 trophic levels; energy flow is unidirectional (one way): energy captured by producers never returns to the sun and energy passing to herbivores never goes back to producers. Food web: many food chains linked together in an ecosystem because an organism usually eats more than one kind of food. Biological magnification: harmful chemicals like pesticides used on crops are absorbed by plants/water, enter the food chain and are not broken down, so their concentration increases at each higher trophic level; human beings are at the top of food chains, so the maximum amount of these chemicals accumulates in our bodies; this is why even wheat, rice, vegetables, fruits, milk, meat and fish contain pesticide residues; the amount differs at different trophic levels (it is highest at the top level). If all organisms of one trophic level are removed: the level below would increase greatly and the level above would starve; the ecosystem is disturbed. Effects are not the same at all levels: removing producers affects everyone because all depend on them for food and energy, while removing top carnivores affects mainly the lower levels' numbers; no trophic level can be removed without harming the ecosystem; and producers, being the base, cannot be removed at all.\nOzone layer: ozone (O3) is a molecule of three oxygen atoms; O2 is ordinary oxygen essential for life; ozone is poisonous but in the upper atmosphere it forms a shield that absorbs the harmful ultraviolet (UV) radiation from the Sun, which causes skin cancer in humans. Formation: UV splits oxygen molecules, O2 gives O + O (UV radiation), then O + O2 gives O3. In 1980s the amount of ozone in the atmosphere dropped sharply; the main cause is chlorofluorocarbons (CFCs) used in refrigerators and fire extinguishers; in 1987 the United Nations Environment Programme (UNEP) agreed to freeze CFC production at the 1986 level. The ozone layer protects the earth; its depletion lets more UV reach the earth, harming living things in ecosystems. (Q p.264 Q1: answer what ozone is, and how its depletion affects ecosystems.)\nWaste management: garbage; segregate biodegradable and non-biodegradable waste; reduce, reuse, recycle; compost biodegradable waste; use of disposable items (plastic cups, plastic bags) causes problems; the book's 'think' box: earlier plastic disposable cups in trains; kulhads (clay cups) were suggested, but if lakhs of cups were made from clay the fertile top soil would be depleted; paper cups are now used (benefit: biodegradable, but they need trees and processing). Electronic waste (e-waste) contains hazardous materials; plastic can be recycled. Methods to reduce garbage: segregation, composting, reuse, recycling, using cloth or jute bags, avoiding disposable items, proper disposal in landfills, incineration under control.\nTextbook answer key (Exercise): Q1 (a), (c), (d) (the book key gives these three); Q2 (b) grass, goat and human; Q3 (d) all of the above.",
      "sections": [
        {
          "title": "পাঠভিত্তিক প্ৰশ্ন (In-text Questions, page 257)",
          "questions": [
            {
              "video": "biodegradable and non biodegradable substances class 10",
              "id": "sc10c15-p257-1",
              "no": 1,
              "text": "কিছুমান পদাৰ্থ জীৱ নিম্নিকৰণ আৰু আন কিছুমান জীৱ অনিম্নিকৰণ কিয় হয়?"
            },
            {
              "video": "biodegradable and non biodegradable substances class 10",
              "id": "sc10c15-p257-2",
              "no": 2,
              "text": "জীৱ নিম্নিকৰণ পদাৰ্থই পৰিবেশত প্ৰভাৱ পেলাব পৰা যিকোনো দুটা সম্ভাৱনাৰ বিষয়ে লিখা।"
            },
            {
              "video": "biodegradable and non biodegradable substances class 10",
              "id": "sc10c15-p257-3",
              "no": 3,
              "text": "জীৱ অনিম্নিকৰণ পদাৰ্থই পৰিবেশত প্ৰভাৱ পেলাব পৰা যিকোনো দুটা সম্ভাৱনাৰ বিষয়ে লিখা।"
            }
          ]
        },
        {
          "title": "পাঠভিত্তিক প্ৰশ্ন (In-text Questions, page 261)",
          "questions": [
            {
              "video": "food chain trophic levels decomposers ecosystem class 10",
              "id": "sc10c15-p261-1",
              "no": 1,
              "text": "পৌষ্টিক স্তৰ কি? উদাহৰণসহ এটা খাদ্য শৃংখলৰ বিভিন্ন পৌষ্টিক স্তৰৰ বিষয়ে লিখা।"
            },
            {
              "video": "food chain trophic levels decomposers ecosystem class 10",
              "id": "sc10c15-p261-2",
              "no": 2,
              "text": "পৰিস্থিতি তন্ত্ৰত বিয়োজকৰ ভূমিকা কি?"
            }
          ]
        },
        {
          "title": "পাঠভিত্তিক প্ৰশ্ন (In-text Questions, page 264)",
          "questions": [
            {
              "video": "ozone layer depletion CFC waste management class 10",
              "id": "sc10c15-p264-1",
              "no": 1,
              "text": "অজ'ন কি আৰু ই কোন পৰিস্থিতি তন্ত্ৰত কেনেদৰে প্ৰভাৱ পেলায়?"
            },
            {
              "video": "ozone layer depletion CFC waste management class 10",
              "id": "sc10c15-p264-2",
              "no": 2,
              "text": "পেলনীয়া আৱৰ্জনাৰ সমস্যাৰ হ্ৰাস কৰিবলৈ তুমি কি পদক্ষেপ গ্ৰহণ কৰিবা? ইয়াৰ যিকোনো দুটা পদ্ধতিৰ বিষয়ে লিখা।"
            }
          ]
        },
        {
          "title": "অনুশীলনী (Exercises, pages 264-265)",
          "questions": [
            {
              "video": "our environment class 10 exercise biological magnification",
              "id": "sc10c15-ex-1",
              "no": 1,
              "text": "তলত উল্লেখ কৰা কোনখনিত কেৱল জীৱ নিম্নিকৰণ পদাৰ্থ আছে?",
              "parts": [
                "(a) ঘাঁহ, ফুল আৰু চামৰা",
                "(b) ঘাঁহ, কাঠ আৰু প্লাষ্টিক",
                "(c) ফল-মূলৰ বাকলি, পিঠা আৰু টেঙাৰ ৰস",
                "(d) পিঠা, কাঠ আৰু ঘাঁহ"
              ]
            },
            {
              "video": "our environment class 10 exercise biological magnification",
              "id": "sc10c15-ex-2",
              "no": 2,
              "text": "তলত উল্লেখ কৰা কোনখনিয়ে খাদ্য শৃংখল গঠন কৰে?",
              "parts": [
                "(a) ঘাঁহ, ঘেঁহু আৰু আম",
                "(b) ঘাঁহ, ছাগলী আৰু মানুহ",
                "(c) ছাগলী, গৰু আৰু হাতী",
                "(d) ঘাঁহ, মাছ আৰু ছাগলী"
              ]
            },
            {
              "video": "our environment class 10 exercise biological magnification",
              "id": "sc10c15-ex-3",
              "no": 3,
              "text": "তলত উল্লেখ কৰাবিলাকৰ কোনকেইটা পৰিবেশ অনুকূল অভ্যাসৰ অন্তৰ্ভুক্ত?",
              "parts": [
                "(a) দোকান বা বজাৰ কৰিবলৈ যাওঁতে হাতত কাপোৰৰ মোনা লৈ যোৱা অভ্যাস।",
                "(b) অপ্ৰয়োজনীয়ভাৱে জ্বলি থকা লাইট বা চলি থকা ফেনৰ চুইচ (Switch) বন্ধ কৰি ৰখা অভ্যাস।",
                "(c) তোমাক মায়ে স্কুটাৰেৰে বিদ্যালয়লৈ অনা নিয়া কৰাৰ পৰিবৰ্তে তুমি নিজে খোজ কাঢ়ি যোৱা অভ্যাস।",
                "(d) ওপৰৰ আটাইকেইটা অভ্যাস।"
              ]
            },
            {
              "video": "our environment class 10 exercise biological magnification",
              "id": "sc10c15-ex-4",
              "no": 4,
              "text": "কোনো এটা পৌষ্টিক স্তৰৰ সকলোবিলাক জীৱকে ধ্বংস কৰি পেলালে কি ঘটিব?"
            },
            {
              "video": "our environment class 10 exercise biological magnification",
              "id": "sc10c15-ex-5",
              "no": 5,
              "text": "বেলেগ বেলেগ পৌষ্টিক স্তৰৰ পৰা সকলোবিলাক জীৱক ধ্বংস কৰিলে প্ৰত্যেক পৌষ্টিক স্তৰৰ ফলাফলৰ সৈতে একেদৰে প্ৰভাৱ পৰিবনে? পৰিস্থিতি তন্ত্ৰৰ কোনো হানি নোহোৱাকৈ যি কোনো এটা পৌষ্টিক স্তৰৰ সকলোবিলাক জীৱক আঁতৰাব পাৰিমনে?"
            },
            {
              "video": "our environment class 10 exercise biological magnification",
              "id": "sc10c15-ex-6",
              "no": 6,
              "text": "জৈৱিক বিবৰ্ধক (Biological Magnification) বুলিলে কি বুজা? পৰিস্থিতি তন্ত্ৰৰ বেলেগ বেলেগ স্তৰত ইয়াৰ প্ৰভাৱ বেলেগ বেলেগ হ'বনে?"
            },
            {
              "video": "our environment class 10 exercise biological magnification",
              "id": "sc10c15-ex-7",
              "no": 7,
              "text": "আমি সৃষ্টি কৰা জীৱ অনিম্নিকৰণ পদাৰ্থবিলাকৰ পৰা আমাৰ কি কি সমস্যা হ'ব পাৰে?"
            },
            {
              "video": "our environment class 10 exercise biological magnification",
              "id": "sc10c15-ex-8",
              "no": 8,
              "text": "আমি সৃষ্টি কৰা আৱৰ্জনাবিলাকেই যদি জীৱ নিম্নিকৰণ পদাৰ্থ হয় তেনেহ'লে পৰিবেশৰ ওপৰত একো প্ৰভাৱ নপৰাকৈ থাকিবনে?"
            }
          ]
        }
      ]
    },
    {
      "no": 16,
      "title": "প্ৰাকৃতিক সম্পদৰ ব্যৱস্থাপনা (Management of Natural Resources)",
      "context": "Chapter notes (SEBA Class 10 Science, Chapter 16: Management of Natural Resources; in-text questions on pages 269-276, exercise on pages 278-279). Write every answer in simple Assamese (Assamese script), exam-friendly, textbook style: 1 mark = one line, 2 to 3 marks = 3 to 5 lines, 4 to 5 marks = short structured points. Use only the facts listed here. Questions that ask for the student's own region, school or habits (for example 'find the water sources in your area', 'list five things you did last week') have no single fixed answer: give a short model answer with common examples from Assam and tell the student to adapt it to their own area.\nKey facts: Why manage resources: natural resources (soil, air, water, forests, wildlife, coal, petroleum) are not unlimited; population growth increases demand; we must use them carefully so that present and future generations benefit; management should benefit all people, not only a rich and powerful few. Wasteful use (for example mining causing a lot of slag and pollution) must be avoided; waste disposal must be planned. Three R's: Reduce (use less: switch off lights and fans, repair leaking taps, do not waste food), Recycle (collect plastic, paper, glass and metal items and make new things from them; waste must be segregated first), Reuse (use again without changing the item, e.g. reuse envelopes, bottles from jam or pickle jars for storing things; better than recycling because no energy is used). Sustainable development: development that meets the needs of the present without harming the needs of future generations; it needs a change in the attitude of every person. Ganga Action Plan (1985): launched to clean the river Ganga, which was polluted by sewage and waste; coliform bacteria in water show contamination with human waste; pH of water can be tested with indicators (Activity 16.3: pH paper/litmus).\nForests and wildlife: forests are biodiversity hot spots; biodiversity (the variety of forms of life in an area) must be conserved because its loss disturbs the ecological balance; Stakeholders (four): (i) the local people who live in or near forests and depend on forest produce (fuel wood, fruits, bamboo, medicinal plants, fodder, grazing); (ii) the Forest Department of the government, which owns the land and controls forest resources; (iii) industrialists who use forest produce as raw material (for example tendu leaves for bidis, wood for paper, lac, sports goods) but do not depend on one forest region and do not care about its sustainability; (iv) wildlife and nature enthusiasts who want to conserve nature in its pristine form. Local people use forests sustainably (the British exploited forests for railways and ship building, and plantations like pine, teak and eucalyptus after independence reduced local biodiversity and damaged the needs of local people). Local people should have a role in management; industries and tourism should not be the main reason of destruction. Examples of people's participation: Khejarli (Rajasthan, 1731): Amrita Devi Bishnoi along with 363 others sacrificed their lives to protect khejri trees; the Bishnoi community protects trees and wildlife; the Government of India has instituted the Amrita Devi Bishnoi Wildlife Protection Award. Chipko Andolan (started in 1970 in Reni village in the Garhwal Himalayas): women hugged trees to stop contractors from cutting them; local people's non-violent protest saved the forest; it showed that conservation is important for local people's livelihood and led to better forest management. Arabari forest (Midnapore district, West Bengal, 1972): forest officer A.K. Banerjee involved villagers in protecting 1,272 hectares of degraded sal forest; in return villagers got employment in silviculture and protection, 25% of the final harvest, and permission to collect fuel wood and fodder; by 1983 the forest was rich and worth about Rs 12.5 crore. Sustainable management: balance between short-term gains and long-term benefits; local communities, not outside contractors, should have a say; environmental protection should be combined with the economic needs of local people. Tourist facilities in national parks, grazing, plastic bottles thrown by tourists, etc. can affect forests and wildlife (activity 16.7). Decentralised, people-based management is better.\nWater for all: water is essential for all life; in India water availability depends on rainfall (monsoon); even with abundant rain, rapid loss of tree cover, shifting of water use, industrial and urban waste and pollution have lowered groundwater and water quality; traditional systems built and managed locally gave water for centuries, but big projects taken over by the government reduced local control. Dams: store water for irrigation and generate electricity; canals (like the Indira Gandhi Canal in Rajasthan) bring water to far-off areas; but benefits often do not reach the poor and the people near the source (unequal distribution); problems of big dams: (i) social problems: displacement of farmers and tribal people without proper compensation or rehabilitation; (ii) economic problems: huge public money is spent without proportionate benefit; (iii) environmental problems: large-scale deforestation and loss of biodiversity. Examples: Tehri Dam on the Ganga, the Narmada Bachao Andolan against the height of the Sardar Sarovar dam, the Tawa Dam (1970) where displaced people are still fighting for justice. Water harvesting: ancient Indian methods to conserve rain water and groundwater: khadins, bandhis, tals, ahars, pynes, kulhs (Himachal Pradesh, small canals bringing water from glacier-fed streams to villages, managed by the village people; lost when taken over by the irrigation department), kandi (Jammu), surangams (Karnataka), eris (Tamil Nadu), bundhis, nadis (Rajasthan), bandharas and tals (Maharashtra). Watershed management: conserving soil and water, raising biomass production and groundwater levels, helping the local people. Crescent-shaped earthen embankments, check dams (small barriers of local material), sand and limestone reservoirs, earthen dams, pits: they hold rain water that recharges groundwater; water stored underground does not evaporate, spreads moisture to wells, plants and trees, does not provide breeding ground for mosquitoes, and is protected from contamination by human and animal waste. Comparison between hilly regions, plains and plateau: hilly areas use channels such as kulhs, pynes and kandi that bring stream water; plains and plateaus use tanks, bunds, ponds, earthen dams, eris, nadis, khadins, bandharas etc. that store rain water or direct it to fields.\nCoal and petroleum: fossil fuels; formed from the remains of organisms buried millions of years ago; estimated to last about 40 years (petroleum) and about 200 years (coal); formed from biomass so they contain carbon, hydrogen, nitrogen and sulphur; burning produces CO2 (greenhouse gas), oxides of sulphur, nitrogen and carbon monoxide (incomplete combustion), causing pollution and global warming; so they should be used wisely: use public transport, car-pool or cycling or walking, use CFL/LED bulbs, use stairs instead of lift, wear sweaters instead of using heaters, and improve engine efficiency (full burning of fuel); Euro I and Euro II norms: fuel emission standards (set for vehicles) to reduce air pollution.\nOverview: management of natural resources is complex; consider the interests of all stakeholders; those who exploit resources for profit should be made aware; resources should be used keeping individual and common needs in view; laws should be made. Textbook key points (What have you learnt): use resources carefully; three R's; stakeholders' interests decide forest management; water resources managed locally and traditionally; fossil fuels will run out so use them wisely.\nExercise Q3 (stakeholder with the authority): the best answer is that local people should have a major share, together with the forest department and wildlife enthusiasts, since they live in the forest, depend on it and have traditional knowledge; industrialists should not have the final say because their interest is short-term profit.",
      "sections": [
        {
          "title": "পাঠভিত্তিক প্ৰশ্ন (In-text Questions, page 269)",
          "questions": [
            {
              "video": "why manage natural resources sustainable development class 10",
              "id": "sc10c16-p269-1",
              "no": 1,
              "text": "পৰিবেশ হিতৈষী হ'বলৈ তোমাৰ কি কি অভ্যাসৰ পৰিৱৰ্তন কৰিব পাৰা?"
            },
            {
              "video": "why manage natural resources sustainable development class 10",
              "id": "sc10c16-p269-2",
              "no": 2,
              "text": "ক্ষণস্থায়ী উদ্দেশ্যেৰে সম্পদ আহৰণ কৰাৰ সুবিধা কি হ'ব পাৰে?"
            },
            {
              "video": "why manage natural resources sustainable development class 10",
              "id": "sc10c16-p269-3",
              "no": 3,
              "text": "সম্পদৰ এনেধৰণৰ সুবিধাৰ পৰা দীৰ্ঘমেয়াদী ব্যৱহাৰৰ সুবিধাবোৰ কেনেকৈ পাৰ্থক্য কৰিবা?"
            },
            {
              "video": "why manage natural resources sustainable development class 10",
              "id": "sc10c16-p269-4",
              "no": 4,
              "text": "সম্পদসমূহৰ সমভাৱে বিতৰণ হ'ব লাগে বুলি কিয় ভাৱা? আমাৰ প্ৰাকৃতিক সম্পদসমূহৰ সমবিতৰণৰ বিৰুদ্ধে কি শক্তিয়ে কাম কৰি আছে?"
            }
          ]
        },
        {
          "title": "পাঠভিত্তিক প্ৰশ্ন (In-text Questions, page 273)",
          "questions": [
            {
              "video": "forests and wildlife conservation chipko khejarli arabari class 10",
              "id": "sc10c16-p273-1",
              "no": 1,
              "text": "বন আৰু বন্যপ্ৰাণীসমূহ কিয় সংৰক্ষণ কৰিব লাগে?"
            },
            {
              "video": "forests and wildlife conservation chipko khejarli arabari class 10",
              "id": "sc10c16-p273-2",
              "no": 2,
              "text": "বনাঞ্চল সংৰক্ষণ সম্পৰ্কে মতামত আগবঢ়োৱা।"
            }
          ]
        },
        {
          "title": "পাঠভিত্তিক প্ৰশ্ন (In-text Questions, page 276)",
          "questions": [
            {
              "video": "water harvesting traditional methods dams class 10",
              "id": "sc10c16-p276-1",
              "no": 1,
              "text": "তোমালোকৰ অঞ্চলত থকা পৰম্পৰাগত পানী সঞ্চয়ন পদ্ধতি বা ব্যৱস্থাবোৰ বিচাৰি উলিওৱা।"
            },
            {
              "video": "water harvesting traditional methods dams class 10",
              "id": "sc10c16-p276-2",
              "no": 2,
              "text": "পাহাৰীয়া অঞ্চল বা সমতল অঞ্চল বা মালভূমি অঞ্চলৰ পৰম্পৰাগত পানী সঞ্চয়ন পদ্ধতিবোৰৰ মাজত তুলনা কৰা।"
            },
            {
              "video": "water harvesting traditional methods dams class 10",
              "id": "sc10c16-p276-3",
              "no": 3,
              "text": "তোমালোকৰ স্থানীয় অঞ্চলৰ পানীৰ উৎসবোৰ বিচাৰি উলিওৱা। সকলো মানুহ বাস কৰা সেই অঞ্চলত পানী প্ৰচুৰ পৰিমাণে পাইনে?"
            }
          ]
        },
        {
          "title": "অনুশীলনী (Exercises, pages 278-279)",
          "questions": [
            {
              "video": "management of natural resources class 10 exercise",
              "id": "sc10c16-ex-1",
              "no": 1,
              "text": "পৰিবেশৰ ক্ষমতা ৰক্ষাৰ কাৰণে ঘৰখনত কেনেধৰণৰ পৰিৱৰ্তনৰ পৰামৰ্শ আগবঢ়াবা?"
            },
            {
              "video": "management of natural resources class 10 exercise",
              "id": "sc10c16-ex-2",
              "no": 2,
              "text": "পৰিবেশৰ ক্ষমতা ৰক্ষাৰ কাৰণে তোমালোকৰ বিদ্যালয়ত কেনেধৰণৰ পৰিৱৰ্তনৰ পৰামৰ্শ দিবা?"
            },
            {
              "video": "management of natural resources class 10 exercise",
              "id": "sc10c16-ex-3",
              "no": 3,
              "text": "এই অধ্যায়ত আমি দেখিলো বন আৰু বন্যপ্ৰাণীৰ প্ৰধানকৈ চাৰিটা অংশীদাৰ (Stake holders) আছে। এইবোৰৰ ভিতৰত কোনটো অংশীদাৰৰ বনসম্পদৰ ব্যৱস্থাপনাৰ বিষয়ে সিদ্ধান্ত ল'ব পৰা কৰ্তৃত্ব থাকিব লাগে? তুমি কিয় তেনেকৈ ভাবা?"
            },
            {
              "video": "management of natural resources class 10 exercise",
              "id": "sc10c16-ex-4",
              "no": 4,
              "text": "তলৰ সম্পদসমূহৰ ওপৰত এজন সাধাৰণ ব্যক্তি হিচাপে কেনেধৰণৰ ব্যৱস্থাপনাৰ দায়িত্ব ল'বা?",
              "parts": [
                "(a) বন আৰু বন্যপ্ৰাণী",
                "(b) জলসম্পদ",
                "(c) কয়লা আৰু পেট্ৰ'লিয়াম"
              ]
            },
            {
              "video": "management of natural resources class 10 exercise",
              "id": "sc10c16-ex-5",
              "no": 5,
              "text": "তুমি এজন সাধাৰণ ব্যক্তি হিচাপে বিভিন্ন ধৰণৰ প্ৰাকৃতিক সম্পদবোৰৰ ব্যৱহাৰ কম কৰিবলৈ কি কৰিবা?"
            },
            {
              "video": "management of natural resources class 10 exercise",
              "id": "sc10c16-ex-6",
              "no": 6,
              "text": "যোৱা এটা সপ্তাহ ধৰি তুমি কেনেধৰণৰ কাৰ্যপন্থা হাতত লৈছা তাৰ এটা তালিকা প্ৰস্তুত কৰা (পাঁচটাকৈ)",
              "parts": [
                "(a) আমাৰ প্ৰাকৃতিক সম্পদ সংৰক্ষণ",
                "(b) আমাৰ প্ৰাকৃতিক সম্পদৰ ওপৰত হেঁচা বৃদ্ধি"
              ]
            },
            {
              "video": "management of natural resources class 10 exercise",
              "id": "sc10c16-ex-7",
              "no": 7,
              "text": "এই পাঠত উত্থাপন হোৱা সমস্যাৰ ভিত্তিত আমাৰ প্ৰাকৃতিক সম্পদসমূহৰ বহনক্ষম ব্যৱহাৰৰ কাৰণে তোমালোকৰ জীৱন শৈলীৰ কি পৰিৱৰ্তন কৰিবা?"
            }
          ]
        }
      ]
    }
  ]
};
