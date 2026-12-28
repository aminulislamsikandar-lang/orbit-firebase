// Ready-made "Answer" pages for Class 12 Biology (NCERT), English medium. Load AFTER solutions-data.js. Shown only inside the app (after sign-in).
(function (g) {
  'use strict';
  const D = g.SOLN_DATA = g.SOLN_DATA || {};
  const add = (n, q, blocks, extra) => { D['ch12b1-' + n] = Object.assign({ lang: 'en', btn: 'Answer', lbl: 'Answer:', ex: 'Chapter 1 Exercises', no: '1.' + n, q, blocks }, extra || {}); };

  // ---- diagrams (our own drawings) ----
  const svg = (w, h, title, body) => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + title + '" font-family="sans-serif" font-size="13" fill="#111"><title>' + title + '</title>' + body + '</svg>';
  const label = (x1, y1, x2, y2, text, left) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" stroke="#555" fill="none"/><circle cx="' + x1 + '" cy="' + y1 + '" r="2"/><text x="' + (left ? x2 - 4 : x2 + 4) + '" y="' + (y2 + 4) + '"' + (left ? ' text-anchor="end"' : '') + '>' + text + '</text>';
  const OVULE = svg(470, 330, 'Typical ovule',
    '<g stroke="#2f5d27" stroke-width="2">' +
    '<path d="M62 70C90 92 112 104 138 110" stroke-width="16" fill="none" stroke="#9fc48a"/>' +
    '<path d="M197 45C120 55 108 130 112 180C116 250 150 292 208 292C268 292 304 245 304 175C304 100 270 52 223 45L218 66C250 76 278 115 278 175C278 232 250 266 208 266C167 266 139 232 137 178C136 120 160 72 202 66Z" fill="#cfe5b8"/>' +
    '<path d="M202 66C160 72 136 120 137 178C139 232 167 266 208 266C250 266 278 232 278 175C278 115 250 76 218 66L214 86C236 100 254 130 254 176C254 218 236 244 208 244C181 244 163 218 162 176C161 132 179 98 206 86Z" fill="#e6f1d8"/>' +
    '<path d="M206 86C179 98 161 132 162 176C163 218 181 244 208 244C236 244 254 218 254 176C254 130 236 100 214 86Z" fill="#fbf3c4"/>' +
    '<ellipse cx="209" cy="160" rx="27" ry="55" fill="#fff"/>' +
    '</g>' +
    label(210, 52, 305, 30, 'Micropyle') + label(209, 135, 325, 80, 'Embryo sac') + label(292, 150, 325, 125, 'Outer integument') + label(266, 185, 325, 170, 'Inner integument') + label(235, 215, 325, 225, 'Nucellus') + label(215, 280, 325, 280, 'Chalaza') +
    label(70, 76, 60, 40, 'Funicle', false) + label(130, 110, 75, 170, 'Hilum', true));
  const SAC = svg(440, 340, 'Mature embryo sac',
    '<g stroke="#2f5d27" stroke-width="2">' +
    '<path d="M180 20C110 30 95 120 100 190C106 270 140 320 180 320C222 320 258 268 262 188C266 112 250 30 180 20Z" fill="#eef6e2"/>' +
    '<g fill="#d9ecc2"><circle cx="152" cy="52" r="18"/><circle cx="182" cy="42" r="18"/><circle cx="212" cy="54" r="18"/></g>' +
    '<g fill="#f7d9d9"><path d="M134 236C112 260 122 300 156 312C172 292 170 250 156 232Z"/><path d="M228 236C250 260 240 300 206 312C190 292 192 250 206 232Z"/></g>' +
    '<ellipse cx="181" cy="240" rx="24" ry="33" fill="#fbe7a8"/>' +
    '<path d="M148 306l6-18m4 22l4-20m52 18l-6-18m-4 22l-4-20" fill="none"/></g>' +
    '<g fill="#a3264c"><circle cx="152" cy="52" r="5"/><circle cx="182" cy="42" r="5"/><circle cx="212" cy="54" r="5"/><circle cx="171" cy="162" r="9"/><circle cx="192" cy="162" r="9"/><circle cx="181" cy="236" r="7"/><circle cx="147" cy="270" r="6"/><circle cx="215" cy="270" r="6"/></g>' +
    label(214, 50, 290, 40, '3 antipodals') + label(197, 162, 290, 140, '2 polar nuclei') + label(232, 190, 290, 190, 'Central cell') + label(198, 245, 290, 232, 'Egg cell') + label(226, 280, 290, 275, '2 synergids') + label(208, 302, 290, 315, 'Filiform apparatus') +
    label(181, 322, 90, 330, 'Micropylar end', true) + label(150, 26, 90, 20, 'Chalazal end', true));

  add(1, "Name the parts of an angiosperm flower in which the male and female gametophytes develop.", [
    {"t": "p", "x": "**Male gametophyte (pollen grain):** develops in the microsporangia (pollen sacs) of the **anther** of the stamen."},
    {"t": "p", "x": "**Female gametophyte (embryo sac):** develops in the nucellus of the **ovule**, inside the **ovary** of the pistil."}]);
  add(2, "Differentiate between microsporogenesis and megasporogenesis. Which type of cell division occurs during these events? Name the structures formed at the end of each.", [
    {"t": "table", "head": ["Feature", "Microsporogenesis", "Megasporogenesis"], "rows": [["Meaning", "Formation of microspores from a pollen mother cell", "Formation of megaspores from the megaspore mother cell"], ["Place", "Microsporangium of the anther", "Nucellus of the ovule"], ["Mother cells", "Many", "Usually one"], ["Arrangement of the four spores", "Usually tetrahedral", "Usually a linear row"], ["Fate", "All four form pollen grains", "Usually one survives; three degenerate"]]},
    {"t": "p", "x": "**Cell division:** **meiosis** in both, so a diploid (2n) mother cell gives haploid (n) spores."},
    {"t": "p", "x": "**At the end:** microsporogenesis gives a **microspore tetrad** (which forms pollen grains); megasporogenesis gives **four megaspores**."}]);
  add(3, "Arrange in the correct developmental sequence: pollen grain, sporogenous tissue, microspore tetrad, pollen mother cell, male gametes.", [
    {"t": "ans", "x": "Sporogenous tissue → pollen mother cell → microspore tetrad → pollen grain → male gametes"}]);
  add(4, "With a neat, labelled diagram, describe the parts of a typical angiosperm ovule.", [
    { t: 'fig', svg: OVULE, cap: 'A typical angiosperm ovule' },
    {"t": "p", "x": "**Funicle:** the stalk that attaches the ovule to the placenta."},
    {"t": "p", "x": "**Hilum:** the point where the body of the ovule joins the funicle."},
    {"t": "p", "x": "**Integuments:** one or two protective coats around the ovule."},
    {"t": "p", "x": "**Micropyle:** the small opening left by the integuments."},
    {"t": "p", "x": "**Chalaza:** the basal end, opposite the micropyle."},
    {"t": "p", "x": "**Nucellus:** the mass of cells inside the integuments, rich in reserve food."},
    {"t": "p", "x": "**Embryo sac:** the female gametophyte, located in the nucellus."}]);
  add(5, "What is meant by monosporic development of the female gametophyte?", [
    {"t": "p", "x": "Of the four megaspores formed by meiosis, usually **only one** remains functional and the other three degenerate."},
    {"t": "p", "x": "The embryo sac develops from this **single megaspore**. This is called **monosporic** development."}]);
  add(6, "With a neat diagram, explain the 7-celled, 8-nucleate nature of the female gametophyte.", [
    { t: 'fig', svg: SAC, cap: 'Mature embryo sac' },
    {"t": "p", "x": "The nucleus of the functional megaspore undergoes **three successive mitotic divisions**: 1 → 2 → 4 → 8 nuclei. Walls are not laid down immediately after these divisions."},
    {"t": "p", "x": "Cell walls are organised after the 8-nucleate stage:"},
    {"t": "table", "head": ["Part", "Cells", "Nuclei"], "rows": [["Egg apparatus: 2 synergids + 1 egg cell", "3", "3"], ["Antipodals at the chalazal end", "3", "3"], ["Central cell (2 polar nuclei)", "1", "2"], ["Total", "7", "8"]]},
    {"t": "p", "x": "So the mature embryo sac is **7-celled and 8-nucleate**."}]);
  add(7, "What are chasmogamous flowers? Can cross-pollination occur in cleistogamous flowers? Give reasons.", [
    {"t": "p", "x": "**Chasmogamous flowers** are flowers that open, exposing their anthers and stigma."},
    {"t": "p", "x": "**No**, cross-pollination cannot occur in cleistogamous flowers."},
    {"t": "p", "x": "**Reason:** these flowers never open. The anthers and stigma lie close together inside the closed flower, so pollen from another flower cannot reach the stigma; only self-pollination takes place."}]);
  add(8, "Mention two strategies evolved by flowers to prevent self-pollination.", [
    {"t": "p", "x": "**1. Pollen release and stigma receptivity are not synchronised:** pollen is released before the stigma is ready, or the stigma becomes receptive much before the pollen is released."},
    {"t": "p", "x": "**2. Self-incompatibility:** a genetic mechanism that stops self-pollen from germinating on the stigma or its tube from growing in the style."},
    {"t": "p", "x": "Other devices: anther and stigma placed at different positions, and unisexual flowers (in papaya, male and female flowers are on different plants)."}]);
  add(9, "What is self-incompatibility? Why does self-pollination not lead to seed formation in self-incompatible species?", [
    {"t": "p", "x": "**Self-incompatibility** is a genetic mechanism by which the pistil rejects pollen of the same flower or of other flowers of the same plant."},
    {"t": "p", "x": "The pistil recognises such pollen through chemical interaction and **stops pollen germination on the stigma or pollen tube growth in the style**."},
    {"t": "p", "x": "So the male gametes never reach the embryo sac, fertilisation does not occur and no seed is formed."}]);
  add(10, "What is the bagging technique? How is it useful in a plant breeding programme?", [
    {"t": "p", "x": "**Bagging** is covering a flower with a bag of suitable size, usually made of **butter paper**, to prevent unwanted pollen from reaching the stigma."},
    {"t": "p", "x": "**Method:** a bisexual flower is emasculated and then bagged. When the stigma becomes receptive, pollen from the chosen male parent is dusted on it and the flower is bagged again. A female flower of a unisexual plant needs no emasculation; the bud is simply bagged."},
    {"t": "p", "x": "**Use:** only the desired pollen brings about fertilisation, so improved hybrids with chosen characters can be produced."}]);
  add(11, "What is triple fusion? Where and how does it take place? Name the nuclei involved.", [
    {"t": "p", "x": "The fusion of one male gamete with the two polar nuclei of the central cell is called **triple fusion**."},
    {"t": "p", "x": "**Where:** in the **central cell** of the embryo sac."},
    {"t": "p", "x": "**How:** the pollen tube releases two male gametes into a synergid. One fuses with the egg (syngamy); the other moves to the central cell and fuses with the two polar nuclei."},
    {"t": "p", "x": "**Nuclei involved:** 1 male gamete (n) + 2 polar nuclei (n + n) = **primary endosperm nucleus (3n)**."}]);
  add(12, "Why do you think the zygote is dormant for some time in a fertilised ovule?", [
    {"t": "p", "x": "The zygote does not divide immediately. It waits until **some endosperm** has been formed."},
    {"t": "p", "x": "The endosperm nourishes the developing embryo, so this delay is an **adaptation** that assures the embryo of nutrition."}]);
  add(13, "Differentiate between the following.", [], { parts: [{"h": "(a) Hypocotyl and epicotyl", "blocks": [{"t": "table", "head": ["Hypocotyl", "Epicotyl"], "rows": [["Part of the embryonal axis below the level of the cotyledons", "Part of the embryonal axis above the level of the cotyledons"], ["Ends in the radicle (root tip)", "Ends in the plumule (shoot tip)"]]}]}, {"h": "(b) Coleoptile and coleorrhiza", "blocks": [{"t": "table", "head": ["Coleoptile", "Coleorrhiza"], "rows": [["Hollow foliar structure enclosing the shoot apex and leaf primordia", "Undifferentiated sheath enclosing the radicle and root cap"], ["At the upper end of the embryonal axis", "At the lower end of the embryonal axis"]]}]}, {"h": "(c) Integument and testa", "blocks": [{"t": "table", "head": ["Integument", "Testa"], "rows": [["Covering of the ovule, before fertilisation", "Outer seed coat, after fertilisation"], ["Soft", "Formed from the integument (the outer one when there are two); tough and protective"]]}]}, {"h": "(d) Perisperm and pericarp", "blocks": [{"t": "table", "head": ["Perisperm", "Pericarp"], "rows": [["Remains of the nucellus in the seed", "Wall of the fruit, formed from the ovary wall"], ["Inside the seed, e.g. black pepper and beet", "Outside the seeds; fleshy (mango) or dry (mustard)"]]}]}] });
  add(14, "Why is apple called a false fruit? Which part(s) of the flower forms the fruit?", [
    {"t": "p", "x": "A fruit normally develops only from the **ovary** and is called a true fruit."},
    {"t": "p", "x": "In apple the **thalamus** also takes part, and most of the fleshy part that we eat develops from it. So apple is a **false fruit**."}]);
  add(15, "What is meant by emasculation? When and why does a plant breeder use this technique?", [
    {"t": "p", "x": "**Emasculation** is the removal of the anthers from a bisexual flower bud with forceps before they dehisce."},
    {"t": "p", "x": "**When:** during artificial hybridisation, if the female parent bears bisexual flowers."},
    {"t": "p", "x": "**Why:** to prevent self-pollination, so that only pollen from the chosen male parent reaches the stigma. The emasculated flower is then bagged."}]);
  add(16, "If one can induce parthenocarpy with growth substances, which fruits would you select for it and why?", [
    {"t": "p", "x": "Fruits formed without fertilisation are **parthenocarpic** and seedless; banana is a natural example."},
    {"t": "p", "x": "I would select fruits in which the **seeds are a nuisance**, such as **watermelon, orange, lemon, grapes, guava and papaya**."},
    {"t": "p", "x": "**Reason:** seedless fruits are easier to eat, have more edible part and are convenient for making juice and jam."},
    {"t": "p", "x": "Fruits such as pomegranate would not be chosen, because the edible part is on the seed itself."}]);
  add(17, "Explain the role of the tapetum in the formation of the pollen grain wall.", [
    {"t": "p", "x": "The **tapetum** is the innermost wall layer of the microsporangium. Its cells have dense cytoplasm and often more than one nucleus."},
    {"t": "p", "x": "• It **nourishes** the developing pollen grains."},
    {"t": "p", "x": "• It supplies **sporopollenin** and its precursors for the exine."},
    {"t": "p", "x": "• It secretes enzymes and hormones and deposits the sticky, oily **pollenkitt** on the pollen surface."}]);
  add(18, "What is apomixis and what is its importance?", [
    {"t": "p", "x": "**Apomixis** is the formation of seeds **without fertilisation**. It is a form of asexual reproduction that mimics sexual reproduction, seen in some Asteraceae and grasses."},
    {"t": "p", "x": "**Importance:**"},
    {"t": "p", "x": "1. Seeds collected from hybrids show segregation, so farmers must buy new hybrid seed every year."},
    {"t": "p", "x": "2. If a hybrid is apomictic, its progeny does not segregate and keeps the hybrid characters."},
    {"t": "p", "x": "3. Farmers could sow seed from their own crop year after year, which lowers cost."}]);
})(typeof window !== 'undefined' ? window : globalThis);
