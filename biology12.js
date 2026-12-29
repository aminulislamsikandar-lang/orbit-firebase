// Class 12 Biology (NCERT, English medium). Question ids start with ch12b<chapter>-. Ready answers: public/answers-bio12.js (chapter 1), public/solutions/ch12b<chapter>.js (chapters 2 onwards).
// Exercise questions are written in our own words; numbers match the NCERT book.
const Q = (no, text, extra = {}) => ({ id: 'ch12b1-' + no, no, label: '1.' + no, text, ...extra });
const Q2 = (no, text, extra = {}) => ({ id: 'ch12b2-' + no, no, label: '2.' + no, text, ...extra });
const Q3 = (no, text, extra = {}) => ({ id: 'ch12b3-' + no, no, label: '3.' + no, text, ...extra });
const Q4 = (no, text, extra = {}) => ({ id: 'ch12b4-' + no, no, label: '4.' + no, text, ...extra });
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
          Q4(3, "A diploid organism is heterozygous at 6 loci. How many types of gametes can it produce?"),
          Q4(4, "Explain the law of dominance using a monohybrid cross."),
          Q4(5, "Define a test cross and draw it."),
          Q4(6, "Using a Punnett square, find the distribution of phenotypes in the first filial generation when a female homozygous at one locus is crossed with a male heterozygous at that locus."),
          Q4(7, "A tall plant with yellow seeds (YyTt) is crossed with a tall plant with green seeds (yyTt). What proportion of the offspring is expected to be the following?", { parts: ["(a) Tall and green", "(b) Dwarf and green"] }),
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
    }
  ]
};
