// Class 11 Mathematics (NCERT, English medium) - Chapter 14: Probability.
// Ready-made answers for the "Solution" button and the public chapter page.
window.SOLN_DATA = window.SOLN_DATA || {};
Object.assign(window.SOLN_DATA, {
 "m11c14-1-1": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Exercise 14.1",
  "no": "1",
  "q": "A die is rolled. Let E be the event \"die shows 4\" and F be the event \"die shows even number\". Are E and F mutually exclusive?",
  "blocks": [
   {
    "t": "p",
    "x": "E = {4}, F = {2, 4, 6}"
   },
   {
    "t": "p",
    "x": "E ∩ F = {4} ≠ φ"
   },
   {
    "t": "fig",
    "pub": true,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"58\" y=\"6\" width=\"51\" height=\"26\" fill=\"#e2d3ee\"/><rect x=\"160\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"262\" y=\"6\" width=\"51\" height=\"26\" fill=\"#e2d3ee\"/><path d=\"M7 6h306M7 32h306M7 6v26M58 6v26M109 6v26M160 6v26M211 6v26M262 6v26M313 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"32.5\" y=\"23\">1</text><text x=\"83.5\" y=\"23\">2</text><text x=\"134.5\" y=\"23\">3</text><text x=\"185.5\" y=\"23\">4</text><text x=\"236.5\" y=\"23\">5</text><text x=\"287.5\" y=\"23\">6</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">green: in E and F; purple: only F</text></svg>"
   },
   {
    "t": "ans",
    "x": "No, E and F are not mutually exclusive."
   }
  ]
 },
 "m11c14-1-2": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Exercise 14.1",
  "no": "2",
  "q": "A die is thrown. Describe the events: (i) A: a number less than 7 (ii) B: a number greater than 7 (iii) C: a multiple of 3 (iv) D: a number less than 4 (v) E: an even number greater than 4 (vi) F: a number not less than 3. Also find A ∪ B, A ∩ B, B ∪ C, E ∩ F, D ∩ E, A – C, D – E, E ∩ F′, F′.",
  "parts": [
   {
    "h": "(i)",
    "blocks": [
     {
      "t": "p",
      "x": "Every face is less than 7."
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"7\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"58\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"109\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"160\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"211\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"262\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M7 6h306M7 32h306M7 6v26M58 6v26M109 6v26M160 6v26M211 6v26M262 6v26M313 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"32.5\" y=\"23\">1</text><text x=\"83.5\" y=\"23\">2</text><text x=\"134.5\" y=\"23\">3</text><text x=\"185.5\" y=\"23\">4</text><text x=\"236.5\" y=\"23\">5</text><text x=\"287.5\" y=\"23\">6</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">event A</text></svg>"
     },
     {
      "t": "ans",
      "x": "A = {1, 2, 3, 4, 5, 6}"
     }
    ]
   },
   {
    "h": "(ii)",
    "blocks": [
     {
      "t": "p",
      "x": "No face is greater than 7."
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><path d=\"M7 6h306M7 32h306M7 6v26M58 6v26M109 6v26M160 6v26M211 6v26M262 6v26M313 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"32.5\" y=\"23\">1</text><text x=\"83.5\" y=\"23\">2</text><text x=\"134.5\" y=\"23\">3</text><text x=\"185.5\" y=\"23\">4</text><text x=\"236.5\" y=\"23\">5</text><text x=\"287.5\" y=\"23\">6</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">event B is empty</text></svg>"
     },
     {
      "t": "ans",
      "x": "B = φ"
     }
    ]
   },
   {
    "h": "(iii)",
    "blocks": [
     {
      "t": "p",
      "x": "Multiples of 3 on a die: 3 and 6."
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"109\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"262\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M7 6h306M7 32h306M7 6v26M58 6v26M109 6v26M160 6v26M211 6v26M262 6v26M313 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"32.5\" y=\"23\">1</text><text x=\"83.5\" y=\"23\">2</text><text x=\"134.5\" y=\"23\">3</text><text x=\"185.5\" y=\"23\">4</text><text x=\"236.5\" y=\"23\">5</text><text x=\"287.5\" y=\"23\">6</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">event C</text></svg>"
     },
     {
      "t": "ans",
      "x": "C = {3, 6}"
     }
    ]
   },
   {
    "h": "(iv)",
    "blocks": [
     {
      "t": "p",
      "x": "Numbers below 4."
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"7\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"58\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"109\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M7 6h306M7 32h306M7 6v26M58 6v26M109 6v26M160 6v26M211 6v26M262 6v26M313 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"32.5\" y=\"23\">1</text><text x=\"83.5\" y=\"23\">2</text><text x=\"134.5\" y=\"23\">3</text><text x=\"185.5\" y=\"23\">4</text><text x=\"236.5\" y=\"23\">5</text><text x=\"287.5\" y=\"23\">6</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">event D</text></svg>"
     },
     {
      "t": "ans",
      "x": "D = {1, 2, 3}"
     }
    ]
   },
   {
    "h": "(v)",
    "blocks": [
     {
      "t": "p",
      "x": "Even and greater than 4."
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"262\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M7 6h306M7 32h306M7 6v26M58 6v26M109 6v26M160 6v26M211 6v26M262 6v26M313 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"32.5\" y=\"23\">1</text><text x=\"83.5\" y=\"23\">2</text><text x=\"134.5\" y=\"23\">3</text><text x=\"185.5\" y=\"23\">4</text><text x=\"236.5\" y=\"23\">5</text><text x=\"287.5\" y=\"23\">6</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">event E</text></svg>"
     },
     {
      "t": "ans",
      "x": "E = {6}"
     }
    ]
   },
   {
    "h": "(vi)",
    "blocks": [
     {
      "t": "p",
      "x": "Numbers 3 or more."
     },
     {
      "t": "p",
      "x": "A ∪ B = {1, 2, 3, 4, 5, 6}, A ∩ B = φ"
     },
     {
      "t": "p",
      "x": "B ∪ C = {3, 6}, E ∩ F = {6}, D ∩ E = φ"
     },
     {
      "t": "p",
      "x": "A – C = {1, 2, 4, 5}, D – E = {1, 2, 3}"
     },
     {
      "t": "p",
      "x": "F′ = {1, 2}, E ∩ F′ = φ"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"109\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"160\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"211\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"262\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M7 6h306M7 32h306M7 6v26M58 6v26M109 6v26M160 6v26M211 6v26M262 6v26M313 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"32.5\" y=\"23\">1</text><text x=\"83.5\" y=\"23\">2</text><text x=\"134.5\" y=\"23\">3</text><text x=\"185.5\" y=\"23\">4</text><text x=\"236.5\" y=\"23\">5</text><text x=\"287.5\" y=\"23\">6</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">shaded: F; unshaded: F′</text></svg>"
     },
     {
      "t": "ans",
      "x": "F = {3, 4, 5, 6}"
     }
    ]
   }
  ]
 },
 "m11c14-1-3": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Exercise 14.1",
  "no": "3",
  "q": "A pair of dice is rolled. A: the sum is greater than 8; B: 2 occurs on either die; C: the sum is at least 7 and a multiple of 3. Which pairs of these events are mutually exclusive?",
  "blocks": [
   {
    "t": "p",
    "x": "A = {(3,6), (4,5), (4,6), (5,4), (5,5), (5,6), (6,3), (6,4), (6,5), (6,6)}"
   },
   {
    "t": "p",
    "x": "B = {(1,2), (2,1), (2,2), (2,3), (2,4), (2,5), (2,6), (3,2), (4,2), (5,2), (6,2)}"
   },
   {
    "t": "p",
    "x": "C = {(3,6), (4,5), (5,4), (6,3), (6,6)}"
   },
   {
    "t": "p",
    "x": "A ∩ B = φ and B ∩ C = φ, but A ∩ C ≠ φ"
   },
   {
    "t": "fig",
    "pub": true,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"222\" viewBox=\"0 0 320 222\" role=\"img\" aria-label=\"Sample space of two dice with the required outcomes shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"222\" fill=\"#fff\"/><text x=\"174\" y=\"13\">second die →</text><text x=\"8\" y=\"112\" text-anchor=\"start\">first</text><text x=\"8\" y=\"125\" text-anchor=\"start\">die ↓</text><text x=\"84\" y=\"32\">1</text><text x=\"56\" y=\"56\">1</text><text x=\"120\" y=\"32\">2</text><text x=\"56\" y=\"80\">2</text><text x=\"156\" y=\"32\">3</text><text x=\"56\" y=\"104\">3</text><text x=\"192\" y=\"32\">4</text><text x=\"56\" y=\"128\">4</text><text x=\"228\" y=\"32\">5</text><text x=\"56\" y=\"152\">5</text><text x=\"264\" y=\"32\">6</text><text x=\"56\" y=\"176\">6</text><rect x=\"102\" y=\"40\" width=\"36\" height=\"24\" fill=\"#e2d3ee\"/><rect x=\"66\" y=\"64\" width=\"36\" height=\"24\" fill=\"#e2d3ee\"/><rect x=\"102\" y=\"64\" width=\"36\" height=\"24\" fill=\"#e2d3ee\"/><rect x=\"138\" y=\"64\" width=\"36\" height=\"24\" fill=\"#e2d3ee\"/><rect x=\"174\" y=\"64\" width=\"36\" height=\"24\" fill=\"#e2d3ee\"/><rect x=\"210\" y=\"64\" width=\"36\" height=\"24\" fill=\"#e2d3ee\"/><rect x=\"246\" y=\"64\" width=\"36\" height=\"24\" fill=\"#e2d3ee\"/><rect x=\"102\" y=\"88\" width=\"36\" height=\"24\" fill=\"#e2d3ee\"/><rect x=\"246\" y=\"88\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"102\" y=\"112\" width=\"36\" height=\"24\" fill=\"#e2d3ee\"/><rect x=\"210\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"246\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"102\" y=\"136\" width=\"36\" height=\"24\" fill=\"#e2d3ee\"/><rect x=\"174\" y=\"136\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"210\" y=\"136\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"246\" y=\"136\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"102\" y=\"160\" width=\"36\" height=\"24\" fill=\"#e2d3ee\"/><rect x=\"138\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"174\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"210\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"246\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><path d=\"M66 40h216M66 64h216M66 88h216M66 112h216M66 136h216M66 160h216M66 184h216M66 40v144M102 40v144M138 40v144M174 40v144M210 40v144M246 40v144M282 40v144\" fill=\"none\" stroke=\"#888\"/><text x=\"84\" y=\"56\">1,1</text><text x=\"120\" y=\"56\">1,2</text><text x=\"156\" y=\"56\">1,3</text><text x=\"192\" y=\"56\">1,4</text><text x=\"228\" y=\"56\">1,5</text><text x=\"264\" y=\"56\">1,6</text><text x=\"84\" y=\"80\">2,1</text><text x=\"120\" y=\"80\">2,2</text><text x=\"156\" y=\"80\">2,3</text><text x=\"192\" y=\"80\">2,4</text><text x=\"228\" y=\"80\">2,5</text><text x=\"264\" y=\"80\">2,6</text><text x=\"84\" y=\"104\">3,1</text><text x=\"120\" y=\"104\">3,2</text><text x=\"156\" y=\"104\">3,3</text><text x=\"192\" y=\"104\">3,4</text><text x=\"228\" y=\"104\">3,5</text><text x=\"264\" y=\"104\">3,6</text><text x=\"84\" y=\"128\">4,1</text><text x=\"120\" y=\"128\">4,2</text><text x=\"156\" y=\"128\">4,3</text><text x=\"192\" y=\"128\">4,4</text><text x=\"228\" y=\"128\">4,5</text><text x=\"264\" y=\"128\">4,6</text><text x=\"84\" y=\"152\">5,1</text><text x=\"120\" y=\"152\">5,2</text><text x=\"156\" y=\"152\">5,3</text><text x=\"192\" y=\"152\">5,4</text><text x=\"228\" y=\"152\">5,5</text><text x=\"264\" y=\"152\">5,6</text><text x=\"84\" y=\"176\">6,1</text><text x=\"120\" y=\"176\">6,2</text><text x=\"156\" y=\"176\">6,3</text><text x=\"192\" y=\"176\">6,4</text><text x=\"228\" y=\"176\">6,5</text><text x=\"264\" y=\"176\">6,6</text><text x=\"160\" y=\"199\" font-size=\"10.5\" fill=\"#14774a\">green: A (C lies inside A)</text><text x=\"160\" y=\"213\" font-size=\"10.5\" fill=\"#14774a\">purple: B</text></svg>"
   },
   {
    "t": "ans",
    "x": "A and B; B and C are mutually exclusive."
   }
  ]
 },
 "m11c14-1-4": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Exercise 14.1",
  "no": "4",
  "q": "Three coins are tossed once. A: three heads show; B: two heads and one tail show; C: three tails show; D: a head shows on the first coin. Which events are (i) mutually exclusive (ii) simple (iii) compound?",
  "blocks": [
   {
    "t": "p",
    "x": "A = {HHH}, B = {HHT, HTH, THH}"
   },
   {
    "t": "p",
    "x": "C = {TTT}, D = {HHH, HHT, HTH, HTT}"
   },
   {
    "t": "p",
    "x": "Exclusive pairs have no common outcome."
   },
   {
    "t": "p",
    "x": "A simple event has one outcome; a compound event has more."
   },
   {
    "t": "fig",
    "pub": true,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"82\" viewBox=\"0 0 320 82\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"82\" fill=\"#fff\"/><rect x=\"32\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"96\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"160\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"224\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M32 6h256M32 32h256M32 58h256M32 6v52M96 6v52M160 6v52M224 6v52M288 6v52\" fill=\"none\" stroke=\"#888\"/><text x=\"64\" y=\"23\">HHH</text><text x=\"128\" y=\"23\">HHT</text><text x=\"192\" y=\"23\">HTH</text><text x=\"256\" y=\"23\">HTT</text><text x=\"64\" y=\"49\">THH</text><text x=\"128\" y=\"49\">THT</text><text x=\"192\" y=\"49\">TTH</text><text x=\"256\" y=\"49\">TTT</text><text x=\"160\" y=\"73\" font-size=\"10.5\" fill=\"#14774a\">shaded: event D</text></svg>"
   },
   {
    "t": "ans",
    "x": "(i) A and B; A and C; B and C; C and D (ii) A and C (iii) B and D"
   }
  ]
 },
 "m11c14-1-5": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Exercise 14.1",
  "no": "5",
  "q": "Three coins are tossed. Describe: (i) two events which are mutually exclusive (ii) three events which are mutually exclusive and exhaustive (iii) two events which are not mutually exclusive (iv) two events which are mutually exclusive but not exhaustive (v) three events which are mutually exclusive but not exhaustive.",
  "parts": [
   {
    "h": "(i)",
    "blocks": [
     {
      "t": "p",
      "x": "A: at least two heads"
     },
     {
      "t": "p",
      "x": "B: at least two tails"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"82\" viewBox=\"0 0 320 82\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"82\" fill=\"#fff\"/><rect x=\"32\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"96\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"160\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"224\" y=\"6\" width=\"64\" height=\"26\" fill=\"#e2d3ee\"/><rect x=\"32\" y=\"32\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"96\" y=\"32\" width=\"64\" height=\"26\" fill=\"#e2d3ee\"/><rect x=\"160\" y=\"32\" width=\"64\" height=\"26\" fill=\"#e2d3ee\"/><rect x=\"224\" y=\"32\" width=\"64\" height=\"26\" fill=\"#e2d3ee\"/><path d=\"M32 6h256M32 32h256M32 58h256M32 6v52M96 6v52M160 6v52M224 6v52M288 6v52\" fill=\"none\" stroke=\"#888\"/><text x=\"64\" y=\"23\">HHH</text><text x=\"128\" y=\"23\">HHT</text><text x=\"192\" y=\"23\">HTH</text><text x=\"256\" y=\"23\">HTT</text><text x=\"64\" y=\"49\">THH</text><text x=\"128\" y=\"49\">THT</text><text x=\"192\" y=\"49\">TTH</text><text x=\"256\" y=\"49\">TTT</text><text x=\"160\" y=\"73\" font-size=\"10.5\" fill=\"#14774a\">green: A; purple: B</text></svg>"
     },
     {
      "t": "ans",
      "x": "A and B (one possible answer)"
     }
    ]
   },
   {
    "h": "(ii)",
    "blocks": [
     {
      "t": "p",
      "x": "A: no head (white)"
     },
     {
      "t": "p",
      "x": "B: exactly one head (purple)"
     },
     {
      "t": "p",
      "x": "C: at least two heads (green)"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"82\" viewBox=\"0 0 320 82\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"82\" fill=\"#fff\"/><rect x=\"32\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"96\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"160\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"224\" y=\"6\" width=\"64\" height=\"26\" fill=\"#e2d3ee\"/><rect x=\"32\" y=\"32\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"96\" y=\"32\" width=\"64\" height=\"26\" fill=\"#e2d3ee\"/><rect x=\"160\" y=\"32\" width=\"64\" height=\"26\" fill=\"#e2d3ee\"/><path d=\"M32 6h256M32 32h256M32 58h256M32 6v52M96 6v52M160 6v52M224 6v52M288 6v52\" fill=\"none\" stroke=\"#888\"/><text x=\"64\" y=\"23\">HHH</text><text x=\"128\" y=\"23\">HHT</text><text x=\"192\" y=\"23\">HTH</text><text x=\"256\" y=\"23\">HTT</text><text x=\"64\" y=\"49\">THH</text><text x=\"128\" y=\"49\">THT</text><text x=\"192\" y=\"49\">TTH</text><text x=\"256\" y=\"49\">TTT</text><text x=\"160\" y=\"73\" font-size=\"10.5\" fill=\"#14774a\">green: C; purple: B; white: A</text></svg>"
     },
     {
      "t": "ans",
      "x": "A, B and C (one possible answer)"
     }
    ]
   },
   {
    "h": "(iii)",
    "blocks": [
     {
      "t": "p",
      "x": "A: at most two tails"
     },
     {
      "t": "p",
      "x": "B: exactly two tails"
     },
     {
      "t": "p",
      "x": "B lies inside A, so A ∩ B ≠ φ."
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"82\" viewBox=\"0 0 320 82\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"82\" fill=\"#fff\"/><rect x=\"32\" y=\"6\" width=\"64\" height=\"26\" fill=\"#e2d3ee\"/><rect x=\"96\" y=\"6\" width=\"64\" height=\"26\" fill=\"#e2d3ee\"/><rect x=\"160\" y=\"6\" width=\"64\" height=\"26\" fill=\"#e2d3ee\"/><rect x=\"224\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"32\" y=\"32\" width=\"64\" height=\"26\" fill=\"#e2d3ee\"/><rect x=\"96\" y=\"32\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"160\" y=\"32\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M32 6h256M32 32h256M32 58h256M32 6v52M96 6v52M160 6v52M224 6v52M288 6v52\" fill=\"none\" stroke=\"#888\"/><text x=\"64\" y=\"23\">HHH</text><text x=\"128\" y=\"23\">HHT</text><text x=\"192\" y=\"23\">HTH</text><text x=\"256\" y=\"23\">HTT</text><text x=\"64\" y=\"49\">THH</text><text x=\"128\" y=\"49\">THT</text><text x=\"192\" y=\"49\">TTH</text><text x=\"256\" y=\"49\">TTT</text><text x=\"160\" y=\"73\" font-size=\"10.5\" fill=\"#14774a\">green: in A and B; purple: only A</text></svg>"
     },
     {
      "t": "ans",
      "x": "A and B (one possible answer)"
     }
    ]
   },
   {
    "h": "(iv)",
    "blocks": [
     {
      "t": "p",
      "x": "A: exactly one head"
     },
     {
      "t": "p",
      "x": "B: exactly two heads"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"82\" viewBox=\"0 0 320 82\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"82\" fill=\"#fff\"/><rect x=\"96\" y=\"6\" width=\"64\" height=\"26\" fill=\"#e2d3ee\"/><rect x=\"160\" y=\"6\" width=\"64\" height=\"26\" fill=\"#e2d3ee\"/><rect x=\"224\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"32\" y=\"32\" width=\"64\" height=\"26\" fill=\"#e2d3ee\"/><rect x=\"96\" y=\"32\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"160\" y=\"32\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M32 6h256M32 32h256M32 58h256M32 6v52M96 6v52M160 6v52M224 6v52M288 6v52\" fill=\"none\" stroke=\"#888\"/><text x=\"64\" y=\"23\">HHH</text><text x=\"128\" y=\"23\">HHT</text><text x=\"192\" y=\"23\">HTH</text><text x=\"256\" y=\"23\">HTT</text><text x=\"64\" y=\"49\">THH</text><text x=\"128\" y=\"49\">THT</text><text x=\"192\" y=\"49\">TTH</text><text x=\"256\" y=\"49\">TTT</text><text x=\"160\" y=\"73\" font-size=\"10.5\" fill=\"#14774a\">green: A; purple: B</text></svg>"
     },
     {
      "t": "ans",
      "x": "A and B (one possible answer)"
     }
    ]
   },
   {
    "h": "(v)",
    "blocks": [
     {
      "t": "p",
      "x": "A: exactly one tail"
     },
     {
      "t": "p",
      "x": "B: exactly two tails"
     },
     {
      "t": "p",
      "x": "C: exactly three tails"
     },
     {
      "t": "p",
      "x": "HHH is in none of them."
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"82\" viewBox=\"0 0 320 82\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"82\" fill=\"#fff\"/><rect x=\"96\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"160\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"224\" y=\"6\" width=\"64\" height=\"26\" fill=\"#e2d3ee\"/><rect x=\"32\" y=\"32\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"96\" y=\"32\" width=\"64\" height=\"26\" fill=\"#e2d3ee\"/><rect x=\"160\" y=\"32\" width=\"64\" height=\"26\" fill=\"#e2d3ee\"/><rect x=\"224\" y=\"32\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M32 6h256M32 32h256M32 58h256M32 6v52M96 6v52M160 6v52M224 6v52M288 6v52\" fill=\"none\" stroke=\"#888\"/><text x=\"64\" y=\"23\">HHH</text><text x=\"128\" y=\"23\">HHT</text><text x=\"192\" y=\"23\">HTH</text><text x=\"256\" y=\"23\">HTT</text><text x=\"64\" y=\"49\">THH</text><text x=\"128\" y=\"49\">THT</text><text x=\"192\" y=\"49\">TTH</text><text x=\"256\" y=\"49\">TTT</text><text x=\"160\" y=\"73\" font-size=\"10.5\" fill=\"#14774a\">green: A and C; purple: B; white: none</text></svg>"
     },
     {
      "t": "ans",
      "x": "A, B and C (one possible answer)"
     }
    ]
   }
  ]
 },
 "m11c14-1-6": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Exercise 14.1",
  "no": "6",
  "q": "Two dice are thrown. A: an even number on the first die; B: an odd number on the first die; C: the sum of the numbers is at most 5. Describe the events (i) A′ (ii) not B (iii) A or B (iv) A and B (v) A but not C (vi) B or C (vii) B and C (viii) A ∩ B′ ∩ C′.",
  "parts": [
   {
    "h": "(i)",
    "blocks": [
     {
      "t": "p",
      "x": "A′ = B = {(1,1), (1,2), (1,3), (1,4), (1,5), (1,6), (3,1), (3,2), (3,3), (3,4), (3,5), (3,6), (5,1), (5,2), (5,3), (5,4), (5,5), (5,6)}"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"208\" viewBox=\"0 0 320 208\" role=\"img\" aria-label=\"Sample space of two dice with the required outcomes shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"208\" fill=\"#fff\"/><text x=\"174\" y=\"13\">second die →</text><text x=\"8\" y=\"112\" text-anchor=\"start\">first</text><text x=\"8\" y=\"125\" text-anchor=\"start\">die ↓</text><text x=\"84\" y=\"32\">1</text><text x=\"56\" y=\"56\">1</text><text x=\"120\" y=\"32\">2</text><text x=\"56\" y=\"80\">2</text><text x=\"156\" y=\"32\">3</text><text x=\"56\" y=\"104\">3</text><text x=\"192\" y=\"32\">4</text><text x=\"56\" y=\"128\">4</text><text x=\"228\" y=\"32\">5</text><text x=\"56\" y=\"152\">5</text><text x=\"264\" y=\"32\">6</text><text x=\"56\" y=\"176\">6</text><rect x=\"66\" y=\"40\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"102\" y=\"40\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"40\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"174\" y=\"40\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"210\" y=\"40\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"246\" y=\"40\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"66\" y=\"88\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"102\" y=\"88\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"88\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"174\" y=\"88\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"210\" y=\"88\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"246\" y=\"88\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"66\" y=\"136\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"102\" y=\"136\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"136\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"174\" y=\"136\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"210\" y=\"136\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"246\" y=\"136\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><path d=\"M66 40h216M66 64h216M66 88h216M66 112h216M66 136h216M66 160h216M66 184h216M66 40v144M102 40v144M138 40v144M174 40v144M210 40v144M246 40v144M282 40v144\" fill=\"none\" stroke=\"#888\"/><text x=\"84\" y=\"56\">1,1</text><text x=\"120\" y=\"56\">1,2</text><text x=\"156\" y=\"56\">1,3</text><text x=\"192\" y=\"56\">1,4</text><text x=\"228\" y=\"56\">1,5</text><text x=\"264\" y=\"56\">1,6</text><text x=\"84\" y=\"80\">2,1</text><text x=\"120\" y=\"80\">2,2</text><text x=\"156\" y=\"80\">2,3</text><text x=\"192\" y=\"80\">2,4</text><text x=\"228\" y=\"80\">2,5</text><text x=\"264\" y=\"80\">2,6</text><text x=\"84\" y=\"104\">3,1</text><text x=\"120\" y=\"104\">3,2</text><text x=\"156\" y=\"104\">3,3</text><text x=\"192\" y=\"104\">3,4</text><text x=\"228\" y=\"104\">3,5</text><text x=\"264\" y=\"104\">3,6</text><text x=\"84\" y=\"128\">4,1</text><text x=\"120\" y=\"128\">4,2</text><text x=\"156\" y=\"128\">4,3</text><text x=\"192\" y=\"128\">4,4</text><text x=\"228\" y=\"128\">4,5</text><text x=\"264\" y=\"128\">4,6</text><text x=\"84\" y=\"152\">5,1</text><text x=\"120\" y=\"152\">5,2</text><text x=\"156\" y=\"152\">5,3</text><text x=\"192\" y=\"152\">5,4</text><text x=\"228\" y=\"152\">5,5</text><text x=\"264\" y=\"152\">5,6</text><text x=\"84\" y=\"176\">6,1</text><text x=\"120\" y=\"176\">6,2</text><text x=\"156\" y=\"176\">6,3</text><text x=\"192\" y=\"176\">6,4</text><text x=\"228\" y=\"176\">6,5</text><text x=\"264\" y=\"176\">6,6</text><text x=\"160\" y=\"199\" font-size=\"10.5\" fill=\"#14774a\">shaded: A′</text></svg>"
     },
     {
      "t": "ans",
      "x": "18 outcomes"
     }
    ]
   },
   {
    "h": "(ii)",
    "blocks": [
     {
      "t": "p",
      "x": "B′ = A = {(2,1), (2,2), (2,3), (2,4), (2,5), (2,6), (4,1), (4,2), (4,3), (4,4), (4,5), (4,6), (6,1), (6,2), (6,3), (6,4), (6,5), (6,6)}"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"208\" viewBox=\"0 0 320 208\" role=\"img\" aria-label=\"Sample space of two dice with the required outcomes shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"208\" fill=\"#fff\"/><text x=\"174\" y=\"13\">second die →</text><text x=\"8\" y=\"112\" text-anchor=\"start\">first</text><text x=\"8\" y=\"125\" text-anchor=\"start\">die ↓</text><text x=\"84\" y=\"32\">1</text><text x=\"56\" y=\"56\">1</text><text x=\"120\" y=\"32\">2</text><text x=\"56\" y=\"80\">2</text><text x=\"156\" y=\"32\">3</text><text x=\"56\" y=\"104\">3</text><text x=\"192\" y=\"32\">4</text><text x=\"56\" y=\"128\">4</text><text x=\"228\" y=\"32\">5</text><text x=\"56\" y=\"152\">5</text><text x=\"264\" y=\"32\">6</text><text x=\"56\" y=\"176\">6</text><rect x=\"66\" y=\"64\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"102\" y=\"64\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"64\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"174\" y=\"64\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"210\" y=\"64\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"246\" y=\"64\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"66\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"102\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"174\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"210\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"246\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"66\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"102\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"174\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"210\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"246\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><path d=\"M66 40h216M66 64h216M66 88h216M66 112h216M66 136h216M66 160h216M66 184h216M66 40v144M102 40v144M138 40v144M174 40v144M210 40v144M246 40v144M282 40v144\" fill=\"none\" stroke=\"#888\"/><text x=\"84\" y=\"56\">1,1</text><text x=\"120\" y=\"56\">1,2</text><text x=\"156\" y=\"56\">1,3</text><text x=\"192\" y=\"56\">1,4</text><text x=\"228\" y=\"56\">1,5</text><text x=\"264\" y=\"56\">1,6</text><text x=\"84\" y=\"80\">2,1</text><text x=\"120\" y=\"80\">2,2</text><text x=\"156\" y=\"80\">2,3</text><text x=\"192\" y=\"80\">2,4</text><text x=\"228\" y=\"80\">2,5</text><text x=\"264\" y=\"80\">2,6</text><text x=\"84\" y=\"104\">3,1</text><text x=\"120\" y=\"104\">3,2</text><text x=\"156\" y=\"104\">3,3</text><text x=\"192\" y=\"104\">3,4</text><text x=\"228\" y=\"104\">3,5</text><text x=\"264\" y=\"104\">3,6</text><text x=\"84\" y=\"128\">4,1</text><text x=\"120\" y=\"128\">4,2</text><text x=\"156\" y=\"128\">4,3</text><text x=\"192\" y=\"128\">4,4</text><text x=\"228\" y=\"128\">4,5</text><text x=\"264\" y=\"128\">4,6</text><text x=\"84\" y=\"152\">5,1</text><text x=\"120\" y=\"152\">5,2</text><text x=\"156\" y=\"152\">5,3</text><text x=\"192\" y=\"152\">5,4</text><text x=\"228\" y=\"152\">5,5</text><text x=\"264\" y=\"152\">5,6</text><text x=\"84\" y=\"176\">6,1</text><text x=\"120\" y=\"176\">6,2</text><text x=\"156\" y=\"176\">6,3</text><text x=\"192\" y=\"176\">6,4</text><text x=\"228\" y=\"176\">6,5</text><text x=\"264\" y=\"176\">6,6</text><text x=\"160\" y=\"199\" font-size=\"10.5\" fill=\"#14774a\">shaded: not B</text></svg>"
     },
     {
      "t": "ans",
      "x": "18 outcomes"
     }
    ]
   },
   {
    "h": "(iii)",
    "blocks": [
     {
      "t": "p",
      "x": "A ∪ B = S (all 36 outcomes)"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"208\" viewBox=\"0 0 320 208\" role=\"img\" aria-label=\"Sample space of two dice with the required outcomes shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"208\" fill=\"#fff\"/><text x=\"174\" y=\"13\">second die →</text><text x=\"8\" y=\"112\" text-anchor=\"start\">first</text><text x=\"8\" y=\"125\" text-anchor=\"start\">die ↓</text><text x=\"84\" y=\"32\">1</text><text x=\"56\" y=\"56\">1</text><text x=\"120\" y=\"32\">2</text><text x=\"56\" y=\"80\">2</text><text x=\"156\" y=\"32\">3</text><text x=\"56\" y=\"104\">3</text><text x=\"192\" y=\"32\">4</text><text x=\"56\" y=\"128\">4</text><text x=\"228\" y=\"32\">5</text><text x=\"56\" y=\"152\">5</text><text x=\"264\" y=\"32\">6</text><text x=\"56\" y=\"176\">6</text><rect x=\"66\" y=\"40\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"102\" y=\"40\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"40\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"174\" y=\"40\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"210\" y=\"40\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"246\" y=\"40\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"66\" y=\"64\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"102\" y=\"64\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"64\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"174\" y=\"64\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"210\" y=\"64\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"246\" y=\"64\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"66\" y=\"88\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"102\" y=\"88\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"88\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"174\" y=\"88\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"210\" y=\"88\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"246\" y=\"88\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"66\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"102\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"174\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"210\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"246\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"66\" y=\"136\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"102\" y=\"136\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"136\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"174\" y=\"136\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"210\" y=\"136\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"246\" y=\"136\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"66\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"102\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"174\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"210\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"246\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><path d=\"M66 40h216M66 64h216M66 88h216M66 112h216M66 136h216M66 160h216M66 184h216M66 40v144M102 40v144M138 40v144M174 40v144M210 40v144M246 40v144M282 40v144\" fill=\"none\" stroke=\"#888\"/><text x=\"84\" y=\"56\">1,1</text><text x=\"120\" y=\"56\">1,2</text><text x=\"156\" y=\"56\">1,3</text><text x=\"192\" y=\"56\">1,4</text><text x=\"228\" y=\"56\">1,5</text><text x=\"264\" y=\"56\">1,6</text><text x=\"84\" y=\"80\">2,1</text><text x=\"120\" y=\"80\">2,2</text><text x=\"156\" y=\"80\">2,3</text><text x=\"192\" y=\"80\">2,4</text><text x=\"228\" y=\"80\">2,5</text><text x=\"264\" y=\"80\">2,6</text><text x=\"84\" y=\"104\">3,1</text><text x=\"120\" y=\"104\">3,2</text><text x=\"156\" y=\"104\">3,3</text><text x=\"192\" y=\"104\">3,4</text><text x=\"228\" y=\"104\">3,5</text><text x=\"264\" y=\"104\">3,6</text><text x=\"84\" y=\"128\">4,1</text><text x=\"120\" y=\"128\">4,2</text><text x=\"156\" y=\"128\">4,3</text><text x=\"192\" y=\"128\">4,4</text><text x=\"228\" y=\"128\">4,5</text><text x=\"264\" y=\"128\">4,6</text><text x=\"84\" y=\"152\">5,1</text><text x=\"120\" y=\"152\">5,2</text><text x=\"156\" y=\"152\">5,3</text><text x=\"192\" y=\"152\">5,4</text><text x=\"228\" y=\"152\">5,5</text><text x=\"264\" y=\"152\">5,6</text><text x=\"84\" y=\"176\">6,1</text><text x=\"120\" y=\"176\">6,2</text><text x=\"156\" y=\"176\">6,3</text><text x=\"192\" y=\"176\">6,4</text><text x=\"228\" y=\"176\">6,5</text><text x=\"264\" y=\"176\">6,6</text><text x=\"160\" y=\"199\" font-size=\"10.5\" fill=\"#14774a\">shaded: A or B</text></svg>"
     },
     {
      "t": "ans",
      "x": "36 outcomes"
     }
    ]
   },
   {
    "h": "(iv)",
    "blocks": [
     {
      "t": "p",
      "x": "A ∩ B = φ"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"208\" viewBox=\"0 0 320 208\" role=\"img\" aria-label=\"Sample space of two dice with the required outcomes shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"208\" fill=\"#fff\"/><text x=\"174\" y=\"13\">second die →</text><text x=\"8\" y=\"112\" text-anchor=\"start\">first</text><text x=\"8\" y=\"125\" text-anchor=\"start\">die ↓</text><text x=\"84\" y=\"32\">1</text><text x=\"56\" y=\"56\">1</text><text x=\"120\" y=\"32\">2</text><text x=\"56\" y=\"80\">2</text><text x=\"156\" y=\"32\">3</text><text x=\"56\" y=\"104\">3</text><text x=\"192\" y=\"32\">4</text><text x=\"56\" y=\"128\">4</text><text x=\"228\" y=\"32\">5</text><text x=\"56\" y=\"152\">5</text><text x=\"264\" y=\"32\">6</text><text x=\"56\" y=\"176\">6</text><path d=\"M66 40h216M66 64h216M66 88h216M66 112h216M66 136h216M66 160h216M66 184h216M66 40v144M102 40v144M138 40v144M174 40v144M210 40v144M246 40v144M282 40v144\" fill=\"none\" stroke=\"#888\"/><text x=\"84\" y=\"56\">1,1</text><text x=\"120\" y=\"56\">1,2</text><text x=\"156\" y=\"56\">1,3</text><text x=\"192\" y=\"56\">1,4</text><text x=\"228\" y=\"56\">1,5</text><text x=\"264\" y=\"56\">1,6</text><text x=\"84\" y=\"80\">2,1</text><text x=\"120\" y=\"80\">2,2</text><text x=\"156\" y=\"80\">2,3</text><text x=\"192\" y=\"80\">2,4</text><text x=\"228\" y=\"80\">2,5</text><text x=\"264\" y=\"80\">2,6</text><text x=\"84\" y=\"104\">3,1</text><text x=\"120\" y=\"104\">3,2</text><text x=\"156\" y=\"104\">3,3</text><text x=\"192\" y=\"104\">3,4</text><text x=\"228\" y=\"104\">3,5</text><text x=\"264\" y=\"104\">3,6</text><text x=\"84\" y=\"128\">4,1</text><text x=\"120\" y=\"128\">4,2</text><text x=\"156\" y=\"128\">4,3</text><text x=\"192\" y=\"128\">4,4</text><text x=\"228\" y=\"128\">4,5</text><text x=\"264\" y=\"128\">4,6</text><text x=\"84\" y=\"152\">5,1</text><text x=\"120\" y=\"152\">5,2</text><text x=\"156\" y=\"152\">5,3</text><text x=\"192\" y=\"152\">5,4</text><text x=\"228\" y=\"152\">5,5</text><text x=\"264\" y=\"152\">5,6</text><text x=\"84\" y=\"176\">6,1</text><text x=\"120\" y=\"176\">6,2</text><text x=\"156\" y=\"176\">6,3</text><text x=\"192\" y=\"176\">6,4</text><text x=\"228\" y=\"176\">6,5</text><text x=\"264\" y=\"176\">6,6</text><text x=\"160\" y=\"199\" font-size=\"10.5\" fill=\"#14774a\">no outcome is in both</text></svg>"
     },
     {
      "t": "ans",
      "x": "0 outcomes"
     }
    ]
   },
   {
    "h": "(v)",
    "blocks": [
     {
      "t": "p",
      "x": "A – C = {(2,4), (2,5), (2,6), (4,2), (4,3), (4,4), (4,5), (4,6), (6,1), (6,2), (6,3), (6,4), (6,5), (6,6)}"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"208\" viewBox=\"0 0 320 208\" role=\"img\" aria-label=\"Sample space of two dice with the required outcomes shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"208\" fill=\"#fff\"/><text x=\"174\" y=\"13\">second die →</text><text x=\"8\" y=\"112\" text-anchor=\"start\">first</text><text x=\"8\" y=\"125\" text-anchor=\"start\">die ↓</text><text x=\"84\" y=\"32\">1</text><text x=\"56\" y=\"56\">1</text><text x=\"120\" y=\"32\">2</text><text x=\"56\" y=\"80\">2</text><text x=\"156\" y=\"32\">3</text><text x=\"56\" y=\"104\">3</text><text x=\"192\" y=\"32\">4</text><text x=\"56\" y=\"128\">4</text><text x=\"228\" y=\"32\">5</text><text x=\"56\" y=\"152\">5</text><text x=\"264\" y=\"32\">6</text><text x=\"56\" y=\"176\">6</text><rect x=\"174\" y=\"64\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"210\" y=\"64\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"246\" y=\"64\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"102\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"174\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"210\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"246\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"66\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"102\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"174\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"210\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"246\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><path d=\"M66 40h216M66 64h216M66 88h216M66 112h216M66 136h216M66 160h216M66 184h216M66 40v144M102 40v144M138 40v144M174 40v144M210 40v144M246 40v144M282 40v144\" fill=\"none\" stroke=\"#888\"/><text x=\"84\" y=\"56\">1,1</text><text x=\"120\" y=\"56\">1,2</text><text x=\"156\" y=\"56\">1,3</text><text x=\"192\" y=\"56\">1,4</text><text x=\"228\" y=\"56\">1,5</text><text x=\"264\" y=\"56\">1,6</text><text x=\"84\" y=\"80\">2,1</text><text x=\"120\" y=\"80\">2,2</text><text x=\"156\" y=\"80\">2,3</text><text x=\"192\" y=\"80\">2,4</text><text x=\"228\" y=\"80\">2,5</text><text x=\"264\" y=\"80\">2,6</text><text x=\"84\" y=\"104\">3,1</text><text x=\"120\" y=\"104\">3,2</text><text x=\"156\" y=\"104\">3,3</text><text x=\"192\" y=\"104\">3,4</text><text x=\"228\" y=\"104\">3,5</text><text x=\"264\" y=\"104\">3,6</text><text x=\"84\" y=\"128\">4,1</text><text x=\"120\" y=\"128\">4,2</text><text x=\"156\" y=\"128\">4,3</text><text x=\"192\" y=\"128\">4,4</text><text x=\"228\" y=\"128\">4,5</text><text x=\"264\" y=\"128\">4,6</text><text x=\"84\" y=\"152\">5,1</text><text x=\"120\" y=\"152\">5,2</text><text x=\"156\" y=\"152\">5,3</text><text x=\"192\" y=\"152\">5,4</text><text x=\"228\" y=\"152\">5,5</text><text x=\"264\" y=\"152\">5,6</text><text x=\"84\" y=\"176\">6,1</text><text x=\"120\" y=\"176\">6,2</text><text x=\"156\" y=\"176\">6,3</text><text x=\"192\" y=\"176\">6,4</text><text x=\"228\" y=\"176\">6,5</text><text x=\"264\" y=\"176\">6,6</text><text x=\"160\" y=\"199\" font-size=\"10.5\" fill=\"#14774a\">shaded: A but not C</text></svg>"
     },
     {
      "t": "ans",
      "x": "14 outcomes"
     }
    ]
   },
   {
    "h": "(vi)",
    "blocks": [
     {
      "t": "p",
      "x": "B ∪ C = {(1,1), (1,2), (1,3), (1,4), (1,5), (1,6), (2,1), (2,2), (2,3), (3,1), (3,2), (3,3), (3,4), (3,5), (3,6), (4,1), (5,1), (5,2), (5,3), (5,4), (5,5), (5,6)}"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"208\" viewBox=\"0 0 320 208\" role=\"img\" aria-label=\"Sample space of two dice with the required outcomes shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"208\" fill=\"#fff\"/><text x=\"174\" y=\"13\">second die →</text><text x=\"8\" y=\"112\" text-anchor=\"start\">first</text><text x=\"8\" y=\"125\" text-anchor=\"start\">die ↓</text><text x=\"84\" y=\"32\">1</text><text x=\"56\" y=\"56\">1</text><text x=\"120\" y=\"32\">2</text><text x=\"56\" y=\"80\">2</text><text x=\"156\" y=\"32\">3</text><text x=\"56\" y=\"104\">3</text><text x=\"192\" y=\"32\">4</text><text x=\"56\" y=\"128\">4</text><text x=\"228\" y=\"32\">5</text><text x=\"56\" y=\"152\">5</text><text x=\"264\" y=\"32\">6</text><text x=\"56\" y=\"176\">6</text><rect x=\"66\" y=\"40\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"102\" y=\"40\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"40\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"174\" y=\"40\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"210\" y=\"40\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"246\" y=\"40\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"66\" y=\"64\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"102\" y=\"64\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"64\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"66\" y=\"88\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"102\" y=\"88\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"88\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"174\" y=\"88\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"210\" y=\"88\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"246\" y=\"88\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"66\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"66\" y=\"136\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"102\" y=\"136\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"136\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"174\" y=\"136\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"210\" y=\"136\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"246\" y=\"136\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><path d=\"M66 40h216M66 64h216M66 88h216M66 112h216M66 136h216M66 160h216M66 184h216M66 40v144M102 40v144M138 40v144M174 40v144M210 40v144M246 40v144M282 40v144\" fill=\"none\" stroke=\"#888\"/><text x=\"84\" y=\"56\">1,1</text><text x=\"120\" y=\"56\">1,2</text><text x=\"156\" y=\"56\">1,3</text><text x=\"192\" y=\"56\">1,4</text><text x=\"228\" y=\"56\">1,5</text><text x=\"264\" y=\"56\">1,6</text><text x=\"84\" y=\"80\">2,1</text><text x=\"120\" y=\"80\">2,2</text><text x=\"156\" y=\"80\">2,3</text><text x=\"192\" y=\"80\">2,4</text><text x=\"228\" y=\"80\">2,5</text><text x=\"264\" y=\"80\">2,6</text><text x=\"84\" y=\"104\">3,1</text><text x=\"120\" y=\"104\">3,2</text><text x=\"156\" y=\"104\">3,3</text><text x=\"192\" y=\"104\">3,4</text><text x=\"228\" y=\"104\">3,5</text><text x=\"264\" y=\"104\">3,6</text><text x=\"84\" y=\"128\">4,1</text><text x=\"120\" y=\"128\">4,2</text><text x=\"156\" y=\"128\">4,3</text><text x=\"192\" y=\"128\">4,4</text><text x=\"228\" y=\"128\">4,5</text><text x=\"264\" y=\"128\">4,6</text><text x=\"84\" y=\"152\">5,1</text><text x=\"120\" y=\"152\">5,2</text><text x=\"156\" y=\"152\">5,3</text><text x=\"192\" y=\"152\">5,4</text><text x=\"228\" y=\"152\">5,5</text><text x=\"264\" y=\"152\">5,6</text><text x=\"84\" y=\"176\">6,1</text><text x=\"120\" y=\"176\">6,2</text><text x=\"156\" y=\"176\">6,3</text><text x=\"192\" y=\"176\">6,4</text><text x=\"228\" y=\"176\">6,5</text><text x=\"264\" y=\"176\">6,6</text><text x=\"160\" y=\"199\" font-size=\"10.5\" fill=\"#14774a\">shaded: B or C</text></svg>"
     },
     {
      "t": "ans",
      "x": "22 outcomes"
     }
    ]
   },
   {
    "h": "(vii)",
    "blocks": [
     {
      "t": "p",
      "x": "B ∩ C = {(1,1), (1,2), (1,3), (1,4), (3,1), (3,2)}"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"208\" viewBox=\"0 0 320 208\" role=\"img\" aria-label=\"Sample space of two dice with the required outcomes shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"208\" fill=\"#fff\"/><text x=\"174\" y=\"13\">second die →</text><text x=\"8\" y=\"112\" text-anchor=\"start\">first</text><text x=\"8\" y=\"125\" text-anchor=\"start\">die ↓</text><text x=\"84\" y=\"32\">1</text><text x=\"56\" y=\"56\">1</text><text x=\"120\" y=\"32\">2</text><text x=\"56\" y=\"80\">2</text><text x=\"156\" y=\"32\">3</text><text x=\"56\" y=\"104\">3</text><text x=\"192\" y=\"32\">4</text><text x=\"56\" y=\"128\">4</text><text x=\"228\" y=\"32\">5</text><text x=\"56\" y=\"152\">5</text><text x=\"264\" y=\"32\">6</text><text x=\"56\" y=\"176\">6</text><rect x=\"66\" y=\"40\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"102\" y=\"40\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"40\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"174\" y=\"40\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"66\" y=\"88\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"102\" y=\"88\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><path d=\"M66 40h216M66 64h216M66 88h216M66 112h216M66 136h216M66 160h216M66 184h216M66 40v144M102 40v144M138 40v144M174 40v144M210 40v144M246 40v144M282 40v144\" fill=\"none\" stroke=\"#888\"/><text x=\"84\" y=\"56\">1,1</text><text x=\"120\" y=\"56\">1,2</text><text x=\"156\" y=\"56\">1,3</text><text x=\"192\" y=\"56\">1,4</text><text x=\"228\" y=\"56\">1,5</text><text x=\"264\" y=\"56\">1,6</text><text x=\"84\" y=\"80\">2,1</text><text x=\"120\" y=\"80\">2,2</text><text x=\"156\" y=\"80\">2,3</text><text x=\"192\" y=\"80\">2,4</text><text x=\"228\" y=\"80\">2,5</text><text x=\"264\" y=\"80\">2,6</text><text x=\"84\" y=\"104\">3,1</text><text x=\"120\" y=\"104\">3,2</text><text x=\"156\" y=\"104\">3,3</text><text x=\"192\" y=\"104\">3,4</text><text x=\"228\" y=\"104\">3,5</text><text x=\"264\" y=\"104\">3,6</text><text x=\"84\" y=\"128\">4,1</text><text x=\"120\" y=\"128\">4,2</text><text x=\"156\" y=\"128\">4,3</text><text x=\"192\" y=\"128\">4,4</text><text x=\"228\" y=\"128\">4,5</text><text x=\"264\" y=\"128\">4,6</text><text x=\"84\" y=\"152\">5,1</text><text x=\"120\" y=\"152\">5,2</text><text x=\"156\" y=\"152\">5,3</text><text x=\"192\" y=\"152\">5,4</text><text x=\"228\" y=\"152\">5,5</text><text x=\"264\" y=\"152\">5,6</text><text x=\"84\" y=\"176\">6,1</text><text x=\"120\" y=\"176\">6,2</text><text x=\"156\" y=\"176\">6,3</text><text x=\"192\" y=\"176\">6,4</text><text x=\"228\" y=\"176\">6,5</text><text x=\"264\" y=\"176\">6,6</text><text x=\"160\" y=\"199\" font-size=\"10.5\" fill=\"#14774a\">shaded: B and C</text></svg>"
     },
     {
      "t": "ans",
      "x": "6 outcomes"
     }
    ]
   },
   {
    "h": "(viii)",
    "blocks": [
     {
      "t": "p",
      "x": "A ∩ B′ ∩ C′ = {(2,4), (2,5), (2,6), (4,2), (4,3), (4,4), (4,5), (4,6), (6,1), (6,2), (6,3), (6,4), (6,5), (6,6)}"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"208\" viewBox=\"0 0 320 208\" role=\"img\" aria-label=\"Sample space of two dice with the required outcomes shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"208\" fill=\"#fff\"/><text x=\"174\" y=\"13\">second die →</text><text x=\"8\" y=\"112\" text-anchor=\"start\">first</text><text x=\"8\" y=\"125\" text-anchor=\"start\">die ↓</text><text x=\"84\" y=\"32\">1</text><text x=\"56\" y=\"56\">1</text><text x=\"120\" y=\"32\">2</text><text x=\"56\" y=\"80\">2</text><text x=\"156\" y=\"32\">3</text><text x=\"56\" y=\"104\">3</text><text x=\"192\" y=\"32\">4</text><text x=\"56\" y=\"128\">4</text><text x=\"228\" y=\"32\">5</text><text x=\"56\" y=\"152\">5</text><text x=\"264\" y=\"32\">6</text><text x=\"56\" y=\"176\">6</text><rect x=\"174\" y=\"64\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"210\" y=\"64\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"246\" y=\"64\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"102\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"174\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"210\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"246\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"66\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"102\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"174\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"210\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"246\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><path d=\"M66 40h216M66 64h216M66 88h216M66 112h216M66 136h216M66 160h216M66 184h216M66 40v144M102 40v144M138 40v144M174 40v144M210 40v144M246 40v144M282 40v144\" fill=\"none\" stroke=\"#888\"/><text x=\"84\" y=\"56\">1,1</text><text x=\"120\" y=\"56\">1,2</text><text x=\"156\" y=\"56\">1,3</text><text x=\"192\" y=\"56\">1,4</text><text x=\"228\" y=\"56\">1,5</text><text x=\"264\" y=\"56\">1,6</text><text x=\"84\" y=\"80\">2,1</text><text x=\"120\" y=\"80\">2,2</text><text x=\"156\" y=\"80\">2,3</text><text x=\"192\" y=\"80\">2,4</text><text x=\"228\" y=\"80\">2,5</text><text x=\"264\" y=\"80\">2,6</text><text x=\"84\" y=\"104\">3,1</text><text x=\"120\" y=\"104\">3,2</text><text x=\"156\" y=\"104\">3,3</text><text x=\"192\" y=\"104\">3,4</text><text x=\"228\" y=\"104\">3,5</text><text x=\"264\" y=\"104\">3,6</text><text x=\"84\" y=\"128\">4,1</text><text x=\"120\" y=\"128\">4,2</text><text x=\"156\" y=\"128\">4,3</text><text x=\"192\" y=\"128\">4,4</text><text x=\"228\" y=\"128\">4,5</text><text x=\"264\" y=\"128\">4,6</text><text x=\"84\" y=\"152\">5,1</text><text x=\"120\" y=\"152\">5,2</text><text x=\"156\" y=\"152\">5,3</text><text x=\"192\" y=\"152\">5,4</text><text x=\"228\" y=\"152\">5,5</text><text x=\"264\" y=\"152\">5,6</text><text x=\"84\" y=\"176\">6,1</text><text x=\"120\" y=\"176\">6,2</text><text x=\"156\" y=\"176\">6,3</text><text x=\"192\" y=\"176\">6,4</text><text x=\"228\" y=\"176\">6,5</text><text x=\"264\" y=\"176\">6,6</text><text x=\"160\" y=\"199\" font-size=\"10.5\" fill=\"#14774a\">shaded: A ∩ B′ ∩ C′</text></svg>"
     },
     {
      "t": "ans",
      "x": "14 outcomes"
     }
    ]
   }
  ]
 },
 "m11c14-1-7": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Exercise 14.1",
  "no": "7",
  "q": "With the events of question 6, state true or false with reason: (i) A and B are mutually exclusive (ii) A and B are mutually exclusive and exhaustive (iii) A = B′ (iv) A and C are mutually exclusive (v) A and B′ are mutually exclusive (vi) A′, B′, C are mutually exclusive and exhaustive.",
  "blocks": [
   {
    "t": "p",
    "x": "(i) True: A ∩ B = φ"
   },
   {
    "t": "p",
    "x": "(ii) True: A ∩ B = φ and A ∪ B = S"
   },
   {
    "t": "p",
    "x": "(iii) True: not odd means even"
   },
   {
    "t": "p",
    "x": "(iv) False: (2, 1) is in both A and C"
   },
   {
    "t": "p",
    "x": "(v) False: B′ = A, so A ∩ B′ = A ≠ φ"
   },
   {
    "t": "p",
    "x": "(vi) False: A′ = B and C have common outcomes such as (1, 1)"
   },
   {
    "t": "fig",
    "pub": true,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"222\" viewBox=\"0 0 320 222\" role=\"img\" aria-label=\"Sample space of two dice with the required outcomes shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"222\" fill=\"#fff\"/><text x=\"174\" y=\"13\">second die →</text><text x=\"8\" y=\"112\" text-anchor=\"start\">first</text><text x=\"8\" y=\"125\" text-anchor=\"start\">die ↓</text><text x=\"84\" y=\"32\">1</text><text x=\"56\" y=\"56\">1</text><text x=\"120\" y=\"32\">2</text><text x=\"56\" y=\"80\">2</text><text x=\"156\" y=\"32\">3</text><text x=\"56\" y=\"104\">3</text><text x=\"192\" y=\"32\">4</text><text x=\"56\" y=\"128\">4</text><text x=\"228\" y=\"32\">5</text><text x=\"56\" y=\"152\">5</text><text x=\"264\" y=\"32\">6</text><text x=\"56\" y=\"176\">6</text><rect x=\"66\" y=\"40\" width=\"36\" height=\"24\" fill=\"#e2d3ee\"/><rect x=\"102\" y=\"40\" width=\"36\" height=\"24\" fill=\"#e2d3ee\"/><rect x=\"138\" y=\"40\" width=\"36\" height=\"24\" fill=\"#e2d3ee\"/><rect x=\"174\" y=\"40\" width=\"36\" height=\"24\" fill=\"#e2d3ee\"/><rect x=\"66\" y=\"64\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"102\" y=\"64\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"64\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"174\" y=\"64\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"210\" y=\"64\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"246\" y=\"64\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"66\" y=\"88\" width=\"36\" height=\"24\" fill=\"#e2d3ee\"/><rect x=\"102\" y=\"88\" width=\"36\" height=\"24\" fill=\"#e2d3ee\"/><rect x=\"66\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"102\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"174\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"210\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"246\" y=\"112\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"66\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"102\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"174\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"210\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><rect x=\"246\" y=\"160\" width=\"36\" height=\"24\" fill=\"#bfe0d0\"/><path d=\"M66 40h216M66 64h216M66 88h216M66 112h216M66 136h216M66 160h216M66 184h216M66 40v144M102 40v144M138 40v144M174 40v144M210 40v144M246 40v144M282 40v144\" fill=\"none\" stroke=\"#888\"/><text x=\"84\" y=\"56\">1,1</text><text x=\"120\" y=\"56\">1,2</text><text x=\"156\" y=\"56\">1,3</text><text x=\"192\" y=\"56\">1,4</text><text x=\"228\" y=\"56\">1,5</text><text x=\"264\" y=\"56\">1,6</text><text x=\"84\" y=\"80\">2,1</text><text x=\"120\" y=\"80\">2,2</text><text x=\"156\" y=\"80\">2,3</text><text x=\"192\" y=\"80\">2,4</text><text x=\"228\" y=\"80\">2,5</text><text x=\"264\" y=\"80\">2,6</text><text x=\"84\" y=\"104\">3,1</text><text x=\"120\" y=\"104\">3,2</text><text x=\"156\" y=\"104\">3,3</text><text x=\"192\" y=\"104\">3,4</text><text x=\"228\" y=\"104\">3,5</text><text x=\"264\" y=\"104\">3,6</text><text x=\"84\" y=\"128\">4,1</text><text x=\"120\" y=\"128\">4,2</text><text x=\"156\" y=\"128\">4,3</text><text x=\"192\" y=\"128\">4,4</text><text x=\"228\" y=\"128\">4,5</text><text x=\"264\" y=\"128\">4,6</text><text x=\"84\" y=\"152\">5,1</text><text x=\"120\" y=\"152\">5,2</text><text x=\"156\" y=\"152\">5,3</text><text x=\"192\" y=\"152\">5,4</text><text x=\"228\" y=\"152\">5,5</text><text x=\"264\" y=\"152\">5,6</text><text x=\"84\" y=\"176\">6,1</text><text x=\"120\" y=\"176\">6,2</text><text x=\"156\" y=\"176\">6,3</text><text x=\"192\" y=\"176\">6,4</text><text x=\"228\" y=\"176\">6,5</text><text x=\"264\" y=\"176\">6,6</text><text x=\"160\" y=\"199\" font-size=\"10.5\" fill=\"#14774a\">green: A = B′; purple: C outside A</text><text x=\"160\" y=\"213\" font-size=\"10.5\" fill=\"#14774a\">white: B outside C</text></svg>"
   },
   {
    "t": "ans",
    "x": "(i) True (ii) True (iii) True (iv) False (v) False (vi) False"
   }
  ]
 },
 "m11c14-2-1": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Exercise 14.2",
  "no": "1",
  "q": "Which of the following cannot be valid assignments of probabilities for the outcomes ω₁ to ω₇ of a sample space S? (a) 0.1, 0.01, 0.05, 0.03, 0.01, 0.2, 0.6 (b) 1/7 each (c) 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7 (d) –0.1, 0.2, 0.3, 0.4, –0.2, 0.1, 0.3 (e) 1/14, 2/14, 3/14, 4/14, 5/14, 6/14, 15/14.",
  "parts": [
   {
    "h": "(a)",
    "blocks": [
     {
      "t": "p",
      "x": "All values are between 0 and 1."
     },
     {
      "t": "p",
      "x": "Sum = 1"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"6\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"50\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"94\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"182\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"226\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"270\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M6 6h308M6 32h308M6 6v26M50 6v26M94 6v26M138 6v26M182 6v26M226 6v26M270 6v26M314 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"28\" y=\"23\">0.1</text><text x=\"72\" y=\"23\">0.01</text><text x=\"116\" y=\"23\">0.05</text><text x=\"160\" y=\"23\">0.03</text><text x=\"204\" y=\"23\">0.01</text><text x=\"248\" y=\"23\">0.2</text><text x=\"292\" y=\"23\">0.6</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">ω₁ to ω₇: total = 1</text></svg>"
     },
     {
      "t": "ans",
      "x": "Valid"
     }
    ]
   },
   {
    "h": "(b)",
    "blocks": [
     {
      "t": "p",
      "x": "Each value is between 0 and 1."
     },
     {
      "t": "p",
      "x": "Sum = 7 × {{1|7}} = 1"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"6\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"50\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"94\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"182\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"226\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"270\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M6 6h308M6 32h308M6 6v26M50 6v26M94 6v26M138 6v26M182 6v26M226 6v26M270 6v26M314 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"28\" y=\"23\">1/7</text><text x=\"72\" y=\"23\">1/7</text><text x=\"116\" y=\"23\">1/7</text><text x=\"160\" y=\"23\">1/7</text><text x=\"204\" y=\"23\">1/7</text><text x=\"248\" y=\"23\">1/7</text><text x=\"292\" y=\"23\">1/7</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">ω₁ to ω₇: total = 1</text></svg>"
     },
     {
      "t": "ans",
      "x": "Valid"
     }
    ]
   },
   {
    "h": "(c)",
    "blocks": [
     {
      "t": "p",
      "x": "Sum = 2.8, which is more than 1."
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"6\" y=\"6\" width=\"44\" height=\"26\" fill=\"#e2d3ee\"/><rect x=\"50\" y=\"6\" width=\"44\" height=\"26\" fill=\"#e2d3ee\"/><rect x=\"94\" y=\"6\" width=\"44\" height=\"26\" fill=\"#e2d3ee\"/><rect x=\"138\" y=\"6\" width=\"44\" height=\"26\" fill=\"#e2d3ee\"/><rect x=\"182\" y=\"6\" width=\"44\" height=\"26\" fill=\"#e2d3ee\"/><rect x=\"226\" y=\"6\" width=\"44\" height=\"26\" fill=\"#e2d3ee\"/><rect x=\"270\" y=\"6\" width=\"44\" height=\"26\" fill=\"#e2d3ee\"/><path d=\"M6 6h308M6 32h308M6 6v26M50 6v26M94 6v26M138 6v26M182 6v26M226 6v26M270 6v26M314 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"28\" y=\"23\">0.1</text><text x=\"72\" y=\"23\">0.2</text><text x=\"116\" y=\"23\">0.3</text><text x=\"160\" y=\"23\">0.4</text><text x=\"204\" y=\"23\">0.5</text><text x=\"248\" y=\"23\">0.6</text><text x=\"292\" y=\"23\">0.7</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">total = 2.8</text></svg>"
     },
     {
      "t": "ans",
      "x": "Not valid"
     }
    ]
   },
   {
    "h": "(d)",
    "blocks": [
     {
      "t": "p",
      "x": "A probability cannot be negative."
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"6\" y=\"6\" width=\"44\" height=\"26\" fill=\"#e2d3ee\"/><rect x=\"50\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"94\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"182\" y=\"6\" width=\"44\" height=\"26\" fill=\"#e2d3ee\"/><rect x=\"226\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"270\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M6 6h308M6 32h308M6 6v26M50 6v26M94 6v26M138 6v26M182 6v26M226 6v26M270 6v26M314 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"28\" y=\"23\">–0.1</text><text x=\"72\" y=\"23\">0.2</text><text x=\"116\" y=\"23\">0.3</text><text x=\"160\" y=\"23\">0.4</text><text x=\"204\" y=\"23\">–0.2</text><text x=\"248\" y=\"23\">0.1</text><text x=\"292\" y=\"23\">0.3</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">purple: negative values</text></svg>"
     },
     {
      "t": "ans",
      "x": "Not valid"
     }
    ]
   },
   {
    "h": "(e)",
    "blocks": [
     {
      "t": "p",
      "x": "{{15|14}} is more than 1."
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"6\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"50\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"94\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"182\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"226\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"270\" y=\"6\" width=\"44\" height=\"26\" fill=\"#e2d3ee\"/><path d=\"M6 6h308M6 32h308M6 6v26M50 6v26M94 6v26M138 6v26M182 6v26M226 6v26M270 6v26M314 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"28\" y=\"23\">1/14</text><text x=\"72\" y=\"23\">2/14</text><text x=\"116\" y=\"23\">3/14</text><text x=\"160\" y=\"23\">4/14</text><text x=\"204\" y=\"23\">5/14</text><text x=\"248\" y=\"23\">6/14</text><text x=\"292\" y=\"23\">15/14</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">purple: more than 1</text></svg>"
     },
     {
      "t": "ans",
      "x": "Not valid"
     }
    ]
   }
  ]
 },
 "m11c14-2-2": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Exercise 14.2",
  "no": "2",
  "q": "A coin is tossed twice. What is the probability that at least one tail occurs?",
  "blocks": [
   {
    "t": "p",
    "x": "S = {HH, HT, TH, TT}"
   },
   {
    "t": "p",
    "x": "Favourable: HT, TH, TT"
   },
   {
    "t": "fig",
    "pub": true,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"96\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"160\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"224\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M32 6h256M32 32h256M32 6v26M96 6v26M160 6v26M224 6v26M288 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"64\" y=\"23\">HH</text><text x=\"128\" y=\"23\">HT</text><text x=\"192\" y=\"23\">TH</text><text x=\"256\" y=\"23\">TT</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">3 of 4 outcomes</text></svg>"
   },
   {
    "t": "ans",
    "x": "{{3|4}}"
   }
  ]
 },
 "m11c14-2-3": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Exercise 14.2",
  "no": "3",
  "q": "A die is thrown. Find the probability of: (i) a prime number (ii) a number greater than or equal to 3 (iii) a number less than or equal to 1 (iv) a number more than 6 (v) a number less than 6.",
  "parts": [
   {
    "h": "(i)",
    "blocks": [
     {
      "t": "p",
      "x": "Primes: 2, 3, 5"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"58\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"109\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"211\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M7 6h306M7 32h306M7 6v26M58 6v26M109 6v26M160 6v26M211 6v26M262 6v26M313 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"32.5\" y=\"23\">1</text><text x=\"83.5\" y=\"23\">2</text><text x=\"134.5\" y=\"23\">3</text><text x=\"185.5\" y=\"23\">4</text><text x=\"236.5\" y=\"23\">5</text><text x=\"287.5\" y=\"23\">6</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">primes</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{1|2}}"
     }
    ]
   },
   {
    "h": "(ii)",
    "blocks": [
     {
      "t": "p",
      "x": "Favourable: 3, 4, 5, 6"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"109\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"160\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"211\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"262\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M7 6h306M7 32h306M7 6v26M58 6v26M109 6v26M160 6v26M211 6v26M262 6v26M313 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"32.5\" y=\"23\">1</text><text x=\"83.5\" y=\"23\">2</text><text x=\"134.5\" y=\"23\">3</text><text x=\"185.5\" y=\"23\">4</text><text x=\"236.5\" y=\"23\">5</text><text x=\"287.5\" y=\"23\">6</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">x ≥ 3</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{2|3}}"
     }
    ]
   },
   {
    "h": "(iii)",
    "blocks": [
     {
      "t": "p",
      "x": "Favourable: 1"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"7\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M7 6h306M7 32h306M7 6v26M58 6v26M109 6v26M160 6v26M211 6v26M262 6v26M313 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"32.5\" y=\"23\">1</text><text x=\"83.5\" y=\"23\">2</text><text x=\"134.5\" y=\"23\">3</text><text x=\"185.5\" y=\"23\">4</text><text x=\"236.5\" y=\"23\">5</text><text x=\"287.5\" y=\"23\">6</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">x ≤ 1</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{1|6}}"
     }
    ]
   },
   {
    "h": "(iv)",
    "blocks": [
     {
      "t": "p",
      "x": "No face is more than 6."
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><path d=\"M7 6h306M7 32h306M7 6v26M58 6v26M109 6v26M160 6v26M211 6v26M262 6v26M313 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"32.5\" y=\"23\">1</text><text x=\"83.5\" y=\"23\">2</text><text x=\"134.5\" y=\"23\">3</text><text x=\"185.5\" y=\"23\">4</text><text x=\"236.5\" y=\"23\">5</text><text x=\"287.5\" y=\"23\">6</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">x > 6: none</text></svg>"
     },
     {
      "t": "ans",
      "x": "0"
     }
    ]
   },
   {
    "h": "(v)",
    "blocks": [
     {
      "t": "p",
      "x": "Favourable: 1, 2, 3, 4, 5"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"7\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"58\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"109\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"160\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"211\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M7 6h306M7 32h306M7 6v26M58 6v26M109 6v26M160 6v26M211 6v26M262 6v26M313 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"32.5\" y=\"23\">1</text><text x=\"83.5\" y=\"23\">2</text><text x=\"134.5\" y=\"23\">3</text><text x=\"185.5\" y=\"23\">4</text><text x=\"236.5\" y=\"23\">5</text><text x=\"287.5\" y=\"23\">6</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">x < 6</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{5|6}}"
     }
    ]
   }
  ]
 },
 "m11c14-2-4": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Exercise 14.2",
  "no": "4",
  "q": "A card is selected from a pack of 52 cards. (a) How many points are there in the sample space? (b) Find the probability that the card is an ace of spades. (c) Find the probability that the card is (i) an ace (ii) a black card.",
  "parts": [
   {
    "h": "(a)",
    "blocks": [
     {
      "t": "p",
      "x": "Each card is one sample point."
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"134\" viewBox=\"0 0 320 134\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"134\" fill=\"#fff\"/><path d=\"M10.5 6h299M10.5 32h299M10.5 58h299M10.5 84h299M10.5 110h299M10.5 6v104M33.5 6v104M56.5 6v104M79.5 6v104M102.5 6v104M125.5 6v104M148.5 6v104M171.5 6v104M194.5 6v104M217.5 6v104M240.5 6v104M263.5 6v104M286.5 6v104M309.5 6v104\" fill=\"none\" stroke=\"#888\"/><text x=\"22\" y=\"23\" font-size=\"9.5\">A♠</text><text x=\"45\" y=\"23\" font-size=\"9.5\">2♠</text><text x=\"68\" y=\"23\" font-size=\"9.5\">3♠</text><text x=\"91\" y=\"23\" font-size=\"9.5\">4♠</text><text x=\"114\" y=\"23\" font-size=\"9.5\">5♠</text><text x=\"137\" y=\"23\" font-size=\"9.5\">6♠</text><text x=\"160\" y=\"23\" font-size=\"9.5\">7♠</text><text x=\"183\" y=\"23\" font-size=\"9.5\">8♠</text><text x=\"206\" y=\"23\" font-size=\"9.5\">9♠</text><text x=\"229\" y=\"23\" font-size=\"9.5\">10♠</text><text x=\"252\" y=\"23\" font-size=\"9.5\">J♠</text><text x=\"275\" y=\"23\" font-size=\"9.5\">Q♠</text><text x=\"298\" y=\"23\" font-size=\"9.5\">K♠</text><text x=\"22\" y=\"49\" font-size=\"9.5\">A♥</text><text x=\"45\" y=\"49\" font-size=\"9.5\">2♥</text><text x=\"68\" y=\"49\" font-size=\"9.5\">3♥</text><text x=\"91\" y=\"49\" font-size=\"9.5\">4♥</text><text x=\"114\" y=\"49\" font-size=\"9.5\">5♥</text><text x=\"137\" y=\"49\" font-size=\"9.5\">6♥</text><text x=\"160\" y=\"49\" font-size=\"9.5\">7♥</text><text x=\"183\" y=\"49\" font-size=\"9.5\">8♥</text><text x=\"206\" y=\"49\" font-size=\"9.5\">9♥</text><text x=\"229\" y=\"49\" font-size=\"9.5\">10♥</text><text x=\"252\" y=\"49\" font-size=\"9.5\">J♥</text><text x=\"275\" y=\"49\" font-size=\"9.5\">Q♥</text><text x=\"298\" y=\"49\" font-size=\"9.5\">K♥</text><text x=\"22\" y=\"75\" font-size=\"9.5\">A♦</text><text x=\"45\" y=\"75\" font-size=\"9.5\">2♦</text><text x=\"68\" y=\"75\" font-size=\"9.5\">3♦</text><text x=\"91\" y=\"75\" font-size=\"9.5\">4♦</text><text x=\"114\" y=\"75\" font-size=\"9.5\">5♦</text><text x=\"137\" y=\"75\" font-size=\"9.5\">6♦</text><text x=\"160\" y=\"75\" font-size=\"9.5\">7♦</text><text x=\"183\" y=\"75\" font-size=\"9.5\">8♦</text><text x=\"206\" y=\"75\" font-size=\"9.5\">9♦</text><text x=\"229\" y=\"75\" font-size=\"9.5\">10♦</text><text x=\"252\" y=\"75\" font-size=\"9.5\">J♦</text><text x=\"275\" y=\"75\" font-size=\"9.5\">Q♦</text><text x=\"298\" y=\"75\" font-size=\"9.5\">K♦</text><text x=\"22\" y=\"101\" font-size=\"9.5\">A♣</text><text x=\"45\" y=\"101\" font-size=\"9.5\">2♣</text><text x=\"68\" y=\"101\" font-size=\"9.5\">3♣</text><text x=\"91\" y=\"101\" font-size=\"9.5\">4♣</text><text x=\"114\" y=\"101\" font-size=\"9.5\">5♣</text><text x=\"137\" y=\"101\" font-size=\"9.5\">6♣</text><text x=\"160\" y=\"101\" font-size=\"9.5\">7♣</text><text x=\"183\" y=\"101\" font-size=\"9.5\">8♣</text><text x=\"206\" y=\"101\" font-size=\"9.5\">9♣</text><text x=\"229\" y=\"101\" font-size=\"9.5\">10♣</text><text x=\"252\" y=\"101\" font-size=\"9.5\">J♣</text><text x=\"275\" y=\"101\" font-size=\"9.5\">Q♣</text><text x=\"298\" y=\"101\" font-size=\"9.5\">K♣</text><text x=\"160\" y=\"125\" font-size=\"10.5\" fill=\"#14774a\">the 52 sample points</text></svg>"
     },
     {
      "t": "ans",
      "x": "52"
     }
    ]
   },
   {
    "h": "(b)",
    "blocks": [
     {
      "t": "p",
      "x": "There is only one ace of spades."
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"134\" viewBox=\"0 0 320 134\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"134\" fill=\"#fff\"/><rect x=\"10.5\" y=\"6\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M10.5 6h299M10.5 32h299M10.5 58h299M10.5 84h299M10.5 110h299M10.5 6v104M33.5 6v104M56.5 6v104M79.5 6v104M102.5 6v104M125.5 6v104M148.5 6v104M171.5 6v104M194.5 6v104M217.5 6v104M240.5 6v104M263.5 6v104M286.5 6v104M309.5 6v104\" fill=\"none\" stroke=\"#888\"/><text x=\"22\" y=\"23\" font-size=\"9.5\">A♠</text><text x=\"45\" y=\"23\" font-size=\"9.5\">2♠</text><text x=\"68\" y=\"23\" font-size=\"9.5\">3♠</text><text x=\"91\" y=\"23\" font-size=\"9.5\">4♠</text><text x=\"114\" y=\"23\" font-size=\"9.5\">5♠</text><text x=\"137\" y=\"23\" font-size=\"9.5\">6♠</text><text x=\"160\" y=\"23\" font-size=\"9.5\">7♠</text><text x=\"183\" y=\"23\" font-size=\"9.5\">8♠</text><text x=\"206\" y=\"23\" font-size=\"9.5\">9♠</text><text x=\"229\" y=\"23\" font-size=\"9.5\">10♠</text><text x=\"252\" y=\"23\" font-size=\"9.5\">J♠</text><text x=\"275\" y=\"23\" font-size=\"9.5\">Q♠</text><text x=\"298\" y=\"23\" font-size=\"9.5\">K♠</text><text x=\"22\" y=\"49\" font-size=\"9.5\">A♥</text><text x=\"45\" y=\"49\" font-size=\"9.5\">2♥</text><text x=\"68\" y=\"49\" font-size=\"9.5\">3♥</text><text x=\"91\" y=\"49\" font-size=\"9.5\">4♥</text><text x=\"114\" y=\"49\" font-size=\"9.5\">5♥</text><text x=\"137\" y=\"49\" font-size=\"9.5\">6♥</text><text x=\"160\" y=\"49\" font-size=\"9.5\">7♥</text><text x=\"183\" y=\"49\" font-size=\"9.5\">8♥</text><text x=\"206\" y=\"49\" font-size=\"9.5\">9♥</text><text x=\"229\" y=\"49\" font-size=\"9.5\">10♥</text><text x=\"252\" y=\"49\" font-size=\"9.5\">J♥</text><text x=\"275\" y=\"49\" font-size=\"9.5\">Q♥</text><text x=\"298\" y=\"49\" font-size=\"9.5\">K♥</text><text x=\"22\" y=\"75\" font-size=\"9.5\">A♦</text><text x=\"45\" y=\"75\" font-size=\"9.5\">2♦</text><text x=\"68\" y=\"75\" font-size=\"9.5\">3♦</text><text x=\"91\" y=\"75\" font-size=\"9.5\">4♦</text><text x=\"114\" y=\"75\" font-size=\"9.5\">5♦</text><text x=\"137\" y=\"75\" font-size=\"9.5\">6♦</text><text x=\"160\" y=\"75\" font-size=\"9.5\">7♦</text><text x=\"183\" y=\"75\" font-size=\"9.5\">8♦</text><text x=\"206\" y=\"75\" font-size=\"9.5\">9♦</text><text x=\"229\" y=\"75\" font-size=\"9.5\">10♦</text><text x=\"252\" y=\"75\" font-size=\"9.5\">J♦</text><text x=\"275\" y=\"75\" font-size=\"9.5\">Q♦</text><text x=\"298\" y=\"75\" font-size=\"9.5\">K♦</text><text x=\"22\" y=\"101\" font-size=\"9.5\">A♣</text><text x=\"45\" y=\"101\" font-size=\"9.5\">2♣</text><text x=\"68\" y=\"101\" font-size=\"9.5\">3♣</text><text x=\"91\" y=\"101\" font-size=\"9.5\">4♣</text><text x=\"114\" y=\"101\" font-size=\"9.5\">5♣</text><text x=\"137\" y=\"101\" font-size=\"9.5\">6♣</text><text x=\"160\" y=\"101\" font-size=\"9.5\">7♣</text><text x=\"183\" y=\"101\" font-size=\"9.5\">8♣</text><text x=\"206\" y=\"101\" font-size=\"9.5\">9♣</text><text x=\"229\" y=\"101\" font-size=\"9.5\">10♣</text><text x=\"252\" y=\"101\" font-size=\"9.5\">J♣</text><text x=\"275\" y=\"101\" font-size=\"9.5\">Q♣</text><text x=\"298\" y=\"101\" font-size=\"9.5\">K♣</text><text x=\"160\" y=\"125\" font-size=\"10.5\" fill=\"#14774a\">ace of spades</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{1|52}}"
     }
    ]
   },
   {
    "h": "(c)(i)",
    "blocks": [
     {
      "t": "p",
      "x": "There are 4 aces: {{4|52}}"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"134\" viewBox=\"0 0 320 134\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"134\" fill=\"#fff\"/><rect x=\"10.5\" y=\"6\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"10.5\" y=\"32\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"10.5\" y=\"58\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"10.5\" y=\"84\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M10.5 6h299M10.5 32h299M10.5 58h299M10.5 84h299M10.5 110h299M10.5 6v104M33.5 6v104M56.5 6v104M79.5 6v104M102.5 6v104M125.5 6v104M148.5 6v104M171.5 6v104M194.5 6v104M217.5 6v104M240.5 6v104M263.5 6v104M286.5 6v104M309.5 6v104\" fill=\"none\" stroke=\"#888\"/><text x=\"22\" y=\"23\" font-size=\"9.5\">A♠</text><text x=\"45\" y=\"23\" font-size=\"9.5\">2♠</text><text x=\"68\" y=\"23\" font-size=\"9.5\">3♠</text><text x=\"91\" y=\"23\" font-size=\"9.5\">4♠</text><text x=\"114\" y=\"23\" font-size=\"9.5\">5♠</text><text x=\"137\" y=\"23\" font-size=\"9.5\">6♠</text><text x=\"160\" y=\"23\" font-size=\"9.5\">7♠</text><text x=\"183\" y=\"23\" font-size=\"9.5\">8♠</text><text x=\"206\" y=\"23\" font-size=\"9.5\">9♠</text><text x=\"229\" y=\"23\" font-size=\"9.5\">10♠</text><text x=\"252\" y=\"23\" font-size=\"9.5\">J♠</text><text x=\"275\" y=\"23\" font-size=\"9.5\">Q♠</text><text x=\"298\" y=\"23\" font-size=\"9.5\">K♠</text><text x=\"22\" y=\"49\" font-size=\"9.5\">A♥</text><text x=\"45\" y=\"49\" font-size=\"9.5\">2♥</text><text x=\"68\" y=\"49\" font-size=\"9.5\">3♥</text><text x=\"91\" y=\"49\" font-size=\"9.5\">4♥</text><text x=\"114\" y=\"49\" font-size=\"9.5\">5♥</text><text x=\"137\" y=\"49\" font-size=\"9.5\">6♥</text><text x=\"160\" y=\"49\" font-size=\"9.5\">7♥</text><text x=\"183\" y=\"49\" font-size=\"9.5\">8♥</text><text x=\"206\" y=\"49\" font-size=\"9.5\">9♥</text><text x=\"229\" y=\"49\" font-size=\"9.5\">10♥</text><text x=\"252\" y=\"49\" font-size=\"9.5\">J♥</text><text x=\"275\" y=\"49\" font-size=\"9.5\">Q♥</text><text x=\"298\" y=\"49\" font-size=\"9.5\">K♥</text><text x=\"22\" y=\"75\" font-size=\"9.5\">A♦</text><text x=\"45\" y=\"75\" font-size=\"9.5\">2♦</text><text x=\"68\" y=\"75\" font-size=\"9.5\">3♦</text><text x=\"91\" y=\"75\" font-size=\"9.5\">4♦</text><text x=\"114\" y=\"75\" font-size=\"9.5\">5♦</text><text x=\"137\" y=\"75\" font-size=\"9.5\">6♦</text><text x=\"160\" y=\"75\" font-size=\"9.5\">7♦</text><text x=\"183\" y=\"75\" font-size=\"9.5\">8♦</text><text x=\"206\" y=\"75\" font-size=\"9.5\">9♦</text><text x=\"229\" y=\"75\" font-size=\"9.5\">10♦</text><text x=\"252\" y=\"75\" font-size=\"9.5\">J♦</text><text x=\"275\" y=\"75\" font-size=\"9.5\">Q♦</text><text x=\"298\" y=\"75\" font-size=\"9.5\">K♦</text><text x=\"22\" y=\"101\" font-size=\"9.5\">A♣</text><text x=\"45\" y=\"101\" font-size=\"9.5\">2♣</text><text x=\"68\" y=\"101\" font-size=\"9.5\">3♣</text><text x=\"91\" y=\"101\" font-size=\"9.5\">4♣</text><text x=\"114\" y=\"101\" font-size=\"9.5\">5♣</text><text x=\"137\" y=\"101\" font-size=\"9.5\">6♣</text><text x=\"160\" y=\"101\" font-size=\"9.5\">7♣</text><text x=\"183\" y=\"101\" font-size=\"9.5\">8♣</text><text x=\"206\" y=\"101\" font-size=\"9.5\">9♣</text><text x=\"229\" y=\"101\" font-size=\"9.5\">10♣</text><text x=\"252\" y=\"101\" font-size=\"9.5\">J♣</text><text x=\"275\" y=\"101\" font-size=\"9.5\">Q♣</text><text x=\"298\" y=\"101\" font-size=\"9.5\">K♣</text><text x=\"160\" y=\"125\" font-size=\"10.5\" fill=\"#14774a\">4 aces</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{1|13}}"
     }
    ]
   },
   {
    "h": "(c)(ii)",
    "blocks": [
     {
      "t": "p",
      "x": "Spades and clubs are black: {{26|52}}"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"134\" viewBox=\"0 0 320 134\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"134\" fill=\"#fff\"/><rect x=\"10.5\" y=\"6\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"33.5\" y=\"6\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"56.5\" y=\"6\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"79.5\" y=\"6\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"102.5\" y=\"6\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"125.5\" y=\"6\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"148.5\" y=\"6\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"171.5\" y=\"6\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"194.5\" y=\"6\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"217.5\" y=\"6\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"240.5\" y=\"6\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"263.5\" y=\"6\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"286.5\" y=\"6\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"10.5\" y=\"84\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"33.5\" y=\"84\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"56.5\" y=\"84\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"79.5\" y=\"84\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"102.5\" y=\"84\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"125.5\" y=\"84\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"148.5\" y=\"84\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"171.5\" y=\"84\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"194.5\" y=\"84\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"217.5\" y=\"84\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"240.5\" y=\"84\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"263.5\" y=\"84\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"286.5\" y=\"84\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M10.5 6h299M10.5 32h299M10.5 58h299M10.5 84h299M10.5 110h299M10.5 6v104M33.5 6v104M56.5 6v104M79.5 6v104M102.5 6v104M125.5 6v104M148.5 6v104M171.5 6v104M194.5 6v104M217.5 6v104M240.5 6v104M263.5 6v104M286.5 6v104M309.5 6v104\" fill=\"none\" stroke=\"#888\"/><text x=\"22\" y=\"23\" font-size=\"9.5\">A♠</text><text x=\"45\" y=\"23\" font-size=\"9.5\">2♠</text><text x=\"68\" y=\"23\" font-size=\"9.5\">3♠</text><text x=\"91\" y=\"23\" font-size=\"9.5\">4♠</text><text x=\"114\" y=\"23\" font-size=\"9.5\">5♠</text><text x=\"137\" y=\"23\" font-size=\"9.5\">6♠</text><text x=\"160\" y=\"23\" font-size=\"9.5\">7♠</text><text x=\"183\" y=\"23\" font-size=\"9.5\">8♠</text><text x=\"206\" y=\"23\" font-size=\"9.5\">9♠</text><text x=\"229\" y=\"23\" font-size=\"9.5\">10♠</text><text x=\"252\" y=\"23\" font-size=\"9.5\">J♠</text><text x=\"275\" y=\"23\" font-size=\"9.5\">Q♠</text><text x=\"298\" y=\"23\" font-size=\"9.5\">K♠</text><text x=\"22\" y=\"49\" font-size=\"9.5\">A♥</text><text x=\"45\" y=\"49\" font-size=\"9.5\">2♥</text><text x=\"68\" y=\"49\" font-size=\"9.5\">3♥</text><text x=\"91\" y=\"49\" font-size=\"9.5\">4♥</text><text x=\"114\" y=\"49\" font-size=\"9.5\">5♥</text><text x=\"137\" y=\"49\" font-size=\"9.5\">6♥</text><text x=\"160\" y=\"49\" font-size=\"9.5\">7♥</text><text x=\"183\" y=\"49\" font-size=\"9.5\">8♥</text><text x=\"206\" y=\"49\" font-size=\"9.5\">9♥</text><text x=\"229\" y=\"49\" font-size=\"9.5\">10♥</text><text x=\"252\" y=\"49\" font-size=\"9.5\">J♥</text><text x=\"275\" y=\"49\" font-size=\"9.5\">Q♥</text><text x=\"298\" y=\"49\" font-size=\"9.5\">K♥</text><text x=\"22\" y=\"75\" font-size=\"9.5\">A♦</text><text x=\"45\" y=\"75\" font-size=\"9.5\">2♦</text><text x=\"68\" y=\"75\" font-size=\"9.5\">3♦</text><text x=\"91\" y=\"75\" font-size=\"9.5\">4♦</text><text x=\"114\" y=\"75\" font-size=\"9.5\">5♦</text><text x=\"137\" y=\"75\" font-size=\"9.5\">6♦</text><text x=\"160\" y=\"75\" font-size=\"9.5\">7♦</text><text x=\"183\" y=\"75\" font-size=\"9.5\">8♦</text><text x=\"206\" y=\"75\" font-size=\"9.5\">9♦</text><text x=\"229\" y=\"75\" font-size=\"9.5\">10♦</text><text x=\"252\" y=\"75\" font-size=\"9.5\">J♦</text><text x=\"275\" y=\"75\" font-size=\"9.5\">Q♦</text><text x=\"298\" y=\"75\" font-size=\"9.5\">K♦</text><text x=\"22\" y=\"101\" font-size=\"9.5\">A♣</text><text x=\"45\" y=\"101\" font-size=\"9.5\">2♣</text><text x=\"68\" y=\"101\" font-size=\"9.5\">3♣</text><text x=\"91\" y=\"101\" font-size=\"9.5\">4♣</text><text x=\"114\" y=\"101\" font-size=\"9.5\">5♣</text><text x=\"137\" y=\"101\" font-size=\"9.5\">6♣</text><text x=\"160\" y=\"101\" font-size=\"9.5\">7♣</text><text x=\"183\" y=\"101\" font-size=\"9.5\">8♣</text><text x=\"206\" y=\"101\" font-size=\"9.5\">9♣</text><text x=\"229\" y=\"101\" font-size=\"9.5\">10♣</text><text x=\"252\" y=\"101\" font-size=\"9.5\">J♣</text><text x=\"275\" y=\"101\" font-size=\"9.5\">Q♣</text><text x=\"298\" y=\"101\" font-size=\"9.5\">K♣</text><text x=\"160\" y=\"125\" font-size=\"10.5\" fill=\"#14774a\">26 black cards</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{1|2}}"
     }
    ]
   }
  ]
 },
 "m11c14-2-5": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Exercise 14.2",
  "no": "5",
  "q": "A fair coin with 1 marked on one face and 6 on the other, and a fair die, are tossed together. Find the probability that the sum of the numbers is (i) 3 (ii) 12.",
  "parts": [
   {
    "h": "(i)",
    "blocks": [
     {
      "t": "p",
      "x": "12 outcomes (coin, die)."
     },
     {
      "t": "p",
      "x": "Sum 3 only from (1, 2)."
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"82\" viewBox=\"0 0 320 82\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"82\" fill=\"#fff\"/><rect x=\"58\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M7 6h306M7 32h306M7 58h306M7 6v52M58 6v52M109 6v52M160 6v52M211 6v52M262 6v52M313 6v52\" fill=\"none\" stroke=\"#888\"/><text x=\"32.5\" y=\"23\">1,1</text><text x=\"83.5\" y=\"23\">1,2</text><text x=\"134.5\" y=\"23\">1,3</text><text x=\"185.5\" y=\"23\">1,4</text><text x=\"236.5\" y=\"23\">1,5</text><text x=\"287.5\" y=\"23\">1,6</text><text x=\"32.5\" y=\"49\">6,1</text><text x=\"83.5\" y=\"49\">6,2</text><text x=\"134.5\" y=\"49\">6,3</text><text x=\"185.5\" y=\"49\">6,4</text><text x=\"236.5\" y=\"49\">6,5</text><text x=\"287.5\" y=\"49\">6,6</text><text x=\"160\" y=\"73\" font-size=\"10.5\" fill=\"#14774a\">(coin, die): sum 3</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{1|12}}"
     }
    ]
   },
   {
    "h": "(ii)",
    "blocks": [
     {
      "t": "p",
      "x": "Sum 12 only from (6, 6)."
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"82\" viewBox=\"0 0 320 82\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"82\" fill=\"#fff\"/><rect x=\"262\" y=\"32\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M7 6h306M7 32h306M7 58h306M7 6v52M58 6v52M109 6v52M160 6v52M211 6v52M262 6v52M313 6v52\" fill=\"none\" stroke=\"#888\"/><text x=\"32.5\" y=\"23\">1,1</text><text x=\"83.5\" y=\"23\">1,2</text><text x=\"134.5\" y=\"23\">1,3</text><text x=\"185.5\" y=\"23\">1,4</text><text x=\"236.5\" y=\"23\">1,5</text><text x=\"287.5\" y=\"23\">1,6</text><text x=\"32.5\" y=\"49\">6,1</text><text x=\"83.5\" y=\"49\">6,2</text><text x=\"134.5\" y=\"49\">6,3</text><text x=\"185.5\" y=\"49\">6,4</text><text x=\"236.5\" y=\"49\">6,5</text><text x=\"287.5\" y=\"49\">6,6</text><text x=\"160\" y=\"73\" font-size=\"10.5\" fill=\"#14774a\">(coin, die): sum 12</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{1|12}}"
     }
    ]
   }
  ]
 },
 "m11c14-2-6": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Exercise 14.2",
  "no": "6",
  "q": "There are four men and six women on a city council. If one member is selected at random for a committee, how likely is it that it is a woman?",
  "blocks": [
   {
    "t": "p",
    "x": "Total members = 10, women = 6"
   },
   {
    "t": "p",
    "x": "P = {{6|10}}"
   },
   {
    "t": "fig",
    "pub": true,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"82\" viewBox=\"0 0 320 82\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"82\" fill=\"#fff\"/><rect x=\"253\" y=\"6\" width=\"62\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"5\" y=\"32\" width=\"62\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"67\" y=\"32\" width=\"62\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"129\" y=\"32\" width=\"62\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"191\" y=\"32\" width=\"62\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"253\" y=\"32\" width=\"62\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M5 6h310M5 32h310M5 58h310M5 6v52M67 6v52M129 6v52M191 6v52M253 6v52M315 6v52\" fill=\"none\" stroke=\"#888\"/><text x=\"36\" y=\"23\">M1</text><text x=\"98\" y=\"23\">M2</text><text x=\"160\" y=\"23\">M3</text><text x=\"222\" y=\"23\">M4</text><text x=\"284\" y=\"23\">W1</text><text x=\"36\" y=\"49\">W2</text><text x=\"98\" y=\"49\">W3</text><text x=\"160\" y=\"49\">W4</text><text x=\"222\" y=\"49\">W5</text><text x=\"284\" y=\"49\">W6</text><text x=\"160\" y=\"73\" font-size=\"10.5\" fill=\"#14774a\">6 women out of 10 members</text></svg>"
   },
   {
    "t": "ans",
    "x": "{{3|5}}"
   }
  ]
 },
 "m11c14-2-7": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Exercise 14.2",
  "no": "7",
  "q": "A fair coin is tossed four times. A person wins Re 1 for each head and loses Rs 1.50 for each tail. Find the different amounts of money possible after four tosses and the probability of each.",
  "blocks": [
   {
    "t": "p",
    "x": "16 equally likely outcomes."
   },
   {
    "t": "p",
    "x": "4 H: gain Rs 4.00, P = {{1|16}}"
   },
   {
    "t": "p",
    "x": "3 H, 1 T: gain Rs 1.50, P = {{1|4}}"
   },
   {
    "t": "p",
    "x": "2 H, 2 T: loss Re 1.00, P = {{3|8}}"
   },
   {
    "t": "p",
    "x": "1 H, 3 T: loss Rs 3.50, P = {{1|4}}"
   },
   {
    "t": "p",
    "x": "4 T: loss Rs 6.00, P = {{1|16}}"
   },
   {
    "t": "fig",
    "pub": true,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"134\" viewBox=\"0 0 320 134\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"134\" fill=\"#fff\"/><rect x=\"32\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"96\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"160\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"224\" y=\"6\" width=\"64\" height=\"26\" fill=\"#e2d3ee\"/><rect x=\"32\" y=\"32\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"96\" y=\"32\" width=\"64\" height=\"26\" fill=\"#e2d3ee\"/><rect x=\"160\" y=\"32\" width=\"64\" height=\"26\" fill=\"#e2d3ee\"/><rect x=\"32\" y=\"58\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"96\" y=\"58\" width=\"64\" height=\"26\" fill=\"#e2d3ee\"/><rect x=\"160\" y=\"58\" width=\"64\" height=\"26\" fill=\"#e2d3ee\"/><rect x=\"32\" y=\"84\" width=\"64\" height=\"26\" fill=\"#e2d3ee\"/><path d=\"M32 6h256M32 32h256M32 58h256M32 84h256M32 110h256M32 6v104M96 6v104M160 6v104M224 6v104M288 6v104\" fill=\"none\" stroke=\"#888\"/><text x=\"64\" y=\"23\">HHHH</text><text x=\"128\" y=\"23\">HHHT</text><text x=\"192\" y=\"23\">HHTH</text><text x=\"256\" y=\"23\">HHTT</text><text x=\"64\" y=\"49\">HTHH</text><text x=\"128\" y=\"49\">HTHT</text><text x=\"192\" y=\"49\">HTTH</text><text x=\"256\" y=\"49\">HTTT</text><text x=\"64\" y=\"75\">THHH</text><text x=\"128\" y=\"75\">THHT</text><text x=\"192\" y=\"75\">THTH</text><text x=\"256\" y=\"75\">THTT</text><text x=\"64\" y=\"101\">TTHH</text><text x=\"128\" y=\"101\">TTHT</text><text x=\"192\" y=\"101\">TTTH</text><text x=\"256\" y=\"101\">TTTT</text><text x=\"160\" y=\"125\" font-size=\"10.5\" fill=\"#14774a\">green: gain; purple: loss of Re 1</text></svg>"
   },
   {
    "t": "ans",
    "x": "Rs 4 gain (1/16), Rs 1.50 gain (1/4), Re 1 loss (3/8), Rs 3.50 loss (1/4), Rs 6 loss (1/16)"
   }
  ]
 },
 "m11c14-2-8": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Exercise 14.2",
  "no": "8",
  "q": "Three coins are tossed once. Find the probability of getting: (i) 3 heads (ii) 2 heads (iii) at least 2 heads (iv) at most 2 heads (v) no head (vi) 3 tails (vii) exactly 2 tails (viii) no tail (ix) at most 2 tails.",
  "parts": [
   {
    "h": "(i)",
    "blocks": [
     {
      "t": "p",
      "x": "3 heads: 1 of 8 outcomes"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"82\" viewBox=\"0 0 320 82\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"82\" fill=\"#fff\"/><rect x=\"32\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M32 6h256M32 32h256M32 58h256M32 6v52M96 6v52M160 6v52M224 6v52M288 6v52\" fill=\"none\" stroke=\"#888\"/><text x=\"64\" y=\"23\">HHH</text><text x=\"128\" y=\"23\">HHT</text><text x=\"192\" y=\"23\">HTH</text><text x=\"256\" y=\"23\">HTT</text><text x=\"64\" y=\"49\">THH</text><text x=\"128\" y=\"49\">THT</text><text x=\"192\" y=\"49\">TTH</text><text x=\"256\" y=\"49\">TTT</text><text x=\"160\" y=\"73\" font-size=\"10.5\" fill=\"#14774a\">3 heads</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{1|8}}"
     }
    ]
   },
   {
    "h": "(ii)",
    "blocks": [
     {
      "t": "p",
      "x": "2 heads: 3 of 8 outcomes"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"82\" viewBox=\"0 0 320 82\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"82\" fill=\"#fff\"/><rect x=\"96\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"160\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"32\" y=\"32\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M32 6h256M32 32h256M32 58h256M32 6v52M96 6v52M160 6v52M224 6v52M288 6v52\" fill=\"none\" stroke=\"#888\"/><text x=\"64\" y=\"23\">HHH</text><text x=\"128\" y=\"23\">HHT</text><text x=\"192\" y=\"23\">HTH</text><text x=\"256\" y=\"23\">HTT</text><text x=\"64\" y=\"49\">THH</text><text x=\"128\" y=\"49\">THT</text><text x=\"192\" y=\"49\">TTH</text><text x=\"256\" y=\"49\">TTT</text><text x=\"160\" y=\"73\" font-size=\"10.5\" fill=\"#14774a\">2 heads</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{3|8}}"
     }
    ]
   },
   {
    "h": "(iii)",
    "blocks": [
     {
      "t": "p",
      "x": "at least 2 heads: 4 of 8 outcomes"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"82\" viewBox=\"0 0 320 82\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"82\" fill=\"#fff\"/><rect x=\"32\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"96\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"160\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"32\" y=\"32\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M32 6h256M32 32h256M32 58h256M32 6v52M96 6v52M160 6v52M224 6v52M288 6v52\" fill=\"none\" stroke=\"#888\"/><text x=\"64\" y=\"23\">HHH</text><text x=\"128\" y=\"23\">HHT</text><text x=\"192\" y=\"23\">HTH</text><text x=\"256\" y=\"23\">HTT</text><text x=\"64\" y=\"49\">THH</text><text x=\"128\" y=\"49\">THT</text><text x=\"192\" y=\"49\">TTH</text><text x=\"256\" y=\"49\">TTT</text><text x=\"160\" y=\"73\" font-size=\"10.5\" fill=\"#14774a\">at least 2 heads</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{1|2}}"
     }
    ]
   },
   {
    "h": "(iv)",
    "blocks": [
     {
      "t": "p",
      "x": "at most 2 heads: 7 of 8 outcomes"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"82\" viewBox=\"0 0 320 82\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"82\" fill=\"#fff\"/><rect x=\"96\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"160\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"224\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"32\" y=\"32\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"96\" y=\"32\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"160\" y=\"32\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"224\" y=\"32\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M32 6h256M32 32h256M32 58h256M32 6v52M96 6v52M160 6v52M224 6v52M288 6v52\" fill=\"none\" stroke=\"#888\"/><text x=\"64\" y=\"23\">HHH</text><text x=\"128\" y=\"23\">HHT</text><text x=\"192\" y=\"23\">HTH</text><text x=\"256\" y=\"23\">HTT</text><text x=\"64\" y=\"49\">THH</text><text x=\"128\" y=\"49\">THT</text><text x=\"192\" y=\"49\">TTH</text><text x=\"256\" y=\"49\">TTT</text><text x=\"160\" y=\"73\" font-size=\"10.5\" fill=\"#14774a\">at most 2 heads</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{7|8}}"
     }
    ]
   },
   {
    "h": "(v)",
    "blocks": [
     {
      "t": "p",
      "x": "no head: 1 of 8 outcomes"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"82\" viewBox=\"0 0 320 82\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"82\" fill=\"#fff\"/><rect x=\"224\" y=\"32\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M32 6h256M32 32h256M32 58h256M32 6v52M96 6v52M160 6v52M224 6v52M288 6v52\" fill=\"none\" stroke=\"#888\"/><text x=\"64\" y=\"23\">HHH</text><text x=\"128\" y=\"23\">HHT</text><text x=\"192\" y=\"23\">HTH</text><text x=\"256\" y=\"23\">HTT</text><text x=\"64\" y=\"49\">THH</text><text x=\"128\" y=\"49\">THT</text><text x=\"192\" y=\"49\">TTH</text><text x=\"256\" y=\"49\">TTT</text><text x=\"160\" y=\"73\" font-size=\"10.5\" fill=\"#14774a\">no head</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{1|8}}"
     }
    ]
   },
   {
    "h": "(vi)",
    "blocks": [
     {
      "t": "p",
      "x": "3 tails: 1 of 8 outcomes"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"82\" viewBox=\"0 0 320 82\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"82\" fill=\"#fff\"/><rect x=\"224\" y=\"32\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M32 6h256M32 32h256M32 58h256M32 6v52M96 6v52M160 6v52M224 6v52M288 6v52\" fill=\"none\" stroke=\"#888\"/><text x=\"64\" y=\"23\">HHH</text><text x=\"128\" y=\"23\">HHT</text><text x=\"192\" y=\"23\">HTH</text><text x=\"256\" y=\"23\">HTT</text><text x=\"64\" y=\"49\">THH</text><text x=\"128\" y=\"49\">THT</text><text x=\"192\" y=\"49\">TTH</text><text x=\"256\" y=\"49\">TTT</text><text x=\"160\" y=\"73\" font-size=\"10.5\" fill=\"#14774a\">3 tails</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{1|8}}"
     }
    ]
   },
   {
    "h": "(vii)",
    "blocks": [
     {
      "t": "p",
      "x": "exactly 2 tails: 3 of 8 outcomes"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"82\" viewBox=\"0 0 320 82\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"82\" fill=\"#fff\"/><rect x=\"224\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"96\" y=\"32\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"160\" y=\"32\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M32 6h256M32 32h256M32 58h256M32 6v52M96 6v52M160 6v52M224 6v52M288 6v52\" fill=\"none\" stroke=\"#888\"/><text x=\"64\" y=\"23\">HHH</text><text x=\"128\" y=\"23\">HHT</text><text x=\"192\" y=\"23\">HTH</text><text x=\"256\" y=\"23\">HTT</text><text x=\"64\" y=\"49\">THH</text><text x=\"128\" y=\"49\">THT</text><text x=\"192\" y=\"49\">TTH</text><text x=\"256\" y=\"49\">TTT</text><text x=\"160\" y=\"73\" font-size=\"10.5\" fill=\"#14774a\">exactly 2 tails</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{3|8}}"
     }
    ]
   },
   {
    "h": "(viii)",
    "blocks": [
     {
      "t": "p",
      "x": "no tail: 1 of 8 outcomes"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"82\" viewBox=\"0 0 320 82\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"82\" fill=\"#fff\"/><rect x=\"32\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M32 6h256M32 32h256M32 58h256M32 6v52M96 6v52M160 6v52M224 6v52M288 6v52\" fill=\"none\" stroke=\"#888\"/><text x=\"64\" y=\"23\">HHH</text><text x=\"128\" y=\"23\">HHT</text><text x=\"192\" y=\"23\">HTH</text><text x=\"256\" y=\"23\">HTT</text><text x=\"64\" y=\"49\">THH</text><text x=\"128\" y=\"49\">THT</text><text x=\"192\" y=\"49\">TTH</text><text x=\"256\" y=\"49\">TTT</text><text x=\"160\" y=\"73\" font-size=\"10.5\" fill=\"#14774a\">no tail</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{1|8}}"
     }
    ]
   },
   {
    "h": "(ix)",
    "blocks": [
     {
      "t": "p",
      "x": "at most 2 tails: 7 of 8 outcomes"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"82\" viewBox=\"0 0 320 82\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"82\" fill=\"#fff\"/><rect x=\"32\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"96\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"160\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"224\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"32\" y=\"32\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"96\" y=\"32\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"160\" y=\"32\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M32 6h256M32 32h256M32 58h256M32 6v52M96 6v52M160 6v52M224 6v52M288 6v52\" fill=\"none\" stroke=\"#888\"/><text x=\"64\" y=\"23\">HHH</text><text x=\"128\" y=\"23\">HHT</text><text x=\"192\" y=\"23\">HTH</text><text x=\"256\" y=\"23\">HTT</text><text x=\"64\" y=\"49\">THH</text><text x=\"128\" y=\"49\">THT</text><text x=\"192\" y=\"49\">TTH</text><text x=\"256\" y=\"49\">TTT</text><text x=\"160\" y=\"73\" font-size=\"10.5\" fill=\"#14774a\">at most 2 tails</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{7|8}}"
     }
    ]
   }
  ]
 },
 "m11c14-2-9": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Exercise 14.2",
  "no": "9",
  "q": "If 2/11 is the probability of an event A, what is the probability of the event \"not A\"?",
  "blocks": [
   {
    "t": "p",
    "x": "P(not A) = 1 – P(A)"
   },
   {
    "t": "p",
    "x": "= 1 – {{2|11}}"
   },
   {
    "t": "fig",
    "pub": true,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"62\" y=\"6\" width=\"28\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"90\" y=\"6\" width=\"28\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"118\" y=\"6\" width=\"28\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"146\" y=\"6\" width=\"28\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"174\" y=\"6\" width=\"28\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"202\" y=\"6\" width=\"28\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"230\" y=\"6\" width=\"28\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"258\" y=\"6\" width=\"28\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"286\" y=\"6\" width=\"28\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M6 6h308M6 32h308M6 6v26M34 6v26M62 6v26M90 6v26M118 6v26M146 6v26M174 6v26M202 6v26M230 6v26M258 6v26M286 6v26M314 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"20\" y=\"23\" font-size=\"9.5\">1</text><text x=\"48\" y=\"23\" font-size=\"9.5\">2</text><text x=\"76\" y=\"23\" font-size=\"9.5\">3</text><text x=\"104\" y=\"23\" font-size=\"9.5\">4</text><text x=\"132\" y=\"23\" font-size=\"9.5\">5</text><text x=\"160\" y=\"23\" font-size=\"9.5\">6</text><text x=\"188\" y=\"23\" font-size=\"9.5\">7</text><text x=\"216\" y=\"23\" font-size=\"9.5\">8</text><text x=\"244\" y=\"23\" font-size=\"9.5\">9</text><text x=\"272\" y=\"23\" font-size=\"9.5\">10</text><text x=\"300\" y=\"23\" font-size=\"9.5\">11</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">11 equal parts: A = 2 (white), not A = 9 (shaded)</text></svg>"
   },
   {
    "t": "ans",
    "x": "{{9|11}}"
   }
  ]
 },
 "m11c14-2-10": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Exercise 14.2",
  "no": "10",
  "q": "A letter is chosen at random from the word 'ASSASSINATION'. Find the probability that the letter is (i) a vowel (ii) a consonant.",
  "parts": [
   {
    "h": "(i)",
    "blocks": [
     {
      "t": "p",
      "x": "13 letters; vowels: A, A, I, A, I, O = 6"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"82\" viewBox=\"0 0 320 82\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"82\" fill=\"#fff\"/><rect x=\"6\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"270\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"50\" y=\"32\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"138\" y=\"32\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"182\" y=\"32\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M6 6h308M6 32h308M6 58h264M6 6v52M50 6v52M94 6v52M138 6v52M182 6v52M226 6v52M270 6v52M314 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"28\" y=\"23\">A</text><text x=\"72\" y=\"23\">S</text><text x=\"116\" y=\"23\">S</text><text x=\"160\" y=\"23\">A</text><text x=\"204\" y=\"23\">S</text><text x=\"248\" y=\"23\">S</text><text x=\"292\" y=\"23\">I</text><text x=\"28\" y=\"49\">N</text><text x=\"72\" y=\"49\">A</text><text x=\"116\" y=\"49\">T</text><text x=\"160\" y=\"49\">I</text><text x=\"204\" y=\"49\">O</text><text x=\"248\" y=\"49\">N</text><text x=\"160\" y=\"73\" font-size=\"10.5\" fill=\"#14774a\">6 vowels</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{6|13}}"
     }
    ]
   },
   {
    "h": "(ii)",
    "blocks": [
     {
      "t": "p",
      "x": "Consonants: 13 – 6 = 7"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"82\" viewBox=\"0 0 320 82\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"82\" fill=\"#fff\"/><rect x=\"50\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"94\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"182\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"226\" y=\"6\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"6\" y=\"32\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"94\" y=\"32\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"226\" y=\"32\" width=\"44\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M6 6h308M6 32h308M6 58h264M6 6v52M50 6v52M94 6v52M138 6v52M182 6v52M226 6v52M270 6v52M314 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"28\" y=\"23\">A</text><text x=\"72\" y=\"23\">S</text><text x=\"116\" y=\"23\">S</text><text x=\"160\" y=\"23\">A</text><text x=\"204\" y=\"23\">S</text><text x=\"248\" y=\"23\">S</text><text x=\"292\" y=\"23\">I</text><text x=\"28\" y=\"49\">N</text><text x=\"72\" y=\"49\">A</text><text x=\"116\" y=\"49\">T</text><text x=\"160\" y=\"49\">I</text><text x=\"204\" y=\"49\">O</text><text x=\"248\" y=\"49\">N</text><text x=\"160\" y=\"73\" font-size=\"10.5\" fill=\"#14774a\">7 consonants</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{7|13}}"
     }
    ]
   }
  ]
 },
 "m11c14-2-11": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Exercise 14.2",
  "no": "11",
  "q": "In a lottery, a person chooses six different natural numbers from 1 to 20. If they match the six numbers fixed by the committee, he wins. What is the probability of winning?",
  "blocks": [
   {
    "t": "p",
    "x": "Order does not matter."
   },
   {
    "t": "p",
    "x": "Total choices = ²⁰C₆ = 38760"
   },
   {
    "t": "p",
    "x": "Only one choice wins."
   },
   {
    "t": "fig",
    "pub": true,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"82\" viewBox=\"0 0 320 82\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"82\" fill=\"#fff\"/><rect x=\"36\" y=\"6\" width=\"31\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"129\" y=\"6\" width=\"31\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"253\" y=\"6\" width=\"31\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"5\" y=\"32\" width=\"31\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"98\" y=\"32\" width=\"31\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"253\" y=\"32\" width=\"31\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M5 6h310M5 32h310M5 58h310M5 6v52M36 6v52M67 6v52M98 6v52M129 6v52M160 6v52M191 6v52M222 6v52M253 6v52M284 6v52M315 6v52\" fill=\"none\" stroke=\"#888\"/><text x=\"20.5\" y=\"23\" font-size=\"9.5\">1</text><text x=\"51.5\" y=\"23\" font-size=\"9.5\">2</text><text x=\"82.5\" y=\"23\" font-size=\"9.5\">3</text><text x=\"113.5\" y=\"23\" font-size=\"9.5\">4</text><text x=\"144.5\" y=\"23\" font-size=\"9.5\">5</text><text x=\"175.5\" y=\"23\" font-size=\"9.5\">6</text><text x=\"206.5\" y=\"23\" font-size=\"9.5\">7</text><text x=\"237.5\" y=\"23\" font-size=\"9.5\">8</text><text x=\"268.5\" y=\"23\" font-size=\"9.5\">9</text><text x=\"299.5\" y=\"23\" font-size=\"9.5\">10</text><text x=\"20.5\" y=\"49\" font-size=\"9.5\">11</text><text x=\"51.5\" y=\"49\" font-size=\"9.5\">12</text><text x=\"82.5\" y=\"49\" font-size=\"9.5\">13</text><text x=\"113.5\" y=\"49\" font-size=\"9.5\">14</text><text x=\"144.5\" y=\"49\" font-size=\"9.5\">15</text><text x=\"175.5\" y=\"49\" font-size=\"9.5\">16</text><text x=\"206.5\" y=\"49\" font-size=\"9.5\">17</text><text x=\"237.5\" y=\"49\" font-size=\"9.5\">18</text><text x=\"268.5\" y=\"49\" font-size=\"9.5\">19</text><text x=\"299.5\" y=\"49\" font-size=\"9.5\">20</text><text x=\"160\" y=\"73\" font-size=\"10.5\" fill=\"#14774a\">one winning set of 6 (sample shown)</text></svg>"
   },
   {
    "t": "ans",
    "x": "{{1|38760}}"
   }
  ]
 },
 "m11c14-2-12": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Exercise 14.2",
  "no": "12",
  "q": "Check whether P(A) and P(B) are consistently defined: (i) P(A) = 0.5, P(B) = 0.7, P(A ∩ B) = 0.6 (ii) P(A) = 0.5, P(B) = 0.4, P(A ∪ B) = 0.8.",
  "parts": [
   {
    "h": "(i)",
    "blocks": [
     {
      "t": "p",
      "x": "A ∩ B is part of A, so P(A ∩ B) ≤ P(A)."
     },
     {
      "t": "p",
      "x": "Here 0.6 > 0.5."
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"192\" viewBox=\"0 0 320 192\" role=\"img\" aria-label=\"Venn diagram of the two events\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"192\" fill=\"#fff\"/><rect x=\"20\" y=\"18\" width=\"280\" height=\"150\" fill=\"#fff\" stroke=\"#444\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"#fff\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"#fff\"/><path d=\"M160 40.8 A62 62 0 0 1 160 143.2 A62 62 0 0 1 160 40.8 Z\" fill=\"#bfe0d0\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#14774a\" stroke-width=\"1.6\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#7a3e9d\" stroke-width=\"1.6\"/><text x=\"72\" y=\"38\" font-size=\"13\" fill=\"#14774a\">A</text><text x=\"248\" y=\"38\" font-size=\"13\" fill=\"#7a3e9d\">B</text><text x=\"30\" y=\"32\" fill=\"#444\">S</text><text x=\"96\" y=\"96\" font-size=\"11.5\">–0.1</text><text x=\"160\" y=\"96\" font-size=\"11.5\">0.6</text><text x=\"224\" y=\"96\" font-size=\"11.5\">0.1</text><text x=\"284\" y=\"160\" font-size=\"11.5\"></text><text x=\"160\" y=\"182\" font-size=\"10.5\" fill=\"#14774a\">only A would be negative: impossible</text></svg>"
     },
     {
      "t": "ans",
      "x": "Not consistent"
     }
    ]
   },
   {
    "h": "(ii)",
    "blocks": [
     {
      "t": "p",
      "x": "P(A ∩ B) = 0.5 + 0.4 – 0.8 = 0.1"
     },
     {
      "t": "p",
      "x": "It is not more than P(A) or P(B)."
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"178\" viewBox=\"0 0 320 178\" role=\"img\" aria-label=\"Venn diagram of the two events\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"178\" fill=\"#fff\"/><rect x=\"20\" y=\"18\" width=\"280\" height=\"150\" fill=\"#fff\" stroke=\"#444\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"#bfe0d0\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"#bfe0d0\"/><path d=\"M160 40.8 A62 62 0 0 1 160 143.2 A62 62 0 0 1 160 40.8 Z\" fill=\"#bfe0d0\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#14774a\" stroke-width=\"1.6\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#7a3e9d\" stroke-width=\"1.6\"/><text x=\"72\" y=\"38\" font-size=\"13\" fill=\"#14774a\">A</text><text x=\"248\" y=\"38\" font-size=\"13\" fill=\"#7a3e9d\">B</text><text x=\"30\" y=\"32\" fill=\"#444\">S</text><text x=\"96\" y=\"96\" font-size=\"11.5\">0.4</text><text x=\"160\" y=\"96\" font-size=\"11.5\">0.1</text><text x=\"224\" y=\"96\" font-size=\"11.5\">0.3</text><text x=\"284\" y=\"160\" font-size=\"11.5\">0.2</text></svg>"
     },
     {
      "t": "ans",
      "x": "Consistent"
     }
    ]
   }
  ]
 },
 "m11c14-2-13": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Exercise 14.2",
  "no": "13",
  "q": "Fill in the blanks: (i) P(A) = 1/3, P(B) = 1/5, P(A ∩ B) = 1/15, P(A ∪ B) = ? (ii) P(A) = 0.35, P(B) = ?, P(A ∩ B) = 0.25, P(A ∪ B) = 0.6 (iii) P(A) = 0.5, P(B) = 0.35, P(A ∩ B) = ?, P(A ∪ B) = 0.7.",
  "parts": [
   {
    "h": "(i)",
    "blocks": [
     {
      "t": "p",
      "x": "P(A ∪ B) = {{1|3}} + {{1|5}} – {{1|15}}"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"178\" viewBox=\"0 0 320 178\" role=\"img\" aria-label=\"Venn diagram of the two events\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"178\" fill=\"#fff\"/><rect x=\"20\" y=\"18\" width=\"280\" height=\"150\" fill=\"#fff\" stroke=\"#444\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"#bfe0d0\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"#bfe0d0\"/><path d=\"M160 40.8 A62 62 0 0 1 160 143.2 A62 62 0 0 1 160 40.8 Z\" fill=\"#bfe0d0\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#14774a\" stroke-width=\"1.6\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#7a3e9d\" stroke-width=\"1.6\"/><text x=\"72\" y=\"38\" font-size=\"13\" fill=\"#14774a\">A</text><text x=\"248\" y=\"38\" font-size=\"13\" fill=\"#7a3e9d\">B</text><text x=\"30\" y=\"32\" fill=\"#444\">S</text><text x=\"96\" y=\"96\" font-size=\"11.5\">4/15</text><text x=\"160\" y=\"96\" font-size=\"11.5\">1/15</text><text x=\"224\" y=\"96\" font-size=\"11.5\">2/15</text><text x=\"284\" y=\"160\" font-size=\"11.5\">8/15</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{7|15}}"
     }
    ]
   },
   {
    "h": "(ii)",
    "blocks": [
     {
      "t": "p",
      "x": "0.6 = 0.35 + P(B) – 0.25"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"192\" viewBox=\"0 0 320 192\" role=\"img\" aria-label=\"Venn diagram of the two events\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"192\" fill=\"#fff\"/><rect x=\"20\" y=\"18\" width=\"280\" height=\"150\" fill=\"#fff\" stroke=\"#444\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"#fff\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"#bfe0d0\"/><path d=\"M160 40.8 A62 62 0 0 1 160 143.2 A62 62 0 0 1 160 40.8 Z\" fill=\"#bfe0d0\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#14774a\" stroke-width=\"1.6\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#7a3e9d\" stroke-width=\"1.6\"/><text x=\"72\" y=\"38\" font-size=\"13\" fill=\"#14774a\">A</text><text x=\"248\" y=\"38\" font-size=\"13\" fill=\"#7a3e9d\">B</text><text x=\"30\" y=\"32\" fill=\"#444\">S</text><text x=\"96\" y=\"96\" font-size=\"11.5\">0.10</text><text x=\"160\" y=\"96\" font-size=\"11.5\">0.25</text><text x=\"224\" y=\"96\" font-size=\"11.5\">0.25</text><text x=\"284\" y=\"160\" font-size=\"11.5\">0.40</text><text x=\"160\" y=\"182\" font-size=\"10.5\" fill=\"#14774a\">shaded: B</text></svg>"
     },
     {
      "t": "ans",
      "x": "P(B) = 0.5"
     }
    ]
   },
   {
    "h": "(iii)",
    "blocks": [
     {
      "t": "p",
      "x": "0.7 = 0.5 + 0.35 – P(A ∩ B)"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"192\" viewBox=\"0 0 320 192\" role=\"img\" aria-label=\"Venn diagram of the two events\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"192\" fill=\"#fff\"/><rect x=\"20\" y=\"18\" width=\"280\" height=\"150\" fill=\"#fff\" stroke=\"#444\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"#fff\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"#fff\"/><path d=\"M160 40.8 A62 62 0 0 1 160 143.2 A62 62 0 0 1 160 40.8 Z\" fill=\"#bfe0d0\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#14774a\" stroke-width=\"1.6\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#7a3e9d\" stroke-width=\"1.6\"/><text x=\"72\" y=\"38\" font-size=\"13\" fill=\"#14774a\">A</text><text x=\"248\" y=\"38\" font-size=\"13\" fill=\"#7a3e9d\">B</text><text x=\"30\" y=\"32\" fill=\"#444\">S</text><text x=\"96\" y=\"96\" font-size=\"11.5\">0.35</text><text x=\"160\" y=\"96\" font-size=\"11.5\">0.15</text><text x=\"224\" y=\"96\" font-size=\"11.5\">0.20</text><text x=\"284\" y=\"160\" font-size=\"11.5\">0.30</text><text x=\"160\" y=\"182\" font-size=\"10.5\" fill=\"#14774a\">shaded: A ∩ B</text></svg>"
     },
     {
      "t": "ans",
      "x": "P(A ∩ B) = 0.15"
     }
    ]
   }
  ]
 },
 "m11c14-2-14": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Exercise 14.2",
  "no": "14",
  "q": "Given P(A) = 3/5 and P(B) = 1/5, find P(A or B) if A and B are mutually exclusive.",
  "blocks": [
   {
    "t": "p",
    "x": "P(A ∪ B) = P(A) + P(B) = {{3|5}} + {{1|5}}"
   },
   {
    "t": "fig",
    "pub": true,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"192\" viewBox=\"0 0 320 192\" role=\"img\" aria-label=\"Venn diagram of the two events\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"192\" fill=\"#fff\"/><rect x=\"20\" y=\"18\" width=\"280\" height=\"150\" fill=\"#fff\" stroke=\"#444\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"#bfe0d0\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"#bfe0d0\"/><path d=\"M160 40.8 A62 62 0 0 1 160 143.2 A62 62 0 0 1 160 40.8 Z\" fill=\"#fff\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#14774a\" stroke-width=\"1.6\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#7a3e9d\" stroke-width=\"1.6\"/><text x=\"72\" y=\"38\" font-size=\"13\" fill=\"#14774a\">A</text><text x=\"248\" y=\"38\" font-size=\"13\" fill=\"#7a3e9d\">B</text><text x=\"30\" y=\"32\" fill=\"#444\">S</text><text x=\"96\" y=\"96\" font-size=\"11.5\">3/5</text><text x=\"160\" y=\"96\" font-size=\"11.5\">0</text><text x=\"224\" y=\"96\" font-size=\"11.5\">1/5</text><text x=\"284\" y=\"160\" font-size=\"11.5\">1/5</text><text x=\"160\" y=\"182\" font-size=\"10.5\" fill=\"#14774a\">no common part</text></svg>"
   },
   {
    "t": "ans",
    "x": "{{4|5}}"
   }
  ]
 },
 "m11c14-2-15": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Exercise 14.2",
  "no": "15",
  "q": "E and F are events with P(E) = 1/4, P(F) = 1/2 and P(E and F) = 1/8. Find (i) P(E or F) (ii) P(not E and not F).",
  "parts": [
   {
    "h": "(i)",
    "blocks": [
     {
      "t": "p",
      "x": "= {{1|4}} + {{1|2}} – {{1|8}}"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"178\" viewBox=\"0 0 320 178\" role=\"img\" aria-label=\"Venn diagram of the two events\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"178\" fill=\"#fff\"/><rect x=\"20\" y=\"18\" width=\"280\" height=\"150\" fill=\"#fff\" stroke=\"#444\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"#bfe0d0\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"#bfe0d0\"/><path d=\"M160 40.8 A62 62 0 0 1 160 143.2 A62 62 0 0 1 160 40.8 Z\" fill=\"#bfe0d0\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#14774a\" stroke-width=\"1.6\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#7a3e9d\" stroke-width=\"1.6\"/><text x=\"72\" y=\"38\" font-size=\"13\" fill=\"#14774a\">E</text><text x=\"248\" y=\"38\" font-size=\"13\" fill=\"#7a3e9d\">F</text><text x=\"30\" y=\"32\" fill=\"#444\">S</text><text x=\"96\" y=\"96\" font-size=\"11.5\">1/8</text><text x=\"160\" y=\"96\" font-size=\"11.5\">1/8</text><text x=\"224\" y=\"96\" font-size=\"11.5\">3/8</text><text x=\"284\" y=\"160\" font-size=\"11.5\">3/8</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{5|8}}"
     }
    ]
   },
   {
    "h": "(ii)",
    "blocks": [
     {
      "t": "p",
      "x": "not E and not F = not (E or F)"
     },
     {
      "t": "p",
      "x": "= 1 – {{5|8}}"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"192\" viewBox=\"0 0 320 192\" role=\"img\" aria-label=\"Venn diagram of the two events\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"192\" fill=\"#fff\"/><rect x=\"20\" y=\"18\" width=\"280\" height=\"150\" fill=\"#bfe0d0\" stroke=\"#444\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"#fff\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"#fff\"/><path d=\"M160 40.8 A62 62 0 0 1 160 143.2 A62 62 0 0 1 160 40.8 Z\" fill=\"#fff\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#14774a\" stroke-width=\"1.6\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#7a3e9d\" stroke-width=\"1.6\"/><text x=\"72\" y=\"38\" font-size=\"13\" fill=\"#14774a\">E</text><text x=\"248\" y=\"38\" font-size=\"13\" fill=\"#7a3e9d\">F</text><text x=\"30\" y=\"32\" fill=\"#444\">S</text><text x=\"96\" y=\"96\" font-size=\"11.5\">1/8</text><text x=\"160\" y=\"96\" font-size=\"11.5\">1/8</text><text x=\"224\" y=\"96\" font-size=\"11.5\">3/8</text><text x=\"284\" y=\"160\" font-size=\"11.5\">3/8</text><text x=\"160\" y=\"182\" font-size=\"10.5\" fill=\"#14774a\">shaded: neither</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{3|8}}"
     }
    ]
   }
  ]
 },
 "m11c14-2-16": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Exercise 14.2",
  "no": "16",
  "q": "Events E and F are such that P(not E or not F) = 0.25. State whether E and F are mutually exclusive.",
  "blocks": [
   {
    "t": "p",
    "x": "not E or not F = not (E and F)"
   },
   {
    "t": "p",
    "x": "P(E ∩ F) = 1 – 0.25 = 0.75"
   },
   {
    "t": "p",
    "x": "This is not 0."
   },
   {
    "t": "fig",
    "pub": true,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"192\" viewBox=\"0 0 320 192\" role=\"img\" aria-label=\"Venn diagram of the two events\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"192\" fill=\"#fff\"/><rect x=\"20\" y=\"18\" width=\"280\" height=\"150\" fill=\"#fff\" stroke=\"#444\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"#fff\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"#fff\"/><path d=\"M160 40.8 A62 62 0 0 1 160 143.2 A62 62 0 0 1 160 40.8 Z\" fill=\"#bfe0d0\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#14774a\" stroke-width=\"1.6\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#7a3e9d\" stroke-width=\"1.6\"/><text x=\"72\" y=\"38\" font-size=\"13\" fill=\"#14774a\">E</text><text x=\"248\" y=\"38\" font-size=\"13\" fill=\"#7a3e9d\">F</text><text x=\"30\" y=\"32\" fill=\"#444\">S</text><text x=\"96\" y=\"96\" font-size=\"11.5\"></text><text x=\"160\" y=\"96\" font-size=\"11.5\">0.75</text><text x=\"224\" y=\"96\" font-size=\"11.5\"></text><text x=\"284\" y=\"160\" font-size=\"11.5\"></text><text x=\"160\" y=\"182\" font-size=\"10.5\" fill=\"#14774a\">the other three regions add up to 0.25</text></svg>"
   },
   {
    "t": "ans",
    "x": "No, E and F are not mutually exclusive."
   }
  ]
 },
 "m11c14-2-17": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Exercise 14.2",
  "no": "17",
  "q": "A and B are events with P(A) = 0.42, P(B) = 0.48 and P(A and B) = 0.16. Determine (i) P(not A) (ii) P(not B) (iii) P(A or B).",
  "parts": [
   {
    "h": "(i)",
    "blocks": [
     {
      "t": "p",
      "x": "1 – 0.42"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"192\" viewBox=\"0 0 320 192\" role=\"img\" aria-label=\"Venn diagram of the two events\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"192\" fill=\"#fff\"/><rect x=\"20\" y=\"18\" width=\"280\" height=\"150\" fill=\"#bfe0d0\" stroke=\"#444\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"#fff\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"#bfe0d0\"/><path d=\"M160 40.8 A62 62 0 0 1 160 143.2 A62 62 0 0 1 160 40.8 Z\" fill=\"#fff\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#14774a\" stroke-width=\"1.6\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#7a3e9d\" stroke-width=\"1.6\"/><text x=\"72\" y=\"38\" font-size=\"13\" fill=\"#14774a\">A</text><text x=\"248\" y=\"38\" font-size=\"13\" fill=\"#7a3e9d\">B</text><text x=\"30\" y=\"32\" fill=\"#444\">S</text><text x=\"96\" y=\"96\" font-size=\"11.5\">0.26</text><text x=\"160\" y=\"96\" font-size=\"11.5\">0.16</text><text x=\"224\" y=\"96\" font-size=\"11.5\">0.32</text><text x=\"284\" y=\"160\" font-size=\"11.5\">0.26</text><text x=\"160\" y=\"182\" font-size=\"10.5\" fill=\"#14774a\">shaded: not A</text></svg>"
     },
     {
      "t": "ans",
      "x": "0.58"
     }
    ]
   },
   {
    "h": "(ii)",
    "blocks": [
     {
      "t": "p",
      "x": "1 – 0.48"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"192\" viewBox=\"0 0 320 192\" role=\"img\" aria-label=\"Venn diagram of the two events\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"192\" fill=\"#fff\"/><rect x=\"20\" y=\"18\" width=\"280\" height=\"150\" fill=\"#bfe0d0\" stroke=\"#444\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"#bfe0d0\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"#fff\"/><path d=\"M160 40.8 A62 62 0 0 1 160 143.2 A62 62 0 0 1 160 40.8 Z\" fill=\"#fff\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#14774a\" stroke-width=\"1.6\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#7a3e9d\" stroke-width=\"1.6\"/><text x=\"72\" y=\"38\" font-size=\"13\" fill=\"#14774a\">A</text><text x=\"248\" y=\"38\" font-size=\"13\" fill=\"#7a3e9d\">B</text><text x=\"30\" y=\"32\" fill=\"#444\">S</text><text x=\"96\" y=\"96\" font-size=\"11.5\">0.26</text><text x=\"160\" y=\"96\" font-size=\"11.5\">0.16</text><text x=\"224\" y=\"96\" font-size=\"11.5\">0.32</text><text x=\"284\" y=\"160\" font-size=\"11.5\">0.26</text><text x=\"160\" y=\"182\" font-size=\"10.5\" fill=\"#14774a\">shaded: not B</text></svg>"
     },
     {
      "t": "ans",
      "x": "0.52"
     }
    ]
   },
   {
    "h": "(iii)",
    "blocks": [
     {
      "t": "p",
      "x": "0.42 + 0.48 – 0.16"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"192\" viewBox=\"0 0 320 192\" role=\"img\" aria-label=\"Venn diagram of the two events\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"192\" fill=\"#fff\"/><rect x=\"20\" y=\"18\" width=\"280\" height=\"150\" fill=\"#fff\" stroke=\"#444\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"#bfe0d0\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"#bfe0d0\"/><path d=\"M160 40.8 A62 62 0 0 1 160 143.2 A62 62 0 0 1 160 40.8 Z\" fill=\"#bfe0d0\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#14774a\" stroke-width=\"1.6\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#7a3e9d\" stroke-width=\"1.6\"/><text x=\"72\" y=\"38\" font-size=\"13\" fill=\"#14774a\">A</text><text x=\"248\" y=\"38\" font-size=\"13\" fill=\"#7a3e9d\">B</text><text x=\"30\" y=\"32\" fill=\"#444\">S</text><text x=\"96\" y=\"96\" font-size=\"11.5\">0.26</text><text x=\"160\" y=\"96\" font-size=\"11.5\">0.16</text><text x=\"224\" y=\"96\" font-size=\"11.5\">0.32</text><text x=\"284\" y=\"160\" font-size=\"11.5\">0.26</text><text x=\"160\" y=\"182\" font-size=\"10.5\" fill=\"#14774a\">shaded: A or B</text></svg>"
     },
     {
      "t": "ans",
      "x": "0.74"
     }
    ]
   }
  ]
 },
 "m11c14-2-18": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Exercise 14.2",
  "no": "18",
  "q": "In Class XI of a school 40% of students study Mathematics and 30% study Biology. 10% study both. Find the probability that a student chosen at random studies Mathematics or Biology.",
  "blocks": [
   {
    "t": "p",
    "x": "P(M) = 0.4, P(B) = 0.3, P(M ∩ B) = 0.1"
   },
   {
    "t": "p",
    "x": "P(M ∪ B) = 0.4 + 0.3 – 0.1"
   },
   {
    "t": "fig",
    "pub": true,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"178\" viewBox=\"0 0 320 178\" role=\"img\" aria-label=\"Venn diagram of the two events\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"178\" fill=\"#fff\"/><rect x=\"20\" y=\"18\" width=\"280\" height=\"150\" fill=\"#fff\" stroke=\"#444\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"#bfe0d0\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"#bfe0d0\"/><path d=\"M160 40.8 A62 62 0 0 1 160 143.2 A62 62 0 0 1 160 40.8 Z\" fill=\"#bfe0d0\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#14774a\" stroke-width=\"1.6\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#7a3e9d\" stroke-width=\"1.6\"/><text x=\"72\" y=\"38\" font-size=\"13\" fill=\"#14774a\">M</text><text x=\"248\" y=\"38\" font-size=\"13\" fill=\"#7a3e9d\">B</text><text x=\"30\" y=\"32\" fill=\"#444\">S</text><text x=\"96\" y=\"96\" font-size=\"11.5\">0.3</text><text x=\"160\" y=\"96\" font-size=\"11.5\">0.1</text><text x=\"224\" y=\"96\" font-size=\"11.5\">0.2</text><text x=\"284\" y=\"160\" font-size=\"11.5\">0.4</text></svg>"
   },
   {
    "t": "ans",
    "x": "0.6"
   }
  ]
 },
 "m11c14-2-19": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Exercise 14.2",
  "no": "19",
  "q": "The probability of passing the first examination is 0.8, the second 0.7, and at least one of them 0.95. What is the probability of passing both?",
  "blocks": [
   {
    "t": "p",
    "x": "0.95 = 0.8 + 0.7 – P(both)"
   },
   {
    "t": "p",
    "x": "P(both) = 1.5 – 0.95"
   },
   {
    "t": "fig",
    "pub": true,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"178\" viewBox=\"0 0 320 178\" role=\"img\" aria-label=\"Venn diagram of the two events\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"178\" fill=\"#fff\"/><rect x=\"20\" y=\"18\" width=\"280\" height=\"150\" fill=\"#fff\" stroke=\"#444\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"#fff\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"#fff\"/><path d=\"M160 40.8 A62 62 0 0 1 160 143.2 A62 62 0 0 1 160 40.8 Z\" fill=\"#bfe0d0\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#14774a\" stroke-width=\"1.6\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#7a3e9d\" stroke-width=\"1.6\"/><text x=\"72\" y=\"38\" font-size=\"13\" fill=\"#14774a\">I</text><text x=\"248\" y=\"38\" font-size=\"13\" fill=\"#7a3e9d\">II</text><text x=\"30\" y=\"32\" fill=\"#444\">S</text><text x=\"96\" y=\"96\" font-size=\"11.5\">0.25</text><text x=\"160\" y=\"96\" font-size=\"11.5\">0.55</text><text x=\"224\" y=\"96\" font-size=\"11.5\">0.15</text><text x=\"284\" y=\"160\" font-size=\"11.5\">0.05</text></svg>"
   },
   {
    "t": "ans",
    "x": "0.55"
   }
  ]
 },
 "m11c14-2-20": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Exercise 14.2",
  "no": "20",
  "q": "The probability that a student passes both English and Hindi is 0.5 and passes neither is 0.1. If the probability of passing English is 0.75, find the probability of passing Hindi.",
  "blocks": [
   {
    "t": "p",
    "x": "P(E ∪ H) = 1 – 0.1 = 0.9"
   },
   {
    "t": "p",
    "x": "0.9 = 0.75 + P(H) – 0.5"
   },
   {
    "t": "fig",
    "pub": true,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"192\" viewBox=\"0 0 320 192\" role=\"img\" aria-label=\"Venn diagram of the two events\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"192\" fill=\"#fff\"/><rect x=\"20\" y=\"18\" width=\"280\" height=\"150\" fill=\"#fff\" stroke=\"#444\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"#fff\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"#bfe0d0\"/><path d=\"M160 40.8 A62 62 0 0 1 160 143.2 A62 62 0 0 1 160 40.8 Z\" fill=\"#bfe0d0\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#14774a\" stroke-width=\"1.6\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#7a3e9d\" stroke-width=\"1.6\"/><text x=\"72\" y=\"38\" font-size=\"13\" fill=\"#14774a\">E</text><text x=\"248\" y=\"38\" font-size=\"13\" fill=\"#7a3e9d\">H</text><text x=\"30\" y=\"32\" fill=\"#444\">S</text><text x=\"96\" y=\"96\" font-size=\"11.5\">0.25</text><text x=\"160\" y=\"96\" font-size=\"11.5\">0.5</text><text x=\"224\" y=\"96\" font-size=\"11.5\">0.15</text><text x=\"284\" y=\"160\" font-size=\"11.5\">0.1</text><text x=\"160\" y=\"182\" font-size=\"10.5\" fill=\"#14774a\">shaded: Hindi</text></svg>"
   },
   {
    "t": "ans",
    "x": "0.65"
   }
  ]
 },
 "m11c14-2-21": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Exercise 14.2",
  "no": "21",
  "q": "In a class of 60 students, 30 opted for NCC, 32 for NSS and 24 for both. A student is selected at random. Find the probability that the student (i) opted for NCC or NSS (ii) opted for neither (iii) opted for NSS but not NCC.",
  "parts": [
   {
    "h": "(i)",
    "blocks": [
     {
      "t": "p",
      "x": "n(NCC ∪ NSS) = 30 + 32 – 24 = 38"
     },
     {
      "t": "p",
      "x": "{{38|60}}"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"192\" viewBox=\"0 0 320 192\" role=\"img\" aria-label=\"Venn diagram of the two events\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"192\" fill=\"#fff\"/><rect x=\"20\" y=\"18\" width=\"280\" height=\"150\" fill=\"#fff\" stroke=\"#444\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"#bfe0d0\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"#bfe0d0\"/><path d=\"M160 40.8 A62 62 0 0 1 160 143.2 A62 62 0 0 1 160 40.8 Z\" fill=\"#bfe0d0\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#14774a\" stroke-width=\"1.6\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#7a3e9d\" stroke-width=\"1.6\"/><text x=\"72\" y=\"38\" font-size=\"13\" fill=\"#14774a\">NCC</text><text x=\"248\" y=\"38\" font-size=\"13\" fill=\"#7a3e9d\">NSS</text><text x=\"30\" y=\"32\" fill=\"#444\">S</text><text x=\"96\" y=\"96\" font-size=\"11.5\">6</text><text x=\"160\" y=\"96\" font-size=\"11.5\">24</text><text x=\"224\" y=\"96\" font-size=\"11.5\">8</text><text x=\"284\" y=\"160\" font-size=\"11.5\">22</text><text x=\"160\" y=\"182\" font-size=\"10.5\" fill=\"#14774a\">numbers of students</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{19|30}}"
     }
    ]
   },
   {
    "h": "(ii)",
    "blocks": [
     {
      "t": "p",
      "x": "60 – 38 = 22"
     },
     {
      "t": "p",
      "x": "{{22|60}}"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"192\" viewBox=\"0 0 320 192\" role=\"img\" aria-label=\"Venn diagram of the two events\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"192\" fill=\"#fff\"/><rect x=\"20\" y=\"18\" width=\"280\" height=\"150\" fill=\"#bfe0d0\" stroke=\"#444\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"#fff\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"#fff\"/><path d=\"M160 40.8 A62 62 0 0 1 160 143.2 A62 62 0 0 1 160 40.8 Z\" fill=\"#fff\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#14774a\" stroke-width=\"1.6\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#7a3e9d\" stroke-width=\"1.6\"/><text x=\"72\" y=\"38\" font-size=\"13\" fill=\"#14774a\">NCC</text><text x=\"248\" y=\"38\" font-size=\"13\" fill=\"#7a3e9d\">NSS</text><text x=\"30\" y=\"32\" fill=\"#444\">S</text><text x=\"96\" y=\"96\" font-size=\"11.5\">6</text><text x=\"160\" y=\"96\" font-size=\"11.5\">24</text><text x=\"224\" y=\"96\" font-size=\"11.5\">8</text><text x=\"284\" y=\"160\" font-size=\"11.5\">22</text><text x=\"160\" y=\"182\" font-size=\"10.5\" fill=\"#14774a\">numbers of students</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{11|30}}"
     }
    ]
   },
   {
    "h": "(iii)",
    "blocks": [
     {
      "t": "p",
      "x": "32 – 24 = 8"
     },
     {
      "t": "p",
      "x": "{{8|60}}"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"192\" viewBox=\"0 0 320 192\" role=\"img\" aria-label=\"Venn diagram of the two events\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"192\" fill=\"#fff\"/><rect x=\"20\" y=\"18\" width=\"280\" height=\"150\" fill=\"#fff\" stroke=\"#444\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"#fff\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"#bfe0d0\"/><path d=\"M160 40.8 A62 62 0 0 1 160 143.2 A62 62 0 0 1 160 40.8 Z\" fill=\"#fff\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#14774a\" stroke-width=\"1.6\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#7a3e9d\" stroke-width=\"1.6\"/><text x=\"72\" y=\"38\" font-size=\"13\" fill=\"#14774a\">NCC</text><text x=\"248\" y=\"38\" font-size=\"13\" fill=\"#7a3e9d\">NSS</text><text x=\"30\" y=\"32\" fill=\"#444\">S</text><text x=\"96\" y=\"96\" font-size=\"11.5\">6</text><text x=\"160\" y=\"96\" font-size=\"11.5\">24</text><text x=\"224\" y=\"96\" font-size=\"11.5\">8</text><text x=\"284\" y=\"160\" font-size=\"11.5\">22</text><text x=\"160\" y=\"182\" font-size=\"10.5\" fill=\"#14774a\">numbers of students</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{2|15}}"
     }
    ]
   }
  ]
 },
 "m11c14-m-1": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Miscellaneous Exercise",
  "no": "1",
  "q": "A box contains 10 red, 20 blue and 30 green marbles. 5 marbles are drawn. What is the probability that (i) all will be blue (ii) at least one will be green?",
  "parts": [
   {
    "h": "(i)",
    "blocks": [
     {
      "t": "p",
      "x": "Total ways = ⁶⁰C₅ = 5461512"
     },
     {
      "t": "p",
      "x": "All blue: ²⁰C₅ = 15504"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"128\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M64 6h192M64 32h192M64 6v26M128 6v26M192 6v26M256 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"96\" y=\"23\">10 red</text><text x=\"160\" y=\"23\">20 blue</text><text x=\"224\" y=\"23\">30 green</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">60 marbles: 5 drawn from the blue ones</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{²⁰C₅|⁶⁰C₅}} ≈ 0.0028"
     }
    ]
   },
   {
    "h": "(ii)",
    "blocks": [
     {
      "t": "p",
      "x": "P(no green) = {{³⁰C₅|⁶⁰C₅}}"
     },
     {
      "t": "p",
      "x": "P(at least one green) = 1 – P(no green)"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"192\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M64 6h192M64 32h192M64 6v26M128 6v26M192 6v26M256 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"96\" y=\"23\">10 red</text><text x=\"160\" y=\"23\">20 blue</text><text x=\"224\" y=\"23\">30 green</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">green, and the 30 non-green marbles</text></svg>"
     },
     {
      "t": "ans",
      "x": "1 – {{³⁰C₅|⁶⁰C₅}} ≈ 0.9739"
     }
    ]
   }
  ]
 },
 "m11c14-m-2": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Miscellaneous Exercise",
  "no": "2",
  "q": "4 cards are drawn from a well shuffled deck of 52 cards. What is the probability of obtaining 3 diamonds and one spade?",
  "blocks": [
   {
    "t": "p",
    "x": "Total ways = ⁵²C₄ = 270725"
   },
   {
    "t": "p",
    "x": "Favourable = ¹³C₃ × ¹³C₁ = 286 × 13 = 3718"
   },
   {
    "t": "fig",
    "pub": true,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"134\" viewBox=\"0 0 320 134\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"134\" fill=\"#fff\"/><rect x=\"10.5\" y=\"6\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"33.5\" y=\"6\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"56.5\" y=\"6\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"79.5\" y=\"6\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"102.5\" y=\"6\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"125.5\" y=\"6\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"148.5\" y=\"6\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"171.5\" y=\"6\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"194.5\" y=\"6\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"217.5\" y=\"6\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"240.5\" y=\"6\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"263.5\" y=\"6\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"286.5\" y=\"6\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"10.5\" y=\"58\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"33.5\" y=\"58\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"56.5\" y=\"58\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"79.5\" y=\"58\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"102.5\" y=\"58\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"125.5\" y=\"58\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"148.5\" y=\"58\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"171.5\" y=\"58\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"194.5\" y=\"58\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"217.5\" y=\"58\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"240.5\" y=\"58\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"263.5\" y=\"58\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"286.5\" y=\"58\" width=\"23\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M10.5 6h299M10.5 32h299M10.5 58h299M10.5 84h299M10.5 110h299M10.5 6v104M33.5 6v104M56.5 6v104M79.5 6v104M102.5 6v104M125.5 6v104M148.5 6v104M171.5 6v104M194.5 6v104M217.5 6v104M240.5 6v104M263.5 6v104M286.5 6v104M309.5 6v104\" fill=\"none\" stroke=\"#888\"/><text x=\"22\" y=\"23\" font-size=\"9.5\">A♠</text><text x=\"45\" y=\"23\" font-size=\"9.5\">2♠</text><text x=\"68\" y=\"23\" font-size=\"9.5\">3♠</text><text x=\"91\" y=\"23\" font-size=\"9.5\">4♠</text><text x=\"114\" y=\"23\" font-size=\"9.5\">5♠</text><text x=\"137\" y=\"23\" font-size=\"9.5\">6♠</text><text x=\"160\" y=\"23\" font-size=\"9.5\">7♠</text><text x=\"183\" y=\"23\" font-size=\"9.5\">8♠</text><text x=\"206\" y=\"23\" font-size=\"9.5\">9♠</text><text x=\"229\" y=\"23\" font-size=\"9.5\">10♠</text><text x=\"252\" y=\"23\" font-size=\"9.5\">J♠</text><text x=\"275\" y=\"23\" font-size=\"9.5\">Q♠</text><text x=\"298\" y=\"23\" font-size=\"9.5\">K♠</text><text x=\"22\" y=\"49\" font-size=\"9.5\">A♥</text><text x=\"45\" y=\"49\" font-size=\"9.5\">2♥</text><text x=\"68\" y=\"49\" font-size=\"9.5\">3♥</text><text x=\"91\" y=\"49\" font-size=\"9.5\">4♥</text><text x=\"114\" y=\"49\" font-size=\"9.5\">5♥</text><text x=\"137\" y=\"49\" font-size=\"9.5\">6♥</text><text x=\"160\" y=\"49\" font-size=\"9.5\">7♥</text><text x=\"183\" y=\"49\" font-size=\"9.5\">8♥</text><text x=\"206\" y=\"49\" font-size=\"9.5\">9♥</text><text x=\"229\" y=\"49\" font-size=\"9.5\">10♥</text><text x=\"252\" y=\"49\" font-size=\"9.5\">J♥</text><text x=\"275\" y=\"49\" font-size=\"9.5\">Q♥</text><text x=\"298\" y=\"49\" font-size=\"9.5\">K♥</text><text x=\"22\" y=\"75\" font-size=\"9.5\">A♦</text><text x=\"45\" y=\"75\" font-size=\"9.5\">2♦</text><text x=\"68\" y=\"75\" font-size=\"9.5\">3♦</text><text x=\"91\" y=\"75\" font-size=\"9.5\">4♦</text><text x=\"114\" y=\"75\" font-size=\"9.5\">5♦</text><text x=\"137\" y=\"75\" font-size=\"9.5\">6♦</text><text x=\"160\" y=\"75\" font-size=\"9.5\">7♦</text><text x=\"183\" y=\"75\" font-size=\"9.5\">8♦</text><text x=\"206\" y=\"75\" font-size=\"9.5\">9♦</text><text x=\"229\" y=\"75\" font-size=\"9.5\">10♦</text><text x=\"252\" y=\"75\" font-size=\"9.5\">J♦</text><text x=\"275\" y=\"75\" font-size=\"9.5\">Q♦</text><text x=\"298\" y=\"75\" font-size=\"9.5\">K♦</text><text x=\"22\" y=\"101\" font-size=\"9.5\">A♣</text><text x=\"45\" y=\"101\" font-size=\"9.5\">2♣</text><text x=\"68\" y=\"101\" font-size=\"9.5\">3♣</text><text x=\"91\" y=\"101\" font-size=\"9.5\">4♣</text><text x=\"114\" y=\"101\" font-size=\"9.5\">5♣</text><text x=\"137\" y=\"101\" font-size=\"9.5\">6♣</text><text x=\"160\" y=\"101\" font-size=\"9.5\">7♣</text><text x=\"183\" y=\"101\" font-size=\"9.5\">8♣</text><text x=\"206\" y=\"101\" font-size=\"9.5\">9♣</text><text x=\"229\" y=\"101\" font-size=\"9.5\">10♣</text><text x=\"252\" y=\"101\" font-size=\"9.5\">J♣</text><text x=\"275\" y=\"101\" font-size=\"9.5\">Q♣</text><text x=\"298\" y=\"101\" font-size=\"9.5\">K♣</text><text x=\"160\" y=\"125\" font-size=\"10.5\" fill=\"#14774a\">choose 3 from ♦ and 1 from ♠</text></svg>"
   },
   {
    "t": "ans",
    "x": "{{¹³C₃ × ¹³C₁|⁵²C₄}} = {{286|20825}}"
   }
  ]
 },
 "m11c14-m-3": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Miscellaneous Exercise",
  "no": "3",
  "q": "A die has two faces each marked 1, three faces each marked 2 and one face marked 3. If it is rolled once, find (i) P(2) (ii) P(1 or 3) (iii) P(not 3).",
  "parts": [
   {
    "h": "(i)",
    "blocks": [
     {
      "t": "p",
      "x": "Three of the 6 faces show 2."
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"109\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"160\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"211\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M7 6h306M7 32h306M7 6v26M58 6v26M109 6v26M160 6v26M211 6v26M262 6v26M313 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"32.5\" y=\"23\">1</text><text x=\"83.5\" y=\"23\">1</text><text x=\"134.5\" y=\"23\">2</text><text x=\"185.5\" y=\"23\">2</text><text x=\"236.5\" y=\"23\">2</text><text x=\"287.5\" y=\"23\">3</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">faces showing 2</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{1|2}}"
     }
    ]
   },
   {
    "h": "(ii)",
    "blocks": [
     {
      "t": "p",
      "x": "Faces with 1 or 3: 2 + 1 = 3"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"7\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"58\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"262\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M7 6h306M7 32h306M7 6v26M58 6v26M109 6v26M160 6v26M211 6v26M262 6v26M313 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"32.5\" y=\"23\">1</text><text x=\"83.5\" y=\"23\">1</text><text x=\"134.5\" y=\"23\">2</text><text x=\"185.5\" y=\"23\">2</text><text x=\"236.5\" y=\"23\">2</text><text x=\"287.5\" y=\"23\">3</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">faces showing 1 or 3</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{1|2}}"
     }
    ]
   },
   {
    "h": "(iii)",
    "blocks": [
     {
      "t": "p",
      "x": "Faces not showing 3: 5"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"7\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"58\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"109\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"160\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"211\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M7 6h306M7 32h306M7 6v26M58 6v26M109 6v26M160 6v26M211 6v26M262 6v26M313 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"32.5\" y=\"23\">1</text><text x=\"83.5\" y=\"23\">1</text><text x=\"134.5\" y=\"23\">2</text><text x=\"185.5\" y=\"23\">2</text><text x=\"236.5\" y=\"23\">2</text><text x=\"287.5\" y=\"23\">3</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">faces not showing 3</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{5|6}}"
     }
    ]
   }
  ]
 },
 "m11c14-m-4": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Miscellaneous Exercise",
  "no": "4",
  "q": "In a lottery 10,000 tickets are sold and ten equal prizes are awarded. What is the probability of not getting a prize if you buy (a) one ticket (b) two tickets (c) 10 tickets?",
  "parts": [
   {
    "h": "(a)",
    "blocks": [
     {
      "t": "p",
      "x": "Tickets without a prize = 9990"
     },
     {
      "t": "p",
      "x": "P = {{9990|10000}}"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"160\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M96 6h128M96 32h128M96 6v26M160 6v26M224 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"128\" y=\"23\">10 prize</text><text x=\"192\" y=\"23\">9990 blank</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">1 ticket from the blank ones</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{999|1000}}"
     }
    ]
   },
   {
    "h": "(b)",
    "blocks": [
     {
      "t": "p",
      "x": "Both tickets must be blank."
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"160\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M96 6h128M96 32h128M96 6v26M160 6v26M224 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"128\" y=\"23\">10 prize</text><text x=\"192\" y=\"23\">9990 blank</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">2 tickets from the blank ones</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{⁹⁹⁹⁰C₂|¹⁰⁰⁰⁰C₂}}"
     }
    ]
   },
   {
    "h": "(c)",
    "blocks": [
     {
      "t": "p",
      "x": "All 10 tickets must be blank."
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"160\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M96 6h128M96 32h128M96 6v26M160 6v26M224 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"128\" y=\"23\">10 prize</text><text x=\"192\" y=\"23\">9990 blank</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">10 tickets from the blank ones</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{⁹⁹⁹⁰C₁₀|¹⁰⁰⁰⁰C₁₀}}"
     }
    ]
   }
  ]
 },
 "m11c14-m-5": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Miscellaneous Exercise",
  "no": "5",
  "q": "Out of 100 students, two sections of 40 and 60 are formed. You and your friend are among the 100. What is the probability that (a) you both enter the same section (b) you enter different sections?",
  "parts": [
   {
    "h": "(a)",
    "blocks": [
     {
      "t": "p",
      "x": "Pairs of places: ¹⁰⁰C₂ = 4950"
     },
     {
      "t": "p",
      "x": "Same section: ⁴⁰C₂ + ⁶⁰C₂ = 780 + 1770 = 2550"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"96\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"160\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M96 6h128M96 32h128M96 6v26M160 6v26M224 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"128\" y=\"23\">Section 40</text><text x=\"192\" y=\"23\">Section 60</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">both of you in the same section</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{17|33}}"
     }
    ]
   },
   {
    "h": "(b)",
    "blocks": [
     {
      "t": "p",
      "x": "1 – {{17|33}}"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"96\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"160\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M96 6h128M96 32h128M96 6v26M160 6v26M224 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"128\" y=\"23\">Section 40</text><text x=\"192\" y=\"23\">Section 60</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">one of you in each section</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{16|33}}"
     }
    ]
   }
  ]
 },
 "m11c14-m-6": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Miscellaneous Exercise",
  "no": "6",
  "q": "Three letters are dictated to three persons and an envelope is addressed to each. The letters are put into the envelopes at random, one in each. Find the probability that at least one letter is in its proper envelope.",
  "blocks": [
   {
    "t": "p",
    "x": "There are 3! = 6 ways."
   },
   {
    "t": "p",
    "x": "No letter correct only in: 231 and 312"
   },
   {
    "t": "p",
    "x": "P = 1 – {{2|6}}"
   },
   {
    "t": "fig",
    "pub": true,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"7\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"58\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"109\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"262\" y=\"6\" width=\"51\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M7 6h306M7 32h306M7 6v26M58 6v26M109 6v26M160 6v26M211 6v26M262 6v26M313 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"32.5\" y=\"23\">123</text><text x=\"83.5\" y=\"23\">132</text><text x=\"134.5\" y=\"23\">213</text><text x=\"185.5\" y=\"23\">231</text><text x=\"236.5\" y=\"23\">312</text><text x=\"287.5\" y=\"23\">321</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">letter numbers in envelopes 1, 2, 3</text></svg>"
   },
   {
    "t": "ans",
    "x": "{{2|3}}"
   }
  ]
 },
 "m11c14-m-7": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Miscellaneous Exercise",
  "no": "7",
  "q": "A and B are events with P(A) = 0.54, P(B) = 0.69 and P(A ∩ B) = 0.35. Find (i) P(A ∪ B) (ii) P(A′ ∩ B′) (iii) P(A ∩ B′) (iv) P(B ∩ A′).",
  "parts": [
   {
    "h": "(i)",
    "blocks": [
     {
      "t": "p",
      "x": "0.54 + 0.69 – 0.35"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"178\" viewBox=\"0 0 320 178\" role=\"img\" aria-label=\"Venn diagram of the two events\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"178\" fill=\"#fff\"/><rect x=\"20\" y=\"18\" width=\"280\" height=\"150\" fill=\"#fff\" stroke=\"#444\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"#bfe0d0\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"#bfe0d0\"/><path d=\"M160 40.8 A62 62 0 0 1 160 143.2 A62 62 0 0 1 160 40.8 Z\" fill=\"#bfe0d0\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#14774a\" stroke-width=\"1.6\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#7a3e9d\" stroke-width=\"1.6\"/><text x=\"72\" y=\"38\" font-size=\"13\" fill=\"#14774a\">A</text><text x=\"248\" y=\"38\" font-size=\"13\" fill=\"#7a3e9d\">B</text><text x=\"30\" y=\"32\" fill=\"#444\">S</text><text x=\"96\" y=\"96\" font-size=\"11.5\">0.19</text><text x=\"160\" y=\"96\" font-size=\"11.5\">0.35</text><text x=\"224\" y=\"96\" font-size=\"11.5\">0.34</text><text x=\"284\" y=\"160\" font-size=\"11.5\">0.12</text></svg>"
     },
     {
      "t": "ans",
      "x": "0.88"
     }
    ]
   },
   {
    "h": "(ii)",
    "blocks": [
     {
      "t": "p",
      "x": "1 – 0.88"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"178\" viewBox=\"0 0 320 178\" role=\"img\" aria-label=\"Venn diagram of the two events\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"178\" fill=\"#fff\"/><rect x=\"20\" y=\"18\" width=\"280\" height=\"150\" fill=\"#bfe0d0\" stroke=\"#444\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"#fff\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"#fff\"/><path d=\"M160 40.8 A62 62 0 0 1 160 143.2 A62 62 0 0 1 160 40.8 Z\" fill=\"#fff\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#14774a\" stroke-width=\"1.6\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#7a3e9d\" stroke-width=\"1.6\"/><text x=\"72\" y=\"38\" font-size=\"13\" fill=\"#14774a\">A</text><text x=\"248\" y=\"38\" font-size=\"13\" fill=\"#7a3e9d\">B</text><text x=\"30\" y=\"32\" fill=\"#444\">S</text><text x=\"96\" y=\"96\" font-size=\"11.5\">0.19</text><text x=\"160\" y=\"96\" font-size=\"11.5\">0.35</text><text x=\"224\" y=\"96\" font-size=\"11.5\">0.34</text><text x=\"284\" y=\"160\" font-size=\"11.5\">0.12</text></svg>"
     },
     {
      "t": "ans",
      "x": "0.12"
     }
    ]
   },
   {
    "h": "(iii)",
    "blocks": [
     {
      "t": "p",
      "x": "0.54 – 0.35"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"178\" viewBox=\"0 0 320 178\" role=\"img\" aria-label=\"Venn diagram of the two events\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"178\" fill=\"#fff\"/><rect x=\"20\" y=\"18\" width=\"280\" height=\"150\" fill=\"#fff\" stroke=\"#444\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"#bfe0d0\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"#fff\"/><path d=\"M160 40.8 A62 62 0 0 1 160 143.2 A62 62 0 0 1 160 40.8 Z\" fill=\"#fff\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#14774a\" stroke-width=\"1.6\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#7a3e9d\" stroke-width=\"1.6\"/><text x=\"72\" y=\"38\" font-size=\"13\" fill=\"#14774a\">A</text><text x=\"248\" y=\"38\" font-size=\"13\" fill=\"#7a3e9d\">B</text><text x=\"30\" y=\"32\" fill=\"#444\">S</text><text x=\"96\" y=\"96\" font-size=\"11.5\">0.19</text><text x=\"160\" y=\"96\" font-size=\"11.5\">0.35</text><text x=\"224\" y=\"96\" font-size=\"11.5\">0.34</text><text x=\"284\" y=\"160\" font-size=\"11.5\">0.12</text></svg>"
     },
     {
      "t": "ans",
      "x": "0.19"
     }
    ]
   },
   {
    "h": "(iv)",
    "blocks": [
     {
      "t": "p",
      "x": "0.69 – 0.35"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"178\" viewBox=\"0 0 320 178\" role=\"img\" aria-label=\"Venn diagram of the two events\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"178\" fill=\"#fff\"/><rect x=\"20\" y=\"18\" width=\"280\" height=\"150\" fill=\"#fff\" stroke=\"#444\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"#fff\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"#bfe0d0\"/><path d=\"M160 40.8 A62 62 0 0 1 160 143.2 A62 62 0 0 1 160 40.8 Z\" fill=\"#fff\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#14774a\" stroke-width=\"1.6\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#7a3e9d\" stroke-width=\"1.6\"/><text x=\"72\" y=\"38\" font-size=\"13\" fill=\"#14774a\">A</text><text x=\"248\" y=\"38\" font-size=\"13\" fill=\"#7a3e9d\">B</text><text x=\"30\" y=\"32\" fill=\"#444\">S</text><text x=\"96\" y=\"96\" font-size=\"11.5\">0.19</text><text x=\"160\" y=\"96\" font-size=\"11.5\">0.35</text><text x=\"224\" y=\"96\" font-size=\"11.5\">0.34</text><text x=\"284\" y=\"160\" font-size=\"11.5\">0.12</text></svg>"
     },
     {
      "t": "ans",
      "x": "0.34"
     }
    ]
   }
  ]
 },
 "m11c14-m-8": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Miscellaneous Exercise",
  "no": "8",
  "q": "Five persons form a committee: Harish (M, 30), Rohan (M, 33), Sheetal (F, 46), Alis (F, 28), Salim (M, 41). One is selected at random as spokesperson. What is the probability that the spokesperson is male or over 35 years?",
  "blocks": [
   {
    "t": "p",
    "x": "P(male) = {{3|5}}, P(over 35) = {{2|5}}"
   },
   {
    "t": "p",
    "x": "Male and over 35 (Salim) = {{1|5}}"
   },
   {
    "t": "p",
    "x": "{{3|5}} + {{2|5}} – {{1|5}}"
   },
   {
    "t": "fig",
    "pub": true,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"206\" viewBox=\"0 0 320 206\" role=\"img\" aria-label=\"Venn diagram of the two events\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"206\" fill=\"#fff\"/><rect x=\"20\" y=\"18\" width=\"280\" height=\"150\" fill=\"#fff\" stroke=\"#444\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"#bfe0d0\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"#bfe0d0\"/><path d=\"M160 40.8 A62 62 0 0 1 160 143.2 A62 62 0 0 1 160 40.8 Z\" fill=\"#bfe0d0\"/><circle cx=\"125\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#14774a\" stroke-width=\"1.6\"/><circle cx=\"195\" cy=\"92\" r=\"62\" fill=\"none\" stroke=\"#7a3e9d\" stroke-width=\"1.6\"/><text x=\"72\" y=\"38\" font-size=\"13\" fill=\"#14774a\">A</text><text x=\"248\" y=\"38\" font-size=\"13\" fill=\"#7a3e9d\">B</text><text x=\"30\" y=\"32\" fill=\"#444\">S</text><text x=\"96\" y=\"96\" font-size=\"11.5\">2 men</text><text x=\"160\" y=\"96\" font-size=\"11.5\">Salim</text><text x=\"224\" y=\"96\" font-size=\"11.5\">Sheetal</text><text x=\"284\" y=\"160\" font-size=\"11.5\">Alis</text><text x=\"160\" y=\"182\" font-size=\"10.5\" fill=\"#14774a\">A: male, B: over 35</text><text x=\"160\" y=\"196\" font-size=\"10.5\" fill=\"#14774a\">2 men = Harish and Rohan</text></svg>"
   },
   {
    "t": "ans",
    "x": "{{4|5}}"
   }
  ]
 },
 "m11c14-m-9": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Miscellaneous Exercise",
  "no": "9",
  "q": "Four-digit numbers greater than 5000 are randomly formed from the digits 0, 1, 3, 5 and 7. What is the probability of forming a number divisible by 5 when (i) digits may be repeated (ii) repetition is not allowed?",
  "parts": [
   {
    "h": "(i)",
    "blocks": [
     {
      "t": "p",
      "x": "Numbers > 5000: 2 × 5³ – 1 = 249 (leaving out 5000)"
     },
     {
      "t": "p",
      "x": "Divisible by 5: 2 × 5 × 5 × 2 – 1 = 99"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"32\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"224\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M32 6h256M32 32h256M32 6v26M96 6v26M160 6v26M224 6v26M288 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"64\" y=\"23\">1st: 5, 7</text><text x=\"128\" y=\"23\">2nd</text><text x=\"192\" y=\"23\">3rd</text><text x=\"256\" y=\"23\">4th: 0, 5</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">first digit 5 or 7; last digit 0 or 5</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{33|83}}"
     }
    ]
   },
   {
    "h": "(ii)",
    "blocks": [
     {
      "t": "p",
      "x": "Numbers: 2 × 4 × 3 × 2 = 48"
     },
     {
      "t": "p",
      "x": "Starting with 5 (ends in 0): 3 × 2 = 6"
     },
     {
      "t": "p",
      "x": "Starting with 7 (ends in 0 or 5): 2 × 3 × 2 = 12"
     },
     {
      "t": "p",
      "x": "Favourable = 18"
     },
     {
      "t": "fig",
      "pub": true,
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"32\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"224\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M32 6h256M32 32h256M32 6v26M96 6v26M160 6v26M224 6v26M288 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"64\" y=\"23\">1st: 5, 7</text><text x=\"128\" y=\"23\">2nd</text><text x=\"192\" y=\"23\">3rd</text><text x=\"256\" y=\"23\">4th: 0, 5</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">no digit is used twice</text></svg>"
     },
     {
      "t": "ans",
      "x": "{{3|8}}"
     }
    ]
   }
  ]
 },
 "m11c14-m-10": {
  "lang": "en",
  "lbl": "Solution:",
  "ex": "Miscellaneous Exercise",
  "no": "10",
  "q": "The number lock of a suitcase has 4 wheels, each labelled with digits 0 to 9. The lock opens with a sequence of four digits with no repeats. What is the probability of getting the right sequence?",
  "blocks": [
   {
    "t": "p",
    "x": "Sequences = ¹⁰P₄ = 10 × 9 × 8 × 7 = 5040"
   },
   {
    "t": "p",
    "x": "Only one is right."
   },
   {
    "t": "fig",
    "pub": true,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"320\" height=\"56\" viewBox=\"0 0 320 56\" role=\"img\" aria-label=\"Outcomes of the experiment, the required ones shaded\" font-family=\"Arial\" font-size=\"11\" text-anchor=\"middle\" fill=\"#111\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"56\" fill=\"#fff\"/><rect x=\"32\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"96\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"160\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><rect x=\"224\" y=\"6\" width=\"64\" height=\"26\" fill=\"#bfe0d0\"/><path d=\"M32 6h256M32 32h256M32 6v26M96 6v26M160 6v26M224 6v26M288 6v26\" fill=\"none\" stroke=\"#888\"/><text x=\"64\" y=\"23\">10 ways</text><text x=\"128\" y=\"23\">9 ways</text><text x=\"192\" y=\"23\">8 ways</text><text x=\"256\" y=\"23\">7 ways</text><text x=\"160\" y=\"47\" font-size=\"10.5\" fill=\"#14774a\">4 wheels with no repeated digit</text></svg>"
   },
   {
    "t": "ans",
    "x": "{{1|5040}}"
   }
  ]
 }
});
