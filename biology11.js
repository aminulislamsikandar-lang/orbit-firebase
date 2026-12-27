// Class 11 Biology (NCERT, English medium). Question ids start with ch11b<chapter>-. Ready answers: public/answers-bio11.js.
// Exercise questions are written in our own words; numbers match the NCERT book.
const Q = (id, no, label, text, extra = {}) => ({ id, no, label, text, ...extra });
const sec = (title, video, qs) => ({ title, questions: qs.map(q => ({ video, ...q })) });

module.exports = {
  id: 'c11-biology',
  subject: 'Biology',
  class: 11,
  chapters: [
    {
      no: 1, title: 'The Living World', kind: 'Chapter 1',
      context: "Class 11 Biology (NCERT) Chapter 1, The Living World. About 1.7-1.8 million species are known. Nomenclature (ICBN for plants, ICZN for animals), identification, classification and taxonomy; systematics includes evolutionary relationships. Binomial nomenclature (Linnaeus): genus capitalised, specific epithet small, italics. Hierarchy: species, genus, family, order, class, phylum/division, kingdom. Taxon = unit of classification. Examples: Mangifera indica, Panthera leo, Homo sapiens.",
      sections: [
        sec('Exercises', 'the living world class 11 biology', [
          Q('ch11b1-1', 1, '1.1', "Why do we classify living organisms?"),
          Q('ch11b1-2', 2, '1.2', "Why do systems of classification keep changing?"),
          Q('ch11b1-3', 3, '1.3', "Which criteria would you choose to classify the people you meet often?"),
          Q('ch11b1-4', 4, '1.4', "What do we learn by identifying individuals and populations?"),
          Q('ch11b1-5', 5, '1.5', "Which is the correctly written scientific name of mango?", { parts: ["(a) Mangifera Indica", "(b) Mangifera indica"] }),
          Q('ch11b1-6', 6, '1.6', "What is a taxon? Give examples of taxa at different levels."),
          Q('ch11b1-7', 7, '1.7', "Which of these sequences of taxonomic categories is correct?", { parts: ["(a) Species → Order → Phylum → Kingdom", "(b) Genus → Species → Order → Kingdom", "(c) Species → Genus → Order → Phylum"] }),
          Q('ch11b1-8', 8, '1.8', "Collect the accepted meanings of the word \"species\". Compare its meaning in higher plants and animals with that in bacteria."),
          Q('ch11b1-9', 9, '1.9', "Define the following terms.", { parts: ["(i) Phylum", "(ii) Class", "(iii) Family", "(iv) Order", "(v) Genus"] }),
          Q('ch11b1-10', 10, '1.10', "Show the taxonomic hierarchy with one plant and one animal example.")
        ])
      ]
    },
    {
      no: 2, title: 'Biological Classification', kind: 'Chapter 2',
      context: "Class 11 Biology (NCERT) Chapter 2, Biological Classification. Whittaker five kingdoms (Monera, Protista, Fungi, Plantae, Animalia) by cell structure, body organisation, nutrition, reproduction, phylogeny. Monera: archaebacteria, eubacteria, cyanobacteria, mycoplasma. Protista: chrysophytes, dinoflagellates, euglenoids, slime moulds, protozoans. Fungi: chitin wall, hyphae; phyco-, asco-, basidio-, deuteromycetes. Viruses (DNA or RNA, capsid), viroids (free RNA), prions, lichens.",
      sections: [
        sec('Exercises', 'biological classification class 11 biology', [
          Q('ch11b2-1', 1, '2.1', "How have systems of classification changed over time?"),
          Q('ch11b2-2', 2, '2.2', "State two economically important uses of each group.", { parts: ["(a) Heterotrophic bacteria", "(b) Archaebacteria"] }),
          Q('ch11b2-3', 3, '2.3', "What is the cell wall of diatoms like?"),
          Q('ch11b2-4', 4, '2.4', "What do the terms \"algal bloom\" and \"red tide\" mean?"),
          Q('ch11b2-5', 5, '2.5', "How do viroids differ from viruses?"),
          Q('ch11b2-6', 6, '2.6', "Describe briefly the four major groups of protozoans."),
          Q('ch11b2-7', 7, '2.7', "Plants are autotrophic. Name some plants that are partially heterotrophic."),
          Q('ch11b2-8', 8, '2.8', "What do the terms phycobiont and mycobiont mean?"),
          Q('ch11b2-9', 9, '2.9', "Compare the classes of Kingdom Fungi.", { parts: ["(i) Mode of nutrition", "(ii) Mode of reproduction"] }),
          Q('ch11b2-10', 10, '2.10', "What are the characteristic features of euglenoids?"),
          Q('ch11b2-11', 11, '2.11', "Write briefly about the structure and genetic material of viruses, and name four viral diseases."),
          Q('ch11b2-12', 12, '2.12', "Discuss: are viruses living or non-living?")
        ])
      ]
    },
    {
      no: 3, title: 'Plant Kingdom', kind: 'Chapter 3',
      context: "Class 11 Biology (NCERT) Chapter 3, Plant Kingdom. Algae: Chlorophyceae, Phaeophyceae, Rhodophyceae (pigments, stored food, flagella). Bryophytes: liverworts, mosses; dominant gametophyte. Pteridophytes: dominant sporophyte, vascular tissue, prothallus, heterospory in Selaginella and Salvinia. Gymnosperms: naked ovules, cones, heterosporous. Angiosperms: flowers, fruits, dicots and monocots. Meiosis forms spores in sporophytes.",
      sections: [
        sec('Exercises', 'plant kingdom class 11 biology', [
          Q('ch11b3-1', 1, '3.1', "What is the basis of classification of algae?"),
          Q('ch11b3-2', 2, '3.2', "When and where does reduction division (meiosis) take place in the life cycle of these plants?", { parts: ["(a) Liverwort", "(b) Moss", "(c) Fern", "(d) Gymnosperm", "(e) Angiosperm"] }),
          Q('ch11b3-3', 3, '3.3', "Name three plant groups that have archegonia and describe the life cycle of one of them."),
          Q('ch11b3-4', 4, '3.4', "State the ploidy of each.", { parts: ["(a) Protonemal cell of a moss", "(b) Primary endosperm nucleus of a dicot", "(c) Leaf cell of a moss", "(d) Prothallus cell of a fern", "(e) Gemma cell of Marchantia", "(f) Meristem cell of a monocot", "(g) Ovum of a liverwort", "(h) Zygote of a fern"] }),
          Q('ch11b3-5', 5, '3.5', "Write a note on the economic importance of algae and gymnosperms."),
          Q('ch11b3-6', 6, '3.6', "Gymnosperms and angiosperms both bear seeds. Why are they classified separately?"),
          Q('ch11b3-7', 7, '3.7', "What is heterospory? Comment on its significance and give two examples."),
          Q('ch11b3-8', 8, '3.8', "Explain these terms with examples.", { parts: ["(i) Protonema", "(ii) Antheridium", "(iii) Archegonium", "(iv) Diplontic", "(v) Sporophyll", "(vi) Isogamy"] }),
          Q('ch11b3-9', 9, '3.9', "Differentiate between the following.", { parts: ["(i) Red algae and brown algae", "(ii) Liverworts and mosses", "(iii) Homosporous and heterosporous pteridophytes"] }),
          Q('ch11b3-10', 10, '3.10', "Match the organisms with their groups.", { parts: ["(a) Chlamydomonas", "(b) Cycas", "(c) Selaginella", "(d) Sphagnum", "Groups: (i) Moss, (ii) Pteridophyte, (iii) Algae, (iv) Gymnosperm"] }),
          Q('ch11b3-11', 11, '3.11', "Describe the important characteristics of gymnosperms.")
        ])
      ]
    },
    {
      no: 4, title: 'Animal Kingdom', kind: 'Chapter 4',
      context: "Class 11 Biology (NCERT) Chapter 4, Animal Kingdom. Basis: level of organisation, symmetry, diploblastic/triploblastic, coelom, segmentation, notochord. Phyla: Porifera, Cnidaria, Ctenophora, Platyhelminthes, Aschelminthes, Annelida, Arthropoda, Mollusca, Echinodermata, Hemichordata, Chordata. Vertebrate classes: Cyclostomata, Chondrichthyes, Osteichthyes, Amphibia, Reptilia, Aves, Mammalia.",
      sections: [
        sec('Exercises', 'animal kingdom class 11 biology', [
          Q('ch11b4-1', 1, '4.1', "What difficulties would you face in classifying animals if common fundamental features were ignored?"),
          Q('ch11b4-2', 2, '4.2', "What steps would you follow to classify a specimen?"),
          Q('ch11b4-3', 3, '4.3', "How useful is the study of the body cavity and coelom in classifying animals?"),
          Q('ch11b4-4', 4, '4.4', "Distinguish between intracellular and extracellular digestion."),
          Q('ch11b4-5', 5, '4.5', "What is the difference between direct and indirect development?"),
          Q('ch11b4-6', 6, '4.6', "What special features do parasitic platyhelminthes show?"),
          Q('ch11b4-7', 7, '4.7', "Why do you think arthropods form the largest group of the animal kingdom?"),
          Q('ch11b4-8', 8, '4.8', "Which group is characterised by a water vascular system?", { parts: ["(a) Porifera", "(b) Ctenophora", "(c) Echinodermata", "(d) Chordata"] }),
          Q('ch11b4-9', 9, '4.9', "\"All vertebrates are chordates but all chordates are not vertebrates.\" Justify."),
          Q('ch11b4-10', 10, '4.10', "How important is the air bladder in fishes?"),
          Q('ch11b4-11', 11, '4.11', "Which modifications help birds to fly?"),
          Q('ch11b4-12', 12, '4.12', "Can an oviparous and a viviparous mother produce equal numbers of eggs or young ones? Why?"),
          Q('ch11b4-13', 13, '4.13', "In which of these is body segmentation first observed?", { parts: ["(a) Platyhelminthes", "(b) Aschelminthes", "(c) Annelida", "(d) Arthropoda"] }),
          Q('ch11b4-14', 14, '4.14', "Match the following.", { parts: ["(a) Operculum", "(b) Parapodia", "(c) Scales", "(d) Comb plates", "(e) Radula", "(f) Hairs", "(g) Choanocytes", "(h) Gill slits", "Options: (i) Ctenophora, (ii) Mollusca, (iii) Porifera, (iv) Reptilia, (v) Annelida, (vi) Cyclostomata and Chondrichthyes, (vii) Mammalia, (viii) Osteichthyes"] }),
          Q('ch11b4-15', 15, '4.15', "List some animals that are parasites of human beings.")
        ])
      ]
    },
    {
      no: 5, title: 'Morphology of Flowering Plants', kind: 'Chapter 5',
      context: "Class 11 Biology (NCERT) Chapter 5, Morphology of Flowering Plants. Root, stem, leaf, venation, phyllotaxy, inflorescence (racemose, cymose), flower and its whorls, aestivation, placentation, fruit (drupe), seed (dicot, monocot), floral formula, family Solanaceae.",
      sections: [
        sec('Exercises', 'morphology of flowering plants class 11 biology', [
          Q('ch11b5-1', 1, '5.1', "How does a pinnately compound leaf differ from a palmately compound leaf?"),
          Q('ch11b5-2', 2, '5.2', "Explain the different types of phyllotaxy with examples."),
          Q('ch11b5-3', 3, '5.3', "Define the following terms.", { parts: ["(a) Aestivation", "(b) Placentation", "(c) Actinomorphic", "(d) Zygomorphic", "(e) Superior ovary", "(f) Perigynous flower", "(g) Epipetalous stamen"] }),
          Q('ch11b5-4', 4, '5.4', "Differentiate between the following.", { parts: ["(a) Racemose and cymose inflorescence", "(b) Apocarpous and syncarpous ovary"] }),
          Q('ch11b5-5', 5, '5.5', "Draw labelled diagrams of the following.", { parts: ["(i) Gram seed", "(ii) V.S. of maize seed"] }),
          Q('ch11b5-6', 6, '5.6', "Write a semi-technical description of one flower of the family Solanaceae and give its floral diagram."),
          Q('ch11b5-7', 7, '5.7', "Describe the types of placentation found in flowering plants."),
          Q('ch11b5-8', 8, '5.8', "What is a flower? Describe the parts of a typical angiosperm flower."),
          Q('ch11b5-9', 9, '5.9', "Define inflorescence and explain the basis of its different types."),
          Q('ch11b5-10', 10, '5.10', "Describe how floral parts are arranged according to their position on the thalamus.")
        ])
      ]
    },
    {
      no: 6, title: 'Anatomy of Flowering Plants', kind: 'Chapter 6',
      context: "Class 11 Biology (NCERT) Chapter 6, Anatomy of Flowering Plants. Tissue systems (epidermal, ground, vascular), stomata, open and closed vascular bundles, radial and conjoint; anatomy of dicot and monocot root and stem; dorsiventral and isobilateral leaf, bulliform cells.",
      sections: [
        sec('Exercises', 'anatomy of flowering plants class 11 biology', [
          Q('ch11b6-1', 1, '6.1', "Draw illustrations to show the anatomical differences between the following.", { parts: ["(a) Monocot root and dicot root", "(b) Monocot stem and dicot stem"] }),
          Q('ch11b6-2', 2, '6.2', "You cut a transverse section of a young stem and observe it under a microscope. How would you find out whether it is a monocot or a dicot stem?"),
          Q('ch11b6-3', 3, '6.3', "A transverse section shows (a) conjoint, scattered vascular bundles surrounded by sclerenchymatous bundle sheaths and (b) no phloem parenchyma. What will you identify it as?"),
          Q('ch11b6-4', 4, '6.4', "What is the stomatal apparatus? Explain the structure of stomata."),
          Q('ch11b6-5', 5, '6.5', "Name the three basic tissue systems of flowering plants and the tissues in each."),
          Q('ch11b6-6', 6, '6.6', "How is the study of plant anatomy useful to us?"),
          Q('ch11b6-7', 7, '6.7', "Describe the internal structure of a dorsiventral leaf.")
        ])
      ]
    },
    {
      no: 7, title: 'Structural Organisation in Animals', kind: 'Chapter 7',
      context: "Class 11 Biology (NCERT) Chapter 7, Structural Organisation in Animals. Tissue, organ, organ system; frog (Rana tigrina): morphology, digestive, respiratory, circulatory, excretory, nervous and reproductive systems.",
      sections: [
        sec('Exercises', 'structural organisation in animals class 11 biology', [
          Q('ch11b7-1', 1, '7.1', "Draw a neat diagram of the digestive system of the frog."),
          Q('ch11b7-2', 2, '7.2', "Mention the function of the ureters in the frog.")
        ])
      ]
    },
    {
      no: 8, title: 'Cell: The Unit of Life', kind: 'Chapter 8',
      context: "Class 11 Biology (NCERT) Chapter 8, Cell: The Unit of Life. Cell theory, prokaryotic and eukaryotic cells, cell envelope, fluid mosaic model, cell wall, endomembrane system, mitochondria, plastids, ribosomes, cytoskeleton, cilia and flagella, centrosome, nucleus, chromosomes, microbodies.",
      sections: [
        sec('Exercises', 'cell: the unit of life class 11 biology', [
          Q('ch11b8-1', 1, '8.1', "Which of the following is not correct?", { parts: ["(a) Robert Brown discovered the cell.", "(b) Schleiden and Schwann formulated the cell theory.", "(c) Virchow explained that cells are formed from pre-existing cells.", "(d) A unicellular organism carries out its life activities within a single cell."] }),
          Q('ch11b8-2', 2, '8.2', "New cells are generated from which of these?", { parts: ["(a) bacterial fermentation", "(b) regeneration of old cells", "(c) pre-existing cells", "(d) abiotic materials"] }),
          Q('ch11b8-3', 3, '8.3', "Match the columns.", { parts: ["(a) Cristae", "(b) Cisternae", "(c) Thylakoids", "Column II: (i) Flat membranous sacs in stroma, (ii) Infoldings in mitochondria, (iii) Disc-shaped sacs in Golgi apparatus"] }),
          Q('ch11b8-4', 4, '8.4', "Which of the following is correct?", { parts: ["(a) Cells of all living organisms have a nucleus.", "(b) Both animal and plant cells have a well defined cell wall.", "(c) In prokaryotes, there are no membrane bound organelles.", "(d) Cells are formed de novo from abiotic materials."] }),
          Q('ch11b8-5', 5, '8.5', "What is a mesosome in a prokaryotic cell? Mention its functions."),
          Q('ch11b8-6', 6, '8.6', "How do neutral solutes move across the plasma membrane? Can polar molecules cross it in the same way? If not, how are they transported?"),
          Q('ch11b8-7', 7, '8.7', "Name two double membrane bound cell organelles. Give their characteristics and functions, with labelled diagrams."),
          Q('ch11b8-8', 8, '8.8', "What are the characteristics of prokaryotic cells?"),
          Q('ch11b8-9', 9, '8.9', "Multicellular organisms have division of labour. Explain."),
          Q('ch11b8-10', 10, '8.10', "\"The cell is the basic unit of life.\" Discuss briefly."),
          Q('ch11b8-11', 11, '8.11', "What are nuclear pores? State their function."),
          Q('ch11b8-12', 12, '8.12', "Both lysosomes and vacuoles are endomembrane structures, yet their functions differ. Comment."),
          Q('ch11b8-13', 13, '8.13', "Describe the structure of the following with labelled diagrams.", { parts: ["(i) Nucleus", "(ii) Centrosome"] }),
          Q('ch11b8-14', 14, '8.14', "What is a centromere? How does its position form the basis of classification of chromosomes?")
        ])
      ]
    },
    {
      no: 9, title: 'Biomolecules', kind: 'Chapter 9',
      context: "Class 11 Biology (NCERT) Chapter 9, Biomolecules. Chemical composition of living tissue, amino acids, lipids, nitrogen bases and nucleotides, primary and secondary metabolites, proteins and their structure, polysaccharides, nucleic acids, enzymes, activation energy, factors, inhibition, classes and cofactors.",
      sections: [
        sec('Exercises', 'biomolecules class 11 biology', [
          Q('ch11b9-1', 1, '9.1', "What are macromolecules? Give examples."),
          Q('ch11b9-2', 2, '9.2', "What is meant by the tertiary structure of proteins?"),
          Q('ch11b9-3', 3, '9.3', "Write the structures of 10 interesting small molecular weight biomolecules. Find which industries obtain them by isolation and who buys them."),
          Q('ch11b9-4', 4, '9.4', "List proteins used as therapeutic agents and find other applications of proteins."),
          Q('ch11b9-5', 5, '9.5', "Explain the composition of a triglyceride."),
          Q('ch11b9-6', 6, '9.6', "Can you build models of biomolecules using ball and stick atomic models?"),
          Q('ch11b9-7', 7, '9.7', "Draw the structure of the amino acid alanine."),
          Q('ch11b9-8', 8, '9.8', "What are gums made of? Is Fevicol different?"),
          Q('ch11b9-9', 9, '9.9', "Find qualitative tests for proteins, fats and oils and amino acids, and test fruit juice, saliva, sweat and urine."),
          Q('ch11b9-10', 10, '9.10', "Compare the cellulose made by all plants with the paper made by humans."),
          Q('ch11b9-11', 11, '9.11', "Describe the important properties of enzymes.")
        ])
      ]
    },
    {
      no: 10, title: 'Cell Cycle and Cell Division', kind: 'Chapter 10',
      context: "Class 11 Biology (NCERT) Chapter 10, Cell Cycle and Cell Division. Cell cycle, G1, S, G2, G0, mitosis stages, cytokinesis, significance of mitosis, meiosis I and II, prophase I substages, synapsis, crossing over, chiasmata, significance of meiosis.",
      sections: [
        sec('Exercises', 'cell cycle and cell division class 11 biology', [
          Q('ch11b10-1', 1, '10.1', "What is the average cell cycle span of a mammalian cell?"),
          Q('ch11b10-2', 2, '10.2', "Distinguish cytokinesis from karyokinesis."),
          Q('ch11b10-3', 3, '10.3', "Describe the events that take place during interphase."),
          Q('ch11b10-4', 4, '10.4', "What is the G0 (quiescent) phase of the cell cycle?"),
          Q('ch11b10-5', 5, '10.5', "Why is mitosis called equational division?"),
          Q('ch11b10-6', 6, '10.6', "Name the stage of the cell cycle at which each event occurs.", { parts: ["(i) Chromosomes are moved to the spindle equator.", "(ii) The centromere splits and chromatids separate.", "(iii) Homologous chromosomes pair.", "(iv) Crossing over takes place between homologous chromosomes."] }),
          Q('ch11b10-7', 7, '10.7', "Describe the following and draw a diagram to illustrate your answer.", { parts: ["(a) Synapsis", "(b) Bivalent", "(c) Chiasmata"] }),
          Q('ch11b10-8', 8, '10.8', "How does cytokinesis in plant cells differ from that in animal cells?"),
          Q('ch11b10-9', 9, '10.9', "Give examples where the four daughter cells of meiosis are equal in size and where they are unequal."),
          Q('ch11b10-10', 10, '10.10', "Distinguish anaphase of mitosis from anaphase I of meiosis."),
          Q('ch11b10-11', 11, '10.11', "List the main differences between mitosis and meiosis."),
          Q('ch11b10-12', 12, '10.12', "What is the significance of meiosis?"),
          Q('ch11b10-13', 13, '10.13', "Discuss the following.", { parts: ["(i) Haploid insects and lower plants in which cell division occurs", "(ii) Some haploid cells in higher plants in which cell division does not occur"] }),
          Q('ch11b10-14', 14, '10.14', "Can there be mitosis without DNA replication in the S phase?"),
          Q('ch11b10-15', 15, '10.15', "Can there be DNA replication without cell division?"),
          Q('ch11b10-16', 16, '10.16', "Analyse how the number of chromosomes (N) and the DNA content (C) per cell change during the cell cycle.")
        ])
      ]
    },
    {
      no: 11, title: 'Photosynthesis in Higher Plants', kind: 'Chapter 11',
      context: "Class 11 Biology (NCERT) Chapter 11, Photosynthesis in Higher Plants. Early experiments, pigments, light reaction, photosystems, Z scheme, water splitting, cyclic and non-cyclic photophosphorylation, chemiosmosis, Calvin cycle, C4 pathway, photorespiration, limiting factors.",
      sections: [
        sec('Exercises', 'photosynthesis in higher plants class 11 biology', [
          Q('ch11b11-1', 1, '11.1', "By looking at a plant externally, can you tell whether it is C3 or C4? Why and how?"),
          Q('ch11b11-2', 2, '11.2', "Which internal structure tells you whether a plant is C3 or C4? Explain."),
          Q('ch11b11-3', 3, '11.3', "Only a few cells in a C4 plant carry out the Calvin cycle, yet these plants are highly productive. Why?"),
          Q('ch11b11-4', 4, '11.4', "RuBisCO acts both as carboxylase and oxygenase. Why does it carry out more carboxylation in C4 plants?"),
          Q('ch11b11-5', 5, '11.5', "If a plant had much chlorophyll b but no chlorophyll a, would it photosynthesise? Why do plants have chlorophyll b and other accessory pigments?"),
          Q('ch11b11-6', 6, '11.6', "Why does the colour of a leaf kept in the dark often become yellow or pale green? Which pigment is more stable?"),
          Q('ch11b11-7', 7, '11.7', "Compare leaves on the shady and sunny sides of the same plant. Which are darker green, and why?"),
          Q('ch11b11-8', 8, '11.8', "Study the graph of rate of photosynthesis against light intensity (textbook Figure 11.10): A is the steep rising part, B the bend, C the flat part, D the light intensity where the flat part begins and E the maximum rate. Answer the following.", { parts: ["(a) At which point or points (A, B or C) is light a limiting factor?", "(b) What could be the limiting factor in region A?", "(c) What do C and D represent?"] }),
          Q('ch11b11-9', 9, '11.9', "Compare the following.", { parts: ["(a) C3 and C4 pathways", "(b) Cyclic and non-cyclic photophosphorylation", "(c) Leaf anatomy of C3 and C4 plants"] })
        ])
      ]
    },
    {
      no: 12, title: 'Respiration in Plants', kind: 'Chapter 12',
      context: "Class 11 Biology (NCERT) Chapter 12, Respiration in Plants. Gas exchange in plants, glycolysis, fermentation, aerobic respiration, pyruvate oxidation, TCA cycle, ETS, oxidative phosphorylation, ATP balance sheet, amphibolic pathway, respiratory quotient.",
      sections: [
        sec('Exercises', 'respiration in plants class 11 biology', [
          Q('ch11b12-1', 1, '12.1', "Differentiate between the following.", { parts: ["(a) Respiration and combustion", "(b) Glycolysis and Krebs cycle", "(c) Aerobic respiration and fermentation"] }),
          Q('ch11b12-2', 2, '12.2', "What are respiratory substrates? Name the most common one."),
          Q('ch11b12-3', 3, '12.3', "Give a schematic representation of glycolysis."),
          Q('ch11b12-4', 4, '12.4', "What are the main steps in aerobic respiration? Where does it take place?"),
          Q('ch11b12-5', 5, '12.5', "Give a schematic overview of the Krebs cycle."),
          Q('ch11b12-6', 6, '12.6', "Explain the electron transport system (ETS)."),
          Q('ch11b12-7', 7, '12.7', "Distinguish between the following.", { parts: ["(a) Aerobic and anaerobic respiration", "(b) Glycolysis and fermentation", "(c) Glycolysis and citric acid cycle"] }),
          Q('ch11b12-8', 8, '12.8', "What assumptions are made in calculating the net gain of ATP?"),
          Q('ch11b12-9', 9, '12.9', "Discuss: \"The respiratory pathway is an amphibolic pathway.\""),
          Q('ch11b12-10', 10, '12.10', "Define RQ. What is its value for fats?"),
          Q('ch11b12-11', 11, '12.11', "What is oxidative phosphorylation?"),
          Q('ch11b12-12', 12, '12.12', "What is the significance of the step-wise release of energy in respiration?")
        ])
      ]
    },
    {
      no: 13, title: 'Plant Growth and Development', kind: 'Chapter 13',
      context: "Class 11 Biology (NCERT) Chapter 13, Plant Growth and Development. Growth, phases, growth rates, conditions, differentiation, dedifferentiation, redifferentiation, development, plasticity, plant growth regulators: auxins, gibberellins, cytokinins, ethylene, abscisic acid.",
      sections: [
        sec('Exercises', 'plant growth and development class 11 biology', [
          Q('ch11b13-1', 1, '13.1', "Define the following terms.", { parts: ["growth, differentiation, development, dedifferentiation, redifferentiation, determinate growth, meristem, growth rate"] }),
          Q('ch11b13-2', 2, '13.2', "Why is no single parameter good enough to show growth throughout the life of a flowering plant?"),
          Q('ch11b13-3', 3, '13.3', "Describe briefly.", { parts: ["(a) Arithmetic growth", "(b) Geometric growth", "(c) Sigmoid growth curve", "(d) Absolute and relative growth rates"] }),
          Q('ch11b13-4', 4, '13.4', "List the five main groups of natural plant growth regulators. Write a note on any one."),
          Q('ch11b13-5', 5, '13.5', "Why is abscisic acid also called the stress hormone?"),
          Q('ch11b13-6', 6, '13.6', "\"Both growth and differentiation in higher plants are open.\" Comment."),
          Q('ch11b13-7', 7, '13.7', "\"Both a short day plant and a long day plant can flower at the same time in a given place.\" Explain."),
          Q('ch11b13-8', 8, '13.8', "Which plant growth regulator would you use for each purpose?", { parts: ["(a) Induce rooting in a twig", "(b) Quickly ripen a fruit", "(c) Delay leaf senescence", "(d) Induce growth in axillary buds", "(e) Bolt a rosette plant", "(f) Induce immediate stomatal closure in leaves"] }),
          Q('ch11b13-9', 9, '13.9', "Would a defoliated plant respond to the photoperiodic cycle? Why?"),
          Q('ch11b13-10', 10, '13.10', "What would be expected to happen in each case?", { parts: ["(a) GA3 is applied to rice seedlings", "(b) Dividing cells stop differentiating", "(c) A rotten fruit gets mixed with unripe fruits", "(d) You forget to add cytokinin to the culture medium"] })
        ])
      ]
    },
    {
      no: 14, title: 'Breathing and Exchange of Gases', kind: 'Chapter 14',
      context: "Class 11 Biology (NCERT) Chapter 14, Breathing and Exchange of Gases. Respiratory organs, human respiratory system, mechanism of breathing, respiratory volumes and capacities, exchange of gases, transport of O2 and CO2, oxygen dissociation curve, regulation of respiration, disorders.",
      sections: [
        sec('Exercises', 'breathing and exchange of gases class 11 biology', [
          Q('ch11b14-1', 1, '14.1', "Define vital capacity. What is its significance?"),
          Q('ch11b14-2', 2, '14.2', "State the volume of air remaining in the lungs after normal breathing."),
          Q('ch11b14-3', 3, '14.3', "Diffusion of gases occurs in the alveolar region only and not in other parts of the respiratory system. Why?"),
          Q('ch11b14-4', 4, '14.4', "What are the major transport mechanisms for CO2? Explain."),
          Q('ch11b14-5', 5, '14.5', "How do pO2 and pCO2 of atmospheric air compare with those of alveolar air?", { parts: ["(i) pO2 lesser, pCO2 higher", "(ii) pO2 higher, pCO2 lesser", "(iii) pO2 higher, pCO2 higher", "(iv) pO2 lesser, pCO2 lesser"] }),
          Q('ch11b14-6', 6, '14.6', "Explain the process of inspiration under normal conditions."),
          Q('ch11b14-7', 7, '14.7', "How is respiration regulated?"),
          Q('ch11b14-8', 8, '14.8', "What is the effect of pCO2 on oxygen transport?"),
          Q('ch11b14-9', 9, '14.9', "What happens to the respiratory process in a man going up a hill?"),
          Q('ch11b14-10', 10, '14.10', "What is the site of gaseous exchange in an insect?"),
          Q('ch11b14-11', 11, '14.11', "Define oxygen dissociation curve. Can you suggest a reason for its sigmoid pattern?"),
          Q('ch11b14-12', 12, '14.12', "What is hypoxia? Gather information about it and discuss with your friends."),
          Q('ch11b14-13', 13, '14.13', "Distinguish between the following.", { parts: ["(a) IRV and ERV", "(b) Inspiratory capacity and expiratory capacity", "(c) Vital capacity and total lung capacity"] }),
          Q('ch11b14-14', 14, '14.14', "What is tidal volume? Find the approximate tidal volume of a healthy human in an hour.")
        ])
      ]
    },
    {
      no: 15, title: 'Body Fluids and Circulation', kind: 'Chapter 15',
      context: "Class 11 Biology (NCERT) Chapter 15, Body Fluids and Circulation. Plasma, formed elements, blood groups, Rh, coagulation, lymph, open and closed circulation, human heart, cardiac cycle, cardiac output, ECG, double circulation, regulation, disorders.",
      sections: [
        sec('Exercises', 'body fluids and circulation class 11 biology', [
          Q('ch11b15-1', 1, '15.1', "Name the components of the formed elements in blood and mention one major function of each."),
          Q('ch11b15-2', 2, '15.2', "What is the importance of plasma proteins?"),
          Q('ch11b15-3', 3, '15.3', "Match Column I with Column II.", { parts: ["(a) Eosinophils", "(b) RBC", "(c) AB group", "(d) Platelets", "(e) Systole", "Column II: (i) Coagulation, (ii) Universal recipient, (iii) Resist infections, (iv) Contraction of heart, (v) Gas transport"] }),
          Q('ch11b15-4', 4, '15.4', "Why is blood considered a connective tissue?"),
          Q('ch11b15-5', 5, '15.5', "What is the difference between lymph and blood?"),
          Q('ch11b15-6', 6, '15.6', "What is meant by double circulation? What is its significance?"),
          Q('ch11b15-7', 7, '15.7', "Write the differences between the following.", { parts: ["(a) Blood and lymph", "(b) Open and closed circulatory system", "(c) Systole and diastole", "(d) P-wave and T-wave"] }),
          Q('ch11b15-8', 8, '15.8', "Describe the evolutionary change in the pattern of the heart among vertebrates."),
          Q('ch11b15-9', 9, '15.9', "Why do we call our heart myogenic?"),
          Q('ch11b15-10', 10, '15.10', "Why is the sino-atrial node called the pacemaker of the heart?"),
          Q('ch11b15-11', 11, '15.11', "What is the significance of the atrio-ventricular node and atrio-ventricular bundle?"),
          Q('ch11b15-12', 12, '15.12', "Define cardiac cycle and cardiac output."),
          Q('ch11b15-13', 13, '15.13', "Explain heart sounds."),
          Q('ch11b15-14', 14, '15.14', "Draw a standard ECG and explain its segments.")
        ])
      ]
    },
    {
      no: 16, title: 'Excretory Products and their Elimination', kind: 'Chapter 16',
      context: "Class 11 Biology (NCERT) Chapter 16, Excretory Products and their Elimination. Nitrogenous wastes, excretory organs, human excretory system, nephron, urine formation, tubule functions, counter current mechanism, regulation (ADH, renin-angiotensin, ANF), micturition, other organs, disorders.",
      sections: [
        sec('Exercises', 'excretory products and their elimination class 11 biology', [
          Q('ch11b16-1', 1, '16.1', "Define glomerular filtration rate (GFR)."),
          Q('ch11b16-2', 2, '16.2', "Explain the autoregulatory mechanism of GFR."),
          Q('ch11b16-3', 3, '16.3', "State whether the following statements are true or false.", { parts: ["(a) Micturition is carried out by a reflex.", "(b) ADH helps in water elimination, making the urine hypotonic.", "(c) Protein-free fluid is filtered from blood plasma into the Bowman’s capsule.", "(d) Henle’s loop plays an important role in concentrating the urine.", "(e) Glucose is actively reabsorbed in the proximal convoluted tubule."] }),
          Q('ch11b16-4', 4, '16.4', "Give a brief account of the counter current mechanism."),
          Q('ch11b16-5', 5, '16.5', "Describe the role of liver, lungs and skin in excretion."),
          Q('ch11b16-6', 6, '16.6', "Explain micturition."),
          Q('ch11b16-7', 7, '16.7', "Match the items of Column I with those of Column II.", { parts: ["(a) Ammonotelism", "(b) Bowman’s capsule", "(c) Micturition", "(d) Uricotelism", "(e) ADH", "Column II: (i) Birds, (ii) Water reabsorption, (iii) Bony fish, (iv) Urinary bladder, (v) Renal tubule"] }),
          Q('ch11b16-8', 8, '16.8', "What is meant by osmoregulation?"),
          Q('ch11b16-9', 9, '16.9', "Why are terrestrial animals generally ureotelic or uricotelic, not ammonotelic?"),
          Q('ch11b16-10', 10, '16.10', "What is the significance of the juxta glomerular apparatus (JGA) in kidney function?"),
          Q('ch11b16-11', 11, '16.11', "Name the following.", { parts: ["(a) A chordate animal having flame cells as excretory structures", "(b) Cortical portions projecting between the medullary pyramids in the human kidney", "(c) A loop of capillary running parallel to Henle’s loop"] }),
          Q('ch11b16-12', 12, '16.12', "Fill in the gaps.", { parts: ["(a) The ascending limb of Henle’s loop is ____ to water whereas the descending limb is ____ to it.", "(b) Reabsorption of water from distal parts of the tubules is helped by the hormone ____.", "(c) Dialysis fluid contains all the constituents of plasma except ____.", "(d) A healthy adult excretes on average ____ g of urea per day."] })
        ])
      ]
    },
    {
      no: 17, title: 'Locomotion and Movement', kind: 'Chapter 17',
      context: "Class 11 Biology (NCERT) Chapter 17, Locomotion and Movement. Types of movement, muscle types, sarcomere, contractile proteins, sliding filament theory, red and white fibres, skeletal system, joints, disorders of muscles and bones.",
      sections: [
        sec('Exercises', 'locomotion and movement class 11 biology', [
          Q('ch11b17-1', 1, '17.1', "Draw a diagram of a sarcomere of skeletal muscle and show its different regions."),
          Q('ch11b17-2', 2, '17.2', "What is the sliding filament theory of muscle contraction?"),
          Q('ch11b17-3', 3, '17.3', "Describe the important steps in muscle contraction."),
          Q('ch11b17-4', 4, '17.4', "Say whether each statement is true or false. If false, correct it.", { parts: ["(a) Actin is present in the thin filament.", "(b) The H zone of a striated muscle fibre represents both thick and thin filaments.", "(c) The human skeleton has 206 bones.", "(d) There are 11 pairs of ribs in man.", "(e) The sternum is present on the ventral side of the body."] }),
          Q('ch11b17-5', 5, '17.5', "Write the differences between the following.", { parts: ["(a) Actin and myosin", "(b) Red and white muscles", "(c) Pectoral and pelvic girdle"] }),
          Q('ch11b17-6', 6, '17.6', "Match the items in Column I with those in Column II.", { parts: ["Column I: (a) Smooth muscle (b) Tropomyosin (c) Red muscle (d) Skull", "Column II: (i) Myoglobin (ii) Thin filament (iii) Sutures (iv) Involuntary"] }),
          Q('ch11b17-7', 7, '17.7', "What are the different types of movements shown by the cells of the human body?"),
          Q('ch11b17-8', 8, '17.8', "How would you tell a skeletal muscle apart from a cardiac muscle?"),
          Q('ch11b17-9', 9, '17.9', "Name the type of joint found between the following.", { parts: ["(a) Atlas and axis", "(b) Carpal and metacarpal of the thumb", "(c) Between phalanges", "(d) Femur and acetabulum", "(e) Between the cranial bones", "(f) Between the pubic bones in the pelvic girdle"] }),
          Q('ch11b17-10', 10, '17.10', "Fill in the blanks.", { parts: ["(a) All mammals (except a few) have ____ cervical vertebrae.", "(b) The number of phalanges in each human limb is ____.", "(c) The thin filament of a myofibril has 2 F actins and two other proteins, ____ and ____.", "(d) In a muscle fibre Ca++ is stored in the ____.", "(e) The ____ and ____ pairs of ribs are called floating ribs.", "(f) The human cranium is made of ____ bones."] })
        ])
      ]
    },
    {
      no: 18, title: 'Neural Control and Coordination', kind: 'Chapter 18',
      context: "Class 11 Biology (NCERT) Chapter 18, Neural Control and Coordination. Human neural system, neuron, resting and action potential, impulse conduction, synapses, neurotransmitters, parts of the brain.",
      sections: [
        sec('Exercises', 'neural control and coordination class 11 biology', [
          Q('ch11b18-1', 1, '18.1', "Briefly describe the structure of the brain."),
          Q('ch11b18-2', 2, '18.2', "Compare the following.", { parts: ["(a) Central neural system (CNS) and peripheral neural system (PNS)", "(b) Resting potential and action potential"] }),
          Q('ch11b18-3', 3, '18.3', "Explain the following processes.", { parts: ["(a) Polarisation of the membrane of a nerve fibre", "(b) Depolarisation of the membrane of a nerve fibre", "(c) Transmission of a nerve impulse across a chemical synapse"] }),
          Q('ch11b18-4', 4, '18.4', "Draw labelled diagrams of the following.", { parts: ["(a) Neuron", "(b) Brain"] }),
          Q('ch11b18-5', 5, '18.5', "Write short notes on the following.", { parts: ["(a) Neural coordination", "(b) Forebrain", "(c) Midbrain", "(d) Hindbrain", "(e) Synapse"] }),
          Q('ch11b18-6', 6, '18.6', "Give a brief account of the mechanism of synaptic transmission."),
          Q('ch11b18-7', 7, '18.7', "Explain the role of Na+ in the generation of an action potential."),
          Q('ch11b18-8', 8, '18.8', "Differentiate between the following.", { parts: ["(a) Myelinated and non-myelinated axons", "(b) Dendrites and axons", "(c) Thalamus and hypothalamus", "(d) Cerebrum and cerebellum"] }),
          Q('ch11b18-9', 9, '18.9', "Answer the following.", { parts: ["(a) Which part of the human brain is the most developed?", "(b) Which part of our central neural system acts as a master clock?"] }),
          Q('ch11b18-10', 10, '18.10', "Distinguish between the following.", { parts: ["(a) Afferent neurons and efferent neurons", "(b) Impulse conduction in a myelinated and an unmyelinated nerve fibre", "(c) Cranial nerves and spinal nerves"] })
        ])
      ]
    },
    {
      no: 19, title: 'Chemical Coordination and Integration', kind: 'Chapter 19',
      context: "Class 11 Biology (NCERT) Chapter 19, Chemical Coordination and Integration. Endocrine glands, hypothalamus, pituitary, pineal, thyroid, parathyroid, thymus, adrenal, pancreas, gonads, hormones of heart, kidney and gut, mechanism of hormone action.",
      sections: [
        sec('Exercises', 'chemical coordination and integration class 11 biology', [
          Q('ch11b19-1', 1, '19.1', "Define the following terms.", { parts: ["(a) Exocrine gland", "(b) Endocrine gland", "(c) Hormone"] }),
          Q('ch11b19-2', 2, '19.2', "Show with a diagram where the various endocrine glands are located in our body."),
          Q('ch11b19-3', 3, '19.3', "List the hormones secreted by the following.", { parts: ["(a) Hypothalamus (b) Pituitary (c) Thyroid (d) Parathyroid (e) Adrenal (f) Pancreas", "(g) Testis (h) Ovary (i) Thymus (j) Atrium (k) Kidney (l) G-I tract"] }),
          Q('ch11b19-4', 4, '19.4', "Fill in the target gland for each hormone.", { parts: ["(a) Hypothalamic hormones", "(b) Thyrotrophin (TSH)", "(c) Corticotrophin (ACTH)", "(d) Gonadotrophins (LH, FSH)", "(e) Melanotrophin (MSH)"] }),
          Q('ch11b19-5', 5, '19.5', "Write short notes on the functions of the following hormones.", { parts: ["(a) Parathyroid hormone (PTH)", "(b) Thyroid hormones", "(c) Thymosins", "(d) Androgens", "(e) Estrogens", "(f) Insulin and glucagon"] }),
          Q('ch11b19-6', 6, '19.6', "Give examples of the following.", { parts: ["(a) A hyperglycemic hormone and a hypoglycemic hormone", "(b) A hypercalcemic hormone", "(c) Gonadotrophic hormones", "(d) A progestational hormone", "(e) A blood pressure lowering hormone", "(f) Androgens and estrogens"] }),
          Q('ch11b19-7', 7, '19.7', "Which hormonal deficiency is responsible for each of these?", { parts: ["(a) Diabetes mellitus", "(b) Goitre", "(c) Cretinism"] }),
          Q('ch11b19-8', 8, '19.8', "Briefly state the mechanism of action of FSH."),
          Q('ch11b19-9', 9, '19.9', "Match Column I with Column II.", { parts: ["Column I: (a) T4 (b) PTH (c) GnRH (d) LH", "Column II: (i) Hypothalamus (ii) Thyroid (iii) Pituitary (iv) Parathyroid"] })
        ])
      ]
    }
  ]
};
