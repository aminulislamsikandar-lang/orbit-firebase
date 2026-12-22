// Ready-made Solutions of one chapter (m10c7). solutions.js loads this file on demand, the first time a student opens (or is about to open) a Solution of this chapter.
// Entry format and block types: see the header of /solutions-data.js. The ids listed in /solutions-data.js must match the ids in this file (tests/solutions.test.js checks it).
window.SOLN_DATA = window.SOLN_DATA || {};
Object.assign(window.SOLN_DATA, {
 "m10c7-a1": {
  "ex": "অনুশীলনী 7.1",
  "no": 1,
  "q": "তলৰ বিন্দু যোৰবোৰৰ মাজৰ দূৰত্ব উলিওৱা :",
  "parts": [
   {
    "h": "(i) (2, 3), (4, 1)",
    "blocks": [
     {
      "t": "p",
      "x": "দূৰত্ব = √[(4 – 2)² + (1 – 3)²] = √(4 + 4) = √8 = 2√2"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: 2√2 একক"
     }
    ]
   },
   {
    "h": "(ii) (–5, 7), (–1, 3)",
    "blocks": [
     {
      "t": "p",
      "x": "দূৰত্ব = √[(–1 + 5)² + (3 – 7)²] = √(16 + 16) = √32 = 4√2"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: 4√2 একক"
     }
    ]
   },
   {
    "h": "(iii) (a, b), (–a, –b)",
    "blocks": [
     {
      "t": "p",
      "x": "দূৰত্ব = √[(–a – a)² + (–b – b)²] = √(4a² + 4b²) = 2√(a² + b²)"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: 2√(a² + b²) একক"
     }
    ]
   }
  ],
  "tail": [
   {
    "t": "note",
    "x": "(দূৰত্বৰ সূত্ৰ: d = √[(x₂ – x₁)² + (y₂ – y₁)²])"
   }
  ]
 },
 "m10c7-a2": {
  "ex": "অনুশীলনী 7.1",
  "no": 2,
  "q": "(0, 0) আৰু (36, 15) বিন্দু দুটাৰ মাজৰ দূৰত্ব উলিওৱা। বিভাগ 7.2 ত আলোচনা কৰা A আৰু B শহৰ দুখনৰ মাজৰ দূৰত্বও এতিয়া উলিয়াব পাৰিবানে?",
  "blocks": [
   {
    "t": "p",
    "x": "(0, 0) আৰু (36, 15) ৰ মাজৰ দূৰত্ব = √[(36 – 0)² + (15 – 0)²] = √(1296 + 225) = √1521 = 39"
   },
   {
    "t": "p",
    "x": "বিভাগ 7.2 ৰ A আৰু B শহৰ দুখনৰ ক্ষেত্ৰতো A ক মূলবিন্দু (0, 0) ধৰিলে B শহৰখন A ৰ পৰা 36 কি.মি. পূবে আৰু 15 কি.মি. উত্তৰে, অৰ্থাৎ B (36, 15)। গতিকে এতিয়া দূৰত্বৰ সূত্ৰ ব্যৱহাৰ কৰি দূৰত্ব উলিয়াব পাৰি।"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: দূৰত্ব 39 একক। হয়, A আৰু B শহৰ দুখনৰ মাজৰ দূৰত্বও 39 কি.মি. উলিয়াব পাৰি।"
   }
  ],
  "fig": "<svg viewBox=\"0 0 300 190\" width=\"300\" height=\"190\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><polygon points=\"58.8,121.4 231.6,49.4 231.6,121.4\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><polyline points=\"223.6,121.4 223.6,113.4 231.6,113.4\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"37.6\" y=\"146.6\" font-size=\"12\" text-anchor=\"middle\">A (0, 0)</text><text x=\"245.6\" y=\"29.2\" font-size=\"12\" text-anchor=\"middle\">B (36, 15)</text><text x=\"244.6\" y=\"147.9\" font-size=\"12\" text-anchor=\"middle\">C (36, 0)</text><text x=\"145.2\" y=\"137.4\" font-size=\"11\" text-anchor=\"middle\">36</text><text x=\"241.6\" y=\"89.4\" font-size=\"11\" text-anchor=\"start\">15</text><text x=\"141.2\" y=\"77.4\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\">d</text></svg>"
 },
 "m10c7-a3": {
  "ex": "অনুশীলনী 7.1",
  "no": 3,
  "q": "(1, 5), (2, 3) আৰু (–2, –11) বিন্দু তিনিটা সমৰেখীয় হয়নে নহয় নিৰ্ণয় কৰা।",
  "blocks": [
   {
    "t": "p",
    "x": "ধৰা হ'ল A(1, 5), B(2, 3), C(–2, –11)\nAB = √[(2 – 1)² + (3 – 5)²] = √(1 + 4) = √5\nBC = √[(–2 – 2)² + (–11 – 3)²] = √(16 + 196) = √212 = 2√53\nAC = √[(–2 – 1)² + (–11 – 5)²] = √(9 + 256) = √265"
   },
   {
    "t": "p",
    "x": "AB + BC = √5 + 2√53 ≈ 2.24 + 14.56 = 16.80\nকিন্তু AC = √265 ≈ 16.28\nAB + BC ≠ AC। একেদৰে AB + AC ≠ BC আৰু BC + AC ≠ AB"
   },
   {
    "t": "p",
    "x": "(পৰীক্ষা: ত্ৰিভুজৰ কালি = {{1|2}}|1(3 + 11) + 2(–11 – 5) + (–2)(5 – 3)| = {{1|2}}|14 – 32 – 4| = 11 ≠ 0)"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: বিন্দু তিনিটা সমৰেখীয় নহয়।"
   }
  ],
  "fig": "<svg viewBox=\"0 0 290 300\" width=\"290\" height=\"300\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><text x=\"118.3\" y=\"121\" font-size=\"8\" text-anchor=\"middle\">-2</text><text x=\"171.7\" y=\"121\" font-size=\"8\" text-anchor=\"middle\">2</text><text x=\"140\" y=\"273\" font-size=\"8\" text-anchor=\"end\">-12</text><text x=\"140\" y=\"246.3\" font-size=\"8\" text-anchor=\"end\">-10</text><text x=\"140\" y=\"219.7\" font-size=\"8\" text-anchor=\"end\">-8</text><text x=\"140\" y=\"193\" font-size=\"8\" text-anchor=\"end\">-6</text><text x=\"140\" y=\"166.3\" font-size=\"8\" text-anchor=\"end\">-4</text><text x=\"140\" y=\"139.7\" font-size=\"8\" text-anchor=\"end\">-2</text><text x=\"140\" y=\"86.3\" font-size=\"8\" text-anchor=\"end\">2</text><text x=\"140\" y=\"59.7\" font-size=\"8\" text-anchor=\"end\">4</text><text x=\"140\" y=\"33\" font-size=\"8\" text-anchor=\"end\">6</text><line x1=\"105\" y1=\"110\" x2=\"185\" y2=\"110\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"178.7,113 185,110 178.7,107\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"145\" y1=\"270\" x2=\"145\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"148,36.3 145,30 142,36.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><text x=\"185\" y=\"122\" font-size=\"9\" text-anchor=\"middle\">X</text><text x=\"153\" y=\"32\" font-size=\"9\" text-anchor=\"middle\">Y</text><text x=\"139\" y=\"121\" font-size=\"9\" text-anchor=\"middle\">O</text><polygon points=\"158.3,43.3 171.7,70 118.3,256.7\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.8\"/><circle cx=\"158.3\" cy=\"43.3\" r=\"2.6\" fill=\"#111\"/><text x=\"171.5\" y=\"24.5\" font-size=\"10\" text-anchor=\"middle\">A(1, 5)</text><circle cx=\"171.7\" cy=\"70\" r=\"2.6\" fill=\"#111\"/><text x=\"184.9\" y=\"96.9\" font-size=\"10\" text-anchor=\"middle\">B(2, 3)</text><circle cx=\"118.3\" cy=\"256.7\" r=\"2.6\" fill=\"#111\"/><text x=\"93.1\" y=\"281.9\" font-size=\"10\" text-anchor=\"middle\">C(-2, -11)</text><path d=\"M118.3 270L118.3 30M145 270L145 30M171.7 270L171.7 30M105 270L185 270M105 243.3L185 243.3M105 216.7L185 216.7M105 190L185 190M105 163.3L185 163.3M105 136.7L185 136.7M105 110L185 110M105 83.3L185 83.3M105 56.7L185 56.7M105 30L185 30\" stroke=\"#e2e2e2\" stroke-width=\"0.7\" fill=\"none\"/></svg>"
 },
 "m10c7-a4": {
  "ex": "অনুশীলনী 7.1",
  "no": 4,
  "q": "(5, –2), (6, 4) আৰু (7, –2) বিন্দু তিনিটা এটা সমদ্বিবাহু ত্ৰিভুজৰ শীৰ্ষবিন্দু হয়নে পৰীক্ষা কৰা।",
  "blocks": [
   {
    "t": "p",
    "x": "ধৰা হ'ল A(5, –2), B(6, 4), C(7, –2)\nAB = √[(6 – 5)² + (4 + 2)²] = √(1 + 36) = √37\nBC = √[(7 – 6)² + (–2 – 4)²] = √(1 + 36) = √37\nCA = √[(7 – 5)² + 0²] = 2"
   },
   {
    "t": "p",
    "x": "AB = BC = √37 ≠ CA। দুটা বাহু সমান।"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: হয়, বিন্দু তিনিটাই এটা সমদ্বিবাহু ত্ৰিভুজ গঠন কৰে (AB = BC)।"
   }
  ],
  "fig": "<svg viewBox=\"0 0 290 230\" width=\"290\" height=\"230\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><text x=\"49.4\" y=\"147.2\" font-size=\"8\" text-anchor=\"middle\">-1</text><text x=\"91.9\" y=\"147.2\" font-size=\"8\" text-anchor=\"middle\">1</text><text x=\"113.1\" y=\"147.2\" font-size=\"8\" text-anchor=\"middle\">2</text><text x=\"134.4\" y=\"147.2\" font-size=\"8\" text-anchor=\"middle\">3</text><text x=\"155.6\" y=\"147.2\" font-size=\"8\" text-anchor=\"middle\">4</text><text x=\"176.9\" y=\"147.2\" font-size=\"8\" text-anchor=\"middle\">5</text><text x=\"198.1\" y=\"147.2\" font-size=\"8\" text-anchor=\"middle\">6</text><text x=\"219.4\" y=\"147.2\" font-size=\"8\" text-anchor=\"middle\">7</text><text x=\"240.6\" y=\"147.2\" font-size=\"8\" text-anchor=\"middle\">8</text><text x=\"65.6\" y=\"203\" font-size=\"8\" text-anchor=\"end\">-3</text><text x=\"65.6\" y=\"181.8\" font-size=\"8\" text-anchor=\"end\">-2</text><text x=\"65.6\" y=\"160.5\" font-size=\"8\" text-anchor=\"end\">-1</text><text x=\"65.6\" y=\"118\" font-size=\"8\" text-anchor=\"end\">1</text><text x=\"65.6\" y=\"96.8\" font-size=\"8\" text-anchor=\"end\">2</text><text x=\"65.6\" y=\"75.5\" font-size=\"8\" text-anchor=\"end\">3</text><text x=\"65.6\" y=\"54.2\" font-size=\"8\" text-anchor=\"end\">4</text><text x=\"65.6\" y=\"33\" font-size=\"8\" text-anchor=\"end\">5</text><line x1=\"49.4\" y1=\"136.2\" x2=\"240.6\" y2=\"136.2\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"234.3,139.3 240.6,136.2 234.3,133.2\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"70.6\" y1=\"200\" x2=\"70.6\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"73.7,36.3 70.6,30 67.6,36.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><text x=\"240.6\" y=\"148.2\" font-size=\"9\" text-anchor=\"middle\">X</text><text x=\"78.6\" y=\"32\" font-size=\"9\" text-anchor=\"middle\">Y</text><text x=\"64.6\" y=\"147.2\" font-size=\"9\" text-anchor=\"middle\">O</text><polygon points=\"176.9,178.8 198.1,51.2 219.4,178.8\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.8\"/><circle cx=\"176.9\" cy=\"178.8\" r=\"2.6\" fill=\"#111\"/><text x=\"150\" y=\"192.5\" font-size=\"10\" text-anchor=\"middle\">A(5, -2)</text><circle cx=\"198.1\" cy=\"51.2\" r=\"2.6\" fill=\"#111\"/><text x=\"202.7\" y=\"29.3\" font-size=\"10\" text-anchor=\"middle\">B(6, 4)</text><circle cx=\"219.4\" cy=\"178.8\" r=\"2.6\" fill=\"#111\"/><text x=\"246.3\" y=\"192.5\" font-size=\"10\" text-anchor=\"middle\">C(7, -2)</text><path d=\"M49.4 200L49.4 30M70.6 200L70.6 30M91.9 200L91.9 30M113.1 200L113.1 30M134.4 200L134.4 30M155.6 200L155.6 30M176.9 200L176.9 30M198.1 200L198.1 30M219.4 200L219.4 30M240.6 200L240.6 30M49.4 200L240.6 200M49.4 178.8L240.6 178.8M49.4 157.5L240.6 157.5M49.4 136.2L240.6 136.2M49.4 115L240.6 115M49.4 93.8L240.6 93.8M49.4 72.5L240.6 72.5M49.4 51.2L240.6 51.2M49.4 30L240.6 30\" stroke=\"#e2e2e2\" stroke-width=\"0.7\" fill=\"none\"/></svg>"
 },
 "m10c7-a5": {
  "ex": "অনুশীলনী 7.1",
  "no": 5,
  "q": "এটা শ্ৰেণীকোঠাত 4 গৰাকী বন্ধু A(3, 4), B(6, 7), C(9, 4) আৰু D(6, 1) বিন্দুত বহি আছে। চম্পা আৰু চামেলী শ্ৰেণীকোঠাত সোমাই কিছুসময় চাই থকাৰ পিছত চম্পাই চামেলীক সুধিলে, \"তোমাৰ নহয়নে যে ABCD এটা বৰ্গ?\" চামেলীয়ে একমত নহ'ল। দূৰত্বৰ সূত্ৰ ব্যৱহাৰ কৰি কোনে শুদ্ধ কৈছে নিৰ্ণয় কৰা।",
  "blocks": [
   {
    "t": "p",
    "x": "A(3, 4), B(6, 7), C(9, 4), D(6, 1)\nAB = √[(6 – 3)² + (7 – 4)²] = √18 = 3√2\nBC = √[(9 – 6)² + (4 – 7)²] = √18 = 3√2\nCD = √[(6 – 9)² + (1 – 4)²] = √18 = 3√2\nDA = √[(3 – 6)² + (4 – 1)²] = √18 = 3√2\nচাৰিওটা বাহু সমান, গতিকে ABCD এটা ৰম্বাছ।"
   },
   {
    "t": "p",
    "x": "কৰ্ণ AC = √[(9 – 3)² + (4 – 4)²] = 6\nকৰ্ণ BD = √[(6 – 6)² + (1 – 7)²] = 6\nকৰ্ণ দুটা সমান।"
   },
   {
    "t": "p",
    "x": "চাৰিওটা বাহু সমান আৰু কৰ্ণ দুটা সমান হ'লে চতুৰ্ভুজটো বৰ্গ।"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: ABCD এটা বৰ্গ। গতিকে চম্পাই শুদ্ধ কৈছে, চামেলীয়ে ভুল।"
   }
  ],
  "fig": "<svg viewBox=\"0 0 300 280\" width=\"300\" height=\"280\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><line x1=\"67\" y1=\"250\" x2=\"67\" y2=\"20\" stroke=\"#bbb\" stroke-width=\"0.7\"/><line x1=\"44\" y1=\"227\" x2=\"274\" y2=\"227\" stroke=\"#bbb\" stroke-width=\"0.7\"/><line x1=\"90\" y1=\"250\" x2=\"90\" y2=\"20\" stroke=\"#bbb\" stroke-width=\"0.7\"/><line x1=\"44\" y1=\"204\" x2=\"274\" y2=\"204\" stroke=\"#bbb\" stroke-width=\"0.7\"/><line x1=\"113\" y1=\"250\" x2=\"113\" y2=\"20\" stroke=\"#bbb\" stroke-width=\"0.7\"/><line x1=\"44\" y1=\"181\" x2=\"274\" y2=\"181\" stroke=\"#bbb\" stroke-width=\"0.7\"/><line x1=\"136\" y1=\"250\" x2=\"136\" y2=\"20\" stroke=\"#bbb\" stroke-width=\"0.7\"/><line x1=\"44\" y1=\"158\" x2=\"274\" y2=\"158\" stroke=\"#bbb\" stroke-width=\"0.7\"/><line x1=\"159\" y1=\"250\" x2=\"159\" y2=\"20\" stroke=\"#bbb\" stroke-width=\"0.7\"/><line x1=\"44\" y1=\"135\" x2=\"274\" y2=\"135\" stroke=\"#bbb\" stroke-width=\"0.7\"/><line x1=\"182\" y1=\"250\" x2=\"182\" y2=\"20\" stroke=\"#bbb\" stroke-width=\"0.7\"/><line x1=\"44\" y1=\"112\" x2=\"274\" y2=\"112\" stroke=\"#bbb\" stroke-width=\"0.7\"/><line x1=\"205\" y1=\"250\" x2=\"205\" y2=\"20\" stroke=\"#bbb\" stroke-width=\"0.7\"/><line x1=\"44\" y1=\"89\" x2=\"274\" y2=\"89\" stroke=\"#bbb\" stroke-width=\"0.7\"/><line x1=\"228\" y1=\"250\" x2=\"228\" y2=\"20\" stroke=\"#bbb\" stroke-width=\"0.7\"/><line x1=\"44\" y1=\"66\" x2=\"274\" y2=\"66\" stroke=\"#bbb\" stroke-width=\"0.7\"/><line x1=\"251\" y1=\"250\" x2=\"251\" y2=\"20\" stroke=\"#bbb\" stroke-width=\"0.7\"/><line x1=\"44\" y1=\"43\" x2=\"274\" y2=\"43\" stroke=\"#bbb\" stroke-width=\"0.7\"/><line x1=\"274\" y1=\"250\" x2=\"274\" y2=\"20\" stroke=\"#bbb\" stroke-width=\"0.7\"/><line x1=\"44\" y1=\"20\" x2=\"274\" y2=\"20\" stroke=\"#bbb\" stroke-width=\"0.7\"/><polygon points=\"44,250 274,250 274,20 44,20\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><text x=\"67\" y=\"264\" font-size=\"10\" text-anchor=\"middle\">1</text><text x=\"34\" y=\"231\" font-size=\"10\" text-anchor=\"middle\">1</text><text x=\"90\" y=\"264\" font-size=\"10\" text-anchor=\"middle\">2</text><text x=\"34\" y=\"208\" font-size=\"10\" text-anchor=\"middle\">2</text><text x=\"113\" y=\"264\" font-size=\"10\" text-anchor=\"middle\">3</text><text x=\"34\" y=\"185\" font-size=\"10\" text-anchor=\"middle\">3</text><text x=\"136\" y=\"264\" font-size=\"10\" text-anchor=\"middle\">4</text><text x=\"34\" y=\"162\" font-size=\"10\" text-anchor=\"middle\">4</text><text x=\"159\" y=\"264\" font-size=\"10\" text-anchor=\"middle\">5</text><text x=\"34\" y=\"139\" font-size=\"10\" text-anchor=\"middle\">5</text><text x=\"182\" y=\"264\" font-size=\"10\" text-anchor=\"middle\">6</text><text x=\"34\" y=\"116\" font-size=\"10\" text-anchor=\"middle\">6</text><text x=\"205\" y=\"264\" font-size=\"10\" text-anchor=\"middle\">7</text><text x=\"34\" y=\"93\" font-size=\"10\" text-anchor=\"middle\">7</text><text x=\"228\" y=\"264\" font-size=\"10\" text-anchor=\"middle\">8</text><text x=\"34\" y=\"70\" font-size=\"10\" text-anchor=\"middle\">8</text><text x=\"251\" y=\"264\" font-size=\"10\" text-anchor=\"middle\">9</text><text x=\"34\" y=\"47\" font-size=\"10\" text-anchor=\"middle\">9</text><text x=\"274\" y=\"264\" font-size=\"10\" text-anchor=\"middle\">10</text><text x=\"34\" y=\"24\" font-size=\"10\" text-anchor=\"middle\">10</text><text x=\"159\" y=\"280\" font-size=\"11\" text-anchor=\"middle\">Column</text><text transform=\"translate(14 135) rotate(-90)\" font-size=\"11\" text-anchor=\"middle\">Row</text><circle cx=\"113\" cy=\"158\" r=\"3.5\" fill=\"#111\"/><text x=\"104.5\" y=\"170.5\" font-size=\"13\" text-anchor=\"middle\">A</text><circle cx=\"182\" cy=\"89\" r=\"3.5\" fill=\"#111\"/><text x=\"182\" y=\"81\" font-size=\"13\" text-anchor=\"middle\">B</text><circle cx=\"251\" cy=\"158\" r=\"3.5\" fill=\"#111\"/><text x=\"259.5\" y=\"170.5\" font-size=\"13\" text-anchor=\"middle\">C</text><circle cx=\"182\" cy=\"227\" r=\"3.5\" fill=\"#111\"/><text x=\"182\" y=\"243\" font-size=\"13\" text-anchor=\"middle\">D</text></svg>"
 },
 "m10c7-a6": {
  "ex": "অনুশীলনী 7.1",
  "no": 6,
  "q": "তলৰ বিন্দুবোৰে যদি কোনো চতুৰ্ভুজ গঠন কৰে, তেন্তে চতুৰ্ভুজটোৰ নাম লিখা আৰু যুক্তি দিয়া :",
  "parts": [
   {
    "h": "(i) (–1, –2), (1, 0), (–1, 2), (–3, 0)",
    "blocks": [
     {
      "t": "fig",
      "svg": "<svg viewBox=\"0 0 250 200\" width=\"250\" height=\"200\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><text x=\"55\" y=\"111\" font-size=\"8\" text-anchor=\"middle\">-4</text><text x=\"78.3\" y=\"111\" font-size=\"8\" text-anchor=\"middle\">-3</text><text x=\"101.7\" y=\"111\" font-size=\"8\" text-anchor=\"middle\">-2</text><text x=\"125\" y=\"111\" font-size=\"8\" text-anchor=\"middle\">-1</text><text x=\"171.7\" y=\"111\" font-size=\"8\" text-anchor=\"middle\">1</text><text x=\"195\" y=\"111\" font-size=\"8\" text-anchor=\"middle\">2</text><text x=\"143.3\" y=\"173\" font-size=\"8\" text-anchor=\"end\">-3</text><text x=\"143.3\" y=\"149.7\" font-size=\"8\" text-anchor=\"end\">-2</text><text x=\"143.3\" y=\"126.3\" font-size=\"8\" text-anchor=\"end\">-1</text><text x=\"143.3\" y=\"79.7\" font-size=\"8\" text-anchor=\"end\">1</text><text x=\"143.3\" y=\"56.3\" font-size=\"8\" text-anchor=\"end\">2</text><text x=\"143.3\" y=\"33\" font-size=\"8\" text-anchor=\"end\">3</text><line x1=\"55\" y1=\"100\" x2=\"195\" y2=\"100\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"188.7,103 195,100 188.7,97\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"148.3\" y1=\"170\" x2=\"148.3\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"151.4,36.3 148.3,30 145.3,36.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><text x=\"195\" y=\"112\" font-size=\"9\" text-anchor=\"middle\">X</text><text x=\"156.3\" y=\"32\" font-size=\"9\" text-anchor=\"middle\">Y</text><text x=\"142.3\" y=\"111\" font-size=\"9\" text-anchor=\"middle\">O</text><polygon points=\"125,146.7 171.7,100 125,53.3 78.3,100\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.8\"/><circle cx=\"125\" cy=\"146.7\" r=\"2.6\" fill=\"#111\"/><text x=\"125\" y=\"161.7\" font-size=\"10\" text-anchor=\"middle\">A</text><circle cx=\"171.7\" cy=\"100\" r=\"2.6\" fill=\"#111\"/><text x=\"182.7\" y=\"104\" font-size=\"10\" text-anchor=\"middle\">B</text><circle cx=\"125\" cy=\"53.3\" r=\"2.6\" fill=\"#111\"/><text x=\"125\" y=\"46.3\" font-size=\"10\" text-anchor=\"middle\">C</text><circle cx=\"78.3\" cy=\"100\" r=\"2.6\" fill=\"#111\"/><text x=\"67.3\" y=\"104\" font-size=\"10\" text-anchor=\"middle\">D</text><path d=\"M55 170L55 30M78.3 170L78.3 30M101.7 170L101.7 30M125 170L125 30M148.3 170L148.3 30M171.7 170L171.7 30M195 170L195 30M55 170L195 170M55 146.7L195 146.7M55 123.3L195 123.3M55 100L195 100M55 76.7L195 76.7M55 53.3L195 53.3M55 30L195 30\" stroke=\"#e2e2e2\" stroke-width=\"0.7\" fill=\"none\"/></svg>"
     },
     {
      "t": "p",
      "x": "ধৰা হ'ল A(–1, –2), B(1, 0), C(–1, 2), D(–3, 0)\nAB = √(4 + 4) = 2√2, BC = √(4 + 4) = 2√2, CD = √(4 + 4) = 2√2, DA = √(4 + 4) = 2√2\nকৰ্ণ AC = √(0 + 16) = 4, BD = √(16 + 0) = 4"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: চাৰিওটা বাহু সমান আৰু কৰ্ণ দুটা সমান, গতিকে চতুৰ্ভুজটো বৰ্গ।"
     }
    ]
   },
   {
    "h": "(ii) (–3, 5), (3, 1), (0, 3), (–1, –4)",
    "blocks": [
     {
      "t": "fig",
      "svg": "<svg viewBox=\"0 0 250 200\" width=\"250\" height=\"200\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><text x=\"74.1\" y=\"117.4\" font-size=\"8\" text-anchor=\"middle\">-4</text><text x=\"99.5\" y=\"117.4\" font-size=\"8\" text-anchor=\"middle\">-2</text><text x=\"150.5\" y=\"117.4\" font-size=\"8\" text-anchor=\"middle\">2</text><text x=\"175.9\" y=\"117.4\" font-size=\"8\" text-anchor=\"middle\">4</text><text x=\"120\" y=\"160.3\" font-size=\"8\" text-anchor=\"end\">-4</text><text x=\"120\" y=\"134.8\" font-size=\"8\" text-anchor=\"end\">-2</text><text x=\"120\" y=\"83.9\" font-size=\"8\" text-anchor=\"end\">2</text><text x=\"120\" y=\"58.5\" font-size=\"8\" text-anchor=\"end\">4</text><text x=\"120\" y=\"33\" font-size=\"8\" text-anchor=\"end\">6</text><line x1=\"74.1\" y1=\"106.4\" x2=\"175.9\" y2=\"106.4\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"169.6,109.4 175.9,106.4 169.6,103.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"125\" y1=\"170\" x2=\"125\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"128,36.3 125,30 122,36.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><text x=\"175.9\" y=\"118.4\" font-size=\"9\" text-anchor=\"middle\">X</text><text x=\"133\" y=\"32\" font-size=\"9\" text-anchor=\"middle\">Y</text><text x=\"119\" y=\"117.4\" font-size=\"9\" text-anchor=\"middle\">O</text><polygon points=\"86.8,42.7 163.2,93.6 125,68.2 112.3,157.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.8\"/><circle cx=\"86.8\" cy=\"42.7\" r=\"2.6\" fill=\"#111\"/><text x=\"77.3\" y=\"41.2\" font-size=\"10\" text-anchor=\"middle\">A</text><circle cx=\"163.2\" cy=\"93.6\" r=\"2.6\" fill=\"#111\"/><text x=\"174.2\" y=\"97.6\" font-size=\"10\" text-anchor=\"middle\">B</text><circle cx=\"125\" cy=\"68.2\" r=\"2.6\" fill=\"#111\"/><text x=\"130.5\" y=\"62.7\" font-size=\"10\" text-anchor=\"middle\">C</text><circle cx=\"112.3\" cy=\"157.3\" r=\"2.6\" fill=\"#111\"/><text x=\"108.5\" y=\"171.6\" font-size=\"10\" text-anchor=\"middle\">D</text><path d=\"M74.1 170L74.1 30M99.5 170L99.5 30M125 170L125 30M150.5 170L150.5 30M175.9 170L175.9 30M74.1 157.3L175.9 157.3M74.1 131.8L175.9 131.8M74.1 106.4L175.9 106.4M74.1 80.9L175.9 80.9M74.1 55.5L175.9 55.5M74.1 30L175.9 30\" stroke=\"#e2e2e2\" stroke-width=\"0.7\" fill=\"none\"/></svg>"
     },
     {
      "t": "p",
      "x": "ধৰা হ'ল A(–3, 5), B(3, 1), C(0, 3), D(–1, –4)\nAB = √(36 + 16) = √52 = 2√13\nBC = √(9 + 4) = √13\nAC = √(9 + 4) = √13"
     },
     {
      "t": "p",
      "x": "AC + CB = √13 + √13 = 2√13 = AB\nগতিকে C বিন্দুটো AB ৰ ওপৰত (AB ৰ মধ্যবিন্দু (0, 3)) আছে, অৰ্থাৎ A, C, B সমৰেখীয়।"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: বিন্দু চাৰিটাই কোনো চতুৰ্ভুজ গঠন নকৰে (A, C, B সমৰেখীয়)।"
     }
    ]
   },
   {
    "h": "(iii) (4, 5), (7, 6), (4, 3), (1, 2)",
    "blocks": [
     {
      "t": "fig",
      "svg": "<svg viewBox=\"0 0 250 200\" width=\"250\" height=\"200\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><text x=\"46.2\" y=\"163.5\" font-size=\"8\" text-anchor=\"middle\">-1</text><text x=\"81.2\" y=\"163.5\" font-size=\"8\" text-anchor=\"middle\">1</text><text x=\"98.8\" y=\"163.5\" font-size=\"8\" text-anchor=\"middle\">2</text><text x=\"116.2\" y=\"163.5\" font-size=\"8\" text-anchor=\"middle\">3</text><text x=\"133.8\" y=\"163.5\" font-size=\"8\" text-anchor=\"middle\">4</text><text x=\"151.2\" y=\"163.5\" font-size=\"8\" text-anchor=\"middle\">5</text><text x=\"168.8\" y=\"163.5\" font-size=\"8\" text-anchor=\"middle\">6</text><text x=\"186.2\" y=\"163.5\" font-size=\"8\" text-anchor=\"middle\">7</text><text x=\"203.8\" y=\"163.5\" font-size=\"8\" text-anchor=\"middle\">8</text><text x=\"58.8\" y=\"173\" font-size=\"8\" text-anchor=\"end\">-1</text><text x=\"58.8\" y=\"138\" font-size=\"8\" text-anchor=\"end\">1</text><text x=\"58.8\" y=\"120.5\" font-size=\"8\" text-anchor=\"end\">2</text><text x=\"58.8\" y=\"103\" font-size=\"8\" text-anchor=\"end\">3</text><text x=\"58.8\" y=\"85.5\" font-size=\"8\" text-anchor=\"end\">4</text><text x=\"58.8\" y=\"68\" font-size=\"8\" text-anchor=\"end\">5</text><text x=\"58.8\" y=\"50.5\" font-size=\"8\" text-anchor=\"end\">6</text><text x=\"58.8\" y=\"33\" font-size=\"8\" text-anchor=\"end\">7</text><line x1=\"46.2\" y1=\"152.5\" x2=\"203.8\" y2=\"152.5\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"197.4,155.5 203.8,152.5 197.4,149.5\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"63.8\" y1=\"170\" x2=\"63.8\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"66.8,36.3 63.8,30 60.7,36.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><text x=\"203.8\" y=\"164.5\" font-size=\"9\" text-anchor=\"middle\">X</text><text x=\"71.8\" y=\"32\" font-size=\"9\" text-anchor=\"middle\">Y</text><text x=\"57.8\" y=\"163.5\" font-size=\"9\" text-anchor=\"middle\">O</text><polygon points=\"133.8,65 186.2,47.5 133.8,100 81.2,117.5\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.8\"/><circle cx=\"133.8\" cy=\"65\" r=\"2.6\" fill=\"#111\"/><text x=\"128.2\" y=\"59.5\" font-size=\"10\" text-anchor=\"middle\">A</text><circle cx=\"186.2\" cy=\"47.5\" r=\"2.6\" fill=\"#111\"/><text x=\"196.6\" y=\"47.7\" font-size=\"10\" text-anchor=\"middle\">B</text><circle cx=\"133.8\" cy=\"100\" r=\"2.6\" fill=\"#111\"/><text x=\"139.2\" y=\"113.5\" font-size=\"10\" text-anchor=\"middle\">C</text><circle cx=\"81.2\" cy=\"117.5\" r=\"2.6\" fill=\"#111\"/><text x=\"70.9\" y=\"125.3\" font-size=\"10\" text-anchor=\"middle\">D</text><path d=\"M46.2 170L46.2 30M63.8 170L63.8 30M81.2 170L81.2 30M98.8 170L98.8 30M116.2 170L116.2 30M133.8 170L133.8 30M151.2 170L151.2 30M168.8 170L168.8 30M186.2 170L186.2 30M203.8 170L203.8 30M46.2 170L203.8 170M46.2 152.5L203.8 152.5M46.2 135L203.8 135M46.2 117.5L203.8 117.5M46.2 100L203.8 100M46.2 82.5L203.8 82.5M46.2 65L203.8 65M46.2 47.5L203.8 47.5M46.2 30L203.8 30\" stroke=\"#e2e2e2\" stroke-width=\"0.7\" fill=\"none\"/></svg>"
     },
     {
      "t": "p",
      "x": "ধৰা হ'ল A(4, 5), B(7, 6), C(4, 3), D(1, 2)\nAB = √(9 + 1) = √10, BC = √(9 + 9) = 3√2, CD = √(9 + 1) = √10, DA = √(9 + 9) = 3√2\nকৰ্ণ AC = √(0 + 4) = 2, BD = √(36 + 16) = √52"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: বিপৰীত বাহুবোৰ সমান (AB = CD, BC = DA), কিন্তু কৰ্ণ অসমান আৰু আসন্ন বাহু অসমান, গতিকে চতুৰ্ভুজটো সামান্তৰিক।"
     }
    ]
   }
  ]
 },
 "m10c7-a7": {
  "ex": "অনুশীলনী 7.1",
  "no": 7,
  "q": "x-অক্ষৰ ওপৰত থকা কোনটো বিন্দু (2, –5) আৰু (–2, 9) বিন্দু দুটাৰ পৰা সমদূৰবৰ্তী উলিওৱা।",
  "blocks": [
   {
    "t": "p",
    "x": "x-অক্ষৰ ওপৰৰ বিন্দু (x, 0) ধৰোঁ। (2, –5) আৰু (–2, 9) ৰ পৰা সমদূৰবৰ্তী হ'লে,\n(x – 2)² + (0 + 5)² = (x + 2)² + (0 – 9)²\nবা, x² – 4x + 4 + 25 = x² + 4x + 4 + 81\nবা, –8x = 56\nবা, x = –7"
   },
   {
    "t": "p",
    "x": "পৰীক্ষা: (–7, 0) ৰ পৰা (2, –5) লৈ দূৰত্ব² = 81 + 25 = 106 ; (–2, 9) লৈ দূৰত্ব² = 25 + 81 = 106 ✓"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: বিন্দুটো (–7, 0)"
   }
  ],
  "fig": "<svg viewBox=\"0 0 290 230\" width=\"290\" height=\"230\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><text x=\"86.6\" y=\"147.2\" font-size=\"8\" text-anchor=\"middle\">-8</text><text x=\"107.8\" y=\"147.2\" font-size=\"8\" text-anchor=\"middle\">-6</text><text x=\"129.1\" y=\"147.2\" font-size=\"8\" text-anchor=\"middle\">-4</text><text x=\"150.3\" y=\"147.2\" font-size=\"8\" text-anchor=\"middle\">-2</text><text x=\"192.8\" y=\"147.2\" font-size=\"8\" text-anchor=\"middle\">2</text><text x=\"166.6\" y=\"203\" font-size=\"8\" text-anchor=\"end\">-6</text><text x=\"166.6\" y=\"181.8\" font-size=\"8\" text-anchor=\"end\">-4</text><text x=\"166.6\" y=\"160.5\" font-size=\"8\" text-anchor=\"end\">-2</text><text x=\"166.6\" y=\"118\" font-size=\"8\" text-anchor=\"end\">2</text><text x=\"166.6\" y=\"96.8\" font-size=\"8\" text-anchor=\"end\">4</text><text x=\"166.6\" y=\"75.5\" font-size=\"8\" text-anchor=\"end\">6</text><text x=\"166.6\" y=\"54.2\" font-size=\"8\" text-anchor=\"end\">8</text><text x=\"166.6\" y=\"33\" font-size=\"8\" text-anchor=\"end\">10</text><line x1=\"86.6\" y1=\"136.2\" x2=\"203.4\" y2=\"136.2\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"197.1,139.3 203.4,136.2 197.1,133.2\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"171.6\" y1=\"200\" x2=\"171.6\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"174.6,36.3 171.6,30 168.5,36.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><text x=\"203.4\" y=\"148.2\" font-size=\"9\" text-anchor=\"middle\">X</text><text x=\"179.6\" y=\"32\" font-size=\"9\" text-anchor=\"middle\">Y</text><text x=\"165.6\" y=\"147.2\" font-size=\"9\" text-anchor=\"middle\">O</text><line x1=\"97.2\" y1=\"136.2\" x2=\"192.8\" y2=\"189.4\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"97.2\" y1=\"136.2\" x2=\"150.3\" y2=\"40.6\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"192.8\" y1=\"189.4\" x2=\"150.3\" y2=\"40.6\" stroke=\"#111\" stroke-width=\"1.2\"/><circle cx=\"192.8\" cy=\"189.4\" r=\"2.6\" fill=\"#111\"/><text x=\"207.1\" y=\"218.1\" font-size=\"10\" text-anchor=\"middle\">A(2, -5)</text><circle cx=\"150.3\" cy=\"40.6\" r=\"2.6\" fill=\"#111\"/><text x=\"150.3\" y=\"16\" font-size=\"10\" text-anchor=\"middle\">B(-2, 9)</text><circle cx=\"97.2\" cy=\"136.2\" r=\"2.6\" fill=\"#111\"/><text x=\"70.3\" y=\"150\" font-size=\"10\" text-anchor=\"middle\">P(-7, 0)</text><path d=\"M86.6 200L86.6 30M107.8 200L107.8 30M129.1 200L129.1 30M150.3 200L150.3 30M171.6 200L171.6 30M192.8 200L192.8 30M86.6 200L203.4 200M86.6 178.8L203.4 178.8M86.6 157.5L203.4 157.5M86.6 136.2L203.4 136.2M86.6 115L203.4 115M86.6 93.8L203.4 93.8M86.6 72.5L203.4 72.5M86.6 51.2L203.4 51.2M86.6 30L203.4 30\" stroke=\"#e2e2e2\" stroke-width=\"0.7\" fill=\"none\"/></svg>"
 },
 "m10c7-a8": {
  "ex": "অনুশীলনী 7.1",
  "no": 8,
  "q": "y ৰ কি মানৰ বাবে P(2, –3) আৰু Q(10, y) বিন্দু দুটাৰ মাজৰ দূৰত্ব 10 একক হ'ব উলিওৱা।",
  "blocks": [
   {
    "t": "p",
    "x": "PQ = 10, গতিকে PQ² = 100\n(10 – 2)² + (y + 3)² = 100\nবা, 64 + (y + 3)² = 100\nবা, (y + 3)² = 36\nবা, y + 3 = ± 6"
   },
   {
    "t": "p",
    "x": "y + 3 = 6 হ'লে y = 3 ; y + 3 = –6 হ'লে y = –9"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: y = 3 বা y = –9"
   }
  ]
 },
 "m10c7-a9": {
  "ex": "অনুশীলনী 7.1",
  "no": 9,
  "q": "যদি Q(0, 1) বিন্দুটো P(5, –3) আৰু R(x, 6) বিন্দুৰ পৰা সমদূৰবৰ্তী হয়, তেন্তে x ৰ মান উলিওৱা। QR আৰু PR ৰ দৈৰ্ঘ্যও উলিওৱা।",
  "blocks": [
   {
    "t": "p",
    "x": "Q(0, 1) বিন্দুটো P(5, –3) আৰু R(x, 6) ৰ পৰা সমদূৰবৰ্তী, গতিকে QP = QR\nQP² = (5 – 0)² + (–3 – 1)² = 25 + 16 = 41\nQR² = (x – 0)² + (6 – 1)² = x² + 25"
   },
   {
    "t": "p",
    "x": "x² + 25 = 41\nবা, x² = 16\nবা, x = ± 4"
   },
   {
    "t": "p",
    "x": "QR = √41 (দুয়োটা ক্ষেত্ৰত)\nx = 4 হ'লে R(4, 6) : PR = √[(4 – 5)² + (6 + 3)²] = √(1 + 81) = √82\nx = –4 হ'লে R(–4, 6) : PR = √[(–4 – 5)² + (6 + 3)²] = √(81 + 81) = 9√2"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: x = 4 বা x = –4 ; QR = √41 ; PR = √82 (x = 4 হ'লে) বা 9√2 (x = –4 হ'লে)"
   }
  ]
 },
 "m10c7-a10": {
  "ex": "অনুশীলনী 7.1",
  "no": 10,
  "q": "x আৰু y ৰ মাজত এনে এটা সম্বন্ধ উলিওৱা যাতে (x, y) বিন্দুটো (3, 6) আৰু (–3, 4) বিন্দুৰ পৰা সমদূৰবৰ্তী হয়।",
  "blocks": [
   {
    "t": "p",
    "x": "(x, y) বিন্দুটো (3, 6) আৰু (–3, 4) ৰ পৰা সমদূৰবৰ্তী।\n(x – 3)² + (y – 6)² = (x + 3)² + (y – 4)²\nবা, x² – 6x + 9 + y² – 12y + 36 = x² + 6x + 9 + y² – 8y + 16\nবা, –6x – 12y + 45 = 6x – 8y + 25\nবা, 12x + 4y = 20\nবা, 3x + y = 5"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: 3x + y = 5"
   }
  ]
 },
 "m10c7-b1": {
  "ex": "অনুশীলনী 7.2",
  "no": 1,
  "q": "(–1, 7) আৰু (4, –3) বিন্দু দুটাৰ সংযোগী ৰেখাখণ্ডক 2 : 3 অনুপাতত বিভক্ত কৰা বিন্দুটোৰ স্থানাংক উলিওৱা।",
  "blocks": [
   {
    "t": "p",
    "x": "(–1, 7) = (x₁, y₁), (4, –3) = (x₂, y₂), m₁ : m₂ = 2 : 3\nx = {{2 × 4 + 3 × (–1)|2 + 3}} = {{8 – 3|5}} = 1\ny = {{2 × (–3) + 3 × 7|2 + 3}} = {{–6 + 21|5}} = 3"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: বিন্দুটো (1, 3)"
   }
  ],
  "fig": "<svg viewBox=\"0 0 290 220\" width=\"290\" height=\"220\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><text x=\"98.3\" y=\"147.7\" font-size=\"8\" text-anchor=\"middle\">-2</text><text x=\"151.7\" y=\"147.7\" font-size=\"8\" text-anchor=\"middle\">2</text><text x=\"178.3\" y=\"147.7\" font-size=\"8\" text-anchor=\"middle\">4</text><text x=\"120\" y=\"193\" font-size=\"8\" text-anchor=\"end\">-4</text><text x=\"120\" y=\"166.3\" font-size=\"8\" text-anchor=\"end\">-2</text><text x=\"120\" y=\"113\" font-size=\"8\" text-anchor=\"end\">2</text><text x=\"120\" y=\"86.3\" font-size=\"8\" text-anchor=\"end\">4</text><text x=\"120\" y=\"59.7\" font-size=\"8\" text-anchor=\"end\">6</text><text x=\"120\" y=\"33\" font-size=\"8\" text-anchor=\"end\">8</text><line x1=\"98.3\" y1=\"136.7\" x2=\"191.7\" y2=\"136.7\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"185.4,139.7 191.7,136.7 185.4,133.6\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"125\" y1=\"190\" x2=\"125\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"128,36.3 125,30 122,36.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><text x=\"191.7\" y=\"148.7\" font-size=\"9\" text-anchor=\"middle\">X</text><text x=\"133\" y=\"32\" font-size=\"9\" text-anchor=\"middle\">Y</text><text x=\"119\" y=\"147.7\" font-size=\"9\" text-anchor=\"middle\">O</text><line x1=\"111.7\" y1=\"43.3\" x2=\"178.3\" y2=\"176.7\" stroke=\"#111\" stroke-width=\"1.8\"/><circle cx=\"111.7\" cy=\"43.3\" r=\"2.6\" fill=\"#111\"/><text x=\"84.8\" y=\"37.6\" font-size=\"10\" text-anchor=\"middle\">A(-1, 7)</text><circle cx=\"178.3\" cy=\"176.7\" r=\"2.6\" fill=\"#111\"/><text x=\"205.2\" y=\"190.4\" font-size=\"10\" text-anchor=\"middle\">B(4, -3)</text><circle cx=\"138.3\" cy=\"96.7\" r=\"2.6\" fill=\"#111\"/><text x=\"158.6\" y=\"83.7\" font-size=\"10\" text-anchor=\"middle\">P(1, 3)</text><path d=\"M98.3 190L98.3 30M125 190L125 30M151.7 190L151.7 30M178.3 190L178.3 30M98.3 190L191.7 190M98.3 163.3L191.7 163.3M98.3 136.7L191.7 136.7M98.3 110L191.7 110M98.3 83.3L191.7 83.3M98.3 56.7L191.7 56.7M98.3 30L191.7 30\" stroke=\"#e2e2e2\" stroke-width=\"0.7\" fill=\"none\"/></svg>"
 },
 "m10c7-b2": {
  "ex": "অনুশীলনী 7.2",
  "no": 2,
  "q": "(4, –1) আৰু (–2, –3) বিন্দু দুটাৰ সংযোগী ৰেখাখণ্ডৰ ত্ৰিখণ্ডক বিন্দু দুটাৰ স্থানাংক উলিওৱা।",
  "blocks": [
   {
    "t": "p",
    "x": "ত্ৰিখণ্ডক বিন্দু দুটাই ৰেখাখণ্ডক 1 : 2 আৰু 2 : 1 অনুপাতত বিভক্ত কৰে। A(4, –1), B(–2, –3)"
   },
   {
    "t": "p",
    "x": "**P (AP : PB = 1 : 2):**\nx = {{1 × (–2) + 2 × 4|3}} = {{6|3}} = 2\ny = {{1 × (–3) + 2 × (–1)|3}} = {{–5|3}}\nগতিকে P(2, {{–5|3}})"
   },
   {
    "t": "p",
    "x": "**Q (AQ : QB = 2 : 1):**\nx = {{2 × (–2) + 1 × 4|3}} = 0\ny = {{2 × (–3) + 1 × (–1)|3}} = {{–7|3}}\nগতিকে Q(0, {{–7|3}})"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: ত্ৰিখণ্ডক বিন্দু দুটা (2, {{–5|3}}) আৰু (0, {{–7|3}})"
   }
  ],
  "fig": "<svg viewBox=\"0 0 290 200\" width=\"290\" height=\"200\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><text x=\"33\" y=\"69\" font-size=\"8\" text-anchor=\"middle\">-3</text><text x=\"61\" y=\"69\" font-size=\"8\" text-anchor=\"middle\">-2</text><text x=\"89\" y=\"69\" font-size=\"8\" text-anchor=\"middle\">-1</text><text x=\"145\" y=\"69\" font-size=\"8\" text-anchor=\"middle\">1</text><text x=\"173\" y=\"69\" font-size=\"8\" text-anchor=\"middle\">2</text><text x=\"201\" y=\"69\" font-size=\"8\" text-anchor=\"middle\">3</text><text x=\"229\" y=\"69\" font-size=\"8\" text-anchor=\"middle\">4</text><text x=\"257\" y=\"69\" font-size=\"8\" text-anchor=\"middle\">5</text><text x=\"112\" y=\"173\" font-size=\"8\" text-anchor=\"end\">-4</text><text x=\"112\" y=\"145\" font-size=\"8\" text-anchor=\"end\">-3</text><text x=\"112\" y=\"117\" font-size=\"8\" text-anchor=\"end\">-2</text><text x=\"112\" y=\"89\" font-size=\"8\" text-anchor=\"end\">-1</text><text x=\"112\" y=\"33\" font-size=\"8\" text-anchor=\"end\">1</text><line x1=\"33\" y1=\"58\" x2=\"257\" y2=\"58\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"250.7,61 257,58 250.7,55\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"117\" y1=\"170\" x2=\"117\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"120,36.3 117,30 114,36.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><text x=\"257\" y=\"70\" font-size=\"9\" text-anchor=\"middle\">X</text><text x=\"125\" y=\"32\" font-size=\"9\" text-anchor=\"middle\">Y</text><text x=\"111\" y=\"69\" font-size=\"9\" text-anchor=\"middle\">O</text><line x1=\"229\" y1=\"86\" x2=\"61\" y2=\"142\" stroke=\"#111\" stroke-width=\"1.8\"/><circle cx=\"229\" cy=\"86\" r=\"2.6\" fill=\"#111\"/><text x=\"255.9\" y=\"80.2\" font-size=\"10\" text-anchor=\"middle\">A(4, -1)</text><circle cx=\"61\" cy=\"142\" r=\"2.6\" fill=\"#111\"/><text x=\"32.1\" y=\"156.5\" font-size=\"10\" text-anchor=\"middle\">B(-2, -3)</text><circle cx=\"173\" cy=\"104.7\" r=\"2.6\" fill=\"#111\"/><text x=\"171.1\" y=\"97.8\" font-size=\"10\" text-anchor=\"middle\">P</text><circle cx=\"117\" cy=\"123.3\" r=\"2.6\" fill=\"#111\"/><text x=\"117\" y=\"138.3\" font-size=\"10\" text-anchor=\"middle\">Q</text><path d=\"M33 170L33 30M61 170L61 30M89 170L89 30M117 170L117 30M145 170L145 30M173 170L173 30M201 170L201 30M229 170L229 30M257 170L257 30M33 170L257 170M33 142L257 142M33 114L257 114M33 86L257 86M33 58L257 58M33 30L257 30\" stroke=\"#e2e2e2\" stroke-width=\"0.7\" fill=\"none\"/></svg>"
 },
 "m10c7-b3": {
  "ex": "অনুশীলনী 7.2",
  "no": 3,
  "q": "ক্ৰীড়া দিৱসৰ কাৰ্যসূচী পৰিচালনা কৰিবলৈ তোমালোকৰ আয়তাকাৰ বিদ্যালয়ৰ খেলপথাৰ ABCD ত 1 মিটাৰ ব্যৱধানত চক গুড়িৰে ৰেখা টনা হৈছে। AD ৰ কাষে কাষে 1 মিটাৰ ব্যৱধানত 100 টা ফুলৰ টব ৰখা হৈছে (A মূলবিন্দু, AB x-অক্ষ আৰু AD y-অক্ষ বুলি ধৰা)। নিহাৰিকাই 2 নং ৰেখাৰ ওপৰেদি AD ৰ 1/4 অংশ দূৰত্ব দৌৰি এটা সেউজীয়া পতাকা ৰোৱে। প্ৰীতে 8 নং ৰেখাৰ ওপৰেদি AD ৰ 1/5 অংশ দূৰত্ব দৌৰি এটা ৰঙা পতাকা ৰোৱে। পতাকা দুটাৰ মাজৰ দূৰত্ব কিমান? যদি ৰশ্মিয়ে পতাকা দুটাৰ সংযোগী ৰেখাখণ্ডৰ ঠিক মাজত এটা নীলা পতাকা ৰুব লাগে, তেন্তে তাই সেইটো কত ৰুব লাগিব?",
  "blocks": [
   {
    "t": "p",
    "x": "A মূলবিন্দু, AB x-অক্ষ আৰু AD y-অক্ষ। টব 100 টা, 1 মিটাৰ ব্যৱধানত, গতিকে AD = 100 মিটাৰ।"
   },
   {
    "t": "p",
    "x": "**সেউজীয়া পতাকা:** 2 নং ৰেখা (x = 2) ত, AD ৰ {{1|4}} = 25 মি. গৈ, গতিকে (2, 25)\n**ৰঙা পতাকা:** 8 নং ৰেখা (x = 8) ত, AD ৰ {{1|5}} = 20 মি. গৈ, গতিকে (8, 20)"
   },
   {
    "t": "p",
    "x": "দূৰত্ব = √[(8 – 2)² + (20 – 25)²] = √(36 + 25) = √61 ≈ 7.81 মিটাৰ"
   },
   {
    "t": "p",
    "x": "নীলা পতাকা পতাকা দুটাৰ সংযোগী ৰেখাখণ্ডৰ মধ্যবিন্দুত ৰুব লাগে।\nমধ্যবিন্দু = ({{2 + 8|2}}, {{25 + 20|2}}) = (5, 22.5)"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: পতাকা দুটাৰ মাজৰ দূৰত্ব √61 মিটাৰ ; ৰশ্মিয়ে নীলা পতাকাটো (5, 22.5) বিন্দুত, অৰ্থাৎ 5 নং ৰেখাত AB ৰ পৰা 22.5 মিটাৰ দূৰত ৰুব লাগিব।"
   }
  ],
  "fig": "<svg viewBox=\"0 0 300 250\" width=\"300\" height=\"250\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><polygon points=\"34,215 284,215 284,52.5 34,52.5\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"59\" y1=\"215\" x2=\"59\" y2=\"52.5\" stroke=\"#111\" stroke-width=\"1\"/><text x=\"59\" y=\"229\" font-size=\"10\" text-anchor=\"middle\">1</text><line x1=\"84\" y1=\"215\" x2=\"84\" y2=\"52.5\" stroke=\"#111\" stroke-width=\"1\"/><text x=\"84\" y=\"229\" font-size=\"10\" text-anchor=\"middle\">2</text><line x1=\"109\" y1=\"215\" x2=\"109\" y2=\"52.5\" stroke=\"#111\" stroke-width=\"1\"/><text x=\"109\" y=\"229\" font-size=\"10\" text-anchor=\"middle\">3</text><line x1=\"134\" y1=\"215\" x2=\"134\" y2=\"52.5\" stroke=\"#111\" stroke-width=\"1\"/><text x=\"134\" y=\"229\" font-size=\"10\" text-anchor=\"middle\">4</text><line x1=\"159\" y1=\"215\" x2=\"159\" y2=\"52.5\" stroke=\"#111\" stroke-width=\"1\"/><text x=\"159\" y=\"229\" font-size=\"10\" text-anchor=\"middle\">5</text><line x1=\"184\" y1=\"215\" x2=\"184\" y2=\"52.5\" stroke=\"#111\" stroke-width=\"1\"/><text x=\"184\" y=\"229\" font-size=\"10\" text-anchor=\"middle\">6</text><line x1=\"209\" y1=\"215\" x2=\"209\" y2=\"52.5\" stroke=\"#111\" stroke-width=\"1\"/><text x=\"209\" y=\"229\" font-size=\"10\" text-anchor=\"middle\">7</text><line x1=\"234\" y1=\"215\" x2=\"234\" y2=\"52.5\" stroke=\"#111\" stroke-width=\"1\"/><text x=\"234\" y=\"229\" font-size=\"10\" text-anchor=\"middle\">8</text><line x1=\"259\" y1=\"215\" x2=\"259\" y2=\"52.5\" stroke=\"#111\" stroke-width=\"1\"/><text x=\"259\" y=\"229\" font-size=\"10\" text-anchor=\"middle\">9</text><text x=\"284\" y=\"229\" font-size=\"10\" text-anchor=\"middle\">10</text><line x1=\"34\" y1=\"215\" x2=\"34\" y2=\"52.5\" stroke=\"#111\" stroke-width=\"3.2\" stroke-dasharray=\"1.2,1.4\"/><text x=\"24.1\" y=\"228.9\" font-size=\"12\" text-anchor=\"middle\">A</text><text x=\"298\" y=\"219\" font-size=\"12\" text-anchor=\"middle\">B</text><text x=\"291.8\" y=\"48.7\" font-size=\"12\" text-anchor=\"middle\">C</text><text x=\"26.2\" y=\"48.7\" font-size=\"12\" text-anchor=\"middle\">D</text><text x=\"28\" y=\"133.8\" font-size=\"10\" text-anchor=\"end\">AD = 100 m</text><line x1=\"84\" y1=\"174.4\" x2=\"84\" y2=\"156.9\" stroke=\"#111\" stroke-width=\"1.6\"/><polygon points=\"84,156.9 96.5,160.6 84,164.4\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.2\"/><circle cx=\"84\" cy=\"174.4\" r=\"3\" fill=\"#111\"/><text x=\"84\" y=\"189.4\" font-size=\"10\" text-anchor=\"middle\">Green flag</text><line x1=\"234\" y1=\"182.5\" x2=\"234\" y2=\"165\" stroke=\"#111\" stroke-width=\"1.6\"/><polygon points=\"234,165 246.5,168.8 234,172.5\" fill=\"#777\" stroke=\"#111\" stroke-width=\"1.2\"/><circle cx=\"234\" cy=\"182.5\" r=\"3\" fill=\"#111\"/><text x=\"234\" y=\"197.5\" font-size=\"10\" text-anchor=\"middle\">Red flag</text><text x=\"159\" y=\"44.5\" font-size=\"10\" text-anchor=\"middle\">Pots 1 m apart; lines 1 m apart</text></svg>"
 },
 "m10c7-b4": {
  "ex": "অনুশীলনী 7.2",
  "no": 4,
  "q": "(–3, 10) আৰু (6, –8) বিন্দু দুটাৰ সংযোগী ৰেখাখণ্ডক (–1, 6) বিন্দুটোৱে কি অনুপাতত বিভক্ত কৰে উলিওৱা।",
  "blocks": [
   {
    "t": "p",
    "x": "ধৰা হ'ল (–1, 6) বিন্দুটোৱে (–3, 10) আৰু (6, –8) ক k : 1 অনুপাতত বিভক্ত কৰে।\nx = {{k × 6 + 1 × (–3)|k + 1}} = –1\nবা, 6k – 3 = –k – 1\nবা, 7k = 2\nবা, k = {{2|7}}"
   },
   {
    "t": "p",
    "x": "পৰীক্ষা: y = {{k × (–8) + 10|k + 1}} = {{–16/7 + 10|9/7}} = {{54/7|9/7}} = 6 ✓"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: অনুপাত = 2 : 7"
   }
  ],
  "fig": "<svg viewBox=\"0 0 290 220\" width=\"290\" height=\"220\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><text x=\"173\" y=\"129\" font-size=\"8\" text-anchor=\"middle\">5</text><text x=\"128\" y=\"161\" font-size=\"8\" text-anchor=\"end\">-5</text><text x=\"128\" y=\"81\" font-size=\"8\" text-anchor=\"end\">5</text><text x=\"128\" y=\"41\" font-size=\"8\" text-anchor=\"end\">10</text><line x1=\"101\" y1=\"118\" x2=\"189\" y2=\"118\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"182.7,121 189,118 182.7,115\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"133\" y1=\"190\" x2=\"133\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"136,36.3 133,30 130,36.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><text x=\"189\" y=\"130\" font-size=\"9\" text-anchor=\"middle\">X</text><text x=\"141\" y=\"32\" font-size=\"9\" text-anchor=\"middle\">Y</text><text x=\"127\" y=\"129\" font-size=\"9\" text-anchor=\"middle\">O</text><line x1=\"109\" y1=\"38\" x2=\"181\" y2=\"182\" stroke=\"#111\" stroke-width=\"1.8\"/><circle cx=\"109\" cy=\"38\" r=\"2.6\" fill=\"#111\"/><text x=\"80.1\" y=\"31.5\" font-size=\"10\" text-anchor=\"middle\">A(-3, 10)</text><circle cx=\"181\" cy=\"182\" r=\"2.6\" fill=\"#111\"/><text x=\"207.9\" y=\"195.8\" font-size=\"10\" text-anchor=\"middle\">B(6, -8)</text><circle cx=\"125\" cy=\"70\" r=\"2.6\" fill=\"#111\"/><text x=\"149.8\" y=\"59.7\" font-size=\"10\" text-anchor=\"middle\">P(-1, 6)</text><path d=\"M133 190L133 30M173 190L173 30M101 158L189 158M101 118L189 118M101 78L189 78M101 38L189 38\" stroke=\"#e2e2e2\" stroke-width=\"0.7\" fill=\"none\"/></svg>"
 },
 "m10c7-b5": {
  "ex": "অনুশীলনী 7.2",
  "no": 5,
  "q": "A(1, –5) আৰু B(–4, 5) বিন্দু দুটাৰ সংযোগী ৰেখাখণ্ডক x-অক্ষই কি অনুপাতত বিভক্ত কৰে উলিওৱা। বিভাজন বিন্দুটোৰ স্থানাংকও উলিওৱা।",
  "blocks": [
   {
    "t": "p",
    "x": "A(1, –5), B(–4, 5)। x-অক্ষত থকা বিন্দুৰ y-স্থানাংক 0। ধৰা হ'ল ই AB ক k : 1 অনুপাতত বিভক্ত কৰে।\ny = {{k × 5 + 1 × (–5)|k + 1}} = 0\nবা, 5k – 5 = 0\nবা, k = 1"
   },
   {
    "t": "p",
    "x": "অনুপাত 1 : 1 (অৰ্থাৎ বিন্দুটো মধ্যবিন্দু)\nx = {{1 × (–4) + 1 × 1|2}} = {{–3|2}}"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: x-অক্ষই AB ক 1 : 1 অনুপাতত বিভক্ত কৰে ; বিভাজন বিন্দুটো ({{–3|2}}, 0)"
   }
  ],
  "fig": "<svg viewBox=\"0 0 290 220\" width=\"290\" height=\"220\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><text x=\"111.7\" y=\"121\" font-size=\"8\" text-anchor=\"middle\">-4</text><text x=\"138.3\" y=\"121\" font-size=\"8\" text-anchor=\"middle\">-2</text><text x=\"191.7\" y=\"121\" font-size=\"8\" text-anchor=\"middle\">2</text><text x=\"160\" y=\"193\" font-size=\"8\" text-anchor=\"end\">-6</text><text x=\"160\" y=\"166.3\" font-size=\"8\" text-anchor=\"end\">-4</text><text x=\"160\" y=\"139.7\" font-size=\"8\" text-anchor=\"end\">-2</text><text x=\"160\" y=\"86.3\" font-size=\"8\" text-anchor=\"end\">2</text><text x=\"160\" y=\"59.7\" font-size=\"8\" text-anchor=\"end\">4</text><text x=\"160\" y=\"33\" font-size=\"8\" text-anchor=\"end\">6</text><line x1=\"98.3\" y1=\"110\" x2=\"191.7\" y2=\"110\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"185.4,113 191.7,110 185.4,107\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"165\" y1=\"190\" x2=\"165\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"168,36.3 165,30 162,36.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><text x=\"191.7\" y=\"122\" font-size=\"9\" text-anchor=\"middle\">X</text><text x=\"173\" y=\"32\" font-size=\"9\" text-anchor=\"middle\">Y</text><text x=\"159\" y=\"121\" font-size=\"9\" text-anchor=\"middle\">O</text><line x1=\"178.3\" y1=\"176.7\" x2=\"111.7\" y2=\"43.3\" stroke=\"#111\" stroke-width=\"1.8\"/><circle cx=\"178.3\" cy=\"176.7\" r=\"2.6\" fill=\"#111\"/><text x=\"203.1\" y=\"195\" font-size=\"10\" text-anchor=\"middle\">A(1, -5)</text><circle cx=\"111.7\" cy=\"43.3\" r=\"2.6\" fill=\"#111\"/><text x=\"86.9\" y=\"33\" font-size=\"10\" text-anchor=\"middle\">B(-4, 5)</text><circle cx=\"145\" cy=\"110\" r=\"2.6\" fill=\"#111\"/><text x=\"153.4\" y=\"106.9\" font-size=\"10\" text-anchor=\"middle\">P</text><path d=\"M111.7 190L111.7 30M138.3 190L138.3 30M165 190L165 30M191.7 190L191.7 30M98.3 190L191.7 190M98.3 163.3L191.7 163.3M98.3 136.7L191.7 136.7M98.3 110L191.7 110M98.3 83.3L191.7 83.3M98.3 56.7L191.7 56.7M98.3 30L191.7 30\" stroke=\"#e2e2e2\" stroke-width=\"0.7\" fill=\"none\"/></svg>"
 },
 "m10c7-b6": {
  "ex": "অনুশীলনী 7.2",
  "no": 6,
  "q": "যদি (1, 2), (4, y), (x, 6), (3, 5) বিন্দুকেইটা ক্ৰমে লোৱা এটা সামান্তৰিকৰ শীৰ্ষবিন্দু হয়, তেন্তে x আৰু y ৰ মান উলিওৱা।",
  "blocks": [
   {
    "t": "p",
    "x": "ধৰা হ'ল A(1, 2), B(4, y), C(x, 6), D(3, 5) ক্ৰমে সামান্তৰিকৰ শীৰ্ষবিন্দু। সামান্তৰিকৰ কৰ্ণ AC আৰু BD ই পৰস্পৰক সমদ্বিখণ্ডিত কৰে, গতিকে দুয়োটাৰ মধ্যবিন্দু একে।"
   },
   {
    "t": "p",
    "x": "AC ৰ মধ্যবিন্দু = ({{1 + x|2}}, {{2 + 6|2}}) = ({{1 + x|2}}, 4)\nBD ৰ মধ্যবিন্দু = ({{4 + 3|2}}, {{y + 5|2}}) = ({{7|2}}, {{y + 5|2}})"
   },
   {
    "t": "p",
    "x": "{{1 + x|2}} = {{7|2}} বা x = 6\n4 = {{y + 5|2}} বা y = 3"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: x = 6, y = 3"
   }
  ],
  "fig": "<svg viewBox=\"0 0 290 220\" width=\"290\" height=\"220\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><text x=\"65\" y=\"181\" font-size=\"8\" text-anchor=\"middle\">-1</text><text x=\"105\" y=\"181\" font-size=\"8\" text-anchor=\"middle\">1</text><text x=\"125\" y=\"181\" font-size=\"8\" text-anchor=\"middle\">2</text><text x=\"145\" y=\"181\" font-size=\"8\" text-anchor=\"middle\">3</text><text x=\"165\" y=\"181\" font-size=\"8\" text-anchor=\"middle\">4</text><text x=\"185\" y=\"181\" font-size=\"8\" text-anchor=\"middle\">5</text><text x=\"205\" y=\"181\" font-size=\"8\" text-anchor=\"middle\">6</text><text x=\"225\" y=\"181\" font-size=\"8\" text-anchor=\"middle\">7</text><text x=\"80\" y=\"193\" font-size=\"8\" text-anchor=\"end\">-1</text><text x=\"80\" y=\"153\" font-size=\"8\" text-anchor=\"end\">1</text><text x=\"80\" y=\"133\" font-size=\"8\" text-anchor=\"end\">2</text><text x=\"80\" y=\"113\" font-size=\"8\" text-anchor=\"end\">3</text><text x=\"80\" y=\"93\" font-size=\"8\" text-anchor=\"end\">4</text><text x=\"80\" y=\"73\" font-size=\"8\" text-anchor=\"end\">5</text><text x=\"80\" y=\"53\" font-size=\"8\" text-anchor=\"end\">6</text><text x=\"80\" y=\"33\" font-size=\"8\" text-anchor=\"end\">7</text><line x1=\"65\" y1=\"170\" x2=\"225\" y2=\"170\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"218.7,173 225,170 218.7,167\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"85\" y1=\"190\" x2=\"85\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"88,36.3 85,30 82,36.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><text x=\"225\" y=\"182\" font-size=\"9\" text-anchor=\"middle\">X</text><text x=\"93\" y=\"32\" font-size=\"9\" text-anchor=\"middle\">Y</text><text x=\"79\" y=\"181\" font-size=\"9\" text-anchor=\"middle\">O</text><polygon points=\"105,130 165,110 205,50 145,70\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.8\"/><circle cx=\"105\" cy=\"130\" r=\"2.6\" fill=\"#111\"/><text x=\"86.3\" y=\"152.7\" font-size=\"10\" text-anchor=\"middle\">A(1, 2)</text><circle cx=\"165\" cy=\"110\" r=\"2.6\" fill=\"#111\"/><text x=\"187.9\" y=\"127.2\" font-size=\"10\" text-anchor=\"middle\">B(4, 3)</text><circle cx=\"205\" cy=\"50\" r=\"2.6\" fill=\"#111\"/><text x=\"225.2\" y=\"37\" font-size=\"10\" text-anchor=\"middle\">C(6, 6)</text><circle cx=\"145\" cy=\"70\" r=\"2.6\" fill=\"#111\"/><text x=\"126.3\" y=\"55.3\" font-size=\"10\" text-anchor=\"middle\">D(3, 5)</text><path d=\"M65 190L65 30M85 190L85 30M105 190L105 30M125 190L125 30M145 190L145 30M165 190L165 30M185 190L185 30M205 190L205 30M225 190L225 30M65 190L225 190M65 170L225 170M65 150L225 150M65 130L225 130M65 110L225 110M65 90L225 90M65 70L225 70M65 50L225 50M65 30L225 30\" stroke=\"#e2e2e2\" stroke-width=\"0.7\" fill=\"none\"/></svg>"
 },
 "m10c7-b7": {
  "ex": "অনুশীলনী 7.2",
  "no": 7,
  "q": "এটা বৃত্তৰ কেন্দ্ৰ (2, –3) আৰু AB বৃত্তটোৰ ব্যাস। B ৰ স্থানাংক (1, 4) হ'লে A বিন্দুৰ স্থানাংক উলিওৱা।",
  "blocks": [
   {
    "t": "p",
    "x": "কেন্দ্ৰ (2, –3) ব্যাস AB ৰ মধ্যবিন্দু। ধৰা হ'ল A(x, y), B(1, 4)\n{{x + 1|2}} = 2 বা x = 3\n{{y + 4|2}} = –3 বা y = –10"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: A বিন্দুটো (3, –10)"
   }
  ],
  "fig": "<svg viewBox=\"0 0 290 240\" width=\"290\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><text x=\"49.8\" y=\"95.3\" font-size=\"8\" text-anchor=\"middle\">-6</text><text x=\"73.6\" y=\"95.3\" font-size=\"8\" text-anchor=\"middle\">-4</text><text x=\"97.4\" y=\"95.3\" font-size=\"8\" text-anchor=\"middle\">-2</text><text x=\"145\" y=\"95.3\" font-size=\"8\" text-anchor=\"middle\">2</text><text x=\"168.8\" y=\"95.3\" font-size=\"8\" text-anchor=\"middle\">4</text><text x=\"192.6\" y=\"95.3\" font-size=\"8\" text-anchor=\"middle\">6</text><text x=\"216.4\" y=\"95.3\" font-size=\"8\" text-anchor=\"middle\">8</text><text x=\"240.2\" y=\"95.3\" font-size=\"8\" text-anchor=\"middle\">10</text><text x=\"116.2\" y=\"206.3\" font-size=\"8\" text-anchor=\"end\">-10</text><text x=\"116.2\" y=\"182.5\" font-size=\"8\" text-anchor=\"end\">-8</text><text x=\"116.2\" y=\"158.7\" font-size=\"8\" text-anchor=\"end\">-6</text><text x=\"116.2\" y=\"134.9\" font-size=\"8\" text-anchor=\"end\">-4</text><text x=\"116.2\" y=\"111.1\" font-size=\"8\" text-anchor=\"end\">-2</text><text x=\"116.2\" y=\"63.5\" font-size=\"8\" text-anchor=\"end\">2</text><text x=\"116.2\" y=\"39.7\" font-size=\"8\" text-anchor=\"end\">4</text><line x1=\"49\" y1=\"84.3\" x2=\"241\" y2=\"84.3\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"234.7,87.4 241,84.3 234.7,81.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"121.2\" y1=\"216\" x2=\"121.2\" y2=\"24\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"124.3,30.3 121.2,24 118.2,30.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><text x=\"241\" y=\"96.3\" font-size=\"9\" text-anchor=\"middle\">X</text><text x=\"129.2\" y=\"26\" font-size=\"9\" text-anchor=\"middle\">Y</text><text x=\"115.2\" y=\"95.3\" font-size=\"9\" text-anchor=\"middle\">O</text><circle cx=\"145\" cy=\"120\" r=\"84.1\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"156.9\" y1=\"203.3\" x2=\"133.1\" y2=\"36.7\" stroke=\"#111\" stroke-width=\"1.8\"/><circle cx=\"145\" cy=\"120\" r=\"2.6\" fill=\"#111\"/><text x=\"171.9\" y=\"114.2\" font-size=\"10\" text-anchor=\"middle\">O(2, -3)</text><circle cx=\"156.9\" cy=\"203.3\" r=\"2.6\" fill=\"#111\"/><text x=\"172.3\" y=\"233.9\" font-size=\"10\" text-anchor=\"middle\">A(3, -10)</text><circle cx=\"133.1\" cy=\"36.7\" r=\"2.6\" fill=\"#111\"/><text x=\"137.7\" y=\"14.7\" font-size=\"10\" text-anchor=\"middle\">B(1, 4)</text><path d=\"M49.8 216L49.8 24M73.6 216L73.6 24M97.4 216L97.4 24M121.2 216L121.2 24M145 216L145 24M168.8 216L168.8 24M192.6 216L192.6 24M216.4 216L216.4 24M240.2 216L240.2 24M49 203.3L241 203.3M49 179.5L241 179.5M49 155.7L241 155.7M49 131.9L241 131.9M49 108.1L241 108.1M49 84.3L241 84.3M49 60.5L241 60.5M49 36.7L241 36.7\" stroke=\"#e2e2e2\" stroke-width=\"0.7\" fill=\"none\"/></svg>"
 },
 "m10c7-b8": {
  "ex": "অনুশীলনী 7.2",
  "no": 8,
  "q": "A আৰু B বিন্দু দুটা ক্ৰমে (–2, –2) আৰু (2, –4)। AP = (3/7) AB আৰু P বিন্দুটো AB ৰেখাখণ্ডৰ ওপৰত থাকিলে P ৰ স্থানাংক উলিওৱা।",
  "blocks": [
   {
    "t": "p",
    "x": "AP = {{3|7}}AB, গতিকে AP : PB = 3 : 4 (AB = 7 ভাগ, AP = 3 ভাগ, PB = 4 ভাগ)\nA(–2, –2), B(2, –4)"
   },
   {
    "t": "p",
    "x": "x = {{3 × 2 + 4 × (–2)|7}} = {{6 – 8|7}} = {{–2|7}}\ny = {{3 × (–4) + 4 × (–2)|7}} = {{–12 – 8|7}} = {{–20|7}}"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: P ৰ স্থানাংক ({{–2|7}}, {{–20|7}})"
   }
  ],
  "fig": "<svg viewBox=\"0 0 290 200\" width=\"290\" height=\"200\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><text x=\"75\" y=\"64.3\" font-size=\"8\" text-anchor=\"middle\">-3</text><text x=\"98.3\" y=\"64.3\" font-size=\"8\" text-anchor=\"middle\">-2</text><text x=\"121.7\" y=\"64.3\" font-size=\"8\" text-anchor=\"middle\">-1</text><text x=\"168.3\" y=\"64.3\" font-size=\"8\" text-anchor=\"middle\">1</text><text x=\"191.7\" y=\"64.3\" font-size=\"8\" text-anchor=\"middle\">2</text><text x=\"215\" y=\"64.3\" font-size=\"8\" text-anchor=\"middle\">3</text><text x=\"140\" y=\"173\" font-size=\"8\" text-anchor=\"end\">-5</text><text x=\"140\" y=\"149.7\" font-size=\"8\" text-anchor=\"end\">-4</text><text x=\"140\" y=\"126.3\" font-size=\"8\" text-anchor=\"end\">-3</text><text x=\"140\" y=\"103\" font-size=\"8\" text-anchor=\"end\">-2</text><text x=\"140\" y=\"79.7\" font-size=\"8\" text-anchor=\"end\">-1</text><text x=\"140\" y=\"33\" font-size=\"8\" text-anchor=\"end\">1</text><line x1=\"75\" y1=\"53.3\" x2=\"215\" y2=\"53.3\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"208.7,56.4 215,53.3 208.7,50.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"145\" y1=\"170\" x2=\"145\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"148,36.3 145,30 142,36.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><text x=\"215\" y=\"65.3\" font-size=\"9\" text-anchor=\"middle\">X</text><text x=\"153\" y=\"32\" font-size=\"9\" text-anchor=\"middle\">Y</text><text x=\"139\" y=\"64.3\" font-size=\"9\" text-anchor=\"middle\">O</text><line x1=\"98.3\" y1=\"100\" x2=\"191.7\" y2=\"146.7\" stroke=\"#111\" stroke-width=\"1.8\"/><circle cx=\"98.3\" cy=\"100\" r=\"2.6\" fill=\"#111\"/><text x=\"71.7\" y=\"88.6\" font-size=\"10\" text-anchor=\"middle\">A(-2, -2)</text><circle cx=\"191.7\" cy=\"146.7\" r=\"2.6\" fill=\"#111\"/><text x=\"216.4\" y=\"165\" font-size=\"10\" text-anchor=\"middle\">B(2, -4)</text><circle cx=\"138.3\" cy=\"120\" r=\"2.6\" fill=\"#111\"/><text x=\"143.8\" y=\"114.5\" font-size=\"10\" text-anchor=\"middle\">P</text><path d=\"M75 170L75 30M98.3 170L98.3 30M121.7 170L121.7 30M145 170L145 30M168.3 170L168.3 30M191.7 170L191.7 30M215 170L215 30M75 170L215 170M75 146.7L215 146.7M75 123.3L215 123.3M75 100L215 100M75 76.7L215 76.7M75 53.3L215 53.3M75 30L215 30\" stroke=\"#e2e2e2\" stroke-width=\"0.7\" fill=\"none\"/></svg>"
 },
 "m10c7-b9": {
  "ex": "অনুশীলনী 7.2",
  "no": 9,
  "q": "A(–2, 2) আৰু B(2, 8) বিন্দু দুটাৰ সংযোগী ৰেখাখণ্ডক চাৰিটা সমান অংশত বিভক্ত কৰা বিন্দুবোৰৰ স্থানাংক উলিওৱা।",
  "blocks": [
   {
    "t": "p",
    "x": "A(–2, 2), B(2, 8)। ৰেখাখণ্ডক চাৰিটা সমান অংশত ভাগ কৰা তিনিটা বিন্দু P, Q, R (AP : PB = 1 : 3, AQ : QB = 2 : 2, AR : RB = 3 : 1)"
   },
   {
    "t": "p",
    "x": "**P (1 : 3):** x = {{1 × 2 + 3 × (–2)|4}} = –1 ; y = {{1 × 8 + 3 × 2|4}} = {{7|2}}\n**Q (মধ্যবিন্দু):** x = {{–2 + 2|2}} = 0 ; y = {{2 + 8|2}} = 5\n**R (3 : 1):** x = {{3 × 2 + 1 × (–2)|4}} = 1 ; y = {{3 × 8 + 1 × 2|4}} = {{13|2}}"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: বিন্দু তিনিটা (–1, {{7|2}}), (0, 5) আৰু (1, {{13|2}})"
   }
  ],
  "fig": "<svg viewBox=\"0 0 290 220\" width=\"290\" height=\"220\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><text x=\"113\" y=\"185\" font-size=\"8\" text-anchor=\"middle\">-2</text><text x=\"177\" y=\"185\" font-size=\"8\" text-anchor=\"middle\">2</text><text x=\"140\" y=\"145\" font-size=\"8\" text-anchor=\"end\">2</text><text x=\"140\" y=\"113\" font-size=\"8\" text-anchor=\"end\">4</text><text x=\"140\" y=\"81\" font-size=\"8\" text-anchor=\"end\">6</text><text x=\"140\" y=\"49\" font-size=\"8\" text-anchor=\"end\">8</text><line x1=\"97\" y1=\"174\" x2=\"193\" y2=\"174\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"186.7,177 193,174 186.7,171\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"145\" y1=\"190\" x2=\"145\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"148,36.3 145,30 142,36.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><text x=\"193\" y=\"186\" font-size=\"9\" text-anchor=\"middle\">X</text><text x=\"153\" y=\"32\" font-size=\"9\" text-anchor=\"middle\">Y</text><text x=\"139\" y=\"185\" font-size=\"9\" text-anchor=\"middle\">O</text><line x1=\"113\" y1=\"142\" x2=\"177\" y2=\"46\" stroke=\"#111\" stroke-width=\"1.8\"/><circle cx=\"113\" cy=\"142\" r=\"2.6\" fill=\"#111\"/><text x=\"86.1\" y=\"155.8\" font-size=\"10\" text-anchor=\"middle\">A(-2, 2)</text><circle cx=\"177\" cy=\"46\" r=\"2.6\" fill=\"#111\"/><text x=\"199.9\" y=\"36.8\" font-size=\"10\" text-anchor=\"middle\">B(2, 8)</text><circle cx=\"129\" cy=\"118\" r=\"2.6\" fill=\"#111\"/><text x=\"137.4\" y=\"129.1\" font-size=\"10\" text-anchor=\"middle\">P</text><circle cx=\"145\" cy=\"94\" r=\"2.6\" fill=\"#111\"/><text x=\"165.2\" y=\"115\" font-size=\"10\" text-anchor=\"middle\">Q(0, 5)</text><circle cx=\"161\" cy=\"70\" r=\"2.6\" fill=\"#111\"/><text x=\"169.4\" y=\"81.1\" font-size=\"10\" text-anchor=\"middle\">R</text><path d=\"M113 190L113 30M145 190L145 30M177 190L177 30M97 174L193 174M97 142L193 142M97 110L193 110M97 78L193 78M97 46L193 46\" stroke=\"#e2e2e2\" stroke-width=\"0.7\" fill=\"none\"/></svg>"
 },
 "m10c7-b10": {
  "ex": "অনুশীলনী 7.2",
  "no": 10,
  "q": "(3, 0), (4, 5), (–1, 4) আৰু (–2, –1) বিন্দুকেইটা ক্ৰমে লোৱা এটা ৰম্বাছৰ শীৰ্ষবিন্দু হ'লে ৰম্বাছটোৰ কালি উলিওৱা। [ইংগিত : ৰম্বাছৰ কালি = 1/2 × কৰ্ণ দুটাৰ পূৰণফল]",
  "blocks": [
   {
    "t": "p",
    "x": "ধৰা হ'ল ৰম্বাছৰ শীৰ্ষবিন্দু A(3, 0), B(4, 5), C(–1, 4), D(–2, –1)\nকৰ্ণ AC = √[(–1 – 3)² + (4 – 0)²] = √(16 + 16) = 4√2\nকৰ্ণ BD = √[(–2 – 4)² + (–1 – 5)²] = √(36 + 36) = 6√2"
   },
   {
    "t": "p",
    "x": "ৰম্বাছৰ কালি = {{1|2}} × কৰ্ণ দুটাৰ পূৰণফল = {{1|2}} × 4√2 × 6√2 = {{1|2}} × 48 = 24"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: ৰম্বাছটোৰ কালি 24 বৰ্গ একক"
   }
  ],
  "fig": "<svg viewBox=\"0 0 290 220\" width=\"290\" height=\"220\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><text x=\"65\" y=\"161\" font-size=\"8\" text-anchor=\"middle\">-3</text><text x=\"85\" y=\"161\" font-size=\"8\" text-anchor=\"middle\">-2</text><text x=\"105\" y=\"161\" font-size=\"8\" text-anchor=\"middle\">-1</text><text x=\"145\" y=\"161\" font-size=\"8\" text-anchor=\"middle\">1</text><text x=\"165\" y=\"161\" font-size=\"8\" text-anchor=\"middle\">2</text><text x=\"185\" y=\"161\" font-size=\"8\" text-anchor=\"middle\">3</text><text x=\"205\" y=\"161\" font-size=\"8\" text-anchor=\"middle\">4</text><text x=\"225\" y=\"161\" font-size=\"8\" text-anchor=\"middle\">5</text><text x=\"120\" y=\"193\" font-size=\"8\" text-anchor=\"end\">-2</text><text x=\"120\" y=\"173\" font-size=\"8\" text-anchor=\"end\">-1</text><text x=\"120\" y=\"133\" font-size=\"8\" text-anchor=\"end\">1</text><text x=\"120\" y=\"113\" font-size=\"8\" text-anchor=\"end\">2</text><text x=\"120\" y=\"93\" font-size=\"8\" text-anchor=\"end\">3</text><text x=\"120\" y=\"73\" font-size=\"8\" text-anchor=\"end\">4</text><text x=\"120\" y=\"53\" font-size=\"8\" text-anchor=\"end\">5</text><text x=\"120\" y=\"33\" font-size=\"8\" text-anchor=\"end\">6</text><line x1=\"65\" y1=\"150\" x2=\"225\" y2=\"150\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"218.7,153 225,150 218.7,147\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"125\" y1=\"190\" x2=\"125\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"128,36.3 125,30 122,36.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><text x=\"225\" y=\"162\" font-size=\"9\" text-anchor=\"middle\">X</text><text x=\"133\" y=\"32\" font-size=\"9\" text-anchor=\"middle\">Y</text><text x=\"119\" y=\"161\" font-size=\"9\" text-anchor=\"middle\">O</text><polygon points=\"185,150 205,50 105,70 85,170\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.8\"/><circle cx=\"185\" cy=\"150\" r=\"2.6\" fill=\"#111\"/><text x=\"211.4\" y=\"154\" font-size=\"10\" text-anchor=\"middle\">A(3, 0)</text><circle cx=\"205\" cy=\"50\" r=\"2.6\" fill=\"#111\"/><text x=\"218.2\" y=\"31.1\" font-size=\"10\" text-anchor=\"middle\">B(4, 5)</text><circle cx=\"105\" cy=\"70\" r=\"2.6\" fill=\"#111\"/><text x=\"90.7\" y=\"49.2\" font-size=\"10\" text-anchor=\"middle\">C(-1, 4)</text><circle cx=\"85\" cy=\"170\" r=\"2.6\" fill=\"#111\"/><text x=\"63.2\" y=\"195.8\" font-size=\"10\" text-anchor=\"middle\">D(-2, -1)</text><line x1=\"185\" y1=\"150\" x2=\"105\" y2=\"70\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"205\" y1=\"50\" x2=\"85\" y2=\"170\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><path d=\"M65 190L65 30M85 190L85 30M105 190L105 30M125 190L125 30M145 190L145 30M165 190L165 30M185 190L185 30M205 190L205 30M225 190L225 30M65 190L225 190M65 170L225 170M65 150L225 150M65 130L225 130M65 110L225 110M65 90L225 90M65 70L225 70M65 50L225 50M65 30L225 30\" stroke=\"#e2e2e2\" stroke-width=\"0.7\" fill=\"none\"/></svg>"
 },
 "m10c7-c1": {
  "ex": "অনুশীলনী 7.3",
  "no": 1,
  "q": "তলৰ শীৰ্ষবিন্দুবোৰ থকা ত্ৰিভুজৰ কালি উলিওৱা :",
  "parts": [
   {
    "h": "(i) (2, 3), (–1, 0), (2, –4)",
    "blocks": [
     {
      "t": "fig",
      "svg": "<svg viewBox=\"0 0 250 210\" width=\"250\" height=\"210\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><text x=\"83.3\" y=\"107.7\" font-size=\"8\" text-anchor=\"middle\">-2</text><text x=\"100\" y=\"107.7\" font-size=\"8\" text-anchor=\"middle\">-1</text><text x=\"133.3\" y=\"107.7\" font-size=\"8\" text-anchor=\"middle\">1</text><text x=\"150\" y=\"107.7\" font-size=\"8\" text-anchor=\"middle\">2</text><text x=\"166.7\" y=\"107.7\" font-size=\"8\" text-anchor=\"middle\">3</text><text x=\"111.7\" y=\"183\" font-size=\"8\" text-anchor=\"end\">-5</text><text x=\"111.7\" y=\"166.3\" font-size=\"8\" text-anchor=\"end\">-4</text><text x=\"111.7\" y=\"149.7\" font-size=\"8\" text-anchor=\"end\">-3</text><text x=\"111.7\" y=\"133\" font-size=\"8\" text-anchor=\"end\">-2</text><text x=\"111.7\" y=\"116.3\" font-size=\"8\" text-anchor=\"end\">-1</text><text x=\"111.7\" y=\"83\" font-size=\"8\" text-anchor=\"end\">1</text><text x=\"111.7\" y=\"66.3\" font-size=\"8\" text-anchor=\"end\">2</text><text x=\"111.7\" y=\"49.7\" font-size=\"8\" text-anchor=\"end\">3</text><text x=\"111.7\" y=\"33\" font-size=\"8\" text-anchor=\"end\">4</text><line x1=\"83.3\" y1=\"96.7\" x2=\"166.7\" y2=\"96.7\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"160.4,99.7 166.7,96.7 160.4,93.6\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"116.7\" y1=\"180\" x2=\"116.7\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"119.7,36.3 116.7,30 113.6,36.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><text x=\"166.7\" y=\"108.7\" font-size=\"9\" text-anchor=\"middle\">X</text><text x=\"124.7\" y=\"32\" font-size=\"9\" text-anchor=\"middle\">Y</text><text x=\"110.7\" y=\"107.7\" font-size=\"9\" text-anchor=\"middle\">O</text><polygon points=\"150,46.7 100,96.7 150,163.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.8\"/><circle cx=\"150\" cy=\"46.7\" r=\"2.6\" fill=\"#111\"/><text x=\"163.2\" y=\"27.8\" font-size=\"10\" text-anchor=\"middle\">A(2, 3)</text><circle cx=\"100\" cy=\"96.7\" r=\"2.6\" fill=\"#111\"/><text x=\"71.4\" y=\"100.7\" font-size=\"10\" text-anchor=\"middle\">B(-1, 0)</text><circle cx=\"150\" cy=\"163.3\" r=\"2.6\" fill=\"#111\"/><text x=\"164.3\" y=\"192.1\" font-size=\"10\" text-anchor=\"middle\">C(2, -4)</text><path d=\"M83.3 180L83.3 30M100 180L100 30M116.7 180L116.7 30M133.3 180L133.3 30M150 180L150 30M166.7 180L166.7 30M83.3 180L166.7 180M83.3 163.3L166.7 163.3M83.3 146.7L166.7 146.7M83.3 130L166.7 130M83.3 113.3L166.7 113.3M83.3 96.7L166.7 96.7M83.3 80L166.7 80M83.3 63.3L166.7 63.3M83.3 46.7L166.7 46.7M83.3 30L166.7 30\" stroke=\"#e2e2e2\" stroke-width=\"0.7\" fill=\"none\"/></svg>"
     },
     {
      "t": "p",
      "x": "কালি = {{1|2}}|2(0 + 4) + (–1)(–4 – 3) + 2(3 – 0)|\n= {{1|2}}|8 + 7 + 6| = {{21|2}}"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: {{21|2}} বৰ্গ একক"
     }
    ]
   },
   {
    "h": "(ii) (–5, –1), (3, –5), (5, 2)",
    "blocks": [
     {
      "t": "fig",
      "svg": "<svg viewBox=\"0 0 250 210\" width=\"250\" height=\"210\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><text x=\"30\" y=\"92.2\" font-size=\"8\" text-anchor=\"middle\">-6</text><text x=\"61.7\" y=\"92.2\" font-size=\"8\" text-anchor=\"middle\">-4</text><text x=\"93.3\" y=\"92.2\" font-size=\"8\" text-anchor=\"middle\">-2</text><text x=\"156.7\" y=\"92.2\" font-size=\"8\" text-anchor=\"middle\">2</text><text x=\"188.3\" y=\"92.2\" font-size=\"8\" text-anchor=\"middle\">4</text><text x=\"220\" y=\"92.2\" font-size=\"8\" text-anchor=\"middle\">6</text><text x=\"120\" y=\"179.2\" font-size=\"8\" text-anchor=\"end\">-6</text><text x=\"120\" y=\"147.6\" font-size=\"8\" text-anchor=\"end\">-4</text><text x=\"120\" y=\"115.9\" font-size=\"8\" text-anchor=\"end\">-2</text><text x=\"120\" y=\"52.6\" font-size=\"8\" text-anchor=\"end\">2</text><line x1=\"30\" y1=\"81.2\" x2=\"220\" y2=\"81.2\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"213.7,84.3 220,81.2 213.7,78.2\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"125\" y1=\"176.2\" x2=\"125\" y2=\"33.8\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"128,40.1 125,33.8 122,40.1\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><text x=\"220\" y=\"93.2\" font-size=\"9\" text-anchor=\"middle\">X</text><text x=\"133\" y=\"35.8\" font-size=\"9\" text-anchor=\"middle\">Y</text><text x=\"119\" y=\"92.2\" font-size=\"9\" text-anchor=\"middle\">O</text><polygon points=\"45.8,97.1 172.5,160.4 204.2,49.6\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.8\"/><circle cx=\"45.8\" cy=\"97.1\" r=\"2.6\" fill=\"#111\"/><text x=\"15\" y=\"101.1\" font-size=\"10\" text-anchor=\"middle\">A(-5, -1)</text><circle cx=\"172.5\" cy=\"160.4\" r=\"2.6\" fill=\"#111\"/><text x=\"186.8\" y=\"189.2\" font-size=\"10\" text-anchor=\"middle\">B(3, -5)</text><circle cx=\"204.2\" cy=\"49.6\" r=\"2.6\" fill=\"#111\"/><text x=\"224.4\" y=\"36.6\" font-size=\"10\" text-anchor=\"middle\">C(5, 2)</text><path d=\"M30 176.2L30 33.8M61.7 176.2L61.7 33.8M93.3 176.2L93.3 33.8M125 176.2L125 33.8M156.7 176.2L156.7 33.8M188.3 176.2L188.3 33.8M220 176.2L220 33.8M30 176.2L220 176.2M30 144.6L220 144.6M30 112.9L220 112.9M30 81.2L220 81.2M30 49.6L220 49.6\" stroke=\"#e2e2e2\" stroke-width=\"0.7\" fill=\"none\"/></svg>"
     },
     {
      "t": "p",
      "x": "কালি = {{1|2}}|–5(–5 – 2) + 3(2 + 1) + 5(–1 + 5)|\n= {{1|2}}|35 + 9 + 20| = {{64|2}} = 32"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: 32 বৰ্গ একক"
     }
    ]
   }
  ],
  "tail": [
   {
    "t": "note",
    "x": "(ত্ৰিভুজৰ কালি = {{1|2}}|x₁(y₂ – y₃) + x₂(y₃ – y₁) + x₃(y₁ – y₂)|)"
   }
  ]
 },
 "m10c7-c2": {
  "ex": "অনুশীলনী 7.3",
  "no": 2,
  "q": "তলৰ প্ৰতিটো ক্ষেত্ৰত k ৰ মান উলিওৱা, যাতে বিন্দুকেইটা সমৰেখীয় হয় :",
  "parts": [
   {
    "h": "(i) (7, –2), (5, 1), (3, k)",
    "blocks": [
     {
      "t": "p",
      "x": "সমৰেখীয় হ'লে কালি = 0\n7(1 – k) + 5(k + 2) + 3(–2 – 1) = 0\nবা, 7 – 7k + 5k + 10 – 9 = 0\nবা, 8 – 2k = 0\nবা, k = 4"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: k = 4"
     }
    ]
   },
   {
    "h": "(ii) (8, 1), (k, –4), (2, –5)",
    "blocks": [
     {
      "t": "p",
      "x": "8(–4 + 5) + k(–5 – 1) + 2(1 + 4) = 0\nবা, 8 – 6k + 10 = 0\nবা, 6k = 18\nবা, k = 3"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: k = 3"
     }
    ]
   }
  ]
 },
 "m10c7-c3": {
  "ex": "অনুশীলনী 7.3",
  "no": 3,
  "q": "(0, –1), (2, 1) আৰু (0, 3) শীৰ্ষবিন্দু থকা ত্ৰিভুজৰ বাহুকেইটাৰ মধ্যবিন্দু সংযোগ কৰি পোৱা ত্ৰিভুজৰ কালি উলিওৱা। এই কালিৰ সৈতে প্ৰদত্ত ত্ৰিভুজৰ কালিৰ অনুপাতো উলিওৱা।",
  "blocks": [
   {
    "t": "p",
    "x": "ধৰা হ'ল A(0, –1), B(2, 1), C(0, 3)\nমধ্যবিন্দু: AB ৰ D({{0 + 2|2}}, {{–1 + 1|2}}) = D(1, 0) ; BC ৰ E(1, 2) ; CA ৰ F(0, 1)"
   },
   {
    "t": "p",
    "x": "ar(△DEF) = {{1|2}}|1(2 – 1) + 1(1 – 0) + 0(0 – 2)| = {{1|2}}|1 + 1| = 1"
   },
   {
    "t": "p",
    "x": "ar(△ABC) = {{1|2}}|0(1 – 3) + 2(3 + 1) + 0(–1 – 1)| = {{1|2}} × 8 = 4"
   },
   {
    "t": "p",
    "x": "অনুপাত ar(△DEF) : ar(△ABC) = 1 : 4"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: মধ্যবিন্দু ত্ৰিভুজৰ কালি 1 বৰ্গ একক আৰু অনুপাত 1 : 4"
   }
  ],
  "fig": "<svg viewBox=\"0 0 260 220\" width=\"260\" height=\"220\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><text x=\"76.7\" y=\"147.7\" font-size=\"8\" text-anchor=\"middle\">-1</text><text x=\"130\" y=\"147.7\" font-size=\"8\" text-anchor=\"middle\">1</text><text x=\"156.7\" y=\"147.7\" font-size=\"8\" text-anchor=\"middle\">2</text><text x=\"183.3\" y=\"147.7\" font-size=\"8\" text-anchor=\"middle\">3</text><text x=\"98.3\" y=\"193\" font-size=\"8\" text-anchor=\"end\">-2</text><text x=\"98.3\" y=\"166.3\" font-size=\"8\" text-anchor=\"end\">-1</text><text x=\"98.3\" y=\"113\" font-size=\"8\" text-anchor=\"end\">1</text><text x=\"98.3\" y=\"86.3\" font-size=\"8\" text-anchor=\"end\">2</text><text x=\"98.3\" y=\"59.7\" font-size=\"8\" text-anchor=\"end\">3</text><text x=\"98.3\" y=\"33\" font-size=\"8\" text-anchor=\"end\">4</text><line x1=\"76.7\" y1=\"136.7\" x2=\"183.3\" y2=\"136.7\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"177,139.7 183.3,136.7 177,133.6\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"103.3\" y1=\"190\" x2=\"103.3\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"106.4,36.3 103.3,30 100.3,36.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><text x=\"183.3\" y=\"148.7\" font-size=\"9\" text-anchor=\"middle\">X</text><text x=\"111.3\" y=\"32\" font-size=\"9\" text-anchor=\"middle\">Y</text><text x=\"97.3\" y=\"147.7\" font-size=\"9\" text-anchor=\"middle\">O</text><polygon points=\"103.3,163.3 156.7,110 103.3,56.7\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.8\"/><circle cx=\"103.3\" cy=\"163.3\" r=\"2.6\" fill=\"#111\"/><text x=\"99.6\" y=\"177.7\" font-size=\"10\" text-anchor=\"middle\">A</text><circle cx=\"156.7\" cy=\"110\" r=\"2.6\" fill=\"#111\"/><text x=\"167.7\" y=\"114\" font-size=\"10\" text-anchor=\"middle\">B</text><circle cx=\"103.3\" cy=\"56.7\" r=\"2.6\" fill=\"#111\"/><text x=\"99.6\" y=\"50.3\" font-size=\"10\" text-anchor=\"middle\">C</text><polygon points=\"130,136.7 130,83.3 103.3,110\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.8\"/><circle cx=\"130\" cy=\"136.7\" r=\"2.6\" fill=\"#111\"/><text x=\"135.5\" y=\"150.2\" font-size=\"10\" text-anchor=\"middle\">D</text><circle cx=\"130\" cy=\"83.3\" r=\"2.6\" fill=\"#111\"/><text x=\"135.5\" y=\"77.8\" font-size=\"10\" text-anchor=\"middle\">E</text><circle cx=\"103.3\" cy=\"110\" r=\"2.6\" fill=\"#111\"/><text x=\"92.3\" y=\"114\" font-size=\"10\" text-anchor=\"middle\">F</text><path d=\"M76.7 190L76.7 30M103.3 190L103.3 30M130 190L130 30M156.7 190L156.7 30M183.3 190L183.3 30M76.7 190L183.3 190M76.7 163.3L183.3 163.3M76.7 136.7L183.3 136.7M76.7 110L183.3 110M76.7 83.3L183.3 83.3M76.7 56.7L183.3 56.7M76.7 30L183.3 30\" stroke=\"#e2e2e2\" stroke-width=\"0.7\" fill=\"none\"/></svg>"
 },
 "m10c7-c4": {
  "ex": "অনুশীলনী 7.3",
  "no": 4,
  "q": "(–4, –2), (–3, –5), (3, –2) আৰু (2, 3) বিন্দুকেইটা ক্ৰমে লোৱা চতুৰ্ভুজৰ কালি উলিওৱা।",
  "blocks": [
   {
    "t": "p",
    "x": "ধৰা হ'ল A(–4, –2), B(–3, –5), C(3, –2), D(2, 3)। AC কৰ্ণ টানি চতুৰ্ভুজটোক △ABC আৰু △ACD ত ভাগ কৰোঁ।"
   },
   {
    "t": "p",
    "x": "ar(△ABC) = {{1|2}}|–4(–5 + 2) + (–3)(–2 + 2) + 3(–2 + 5)| = {{1|2}}|12 + 0 + 9| = {{21|2}}\nar(△ACD) = {{1|2}}|–4(–2 – 3) + 3(3 + 2) + 2(–2 + 2)| = {{1|2}}|20 + 15 + 0| = {{35|2}}"
   },
   {
    "t": "p",
    "x": "ar(ABCD) = {{21|2}} + {{35|2}} = {{56|2}} = 28"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: চতুৰ্ভুজটোৰ কালি 28 বৰ্গ একক"
   }
  ],
  "fig": "<svg viewBox=\"0 0 290 220\" width=\"290\" height=\"220\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><text x=\"89\" y=\"105\" font-size=\"8\" text-anchor=\"middle\">-4</text><text x=\"121\" y=\"105\" font-size=\"8\" text-anchor=\"middle\">-2</text><text x=\"185\" y=\"105\" font-size=\"8\" text-anchor=\"middle\">2</text><text x=\"217\" y=\"105\" font-size=\"8\" text-anchor=\"middle\">4</text><text x=\"148\" y=\"193\" font-size=\"8\" text-anchor=\"end\">-6</text><text x=\"148\" y=\"161\" font-size=\"8\" text-anchor=\"end\">-4</text><text x=\"148\" y=\"129\" font-size=\"8\" text-anchor=\"end\">-2</text><text x=\"148\" y=\"65\" font-size=\"8\" text-anchor=\"end\">2</text><text x=\"148\" y=\"33\" font-size=\"8\" text-anchor=\"end\">4</text><line x1=\"73\" y1=\"94\" x2=\"217\" y2=\"94\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"210.7,97 217,94 210.7,91\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"153\" y1=\"190\" x2=\"153\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"156,36.3 153,30 150,36.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><text x=\"217\" y=\"106\" font-size=\"9\" text-anchor=\"middle\">X</text><text x=\"161\" y=\"32\" font-size=\"9\" text-anchor=\"middle\">Y</text><text x=\"147\" y=\"105\" font-size=\"9\" text-anchor=\"middle\">O</text><polygon points=\"89,126 105,174 201,126 185,46\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.8\"/><circle cx=\"89\" cy=\"126\" r=\"2.6\" fill=\"#111\"/><text x=\"58.2\" y=\"130\" font-size=\"10\" text-anchor=\"middle\">A(-4, -2)</text><circle cx=\"105\" cy=\"174\" r=\"2.6\" fill=\"#111\"/><text x=\"94.5\" y=\"206.9\" font-size=\"10\" text-anchor=\"middle\">B(-3, -5)</text><circle cx=\"201\" cy=\"126\" r=\"2.6\" fill=\"#111\"/><text x=\"229.6\" y=\"130\" font-size=\"10\" text-anchor=\"middle\">C(3, -2)</text><circle cx=\"185\" cy=\"46\" r=\"2.6\" fill=\"#111\"/><text x=\"198.2\" y=\"27.1\" font-size=\"10\" text-anchor=\"middle\">D(2, 3)</text><line x1=\"89\" y1=\"126\" x2=\"201\" y2=\"126\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><path d=\"M89 190L89 30M121 190L121 30M153 190L153 30M185 190L185 30M217 190L217 30M73 190L217 190M73 158L217 158M73 126L217 126M73 94L217 94M73 62L217 62M73 30L217 30\" stroke=\"#e2e2e2\" stroke-width=\"0.7\" fill=\"none\"/></svg>"
 },
 "m10c7-c5": {
  "ex": "অনুশীলনী 7.3",
  "no": 5,
  "q": "নৱম শ্ৰেণীত তোমালোকে শিকিছিলা যে ত্ৰিভুজৰ মধ্যমাই ত্ৰিভুজটোক সমান কালিৰ দুটা ত্ৰিভুজত বিভক্ত কৰে। A(4, –6), B(3, –2) আৰু C(5, 2) শীৰ্ষবিন্দু থকা △ABC ৰ বাবে এই ফলাফল পৰীক্ষা কৰা।",
  "blocks": [
   {
    "t": "p",
    "x": "A(4, –6), B(3, –2), C(5, 2)। BC ৰ মধ্যবিন্দু D = ({{3 + 5|2}}, {{–2 + 2|2}}) = (4, 0)। AD মধ্যমা।"
   },
   {
    "t": "p",
    "x": "ar(△ABD) = {{1|2}}|4(–2 – 0) + 3(0 + 6) + 4(–6 + 2)| = {{1|2}}|–8 + 18 – 16| = {{1|2}} × 6 = 3\nar(△ADC) = {{1|2}}|4(0 – 2) + 4(2 + 6) + 5(–6 – 0)| = {{1|2}}|–8 + 32 – 30| = {{1|2}} × 6 = 3"
   },
   {
    "t": "p",
    "x": "ar(△ABD) = ar(△ADC) = 3 (সম্পূৰ্ণ △ABC ৰ কালি 6)"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: মধ্যমা AD য়ে △ABC ক সমান কালিৰ দুটা ত্ৰিভুজত বিভক্ত কৰে ; ফলাফল পৰীক্ষা কৰা হ'ল।"
   }
  ]
 },
 "m10c7-d1": {
  "ex": "অনুশীলনী 7.4",
  "no": 1,
  "q": "2x + y – 4 = 0 ৰেখাই A(2, –2) আৰু B(3, 7) বিন্দু দুটাৰ সংযোগী ৰেখাখণ্ডক কি অনুপাতত বিভক্ত কৰে উলিওৱা।",
  "blocks": [
   {
    "t": "p",
    "x": "ধৰা হ'ল 2x + y – 4 = 0 ৰেখাই A(2, –2) আৰু B(3, 7) ক k : 1 অনুপাতত বিভক্ত কৰে।\nবিভাজন বিন্দু = ({{3k + 2|k + 1}}, {{7k – 2|k + 1}})"
   },
   {
    "t": "p",
    "x": "বিন্দুটো ৰেখাৰ ওপৰত, গতিকে\n2 × {{3k + 2|k + 1}} + {{7k – 2|k + 1}} – 4 = 0\nবা, 2(3k + 2) + (7k – 2) – 4(k + 1) = 0\nবা, 6k + 4 + 7k – 2 – 4k – 4 = 0\nবা, 9k – 2 = 0\nবা, k = {{2|9}}"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: ৰেখাই ৰেখাখণ্ডক 2 : 9 অনুপাতত বিভক্ত কৰে।"
   }
  ],
  "fig": "<svg viewBox=\"0 0 290 230\" width=\"290\" height=\"230\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><text x=\"152.7\" y=\"164.6\" font-size=\"8\" text-anchor=\"middle\">2</text><text x=\"183.6\" y=\"164.6\" font-size=\"8\" text-anchor=\"middle\">4</text><text x=\"116.8\" y=\"187.5\" font-size=\"8\" text-anchor=\"end\">-2</text><text x=\"116.8\" y=\"125.7\" font-size=\"8\" text-anchor=\"end\">2</text><text x=\"116.8\" y=\"94.8\" font-size=\"8\" text-anchor=\"end\">4</text><text x=\"116.8\" y=\"63.9\" font-size=\"8\" text-anchor=\"end\">6</text><text x=\"116.8\" y=\"33\" font-size=\"8\" text-anchor=\"end\">8</text><line x1=\"106.4\" y1=\"153.6\" x2=\"183.6\" y2=\"153.6\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"177.3,156.7 183.6,153.6 177.3,150.6\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"121.8\" y1=\"200\" x2=\"121.8\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"124.9,36.3 121.8,30 118.8,36.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><text x=\"183.6\" y=\"165.6\" font-size=\"9\" text-anchor=\"middle\">X</text><text x=\"129.8\" y=\"32\" font-size=\"9\" text-anchor=\"middle\">Y</text><text x=\"115.8\" y=\"164.6\" font-size=\"9\" text-anchor=\"middle\">O</text><line x1=\"152.7\" y1=\"184.5\" x2=\"168.2\" y2=\"45.5\" stroke=\"#111\" stroke-width=\"1.8\"/><line x1=\"124.9\" y1=\"98\" x2=\"174.4\" y2=\"196.9\" stroke=\"#111\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\"/><circle cx=\"152.7\" cy=\"184.5\" r=\"2.6\" fill=\"#111\"/><text x=\"142.9\" y=\"215.4\" font-size=\"10\" text-anchor=\"middle\">A(2, -2)</text><circle cx=\"168.2\" cy=\"45.5\" r=\"2.6\" fill=\"#111\"/><text x=\"188.4\" y=\"32.5\" font-size=\"10\" text-anchor=\"middle\">B(3, 7)</text><circle cx=\"155.5\" cy=\"159.3\" r=\"2.6\" fill=\"#111\"/><text x=\"165.1\" y=\"168.8\" font-size=\"10\" text-anchor=\"middle\">P</text><text x=\"174.4\" y=\"208.9\" font-size=\"9\" text-anchor=\"middle\">2x + y − 4 = 0</text><path d=\"M121.8 200L121.8 30M152.7 200L152.7 30M183.6 200L183.6 30M106.4 184.5L183.6 184.5M106.4 153.6L183.6 153.6M106.4 122.7L183.6 122.7M106.4 91.8L183.6 91.8M106.4 60.9L183.6 60.9M106.4 30L183.6 30\" stroke=\"#e2e2e2\" stroke-width=\"0.7\" fill=\"none\"/></svg>"
 },
 "m10c7-d2": {
  "ex": "অনুশীলনী 7.4",
  "no": 2,
  "q": "x আৰু y ৰ মাজত এনে এটা সম্বন্ধ উলিওৱা যাতে (x, y), (1, 2) আৰু (7, 0) বিন্দুকেইটা সমৰেখীয় হয়।",
  "blocks": [
   {
    "t": "p",
    "x": "(x, y), (1, 2) আৰু (7, 0) সমৰেখীয় হ'লে ত্ৰিভুজৰ কালি = 0\nx(2 – 0) + 1(0 – y) + 7(y – 2) = 0\nবা, 2x – y + 7y – 14 = 0\nবা, 2x + 6y = 14\nবা, x + 3y = 7"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: x + 3y = 7"
   }
  ]
 },
 "m10c7-d3": {
  "ex": "অনুশীলনী 7.4",
  "no": 3,
  "q": "(6, –6), (3, –7) আৰু (3, 3) বিন্দু তিনিটাৰ মাজেৰে যোৱা বৃত্তৰ কেন্দ্ৰ উলিওৱা।",
  "blocks": [
   {
    "t": "p",
    "x": "ধৰা হ'ল A(6, –6), B(3, –7), C(3, 3) আৰু বৃত্তৰ কেন্দ্ৰ O(x, y)। OA = OB = OC"
   },
   {
    "t": "p",
    "x": "OB = OC: (x – 3)² + (y + 7)² = (x – 3)² + (y – 3)²\nবা, (y + 7)² = (y – 3)²\nবা, 14y + 49 = –6y + 9\nবা, 20y = –40\nবা, y = –2"
   },
   {
    "t": "p",
    "x": "OA = OB: (x – 6)² + (y + 6)² = (x – 3)² + (y + 7)²\nবা, –12x + 36 + 12y + 36 = –6x + 9 + 14y + 49\nবা, –6x – 2y = –14\nবা, 3x + y = 7"
   },
   {
    "t": "p",
    "x": "y = –2 বহুৱাই, 3x = 9, গতিকে x = 3"
   },
   {
    "t": "p",
    "x": "পৰীক্ষা: O(3, –2) ৰ পৰা OA = √(9 + 16) = 5, OB = 5, OC = 5 ✓"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: বৃত্তৰ কেন্দ্ৰ (3, –2)"
   }
  ],
  "fig": "<svg viewBox=\"0 0 290 250\" width=\"290\" height=\"250\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><text x=\"60.8\" y=\"102.3\" font-size=\"8\" text-anchor=\"middle\">-2</text><text x=\"128.2\" y=\"102.3\" font-size=\"8\" text-anchor=\"middle\">2</text><text x=\"161.8\" y=\"102.3\" font-size=\"8\" text-anchor=\"middle\">4</text><text x=\"195.5\" y=\"102.3\" font-size=\"8\" text-anchor=\"middle\">6</text><text x=\"229.2\" y=\"102.3\" font-size=\"8\" text-anchor=\"middle\">8</text><text x=\"89.5\" y=\"229\" font-size=\"8\" text-anchor=\"end\">-8</text><text x=\"89.5\" y=\"195.3\" font-size=\"8\" text-anchor=\"end\">-6</text><text x=\"89.5\" y=\"161.7\" font-size=\"8\" text-anchor=\"end\">-4</text><text x=\"89.5\" y=\"128\" font-size=\"8\" text-anchor=\"end\">-2</text><text x=\"89.5\" y=\"60.7\" font-size=\"8\" text-anchor=\"end\">2</text><text x=\"89.5\" y=\"27\" font-size=\"8\" text-anchor=\"end\">4</text><line x1=\"44\" y1=\"91.3\" x2=\"246\" y2=\"91.3\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"239.7,94.4 246,91.3 239.7,88.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"94.5\" y1=\"226\" x2=\"94.5\" y2=\"24\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"97.5,30.3 94.5,24 91.5,30.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><text x=\"246\" y=\"103.3\" font-size=\"9\" text-anchor=\"middle\">X</text><text x=\"102.5\" y=\"26\" font-size=\"9\" text-anchor=\"middle\">Y</text><text x=\"88.5\" y=\"102.3\" font-size=\"9\" text-anchor=\"middle\">O</text><circle cx=\"145\" cy=\"125\" r=\"84.2\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><polygon points=\"195.5,192.3 145,209.2 145,40.8\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><circle cx=\"195.5\" cy=\"192.3\" r=\"2.6\" fill=\"#111\"/><text x=\"220.3\" y=\"210.6\" font-size=\"10\" text-anchor=\"middle\">A(6, -6)</text><circle cx=\"145\" cy=\"209.2\" r=\"2.6\" fill=\"#111\"/><text x=\"135.2\" y=\"240\" font-size=\"10\" text-anchor=\"middle\">B(3, -7)</text><circle cx=\"145\" cy=\"40.8\" r=\"2.6\" fill=\"#111\"/><text x=\"145\" y=\"18.4\" font-size=\"10\" text-anchor=\"middle\">C(3, 3)</text><circle cx=\"145\" cy=\"125\" r=\"2.6\" fill=\"#111\"/><text x=\"120.2\" y=\"114.7\" font-size=\"10\" text-anchor=\"middle\">O(3, -2)</text><path d=\"M60.8 226L60.8 24M94.5 226L94.5 24M128.2 226L128.2 24M161.8 226L161.8 24M195.5 226L195.5 24M229.2 226L229.2 24M44 226L246 226M44 192.3L246 192.3M44 158.7L246 158.7M44 125L246 125M44 91.3L246 91.3M44 57.7L246 57.7M44 24L246 24\" stroke=\"#e2e2e2\" stroke-width=\"0.7\" fill=\"none\"/></svg>"
 },
 "m10c7-d4": {
  "ex": "অনুশীলনী 7.4",
  "no": 4,
  "q": "এটা বৰ্গৰ বিপৰীত শীৰ্ষবিন্দু দুটা (–1, 2) আৰু (3, 2)। বাকী দুটা শীৰ্ষবিন্দুৰ স্থানাংক উলিওৱা।",
  "blocks": [
   {
    "t": "p",
    "x": "বৰ্গৰ কৰ্ণ দুটাই পৰস্পৰক সমকোণে সমদ্বিখণ্ডিত কৰে আৰু কৰ্ণ দুটা সমান।\nএটা কৰ্ণৰ শীৰ্ষবিন্দু (–1, 2) আৰু (3, 2), দীঘ = 4 আৰু মধ্যবিন্দু = (1, 2)\nএই কৰ্ণ x-অক্ষৰ সমান্তৰাল, গতিকে আনটো কৰ্ণ (1, 2) ৰ মাজেৰে y-অক্ষৰ সমান্তৰাল আৰু দীঘ 4"
   },
   {
    "t": "p",
    "x": "আনটো কৰ্ণৰ মূৰ দুটা: (1, 2 + 2) = (1, 4) আৰু (1, 2 – 2) = (1, 0)"
   },
   {
    "t": "p",
    "x": "পৰীক্ষা: বাহু = √[(1 + 1)² + (4 – 2)²] = 2√2, চাৰিওটা বাহু একে ✓"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: বাকী দুটা শীৰ্ষবিন্দু (1, 4) আৰু (1, 0)"
   }
  ],
  "fig": "<svg viewBox=\"0 0 270 210\" width=\"270\" height=\"210\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><text x=\"60\" y=\"166\" font-size=\"8\" text-anchor=\"middle\">-2</text><text x=\"85\" y=\"166\" font-size=\"8\" text-anchor=\"middle\">-1</text><text x=\"135\" y=\"166\" font-size=\"8\" text-anchor=\"middle\">1</text><text x=\"160\" y=\"166\" font-size=\"8\" text-anchor=\"middle\">2</text><text x=\"185\" y=\"166\" font-size=\"8\" text-anchor=\"middle\">3</text><text x=\"210\" y=\"166\" font-size=\"8\" text-anchor=\"middle\">4</text><text x=\"105\" y=\"183\" font-size=\"8\" text-anchor=\"end\">-1</text><text x=\"105\" y=\"133\" font-size=\"8\" text-anchor=\"end\">1</text><text x=\"105\" y=\"108\" font-size=\"8\" text-anchor=\"end\">2</text><text x=\"105\" y=\"83\" font-size=\"8\" text-anchor=\"end\">3</text><text x=\"105\" y=\"58\" font-size=\"8\" text-anchor=\"end\">4</text><text x=\"105\" y=\"33\" font-size=\"8\" text-anchor=\"end\">5</text><line x1=\"60\" y1=\"155\" x2=\"210\" y2=\"155\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"203.7,158 210,155 203.7,152\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"110\" y1=\"180\" x2=\"110\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"113,36.3 110,30 107,36.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><text x=\"210\" y=\"167\" font-size=\"9\" text-anchor=\"middle\">X</text><text x=\"118\" y=\"32\" font-size=\"9\" text-anchor=\"middle\">Y</text><text x=\"104\" y=\"166\" font-size=\"9\" text-anchor=\"middle\">O</text><polygon points=\"85,105 135,155 185,105 135,55\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.8\"/><circle cx=\"85\" cy=\"105\" r=\"2.6\" fill=\"#111\"/><text x=\"74\" y=\"109\" font-size=\"10\" text-anchor=\"middle\">A</text><circle cx=\"135\" cy=\"155\" r=\"2.6\" fill=\"#111\"/><text x=\"135\" y=\"170\" font-size=\"10\" text-anchor=\"middle\">B</text><circle cx=\"185\" cy=\"105\" r=\"2.6\" fill=\"#111\"/><text x=\"196\" y=\"109\" font-size=\"10\" text-anchor=\"middle\">C</text><circle cx=\"135\" cy=\"55\" r=\"2.6\" fill=\"#111\"/><text x=\"135\" y=\"48\" font-size=\"10\" text-anchor=\"middle\">D</text><line x1=\"85\" y1=\"105\" x2=\"185\" y2=\"105\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"135\" y1=\"155\" x2=\"135\" y2=\"55\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><path d=\"M60 180L60 30M85 180L85 30M110 180L110 30M135 180L135 30M160 180L160 30M185 180L185 30M210 180L210 30M60 180L210 180M60 155L210 155M60 130L210 130M60 105L210 105M60 80L210 80M60 55L210 55M60 30L210 30\" stroke=\"#e2e2e2\" stroke-width=\"0.7\" fill=\"none\"/></svg>"
 },
 "m10c7-d6": {
  "ex": "অনুশীলনী 7.4",
  "no": 6,
  "q": "△ABC ৰ শীৰ্ষবিন্দু A(4, 6), B(1, 5) আৰু C(7, 2)। AB আৰু AC বাহুক ক্ৰমে D আৰু E বিন্দুত ছেদ কৰা এডাল ৰেখা এনেকৈ অঁকা হৈছে যাতে AD/AB = AE/AC = 1/4। △ADE ৰ কালি উলিওৱা আৰু ইয়াক △ABC ৰ কালিৰ সৈতে তুলনা কৰা।",
  "blocks": [
   {
    "t": "p",
    "x": "A(4, 6), B(1, 5), C(7, 2) ; {{AD|AB}} = {{AE|AC}} = {{1|4}}, গতিকে AD : DB = 1 : 3 আৰু AE : EC = 1 : 3"
   },
   {
    "t": "p",
    "x": "D = ({{1 × 1 + 3 × 4|4}}, {{1 × 5 + 3 × 6|4}}) = ({{13|4}}, {{23|4}})\nE = ({{1 × 7 + 3 × 4|4}}, {{1 × 2 + 3 × 6|4}}) = ({{19|4}}, 5)"
   },
   {
    "t": "p",
    "x": "ar(△ADE) = {{1|2}}|4({{23|4}} – 5) + {{13|4}}(5 – 6) + {{19|4}}(6 – {{23|4}})|\n= {{1|2}}|3 – {{13|4}} + {{19|16}}| = {{1|2}} × {{15|16}} = {{15|32}}"
   },
   {
    "t": "p",
    "x": "ar(△ABC) = {{1|2}}|4(5 – 2) + 1(2 – 6) + 7(6 – 5)| = {{1|2}}|12 – 4 + 7| = {{15|2}}"
   },
   {
    "t": "p",
    "x": "ar(△ADE) : ar(△ABC) = {{15/32|15/2}} = {{1|16}}, অৰ্থাৎ 1 : 16"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: ar(△ADE) = {{15|32}} বৰ্গ একক, ar(△ABC) = {{15|2}} বৰ্গ একক ; অনুপাত 1 : 16 (= ({{1|4}})², কাৰণ △ADE ~ △ABC)"
   }
  ],
  "fig": "<svg viewBox=\"0 0 290 220\" width=\"290\" height=\"220\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><text x=\"55\" y=\"181\" font-size=\"8\" text-anchor=\"middle\">-1</text><text x=\"95\" y=\"181\" font-size=\"8\" text-anchor=\"middle\">1</text><text x=\"115\" y=\"181\" font-size=\"8\" text-anchor=\"middle\">2</text><text x=\"135\" y=\"181\" font-size=\"8\" text-anchor=\"middle\">3</text><text x=\"155\" y=\"181\" font-size=\"8\" text-anchor=\"middle\">4</text><text x=\"175\" y=\"181\" font-size=\"8\" text-anchor=\"middle\">5</text><text x=\"195\" y=\"181\" font-size=\"8\" text-anchor=\"middle\">6</text><text x=\"215\" y=\"181\" font-size=\"8\" text-anchor=\"middle\">7</text><text x=\"235\" y=\"181\" font-size=\"8\" text-anchor=\"middle\">8</text><text x=\"70\" y=\"193\" font-size=\"8\" text-anchor=\"end\">-1</text><text x=\"70\" y=\"153\" font-size=\"8\" text-anchor=\"end\">1</text><text x=\"70\" y=\"133\" font-size=\"8\" text-anchor=\"end\">2</text><text x=\"70\" y=\"113\" font-size=\"8\" text-anchor=\"end\">3</text><text x=\"70\" y=\"93\" font-size=\"8\" text-anchor=\"end\">4</text><text x=\"70\" y=\"73\" font-size=\"8\" text-anchor=\"end\">5</text><text x=\"70\" y=\"53\" font-size=\"8\" text-anchor=\"end\">6</text><text x=\"70\" y=\"33\" font-size=\"8\" text-anchor=\"end\">7</text><line x1=\"55\" y1=\"170\" x2=\"235\" y2=\"170\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"228.7,173 235,170 228.7,167\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"75\" y1=\"190\" x2=\"75\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"78,36.3 75,30 72,36.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><text x=\"235\" y=\"182\" font-size=\"9\" text-anchor=\"middle\">X</text><text x=\"83\" y=\"32\" font-size=\"9\" text-anchor=\"middle\">Y</text><text x=\"69\" y=\"181\" font-size=\"9\" text-anchor=\"middle\">O</text><polygon points=\"155,50 95,70 215,130\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.8\"/><circle cx=\"155\" cy=\"50\" r=\"2.6\" fill=\"#111\"/><text x=\"155\" y=\"27.6\" font-size=\"10\" text-anchor=\"middle\">A(4, 6)</text><circle cx=\"95\" cy=\"70\" r=\"2.6\" fill=\"#111\"/><text x=\"68.6\" y=\"74\" font-size=\"10\" text-anchor=\"middle\">B(1, 5)</text><circle cx=\"215\" cy=\"130\" r=\"2.6\" fill=\"#111\"/><text x=\"241.4\" y=\"134\" font-size=\"10\" text-anchor=\"middle\">C(7, 2)</text><line x1=\"140\" y1=\"55\" x2=\"170\" y2=\"70\" stroke=\"#111\" stroke-width=\"1.8\"/><circle cx=\"140\" cy=\"55\" r=\"2.6\" fill=\"#111\"/><text x=\"131.6\" y=\"51.9\" font-size=\"10\" text-anchor=\"middle\">D</text><circle cx=\"170\" cy=\"70\" r=\"2.6\" fill=\"#111\"/><text x=\"178.4\" y=\"66.9\" font-size=\"10\" text-anchor=\"middle\">E</text><path d=\"M55 190L55 30M75 190L75 30M95 190L95 30M115 190L115 30M135 190L135 30M155 190L155 30M175 190L175 30M195 190L195 30M215 190L215 30M235 190L235 30M55 190L235 190M55 170L235 170M55 150L235 150M55 130L235 130M55 110L235 110M55 90L235 90M55 70L235 70M55 50L235 50M55 30L235 30\" stroke=\"#e2e2e2\" stroke-width=\"0.7\" fill=\"none\"/></svg>"
 },
 "m10c7-d7": {
  "ex": "অনুশীলনী 7.4",
  "no": 7,
  "q": "A(4, 2), B(6, 5) আৰু C(1, 4) বিন্দুকেইটা △ABC ৰ শীৰ্ষবিন্দু।",
  "parts": [
   {
    "h": "(i) D ৰ স্থানাংক",
    "blocks": [
     {
      "t": "p",
      "x": "D, BC ৰ মধ্যবিন্দু। B(6, 5), C(1, 4)\nD = ({{6 + 1|2}}, {{5 + 4|2}}) = ({{7|2}}, {{9|2}})"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: D({{7|2}}, {{9|2}})"
     }
    ]
   },
   {
    "h": "(ii) P (AP : PD = 2 : 1)",
    "blocks": [
     {
      "t": "p",
      "x": "A(4, 2), D({{7|2}}, {{9|2}})\nP = ({{2 × 7/2 + 1 × 4|3}}, {{2 × 9/2 + 1 × 2|3}}) = ({{7 + 4|3}}, {{9 + 2|3}}) = ({{11|3}}, {{11|3}})"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: P({{11|3}}, {{11|3}})"
     }
    ]
   },
   {
    "h": "(iii) Q আৰু R",
    "blocks": [
     {
      "t": "p",
      "x": "BE মধ্যমা: E, AC ৰ মধ্যবিন্দু = ({{4 + 1|2}}, {{2 + 4|2}}) = ({{5|2}}, 3)\nQ (BQ : QE = 2 : 1) = ({{2 × 5/2 + 1 × 6|3}}, {{2 × 3 + 1 × 5|3}}) = ({{11|3}}, {{11|3}})"
     },
     {
      "t": "p",
      "x": "CF মধ্যমা: F, AB ৰ মধ্যবিন্দু = ({{4 + 6|2}}, {{2 + 5|2}}) = (5, {{7|2}})\nR (CR : RF = 2 : 1) = ({{2 × 5 + 1 × 1|3}}, {{2 × 7/2 + 1 × 4|3}}) = ({{11|3}}, {{11|3}})"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: Q({{11|3}}, {{11|3}}) আৰু R({{11|3}}, {{11|3}})"
     }
    ]
   },
   {
    "h": "(iv) কি লক্ষ্য কৰিলা?",
    "blocks": [
     {
      "t": "p",
      "x": "P, Q আৰু R তিনিওটা বিন্দু একেটাই, অৰ্থাৎ ({{11|3}}, {{11|3}})।\nগতিকে ত্ৰিভুজৰ তিনিওটা মধ্যমা একেটা বিন্দুত ছেদ কৰে, আৰু সেই বিন্দুৱে প্ৰতিটো মধ্যমাক শীৰ্ষৰ পৰা 2 : 1 অনুপাতত বিভক্ত কৰে।"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: P, Q, R একেটা বিন্দুত মিলে — এইটোৱেই ত্ৰিভুজৰ কেন্দ্ৰবিন্দু (centroid)।"
     }
    ]
   },
   {
    "h": "(v) কেন্দ্ৰবিন্দুৰ সূত্ৰ",
    "blocks": [
     {
      "t": "p",
      "x": "A(x₁, y₁), B(x₂, y₂), C(x₃, y₃)। BC ৰ মধ্যবিন্দু D = ({{x₂ + x₃|2}}, {{y₂ + y₃|2}})\nকেন্দ্ৰবিন্দু G, AD ক 2 : 1 অনুপাতত বিভক্ত কৰে:\nG ৰ x = {{2 × (x₂ + x₃)/2 + 1 × x₁|3}} = {{x₁ + x₂ + x₃|3}}\nG ৰ y = {{2 × (y₂ + y₃)/2 + 1 × y₁|3}} = {{y₁ + y₂ + y₃|3}}"
     },
     {
      "t": "p",
      "x": "পৰীক্ষা: ({{4 + 6 + 1|3}}, {{2 + 5 + 4|3}}) = ({{11|3}}, {{11|3}}) ✓"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: কেন্দ্ৰবিন্দু = ({{x₁ + x₂ + x₃|3}}, {{y₁ + y₂ + y₃|3}})"
     }
    ]
   }
  ],
  "fig": "<svg viewBox=\"0 0 290 220\" width=\"290\" height=\"220\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><text x=\"53.6\" y=\"178.1\" font-size=\"8\" text-anchor=\"middle\">-1</text><text x=\"99.3\" y=\"178.1\" font-size=\"8\" text-anchor=\"middle\">1</text><text x=\"122.1\" y=\"178.1\" font-size=\"8\" text-anchor=\"middle\">2</text><text x=\"145\" y=\"178.1\" font-size=\"8\" text-anchor=\"middle\">3</text><text x=\"167.9\" y=\"178.1\" font-size=\"8\" text-anchor=\"middle\">4</text><text x=\"190.7\" y=\"178.1\" font-size=\"8\" text-anchor=\"middle\">5</text><text x=\"213.6\" y=\"178.1\" font-size=\"8\" text-anchor=\"middle\">6</text><text x=\"236.4\" y=\"178.1\" font-size=\"8\" text-anchor=\"middle\">7</text><text x=\"71.4\" y=\"193\" font-size=\"8\" text-anchor=\"end\">-1</text><text x=\"71.4\" y=\"147.3\" font-size=\"8\" text-anchor=\"end\">1</text><text x=\"71.4\" y=\"124.4\" font-size=\"8\" text-anchor=\"end\">2</text><text x=\"71.4\" y=\"101.6\" font-size=\"8\" text-anchor=\"end\">3</text><text x=\"71.4\" y=\"78.7\" font-size=\"8\" text-anchor=\"end\">4</text><text x=\"71.4\" y=\"55.9\" font-size=\"8\" text-anchor=\"end\">5</text><text x=\"71.4\" y=\"33\" font-size=\"8\" text-anchor=\"end\">6</text><line x1=\"53.6\" y1=\"167.1\" x2=\"236.4\" y2=\"167.1\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"230.1,170.2 236.4,167.1 230.1,164.1\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"76.4\" y1=\"190\" x2=\"76.4\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"79.5,36.3 76.4,30 73.4,36.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><text x=\"236.4\" y=\"179.1\" font-size=\"9\" text-anchor=\"middle\">X</text><text x=\"84.4\" y=\"32\" font-size=\"9\" text-anchor=\"middle\">Y</text><text x=\"70.4\" y=\"178.1\" font-size=\"9\" text-anchor=\"middle\">O</text><polygon points=\"167.9,121.4 213.6,52.9 99.3,75.7\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.8\"/><circle cx=\"167.9\" cy=\"121.4\" r=\"2.6\" fill=\"#111\"/><text x=\"181.1\" y=\"148.3\" font-size=\"10\" text-anchor=\"middle\">A(4, 2)</text><circle cx=\"213.6\" cy=\"52.9\" r=\"2.6\" fill=\"#111\"/><text x=\"233.8\" y=\"39.9\" font-size=\"10\" text-anchor=\"middle\">B(6, 5)</text><circle cx=\"99.3\" cy=\"75.7\" r=\"2.6\" fill=\"#111\"/><text x=\"76.4\" y=\"66.5\" font-size=\"10\" text-anchor=\"middle\">C(1, 4)</text><line x1=\"167.9\" y1=\"121.4\" x2=\"156.4\" y2=\"64.3\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"213.6\" y1=\"52.9\" x2=\"133.6\" y2=\"98.6\" stroke=\"#111\" stroke-width=\"1.6\"/><line x1=\"99.3\" y1=\"75.7\" x2=\"190.7\" y2=\"87.1\" stroke=\"#111\" stroke-width=\"1.6\"/><circle cx=\"156.4\" cy=\"64.3\" r=\"2.6\" fill=\"#111\"/><text x=\"156.4\" y=\"57.3\" font-size=\"10\" text-anchor=\"middle\">D</text><circle cx=\"133.6\" cy=\"98.6\" r=\"2.6\" fill=\"#111\"/><text x=\"123.2\" y=\"106.3\" font-size=\"10\" text-anchor=\"middle\">E</text><circle cx=\"190.7\" cy=\"87.1\" r=\"2.6\" fill=\"#111\"/><text x=\"200.2\" y=\"96.6\" font-size=\"10\" text-anchor=\"middle\">F</text><circle cx=\"160.2\" cy=\"83.3\" r=\"2.6\" fill=\"#111\"/><path d=\"M53.6 190L53.6 30M76.4 190L76.4 30M99.3 190L99.3 30M122.1 190L122.1 30M145 190L145 30M167.9 190L167.9 30M190.7 190L190.7 30M213.6 190L213.6 30M236.4 190L236.4 30M53.6 190L236.4 190M53.6 167.1L236.4 167.1M53.6 144.3L236.4 144.3M53.6 121.4L236.4 121.4M53.6 98.6L236.4 98.6M53.6 75.7L236.4 75.7M53.6 52.9L236.4 52.9M53.6 30L236.4 30\" stroke=\"#e2e2e2\" stroke-width=\"0.7\" fill=\"none\"/></svg>"
 },
 "m10c7-d8": {
  "ex": "অনুশীলনী 7.4",
  "no": 8,
  "q": "ABCD এটা আয়ত, যাৰ শীৰ্ষবিন্দু A(–1, –1), B(–1, 4), C(5, 4) আৰু D(5, –1)। P, Q, R আৰু S ক্ৰমে AB, BC, CD আৰু DA ৰ মধ্যবিন্দু। চতুৰ্ভুজ PQRS বৰ্গ নে আয়ত নে ৰম্বাছ? তোমাৰ উত্তৰৰ যুক্তি দিয়া।",
  "blocks": [
   {
    "t": "p",
    "x": "A(–1, –1), B(–1, 4), C(5, 4), D(5, –1)\nP = AB ৰ মধ্যবিন্দু = (–1, {{3|2}})\nQ = BC ৰ মধ্যবিন্দু = (2, 4)\nR = CD ৰ মধ্যবিন্দু = (5, {{3|2}})\nS = DA ৰ মধ্যবিন্দু = (2, –1)"
   },
   {
    "t": "p",
    "x": "PQ = √[(2 + 1)² + (4 – {{3|2}})²] = √(9 + {{25|4}}) = {{√61|2}}\nQR = √[(5 – 2)² + ({{3|2}} – 4)²] = √(9 + {{25|4}}) = {{√61|2}}\nRS = √[(2 – 5)² + (–1 – {{3|2}})²] = √(9 + {{25|4}}) = {{√61|2}}\nSP = √[(–1 – 2)² + ({{3|2}} + 1)²] = √(9 + {{25|4}}) = {{√61|2}}\nচাৰিওটা বাহু সমান।"
   },
   {
    "t": "p",
    "x": "কৰ্ণ PR = √[(5 + 1)² + 0²] = 6\nকৰ্ণ QS = √[0² + (4 + 1)²] = 5\nকৰ্ণ দুটা অসমান।"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: চাৰিওটা বাহু সমান কিন্তু কৰ্ণ অসমান, গতিকে PQRS এটা ৰম্বাছ (বৰ্গ বা আয়ত নহয়)।"
   }
  ],
  "fig": "<svg viewBox=\"0 0 290 210\" width=\"290\" height=\"210\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><text x=\"59.3\" y=\"148.1\" font-size=\"8\" text-anchor=\"middle\">-2</text><text x=\"80.7\" y=\"148.1\" font-size=\"8\" text-anchor=\"middle\">-1</text><text x=\"123.6\" y=\"148.1\" font-size=\"8\" text-anchor=\"middle\">1</text><text x=\"145\" y=\"148.1\" font-size=\"8\" text-anchor=\"middle\">2</text><text x=\"166.4\" y=\"148.1\" font-size=\"8\" text-anchor=\"middle\">3</text><text x=\"187.9\" y=\"148.1\" font-size=\"8\" text-anchor=\"middle\">4</text><text x=\"209.3\" y=\"148.1\" font-size=\"8\" text-anchor=\"middle\">5</text><text x=\"230.7\" y=\"148.1\" font-size=\"8\" text-anchor=\"middle\">6</text><text x=\"97.1\" y=\"183\" font-size=\"8\" text-anchor=\"end\">-2</text><text x=\"97.1\" y=\"161.6\" font-size=\"8\" text-anchor=\"end\">-1</text><text x=\"97.1\" y=\"118.7\" font-size=\"8\" text-anchor=\"end\">1</text><text x=\"97.1\" y=\"97.3\" font-size=\"8\" text-anchor=\"end\">2</text><text x=\"97.1\" y=\"75.9\" font-size=\"8\" text-anchor=\"end\">3</text><text x=\"97.1\" y=\"54.4\" font-size=\"8\" text-anchor=\"end\">4</text><text x=\"97.1\" y=\"33\" font-size=\"8\" text-anchor=\"end\">5</text><line x1=\"59.3\" y1=\"137.1\" x2=\"230.7\" y2=\"137.1\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"224.4,140.2 230.7,137.1 224.4,134.1\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"102.1\" y1=\"180\" x2=\"102.1\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"105.2,36.3 102.1,30 99.1,36.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><text x=\"230.7\" y=\"149.1\" font-size=\"9\" text-anchor=\"middle\">X</text><text x=\"110.1\" y=\"32\" font-size=\"9\" text-anchor=\"middle\">Y</text><text x=\"96.1\" y=\"148.1\" font-size=\"9\" text-anchor=\"middle\">O</text><polygon points=\"80.7,158.6 80.7,51.4 209.3,51.4 209.3,158.6\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.8\"/><circle cx=\"80.7\" cy=\"158.6\" r=\"2.6\" fill=\"#111\"/><text x=\"72.9\" y=\"170.3\" font-size=\"10\" text-anchor=\"middle\">A</text><circle cx=\"80.7\" cy=\"51.4\" r=\"2.6\" fill=\"#111\"/><text x=\"72.9\" y=\"47.7\" font-size=\"10\" text-anchor=\"middle\">B</text><circle cx=\"209.3\" cy=\"51.4\" r=\"2.6\" fill=\"#111\"/><text x=\"217.1\" y=\"47.7\" font-size=\"10\" text-anchor=\"middle\">C</text><circle cx=\"209.3\" cy=\"158.6\" r=\"2.6\" fill=\"#111\"/><text x=\"217.1\" y=\"170.3\" font-size=\"10\" text-anchor=\"middle\">D</text><polygon points=\"80.7,105 145,51.4 209.3,105 145,158.6\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.8\"/><circle cx=\"80.7\" cy=\"105\" r=\"2.6\" fill=\"#111\"/><text x=\"69.7\" y=\"109\" font-size=\"10\" text-anchor=\"middle\">P</text><circle cx=\"145\" cy=\"51.4\" r=\"2.6\" fill=\"#111\"/><text x=\"145\" y=\"44.4\" font-size=\"10\" text-anchor=\"middle\">Q</text><circle cx=\"209.3\" cy=\"105\" r=\"2.6\" fill=\"#111\"/><text x=\"220.3\" y=\"109\" font-size=\"10\" text-anchor=\"middle\">R</text><circle cx=\"145\" cy=\"158.6\" r=\"2.6\" fill=\"#111\"/><text x=\"145\" y=\"173.6\" font-size=\"10\" text-anchor=\"middle\">S</text><path d=\"M59.3 180L59.3 30M80.7 180L80.7 30M102.1 180L102.1 30M123.6 180L123.6 30M145 180L145 30M166.4 180L166.4 30M187.9 180L187.9 30M209.3 180L209.3 30M230.7 180L230.7 30M59.3 180L230.7 180M59.3 158.6L230.7 158.6M59.3 137.1L230.7 137.1M59.3 115.7L230.7 115.7M59.3 94.3L230.7 94.3M59.3 72.9L230.7 72.9M59.3 51.4L230.7 51.4M59.3 30L230.7 30\" stroke=\"#e2e2e2\" stroke-width=\"0.7\" fill=\"none\"/></svg>"
 },
 "m10c7-x1": {
  "ex": "উদাহৰণ",
  "no": 1,
  "title": "উদাহৰণ 1",
  "q": "মূলবিন্দুৰ পৰা (3, 4) বিন্দুৰ দূৰত্ব হ'ল",
  "blocks": [
   {
    "t": "p",
    "x": "(0, 0) ৰ পৰা (3, 4) লৈ দূৰত্ব = √(3² + 4²) = √25 = 5"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: (c) 5"
   }
  ]
 },
 "m10c7-x2": {
  "ex": "উদাহৰণ",
  "no": 2,
  "title": "উদাহৰণ 2",
  "q": "(–2, 6) আৰু (8, –2) বিন্দু দুটাৰ সংযোগী ৰেখাখণ্ডৰ মধ্যবিন্দু হ'ল",
  "blocks": [
   {
    "t": "p",
    "x": "মধ্যবিন্দু = ({{–2 + 8|2}}, {{6 – 2|2}}) = (3, 2)"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: (b) (3, 2)"
   }
  ]
 },
 "m10c7-x3": {
  "ex": "উদাহৰণ",
  "no": 3,
  "title": "উদাহৰণ 3",
  "q": "(2, –3) আৰু (5, 6) বিন্দু দুটাৰ সংযোগী ৰেখাখণ্ডক x-অক্ষই যি অনুপাতত বিভক্ত কৰে সেয়া হ'ল",
  "blocks": [
   {
    "t": "p",
    "x": "ধৰা হ'ল x-অক্ষই (2, –3) আৰু (5, 6) সংযোগী ৰেখাখণ্ডক k : 1 অনুপাতত বিভক্ত কৰে।\ny = {{6k – 3|k + 1}} = 0\nবা, 6k = 3\nবা, k = {{1|2}}"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: (a) 1 : 2"
   }
  ]
 },
 "m10c7-x4": {
  "ex": "উদাহৰণ",
  "no": 4,
  "title": "উদাহৰণ 4",
  "q": "a > 0 হ'লে (a, 0) আৰু (0, –a) বিন্দু দুটাৰ মাজৰ দূৰত্ব হ'ল",
  "blocks": [
   {
    "t": "p",
    "x": "দূৰত্ব = √[(0 – a)² + (–a – 0)²] = √(a² + a²) = √2 a (a > 0)"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: (b) √2 a"
   }
  ]
 },
 "m10c7-x5": {
  "ex": "উদাহৰণ",
  "no": 5,
  "title": "উদাহৰণ 5",
  "q": "উক্তি (A) আৰু যুক্তি (R) বিবেচনা কৰা।\nউক্তি (A) : (1, 2), (3, 4) আৰু (5, 6) বিন্দু তিনিটা সমৰেখীয়।\nযুক্তি (R) : সমৰেখীয় তিনিটা বিন্দুৰে গঠিত ত্ৰিভুজৰ কালি শূন্য।",
  "blocks": [
   {
    "t": "p",
    "x": "**(A):** (1, 2), (3, 4), (5, 6) ৰ বাবে কালি = {{1|2}}|1(4 – 6) + 3(6 – 2) + 5(2 – 4)| = {{1|2}}|–2 + 12 – 10| = 0\nকালি শূন্য, গতিকে বিন্দু তিনিটা সমৰেখীয়। (A) সত্য।"
   },
   {
    "t": "p",
    "x": "**(R):** তিনিটা সমৰেখীয় বিন্দুৱে ত্ৰিভুজ গঠন নকৰে, গতিকে কালি শূন্য। (R) সত্য।"
   },
   {
    "t": "p",
    "x": "(A) ত কালি শূন্য হোৱা চৰ্তৰ ওপৰতেই সিদ্ধান্ত লোৱা হৈছে, গতিকে (R) য়ে (A) ৰ শুদ্ধ ব্যাখ্যা।"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: (a) (A) আৰু (R) দুয়োটা শুদ্ধ আৰু (R) এ (A) ৰ শুদ্ধ ব্যাখ্যা দিয়ে।"
   }
  ]
 },
 "m10c7-x6": {
  "ex": "উদাহৰণ",
  "no": 6,
  "title": "উদাহৰণ 6",
  "q": "y-অক্ষৰ ওপৰত থকা কোনটো বিন্দু A(6, 5) আৰু B(–4, 3) বিন্দু দুটাৰ পৰা সমদূৰবৰ্তী উলিওৱা।",
  "blocks": [
   {
    "t": "p",
    "x": "y-অক্ষৰ ওপৰৰ বিন্দু (0, y) ধৰোঁ। A(6, 5) আৰু B(–4, 3) ৰ পৰা সমদূৰবৰ্তী হ'লে,\n(0 – 6)² + (y – 5)² = (0 + 4)² + (y – 3)²\nবা, 36 + y² – 10y + 25 = 16 + y² – 6y + 9\nবা, 61 – 10y = 25 – 6y\nবা, 36 = 4y\nবা, y = 9"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: বিন্দুটো (0, 9)"
   }
  ],
  "fig": "<svg viewBox=\"0 0 290 230\" width=\"290\" height=\"230\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><text x=\"67.7\" y=\"195.5\" font-size=\"8\" text-anchor=\"middle\">-4</text><text x=\"98.6\" y=\"195.5\" font-size=\"8\" text-anchor=\"middle\">-2</text><text x=\"160.5\" y=\"195.5\" font-size=\"8\" text-anchor=\"middle\">2</text><text x=\"191.4\" y=\"195.5\" font-size=\"8\" text-anchor=\"middle\">4</text><text x=\"222.3\" y=\"195.5\" font-size=\"8\" text-anchor=\"middle\">6</text><text x=\"124.5\" y=\"156.6\" font-size=\"8\" text-anchor=\"end\">2</text><text x=\"124.5\" y=\"125.7\" font-size=\"8\" text-anchor=\"end\">4</text><text x=\"124.5\" y=\"94.8\" font-size=\"8\" text-anchor=\"end\">6</text><text x=\"124.5\" y=\"63.9\" font-size=\"8\" text-anchor=\"end\">8</text><text x=\"124.5\" y=\"33\" font-size=\"8\" text-anchor=\"end\">10</text><line x1=\"52.3\" y1=\"184.5\" x2=\"237.7\" y2=\"184.5\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"231.4,187.6 237.7,184.5 231.4,181.5\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><line x1=\"129.5\" y1=\"200\" x2=\"129.5\" y2=\"30\" stroke=\"#111\" stroke-width=\"1.1\"/><polyline points=\"132.6,36.3 129.5,30 126.5,36.3\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/><text x=\"237.7\" y=\"196.5\" font-size=\"9\" text-anchor=\"middle\">X</text><text x=\"137.5\" y=\"32\" font-size=\"9\" text-anchor=\"middle\">Y</text><text x=\"123.5\" y=\"195.5\" font-size=\"9\" text-anchor=\"middle\">O</text><line x1=\"129.5\" y1=\"45.5\" x2=\"222.3\" y2=\"107.3\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"129.5\" y1=\"45.5\" x2=\"67.7\" y2=\"138.2\" stroke=\"#111\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><circle cx=\"222.3\" cy=\"107.3\" r=\"2.6\" fill=\"#111\"/><text x=\"245.1\" y=\"124.5\" font-size=\"10\" text-anchor=\"middle\">A(6, 5)</text><circle cx=\"67.7\" cy=\"138.2\" r=\"2.6\" fill=\"#111\"/><text x=\"40.9\" y=\"152\" font-size=\"10\" text-anchor=\"middle\">B(-4, 3)</text><circle cx=\"129.5\" cy=\"45.5\" r=\"2.6\" fill=\"#111\"/><text x=\"125\" y=\"23.5\" font-size=\"10\" text-anchor=\"middle\">P(0, 9)</text><path d=\"M67.7 200L67.7 30M98.6 200L98.6 30M129.5 200L129.5 30M160.5 200L160.5 30M191.4 200L191.4 30M222.3 200L222.3 30M52.3 184.5L237.7 184.5M52.3 153.6L237.7 153.6M52.3 122.7L237.7 122.7M52.3 91.8L237.7 91.8M52.3 60.9L237.7 60.9M52.3 30L237.7 30\" stroke=\"#e2e2e2\" stroke-width=\"0.7\" fill=\"none\"/></svg>"
 }
});
