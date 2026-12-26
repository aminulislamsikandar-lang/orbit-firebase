// Class 11 Chemistry (NCERT, English medium). Question ids start with ch11c<unit>- so they never clash with other courses.
// Exercise questions are written in our own words; numbers match the NCERT book. Ready answers: public/answers-chem11.js.
const Q = (id, no, label, text, extra = {}) => ({ id, no, label, text, ...extra });
const sec = (title, video, qs) => ({ title, questions: qs.map(q => ({ video, ...q })) });

module.exports = {
  id: 'c11-chemistry',
  subject: 'Chemistry',
  class: 11,
  chapters: [
    {
      no: 1, title: "Some Basic Concepts of Chemistry", kind: 'Unit 1',
      context: "Matter: elements, compounds, mixtures. SI units; scientific notation; significant figures; dimensional analysis. Laws: conservation of mass, definite proportions, multiple proportions, Gay Lussac gaseous volumes, Avogadro. Dalton atomic theory. 1 u = 1/12 mass of a ¹²C atom. Average atomic mass = Σ(abundance × isotopic mass). 1 mol = 6.022×10²³ particles; moles = mass/molar mass; gas at STP about 22.4 L/mol (old STP). Mass % = mass of element ×100 / molar mass. Molecular formula = n × empirical formula, n = molar mass/empirical mass. Stoichiometry uses a balanced equation; the limiting reagent is used up first. Mass % of solute = mass solute ×100/mass solution. Mole fraction xA = nA/(nA+nB). Molarity M = mol solute/L solution (changes with temperature). Molality m = mol solute/kg solvent. M1V1 = M2V2.",
      sections: [
        sec('Exercises', "mole concept class 11 chemistry", [
          Q('ch11c1-1', 1, '1.1', "Work out the molar mass of each compound.", { parts: ["(i) H₂O","(ii) CO₂","(iii) CH₄"] }),
          Q('ch11c1-2', 2, '1.2', "Find the percentage by mass of each element in sodium sulphate, Na₂SO₄."),
          Q('ch11c1-3', 3, '1.3', "An oxide of iron contains 69.9 % iron and 30.1 % oxygen by mass. Find its empirical formula."),
          Q('ch11c1-4', 4, '1.4', "Find the amount of carbon dioxide formed in each case.", { parts: ["(i) 1 mol of carbon burns in air","(ii) 1 mol of carbon burns in 16 g of dioxygen","(iii) 2 mol of carbon burn in 16 g of dioxygen"] }),
          Q('ch11c1-5', 5, '1.5', "What mass of sodium acetate (CH₃COONa, molar mass 82.0245 g mol⁻¹) is needed to prepare 500 mL of a 0.375 M aqueous solution?"),
          Q('ch11c1-6', 6, '1.6', "A sample of nitric acid is 69 % HNO₃ by mass and has density 1.41 g mL⁻¹. Find its concentration in mol L⁻¹."),
          Q('ch11c1-7', 7, '1.7', "What mass of copper can be obtained from 100 g of copper sulphate, CuSO₄?"),
          Q('ch11c1-8', 8, '1.8', "An oxide of iron contains 69.9 % iron and 30.1 % oxygen by mass. Find its molecular formula."),
          Q('ch11c1-9', 9, '1.9', "Chlorine has two isotopes: ³⁵Cl (abundance 75.77 %, molar mass 34.9689) and ³⁷Cl (abundance 24.23 %, molar mass 36.9659). Find the average atomic mass of chlorine."),
          Q('ch11c1-10', 10, '1.10', "For 3 mol of ethane (C₂H₆), find the following.", { parts: ["(i) moles of carbon atoms","(ii) moles of hydrogen atoms","(iii) number of ethane molecules"] }),
          Q('ch11c1-11', 11, '1.11', "20 g of sugar (C₁₂H₂₂O₁₁) is dissolved in water and the volume is made up to 2 L. Find the concentration in mol L⁻¹."),
          Q('ch11c1-12', 12, '1.12', "Methanol has density 0.793 kg L⁻¹. What volume of it is needed to make 2.5 L of a 0.25 M solution?"),
          Q('ch11c1-13', 13, '1.13', "Pressure is force per unit area and 1 Pa = 1 N m⁻². The mass of air above 1 cm² at sea level is 1034 g. Find this pressure in pascal."),
          Q('ch11c1-14', 14, '1.14', "Name the SI unit of mass and state how it is defined."),
          Q('ch11c1-15', 15, '1.15', "Match each prefix with its multiple.", { parts: ["Prefixes: (i) micro (ii) deca (iii) mega (iv) giga (v) femto","Multiples: 10⁶, 10⁹, 10⁻⁶, 10⁻¹⁵, 10"] }),
          Q('ch11c1-16', 16, '1.16', "What are significant figures?"),
          Q('ch11c1-17', 17, '1.17', "Drinking water is contaminated with chloroform (CHCl₃) at a level of 15 ppm by mass.", { parts: ["(i) Express this as per cent by mass.","(ii) Find the molality of chloroform in the water."] }),
          Q('ch11c1-18', 18, '1.18', "Write each number in scientific notation.", { parts: ["(i) 0.0048","(ii) 234,000","(iii) 8008","(iv) 500.0","(v) 6.0012"] }),
          Q('ch11c1-19', 19, '1.19', "State the number of significant figures in each.", { parts: ["(i) 0.0025","(ii) 208","(iii) 5005","(iv) 126,000","(v) 500.0","(vi) 2.0034"] }),
          Q('ch11c1-20', 20, '1.20', "Round off each number to three significant figures.", { parts: ["(i) 34.216","(ii) 10.4107","(iii) 0.04597","(iv) 2808"] }),
          Q('ch11c1-21', 21, '1.21', "Dinitrogen and dioxygen form different compounds. The masses that combine are: (i) 14 g N₂ with 16 g O₂, (ii) 14 g with 32 g, (iii) 28 g with 32 g, (iv) 28 g with 80 g.", { parts: ["(a) Which law of chemical combination do the data obey? State it.","(b) Fill in: (i) 1 km = ___ mm = ___ pm  (ii) 1 mg = ___ kg = ___ ng  (iii) 1 mL = ___ L = ___ dm³"] }),
          Q('ch11c1-22', 22, '1.22', "Light travels at 3.0 × 10⁸ m s⁻¹. How far does it travel in 2.00 ns?"),
          Q('ch11c1-23', 23, '1.23', "For the reaction A + B₂ → AB₂, find the limiting reagent, if any, in each mixture.", { parts: ["(i) 300 atoms of A + 200 molecules of B₂","(ii) 2 mol A + 3 mol B₂","(iii) 100 atoms of A + 100 molecules of B₂","(iv) 5 mol A + 2.5 mol B₂","(v) 2.5 mol A + 5 mol B₂"] }),
          Q('ch11c1-24', 24, '1.24', "Dinitrogen and dihydrogen form ammonia. 2.00 × 10³ g of N₂ reacts with 1.00 × 10³ g of H₂.", { parts: ["(i) Find the mass of ammonia formed.","(ii) Does any reactant remain unreacted?","(iii) If so, which one and how much?"] }),
          Q('ch11c1-25', 25, '1.25', "What is the difference between 0.50 mol Na₂CO₃ and 0.50 M Na₂CO₃?"),
          Q('ch11c1-26', 26, '1.26', "10 volumes of dihydrogen gas react with 5 volumes of dioxygen gas. How many volumes of water vapour are formed?"),
          Q('ch11c1-27', 27, '1.27', "Convert each quantity into SI base units.", { parts: ["(i) 28.7 pm","(ii) 15.15 pm","(iii) 25365 mg"] }),
          Q('ch11c1-28', 28, '1.28', "Which of these samples has the largest number of atoms?", { parts: ["(i) 1 g Au(s)","(ii) 1 g Na(s)","(iii) 1 g Li(s)","(iv) 1 g Cl₂(g)"] }),
          Q('ch11c1-29', 29, '1.29', "The mole fraction of ethanol in an aqueous solution is 0.040. Find its molarity (take the density of water as 1 g mL⁻¹)."),
          Q('ch11c1-30', 30, '1.30', "What is the mass in grams of one ¹²C atom?"),
          Q('ch11c1-31', 31, '1.31', "How many significant figures should each answer have?", { parts: ["(i) (0.02856 × 298.15 × 0.112) ÷ 0.5785","(ii) 5 × 5.364","(iii) 0.0125 + 0.7864 + 0.0215"] }),
          Q('ch11c1-32', 32, '1.32', "Argon has these isotopes: ³⁶Ar (35.96755 g mol⁻¹, 0.337 %), ³⁸Ar (37.96272 g mol⁻¹, 0.063 %) and ⁴⁰Ar (39.9624 g mol⁻¹, 99.600 %). Find the molar mass of natural argon."),
          Q('ch11c1-33', 33, '1.33', "Find the number of atoms in each.", { parts: ["(i) 52 mol of Ar","(ii) 52 u of He","(iii) 52 g of He"] }),
          Q('ch11c1-34', 34, '1.34', "A welding gas contains only carbon and hydrogen. Burning a small sample gives 3.38 g of CO₂ and 0.690 g of water only. 10.0 L of the gas at STP weighs 11.6 g.", { parts: ["(i) Find the empirical formula.","(ii) Find the molar mass.","(iii) Find the molecular formula."] }),
          Q('ch11c1-35', 35, '1.35', "CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + CO₂(g) + H₂O(l). What mass of CaCO₃ reacts completely with 25 mL of 0.75 M HCl?"),
          Q('ch11c1-36', 36, '1.36', "Chlorine is made by the reaction 4HCl(aq) + MnO₂(s) → 2H₂O(l) + MnCl₂(aq) + Cl₂(g). What mass of HCl reacts with 5.0 g of MnO₂?")
        ])
      ]
    },
    {
      no: 7, title: 'Redox Reactions', kind: 'Unit 7',
      context: "Class 11 Chemistry (NCERT) Unit 7, Redox Reactions. Oxidation = loss of electrons / rise in oxidation number; reduction = gain of electrons / fall in oxidation number. The oxidising agent is reduced, the reducing agent is oxidised. Types: combination, decomposition, displacement (metal and non-metal), disproportionation. Balancing: oxidation number method and half reaction (ion-electron) method. Also redox titrations, redox couples, electrode potential and galvanic cells. Standard potentials (V): K+/K -2.93, Mg2+/Mg -2.37, Zn2+/Zn -0.76, Cr3+/Cr -0.74, Cu2+/Cu 0.34, I2/I- 0.54, Fe3+/Fe2+ 0.77, Ag+/Ag 0.80, Br2/Br- 1.09.",
      sections: [
        sec('Exercises', 'redox reactions class 11 chemistry', [
          Q('ch11c7-1', 1, '7.1', "Find the oxidation number of the element named in each species.", { parts: ["(a) P in NaH₂PO₄","(b) S in NaHSO₄","(c) P in H₄P₂O₇","(d) Mn in K₂MnO₄","(e) O in CaO₂","(f) B in NaBH₄","(g) S in H₂S₂O₇","(h) S in KAl(SO₄)₂·12H₂O"] }),
          Q('ch11c7-2', 2, '7.2', "Find the oxidation number of the element named, and explain any unusual value.", { parts: ["(a) I in KI₃","(b) S in H₂S₄O₆","(c) Fe in Fe₃O₄","(d) C in CH₃CH₂OH","(e) C in CH₃COOH"] }),
          Q('ch11c7-3', 3, '7.3', "Show that each reaction is a redox reaction.", { parts: ["(a) CuO + H₂ → Cu + H₂O","(b) Fe₂O₃ + 3CO → 2Fe + 3CO₂","(c) 4BCl₃ + 3LiAlH₄ → 2B₂H₆ + 3LiCl + 3AlCl₃","(d) 2K + F₂ → 2K⁺F⁻","(e) 4NH₃ + 5O₂ → 4NO + 6H₂O"] }),
          Q('ch11c7-4', 4, '7.4', "Fluorine reacts with ice: H₂O(s) + F₂(g) → HF(g) + HOF(g). Show that this is a redox reaction."),
          Q('ch11c7-5', 5, '7.5', "Calculate the oxidation number of S in H₂SO₅, Cr in Cr₂O₇²⁻ and N in NO₃⁻. Use the structures to explain any wrong result."),
          Q('ch11c7-6', 6, '7.6', "Write the formula of each compound.", { parts: ["(a) Mercury(II) chloride","(b) Nickel(II) sulphate","(c) Tin(IV) oxide","(d) Thallium(I) sulphate","(e) Iron(III) sulphate","(f) Chromium(III) oxide"] }),
          Q('ch11c7-7', 7, '7.7', "List substances in which carbon shows oxidation states from −4 to +4 and nitrogen from −3 to +5."),
          Q('ch11c7-8', 8, '7.8', "SO₂ and H₂O₂ can act as oxidising and reducing agents, but O₃ and HNO₃ act only as oxidising agents. Why?"),
          Q('ch11c7-9', 9, '7.9', "Why is it better to write (a) 6CO₂ + 12H₂O → C₆H₁₂O₆ + 6H₂O + 6O₂ and (b) O₃ + H₂O₂ → H₂O + O₂ + O₂? How can the path of these reactions be studied?"),
          Q('ch11c7-10', 10, '7.10', "AgF₂ is unstable, but if formed it is a very strong oxidising agent. Why?"),
          Q('ch11c7-11', 11, '7.11', "Excess reducing agent gives a product of lower oxidation state, and excess oxidising agent gives one of higher oxidation state. Give three examples."),
          Q('ch11c7-12', 12, '7.12', "Explain these observations.", { parts: ["(a) Why is alcoholic KMnO₄ used to make benzoic acid from toluene? Write the balanced equation.","(b) Why does concentrated H₂SO₄ give HCl with a chloride but red Br₂ vapour with a bromide?"] }),
          Q('ch11c7-13', 13, '7.13', "For each reaction name the substance oxidised, the substance reduced, the oxidising agent and the reducing agent.", { parts: ["(a) 2AgBr + C₆H₆O₂ → 2Ag + 2HBr + C₆H₄O₂","(b) HCHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → 2Ag + HCOO⁻ + 4NH₃ + 2H₂O","(c) HCHO + 2Cu²⁺ + 5OH⁻ → Cu₂O + HCOO⁻ + 3H₂O","(d) N₂H₄ + 2H₂O₂ → N₂ + 4H₂O","(e) Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O"] }),
          Q('ch11c7-14', 14, '7.14', "Why does thiosulphate react differently with I₂ and Br₂? (2S₂O₃²⁻ + I₂ → S₄O₆²⁻ + 2I⁻ and S₂O₃²⁻ + 4Br₂ + 5H₂O → 2SO₄²⁻ + 8Br⁻ + 10H⁺)"),
          Q('ch11c7-15', 15, '7.15', "Show with reactions that fluorine is the best oxidant among the halogens and HI is the best reductant among the hydrohalic acids."),
          Q('ch11c7-16', 16, '7.16', "Why does XeO₆⁴⁻ + 2F⁻ + 6H⁺ → XeO₃ + F₂ + 3H₂O occur? What does it show about Na₄XeO₆?"),
          Q('ch11c7-17', 17, '7.17', "H₃PO₂ reduces both Ag⁺ and Cu²⁺. Benzaldehyde reduces [Ag(NH₃)₂]⁺ but shows no change with Cu²⁺ in alkali. What does this show about Ag⁺ and Cu²⁺?"),
          Q('ch11c7-18', 18, '7.18', "Balance by the ion–electron method.", { parts: ["(a) MnO₄⁻ + I⁻ → MnO₂ + I₂ (basic)","(b) MnO₄⁻ + SO₂ → Mn²⁺ + HSO₄⁻ (acidic)","(c) H₂O₂ + Fe²⁺ → Fe³⁺ + H₂O (acidic)","(d) Cr₂O₇²⁻ + SO₂ → Cr³⁺ + SO₄²⁻ (acidic)"] }),
          Q('ch11c7-19', 19, '7.19', "Balance in basic medium by both methods and name the oxidising and reducing agents.", { parts: ["(a) P₄ + OH⁻ → PH₃ + H₂PO₂⁻","(b) N₂H₄ + ClO₃⁻ → NO + Cl⁻","(c) Cl₂O₇ + H₂O₂ → ClO₂⁻ + O₂"] }),
          Q('ch11c7-20', 20, '7.20', "What can you learn from (CN)₂ + 2OH⁻ → CN⁻ + CNO⁻ + H₂O?"),
          Q('ch11c7-21', 21, '7.21', "Mn³⁺ disproportionates in solution to Mn²⁺, MnO₂ and H⁺. Write the balanced ionic equation."),
          Q('ch11c7-22', 22, '7.22', "From Cs, Ne, I and F choose the element that shows:", { parts: ["(a) only negative oxidation states","(b) only positive oxidation states","(c) both positive and negative states","(d) neither negative nor positive states"] }),
          Q('ch11c7-23', 23, '7.23', "Excess chlorine in drinking water is removed with SO₂. Write the balanced redox equation."),
          Q('ch11c7-24', 24, '7.24', "Using the periodic table, name elements that can disproportionate.", { parts: ["(a) Non-metals","(b) Three metals"] }),
          Q('ch11c7-25', 25, '7.25', "What is the maximum mass of NO obtained from 10.00 g of NH₃ and 20.00 g of O₂ in the first step of the Ostwald process?"),
          Q('ch11c7-26', 26, '7.26', "Using standard electrode potentials, predict whether each reaction is feasible.", { parts: ["(a) Fe³⁺ and I⁻","(b) Ag⁺ and Cu","(c) Fe³⁺ and Cu","(d) Ag and Fe³⁺","(e) Br₂ and Fe²⁺"] }),
          Q('ch11c7-27', 27, '7.27', "Predict the products of electrolysis.", { parts: ["(i) AgNO₃ solution, silver electrodes","(ii) AgNO₃ solution, platinum electrodes","(iii) Dilute H₂SO₄, platinum electrodes","(iv) CuCl₂ solution, platinum electrodes"] }),
          Q('ch11c7-28', 28, '7.28', "Arrange Al, Cu, Fe, Mg and Zn in the order in which they displace each other from their salt solutions."),
          Q('ch11c7-29', 29, '7.29', "E° (V): K⁺/K = −2.93, Ag⁺/Ag = 0.80, Hg²⁺/Hg = 0.79, Mg²⁺/Mg = −2.37, Cr³⁺/Cr = −0.74. Arrange the metals in increasing order of reducing power."),
          Q('ch11c7-30', 30, '7.30', "Describe the galvanic cell for Zn + 2Ag⁺ → Zn²⁺ + 2Ag. State the negative electrode, the current carriers and the electrode reactions.")
        ])
      ]
    },
    { no: 8, title: 'Organic Chemistry: Some Basic Principles and Techniques', kind: 'Unit 8', locked: true },
    { no: 9, title: 'Hydrocarbons', kind: 'Unit 9', locked: true }
  ]
};
