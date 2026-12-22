// Ready-made Solutions of one chapter (m10c8). solutions.js loads this file on demand, the first time a student opens (or is about to open) a Solution of this chapter.
// Entry format and block types: see the header of /solutions-data.js. The ids listed in /solutions-data.js must match the ids in this file (tests/solutions.test.js checks it).
window.SOLN_DATA = window.SOLN_DATA || {};
Object.assign(window.SOLN_DATA, {
 "m10c8-a1": {
  "ex": "অনুশীলনী 8.1",
  "no": 1,
  "q": "△ABC ত B ত সমকোণ, AB = 24 ছে.মি. আৰু BC = 7 ছে.মি.। উলিওৱা :",
  "blocks": [
   {
    "t": "p",
    "x": "△ABC ত ∠B = 90°, AB = 24, BC = 7\nপাইথাগোৰাছৰ উপপাদ্য অনুসৰি, AC² = AB² + BC² = 24² + 7² = 576 + 49 = 625\nবা, AC = 25 ছে.মি."
   },
   {
    "t": "p",
    "x": "**(i) ∠A ৰ অনুপাত:**\n∠A ৰ বিপৰীত বাহু = BC = 7, সংলগ্ন বাহু = AB = 24\nsin A = {{BC|AC}} = {{7|25}}\ncos A = {{AB|AC}} = {{24|25}}"
   },
   {
    "t": "p",
    "x": "**(ii) ∠C ৰ অনুপাত:**\n∠C ৰ বিপৰীত বাহু = AB = 24, সংলগ্ন বাহু = BC = 7\nsin C = {{AB|AC}} = {{24|25}}\ncos C = {{BC|AC}} = {{7|25}}"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: (i) sin A = {{7|25}}, cos A = {{24|25}} ; (ii) sin C = {{24|25}}, cos C = {{7|25}}"
   }
  ],
  "fig": "<svg viewBox=\"0 0 290 130\" width=\"290\" height=\"130\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><polygon points=\"73,86 217,86 217,44\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><polyline points=\"209,86 209,78 217,78\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"65.2\" y=\"97.8\" font-size=\"12\" text-anchor=\"middle\">A</text><text x=\"224.8\" y=\"97.8\" font-size=\"12\" text-anchor=\"middle\">B</text><text x=\"224.8\" y=\"40.2\" font-size=\"12\" text-anchor=\"middle\">C</text><polyline points=\"99,86 99,85.5 99,85.1 99,84.6 98.9,84.2 98.9,83.7 98.9,83.2 98.8,82.8 98.7,82.3 98.7,81.9 98.6,81.4 98.5,81 98.4,80.5 98.3,80.1 98.2,79.6 98.1,79.2 98,78.7\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"116.6\" y=\"83.3\" font-size=\"11\" text-anchor=\"middle\">A</text><text x=\"225\" y=\"69\" font-size=\"11\" text-anchor=\"start\">BC = 7 cm</text><text x=\"145\" y=\"102\" font-size=\"11\" text-anchor=\"middle\">AB = 24 cm</text><text x=\"137\" y=\"61\" font-size=\"11\" text-anchor=\"end\">AC = 25 cm</text></svg>"
 },
 "m10c8-a2": {
  "ex": "অনুশীলনী 8.1",
  "no": 2,
  "q": "△PQR ত Q ত সমকোণ, PQ = 12 ছে.মি., QR = 5 ছে.মি. আৰু PR = 13 ছে.মি.। tan P – cot R ৰ মান উলিওৱা।",
  "blocks": [
   {
    "t": "p",
    "x": "△PQR ত ∠Q = 90°, PQ = 12, QR = 5, PR = 13 (অতিভুজ)"
   },
   {
    "t": "p",
    "x": "∠P ৰ বাবে বিপৰীত বাহু = QR = 5, সংলগ্ন বাহু = PQ = 12\ntan P = {{QR|PQ}} = {{5|12}}\n∠R ৰ বাবে বিপৰীত বাহু = PQ = 12, সংলগ্ন বাহু = QR = 5\ncot R = {{QR|PQ}} = {{5|12}}"
   },
   {
    "t": "p",
    "x": "tan P – cot R = {{5|12}} – {{5|12}} = 0"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: tan P – cot R = 0"
   }
  ],
  "fig": "<svg viewBox=\"0 0 220 250\" width=\"220\" height=\"250\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><polygon points=\"72.1,34 72.1,216 147.9,216\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><polyline points=\"72.1,207 81.1,207 81.1,216\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"72.1\" y=\"27\" font-size=\"12\" text-anchor=\"middle\">P</text><text x=\"64.3\" y=\"227.8\" font-size=\"12\" text-anchor=\"middle\">Q</text><text x=\"155.7\" y=\"227.8\" font-size=\"12\" text-anchor=\"middle\">R</text><text x=\"64.1\" y=\"129\" font-size=\"11\" text-anchor=\"end\">12 cm</text><text x=\"118\" y=\"123\" font-size=\"11\" text-anchor=\"start\">13 cm</text></svg>"
 },
 "m10c8-a3": {
  "ex": "অনুশীলনী 8.1",
  "no": 3,
  "q": "যদি sin A = 3/4 হয়, তেন্তে cos A আৰু tan A ৰ মান উলিওৱা।",
  "blocks": [
   {
    "t": "p",
    "x": "sin A = {{3|4}} = {{বিপৰীত বাহু|অতিভুজ}}\nধৰা হ'ল বিপৰীত বাহু = 3k আৰু অতিভুজ = 4k\nসংলগ্ন বাহু = √[(4k)² – (3k)²] = √(16k² – 9k²) = √7 k"
   },
   {
    "t": "p",
    "x": "cos A = {{সংলগ্ন বাহু|অতিভুজ}} = {{√7 k|4k}} = {{√7|4}}\ntan A = {{বিপৰীত বাহু|সংলগ্ন বাহু}} = {{3k|√7 k}} = {{3|√7}}"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: cos A = {{√7|4}}, tan A = {{3|√7}}"
   }
  ],
  "fig": "<svg viewBox=\"0 0 250 180\" width=\"250\" height=\"180\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><polygon points=\"84.4,136 165.6,136 165.6,44\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><polyline points=\"157.6,136 157.6,128 165.6,128\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"76.7\" y=\"147.8\" font-size=\"12\" text-anchor=\"middle\">A</text><text x=\"173.3\" y=\"147.8\" font-size=\"12\" text-anchor=\"middle\">B</text><text x=\"173.3\" y=\"40.2\" font-size=\"12\" text-anchor=\"middle\">C</text><polyline points=\"110.4,136 110.4,134.6 110.3,133.2 110.1,131.9 109.8,130.5 109.5,129.2 109.1,127.9 108.7,126.6 108.1,125.3 107.5,124.1 106.9,122.9 106.1,121.7 105.3,120.6 104.5,119.5 103.6,118.4 102.6,117.4 101.6,116.5\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"124.5\" y=\"121.4\" font-size=\"11\" text-anchor=\"middle\">A</text><text x=\"173.6\" y=\"94\" font-size=\"11\" text-anchor=\"start\">3k</text><text x=\"125\" y=\"152\" font-size=\"11\" text-anchor=\"middle\">√7 k</text><text x=\"117\" y=\"86\" font-size=\"11\" text-anchor=\"end\">4k</text></svg>"
 },
 "m10c8-a4": {
  "ex": "অনুশীলনী 8.1",
  "no": 4,
  "q": "15 cot A = 8 দিয়া আছে। sin A আৰু sec A ৰ মান উলিওৱা।",
  "blocks": [
   {
    "t": "p",
    "x": "15 cot A = 8, গতিকে cot A = {{8|15}} = {{সংলগ্ন বাহু|বিপৰীত বাহু}}\nধৰা হ'ল সংলগ্ন বাহু = 8k আৰু বিপৰীত বাহু = 15k\nঅতিভুজ = √[(8k)² + (15k)²] = √(64k² + 225k²) = √289 k² = 17k"
   },
   {
    "t": "p",
    "x": "sin A = {{বিপৰীত বাহু|অতিভুজ}} = {{15k|17k}} = {{15|17}}\nsec A = {{অতিভুজ|সংলগ্ন বাহু}} = {{17k|8k}} = {{17|8}}"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: sin A = {{15|17}}, sec A = {{17|8}}"
   }
  ],
  "fig": "<svg viewBox=\"0 0 200 230\" width=\"200\" height=\"230\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><polygon points=\"62.1,186 137.9,186 137.9,44\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><polyline points=\"129.9,186 129.9,178 137.9,178\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"54.4\" y=\"197.8\" font-size=\"12\" text-anchor=\"middle\">A</text><text x=\"145.6\" y=\"197.8\" font-size=\"12\" text-anchor=\"middle\">B</text><text x=\"145.6\" y=\"40.2\" font-size=\"12\" text-anchor=\"middle\">C</text><polyline points=\"88.1,186 88.1,184.2 87.9,182.5 87.6,180.8 87.2,179.1 86.7,177.4 86,175.7 85.3,174.2 84.4,172.6 83.5,171.1 82.4,169.7 81.3,168.4 80,167.2 78.7,166 77.3,164.9 75.9,163.9 74.4,163.1\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"99.9\" y=\"166.9\" font-size=\"11\" text-anchor=\"middle\">A</text><text x=\"145.9\" y=\"119\" font-size=\"11\" text-anchor=\"start\">15k</text><text x=\"100\" y=\"202\" font-size=\"11\" text-anchor=\"middle\">8k</text><text x=\"92\" y=\"111\" font-size=\"11\" text-anchor=\"end\">17k</text></svg>"
 },
 "m10c8-a5": {
  "ex": "অনুশীলনী 8.1",
  "no": 5,
  "q": "sec θ = 13/12 দিয়া আছে। আন সকলো ত্ৰিকোণমিতিক অনুপাতৰ মান উলিওৱা।",
  "blocks": [
   {
    "t": "p",
    "x": "sec θ = {{13|12}} = {{অতিভুজ|সংলগ্ন বাহু}}\nধৰা হ'ল অতিভুজ = 13k আৰু সংলগ্ন বাহু = 12k\nবিপৰীত বাহু = √[(13k)² – (12k)²] = √(169k² – 144k²) = √25 k² = 5k"
   },
   {
    "t": "p",
    "x": "sin θ = {{5|13}}, cos θ = {{12|13}}, tan θ = {{5|12}}\ncosec θ = {{13|5}}, cot θ = {{12|5}}"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: sin θ = {{5|13}}, cos θ = {{12|13}}, tan θ = {{5|12}}, cot θ = {{12|5}}, cosec θ = {{13|5}}"
   }
  ],
  "fig": "<svg viewBox=\"0 0 270 150\" width=\"270\" height=\"150\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><polygon points=\"60.6,106 209.4,106 209.4,44\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><polyline points=\"201.4,106 201.4,98 209.4,98\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"52.8\" y=\"117.8\" font-size=\"12\" text-anchor=\"middle\">A</text><text x=\"217.2\" y=\"117.8\" font-size=\"12\" text-anchor=\"middle\">B</text><text x=\"217.2\" y=\"40.2\" font-size=\"12\" text-anchor=\"middle\">C</text><polyline points=\"86.6,106 86.6,105.4 86.6,104.7 86.5,104.1 86.5,103.4 86.4,102.8 86.3,102.2 86.2,101.5 86.1,100.9 86,100.3 85.8,99.6 85.6,99 85.5,98.4 85.3,97.8 85.1,97.2 84.8,96.6 84.6,96\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"103.7\" y=\"100.9\" font-size=\"11\" text-anchor=\"middle\">θ</text><text x=\"217.4\" y=\"79\" font-size=\"11\" text-anchor=\"start\">5k</text><text x=\"135\" y=\"122\" font-size=\"11\" text-anchor=\"middle\">12k</text><text x=\"127\" y=\"71\" font-size=\"11\" text-anchor=\"end\">13k</text></svg>"
 },
 "m10c8-a6": {
  "ex": "অনুশীলনী 8.1",
  "no": 6,
  "q": "যদি ∠A আৰু ∠B দুটা সূক্ষ্মকোণ আৰু cos A = cos B হয়, তেন্তে দেখুওৱা যে ∠A = ∠B।",
  "blocks": [
   {
    "t": "p",
    "x": "**দিয়া আছে:** ∠A আৰু ∠B সূক্ষ্মকোণ আৰু cos A = cos B\n**প্ৰমাণ কৰিব লাগে:** ∠A = ∠B"
   },
   {
    "t": "p",
    "x": "**প্ৰমাণ:** দুটা সমকোণী ত্ৰিভুজ লওঁ — △PQR (∠Q = 90°, ∠P = A) আৰু △XYZ (∠Y = 90°, ∠X = B), আৰু দুয়োটাৰে অতিভুজ সমান কৰি লওঁ: PR = XZ = k\ncos A = {{PQ|PR}} = {{PQ|k}} আৰু cos B = {{XY|XZ}} = {{XY|k}}"
   },
   {
    "t": "p",
    "x": "cos A = cos B, গতিকে {{PQ|k}} = {{XY|k}}\nবা, PQ = XY"
   },
   {
    "t": "p",
    "x": "এতিয়া △PQR আৰু △XYZ ত, অতিভুজ PR = XZ আৰু PQ = XY, ∠Q = ∠Y = 90°\nRHS (সমকোণ-অতিভুজ-বাহু) নীতি অনুসৰি △PQR ≅ △XYZ\nগতিকে অনুৰূপ কোণ সমান: ∠P = ∠X, অৰ্থাৎ ∠A = ∠B"
   },
   {
    "t": "ans",
    "x": "গতিকে ∠A = ∠B (প্ৰমাণিত)"
   }
  ]
 },
 "m10c8-a7": {
  "ex": "অনুশীলনী 8.1",
  "no": 7,
  "q": "যদি cot θ = 7/8 হয়, তেন্তে মান উলিওৱা :",
  "parts": [
   {
    "h": "(i) {{(1 + sin θ)(1 – sin θ)|(1 + cos θ)(1 – cos θ)}}",
    "blocks": [
     {
      "t": "p",
      "x": "লব = (1 + sin θ)(1 – sin θ) = 1 – sin² θ = cos² θ\nহৰ = (1 + cos θ)(1 – cos θ) = 1 – cos² θ = sin² θ\nগতিকে ৰাশি = {{cos² θ|sin² θ}} = cot² θ = ({{7|8}})² = {{49|64}}"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: {{49|64}}"
     }
    ]
   },
   {
    "h": "(ii) cot² θ",
    "blocks": [
     {
      "t": "p",
      "x": "cot θ = {{7|8}}\ncot² θ = ({{7|8}})² = {{49|64}}"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: {{49|64}}"
     }
    ]
   }
  ],
  "fig": "<svg viewBox=\"0 0 250 190\" width=\"250\" height=\"190\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><polygon points=\"80.4,146 169.6,146 169.6,44\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><polyline points=\"161.6,146 161.6,138 169.6,138\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"72.6\" y=\"157.8\" font-size=\"12\" text-anchor=\"middle\">A</text><text x=\"177.4\" y=\"157.8\" font-size=\"12\" text-anchor=\"middle\">B</text><text x=\"177.4\" y=\"40.2\" font-size=\"12\" text-anchor=\"middle\">C</text><polyline points=\"106.4,146 106.3,144.6 106.2,143.2 106,141.9 105.8,140.5 105.5,139.2 105.1,137.8 104.6,136.5 104.1,135.3 103.4,134 102.8,132.8 102,131.6 101.2,130.5 100.4,129.4 99.5,128.4 98.5,127.4 97.5,126.4\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"120.4\" y=\"131.3\" font-size=\"11\" text-anchor=\"middle\">θ</text><text x=\"177.6\" y=\"99\" font-size=\"11\" text-anchor=\"start\">8k</text><text x=\"125\" y=\"162\" font-size=\"11\" text-anchor=\"middle\">7k</text><text x=\"117\" y=\"91\" font-size=\"11\" text-anchor=\"end\">√113 k</text></svg>"
 },
 "m10c8-a8": {
  "ex": "অনুশীলনী 8.1",
  "no": 8,
  "q": "যদি 3 cot A = 4 হয়, তেন্তে (1 – tan² A)/(1 + tan² A) = cos² A – sin² A হয়নে নহয় পৰীক্ষা কৰা।",
  "blocks": [
   {
    "t": "p",
    "x": "3 cot A = 4, গতিকে cot A = {{4|3}} আৰু tan A = {{3|4}}\nসংলগ্ন বাহু = 4k, বিপৰীত বাহু = 3k, অতিভুজ = 5k\nগতিকে sin A = {{3|5}}, cos A = {{4|5}}"
   },
   {
    "t": "p",
    "x": "**বাওঁপক্ষ:** {{1 – tan² A|1 + tan² A}} = {{1 – {{9|16}}|1 + {{9|16}}}}"
   },
   {
    "t": "p",
    "x": "বাওঁপক্ষ = {{(16 – 9)/16|(16 + 9)/16}} = {{7|25}}"
   },
   {
    "t": "p",
    "x": "**সোঁপক্ষ:** cos² A – sin² A = {{16|25}} – {{9|25}} = {{7|25}}"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: বাওঁপক্ষ = সোঁপক্ষ = {{7|25}}, গতিকে {{1 – tan² A|1 + tan² A}} = cos² A – sin² A শুদ্ধ।"
   }
  ]
 },
 "m10c8-a9": {
  "ex": "অনুশীলনী 8.1",
  "no": 9,
  "q": "△ABC ত B ত সমকোণ। যদি tan A = 1/√3 হয়, তেন্তে তলৰ মান উলিওৱা :",
  "blocks": [
   {
    "t": "p",
    "x": "△ABC ত ∠B = 90° আৰু tan A = {{1|√3}} = {{BC|AB}}\nধৰা হ'ল BC = k, AB = √3 k\nAC = √(k² + 3k²) = 2k"
   },
   {
    "t": "p",
    "x": "sin A = {{BC|AC}} = {{1|2}}, cos A = {{AB|AC}} = {{√3|2}}\nsin C = {{AB|AC}} = {{√3|2}}, cos C = {{BC|AC}} = {{1|2}}"
   },
   {
    "t": "p",
    "x": "**(i)** sin A cos C + cos A sin C = {{1|2}} × {{1|2}} + {{√3|2}} × {{√3|2}} = {{1|4}} + {{3|4}} = 1\n**(ii)** cos A cos C – sin A sin C = {{√3|2}} × {{1|2}} – {{1|2}} × {{√3|2}} = 0"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: (i) 1 ; (ii) 0"
   }
  ],
  "fig": "<svg viewBox=\"0 0 290 140\" width=\"290\" height=\"140\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><polygon points=\"100,96 190,96 190,44\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><polyline points=\"182,96 182,88 190,88\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"92.2\" y=\"107.8\" font-size=\"12\" text-anchor=\"middle\">A</text><text x=\"197.8\" y=\"107.8\" font-size=\"12\" text-anchor=\"middle\">B</text><text x=\"197.8\" y=\"40.2\" font-size=\"12\" text-anchor=\"middle\">C</text><polyline points=\"126,96 126,95.1 125.9,94.3 125.8,93.5 125.7,92.6 125.6,91.8 125.5,90.9 125.3,90.1 125.1,89.3 124.8,88.5 124.6,87.6 124.3,86.8 124,86.1 123.6,85.3 123.3,84.5 122.9,83.7 122.5,83\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"142.5\" y=\"88.1\" font-size=\"11\" text-anchor=\"middle\">A</text><text x=\"198\" y=\"74\" font-size=\"11\" text-anchor=\"start\">BC = k</text><text x=\"145\" y=\"112\" font-size=\"11\" text-anchor=\"middle\">AB = √3 k</text><text x=\"137\" y=\"66\" font-size=\"11\" text-anchor=\"end\">AC = 2k</text></svg>"
 },
 "m10c8-a10": {
  "ex": "অনুশীলনী 8.1",
  "no": 10,
  "q": "△PQR ত Q ত সমকোণ, PR + QR = 25 ছে.মি. আৰু PQ = 5 ছে.মি.। sin P, cos P আৰু tan P ৰ মান নিৰ্ণয় কৰা।",
  "blocks": [
   {
    "t": "p",
    "x": "△PQR ত ∠Q = 90°, PQ = 5, PR + QR = 25\nধৰা হ'ল QR = x, তেতিয়া PR = 25 – x\nপাইথাগোৰাছৰ উপপাদ্য: PR² = PQ² + QR²\nবা, (25 – x)² = 5² + x²\nবা, 625 – 50x + x² = 25 + x²\nবা, 50x = 600\nবা, x = 12"
   },
   {
    "t": "p",
    "x": "QR = 12, PR = 25 – 12 = 13\nsin P = {{QR|PR}} = {{12|13}}\ncos P = {{PQ|PR}} = {{5|13}}\ntan P = {{QR|PQ}} = {{12|5}}"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: sin P = {{12|13}}, cos P = {{5|13}}, tan P = {{12|5}}"
   }
  ],
  "fig": "<svg viewBox=\"0 0 290 150\" width=\"290\" height=\"150\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><polygon points=\"75.4,46 75.4,104 214.6,104\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><polyline points=\"75.4,96 83.4,96 83.4,104\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"75.4\" y=\"39\" font-size=\"12\" text-anchor=\"middle\">P</text><text x=\"67.6\" y=\"115.8\" font-size=\"12\" text-anchor=\"middle\">Q</text><text x=\"222.4\" y=\"115.8\" font-size=\"12\" text-anchor=\"middle\">R</text><text x=\"67.4\" y=\"79\" font-size=\"11\" text-anchor=\"end\">PQ = 5</text><text x=\"145\" y=\"120\" font-size=\"11\" text-anchor=\"middle\">QR = x</text><text x=\"151\" y=\"69\" font-size=\"11\" text-anchor=\"start\">PR = 25 − x</text></svg>"
 },
 "m10c8-a11": {
  "ex": "অনুশীলনী 8.1",
  "no": 11,
  "q": "তলৰ উক্তিবোৰ শুদ্ধ নে ভুল লিখা আৰু যুক্তি দিয়া :",
  "parts": [
   {
    "h": "(i) tan A ৰ মান সদায় 1 তকৈ কম",
    "blocks": [
     {
      "t": "p",
      "x": "tan A = {{বিপৰীত বাহু|সংলগ্ন বাহু}}। সমকোণী ত্ৰিভুজত বিপৰীত বাহু সংলগ্ন বাহুতকৈ ডাঙৰ হ'ব পাৰে। যেনে, tan 60° = √3 ≈ 1.73 > 1"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: ভুল"
     }
    ]
   },
   {
    "h": "(ii) কোনো A ৰ বাবে sec A = {{12|5}}",
    "blocks": [
     {
      "t": "p",
      "x": "sec A = {{অতিভুজ|সংলগ্ন বাহু}}। অতিভুজ সদায় সংলগ্ন বাহুতকৈ ডাঙৰ, গতিকে sec A ≥ 1। {{12|5}} = 2.4 > 1, গতিকে সম্ভৱ (অতিভুজ 12, সংলগ্ন বাহু 5, বিপৰীত বাহু √119)"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: শুদ্ধ"
     }
    ]
   },
   {
    "h": "(iii) cos A হ'ল A কোণৰ cosecant ৰ সংক্ষিপ্ত ৰূপ",
    "blocks": [
     {
      "t": "p",
      "x": "cos A হৈছে A কোণৰ cosine ৰ সংক্ষিপ্ত ৰূপ। cosecant ৰ সংক্ষিপ্ত ৰূপ হ'ল cosec A"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: ভুল"
     }
    ]
   },
   {
    "h": "(iv) cot A হ'ল cot আৰু A ৰ পূৰণফল",
    "blocks": [
     {
      "t": "p",
      "x": "cot A এটা অবিভাজ্য চিহ্ন, যিয়ে A কোণৰ cotangent বুজায় ({{cos A|sin A}})। \"cot\" অকলে কোনো অৰ্থ নাই, গতিকে ইয়াক A ৰে পূৰণ কৰা নহয়"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: ভুল"
     }
    ]
   },
   {
    "h": "(v) কোনো θ ৰ বাবে sin θ = {{4|3}}",
    "blocks": [
     {
      "t": "p",
      "x": "sin θ = {{বিপৰীত বাহু|অতিভুজ}} আৰু অতিভুজ সদায় ডাঙৰ, গতিকে sin θ ≤ 1। কিন্তু {{4|3}} > 1"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: ভুল"
     }
    ]
   }
  ]
 },
 "m10c8-b1": {
  "ex": "অনুশীলনী 8.2",
  "no": 1,
  "q": "তলৰ মানবোৰ উলিওৱা :",
  "parts": [
   {
    "h": "(i) sin 60° cos 30° + sin 30° cos 60°",
    "blocks": [
     {
      "t": "p",
      "x": "= {{√3|2}} × {{√3|2}} + {{1|2}} × {{1|2}}\n= {{3|4}} + {{1|4}} = 1"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: 1"
     }
    ]
   },
   {
    "h": "(ii) 2 tan² 45° + cos² 30° – sin² 60°",
    "blocks": [
     {
      "t": "p",
      "x": "= 2 × 1² + ({{√3|2}})² – ({{√3|2}})²\n= 2 + {{3|4}} – {{3|4}} = 2"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: 2"
     }
    ]
   },
   {
    "h": "(iii) {{cos 45°|sec 30° + cosec 30°}}",
    "blocks": [
     {
      "t": "p",
      "x": "cos 45° = {{1|√2}}, sec 30° = {{2|√3}}, cosec 30° = 2\nহৰ = {{2|√3}} + 2 = {{2 + 2√3|√3}}\nৰাশি = {{1|√2}} × {{√3|2 + 2√3}} = {{√3|2√2(1 + √3)}}"
     },
     {
      "t": "p",
      "x": "(√3 – 1) ৰে গুণ আৰু হৰণ কৰি,\n= {{√3(√3 – 1)|2√2(1 + √3)(√3 – 1)}} = {{3 – √3|2√2 × 2}} = {{3 – √3|4√2}} = {{3√2 – √6|8}}"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: {{3√2 – √6|8}}"
     }
    ]
   },
   {
    "h": "(iv) {{sin 30° + tan 45° – cosec 60°|sec 30° + cos 60° + cot 45°}}",
    "blocks": [
     {
      "t": "p",
      "x": "লব = {{1|2}} + 1 – {{2|√3}} = {{3|2}} – {{2|√3}}\nহৰ = {{2|√3}} + {{1|2}} + 1 = {{3|2}} + {{2|√3}}"
     },
     {
      "t": "p",
      "x": "লব আৰু হৰ দুয়োটাক 2√3 ৰে গুণ কৰি,\nৰাশি = {{3√3 – 4|3√3 + 4}}\n(3√3 – 4) ৰে গুণ কৰি, = {{(3√3 – 4)²|(3√3)² – 4²}} = {{27 – 24√3 + 16|27 – 16}} = {{43 – 24√3|11}}"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: {{43 – 24√3|11}}"
     }
    ]
   },
   {
    "h": "(v) {{5 cos² 60° + 4 sec² 30° – tan² 45°|sin² 30° + cos² 30°}}",
    "blocks": [
     {
      "t": "p",
      "x": "cos² 60° = {{1|4}}, sec² 30° = {{4|3}}, tan² 45° = 1\nলব = 5 × {{1|4}} + 4 × {{4|3}} – 1 = {{5|4}} + {{16|3}} – 1 = {{15 + 64 – 12|12}} = {{67|12}}\nহৰ = sin² 30° + cos² 30° = 1"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: {{67|12}}"
     }
    ]
   }
  ]
 },
 "m10c8-b2": {
  "ex": "অনুশীলনী 8.2",
  "no": 2,
  "q": "শুদ্ধ উত্তৰটো বাছি উলিওৱা আৰু যুক্তি দিয়া :",
  "parts": [
   {
    "h": "(i) {{2 tan 30°|1 + tan² 30°}} =",
    "blocks": [
     {
      "t": "p",
      "x": "tan 30° = {{1|√3}}\n= {{2 × {{1|√3}}|1 + {{1|3}}}} = {{2/√3|4/3}} = {{2|√3}} × {{3|4}} = {{3|2√3}} = {{√3|2}} = sin 60°"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: (a) sin 60°"
     }
    ]
   },
   {
    "h": "(ii) {{1 – tan² 45°|1 + tan² 45°}} =",
    "blocks": [
     {
      "t": "p",
      "x": "tan 45° = 1\n= {{1 – 1|1 + 1}} = {{0|2}} = 0"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: (d) 0"
     }
    ]
   },
   {
    "h": "(iii) sin 2A = 2 sin A শুদ্ধ হয় যেতিয়া A =",
    "blocks": [
     {
      "t": "p",
      "x": "A = 0° লৈ: sin 0° = 0 আৰু 2 sin 0° = 0, গতিকে সত্য।\nআনবোৰ পৰীক্ষা: A = 30° লৈ sin 60° = {{√3|2}} ≈ 0.87, কিন্তু 2 sin 30° = 1 (সমান নহয়) ; A = 45° লৈ sin 90° = 1, কিন্তু 2 sin 45° = √2 (সমান নহয়) ; A = 60° লৈ sin 120° = {{√3|2}}, কিন্তু 2 sin 60° = √3 (সমান নহয়)"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: (a) 0°"
     }
    ]
   },
   {
    "h": "(iv) {{2 tan 30°|1 – tan² 30°}} =",
    "blocks": [
     {
      "t": "p",
      "x": "= {{2 × {{1|√3}}|1 – {{1|3}}}} = {{2/√3|2/3}} = {{2|√3}} × {{3|2}} = {{3|√3}} = √3 = tan 60°"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: (c) tan 60°"
     }
    ]
   }
  ]
 },
 "m10c8-b3": {
  "ex": "অনুশীলনী 8.2",
  "no": 3,
  "q": "যদি tan (A + B) = √3 আৰু tan (A – B) = 1/√3 ; 0° < A + B ≤ 90° ; A > B হয়, তেন্তে A আৰু B ৰ মান উলিওৱা।",
  "blocks": [
   {
    "t": "p",
    "x": "tan (A + B) = √3 = tan 60°, গতিকে A + B = 60° ... (1)\ntan (A – B) = {{1|√3}} = tan 30°, গতিকে A – B = 30° ... (2)"
   },
   {
    "t": "p",
    "x": "(1) আৰু (2) যোগ কৰি, 2A = 90°\nবা, A = 45°\n(1) ৰ পৰা, B = 60° – 45° = 15°"
   },
   {
    "t": "p",
    "x": "পৰীক্ষা: 0° < A + B = 60° ≤ 90° ✓ আৰু A > B ✓"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: A = 45° আৰু B = 15°"
   }
  ]
 },
 "m10c8-b4": {
  "ex": "অনুশীলনী 8.2",
  "no": 4,
  "q": "তলৰ উক্তিবোৰ শুদ্ধ নে ভুল লিখা আৰু যুক্তি দিয়া :",
  "parts": [
   {
    "h": "(i) sin (A + B) = sin A + sin B",
    "blocks": [
     {
      "t": "p",
      "x": "A = 30°, B = 30° লওঁ।\nsin (A + B) = sin 60° = {{√3|2}}\nsin A + sin B = {{1|2}} + {{1|2}} = 1\n{{√3|2}} ≠ 1"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: ভুল"
     }
    ]
   },
   {
    "h": "(ii) θ বাঢ়িলে sin θ বাঢ়ে",
    "blocks": [
     {
      "t": "p",
      "x": "θ = 0° ৰ পৰা 90° লৈ বাঢ়ি গ'লে sin θ ৰ মান 0 ৰ পৰা 1 লৈ বাঢ়ে (sin 0° = 0, sin 30° = {{1|2}}, sin 45° = {{1|√2}}, sin 60° = {{√3|2}}, sin 90° = 1)"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: শুদ্ধ (0° ৰ পৰা 90° লৈ)"
     }
    ]
   },
   {
    "h": "(iii) θ বাঢ়িলে cos θ বাঢ়ে",
    "blocks": [
     {
      "t": "p",
      "x": "θ = 0° ৰ পৰা 90° লৈ বাঢ়ি গ'লে cos θ ৰ মান 1 ৰ পৰা 0 লৈ কমে (cos 0° = 1, cos 60° = {{1|2}}, cos 90° = 0)"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: ভুল (cos θ কমে)"
     }
    ]
   },
   {
    "h": "(iv) θ ৰ সকলো মানৰ বাবে sin θ = cos θ",
    "blocks": [
     {
      "t": "p",
      "x": "θ = 45° ত sin 45° = cos 45° = {{1|√2}}\nকিন্তু θ = 0° ত sin 0° = 0 আৰু cos 0° = 1, গতিকে সমান নহয়"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: ভুল (কেৱল θ = 45° ত সমান)"
     }
    ]
   },
   {
    "h": "(v) A = 0° ৰ বাবে cot A সংজ্ঞাবদ্ধ নহয়",
    "blocks": [
     {
      "t": "p",
      "x": "cot A = {{cos A|sin A}}\nA = 0° ত sin 0° = 0, আৰু শূন্যৰে হৰণ সংজ্ঞাবদ্ধ নহয়।"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: শুদ্ধ"
     }
    ]
   }
  ]
 },
 "m10c8-c1": {
  "ex": "অনুশীলনী 8.3",
  "no": 1,
  "q": "মান উলিওৱা :",
  "parts": [
   {
    "h": "(i) {{sin 18°|cos 72°}}",
    "blocks": [
     {
      "t": "p",
      "x": "cos 72° = cos (90° – 18°) = sin 18°\nগতিকে {{sin 18°|cos 72°}} = {{sin 18°|sin 18°}} = 1"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: 1"
     }
    ]
   },
   {
    "h": "(ii) {{tan 26°|cot 64°}}",
    "blocks": [
     {
      "t": "p",
      "x": "cot 64° = cot (90° – 26°) = tan 26°\nগতিকে {{tan 26°|cot 64°}} = 1"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: 1"
     }
    ]
   },
   {
    "h": "(iii) cos 48° – sin 42°",
    "blocks": [
     {
      "t": "p",
      "x": "sin 42° = sin (90° – 48°) = cos 48°\nগতিকে cos 48° – sin 42° = cos 48° – cos 48° = 0"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: 0"
     }
    ]
   },
   {
    "h": "(iv) cosec 31° – sec 59°",
    "blocks": [
     {
      "t": "p",
      "x": "sec 59° = sec (90° – 31°) = cosec 31°\nগতিকে cosec 31° – sec 59° = 0"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: 0"
     }
    ]
   }
  ],
  "tail": [
   {
    "t": "note",
    "x": "(পূৰক কোণৰ অনুপাত: sin (90° – θ) = cos θ, cos (90° – θ) = sin θ, tan (90° – θ) = cot θ, cot (90° – θ) = tan θ, sec (90° – θ) = cosec θ, cosec (90° – θ) = sec θ)"
   }
  ]
 },
 "m10c8-c2": {
  "ex": "অনুশীলনী 8.3",
  "no": 2,
  "q": "দেখুওৱা যে :",
  "parts": [
   {
    "h": "(i) tan 48° tan 23° tan 42° tan 67° = 1",
    "blocks": [
     {
      "t": "p",
      "x": "tan 48° = tan (90° – 42°) = cot 42°\ntan 67° = tan (90° – 23°) = cot 23°\nবাওঁপক্ষ = cot 42° tan 23° tan 42° cot 23°\n= (tan 42° cot 42°)(tan 23° cot 23°) = 1 × 1 = 1"
     },
     {
      "t": "ans",
      "x": "বাওঁপক্ষ = সোঁপক্ষ = 1 (প্ৰমাণিত)"
     }
    ]
   },
   {
    "h": "(ii) cos 38° cos 52° – sin 38° sin 52° = 0",
    "blocks": [
     {
      "t": "p",
      "x": "cos 38° = cos (90° – 52°) = sin 52°\nsin 38° = sin (90° – 52°) = cos 52°\nবাওঁপক্ষ = sin 52° cos 52° – cos 52° sin 52° = 0"
     },
     {
      "t": "ans",
      "x": "বাওঁপক্ষ = সোঁপক্ষ = 0 (প্ৰমাণিত)"
     }
    ]
   }
  ]
 },
 "m10c8-c3": {
  "ex": "অনুশীলনী 8.3",
  "no": 3,
  "q": "যদি tan 2A = cot (A – 18°) হয়, য'ত 2A এটা সূক্ষ্মকোণ, তেন্তে A ৰ মান উলিওৱা।",
  "blocks": [
   {
    "t": "p",
    "x": "tan 2A = cot (A – 18°)\ncot (A – 18°) = tan [90° – (A – 18°)] = tan (108° – A)"
   },
   {
    "t": "p",
    "x": "গতিকে tan 2A = tan (108° – A)\nসূক্ষ্মকোণৰ বাবে 2A = 108° – A\nবা, 3A = 108°\nবা, A = 36°"
   },
   {
    "t": "p",
    "x": "পৰীক্ষা: 2A = 72° (সূক্ষ্মকোণ) ; tan 72° = cot 18° = cot (36° – 18°) ✓"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: A = 36°"
   }
  ]
 },
 "m10c8-c4": {
  "ex": "অনুশীলনী 8.3",
  "no": 4,
  "q": "যদি tan A = cot B হয়, তেন্তে প্ৰমাণ কৰা যে A + B = 90°।",
  "blocks": [
   {
    "t": "p",
    "x": "**দিয়া আছে:** tan A = cot B (A, B সূক্ষ্মকোণ)\n**প্ৰমাণ কৰিব লাগে:** A + B = 90°"
   },
   {
    "t": "p",
    "x": "**প্ৰমাণ:** cot B = tan (90° – B)\nগতিকে tan A = tan (90° – B)\nA আৰু 90° – B দুয়োটা সূক্ষ্মকোণ, গতিকে A = 90° – B\nবা, A + B = 90°"
   },
   {
    "t": "ans",
    "x": "গতিকে A + B = 90° (প্ৰমাণিত)"
   }
  ]
 },
 "m10c8-c5": {
  "ex": "অনুশীলনী 8.3",
  "no": 5,
  "q": "যদি sec 4A = cosec (A – 20°) হয়, য'ত 4A এটা সূক্ষ্মকোণ, তেন্তে A ৰ মান উলিওৱা।",
  "blocks": [
   {
    "t": "p",
    "x": "sec 4A = cosec (A – 20°)\ncosec (A – 20°) = sec [90° – (A – 20°)] = sec (110° – A)"
   },
   {
    "t": "p",
    "x": "গতিকে sec 4A = sec (110° – A)\nসূক্ষ্মকোণৰ বাবে 4A = 110° – A\nবা, 5A = 110°\nবা, A = 22°"
   },
   {
    "t": "p",
    "x": "পৰীক্ষা: 4A = 88° (সূক্ষ্মকোণ) ; sec 88° = cosec 2° = cosec (22° – 20°) ✓"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: A = 22°"
   }
  ]
 },
 "m10c8-c6": {
  "ex": "অনুশীলনী 8.3",
  "no": 6,
  "q": "যদি A, B আৰু C ত্ৰিভুজ ABC ৰ অন্তঃকোণ হয়, তেন্তে দেখুওৱা যে sin ((B + C)/2) = cos (A/2)।",
  "blocks": [
   {
    "t": "p",
    "x": "**দিয়া আছে:** A, B, C △ABC ৰ অন্তঃকোণ\n**প্ৰমাণ কৰিব লাগে:** sin ({{B + C|2}}) = cos ({{A|2}})"
   },
   {
    "t": "p",
    "x": "**প্ৰমাণ:** ত্ৰিভুজৰ তিনিটা কোণৰ সমষ্টি 180°, গতিকে A + B + C = 180°\nবা, B + C = 180° – A\nবা, {{B + C|2}} = 90° – {{A|2}}"
   },
   {
    "t": "p",
    "x": "গতিকে sin ({{B + C|2}}) = sin (90° – {{A|2}}) = cos ({{A|2}})"
   },
   {
    "t": "ans",
    "x": "গতিকে sin ({{B + C|2}}) = cos ({{A|2}}) (প্ৰমাণিত)"
   }
  ]
 },
 "m10c8-c7": {
  "ex": "অনুশীলনী 8.3",
  "no": 7,
  "q": "sin 67° + cos 75° ক 0° আৰু 45° ৰ মাজৰ কোণৰ ত্ৰিকোণমিতিক অনুপাতৰ ৰূপত প্ৰকাশ কৰা।",
  "blocks": [
   {
    "t": "p",
    "x": "sin 67° = sin (90° – 23°) = cos 23°\ncos 75° = cos (90° – 15°) = sin 15°"
   },
   {
    "t": "p",
    "x": "গতিকে sin 67° + cos 75° = cos 23° + sin 15°"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: sin 67° + cos 75° = cos 23° + sin 15°"
   }
  ]
 },
 "m10c8-d1": {
  "ex": "অনুশীলনী 8.4",
  "no": 1,
  "q": "sin A, sec A আৰু tan A ক cot A ৰ ৰূপত প্ৰকাশ কৰা।",
  "blocks": [
   {
    "t": "p",
    "x": "(সকলো কোণ সূক্ষ্মকোণ, গতিকে বৰ্গমূল ধনাত্মক লোৱা হৈছে)\nআমি জানো, cosec² A = 1 + cot² A"
   },
   {
    "t": "p",
    "x": "**sin A:** sin A = {{1|cosec A}} = {{1|√(1 + cot² A)}}"
   },
   {
    "t": "p",
    "x": "**tan A:** tan A = {{1|cot A}}"
   },
   {
    "t": "p",
    "x": "**sec A:** sec² A = 1 + tan² A = 1 + {{1|cot² A}} = {{cot² A + 1|cot² A}}\nগতিকে sec A = {{√(cot² A + 1)|cot A}}"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: sin A = {{1|√(1 + cot² A)}}, tan A = {{1|cot A}}, sec A = {{√(1 + cot² A)|cot A}}"
   }
  ]
 },
 "m10c8-d2": {
  "ex": "অনুশীলনী 8.4",
  "no": 2,
  "q": "∠A ৰ আন সকলো ত্ৰিকোণমিতিক অনুপাত sec A ৰ ৰূপত লিখা।",
  "blocks": [
   {
    "t": "p",
    "x": "আমি জানো, tan² A = sec² A – 1 আৰু sin² A + cos² A = 1\n(সকলো কোণ সূক্ষ্মকোণ, গতিকে বৰ্গমূল ধনাত্মক)"
   },
   {
    "t": "p",
    "x": "cos A = {{1|sec A}}\nsin A = √(1 – cos² A) = √(1 – {{1|sec² A}}) = {{√(sec² A – 1)|sec A}}\ntan A = √(sec² A – 1)"
   },
   {
    "t": "p",
    "x": "cosec A = {{1|sin A}} = {{sec A|√(sec² A – 1)}}\ncot A = {{1|tan A}} = {{1|√(sec² A – 1)}}"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: sin A = {{√(sec² A – 1)|sec A}}, cos A = {{1|sec A}}, tan A = √(sec² A – 1), cosec A = {{sec A|√(sec² A – 1)}}, cot A = {{1|√(sec² A – 1)}}"
   }
  ]
 },
 "m10c8-d3": {
  "ex": "অনুশীলনী 8.4",
  "no": 3,
  "q": "শুদ্ধ উত্তৰটো বাছি উলিওৱা আৰু যুক্তি দিয়া :",
  "parts": [
   {
    "h": "(i) 9 sec² A – 9 tan² A =",
    "blocks": [
     {
      "t": "p",
      "x": "= 9(sec² A – tan² A) = 9 × 1 = 9 (কাৰণ sec² A – tan² A = 1)"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: (b) 9"
     }
    ]
   },
   {
    "h": "(ii) (1 + tan θ + sec θ)(1 + cot θ – cosec θ) =",
    "blocks": [
     {
      "t": "p",
      "x": "sin θ আৰু cos θ ৰ ৰূপত,\n= (1 + {{sin θ|cos θ}} + {{1|cos θ}})(1 + {{cos θ|sin θ}} – {{1|sin θ}})\n= {{cos θ + sin θ + 1|cos θ}} × {{sin θ + cos θ – 1|sin θ}}\n= {{(sin θ + cos θ)² – 1|sin θ cos θ}}\n= {{sin² θ + cos² θ + 2 sin θ cos θ – 1|sin θ cos θ}} = {{2 sin θ cos θ|sin θ cos θ}} = 2"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: (c) 2"
     }
    ]
   },
   {
    "h": "(iii) (sec A + tan A)(1 – sin A) =",
    "blocks": [
     {
      "t": "p",
      "x": "= ({{1|cos A}} + {{sin A|cos A}})(1 – sin A) = {{(1 + sin A)(1 – sin A)|cos A}} = {{1 – sin² A|cos A}} = {{cos² A|cos A}} = cos A"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: (d) cos A"
     }
    ]
   },
   {
    "h": "(iv) {{1 + tan² A|1 + cot² A}} =",
    "blocks": [
     {
      "t": "p",
      "x": "= {{sec² A|cosec² A}} = {{1/cos² A|1/sin² A}} = {{sin² A|cos² A}} = tan² A"
     },
     {
      "t": "ans",
      "x": "উত্তৰ: (d) tan² A"
     }
    ]
   }
  ]
 },
 "m10c8-d4": {
  "ex": "অনুশীলনী 8.4",
  "no": 4,
  "q": "তলৰ অভেদবোৰ প্ৰমাণ কৰা, য'ত জড়িত কোণবোৰ সূক্ষ্মকোণ আৰু ৰাশিবোৰ সংজ্ঞাবদ্ধ :",
  "parts": [
   {
    "h": "(i) (cosec θ – cot θ)² = {{1 – cos θ|1 + cos θ}}",
    "blocks": [
     {
      "t": "p",
      "x": "বাওঁপক্ষ = ({{1|sin θ}} – {{cos θ|sin θ}})² = {{(1 – cos θ)²|sin² θ}} = {{(1 – cos θ)²|1 – cos² θ}}\n= {{(1 – cos θ)²|(1 – cos θ)(1 + cos θ)}} = {{1 – cos θ|1 + cos θ}} = সোঁপক্ষ"
     },
     {
      "t": "ans",
      "x": "বাওঁপক্ষ = সোঁপক্ষ (প্ৰমাণিত)"
     }
    ]
   },
   {
    "h": "(ii) {{cos A|1 + sin A}} + {{1 + sin A|cos A}} = 2 sec A",
    "blocks": [
     {
      "t": "p",
      "x": "বাওঁপক্ষ = {{cos² A + (1 + sin A)²|(1 + sin A) cos A}} = {{cos² A + 1 + 2 sin A + sin² A|(1 + sin A) cos A}}\n= {{2 + 2 sin A|(1 + sin A) cos A}} = {{2(1 + sin A)|(1 + sin A) cos A}} = {{2|cos A}} = 2 sec A = সোঁপক্ষ"
     },
     {
      "t": "ans",
      "x": "বাওঁপক্ষ = সোঁপক্ষ (প্ৰমাণিত)"
     }
    ]
   },
   {
    "h": "(iii) {{tan θ|1 – cot θ}} + {{cot θ|1 – tan θ}} = 1 + sec θ cosec θ",
    "blocks": [
     {
      "t": "p",
      "x": "বাওঁপক্ষ = {{sin θ/cos θ|1 – cos θ/sin θ}} + {{cos θ/sin θ|1 – sin θ/cos θ}}\n= {{sin² θ|cos θ (sin θ – cos θ)}} + {{cos² θ|sin θ (cos θ – sin θ)}}\n= {{sin² θ|cos θ (sin θ – cos θ)}} – {{cos² θ|sin θ (sin θ – cos θ)}}\n= {{sin³ θ – cos³ θ|sin θ cos θ (sin θ – cos θ)}}\n= {{(sin θ – cos θ)(sin² θ + sin θ cos θ + cos² θ)|sin θ cos θ (sin θ – cos θ)}}\n= {{1 + sin θ cos θ|sin θ cos θ}} = {{1|sin θ cos θ}} + 1 = sec θ cosec θ + 1 = সোঁপক্ষ"
     },
     {
      "t": "ans",
      "x": "বাওঁপক্ষ = সোঁপক্ষ (প্ৰমাণিত)"
     }
    ]
   },
   {
    "h": "(iv) {{1 + sec A|sec A}} = {{sin² A|1 – cos A}}",
    "blocks": [
     {
      "t": "p",
      "x": "বাওঁপক্ষ = {{1 + 1/cos A|1/cos A}} = {{(cos A + 1)/cos A|1/cos A}} = 1 + cos A\nসোঁপক্ষ = {{sin² A|1 – cos A}} = {{1 – cos² A|1 – cos A}} = {{(1 – cos A)(1 + cos A)|1 – cos A}} = 1 + cos A\nগতিকে বাওঁপক্ষ = সোঁপক্ষ"
     },
     {
      "t": "ans",
      "x": "বাওঁপক্ষ = সোঁপক্ষ (প্ৰমাণিত)"
     }
    ]
   },
   {
    "h": "(v) {{cos A – sin A + 1|cos A + sin A – 1}} = cosec A + cot A",
    "blocks": [
     {
      "t": "p",
      "x": "লব আৰু হৰ দুয়োটাক sin A ৰে হৰণ কৰি,\nবাওঁপক্ষ = {{cot A – 1 + cosec A|cot A + 1 – cosec A}} = {{(cot A + cosec A) – (cosec² A – cot² A)|cot A + 1 – cosec A}} (কাৰণ cosec² A – cot² A = 1)\n= {{(cot A + cosec A) – (cosec A + cot A)(cosec A – cot A)|cot A + 1 – cosec A}}\n= {{(cot A + cosec A)(1 – cosec A + cot A)|cot A + 1 – cosec A}} = cot A + cosec A = সোঁপক্ষ"
     },
     {
      "t": "ans",
      "x": "বাওঁপক্ষ = সোঁপক্ষ (প্ৰমাণিত)"
     }
    ]
   },
   {
    "h": "(vi) √({{1 + sin A|1 – sin A}}) = sec A + tan A",
    "blocks": [
     {
      "t": "p",
      "x": "বাওঁপক্ষ = √({{(1 + sin A)(1 + sin A)|(1 – sin A)(1 + sin A)}}) = √({{(1 + sin A)²|1 – sin² A}}) = √({{(1 + sin A)²|cos² A}})\n= {{1 + sin A|cos A}} = {{1|cos A}} + {{sin A|cos A}} = sec A + tan A = সোঁপক্ষ"
     },
     {
      "t": "ans",
      "x": "বাওঁপক্ষ = সোঁপক্ষ (প্ৰমাণিত)"
     }
    ]
   },
   {
    "h": "(vii) {{sin θ – 2 sin³ θ|2 cos³ θ – cos θ}} = tan θ",
    "blocks": [
     {
      "t": "p",
      "x": "বাওঁপক্ষ = {{sin θ (1 – 2 sin² θ)|cos θ (2 cos² θ – 1)}}\nকিন্তু 1 – 2 sin² θ = (sin² θ + cos² θ) – 2 sin² θ = cos² θ – sin² θ আৰু 2 cos² θ – 1 = 2 cos² θ – (sin² θ + cos² θ) = cos² θ – sin² θ\nগতিকে বাওঁপক্ষ = {{sin θ (cos² θ – sin² θ)|cos θ (cos² θ – sin² θ)}} = {{sin θ|cos θ}} = tan θ = সোঁপক্ষ"
     },
     {
      "t": "ans",
      "x": "বাওঁপক্ষ = সোঁপক্ষ (প্ৰমাণিত)"
     }
    ]
   },
   {
    "h": "(viii) (sin A + cosec A)² + (cos A + sec A)² = 7 + tan² A + cot² A",
    "blocks": [
     {
      "t": "p",
      "x": "বাওঁপক্ষ = (sin² A + 2 sin A cosec A + cosec² A) + (cos² A + 2 cos A sec A + sec² A)\n= (sin² A + cos² A) + 2 + 2 + cosec² A + sec² A (কাৰণ sin A cosec A = 1, cos A sec A = 1)\n= 1 + 4 + (1 + cot² A) + (1 + tan² A)\n= 7 + tan² A + cot² A = সোঁপক্ষ"
     },
     {
      "t": "ans",
      "x": "বাওঁপক্ষ = সোঁপক্ষ (প্ৰমাণিত)"
     }
    ]
   },
   {
    "h": "(ix) (cosec A – sin A)(sec A – cos A) = {{1|tan A + cot A}}",
    "blocks": [
     {
      "t": "p",
      "x": "বাওঁপক্ষ = ({{1|sin A}} – sin A)({{1|cos A}} – cos A) = {{1 – sin² A|sin A}} × {{1 – cos² A|cos A}} = {{cos² A|sin A}} × {{sin² A|cos A}} = sin A cos A\nসোঁপক্ষ = {{1|{{sin A|cos A}} + {{cos A|sin A}}}} = {{1|(sin² A + cos² A)/(sin A cos A)}} = {{1|1/(sin A cos A)}} = sin A cos A\nগতিকে বাওঁপক্ষ = সোঁপক্ষ"
     },
     {
      "t": "ans",
      "x": "বাওঁপক্ষ = সোঁপক্ষ (প্ৰমাণিত)"
     }
    ]
   },
   {
    "h": "(x) {{1 + tan² A|1 + cot² A}} = ({{1 – tan A|1 – cot A}})² = tan² A",
    "blocks": [
     {
      "t": "p",
      "x": "**প্ৰথম অংশ:** {{1 + tan² A|1 + cot² A}} = {{sec² A|cosec² A}} = {{sin² A|cos² A}} = tan² A\n**দ্বিতীয় অংশ:** 1 – cot A = 1 – {{1|tan A}} = {{tan A – 1|tan A}} = –{{1 – tan A|tan A}}\nগতিকে {{1 – tan A|1 – cot A}} = {{1 – tan A|–(1 – tan A)/tan A}} = – tan A\nগতিকে ({{1 – tan A|1 – cot A}})² = tan² A\nদুয়োটা অংশ tan² A ৰ সমান, গতিকে সোঁপক্ষ = বাওঁপক্ষ"
     },
     {
      "t": "ans",
      "x": "বাওঁপক্ষ = সোঁপক্ষ (প্ৰমাণিত)"
     }
    ]
   }
  ]
 },
 "m10c8-x1": {
  "ex": "উদাহৰণ",
  "no": 1,
  "title": "উদাহৰণ 1",
  "q": "θ এটা সূক্ষ্মকোণ আৰু sin θ = 1/2 হ'লে cos θ ৰ মান হ'ল",
  "blocks": [
   {
    "t": "p",
    "x": "sin θ = {{1|2}} হ'লে θ = 30°\ncos 30° = {{√3|2}}\n(বিকল্প: cos θ = √(1 – sin² θ) = √(1 – {{1|4}}) = {{√3|2}})"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: (b) {{√3|2}}"
   }
  ],
  "fig": "<svg viewBox=\"0 0 250 130\" width=\"250\" height=\"130\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><polygon points=\"88.6,86 161.4,86 161.4,44\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><polyline points=\"153.4,86 153.4,78 161.4,78\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"80.8\" y=\"97.8\" font-size=\"12\" text-anchor=\"middle\">A</text><text x=\"169.2\" y=\"97.8\" font-size=\"12\" text-anchor=\"middle\">B</text><text x=\"169.2\" y=\"40.2\" font-size=\"12\" text-anchor=\"middle\">C</text><polyline points=\"114.6,86 114.6,85.1 114.6,84.3 114.5,83.5 114.4,82.6 114.3,81.8 114.1,80.9 113.9,80.1 113.7,79.3 113.5,78.5 113.2,77.6 113,76.8 112.6,76.1 112.3,75.3 111.9,74.5 111.6,73.7 111.1,73\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"131.1\" y=\"78.1\" font-size=\"11\" text-anchor=\"middle\">θ</text><text x=\"169.4\" y=\"69\" font-size=\"11\" text-anchor=\"start\">1</text><text x=\"125\" y=\"102\" font-size=\"11\" text-anchor=\"middle\">√3</text><text x=\"117\" y=\"61\" font-size=\"11\" text-anchor=\"end\">2</text></svg>"
 },
 "m10c8-x2": {
  "ex": "উদাহৰণ",
  "no": 2,
  "title": "উদাহৰণ 2",
  "q": "sin 30° + cos 60° ৰ মান হ'ল",
  "blocks": [
   {
    "t": "p",
    "x": "sin 30° + cos 60° = {{1|2}} + {{1|2}} = 1"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: (c) 1"
   }
  ]
 },
 "m10c8-x3": {
  "ex": "উদাহৰণ",
  "no": 3,
  "title": "উদাহৰণ 3",
  "q": "(1 – cos² θ)(1 + cot² θ) ৰ মান হ'ল",
  "blocks": [
   {
    "t": "p",
    "x": "(1 – cos² θ)(1 + cot² θ) = sin² θ × cosec² θ = sin² θ × {{1|sin² θ}} = 1"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: (b) 1"
   }
  ]
 },
 "m10c8-x4": {
  "ex": "উদাহৰণ",
  "no": 4,
  "title": "উদাহৰণ 4",
  "q": "tan 10° tan 20° tan 70° tan 80° ৰ মান হ'ল",
  "blocks": [
   {
    "t": "p",
    "x": "tan 70° = cot 20° আৰু tan 80° = cot 10°\ntan 10° tan 20° tan 70° tan 80° = tan 10° tan 20° cot 20° cot 10°\n= (tan 10° cot 10°)(tan 20° cot 20°) = 1 × 1 = 1"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: (b) 1"
   }
  ]
 },
 "m10c8-x5": {
  "ex": "উদাহৰণ",
  "no": 5,
  "title": "উদাহৰণ 5",
  "q": "উক্তি (A) আৰু যুক্তি (R) বিবেচনা কৰা।\nউক্তি (A) : sec² 35° – tan² 35° = 1।\nযুক্তি (R) : যিকোনো সূক্ষ্মকোণ θ ৰ বাবে sec² θ = 1 + tan² θ।",
  "blocks": [
   {
    "t": "p",
    "x": "**(R):** sec² θ = 1 + tan² θ সূক্ষ্মকোণ θ ৰ বাবে এটা সত্য অভেদ। (R) সত্য।"
   },
   {
    "t": "p",
    "x": "**(A):** (R) ৰ পৰা sec² θ – tan² θ = 1। θ = 35° লৈ, sec² 35° – tan² 35° = 1। (A) সত্য।"
   },
   {
    "t": "p",
    "x": "(A) ক (R) অভেদৰ প্ৰয়োগ কৰিয়েই পোৱা গ'ল, গতিকে (R) য়ে (A) ৰ শুদ্ধ ব্যাখ্যা।"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: (a) (A) আৰু (R) দুয়োটা শুদ্ধ আৰু (R) এ (A) ৰ শুদ্ধ ব্যাখ্যা দিয়ে।"
   }
  ]
 },
 "m10c8-x6": {
  "ex": "উদাহৰণ",
  "no": 6,
  "title": "উদাহৰণ 6",
  "q": "θ এটা সূক্ষ্মকোণ আৰু tan θ = 3/4 হ'লে sin θ + cos θ ৰ মান উলিওৱা।",
  "blocks": [
   {
    "t": "p",
    "x": "tan θ = {{3|4}} = {{বিপৰীত বাহু|সংলগ্ন বাহু}}\nবিপৰীত বাহু = 3k, সংলগ্ন বাহু = 4k, অতিভুজ = √(9k² + 16k²) = 5k\nsin θ = {{3|5}}, cos θ = {{4|5}}"
   },
   {
    "t": "p",
    "x": "sin θ + cos θ = {{3|5}} + {{4|5}} = {{7|5}}"
   },
   {
    "t": "ans",
    "x": "উত্তৰ: sin θ + cos θ = {{7|5}}"
   }
  ],
  "fig": "<svg viewBox=\"0 0 240 170\" width=\"240\" height=\"170\" font-family=\"Arial, Helvetica, sans-serif\" fill=\"#111\"><rect width=\"100%\" height=\"100%\" fill=\"#fff\"/><polygon points=\"65.3,126 174.7,126 174.7,44\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.6\"/><polyline points=\"166.7,126 166.7,118 174.7,118\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"57.6\" y=\"137.8\" font-size=\"12\" text-anchor=\"middle\">A</text><text x=\"182.4\" y=\"137.8\" font-size=\"12\" text-anchor=\"middle\">B</text><text x=\"182.4\" y=\"40.2\" font-size=\"12\" text-anchor=\"middle\">C</text><polyline points=\"91.3,126 91.3,125 91.2,123.9 91.1,122.9 91,121.8 90.8,120.8 90.6,119.8 90.3,118.8 90,117.8 89.6,116.8 89.3,115.8 88.8,114.9 88.4,113.9 87.9,113 87.3,112.1 86.7,111.2 86.1,110.4\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.1\"/><text x=\"107.1\" y=\"115.6\" font-size=\"11\" text-anchor=\"middle\">θ</text><text x=\"182.7\" y=\"89\" font-size=\"11\" text-anchor=\"start\">3k</text><text x=\"120\" y=\"142\" font-size=\"11\" text-anchor=\"middle\">4k</text><text x=\"112\" y=\"81\" font-size=\"11\" text-anchor=\"end\">5k</text></svg>"
 }
});
