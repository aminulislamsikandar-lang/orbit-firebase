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
