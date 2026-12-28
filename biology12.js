// Class 12 Biology (NCERT, English medium). Question ids start with ch12b<chapter>-. Ready answers: public/answers-bio12.js.
// Exercise questions are written in our own words; numbers match the NCERT book.
const Q = (no, text, extra = {}) => ({ id: 'ch12b1-' + no, no, label: '1.' + no, text, ...extra });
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
    }
  ]
};
