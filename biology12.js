// Class 12 Biology (NCERT, English medium). Question ids start with ch12b<chapter>-. Ready answers: public/answers-bio12.js (chapter 1), public/solutions/ch12b<chapter>.js (chapters 2 onwards).
// Exercise questions are written in our own words; numbers match the NCERT book.
const Q = (no, text, extra = {}) => ({ id: 'ch12b1-' + no, no, label: '1.' + no, text, ...extra });
const Q2 = (no, text, extra = {}) => ({ id: 'ch12b2-' + no, no, label: '2.' + no, text, ...extra });
const Q3 = (no, text, extra = {}) => ({ id: 'ch12b3-' + no, no, label: '3.' + no, text, ...extra });
const Q4 = (no, text, extra = {}) => ({ id: 'ch12b4-' + no, no, label: '4.' + no, text, ...extra });
const Q5 = (no, text, extra = {}) => ({ id: 'ch12b5-' + no, no, label: '5.' + no, text, ...extra });
const Q6 = (no, text, extra = {}) => ({ id: 'ch12b6-' + no, no, label: '6.' + no, text, ...extra });
const Q7 = (no, text, extra = {}) => ({ id: 'ch12b7-' + no, no, label: '7.' + no, text, ...extra });
const Q9 = (no, text, extra = {}) => ({ id: 'ch12b9-' + no, no, label: '9.' + no, text, ...extra });
const Q10 = (no, text, extra = {}) => ({ id: 'ch12b10-' + no, no, label: '10.' + no, text, ...extra });
const Q8 = (no, text, extra = {}) => ({ id: 'ch12b8-' + no, no, label: '8.' + no, text, ...extra });
const Q11 = (no, text, extra = {}) => ({ id: 'ch12b11-' + no, no, label: '11.' + no, text, ...extra });
const Q12 = (no, text, extra = {}) => ({ id: 'ch12b12-' + no, no, label: '12.' + no, text, ...extra });
const Q13 = (no, text, extra = {}) => ({ id: 'ch12b13-' + no, no, label: '13.' + no, text, ...extra });
const sec = (title, video, qs) => ({ title, questions: qs.map(q => ({ video, ...q })) });

module.exports = {
  id: 'c12-biology',
  subject: 'Biology',
  class: 12,
  chapters: [
    {
      no: 1, title: 'Sexual Reproduction in Flowering Plants', kind: 'Chapter 1',
      context: "Class 12 Biology (NCERT) Chapter 1, Sexual Reproduction in Flowering Plants. Stamen = filament + anther (bilobed, four microsporangia: epidermis, endothecium, middle layers, tapetum). Pollen mother cell (2n) undergoes meiosis to a microspore tetrad (n). Pollen: exine (sporopollenin, germ pores), intine (cellulose, pectin), vegetative and generative cell. Ovule: funicle, hilum, integuments, micropyle, chalaza, nucellus, embryo sac; monosporic development, 7 cells and 8 nuclei (2 synergids, 1 egg, 3 antipodals, central cell with 2 polar nuclei). Pollination: autogamy, geitonogamy, xenogamy; wind, water, animals; chasmogamous and cleistogamous flowers; outbreeding devices and self-incompatibility. Pollen-pistil interaction, emasculation, bagging. Double fertilisation: syngamy and triple fusion. Endosperm, embryo, seed, fruit; apple is a false fruit; parthenocarpy (banana); apomixis; polyembryony.",
      sections: [
        sec('Exercises', 'sexual reproduction in flowering plants class 12 biology', [
          Q(1, "Name the parts of an angiosperm flower in which the male and female gametophytes develop."),
          Q(2, "Differentiate between microsporogenesis and megasporogenesis. Which type of cell division occurs during these events? Name the structures formed at the end of each."),
          Q(3, "Arrange in the correct developmental sequence: pollen grain, sporogenous tissue, microspore tetrad, pollen mother cell, male gametes."),
          Q(4, "With a neat, labelled diagram, describe the parts of a typical angiosperm ovule."),
          Q(5, "What is meant by monosporic development of the female gametophyte?"),
          Q(6, "With a neat diagram, explain the 7-celled, 8-nucleate nature of the female gametophyte."),
          Q(7, "What are chasmogamous flowers? Can cross-pollination occur in cleistogamous flowers? Give reasons."),
          Q(8, "Mention two strategies evolved by flowers to prevent self-pollination."),
          Q(9, "What is self-incompatibility? Why does self-pollination not lead to seed formation in self-incompatible species?"),
          Q(10, "What is the bagging technique? How is it useful in a plant breeding programme?"),
          Q(11, "What is triple fusion? Where and how does it take place? Name the nuclei involved."),
          Q(12, "Why do you think the zygote is dormant for some time in a fertilised ovule?"),
          Q(13, "Differentiate between the following.", { parts: ["(a) Hypocotyl and epicotyl", "(b) Coleoptile and coleorrhiza", "(c) Integument and testa", "(d) Perisperm and pericarp"] }),
          Q(14, "Why is apple called a false fruit? Which part(s) of the flower forms the fruit?"),
          Q(15, "What is meant by emasculation? When and why does a plant breeder use this technique?"),
          Q(16, "If one can induce parthenocarpy with growth substances, which fruits would you select for it and why?"),
          Q(17, "Explain the role of the tapetum in the formation of the pollen grain wall."),
          Q(18, "What is apomixis and what is its importance?")
        ])
      ]
    },
    {
      no: 2, title: 'Human Reproduction', kind: 'Chapter 2',
      context: "Class 12 Biology (NCERT) Chapter 2, Human Reproduction. Male system: testes in scrotum, seminiferous tubules (spermatogonia, Sertoli cells), Leydig cells (androgens), rete testis, vasa efferentia, epididymis, vas deferens, seminal vesicles, prostate, bulbourethral glands, penis. Female system: ovaries, oviducts (fimbriae, infundibulum, ampulla, isthmus), uterus (perimetrium, myometrium, endometrium), cervix, vagina, mammary glands. Spermatogenesis, spermiogenesis, spermiation; GnRH, LH, FSH. Sperm structure, seminal plasma. Oogenesis, follicles, Graafian follicle, polar bodies. Menstrual cycle, LH surge, corpus luteum. Fertilisation in ampulla, sex determination, cleavage, morula, blastocyst, implantation, placenta (hCG, hPL), germ layers, parturition (oxytocin), lactation (colostrum).",
      sections: [
        sec('Exercises', 'human reproduction class 12 biology', [
          Q2(1, "Fill in the blanks.", { parts: ["(a) Humans reproduce ____. (asexually / sexually)","(b) Humans are ____. (oviparous / viviparous / ovoviviparous)","(c) Fertilisation is ____ in humans. (external / internal)","(d) Male and female gametes are ____. (diploid / haploid)","(e) Zygote is ____. (diploid / haploid)","(f) The release of the ovum from a mature follicle is called ____.","(g) Ovulation is induced by the hormone ____.","(h) The fusion of male and female gametes is called ____.","(i) Fertilisation takes place in the ____.","(j) The zygote divides to form the ____, which is implanted in the uterus.","(k) The structure that provides a vascular connection between foetus and uterus is the ____."] }),
          Q2(2, "Draw a labelled diagram of the male reproductive system."),
          Q2(3, "Draw a labelled diagram of the female reproductive system."),
          Q2(4, "Write two major functions each of the testis and the ovary."),
          Q2(5, "Describe the structure of a seminiferous tubule."),
          Q2(6, "What is spermatogenesis? Briefly describe the process."),
          Q2(7, "Name the hormones involved in the regulation of spermatogenesis."),
          Q2(8, "Define spermiogenesis and spermiation."),
          Q2(9, "Draw a labelled diagram of a sperm."),
          Q2(10, "What are the major components of seminal plasma?"),
          Q2(11, "What are the major functions of male accessory ducts and glands?"),
          Q2(12, "What is oogenesis? Give a brief account of it."),
          Q2(13, "Draw a labelled diagram of a section through the ovary."),
          Q2(14, "Draw a labelled diagram of a Graafian follicle."),
          Q2(15, "Name the functions of the following.", { parts: ["(a) Corpus luteum","(b) Endometrium","(c) Acrosome","(d) Sperm tail","(e) Fimbriae"] }),
          Q2(16, "Identify True or False statements.", { parts: ["(a) Androgens are produced by Sertoli cells.","(b) Spermatozoa get nutrition from Sertoli cells.","(c) Leydig cells are found in the ovary.","(d) Leydig cells synthesise androgens.","(e) Oogenesis takes place in the corpus luteum.","(f) The menstrual cycle ceases during pregnancy.","(g) Presence or absence of the hymen is not a reliable indicator of virginity or sexual experience."] }),
          Q2(17, "What is the menstrual cycle? Which hormones regulate it?"),
          Q2(18, "What is parturition? Which hormones are involved in its induction?"),
          Q2(19, "In our society women are blamed for giving birth to daughters. Why is this not correct?"),
          Q2(20, "How many eggs are released by a human ovary in a month? How many are released for identical twins, and for fraternal twins?"),
          Q2(21, "How many eggs were released from the ovaries of a female dog that gave birth to 6 puppies?")
        ])
      ]
    },
    {
      no: 3, title: 'Reproductive Health', kind: 'Chapter 3',
      context: "Class 12 Biology (NCERT) Chapter 3, Reproductive Health. WHO definition; family planning (1951), RCH; sex education; amniocentesis and the ban on sex determination; population growth; natural methods (periodic abstinence, coitus interruptus, lactational amenorrhea), barriers (condoms, diaphragm, cervical cap, vault), IUDs, oral pills (Saheli), injectables and implants, emergency contraception, vasectomy and tubectomy; MTP; STIs and prevention; infertility and ART (IVF-ET, ZIFT, IUT, GIFT, ICSI, AI, IUI); adoption.",
      sections: [
        sec('Exercises', 'reproductive health class 12 biology', [
          Q3(1, "What do you think is the significance of reproductive health in a society?"),
          Q3(2, "Suggest the aspects of reproductive health which need special attention in the present scenario."),
          Q3(3, "Is sex education necessary in schools? Why?"),
          Q3(4, "Do you think reproductive health in our country has improved in the past 50 years? If yes, mention some areas of improvement."),
          Q3(5, "What are the suggested reasons for the population explosion?"),
          Q3(6, "Is the use of contraceptives justified? Give reasons."),
          Q3(7, "Removal of gonads cannot be considered as a contraceptive option. Why?"),
          Q3(8, "Amniocentesis for sex determination is banned in our country. Is this ban necessary? Comment."),
          Q3(9, "Suggest some methods to assist infertile couples to have children."),
          Q3(10, "What measures should one take to prevent contracting STIs?"),
          Q3(11, "State True or False with explanation.", { parts: ["(a) Abortions could happen spontaneously too. (True/False)","(b) Infertility is the inability to produce viable offspring and is always due to abnormalities in the female partner. (True/False)","(c) Complete lactation could help as a natural method of contraception. (True/False)","(d) Creating awareness about sex-related aspects is an effective method to improve reproductive health. (True/False)"] }),
          Q3(12, "Correct the following statements.", { parts: ["(a) Surgical methods of contraception prevent gamete formation.","(b) All sexually transmitted diseases are completely curable.","(c) Oral pills are very popular contraceptives among the rural women.","(d) In E.T. techniques, embryos are always transferred into the uterus."] })
        ])
      ]
    },
    {
      no: 4, title: 'Principles of Inheritance and Variation', kind: 'Chapter 4',
      context: "Class 12 Biology (NCERT) Chapter 4, Principles of Inheritance and Variation. Mendel's pea experiments, law of dominance and segregation, incomplete dominance, co-dominance, multiple alleles (ABO), independent assortment, chromosomal theory (Sutton, Boveri), linkage and recombination (Morgan, Drosophila), polygenic inheritance, pleiotropy, sex determination (XO, XY, ZW, honey bee haplodiploidy), mutation, pedigree analysis, Mendelian disorders (haemophilia, colour blindness, sickle-cell anaemia, phenylketonuria, thalassaemia) and chromosomal disorders (Down, Klinefelter, Turner).",
      sections: [
        sec('Exercises', 'principles of inheritance and variation class 12 biology', [
          Q4(1, "What advantages did Mendel get by choosing the garden pea for his experiments?"),
          Q4(2, "Differentiate between the following pairs.", { parts: ["(a) Dominance and recessiveness", "(b) Homozygous and heterozygous", "(c) Monohybrid and dihybrid"] }),
          Q4(3, "A diploid organism is heterozygous at 4 loci. How many types of gametes can it produce?"),
          Q4(4, "Explain the law of dominance using a monohybrid cross."),
          Q4(5, "Define a test cross and draw it."),
          Q4(6, "Using a Punnett square, find the distribution of phenotypes in the first filial generation when a female homozygous at one locus is crossed with a male heterozygous at that locus."),
          Q4(7, "A tall plant with yellow seeds (TtYy) is crossed with a tall plant with green seeds (Ttyy). What proportion of the offspring is expected to be the following?", { parts: ["(a) Tall and green", "(b) Dwarf and green"] }),
          Q4(8, "Two heterozygous parents are crossed. If the two loci are linked, what would be the distribution of phenotypic features in the F1 generation of this dihybrid cross?"),
          Q4(9, "Briefly describe the contribution of T. H. Morgan to genetics."),
          Q4(10, "What is pedigree analysis? How is it useful?"),
          Q4(11, "How is sex determined in human beings?"),
          Q4(12, "A child has blood group O. The father has blood group A and the mother has blood group B. Work out the genotypes of the parents and the possible genotypes of their other children."),
          Q4(13, "Explain the following terms with an example each.", { parts: ["(a) Co-dominance", "(b) Incomplete dominance"] }),
          Q4(14, "What is a point mutation? Give an example."),
          Q4(15, "Who proposed the chromosomal theory of inheritance?"),
          Q4(16, "Mention any two autosomal genetic disorders with their symptoms.")
        ])
      ]
    },
    {
      no: 5, title: 'Molecular Basis of Inheritance', kind: 'Chapter 5',
      context: "Class 12 Biology (NCERT) Chapter 5, Molecular Basis of Inheritance. DNA structure and packaging, search for the genetic material (Griffith, Avery, Hershey and Chase), RNA world, semi-conservative replication (Meselson and Stahl), transcription and processing, genetic code, tRNA, translation, lac operon, Human Genome Project and DNA fingerprinting.",
      sections: [
        sec('Exercises', 'molecular basis of inheritance class 12 biology', [
          Q5(1, "Group the following as nitrogenous bases and nucleosides: adenine, cytidine, thymine, guanosine, uracil and cytosine."),
          Q5(2, "A double-stranded DNA has 20% cytosine. Calculate the percentage of adenine in it."),
          Q5(3, "The sequence of one strand of DNA is 5′-ATGCATGCATGCATGCATGCATGCATGC-3′. Write the sequence of the complementary strand in the 5′ → 3′ direction."),
          Q5(4, "The coding strand of a transcription unit has the sequence 5′-ATGCATGCATGCATGCATGCATGCATGC-3′. Write the sequence of the mRNA."),
          Q5(5, "Which property of the DNA double helix led Watson and Crick to suggest the semi-conservative mode of DNA replication? Explain."),
          Q5(6, "List the types of nucleic acid polymerases, based on the chemical nature of the template (DNA or RNA) and of the nucleic acid made from it (DNA or RNA)."),
          Q5(7, "How did Hershey and Chase differentiate between DNA and protein in their experiment to prove that DNA is the genetic material?"),
          Q5(8, "Differentiate between the following.", { parts: ["(a) Repetitive DNA and satellite DNA", "(b) mRNA and tRNA", "(c) Template strand and coding strand"] }),
          Q5(9, "List two essential roles of the ribosome during translation."),
          Q5(10, "In the medium where E. coli was growing, lactose was added, which induced the lac operon. Why does the lac operon shut down some time after the addition of lactose to the medium?"),
          Q5(11, "Explain in one or two lines the function of each of the following.", { parts: ["(a) Promoter", "(b) tRNA", "(c) Exons"] }),
          Q5(12, "Why is the Human Genome Project called a mega project?"),
          Q5(13, "What is DNA fingerprinting? Mention its applications."),
          Q5(14, "Briefly describe the following.", { parts: ["(a) Transcription", "(b) Polymorphism", "(c) Translation", "(d) Bioinformatics"] })
        ])
      ]
    },
    {
      no: 6, title: 'Evolution', kind: 'Chapter 6',
      context: "Class 12 Biology (NCERT) Chapter 6, Evolution. Origin of life (Big Bang, Oparin and Haldane, Miller's experiment), Darwin's natural selection, evidences for evolution (fossils, homologous and analogous organs, industrial melanism), adaptive radiation, Lamarck, mutation theory of de Vries, Hardy-Weinberg principle, brief account of evolution and origin of man.",
      sections: [
        sec('Exercises', 'evolution class 12 biology', [
          Q6(1, "Explain the antibiotic resistance seen in bacteria in the light of Darwin's theory of natural selection."),
          Q6(2, "Find out about new fossil discoveries or controversies about evolution from newspapers and popular science articles."),
          Q6(3, "Try to give a clear definition of the term species."),
          Q6(4, "Trace the various components of human evolution (hint: brain size and function, skeletal structure, dietary preference, etc.)."),
          Q6(5, "Find out from the internet and popular science articles whether animals other than humans have self-consciousness."),
          Q6(6, "List 10 modern-day animals and, using internet resources, link each to a corresponding ancient fossil. Name both."),
          Q6(7, "Practise drawing various animals and plants."),
          Q6(8, "Describe one example of adaptive radiation."),
          Q6(9, "Can we call human evolution an adaptive radiation?"),
          Q6(10, "Using books, the internet and discussions with your teacher, trace the evolutionary stages of any one animal, such as the horse.")
        ])
      ]
    },
    {
      no: 7, title: "Human Health and Disease", kind: 'Chapter 7',
      context: "Class 12 Biology (NCERT) Chapter 7, Human Health and Disease. Pathogens and common diseases, innate and acquired immunity, active and passive immunity, vaccination, allergy, autoimmunity, lymphoid organs, AIDS, cancer, drugs and alcohol abuse.",
      sections: [
        sec('Exercises', "human health and disease class 12 biology", [
          Q7(1, "What public health measures would you suggest as safeguards against infectious diseases?"),
          Q7(2, "How has the study of biology helped us to control infectious diseases?"),
          Q7(3, "How is each of the following diseases transmitted?", { parts: ["(a) Amoebiasis", "(b) Malaria", "(c) Ascariasis", "(d) Pneumonia"] }),
          Q7(4, "What measures would you take to prevent water-borne diseases?"),
          Q7(5, "In the context of DNA vaccines, what does 'a suitable gene' mean?"),
          Q7(6, "Name the primary and secondary lymphoid organs."),
          Q7(7, "Write the full forms of these abbreviations.", { parts: ["(a) MALT", "(b) CMI", "(c) AIDS", "(d) NACO", "(e) HIV"] }),
          Q7(8, "Differentiate between the following and give examples of each.", { parts: ["(a) Innate and acquired immunity", "(b) Active and passive immunity"] }),
          Q7(9, "Draw a well-labelled diagram of an antibody molecule."),
          Q7(10, "What are the routes by which the human immunodeficiency virus (HIV) is transmitted?"),
          Q7(11, "How does the AIDS virus cause deficiency of the immune system in an infected person?"),
          Q7(12, "How is a cancerous cell different from a normal cell?"),
          Q7(13, "Explain what is meant by metastasis."),
          Q7(14, "List the harmful effects caused by alcohol and drug abuse."),
          Q7(15, "Do you think friends can influence one to take alcohol or drugs? If yes, how may one protect oneself from such influence?"),
          Q7(16, "Why is it difficult to give up alcohol or drugs once a person starts taking them?"),
          Q7(17, "In your view, what motivates youngsters to take alcohol or drugs, and how can this be avoided?")
        ])
      ]
    },
    {
      no: 8, title: "Microbes in Human Welfare", kind: 'Chapter 8',
      context: "Class 12 Biology (NCERT) Chapter 8, Microbes in Human Welfare. Microbes in household and industrial products, antibiotics, sewage treatment, BOD, biogas, biocontrol agents and biofertilisers.",
      sections: [
        sec('Exercises', "microbes in human welfare class 12 biology", [
          Q8(1, "Bacteria cannot be seen with the naked eyes, but can be seen with a microscope. If you have to carry a sample from your home to your biology laboratory to demonstrate the presence of microbes with a microscope, which sample would you carry and why?"),
          Q8(2, "Give examples to prove that microbes release gases during metabolism."),
          Q8(3, "In which food would you find lactic acid bacteria? Mention some of their useful applications."),
          Q8(4, "Name some traditional Indian foods made of wheat, rice and Bengal gram (or their products) which involve the use of microbes."),
          Q8(5, "In which way have microbes played a major role in controlling diseases caused by harmful bacteria?"),
          Q8(6, "Name any two species of fungus which are used in the production of antibiotics."),
          Q8(7, "What is sewage? In which way can sewage be harmful to us?"),
          Q8(8, "What is the key difference between primary and secondary sewage treatment?"),
          Q8(9, "Do you think microbes can also be used as a source of energy? If yes, how?"),
          Q8(10, "Microbes can be used to decrease the use of chemical fertilisers and pesticides. Explain how this can be accomplished."),
          Q8(11, "Three water samples, namely river water, untreated sewage water and secondary effluent from a sewage treatment plant, were given a BOD test. The samples were labelled A, B and C, but the attendant did not note which was which. The BOD values of A, B and C were 20 mg/L, 8 mg/L and 400 mg/L. Which sample is most polluted? Can you assign the correct label to each, assuming the river water is relatively clean?"),
          Q8(12, "Find out the names of the microbes from which cyclosporin A (an immunosuppressive drug) and statins (blood cholesterol lowering agents) are obtained."),
          Q8(13, "Find out the role of microbes in the following and discuss it with your teacher.", { parts: ["(a) Single cell protein (SCP)", "(b) Soil"] }),
          Q8(14, "Arrange the following in decreasing order of their importance for the welfare of human society, giving reasons: biogas, citric acid, penicillin and curd."),
          Q8(15, "How do biofertilisers enrich the fertility of the soil?")
        ])
      ]
    },
    {
      no: 9, title: "Biotechnology: Principles and Processes", kind: 'Chapter 9',
      context: "Class 12 Biology (NCERT) Chapter 9, Biotechnology: Principles and Processes. Genetic engineering, restriction enzymes, gel electrophoresis, cloning vectors (pBR322), competent hosts, DNA isolation, PCR, bioreactors and downstream processing.",
      sections: [
        sec('Exercises', "biotechnology: principles and processes class 12 biology", [
          Q9(1, "List 10 recombinant proteins used in medical practice and find out what each is used for."),
          Q9(2, "Make a chart, with a diagram, showing a restriction enzyme, the DNA it acts on, the site where it cuts and the product formed."),
          Q9(3, "Which are bigger in molecular size, enzymes or DNA? How do you know?"),
          Q9(4, "What would be the molar concentration of human DNA in a human cell?"),
          Q9(5, "Do eukaryotic cells have restriction endonucleases? Justify your answer."),
          Q9(6, "Besides better aeration and mixing, what other advantages do stirred tank bioreactors have over shake flasks?"),
          Q9(7, "Collect 5 examples of palindromic DNA sequences. You may also make one by following the base-pairing rules."),
          Q9(8, "At what stage of meiosis is recombinant DNA made?"),
          Q9(9, "How can a reporter enzyme be used to monitor transformation of host cells by foreign DNA, in addition to a selectable marker?"),
          Q9(10, "Describe the following briefly.", { parts: ["(a) Origin of replication", "(b) Bioreactors", "(c) Downstream processing"] }),
          Q9(11, "Explain the following briefly.", { parts: ["(a) PCR", "(b) Restriction enzymes and DNA", "(c) Chitinase"] }),
          Q9(12, "Find out how to distinguish between the following.", { parts: ["(a) Plasmid DNA and chromosomal DNA", "(b) RNA and DNA", "(c) Exonuclease and endonuclease"] })
        ])
      ]
    },
    {
      no: 10, title: "Biotechnology and its Applications", kind: 'Chapter 10',
      context: "Class 12 Biology (NCERT) Chapter 10, Biotechnology and its Applications. Tissue culture, GM crops, Bt cotton, RNA interference, genetically engineered insulin, gene therapy, molecular diagnosis, transgenic animals, ethical issues and biopiracy.",
      sections: [
        sec('Exercises', "biotechnology and its applications class 12 biology", [
          Q10(1, "Which part of the plant is best suited for making virus-free plants, and why?"),
          Q10(2, "What is the major advantage of producing plants by micropropagation?"),
          Q10(3, "What are the components of the medium used to grow an explant in vitro?"),
          Q10(4, "Crystals of Bt toxin made by some bacteria do not kill the bacteria themselves. Why? (a) bacteria are resistant to the toxin (b) toxin is immature (c) toxin is inactive (d) bacteria enclose the toxin in a special sac"),
          Q10(5, "What are transgenic bacteria? Illustrate with one example."),
          Q10(6, "Compare the advantages and disadvantages of producing genetically modified crops."),
          Q10(7, "What are Cry proteins? Name an organism that produces them. How has man used this protein to his benefit?"),
          Q10(8, "What is gene therapy? Illustrate it with the example of adenosine deaminase (ADA) deficiency."),
          Q10(9, "Show by a diagram the steps in cloning and expressing a human gene, such as the gene for growth hormone, in a bacterium like E. coli."),
          Q10(10, "Suggest a method to remove oil from seeds, based on your understanding of rDNA technology and the chemistry of oil."),
          Q10(11, "What is golden rice?"),
          Q10(12, "Does our blood have proteases and nucleases?"),
          Q10(13, "How can a protein medicine be made orally active? What is the major problem?")
        ])
      ]
    },
    {
      no: 11, title: "Organisms and Populations", kind: 'Chapter 11',
      context: "Class 12 Biology (NCERT) Chapter 11, Organisms and Populations. Population attributes, age pyramids, exponential and logistic growth, life history variation, predation, competition, parasitism, commensalism and mutualism.",
      sections: [
        sec('Exercises', "organisms and populations class 12 biology", [
          Q11(1, "List the attributes that populations possess but not individuals."),
          Q11(2, "If a population growing exponentially doubles in size in 3 years, what is the intrinsic rate of increase (r) of the population?"),
          Q11(3, "Name important defence mechanisms in plants against herbivory."),
          Q11(4, "An orchid plant is growing on the branch of a mango tree. How do you describe this interaction between the orchid and the mango tree?"),
          Q11(5, "What is the ecological principle behind the biological control method of managing pest insects?"),
          Q11(6, "Define population and community."),
          Q11(7, "Define the following terms and give one example for each.", { parts: ["(a) Commensalism", "(b) Parasitism", "(c) Camouflage", "(d) Mutualism", "(e) Interspecific competition"] }),
          Q11(8, "With the help of a suitable diagram, describe the logistic population growth curve."),
          Q11(9, "Select the statement which best explains parasitism. (a) One organism is benefited. (b) Both the organisms are benefited. (c) One organism is benefited, other is not affected. (d) One organism is benefited, other is affected."),
          Q11(10, "List any three important characteristics of a population and explain.")
        ])
      ]
    },
    {
      no: 12, title: "Ecosystem", kind: 'Chapter 12',
      context: "Class 12 Biology (NCERT) Chapter 12, Ecosystem. Structure and function of ecosystems, productivity, decomposition, energy flow, food chains, food webs and ecological pyramids.",
      sections: [
        sec('Exercises', "ecosystem class 12 biology", [
          Q12(1, "Fill in the blanks.", { parts: ["(a) Plants are called ____ because they fix carbon dioxide.", "(b) In an ecosystem dominated by trees, the pyramid (of numbers) is ____ type.", "(c) In aquatic ecosystems, the limiting factor for productivity is ____.", "(d) Common detritivores in our ecosystem are ____.", "(e) The major reservoir of carbon on earth is ____."] }),
          Q12(2, "Which one of the following has the largest population in a food chain?", { parts: ["(a) Producers", "(b) Primary consumers", "(c) Secondary consumers", "(d) Decomposers"] }),
          Q12(3, "The second trophic level in a lake is", { parts: ["(a) Phytoplankton", "(b) Zooplankton", "(c) Benthos", "(d) Fishes"] }),
          Q12(4, "Secondary producers are", { parts: ["(a) Herbivores", "(b) Producers", "(c) Carnivores", "(d) None of the above"] }),
          Q12(5, "What is the percentage of photosynthetically active radiation (PAR) in the incident solar radiation?", { parts: ["(a) 100%", "(b) 50%", "(c) 1-5%", "(d) 2-10%"] }),
          Q12(6, "Distinguish between the following.", { parts: ["(a) Grazing food chain and detritus food chain", "(b) Production and decomposition", "(c) Upright and inverted pyramid", "(d) Food chain and food web", "(e) Litter and detritus", "(f) Primary and secondary productivity"] }),
          Q12(7, "Describe the components of an ecosystem."),
          Q12(8, "Define ecological pyramids and describe, with examples, the pyramids of number and biomass."),
          Q12(9, "What is primary productivity? Give a brief description of the factors that affect primary productivity."),
          Q12(10, "Define decomposition and describe the processes and products of decomposition."),
          Q12(11, "Give an account of energy flow in an ecosystem.")
        ])
      ]
    },
    {
      no: 13, title: "Biodiversity and Conservation", kind: 'Chapter 13',
      context: "Class 12 Biology (NCERT) Chapter 13, Biodiversity and Conservation. Levels of biodiversity, patterns, species-area relationship, loss of biodiversity, the Evil Quartet, in situ and ex situ conservation, hotspots and sacred groves.",
      sections: [
        sec('Exercises', "biodiversity and conservation class 12 biology", [
          Q13(1, "Name the three important components of biodiversity."),
          Q13(2, "How do ecologists estimate the total number of species present in the world?"),
          Q13(3, "Give three hypotheses for explaining why the tropics show the greatest levels of species richness."),
          Q13(4, "What is the significance of the slope of regression in a species–area relationship?"),
          Q13(5, "What are the major causes of species losses in a geographical region?"),
          Q13(6, "How is biodiversity important for ecosystem functioning?"),
          Q13(7, "What are sacred groves? What is their role in conservation?"),
          Q13(8, "Among the ecosystem services are control of floods and soil erosion. How is this achieved by the biotic components of the ecosystem?"),
          Q13(9, "The species diversity of plants (22 per cent) is much less than that of animals (72 per cent). What could be the explanation for animals achieving greater diversification?"),
          Q13(10, "Can you think of a situation where we deliberately want to make a species extinct? How would you justify it?")
        ])
      ]
    }
  ]
};
