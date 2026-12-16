// Class 10 General Science, SEBA, English medium: chapters 4 to 16 (in-text questions and chapter-end exercises, in textbook wording), plus the hidden chapter notes
// (`context`) for chapters 1 to 16. Course id is c10-science (the same course as chapters 1-3 in questions.js); questions.js appends these chapters.
// Question ids: c<chapter>-p<page>-<no> for in-text questions and c<chapter>-ex-<no> for exercises, as in chapters 1-3.
// `context` on a chapter is hidden from students and only sent to the AI (chapter notes and the textbook answer key).
// Textbook typos fixed on purpose: "AI" typed for aluminium (Al) in Ch5 Q1 and Ex 2.
// VERIFY against the textbook: Ch14 Ex 3 (book key gives (c) only; geothermal energy is also not solar-based), Ch15 Ex 1 (key gives (a), (c) and (d)).
module.exports = {
 "contexts": {
  "1": "Chapter 1: Chemical Reactions and Equations. Chemical changes involve transformation of reactants into products accompanied by change in state, colour, temperature, or evolution of gas. Chemical equations must be balanced to satisfy the Law of Conservation of Mass (total mass and number of atoms of each element must remain equal on both sides). Magnesium ribbon is cleaned with sandpaper before burning to remove the protective layer of magnesium oxide / basic magnesium carbonate so that it can burn smoothly in air: 2Mg + O₂ → 2MgO. Types of Chemical Reactions: 1. Combination Reaction: Two or more substances combine to form a single product. Quicklime vigorously reacts with water to form slaked lime (Ca(OH)₂, calcium hydroxide): CaO(s) + H₂O(l) → Ca(OH)₂(aq) + heat. Substance 'X' used for white washing is calcium oxide (CaO). When applied to walls, Ca(OH)₂ reacts with atmospheric CO₂ to form a thin shiny layer of calcium carbonate: Ca(OH)₂ + CO₂ → CaCO₃ + H₂O. 2. Exothermic Reaction: Heat is released along with products. Respiration is exothermic because glucose is oxidised to release energy: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy. Burning of methane: CH₄ + 2O₂ → CO₂ + 2H₂O + heat. 3. Endothermic Reaction: Energy is absorbed. Decomposition reactions are endothermic. 4. Decomposition Reaction: A single reactant breaks down into simpler products. Thermal: 2FeSO₄(s) → Fe₂O₃(s) + SO₂(g) + SO₃(g); CaCO₃(s) → CaO(s) + CO₂(g); 2Pb(NO₃)₂(s) → 2PbO(s) + 4NO₂(g) + O₂(g). Electrolytic: 2H₂O(l) → 2H₂(g) + O₂(g). In electrolysis of water, the volume of hydrogen collected is twice that of oxygen because water consists of 2 parts hydrogen to 1 part oxygen by volume. Photolytic: 2AgCl(s) → 2Ag(s) + Cl₂(g) and 2AgBr(s) → 2Ag(s) + Br₂(g) (used in black-and-white photography). 5. Displacement Reaction: A more reactive element displaces a less reactive element from its salt solution. Iron nail dipped in blue CuSO₄ solution turns the solution green (FeSO₄) with a reddish-brown coating of copper: Fe + CuSO₄ → FeSO₄ + Cu. In silver refining, copper displaces silver: Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag. Reaction of iron filings with dilute HCl produces FeCl₂ and hydrogen gas: Fe + 2HCl → FeCl₂ + H₂↑. 6. Double Displacement Reaction & Precipitation: Exchange of ions occurs. Na₂SO₄(aq) + BaCl₂(aq) → BaSO₄(s)↓ + 2NaCl(aq). Insoluble white precipitate of BaSO₄ forms. Another example: Pb(NO₃)₂ + 2KI → PbI₂↓ (yellow) + 2KNO₃. 7. Oxidation and Reduction: Oxidation is gain of oxygen or loss of hydrogen; reduction is loss of oxygen or gain of hydrogen. In 2PbO + C → 2Pb + CO₂, PbO is reduced to Pb, and C is oxidised to CO₂ (statements a and b are incorrect). A shiny brown element 'X' heated in air is Copper (Cu); the black coating is copper(II) oxide (CuO): 2Cu + O₂ → 2CuO. 8. Corrosion: Deterioration of metals by air, moisture, and acids. Iron rusts forming hydrated iron oxide; painting prevents contact with oxygen and water. 9. Rancidity: Oxidation of fats and oils alters food smell and taste. Prevented by airtight containers, antioxidants, and packaging in nitrogen gas.\nActivity 1.7 (electrolysis of water): the gas with double volume is hydrogen, the other is oxygen.\nOxidation and reduction examples: 2Cu + O₂ → 2CuO (copper oxidised); CuO + H₂ → Cu + H₂O (CuO reduced, H₂ oxidised); ZnO + C → Zn + CO (ZnO reduced, C oxidised); MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂ (HCl oxidised, MnO₂ reduced). In 4Na + O₂ → 2Na₂O, Na is oxidised and O₂ is reduced.\nAnswer key for balancing: H₂ + Cl₂ → 2HCl; 3BaCl₂ + Al₂(SO₄)₃ → 3BaSO₄ + 2AlCl₃; 2Na + 2H₂O → 2NaOH + H₂; BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄(s) + 2NaCl(aq); NaOH(aq) + HCl(aq) → NaCl(aq) + H₂O(l); N₂ + 3H₂ → 2NH₃; 2H₂S + 3O₂ → 2H₂O + 2SO₂; 2K + 2H₂O → 2KOH + H₂; 2HNO₃ + Ca(OH)₂ → Ca(NO₃)₂ + 2H₂O; 2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O; NaCl + AgNO₃ → AgCl + NaNO₃; BaCl₂ + H₂SO₄ → BaSO₄ + 2HCl; Ca(OH)₂ + CO₂ → CaCO₃ + H₂O; Zn + 2AgNO₃ → Zn(NO₃)₂ + 2Ag; 2Al + 3CuCl₂ → 2AlCl₃ + 3Cu; BaCl₂ + K₂SO₄ → BaSO₄ + 2KCl; 2KBr(aq) + BaI₂(aq) → 2KI(aq) + BaBr₂(s) (double displacement, as the book states BaBr₂ as solid); ZnCO₃(s) → ZnO(s) + CO₂(g) (decomposition); H₂(g) + Cl₂(g) → 2HCl(g) (combination); Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g) (displacement).\nExercise answers: Q1 (i) (a) and (b); Q2 (d) displacement; Q3 (a).",
  "2": "Chapter 2: Acids, Bases and Salts. Acids taste sour and turn blue litmus red. Bases taste bitter, feel soapy, and turn red litmus blue. Natural indicators include litmus (extracted from lichen, a thallophyte, naturally purple), turmeric, red cabbage leaves, and petals of Hydrangea, Petunia, and Geranium. Synthetic indicators include methyl orange and phenolphthalein. Olfactory indicators change odour in acidic or basic media (e.g., onion, vanilla, clove oil). Chemical properties: Acids react with metals to produce salt and hydrogen gas (Metal + Acid -> Salt + H₂). Hydrogen gas burns with a pop sound when tested with a burning candle. Zinc reacts with dilute H₂SO₄ to give ZnSO₄ and H₂; with HCl to give ZnCl₂ and H₂. Magnesium reacts with HCl to give MgCl₂ and H₂; with dilute H₂SO₄ to give MgSO₄ and H₂. Aluminum reacts with dilute H₂SO₄ to give Al₂(SO₄)₃ and H₂. Iron reacts with dilute HCl to give FeCl₂ and H₂. Bases also react with certain metals to release H₂ (e.g., 2NaOH + Zn -> Na₂ZnO₂ + H₂). Metal carbonates and metal hydrogen carbonates react with acids to form salt, CO₂, and H₂O. CO₂ turns lime water milky due to CaCO₃ formation; excess CO₂ makes it clear again by forming soluble Ca(HCO₃)₂. Eggshells contain CaCO₃, which reacts with HCl producing CO₂. Neutralisation reaction: Acid + Base -> Salt + Water (e.g., HCl + NaOH -> NaCl + H₂O). Metallic oxides are basic oxides (react with acids to form salt and water). Non-metallic oxides are acidic oxides (react with bases to form salt and water). Why all acids produce H⁺: In aqueous solution, acids dissociate to produce H⁺(aq) or hydronium ions (H₃O⁺). Without water, acids do not show acidic behavior because H⁺ ions are not separated (e.g., dry HCl gas does not affect dry litmus). Glucose and alcohol contain hydrogen but do not dissociate into H⁺ ions in water, so their solutions do not conduct electricity or show acidic properties. Rainwater conducts electricity because dissolved acidic gases (like CO₂, SO₂) form acids that produce ions, whereas distilled water has no ions. Dilution: Diluting an acid or base is highly exothermic; acid must always be added slowly to water with constant stirring, never water to acid, to prevent boiling and splashing. Dilution decreases the concentration of H₃O⁺ or OH⁻ per unit volume. pH scale: Measures hydrogen ion concentration; ranges from 0 (very acidic) to 14 (very alkaline). Neutral solution pH = 7; acidic pH < 7 (lower pH means higher H⁺ concentration); basic pH > 7. Strong acids (e.g., HCl, H₂SO₄, HNO₃) ionise completely; weak acids (e.g., CH₃COOH) ionise partially. Magnesium reacts faster with HCl than CH₃COOH because HCl is stronger and produces a higher concentration of H⁺ ions. Fresh milk has pH 6; when turned to curd, lactic acid forms, decreasing pH. Baking soda added to milk makes it slightly alkaline, preventing it from souring quickly, but it takes longer to set into curd because the base neutralises the formed acid first. Important salts and chemicals: 1. Bleaching powder: CaOCl₂; prepared by the action of chlorine on dry slaked lime: Ca(OH)₂ + Cl₂ -> CaOCl₂ + H₂O. Used as disinfectant, bleaching agent. 2. Baking soda: NaHCO₃; mild non-corrosive base. On heating: 2NaHCO₃ -> Na₂CO₃ + H₂O + CO₂. Used in baking powder (mixed with tartaric acid), antacids, soda-acid fire extinguishers. 3. Washing soda: Na₂CO₃·10H₂O; prepared by recrystallisation of sodium carbonate. Used in glass, soap, paper industries, and to remove permanent hardness of water. 4. Plaster of Paris: CaSO₄·1/2H₂O; prepared by heating gypsum (CaSO₄·2H₂O) at 373 K. It must be kept in moisture-proof containers because it absorbs water and hardens back into gypsum: CaSO₄·1/2H₂O + 1 1/2 H₂O -> CaSO₄·2H₂O.\nAnswer key: MCQ 1 (d) 10; 2 (b) HCl; 3 (d) 16 mL; 4 (c) antacid. Q5: Zn + H₂SO₄ → ZnSO₄ + H₂; Mg + 2HCl → MgCl₂ + H₂; 2Al + 3H₂SO₄ → Al₂(SO₄)₃ + 3H₂; Fe + 2HCl → FeCl₂ + H₂. Q9: neutral D (pH 7), strongly alkaline C (11), strongly acidic B (1), weakly acidic A (4), weakly alkaline E (9); increasing H⁺ concentration: pH 11 < 9 < 7 < 4 < 1. Metal compound A with HCl giving CaCl₂ and a gas that puts out a candle: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂. Curd and sour food are not kept in brass or copper vessels because their acids react with the metal and form harmful compounds. A farmer adds quicklime, slaked lime or chalk when the soil is acidic. A basic solution also contains H⁺ ions, but fewer than OH⁻ ions. With only red litmus: the paper that turns blue marks the base; use that blue paper on the other two, the one turning it red is the acid, the remaining one is distilled water.",
  "3": "Chapter 3: Metals and Non-Metals. 1. Physical Properties: Metals have metallic lustre, are generally hard, malleable (can be beaten into thin sheets; gold and silver are the most malleable), ductile (can be drawn into thin wires; gold is the most ductile), and are good conductors of heat and electricity. Silver and copper are the best conductors of heat; lead and mercury are comparatively poor conductors. Metals generally have high melting points. Sodium (Na), potassium (K), and lithium (Li) are soft metals that can be easily cut with a knife and have low densities. Mercury is the only metal liquid at room temperature. Non-metals exist as solids or gases, except bromine which is liquid. They are poor conductors of heat and electricity, except graphite (an allotrope of carbon). Carbon allotrope diamond is the hardest natural substance with a very high melting and boiling point. Iodine is a lustrous non-metal. 2. Chemical Properties of Metals: Metals react with oxygen to form metal oxides, which are basic. Some metal oxides, such as aluminium oxide (Al₂O₃) and zinc oxide (ZnO), react with both acids and bases to produce salt and water; these are called amphoteric oxides. Reactions: Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O and Al₂O₃ + 2NaOH → 2NaAlO₂ + H₂O. Most non-metal oxides produce acidic oxides when dissolved in water (e.g. SO₂ + H₂O → H₂SO₃), turning moist blue litmus paper red. Metals like sodium and potassium react violently with cold water, releasing hydrogen gas which immediately catches fire; hence they are stored under kerosene oil. Calcium reacts less violently, and hydrogen bubbles stick to its surface making it float. Aluminium, iron, and zinc react only with steam: 3Fe(s) + 4H₂O(g) → Fe₃O₄(s) + 4H₂(g). Active metals react with dilute acids to produce metal salt and hydrogen gas: Fe + H₂SO₄ → FeSO₄ + H₂. Copper, silver, and gold do not react with dilute acids. Reactivity series: K > Na > Ca > Mg > Al > Zn > Fe > Pb > [H] > Cu > Hg > Ag > Au. A more reactive metal displaces a less reactive metal from its salt solution (displacement reaction). For example, zinc displaces iron from FeSO₄ solution (Zn + FeSO₄ → ZnSO₄ + Fe), and copper displaces silver from AgNO₃ solution (Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag). 3. Formation and Properties of Ionic Compounds: Electron transfer forms ions: Na (2,8,1) loses 1 electron to become Na⁺; Cl (2,8,7) gains 1 electron to become Cl⁻, forming NaCl. Mg (2,8,2) transfers 2 electrons to O (2,6) to form MgO (Mg²⁺ and O²⁻). Two Na atoms transfer 1 electron each to O to form Na₂O (2Na⁺ and O²⁻). Ionic compounds have high melting and boiling points due to strong electrostatic attraction between oppositely charged ions, requiring large amounts of energy to break. They are hard and brittle, soluble in water but insoluble in solvents like kerosene and petrol. They conduct electricity when molten or dissolved in water because ions are free to move, but do not conduct electricity in solid state. 4. Extraction of Metals: Minerals are naturally occurring elements or compounds in the earth's crust. Minerals from which metals can be profitably extracted are ores. Unwanted impurities in ores like sand and clay are gangue. Unreactive metals (Au, Ag, Pt) occur in native/free state. Moderate reactivity metal carbonates are converted to oxides by calcination (heating in limited air) and sulphides by roasting (heating in excess air), then reduced using carbon (e.g., ZnO + C → Zn + CO). Highly reactive metals (Na, Mg, Al) are extracted by electrolytic reduction of molten salts. In electrolytic refining of metal M: anode = impure metal M, cathode = thin strip of pure metal M, electrolyte = acidified aqueous solution of salt of metal M. Insoluble impurities settle at the bottom of the anode as anode mud. 5. Corrosion: Rusting of iron requires both oxygen and water. Prevention: painting, applying grease, galvanisation (coating with zinc), and alloying. For an iron frying pan, applying a zinc coating (galvanisation) or greasing during storage prevents rust. Food cans are coated with tin rather than zinc because zinc is more reactive than tin and can react with food acids. Copper forms a green layer of basic copper carbonate [CuCO₃·Cu(OH)₂] in moist air containing CO₂. Tartaric acid (tamarind) or citric acid (lemon) neutralises and dissolves this basic layer, cleaning the vessel. Aqua regia is a 3:1 mixture of concentrated HCl and concentrated HNO₃ that dissolves noble metals like gold and platinum, causing loss of weight. Copper is used for hot water tanks because it does not react with water or steam, whereas steel (iron alloy) reacts with steam.\nPage 40 answers: liquid metal mercury; cut with knife sodium (also Li, K); best heat conductor silver; poor heat conductor lead (or mercury).\nPage 46 table: B is the most reactive; B displaces copper from copper(II) sulphate (brown deposit); order B > A > C > D.\nPage 55: heating metal oxides with metals, displacement happens for ZnO + Mg → MgO + Zn, CuO + Mg → MgO + Cu, CuO + Zn → ZnO + Cu. Metals that do not corrode easily: gold, platinum. An alloy is a homogeneous mixture of two or more metals, or a metal and a non-metal.\nExercise answers: Q1 (d); Q2 (c) galvanising with zinc (the usual textbook key; greasing and paint do not suit a pan used on heat); Q3 (a) calcium; Q4 (c). Q9 figure: sulphur powder is heated on a spoon over a burner and the gas is collected in an inverted test tube; the gas SO₂ has no effect on dry litmus and turns moist blue litmus red; S + O₂ → SO₂. Q15: aqua regia."
 },
 "chapters": [
  {
   "no": 4,
   "title": "Carbon and its Compounds",
   "context": "Chapter 4: Carbon and Its Compounds.\n\n1. Bonding in Carbon - The Covalent Bond:\n- Carbon atomic number 6, electronic configuration (2, 4). Cannot gain 4 electrons (C⁴⁻ nucleus with 6 protons cannot hold 10 electrons) or lose 4 electrons (C⁴⁺ formation requires huge energy). Hence, carbon forms covalent bonds by sharing electrons.\n- Covalent molecules: H₂, O₂, N₂, CH₄, CO₂ (carbon shares two pairs of electrons with each oxygen atom: O=C=O), S₈ (eight sulfur atoms arranged in a ring/crown shape).\n- In CH₃Cl (chloromethane), carbon shares 3 single electrons with three H atoms and 1 electron with Cl, forming 4 covalent bonds. Covalent bonds have strong intramolecular bonds but weak intermolecular forces, leading to low melting and boiling points, and they do not conduct electricity because no free ions or electrons are formed.\n- Allotropes of carbon: Diamond (rigid 3D structure, hardest substance, non-conductor); Graphite (hexagonal layers bonded by weak van der Waals forces, slippery, good conductor due to one free delocalised electron per carbon atom); Fullerenes (e.g., C-60, soccer ball/geodesic dome structure identified by Buckminster Fuller).\n\n2. Versatile Nature of Carbon:\n- Two main reasons for the enormous number of carbon compounds: (i) Catenation - carbon's unique ability to form bonds with other carbon atoms in long straight chains, branched chains, or cyclic rings; (ii) Tetravalency - carbon has four valence electrons, capable of bonding with 4 other monovalent atoms (H, halogens) or atoms like O, N, S.\n- Saturated hydrocarbons (alkanes): single C-C bonds (CₙH₂ₙ₊₂). Ethane (C₂H₆) has 7 single covalent bonds (one C-C bond and six C-H bonds).\n- Unsaturated hydrocarbons: double bonds (alkenes, CₙH₂ₙ) or triple bonds (alkynes, CₙH₂ₙ₋₂).\n- Structural isomers: compounds having identical molecular formulas but different structures. Pentane (C₅H₁₂) has 3 structural isomers: n-pentane, isopentane (2-methylbutane), and neopentane (2,2-dimethylpropane). Cyclopentane formula is C₅H₁₀ (a 5-carbon ring, each carbon bonded to two H atoms).\n- Functional groups and naming: -OH (alcohol), -CHO (aldehyde), >C=O (ketone), -COOH (carboxylic acid), -Cl/-Br (haloalkanes). Examples: CH₃-CH₂-Br is bromoethane; H-CHO is methanal; CH₃-CH₂-CH₂-CH₂-C≡CH is hex-1-yne. Butanone (CH₃-CO-CH₂-CH₃) has ketone as its functional group.\n\n3. Homologous Series:\n- A series of carbon compounds having the same functional group and similar chemical properties, in which each successive member differs from the previous one by a -CH₂- unit and 14 u molecular mass. Example: Alkanes (CH₄, C₂H₆, C₃H₈).\n\n4. Chemical Properties:\n- Combustion: Carbon and its compounds burn in oxygen releasing CO₂, H₂O, heat, and light. Saturated hydrocarbons undergo complete combustion with excess air, giving a clean blue flame. Incomplete combustion due to limited air supply or unsaturated compounds yields a yellow sooty flame that deposits black carbon soot on the bottom of cooking vessels. Carbon compounds are used as fuels because they burn with high calorific value, releasing large amounts of energy per unit mass without releasing undesirable ash in gas fuels.\n- Oxidation: Ethanol (CH₃CH₂OH) oxidises to ethanoic acid (CH₃COOH) by the addition of oxygen using oxidising agents like alkaline KMnO₄ (potassium permanganate) or acidified K₂Cr₂O₇ (potassium dichromate). An oxidising agent is a substance capable of donating oxygen to other substances.\n- Addition Reaction: Unsaturated hydrocarbons (e.g., C₃H₆, C₂H₂) add hydrogen in the presence of nickel (Ni) or palladium catalyst to form saturated hydrocarbons (hydrogenation). Saturated hydrocarbons (CH₄, C₂H₆, C₃H₈) do not undergo addition reactions. Industrial application: hydrogenation of liquid unsaturated vegetable oils into solid saturated fats (vanaspati ghee).\n- Ethyne (acetylene) burns with air with a sooty, low-temperature flame due to incomplete combustion. When burned with pure oxygen, it undergoes complete combustion, producing an extremely hot flame (about 3000°C) suitable for welding metals.\n- Substitution Reaction: Saturated alkanes react with chlorine in the presence of sunlight (e.g., CH₄ + Cl₂ → CH₃Cl + HCl).\n\n5. Distinguishing Tests:\n- Ethanol vs Ethanoic acid: (i) Physical: Ethanol is a pleasant-smelling liquid (boiling point 78°C); ethanoic acid has a pungent vinegar-like smell and freezes at 16.6°C (glacial acetic acid). (ii) Chemical: Ethanoic acid turns blue litmus red; ethanol does not. Ethanoic acid reacts with sodium hydrogen carbonate (NaHCO₃) or sodium carbonate to release CO₂ gas with brisk effervescence (turns lime water milky); ethanol does not.\n- Butter vs Cooking oil: Cooking oil is unsaturated and rapidly decolourises red-brown bromine water; butter is saturated fat and does not decolourise bromine water.\n\n6. Soaps and Detergents:\n- Soaps are sodium or potassium salts of long-chain fatty acids (carboxylic acids). A soap molecule consists of an ionic hydrophilic head (-COO⁻Na⁺) attracted to water and a long hydrocarbon hydrophobic tail attracted to oil and grease.\n- Cleansing action: In water, soap forms spherical clusters called micelles. The hydrophobic tails face inward dissolving oil/grease, while ionic heads face outwards in water. Mechanical agitation (rubbing, beating, washing machine spinning) is needed to physically pull the micelles containing trapped oily dirt away from fabric fibres into the water.\n- Micelles do not form in ethanol because the hydrophobic tail also dissolves readily in non-polar/organic solvents like ethanol.\n- Soap solution is basic/alkaline: it turns red litmus paper blue, but has no effect on blue litmus paper.\n- Hard water contains Ca²⁺ and Mg²⁺ salts. Soap reacts with these ions to form an insoluble curdy white precipitate called scum, wasting soap.\n- Detergents are sodium salts of sulfonic acids or ammonium salts with chloride/bromide ions. They do not form insoluble scum with Ca²⁺ and Mg²⁺, cleaning effectively and foaming easily in both soft and hard water. Therefore, detergents cannot be used to determine whether water is hard or soft.\nAnswer key: MCQ 1 (b) 7 covalent bonds; 2 (c) ketone; 3 (b) the fuel is not burning completely. Addition reactions are shown by C₃H₆ and C₂H₂. Names: bromoethane; methanal; hex-1-yne. Pentane has 3 structural isomers. Cyclopentane is C₅H₁₀. Bromopentane has isomers: 1-bromopentane, 2-bromopentane, 3-bromopentane (and more with branched chains). Structures: ethanoic acid CH₃COOH; butanone CH₃COCH₂CH₃; hexanal CH₃CH₂CH₂CH₂CH₂CHO. Where an electron dot structure or drawing is asked, describe the shared electron pairs and lone pairs atom by atom.",
   "sections": [
    {
     "title": "In-text Questions (page 61)",
     "questions": [
      {
       "id": "c4-p61-1",
       "no": 1,
       "text": "What would be the electron dot structure of carbon dioxide which has the formula CO₂?"
      },
      {
       "id": "c4-p61-2",
       "no": 2,
       "text": "What would be the electron dot structure of a molecule of sulphur which is made up of eight atoms of sulphur? (Hint – The eight atoms of sulphur are joined together in the form of a ring.)"
      }
     ]
    },
    {
     "title": "In-text Questions (pages 68-69)",
     "questions": [
      {
       "id": "c4-p68-1",
       "no": 1,
       "text": "How many structural isomers can you draw for pentane?"
      },
      {
       "id": "c4-p68-2",
       "no": 2,
       "text": "What are the two properties of carbon which lead to the huge number of carbon compounds we see around us?"
      },
      {
       "id": "c4-p68-3",
       "no": 3,
       "text": "What will be the formula and electron dot structure of cyclopentane?"
      },
      {
       "id": "c4-p68-4",
       "no": 4,
       "text": "Draw the structures for the following compounds.",
       "parts": [
        "(i) Ethanoic acid",
        "(ii) Bromopentane*",
        "(iii) Butanone",
        "(iv) Hexanal.",
        "*Are structural isomers possible for bromopentane?"
       ]
      },
      {
       "id": "c4-p68-5",
       "no": 5,
       "text": "How would you name the following compounds?",
       "parts": [
        "(i) CH₃—CH₂—Br",
        "(ii) the structure H–C(=O)–H (a carbon bonded to two hydrogen atoms and double bonded to oxygen)",
        "(iii) the structure H–C–C–C–C–C≡C–H (a straight six-carbon chain with a triple bond at one end, and hydrogen atoms completing the other valencies)"
       ],
       "context": "The book shows structures (ii) and (iii) as drawings: (ii) is a carbon atom with two hydrogens and a double bond to oxygen (H–C=O with one more H); (iii) is a straight chain of six carbon atoms, with a triple bond between the last two carbons and hydrogens on every other valency."
      }
     ]
    },
    {
     "title": "In-text Questions (page 71)",
     "questions": [
      {
       "id": "c4-p71-1",
       "no": 1,
       "text": "Why is the conversion of ethanol to ethanoic acid an oxidation reaction?"
      },
      {
       "id": "c4-p71-2",
       "no": 2,
       "text": "A mixture of oxygen and ethyne is burnt for welding. Can you tell why a mixture of ethyne and air is not used?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 74)",
     "questions": [
      {
       "id": "c4-p74-1",
       "no": 1,
       "text": "How would you distinguish experimentally between an alcohol and a carboxylic acid?"
      },
      {
       "id": "c4-p74-2",
       "no": 2,
       "text": "What are oxidising agents?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 76)",
     "questions": [
      {
       "id": "c4-p76-1",
       "no": 1,
       "text": "Would you be able to check if water is hard by using a detergent?"
      },
      {
       "id": "c4-p76-2",
       "no": 2,
       "text": "People use a variety of methods to wash clothes. Usually after adding the soap, they ‘beat’ the clothes on a stone, or beat it with a paddle, scrub with a brush or the mixture is agitated in a washing machine. Why is agitation necessary to get clean clothes?"
      }
     ]
    },
    {
     "title": "Exercises (pages 77-78)",
     "questions": [
      {
       "id": "c4-ex-1",
       "no": 1,
       "text": "Ethane, with the molecular formula C₂H₆ has",
       "options": [
        "(a) 6 covalent bonds.",
        "(b) 7 covalent bonds.",
        "(c) 8 covalent bonds.",
        "(d) 9 covalent bonds."
       ]
      },
      {
       "id": "c4-ex-2",
       "no": 2,
       "text": "Butanone is a four-carbon compound with the functional group",
       "options": [
        "(a) carboxylic acid.",
        "(b) aldehyde.",
        "(c) ketone.",
        "(d) alcohol."
       ]
      },
      {
       "id": "c4-ex-3",
       "no": 3,
       "text": "While cooking, if the bottom of the vessel is getting blackened on the outside, it means that",
       "options": [
        "(a) the food is not cooked completely.",
        "(b) the fuel is not burning completely.",
        "(c) the fuel is wet.",
        "(d) the fuel is burning completely."
       ]
      },
      {
       "id": "c4-ex-4",
       "no": 4,
       "text": "Explain the nature of the covalent bond using the bond formation in CH₃Cl."
      },
      {
       "id": "c4-ex-5",
       "no": 5,
       "text": "Draw the electron dot structures for",
       "parts": [
        "(a) ethanoic acid.",
        "(b) H₂S.",
        "(c) propanone.",
        "(d) F₂."
       ]
      },
      {
       "id": "c4-ex-6",
       "no": 6,
       "text": "What is an homologous series? Explain with an example."
      },
      {
       "id": "c4-ex-7",
       "no": 7,
       "text": "How can ethanol and ethanoic acid be differentiated on the basis of their physical and chemical properties?"
      },
      {
       "id": "c4-ex-8",
       "no": 8,
       "text": "Why does micelle formation take place when soap is added to water? Will a micelle be formed in other solvents such as ethanol also?"
      },
      {
       "id": "c4-ex-9",
       "no": 9,
       "text": "Why are carbon and its compounds used as fuels for most applications?"
      },
      {
       "id": "c4-ex-10",
       "no": 10,
       "text": "Explain the formation of scum when hard water is treated with soap."
      },
      {
       "id": "c4-ex-11",
       "no": 11,
       "text": "What change will you observe if you test soap with litmus paper (red and blue)?"
      },
      {
       "id": "c4-ex-12",
       "no": 12,
       "text": "What is hydrogenation? What is its industrial application?"
      },
      {
       "id": "c4-ex-13",
       "no": 13,
       "text": "Which of the following hydrocarbons undergo addition reactions: C₂H₆, C₃H₈, C₃H₆, C₂H₂ and CH4."
      },
      {
       "id": "c4-ex-14",
       "no": 14,
       "text": "Give a test that can be used to differentiate chemically between butter and cooking oil."
      },
      {
       "id": "c4-ex-15",
       "no": 15,
       "text": "Explain the mechanism of the cleaning action of soaps."
      }
     ]
    }
   ]
  },
  {
   "no": 5,
   "title": "Periodic Classification of Elements",
   "context": "Chapter 5: Periodic Classification of Elements. Early Attempts at Classification: 1. Döbereiner's Triads: In 1817, German chemist Johann Wolfgang Döbereiner arranged elements with similar chemical properties into groups of three called triads. When arranged in increasing order of atomic masses, the atomic mass of the middle element was roughly the arithmetic mean of the atomic masses of the other two elements. Example: Li (6.9), Na (23.0), K (39.0). Limitation: Döbereiner could identify only three triads from the elements known at that time, so this system was not broadly useful. 2. Newlands' Law of Octaves: In 1866, John Newlands arranged elements in order of increasing atomic masses, starting from hydrogen (lowest atomic mass) to thorium (56th element). He found that every eighth element had properties similar to that of the first, analogous to musical octaves (Sa, Re, Ga, Ma, Pa, Dha, Ni). Limitations: It was applicable only up to calcium; after calcium, every eighth element did not possess similar properties. Newlands assumed only 56 elements existed and no more would be discovered. To fit elements into his table, he placed two elements in the same slot (e.g., Co and Ni) and put them in the same column as fluorine, chlorine, and bromine, which have entirely different properties, while iron (Fe), resembling Co and Ni, was kept far away. 3. Mendeleev's Periodic Table: Dmitri Ivanovich Mendeleev classified the 63 known elements based on atomic mass and chemical properties, focusing on compounds formed with hydrogen (hydrides) and oxygen (oxides). Mendeleev's Periodic Law states: 'The properties of elements are the periodic function of their atomic masses.' Merits: Mendeleev left gaps for undiscovered elements and predicted their properties accurately, such as Eka-boron (later scandium), Eka-aluminium (gallium), and Eka-silicon (germanium). Noble gases (helium, neon, argon) could be placed in a new group without disturbing the existing order when discovered. Limitations: Hydrogen could not be assigned a fixed position because it showed resemblance to both alkali metals and halogens. Isotopes of elements could not be given separate positions based on atomic mass. Atomic masses did not increase in a regular manner. 4. Modern Periodic Table: In 1913, Henry Moseley showed that atomic number (Z), representing the number of protons in an atom, is a more fundamental property than atomic mass. Modern Periodic Law: 'Properties of elements are a periodic function of their atomic number.' The modern table has 18 vertical columns called groups and 7 horizontal rows called periods. Trends in the Modern Periodic Table: Across a period (left to right): valence electrons increase from 1 to 8; valency increases from 1 to 4 and then decreases to 0; atomic radius decreases due to increased nuclear charge pulling electrons inward; metallic character decreases and non-metallic character increases; oxides change from basic to amphoteric and acidic; ability to lose electrons decreases. Down a group (top to bottom): number of valence electrons remains identical, hence chemical reactivity is similar; number of shells increases by one with each step; atomic size increases; metallic character increases as valence electrons are held less tightly and lost more easily.\nAnswer key. Page 81: yes, some Döbereiner triads appear in Newlands' columns, for example Li, Na, K and Be, Mg, Ca. Page 85: oxides K₂O, CO₂, Al₂O₃, SiO₂, BaO; gaps were also left for scandium (eka-boron) and germanium (eka-silicon). Page 90: elements reacting like magnesium are calcium and beryllium (two valence electrons, same group); one valence electron: Li, Na, K; two: Mg, Ca; filled outer shell: He, Ne, Ar; metals among the first ten elements: Li and Be; most metallic of Ga, Ge, As, Se, Be: Ga is the usual textbook key.\nExercise: Q1 (c); Q2 (b) Mg; Q3 (a) Ne (b) Mg (c) Si (d) B (e) C; Q4 boron group elements have 3 valence electrons and valency 3, fluorine group elements have 7 valence electrons and valency 1; Q5 atomic number 17, similar to F(9); Q6 A is a non-metal, C is less reactive than A, C is smaller than B, A forms an anion; Q7 N 2,5 and P 2,8,5, nitrogen is more electronegative because it is smaller; Q9 elements 12 (Mg) and 38 (Sr).",
   "sections": [
    {
     "title": "In-text Questions (page 81)",
     "questions": [
      {
       "id": "c5-p81-1",
       "no": 1,
       "text": "Did Döbereiner’s triads also exist in the columns of Newlands’ Octaves? Compare and find out."
      },
      {
       "id": "c5-p81-2",
       "no": 2,
       "text": "What were the limitations of Döbereiner’s classification?"
      },
      {
       "id": "c5-p81-3",
       "no": 3,
       "text": "What were the limitations of Newlands’ Law of Octaves?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 85)",
     "questions": [
      {
       "id": "c5-p85-1",
       "no": 1,
       "text": "Use Mendeléev’s Periodic Table to predict the formulae for the oxides of the following elements: K, C, Al, Si, Ba."
      },
      {
       "id": "c5-p85-2",
       "no": 2,
       "text": "Besides gallium, which other elements have since been discovered that were left by Mendeléev in his Periodic Table? (any two)"
      },
      {
       "id": "c5-p85-3",
       "no": 3,
       "text": "What were the criteria used by Mendeléev in creating his Periodic Table?"
      },
      {
       "id": "c5-p85-4",
       "no": 4,
       "text": "Why do you think the noble gases are placed in a separate group?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 90)",
     "questions": [
      {
       "id": "c5-p90-1",
       "no": 1,
       "text": "How could the Modern Periodic Table remove various anomalies of Mendeléev’s Periodic Table?"
      },
      {
       "id": "c5-p90-2",
       "no": 2,
       "text": "Name two elements you would expect to show chemical reactions similar to magnesium. What is the basis for your choice?"
      },
      {
       "id": "c5-p90-3",
       "no": 3,
       "text": "Name",
       "parts": [
        "(a) three elements that have a single electron in their outermost shells.",
        "(b) two elements that have two electrons in their outermost shells.",
        "(c) three elements with filled outermost shells."
       ]
      },
      {
       "id": "c5-p90-4",
       "no": 4,
       "text": "",
       "parts": [
        "(a) Lithium, sodium, potassium are all metals that react with water to liberate hydrogen gas. Is there any similarity in the atoms of these elements?",
        "(b) Helium is an unreactive gas and neon is a gas of extremely low reactivity. What, if anything, do their atoms have in common?"
       ]
      },
      {
       "id": "c5-p90-5",
       "no": 5,
       "text": "In the Modern Periodic Table, which are the metals among the first ten elements?"
      },
      {
       "id": "c5-p90-6",
       "no": 6,
       "text": "By considering their position in the Periodic Table, which one of the following elements would you expect to have maximum metallic characteristic? Ga Ge As Se Be"
      }
     ]
    },
    {
     "title": "Exercises (pages 91-92)",
     "questions": [
      {
       "id": "c5-ex-1",
       "no": 1,
       "text": "Which of the following statements is not a correct statement about the trends when going from left to right across the periods of periodic Table.",
       "options": [
        "(a) The elements become less metallic in nature.",
        "(b) The number of valence electrons increases.",
        "(c) The atoms lose their electrons more easily.",
        "(d) The oxides become more acidic."
       ]
      },
      {
       "id": "c5-ex-2",
       "no": 2,
       "text": "Element X forms a chloride with the formula XCl₂, which is a solid with a high melting point. X would most likely be in the same group of the Periodic Table as",
       "options": [
        "(a) Na",
        "(b) Mg",
        "(c) Al",
        "(d) Si"
       ]
      },
      {
       "id": "c5-ex-3",
       "no": 3,
       "text": "Which element has",
       "parts": [
        "(a) two shells, both of which are completely filled with electrons?",
        "(b) the electronic configuration 2, 8, 2?",
        "(c) a total of three shells, with four electrons in its valence shell?",
        "(d) a total of two shells, with three electrons in its valence shell?",
        "(e) twice as many electrons in its second shell as in its first shell?"
       ]
      },
      {
       "id": "c5-ex-4",
       "no": 4,
       "text": "",
       "parts": [
        "(a) What property do all elements in the same column of the Periodic Table as boron have in common?",
        "(b) What property do all elements in the same column of the Periodic Table as fluorine have in common?"
       ]
      },
      {
       "id": "c5-ex-5",
       "no": 5,
       "text": "An atom has electronic configuration 2, 8, 7.",
       "parts": [
        "(a) What is the atomic number of this element?",
        "(b) To which of the following elements would it be chemically similar? (Atomic numbers are given in parentheses.) N(7) F(9) P(15) Ar(18)"
       ]
      },
      {
       "id": "c5-ex-6",
       "no": 6,
       "text": "The position of three elements A, B and C in the Periodic Table are shown below –",
       "parts": [
        "(a) State whether A is a metal or non-metal.",
        "(b) State whether C is more reactive or less reactive than A.",
        "(c) Will C be larger or smaller in size than B?",
        "(d) Which type of ion, cation or anion, will be formed by element A?"
       ],
       "table": {
        "head": [
         "Group 16",
         "Group 17"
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
       "id": "c5-ex-7",
       "no": 7,
       "text": "Nitrogen (atomic number 7) and phosphorus (atomic number 15) belong to group 15 of the Periodic Table. Write the electronic configuration of these two elements. Which of these will be more electronegative? Why?"
      },
      {
       "id": "c5-ex-8",
       "no": 8,
       "text": "How does the electronic configuration of an atom relate to its position in the Modern Periodic Table?"
      },
      {
       "id": "c5-ex-9",
       "no": 9,
       "text": "In the Modern Periodic Table, calcium (atomic number 20) is surrounded by elements with atomic numbers 12, 19, 21 and 38. Which of these have physical and chemical properties resembling calcium?"
      },
      {
       "id": "c5-ex-10",
       "no": 10,
       "text": "Compare and contrast the arrangement of elements in Mendeléev’s Periodic Table and the Modern Periodic Table."
      }
     ]
    }
   ]
  },
  {
   "no": 6,
   "title": "Life Processes",
   "context": "Chapter 6: Life Processes. Write each answer in simple, exam-friendly English: 1 mark = one line, 2 to 3 marks = 3 to 5 lines, 4 to 5 marks = short structured points. Use only the facts listed here.\nWhat is life: maintenance processes that go on even when an organism is asleep. Visible movement alone does not define life; molecular movement is essential. Basic life processes: nutrition, respiration, transport, excretion. Outside raw materials (food, oxygen) are needed for energy and for building and repairing body parts. In multicellular organisms not all cells touch the environment, and diffusion is too slow over long distances, so special transport systems are needed.\nNUTRITION: Autotrophic (self-feeding) nutrition: photosynthesis. 6CO2 + 12H2O -> C6H12O6 + 6O2 + 6H2O (in chlorophyll and sunlight). Steps: chlorophyll absorbs light energy; light energy is converted to chemical energy and water is split into hydrogen and oxygen; carbon dioxide is reduced to carbohydrates. Carbon dioxide enters (and oxygen leaves) through stomata, which guard cells open and close; water and minerals come from the soil through the roots. Starch is tested with iodine. Conditions: chlorophyll, sunlight, carbon dioxide and water; by-product: oxygen. Heterotrophic nutrition: saprophytic (fungi such as bread mould, yeast, mushroom: food digested outside the body), holozoic (animals: ingest and digest inside), parasitic (cuscuta, ticks, lice, leeches, tapeworm). Amoeba: pseudopodia engulf food into a food vacuole. Paramoecium: cilia sweep food to a fixed spot.\nHuman digestion: mouth: salivary amylase breaks starch into sugar (saliva also moistens food); oesophagus moves food by peristalsis; stomach: gastric glands release hydrochloric acid (makes the medium acidic for pepsin, kills bacteria), pepsin (digests proteins) and mucus (protects the stomach lining); small intestine: bile from the liver makes food alkaline and emulsifies fats, pancreatic juice has trypsin (proteins) and lipase (emulsified fats), intestinal juice completes digestion (proteins to amino acids, complex carbohydrates to glucose, fats to fatty acids and glycerol); the inner wall has millions of finger-like villi that increase the surface area for absorption and are rich in blood vessels; the large intestine absorbs water and the rest leaves through the anus. Digestive enzymes break large insoluble food molecules into small soluble ones. Tooth decay: bacteria act on sugar to make acid that dissolves enamel; brush after eating.\nRESPIRATION: glucose (6C) is broken into pyruvate (3C) in the cytoplasm. Anaerobic (no oxygen): yeast gives ethanol + CO2 + energy; muscle cells give lactic acid + energy (cramps). Aerobic: pyruvate is broken into CO2 + water + much more energy in the mitochondria. ATP is the energy currency of the cell. Aerobic respiration releases much more energy than anaerobic. Terrestrial organisms get oxygen from the air, which has much more oxygen than water and diffuses faster, so they need not breathe as fast as aquatic organisms. Plants: stomata (leaves), lenticels (stems), roots. Fish: gills. Humans: nostrils, nasal passage, pharynx, larynx, trachea (rings of cartilage keep it open), bronchi, bronchioles, alveoli (balloon-like, thin walls, rich in blood capillaries, very large total surface area for gas exchange). Haemoglobin in red blood cells carries oxygen; carbon dioxide is mostly carried dissolved in blood plasma. Deficiency of haemoglobin (anaemia) means less oxygen reaches tissues, so weakness and tiredness.\nTRANSPORT in humans: heart with four chambers (two atria, two ventricles), valves prevent backflow; oxygenated and deoxygenated blood are kept separate so that body temperature and high energy needs are met efficiently (mammals, birds). Double circulation: blood passes through the heart twice in one cycle (lungs circuit and body circuit). Blood = plasma + RBC + WBC + platelets; platelets clot blood. Arteries: thick elastic walls, carry blood from the heart; veins: thin walls with valves, carry blood to the heart; capillaries: one-cell-thick walls, exchange of materials. Blood pressure about 120/80 mm Hg. Lymph carries digested fat and drains excess fluid from tissues back to blood. In plants: xylem (tracheids and vessels) carries water and minerals, driven by root pressure at night and mainly by transpiration pull in the day; phloem carries food (sucrose, amino acids) in all directions by translocation using ATP energy; xylem flow is upward only and uses no energy directly, phloem flow is both ways and uses energy.\nEXCRETION: human excretory system: two kidneys, two ureters, urinary bladder, urethra. Nephron: glomerulus (cluster of capillaries) inside Bowman's capsule, then a long tubule; filtration, then selective reabsorption of glucose, amino acids, salts and water, and tubular secretion; urine collects in the ureter, is stored in the bladder and passes out through the urethra. About 180 L is filtered a day but only 1-2 L is passed as urine; the amount depends on how much excess water there is in the body and how much waste must be removed. Artificial kidney (dialysis) is used when kidneys fail. Plants: get rid of oxygen and CO2 by diffusion, excess water by transpiration, waste stored in cell vacuoles, old leaves, bark, and resins and gums.\nAnswer key for MCQ exercises: 1 (c) excretion; 2 (a) transport of water; 3 (d) all of the above; 4 (b) mitochondria. Alveoli and nephrons: both are thin-walled, well supplied with capillaries and have a large surface area; alveoli exchange gases between air and blood, nephrons filter blood and reabsorb useful substances to form urine.",
   "sections": [
    {
     "title": "In-text Questions (page 95)",
     "questions": [
      {
       "id": "c6-p95-1",
       "no": 1,
       "text": "Why is diffusion insufficient to meet the oxygen requirements of multi- cellular organisms like humans?"
      },
      {
       "id": "c6-p95-2",
       "no": 2,
       "text": "What criteria do we use to decide whether something is alive?"
      },
      {
       "id": "c6-p95-3",
       "no": 3,
       "text": "What are outside raw materials used for by an organism?"
      },
      {
       "id": "c6-p95-4",
       "no": 4,
       "text": "What processes would you consider essential for maintaining life?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 101)",
     "questions": [
      {
       "id": "c6-p101-1",
       "no": 1,
       "text": "What are the differences between autotrophic nutrition and heterotrophic nutrition?"
      },
      {
       "id": "c6-p101-2",
       "no": 2,
       "text": "Where do plants get each of the raw materials required for photosynthesis?"
      },
      {
       "id": "c6-p101-3",
       "no": 3,
       "text": "What is the role of the acid in our stomach?"
      },
      {
       "id": "c6-p101-4",
       "no": 4,
       "text": "What is the function of digestive enzymes?"
      },
      {
       "id": "c6-p101-5",
       "no": 5,
       "text": "How is the small intestine designed to absorb digested food?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 105)",
     "questions": [
      {
       "id": "c6-p105-1",
       "no": 1,
       "text": "What advantage over an aquatic organism does a terrestrial organism have with regard to obtaining oxygen for respiration?"
      },
      {
       "id": "c6-p105-2",
       "no": 2,
       "text": "What are the different ways in which glucose is oxidised to provide energy in various organisms?"
      },
      {
       "id": "c6-p105-3",
       "no": 3,
       "text": "How is oxygen and carbon dioxide transported in human beings?"
      },
      {
       "id": "c6-p105-4",
       "no": 4,
       "text": "How are the lungs designed in human beings to maximise the area for exchange of gases?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 110)",
     "questions": [
      {
       "id": "c6-p110-1",
       "no": 1,
       "text": "What are the components of the transport system in human beings? What are the functions of these components?"
      },
      {
       "id": "c6-p110-2",
       "no": 2,
       "text": "Why is it necessary to separate oxygenated and deoxygenated blood in mammals and birds?"
      },
      {
       "id": "c6-p110-3",
       "no": 3,
       "text": "What are the components of the transport system in highly organised plants?"
      },
      {
       "id": "c6-p110-4",
       "no": 4,
       "text": "How are water and minerals transported in plants?"
      },
      {
       "id": "c6-p110-5",
       "no": 5,
       "text": "How is food transported in plants?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 112)",
     "questions": [
      {
       "id": "c6-p112-1",
       "no": 1,
       "text": "Describe the structure and functioning of nephrons."
      },
      {
       "id": "c6-p112-2",
       "no": 2,
       "text": "What are the methods used by plants to get rid of excretory products?"
      },
      {
       "id": "c6-p112-3",
       "no": 3,
       "text": "How is the amount of urine produced regulated?"
      }
     ]
    },
    {
     "title": "Exercises (page 113)",
     "questions": [
      {
       "id": "c6-ex-1",
       "no": 1,
       "text": "The kidneys in human beings are a part of the system for",
       "options": [
        "(a) nutrition.",
        "(b) respiration.",
        "(c) excretion.",
        "(d) transportation."
       ]
      },
      {
       "id": "c6-ex-2",
       "no": 2,
       "text": "The xylem in plants are responsible for",
       "options": [
        "(a) transport of water.",
        "(b) transport of food.",
        "(c) transport of amino acids.",
        "(d) transport of oxygen."
       ]
      },
      {
       "id": "c6-ex-3",
       "no": 3,
       "text": "The autotrophic mode of nutrition requires",
       "options": [
        "(a) carbon dioxide and water.",
        "(b) chlorophyll.",
        "(c) sunlight.",
        "(d) all of the above."
       ]
      },
      {
       "id": "c6-ex-4",
       "no": 4,
       "text": "The breakdown of pyruvate to give carbon dioxide, water and energy takes place in",
       "options": [
        "(a) cytoplasm.",
        "(b) mitochondria.",
        "(c) chloroplast.",
        "(d) nucleus."
       ]
      },
      {
       "id": "c6-ex-5",
       "no": 5,
       "text": "How are fats digested in our bodies? Where does this process take place?"
      },
      {
       "id": "c6-ex-6",
       "no": 6,
       "text": "What is the role of saliva in the digestion of food?"
      },
      {
       "id": "c6-ex-7",
       "no": 7,
       "text": "What are the necessary conditions for autotrophic nutrition and what are its by- products?"
      },
      {
       "id": "c6-ex-8",
       "no": 8,
       "text": "What are the differences between aerobic and anaerobic respiration? Name some organisms that use the anaerobic mode of respiration."
      },
      {
       "id": "c6-ex-9",
       "no": 9,
       "text": "How are the alveoli designed to maximise the exchange of gases?"
      },
      {
       "id": "c6-ex-10",
       "no": 10,
       "text": "What would be the consequences of a deficiency of haemoglobin in our bodies?"
      },
      {
       "id": "c6-ex-11",
       "no": 11,
       "text": "Describe double circulation in human beings. Why is it necessary?"
      },
      {
       "id": "c6-ex-12",
       "no": 12,
       "text": "What are the differences between the transport of materials in xylem and phloem?"
      },
      {
       "id": "c6-ex-13",
       "no": 13,
       "text": "Compare the functioning of alveoli in the lungs and nephrons in the kidneys with respect to their structure and functioning."
      }
     ]
    }
   ]
  },
  {
   "no": 7,
   "title": "Control and Coordination",
   "context": "Chapter 7: Control and Coordination. Write each answer in simple, exam-friendly English: 1 mark = one line, 2 to 3 marks = 3 to 5 lines, 4 to 5 marks = short structured points. Use only the facts listed here; for diagram questions describe the diagram in words with labels.\nControl and coordination: living things respond to changes in the environment; animals use nervous and hormonal systems, plants use hormones only. NERVOUS SYSTEM: receptors (sense organs) detect stimuli: eye (light), ear (sound and balance), nose (smell), tongue (taste), skin (touch, temperature). Neuron: dendrite (receives information), cell body, axon (carries impulse away), nerve ending. Information acquired at the dendritic tip sets off a chemical reaction that creates an electrical impulse, which travels to the axon end, where it releases chemicals that cross the synapse (the gap between two neurons) and start a new impulse in the next neuron. Neuromuscular junction passes impulses to muscles. If receptors fail (for example in the eye, ear, or skin), the person cannot sense that stimulus and may be harmed.\nReflex action: sudden, automatic response to a stimulus (for example pulling the hand away from a hot object, or the knee-jerk) which does not need conscious thinking. Reflex arc: receptor -> sensory neuron -> spinal cord (relay neuron) -> motor neuron -> effector (muscle). Reason for reflex arcs: thinking takes time, so the spinal cord (and not the brain) handles quick, dangerous situations; the signal still reaches the brain so we become aware. Walking and writing are voluntary actions decided by the brain; involuntary actions (heartbeat, digestion, breathing) are controlled by the mid and hind brain without thinking; reflex actions are rapid, involuntary and controlled by the spinal cord.\nHuman brain: forebrain (cerebrum: thinking, memory, voluntary action, sensory areas, hunger centre), midbrain, hindbrain (cerebellum: posture, balance and precision of voluntary actions; pons; medulla: involuntary actions such as blood pressure, salivation, vomiting). The brain and spinal cord form the central nervous system; they are protected by the skull and the vertebral column and by cerebrospinal fluid. Smell of agarbatti: olfactory receptors in the nose send a signal to the olfactory area of the forebrain, which interprets it. In a spinal cord injury, signals between the brain and the body below the injury (sensation and voluntary movement) are cut off; reflex arcs below the injury may still work.\nPLANTS: movement in response to stimuli: tropic (directional) and nastic. Phototropism (shoots bend towards light, roots away), geotropism (roots grow down, shoots up), hydrotropism (roots grow towards water), chemotropism (pollen tube grows towards the ovule). Sensitive plant (Mimosa): leaves fold when touched; it is a quick response caused by changes in water in the cells (turgor), not growth, and there is no nerve; the shoot bending towards light is a slow, growth-based response. Plant hormones: auxin (made at the shoot tip, helps cells grow longer; when light comes from one side auxin moves to the shady side, so that side grows faster and the shoot bends towards light; in a tendril, auxin makes the cells on the far side from the support grow faster, so it coils), gibberellins (stem growth), cytokinins (cell division, fruits and seeds, delay ageing), abscisic acid (inhibits growth, wilting of leaves). Hydrotropism experiment: put dry soil in a tray, place a clay pot with water in the middle, and sow seeds near the pot; the roots bend towards the pot.\nHORMONES IN ANIMALS: chemical messengers from endocrine glands carried by the blood. Adrenaline (adrenal gland): secreted in fear or stress; heart beats faster, breathing rate and blood supply to muscles rise, digestive system blood supply falls: the body is ready for fight or flight. Thyroxin (thyroid): regulates carbohydrate, fat and protein metabolism, needs iodine; iodised salt prevents goitre. Growth hormone (pituitary): growth of body; deficiency gives dwarfism, excess gives gigantism. Insulin (pancreas): lowers blood sugar; in diabetes, too little insulin is made so blood sugar rises, so insulin injections are given. Testosterone (testes) and oestrogen (ovaries) bring changes at puberty. Feedback mechanism controls the amount of hormone: if sugar rises, the pancreas makes more insulin, and when sugar falls, it makes less. Differences, nervous and hormonal control: nervous is by electrical impulses along nerves, fast, short-lived, to a specific target; hormonal is by chemicals in blood, slow, long-lasting, can reach many targets.\nAnswer key for MCQ exercises: 1 (d) Cytokinin; 2 (b) synapse; 3 (d) all of the above.",
   "sections": [
    {
     "title": "In-text Questions (page 119)",
     "questions": [
      {
       "id": "c7-p119-1",
       "no": 1,
       "text": "What is the difference between a reflex action and walking?"
      },
      {
       "id": "c7-p119-2",
       "no": 2,
       "text": "What happens at the synapse between two neurons?"
      },
      {
       "id": "c7-p119-3",
       "no": 3,
       "text": "Which part of the brain maintains posture and equilibrium of the body?"
      },
      {
       "id": "c7-p119-4",
       "no": 4,
       "text": "How do we detect the smell of an agarbatti (incense stick)?"
      },
      {
       "id": "c7-p119-5",
       "no": 5,
       "text": "What is the role of the brain in reflex action?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 122)",
     "questions": [
      {
       "id": "c7-p122-1",
       "no": 1,
       "text": "What are plant hormones?"
      },
      {
       "id": "c7-p122-2",
       "no": 2,
       "text": "How is the movement of leaves of the sensitive plant different from the movement of a shoot towards light?"
      },
      {
       "id": "c7-p122-3",
       "no": 3,
       "text": "Give an example of a plant hormone that promotes growth."
      },
      {
       "id": "c7-p122-4",
       "no": 4,
       "text": "How do auxins promote the growth of a tendril around a support?"
      },
      {
       "id": "c7-p122-5",
       "no": 5,
       "text": "Design an experiment to demonstrate hydrotropism."
      }
     ]
    },
    {
     "title": "In-text Questions (page 125)",
     "questions": [
      {
       "id": "c7-p125-1",
       "no": 1,
       "text": "How does chemical coordination take place in animals?"
      },
      {
       "id": "c7-p125-2",
       "no": 2,
       "text": "Why is the use of iodised salt advisable?"
      },
      {
       "id": "c7-p125-3",
       "no": 3,
       "text": "How does our body respond when adrenaline is secreted into the blood?"
      },
      {
       "id": "c7-p125-4",
       "no": 4,
       "text": "Why are some patients of diabetes treated by giving injections of insulin?"
      }
     ]
    },
    {
     "title": "Exercises (pages 125-126)",
     "questions": [
      {
       "id": "c7-ex-1",
       "no": 1,
       "text": "Which of the following is a plant hormone?",
       "options": [
        "(a) Insulin",
        "(b) Thyroxin",
        "(c) Oestrogen",
        "(d) Cytokinin."
       ]
      },
      {
       "id": "c7-ex-2",
       "no": 2,
       "text": "The gap between two neurons is called a",
       "options": [
        "(a) dendrite.",
        "(b) synapse.",
        "(c) axon.",
        "(d) impulse."
       ]
      },
      {
       "id": "c7-ex-3",
       "no": 3,
       "text": "The brain is responsible for",
       "options": [
        "(a) thinking.",
        "(b) regulating the heart beat.",
        "(c) balancing the body.",
        "(d) all of the above."
       ]
      },
      {
       "id": "c7-ex-4",
       "no": 4,
       "text": "What is the function of receptors in our body? Think of situations where receptors do not work properly. What problems are likely to arise?"
      },
      {
       "id": "c7-ex-5",
       "no": 5,
       "text": "Draw the structure of a neuron and explain its function."
      },
      {
       "id": "c7-ex-6",
       "no": 6,
       "text": "How does phototropism occur in plants?"
      },
      {
       "id": "c7-ex-7",
       "no": 7,
       "text": "Which signals will get disrupted in case of a spinal cord injury?"
      },
      {
       "id": "c7-ex-8",
       "no": 8,
       "text": "How does chemical coordination occur in plants?"
      },
      {
       "id": "c7-ex-9",
       "no": 9,
       "text": "What is the need for a system of control and coordination in an organism?"
      },
      {
       "id": "c7-ex-10",
       "no": 10,
       "text": "How are involuntary actions and reflex actions different from each other?"
      },
      {
       "id": "c7-ex-11",
       "no": 11,
       "text": "Compare and contrast nervous and hormonal mechanisms for control and coordination in animals."
      },
      {
       "id": "c7-ex-12",
       "no": 12,
       "text": "What is the difference between the manner in which movement takes place in a sensitive plant and the movement in our legs?"
      }
     ]
    }
   ]
  },
  {
   "no": 8,
   "title": "How do Organisms Reproduce?",
   "context": "Chapter 8: How do Organisms Reproduce?. Reproduction makes new individuals of the same species. The basic event is copying of DNA inside the cell (with a cell-division machinery); DNA copying is never 100% perfect, so small variations appear. Variation is important for the survival of a SPECIES in a changing environment (e.g. some heat-resistant bacteria survive global warming) but is not essential for one individual. ASEXUAL methods (a single parent): (1) Fission - Amoeba divides into two (binary fission, in any plane); Leishmania has a whip-like flagellum at one end so division follows a definite orientation; Plasmodium (malaria parasite) divides into many daughter cells at once (multiple fission). (2) Fragmentation - Spirogyra (filamentous green alga) breaks into pieces and each piece grows into a new filament. (3) Regeneration - Hydra and Planaria cut into pieces: each piece grows into a complete new organism through specialised cells that divide rapidly and then change into different cell types (development is organised). Regeneration is not the same as reproduction because most organisms do not depend on being cut to multiply. (4) Budding - Hydra forms a bud (a bulge) at one spot by repeated cell division; it grows into a small Hydra and detaches; yeast also buds. (5) Vegetative propagation - roots, stems and leaves give new plants: potato eyes, Bryophyllum leaf notches, money plant stem cuttings (node needed), sugarcane, rose, grapes (cutting, layering, grafting). Advantages: plants without seeds (banana, orange, jasmine, rose) can be grown; new plants flower and fruit earlier; they are genetically identical to the parent. (6) Tissue culture - a few cells from the growing tip are put in an artificial medium with hormones to form callus, then moved to another medium to grow into plantlets; used for ornamental plants and disease-free plants. (7) Spore formation - Rhizopus (bread mould) has thread-like hyphae; the sporangia (blob-like) contain spores with thick protective walls; spores germinate on a moist surface. Asexual methods involve one parent only. SEXUAL reproduction: two individuals (male and female) produce gametes; DNA of two parents combines so variation is greater and the chromosome number and DNA amount are kept constant because gametes have half the number of chromosomes (germ cells are formed by special cell division). Male gamete (motile) and female gamete (stores food, larger). Zygote forms after fertilisation. FLOWERING PLANTS: flower parts - sepals (calyx), petals (corolla), stamens (male: anther + filament; anther makes pollen), pistil/carpel (female: stigma, style, ovary; ovary has ovules; each ovule has an egg cell). Unisexual flowers (papaya, watermelon) vs bisexual flowers (Hibiscus, mustard). Pollination = transfer of pollen from anther to stigma (self-pollination within the same flower; cross-pollination to another flower, by wind, water, animals). After landing, pollen grain grows a pollen tube through the style to the ovule; the male gamete fuses with the egg = fertilisation, giving the zygote, which divides to form the embryo. Ovule becomes the seed, ovary becomes the fruit; petals, sepals, stamens, style and stigma usually wither. Seed germination: the seed has the embryo and food store (cotyledons); under suitable conditions the embryo grows into a seedling. Activity 8.8: soaked gram/pea seeds show seed coat, cotyledons, plumule (future shoot) and radicle (future root). HUMAN REPRODUCTION: puberty (adolescence) changes - hair in armpits and genital area, skin becomes oily (pimples), voice changes; in girls breast size increases, nipple skin darkens, menstrual cycle begins; in boys moustache and beard appear, voice cracks/deepens. Male system: testes (inside scrotum, which is outside the abdomen because sperm formation needs a lower temperature; testes make sperm and testosterone), vas deferens, urethra (common path for sperm and urine), prostate gland and seminal vesicle (secrete fluid giving nourishment and fluid medium for sperm), penis. Sperm are tiny with a tail. Female system: ovaries (make eggs and hormones; many immature eggs at birth, one egg is released from one ovary every month after puberty), oviducts/fallopian tubes (fertilisation occurs here), uterus (womb; embryo implants and grows), cervix, vagina. During intercourse sperm are deposited in the vagina, travel up to the oviduct and may fertilise the egg. The zygote divides to form an embryo that is implanted in the thick, spongy lining of the uterus. The placenta (disc-like tissue with villi) connects embryo to mother's blood supply: glucose, oxygen go to the embryo; waste goes to the mother; gestation is about nine months; birth happens by contraction of the uterine muscles. If the egg is not fertilised, it lives about a day; the thick uterine lining breaks down and leaves the body through the vagina as blood and mucus: menstruation, about every month, 2 to 8 days. REPRODUCTIVE HEALTH: sexually transmitted diseases (bacterial: gonorrhoea, syphilis; viral: warts, HIV-AIDS). Condoms prevent many STDs and pregnancy (mechanical barrier). Contraception methods: mechanical barrier (condom, diaphragm), oral pills (hormonal changes stop the release of eggs; may have side effects), Copper-T / IUD placed in the uterus (does NOT protect against STDs), surgical methods - vasectomy (blocking vas deferens in men) and tubectomy (blocking fallopian tubes in women). Surgical abortion has risks and misuse such as female foeticide (sex determination before birth) is illegal and harms the sex ratio. Population growth makes it hard to maintain a decent standard of living; contraception helps keep families small and healthy.\nExercise MCQ key: 1 (b) yeast; 2 (c) vas deferens; 3 (d) pollen grains.",
   "sections": [
    {
     "title": "In-text Questions (page 128)",
     "questions": [
      {
       "id": "c8-p128-1",
       "no": 1,
       "text": "What is the importance of DNA copying in reproduction?"
      },
      {
       "id": "c8-p128-2",
       "no": 2,
       "text": "Why is variation beneficial to the species but not necessarily for the individual?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 133)",
     "questions": [
      {
       "id": "c8-p133-1",
       "no": 1,
       "text": "How does binary fission differ from multiple fission?"
      },
      {
       "id": "c8-p133-2",
       "no": 2,
       "text": "How will an organism be benefited if it reproduces through spores?"
      },
      {
       "id": "c8-p133-3",
       "no": 3,
       "text": "Can you think of reasons why more complex organisms cannot give rise to new individuals through regeneration?"
      },
      {
       "id": "c8-p133-4",
       "no": 4,
       "text": "Why is vegetative propagation practised for growing some types of plants?"
      },
      {
       "id": "c8-p133-5",
       "no": 5,
       "text": "Why is DNA copying an essential part of the process of reproduction?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 140)",
     "questions": [
      {
       "id": "c8-p140-1",
       "no": 1,
       "text": "How is the process of pollination different from fertilisation?"
      },
      {
       "id": "c8-p140-2",
       "no": 2,
       "text": "What is the role of the seminal vesicles and the prostate gland?"
      },
      {
       "id": "c8-p140-3",
       "no": 3,
       "text": "What are the changes seen in girls at the time of puberty?"
      },
      {
       "id": "c8-p140-4",
       "no": 4,
       "text": "How does the embryo get nourishment inside the mother’s body?"
      },
      {
       "id": "c8-p140-5",
       "no": 5,
       "text": "If a woman is using a copper -T, will it help in protecting her from sexually transmitted diseases?"
      }
     ]
    },
    {
     "title": "Exercises (page 141)",
     "questions": [
      {
       "id": "c8-ex-1",
       "no": 1,
       "text": "Asexual reproduction takes place through budding in",
       "options": [
        "(a) amoeba.",
        "(b) yeast.",
        "(c) plasmodium.",
        "(d) leishmania."
       ]
      },
      {
       "id": "c8-ex-2",
       "no": 2,
       "text": "Which of the following is not a part of the female reproductive system in human beings?",
       "options": [
        "(a) Ovary",
        "(b) Uterus",
        "(c) Vas deferens",
        "(d) Fallopian tube"
       ]
      },
      {
       "id": "c8-ex-3",
       "no": 3,
       "text": "The anther contains",
       "options": [
        "(a) sepals.",
        "(b) ovules.",
        "(c) carpel.",
        "(d) pollen grains."
       ]
      },
      {
       "id": "c8-ex-4",
       "no": 4,
       "text": "What are the advantages of sexual reproduction over asexual reproduction?"
      },
      {
       "id": "c8-ex-5",
       "no": 5,
       "text": "What are the functions performed by the testis in human beings?"
      },
      {
       "id": "c8-ex-6",
       "no": 6,
       "text": "Why does menstruation occur?"
      },
      {
       "id": "c8-ex-7",
       "no": 7,
       "text": "Draw a labelled diagram of the longitudinal section of a flower."
      },
      {
       "id": "c8-ex-8",
       "no": 8,
       "text": "What are the different methods of contraception?"
      },
      {
       "id": "c8-ex-9",
       "no": 9,
       "text": "How are the modes for reproduction different in unicellular and multicellular organisms?"
      },
      {
       "id": "c8-ex-10",
       "no": 10,
       "text": "How does reproduction help in providing stability to populations of species?"
      },
      {
       "id": "c8-ex-11",
       "no": 11,
       "text": "What could be the reasons for adopting contraceptive methods?"
      }
     ]
    }
   ]
  },
  {
   "no": 9,
   "title": "Heredity and Evolution",
   "context": "Chapter 9: Heredity and Evolution. Asexual reproduction gives only small variations (from DNA copying errors); sexual reproduction gives much more variation. Variations that help an organism survive in its environment are naturally selected. Heredity = transmission of traits from parents to offspring; the two parents contribute equal genetic material (so each trait has two versions in the child). MENDEL (Gregor Johann Mendel, 1822-1884, Austrian monk, worked on garden pea Pisum sativum for about seven years): Monohybrid cross: tall (TT) x dwarf (tt). F1: all tall (Tt) - so tallness is dominant and dwarfness recessive. Self-pollination of F1 gives F2 with tall and dwarf in the ratio 3:1; genotype ratio TT:Tt:tt = 1:2:1. Trait that shows up in F1 = dominant; trait that disappears in F1 but reappears in F2 = recessive. T needs only one copy to make the plant tall, t needs two copies to make it dwarf. Dihybrid cross: round yellow seeds (RRYY) x wrinkled green seeds (rryy). F1: all round yellow (RrYy), so round and yellow are dominant. F1 self-pollinated: F2 gives round yellow 315 : round green 108 : wrinkled yellow 101 : wrinkled green 32 (total 556), about 9:3:3:1. The new combinations (round green, wrinkled yellow) show that seed shape and seed colour are inherited INDEPENDENTLY. Traits: genes are segments of DNA that code for proteins. Example: height in plants is controlled by an enzyme that helps make a plant hormone; an efficient enzyme gives more hormone and a tall plant, an inefficient enzyme gives a dwarf plant. Both parents contribute equally a copy of each gene; each germ cell has one copy of each chromosome so the chromosome number is restored at fertilisation. Chromosomes carry genes; each cell has pairs of chromosomes, one of each pair from each parent. SEX DETERMINATION in humans: 23 pairs of chromosomes; 22 pairs are autosomes, the 23rd pair is the sex chromosomes. Women have XX, men have XY. All eggs carry X; sperm carry either X or Y. If an X sperm fertilises the egg the child is a girl (XX); if a Y sperm fertilises the egg the child is a boy (XY). So the sex of a child is determined by the father's sperm, not the mother. In some animals (some reptiles) temperature of incubation decides sex; in snails sex can change. EVOLUTION: Example of beetles - a population of red beetles living on green bushes; crows eat red ones easily. A colour variation (green) arises by chance in reproduction; green beetles are not seen by crows so their number increases: natural selection. In another case a blue beetle appears but a variation arises only by chance; an elephant stepping on the bushes kills most beetles - the survivors are by chance mostly blue: genetic drift (accidental change in gene frequency in small populations, not due to survival advantage). In a third case, beetles' food plants get diseased, so beetles are poorly nourished, weight falls, but their genes for weight do not change - the acquired trait (low weight) is not inherited. Acquired traits (like cutting tails of rats for generations) do not change the DNA of germ cells and are not passed to offspring; only changes in germ-cell DNA are inherited. Charles Darwin (1809-1882): at age 22 he went on a 5-year voyage on HMS Beagle (South America, islands); he proposed natural selection as the mechanism of evolution but did not know how variations arise, because Mendel's work (unknown to him) explained it. Origin of life: J.B.S. Haldane (1929) suggested life came from inorganic molecules. Stanley L. Miller and Harold C. Urey (1953) built an apparatus with ammonia, methane and hydrogen sulphide (no oxygen) in water at about 100 degrees Celsius with sparks (like lightning) and found after a week that 15% of the carbon had converted to simple compounds including amino acids which make proteins. SPECIATION: formation of a new species when populations are separated and cannot interbreed. Factors: geographical isolation (rivers, mountains), gene flow stopped, genetic drift, natural selection. In asexually reproducing organisms geographical isolation is not the main factor because they do not need a mate; in self-pollinating plants too it is not a major factor. Over time DNA changes accumulate. EVOLUTIONARY RELATIONSHIPS: Characteristics (morphology, body design, e.g. skeletal presence) help to classify and trace relationships. Homologous organs = same basic structure but different functions (forelimbs of frog, lizard, bird, human; the common ancestor). Analogous organs = different origin and structure but similar function (wings of a bat and a bird; the bat's wing is skin stretched over elongated fingers, bird's wing is covered with feathers). Fossils (hardened remains or impressions of dead organisms in rocks) show extinct organisms and evolution; the depth of the rock layer (and radioactive dating such as carbon-14) tells their age; examples shown: ammonite, trilobite, fish fossil (Knightia), dinosaur skull from Narmada valley. Artificial selection: wild cabbage gave cabbage, broccoli, cauliflower, kohlrabi and kale. Molecular phylogeny: comparing DNA of species shows how closely related they are. Evolution should not be equated with 'progress': it is the generation of diversity and shaping by selection; no real progress. Bacteria are the most successful in many environments; humans are not the 'pinnacle'. HUMAN EVOLUTION: all humans belong to one species Homo sapiens, which originated in Africa; groups migrated to West Asia, Central Asia, Eurasia, South Asia, East Asia, then to the Indonesian islands, the Philippines, Australia and via the Bering land to America. Skin colour and other differences are variations; there is no biological basis for 'races'. Methods to trace human evolution: excavating, time-dating, studying fossils, DNA sequencing.\nExercise MCQ key: 1 (c) TtWW (the tall parent is Tt because half the progeny are short, and all progeny are violet so the violet parent is WW); 2 (a) our arm and a dog's fore-leg; 3 (a) a Chinese school-boy (same species, so most traits in common).",
   "sections": [
    {
     "title": "In-text Questions (page 143)",
     "questions": [
      {
       "id": "c9-p143-1",
       "no": 1,
       "text": "If a trait A exists in 10% of a population of an asexually reproducing species and a trait B exists in 60% of the same population, which trait is likely to have arisen earlier?"
      },
      {
       "id": "c9-p143-2",
       "no": 2,
       "text": "How does the creation of variations in a species promote survival?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 147)",
     "questions": [
      {
       "id": "c9-p147-1",
       "no": 1,
       "text": "How do Mendel’s experiments show that traits may be dominant or recessive?"
      },
      {
       "id": "c9-p147-2",
       "no": 2,
       "text": "How do Mendel’s experiments show that traits are inherited independently?"
      },
      {
       "id": "c9-p147-3",
       "no": 3,
       "text": "A man with blood group A marries a woman with blood group O and their daughter has blood group O. Is this information enough to tell you which of the traits – blood group A or O – is dominant? Why or why not?"
      },
      {
       "id": "c9-p147-4",
       "no": 4,
       "text": "How is the sex of the child determined in human beings?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 150)",
     "questions": [
      {
       "id": "c9-p150-1",
       "no": 1,
       "text": "What are the different ways in which individuals with a particular trait may increase in a population?"
      },
      {
       "id": "c9-p150-2",
       "no": 2,
       "text": "Why are traits acquired during the life-time of an individual not inherited?"
      },
      {
       "id": "c9-p150-3",
       "no": 3,
       "text": "Why are the small numbers of surviving tigers a cause of worry from the point of view of genetics?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 151)",
     "questions": [
      {
       "id": "c9-p151-1",
       "no": 1,
       "text": "What factors could lead to the rise of a new species?"
      },
      {
       "id": "c9-p151-2",
       "no": 2,
       "text": "Will geographical isolation be a major factor in the speciation of a self- pollinating plant species? Why or why not?"
      },
      {
       "id": "c9-p151-3",
       "no": 3,
       "text": "Will geographical isolation be a major factor in the speciation of an organism that reproduces asexually? Why or why not?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 156)",
     "questions": [
      {
       "id": "c9-p156-1",
       "no": 1,
       "text": "Give an example of characteristics being used to determine how close two species are in evolutionary terms."
      },
      {
       "id": "c9-p156-2",
       "no": 2,
       "text": "Can the wing of a butterfly and the wing of a bat be considered homologous organs? Why or why not?"
      },
      {
       "id": "c9-p156-3",
       "no": 3,
       "text": "What are fossils? What do they tell us about the process of evolution?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 158)",
     "questions": [
      {
       "id": "c9-p158-1",
       "no": 1,
       "text": "Why are human beings who look so different from each other in terms of size, colour and looks said to belong to the same species?"
      },
      {
       "id": "c9-p158-2",
       "no": 2,
       "text": "In evolutionary terms, can we say which among bacteria, spiders, fish and chimpanzees have a ‘better’ body design? Why or why not?"
      }
     ]
    },
    {
     "title": "Exercises (page 159)",
     "questions": [
      {
       "id": "c9-ex-1",
       "no": 1,
       "text": "A Mendelian experiment consisted of breeding tall pea plants bearing violet flowers with short pea plants bearing white flowers. The progeny all bore violet flowers, but almost half of them were short. This suggests that the genetic make-up of the tall parent can be depicted as",
       "options": [
        "(a) TTWW",
        "(b) TTww",
        "(c) TtWW",
        "(d) TtWw"
       ]
      },
      {
       "id": "c9-ex-2",
       "no": 2,
       "text": "An example of homologous organs is",
       "options": [
        "(a) our arm and a dog’s fore-leg.",
        "(b) our teeth and an elephant’s tusks.",
        "(c) potato and runners of grass.",
        "(d) all of the above."
       ]
      },
      {
       "id": "c9-ex-3",
       "no": 3,
       "text": "In evolutionary terms, we have more in common with",
       "options": [
        "(a) a Chinese school-boy.",
        "(b) a chimpanzee.",
        "(c) a spider.",
        "(d) a bacterium."
       ]
      },
      {
       "id": "c9-ex-4",
       "no": 4,
       "text": "A study found that children with light-coloured eyes are likely to have parents with light-coloured eyes. On this basis, can we say anything about whether the light eye colour trait is dominant or recessive? Why or why not?"
      },
      {
       "id": "c9-ex-5",
       "no": 5,
       "text": "How are the areas of study – evolution and classification – interlinked?"
      },
      {
       "id": "c9-ex-6",
       "no": 6,
       "text": "Explain the terms analogous and homologous organs with examples."
      },
      {
       "id": "c9-ex-7",
       "no": 7,
       "text": "Outline a project which aims to find the dominant coat colour in dogs."
      },
      {
       "id": "c9-ex-8",
       "no": 8,
       "text": "Explain the importance of fossils in deciding evolutionary relationships."
      },
      {
       "id": "c9-ex-9",
       "no": 9,
       "text": "What evidence do we have for the origin of life from inanimate matter?"
      },
      {
       "id": "c9-ex-10",
       "no": 10,
       "text": "Explain how sexual reproduction gives rise to more viable variations than asexual reproduction. How does this affect the evolution of those organisms that reproduce sexually?"
      },
      {
       "id": "c9-ex-11",
       "no": 11,
       "text": "How is the equal genetic contribution of male and female parents ensured in the progeny?"
      },
      {
       "id": "c9-ex-12",
       "no": 12,
       "text": "Only variations that confer an advantage to an individual organism will survive in a population. Do you agree with this statement? Why or why not?"
      }
     ]
    }
   ]
  },
  {
   "no": 10,
   "title": "Light – Reflection and Refraction",
   "context": "Chapter 10: Light - Reflection and Refraction. Laws of reflection: (1) angle of incidence = angle of reflection; (2) incident ray, the normal at the point of incidence and the reflected ray lie in the same plane. They hold for all reflecting surfaces including spherical. Image in a plane mirror: virtual, erect, same size as object, as far behind the mirror as the object is in front, laterally inverted. SPHERICAL MIRRORS: part of a hollow sphere. Concave mirror: reflecting surface curved inwards (towards the centre of the sphere); convex mirror: reflecting surface curved outwards. Terms: pole P (centre of the mirror surface), centre of curvature C (centre of the sphere of which the mirror is a part; lies in front of a concave mirror and behind a convex mirror), radius of curvature R (PC), principal axis (line through P and C), aperture (diameter of the reflecting surface; MN), principal focus F (point where rays parallel to principal axis meet after reflection from a concave mirror, or appear to diverge from for a convex mirror), focal length f = PF. For small aperture: R = 2f, i.e. f = R/2. Sunlight focused by a concave mirror on paper burns it (Activity 10.2): the sharp bright spot is the real image of the Sun at the focus. Image formation by a concave mirror (Table 10.1): object at infinity -> image at F, highly diminished (point-sized), real and inverted; object beyond C -> image between F and C, diminished, real, inverted; object at C -> image at C, same size, real, inverted; object between C and F -> image beyond C, enlarged, real, inverted; object at F -> image at infinity, highly enlarged, real, inverted; object between P and F -> image behind the mirror, enlarged, virtual and erect. Uses of concave mirrors: torches, searchlights, vehicle headlights (powerful parallel beam), shaving mirrors, dentists' mirrors (large upright image of teeth), solar furnaces. Convex mirror (Table 10.2): object at infinity -> image at F behind the mirror, highly diminished, point-sized, virtual and erect; object between infinity and P -> image between P and F behind the mirror, diminished, virtual, erect. Uses: rear-view (wing) mirrors of vehicles - always give an erect, diminished image and a wider field of view. Rules for ray diagrams: (i) ray parallel to the principal axis passes through F (concave) or appears to come from F (convex) after reflection; (ii) ray through F (concave) or directed towards F (convex) emerges parallel to the principal axis; (iii) ray through C (or directed towards C) retraces its path; (iv) ray incident at P is reflected making equal angles with the principal axis. New Cartesian sign convention: object always on the left of the mirror; distances parallel to the principal axis measured from the pole P; distances to the right of P (+x) are positive, to the left (-x) negative; heights above the axis positive, below negative. Concave mirror f is negative, convex mirror f is positive. Mirror formula: 1/v + 1/u = 1/f. Magnification m = h'/h = -v/u; negative m = real, inverted image, positive m = virtual, erect image. Worked examples: convex mirror R = +3.00 m, u = -5.00 m gives f = +1.50 m, v = +1.15 m, m = +0.23 (virtual, erect, smaller). Concave mirror f = -15 cm, u = -25 cm, h = 4 cm gives v = -37.5 cm (screen 37.5 cm in front of mirror), h' = -6.0 cm (real, inverted, enlarged). REFRACTION: bending of light when it goes from one transparent medium to another because the speed of light changes. Light going from rarer to denser medium bends towards the normal; from denser to rarer bends away from the normal. Activities: coin in bucket appears raised, pencil in water looks bent, glass slab shifts lines. Rectangular glass slab: emergent ray is parallel to the incident ray but laterally displaced; the angles of incidence and emergence are equal; a ray incident normally goes straight. Laws of refraction: (1) incident ray, refracted ray and normal at the point of incidence lie in the same plane; (2) Snell's law: sin i / sin r = constant (for a given pair of media and given colour). The constant is the refractive index of the second medium with respect to the first. n21 = speed of light in medium 1 / speed in medium 2 = v1/v2. Absolute refractive index n = c/v, where c = 3 x 10^8 m/s in vacuum. Table 10.3 (absolute refractive index): air 1.0003; ice 1.31; water 1.33; alcohol 1.36; kerosene 1.44; fused quartz 1.46; turpentine oil 1.47; benzene 1.50; crown glass 1.52; Canada balsam 1.53; rock salt 1.54; carbon disulphide 1.63; dense flint glass 1.65; ruby 1.71; sapphire 1.77; diamond 2.42. Optically denser = higher refractive index (not the same as mass density; e.g. kerosene is optically denser than water though its mass density is lower). Light travels slower in the optically denser medium. Diamond 2.42 means the speed of light in diamond is 1/2.42 of its speed in air/vacuum. LENSES: transparent material bounded by two surfaces, at least one spherical. Convex (double convex) lens converges parallel rays (converging lens), thicker in the middle; concave (double concave) lens diverges parallel rays (diverging lens), thinner in the middle. Terms: centres of curvature C1, C2, principal axis, optical centre O (a ray through O goes undeviated), aperture, principal foci F1 and F2 (on both sides), focal length f = distance from O to the principal focus. Convex lens (Table 10.4): object at infinity -> image at F2, highly diminished, real, inverted; beyond 2F1 -> between F2 and 2F2, diminished, real, inverted; at 2F1 -> at 2F2, same size, real, inverted; between F1 and 2F1 -> beyond 2F2, enlarged, real, inverted; at F1 -> at infinity, highly enlarged, real, inverted; between F1 and O -> same side as object, enlarged, virtual, erect (magnifying glass). Concave lens (Table 10.5): always gives a virtual, erect, diminished image between the focus F1 and optical centre (for object at infinity image is at F1, highly diminished, point-sized). Ray rules for lenses: ray parallel to the principal axis passes through the second focus F2 (convex) or appears to diverge from F1 (concave); ray through the first focus F1 emerges parallel to the axis (convex); ray through the optical centre goes straight. Sign convention for lenses: same as mirrors, but all distances measured from the optical centre; convex lens f positive, concave lens f negative. Lens formula: 1/v - 1/u = 1/f. Magnification m = h'/h = v/u. Power of a lens P = 1/f (f in metres), SI unit dioptre (D); 1 D is the power of a lens of focal length 1 m. Convex lens has positive power, concave lens negative power. Powers of lenses in contact add: P = P1 + P2 + P3 ... Worked examples: concave lens f = -15 cm, image at v = -10 cm gives u = -30 cm and m = +1/3; convex lens f = +10 cm, h = 2.0 cm, u = -15 cm gives v = +30 cm, m = -2, h' = -4.0 cm. Printing notes for the exercise (anuxilani): Q6 option (b) is printed as '5 cm concave' in the book copy, same as (d); the intended option is 50 cm concave lens (the correct answer is the 5 cm convex lens, option c). Q7 prints focal length 50 cm in this copy (the standard version has 15 cm); answer with the printed value and show the method (object between P and F gives a virtual, erect, enlarged image).\nWorked answers for the numericals (New Cartesian sign convention; give formula, substitution and answer with units): p168 Q2 R = 20 cm so f = R/2 = 10 cm. p171 Q1 f = R/2 = 32/2 = +16 cm (convex mirror, positive focal length). p171 Q2 real image three times larger: m = -3 = -v/u, u = -10 cm so v = -30 cm (the image is 30 cm in front of the mirror, real and inverted). p176 Q2 speed of light in glass v = c/n = 3 x 10^8 / 1.50 = 2 x 10^8 m/s. p184 Q2 a real, inverted image equal in size to the object forms only when the object is at 2f, and then the image is also at 2f. The image is 50 cm from the lens, so 2f = 50 cm: the needle is placed 50 cm in front of the lens, f = 25 cm = 0.25 m and the power P = 1/f = +4 D. p184 Q3 f = -2 m so P = 1/f = -0.5 D. Exercise MCQ key: 1 (d) clay; 2 (d) between the pole and the principal focus; 3 (b) at twice the focal length (2F); 4 (a) both concave (a negative focal length means a concave mirror and a concave lens); 5 (d) either plane or convex; 6 (c) a convex lens of focal length 5 cm. Ex 7 erect image with concave mirror f = 15 cm: object between the pole and the focus, i.e. 0 to 15 cm from the mirror; the image is virtual, erect and larger. Ex 8 (a) concave (parallel beam from the lamp at the focus), (b) convex (erect, diminished image and wide field of view), (c) concave (focuses sunlight). Ex 9 yes, the whole image is still formed but is fainter (less light passes). Ex 10 lens f = +10 cm, u = -25 cm: 1/v = 1/f + 1/u = 1/10 - 1/25 = 3/50 so v = +16.7 cm (real, on the other side), m = v/u = -0.67, image height = -0.67 x 5 = -3.3 cm (real, inverted, smaller). Ex 11 concave lens f = -15 cm, v = -10 cm: 1/u = 1/v - 1/f = -1/10 + 1/15 = -1/30 so u = -30 cm. Ex 12 convex mirror f = +15 cm, u = -10 cm: 1/v = 1/f - 1/u = 1/15 + 1/10 = 1/6 so v = +6 cm (behind the mirror, virtual, erect, diminished: m = +0.6). Ex 13 m = +1 means the image is virtual, erect and the same size as the object. Ex 14 convex mirror R = 30 cm so f = +15 cm, u = -20 cm, h = 5 cm: 1/v = 1/15 + 1/20 = 7/60 so v = +8.57 cm (behind the mirror, virtual, erect), m = -v/u = +0.43, image height = +2.14 cm (diminished). Ex 15 concave mirror f = -18 cm, u = -27 cm, h = 7 cm: 1/v = 1/f - 1/u = -1/18 + 1/27 = -1/54 so v = -54 cm (screen 54 cm in front of the mirror), m = -v/u = -2, image height = -14 cm (real, inverted, enlarged). Ex 16 f = 1/P = 1/(-2.0) = -0.50 m, a concave (diverging) lens. Ex 17 f = 1/(+1.5) = +0.67 m, a convex (converging) lens.",
   "sections": [
    {
     "title": "In-text Questions (page 168)",
     "questions": [
      {
       "id": "c10-p168-1",
       "no": 1,
       "text": "Define the principal focus of a concave mirror."
      },
      {
       "id": "c10-p168-2",
       "no": 2,
       "text": "The radius of curvature of a spherical mirror is 20 cm. What is its focal length?"
      },
      {
       "id": "c10-p168-3",
       "no": 3,
       "text": "Name a mirror that can give an erect and enlarged image of an object."
      },
      {
       "id": "c10-p168-4",
       "no": 4,
       "text": "Why do we prefer a convex mirror as a rear-view mirror in vehicles?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 171)",
     "questions": [
      {
       "id": "c10-p171-1",
       "no": 1,
       "text": "Find the focal length of a convex mirror whose radius of curvature is 32 cm."
      },
      {
       "id": "c10-p171-2",
       "no": 2,
       "text": "A concave mirror produces three times magnified (enlarged) real image of an object placed at 10 cm in front of it. Where is the image located?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 176)",
     "questions": [
      {
       "id": "c10-p176-1",
       "no": 1,
       "text": "A ray of light travelling in air enters obliquely into water. Does the light ray bend towards the normal or away from the normal? Why?"
      },
      {
       "id": "c10-p176-2",
       "no": 2,
       "text": "Light enters from air to glass having refractive index 1.50. What is the speed of light in the glass? The speed of light in vacuum is 3 × 10⁸ m s⁻¹."
      },
      {
       "id": "c10-p176-3",
       "no": 3,
       "text": "Find out, from Table 10.3, the medium having highest optical density. Also find the medium with lowest optical density.",
       "context": "Table 10.3 (absolute refractive index): air 1.0003; ice 1.31; water 1.33; alcohol 1.36; kerosene 1.44; fused quartz 1.46; turpentine oil 1.47; benzene 1.50; crown glass 1.52; Canada balsam 1.53; rock salt 1.54; carbon disulphide 1.63; dense flint glass 1.65; ruby 1.71; sapphire 1.77; diamond 2.42. The medium with the larger refractive index is optically denser."
      },
      {
       "id": "c10-p176-4",
       "no": 4,
       "text": "You are given kerosene, turpentine and water. In which of these does the light travel fastest? Use the information given in Table 10.3.",
       "context": "Table 10.3 refractive indices: water 1.33, kerosene 1.44, turpentine oil 1.47. Light travels fastest in the medium with the smallest refractive index (speed v = c/n)."
      },
      {
       "id": "c10-p176-5",
       "no": 5,
       "text": "The refractive index of diamond is 2.42. What is the meaning of this statement?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 184)",
     "questions": [
      {
       "id": "c10-p184-1",
       "no": 1,
       "text": "Define 1 dioptre of power of a lens."
      },
      {
       "id": "c10-p184-2",
       "no": 2,
       "text": "A convex lens forms a real and inverted image of a needle at a distance of 50 cm from it. Where is the needle placed in front of the convex lens if the image is equal to the size of the object? Also, find the power of the lens."
      },
      {
       "id": "c10-p184-3",
       "no": 3,
       "text": "Find the power of a concave lens of focal length 2 m."
      }
     ]
    },
    {
     "title": "Exercises (pages 185-186)",
     "questions": [
      {
       "id": "c10-ex-1",
       "no": 1,
       "text": "Which one of the following materials cannot be used to make a lens?",
       "options": [
        "(a) Water",
        "(b) Glass",
        "(c) Plastic",
        "(d) Clay"
       ]
      },
      {
       "id": "c10-ex-2",
       "no": 2,
       "text": "The image formed by a concave mirror is observed to be virtual, erect and larger than the object. Where should be the position of the object?",
       "options": [
        "(a) Between the principal focus and the centre of curvature",
        "(b) At the centre of curvature",
        "(c) Beyond the centre of curvature",
        "(d) Between the pole of the mirror and its principal focus."
       ]
      },
      {
       "id": "c10-ex-3",
       "no": 3,
       "text": "Where should an object be placed in front of a convex lens to get a real image of the size of the object?",
       "options": [
        "(a) At the principal focus of the lens",
        "(b) At twice the focal length",
        "(c) At infinity",
        "(d) Between the optical centre of the lens and its principal focus."
       ]
      },
      {
       "id": "c10-ex-4",
       "no": 4,
       "text": "A spherical mirror and a thin spherical lens have each a focal length of –15 cm. The mirror and the lens are likely to be",
       "options": [
        "(a) both concave.",
        "(b) both convex.",
        "(c) the mirror is concave and the lens is convex.",
        "(d) the mirror is convex, but the lens is concave."
       ]
      },
      {
       "id": "c10-ex-5",
       "no": 5,
       "text": "No matter how far you stand from a mirror, your image appears erect. The mirror is likely to be",
       "options": [
        "(a) plane.",
        "(b) concave.",
        "(c) convex.",
        "(d) either plane or convex."
       ]
      },
      {
       "id": "c10-ex-6",
       "no": 6,
       "text": "Which of the following lenses would you prefer to use while reading small letters found in a dictionary?",
       "options": [
        "(a) A convex lens of focal length 50 cm.",
        "(b) A concave lens of focal length 50 cm.",
        "(c) A convex lens of focal length 5 cm.",
        "(d) A concave lens of focal length 5 cm."
       ]
      },
      {
       "id": "c10-ex-7",
       "no": 7,
       "text": "We wish to obtain an erect image of an object, using a concave mirror of focal length 15 cm. What should be the range of distance of the object from the mirror? What is the nature of the image? Is the image larger or smaller than the object? Draw a ray diagram to show the image formation in this case."
      },
      {
       "id": "c10-ex-8",
       "no": 8,
       "text": "Name the type of mirror used in the following situations.",
       "parts": [
        "(a) Headlights of a car.",
        "(b) Side/rear-view mirror of a vehicle.",
        "(c) Solar furnace. Support your answer with reason."
       ]
      },
      {
       "id": "c10-ex-9",
       "no": 9,
       "text": "One-half of a convex lens is covered with a black paper. Will this lens produce a complete image of the object? Verify your answer experimentally. Explain your observations."
      },
      {
       "id": "c10-ex-10",
       "no": 10,
       "text": "An object 5 cm in length is held 25 cm away from a converging lens of focal length 10 cm. Draw the ray diagram and find the position, size and the nature of the image formed."
      },
      {
       "id": "c10-ex-11",
       "no": 11,
       "text": "A concave lens of focal length 15 cm forms an image 10 cm from the lens. How far is the object placed from the lens? Draw the ray diagram."
      },
      {
       "id": "c10-ex-12",
       "no": 12,
       "text": "An object is placed at a distance of 10 cm from a convex mirror of focal length 15 cm. Find the position and nature of the image."
      },
      {
       "id": "c10-ex-13",
       "no": 13,
       "text": "The magnification produced by a plane mirror is +1. What does this mean?"
      },
      {
       "id": "c10-ex-14",
       "no": 14,
       "text": "An object 5.0 cm in length is placed at a distance of 20 cm in front of a convex mirror of radius of curvature 30 cm. Find the position of the image, its nature and size."
      },
      {
       "id": "c10-ex-15",
       "no": 15,
       "text": "An object of size 7.0 cm is placed at 27 cm in front of a concave mirror of focal length 18 cm. At what distance from the mirror should a screen be placed, so that a sharp focussed image can be obtained? Find the size and the nature of the image."
      },
      {
       "id": "c10-ex-16",
       "no": 16,
       "text": "Find the focal length of a lens of power – 2.0 D. What type of lens is this?"
      },
      {
       "id": "c10-ex-17",
       "no": 17,
       "text": "A doctor has prescribed a corrective lens of power +1.5 D. Find the focal length of the lens. Is the prescribed lens diverging or converging?"
      }
     ]
    }
   ]
  },
  {
   "no": 11,
   "title": "The Human Eye and the Colourful World",
   "context": "Chapter 11: The Human Eye and the Colourful World. THE HUMAN EYE: nearly spherical eyeball of diameter about 2.3 cm. Light enters through the transparent cornea (most of the refraction occurs at its outer surface), then aqueous humour, pupil (opening in the iris), the crystalline eye lens (fibrous jelly-like, converging) and vitreous humour, and an inverted real image forms on the retina (light-sensitive screen with rod and cone cells). Retina converts the image to electrical signals sent by the optic nerve to the brain, which interprets them so that we see objects erect. Iris is a dark muscular diaphragm that controls the size of the pupil and so the amount of light: in bright light the pupil contracts, in dim light it dilates. The ciliary muscles change the curvature (and hence focal length) of the eye lens. POWER OF ACCOMMODATION: the ability of the eye lens to adjust its focal length. To see distant objects the ciliary muscles relax, the lens becomes thinner and its focal length increases. To see nearby objects the ciliary muscles contract, the lens becomes thicker (more curved) and its focal length decreases. The least distance of distinct vision (near point) for a young adult with normal vision is about 25 cm. The far point of a normal eye is infinity. The eye cannot focus closer than the near point. DEFECTS OF VISION: (a) Myopia (near-sightedness): can see near objects clearly but not distant ones; the far point is nearer than infinity; the image of a distant object is formed in front of the retina; causes: excessive curvature of the eye lens or elongation of the eyeball; corrected with a concave (diverging) lens of suitable power, whose focal length equals the distance of the far point (f = -far point distance). (b) Hypermetropia (far-sightedness): can see distant objects but not nearby ones; the near point is farther than 25 cm; image of a nearby object forms behind the retina; causes: focal length of the eye lens too long or eyeball too small; corrected with a convex (converging) lens of suitable power. (c) Presbyopia: with age the power of accommodation weakens (ciliary muscles weaken, lens loses flexibility); near point recedes; corrected with bifocal lenses (upper part concave for distant vision, lower part convex for near vision). Cataract: lens becomes milky and cloudy in old age, vision is partly or fully lost; cured by surgery. Contact lenses and surgery are also used. Lens correction (concave) for myopia: lens forms a virtual image of the distant object at the far point of the eye. Eye donation facts in the book: about 35 million blind people in developing countries, about 4.5 million have corneal blindness curable by corneal transplant; eyes should be removed within 4-5 hours after death; eye removal takes only 10-15 minutes; people with spectacles, cataract operation, diabetes, hypertension, asthma can donate; people with AIDS, hepatitis B/C, rabies, leukaemia, tetanus, cholera, meningitis or encephalitis cannot. REFRACTION BY A PRISM: a triangular glass prism has two triangular bases and three rectangular lateral surfaces, inclined to each other; the angle between two lateral faces is the angle of the prism. Light bends towards the normal at the first surface (air to glass) and away from the normal at the second surface (glass to air); the emergent ray is deviated from the incident direction toward the base; this angle is the angle of deviation (angle D). Angles: i = angle of incidence, r = angle of refraction, e = angle of emergence. DISPERSION OF WHITE LIGHT: splitting of white light into its component colours (VIBGYOR: violet, indigo, blue, green, yellow, orange, red) on passing through a prism; the band is the spectrum. Different colours bend at different angles; red bends the least and violet the most (violet has the lowest speed in glass). Isaac Newton first used a prism to get the spectrum; a second inverted prism recombined the colours into white light, so sunlight is made of seven colours. Rainbow: natural spectrum appearing in the sky after rain, formed by dispersion of sunlight by tiny water droplets in the atmosphere; the droplets act like small prisms: refraction and dispersion on entering, internal reflection inside the drop, and refraction again as the light leaves; rainbow is always formed in the direction opposite to the Sun (Sun behind the observer). Also seen in waterfall or fountain spray. ATMOSPHERIC REFRACTION: light from the Sun/stars passes through layers of air of changing optical density, so it bends continuously. Hot air is rarer and has a slightly lower refractive index than cooler air above it; this makes objects seen through the hot air above a fire or radiator appear to shake or waver. Twinkling of stars: starlight is refracted continuously towards the normal as it enters the atmosphere (the refractive index increases with depth); the apparent position of the star is slightly different from its real position (it appears higher), and since the atmosphere is not steady (changing temperature and density) the apparent position keeps changing, and the amount of starlight entering the eye also fluctuates: the star twinkles (sometimes bright, sometimes faint). Planets do not twinkle because they are much nearer and can be regarded as extended sources made of a large number of point-sized sources; the total variation of light from all points averages out to nearly zero, so the twinkling effect cancels. Advance sunrise and delayed sunset about 2 minutes because of atmospheric refraction. SCATTERING OF LIGHT (pages 195-196 are not in the photos; use standard knowledge consistent with page 197): the blue colour of the sky is due to scattering of sunlight by air molecules and fine particles; the atoms/particles of size smaller than the wavelength of visible light scatter shorter wavelengths (blue) more strongly than longer wavelengths (red) (Rayleigh scattering); the Tyndall effect is the scattering of light by colloidal particles. At sunrise and sunset the Sun is near the horizon and light travels a longer path through the atmosphere, most of the blue and shorter wavelengths are scattered away, so the light reaching the eye is mostly red and the Sun looks reddish. At noon the Sun is overhead, the path is shorter and only a little blue/violet is scattered, so the Sun looks white. To an astronaut in space there is no atmosphere to scatter light, so the sky appears dark/black instead of blue. Danger signals are red because red is scattered the least by fog and smoke so it can be seen from far away. Printing note for the exercise: Q5 in this copy shows the near-vision lens power with a minus sign (-1.5 D); the standard NCERT question uses +1.5 D for near vision (hypermetropia). When answering, solve with the value as printed in the question text and mention if the usual version is +1.5 D.\nWorked answers for the numericals and MCQs: In-text Q2 a myopic person who cannot see beyond 1.2 m needs a concave (diverging) lens of focal length -1.2 m (power -0.83 D) so that distant objects form a virtual image at 1.2 m. Q4 a student who cannot read the blackboard from the last row has myopia (near-sightedness), corrected with a concave lens. Exercise MCQ key: 1 (b) accommodation; 2 (d) retina; 3 (c) 25 cm; 4 (c) ciliary muscles. Ex 5 distant vision P = -5.5 D so f = 1/P = -0.18 m (about -18 cm, concave lens); near vision P = +1.5 D so f = +0.67 m (about 67 cm, convex lens). Ex 6 far point 80 cm: the lens must form the image of a distant object at 80 cm, so f = -80 cm = -0.8 m, concave lens, P = 1/f = -1.25 D. Ex 7 hypermetropia is corrected by a convex lens: the lens must form a virtual image at the near point of the defective eye (1 m) of an object kept at 25 cm: u = -25 cm, v = -100 cm, 1/f = 1/v - 1/u = -1/100 + 1/25 = 3/100 so f = +33.3 cm = +0.33 m and P = +3 D.",
   "sections": [
    {
     "title": "In-text Questions (page 190)",
     "questions": [
      {
       "id": "c11-p190-1",
       "no": 1,
       "text": "What is meant by power of accommodation of the eye?"
      },
      {
       "id": "c11-p190-2",
       "no": 2,
       "text": "A person with a myopic eye cannot see objects beyond 1.2 m distinctly. What should be the type of the corrective lens used to restore proper vision?"
      },
      {
       "id": "c11-p190-3",
       "no": 3,
       "text": "What is the far point and near point of the human eye with normal vision?"
      },
      {
       "id": "c11-p190-4",
       "no": 4,
       "text": "A student has difficulty reading the blackboard while sitting in the last row. What could be the defect the child is suffering from? How can it be corrected?"
      }
     ]
    },
    {
     "title": "Exercises (pages 197-198)",
     "questions": [
      {
       "id": "c11-ex-1",
       "no": 1,
       "text": "The human eye can focus objects at different distances by adjusting the focal length of the eye lens. This is due to",
       "options": [
        "(a) presbyopia.",
        "(b) accommodation.",
        "(c) near-sightedness.",
        "(d) far-sightedness."
       ]
      },
      {
       "id": "c11-ex-2",
       "no": 2,
       "text": "The human eye forms the image of an object at its",
       "options": [
        "(a) cornea.",
        "(b) iris.",
        "(c) pupil.",
        "(d) retina."
       ]
      },
      {
       "id": "c11-ex-3",
       "no": 3,
       "text": "The least distance of distinct vision for a young adult with normal vision is about",
       "options": [
        "(a) 25 m.",
        "(b) 2.5 cm.",
        "(c) 25 cm.",
        "(d) 2.5 m."
       ]
      },
      {
       "id": "c11-ex-4",
       "no": 4,
       "text": "The change in focal length of an eye lens is caused by the action of the",
       "options": [
        "(a) pupil.",
        "(b) retina.",
        "(c) ciliary muscles.",
        "(d) iris."
       ]
      },
      {
       "id": "c11-ex-5",
       "no": 5,
       "text": "A person needs a lens of power –5.5 dioptres for correcting his distant vision. For correcting his near vision he needs a lens of power +1.5 dioptre. What is the focal length of the lens required for correcting (i) distant vision, and (ii) near vision?"
      },
      {
       "id": "c11-ex-6",
       "no": 6,
       "text": "The far point of a myopic person is 80 cm in front of the eye. What is the nature and power of the lens required to correct the problem?"
      },
      {
       "id": "c11-ex-7",
       "no": 7,
       "text": "Make a diagram to show how hypermetropia is corrected. The near point of a hypermetropic eye is 1 m. What is the power of the lens required to correct this defect? Assume that the near point of the normal eye is 25 cm."
      },
      {
       "id": "c11-ex-8",
       "no": 8,
       "text": "Why is a normal eye not able to see clearly the objects placed closer than 25 cm?"
      },
      {
       "id": "c11-ex-9",
       "no": 9,
       "text": "What happens to the image distance in the eye when we increase the distance of an object from the eye?"
      },
      {
       "id": "c11-ex-10",
       "no": 10,
       "text": "Why do stars twinkle?"
      },
      {
       "id": "c11-ex-11",
       "no": 11,
       "text": "Explain why the planets do not twinkle."
      },
      {
       "id": "c11-ex-12",
       "no": 12,
       "text": "Why does the Sun appear reddish early in the morning?"
      },
      {
       "id": "c11-ex-13",
       "no": 13,
       "text": "Why does the sky appear dark instead of blue to an astronaut?"
      }
     ]
    }
   ]
  },
  {
   "no": 12,
   "title": "Electricity",
   "context": "Chapter 12: Electricity. Electric current is the rate of flow of electric charge through a cross-section of a conductor: I = Q/t. SI unit of charge is the coulomb (C); 1 C is the charge on about 6 x 10^18 electrons (charge of one electron = 1.6 x 10^-19 C). SI unit of current is the ampere (A): 1 A = 1 C/s. Small currents are in mA (10^-3 A) and microamp (10^-6 A). Current is measured by an ammeter, always connected in SERIES in the circuit. By convention the direction of current is opposite to the direction of electron flow (from the positive terminal to the negative terminal outside the cell). Example 12.1: a filament draws 0.5 A for 10 minutes: Q = It = 0.5 x 600 = 300 C. Number of electrons in 1 C = 1/(1.6 x 10^-19) = 6.25 x 10^18. Drift speed of electrons in a wire is very small, about 1 mm/s; the electric signal travels quickly because the field is set up almost at the speed of light. POTENTIAL DIFFERENCE: charges flow only if there is a potential difference (like water flowing due to a pressure/height difference); a cell or battery creates it through chemical reaction. The potential difference between two points = work done to move a unit charge from one to the other: V = W/Q. SI unit volt (V); 1 V = 1 J/C. A voltmeter measures potential difference and is always connected in PARALLEL across the points. Example 12.2: moving 2 C across 12 V needs W = VQ = 24 J. 6 V battery gives 6 J per coulomb. Circuit diagram symbols (Table 12.1): cell, battery (combination of cells), plug key open ( ) and closed (.), wire joint, wires crossing without joining, electric bulb, resistor (zigzag), variable resistance/rheostat, ammeter (circle A), voltmeter (circle V). OHM'S LAW: at constant temperature the potential difference V across the ends of a metallic wire is directly proportional to the current I through it: V proportional to I, so V/I = R (constant), V = IR. R is resistance, SI unit ohm (Ω): 1 Ω = 1 V/A. V-I graph for a metallic conductor is a straight line through the origin. I = V/R, so current is inversely proportional to resistance (halving R doubles I). A rheostat (variable resistance) is used to regulate current without changing the voltage source. Components of high resistance are poor conductors (resistors); low resistance good conductors. FACTORS: resistance of a conductor depends on (i) its length l (R proportional to l), (ii) its area of cross-section A (R proportional to 1/A), and (iii) the nature of the material. R = ρ l/A where ρ (rho) is the electrical resistivity of the material, SI unit Ω m. Resistivity is characteristic of the material; resistance and resistivity both vary with temperature. Metals and alloys have low resistivity (10^-8 to 10^-6 Ω m); insulators very high (10^12 to 10^17 Ω m). Alloys have higher resistivity than the metals they are made of and do not oxidise (burn) readily at high temperatures, so they are used in heating devices (electric iron, toaster). Tungsten is used for bulb filaments; copper and aluminium for electrical transmission lines. Table 12.2 (resistivity at 20 degrees C, in Ω m): silver 1.60 x 10^-8; copper 1.62 x 10^-8; aluminium 2.63 x 10^-8; tungsten 5.20 x 10^-8; nickel 6.84 x 10^-8; iron 10.0 x 10^-8; chromium 12.9 x 10^-8; mercury 94.0 x 10^-8; manganese 1.84 x 10^-6; alloys: constantan (Cu+Ni) 49 x 10^-6; manganin (Cu+Mn+Ni) 44 x 10^-6; nichrome (Ni+Cr+Mn+Fe) 100 x 10^-6; insulators: glass 10^10 to 10^14; hard rubber 10^13 to 10^16; ebonite 10^15 to 10^17; diamond 10^12 to 10^13; paper (dry) 10^12. Examples: 12.3: bulb of 1200 Ω on 220 V draws 0.18 A; heater of 100 Ω draws 2.2 A. 12.4: heater with V = 60 V and I = 4 A has R = 15 Ω; at 120 V current = 8 A. 12.5: wire 1 m long, R = 26 Ω, diameter 0.3 mm: ρ = RA/l = 1.84 x 10^-6 Ω m (manganese). 12.6: wire of R = 4 Ω; another wire of same material with length l/2 and cross-section 2A has R = 1 Ω. RESISTORS IN SERIES: same current flows through all; total potential difference V = V1 + V2 + V3; equivalent resistance Rs = R1 + R2 + R3 (greater than any individual resistance). Example 12.7: 20 Ω bulb and 4 Ω conductor in series with a 6 V battery: R = 24 Ω, I = 0.25 A, V across bulb = 5 V, across conductor = 1 V. In a series circuit if one component fails the circuit breaks, so household circuits are not wired in series; also different appliances need different currents. RESISTORS IN PARALLEL: same potential difference across each; total current I = I1 + I2 + I3; 1/Rp = 1/R1 + 1/R2 + 1/R3 (equivalent resistance is less than the smallest resistance). Example 12.8: 5 Ω, 10 Ω, 30 Ω across 12 V: currents 2.4 A, 1.2 A, 0.4 A; total I = 4 A; Rp = 3 Ω. Example 12.9: R1 = 10, R2 = 40 in parallel gives 8 Ω; R3 = 30, R4 = 20, R5 = 60 in parallel gives 10 Ω; series total 18 Ω; I with 12 V = 0.67 A. Advantages of parallel connection: each appliance works independently with its own on/off, each gets the same voltage, a fault in one does not break the others, and the total resistance is lower so the required current is available; fairy lights in series fail when one bulb fails. HEATING EFFECT: electrical energy is converted to heat in a resistor. Power P = VI = I²R = V²/R. Heat produced H = I² R t (Joule's law): H proportional to the square of the current, to the resistance, and to the time. With Ohm's law H = VIt. Applications: electric heater, iron, toaster, oven, kettle; the bulb filament (tungsten, melting point 3380 degrees C) becomes white hot and emits light; bulbs are filled with chemically inactive nitrogen and argon to prolong the filament life; most energy is lost as heat. Fuse: a wire of a low melting point material (aluminium, copper, iron, lead) in series; if the current exceeds a safe value the fuse wire heats up, melts and breaks the circuit; fuses of 1 A, 2 A, 3 A, 5 A, 10 A are used at home; for a 1 kW heater on 220 V current is 4.54 A so a 5 A fuse is needed. Connecting wires do not glow because their resistance is very small, so the heat I²Rt produced in them is negligible compared with the heating element of high resistance. Example 12.10: heater at max 840 W and min 360 W on 220 V: I = 3.82 A, R = 57.60 Ω; and I = 1.64 A, R = 134.15 Ω. 12.11: 100 J in 1 s in 4 Ω gives I = 5 A, V = 20 V. ELECTRIC POWER: rate of consumption of electric energy; SI unit watt (W): 1 W = 1 V x 1 A = 1 J/s. Commercial unit of electrical energy is kilowatt-hour (kWh), also called a 'unit': 1 kWh = 3.6 x 10^6 J. Energy = power x time. Example 12.12: bulb on 220 V with 0.50 A has P = 110 W. Example 12.13: 400 W refrigerator for 8 h/day for 30 days uses 96 kWh, cost at Rs 3.00 per kWh = Rs 288.00. Electricity is bought from the electricity board for the energy used to make electrons move, not for the electrons themselves. Notes for the exercises: Q10 asks how many 176 Ω resistors must be connected in PARALLEL to carry 5 A from a 220 V line (answer 4). Q13 asks the current in the three cases: coil A alone, coil B alone, A and B in series, A and B in parallel (each 24 Ω on 220 V). Page 209 questions: from Table 12.2 the best conductor is silver (lowest resistivity); iron (10.0 x 10^-8 ohm m) is a better conductor than mercury (94.0 x 10^-8 ohm m).\nWorked answers for the numericals and MCQs: In-text p200 Q3 number of electrons in 1 C = 1 / (1.6 x 10^-19) = 6.25 x 10^18. p202 Q3 energy per coulomb = 6 J (W = VQ). p209 Q3 the current is halved (I = V/R). p213 Q1/Q2 battery 3 x 2 V = 6 V, total R = 5 + 8 + 12 = 25 ohm, I = 6/25 = 0.24 A (ammeter), voltmeter across the 12 ohm resistor V = IR = 0.24 x 12 = 2.88 V. p216 Q1 (a) 1 ohm and 10^6 ohm in parallel: Rp is just under 1 ohm (about 1 ohm); (b) 1, 10^3 and 10^6 ohm: also just under 1 ohm. Rule: the equivalent resistance of a parallel combination is less than the smallest resistor. p216 Q2 total current = 220/100 + 220/50 + 220/500 = 2.2 + 4.4 + 0.44 = 7.04 A; the iron takes 7.04 A, so R = 220/7.04 = 31.25 ohm. p216 Q4 (a) 4 ohm: 2 ohm in series with the parallel pair of 3 ohm and 6 ohm (which makes 2 ohm); (b) 1 ohm: all three in parallel (1/2 + 1/3 + 1/6 = 1). p216 Q5 (a) highest = all in series = 4 + 8 + 12 + 24 = 48 ohm; (b) lowest = all in parallel: 1/4 + 1/8 + 1/12 + 1/24 = 12/24 so R = 2 ohm. p218 Q2 H = VIt = V x Q = 50 x 96000 = 4.8 x 10^6 J. p218 Q3 H = I^2 R t = 5 x 5 x 20 x 30 = 15000 J. p220 Q2 P = VI = 220 x 5 = 1100 W; energy in 2 h = 1.1 kW x 2 h = 2.2 kWh = 7.92 x 10^6 J. Exercise MCQ key: 1 (d) 25 (each part R/5, five in parallel give R/25 so R/R' = 25); 2 (b) IR^2; 3 (d) 25 W (P = V^2/R, so halving the voltage gives one quarter); 4 (c) 1:4 (series gives R_s = 2R, parallel gives R/2, and heat = V^2 t / R). Ex 6 A = pi d^2/4 = 3.14 x (0.5 x 10^-3)^2 / 4 = 1.96 x 10^-7 m^2; l = RA/rho = 10 x 1.96 x 10^-7 / 1.6 x 10^-8 = 122.7 m (about 123 m); doubling the diameter makes the area 4 times so the resistance becomes one quarter, 2.5 ohm, a decrease of 7.5 ohm. Ex 7 V/I values 3.2, 3.4, 3.35, 3.4, 3.3: the V-I graph is a straight line through the origin, R is about 3.3 ohm. Ex 8 R = V/I = 12 / (2.5 x 10^-3) = 4800 ohm. Ex 9 series total = 0.2 + 0.3 + 0.4 + 0.5 + 12 = 13.4 ohm, I = 9/13.4 = 0.67 A (the same current in every resistor). Ex 10 one 176 ohm resistor carries 220/176 = 1.25 A, so n = 5/1.25 = 4. Ex 11 (i) 9 ohm: two resistors in parallel (3 ohm) in series with the third (6 ohm); (ii) 4 ohm: two resistors in series (12 ohm) in parallel with the third (6 ohm): 12 x 6 / 18 = 4. Ex 12 each bulb takes 10/220 A; total current 5 A so n = 5 x 220 / 10 = 110 lamps. Ex 13 coil A or B alone: 220/24 = 9.17 A; in series: 220/48 = 4.58 A; in parallel: 220/12 = 18.3 A. Ex 14 (i) total R = 3 ohm, I = 2 A, power in 2 ohm = I^2 R = 8 W; (ii) the 2 ohm is across 4 V, P = V^2/R = 16/2 = 8 W; so the power is the same (8 W) in both. Ex 15 total power = 160 W, I = 160/220 = 0.73 A. Ex 16 TV: 250 W x 1 h = 250 Wh; toaster: 1200 W x (1/6) h = 200 Wh; the TV uses more energy. Ex 17 rate of heat = P = I^2 R = 15 x 15 x 8 = 1800 W (1800 J/s).",
   "sections": [
    {
     "title": "In-text Questions (page 200)",
     "questions": [
      {
       "id": "c12-p200-1",
       "no": 1,
       "text": "What does an electric circuit mean?"
      },
      {
       "id": "c12-p200-2",
       "no": 2,
       "text": "Define the unit of current."
      },
      {
       "id": "c12-p200-3",
       "no": 3,
       "text": "Calculate the number of electrons constituting one coulomb of charge."
      }
     ]
    },
    {
     "title": "In-text Questions (page 202)",
     "questions": [
      {
       "id": "c12-p202-1",
       "no": 1,
       "text": "Name a device that helps to maintain a potential difference across a conductor."
      },
      {
       "id": "c12-p202-2",
       "no": 2,
       "text": "What is meant by saying that the potential difference between two points is 1 V?"
      },
      {
       "id": "c12-p202-3",
       "no": 3,
       "text": "How much energy is given to each coulomb of charge passing through a 6 V battery?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 209)",
     "questions": [
      {
       "id": "c12-p209-1",
       "no": 1,
       "text": "On what factors does the resistance of a conductor depend?"
      },
      {
       "id": "c12-p209-2",
       "no": 2,
       "text": "Will current flow more easily through a thick wire or a thin wire of the same material, when connected to the same source? Why?"
      },
      {
       "id": "c12-p209-3",
       "no": 3,
       "text": "Let the resistance of an electrical component remains constant while the potential difference across the two ends of the component decreases to half of its former value. What change will occur in the current through it?"
      },
      {
       "id": "c12-p209-4",
       "no": 4,
       "text": "Why are coils of electric toasters and electric irons made of an alloy rather than a pure metal?"
      },
      {
       "id": "c12-p209-5",
       "no": 5,
       "text": "Use the data in Table 12.2 to answer the following –",
       "parts": [
        "(a) Which among iron and mercury is a better conductor?",
        "(b) Which material is the best conductor?"
       ],
       "context": "Table 12.2 resistivity at 20 C (ohm m): silver 1.60 x 10^-8, copper 1.62 x 10^-8, aluminium 2.63 x 10^-8, tungsten 5.20 x 10^-8, nickel 6.84 x 10^-8, iron 10.0 x 10^-8, chromium 12.9 x 10^-8, mercury 94.0 x 10^-8, manganese 1.84 x 10^-6, constantan 49 x 10^-6, manganin 44 x 10^-6, nichrome 100 x 10^-6. A lower resistivity means a better conductor."
      }
     ]
    },
    {
     "title": "In-text Questions (page 213)",
     "questions": [
      {
       "id": "c12-p213-1",
       "no": 1,
       "text": "Draw a schematic diagram of a circuit consisting of a battery of three cells of 2 V each, a 5 Ω resistor, an 8 Ω resistor, and a 12 Ω resistor, and a plug key, all connected in series."
      },
      {
       "id": "c12-p213-2",
       "no": 2,
       "text": "Redraw the circuit of Question 1, putting in an ammeter to measure the current through the resistors and a voltmeter to measure the potential difference across the 12 Ω resistor. What would be the readings in the ammeter and the voltmeter?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 216)",
     "questions": [
      {
       "id": "c12-p216-1",
       "no": 1,
       "text": "Judge the equivalent resistance when the following are connected in parallel – (a) 1 Ω and 106 Ω, (b) 1 Ω and 103 Ω, and 106 Ω."
      },
      {
       "id": "c12-p216-2",
       "no": 2,
       "text": "An electric lamp of 100 Ω, a toaster of resistance 50 Ω, and a water filter of resistance 500 Ω are connected in parallel to a 220 V source. What is the resistance of an electric iron connected to the same source that takes as much current as all three appliances, and what is the current through it?"
      },
      {
       "id": "c12-p216-3",
       "no": 3,
       "text": "What are the advantages of connecting electrical devices in parallel with the battery instead of connecting them in series?"
      },
      {
       "id": "c12-p216-4",
       "no": 4,
       "text": "How can three resistors of resistances 2 Ω, 3 Ω, and 6 Ω be connected to give a total resistance of (a) 4 Ω, (b) 1 Ω?"
      },
      {
       "id": "c12-p216-5",
       "no": 5,
       "text": "What is (a) the highest, (b) the lowest total resistance that can be secured by combinations of four coils of resistance 4 Ω, 8 Ω, 12 Ω, 24 Ω?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 218)",
     "questions": [
      {
       "id": "c12-p218-1",
       "no": 1,
       "text": "Why does the cord of an electric heater not glow while the heating element does?"
      },
      {
       "id": "c12-p218-2",
       "no": 2,
       "text": "Compute the heat generated while transferring 96000 coulomb of charge in one hour through a potential difference of 50 V."
      },
      {
       "id": "c12-p218-3",
       "no": 3,
       "text": "An electric iron of resistance 20 Ω takes a current of 5 A. Calculate the heat developed in 30 s."
      }
     ]
    },
    {
     "title": "In-text Questions (page 220)",
     "questions": [
      {
       "id": "c12-p220-1",
       "no": 1,
       "text": "What determines the rate at which energy is delivered by a current?"
      },
      {
       "id": "c12-p220-2",
       "no": 2,
       "text": "An electric motor takes 5 A from a 220 V line. Determine the power of the motor and the energy consumed in 2 h."
      }
     ]
    },
    {
     "title": "Exercises (pages 221-222)",
     "questions": [
      {
       "id": "c12-ex-1",
       "no": 1,
       "text": "A piece of wire of resistance R is cut into five equal parts. These parts are then connected in parallel. If the equivalent resistance of this combination is R′, then the ratio R/R′ is –",
       "options": [
        "(a) 1/25",
        "(b) 1/5",
        "(c) 5",
        "(d) 25"
       ]
      },
      {
       "id": "c12-ex-2",
       "no": 2,
       "text": "Which of the following terms does not represent electrical power in a circuit?",
       "options": [
        "(a) I²R",
        "(b) IR²",
        "(c) VI",
        "(d) V²/R"
       ]
      },
      {
       "id": "c12-ex-3",
       "no": 3,
       "text": "An electric bulb is rated 220 V and 100 W. When it is operated on 110 V, the power consumed will be –",
       "options": [
        "(a) 100 W",
        "(b) 75 W",
        "(c) 50 W",
        "(d) 25 W"
       ]
      },
      {
       "id": "c12-ex-4",
       "no": 4,
       "text": "Two conducting wires of the same material and of equal lengths and equal diameters are first connected in series and then parallel in a circuit across the same potential difference. The ratio of heat produced in series and parallel combinations would be –",
       "options": [
        "(a) 1:2",
        "(b) 2:1",
        "(c) 1:4",
        "(d) 4:1"
       ]
      },
      {
       "id": "c12-ex-5",
       "no": 5,
       "text": "How is a voltmeter connected in the circuit to measure the potential difference between two points?"
      },
      {
       "id": "c12-ex-6",
       "no": 6,
       "text": "A copper wire has diameter 0.5 mm and resistivity of 1.6 × 10⁻⁸ Ω m. What will be the length of this wire to make its resistance 10 Ω? How much does the resistance change if the diameter is doubled?"
      },
      {
       "id": "c12-ex-7",
       "no": 7,
       "text": "The values of current I flowing in a given resistor for the corresponding values of potential difference V across the resistor are given below – (table below). Plot a graph between V and I and calculate the resistance of that resistor.",
       "table": {
        "head": [
         "I (amperes)",
         "0.5",
         "1.0",
         "2.0",
         "3.0",
         "4.0"
        ],
        "rows": [
         [
          "V (volts)",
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
       "id": "c12-ex-8",
       "no": 8,
       "text": "When a 12 V battery is connected across an unknown resistor, there is a current of 2.5 mA in the circuit. Find the value of the resistance of the resistor."
      },
      {
       "id": "c12-ex-9",
       "no": 9,
       "text": "A battery of 9 V is connected in series with resistors of 0.2 Ω, 0.3 Ω, 0.4 Ω , 0.5 Ω and 12 Ω, respectively. How much current would flow through the 12 Ω resistor?"
      },
      {
       "id": "c12-ex-10",
       "no": 10,
       "text": "How many 176 Ω resistors (in parallel) are required to carry 5 A on a 220 V line?"
      },
      {
       "id": "c12-ex-11",
       "no": 11,
       "text": "Show how you would connect three resistors, each of resistance 6 Ω, so that the combination has a resistance of (i) 9 Ω, (ii) 4 Ω."
      },
      {
       "id": "c12-ex-12",
       "no": 12,
       "text": "Several electric bulbs designed to be used on a 220 V electric supply line, are rated 10 W. How many lamps can be connected in parallel with each other across the two wires of 220 V line if the maximum allowable current is 5 A?"
      },
      {
       "id": "c12-ex-13",
       "no": 13,
       "text": "A hot plate of an electric oven connected to a 220 V line has two resistance coils A and B, each of 24 Ω resistance, which may be used separately, in series, or in parallel. What are the currents in the three cases?"
      },
      {
       "id": "c12-ex-14",
       "no": 14,
       "text": "Compare the power used in the 2 Ω resistor in each of the following circuits:",
       "parts": [
        "(i) a 6 V battery in series with 1 Ω and 2 Ω resistors, and (ii) a 4 V battery in parallel with 12 Ω and 2 Ω resistors."
       ]
      },
      {
       "id": "c12-ex-15",
       "no": 15,
       "text": "Two lamps, one rated 100 W at 220 V, and the other 60 W at 220 V, are connected in parallel to electric mains supply. What current is drawn from the line if the supply voltage is 220 V?"
      },
      {
       "id": "c12-ex-16",
       "no": 16,
       "text": "Which uses more energy, a 250 W TV set in 1 hr, or a 1200 W toaster in 10 minutes?"
      },
      {
       "id": "c12-ex-17",
       "no": 17,
       "text": "An electric heater of resistance 8 Ω draws 15 A from the service mains 2 hours. Calculate the rate at which heat is developed in the heater."
      },
      {
       "id": "c12-ex-18",
       "no": 18,
       "text": "Explain the following.",
       "parts": [
        "(a) Why is the tungsten used almost exclusively for filament of electric lamps?",
        "(b) Why are the conductors of electric heating devices, such as bread-toasters and electric irons, made of an alloy rather than a pure metal?",
        "(c) Why is the series arrangement not used for domestic circuits?",
        "(d) How does the resistance of a wire vary with its area of cross-section?",
        "(e) Why are copper and aluminium wires usually employed for electricity transmission?"
       ]
      }
     ]
    }
   ]
  },
  {
   "no": 13,
   "title": "Magnetic Effects of Electric Current",
   "context": "Chapter notes (SEBA Class 10 Science, Chapter 13: Magnetic Effects of Electric Current; in-text questions on pages 224-238, exercise on pages 240-241). Write every answer in simple English, exam-friendly, textbook style: 1 mark = one line, 2 to 3 marks = 3 to 5 lines, 4 to 5 marks = short structured points. Use only the facts listed here; for diagram questions describe the diagram clearly in words (labels and directions).\nKey facts: Oersted (1820) found that a current-carrying wire deflects a compass needle: electricity and magnetism are linked. A compass needle is a small bar magnet; its end pointing north is the north-seeking (north) pole. Like poles repel, unlike poles attract. Magnetic field = region around a magnet where its force is felt; shown by field lines (iron filings pattern). Properties of field lines: they emerge from the north pole and merge at the south pole outside the magnet, and run from south to north inside, so they are closed curves; the direction of the field at a point is the direction a free north pole would move (direction of the compass north pole); closer lines = stronger field; two field lines never cross each other (otherwise the compass needle would show two directions at that point, which is impossible).\nField due to a straight current-carrying wire: concentric circles around the wire in a plane perpendicular to it; field strength increases with current and decreases with distance (circles get larger/farther apart). Right-hand thumb rule: hold the wire in the right hand with the thumb along the current; the curled fingers show the direction of the field lines. (Maxwell's corkscrew rule is the same.) Reversing the current reverses the field. Example 13.1 (book): current flows east to west in a horizontal wire; by the right-hand thumb rule the field lines (in a plane perpendicular to the wire, at any point above or below it) go clockwise when seen from the east and anticlockwise when seen from the west. Circular loop: field lines near the wire are circles that get larger away from it; at the centre of the loop they are straight lines perpendicular to the plane of the loop; every part of the loop gives field in the same direction inside; for n turns the field is n times larger; field at the centre of a circular loop is perpendicular to the plane of the loop. For a clockwise current seen from above (loop on a table), the field inside the loop is downward (into the table) and outside it is upward.\nSolenoid: a coil of many circular turns of insulated copper wire wound like a cylinder. Its field pattern is like a bar magnet: one end behaves as north pole, the other as south pole. Inside the solenoid the field lines are parallel straight lines, so the field is uniform (same at all points). A soft iron core inside makes a strong electromagnet. An electromagnet is made by winding insulated copper wire on a soft iron core. Identifying poles of a solenoid with a bar magnet: bring the north pole of the bar magnet near one end; the end that repels it is the north pole of the solenoid, the end that attracts it is the south pole (repulsion is the sure test).\nForce on a current-carrying conductor in a magnetic field (Ampere's idea; Activity 13.7: aluminium rod AB hung in a horseshoe magnet's field is displaced). The force is largest when the current is perpendicular to the field. Reversing the current or the field reverses the force. Force increases with larger current, stronger magnet, and longer rod (length in the field). Fleming's left-hand rule: stretch the thumb, forefinger and middle finger of the left hand mutually perpendicular; forefinger = direction of the magnetic field, middle finger = direction of the current, thumb = direction of the force (motion). Used in electric motor, loudspeaker, microphone, measuring instruments. Moving charged particle in a field: a proton moving freely in a magnetic field keeps the same mass and speed; its velocity (direction) and momentum change because the force is perpendicular to the motion. Magnetism in medicine: heart and brain produce weak magnetic fields; MRI (magnetic resonance imaging).\nElectric motor: converts electrical energy into mechanical energy. Parts: rectangular coil ABCD, strong permanent magnet (two poles), split-ring commutator (two half rings P and Q), two carbon brushes X and Y, axle, battery. Principle: a current-carrying coil in a magnetic field experiences a force (torque) and rotates. Working: current from the battery goes through brush X into the coil along ABCD; by Fleming's left-hand rule arm AB is pushed down and arm CD is pushed up, so the coil rotates (anticlockwise as in the figure). After half a turn the half ring Q touches brush X and P touches Y, so the current in the coil is reversed (DCBA); the forces on the arms again act in the direction that keeps rotating the coil the same way. Role of the split ring (commutator): it reverses the direction of current in the coil after every half rotation, so the coil keeps rotating in the same direction. Brushes: they connect the rotating split rings to the battery (they carry current to the commutator while the coil rotates). Commercial motors: electromagnet instead of permanent magnet, many turns of coil, soft iron core; coil + core = armature; this increases the power. Motors are used in electric fans, refrigerators, mixers, washing machines, computers, MP3 players, water pumps.\nElectromagnetic induction (Faraday, 1831): a changing magnetic field around a coil induces a current in it. Activities: moving a bar magnet into or out of a coil connected to a galvanometer gives a momentary deflection (opposite directions for in and out, no deflection when the magnet is at rest); a primary coil and a secondary coil: current changing in the primary (switch on/off) induces current in the secondary. Induced current is largest when the direction of motion is perpendicular to the field. Ways to induce current in a coil: (1) move a magnet towards or away from the coil; (2) move the coil near a fixed magnet; (3) change the current in a nearby coil (primary-secondary); (4) rotate the coil in a magnetic field. Fleming's right-hand rule gives the direction of induced current: thumb = direction of motion of the conductor, forefinger = direction of the field, middle finger = direction of induced current (all mutually perpendicular). Galvanometer: detects the presence of current in a circuit; zero in the centre of the scale, deflects left or right according to the direction of current.\nElectric generator: converts mechanical energy into electrical energy; works on electromagnetic induction. Construction: rectangular coil ABCD rotated between the poles of a permanent magnet; ends of the coil joined to two slip rings R1 and R2 that rotate with the axle; two fixed carbon brushes B1 and B2 press on the rings and connect to a galvanometer / external circuit. AC generator: after every half rotation the direction of the induced current reverses (alternating current); in India AC reverses direction every 1/100 s, i.e. frequency 50 Hz. DC generator: uses a split-ring commutator instead of slip rings, so the current in the external circuit is always in one direction. Advantage of AC: can be transmitted over long distances without much energy loss. Sources of direct current: cell, battery, DC generator. Sources of alternating current: AC generators (power stations, dynamo, hydro, thermal, wind and nuclear power plants).\nDomestic electric circuits: India supplies 220 V AC at 50 Hz. Live wire (positive) has red insulation, neutral wire (negative) has black insulation, earth wire has green insulation; potential difference between live and neutral is 220 V. The main supply goes through the pole/underground cable to the house: fuse, electricity meter, main switch, then distribution box to separate circuits: a 5 A circuit for bulbs, fans etc. and a 15 A circuit for heavy appliances like geyser, air cooler, AC. Appliances are connected in parallel so each gets the same 220 V. Earth wire: connected to a metal plate deep in the earth near the house; the metal body of appliances (electric iron, toaster, table fan, refrigerator) is connected to it; it gives a low-resistance path for leakage current so the user does not get an electric shock. Safety devices: fuse, earthing, MCB. Fuse: a wire of a material with low melting point (tin-lead alloy) connected in series; when current exceeds the rated value the wire heats and melts, breaking the circuit and protecting the appliance. Short circuit: when the live and neutral wires touch each other directly (damaged insulation or a fault in the appliance), the resistance becomes very small and the current in the circuit suddenly becomes very large. Overloading: too much current drawn, e.g. many appliances on one socket, or a sudden rise in supply voltage. Precautions against overloading: do not connect too many appliances to one socket; do not connect high-power appliances (geyser, heater) to a 5 A line; use fuse of correct rating; do not use damaged wires; switch off appliances not in use.\nTextbook answer key (Exercise): Q1 (d); Q2 (c); Q3 (a); Q4 (d); Q5 (c); Q6 (a) false, (b) true, (c) true, (d) false; Q10 vertically downward; Q13 (i) the galvanometer shows a momentary deflection in one direction, (ii) it shows a momentary deflection in the opposite direction, (iii) no deflection; Q15 (i) right-hand thumb rule, (ii) Fleming's left-hand rule, (iii) Fleming's right-hand rule. In-text Q (p.231) Q1: velocity and momentum, i.e. options (c) and (d); Q3: upward, option (d). In-text Q (p.229) Q3: option (d). In-text Q (p.237) Q4: the induced current in a coil rotated in a magnetic field changes direction after every half rotation, so the answer is (c). Oven question (p.238 Q2): current drawn I = P/V = 2000 W / 220 V = about 9.1 A, which is more than the 5 A rating, so the circuit is overloaded: the fuse wire will melt and cut off the supply (or wires overheat).",
   "sections": [
    {
     "title": "In-text Questions (page 224)",
     "questions": [
      {
       "id": "c13-p224-1",
       "no": 1,
       "text": "Why does a compass needle get deflected when brought near a bar magnet?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 228)",
     "questions": [
      {
       "id": "c13-p228-1",
       "no": 1,
       "text": "Draw magnetic field lines around a bar magnet."
      },
      {
       "id": "c13-p228-2",
       "no": 2,
       "text": "List the properties of magnetic lines of force."
      },
      {
       "id": "c13-p228-3",
       "no": 3,
       "text": "Why don’t two magnetic lines of force intersect each other?"
      }
     ]
    },
    {
     "title": "In-text Questions (pages 229-230)",
     "questions": [
      {
       "id": "c13-p229-1",
       "no": 1,
       "text": "Consider a circular loop of wire lying in the plane of the table. Let the current pass through the loop clockwise. Apply the right-hand rule to find out the direction of the magnetic field inside and outside the loop."
      },
      {
       "id": "c13-p229-2",
       "no": 2,
       "text": "The magnetic field in a given region is uniform. Draw a diagram to represent it."
      },
      {
       "id": "c13-p229-3",
       "no": 3,
       "text": "Choose the correct option. The magnetic field inside a long straight solenoid-carrying current",
       "options": [
        "(a) is zero.",
        "(b) decreases as we move towards its end.",
        "(c) increases as we move towards its end.",
        "(d) is the same at all points."
       ]
      }
     ]
    },
    {
     "title": "In-text Questions (pages 231-232)",
     "questions": [
      {
       "id": "c13-p231-1",
       "no": 1,
       "text": "Which of the following property of a proton can change while it moves freely in a magnetic field? (There may be more than one correct answer.)",
       "options": [
        "(a) mass",
        "(b) speed",
        "(c) velocity",
        "(d) momentum"
       ]
      },
      {
       "id": "c13-p231-2",
       "no": 2,
       "text": "In Activity 13.7, how do we think the displacement of rod AB will be affected if (i) current in rod AB is increased; (ii) a stronger horse-shoe magnet is used; and (iii) length of the rod AB is increased?",
       "context": "Activity 13.7 in the textbook: a small aluminium rod AB is suspended horizontally between the poles of a strong horse-shoe magnet and connected to a battery, key and rheostat. When current passes, the rod is displaced."
      },
      {
       "id": "c13-p231-3",
       "no": 3,
       "text": "A positively-charged particle (alpha-particle) projected towards west is deflected towards north by a magnetic field. The direction of magnetic field is",
       "options": [
        "(a) towards south",
        "(b) towards east",
        "(c) downward",
        "(d) upward"
       ]
      }
     ]
    },
    {
     "title": "In-text Questions (page 233)",
     "questions": [
      {
       "id": "c13-p233-1",
       "no": 1,
       "text": "State Fleming’s left-hand rule."
      },
      {
       "id": "c13-p233-2",
       "no": 2,
       "text": "What is the principle of an electric motor?"
      },
      {
       "id": "c13-p233-3",
       "no": 3,
       "text": "What is the role of the split ring in an electric motor?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 236)",
     "questions": [
      {
       "id": "c13-p236-1",
       "no": 1,
       "text": "Explain different ways to induce current in a coil."
      }
     ]
    },
    {
     "title": "In-text Questions (page 237)",
     "questions": [
      {
       "id": "c13-p237-1",
       "no": 1,
       "text": "State the principle of an electric generator."
      },
      {
       "id": "c13-p237-2",
       "no": 2,
       "text": "Name some sources of direct current."
      },
      {
       "id": "c13-p237-3",
       "no": 3,
       "text": "Which sources produce alternating current?"
      },
      {
       "id": "c13-p237-4",
       "no": 4,
       "text": "Choose the correct option. A rectangular coil of copper wires is rotated in a magnetic field. The direction of the induced current changes once in each",
       "options": [
        "(a) two revolutions",
        "(b) one revolution",
        "(c) half revolution",
        "(d) one-fourth revolution"
       ]
      }
     ]
    },
    {
     "title": "In-text Questions (page 238)",
     "questions": [
      {
       "id": "c13-p238-1",
       "no": 1,
       "text": "Name two safety measures commonly used in electric circuits and appliances."
      },
      {
       "id": "c13-p238-2",
       "no": 2,
       "text": "An electric oven of 2 kW power rating is operated in a domestic electric circuit (220 V) that has a current rating of 5 A. What result do you expect? Explain."
      },
      {
       "id": "c13-p238-3",
       "no": 3,
       "text": "What precaution should be taken to avoid the overloading of domestic electric circuits?"
      }
     ]
    },
    {
     "title": "Exercises (pages 240-241)",
     "questions": [
      {
       "id": "c13-ex-1",
       "no": 1,
       "text": "Which of the following correctly describes the magnetic field near a long straight wire?",
       "options": [
        "(a) The field consists of straight lines perpendicular to the wire.",
        "(b) The field consists of straight lines parallel to the wire.",
        "(c) The field consists of radial lines originating from the wire.",
        "(d) The field consists of concentric circles centred on the wire."
       ]
      },
      {
       "id": "c13-ex-2",
       "no": 2,
       "text": "The phenomenon of electromagnetic induction is",
       "options": [
        "(a) the process of charging a body.",
        "(b) the process of generating magnetic field due to a current passing through a coil.",
        "(c) producing induced current in a coil due to relative motion between a magnet and the coil.",
        "(d) the process of rotating a coil of an electric motor."
       ]
      },
      {
       "id": "c13-ex-3",
       "no": 3,
       "text": "The device used for producing electric current is called a",
       "options": [
        "(a) generator.",
        "(b) galvanometer.",
        "(c) ammeter.",
        "(d) motor."
       ]
      },
      {
       "id": "c13-ex-4",
       "no": 4,
       "text": "The essential difference between an AC generator and a DC generator is that",
       "options": [
        "(a) AC generator has an electromagnet while a DC generator has permanent magnet.",
        "(b) DC generator will generate a higher voltage.",
        "(c) AC generator will generate a higher voltage.",
        "(d) AC generator has slip rings while the DC generator has a commutator."
       ]
      },
      {
       "id": "c13-ex-5",
       "no": 5,
       "text": "At the time of short circuit, the current in the circuit",
       "options": [
        "(a) reduces substantially.",
        "(b) does not change.",
        "(c) increases heavily.",
        "(d) vary continuously."
       ]
      },
      {
       "id": "c13-ex-6",
       "no": 6,
       "text": "State whether the following statements are true or false.",
       "parts": [
        "(a) An electric motor converts mechanical energy into electrical energy.",
        "(b) An electric generator works on the principle of electromagnetic induction.",
        "(c) The field at the centre of a long circular coil carrying current will be parallel straight lines.",
        "(d) A wire with a green insulation is usually the live wire of an electric supply."
       ]
      },
      {
       "id": "c13-ex-7",
       "no": 7,
       "text": "List two methods of producing magnetic fields."
      },
      {
       "id": "c13-ex-8",
       "no": 8,
       "text": "How does a solenoid behave like a magnet? Can you determine the north and south poles of a current–carrying solenoid with the help of a bar magnet? Explain."
      },
      {
       "id": "c13-ex-9",
       "no": 9,
       "text": "When is the force experienced by a current–carrying conductor placed in a magnetic field largest?"
      },
      {
       "id": "c13-ex-10",
       "no": 10,
       "text": "Imagine that you are sitting in a chamber with your back to one wall. An electron beam, moving horizontally from back wall towards the front wall, is deflected by a strong magnetic field to your right side. What is the direction of magnetic field?",
       "context": "Take the front wall as the direction you face, right-hand side as right. The electron beam moves from the back wall towards the front wall, so the conventional current points from front to back. The force on the beam is towards the right. By Fleming left-hand rule the magnetic field is directed vertically downward."
      },
      {
       "id": "c13-ex-11",
       "no": 11,
       "text": "Draw a labelled diagram of an electric motor. Explain its principle and working. What is the function of a split ring in an electric motor?"
      },
      {
       "id": "c13-ex-12",
       "no": 12,
       "text": "Name some devices in which electric motors are used."
      },
      {
       "id": "c13-ex-13",
       "no": 13,
       "text": "A coil of insulated copper wire is connected to a galvanometer. What will happen if a bar magnet is (i) pushed into the coil, (ii) withdrawn from inside the coil, (iii) held stationary inside the coil?"
      },
      {
       "id": "c13-ex-14",
       "no": 14,
       "text": "Two circular coils A and B are placed closed to each other. If the current in the coil A is changed, will some current be induced in the coil B? Give reason."
      },
      {
       "id": "c13-ex-15",
       "no": 15,
       "text": "State the rule to determine the direction of a (i) magnetic field produced around a straight conductor-carrying current, (ii) force experienced by a current-carrying straight conductor placed in a magnetic field which is perpendicular to it, and",
       "parts": [
        "(iii) current induced in a coil due to its rotation in a magnetic field."
       ]
      },
      {
       "id": "c13-ex-16",
       "no": 16,
       "text": "Explain the underlying principle and working of an electric generator by drawing a labelled diagram. What is the function of brushes?"
      },
      {
       "id": "c13-ex-17",
       "no": 17,
       "text": "When does an electric short circuit occur?"
      },
      {
       "id": "c13-ex-18",
       "no": 18,
       "text": "What is the function of an earth wire? Why is it necessary to earth metallic appliances?"
      }
     ]
    }
   ]
  },
  {
   "no": 14,
   "title": "Sources of Energy",
   "context": "Chapter notes (SEBA Class 10 Science, Chapter 14: Sources of Energy; in-text questions on pages 243-254, exercise on pages 254-255). Write every answer in simple English, exam-friendly, textbook style: 1 mark = one line, 2 to 3 marks = 3 to 5 lines, 4 to 5 marks = short structured points. Use only the facts listed here.\nKey facts: A good source of energy: does a large amount of work per unit volume or mass, is easily accessible, is easy to store and transport, and is economical. A good fuel: high calorific value (heat produced per unit mass), burns without much smoke / harmful gases, easily available, easy to store and transport, cheap, burns at a moderate rate with controlled ignition.\nConventional sources: fossil fuels (coal, petroleum, natural gas), thermal power plants, hydro power plants, wood. Fossil fuels were formed over millions of years from the remains of living organisms; they are non-renewable and will be exhausted (petroleum in about 40 years and coal in about 200 years as estimated in the book), so we should conserve them. Disadvantages of fossil fuels: burning causes air pollution (oxides of carbon, nitrogen and sulphur; the oxides of sulphur and nitrogen are acidic oxides that cause acid rain damaging water and soil resources); carbon dioxide gives the greenhouse effect and global warming; they are non-renewable and limited in stock. Efficiency of burning can be improved and pollution reduced by technology (e.g. cleaner burning, removing harmful gases from the exhaust). Thermal power plant: fuel (coal or oil) is burnt to heat water into steam, the steam turns a turbine and the turbine runs a generator to make electricity; it is called thermal because heat is produced by burning fuel and converted into electricity; plants are set up near coal or oil fields because transporting electricity is easier than transporting coal or petroleum. Hydro power plant: kinetic energy of flowing water or potential energy of water stored at a height is converted into electricity; dams are built across rivers to store water in a reservoir; water falls through pipes onto turbines that turn the generator; hydropower is renewable, India gets about one fourth of its electricity from it (figure 14.1). Problems of big dams: they can be built only at limited places, mostly hilly areas; submerge large areas of agricultural land and forests, destroy ecosystems; submerged vegetation rots anaerobically and releases methane (a greenhouse gas); people living there are displaced and rehabilitation is a big problem.\nImproved technology for conventional sources: Bio-mass: wood, cow dung, agricultural waste (plant and animal products) used as fuel; it produces much smoke and little heat; efficiency is improved by making charcoal (wood burnt in limited oxygen: water and volatile substances are driven off, charcoal burns without flames, is almost smokeless and has a higher heating capacity). Bio-gas (gobar gas): cow dung, plant waste, sewage decomposed by anaerobic micro-organisms in a closed digester without oxygen; main constituent methane (up to about 75%), also carbon dioxide, hydrogen and hydrogen sulphide; burns without smoke, leaves no residue like ash, high heating capacity; used for cooking and lighting; the leftover slurry is a good manure rich in nitrogen and phosphorus; it also safely disposes of waste and sewage. Biomass is a renewable source. Wind energy: kinetic energy of wind turns the blades of a windmill, which drive a turbine and generator; a wind energy farm has many windmills; a wind farm needs wind speed above 15 km/h; needs about 2 hectares of land per 1 MW; the cost of setting up is high; limited to certain places; needs storage cells for steady supply; also storms and cyclones can damage the towers; Denmark gets about 25% of its electricity from wind; Germany ranks first and India fifth in wind power; India's potential is about 45,000 MW; the largest wind farm is near Kanyakumari (Tamil Nadu), 380 MW. Traditional use of wind and flowing water has been improved (windmills to wind turbines; water wheels to modern hydro turbines).\nAlternative (non-conventional) sources. Solar energy: the Sun radiates a huge amount of energy; the solar constant is about 1.4 kJ per second per square metre (1.4 kW/m2) at the outer edge of the atmosphere; black surfaces absorb more heat than white or shining ones. Solar cooker: a box painted black inside with a glass sheet on top and a reflector mirror; the glass lid traps heat (greenhouse effect); a plane mirror reflector used in box cookers; a concave mirror is the best for a solar cooker / for concentrating sunlight because it converges (focuses) the sun's rays to a point, giving a high temperature; a plane mirror does not concentrate and a convex mirror diverges the rays. Solar water heater uses the same principle. Limitations: they work only in sunshine and cannot be used on cloudy days or at night, and some places have little sun. Solar cell: converts solar energy directly into electricity; a typical cell gives 0.5-1 V and about 0.7 W; many cells joined make a solar cell panel; advantages: no moving parts, little maintenance, work without focussing devices, can be installed in remote areas, long life; limitations: manufacture is costly (silicon of high grade, silver for connections), cost of panels is high; uses: artificial satellites, Mars orbiters, space probes, radio and wireless transmission, TV relay stations in remote areas, traffic signals, calculators, toys.\nEnergy from the sea: tidal energy: the rise and fall of sea level due to the gravitational pull of the moon; a dam is built across a narrow opening to the sea and the turbine in the dam turns the tidal energy into electricity; suitable sites are limited. Wave energy: kinetic energy of fast-moving waves near the sea shore is used to turn a turbine; practical only where waves are very strong. Ocean thermal energy: the surface water of the sea is warm and deep water is cold; an Ocean Thermal Energy Conversion (OTEC) plant works when the temperature difference between the surface and water about 2 km deep is 293 K (20 degrees C) or more; the warm surface water boils a volatile liquid like ammonia; the vapour turns the turbine; the cold deep water condenses the vapour back to liquid. Limitations of energy from the ocean: tidal energy needs suitable sites for dams; wave energy needs very strong waves; ocean thermal energy needs a large temperature difference; the efficiency is low and the cost is high. Geothermal energy: due to geological changes, molten rocks from the deep inside the earth are pushed up and trapped in hot spots; when underground water comes in contact with the hot spot it becomes steam; this steam is trapped in rocks and a pipe is inserted to bring it out to turn a turbine and produce electricity; cost of production is not high, but few commercially viable sites exist; New Zealand and the United States have many such plants.\nNuclear energy: nuclear fission: the nucleus of a heavy atom (uranium, plutonium, thorium) is bombarded with low-energy neutrons and breaks into two lighter nuclei, and the mass of the products is slightly less than the original; this mass difference (delta m) is converted into a large amount of energy by Einstein's equation E = mc2 (1905); 1 atomic mass unit corresponds to about 931 MeV. the fission of one uranium nucleus gives about ten million (10 to the power 7) times as much energy as the burning of one carbon atom of coal (book); in a nuclear reactor the chain reaction is controlled and the energy heats water into steam to run a turbine; nuclear power stations in India: Tarapur (Maharashtra), Rana Pratap Sagar (Rajasthan), Kalpakkam (Tamil Nadu), Narora (Uttar Pradesh), Kakrapar (Gujarat), Kaiga (Karnataka); nuclear energy is about 3% of India's electricity. Advantages of nuclear energy: a huge amount of energy from a small quantity of fuel; no air pollution of the fossil fuel type or greenhouse gases; continuous power. Hazards: storage and disposal of used fuel is a major problem because radioactive nuclear waste (harmful sub-atomic particles / radiation) can cause environmental contamination; risk of accidental leakage of nuclear radiation; very high cost of installation; limited availability of uranium. Nuclear fusion: two light nuclei (e.g. hydrogen isotopes, 2H + 2H gives 3He + neutron) combine to form a heavier nucleus with release of a huge amount of energy; it is the source of energy of the Sun and stars; it needs very high temperatures (millions of degrees) and pressure; hydrogen bomb is based on fusion.\nEnvironmental consequences: every energy source affects the environment in some way; even solar cells have no pollution in use but their manufacture causes some harm; CNG is cleaner than coal/petroleum but still a fossil fuel. How long will an energy source last: exhaustible sources (coal, petroleum) vs inexhaustible (sun); renewable sources (can be regenerated or replenished: solar, wind, hydro, bio-mass, tidal) vs non-renewable (coal, petroleum, natural gas, nuclear fuel). For Ex Q7: both classifications use the same basis, whether the source can be replenished or will be used up; so renewable = inexhaustible and non-renewable = exhaustible, and the options in (a) and (b) are the same. Ideal source of energy qualities are the same as a good source (above). Hydrogen as rocket fuel: very high energy per unit mass and burns to give only water (no CO2), so it is cleaner than CNG, but it is very costly to produce and store and is highly inflammable and explosive.\nTextbook answer key (Exercise): Q1 (b) a cloudy day; Q2 (c) nuclear energy; Q3 (c) nuclear energy (note: geothermal energy also does not come from the Sun, mention this); the rest are descriptive. Energy conservation measures (Q10): switch off lights and fans when not in use, use CFL/LED lamps, use public transport, cycling or walking, use solar water heaters and solar cookers, use renewable sources, maintain machines and vehicles. Effect of increasing energy demand on the environment: more burning of fossil fuels, so more air pollution, acid rain and global warming; more dams and thermal plants damage forests and ecosystems; nuclear waste.",
   "sections": [
    {
     "title": "In-text Questions (page 243)",
     "questions": [
      {
       "id": "c14-p243-1",
       "no": 1,
       "text": "What is a good source of energy?"
      },
      {
       "id": "c14-p243-2",
       "no": 2,
       "text": "What is a good fuel?"
      },
      {
       "id": "c14-p243-3",
       "no": 3,
       "text": "If you could use any source of energy for heating your food, which one would you use and why?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 248)",
     "questions": [
      {
       "id": "c14-p248-1",
       "no": 1,
       "text": "What are the disadvantages of fossil fuels?"
      },
      {
       "id": "c14-p248-2",
       "no": 2,
       "text": "Why are we looking at alternate sources of energy?"
      },
      {
       "id": "c14-p248-3",
       "no": 3,
       "text": "How has the traditional use of wind and water energy been modified for our convenience?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 253)",
     "questions": [
      {
       "id": "c14-p253-1",
       "no": 1,
       "text": "What kind of mirror – concave, convex or plain – would be best suited for use in a solar cooker? Why?"
      },
      {
       "id": "c14-p253-2",
       "no": 2,
       "text": "What are the limitations of the energy that can be obtained from the oceans?"
      },
      {
       "id": "c14-p253-3",
       "no": 3,
       "text": "What is geothermal energy?"
      },
      {
       "id": "c14-p253-4",
       "no": 4,
       "text": "What are the advantages of nuclear energy?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 253, environmental consequences)",
     "questions": [
      {
       "id": "c14-p253e-1",
       "no": 1,
       "text": "Can any source of energy be pollution-free? Why or why not?"
      },
      {
       "id": "c14-p253e-2",
       "no": 2,
       "text": "Hydrogen has been used as a rocket fuel. Would you consider it a cleaner fuel than CNG? Why or why not?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 254)",
     "questions": [
      {
       "id": "c14-p254-1",
       "no": 1,
       "text": "Name two energy sources that you would consider to be renewable. Give reasons for your choices."
      },
      {
       "id": "c14-p254-2",
       "no": 2,
       "text": "Give the names of two energy sources that you would consider to be exhaustible. Give reasons for your choices."
      }
     ]
    },
    {
     "title": "Exercises (pages 254-255)",
     "questions": [
      {
       "id": "c14-ex-1",
       "no": 1,
       "text": "A solar water heater cannot be used to get hot water on",
       "options": [
        "(a) a sunny day.",
        "(b) a cloudy day.",
        "(c) a hot day.",
        "(d) a windy day."
       ]
      },
      {
       "id": "c14-ex-2",
       "no": 2,
       "text": "Which of the following is not an example of a bio-mass energy source?",
       "options": [
        "(a) wood",
        "(b) gobar-gas",
        "(c) nuclear energy",
        "(d) coal"
       ]
      },
      {
       "id": "c14-ex-3",
       "no": 3,
       "text": "Most of the sources of energy we use represent stored solar energy. Which of the following is not ultimately derived from the Sun’s energy?",
       "options": [
        "(a) geothermal energy",
        "(b) wind energy",
        "(c) nuclear energy",
        "(d) bio-mass."
       ]
      },
      {
       "id": "c14-ex-4",
       "no": 4,
       "text": "Compare and contrast fossil fuels and the Sun as direct sources of energy."
      },
      {
       "id": "c14-ex-5",
       "no": 5,
       "text": "Compare and contrast bio-mass and hydro electricity as sources of energy."
      },
      {
       "id": "c14-ex-6",
       "no": 6,
       "text": "What are the limitations of extracting energy from—",
       "parts": [
        "(a) the wind?",
        "(b) waves?",
        "(c) tides?"
       ]
      },
      {
       "id": "c14-ex-7",
       "no": 7,
       "text": "On what basis would you classify energy sources as",
       "parts": [
        "(a) renewable and non-renewable?",
        "(b) exhaustible and inexhaustible? Are the options given in (a) and (b) the same?"
       ]
      },
      {
       "id": "c14-ex-8",
       "no": 8,
       "text": "What are the qualities of an ideal source of energy?"
      },
      {
       "id": "c14-ex-9",
       "no": 9,
       "text": "What are the advantages and disadvantages of using a solar cooker? Are there places where solar cookers would have limited utility?"
      },
      {
       "id": "c14-ex-10",
       "no": 10,
       "text": "What are the environmental consequences of the increasing demand for energy? What steps would you suggest to reduce energy consumption?"
      }
     ]
    }
   ]
  },
  {
   "no": 15,
   "title": "Our Environment",
   "context": "Chapter notes (SEBA Class 10 Science, Chapter 15: Our Environment; in-text questions on pages 257-264, exercise on pages 264-265). Write every answer in simple English, exam-friendly, textbook style: 1 mark = one line, 2 to 3 marks = 3 to 5 lines, 4 to 5 marks = short structured points. Use only the facts listed here. \nKey facts: Environment: the biotic (living) and abiotic (non-living) surroundings; its parts affect one another. Waste dumped into the environment (Activity 15.1: buried waste observed for weeks: vegetable peels, paper decompose; plastic, polythene, glass, metal do not). Biodegradable substances: broken down by biological processes (enzymes of bacteria, saprophytes and other decomposers), e.g. kitchen waste, fruit and vegetable peels, paper, cotton, jute, wood, dung, grass, leather, dead plants and animals. Non-biodegradable substances: not broken down by biological processes, e.g. plastic, polythene, glass, metals, DDT, aluminium cans, synthetic fibres; they remain in the environment for long. Why: enzymes are specific, so an enzyme that digests one substance cannot act on another (e.g. no enzyme to break down man-made plastic); also physical conditions like heat and pressure can change some substances slowly. Effects of biodegradable waste on the environment: it is decomposed and returns nutrients to the soil, but too much of it causes foul smell and disease through flies and rats (breeding ground for pathogens), uses up oxygen in water (water pollution) and increases bacteria growth. Effects of non-biodegradable substances: they remain in the environment for a very long time and are harmful to the environment and living things; they are not decomposed so they accumulate, block drains and sewers, pollute soil and water, harm animals that swallow them (plastic bags kill cattle), and reduce soil fertility; harmful chemicals can enter the food chain (biological magnification); they can be inert and pass into the soil and water.\nEcosystem: all interacting organisms in an area together with the non-living components (temperature, rainfall, wind, soil, minerals). Biotic components: producers (green plants and blue-green algae: make food by photosynthesis using sunlight), consumers (herbivores, carnivores, omnivores, parasites), decomposers (bacteria and fungi: break down dead remains and wastes into simple inorganic substances that go to the soil and are taken up by plants). Natural ecosystems: forest, pond, lake, river; man-made (artificial) ecosystems: garden, crop field, aquarium. Role of decomposers: they break down the dead remains of plants and animals and waste into simple substances, which enrich the soil with nutrients; they keep the environment clean and recycle materials; without them dead bodies would pile up and the soil would not get nutrients.\nFood chain: a sequence of organisms in which each eats the one below it and is eaten by the one above it, e.g. grass, deer, lion; grass, insect, frog, snake, hawk; the steps are called trophic levels: producers are the first trophic level, herbivores (primary consumers) the second, small carnivores (secondary consumers) the third, large carnivores (tertiary consumers) the fourth. Energy flow: the sun's energy is captured by producers (do not quote a percentage for how much sunlight plants capture, say only 'a small part'; the 10 percent law applies to transfer between trophic levels): only about 10% of the energy of one trophic level is passed on to the next level; the rest is lost as heat during respiration and other activities; so the chain has only 3-4 trophic levels; energy flow is unidirectional (one way): energy captured by producers never returns to the sun and energy passing to herbivores never goes back to producers. Food web: many food chains linked together in an ecosystem because an organism usually eats more than one kind of food. Biological magnification: harmful chemicals like pesticides used on crops are absorbed by plants/water, enter the food chain and are not broken down, so their concentration increases at each higher trophic level; human beings are at the top of food chains, so the maximum amount of these chemicals accumulates in our bodies; this is why even wheat, rice, vegetables, fruits, milk, meat and fish contain pesticide residues; the amount differs at different trophic levels (it is highest at the top level). If all organisms of one trophic level are removed: the level below would increase greatly and the level above would starve; the ecosystem is disturbed. Effects are not the same at all levels: removing producers affects everyone because all depend on them for food and energy, while removing top carnivores affects mainly the lower levels' numbers; no trophic level can be removed without harming the ecosystem; and producers, being the base, cannot be removed at all.\nOzone layer: ozone (O3) is a molecule of three oxygen atoms; O2 is ordinary oxygen essential for life; ozone is poisonous but in the upper atmosphere it forms a shield that absorbs the harmful ultraviolet (UV) radiation from the Sun, which causes skin cancer in humans. Formation: UV splits oxygen molecules, O2 gives O + O (UV radiation), then O + O2 gives O3. In 1980s the amount of ozone in the atmosphere dropped sharply; the main cause is chlorofluorocarbons (CFCs) used in refrigerators and fire extinguishers; in 1987 the United Nations Environment Programme (UNEP) agreed to freeze CFC production at the 1986 level. The ozone layer protects the earth; its depletion lets more UV reach the earth, harming living things in ecosystems. (Q p.264 Q1: answer what ozone is, and how its depletion affects ecosystems.)\nWaste management: garbage; segregate biodegradable and non-biodegradable waste; reduce, reuse, recycle; compost biodegradable waste; use of disposable items (plastic cups, plastic bags) causes problems; the book's 'think' box: earlier plastic disposable cups in trains; kulhads (clay cups) were suggested, but if lakhs of cups were made from clay the fertile top soil would be depleted; paper cups are now used (benefit: biodegradable, but they need trees and processing). Electronic waste (e-waste) contains hazardous materials; plastic can be recycled. Methods to reduce garbage: segregation, composting, reuse, recycling, using cloth or jute bags, avoiding disposable items, proper disposal in landfills, incineration under control.\nTextbook answer key (Exercise): Q1 (a), (c), (d) (the book key gives these three); Q2 (b) grass, goat and human; Q3 (d) all of the above.",
   "sections": [
    {
     "title": "In-text Questions (page 257)",
     "questions": [
      {
       "id": "c15-p257-1",
       "no": 1,
       "text": "Why are some substances biodegradable and some non-biodegradable?"
      },
      {
       "id": "c15-p257-2",
       "no": 2,
       "text": "Give any two ways in which biodegradable substances would affect the environment."
      },
      {
       "id": "c15-p257-3",
       "no": 3,
       "text": "Give any two ways in which non-biodegradable substances would affect the environment."
      }
     ]
    },
    {
     "title": "In-text Questions (page 261)",
     "questions": [
      {
       "id": "c15-p261-1",
       "no": 1,
       "text": "What are trophic levels? Give an example of a food chain and state the different trophic levels in it."
      },
      {
       "id": "c15-p261-2",
       "no": 2,
       "text": "What is the role of decomposers in the ecosystem?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 264)",
     "questions": [
      {
       "id": "c15-p264-1",
       "no": 1,
       "text": "What is ozone and how does it affect any ecosystem?"
      },
      {
       "id": "c15-p264-2",
       "no": 2,
       "text": "How can you help in reducing the problem of waste disposal? Give any two methods."
      }
     ]
    },
    {
     "title": "Exercises (pages 264-265)",
     "questions": [
      {
       "id": "c15-ex-1",
       "no": 1,
       "text": "Which of the following groups contain only biodegradable items?",
       "options": [
        "(a) Grass, flowers and leather",
        "(b) Grass, wood and plastic",
        "(c) Fruit-peels, cake and lime-juice",
        "(d) Cake, wood and grass"
       ]
      },
      {
       "id": "c15-ex-2",
       "no": 2,
       "text": "Which of the following constitute a food-chain?",
       "options": [
        "(a) Grass, wheat and mango",
        "(b) Grass, goat and human",
        "(c) Goat, cow and elephant",
        "(d) Grass, fish and goat"
       ]
      },
      {
       "id": "c15-ex-3",
       "no": 3,
       "text": "Which of the following are environment-friendly practices?",
       "options": [
        "(a) Carrying cloth-bags to put purchases in while shopping",
        "(b) Switching off unnecessary lights and fans",
        "(c) Walking to school instead of getting your mother to drop you on her scooter",
        "(d) All of the above"
       ]
      },
      {
       "id": "c15-ex-4",
       "no": 4,
       "text": "What will happen if we kill all the organisms in one trophic level?"
      },
      {
       "id": "c15-ex-5",
       "no": 5,
       "text": "Will the impact of removing all the organisms in a trophic level be different for different trophic levels? Can the organisms of any trophic level be removed without causing any damage to the ecosystem?"
      },
      {
       "id": "c15-ex-6",
       "no": 6,
       "text": "What is biological magnification? Will the levels of this magnification be different at different levels of the ecosystem?"
      },
      {
       "id": "c15-ex-7",
       "no": 7,
       "text": "What are the problems caused by the non-biodegradable wastes that we generate?"
      },
      {
       "id": "c15-ex-8",
       "no": 8,
       "text": "If all the waste we generate is biodegradable, will this have no impact on the environment?"
      },
      {
       "id": "c15-ex-9",
       "no": 9,
       "text": "Why is damage to the ozone layer a cause for concern? What steps are being taken to limit this damage?"
      }
     ]
    }
   ]
  },
  {
   "no": 16,
   "title": "Management of Natural Resources",
   "context": "Chapter notes (SEBA Class 10 Science, Chapter 16: Management of Natural Resources; in-text questions on pages 269-276, exercise on pages 278-279). Write every answer in simple English, exam-friendly, textbook style: 1 mark = one line, 2 to 3 marks = 3 to 5 lines, 4 to 5 marks = short structured points. Use only the facts listed here. Questions that ask for the student's own region, school or habits (for example 'find the water sources in your area', 'list five things you did last week') have no single fixed answer: give a short model answer with common examples from Assam and tell the student to adapt it to their own area.\nKey facts: Why manage resources: natural resources (soil, air, water, forests, wildlife, coal, petroleum) are not unlimited; population growth increases demand; we must use them carefully so that present and future generations benefit; management should benefit all people, not only a rich and powerful few. Wasteful use (for example mining causing a lot of slag and pollution) must be avoided; waste disposal must be planned. Three R's: Reduce (use less: switch off lights and fans, repair leaking taps, do not waste food), Recycle (collect plastic, paper, glass and metal items and make new things from them; waste must be segregated first), Reuse (use again without changing the item, e.g. reuse envelopes, bottles from jam or pickle jars for storing things; better than recycling because no energy is used). Sustainable development: development that meets the needs of the present without harming the needs of future generations; it needs a change in the attitude of every person. Ganga Action Plan (1985): launched to clean the river Ganga, which was polluted by sewage and waste; coliform bacteria in water show contamination with human waste; pH of water can be tested with indicators (Activity 16.3: pH paper/litmus).\nForests and wildlife: forests are biodiversity hot spots; biodiversity (the variety of forms of life in an area) must be conserved because its loss disturbs the ecological balance; Stakeholders (four): (i) the local people who live in or near forests and depend on forest produce (fuel wood, fruits, bamboo, medicinal plants, fodder, grazing); (ii) the Forest Department of the government, which owns the land and controls forest resources; (iii) industrialists who use forest produce as raw material (for example tendu leaves for bidis, wood for paper, lac, sports goods) but do not depend on one forest region and do not care about its sustainability; (iv) wildlife and nature enthusiasts who want to conserve nature in its pristine form. Local people use forests sustainably (the British exploited forests for railways and ship building, and plantations like pine, teak and eucalyptus after independence reduced local biodiversity and damaged the needs of local people). Local people should have a role in management; industries and tourism should not be the main reason of destruction. Examples of people's participation: Khejarli (Rajasthan, 1731): Amrita Devi Bishnoi along with 363 others sacrificed their lives to protect khejri trees; the Bishnoi community protects trees and wildlife; the Government of India has instituted the Amrita Devi Bishnoi Wildlife Protection Award. Chipko Andolan (started in 1970 in Reni village in the Garhwal Himalayas): women hugged trees to stop contractors from cutting them; local people's non-violent protest saved the forest; it showed that conservation is important for local people's livelihood and led to better forest management. Arabari forest (Midnapore district, West Bengal, 1972): forest officer A.K. Banerjee involved villagers in protecting 1,272 hectares of degraded sal forest; in return villagers got employment in silviculture and protection, 25% of the final harvest, and permission to collect fuel wood and fodder; by 1983 the forest was rich and worth about Rs 12.5 crore. Sustainable management: balance between short-term gains and long-term benefits; local communities, not outside contractors, should have a say; environmental protection should be combined with the economic needs of local people. Tourist facilities in national parks, grazing, plastic bottles thrown by tourists, etc. can affect forests and wildlife (activity 16.7). Decentralised, people-based management is better.\nWater for all: water is essential for all life; in India water availability depends on rainfall (monsoon); even with abundant rain, rapid loss of tree cover, shifting of water use, industrial and urban waste and pollution have lowered groundwater and water quality; traditional systems built and managed locally gave water for centuries, but big projects taken over by the government reduced local control. Dams: store water for irrigation and generate electricity; canals (like the Indira Gandhi Canal in Rajasthan) bring water to far-off areas; but benefits often do not reach the poor and the people near the source (unequal distribution); problems of big dams: (i) social problems: displacement of farmers and tribal people without proper compensation or rehabilitation; (ii) economic problems: huge public money is spent without proportionate benefit; (iii) environmental problems: large-scale deforestation and loss of biodiversity. Examples: Tehri Dam on the Ganga, the Narmada Bachao Andolan against the height of the Sardar Sarovar dam, the Tawa Dam (1970) where displaced people are still fighting for justice. Water harvesting: ancient Indian methods to conserve rain water and groundwater: khadins, bandhis, tals, ahars, pynes, kulhs (Himachal Pradesh, small canals bringing water from glacier-fed streams to villages, managed by the village people; lost when taken over by the irrigation department), kandi (Jammu), surangams (Karnataka), eris (Tamil Nadu), bundhis, nadis (Rajasthan), bandharas and tals (Maharashtra). Watershed management: conserving soil and water, raising biomass production and groundwater levels, helping the local people. Crescent-shaped earthen embankments, check dams (small barriers of local material), sand and limestone reservoirs, earthen dams, pits: they hold rain water that recharges groundwater; water stored underground does not evaporate, spreads moisture to wells, plants and trees, does not provide breeding ground for mosquitoes, and is protected from contamination by human and animal waste. Comparison between hilly regions, plains and plateau: hilly areas use channels such as kulhs, pynes and kandi that bring stream water; plains and plateaus use tanks, bunds, ponds, earthen dams, eris, nadis, khadins, bandharas etc. that store rain water or direct it to fields.\nCoal and petroleum: fossil fuels; formed from the remains of organisms buried millions of years ago; estimated to last about 40 years (petroleum) and about 200 years (coal); formed from biomass so they contain carbon, hydrogen, nitrogen and sulphur; burning produces CO2 (greenhouse gas), oxides of sulphur, nitrogen and carbon monoxide (incomplete combustion), causing pollution and global warming; so they should be used wisely: use public transport, car-pool or cycling or walking, use CFL/LED bulbs, use stairs instead of lift, wear sweaters instead of using heaters, and improve engine efficiency (full burning of fuel); Euro I and Euro II norms: fuel emission standards (set for vehicles) to reduce air pollution.\nOverview: management of natural resources is complex; consider the interests of all stakeholders; those who exploit resources for profit should be made aware; resources should be used keeping individual and common needs in view; laws should be made. Textbook key points (What have you learnt): use resources carefully; three R's; stakeholders' interests decide forest management; water resources managed locally and traditionally; fossil fuels will run out so use them wisely.\nExercise Q3 (stakeholder with the authority): the best answer is that local people should have a major share, together with the forest department and wildlife enthusiasts, since they live in the forest, depend on it and have traditional knowledge; industrialists should not have the final say because their interest is short-term profit.",
   "sections": [
    {
     "title": "In-text Questions (page 269)",
     "questions": [
      {
       "id": "c16-p269-1",
       "no": 1,
       "text": "What changes can you make in your habits to become more environment- friendly?"
      },
      {
       "id": "c16-p269-2",
       "no": 2,
       "text": "What would be the advantages of exploiting resources with short-term aims?"
      },
      {
       "id": "c16-p269-3",
       "no": 3,
       "text": "How would these advantages differ from the advantages of using a long- term perspective in managing our resources?"
      },
      {
       "id": "c16-p269-4",
       "no": 4,
       "text": "Why do you think there should be equitable distribution of resources? What forces would be working against an equitable distribution of our resources?"
      }
     ]
    },
    {
     "title": "In-text Questions (page 273)",
     "questions": [
      {
       "id": "c16-p273-1",
       "no": 1,
       "text": "Why should we conserve forests and wildlife?"
      },
      {
       "id": "c16-p273-2",
       "no": 2,
       "text": "Suggest some approaches towards the conservation of forests."
      }
     ]
    },
    {
     "title": "In-text Questions (page 276)",
     "questions": [
      {
       "id": "c16-p276-1",
       "no": 1,
       "text": "Find out about the traditional systems of water harvesting/management in your region."
      },
      {
       "id": "c16-p276-2",
       "no": 2,
       "text": "Compare the above system with the probable systems in hilly/ mountainous areas or plains or plateau regions."
      },
      {
       "id": "c16-p276-3",
       "no": 3,
       "text": "Find out the source of water in your region/locality. Is water from this source available to all people living in that area?"
      }
     ]
    },
    {
     "title": "Exercises (pages 278-279)",
     "questions": [
      {
       "id": "c16-ex-1",
       "no": 1,
       "text": "What changes would you suggest in your home in order to be environment-friendly?"
      },
      {
       "id": "c16-ex-2",
       "no": 2,
       "text": "Can you suggest some changes in your school which would make it environment- friendly?"
      },
      {
       "id": "c16-ex-3",
       "no": 3,
       "text": "We saw in this chapter that there are four main stakeholders when it comes to forests and wildlife. Which among these should have the authority to decide the management of forest produce? Why do you think so?"
      },
      {
       "id": "c16-ex-4",
       "no": 4,
       "text": "How can you as an individual contribute or make a difference to the management of (a) forests and wildlife, (b) water resources and (c) coal and petroleum?"
      },
      {
       "id": "c16-ex-5",
       "no": 5,
       "text": "What can you as an individual do to reduce your consumption of the various natural resources?"
      },
      {
       "id": "c16-ex-6",
       "no": 6,
       "text": "List five things you have done over the last one week to –",
       "parts": [
        "(a) conserve our natural resources.",
        "(b) increase the pressure on our natural resources."
       ]
      },
      {
       "id": "c16-ex-7",
       "no": 7,
       "text": "On the basis of the issues raised in this chapter, what changes would you incorporate in your life-style in a move towards a sustainable use of our resources?"
      }
     ]
    }
   ]
  }
 ]
};
