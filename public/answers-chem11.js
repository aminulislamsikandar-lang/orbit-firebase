// Ready-made "Answer" pages for Class 11 Chemistry (NCERT), English medium. Same method as answers-arabic10.js: the key is the question id in chemistry11.js,
// the page is drawn by solutions.js with no AI call. Load this file AFTER solutions-data.js.
(function (g) {
  'use strict';
  const D = g.SOLN_DATA = g.SOLN_DATA || {};
  const add = (n, q, lines) => { D['ch11c7-' + n] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 7 Exercises', no: '7.' + n, q, blocks: lines.map(x => ({ t: 'p', x })) }; };

  add(1, "Find the oxidation number of the element named in each species.  (a) P in NaH₂PO₄  (b) S in NaHSO₄  (c) P in H₄P₂O₇  (d) Mn in K₂MnO₄  (e) O in CaO₂  (f) B in NaBH₄  (g) S in H₂S₂O₇  (h) S in KAl(SO₄)₂·12H₂O", [
    "Let the unknown number be x. The sum is 0 for a neutral compound.",
    "(a) 1 + 2 + x − 8 = 0, so **P = +5**",
    "(b) 1 + 1 + x − 8 = 0, so **S = +6**",
    "(c) 4 + 2x − 14 = 0, so **P = +5**",
    "(d) 2 + x − 8 = 0, so **Mn = +6**",
    "(e) CaO₂ is a peroxide: 2 + 2x = 0, so **O = −1**",
    "(f) H bonded in a hydride is −1: 1 + x − 4 = 0, so **B = +3**",
    "(g) 2 + 2x − 14 = 0, so **S = +6**",
    "(h) Water is neutral: 1 + 3 + 2x − 16 = 0, so **S = +6**"
  ]);
  add(2, "Find the oxidation number of the element named, and explain any unusual value.  (a) I in KI₃  (b) S in H₂S₄O₆  (c) Fe in Fe₃O₄  (d) C in CH₃CH₂OH  (e) C in CH₃COOH", [
    "A fractional value is only an average. The structure shows the real values of the individual atoms.",
    "(a) Average **−1/3**. I₃⁻ is an I₂ molecule joined to I⁻, so two I atoms are **0** and one is **−1**.",
    "(b) Average **+2.5**. In HO₃S−S−S−SO₃H the two end S atoms are **+5** and the two middle S atoms are **0**.",
    "(c) Average **+8/3**. Fe₃O₄ is FeO·Fe₂O₃: one Fe is **+2** and two are **+3**.",
    "(d) Average **−2**. The C of CH₃ is **−3** and the C of CH₂OH is **−1**.",
    "(e) Average **0**. The C of CH₃ is **−3** and the C of COOH is **+3**."
  ]);
  add(3, "Show that each reaction is a redox reaction.  (a) CuO + H₂ → Cu + H₂O  (b) Fe₂O₃ + 3CO → 2Fe + 3CO₂  (c) 4BCl₃ + 3LiAlH₄ → 2B₂H₆ + 3LiCl + 3AlCl₃  (d) 2K + F₂ → 2K⁺F⁻  (e) 4NH₃ + 5O₂ → 4NO + 6H₂O", [
    "A reaction is redox when one oxidation number rises and another falls.",
    "(a) Cu: +2 → 0 (reduced). H: 0 → +1 (oxidised).",
    "(b) Fe: +3 → 0 (reduced). C: +2 → +4 (oxidised).",
    "(c) B: +3 → −3 (reduced). H: −1 → +1 (oxidised). This follows the textbook rule that H is +1 with non-metals. (By electronegativity alone, H in B₂H₆ would be −1.)",
    "(d) K: 0 → +1 (oxidised). F: 0 → −1 (reduced).",
    "(e) N: −3 → +2 (oxidised). O: 0 → −2 (reduced)."
  ]);
  add(4, "Fluorine reacts with ice: H₂O(s) + F₂(g) → HF(g) + HOF(g). Show that this is a redox reaction.", [
    "In H₂O: H = +1, O = −2. In F₂: F = 0.",
    "In HF: F = −1. In HOF: H = +1, F = −1 (F is always −1 in compounds), so O = 0.",
    "**O is oxidised** (−2 → 0) and **F is reduced** (0 → −1). So it is a redox reaction. H₂O is the reducing agent and F₂ is the oxidising agent."
  ]);
  add(5, "Calculate the oxidation number of S in H₂SO₅, Cr in Cr₂O₇²⁻ and N in NO₃⁻. Use the structures to explain any wrong result.", [
    "**H₂SO₅:** the usual rules give S = +8. This is impossible, because S has only 6 valence electrons. The structure is HO−S(=O)₂−O−O−H. Two O atoms form a peroxide link and are −1 each: 2(+1) + x + 3(−2) + 2(−1) = 0, so **S = +6**.",
    "**Cr₂O₇²⁻:** 2x − 14 = −2, so **Cr = +6**. Structure: [O₃Cr−O−CrO₃]²⁻. There is no peroxide link, so there is no fallacy.",
    "**NO₃⁻:** x − 6 = −1, so **N = +5**. Structure: N has one double bond to O, one single bond to O⁻ and one coordinate bond to O. There is no fallacy."
  ]);
  add(6, "Write the formula of each compound.  (a) Mercury(II) chloride  (b) Nickel(II) sulphate  (c) Tin(IV) oxide  (d) Thallium(I) sulphate  (e) Iron(III) sulphate  (f) Chromium(III) oxide", [
    "(a) **HgCl₂**",
    "(b) **NiSO₄**",
    "(c) **SnO₂**",
    "(d) **Tl₂SO₄**",
    "(e) **Fe₂(SO₄)₃**",
    "(f) **Cr₂O₃**"
  ]);
  add(7, "List substances in which carbon shows oxidation states from −4 to +4 and nitrogen from −3 to +5.", [
    "**Carbon:** CH₄ (−4), C₂H₆ (−3), CH₃Cl (−2), C₂H₂ (−1), CH₂Cl₂ (0), C₂Cl₂ (+1), CHCl₃ (+2), C₂Cl₆ (+3), CCl₄ (+4).",
    "**Nitrogen:** NH₃ (−3), N₂H₄ (−2), N₂H₂ (−1), N₂ (0), N₂O (+1), NO (+2), N₂O₃ (+3), NO₂ (+4), N₂O₅ (+5)."
  ]);
  add(8, "SO₂ and H₂O₂ can act as oxidising and reducing agents, but O₃ and HNO₃ act only as oxidising agents. Why?", [
    "A species can do both only if its element can move both up and down from its present state.",
    "In SO₂, S is +4: it can rise to +6 or fall to 0 or −2. In H₂O₂, O is −1: it can rise to 0 or fall to −2.",
    "In HNO₃, N is +5, its highest state, so it can only be reduced. In O₃, O is 0 and readily falls to −2, but does not normally rise. So **O₃ and HNO₃ act only as oxidising agents**."
  ]);
  add(9, "Why is it better to write (a) 6CO₂ + 12H₂O → C₆H₁₂O₆ + 6H₂O + 6O₂ and (b) O₃ + H₂O₂ → H₂O + O₂ + O₂? How can the path of these reactions be studied?", [
    "(a) All the O₂ comes from water. Six O₂ need 12 water molecules, and 6 new water molecules are formed. The equation with 12H₂O shows this.",
    "(b) Writing O₂ twice shows that it has two sources: one O₂ comes from O₃ and the other from H₂O₂.",
    "**Technique:** isotopic labelling. Use water or H₂O₂ containing ¹⁸O and find where ¹⁸O appears in the products with a mass spectrometer."
  ]);
  add(10, "AgF₂ is unstable, but if formed it is a very strong oxidising agent. Why?", [
    "In AgF₂, silver is **+2**, an unstable state for silver. Ag²⁺ readily takes one electron to become the stable Ag⁺ (4d¹⁰): Ag²⁺ + e⁻ → Ag⁺. So it oxidises other substances very strongly."
  ]);
  add(11, "Excess reducing agent gives a product of lower oxidation state, and excess oxidising agent gives one of higher oxidation state. Give three examples.", [
    "**1.** 2C + O₂ (limited) → 2CO (C = +2). C + O₂ (excess) → CO₂ (C = +4).",
    "**2.** P₄ + 6Cl₂ → 4PCl₃ (P = +3). P₄ + 10Cl₂ (excess) → 4PCl₅ (P = +5).",
    "**3.** 2Hg (excess) + Cl₂ → Hg₂Cl₂ (Hg = +1). Hg + Cl₂ (excess) → HgCl₂ (Hg = +2)."
  ]);
  add(12, "Explain these observations.  (a) Why is alcoholic KMnO₄ used to make benzoic acid from toluene? Write the balanced equation.  (b) Why does concentrated H₂SO₄ give HCl with a chloride but red Br₂ vapour with a bromide?", [
    "(a) Alcohol helps toluene and KMnO₄ mix, so the reaction is faster. In this nearly neutral medium OH⁻ is produced by the reaction itself, so no acid or alkali has to be added.",
    "**C₆H₅CH₃ + 2MnO₄⁻ → C₆H₅COO⁻ + 2MnO₂ + H₂O + OH⁻**",
    "(b) HCl is a weak reducing agent and cannot reduce H₂SO₄: NaCl + H₂SO₄ → NaHSO₄ + HCl.",
    "HBr is a stronger reducing agent. It reduces H₂SO₄ to SO₂ and is oxidised to Br₂: **2NaBr + 2H₂SO₄ → Na₂SO₄ + Br₂ + SO₂ + 2H₂O**"
  ]);
  add(13, "For each reaction name the substance oxidised, the substance reduced, the oxidising agent and the reducing agent.  (a) 2AgBr + C₆H₆O₂ → 2Ag + 2HBr + C₆H₄O₂  (b) HCHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → 2Ag + HCOO⁻ + 4NH₃ + 2H₂O  (c) HCHO + 2Cu²⁺ + 5OH⁻ → Cu₂O + HCOO⁻ + 3H₂O  (d) N₂H₄ + 2H₂O₂ → N₂ + 4H₂O  (e) Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O", [
    "The substance oxidised is the reducing agent. The substance reduced is the oxidising agent.",
    "(a) Oxidised: C₆H₆O₂ (reducing agent). Reduced: AgBr (oxidising agent).",
    "(b) Oxidised: HCHO (reducing agent). Reduced: [Ag(NH₃)₂]⁺ (oxidising agent).",
    "(c) Oxidised: HCHO (reducing agent). Reduced: Cu²⁺ (oxidising agent).",
    "(d) Oxidised: N₂H₄ (reducing agent). Reduced: H₂O₂ (oxidising agent).",
    "(e) Oxidised: Pb (reducing agent). Reduced: PbO₂ (oxidising agent)."
  ]);
  add(14, "Why does thiosulphate react differently with I₂ and Br₂? (2S₂O₃²⁻ + I₂ → S₄O₆²⁻ + 2I⁻ and S₂O₃²⁻ + 4Br₂ + 5H₂O → 2SO₄²⁻ + 8Br⁻ + 10H⁺)", [
    "(The book prints 2Br₂ → 4Br⁻, which does not balance. The correct equation uses 4Br₂ → 8Br⁻.)",
    "**Br₂ is a stronger oxidising agent than I₂.**",
    "Br₂ raises S from +2 (in S₂O₃²⁻) to **+6** (in SO₄²⁻). The weaker I₂ raises it only to **+2.5** (in S₄O₆²⁻)."
  ]);
  add(15, "Show with reactions that fluorine is the best oxidant among the halogens and HI is the best reductant among the hydrohalic acids.", [
    "**F₂ is the best oxidant:** it displaces all other halogens: F₂ + 2Cl⁻ → 2F⁻ + Cl₂, F₂ + 2Br⁻ → 2F⁻ + Br₂, F₂ + 2I⁻ → 2F⁻ + I₂. Cl₂, Br₂ and I₂ cannot oxidise F⁻.",
    "**HI is the best reductant:** HI and HBr reduce H₂SO₄ to SO₂ (2HI + H₂SO₄ → I₂ + SO₂ + 2H₂O), but HCl and HF do not.",
    "I⁻ also reduces Cu²⁺ to Cu⁺, while Br⁻ does not: 2Cu²⁺ + 4I⁻ → Cu₂I₂ + I₂.",
    "Order of reducing power: **HI > HBr > HCl > HF**."
  ]);
  add(16, "Why does XeO₆⁴⁻ + 2F⁻ + 6H⁺ → XeO₃ + F₂ + 3H₂O occur? What does it show about Na₄XeO₆?", [
    "Xe falls from +8 to +6 (reduced) and F rises from −1 to 0 (oxidised).",
    "The reaction occurs because **XeO₆⁴⁻ is a stronger oxidising agent than F₂**.",
    "So **Na₄XeO₆ is an extremely strong oxidising agent**."
  ]);
  add(17, "H₃PO₂ reduces both Ag⁺ and Cu²⁺. Benzaldehyde reduces [Ag(NH₃)₂]⁺ but shows no change with Cu²⁺ in alkali. What does this show about Ag⁺ and Cu²⁺?", [
    "Both Ag⁺ and Cu²⁺ can oxidise H₃PO₂. Only Ag⁺ can oxidise benzaldehyde.",
    "So **Ag⁺ is a stronger oxidising agent than Cu²⁺**."
  ]);
  add(18, "Balance by the ion–electron method.  (a) MnO₄⁻ + I⁻ → MnO₂ + I₂ (basic)  (b) MnO₄⁻ + SO₂ → Mn²⁺ + HSO₄⁻ (acidic)  (c) H₂O₂ + Fe²⁺ → Fe³⁺ + H₂O (acidic)  (d) Cr₂O₇²⁻ + SO₂ → Cr³⁺ + SO₄²⁻ (acidic)", [
    "**(a)** Oxidation: 2I⁻ → I₂ + 2e⁻ (×3). Reduction: MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂ + 4OH⁻ (×2).",
    "**2MnO₄⁻ + 6I⁻ + 4H₂O → 2MnO₂ + 3I₂ + 8OH⁻**",
    "**(b)** Oxidation: SO₂ + 2H₂O → HSO₄⁻ + 3H⁺ + 2e⁻ (×5). Reduction: MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O (×2).",
    "**2MnO₄⁻ + 5SO₂ + 2H₂O + H⁺ → 2Mn²⁺ + 5HSO₄⁻**",
    "**(c)** Oxidation: Fe²⁺ → Fe³⁺ + e⁻ (×2). Reduction: H₂O₂ + 2H⁺ + 2e⁻ → 2H₂O.",
    "**H₂O₂ + 2Fe²⁺ + 2H⁺ → 2Fe³⁺ + 2H₂O**",
    "**(d)** Oxidation: SO₂ + 2H₂O → SO₄²⁻ + 4H⁺ + 2e⁻ (×3). Reduction: Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O.",
    "**Cr₂O₇²⁻ + 3SO₂ + 2H⁺ → 2Cr³⁺ + 3SO₄²⁻ + H₂O**"
  ]);
  add(19, "Balance in basic medium by both methods and name the oxidising and reducing agents.  (a) P₄ + OH⁻ → PH₃ + H₂PO₂⁻  (b) N₂H₄ + ClO₃⁻ → NO + Cl⁻  (c) Cl₂O₇ + H₂O₂ → ClO₂⁻ + O₂", [
    "**(a)** (The book prints HPO₂⁻; the correct ion is H₂PO₂⁻.)",
    "Half reactions: P₄ + 12H₂O + 12e⁻ → 4PH₃ + 12OH⁻ and P₄ + 8OH⁻ → 4H₂PO₂⁻ + 4e⁻ (×3).",
    "Oxidation number: one P falls 0 → −3 (gains 3e⁻) and three P rise 0 → +1 (lose 3e⁻).",
    "**P₄ + 3OH⁻ + 3H₂O → PH₃ + 3H₂PO₂⁻**. P₄ is both the oxidising and the reducing agent.",
    "**(b)** Half reactions: N₂H₄ + 8OH⁻ → 2NO + 6H₂O + 8e⁻ (×3) and ClO₃⁻ + 3H₂O + 6e⁻ → Cl⁻ + 6OH⁻ (×4).",
    "Oxidation number: 2N rise −2 → +2 (8e⁻); Cl falls +5 → −1 (6e⁻). Ratio 3 : 4.",
    "**3N₂H₄ + 4ClO₃⁻ → 6NO + 4Cl⁻ + 6H₂O**. Oxidising agent: ClO₃⁻. Reducing agent: N₂H₄.",
    "**(c)** Half reactions: Cl₂O₇ + 3H₂O + 8e⁻ → 2ClO₂⁻ + 6OH⁻ and H₂O₂ + 2OH⁻ → O₂ + 2H₂O + 2e⁻ (×4).",
    "Oxidation number: 2Cl fall +7 → +3 (8e⁻); each H₂O₂ loses 2e⁻. Ratio 1 : 4.",
    "**Cl₂O₇ + 4H₂O₂ + 2OH⁻ → 2ClO₂⁻ + 4O₂ + 5H₂O**. Oxidising agent: Cl₂O₇. Reducing agent: H₂O₂."
  ]);
  add(20, "What can you learn from (CN)₂ + 2OH⁻ → CN⁻ + CNO⁻ + H₂O?", [
    "C is +3 in (CN)₂, +2 in CN⁻ and +4 in CNO⁻.",
    "The same element is both reduced and oxidised, so it is a **disproportionation reaction** in basic medium.",
    "Cyanogen behaves like a halogen (a pseudohalogen): compare Cl₂ + 2OH⁻ → Cl⁻ + ClO⁻ + H₂O."
  ]);
  add(21, "Mn³⁺ disproportionates in solution to Mn²⁺, MnO₂ and H⁺. Write the balanced ionic equation.", [
    "**2Mn³⁺ + 2H₂O → Mn²⁺ + MnO₂ + 4H⁺**",
    "Mn goes from +3 to +2 (reduced) and to +4 (oxidised)."
  ]);
  add(22, "From Cs, Ne, I and F choose the element that shows:  (a) only negative oxidation states  (b) only positive oxidation states  (c) both positive and negative states  (d) neither negative nor positive states", [
    "(a) **F**",
    "(b) **Cs**",
    "(c) **I**",
    "(d) **Ne**"
  ]);
  add(23, "Excess chlorine in drinking water is removed with SO₂. Write the balanced redox equation.", [
    "**Cl₂ + SO₂ + 2H₂O → 2Cl⁻ + SO₄²⁻ + 4H⁺**",
    "Cl is reduced (0 → −1) and S is oxidised (+4 → +6)."
  ]);
  add(24, "Using the periodic table, name elements that can disproportionate.  (a) Non-metals  (b) Three metals", [
    "(a) **P, S, Cl** (also Br and I). Each can exist in at least three oxidation states.",
    "(b) **Cu, Au, Mn**. For example 2Cu⁺ → Cu²⁺ + Cu, 3Au⁺ → Au³⁺ + 2Au and 2Mn³⁺ + 2H₂O → Mn²⁺ + MnO₂ + 4H⁺."
  ]);
  add(25, "What is the maximum mass of NO obtained from 10.00 g of NH₃ and 20.00 g of O₂ in the first step of the Ostwald process?", [
    "4NH₃ + 5O₂ → 4NO + 6H₂O",
    "Moles of NH₃ = 10/17 = 0.588. Moles of O₂ = 20/32 = 0.625.",
    "0.588 mol NH₃ needs 0.735 mol O₂. Only 0.625 mol is present, so **O₂ is the limiting reagent**.",
    "Moles of NO = 0.625 × 4/5 = 0.5. Mass = 0.5 × 30 = **15 g**."
  ]);
  add(26, "Using standard electrode potentials, predict whether each reaction is feasible.  (a) Fe³⁺ and I⁻  (b) Ag⁺ and Cu  (c) Fe³⁺ and Cu  (d) Ag and Fe³⁺  (e) Br₂ and Fe²⁺", [
    "E° values (V): Fe³⁺/Fe²⁺ = 0.77, I₂/I⁻ = 0.54, Ag⁺/Ag = 0.80, Cu²⁺/Cu = 0.34, Br₂/Br⁻ = 1.09. A positive E°cell means the reaction is feasible.",
    "(a) 0.77 − 0.54 = +0.23 V: **feasible**",
    "(b) 0.80 − 0.34 = +0.46 V: **feasible**",
    "(c) 0.77 − 0.34 = +0.43 V: **feasible**",
    "(d) 0.77 − 0.80 = −0.03 V: **not feasible**",
    "(e) 1.09 − 0.77 = +0.32 V: **feasible**"
  ]);
  add(27, "Predict the products of electrolysis.  (i) AgNO₃ solution, silver electrodes  (ii) AgNO₃ solution, platinum electrodes  (iii) Dilute H₂SO₄, platinum electrodes  (iv) CuCl₂ solution, platinum electrodes", [
    "(i) Cathode: **Ag** is deposited. Anode: silver dissolves as **Ag⁺**.",
    "(ii) Cathode: **Ag**. Anode: **O₂**. (HNO₃ remains in solution.)",
    "(iii) Cathode: **H₂**. Anode: **O₂**.",
    "(iv) Cathode: **Cu**. Anode: **Cl₂**."
  ]);
  add(28, "Arrange Al, Cu, Fe, Mg and Zn in the order in which they displace each other from their salt solutions.", [
    "**Mg > Al > Zn > Fe > Cu**",
    "Each metal can displace the metals written after it."
  ]);
  add(29, "E° (V): K⁺/K = −2.93, Ag⁺/Ag = 0.80, Hg²⁺/Hg = 0.79, Mg²⁺/Mg = −2.37, Cr³⁺/Cr = −0.74. Arrange the metals in increasing order of reducing power.", [
    "The lower the E°, the stronger the reducing agent.",
    "**Ag < Hg < Cr < Mg < K**"
  ]);
  add(30, "Describe the galvanic cell for Zn + 2Ag⁺ → Zn²⁺ + 2Ag. State the negative electrode, the current carriers and the electrode reactions.", [
    "Cell: **Zn | Zn²⁺ || Ag⁺ | Ag**. A zinc rod in ZnSO₄ solution and a silver rod in AgNO₃ solution are joined by a wire and a salt bridge.",
    "(i) The **zinc electrode is negative**.",
    "(ii) **Electrons** carry the current in the wire (Zn → Ag). **Ions** carry it through the solutions and salt bridge.",
    "(iii) Anode: Zn → Zn²⁺ + 2e⁻. Cathode: 2Ag⁺ + 2e⁻ → 2Ag.",
    "With E°(Zn²⁺/Zn) = −0.76 V, E°cell = 0.80 − (−0.76) = **1.56 V**."
  ]);

  // Unit 1
  D['ch11c1-1'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.1', q: "Work out the molar mass of each compound.  (i) H₂O  (ii) CO₂  (iii) CH₄", blocks: ["Atomic masses (g mol⁻¹): H = 1.008, C = 12.01, O = 16.00.","(i) H₂O = 2 × 1.008 + 16.00 = **18.02 g mol⁻¹**","(ii) CO₂ = 12.01 + 2 × 16.00 = **44.01 g mol⁻¹**","(iii) CH₄ = 12.01 + 4 × 1.008 = **16.04 g mol⁻¹**"].map(x => ({ t: 'p', x })) };
  D['ch11c1-2'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.2', q: "Find the percentage by mass of each element in sodium sulphate, Na₂SO₄.", blocks: ["Molar mass = 2 × 22.99 + 32.06 + 4 × 16.00 = 142.04 g mol⁻¹","Mass % of an element = (mass of the element in 1 mol ÷ molar mass of compound) × 100","Na = (45.98 ÷ 142.04) × 100 = **32.37 %**","S = (32.06 ÷ 142.04) × 100 = **22.57 %**","O = (64.00 ÷ 142.04) × 100 = **45.06 %**"].map(x => ({ t: 'p', x })) };
  D['ch11c1-3'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.3', q: "An oxide of iron contains 69.9 % iron and 30.1 % oxygen by mass. Find its empirical formula.", blocks: ["Take 100 g of the oxide: Fe = 69.9 g, O = 30.1 g.","Moles of Fe = 69.9 ÷ 55.85 = 1.25; moles of O = 30.1 ÷ 16.00 = 1.88","Ratio Fe : O = 1.25 : 1.88 = 1 : 1.5 = 2 : 3","Empirical formula = **Fe₂O₃**"].map(x => ({ t: 'p', x })) };
  D['ch11c1-4'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.4', q: "Find the amount of carbon dioxide formed in each case.  (i) 1 mol of carbon burns in air  (ii) 1 mol of carbon burns in 16 g of dioxygen  (iii) 2 mol of carbon burn in 16 g of dioxygen", blocks: ["C + O₂ → CO₂ (1 mol C needs 32 g O₂ and gives 1 mol = 44 g CO₂)","(i) Air has plenty of oxygen, so CO₂ = **1 mol = 44 g**","(ii) 16 g O₂ = 0.5 mol, so O₂ is the limiting reagent. CO₂ = **0.5 mol = 22 g**","(iii) O₂ is again only 0.5 mol and limiting. CO₂ = **0.5 mol = 22 g** (1.5 mol of carbon is left over)"].map(x => ({ t: 'p', x })) };
  D['ch11c1-5'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.5', q: "What mass of sodium acetate (CH₃COONa, molar mass 82.0245 g mol⁻¹) is needed to prepare 500 mL of a 0.375 M aqueous solution?", blocks: ["Moles = molarity × volume in L = 0.375 × 0.500 = 0.1875 mol","Mass = moles × molar mass = 0.1875 × 82.0245 = **15.38 g**"].map(x => ({ t: 'p', x })) };
  D['ch11c1-6'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.6', q: "A sample of nitric acid is 69 % HNO₃ by mass and has density 1.41 g mL⁻¹. Find its concentration in mol L⁻¹.", blocks: ["Mass of 1 L of the solution = 1000 × 1.41 = 1410 g","Mass of HNO₃ in it = 69 % of 1410 = 972.9 g","Molar mass of HNO₃ = 63.01 g mol⁻¹","Moles = 972.9 ÷ 63.01 = 15.44, so concentration = **15.44 mol L⁻¹**"].map(x => ({ t: 'p', x })) };
  D['ch11c1-7'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.7', q: "What mass of copper can be obtained from 100 g of copper sulphate, CuSO₄?", blocks: ["Molar mass of CuSO₄ = 63.55 + 32.06 + 4 × 16.00 = 159.61 g mol⁻¹","159.61 g of CuSO₄ contains 63.55 g of Cu.","Cu in 100 g = (63.55 ÷ 159.61) × 100 = **39.81 g**"].map(x => ({ t: 'p', x })) };
  D['ch11c1-8'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.8', q: "An oxide of iron contains 69.9 % iron and 30.1 % oxygen by mass. Find its molecular formula.", blocks: ["Moles in 100 g: Fe = 69.9 ÷ 55.85 = 1.25; O = 30.1 ÷ 16.00 = 1.88","Ratio Fe : O = 2 : 3, so the empirical formula is Fe₂O₃ (formula mass 159.7).","The question gives no molar mass. Taking the molar mass of the oxide as 159.7 g mol⁻¹, n = 159.7 ÷ 159.7 = 1.","Molecular formula = **Fe₂O₃**"].map(x => ({ t: 'p', x })) };
  D['ch11c1-9'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.9', q: "Chlorine has two isotopes: ³⁵Cl (abundance 75.77 %, molar mass 34.9689) and ³⁷Cl (abundance 24.23 %, molar mass 36.9659). Find the average atomic mass of chlorine.", blocks: ["Average atomic mass = Σ (fractional abundance × isotopic mass)","= 0.7577 × 34.9689 + 0.2423 × 36.9659","= 26.496 + 8.957 = **35.45 u**"].map(x => ({ t: 'p', x })) };
  D['ch11c1-10'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.10', q: "For 3 mol of ethane (C₂H₆), find the following.  (i) moles of carbon atoms  (ii) moles of hydrogen atoms  (iii) number of ethane molecules", blocks: ["1 mol of C₂H₆ contains 2 mol of C atoms and 6 mol of H atoms.","(i) C atoms = 3 × 2 = **6 mol**","(ii) H atoms = 3 × 6 = **18 mol**","(iii) Molecules = 3 × 6.022 × 10²³ = **1.807 × 10²⁴**"].map(x => ({ t: 'p', x })) };
  D['ch11c1-11'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.11', q: "20 g of sugar (C₁₂H₂₂O₁₁) is dissolved in water and the volume is made up to 2 L. Find the concentration in mol L⁻¹.", blocks: ["Molar mass of C₁₂H₂₂O₁₁ = 342.3 g mol⁻¹","Moles of sugar = 20 ÷ 342.3 = 0.0584 mol","Concentration = 0.0584 mol ÷ 2 L = **0.0292 mol L⁻¹**"].map(x => ({ t: 'p', x })) };
  D['ch11c1-12'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.12', q: "Methanol has density 0.793 kg L⁻¹. What volume of it is needed to make 2.5 L of a 0.25 M solution?", blocks: ["Moles of methanol needed = 0.25 × 2.5 = 0.625 mol","Molar mass of CH₃OH = 32.04 g mol⁻¹, so mass = 0.625 × 32.04 = 20.03 g","Density = 0.793 kg L⁻¹ = 0.793 g mL⁻¹","Volume = mass ÷ density = 20.03 ÷ 0.793 = **25.25 mL**"].map(x => ({ t: 'p', x })) };
  D['ch11c1-13'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.13', q: "Pressure is force per unit area and 1 Pa = 1 N m⁻². The mass of air above 1 cm² at sea level is 1034 g. Find this pressure in pascal.", blocks: ["Mass per unit area = 1034 g cm⁻² = 1.034 kg ÷ 10⁻⁴ m² = 1.034 × 10⁴ kg m⁻²","Force per unit area = mass per unit area × g, with g = 9.8 m s⁻²","Pressure = 1.034 × 10⁴ × 9.8 = **1.013 × 10⁵ Pa**"].map(x => ({ t: 'p', x })) };
  D['ch11c1-14'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.14', q: "Name the SI unit of mass and state how it is defined.", blocks: ["The SI unit of mass is the **kilogram (kg)**.","It is defined by fixing the numerical value of the Planck constant h at 6.62607015 × 10⁻³⁴ when expressed in J s (that is, kg m² s⁻¹). The metre and the second are defined using the speed of light c and the caesium frequency."].map(x => ({ t: 'p', x })) };
  D['ch11c1-15'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.15', q: "Match each prefix with its multiple.  Prefixes: (i) micro (ii) deca (iii) mega (iv) giga (v) femto  Multiples: 10⁶, 10⁹, 10⁻⁶, 10⁻¹⁵, 10", blocks: ["(i) micro = **10⁻⁶**","(ii) deca = **10**","(iii) mega = **10⁶**","(iv) giga = **10⁹**","(v) femto = **10⁻¹⁵**"].map(x => ({ t: 'p', x })) };
  D['ch11c1-16'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.16', q: "What are significant figures?", blocks: ["**Significant figures** are the meaningful digits of a measured or calculated value: all the digits known with certainty plus one last digit that is uncertain (estimated).","Example: in 11.2 mL the digits 1 and 1 are certain and 2 is uncertain, so there are three significant figures."].map(x => ({ t: 'p', x })) };
  D['ch11c1-17'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.17', q: "Drinking water is contaminated with chloroform (CHCl₃) at a level of 15 ppm by mass.  (i) Express this as per cent by mass.  (ii) Find the molality of chloroform in the water.", blocks: ["(i) 15 ppm means 15 g of CHCl₃ in 10⁶ g of sample.","Mass % = (15 ÷ 10⁶) × 100 = **1.5 × 10⁻³ %**","(ii) Molar mass of CHCl₃ = 119.37 g mol⁻¹, so moles = 15 ÷ 119.37 = 0.1257 mol","Mass of water ≈ 10⁶ g = 1000 kg","Molality = 0.1257 ÷ 1000 = **1.26 × 10⁻⁴ m**","Note: the book answer prints \"g\" for part (i); it should be per cent. Its 1.25 × 10⁻⁴ m comes from using molar mass 119.5."].map(x => ({ t: 'p', x })) };
  D['ch11c1-18'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.18', q: "Write each number in scientific notation.  (i) 0.0048  (ii) 234,000  (iii) 8008  (iv) 500.0  (v) 6.0012", blocks: ["(i) **4.8 × 10⁻³**","(ii) **2.34 × 10⁵**","(iii) **8.008 × 10³**","(iv) **5.000 × 10²**","(v) **6.0012 × 10⁰**"].map(x => ({ t: 'p', x })) };
  D['ch11c1-19'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.19', q: "State the number of significant figures in each.  (i) 0.0025  (ii) 208  (iii) 5005  (iv) 126,000  (v) 500.0  (vi) 2.0034", blocks: ["(i) **2** (leading zeros do not count)","(ii) **3** (a zero between non-zero digits counts)","(iii) **4**","(iv) **3** (end zeros without a decimal point are not counted)","(v) **4** (end zeros with a decimal point count)","(vi) **5**"].map(x => ({ t: 'p', x })) };
  D['ch11c1-20'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.20', q: "Round off each number to three significant figures.  (i) 34.216  (ii) 10.4107  (iii) 0.04597  (iv) 2808", blocks: ["(i) **34.2**","(ii) **10.4**","(iii) **0.0460**","(iv) **2.81 × 10³** (2810)"].map(x => ({ t: 'p', x })) };
  D['ch11c1-21'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.21', q: "Dinitrogen and dioxygen form different compounds. The masses that combine are: (i) 14 g N₂ with 16 g O₂, (ii) 14 g with 32 g, (iii) 28 g with 32 g, (iv) 28 g with 80 g.  (a) Which law of chemical combination do the data obey? State it.  (b) Fill in: (i) 1 km = ___ mm = ___ pm  (ii) 1 mg = ___ kg = ___ ng  (iii) 1 mL = ___ L = ___ dm³", blocks: ["(a) For a fixed 28 g of N₂ the masses of O₂ are 32, 64, 32 and 80 g, which are in the simple ratio **2 : 4 : 2 : 5**.","This is the **law of multiple proportions**: when two elements form more than one compound, the masses of one element that combine with a fixed mass of the other are in a ratio of small whole numbers.","(b) (i) 1 km = **10⁶ mm = 10¹⁵ pm**","(ii) 1 mg = **10⁻⁶ kg = 10⁶ ng**","(iii) 1 mL = **10⁻³ L = 10⁻³ dm³**"].map(x => ({ t: 'p', x })) };
  D['ch11c1-22'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.22', q: "Light travels at 3.0 × 10⁸ m s⁻¹. How far does it travel in 2.00 ns?", blocks: ["2.00 ns = 2.00 × 10⁻⁹ s","Distance = speed × time = 3.0 × 10⁸ × 2.00 × 10⁻⁹ = **0.60 m**","The book prints 0.600 m; since 3.0 has two significant figures, 0.60 m is the proper form."].map(x => ({ t: 'p', x })) };
  D['ch11c1-23'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.23', q: "For the reaction A + B₂ → AB₂, find the limiting reagent, if any, in each mixture.  (i) 300 atoms of A + 200 molecules of B₂  (ii) 2 mol A + 3 mol B₂  (iii) 100 atoms of A + 100 molecules of B₂  (iv) 5 mol A + 2.5 mol B₂  (v) 2.5 mol A + 5 mol B₂", blocks: ["A and B₂ react in the ratio 1 : 1. The one present in the smaller amount is limiting. (The book writes \"B\" in the mixtures; it means B₂.)","(i) 200 B₂ use only 200 A, so **B₂ is limiting**.","(ii) 2 mol A use only 2 mol B₂, so **A is limiting**.","(iii) Both are used up completely: **no limiting reagent**.","(iv) 2.5 mol B₂ use only 2.5 mol A, so **B₂ is limiting**.","(v) 2.5 mol A use only 2.5 mol B₂, so **A is limiting**."].map(x => ({ t: 'p', x })) };
  D['ch11c1-24'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.24', q: "Dinitrogen and dihydrogen form ammonia. 2.00 × 10³ g of N₂ reacts with 1.00 × 10³ g of H₂.  (i) Find the mass of ammonia formed.  (ii) Does any reactant remain unreacted?  (iii) If so, which one and how much?", blocks: ["Balanced equation: N₂(g) + 3H₂(g) → 2NH₃(g). (The book prints H₂ without the coefficient 3.)","Moles of N₂ = 2000 ÷ 28.0 = 71.43 mol; moles of H₂ = 1000 ÷ 2.0 = 500 mol","71.43 mol N₂ needs 214.3 mol H₂, so N₂ is the limiting reagent.","(i) NH₃ = 2 × 71.43 = 142.86 mol; mass = 142.86 × 17.0 = **2.43 × 10³ g**","(ii) **Yes**, some dihydrogen remains.","(iii) H₂ left = (500 − 214.3) × 2.0 = **5.71 × 10² g** (the book gives 5.72 × 10² g, a rounding difference)."].map(x => ({ t: 'p', x })) };
  D['ch11c1-25'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.25', q: "What is the difference between 0.50 mol Na₂CO₃ and 0.50 M Na₂CO₃?", blocks: ["Molar mass of Na₂CO₃ = 106 g mol⁻¹","**0.50 mol Na₂CO₃** is an amount of substance: 0.50 × 106 = 53 g of Na₂CO₃.","**0.50 M Na₂CO₃** is a concentration: 0.50 mol (53 g) of Na₂CO₃ in 1 L of solution."].map(x => ({ t: 'p', x })) };
  D['ch11c1-26'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.26', q: "10 volumes of dihydrogen gas react with 5 volumes of dioxygen gas. How many volumes of water vapour are formed?", blocks: ["2H₂(g) + O₂(g) → 2H₂O(g)","By Gay Lussac’s law the volumes are in the ratio 2 : 1 : 2.","10 volumes of H₂ react exactly with 5 volumes of O₂ to give **10 volumes** of water vapour."].map(x => ({ t: 'p', x })) };
  D['ch11c1-27'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.27', q: "Convert each quantity into SI base units.  (i) 28.7 pm  (ii) 15.15 pm  (iii) 25365 mg", blocks: ["1 pm = 10⁻¹² m and 1 mg = 10⁻⁶ kg","(i) 28.7 × 10⁻¹² m = **2.87 × 10⁻¹¹ m**","(ii) 15.15 × 10⁻¹² m = **1.515 × 10⁻¹¹ m**","(iii) 25365 × 10⁻⁶ kg = **2.5365 × 10⁻² kg**"].map(x => ({ t: 'p', x })) };
  D['ch11c1-28'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.28', q: "Which of these samples has the largest number of atoms?  (i) 1 g Au(s)  (ii) 1 g Na(s)  (iii) 1 g Li(s)  (iv) 1 g Cl₂(g)", blocks: ["Number of atoms = (mass ÷ molar mass) × atoms per unit × 6.022 × 10²³","(i) Au: 6.022 × 10²³ ÷ 197 = 3.06 × 10²¹","(ii) Na: 6.022 × 10²³ ÷ 23.0 = 2.62 × 10²²","(iii) Li: 6.022 × 10²³ ÷ 6.94 = 8.68 × 10²²","(iv) Cl₂: (6.022 × 10²³ ÷ 71.0) × 2 = 1.70 × 10²²","**1 g of Li** has the largest number of atoms."].map(x => ({ t: 'p', x })) };
  D['ch11c1-29'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.29', q: "The mole fraction of ethanol in an aqueous solution is 0.040. Find its molarity (take the density of water as 1 g mL⁻¹).", blocks: ["Mole fraction: n(ethanol) ÷ [n(ethanol) + n(water)] = 0.040","1 L of water = 1000 g = 1000 ÷ 18.02 = 55.5 mol","n ÷ (n + 55.5) = 0.040, so n = 0.040 × 55.5 ÷ 0.960 = 2.31 mol","The solution is dilute, so its volume is taken as about 1 L (the volume of ethanol is neglected).","Molarity ≈ **2.31 M**"].map(x => ({ t: 'p', x })) };
  D['ch11c1-30'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.30', q: "What is the mass in grams of one ¹²C atom?", blocks: ["6.022 × 10²³ atoms of ¹²C have a mass of 12 g.","Mass of one atom = 12 ÷ (6.022 × 10²³) = **1.9927 × 10⁻²³ g**"].map(x => ({ t: 'p', x })) };
  D['ch11c1-31'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.31', q: "How many significant figures should each answer have?  (i) (0.02856 × 298.15 × 0.112) ÷ 0.5785  (ii) 5 × 5.364  (iii) 0.0125 + 0.7864 + 0.0215", blocks: ["(i) In × and ÷ the answer takes the least number of significant figures. 0.112 has three, so **3**.","(ii) 5 is taken as an exact number; 5.364 has four, so **4**.","(iii) In addition the answer keeps the least number of decimal places (four). Sum = 0.8204, so **4**."].map(x => ({ t: 'p', x })) };
  D['ch11c1-32'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.32', q: "Argon has these isotopes: ³⁶Ar (35.96755 g mol⁻¹, 0.337 %), ³⁸Ar (37.96272 g mol⁻¹, 0.063 %) and ⁴⁰Ar (39.9624 g mol⁻¹, 99.600 %). Find the molar mass of natural argon.", blocks: ["Molar mass = Σ (fractional abundance × isotopic molar mass)","= 0.00337 × 35.96755 + 0.00063 × 37.96272 + 0.99600 × 39.9624","= 0.121 + 0.024 + 39.803 = **39.948 g mol⁻¹**"].map(x => ({ t: 'p', x })) };
  D['ch11c1-33'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.33', q: "Find the number of atoms in each.  (i) 52 mol of Ar  (ii) 52 u of He  (iii) 52 g of He", blocks: ["(i) 52 × 6.022 × 10²³ = **3.131 × 10²⁵ atoms**","(ii) One He atom has mass 4 u, so number = 52 ÷ 4 = **13 atoms**","(iii) Moles of He = 52 ÷ 4 = 13; atoms = 13 × 6.022 × 10²³ = **7.829 × 10²⁴ atoms**"].map(x => ({ t: 'p', x })) };
  D['ch11c1-34'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.34', q: "A welding gas contains only carbon and hydrogen. Burning a small sample gives 3.38 g of CO₂ and 0.690 g of water only. 10.0 L of the gas at STP weighs 11.6 g.  (i) Find the empirical formula.  (ii) Find the molar mass.  (iii) Find the molecular formula.", blocks: ["Mass of C = (12 ÷ 44) × 3.38 = 0.922 g; mass of H = (2 ÷ 18) × 0.690 = 0.0767 g","Moles: C = 0.922 ÷ 12 = 0.0768; H = 0.0767 ÷ 1 = 0.0767","(i) Ratio C : H = 1 : 1, so the empirical formula is **CH**.","(ii) Molar volume at STP is taken as 22.4 L. Molar mass = 11.6 × 22.4 ÷ 10.0 = **26.0 g mol⁻¹**","(iii) n = 26 ÷ 13 = 2, so the molecular formula is **C₂H₂**."].map(x => ({ t: 'p', x })) };
  D['ch11c1-35'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.35', q: "CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + CO₂(g) + H₂O(l). What mass of CaCO₃ reacts completely with 25 mL of 0.75 M HCl?", blocks: ["Moles of HCl = 0.75 × 0.025 = 0.01875 mol","1 mol of CaCO₃ needs 2 mol of HCl, so moles of CaCO₃ = 0.01875 ÷ 2 = 0.009375 mol","Mass = 0.009375 × 100 = **0.94 g**"].map(x => ({ t: 'p', x })) };
  D['ch11c1-36'] = { lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Unit 1 Exercises', no: '1.36', q: "Chlorine is made by the reaction 4HCl(aq) + MnO₂(s) → 2H₂O(l) + MnCl₂(aq) + Cl₂(g). What mass of HCl reacts with 5.0 g of MnO₂?", blocks: ["Molar mass of MnO₂ = 54.94 + 2 × 16.00 = 86.94 g mol⁻¹","Moles of MnO₂ = 5.0 ÷ 86.94 = 0.0575 mol","Moles of HCl = 4 × 0.0575 = 0.230 mol","Mass of HCl = 0.230 × 36.46 = **8.39 g** (about 8.4 g; the book gives 8.40 g with HCl = 36.5)."].map(x => ({ t: 'p', x })) };
})(window);
