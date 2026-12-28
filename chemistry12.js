// Class 12 Chemistry (NCERT, English medium). Question ids start with ch12c<unit>- (Intext: ch12c<unit>-i<n>) so they never clash with other courses.
// Questions are written in our own words; numbers match the NCERT book. Ready answers: public/answers-chem12-c<unit>.js.
const Q = (id, no, label, text, extra = {}) => ({ id, no, label, text, ...extra });
const sec = (title, video, qs) => ({ title, questions: qs.map(q => ({ video, ...q })) });

module.exports = {
  id: 'c12-chemistry',
  subject: 'Chemistry',
  class: 12,
  chapters: [
    {
      no: 1, title: "Solutions", kind: 'Unit 1',
      context: "Class 12 Chemistry (NCERT) Unit 1, Solutions. Concentration: mass %, volume %, ppm, mole fraction, molarity M, molality m. Solubility; Henry's law p = KH x. Raoult's law p = p1° x1 + p2° x2; ideal and non-ideal solutions, azeotropes. Colligative properties: (p°-p)/p° = x2; ΔTb = Kb m; ΔTf = Kf m; π = CRT. Reverse osmosis. Van't Hoff factor i for association and dissociation. Water: Kb 0.52, Kf 1.86 K kg/mol.",
      sections: [
        sec('Intext Questions', "solutions class 12 chemistry", [
          Q("ch12c1-i1", 1, "1.1", "22 g of benzene is dissolved in 122 g of carbon tetrachloride. Find the mass percentage of each."),
          Q("ch12c1-i2", 2, "1.2", "Find the mole fraction of benzene in a solution that has 30 % benzene by mass in carbon tetrachloride."),
          Q("ch12c1-i3", 3, "1.3", "Find the molarity of: (a) 30 g of Co(NO₃)₂·6H₂O in 4.3 L of solution; (b) 30 mL of 0.5 M H₂SO₄ diluted to 500 mL."),
          Q("ch12c1-i4", 4, "1.4", "What mass of urea (NH₂CONH₂) is needed to make 2.5 kg of a 0.25 molal aqueous solution?"),
          Q("ch12c1-i5", 5, "1.5", "20 % (mass/mass) aqueous KI has density 1.202 g mL⁻¹. Find its (a) molality, (b) molarity and (c) mole fraction of KI."),
          Q("ch12c1-i6", 6, "1.6", "The solubility of H₂S in water at STP is 0.195 m. Find Henry's law constant."),
          Q("ch12c1-i7", 7, "1.7", "Henry's law constant for CO₂ in water is 1.67 × 10⁸ Pa at 298 K. How much CO₂ is in 500 mL of soda water packed under 2.5 atm of CO₂ at 298 K?"),
          Q("ch12c1-i8", 8, "1.8", "The vapour pressures of pure liquids A and B are 450 and 700 mm Hg at 350 K. Find the composition of the liquid and of the vapour when the total vapour pressure is 600 mm Hg."),
          Q("ch12c1-i9", 9, "1.9", "The vapour pressure of pure water at 298 K is 23.8 mm Hg. 50 g of urea is dissolved in 850 g of water. Find the vapour pressure of the solution and the relative lowering."),
          Q("ch12c1-i10", 10, "1.10", "Water boils at 99.63 °C at 750 mm Hg. How much sucrose must be added to 500 g of water so that it boils at 100 °C?"),
          Q("ch12c1-i11", 11, "1.11", "What mass of ascorbic acid (C₆H₈O₆) must be dissolved in 75 g of acetic acid to lower its melting point by 1.5 °C? (K_f = 3.9 K kg mol⁻¹)"),
          Q("ch12c1-i12", 12, "1.12", "Find the osmotic pressure in pascals of a solution of 1.0 g of a polymer (molar mass 185,000) in 450 mL of water at 37 °C."),
        ]),
        sec('Exercises', "solutions class 12 chemistry", [
          Q("ch12c1-1", 1, "1.1", "Define a solution. How many types of solutions are there? Describe each briefly with an example."),
          Q("ch12c1-2", 2, "1.2", "Give an example of a solid solution in which the solute is a gas."),
          Q("ch12c1-3", 3, "1.3", "Define: (i) mole fraction (ii) molality (iii) molarity (iv) mass percentage."),
          Q("ch12c1-4", 4, "1.4", "Laboratory concentrated nitric acid is 68 % HNO₃ by mass, density 1.504 g mL⁻¹. Find its molarity."),
          Q("ch12c1-5", 5, "1.5", "A glucose solution is 10 % w/w. Find the molality and the mole fraction of each component. If its density is 1.2 g mL⁻¹, what is the molarity?"),
          Q("ch12c1-6", 6, "1.6", "How many mL of 0.1 M HCl react completely with 1 g of a mixture of Na₂CO₃ and NaHCO₃ containing equimolar amounts of both?"),
          Q("ch12c1-7", 7, "1.7", "300 g of a 25 % solution is mixed with 400 g of a 40 % solution (by mass). Find the mass percentage of the result."),
          Q("ch12c1-8", 8, "1.8", "An antifreeze is made from 222.6 g of ethylene glycol (C₂H₆O₂) and 200 g of water. Find the molality. If the density is 1.072 g mL⁻¹, find the molarity."),
          Q("ch12c1-9", 9, "1.9", "Drinking water is contaminated with 15 ppm (by mass) of chloroform, CHCl₃. (i) Express this as mass percent. (ii) Find the molality."),
          Q("ch12c1-10", 10, "1.10", "What role does molecular interaction play in a solution of alcohol and water?"),
          Q("ch12c1-11", 11, "1.11", "Why do gases tend to become less soluble in liquids as temperature rises?"),
          Q("ch12c1-12", 12, "1.12", "State Henry's law and give some important applications."),
          Q("ch12c1-13", 13, "1.13", "The partial pressure of ethane over a solution containing 6.56 × 10⁻³ g of ethane is 1 bar. Find the pressure when the solution contains 5.00 × 10⁻² g of ethane."),
          Q("ch12c1-14", 14, "1.14", "What are positive and negative deviations from Raoult's law? How is the sign of Δ_mix H related to them?"),
          Q("ch12c1-15", 15, "1.15", "A 2 % aqueous solution of a non-volatile solute has vapour pressure 1.004 bar at the normal boiling point of the solvent. Find the molar mass of the solute."),
          Q("ch12c1-16", 16, "1.16", "Heptane and octane form an ideal solution. At 373 K their vapour pressures are 105.2 kPa and 46.8 kPa. Find the vapour pressure of a mixture of 26.0 g heptane and 35 g octane."),
          Q("ch12c1-17", 17, "1.17", "The vapour pressure of water is 12.3 kPa at 300 K. Find the vapour pressure of a 1 molal solution of a non-volatile solute in it."),
          Q("ch12c1-18", 18, "1.18", "What mass of a non-volatile solute (molar mass 40 g mol⁻¹) must be dissolved in 114 g of octane to reduce its vapour pressure to 80 %?"),
          Q("ch12c1-19", 19, "1.19", "A solution of 30 g of non-volatile solute in 90 g water has vapour pressure 2.8 kPa at 298 K. After adding 18 g more water it becomes 2.9 kPa. Find (i) the molar mass of the solute and (ii) the vapour pressure of water at 298 K."),
          Q("ch12c1-20", 20, "1.20", "A 5 % (by mass) cane sugar solution freezes at 271 K. Find the freezing point of 5 % glucose in water (pure water: 273.15 K)."),
          Q("ch12c1-21", 21, "1.21", "Elements A and B form AB₂ and AB₄. In 20 g of benzene, 1 g of AB₂ lowers the freezing point by 2.3 K and 1.0 g of AB₄ by 1.3 K. K_f = 5.1 K kg mol⁻¹. Find the atomic masses of A and B."),
          Q("ch12c1-22", 22, "1.22", "At 300 K, 36 g of glucose per litre of solution has osmotic pressure 4.98 bar. What is the concentration if the osmotic pressure is 1.52 bar at the same temperature?"),
          Q("ch12c1-23", 23, "1.23", "Name the most important intermolecular attraction in: (i) n-hexane and n-octane (ii) I₂ and CCl₄ (iii) NaClO₄ and water (iv) methanol and acetone (v) acetonitrile and acetone."),
          Q("ch12c1-24", 24, "1.24", "Arrange in order of increasing solubility in n-octane and explain: cyclohexane, KCl, CH₃OH, CH₃CN."),
          Q("ch12c1-25", 25, "1.25", "Which are insoluble, partially soluble and highly soluble in water: (i) phenol (ii) toluene (iii) formic acid (iv) ethylene glycol (v) chloroform (vi) pentanol?"),
          Q("ch12c1-26", 26, "1.26", "Lake water has density 1.25 g mL⁻¹ and contains 92 g of Na⁺ ions per kg of water. Find the molarity of Na⁺."),
          Q("ch12c1-27", 27, "1.27", "The solubility product of CuS is 6 × 10⁻¹⁶. Find the maximum molarity of CuS in water."),
          Q("ch12c1-28", 28, "1.28", "Find the mass percentage of aspirin (C₉H₈O₄) when 6.5 g is dissolved in 450 g of acetonitrile."),
          Q("ch12c1-29", 29, "1.29", "Nalorphene (C₁₉H₂₁NO₃) is given in doses of 1.5 mg. Find the mass of 1.5 × 10⁻³ m aqueous solution needed for this dose."),
          Q("ch12c1-30", 30, "1.30", "How much benzoic acid (C₆H₅COOH) is needed to prepare 250 mL of 0.15 M solution in methanol?"),
          Q("ch12c1-31", 31, "1.31", "The freezing point depression of water for the same amount of acetic acid, trichloroacetic acid and trifluoroacetic acid increases in that order. Explain."),
          Q("ch12c1-32", 32, "1.32", "Find the freezing point depression when 10 g of CH₃CH₂CHClCOOH is added to 250 g of water. K_a = 1.4 × 10⁻³, K_f = 1.86 K kg mol⁻¹."),
          Q("ch12c1-33", 33, "1.33", "19.5 g of CH₂FCOOH in 500 g of water lowers the freezing point by 1.00 °C. Find the van't Hoff factor and the dissociation constant."),
          Q("ch12c1-34", 34, "1.34", "The vapour pressure of water at 293 K is 17.535 mm Hg. Find it when 25 g of glucose is dissolved in 450 g of water."),
          Q("ch12c1-35", 35, "1.35", "Henry's law constant for methane in benzene at 298 K is 4.27 × 10⁵ mm Hg. Find its solubility at 298 K under 760 mm Hg."),
          Q("ch12c1-36", 36, "1.36", "100 g of liquid A (molar mass 140) is dissolved in 1000 g of liquid B (molar mass 180). Pure B has vapour pressure 500 torr and the solution 475 torr. Find the vapour pressure of pure A and of A in the solution."),
          Q("ch12c1-37", 37, "1.37", "Pure acetone and chloroform have vapour pressures 741.8 and 632.8 mm Hg at 328 K. Using the data in the table, plot p_total, p_acetone and p_chloroform against x_acetone and state the type of deviation.", { table: {"head": ["100 x(acetone)", "0", "11.8", "23.4", "36.0", "50.8", "58.2", "64.5", "72.1"], "rows": [["p acetone", "0", "54.9", "110.1", "202.4", "322.7", "405.9", "454.1", "521.1"], ["p chloroform", "632.8", "548.1", "469.4", "359.7", "257.7", "193.6", "161.2", "120.7"]]} }),
          Q("ch12c1-38", 38, "1.38", "Benzene and toluene form an ideal solution. Their vapour pressures at 300 K are 50.71 and 32.06 mm Hg. Find the mole fraction of benzene in the vapour when 80 g benzene is mixed with 100 g toluene."),
          Q("ch12c1-39", 39, "1.39", "Air (about 20 % O₂ and 79 % N₂ by volume) at 10 atm is in equilibrium with water at 298 K. K_H for O₂ and N₂ are 3.30 × 10⁷ and 6.51 × 10⁷ mm Hg. Find the mole fractions of the gases in water."),
          Q("ch12c1-40", 40, "1.40", "How much CaCl₂ (i = 2.47) must be dissolved in 2.5 L of water to give an osmotic pressure of 0.75 atm at 27 °C?"),
          Q("ch12c1-41", 41, "1.41", "Find the osmotic pressure of a solution of 25 mg of K₂SO₄ in 2 L of water at 25 °C, assuming complete dissociation."),
        ])
      ]
    }
  ]
};
