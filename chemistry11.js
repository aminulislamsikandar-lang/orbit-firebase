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
