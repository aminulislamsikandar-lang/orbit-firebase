// public/lab3d.js - "Lab aur 3D" for a chapter: 3D models and virtual-lab prototypes the chapter menu (public/chmenu.js) opens on its own page (NAV.page 'chlab').
// ITEMS is the list per chapter, keyed "<course id>|<chapter no>". To add a new prototype later, push one more object into that chapter's list:
//   { t: '3d' | 'lb', ic: emoji, n: name, d: one line, e: equation or topic, u: link of the prototype }
// u is a path inside Orbit such as /lab/mg-ribbon.html (the prototype's single HTML file, copied into public/lab/). It opens INSIDE the app in an iframe (Kholo -> viewer with a Wapas button), never as an outside link.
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
  const ITEMS = { 'c10-science-as|1': CH10_1, 'c10-science|1': CH10_1, 'c10-science-as|2': CH10_2, 'c10-science|2': CH10_2, 'c10-science-as|3': CH10_3, 'c10-science|3': CH10_3, 'c10-science-as|4': CH10_4, 'c10-science|4': CH10_4, 'c10-science-as|5': CH10_5, 'c10-science|5': CH10_5, 'c10-science-as|6': CH10_6, 'c10-science|6': CH10_6, 'c10-science-as|7': CH10_7, 'c10-science|7': CH10_7, 'c10-science-as|8': CH10_8, 'c10-science|8': CH10_8, 'c10-science-as|9': CH10_9, 'c10-science|9': CH10_9, 'c10-science-as|10': CH10_10, 'c10-science|10': CH10_10, 'c10-science-as|11': CH10_11, 'c10-science|11': CH10_11, 'c10-science-as|12': CH10_12, 'c10-science|12': CH10_12, 'c10-science-as|13': CH10_13, 'c10-science|13': CH10_13, 'c10-science-as|14': CH10_14, 'c10-science|14': CH10_14, 'c10-science-as|15': CH10_15, 'c10-science|15': CH10_15, 'c10-science-as|16': CH10_16, 'c10-science|16': CH10_16 };

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = () => { const u = g.orbitUser ? g.orbitUser() : null; return (u && u.uid) || ''; };
  const KEY = 'orbit.lab3d.';
  const readSeen = () => { try { const o = JSON.parse(g.localStorage.getItem(KEY + uid()) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } };
  const writeSeen = o => { try { g.localStorage.setItem(KEY + uid(), JSON.stringify(o)); } catch (e) { /* storage blocked */ } };
  const S = { flt: 'all', open: null, txt: {}, ld: {} };   // txt: fetched lab HTML by path, ld: paths being fetched
  const okUrl = u => /^\/lab\/[A-Za-z0-9._-]+\.html$/.test(u || '');
  // The lab page is shown with srcdoc plus a tiny script that tells this page its height (postMessage), so the frame grows to its content and has NO scrollbar of its own: only the Orbit page scrolls.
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
