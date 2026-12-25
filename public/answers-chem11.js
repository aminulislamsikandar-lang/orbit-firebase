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
})(window);
