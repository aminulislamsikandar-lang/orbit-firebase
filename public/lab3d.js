// public/lab3d.js - "Lab aur 3D" for a chapter: 3D models and virtual-lab prototypes the chapter menu (public/chmenu.js) opens on its own page (NAV.page 'chlab').
// ITEMS is the list per chapter, keyed "<course id>|<chapter no>". To add a new prototype later, push one more object into that chapter's list:
//   { t: '3d' | 'lb', ic: emoji, n: name, d: one line, e: equation or topic, u: link of the prototype }
// u is a path inside Jonaki such as /lab/mg-ribbon.html (the prototype's single HTML file, copied into public/lab/). It opens INSIDE the app in an iframe (Kholo -> viewer with a Wapas button), never as an outside link.
// An item with u '' shows "Jaldi aa raha hai" (disabled) until its HTML file is added.
// The "Dekha" ticks stay on this phone (localStorage orbit.lab3d.<uid>), like the Chapter test results.
(function () {
  'use strict';
  const g = window;
  const A = '/lab/';
  const CH10_1 = [
    { t: '3d', ic: '⚖️', n: 'Equation Balancer 3D', d: 'Coefficient badhao-ghatao, dono taraf ke atom barabar karo.', e: 'H₂ + O₂ → H₂O', u: A + 'equation-balancer.html' },
    { t: '3d', ic: '🔀', n: 'Reaction Animation 3D', d: '4 types ki reaction me bonds tootte aur bante dekho.', e: 'Combination, Decomposition, Displacement, Double displacement', u: A + 'reaction-animation.html' },
    { t: '3d', ic: '🔥', n: 'Redox 3D', d: 'Oxygen kis se kis ke paas gaya? Oxidation aur reduction.', e: 'CuO + H₂ → Cu + H₂O', u: A + 'redox-3d.html' },
    { t: '3d', ic: '🌡️', n: 'Exothermic vs Endothermic', d: 'Atom level par bond todna aur banana, saath me energy diagram.', e: 'CaO + H₂O  |  NH₄⁺ + OH⁻', u: A + 'exo-endo.html' },
    { t: 'lb', ic: '✨', n: 'Mg ribbon jalana', d: 'Activity 1.1: ribbon saaf karo, jalao, safed ash dekho.', e: '2Mg + O₂ → 2MgO', u: A + 'mg-ribbon.html' },
    { t: 'lb', ic: '🔩', n: 'Fe nail + CuSO₄', d: 'Nail ko CuSO₄ me daalo, rang badalta dekho.', e: 'Fe + CuSO₄ → FeSO₄ + Cu', u: A + 'fe-cuso4.html' },
    { t: 'lb', ic: '⚪', n: 'Na₂SO₄ + BaCl₂', d: 'Boondein daalo aur safed precipitate banta dekho.', e: 'Na₂SO₄ + BaCl₂ → BaSO₄↓ + 2NaCl', u: A + 'na2so4-bacl2.html' }
  ];
  // Chapter 2: Acids, Bases and Salts
  const CH10_2 = [
    { t: '3d', ic: '🧪', n: 'pH Scale 3D', d: 'Slider chalao, pH 0 se 14 tak H⁺ aur OH⁻ ki ginti aur rang badalte dekho.', e: 'pH 0 → 14', u: A + 'ph-scale-3d.html' },
    { t: '3d', ic: '💧', n: 'Acid in Water 3D', d: 'Paani me HCl, CH₃COOH aur glucose ke molecules dekho: kaun H⁺ deta hai?', e: 'HCl → H⁺ + Cl⁻  |  CH₃COOH ⇌ H⁺ + CH₃COO⁻', u: A + 'acid-ionisation-3d.html' },
    { t: '3d', ic: '⚖️', n: 'Neutralisation 3D', d: 'HCl aur NaOH milao: H⁺ aur OH⁻ jud kar paani banate hain. Acid ya base zyada ho to kya bachta hai?', e: 'HCl + NaOH → NaCl + H₂O', u: A + 'neutralisation-3d.html' },
    { t: '3d', ic: '🔷', n: 'Water of Crystallisation 3D', d: 'Neela CuSO₄·5H₂O garam karo: paani nikalta hai aur rang safed. Paani dalo to neela wapas.', e: 'CuSO₄·5H₂O ⇌ CuSO₄ + 5H₂O', u: A + 'water-of-crystallisation-3d.html' },
    { t: 'lb', ic: '🌈', n: 'Indicators lab', d: 'Acid, paani aur base me litmus, methyl orange, haldi aur phenolphthalein daalo, rang dekho.', e: 'Acid / Neutral / Base', u: A + 'indicators-lab.html' },
    { t: 'lb', ic: '🫧', n: 'Zn + HCl: hydrogen gas', d: 'Zinc par HCl daalo, gas ka bubble banao aur jalti teeli se pop test karo.', e: 'Zn + 2HCl → ZnCl₂ + H₂↑', u: A + 'zn-hcl-hydrogen.html' },
    { t: 'lb', ic: '🥛', n: 'CO₂ aur chuna paani', d: 'Gas chuna paani me bhejo: doodhiya hota hai, phir saaf ho jaata hai.', e: 'Ca(OH)₂ + CO₂ → CaCO₃ + H₂O', u: A + 'co2-limewater.html' },
    { t: 'lb', ic: '💡', n: 'Kya solution bijli chalata hai?', d: 'Acid, glucose aur alcohol ke saath bulb ka circuit try karo.', e: 'Acid me H⁺ ions: bulb jalta hai', u: A + 'conductivity-acid.html' },
    { t: 'lb', ic: '⚡', n: 'Chlor-alkali: namak ke ghol ka electrolysis', d: 'Brine me bijli bhejo: H₂, Cl₂ aur NaOH banta dekho.', e: '2NaCl + 2H₂O → 2NaOH + Cl₂ + H₂', u: A + 'chlor-alkali.html' },
    { t: 'lb', ic: '🍞', n: 'Baking soda ko garam karna', d: 'NaHCO₃ garam karo: paani ki boondein aur CO₂ (chuna paani doodhiya).', e: '2NaHCO₃ → Na₂CO₃ + H₂O + CO₂', u: A + 'baking-soda.html' }
  ];
  // Chapter 3: Metals and Non-metals
  const CH10_3 = [
    { t: '3d', ic: '🧂', n: 'Ionic Bond 3D (NaCl)', d: 'Na se Cl ko electron jaata dekho, ion bante aur bond banta dekho.', e: 'Na + Cl → Na⁺Cl⁻', u: A + 'ionic-bond-3d.html' },
    { t: '3d', ic: '📊', n: 'Reactivity Series 3D', d: 'K se Au tak dhatuon ko sabse zyada se kam reactive kram me dekho.', e: 'K > Na > Ca > Mg > Al > Zn > Fe > Pb > H > Cu > Ag > Au', u: A + 'reactivity-series-3d.html' },
    { t: '3d', ic: '🧪', n: 'Metal + Acid 3D (Zn + HCl)', d: 'Zn, HCl se H ko hatakar uski jagah leta dekho, H₂ gas banti dekho.', e: 'Zn + 2HCl → ZnCl₂ + H₂', u: A + 'metal-acid-3d.html' },
    { t: '3d', ic: '🟤', n: 'Rusting 3D (Fe + O₂)', d: 'Fe aur O₂ ke atom milkar rust (Fe₂O₃) banate dekho.', e: '4Fe + 3O₂ → 2Fe₂O₃', u: A + 'rusting-3d.html' },
    { t: 'lb', ic: '💡', n: 'Conductivity: dhatu vs adhatu', d: 'Circuit me alag samples lagao aur bulb jalta ya bujhta dekho.', e: 'Metals conduct, most non-metals do not', u: A + 'conductivity.html' },
    { t: 'lb', ic: '🫧', n: 'Zn + dil. HCl (H₂ gas)', d: 'Zn par HCl daalo, gas ko soap bubble me lo aur jalti teeli se pop test karo.', e: 'Zn + 2HCl → ZnCl₂ + H₂', u: A + 'zn-hcl.html' },
    { t: 'lb', ic: '⚗️', n: 'Kaun kisko hatata hai?', d: 'Alag-alag metal strip aur salt solution jodkar displacement dekho.', e: 'Al > Zn > Fe > Cu', u: A + 'reactivity-lab.html' },
    { t: 'lb', ic: '🟫', n: 'Rusting nails (3 test tubes)', d: 'Hawa aur paani ke bina nail par zang kyun nahi lagta, dekho.', e: 'Fe + O₂ + H₂O → rust', u: A + 'rusting-nails.html' },
    { t: 'lb', ic: '🔬', n: 'Oxides: acidic ya basic', d: 'Mg aur S ko jalao, oxide ko paani me ghol kar litmus se test karo.', e: 'MgO basic | SO₂ acidic', u: A + 'oxides-litmus.html' },
    { t: '3d', ic: '🔥', n: 'Thermite 3D (Fe₂O₃ + Al)', d: 'Al, Fe₂O₃ se oxygen leta dekho, pighla hua Fe free hota hai.', e: 'Fe₂O₃ + 2Al → Al₂O₃ + 2Fe', u: A + 'thermite-3d.html' },
    { t: 'lb', ic: '🔨', n: 'Hammer test: dhatu vs adhatu', d: 'Alag samples par hathoda maaro: kaun patla hota hai, kaun tootta hai.', e: 'Metals: malleable | non-metals: brittle', u: A + 'hammer-test.html' },
    { t: 'lb', ic: '🔌', n: 'Ionic compounds conduct karte hain?', d: 'Solid, solution aur molten NaCl ko circuit me test karo.', e: 'Free ions = current flows', u: A + 'ionic-conduction.html' }
  ];
  // Chapter 4: Carbon and its Compounds (built one prototype at a time)
  const CH10_4 = [
    { t: '3d', ic: '🔗', n: 'Covalent Bond 3D', d: 'Electron share hote dekho: H₂, O₂, N₂, CH₄, CO₂, ethane, ethene, ethyne.', e: 'C ke 4 bond · single, double, triple', u: A + 'covalent-bond.html' },
    { t: '3d', ic: '🧬', n: 'Homologous Series 3D', d: 'Alkane me har baar ek −CH₂− judta dekho: CH₄ se pentane tak.', e: 'CₙH₂ₙ₊₂ · har step +14 u', u: A + 'homologous-series.html' },
    { t: '3d', ic: '🔀', n: 'Isomers 3D', d: 'C₅H₁₂ ke 3 isomers: ek hi formula, alag structure, alag boiling point.', e: 'n-pentane · isopentane · neopentane', u: A + 'isomers.html' },
    { t: '3d', ic: '🔥', n: 'Combustion 3D', d: 'CH₄ jalta dekho: bond tootte-bante hain. Poora dahan (neeli lau) aur adhoora dahan (kaala dhuan).', e: 'CH₄ + 2O₂ → CO₂ + 2H₂O', u: A + 'combustion.html' },
    { t: '3d', ic: '🧼', n: 'Soap Micelle 3D', d: 'Soap ka head-tail dekho, phir micelle banke kapde se maila uthate hue.', e: 'hydrophilic head · hydrophobic tail', u: A + 'soap-micelle.html' },
    { t: 'lb', ic: '🧪', n: 'Ethanol vs Ethanoic acid', d: 'Litmus aur NaHCO₃ se test karo: kaun sa acid hai? CO₂ se chuna paani doodhiya hota dekho.', e: 'CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂', u: A + 'ethanol-acid.html' },
    { t: 'lb', ic: '🫧', n: 'Soap vs Detergent (hard water)', d: 'Kathor paani me soap se scum banta hai, detergent se jhaag. Narm paani se bhi compare karo.', e: 'Soap + Ca²⁺/Mg²⁺ → scum', u: A + 'soap-detergent.html' },
    { t: '3d', ic: '⚗️', n: 'Hydrogenation 3D', d: 'Ethene me H₂ judta dekho: double bond khulta hai, ethane banta hai (Ni catalyst).', e: 'C₂H₄ + H₂ → C₂H₆', u: A + 'hydrogenation.html' },
    { t: 'lb', ic: '🍎', n: 'Esterification', d: 'Ethanol + ethanoic acid + H₂SO₄ ko garam karo, phir paani me daalkar meethi fal jaisi khushboo suno.', e: 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O', u: A + 'esterification.html' }
  ];
  // Chapter 5: Periodic Classification of Elements
  const CH10_5 = [
    { t: '3d', ic: '⚛️', n: 'Periodic Table Explorer 3D', d: 'Pehle 18 elements me se chuno: atom ke shells me electrons ghoomte dikhenge. Period, group aur valency padho.', e: 'Na: 2, 8, 1 → Period 3, Group 1', u: A + 'periodic-explorer.html' },
    { t: '3d', ic: '🎼', n: "Triads and Octaves 3D", d: "Dobereiner ke triads (Li-Na-K) aur Newlands ke octaves: 8th element pehle jaisa. Kahan tak chalta hai?", e: 'Triad: middle mass ≈ mean · Octave: works up to Ca', u: A + 'triads-octaves.html' },
    { t: '3d', ic: '❓', n: "Mendeleev's Gaps 3D", d: "Mendeleev ne khali jagah chhodi aur eka-boron, eka-aluminium, eka-silicon ki bhavishyavani ki. Reveal karke milao.", e: 'Eka-Al 68 → Ga 69.7', u: A + 'mendeleev-gaps.html' },
    { t: '3d', ic: '📏', n: 'Periodic Trends 3D: Atomic Size', d: 'Period me atom chhota hota hai, group me neeche jaate bada. Gole ka size dekho.', e: 'Na 186 pm → Cl 99 pm', u: A + 'periodic-trends.html' },
    { t: 'lb', ic: '🧫', n: 'Acidic or Basic Oxides?', d: 'Na₂O, MgO aur CO₂, SO₂ ko paani me ghol kar red/blue litmus se test karo. Metal oxide basic, non-metal oxide acidic.', e: 'Na₂O + H₂O → 2NaOH · SO₂ + H₂O → H₂SO₃', u: A + 'oxide-litmus.html' }
  ];
  // Chapter 6: Life Processes
  const CH10_6 = [
    { t: '3d', ic: '🫀', n: 'Human Heart 3D: Double Circulation', d: 'Hriday ke 4 chambers me blood ka safar dekho: body se right side, phir lungs, phir left side aur wapas body. Blue = oxygen kam, red = oxygen zyada.', e: '4 chambers · double circulation · BP 120/80', u: A + 'human-heart.html' },
    { t: 'lb', ic: '🍃', n: 'Photosynthesis: Starch Test', d: 'Dhaki hui patti ko dhoop me aur andhere me rakho, phir boil, alcohol aur iodine se starch test karo.', e: 'Light ka hissa neela-kaala = starch', u: A + 'photosynthesis-starch.html' },
    { t: '3d', ic: '🍽️', n: 'Digestive System 3D', d: 'Khana mouth se anus tak chalta dekho. Har jagah ke enzymes aur bile: amylase, HCl, pepsin, trypsin, lipase.', e: 'Mouth → stomach → small intestine → large intestine', u: A + 'digestive-system.html' },
    { t: '3d', ic: '🔋', n: 'Respiration 3D: Three Pathways', d: 'Glucose se pyruvate, phir 3 raaste: oxygen ke saath (CO₂ + H₂O), yeast (ethanol + CO₂), muscle (lactic acid). Energy ka fark dekho.', e: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy', u: A + 'respiration.html' },
    { t: '3d', ic: '🫘', n: 'Nephron 3D: How Urine Forms', d: 'Glomerulus me filtration, tubule me glucose-paani ka wapas absorb hona, aur bacha hua urine. 180 L se sirf 1–2 L.', e: '180 L filtered → 1–2 L urine', u: A + 'nephron.html' }
  ];
  // Chapter 7: Control and Coordination
  const CH10_7 = [
    { t: '3d', ic: '⚡', n: 'Reflex Arc 3D', d: 'Garam cheez se haath hatana: receptor se spinal cord tak aur muscle tak. Reflex aur voluntary action ka fark dekho.', e: 'Receptor → sensory → relay → motor → effector', u: A + 'reflex-arc.html' },
    { t: '3d', ic: '🔬', n: 'Neuron and Synapse 3D', d: 'Neuron me bijli ka impulse dendrite se axon tak, phir synapse par chemical release hokar agle neuron me impulse.', e: 'Electrical in neuron · chemical at synapse', u: A + 'neuron-synapse.html' },
    { t: '3d', ic: '🧠', n: 'Brain Parts 3D', d: 'Fore-brain, mid-brain, cerebellum, pons, medulla: har hisse ka kaam. Skull aur backbone ka protection bhi dekho.', e: 'Cerebrum thinking · cerebellum balance · medulla BP', u: A + 'brain-parts.html' },
    { t: 'lb', ic: '🌱', n: 'Phototropism', d: 'Seedling ko ek taraf se roshni do: stem roshni ki taraf kyun jhukta hai? Auxin shaded side me.', e: 'Auxin → longer cells on the shaded side', u: A + 'phototropism.html' },
    { t: '3d', ic: '🍬', n: 'Insulin and Feedback 3D', d: 'Khaane se blood sugar badhta hai, pancreas insulin deta hai, sugar girta hai. Insulin na ho to (diabetes) kya hota hai?', e: 'Feedback: sugar down → insulin down', u: A + 'insulin-feedback.html' }
  ];
  // Chapter 8: How do Organisms Reproduce?
  const CH10_8 = [
    { t: '3d', ic: '🧫', n: 'Asexual Reproduction 3D', d: 'Amoeba (fission), Plasmodium (multiple fission), Hydra (budding), Spirogyra (fragmentation): ek parent se naye jeev kaise bante hain.', e: 'One parent · offspring like the parent', u: A + 'asexual-reproduction.html' },
    { t: '3d', ic: '🌸', n: 'Flower and Fertilisation 3D', d: 'Phool ke hisse, pollination, pollen tube, fertilisation aur ovule se seed, ovary se fruit banna.', e: 'Pollen → tube → egg → zygote → seed', u: A + 'flower-fertilisation.html' },
    { t: 'lb', ic: '🌰', n: 'Seed Parts and Germination', d: 'Bheege chane ke seed ko kholo: cotyledon, plumule, radicle. Phir geeli aur sookhi kapaas par germination ka fark dekho.', e: 'Radicle → root · plumule → shoot', u: A + 'seed-germination.html' },
    { t: '3d', ic: '🧬', n: 'Human Reproductive System 3D', d: 'Male aur female system ke hisse, sperm ka safar, egg ka release aur menstruation, phir fertilisation se implantation aur placenta tak.', e: 'Testes · ovary · oviduct · uterus · placenta', u: A + 'human-reproduction.html' },
    { t: 'lb', ic: '🍞', n: 'Bread Mould (Rhizopus)', d: 'Geeli aur sookhi bread ko dhak kar rakho: kuch din baad hyphae aur kaale sporangia. Magnifier me spores dekho.', e: 'Spore formation · hyphae · sporangia', u: A + 'bread-mould.html' },
    { t: 'lb', ic: '🥔', n: 'Vegetative Propagation', d: 'Bryophyllum ka patta, aloo ki aankhein aur stem cutting se bina beej ke naye paudhe ugte dekho.', e: 'Leaf · tuber · cutting → new plant', u: A + 'vegetative-propagation.html' }
  ];
  // Chapter 9: Heredity and Evolution
  const CH10_9 = [
    { t: 'lb', ic: '🫛', n: "Mendel's Pea Crosses", d: 'Lamba x chhota matar: F1 sab lambe, F2 me 3:1. Phir round-yellow x wrinkled-green ka 9:3:3:1 Punnett square bharo.', e: 'TT x tt → 3:1 · RrYy → 9:3:3:1', u: A + 'mendel-cross.html' },
    { t: 'lb', ic: '👶', n: 'Sex Determination', d: 'XX aur XY: egg hamesha X, sperm X ya Y. Punnett square bharo aur 20 bachche banao: ladka-ladki lagbhag barabar.', e: 'Father’s sperm decides the sex', u: A + 'sex-determination.html' },
    { t: 'lb', ic: '🪲', n: 'Natural Selection (Beetles)', d: 'Laal beetle, kauwe aur ek hara beetle: natural selection. Genetic drift aur acquired traits ka bhi fark dekho.', e: 'Selection · drift · acquired traits not inherited', u: A + 'natural-selection.html' },
    { t: 'lb', ic: '🦴', n: 'Evolution: Organs and Fossils', d: 'Homologous aur analogous organs, aur rock layers me fossils: gehri layer purani.', e: 'Same plan ≠ same function', u: A + 'evolution-organs.html' }
  ];
  // Chapter 10: Light - Reflection and Refraction
  const CH10_10 = [
    { t: 'lb', ic: '🪞', n: 'Spherical Mirrors', d: 'Concave aur convex mirror: slider se object door-paas karo aur live ray diagram, v, m aur image ki nature dekho.', e: '1/v + 1/u = 1/f · m = −v/u', u: A + 'mirror-image.html' },
    { t: 'lb', ic: '🔍', n: 'Lenses (Ray Diagrams)', d: 'Convex aur concave lens ka image: object ko hilao, 2F, F aur power P = 1/f dekho.', e: '1/v − 1/u = 1/f · m = v/u', u: A + 'lens-image.html' },
    { t: 'lb', ic: '🔦', n: 'Refraction through a Glass Slab', d: 'Angle i badlo: r, Snell ka niyam, refractive index aur lateral shift. Water, glass aur diamond ko tulna karo.', e: 'n = sin i / sin r = c / v', u: A + 'refraction-slab.html' }
  ];
  // Chapter 11: The Human Eye and the Colourful World
  const CH10_11 = [
    { t: 'lb', ic: '👁️', n: 'Eye and Vision Defects', d: 'Normal eye, myopia aur hypermetropia: image retina ke aage ya peeche? Corrective lens lagakar theek karo.', e: 'Myopia → concave · hypermetropia → convex', u: A + 'eye-defects.html' },
    { t: 'lb', ic: '🌈', n: 'Dispersion, Rainbow and Scattering', d: 'Prism se VIBGYOR, raindrop se rainbow, aur sunset me suraj laal kyun dikhta hai.', e: 'Red bends least · blue scatters most', u: A + 'dispersion-scattering.html' }
  ];
  // Chapter 12: Electricity
  const CH10_12 = [
    { t: 'lb', ic: '🔌', n: "Ohm's Law and Resistance", d: 'Cells badlo, readings lo aur V–I graph banao: slope se R. Phir wire ki lambai, motai aur material se resistance dekho.', e: 'V = IR · R = ρl/A', u: A + 'ohms-law.html' },
    { t: 'lb', ic: '🔋', n: 'Series and Parallel Circuits', d: 'Resistors ko series ya parallel me jodo: equivalent resistance, current aur power turant dekho.', e: 'Rs = R1+R2+R3 · 1/Rp = Σ1/R', u: A + 'series-parallel.html' }
  ];
  // Chapter 13: Magnetic Effects of Electric Current
  const CH10_13 = [
    { t: 'lb', ic: '🧲', n: 'Magnetic Field Lines', d: 'Bar magnet, seedha tar aur solenoid ke field lines aur compass needles. Right-hand thumb rule dekho.', e: 'N → S outside the magnet', u: A + 'magnetic-field.html' },
    { t: '3d', ic: '⚙️', n: 'Electric Motor and Generator 3D', d: 'Coil ghoomti dekho: motor me force arrows aur split ring, generator me induced current (AC ya DC) ka graph.', e: 'Fleming left-hand rule · electromagnetic induction', u: A + 'motor-generator.html' },
    { t: 'lb', ic: '🏠', n: 'Domestic Circuit: Fuse and Earth', d: 'Appliances parallel me, fuse live wire me. Overload ya short circuit me fuse udta hai; earth wire shock se bachati hai.', e: 'I = P / V · fuse · earthing', u: A + 'house-wiring.html' }
  ];
  // Chapter 14: Sources of Energy
  const CH10_14 = [
    { t: 'lb', ic: '🏭', n: 'Power Plants and Energy Sources', d: 'Thermal, hydro, wind, solar cell aur bio-gas: energy chain, slider se output, aur fayde-nuksan.', e: 'Renewable vs non-renewable', u: A + 'power-plants.html' },
    { t: '3d', ic: '☢️', n: 'Nuclear Fission 3D: Chain Reaction', d: 'Neutron se uranium toota, 3 naye neutron aur energy. Control rods ke saath reactor aur bina rods ke chain reaction.', e: 'n + U-235 → Ba + Kr + 3n + energy', u: A + 'nuclear-fission.html' }
  ];
  // Chapter 15: Our Environment
  const CH10_15 = [
    { t: 'lb', ic: '🦁', n: 'Food Chain, 10% Law and Biomagnification', d: 'Energy pyramid (har level par sirf 10%), kitnashak ka biological magnification, aur ek level hatane ka asar.', e: '10,000 J → 1,000 → 100 → 10', u: A + 'food-chain-energy.html' },
    { t: 'lb', ic: '🛡️', n: 'Ozone Layer and CFCs', d: 'UV se O₃ banta hai, ozone ek dhaal hai, CFC ka chlorine usse todta hai: step-by-step.', e: 'O + O₂ → O₃ · Cl breaks O₃', u: A + 'ozone-layer.html' },
    { t: 'lb', ic: '♻️', n: 'Biodegradable or Not? (Game)', d: 'Kachre ko biodegradable aur non-biodegradable me baanto, har jawab ka karan padho.', e: 'Segregate your waste', u: A + 'waste-sorter.html' }
  ];
  // Chapter 16: Management of Natural Resources
  const CH10_16 = [
    { t: 'lb', ic: '🌧️', n: 'Rainwater Harvesting', d: 'Chhat ka paani gaddhe me daalo: groundwater badhta hai, water table upar aata hai. Bina harvesting ke table girta hai.', e: 'Recharge the water table', u: A + 'rainwater-harvesting.html' },
    { t: 'lb', ic: '♻️', n: 'Reduce, Reuse, Recycle (Game)', d: 'Har cheez ke liye sabse achha R chuno: Reduce, Reuse ya Recycle.', e: '3 R’s of waste management', u: A + 'three-rs-game.html' }
  ];
  // Class 9 Science, Chapter 1: Matter in Our Surroundings
  const CH9_1 = [
    { t: '3d', ic: '🧊', n: 'States of Matter 3D', d: 'Solid, liquid aur gas chuno: kanon ki jagah, doori aur gati badalti dikhegi. Shape aur volume ka rishta samjho.', e: 'Solid: vibrate · Liquid: slide · Gas: free', u: A + 'states-of-matter-3d.html' },
    { t: '3d', ic: '🌫️', n: 'Diffusion 3D', d: 'Beech ki deewar hatao aur dekho do alag kan kaise mil jaate hain. Gas, liquid aur solid me speed ki tulna karo.', e: 'Gas > Liquid > Solid (diffusion speed)', u: A + 'diffusion-3d.html' },
    { t: '3d', ic: '💧', n: 'Evaporation 3D', d: 'Surface ke tez kan bhaap ban kar nikalte hain. Temperature badlo aur dekho baaki liquid thanda kyun hota hai.', e: 'Fast particles leave → liquid cools', u: A + 'evaporation-3d.html' },
    { t: '3d', ic: '📈', n: 'Heating Curve 3D: Ice → Water → Steam', d: 'Barf ko garam karo aur graph ke saath kan dekho. Melting aur boiling par temperature kyun ruk jata hai?', e: '0 °C (273 K) · 100 °C (373 K)', u: A + 'heating-curve-3d.html' },
    { t: '3d', ic: '🛢️', n: 'Gas in a Cylinder 3D', d: 'Piston ko dhakelo: gas dabti hai aur kan deewar par zyada takrate hain. LPG aur CNG cylinder me kaise bharte hain.', e: 'Less volume → more hits → more pressure', u: A + 'gas-compression-3d.html' },
    { t: 'lb', ic: '🟣', n: 'KMnO₄ Crystal in Water', d: 'Thande aur garam paani me KMnO₄ ka crystal daalo aur dekho rang kahan jaldi failta hai.', e: 'Hot water: diffusion is faster', u: A + 'kmno4-diffusion.html' },
    { t: 'lb', ic: '🌡️', n: 'Melting of Ice', d: 'Barf ko garam karo aur thermometer padho. Pighalte time temperature 0 °C par kyun ruka rehta hai?', e: 'Ice melts at 0 °C (273 K)', u: A + 'ice-melting.html' },
    { t: 'lb', ic: '☀️', n: 'What Makes Water Evaporate Faster?', d: 'Do bartan me barabar paani: temperature, surface area, hawa aur nami badalkar dekho kaun pehle sookhta hai.', e: 'Heat · Area · Wind ↑ · Humidity ↓', u: A + 'evaporation-factors.html' },
    { t: 'lb', ic: '♨️', n: 'Sublimation', d: 'NH₄Cl, kapoor ya naphthalene ko garam karo: solid seedha vapour ban kar funnel par wapas solid ban jaata hai.', e: 'Solid ⇌ Vapour (no liquid)', u: A + 'sublimation.html' },
    { t: 'lb', ic: '💉', n: 'Can We Compress It?', d: 'Syringe me hawa, paani aur chalk ko dabane ki koshish karo aur dekho kaun dabta hai.', e: 'Gas: yes · Liquid: hardly · Solid: no', u: A + 'syringe-compress.html' }
  ];
  // Class 9 Science, Chapter 2: Is Matter Around Us Pure?
  const CH9_2 = [
    { t: '3d', ic: '⚛️', n: 'Pure Substance vs Mixture 3D', d: 'Element, compound, uniform aur non-uniform mixture chuno aur kanon ka arrangement dekho. Pure substance aur mixture me fark samjho.', e: 'Element · Compound · Mixture', u: A + 'pure-vs-mixture-3d.html' },
    { t: '3d', ic: '🥛', n: 'Solution, Colloid and Suspension 3D', d: 'Teeno me kan ka size, thitapi (settling) aur torch ki roshni ka asar dekho. Tyndall effect samjho.', e: 'Size: solution < colloid < suspension', u: A + 'solution-colloid-suspension-3d.html' },
    { t: '3d', ic: '🧂', n: 'Solubility and Saturation 3D', d: 'KNO₃ daalte jao aur dekho kab solution saturated ho jaata hai. Temperature badal kar solubility ka asar dekho.', e: 'Solubility = g in 100 g water', u: A + 'solubility-3d.html' },
    { t: '3d', ic: '🏭', n: 'Fractional Distillation 3D', d: 'Do liquids ko column me garam karo: kam boiling point wala pehle upar pahunchta hai, dusra wapas girta hai.', e: 'A: 78 °C · B: 100 °C', u: A + 'fractional-distillation-3d.html' },
    { t: '3d', ic: '🧲', n: 'Mixture vs Compound 3D: Fe + S', d: 'Iron aur sulphur ko magnet se alag karo. Phir garam karke FeS banao aur dekho magnet ab kaam kyun nahi karta.', e: 'Fe + S → FeS', u: A + 'mixture-vs-compound-3d.html' },
    { t: 'lb', ic: '🔦', n: 'Tyndall Effect', d: 'Namak ke paani, doodh aur ghole paani me torch ki roshni daalo aur dekho kisme roshni ka raasta dikhta hai.', e: 'Colloid & suspension scatter light', u: A + 'tyndall-effect.html' },
    { t: 'lb', ic: '🖍️', n: 'Paper Chromatography of Ink', d: 'Kaali ya hari chhaapi ko filter paper par chadhao aur dekho alag-alag rang kaise alag hote hain.', e: 'Most soluble dye travels farthest', u: A + 'paper-chromatography.html' },
    { t: 'lb', ic: '⚗️', n: 'Simple Distillation of Salt Water', d: 'Namkeen paani ko ubaalo, bhaap condenser me thandi karo aur beaker me shuddh paani ikattha karo.', e: 'Salt water → steam → pure water', u: A + 'simple-distillation.html' },
    { t: 'lb', ic: '🛢️', n: 'Separating Oil and Water', d: 'Separating funnel me tel aur paani ko layers me alag hone do aur stopcock se neeche wali layer nikalo.', e: 'Immiscible liquids: different density', u: A + 'separating-funnel.html' },
    { t: 'lb', ic: '💎', n: 'Crystallisation of Copper Sulphate', d: 'Ashuddh CuSO₄ ko ghol kar chhaano, ghana karo aur dheere thanda karke shuddh crystal banao.', e: 'Saturated solution → pure crystals', u: A + 'crystallisation.html' }
  ];
  // Class 9 Science, Chapter 3: Atoms and Molecules
  const CH9_3 = [
    { t: '3d', ic: '⚖️', n: 'Conservation of Mass 3D: 2H₂ + O₂ → 2H₂O', d: 'Hydrogen aur oxygen se paani banta dekho: atoms sirf nayi tarah jud te hain, kam ya zyada nahi hote. Mass pehle aur baad barabar.', e: 'Mass before = mass after', u: A + 'conservation-of-mass-3d.html' },
    { t: '3d', ic: '📏', n: 'Law of Constant Proportions 3D', d: 'Paani, CO₂ ya NH₃ ke molecules ki sankhya badlo. Mass badalta hai par elements ka ratio hamesha same rehta hai.', e: 'H : O = 1 : 8 in water', u: A + 'constant-proportions-3d.html' },
    { t: '3d', ic: '🔬', n: 'Atoms and Molecules 3D: Atomicity', d: 'He, O₂, O₃, P₄ aur S₈ ko ghumakar dekho. Ek molecule me kitne atom hain (atomicity) samjho.', e: 'He · O₂ · O₃ · P₄ · S₈', u: A + 'atoms-molecules-3d.html' },
    { t: '3d', ic: '⚡', n: 'Ion Formation 3D: Na + Cl', d: 'Sodium apna electron chlorine ko deta hai. Na⁺ aur Cl⁻ ban kar ionic bond se NaCl banate hain.', e: 'Na → Na⁺ + e⁻ · Cl + e⁻ → Cl⁻', u: A + 'ion-formation-3d.html' },
    { t: '3d', ic: '🧮', n: 'Mole Concept 3D', d: 'C, H₂O, NaCl aur O₂ ke mole chuno. Mass alag hai, par 1 mole me kanon ki sankhya same (6.022 × 10²³).', e: '1 mole = 6.022 × 10²³ particles', u: A + 'mole-concept-3d.html' },
    { t: 'lb', ic: '⚗️', n: 'Is Mass Conserved in a Reaction?', d: 'BaCl₂ aur Na₂SO₄ ko band flask me milao aur balance par mass pehle aur baad me padho.', e: 'BaCl₂ + Na₂SO₄ → BaSO₄ + 2NaCl', u: A + 'mass-conservation-lab.html' },
    { t: 'lb', ic: '🔋', n: 'Electrolysis of Water', d: 'Paani me battery lagao. Hydrogen ki volume oxygen se do guna aati hai, to ratio 2 : 1.', e: '2H₂O → 2H₂ + O₂', u: A + 'water-electrolysis.html' },
    { t: 'lb', ic: '✖️', n: 'Writing Formulae: Criss-cross Method', d: 'Cation aur anion chuno, charge ko cross karo aur sahi chemical formula banao, jaise Ca²⁺ + Cl⁻ → CaCl₂.', e: 'Ca²⁺ + Cl⁻ → CaCl₂', u: A + 'criss-cross-formula.html' },
    { t: 'lb', ic: '➕', n: 'Calculating Molecular Mass', d: 'H₂O, CO₂, glucose jaise substances ke atoms gino, atomic mass se guna karo aur jod kar molecular mass nikalo.', e: 'H₂O = 2 × 1 + 16 = 18 u', u: A + 'molecular-mass-calculator.html' },
    { t: 'lb', ic: '🧪', n: 'Mole Calculator', d: 'Mass slider se chuno aur mass se mole aur phir kanon ki sankhya nikalo.', e: 'n = m ÷ M · N = n × 6.022 × 10²³', u: A + 'mole-calculator.html' }
  ];
  // Class 9 Science, Chapter 4: Structure of the Atom
  const CH9_4 = [
    { t: '3d', ic: '📺', n: 'Cathode Ray Tube 3D: Discovery of the Electron', d: 'Cathode rays ko chalao aur magnet lagao. Ray mud jaati hai, isse pata chala ki ye negative electrons ki dhara hai.', e: 'Cathode rays = electrons (J.J. Thomson)', u: A + 'cathode-ray-tube-3d.html' },
    { t: '3d', ic: '🍉', n: 'Atomic Models 3D: Thomson, Rutherford, Bohr', d: 'Teeno models ko ghumakar dekho. Har model ka main idea aur uski kami samjho.', e: 'Plum pudding → Nucleus → Shells', u: A + 'atomic-models-3d.html' },
    { t: '3d', ic: '🥇', n: "Rutherford's Gold Foil Experiment 3D", d: 'Alpha particles ko sone ki patli patti par maaro. Zyadatar seedhe nikalte hain, kuch mudte hain, bahut kam wapas aate hain.', e: 'Atom is mostly empty · tiny dense nucleus', u: A + 'rutherford-scattering-3d.html' },
    { t: '3d', ic: '🧬', n: 'Bohr Atom Builder 3D (H to Ca)', d: 'Slider se Z 1 se 20 chuno. Nucleus me proton-neutron aur K, L, M, N shells me electrons dekho, saath me valency.', e: 'K = 2 · L = 8 · M = 8 · N', u: A + 'bohr-atom-3d.html' },
    { t: '3d', ic: '🔀', n: 'Isotopes 3D', d: 'H, C aur Cl ke isotopes chuno. Proton wahi rehte hain, sirf neutron badalte hain, isliye mass number badalta hai.', e: 'Same Z, different A', u: A + 'isotopes-3d.html' },
    { t: 'lb', ic: '🪮', n: 'Charged Particles in Matter', d: 'Comb ko baalon par ragdo aur kaagaz ke tukdon ke paas lao. Comb charged ho kar tukde kheench leti hai.', e: 'Rubbing moves electrons', u: A + 'static-charge-comb.html' },
    { t: 'lb', ic: '🎯', n: 'Filling the Electron Shells', d: 'Element chuno aur K, L, M, N shells ko step-by-step bharo. Electron configuration aur valency nikalo.', e: 'Na: 2, 8, 1', u: A + 'electron-configuration-lab.html' },
    { t: 'lb', ic: '🔗', n: 'Finding Valency', d: 'Bahari shell ke electrons ginkar octet rule lagao aur valency aur ban ne wala ion nikalo, jaise Na → Na⁺.', e: 'Valency = electrons lost, gained or shared', u: A + 'valency-finder-lab.html' },
    { t: 'lb', ic: '🔢', n: 'Counting Protons, Electrons and Neutrons', d: 'Atom ya ion chuno aur Z aur A se proton, electron aur neutron ginkar net charge check karo.', e: 'n = A − Z · e = Z − charge', u: A + 'particle-counter-lab.html' },
    { t: 'lb', ic: '📊', n: 'Average Atomic Mass from Isotopes', d: 'Cl, B, C ya Cu ke isotopes ka natural abundance dekho aur average atomic mass nikalo, jaise Cl ka 35.5 u.', e: '(A₁ × % + A₂ × %) ÷ 100', u: A + 'isotope-average-mass-lab.html' }
  ];
  // Class 9 Science, Chapter 5: The Fundamental Unit of Life
  const CH9_5 = [
    { t: '3d', ic: '🐾', n: 'Animal Cell 3D', d: 'Nucleus, mitochondria, ER, Golgi aur lysosome par tap karo. Har organelle ka kaam aur 3D shape dekho.', e: 'Nucleus · Mitochondria · ER · Golgi · Lysosome', u: A + 'animal-cell-3d.html' },
    { t: '3d', ic: '🌿', n: 'Plant Cell 3D', d: 'Cell wall, bada vacuole aur chloroplast dekho. Plant cell animal cell se kaise alag hai samjho.', e: 'Cell wall · Vacuole · Chloroplast', u: A + 'plant-cell-3d.html' },
    { t: '3d', ic: '🧱', n: 'Plasma Membrane 3D', d: 'Lipid bilayer aur protein channels dekho. O₂, paani, glucose aur bade protein me se kaun paar hota hai?', e: 'Selectively permeable membrane', u: A + 'plasma-membrane-3d.html' },
    { t: '3d', ic: '💦', n: 'Osmosis 3D', d: 'Hypotonic, isotonic aur hypertonic solution me animal aur plant cell dekho. Cell phoolti hai, ya sikudti hai.', e: 'Water: high → low concentration', u: A + 'osmosis-3d.html' },
    { t: '3d', ic: '🦠', n: 'Prokaryotic vs Eukaryotic Cell 3D', d: 'Bacteria ke nucleoid aur eukaryotic cell ke asli nucleus ki tulna karo, size ke fark ke saath.', e: 'Nucleoid vs true nucleus', u: A + 'prokaryote-eukaryote-3d.html' },
    { t: 'lb', ic: '🧅', n: 'Onion Peel under the Microscope', d: 'Pyaaz ka chhilka utaaro, rang lagao aur microscope se cell wall aur nucleus dekho.', e: 'Plant cell: cell wall + nucleus', u: A + 'onion-peel-lab.html' },
    { t: 'lb', ic: '👄', n: 'Human Cheek Cells', d: 'Gaal ke cells ko slide par lagao, methylene blue se rang do aur microscope me dekho.', e: 'Animal cell: no cell wall', u: A + 'cheek-cell-lab.html' },
    { t: 'lb', ic: '🍇', n: 'Osmosis with Raisins', d: 'Kishmish ko saaf paani aur gaadhe namak ke ghol me daalo aur 2 ghante baad dekho kaun phoolta hai.', e: 'Pure water: swell · Salt: shrink', u: A + 'osmosis-raisins-lab.html' },
    { t: 'lb', ic: '🔬', n: 'Plasmolysis in Plant Cells', d: 'Patte ke cells me namak ka ghol daalo: cell ka ras cell wall se alag ho jaata hai. Phir paani se wapas theek karo.', e: 'Hypertonic solution → plasmolysis', u: A + 'plasmolysis-lab.html' },
    { t: 'lb', ic: '🕵️', n: 'Organelle Detective', d: 'Kaam padho aur batao kaun sa organelle hai. 9 sawaal, score ke saath.', e: 'Match the organelle to its function', u: A + 'organelle-detective-lab.html' }
  ];
  // Class 9 Science, Chapter 6: Tissues
  const CH9_6 = [
    { t: '3d', ic: '🌱', n: 'Meristematic Tissue 3D', d: 'Apical, lateral aur intercalary meristem chuno aur dekho paudha lambai, motai ya patte ki lambai me kaise badhta hai.', e: 'Apical: length · Lateral: girth', u: A + 'meristem-3d.html' },
    { t: '3d', ic: '🪵', n: 'Plant Tissues 3D: Stem Cross-section', d: 'Tane ke cross-section me epidermis, parenchyma, collenchyma, sclerenchyma, xylem aur phloem par tap karo.', e: 'Simple · Complex · Protective tissues', u: A + 'plant-tissues-3d.html' },
    { t: '3d', ic: '💧', n: 'Xylem and Phloem 3D', d: 'Xylem se paani upar jaata hai aur phloem se khana patte se neeche. Transpiration se paani kheencha jaata hai.', e: 'Xylem: water ↑ · Phloem: food ↕', u: A + 'xylem-phloem-3d.html' },
    { t: '3d', ic: '🧫', n: 'Epithelial Tissue 3D', d: 'Squamous, cuboidal, columnar, ciliated aur glandular epithelium dekho. Har ek kahan milta hai aur kya karta hai.', e: 'Squamous · Cuboidal · Columnar · Ciliated', u: A + 'epithelial-tissue-3d.html' },
    { t: '3d', ic: '💪', n: 'Muscle Tissue 3D', d: 'Skeletal, smooth aur cardiac muscle ke fibres dekho aur contract karke dekho, chhote aur mote ho jaate hain.', e: 'Striated vs unstriated · voluntary vs involuntary', u: A + 'muscle-tissue-3d.html' },
    { t: 'lb', ic: '🍃', n: 'Stomata in a Leaf', d: 'Patte ki epidermis microscope me dekho. Paani me stomata khule rehte hain, namak ke ghol me guard cells sikud kar band kar dete hain.', e: 'Guard cells: turgid → open', u: A + 'stomata-lab.html' },
    { t: 'lb', ic: '🩸', n: 'Which Tube Carries Water?', d: 'Balsam ki daali ko laal syahi me rakho aur dekho xylem laal ho jaata hai. Cross-section me sirf xylem rangta hai.', e: 'Xylem carries water up', u: A + 'stem-dye-xylem-lab.html' },
    { t: 'lb', ic: '🔴', n: 'Blood: a Fluid Connective Tissue', d: 'Taiyaar blood slide microscope me dekho aur RBC, WBC, platelets aur plasma par tap karke pehchano.', e: 'RBC · WBC · Platelets · Plasma', u: A + 'blood-slide-lab.html' },
    { t: 'lb', ic: '🕵️', n: 'Tissue Detective', d: 'Description padho aur batao kaun sa tissue hai. 15 tissues me se 10 sawaal, 4 options aur score ke saath.', e: 'Plant and animal tissues quiz', u: A + 'tissue-detective-lab.html' },
    { t: 'lb', ic: '🧠', n: 'Neuron and Nerve Impulse', d: 'Neuron ke hisse label karo, stimulus do aur dekho impulse dendrite se axon tak jaakar muscle ko sikodta hai.', e: 'Dendrite → cell body → axon', u: A + 'neuron-tissue-lab.html' }
  ];
  // Class 9 Science, Chapter 7: Diversity in Living Organisms
  const CH9_7 = [
    { t: '3d', ic: '🪜', n: 'Classification Hierarchy 3D', d: 'Kingdom se species tak 7 levels ki seedhi par chadho. Insan, bagh ya aam ke naam har level par dekho aur samjho kaise group chhota hota jaata hai.', e: 'Kingdom → Phylum → Class → Order → Family → Genus → Species', u: A + 'classification-hierarchy-3d.html' },
    { t: '3d', ic: '🌍', n: 'Five Kingdoms 3D', d: 'Monera, Protista, Fungi, Plantae aur Animalia ka ek-ek model ghumakar dekho. Cell ka type aur khana kaise milta hai samjho.', e: 'Monera · Protista · Fungi · Plantae · Animalia', u: A + 'five-kingdoms-3d.html' },
    { t: '3d', ic: '🌲', n: 'Plant Kingdom 3D', d: 'Algae, moss, fern, pine aur phool wale paudhe ko dekho. Kisme jad, tana, patta, vascular tissue aur beej hain.', e: 'Thallophyta · Bryophyta · Pteridophyta · Gymnosperms · Angiosperms', u: A + 'plant-kingdom-3d.html' },
    { t: '3d', ic: '🐙', n: 'Animal Kingdom 3D: Invertebrate Phyla', d: 'Sponge se starfish tak 8 phyla ke model dekho. Symmetry, body plan aur examples samjho.', e: 'Porifera · Coelenterata · Annelida · Arthropoda · Mollusca ...', u: A + 'animal-phyla-3d.html' },
    { t: '3d', ic: '🐸', n: 'Vertebrate Classes 3D: Heart and Skin', d: 'Machhli, ubhayachar, sarisrip, pakshi aur stanpayi ke dil ke chambers aur skin ka covering dekho.', e: '2 · 3 · 3 · 4 · 4 chambers', u: A + 'vertebrate-classes-3d.html' },
    { t: 'lb', ic: '🔑', n: 'Identify an Animal with a Key', d: 'Ek anjaan janwar chuno aur yes/no sawaalon wali dichotomous key se uska group pata karo.', e: 'Dichotomous key', u: A + 'dichotomous-key-lab.html' },
    { t: 'lb', ic: '🏷️', n: 'Writing a Scientific Name', d: 'Genus aur species ko sahi tarah likho: genus capital se, species small letter se, aur italic ya underline ke saath.', e: 'Homo sapiens', u: A + 'binomial-name-lab.html' },
    { t: 'lb', ic: '🌾', n: 'Monocot or Dicot?', d: 'Beej, patta, jad aur phool dekho aur paudhe ko monocot ya dicot me daalo.', e: '1 vs 2 cotyledons', u: A + 'monocot-dicot-lab.html' },
    { t: 'lb', ic: '🪜', n: 'Build the Taxonomy Ladder', d: 'Insan, bagh, billi ya aam ke 7 naam sahi kram me tap karo aur seedhi poori karo.', e: 'Biggest group first', u: A + 'taxonomy-ladder-lab.html' },
    { t: 'lb', ic: '🕵️', n: 'Kingdom Detective', d: 'Clue padho aur batao kaun sa kingdom ya group hai. 18 groups me se 10 sawaal, score ke saath.', e: 'Kingdoms, plant groups, animal groups', u: A + 'kingdom-detective-lab.html' }
  ];
  // Class 9 Science, Chapter 8: Motion
  const CH9_8 = [
    { t: '3d', ic: '📏', n: 'Distance and Displacement 3D', d: 'Seedhe, sameekon, aana-jaana aur gol track par chalo. Distance aur displacement ke fark ko live dekho.', e: 'Distance ≥ displacement', u: A + 'distance-displacement-3d.html' },
    { t: '3d', ic: '🚗', n: 'Speed and Velocity 3D', d: 'Same speed, alag velocity: gol track par gaadi ki speed wahi rehti hai par velocity ki disha badalti rehti hai.', e: 'Speed = distance ÷ time · Velocity = displacement ÷ time', u: A + 'speed-velocity-3d.html' },
    { t: '3d', ic: '🏎️', n: 'Acceleration 3D', d: 'Acceleration aur shuruaati speed slider se badlo aur dekho gaadi tez hoti hai, ruki rehti hai ya dheemi hoti hai.', e: 'a = (v − u) ÷ t', u: A + 'acceleration-3d.html' },
    { t: '3d', ic: '🧮', n: 'Equations of Motion 3D', d: 'u, a aur t chuno aur teeno equations se v aur s nikalte dekho. Gaadi usi position par pahunchti hai.', e: 'v = u + at · s = ut + ½at² · v² = u² + 2as', u: A + 'equations-of-motion-3d.html' },
    { t: '3d', ic: '🔄', n: 'Uniform Circular Motion 3D', d: 'Gol ghumti gend ki velocity aur acceleration ke teer dekho. Speed wahi, par velocity badalti hai.', e: 'a = v² ÷ r towards the centre', u: A + 'circular-motion-3d.html' },
    { t: 'lb', ic: '📈', n: 'Distance-Time Graph', d: 'Gaadi chalate hue live distance-time graph banta dekho. Slope hi speed hai.', e: 'Slope = speed', u: A + 'distance-time-graph-lab.html' },
    { t: 'lb', ic: '📉', n: 'Velocity-Time Graph', d: 'Velocity-time graph ki slope se acceleration aur neeche ke area se displacement nikalo.', e: 'Slope = a · Area = displacement', u: A + 'velocity-time-graph-lab.html' },
    { t: 'lb', ic: '🛣️', n: 'Average Speed of a Journey', d: 'Alag-alag hisson wali yatra chuno aur kul distance ÷ kul time se average speed nikalo.', e: 'Average speed = total distance ÷ total time', u: A + 'average-speed-lab.html' },
    { t: 'lb', ic: '⛰️', n: 'A Ball on a Slope (Galileo)', d: 'Dhalan par gend chhodo, 4 nishaan par time naapo aur dekho s ÷ t² hamesha same rehta hai.', e: 's ∝ t²', u: A + 'inclined-plane-lab.html' },
    { t: 'lb', ic: '🕵️', n: 'Graph Detective', d: 'Distance-time aur velocity-time graph dekho aur batao gaadi kaise chal rahi hai. 10 sawaal, score ke saath.', e: 'Read the graph', u: A + 'graph-detective-lab.html' }
  ];
  // Class 9 Science, Chapter 9: Force and Laws of Motion
  const CH9_9 = [
    { t: '3d', ic: '⚖️', n: 'Balanced and Unbalanced Forces 3D', d: 'Bayen aur dayen taraf ka bal slider se badlo. Barabar bal par block ruka rehta hai, alag bal par tez hota hai.', e: 'Net force = 0 → no change', u: A + 'forces-balance-3d.html' },
    { t: '3d', ic: '🚌', n: 'Inertia 3D (First Law)', d: 'Bus ke yatri, card par rakha sikka aur bhaari-halka block dekho. Inertia kab dikhti hai samjho.', e: 'Inertia of rest and of motion', u: A + 'inertia-3d.html' },
    { t: '3d', ic: '🧱', n: "Newton's Second Law 3D: F = ma", d: 'Bal aur mass slider se badlo aur grey reference block se race dekho. Zyada bal ya kam mass se acceleration zyada.', e: 'F = ma · p = mv', u: A + 'second-law-3d.html' },
    { t: '3d', ic: '🚀', n: "Newton's Third Law 3D", d: 'Do skater, bandook aur goli, aur rocket: har jagah bal ki jodi barabar aur ulti dikhti hai.', e: 'Action = −Reaction', u: A + 'third-law-3d.html' },
    { t: '3d', ic: '💥', n: 'Conservation of Momentum 3D', d: 'Do gaadiyon ko takrao: tak ke baad ya chipak kar. Takkar ke pehle aur baad ka kul momentum barabar rehta hai.', e: 'm₁u₁ + m₂u₂ = m₁v₁ + m₂v₂', u: A + 'momentum-collision-3d.html' },
    { t: 'lb', ic: '🛒', n: 'Force, Mass and Acceleration of a Trolley', d: 'Trolley ko alag bal aur alag mass ke saath kheencho aur table me dekho a ∝ F aur a ∝ 1/m.', e: 'a ∝ F · a ∝ 1/m', u: A + 'trolley-force-mass-lab.html' },
    { t: 'lb', ic: '🎈', n: 'Balloon Rocket', d: 'Gubbare ko ud kar string par chhodo. Hawa peeche, gubbara aage: action-reaction. Bada gubbara zyada door jaata hai.', e: 'Action and reaction', u: A + 'balloon-rocket-lab.html' },
    { t: 'lb', ic: '🪙', n: 'Inertia of a Coin on a Card', d: 'Card ko jhatke se hataao to sikka gilas me girta hai. Dheere kheencho to sikka saath chala jaata hai.', e: 'Inertia of rest', u: A + 'card-coin-inertia-lab.html' },
    { t: 'lb', ic: '🏏', n: 'Catching a Fast Cricket Ball', d: 'Haath peeche kheenchne se ball rukne me zyada time lagta hai aur bal 10 guna kam lagta hai.', e: 'F = Δp ÷ Δt', u: A + 'cricket-catch-lab.html' },
    { t: 'lb', ic: '🕵️', n: 'Which Law of Motion?', d: 'Sthiti padho aur batao pehla, doosra, teesra niyam ya momentum conservation. 14 me se 10 sawaal.', e: 'Laws of motion quiz', u: A + 'newton-laws-detective-lab.html' }
  ];
  // Class 9 Science, Chapter 10: Gravitation
  const CH9_10 = [
    { t: '3d', ic: '🌍', n: 'Universal Law of Gravitation 3D', d: 'Do gend ke mass aur doori slider se badlo. Doori double karne par bal chauthai ho jaata hai. Prithvi-Chandrama ka bal bhi dekho.', e: 'F = G m₁m₂ ÷ r²', u: A + 'gravitation-law-3d.html' },
    { t: '3d', ic: '🪶', n: 'Free Fall 3D', d: 'Pathar aur pankh hawa me alag girte hain, vacuum me saath. Bhaari aur halki gend bhi saath girti hain. g = 9.8 m/s².', e: 'v = gt · s = ½gt²', u: A + 'free-fall-3d.html' },
    { t: '3d', ic: '⚖️', n: 'Mass and Weight 3D', d: 'Prithvi, Chandrama, Mangal aur Brihaspati par weight badalta hai par mass nahi. Spring balance aur beam balance dono dekho.', e: 'W = mg', u: A + 'mass-weight-3d.html' },
    { t: '3d', ic: '🧱', n: 'Thrust and Pressure 3D', d: 'Eent ko chapti, side aur khadi rakho aur dekho ret me kitni dhansti hai. Chhota area, zyada pressure.', e: 'P = F ÷ A (Pa = N/m²)', u: A + 'pressure-3d.html' },
    { t: '3d', ic: '🛟', n: 'Buoyancy 3D: Archimedes’ Principle', d: 'Cork, lakdi, barf, aluminium aur loha paani ya namak ke paani me daalo. Floating ya sinking aur bouyant force dekho.', e: 'Density < liquid → floats', u: A + 'buoyancy-3d.html' },
    { t: 'lb', ic: '⏱️', n: 'Measuring g by Dropping a Ball', d: 'Gend ko 1, 2, 4 aur 8 m se girao, time naapo aur g = 2h ÷ t² nikalo. Har baar 9.8.', e: 'g = 2h ÷ t²', u: A + 'free-fall-timer-lab.html' },
    { t: 'lb', ic: '🏺', n: "Archimedes' Principle", d: 'Eureka can me vastu daalo. Weight me kami = bahar nikle paani ka weight.', e: 'Loss of weight = weight of displaced water', u: A + 'archimedes-lab.html' },
    { t: 'lb', ic: '🔩', n: 'Relative Density of a Solid', d: 'Aluminium, loha, peetal ya taamba hawa aur paani me tolo aur relative density nikalo.', e: 'RD = W₁ ÷ (W₁ − W₂)', u: A + 'relative-density-lab.html' },
    { t: 'lb', ic: '🥚', n: 'Float or Sink?', d: 'Pehle andaza lagao ki cheez tairegi ya doobegi, phir dekho. Namak ke paani me ande ka kya hota hai?', e: 'Compare the densities', u: A + 'float-or-sink-lab.html' },
    { t: 'lb', ic: '🕵️', n: 'Gravitation Detective', d: 'Sthiti padho aur batao gravitation, free fall, mass-weight, pressure ya buoyancy. 15 me se 10 sawaal.', e: 'Gravitation quiz', u: A + 'gravitation-detective-lab.html' }
  ];
  const CH12C_1 = [
    { t: '3d', ic: '', n: 'Osmosis and Reverse Osmosis 3D', d: 'Concentration, solute aur pressure badlo, osmotic pressure dekho.', e: 'π = iCRT', u: A + 'osmosis-12-3d.html' }
  ];
  const CH12C_2 = [
    { t: '3d', ic: '', n: 'Daniell Cell 3D', d: 'Salt bridge lagao, concentration badlo aur cell voltage dekho.', e: 'Zn + Cu²⁺ → Zn²⁺ + Cu', u: A + 'daniell-cell-3d.html' },
    { t: '3d', ic: '', n: 'Water Electrolysis 3D', d: 'Current set karo, H₂ aur O₂ jama hote dekho.', e: '2H₂O → 2H₂ + O₂', u: A + 'electrolysis-3d.html' }
  ];
  const CH12C_3 = [
    { t: '3d', ic: '', n: 'Collision Theory 3D', d: 'Temperature badlo ya catalyst dalo, reaction ki speed dekho.', e: 'Activation energy', u: A + 'kinetics-3d.html' }
  ];
  const CH12C_4 = [
    { t: '3d', ic: '', n: 'KMnO₄ Titration 3D', d: 'Titration karke end point pehchano.', e: 'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O', u: A + 'kmno4-titration-3d.html' }
  ];
  const CH12C_5 = [
    { t: '3d', ic: '', n: 'Coordination Compounds 3D', d: 'Complex chuno: shape, hybridisation aur magnetism dekho.', e: 'Isomerism and shapes', u: A + 'coordination-3d.html' }
  ];
  const CH12C_6 = [
    { t: '3d', ic: '', n: 'SN1 and SN2 Reactions 3D', d: 'Backside attack, inversion aur carbocation dekho.', e: 'SN1 / SN2', u: A + 'sn-reaction-3d.html' }
  ];
  const CH12C_7 = [
    { t: '3d', ic: '', n: 'Organic Molecules 3D', d: 'Ball and stick models ghumakar dekho.', e: 'Ethanol, phenol and more', u: A + 'organic-3d.html' }
  ];
  const CH12C_8 = [
    { t: 'lb', ic: '', n: 'Organic Tests 3D', d: 'Tollens, Fehling, iodoform aur NaHCO₃ test karo.', e: 'Functional group tests', u: A + 'organic-tests-3d.html' }
  ];
  const CH12C_10 = [
    { t: '3d', ic: '', n: 'DNA Double Helix 3D', d: 'Base pair dabao aur hydrogen bonds dekho.', e: 'A=T, G≡C', u: A + 'dna-3d.html' }
  ];
  // Class 12 labs with no chapter in the app yet: listed on the public /videos-and-labs/ page.
  g.LAB_EXTRA = [
    ['Class 12 Chemistry: more 3D labs', [
      { t: '3d', ic: '', n: 'Unit Cell 3D', d: 'Simple cubic, BCC aur FCC.', e: 'Solid state', u: A + 'unit-cell-3d.html' },
      { t: 'lb', ic: '', n: 'Flame Test 3D', d: 'Flame ka rang dekhkar cation pehchano.', e: 'Salt analysis', u: A + 'flame-test-3d.html' }
    ]],
    ['Class 12 Physics 3D labs', [
      { t: '3d', ic: '', n: 'Electric Field Lines 3D', d: '', e: '', u: A + 'electric-field-3d.html' },
      { t: '3d', ic: '', n: 'Equipotential Surfaces 3D', d: '', e: '', u: A + 'equipotential-3d.html' },
      { t: '3d', ic: '', n: 'Current Electricity 3D', d: '', e: '', u: A + 'current-electricity-3d.html' },
      { t: '3d', ic: '', n: 'Magnetic Field of a Current 3D', d: '', e: '', u: A + 'magnetic-field-3d.html' },
      { t: '3d', ic: '', n: 'AC Generator 3D', d: '', e: '', u: A + 'ac-generator-3d.html' },
      { t: '3d', ic: '', n: 'Electromagnetic Waves 3D', d: '', e: '', u: A + 'em-waves-3d.html' },
      { t: '3d', ic: '', n: 'Ray Optics 3D', d: '', e: '', u: A + 'ray-optics-3d.html' },
      { t: '3d', ic: '', n: "Young's Double Slit 3D", d: '', e: '', u: A + 'double-slit-3d.html' },
      { t: '3d', ic: '', n: 'Photoelectric Effect 3D', d: '', e: '', u: A + 'photoelectric-3d.html' },
      { t: '3d', ic: '', n: 'Bohr Model of Hydrogen 3D', d: '', e: '', u: A + 'bohr-model-3d.html' },
      { t: '3d', ic: '', n: 'p-n Junction Diode 3D', d: '', e: '', u: A + 'pn-junction-3d.html' }
    ]]
  ];
  const ITEMS = { 'c12-chemistry|1': CH12C_1, 'c12-chemistry|2': CH12C_2, 'c12-chemistry|3': CH12C_3, 'c12-chemistry|4': CH12C_4, 'c12-chemistry|5': CH12C_5, 'c12-chemistry|6': CH12C_6, 'c12-chemistry|7': CH12C_7, 'c12-chemistry|8': CH12C_8, 'c12-chemistry|10': CH12C_10, 'c9-science-as|1': CH9_1, 'c9-science|1': CH9_1, 'c9-science-as|2': CH9_2, 'c9-science|2': CH9_2, 'c9-science-as|3': CH9_3, 'c9-science|3': CH9_3, 'c9-science-as|4': CH9_4, 'c9-science|4': CH9_4, 'c9-science-as|5': CH9_5, 'c9-science|5': CH9_5, 'c9-science-as|6': CH9_6, 'c9-science|6': CH9_6, 'c9-science-as|7': CH9_7, 'c9-science|7': CH9_7, 'c9-science-as|8': CH9_8, 'c9-science|8': CH9_8, 'c9-science-as|9': CH9_9, 'c9-science|9': CH9_9,  'c10-science-as|1': CH10_1, 'c10-science|1': CH10_1, 'c10-science-as|2': CH10_2, 'c10-science|2': CH10_2, 'c10-science-as|3': CH10_3, 'c10-science|3': CH10_3, 'c10-science-as|4': CH10_4, 'c10-science|4': CH10_4, 'c10-science-as|5': CH10_5, 'c10-science|5': CH10_5, 'c10-science-as|6': CH10_6, 'c10-science|6': CH10_6, 'c10-science-as|7': CH10_7, 'c10-science|7': CH10_7, 'c10-science-as|8': CH10_8, 'c10-science|8': CH10_8, 'c10-science-as|9': CH10_9, 'c10-science|9': CH10_9, 'c10-science-as|10': CH10_10, 'c10-science|10': CH10_10, 'c10-science-as|11': CH10_11, 'c10-science|11': CH10_11, 'c10-science-as|12': CH10_12, 'c10-science|12': CH10_12, 'c10-science-as|13': CH10_13, 'c10-science|13': CH10_13, 'c10-science-as|14': CH10_14, 'c10-science|14': CH10_14, 'c10-science-as|15': CH10_15, 'c10-science|15': CH10_15, 'c10-science-as|16': CH10_16, 'c10-science|16': CH10_16 , 'c9-science-as|10': CH9_10, 'c9-science|10': CH9_10 };

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = () => { const u = g.orbitUser ? g.orbitUser() : null; return (u && u.uid) || ''; };
  const KEY = 'orbit.lab3d.';
  const readSeen = () => { try { const o = JSON.parse(g.localStorage.getItem(KEY + uid()) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } };
  const writeSeen = o => { try { g.localStorage.setItem(KEY + uid(), JSON.stringify(o)); } catch (e) { /* storage blocked */ } };
  const S = { flt: 'all', open: null, txt: {}, ld: {} };   // txt: fetched lab HTML by path, ld: paths being fetched
  const okUrl = u => /^\/lab\/[A-Za-z0-9._-]+\.html$/.test(u || '');
  // The lab page is shown with srcdoc plus a tiny script that tells this page its height (postMessage), so the frame grows to its content and has NO scrollbar of its own: only the Jonaki page scrolls.
  const FIT = '<style>html,body{overflow:hidden!important}</style><script>(function(){function s(){var h=Math.ceil(document.body.getBoundingClientRect().height);parent.postMessage({orbitLabH:h},"*")}addEventListener("load",s);addEventListener("resize",s);if(window.ResizeObserver)new ResizeObserver(s).observe(document.body);setInterval(s,500);s()})()<\/script>';
  const withFit = t => /<\/body>/i.test(t) ? t.replace(/<\/body>/i, FIT + '</body>') : t + FIT;
  // The lab page is a sandboxed srcdoc, so it cannot see the app's theme or language. Copy them in: the theme variables (light, dark, kid mode), the child's language and the low-data switch. public/lab/kit.css and kit.js use them.
  const THEME = ['--bg', '--card', '--tx', '--mut', '--ln', '--ans', '--on', '--onbg', '--hov'];
  // The lab speaks the course's medium: Assamese medium course -> Assamese, English medium course -> English (the course id ending -as is the fallback).
  const medLang = c => { const m = c && c.medium; return m === 'Assamese' || (!m && c && /-as$/.test(c.id || '')) ? 'as' : 'en'; };
  const LABV = Date.now().toString(36);   // fresh kit.css / kit.js on every app load
  function themed(t, c) {
    let css = '';
    try { const cs = g.getComputedStyle(g.document.body); THEME.forEach(k => { const v = cs.getPropertyValue(k).trim(); if (v && /^[#a-z0-9(),.% -]+$/i.test(v)) css += k + ':' + v + ';'; }); } catch (e) { /* keep the lab's own colours */ }
    const inj = '<script>window.ORBIT=' + JSON.stringify({ lang: medLang(c), low: !!(g.orbitLow && g.orbitLow()) }) + '<\/script>', sty = '<style>:root{' + css + '}</style>';
    t = t.replace(/(\/lab\/kit\.(?:css|js))(?=["'])/g, '$1?v=' + LABV);
    t = /<head[^>]*>/i.test(t) ? t.replace(/<head[^>]*>/i, m => m + inj) : inj + t;
    return /<\/head>/i.test(t) ? t.replace(/<\/head>/i, () => sty + '</head>') : sty + t;
  }
  function need(u) {
    if (S.txt[u] != null || S.ld[u]) return;
    S.ld[u] = 1;
    g.fetch(u, { credentials: 'same-origin', cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error('http ' + r.status); return r.text(); })
      .then(t => { S.txt[u] = t; }).catch(() => { S.txt[u] = ''; })
      .then(() => { delete S.ld[u]; if (S.open === u && typeof g.draw === 'function') g.draw(); });
  }
  const get = (c, ch) => (c && ch && ITEMS[c.id + '|' + ch.no]) || [];

  // the page body (index.html chLabPageHTML adds the Back row and the heading)
  function pageHTML(c, ch) {
    const all = get(c, ch);
    const cur = S.open && all.find(x => x.u === S.open);
    if (cur && okUrl(cur.u)) return `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin:10px 0"><button class="chip" data-lb="close" style="margin:0">← Wapas</button><b style="font-size:14px">${esc(cur.ic)} ${esc(cur.n)}</b></div>
${S.txt[cur.u] == null ? (need(cur.u), '<p class="mut">Lab load ho raha hai…</p>') : S.txt[cur.u] === '' ? '<p class="mut">Ye lab abhi khul nahi paya. Internet check karke dobara try karo.</p>' : `<iframe id="lab3d-frame" srcdoc="${esc(themed(S.txt[cur.u], c))}" title="${esc(cur.n)}" sandbox="allow-scripts" scrolling="no" style="display:block;width:100%;height:calc(100vh - 250px);height:calc(100dvh - 250px);min-height:480px;border:0;border-radius:12px;overflow:hidden;background:transparent"></iframe>`}`;
    if (!all.length) return '<p class="mut" style="margin-top:18px">Abhi is chapter ke 3D aur lab nahi hain.</p>';
    const seen = readSeen(), n = all.filter(x => seen[x.u]).length;
    const list = all.filter(x => S.flt === 'all' || x.t === S.flt);
    const chip = (f, t) => `<button class="chip" data-lb="flt" data-f="${f}" aria-pressed="${S.flt === f}">${t}</button>`;
    return `<p class="mut" style="margin:8px 0">Dekha: ${n} / ${all.length}</p>
      <div class="chips" role="group">${chip('all', 'Sab')}${chip('3d', '3D Model')}${chip('lb', 'Virtual Lab')}</div>
      ${list.map(x => `<div class="card" style="margin:10px 0"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span style="font-size:28px" aria-hidden="true">${esc(x.ic)}</span><b style="font-size:12px">${x.t === '3d' ? '3D' : 'LAB'}</b></div>
        <h2 class="sec" style="margin:4px 0 2px">${esc(x.n)}</h2><p class="mut" style="margin:0 0 4px;font-size:14px">${esc(x.d)}</p><p style="margin:0 0 8px;font-size:13px;font-weight:600">${esc(x.e)}</p>
        <div style="display:flex;gap:8px;align-items:center">${okUrl(x.u) ? `<button class="btn" data-lb="open" data-u="${esc(x.u)}" style="margin:0;flex:1;text-align:center">Kholo</button>` : '<button class="btn" disabled aria-disabled="true" style="margin:0;flex:1;opacity:.6">Jaldi aa raha hai</button>'}<button class="chip" data-lb="seen" data-u="${esc(x.u)}" aria-pressed="${!!seen[x.u]}" style="margin:0">${seen[x.u] ? '✓ Dekha' : 'Dekha?'}</button></div></div>`).join('')}`;
  }

  g.addEventListener('message', e => {
    const f = g.document.getElementById('lab3d-frame'), h = e.data && e.data.orbitLabH;
    if (!f || e.source !== f.contentWindow || typeof h !== 'number' || !isFinite(h)) return;
    f.style.height = Math.max(200, Math.min(4000, Math.ceil(h))) + 'px';
  });

  g.document.addEventListener('click', e => {
    const b = e.target && e.target.closest ? e.target.closest('[data-lb]') : null;
    if (!b) return;
    const a = b.dataset.lb, redraw = () => { if (typeof g.draw === 'function') g.draw(); };
    if (a === 'flt') { S.flt = b.dataset.f === '3d' || b.dataset.f === 'lb' ? b.dataset.f : 'all'; redraw(); }
    else if (a === 'seen') { const o = readSeen(); if (o[b.dataset.u]) delete o[b.dataset.u]; else o[b.dataset.u] = 1; writeSeen(o); redraw(); }
    else if (a === 'open') { if (!okUrl(b.dataset.u)) return; const o = readSeen(); o[b.dataset.u] = 1; writeSeen(o); S.open = b.dataset.u; redraw(); g.scrollTo && g.scrollTo(0, 0); }   // opening counts as seen; the prototype opens inside the app
    else if (a === 'close') { S.open = null; redraw(); }
  });

  g.LAB3D = { ITEMS, get, pageHTML, reset() { S.open = null; }, count: (c, ch) => get(c, ch).length, _state: S };
})();
