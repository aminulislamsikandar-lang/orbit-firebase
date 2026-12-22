// Ready-made Solutions of one chapter (m10c10). solutions.js loads this file on demand, the first time a student opens (or is about to open) a Solution of this chapter.
// Entry format and block types: see the header of /solutions-data.js. The ids listed in /solutions-data.js must match the ids in this file (tests/solutions.test.js checks it).
window.SOLN_DATA = window.SOLN_DATA || {};
Object.assign(window.SOLN_DATA, {
 "m10c10-a1": {
  "ex": "অনুশীলনী 10.1",
  "no": 1,
  "q": "এটা বৃত্তৰ কিমানডাল স্পৰ্শক থাকিব পাৰে?",
  "blocks": [
   {
    "t": "p",
    "x": "বৃত্তৰ প্ৰতিটো বিন্দুত ঠিক এডাল স্পৰ্শক আঁকিব পাৰি, আৰু বৃত্তত অসীম সংখ্যক বিন্দু আছে।"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: এটা বৃত্তৰ অসীম সংখ্যক স্পৰ্শক থাকিব পাৰে।"
   }
  ]
 },
 "m10c10-a2": {
  "ex": "অনুশীলনী 10.1",
  "no": 2,
  "q": "খালী ঠাইবোৰ পূৰণ কৰা :",
  "parts": [
   {
    "h": "(i)",
    "blocks": [
     {
      "t": "p",
      "x": "স্পৰ্শকে বৃত্তক কেৱল এটা বিন্দুত স্পৰ্শ কৰে।"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: এটা"
     }
    ]
   },
   {
    "h": "(ii)",
    "blocks": [
     {
      "t": "p",
      "x": "বৃত্তক দুটা বিন্দুত ছেদ কৰা ৰেখাক ছেদক (secant) বোলে।"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: ছেদক"
     }
    ]
   },
   {
    "h": "(iii)",
    "blocks": [
     {
      "t": "p",
      "x": "বৃত্তৰ এটা ব্যাসৰ দুয়োমূৰত দুডাল সমান্তৰাল স্পৰ্শক আঁকিব পাৰি। তিনিডাল স্পৰ্শক কেতিয়াও সমান্তৰাল হ'ব নোৱাৰে।"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: দুডাল"
     }
    ]
   },
   {
    "h": "(iv)",
    "blocks": [
     {
      "t": "p",
      "x": "স্পৰ্শক আৰু বৃত্তৰ সাধাৰণ বিন্দুটোক স্পৰ্শবিন্দু (point of contact) বোলে।"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: স্পৰ্শবিন্দু"
     }
    ]
   }
  ]
 },
 "m10c10-a3": {
  "ex": "অনুশীলনী 10.1",
  "no": 3,
  "q": "5 ছে.মি. ব্যাসাৰ্ধৰ বৃত্ত এটাৰ P বিন্দুৰ স্পৰ্শক PQ এ কেন্দ্ৰৰ মাজেৰে যোৱা এডাল ৰেখাক Q বিন্দুত এনেকৈ ছেদ কৰিছে যে OQ = 12 ছে.মি.। PQ ৰ দৈৰ্ঘ্য হ'ল :",
  "blocks": [
   {
    "t": "p",
    "x": "P স্পৰ্শবিন্দু আৰু OP ব্যাসাৰ্ধ। স্পৰ্শক PQ, গতিকে OP ⊥ PQ (উপপাদ্য 10.1: বৃত্তৰ যিকোনো বিন্দুত অঁকা স্পৰ্শক স্পৰ্শবিন্দুগামী ব্যাসাৰ্ধৰ লম্ব)\nসমকোণী △OPQ ত ∠OPQ = 90°, OP = 5 ছে.মি. আৰু OQ = 12 ছে.মি. (অতিভুজ)"
   },
   {
    "t": "p",
    "x": "পাইথাগোৰাছৰ উপপাদ্য অনুসৰি, OQ² = OP² + PQ²\nবা, 12² = 5² + PQ²\nবা, PQ² = 144 – 25 = 119\nবা, PQ = √119"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: (d) √119 ছে.মি."
   }
  ],
  "fig": "<svg viewBox=\"0 0 250 230\" width=\"250\" height=\"230\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><circle cx=\"119.3\" cy=\"151.8\" r=\"56.6\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><circle cx=\"119.3\" cy=\"151.8\" r=\"2.5\" fill=\"#111\"/><line x1=\"119.3\" y1=\"151.8\" x2=\"175.9\" y2=\"151.8\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"175.9\" y1=\"151.8\" x2=\"175.9\" y2=\"28.3\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"119.3\" y1=\"151.8\" x2=\"175.9\" y2=\"28.3\" stroke=\"#111\" stroke-width=\"1.6\"/><polyline points=\"167.9,151.8 167.9,143.8 175.9,143.8\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"109\" y=\"159.5\" font-size=\"12\" text-anchor=\"middle\">O</text><text x=\"186.3\" y=\"161.8\" font-size=\"12\" text-anchor=\"middle\">P</text><text x=\"181.4\" y=\"22.8\" font-size=\"12\" text-anchor=\"middle\">Q</text><text x=\"147.6\" y=\"165.8\" font-size=\"10\" text-anchor=\"middle\">5 cm</text><text x=\"139.6\" y=\"88.1\" font-size=\"10\" text-anchor=\"end\">12 cm</text></svg>"
 },
 "m10c10-a4": {
  "ex": "অনুশীলনী 10.1",
  "no": 4,
  "q": "এটা বৃত্ত আঁকা আৰু প্ৰদত্ত ৰেখা এডালৰ সমান্তৰালকৈ দুডাল ৰেখা আঁকা, যাৰ এডাল বৃত্তটোৰ স্পৰ্শক আৰু আনডাল ছেদক।",
  "blocks": [
   {
    "t": "p",
    "x": "**অংকনৰ ধাপ:**\n(1) O কেন্দ্ৰ আৰু যিকোনো ব্যাসাৰ্ধৰে এটা বৃত্ত আঁকোঁ আৰু প্ৰদত্ত ৰেখাডাল ℓ আঁকোঁ।\n(2) O ৰ মাজেৰে ℓ ৰ ওপৰত লম্ব OM আঁকোঁ। এই লম্বই বৃত্তক P আৰু P′ বিন্দুত কাটে।\n(3) P ত OP ৰ ওপৰত লম্বকৈ ৰেখা আঁকোঁ (অৰ্থাৎ P ত স্পৰ্শক)।"
   },
   {
    "t": "p",
    "x": "**ইয়াৰ ফলত:** OP ⊥ ℓ আৰু স্পৰ্শক ⊥ OP, গতিকে স্পৰ্শক ∥ ℓ। অৰ্থাৎ P ত অঁকা স্পৰ্শকডাল ℓ ৰ সমান্তৰাল। (P′ ত অঁকা স্পৰ্শকো ℓ ৰ সমান্তৰাল।)"
   },
   {
    "t": "p",
    "x": "(4) এতিয়া বৃত্তৰ ভিতৰৰ যিকোনো বিন্দু (যেনে OP ৰ মধ্যবিন্দু N) লৈ, N ৰ মাজেৰে ℓ ৰ সমান্তৰাল ৰেখা আঁকোঁ। এই ৰেখাই বৃত্তক দুটা বিন্দুত ছেদ কৰে, গতিকে ই ছেদক আৰু ℓ ৰ সমান্তৰাল।"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: P ত অঁকা স্পৰ্শক আৰু N ৰ মাজেৰে অঁকা ৰেখা — এই দুডালেই ℓ ৰ সমান্তৰাল, এডাল স্পৰ্শক আৰু আনডাল ছেদক।"
   }
  ]
 },
 "m10c10-b1": {
  "ex": "অনুশীলনী 10.2",
  "no": 1,
  "q": "Q বিন্দু এটাৰ পৰা বৃত্ত এটালৈ অঁকা স্পৰ্শকৰ দৈৰ্ঘ্য 24 ছে.মি. আৰু Q বিন্দুৰ পৰা কেন্দ্ৰৰ দূৰত্ব 25 ছে.মি.। বৃত্তটোৰ ব্যাসাৰ্ধ হ'ল :",
  "blocks": [
   {
    "t": "p",
    "x": "Q বিন্দুৰ পৰা স্পৰ্শক QP, য'ত P স্পৰ্শবিন্দু। OP ⊥ QP (উপপাদ্য 10.1: বৃত্তৰ যিকোনো বিন্দুত অঁকা স্পৰ্শক স্পৰ্শবিন্দুগামী ব্যাসাৰ্ধৰ লম্ব)\nসমকোণী △OPQ ত QP = 24, OQ = 25 (অতিভুজ)\nOP² = OQ² – QP² = 625 – 576 = 49\nবা, OP = 7"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: (a) 7 ছে.মি."
   }
  ],
  "fig": "<svg viewBox=\"0 0 300 190\" width=\"300\" height=\"190\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><circle cx=\"75.4\" cy=\"95\" r=\"56.2\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><circle cx=\"75.4\" cy=\"95\" r=\"2.5\" fill=\"#111\"/><line x1=\"75.4\" y1=\"95\" x2=\"91.1\" y2=\"41.1\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"91.1\" y1=\"41.1\" x2=\"276\" y2=\"95\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"75.4\" y1=\"95\" x2=\"276\" y2=\"95\" stroke=\"#111\" stroke-width=\"1.6\"/><polyline points=\"89.1,47.8 95.9,49.8 97.8,43\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"65\" y=\"102.8\" font-size=\"12\" text-anchor=\"middle\">O</text><text x=\"89.2\" y=\"34.2\" font-size=\"12\" text-anchor=\"middle\">P</text><text x=\"286.3\" y=\"102.8\" font-size=\"12\" text-anchor=\"middle\">Q</text><text x=\"189.5\" y=\"60\" font-size=\"10\" text-anchor=\"start\">24 cm</text><text x=\"175.7\" y=\"111\" font-size=\"10\" text-anchor=\"middle\">25 cm</text><text x=\"74.2\" y=\"68\" font-size=\"11\" text-anchor=\"middle\" font-style=\"italic\">r</text></svg>"
 },
 "m10c10-b2": {
  "ex": "অনুশীলনী 10.2",
  "no": 2,
  "q": "O কেন্দ্ৰৰ বৃত্ত এটালৈ T বিন্দুৰ পৰা TP আৰু TQ দুডাল স্পৰ্শক অঁকা হৈছে (P আৰু Q স্পৰ্শবিন্দু) আৰু ∠POQ = 110°। তেন্তে ∠PTQ ৰ মান হ'ল :",
  "blocks": [
   {
    "t": "p",
    "x": "OP ⊥ TP আৰু OQ ⊥ TQ (স্পৰ্শবিন্দুত ব্যাসাৰ্ধ স্পৰ্শকৰ লম্ব)\nগতিকে ∠OPT = ∠OQT = 90°"
   },
   {
    "t": "p",
    "x": "চতুৰ্ভুজ OPTQ ৰ চাৰিটা কোণৰ সমষ্টি = 360°\n∠POQ + ∠OPT + ∠PTQ + ∠OQT = 360°\nবা, 110° + 90° + ∠PTQ + 90° = 360°\nবা, ∠PTQ = 360° – 290° = 70°"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: (b) 70°"
   }
  ],
  "fig": "<svg viewBox=\"0 0 260 230\" width=\"260\" height=\"230\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><circle cx=\"130\" cy=\"140.7\" r=\"68.5\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"130\" y1=\"140.7\" x2=\"90.7\" y2=\"84.6\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"130\" y1=\"140.7\" x2=\"196.1\" y2=\"123\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"170.8\" y1=\"28.5\" x2=\"90.7\" y2=\"84.6\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"170.8\" y1=\"28.5\" x2=\"196.1\" y2=\"123\" stroke=\"#111\" stroke-width=\"1.6\"/><circle cx=\"130\" cy=\"140.7\" r=\"2.5\" fill=\"#111\"/><text x=\"123.7\" y=\"153.7\" font-size=\"12\" text-anchor=\"middle\">O</text><text x=\"81.2\" y=\"83.1\" font-size=\"12\" text-anchor=\"middle\">P</text><text x=\"206.8\" y=\"129.8\" font-size=\"12\" text-anchor=\"middle\">Q</text><text x=\"174.6\" y=\"22.2\" font-size=\"12\" text-anchor=\"middle\">T</text><polyline points=\"146.4,136.3 145.8,134.3 144.9,132.5 143.8,130.8 142.5,129.2 141.1,127.8 139.4,126.5 137.7,125.5 135.8,124.7 133.9,124.1 131.9,123.8 129.8,123.7 127.8,123.8 125.8,124.2 123.8,124.8 122,125.7 120.2,126.8\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"140.9\" y=\"114.1\" font-size=\"10\" text-anchor=\"middle\">110°</text></svg>"
 },
 "m10c10-b3": {
  "ex": "অনুশীলনী 10.2",
  "no": 3,
  "q": "O কেন্দ্ৰৰ বৃত্ত এটালৈ P বিন্দুৰ পৰা অঁকা PA আৰু PB স্পৰ্শক দুডাল পৰস্পৰৰ সৈতে 80° কোণ কৰিলে ∠POA ৰ মান হ'ল :",
  "blocks": [
   {
    "t": "p",
    "x": "PA = PB (বহিঃস্থ বিন্দুৰ পৰা স্পৰ্শক) আৰু OA = OB, OP সাধাৰণ, গতিকে △OAP ≅ △OBP (SSS)\nগতিকে ∠OPA = ∠OPB = {{1|2}}∠APB = {{1|2}} × 80° = 40°"
   },
   {
    "t": "p",
    "x": "OA ⊥ PA, গতিকে ∠OAP = 90°\n△OAP ত, ∠POA = 180° – 90° – 40° = 50°"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: (a) 50°"
   }
  ],
  "fig": "<svg viewBox=\"0 0 270 200\" width=\"270\" height=\"200\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><circle cx=\"111.5\" cy=\"100\" r=\"71.7\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><circle cx=\"111.5\" cy=\"100\" r=\"2.5\" fill=\"#111\"/><line x1=\"223\" y1=\"100\" x2=\"157.6\" y2=\"45.1\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"223\" y1=\"100\" x2=\"157.6\" y2=\"154.9\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"111.5\" y1=\"100\" x2=\"157.6\" y2=\"45.1\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"111.5\" y1=\"100\" x2=\"157.6\" y2=\"154.9\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"111.5\" y1=\"100\" x2=\"223\" y2=\"100\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><polyline points=\"153.1,50.5 158.4,55 162.9,49.6\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"153.1,149.5 158.4,145 162.9,150.4\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"101.2\" y=\"107.8\" font-size=\"12\" text-anchor=\"middle\">O</text><text x=\"235\" y=\"104\" font-size=\"12\" text-anchor=\"middle\">P</text><text x=\"157.6\" y=\"38.1\" font-size=\"12\" text-anchor=\"middle\">A</text><text x=\"157.6\" y=\"170.9\" font-size=\"12\" text-anchor=\"middle\">B</text><polyline points=\"203.1,83.3 201.7,85.1 200.5,87 199.4,89 198.6,91.1 197.9,93.3 197.4,95.5 197.1,97.7 197,100 197.1,102.3 197.4,104.5 197.9,106.7 198.6,108.9 199.4,111 200.5,113 201.7,114.9 203.1,116.7\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"177\" y=\"86\" font-size=\"10\" text-anchor=\"middle\">80°</text></svg>"
 },
 "m10c10-b4": {
  "ex": "অনুশীলনী 10.2",
  "no": 4,
  "q": "প্ৰমাণ কৰা যে বৃত্ত এটাৰ ব্যাসৰ দুয়োমূৰত অঁকা স্পৰ্শক দুডাল সমান্তৰাল।",
  "blocks": [
   {
    "t": "p",
    "x": "**দিয়া আছে:** AB বৃত্তৰ এটা ব্যাস ; A ত অঁকা স্পৰ্শক PQ আৰু B ত অঁকা স্পৰ্শক RS\n**প্ৰমাণ কৰিব লাগে:** PQ ∥ RS"
   },
   {
    "t": "p",
    "x": "**প্ৰমাণ:** AB ব্যাস, গতিকে OA আৰু OB ব্যাসাৰ্ধ আৰু AB এডাল সৰলৰেখা (O ইয়াৰ মধ্যবিন্দু)।\nPQ, A ত স্পৰ্শক, গতিকে OA ⊥ PQ, অৰ্থাৎ ∠BAQ = 90° ... (1)\nRS, B ত স্পৰ্শক, গতিকে OB ⊥ RS, অৰ্থাৎ ∠ABS = 90° ... (2)"
   },
   {
    "t": "p",
    "x": "(1) আৰু (2) ৰ পৰা ∠BAQ = ∠ABS = 90°। এই কোণ দুটা AB ছেদকৰ বিপৰীত ফালে (একান্তৰ কোণ) আৰু সমান।"
   },
   {
    "t": "ans",
    "x": "গতিকে PQ ∥ RS (প্ৰমাণিত)"
   }
  ],
  "fig": "<svg viewBox=\"0 0 250 210\" width=\"250\" height=\"210\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><circle cx=\"125\" cy=\"105\" r=\"70\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><circle cx=\"125\" cy=\"105\" r=\"2.5\" fill=\"#111\"/><line x1=\"55\" y1=\"17.5\" x2=\"55\" y2=\"192.5\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"195\" y1=\"17.5\" x2=\"195\" y2=\"192.5\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"55\" y1=\"105\" x2=\"195\" y2=\"105\" stroke=\"#111\" stroke-width=\"1.6\"/><polyline points=\"55,98 62,98 62,105\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"195,98 188,98 188,105\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"45.5\" y=\"16\" font-size=\"12\" text-anchor=\"middle\">P</text><text x=\"44.6\" y=\"202.5\" font-size=\"12\" text-anchor=\"middle\">Q</text><text x=\"204.5\" y=\"16\" font-size=\"12\" text-anchor=\"middle\">R</text><text x=\"205.4\" y=\"202.5\" font-size=\"12\" text-anchor=\"middle\">S</text><text x=\"43\" y=\"109\" font-size=\"12\" text-anchor=\"middle\">A</text><text x=\"207\" y=\"109\" font-size=\"12\" text-anchor=\"middle\">B</text><text x=\"125\" y=\"98\" font-size=\"12\" text-anchor=\"middle\">O</text></svg>"
 },
 "m10c10-b5": {
  "ex": "অনুশীলনী 10.2",
  "no": 5,
  "q": "প্ৰমাণ কৰা যে বৃত্ত এটাৰ স্পৰ্শকৰ স্পৰ্শবিন্দুত অঁকা লম্ব কেন্দ্ৰৰ মাজেৰে যায়।",
  "blocks": [
   {
    "t": "p",
    "x": "**দিয়া আছে:** O কেন্দ্ৰৰ বৃত্তৰ P বিন্দুত স্পৰ্শক PQ ; P ত PQ ৰ ওপৰত লম্ব PR\n**প্ৰমাণ কৰিব লাগে:** PR কেন্দ্ৰ O ৰ মাজেৰে যায়"
   },
   {
    "t": "p",
    "x": "**প্ৰমাণ:** OP সংযোগ কৰোঁ। স্পৰ্শক PQ ৰ স্পৰ্শবিন্দু P ত ব্যাসাৰ্ধ OP, গতিকে OP ⊥ PQ (উপপাদ্য 10.1: বৃত্তৰ যিকোনো বিন্দুত অঁকা স্পৰ্শক স্পৰ্শবিন্দুগামী ব্যাসাৰ্ধৰ লম্ব) ... (1)\nদিয়া আছে PR ⊥ PQ ... (2)"
   },
   {
    "t": "p",
    "x": "(1) আৰু (2) ৰ পৰা, P বিন্দুত PQ ৰ ওপৰত দুডাল লম্ব — OP আৰু PR — আছে। কিন্তু এটা সৰলৰেখাৰ ওপৰৰ এটা বিন্দুত কেৱল এডালেই লম্ব আঁকিব পাৰি।\nগতিকে OP আৰু PR একেডাল ৰেখা"
   },
   {
    "t": "ans",
    "x": "গতিকে স্পৰ্শবিন্দুত স্পৰ্শকৰ ওপৰত অঁকা লম্ব বৃত্তৰ কেন্দ্ৰৰ মাজেৰে যায়। (প্ৰমাণিত)"
   }
  ],
  "fig": "<svg viewBox=\"0 0 250 220\" width=\"250\" height=\"220\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><circle cx=\"118.4\" cy=\"113.3\" r=\"66.2\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><circle cx=\"118.4\" cy=\"113.3\" r=\"2.5\" fill=\"#111\"/><line x1=\"25.7\" y1=\"179.5\" x2=\"217.7\" y2=\"179.5\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"118.4\" y1=\"179.5\" x2=\"118.4\" y2=\"27.2\" stroke=\"#111\" stroke-width=\"1.6\"/><polyline points=\"126.4,179.5 126.4,171.5 118.4,171.5\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"118.4\" y=\"195.5\" font-size=\"12\" text-anchor=\"middle\">P</text><text x=\"223.1\" y=\"183.5\" font-size=\"12\" text-anchor=\"middle\">Q</text><text x=\"118.4\" y=\"20.2\" font-size=\"12\" text-anchor=\"middle\">R</text><text x=\"130.4\" y=\"117.3\" font-size=\"12\" text-anchor=\"middle\">O</text></svg>"
 },
 "m10c10-b6": {
  "ex": "অনুশীলনী 10.2",
  "no": 6,
  "q": "বৃত্ত এটাৰ কেন্দ্ৰৰ পৰা 5 ছে.মি. দূৰত্বত থকা A বিন্দু এটাৰ পৰা বৃত্তটোলৈ অঁকা স্পৰ্শকৰ দৈৰ্ঘ্য 4 ছে.মি.। বৃত্তটোৰ ব্যাসাৰ্ধ উলিওৱা।",
  "blocks": [
   {
    "t": "p",
    "x": "ধৰা হ'ল O কেন্দ্ৰ, A বহিঃস্থ বিন্দু, AP স্পৰ্শক (P স্পৰ্শবিন্দু)। OA = 5 ছে.মি., AP = 4 ছে.মি.\nOP ⊥ AP, গতিকে সমকোণী △OPA ত OA অতিভুজ"
   },
   {
    "t": "p",
    "x": "OP² = OA² – AP² = 25 – 16 = 9\nবা, OP = 3"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: বৃত্তটোৰ ব্যাসাৰ্ধ 3 ছে.মি."
   }
  ],
  "fig": "<svg viewBox=\"0 0 270 190\" width=\"270\" height=\"190\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><circle cx=\"107.1\" cy=\"95\" r=\"69.7\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><circle cx=\"107.1\" cy=\"95\" r=\"2.5\" fill=\"#111\"/><line x1=\"107.1\" y1=\"95\" x2=\"148.9\" y2=\"39.2\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"148.9\" y1=\"39.2\" x2=\"223.3\" y2=\"95\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"107.1\" y1=\"95\" x2=\"223.3\" y2=\"95\" stroke=\"#111\" stroke-width=\"1.6\"/><polyline points=\"144.7,44.8 150.3,49 154.5,43.4\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"96.8\" y=\"102.8\" font-size=\"12\" text-anchor=\"middle\">O</text><text x=\"147\" y=\"32.4\" font-size=\"12\" text-anchor=\"middle\">P</text><text x=\"233.6\" y=\"102.8\" font-size=\"12\" text-anchor=\"middle\">A</text><text x=\"165.2\" y=\"111\" font-size=\"10\" text-anchor=\"middle\">5 cm</text><text x=\"194.1\" y=\"61.1\" font-size=\"10\" text-anchor=\"start\">4 cm</text><text x=\"119\" y=\"67.1\" font-size=\"11\" text-anchor=\"middle\" font-style=\"italic\">r</text></svg>"
 },
 "m10c10-b7": {
  "ex": "অনুশীলনী 10.2",
  "no": 7,
  "q": "একে কেন্দ্ৰৰ দুটা বৃত্তৰ ব্যাসাৰ্ধ 5 ছে.মি. আৰু 3 ছে.মি.। ডাঙৰ বৃত্তটোৰ যি জ্যাই সৰু বৃত্তটোক স্পৰ্শ কৰে সেই জ্যা ডালৰ দৈৰ্ঘ্য উলিওৱা।",
  "blocks": [
   {
    "t": "p",
    "x": "ধৰা হ'ল কেন্দ্ৰ O, ডাঙৰ বৃত্তৰ ব্যাসাৰ্ধ OA = 5 ছে.মি., সৰু বৃত্তৰ ব্যাসাৰ্ধ OM = 3 ছে.মি.। জ্যা AB সৰু বৃত্তক M বিন্দুত স্পৰ্শ কৰে, গতিকে OM ⊥ AB"
   },
   {
    "t": "p",
    "x": "সমকোণী △OMA ত, AM² = OA² – OM² = 25 – 9 = 16\nবা, AM = 4"
   },
   {
    "t": "p",
    "x": "কেন্দ্ৰৰ পৰা জ্যালৈ অঁকা লম্বই জ্যাক সমদ্বিখণ্ডিত কৰে, গতিকে AB = 2 × AM = 2 × 4 = 8"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: জ্যাডালৰ দৈৰ্ঘ্য 8 ছে.মি."
   }
  ],
  "fig": "<svg viewBox=\"0 0 240 230\" width=\"240\" height=\"230\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><circle cx=\"120\" cy=\"115\" r=\"95.4\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><circle cx=\"120\" cy=\"115\" r=\"57.2\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><circle cx=\"120\" cy=\"115\" r=\"2.5\" fill=\"#111\"/><line x1=\"43.7\" y1=\"172.2\" x2=\"196.3\" y2=\"172.2\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"120\" y1=\"115\" x2=\"43.7\" y2=\"172.2\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"120\" y1=\"115\" x2=\"120\" y2=\"172.2\" stroke=\"#111\" stroke-width=\"1.6\"/><polyline points=\"120,165.2 127,165.2 127,172.2\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"120\" y=\"108\" font-size=\"12\" text-anchor=\"middle\">O</text><text x=\"32.4\" y=\"180.3\" font-size=\"12\" text-anchor=\"middle\">A</text><text x=\"207.6\" y=\"180.3\" font-size=\"12\" text-anchor=\"middle\">B</text><text x=\"120\" y=\"188.2\" font-size=\"12\" text-anchor=\"middle\">M</text><text x=\"73.9\" y=\"141.6\" font-size=\"10\" text-anchor=\"end\">5 cm</text><text x=\"128\" y=\"145.6\" font-size=\"10\" text-anchor=\"start\">3 cm</text></svg>"
 },
 "m10c10-b8": {
  "ex": "অনুশীলনী 10.2",
  "no": 8,
  "q": "ABCD চতুৰ্ভুজ এটা বৃত্তৰ পৰিলিখিত (অৰ্থাৎ চতুৰ্ভুজটোৰ চাৰিওটা বাহু বৃত্তটোৱে স্পৰ্শ কৰে)। প্ৰমাণ কৰা যে AB + CD = AD + BC।",
  "blocks": [
   {
    "t": "p",
    "x": "**দিয়া আছে:** ABCD চতুৰ্ভুজ বৃত্ত এটাৰ পৰিলিখিত ; বৃত্তই AB, BC, CD, DA ক ক্ৰমে P, Q, R, S ত স্পৰ্শ কৰিছে\n**প্ৰমাণ কৰিব লাগে:** AB + CD = AD + BC"
   },
   {
    "t": "p",
    "x": "**প্ৰমাণ:** বহিঃস্থ বিন্দুৰ পৰা বৃত্তলৈ অঁকা স্পৰ্শকৰ দৈৰ্ঘ্য সমান (উপপাদ্য 10.2: বহিঃস্থ বিন্দুৰ পৰা বৃত্তলৈ অঁকা স্পৰ্শকৰ দৈৰ্ঘ্য সমান)\nA ৰ পৰা: AP = AS ... (1)\nB ৰ পৰা: BP = BQ ... (2)\nC ৰ পৰা: CR = CQ ... (3)\nD ৰ পৰা: DR = DS ... (4)"
   },
   {
    "t": "p",
    "x": "(1), (2), (3) আৰু (4) যোগ কৰি,\nAP + BP + CR + DR = AS + BQ + CQ + DS\nবা, (AP + BP) + (CR + DR) = (AS + DS) + (BQ + CQ)"
   },
   {
    "t": "ans",
    "x": "বা, AB + CD = AD + BC (প্ৰমাণিত)"
   }
  ],
  "fig": "<svg viewBox=\"0 0 280 240\" width=\"280\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><circle cx=\"144.5\" cy=\"120.2\" r=\"86.5\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><polygon points=\"71.5,204.1 239.2,210 224,36.4 40.8,30\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><circle cx=\"141.5\" cy=\"206.6\" r=\"2.3\" fill=\"#111\"/><circle cx=\"230.7\" cy=\"112.6\" r=\"2.3\" fill=\"#111\"/><circle cx=\"147.5\" cy=\"33.7\" r=\"2.3\" fill=\"#111\"/><circle cx=\"59.4\" cy=\"135.2\" r=\"2.3\" fill=\"#111\"/><text x=\"63\" y=\"216.6\" font-size=\"12\" text-anchor=\"middle\">A</text><text x=\"247.7\" y=\"222.5\" font-size=\"12\" text-anchor=\"middle\">B</text><text x=\"232.5\" y=\"31.9\" font-size=\"12\" text-anchor=\"middle\">C</text><text x=\"31.6\" y=\"26.3\" font-size=\"12\" text-anchor=\"middle\">D</text><text x=\"141.5\" y=\"198.6\" font-size=\"12\" text-anchor=\"middle\">P</text><text x=\"218.7\" y=\"116.6\" font-size=\"12\" text-anchor=\"middle\">Q</text><text x=\"147.5\" y=\"49.7\" font-size=\"12\" text-anchor=\"middle\">R</text><text x=\"71.4\" y=\"139.2\" font-size=\"12\" text-anchor=\"middle\">S</text></svg>"
 },
 "m10c10-b9": {
  "ex": "অনুশীলনী 10.2",
  "no": 9,
  "q": "O কেন্দ্ৰৰ বৃত্ত এটাৰ XY আৰু X′Y′ দুডাল সমান্তৰাল স্পৰ্শক। স্পৰ্শবিন্দু C থকা আন এডাল স্পৰ্শক AB এ XY ক A বিন্দুত আৰু X′Y′ ক B বিন্দুত ছেদ কৰিছে। প্ৰমাণ কৰা যে ∠AOB = 90°।",
  "blocks": [
   {
    "t": "p",
    "x": "**দিয়া আছে:** XY ∥ X′Y′ দুডাল স্পৰ্শক (স্পৰ্শবিন্দু ক্ৰমে P, Q) ; C ত স্পৰ্শক AB এ XY ক A ত আৰু X′Y′ ক B ত কাটে\n**প্ৰমাণ কৰিব লাগে:** ∠AOB = 90°"
   },
   {
    "t": "p",
    "x": "**প্ৰমাণ:** OP, OC, OQ সংযোগ কৰোঁ।\nOP ⊥ XY, OQ ⊥ X′Y′ আৰু XY ∥ X′Y′, গতিকে P, O, Q এডাল সৰলৰেখাত (POQ ব্যাস), অৰ্থাৎ ∠POQ = 180°"
   },
   {
    "t": "p",
    "x": "△OPA আৰু △OCA ত,\nOP = OC (একেটা বৃত্তৰ ব্যাসাৰ্ধ)\nOA সাধাৰণ\n∠OPA = ∠OCA = 90° (স্পৰ্শবিন্দুত ব্যাসাৰ্ধ ⊥ স্পৰ্শক)\nRHS নীতি অনুসৰি △OPA ≅ △OCA, গতিকে ∠AOP = ∠AOC ... (1)"
   },
   {
    "t": "p",
    "x": "একেদৰে △OQB ≅ △OCB, গতিকে ∠BOQ = ∠BOC ... (2)"
   },
   {
    "t": "p",
    "x": "∠POQ = ∠AOP + ∠AOC + ∠BOC + ∠BOQ = 180°\n(1) আৰু (2) ব্যৱহাৰ কৰি, 2∠AOC + 2∠BOC = 180°\nবা, ∠AOC + ∠BOC = 90°"
   },
   {
    "t": "ans",
    "x": "গতিকে ∠AOB = ∠AOC + ∠BOC = 90° (প্ৰমাণিত)"
   }
  ],
  "fig": "<svg viewBox=\"0 0 290 220\" width=\"290\" height=\"220\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><circle cx=\"127.9\" cy=\"110\" r=\"75.9\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"21.6\" y1=\"34.1\" x2=\"257\" y2=\"34.1\" stroke=\"#111\" stroke-width=\"1.6\"/><polyline points=\"250.7,37.1 257,34.1 250.7,31\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><polyline points=\"27.9,31 21.6,34.1 27.9,37.1\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"21.6\" y1=\"185.9\" x2=\"257\" y2=\"185.9\" stroke=\"#111\" stroke-width=\"1.6\"/><polyline points=\"250.7,189 257,185.9 250.7,182.9\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><polyline points=\"27.9,182.9 21.6,185.9 27.9,189\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"127.9\" y1=\"34.1\" x2=\"127.9\" y2=\"185.9\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"174.2\" y1=\"29.5\" x2=\"249.2\" y2=\"190.5\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"127.9\" y1=\"110\" x2=\"176.3\" y2=\"34.1\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"127.9\" y1=\"110\" x2=\"247.1\" y2=\"185.9\" stroke=\"#111\" stroke-width=\"1.6\"/><circle cx=\"127.9\" cy=\"110\" r=\"2.5\" fill=\"#111\"/><text x=\"19.6\" y=\"28.1\" font-size=\"11\" text-anchor=\"middle\">X</text><text x=\"261\" y=\"28.1\" font-size=\"11\" text-anchor=\"middle\">Y</text><text x=\"18.6\" y=\"200.9\" font-size=\"11\" text-anchor=\"middle\">X'</text><text x=\"267\" y=\"200.9\" font-size=\"11\" text-anchor=\"middle\">Y'</text><text x=\"126\" y=\"27.2\" font-size=\"12\" text-anchor=\"middle\">P</text><text x=\"125.8\" y=\"201.8\" font-size=\"12\" text-anchor=\"middle\">Q</text><text x=\"117.6\" y=\"117.8\" font-size=\"12\" text-anchor=\"middle\">O</text><text x=\"207.1\" y=\"78.1\" font-size=\"12\" text-anchor=\"middle\">C</text><text x=\"178.4\" y=\"26.2\" font-size=\"12\" text-anchor=\"middle\">A</text><text x=\"253.6\" y=\"201.2\" font-size=\"12\" text-anchor=\"middle\">B</text></svg>"
 },
 "m10c10-b10": {
  "ex": "অনুশীলনী 10.2",
  "no": 10,
  "q": "প্ৰমাণ কৰা যে এটা বহিঃস্থ বিন্দুৰ পৰা বৃত্ত এটালৈ অঁকা দুডাল স্পৰ্শকৰ মাজৰ কোণ, স্পৰ্শবিন্দু দুটাৰ সংযোগী ৰেখাখণ্ডই কেন্দ্ৰত উৎপন্ন কৰা কোণৰ সম্পূৰক।",
  "blocks": [
   {
    "t": "p",
    "x": "**দিয়া আছে:** বহিঃস্থ বিন্দু P ৰ পৰা O কেন্দ্ৰৰ বৃত্তলৈ অঁকা স্পৰ্শক PA আৰু PB (A, B স্পৰ্শবিন্দু)\n**প্ৰমাণ কৰিব লাগে:** ∠APB + ∠AOB = 180°"
   },
   {
    "t": "p",
    "x": "**প্ৰমাণ:** OA ⊥ PA আৰু OB ⊥ PB (স্পৰ্শবিন্দুত ব্যাসাৰ্ধ ⊥ স্পৰ্শক)\nগতিকে ∠OAP = 90° আৰু ∠OBP = 90°"
   },
   {
    "t": "p",
    "x": "চতুৰ্ভুজ OAPB ৰ কোণকেইটাৰ সমষ্টি = 360°\n∠AOB + ∠OAP + ∠APB + ∠OBP = 360°\nবা, ∠AOB + 90° + ∠APB + 90° = 360°\nবা, ∠AOB + ∠APB = 180°"
   },
   {
    "t": "ans",
    "x": "গতিকে স্পৰ্শক দুডালৰ মাজৰ কোণ, স্পৰ্শবিন্দু দুটাৰ সংযোগী ৰেখাখণ্ডই কেন্দ্ৰত উৎপন্ন কৰা কোণৰ সম্পূৰক। (প্ৰমাণিত)"
   }
  ],
  "fig": "<svg viewBox=\"0 0 270 200\" width=\"270\" height=\"200\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><circle cx=\"104.8\" cy=\"100\" r=\"71.7\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><circle cx=\"104.8\" cy=\"100\" r=\"2.5\" fill=\"#111\"/><line x1=\"229.7\" y1=\"100\" x2=\"145.9\" y2=\"41.3\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"229.7\" y1=\"100\" x2=\"145.9\" y2=\"158.7\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"104.8\" y1=\"100\" x2=\"145.9\" y2=\"41.3\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"104.8\" y1=\"100\" x2=\"145.9\" y2=\"158.7\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"104.8\" y1=\"100\" x2=\"229.7\" y2=\"100\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><polyline points=\"141.9,47 147.6,51 151.6,45.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"141.9,153 147.6,149 151.6,154.7\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"94.4\" y=\"107.8\" font-size=\"12\" text-anchor=\"middle\">O</text><text x=\"241.7\" y=\"104\" font-size=\"12\" text-anchor=\"middle\">P</text><text x=\"145.9\" y=\"34.3\" font-size=\"12\" text-anchor=\"middle\">A</text><text x=\"145.9\" y=\"174.7\" font-size=\"12\" text-anchor=\"middle\">B</text></svg>"
 },
 "m10c10-b11": {
  "ex": "অনুশীলনী 10.2",
  "no": 11,
  "q": "প্ৰমাণ কৰা যে বৃত্ত এটাক পৰিলিখিত কৰা সামান্তৰিক এটা ৰম্বাছ।",
  "blocks": [
   {
    "t": "p",
    "x": "**দিয়া আছে:** ABCD সামান্তৰিক এটা বৃত্তৰ পৰিলিখিত\n**প্ৰমাণ কৰিব লাগে:** ABCD এটা ৰম্বাছ"
   },
   {
    "t": "p",
    "x": "**প্ৰমাণ:** ABCD বৃত্তৰ পৰিলিখিত চতুৰ্ভুজ, গতিকে AB + CD = AD + BC ... (1) (প্ৰশ্ন 8 ৰ ফল)\nABCD সামান্তৰিক, গতিকে বিপৰীত বাহু সমান: AB = CD আৰু AD = BC"
   },
   {
    "t": "p",
    "x": "(1) ত বহুৱাই, AB + AB = AD + AD\nবা, 2AB = 2AD\nবা, AB = AD\nগতিকে AB = BC = CD = DA (চাৰিওটা বাহু সমান)"
   },
   {
    "t": "ans",
    "x": "গতিকে ABCD এটা ৰম্বাছ (প্ৰমাণিত)"
   }
  ],
  "fig": "<svg viewBox=\"0 0 270 190\" width=\"270\" height=\"190\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><circle cx=\"135\" cy=\"95\" r=\"56.2\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><circle cx=\"135\" cy=\"95\" r=\"2.2\" fill=\"#111\"/><polygon points=\"33.8,95 135,162.5 236.2,95 135,27.5\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"21.8\" y=\"99\" font-size=\"12\" text-anchor=\"middle\">A</text><text x=\"135\" y=\"178.5\" font-size=\"12\" text-anchor=\"middle\">B</text><text x=\"248.2\" y=\"99\" font-size=\"12\" text-anchor=\"middle\">C</text><text x=\"135\" y=\"20.5\" font-size=\"12\" text-anchor=\"middle\">D</text></svg>"
 },
 "m10c10-b12": {
  "ex": "অনুশীলনী 10.2",
  "no": 12,
  "q": "4 ছে.মি. ব্যাসাৰ্ধৰ বৃত্ত এটাক পৰিলিখিত কৰি △ABC এটা অঁকা হৈছে। স্পৰ্শবিন্দু D ই BC বাহুক BD আৰু DC দুটা খণ্ডত বিভক্ত কৰিছে আৰু ইহঁতৰ দৈৰ্ঘ্য ক্ৰমে 8 ছে.মি. আৰু 6 ছে.মি.। AB আৰু AC বাহুৰ দৈৰ্ঘ্য উলিওৱা।",
  "blocks": [
   {
    "t": "p",
    "x": "ধৰা হ'ল বৃত্তটোৱে AB ক E ত, BC ক D ত আৰু AC ক F ত স্পৰ্শ কৰিছে। বৃত্তৰ ব্যাসাৰ্ধ r = 4, BD = 8, DC = 6\nস্পৰ্শকৰ দৈৰ্ঘ্য সমান: BE = BD = 8, CF = CD = 6\nধৰা হ'ল AE = AF = x"
   },
   {
    "t": "p",
    "x": "গতিকে AB = x + 8, AC = x + 6, BC = 8 + 6 = 14\nঅৰ্ধ-পৰিসীমা s = {{(x + 8) + 14 + (x + 6)|2}} = x + 14"
   },
   {
    "t": "p",
    "x": "△ABC ৰ কালি = {{1|2}} × r × (পৰিসীমা) = r × s = 4(x + 14) (কেন্দ্ৰ O ৰ পৰা বাহুকেইটালৈ লম্ব r)\nহিৰণৰ সূত্ৰ অনুসৰি কালি = √[s(s – a)(s – b)(s – c)] = √[(x + 14)(x)(8)(6)]\nগতিকে 4(x + 14) = √[48x(x + 14)]"
   },
   {
    "t": "p",
    "x": "বৰ্গ কৰি, 16(x + 14)² = 48x(x + 14)\nবা, x + 14 = 3x (x + 14 ≠ 0)\nবা, 2x = 14\nবা, x = 7"
   },
   {
    "t": "p",
    "x": "AB = 7 + 8 = 15, AC = 7 + 6 = 13\nপৰীক্ষা: বাহু 15, 13, 14 ; s = 21 ; কালি = √(21 × 6 × 8 × 7) = 84 ; r = {{84|21}} = 4 ✓"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: AB = 15 ছে.মি. আৰু AC = 13 ছে.মি."
   }
  ],
  "fig": "<svg viewBox=\"0 0 280 230\" width=\"280\" height=\"230\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><polygon points=\"108.3,20 29.2,210 250.8,210\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><circle cx=\"124.2\" cy=\"146.7\" r=\"63.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"124.2\" y1=\"146.7\" x2=\"124.2\" y2=\"210\" stroke=\"#111\" stroke-width=\"1.6\"/><polyline points=\"124.2,203 131.2,203 131.2,210\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><circle cx=\"124.2\" cy=\"146.7\" r=\"2.5\" fill=\"#111\"/><text x=\"108.3\" y=\"13\" font-size=\"12\" text-anchor=\"middle\">A</text><text x=\"21.4\" y=\"221.8\" font-size=\"12\" text-anchor=\"middle\">C</text><text x=\"258.6\" y=\"221.8\" font-size=\"12\" text-anchor=\"middle\">B</text><text x=\"124.2\" y=\"225\" font-size=\"12\" text-anchor=\"middle\">D</text><text x=\"115.5\" y=\"145.7\" font-size=\"12\" text-anchor=\"middle\">O</text><text x=\"76.7\" y=\"226\" font-size=\"10\" text-anchor=\"middle\">6 cm</text><text x=\"187.5\" y=\"226\" font-size=\"10\" text-anchor=\"middle\">8 cm</text></svg>"
 },
 "m10c10-b13": {
  "ex": "অনুশীলনী 10.2",
  "no": 13,
  "q": "প্ৰমাণ কৰা যে বৃত্ত এটাক পৰিলিখিত কৰা চতুৰ্ভুজ এটাৰ বিপৰীত বাহুবোৰে বৃত্তটোৰ কেন্দ্ৰত সম্পূৰক কোণ উৎপন্ন কৰে।",
  "blocks": [
   {
    "t": "p",
    "x": "**দিয়া আছে:** ABCD চতুৰ্ভুজ O কেন্দ্ৰৰ বৃত্তৰ পৰিলিখিত ; বৃত্তই AB, BC, CD, DA ক ক্ৰমে P, Q, R, S ত স্পৰ্শ কৰিছে\n**প্ৰমাণ কৰিব লাগে:** ∠AOB + ∠COD = 180° আৰু ∠BOC + ∠DOA = 180°"
   },
   {
    "t": "p",
    "x": "**প্ৰমাণ:** OA, OB, OC, OD, OP, OQ, OR, OS সংযোগ কৰোঁ।\n△OAP আৰু △OAS ত OP = OS (ব্যাসাৰ্ধ), OA সাধাৰণ, ∠OPA = ∠OSA = 90°\nRHS অনুসৰি △OAP ≅ △OAS, গতিকে ∠AOP = ∠AOS = ∠1 (ধৰা হ'ল)\nএকেদৰে ∠BOP = ∠BOQ = ∠2, ∠COQ = ∠COR = ∠3, ∠DOR = ∠DOS = ∠4"
   },
   {
    "t": "p",
    "x": "O ৰ চাৰিওফালৰ কোণৰ সমষ্টি 360°\n2∠1 + 2∠2 + 2∠3 + 2∠4 = 360°\nবা, ∠1 + ∠2 + ∠3 + ∠4 = 180°"
   },
   {
    "t": "p",
    "x": "∠AOB = ∠1 + ∠2 আৰু ∠COD = ∠3 + ∠4\nগতিকে ∠AOB + ∠COD = ∠1 + ∠2 + ∠3 + ∠4 = 180°\nএকেদৰে ∠BOC = ∠2 + ∠3 আৰু ∠DOA = ∠4 + ∠1, গতিকে ∠BOC + ∠DOA = 180°"
   },
   {
    "t": "ans",
    "x": "গতিকে বিপৰীত বাহুবোৰে কেন্দ্ৰত সম্পূৰক কোণ উৎপন্ন কৰে। (প্ৰমাণিত)"
   }
  ],
  "fig": "<svg viewBox=\"0 0 280 240\" width=\"280\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><circle cx=\"144.5\" cy=\"120.2\" r=\"86.5\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><polygon points=\"71.5,204.1 239.2,210 224,36.4 40.8,30\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><circle cx=\"144.5\" cy=\"120.2\" r=\"2.5\" fill=\"#111\"/><line x1=\"144.5\" y1=\"120.2\" x2=\"71.5\" y2=\"204.1\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"144.5\" y1=\"120.2\" x2=\"239.2\" y2=\"210\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"144.5\" y1=\"120.2\" x2=\"224\" y2=\"36.4\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"144.5\" y1=\"120.2\" x2=\"40.8\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><circle cx=\"141.5\" cy=\"206.6\" r=\"2.2\" fill=\"#111\"/><circle cx=\"230.7\" cy=\"112.6\" r=\"2.2\" fill=\"#111\"/><circle cx=\"147.5\" cy=\"33.7\" r=\"2.2\" fill=\"#111\"/><circle cx=\"59.4\" cy=\"135.2\" r=\"2.2\" fill=\"#111\"/><text x=\"63\" y=\"216.6\" font-size=\"12\" text-anchor=\"middle\">A</text><text x=\"247.7\" y=\"222.5\" font-size=\"12\" text-anchor=\"middle\">B</text><text x=\"232.5\" y=\"31.9\" font-size=\"12\" text-anchor=\"middle\">C</text><text x=\"31.6\" y=\"26.3\" font-size=\"12\" text-anchor=\"middle\">D</text><text x=\"150.5\" y=\"113.8\" font-size=\"12\" text-anchor=\"middle\">O</text><text x=\"141.5\" y=\"198.6\" font-size=\"12\" text-anchor=\"middle\">P</text><text x=\"218.7\" y=\"116.6\" font-size=\"12\" text-anchor=\"middle\">Q</text><text x=\"147.5\" y=\"49.7\" font-size=\"12\" text-anchor=\"middle\">R</text><text x=\"71.4\" y=\"139.2\" font-size=\"12\" text-anchor=\"middle\">S</text></svg>"
 },
 "m10c10-x1": {
  "ex": "উদাহৰণ",
  "no": 1,
  "title": "উদাহৰণ 1",
  "q": "কেন্দ্ৰৰ পৰা 17 ছে.মি. দূৰৰ এটা বিন্দুৰ পৰা বৃত্তলৈ অঁকা স্পৰ্শকৰ দৈৰ্ঘ্য কিমান, যদি বৃত্তটোৰ ব্যাসাৰ্ধ 8 ছে.মি.?",
  "blocks": [
   {
    "t": "p",
    "x": "স্পৰ্শকৰ দৈৰ্ঘ্য = √[(কেন্দ্ৰৰ পৰা দূৰত্ব)² – (ব্যাসাৰ্ধ)²] = √(17² – 8²) = √(289 – 64) = √225 = 15"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: (b) 15 ছে.মি."
   }
  ],
  "fig": "<svg viewBox=\"0 0 300 190\" width=\"300\" height=\"190\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><circle cx=\"104.9\" cy=\"95\" r=\"75.2\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><circle cx=\"104.9\" cy=\"95\" r=\"2.5\" fill=\"#111\"/><line x1=\"104.9\" y1=\"95\" x2=\"140.3\" y2=\"28.6\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"140.3\" y1=\"28.6\" x2=\"264.7\" y2=\"95\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"104.9\" y1=\"95\" x2=\"264.7\" y2=\"95\" stroke=\"#111\" stroke-width=\"1.6\"/><polyline points=\"137,34.8 143.1,38.1 146.4,31.9\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"94.5\" y=\"102.8\" font-size=\"12\" text-anchor=\"middle\">O</text><text x=\"138.4\" y=\"21.8\" font-size=\"12\" text-anchor=\"middle\">T</text><text x=\"275.1\" y=\"102.8\" font-size=\"12\" text-anchor=\"middle\">P</text><text x=\"113.6\" y=\"61.8\" font-size=\"10\" text-anchor=\"end\">8 cm</text><text x=\"184.8\" y=\"111\" font-size=\"10\" text-anchor=\"middle\">17 cm</text></svg>"
 },
 "m10c10-x2": {
  "ex": "উদাহৰণ",
  "no": 2,
  "title": "উদাহৰণ 2",
  "q": "স্পৰ্শবিন্দুত স্পৰ্শক আৰু ব্যাসাৰ্ধৰ মাজৰ কোণ হ'ল",
  "blocks": [
   {
    "t": "p",
    "x": "স্পৰ্শবিন্দুত অঁকা ব্যাসাৰ্ধ স্পৰ্শকৰ লম্ব (উপপাদ্য 10.1: বৃত্তৰ যিকোনো বিন্দুত অঁকা স্পৰ্শক স্পৰ্শবিন্দুগামী ব্যাসাৰ্ধৰ লম্ব)"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: (d) 90°"
   }
  ],
  "fig": "<svg viewBox=\"0 0 230 200\" width=\"230\" height=\"200\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><circle cx=\"115\" cy=\"96.6\" r=\"68.8\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><circle cx=\"115\" cy=\"96.6\" r=\"2.5\" fill=\"#111\"/><line x1=\"115\" y1=\"96.6\" x2=\"115\" y2=\"165.4\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"25.6\" y1=\"165.4\" x2=\"204.4\" y2=\"165.4\" stroke=\"#111\" stroke-width=\"1.6\"/><polyline points=\"115,157.4 123,157.4 123,165.4\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"127\" y=\"100.6\" font-size=\"12\" text-anchor=\"middle\">O</text><text x=\"115\" y=\"181.4\" font-size=\"12\" text-anchor=\"middle\">P</text><text x=\"176.9\" y=\"159.4\" font-size=\"10\" text-anchor=\"middle\">tangent</text></svg>"
 },
 "m10c10-x3": {
  "ex": "উদাহৰণ",
  "no": 3,
  "title": "উদাহৰণ 3",
  "q": "P বিন্দুৰ পৰা বৃত্ত এটালৈ অঁকা PA আৰু PB স্পৰ্শক দুডালৰ মাজৰ কোণ ∠APB = 60° হ'লে ∠PAB ৰ মান হ'ল",
  "blocks": [
   {
    "t": "p",
    "x": "PA = PB (বহিঃস্থ বিন্দুৰ পৰা স্পৰ্শকৰ দৈৰ্ঘ্য সমান), গতিকে △PAB সমদ্বিবাহু আৰু ∠PAB = ∠PBA\n∠PAB + ∠PBA + ∠APB = 180°\nবা, 2∠PAB = 180° – 60° = 120°\nবা, ∠PAB = 60°"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: (c) 60°"
   }
  ],
  "fig": "<svg viewBox=\"0 0 270 200\" width=\"270\" height=\"200\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><circle cx=\"97\" cy=\"100\" r=\"69.1\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><circle cx=\"97\" cy=\"100\" r=\"2.5\" fill=\"#111\"/><line x1=\"235.3\" y1=\"100\" x2=\"131.5\" y2=\"40.1\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"235.3\" y1=\"100\" x2=\"131.5\" y2=\"159.9\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"97\" y1=\"100\" x2=\"131.5\" y2=\"40.1\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"97\" y1=\"100\" x2=\"131.5\" y2=\"159.9\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"97\" y1=\"100\" x2=\"235.3\" y2=\"100\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><polyline points=\"128,46.2 134.1,49.7 137.6,43.6\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"128,153.8 134.1,150.3 137.6,156.4\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"86.6\" y=\"107.8\" font-size=\"12\" text-anchor=\"middle\">O</text><text x=\"247.3\" y=\"104\" font-size=\"12\" text-anchor=\"middle\">P</text><text x=\"131.5\" y=\"33.1\" font-size=\"12\" text-anchor=\"middle\">A</text><text x=\"131.5\" y=\"175.9\" font-size=\"12\" text-anchor=\"middle\">B</text><polyline points=\"212.7,87 211.9,88.5 211.2,90.1 210.6,91.6 210.1,93.3 209.8,94.9 209.5,96.6 209.3,98.3 209.3,100 209.3,101.7 209.5,103.4 209.8,105.1 210.1,106.7 210.6,108.4 211.2,109.9 211.9,111.5 212.7,113\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"189.3\" y=\"86\" font-size=\"10\" text-anchor=\"middle\">60°</text></svg>"
 },
 "m10c10-x4": {
  "ex": "উদাহৰণ",
  "no": 4,
  "title": "উদাহৰণ 4",
  "q": "এটা বৃত্তই △ABC ৰ বাহুকেইটাক P, Q, R বিন্দুত স্পৰ্শ কৰিছে (P, AB ত; Q, BC ত; R, CA ত)। যদি AP = 4 ছে.মি., BP = 6 ছে.মি. আৰু CQ = 5 ছে.মি. হয়, তেন্তে ত্ৰিভুজটোৰ পৰিসীমা হ'ল",
  "blocks": [
   {
    "t": "p",
    "x": "বহিঃস্থ বিন্দুৰ পৰা স্পৰ্শকৰ দৈৰ্ঘ্য সমান:\nA ৰ পৰা AR = AP = 4\nB ৰ পৰা BQ = BP = 6\nC ৰ পৰা CR = CQ = 5"
   },
   {
    "t": "p",
    "x": "AB = AP + PB = 4 + 6 = 10\nBC = BQ + QC = 6 + 5 = 11\nCA = CR + RA = 5 + 4 = 9\nপৰিসীমা = 10 + 11 + 9 = 30"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: (b) 30 ছে.মি."
   }
  ],
  "fig": "<svg viewBox=\"0 0 290 200\" width=\"290\" height=\"200\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><polygon points=\"161.1,28 42.3,172 247.7,172\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><circle cx=\"154.3\" cy=\"119.2\" r=\"52.8\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><circle cx=\"113.6\" cy=\"85.6\" r=\"2.4\" fill=\"#111\"/><circle cx=\"154.3\" cy=\"172\" r=\"2.4\" fill=\"#111\"/><circle cx=\"199.6\" cy=\"92\" r=\"2.4\" fill=\"#111\"/><text x=\"161.1\" y=\"21\" font-size=\"12\" text-anchor=\"middle\">A</text><text x=\"34.5\" y=\"183.8\" font-size=\"12\" text-anchor=\"middle\">B</text><text x=\"255.5\" y=\"183.8\" font-size=\"12\" text-anchor=\"middle\">C</text><text x=\"103.2\" y=\"83.6\" font-size=\"12\" text-anchor=\"middle\">P</text><text x=\"154.3\" y=\"188\" font-size=\"12\" text-anchor=\"middle\">Q</text><text x=\"210\" y=\"90\" font-size=\"12\" text-anchor=\"middle\">R</text><text x=\"129.4\" y=\"56.8\" font-size=\"11\" text-anchor=\"end\">4</text><text x=\"70\" y=\"128.8\" font-size=\"11\" text-anchor=\"end\">6</text><text x=\"201\" y=\"186\" font-size=\"11\" text-anchor=\"middle\">5</text></svg>"
 },
 "m10c10-x5": {
  "ex": "উদাহৰণ",
  "no": 5,
  "title": "উদাহৰণ 5",
  "q": "উক্তি (A) আৰু যুক্তি (R) বিবেচনা কৰা।\nউক্তি (A) : বৃত্ত এটাৰ P বিন্দুৰ স্পৰ্শক P বিন্দুগামী ব্যাসাৰ্ধৰ লম্ব।\nযুক্তি (R) : কেন্দ্ৰৰ পৰা স্পৰ্শকলৈ ক্ষুদ্ৰতম দূৰত্ব হ'ল ব্যাসাৰ্ধ, কিয়নো স্পৰ্শকৰ আন সকলো বিন্দু বৃত্তৰ বাহিৰত থাকে।",
  "blocks": [
   {
    "t": "p",
    "x": "**(A):** স্পৰ্শবিন্দুত স্পৰ্শক ব্যাসাৰ্ধৰ লম্ব (উপপাদ্য 10.1: বৃত্তৰ যিকোনো বিন্দুত অঁকা স্পৰ্শক স্পৰ্শবিন্দুগামী ব্যাসাৰ্ধৰ লম্ব)। (A) সত্য।"
   },
   {
    "t": "p",
    "x": "**(R):** স্পৰ্শকৰ স্পৰ্শবিন্দু বাদে আন সকলো বিন্দু বৃত্তৰ বাহিৰত থাকে, গতিকে কেন্দ্ৰৰ পৰা সিহঁতৰ দূৰত্ব ব্যাসাৰ্ধতকৈ বেছি। গতিকে কেন্দ্ৰৰ পৰা স্পৰ্শকলৈ ক্ষুদ্ৰতম দূৰত্ব ব্যাসাৰ্ধ। (R) সত্য।"
   },
   {
    "t": "p",
    "x": "কেন্দ্ৰৰ পৰা ৰেখালৈ ক্ষুদ্ৰতম দূৰত্ব হ'ল লম্ব দূৰত্ব। গতিকে ব্যাসাৰ্ধ OP স্পৰ্শকৰ লম্ব — অৰ্থাৎ (R) ৰ পৰাই (A) পোৱা যায়, গতিকে (R) য়ে (A) ৰ শুদ্ধ ব্যাখ্যা।"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: (a) (A) আৰু (R) দুয়োটা শুদ্ধ আৰু (R) এ (A) ৰ শুদ্ধ ব্যাখ্যা দিয়ে।"
   }
  ]
 },
 "m10c10-x6": {
  "ex": "উদাহৰণ",
  "no": 6,
  "title": "উদাহৰণ 6",
  "q": "O কেন্দ্ৰৰ বৃত্ত এটালৈ P বিন্দুৰ পৰা অঁকা দুডাল স্পৰ্শকে বৃত্তটোক A আৰু B বিন্দুত স্পৰ্শ কৰিছে। যদি ∠APB = 70° হয়, তেন্তে ∠AOB উলিওৱা।",
  "blocks": [
   {
    "t": "p",
    "x": "OA ⊥ PA আৰু OB ⊥ PB, গতিকে ∠OAP = ∠OBP = 90°\nচতুৰ্ভুজ OAPB ত, ∠AOB + ∠OAP + ∠APB + ∠OBP = 360°\nবা, ∠AOB + 90° + 70° + 90° = 360°\nবা, ∠AOB = 360° – 250° = 110°"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: ∠AOB = 110°"
   }
  ],
  "fig": "<svg viewBox=\"0 0 270 200\" width=\"270\" height=\"200\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><circle cx=\"104.8\" cy=\"100\" r=\"71.7\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><circle cx=\"104.8\" cy=\"100\" r=\"2.5\" fill=\"#111\"/><line x1=\"229.7\" y1=\"100\" x2=\"145.9\" y2=\"41.3\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"229.7\" y1=\"100\" x2=\"145.9\" y2=\"158.7\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"104.8\" y1=\"100\" x2=\"145.9\" y2=\"41.3\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"104.8\" y1=\"100\" x2=\"145.9\" y2=\"158.7\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"104.8\" y1=\"100\" x2=\"229.7\" y2=\"100\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><polyline points=\"141.9,47 147.6,51 151.6,45.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"141.9,153 147.6,149 151.6,154.7\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"94.4\" y=\"107.8\" font-size=\"12\" text-anchor=\"middle\">O</text><text x=\"241.7\" y=\"104\" font-size=\"12\" text-anchor=\"middle\">P</text><text x=\"145.9\" y=\"34.3\" font-size=\"12\" text-anchor=\"middle\">A</text><text x=\"145.9\" y=\"174.7\" font-size=\"12\" text-anchor=\"middle\">B</text><polyline points=\"208.4,85.1 207.3,86.8 206.4,88.5 205.6,90.3 204.9,92.2 204.4,94.1 204,96 203.8,98 203.7,100 203.8,102 204,104 204.4,105.9 204.9,107.8 205.6,109.7 206.4,111.5 207.3,113.2 208.4,114.9\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"183.7\" y=\"86\" font-size=\"10\" text-anchor=\"middle\">70°</text></svg>"
 }
});
