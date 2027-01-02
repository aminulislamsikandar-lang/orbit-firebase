// Chapter-wise maths formula sheets (SEBA Class 9 and 10). Written by Jonaki AI. Used by formula-pages.js.
// A text is [English, Assamese] or one string when it is the same in both. In formulas {a|b} is a fraction and x_1 a subscript.
const F = (no, fig, groups, ex, tip) => ({ no, fig, groups, ex, tip });
const G = (h, rows) => ({ h, rows });

const C10 = [
F(1, '', [
 G(['Division lemma and factors', 'বিভাজন প্ৰমেয়িকা আৰু উৎপাদক'], [
  [['Euclid’s division lemma', 'ইউক্লিডৰ বিভাজন প্ৰমেয়িকা'], 'a = bq + r,  0 ≤ r < b'],
  [['HCF and LCM of two numbers', 'দুটা সংখ্যাৰ গ.সা.উ. আৰু ল.সা.গু.'], ['HCF(a, b) × LCM(a, b) = a × b', 'গ.সা.উ.(a, b) × ল.সা.গু.(a, b) = a × b']],
  [['Fundamental theorem of arithmetic', 'পাটীগণিতৰ মৌলিক উপপাদ্য'], ['Every composite number is a product of primes in only one way (order apart).', 'প্ৰতিটো যৌগিক সংখ্যাক মৌলিক সংখ্যাৰ গুণফল হিচাপে কেৱল এক প্ৰকাৰে লিখিব পাৰি (ক্ৰম বাদ দি)।']]]),
 G(['Rational and irrational', 'পৰিমেয় আৰু অপৰিমেয়'], [
  [['Terminating decimal when', 'সান্ত দশমিক হয় যেতিয়া'], ['{p|q} in lowest form and q = 2ⁿ × 5ᵐ', '{p|q} লঘিষ্ঠ আকাৰত আৰু q = 2ⁿ × 5ᵐ']],
  [['Irrational numbers', 'অপৰিমেয় সংখ্যা'], ['√2, √3, √5 and √p (p prime)', '√2, √3, √5 আৰু √p (p মৌলিক)']]])
], { q: ['HCF of 26 and 91 is 13. Find the LCM.', '26 আৰু 91 ৰ গ.সা.উ. 13। ল.সা.গু. উলিওৱা।'], s: ['LCM = {26 × 91|13} = 182'] },
 ['HCF × LCM = product works for two numbers only, not for three.', 'গ.সা.উ. × ল.সা.গু. = গুণফল সূত্ৰটো কেৱল দুটা সংখ্যাৰ বাবে খাটে, তিনিটাৰ বাবে নহয়।']),
F(2, '', [
 G(['Quadratic polynomial ax² + bx + c', 'দ্বিঘাত বহুপদ ax² + bx + c'], [
  [['Sum of zeroes', 'শূন্যবোৰৰ যোগফল'], 'α + β = −{b|a}'],
  [['Product of zeroes', 'শূন্যবোৰৰ পূৰণফল'], 'αβ = {c|a}'],
  [['Polynomial from its zeroes', 'শূন্যৰ পৰা বহুপদ'], 'k[x² − (α + β)x + αβ]']]),
 G(['Cubic polynomial ax³ + bx² + cx + d', 'ত্ৰিঘাত বহুপদ ax³ + bx² + cx + d'], [
  [['Sum of zeroes', 'শূন্যবোৰৰ যোগফল'], 'α + β + γ = −{b|a}'],
  [['Sum of products in pairs', 'দুটাকৈ লোৱা পূৰণফলৰ যোগফল'], 'αβ + βγ + γα = {c|a}'],
  [['Product of zeroes', 'শূন্যবোৰৰ পূৰণফল'], 'αβγ = −{d|a}']]),
 G(['Division algorithm', 'বিভাজন কলনবিধি'], [
  [['Dividend', 'ভাজ্য'], 'p(x) = g(x) × q(x) + r(x),  r(x) = 0 or deg r(x) < deg g(x)']])
], { q: ['Zeroes are 2 and −3. Write the polynomial.', 'শূন্য দুটা 2 আৰু −3। বহুপদটো লিখা।'], s: ['α + β = −1,  αβ = −6', 'p(x) = x² + x − 6'] },
 ['The sum of zeroes has a minus sign: −b/a.', 'শূন্যৰ যোগফলত ঋণাত্মক চিন থাকে: −b/a।']),
F(3, '', [
 G(['a_1x + b_1y + c_1 = 0 and a_2x + b_2y + c_2 = 0', 'a_1x + b_1y + c_1 = 0 আৰু a_2x + b_2y + c_2 = 0'], [
  [['Intersecting lines, one solution', 'ছেদী ৰেখা, এটা সমাধান'], '{a_1|a_2} ≠ {b_1|b_2}'],
  [['Coincident lines, infinitely many', 'মিলি থকা ৰেখা, অসীম সমাধান'], '{a_1|a_2} = {b_1|b_2} = {c_1|c_2}'],
  [['Parallel lines, no solution', 'সমান্তৰাল ৰেখা, সমাধান নাই'], '{a_1|a_2} = {b_1|b_2} ≠ {c_1|c_2}']]),
 G(['Cross multiplication', 'বজ্ৰ-পূৰণ পদ্ধতি'], [
  [['x', 'x'], 'x = {b_1c_2 − b_2c_1|a_1b_2 − a_2b_1}'],
  [['y', 'y'], 'y = {c_1a_2 − c_2a_1|a_1b_2 − a_2b_1}']]),
 G(['Word problems', 'শব্দ সমস্যা'], [
  [['Two digit number', 'দুই অংকীয়া সংখ্যা'], '10x + y'],
  [['Boat speed', 'নাওৰ বেগ'], ['downstream = u + v,  upstream = u − v', 'ভটিয়নী = u + v,  উজনি = u − v']]])
], { q: ['Solve x + y = 7 and x − y = 3.', 'সমাধান কৰা: x + y = 7, x − y = 3।'], s: ['2x = 10 → x = 5', 'y = 2'] },
 ['Bring both equations to the form = 0 before comparing ratios.', 'অনুপাত তুলনা কৰাৰ আগতে দুয়োটা সমীকৰণ = 0 আকাৰলৈ আনা।']),
F(4, '', [
 G(['ax² + bx + c = 0, a ≠ 0', 'ax² + bx + c = 0, a ≠ 0'], [
  [['Quadratic formula', 'দ্বিঘাত সূত্ৰ'], 'x = {−b ± √(b² − 4ac)|2a}'],
  [['Discriminant', 'প্ৰভেদক'], 'D = b² − 4ac']]),
 G(['Nature of roots', 'মূলৰ প্ৰকৃতি'], [
  [['D > 0', 'D > 0'], ['two different real roots', 'দুটা পৃথক বাস্তৱ মূল']],
  [['D = 0', 'D = 0'], ['two equal real roots, x = −{b|2a}', 'দুটা সমান বাস্তৱ মূল, x = −{b|2a}']],
  [['D < 0', 'D < 0'], ['no real root', 'কোনো বাস্তৱ মূল নাই']]])
], { q: ['Solve x² − 5x + 6 = 0.', 'সমাধান কৰা: x² − 5x + 6 = 0।'], s: ['D = 25 − 24 = 1', 'x = {5 ± 1|2}  →  x = 3, 2'] },
 ['Keep the sign of b and c when you put them into D.', 'D ত মান বহুৱাওঁতে b আৰু c ৰ চিন ঠিকে ৰাখিবা।']),
F(5, '', [
 G(['Arithmetic progression', 'সমান্তৰ প্ৰগতি'], [
  [['Common difference', 'সাধাৰণ অন্তৰ'], 'd = a_2 − a_1'],
  [['n-th term', 'n-তম পদ'], 'a_n = a + (n − 1)d'],
  [['n-th term from the end', 'শেষৰ পৰা n-তম পদ'], 'l − (n − 1)d'],
  [['Sum of n terms', 'n টা পদৰ যোগফল'], 'S_n = {n|2}[2a + (n − 1)d]'],
  [['Sum when last term l is known', 'শেষ পদ l জনা থাকিলে'], 'S_n = {n|2}(a + l)'],
  [['Term from the sum', 'যোগফলৰ পৰা পদ'], 'a_n = S_n − S_{n−1}'],
  [['First n natural numbers', 'প্ৰথম n টা স্বাভাৱিক সংখ্যা'], '{n(n + 1)|2}']])
], { q: ['Find the 10th term of 2, 7, 12, …', '2, 7, 12, … ৰ 10-তম পদ উলিওৱা।'], s: ['a = 2, d = 5', 'a_10 = 2 + 9 × 5 = 47'] },
 ['d can be negative. Always subtract the earlier term from the later one.', 'd ঋণাত্মক হ’ব পাৰে। সদায় পিছৰ পদৰ পৰা আগৰ পদ বিয়োগ কৰা।']),
F(6, 'bpt', [
 G(['Similarity', 'সাদৃশ্য'], [
  [['Basic proportionality theorem', 'থেলছৰ উপপাদ্য'], ['DE ∥ BC  ⇒  {AD|DB} = {AE|EC}', 'DE ∥ BC  ⇒  {AD|DB} = {AE|EC}']],
  [['Criteria for similar triangles', 'সদৃশ ত্ৰিভুজৰ চৰ্ত'], ['AAA (AA), SSS, SAS', 'কো-কো-কো (কো-কো), বা-বা-বা, বা-কো-বা']],
  [['Ratio of areas', 'কালিৰ অনুপাত'], ['{ar(ABC)|ar(PQR)} = ({AB|PQ})²', '{কালি(ABC)|কালি(PQR)} = ({AB|PQ})²']]]),
 G(['Right triangle', 'সমকোণী ত্ৰিভুজ'], [
  [['Pythagoras theorem', 'পাইথাগোৰাছৰ উপপাদ্য'], ['hypotenuse² = base² + height²', 'অতিভুজ² = ভূমি² + লম্ব²']],
  [['Converse', 'বিপৰীত উপপাদ্য'], ['If AC² = AB² + BC², then ∠B = 90°', 'AC² = AB² + BC² হ’লে ∠B = 90°']]])
], { q: ['Legs of a right triangle are 6 and 8. Find the hypotenuse.', 'সমকোণী ত্ৰিভুজৰ দুটা বাহু 6 আৰু 8। অতিভুজ উলিওৱা।'], s: ['√(36 + 64) = 10'] },
 ['Write the vertices of similar triangles in matching order.', 'সদৃশ ত্ৰিভুজৰ শীৰ্ষবিন্দুবোৰ অনুৰূপ ক্ৰমত লিখিবা।']),
F(7, 'coord', [
 G(['Points A(x_1, y_1), B(x_2, y_2)', 'বিন্দু A(x_1, y_1), B(x_2, y_2)'], [
  [['Distance', 'দূৰত্ব'], 'AB = √[(x_2 − x_1)² + (y_2 − y_1)²]'],
  [['Distance from origin', 'মূলবিন্দুৰ পৰা দূৰত্ব'], '√(x² + y²)'],
  [['Section formula, ratio m : n', 'ছেদ সূত্ৰ, অনুপাত m : n'], '({mx_2 + nx_1|m + n}, {my_2 + ny_1|m + n})'],
  [['Mid-point', 'মধ্যবিন্দু'], '({x_1 + x_2|2}, {y_1 + y_2|2})']]),
 G(['Triangle', 'ত্ৰিভুজ'], [
  [['Area', 'কালি'], '½ |x_1(y_2 − y_3) + x_2(y_3 − y_1) + x_3(y_1 − y_2)|'],
  [['Centroid', 'ভৰকেন্দ্ৰ'], '({x_1 + x_2 + x_3|3}, {y_1 + y_2 + y_3|3})'],
  [['Three points collinear', 'তিনিটা বিন্দু একেৰেখীয়'], ['area = 0', 'কালি = 0']]])
], { q: ['Distance between (1, 2) and (4, 6).', '(1, 2) আৰু (4, 6) ৰ দূৰত্ব উলিওৱা।'], s: ['√(3² + 4²) = 5'] },
 ['A point on the x-axis is (x, 0); on the y-axis it is (0, y).', 'x-অক্ষৰ বিন্দু (x, 0); y-অক্ষৰ বিন্দু (0, y)।']),
F(8, 'trig', [
 G(['Ratios', 'অনুপাত'], [
  [['sin θ, cosec θ', 'sin θ, cosec θ'], ['sin θ = {P|H},  cosec θ = {H|P}', 'sin θ = {ল|অ},  cosec θ = {অ|ল}']],
  [['cos θ, sec θ', 'cos θ, sec θ'], ['cos θ = {B|H},  sec θ = {H|B}', 'cos θ = {ভূ|অ},  sec θ = {অ|ভূ}']],
  [['tan θ, cot θ', 'tan θ, cot θ'], ['tan θ = {P|B} = {sin θ|cos θ},  cot θ = {B|P}', 'tan θ = {ল|ভূ} = {sin θ|cos θ},  cot θ = {ভূ|ল}']]]),
 G(['Values', 'মান'], [
  [['θ', 'θ'], '0°,   30°,   45°,   60°,   90°'],
  [['sin θ', 'sin θ'], '0,   {1|2},   {1|√2},   {√3|2},   1'],
  [['cos θ', 'cos θ'], '1,   {√3|2},   {1|√2},   {1|2},   0'],
  [['tan θ', 'tan θ'], ['0,   {1|√3},   1,   √3,   not defined', '0,   {1|√3},   1,   √3,   অসংজ্ঞাত']]]),
 G(['Identities', 'অভেদ'], [
  [['1', '1'], 'sin²θ + cos²θ = 1'], [['2', '2'], '1 + tan²θ = sec²θ'], [['3', '3'], '1 + cot²θ = cosec²θ']]),
 G(['Complementary angles', 'পূৰক কোণ'], [
  [['sin and cos', 'sin আৰু cos'], 'sin(90° − θ) = cos θ,  cos(90° − θ) = sin θ'],
  [['tan and cot', 'tan আৰু cot'], 'tan(90° − θ) = cot θ,  cot(90° − θ) = tan θ'],
  [['sec and cosec', 'sec আৰু cosec'], 'sec(90° − θ) = cosec θ,  cosec(90° − θ) = sec θ']])
], { q: ['If sin θ = 3/5, find cos θ.', 'sin θ = 3/5 হ’লে cos θ উলিওৱা।'], s: ['cos θ = √(1 − {9|25}) = {4|5}'] },
 ['sin²θ means (sin θ)², not sin(θ²).', 'sin²θ মানে (sin θ)², sin(θ²) নহয়।']),
F(9, 'height', [
 G(['Heights and distances', 'উচ্চতা আৰু দূৰত্ব'], [
  [['Height from angle of elevation', 'উন্নতি কোণৰ পৰা উচ্চতা'], ['height = distance × tan θ', 'উচ্চতা = দূৰত্ব × tan θ']],
  [['Length of ladder or string', 'জখলা বা ৰছীৰ দৈৰ্ঘ্য'], ['length = {height|sin θ}', 'দৈৰ্ঘ্য = {উচ্চতা|sin θ}']],
  [['Angle of depression', 'অৱনতি কোণ'], ['equals the angle of elevation from the other end', 'আনটো মূৰৰ পৰা উন্নতি কোণৰ সমান']],
  [['Useful values', 'দৰকাৰী মান'], '√2 ≈ 1.414,  √3 ≈ 1.732']])
], { q: ['From 30 m away the angle of elevation of a tower top is 45°. Find the height.', 'টাৱাৰৰ পৰা 30 m দূৰৰ পৰা শীৰ্ষৰ উন্নতি কোণ 45°। উচ্চতা কিমান?'], s: ['h = 30 × tan 45° = 30 m'] },
 ['Draw the figure first and mark the right angle.', 'প্ৰথমে চিত্ৰ আঁকি সমকোণটো চিহ্নিত কৰা।']),
F(10, 'tangent', [
 G(['Tangent to a circle', 'বৃত্তৰ স্পৰ্শক'], [
  [['Tangent and radius', 'স্পৰ্শক আৰু ব্যাসাৰ্ধ'], ['OT ⊥ PT at the point of contact T', 'স্পৰ্শবিন্দু T ত OT ⊥ PT']],
  [['Two tangents from an external point', 'বাহিৰৰ বিন্দুৰ পৰা দুডাল স্পৰ্শক'], 'PA = PB'],
  [['Length of tangent', 'স্পৰ্শকৰ দৈৰ্ঘ্য'], 'PT = √(OP² − r²)'],
  [['Angle between tangents', 'স্পৰ্শক দুডালৰ মাজৰ কোণ'], '∠APB + ∠AOB = 180°'],
  [['Number of tangents from a point', 'এটা বিন্দুৰ পৰা স্পৰ্শকৰ সংখ্যা'], ['inside: 0, on the circle: 1, outside: 2', 'ভিতৰত: 0, বৃত্তত: 1, বাহিৰত: 2']]])
], { q: ['OP = 13 cm, r = 5 cm. Find the tangent PT.', 'OP = 13 cm, r = 5 cm। স্পৰ্শক PT উলিওৱা।'], s: ['PT = √(169 − 25) = 12 cm'] },
 ['State "radius is perpendicular to tangent" as the reason in proofs.', 'প্ৰমাণত কাৰণ হিচাপে "ব্যাসাৰ্ধ স্পৰ্শকৰ লম্ব" লিখিবা।']),
F(11, 'sector', [
 G(['Circle', 'বৃত্ত'], [
  [['Circumference', 'পৰিধি'], '2πr = πd'],
  [['Area', 'কালি'], 'πr²'],
  [['Semicircle perimeter', 'অৰ্ধবৃত্তৰ পৰিসীমা'], 'πr + 2r'],
  [['Ring between radii R and r', 'R আৰু r ৰ মাজৰ আঙঠি'], 'π(R² − r²)']]),
 G(['Sector and segment, angle θ', 'বৃত্তকলা আৰু বৃত্তখণ্ড, কোণ θ'], [
  [['Length of arc', 'চাপৰ দৈৰ্ঘ্য'], '{θ|360°} × 2πr'],
  [['Area of sector', 'বৃত্তকলাৰ কালি'], '{θ|360°} × πr²'],
  [['Minor segment', 'লঘু বৃত্তখণ্ড'], ['sector area − triangle area', 'বৃত্তকলাৰ কালি − ত্ৰিভুজৰ কালি']],
  [['Major segment', 'গুৰু বৃত্তখণ্ড'], ['πr² − minor segment', 'πr² − লঘু বৃত্তখণ্ড']]])
], { q: ['Area of a sector with r = 7 cm and θ = 90°.', 'r = 7 cm, θ = 90° হ’লে বৃত্তকলাৰ কালি।'], s: ['{90|360} × {22|7} × 49 = 38.5 cm²'] },
 ['Use π = 22/7 unless the question says 3.14.', 'প্ৰশ্নত 3.14 নকলে π = 22/7 লোৱা।']),
F(12, 'solids', [
 G(['Cuboid and cube', 'আয়তীয় ঘনক আৰু ঘনক'], [
  [['Cuboid', 'আয়তীয় ঘনক'], ['V = lbh,  TSA = 2(lb + bh + hl)', 'আয়তন = lbh,  মুঠ পৃষ্ঠকালি = 2(lb + bh + hl)']],
  [['Cube', 'ঘনক'], ['V = a³,  TSA = 6a²', 'আয়তন = a³,  মুঠ পৃষ্ঠকালি = 6a²']]]),
 G(['Round solids', 'ঘূৰণীয়া গোটা বস্তু'], [
  [['Cylinder', 'বেলন'], 'V = πr²h,  CSA = 2πrh,  TSA = 2πr(r + h)'],
  [['Cone', 'শংকু'], 'V = ⅓πr²h,  CSA = πrl,  TSA = πr(l + r),  l = √(r² + h²)'],
  [['Sphere', 'গোলক'], 'V = {4|3}πr³,  A = 4πr²'],
  [['Hemisphere', 'অৰ্ধগোলক'], 'V = {2|3}πr³,  CSA = 2πr²,  TSA = 3πr²'],
  [['Frustum of a cone', 'শংকুৰ ছিন্নক'], 'V = ⅓πh(R² + r² + Rr),  CSA = πl(R + r),  l = √[h² + (R − r)²]']]),
 G(['Conversion', 'ৰূপান্তৰ'], [
  [['Melting and recasting', 'গলাই নতুনকৈ গঢ়িলে'], ['volume stays the same', 'আয়তন একে থাকে']],
  [['Units', 'একক'], '1 m³ = 1000 L,  1 L = 1000 cm³']])
], { q: ['Volume of a cylinder with r = 7 cm, h = 10 cm.', 'r = 7 cm, h = 10 cm বেলনৰ আয়তন।'], s: ['{22|7} × 49 × 10 = 1540 cm³'] },
 ['When two solids are joined, do not count the joined face in surface area.', 'দুটা বস্তু লগ লগালে পৃষ্ঠকালিত সংযোগস্থলৰ তল নধৰিবা।']),
F(13, '', [
 G(['Mean', 'মাধ্য'], [
  [['Direct method', 'প্ৰত্যক্ষ পদ্ধতি'], 'x̄ = {Σf_ix_i|Σf_i}'],
  [['Assumed mean', 'কল্পিত মাধ্য পদ্ধতি'], 'x̄ = a + {Σf_id_i|Σf_i},  d_i = x_i − a'],
  [['Step deviation', 'পদ-বিচ্যুতি পদ্ধতি'], 'x̄ = a + ({Σf_iu_i|Σf_i}) × h,  u_i = {x_i − a|h}'],
  [['Class mark', 'শ্ৰেণী-চিহ্ন'], ['{upper limit + lower limit|2}', '{উচ্চ সীমা + নিম্ন সীমা|2}']]]),
 G(['Mode and median', 'বহুলক আৰু মধ্যমা'], [
  [['Mode', 'বহুলক'], 'l + ({f_1 − f_0|2f_1 − f_0 − f_2}) × h'],
  [['Median', 'মধ্যমা'], 'l + ({{n|2} − cf|f}) × h'],
  [['Empirical relation', 'সম্পৰ্ক'], ['3 Median = Mode + 2 Mean', '3 মধ্যমা = বহুলক + 2 মাধ্য']]])
], { q: ['Mean is 20 and median is 22. Estimate the mode.', 'মাধ্য 20, মধ্যমা 22 হ’লে বহুলক কিমান?'], s: ['3 × 22 − 2 × 20 = 26'] },
 ['l is the lower limit of the mode or median class, not of the first class.', 'l হৈছে বহুলক বা মধ্যমা শ্ৰেণীৰ নিম্ন সীমা, প্ৰথম শ্ৰেণীৰ নহয়।']),
F(14, '', [
 G(['Probability', 'সম্ভাৱিতা'], [
  [['Probability of event E', 'ঘটনা E ৰ সম্ভাৱিতা'], ['P(E) = {favourable outcomes|total outcomes}', 'P(E) = {অনুকূল ফলাফল|মুঠ ফলাফল}']],
  [['Range', 'সীমা'], '0 ≤ P(E) ≤ 1'],
  [['Complement', 'পূৰক ঘটনা'], 'P(E) + P(not E) = 1'],
  [['Sure and impossible events', 'নিশ্চিত আৰু অসম্ভৱ ঘটনা'], 'P = 1,  P = 0']]),
 G(['Sample spaces', 'মুঠ ফলাফল'], [
  [['One, two, three coins', 'এটা, দুটা, তিনিটা মুদ্ৰা'], '2,  4,  8'],
  [['One die, two dice', 'এটা, দুটা লুডুগুটি'], '6,  36'],
  [['Pack of cards', 'তাচৰ পেকেট'], ['52 = 4 suits × 13; 26 red, 26 black; 12 face cards', '52 = 4 ৰং × 13; 26 ৰঙা, 26 ক’লা; 12 খন ছবিযুক্ত তাচ']]])
], { q: ['Probability of getting an even number on a die.', 'লুডুগুটিত যুগ্ম সংখ্যা পোৱাৰ সম্ভাৱিতা।'], s: ['{3|6} = {1|2}'] },
 ['A probability can never be negative or more than 1.', 'সম্ভাৱিতা কেতিয়াও ঋণাত্মক বা 1 তকৈ বেছি নহয়।'])
];

const C9 = [
F(1, '', [
 G(['Numbers', 'সংখ্যা'], [
  [['Rational number', 'পৰিমেয় সংখ্যা'], ['{p|q}, p and q integers, q ≠ 0', '{p|q}, p আৰু q অখণ্ড সংখ্যা, q ≠ 0']],
  [['Decimal form', 'দশমিক ৰূপ'], ['rational: terminating or repeating; irrational: neither', 'পৰিমেয়: সান্ত বা পৌনঃপুনিক; অপৰিমেয়: দুয়োটাৰ এটাও নহয়']]]),
 G(['Surds', 'কৰণী'], [
  [['Product and quotient', 'পূৰণ আৰু হৰণ'], '√(ab) = √a √b,  √({a|b}) = {√a|√b}'],
  [['Conjugates', 'অনুবন্ধী'], '(√a + √b)(√a − √b) = a − b'],
  [['Square of a sum', 'যোগফলৰ বৰ্গ'], '(√a + √b)² = a + 2√(ab) + b'],
  [['Rationalising', 'হৰৰ পৰিমেয়কৰণ'], '{1|√a + b} = {√a − b|a − b²}']]),
 G(['Laws of exponents', 'সূচকৰ নিয়ম'], [
  [['Product, quotient', 'পূৰণ, হৰণ'], 'aᵐ × aⁿ = aᵐ⁺ⁿ,  aᵐ ÷ aⁿ = aᵐ⁻ⁿ'],
  [['Power of power', 'ঘাতৰ ঘাত'], '(aᵐ)ⁿ = aᵐⁿ,  aᵐbᵐ = (ab)ᵐ'],
  [['Zero, negative, fraction', 'শূন্য, ঋণাত্মক, ভগ্নাংশ'], 'a⁰ = 1,  a⁻ⁿ = {1|aⁿ},  a^(m/n) = ⁿ√(aᵐ)']])
], { q: ['Rationalise 1/(√2 + 1).', '1/(√2 + 1) ৰ হৰ পৰিমেয় কৰা।'], s: ['{√2 − 1|2 − 1} = √2 − 1'] },
 ['√(a + b) is not equal to √a + √b.', '√(a + b) আৰু √a + √b সমান নহয়।']),
F(2, '', [
 G(['Theorems', 'উপপাদ্য'], [
  [['Remainder theorem', 'ভাগশেষ উপপাদ্য'], ['p(x) ÷ (x − a) leaves remainder p(a)', 'p(x) ক (x − a) ৰে হৰিলে ভাগশেষ p(a)']],
  [['Factor theorem', 'উৎপাদক উপপাদ্য'], ['(x − a) is a factor ⇔ p(a) = 0', '(x − a) উৎপাদক ⇔ p(a) = 0']]]),
 G(['Identities', 'অভেদ'], [
  [['1', '1'], '(a ± b)² = a² ± 2ab + b²'],
  [['2', '2'], 'a² − b² = (a + b)(a − b)'],
  [['3', '3'], '(x + a)(x + b) = x² + (a + b)x + ab'],
  [['4', '4'], '(a + b + c)² = a² + b² + c² + 2ab + 2bc + 2ca'],
  [['5', '5'], '(a ± b)³ = a³ ± b³ ± 3ab(a ± b)'],
  [['6', '6'], 'a³ + b³ = (a + b)(a² − ab + b²)'],
  [['7', '7'], 'a³ − b³ = (a − b)(a² + ab + b²)'],
  [['8', '8'], 'a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca)'],
  [['If a + b + c = 0', 'যদি a + b + c = 0'], 'a³ + b³ + c³ = 3abc']])
], { q: ['Find 99² using an identity.', 'অভেদ ব্যৱহাৰ কৰি 99² উলিওৱা।'], s: ['(100 − 1)² = 10000 − 200 + 1 = 9801'] },
 ['For (x + 2), put x = −2 in the remainder theorem.', '(x + 2) ৰ ক্ষেত্ৰত ভাগশেষ উপপাদ্যত x = −2 বহুওৱা।']),
F(3, 'coord', [
 G(['Cartesian plane', 'কাৰ্টেছীয় সমতল'], [
  [['Origin', 'মূলবিন্দু'], '(0, 0)'],
  [['Point on x-axis, y-axis', 'x-অক্ষ, y-অক্ষৰ বিন্দু'], '(x, 0),  (0, y)'],
  [['Quadrant I, II', 'প্ৰথম, দ্বিতীয় চোক'], '(+, +),  (−, +)'],
  [['Quadrant III, IV', 'তৃতীয়, চতুৰ্থ চোক'], '(−, −),  (+, −)'],
  [['Names', 'নাম'], ['x = abscissa, y = ordinate', 'x = ভুজ, y = কোটি']]])
], { q: ['In which quadrant is (−3, 5)?', '(−3, 5) কোন চোকত আছে?'], s: ['II'] },
 ['(a, b) and (b, a) are different points unless a = b.', 'a = b নহ’লে (a, b) আৰু (b, a) বেলেগ বিন্দু।']),
F(4, '', [
 G(['Linear equation in two variables', 'দুটা চলকযুক্ত ৰৈখিক সমীকৰণ'], [
  [['Standard form', 'সাধাৰণ আকাৰ'], 'ax + by + c = 0, (a, b ≠ 0, 0)'],
  [['Solutions', 'সমাধান'], ['infinitely many', 'অসীম সংখ্যক']],
  [['Graph', 'লেখ'], ['a straight line', 'এডাল সৰলৰেখা']],
  [['Lines parallel to axes', 'অক্ষৰ সমান্তৰাল ৰেখা'], ['x = a (parallel to y-axis), y = b (parallel to x-axis)', 'x = a (y-অক্ষৰ সমান্তৰাল), y = b (x-অক্ষৰ সমান্তৰাল)']],
  [['Line through origin', 'মূলবিন্দুৰে যোৱা ৰেখা'], 'y = mx']])
], { q: ['Give two solutions of 2x + y = 6.', '2x + y = 6 ৰ দুটা সমাধান লিখা।'], s: ['(0, 6),  (3, 0)'] },
 ['Plot three points; all three must fall on one line.', 'তিনিটা বিন্দু বহুওৱা; তিনিওটা একে ৰেখাত পৰিব লাগে।']),
F(5, '', [
 G(['Euclid’s axioms', 'ইউক্লিডৰ স্বতঃসিদ্ধ'], [
  [['1', '1'], ['Things equal to the same thing are equal to one another.', 'যিবোৰ বস্তু একেটা বস্তুৰ সমান, সেইবোৰ পৰস্পৰ সমান।']],
  [['2, 3', '2, 3'], ['If equals are added to or subtracted from equals, the results are equal.', 'সমানৰ লগত সমান যোগ বা বিয়োগ কৰিলে ফল সমান হয়।']],
  [['4', '4'], ['Things which coincide are equal.', 'যিবোৰ বস্তু সম্পূৰ্ণকৈ মিলি যায়, সেইবোৰ সমান।']],
  [['5', '5'], ['The whole is greater than the part.', 'সমগ্ৰ অংশতকৈ ডাঙৰ।']]]),
 G(['Postulates', 'স্বীকাৰ্য'], [
  [['1', '1'], ['A straight line can be drawn from any point to any other point.', 'যিকোনো এটা বিন্দুৰ পৰা আন এটা বিন্দুলৈ সৰলৰেখা টানিব পাৰি।']],
  [['2, 3', '2, 3'], ['A line segment can be extended; a circle can be drawn with any centre and radius.', 'ৰেখাখণ্ড বঢ়াব পাৰি; যিকোনো কেন্দ্ৰ আৰু ব্যাসাৰ্ধৰে বৃত্ত আঁকিব পাৰি।']],
  [['4', '4'], ['All right angles are equal.', 'সকলো সমকোণ সমান।']],
  [['5', '5'], ['Two lines meet on the side where the interior angles add to less than 180°.', 'অন্তঃকোণ দুটাৰ যোগফল 180° তকৈ কম হোৱা ফালে ৰেখা দুডাল মিলে।']]])
], { q: ['If AB = PQ and PQ = XY, what follows?', 'AB = PQ আৰু PQ = XY হ’লে কি পোৱা যায়?'], s: ['AB = XY'] },
 ['An axiom or postulate is accepted without proof; a theorem is proved.', 'স্বতঃসিদ্ধ আৰু স্বীকাৰ্য বিনা প্ৰমাণে মানি লোৱা হয়; উপপাদ্য প্ৰমাণ কৰিব লাগে।']),
F(6, 'parallel', [
 G(['Angles', 'কোণ'], [
  [['Complementary, supplementary', 'পূৰক, সম্পূৰক'], ['sum 90°,  sum 180°', 'যোগফল 90°,  যোগফল 180°']],
  [['Linear pair', 'ৰৈখিক যোৰ'], '∠1 + ∠2 = 180°'],
  [['Vertically opposite angles', 'বিপ্ৰতীপ কোণ'], ['are equal', 'সমান']]]),
 G(['Parallel lines and transversal', 'সমান্তৰাল ৰেখা আৰু ছেদক'], [
  [['Corresponding angles', 'অনুৰূপ কোণ'], ['equal', 'সমান']],
  [['Alternate interior angles', 'একান্তৰ কোণ'], ['equal', 'সমান']],
  [['Co-interior angles', 'একে ফালৰ অন্তঃকোণ'], ['sum 180°', 'যোগফল 180°']]]),
 G(['Triangle', 'ত্ৰিভুজ'], [
  [['Angle sum', 'কোণৰ যোগফল'], '∠A + ∠B + ∠C = 180°'],
  [['Exterior angle', 'বহিঃকোণ'], ['= sum of the two opposite interior angles', '= বিপৰীত অন্তঃকোণ দুটাৰ যোগফল']]])
], { q: ['One angle of a linear pair is 70°. Find the other.', 'ৰৈখিক যোৰৰ এটা কোণ 70°। আনটো কিমান?'], s: ['180° − 70° = 110°'] },
 ['Use these angle rules only after saying which lines are parallel.', 'কোন ৰেখা সমান্তৰাল সেইটো উল্লেখ কৰিহে এই নিয়ম খটুৱাবা।']),
F(7, '', [
 G(['Congruence', 'সৰ্বসমতা'], [
  [['Rules', 'চৰ্ত'], ['SAS, ASA, AAS, SSS, RHS', 'বা-কো-বা, কো-বা-কো, কো-কো-বা, বা-বা-বা, সমকোণ-অতিভুজ-বাহু']],
  [['After congruence', 'সৰ্বসমতাৰ পিছত'], ['CPCT: matching parts are equal', 'CPCT: অনুৰূপ অংশবোৰ সমান']]]),
 G(['Isosceles and inequalities', 'সমদ্বিবাহু আৰু অসমতা'], [
  [['Equal sides', 'সমান বাহু'], 'AB = AC ⇒ ∠B = ∠C'],
  [['Equilateral triangle', 'সমবাহু ত্ৰিভুজ'], ['each angle 60°', 'প্ৰতিটো কোণ 60°']],
  [['Longer side', 'দীঘল বাহু'], ['is opposite the larger angle', 'ডাঙৰ কোণটোৰ বিপৰীতে থাকে']],
  [['Triangle inequality', 'ত্ৰিভুজৰ অসমতা'], 'a + b > c']])
], { q: ['Can 2, 3, 6 be sides of a triangle?', '2, 3, 6 ত্ৰিভুজৰ বাহু হ’ব পাৰেনে?'], s: ['2 + 3 < 6  →  ✗'] },
 ['AAA and SSA do not prove congruence.', 'কো-কো-কো আৰু বা-বা-কো ৰে সৰ্বসমতা প্ৰমাণ নহয়।']),
F(8, 'midpoint', [
 G(['Angles', 'কোণ'], [
  [['Sum of angles of a quadrilateral', 'চতুৰ্ভুজৰ কোণৰ যোগফল'], '360°']]),
 G(['Parallelogram', 'সামান্তৰিক'], [
  [['Opposite sides and angles', 'বিপৰীত বাহু আৰু কোণ'], ['equal', 'সমান']],
  [['Diagonals', 'কৰ্ণ'], ['bisect each other', 'পৰস্পৰক সমদ্বিখণ্ডিত কৰে']],
  [['Rectangle', 'আয়ত'], ['diagonals equal', 'কৰ্ণ সমান']],
  [['Rhombus', 'ৰম্বাছ'], ['diagonals bisect at 90°', 'কৰ্ণ 90° ত সমদ্বিখণ্ডিত']],
  [['Square', 'বৰ্গ'], ['diagonals equal and at 90°', 'কৰ্ণ সমান আৰু 90° ত ছেদ কৰে']]]),
 G(['Mid-point theorem', 'মধ্যবিন্দু উপপাদ্য'], [
  [['D, E mid-points of AB, AC', 'D, E — AB, AC ৰ মধ্যবিন্দু'], 'DE ∥ BC,  DE = ½BC']])
], { q: ['BC = 10 cm. Find DE joining the mid-points.', 'BC = 10 cm। মধ্যবিন্দু সংযোজী DE কিমান?'], s: ['DE = 5 cm'] },
 ['Every square is a rectangle and a rhombus, not the other way round.', 'প্ৰতিটো বৰ্গ আয়ত আৰু ৰম্বাছ, কিন্তু ওলোটাটো সত্য নহয়।']),
F(9, 'pgram', [
 G(['Area', 'কালি'], [
  [['Parallelogram', 'সামান্তৰিক'], ['base × height', 'ভূমি × উচ্চতা']],
  [['Triangle', 'ত্ৰিভুজ'], ['½ × base × height', '½ × ভূমি × উচ্চতা']],
  [['Rhombus', 'ৰম্বাছ'], '½ × d_1 × d_2'],
  [['Trapezium', 'ট্ৰেপিজিয়াম'], '½ (a + b) × h']]),
 G(['Same base, same parallels', 'একে ভূমি, একে সমান্তৰাল'], [
  [['Two parallelograms', 'দুটা সামান্তৰিক'], ['equal areas', 'কালি সমান']],
  [['Two triangles', 'দুটা ত্ৰিভুজ'], ['equal areas', 'কালি সমান']],
  [['Triangle and parallelogram', 'ত্ৰিভুজ আৰু সামান্তৰিক'], ['triangle = ½ parallelogram', 'ত্ৰিভুজ = সামান্তৰিকৰ ½']],
  [['Median of a triangle', 'ত্ৰিভুজৰ মধ্যমা'], ['divides it into two equal areas', 'ত্ৰিভুজক সমান কালিৰ দুটা ভাগ কৰে']]])
], { q: ['A parallelogram has area 48 cm². Area of a triangle on the same base between the same parallels?', 'সামান্তৰিকৰ কালি 48 cm²। একে ভূমি আৰু সমান্তৰালৰ ত্ৰিভুজৰ কালি?'], s: ['24 cm²'] },
 ['Height is the perpendicular distance, not the slant side.', 'উচ্চতা মানে লম্ব দূৰত্ব, হেলনীয়া বাহু নহয়।']),
F(10, 'arc', [
 G(['Chords', 'জ্যা'], [
  [['Equal chords', 'সমান জ্যা'], ['equal angles at the centre, equal distance from it', 'কেন্দ্ৰত সমান কোণ, কেন্দ্ৰৰ পৰা সমদূৰত্ব']],
  [['Perpendicular from centre', 'কেন্দ্ৰৰ পৰা লম্ব'], ['bisects the chord', 'জ্যাডালক সমদ্বিখণ্ডিত কৰে']],
  [['Three non-collinear points', 'একেৰেখীয় নোহোৱা তিনিটা বিন্দু'], ['exactly one circle', 'কেৱল এটা বৃত্ত']]]),
 G(['Angles', 'কোণ'], [
  [['Angle at the centre', 'কেন্দ্ৰস্থ কোণ'], '∠AOB = 2∠ACB'],
  [['Angles in the same segment', 'একে বৃত্তখণ্ডৰ কোণ'], ['equal', 'সমান']],
  [['Angle in a semicircle', 'অৰ্ধবৃত্তস্থ কোণ'], '90°'],
  [['Cyclic quadrilateral', 'চক্ৰীয় চতুৰ্ভুজ'], '∠A + ∠C = 180°,  ∠B + ∠D = 180°']])
], { q: ['∠AOB = 100°. Find ∠ACB on the major arc.', '∠AOB = 100°। গুৰু চাপৰ ∠ACB কিমান?'], s: ['100° ÷ 2 = 50°'] },
 ['The centre angle is double only for the same arc.', 'একেটা চাপৰ বাবেহে কেন্দ্ৰস্থ কোণ দুগুণ হয়।']),
F(11, 'heron', [
 G(['Heron’s formula', 'হিৰণৰ সূত্ৰ'], [
  [['Semi-perimeter', 'অৰ্ধ পৰিসীমা'], 's = {a + b + c|2}'],
  [['Area of triangle', 'ত্ৰিভুজৰ কালি'], '√[s(s − a)(s − b)(s − c)]']]),
 G(['Special cases', 'বিশেষ ক্ষেত্ৰ'], [
  [['Equilateral, side a', 'সমবাহু, বাহু a'], '{√3|4} a²,  h = {√3|2} a'],
  [['Isosceles, sides a, a, b', 'সমদ্বিবাহু, বাহু a, a, b'], '{b|4} √(4a² − b²)'],
  [['Quadrilateral', 'চতুৰ্ভুজ'], ['split into two triangles by a diagonal', 'কৰ্ণ টানি দুটা ত্ৰিভুজত ভাগ কৰা']]])
], { q: ['Sides 3, 4, 5 cm. Find the area.', 'বাহু 3, 4, 5 cm। কালি উলিওৱা।'], s: ['s = 6', '√(6 × 3 × 2 × 1) = 6 cm²'] },
 ['s is half the perimeter, not the perimeter.', 's হৈছে পৰিসীমাৰ আধা, সম্পূৰ্ণ পৰিসীমা নহয়।']),
F(12, 'solids', [
 G(['Cuboid and cube', 'আয়তীয় ঘনক আৰু ঘনক'], [
  [['Cuboid', 'আয়তীয় ঘনক'], 'V = lbh,  LSA = 2h(l + b),  TSA = 2(lb + bh + hl)'],
  [['Cube', 'ঘনক'], 'V = a³,  LSA = 4a²,  TSA = 6a²']]),
 G(['Round solids', 'ঘূৰণীয়া গোটা বস্তু'], [
  [['Cylinder', 'বেলন'], 'V = πr²h,  CSA = 2πrh,  TSA = 2πr(r + h)'],
  [['Cone', 'শংকু'], 'V = ⅓πr²h,  CSA = πrl,  TSA = πr(l + r),  l = √(r² + h²)'],
  [['Sphere', 'গোলক'], 'V = {4|3}πr³,  A = 4πr²'],
  [['Hemisphere', 'অৰ্ধগোলক'], 'V = {2|3}πr³,  CSA = 2πr²,  TSA = 3πr²']])
], { q: ['Surface area of a sphere of radius 7 cm.', '7 cm ব্যাসাৰ্ধৰ গোলকৰ পৃষ্ঠকালি।'], s: ['4 × {22|7} × 49 = 616 cm²'] },
 ['If the diameter is given, halve it first.', 'ব্যাস দিয়া থাকিলে প্ৰথমে আধা কৰি ব্যাসাৰ্ধ লোৱা।']),
F(13, '', [
 G(['Data', 'তথ্য'], [
  [['Range', 'পৰিসৰ'], ['highest − lowest', 'সৰ্বোচ্চ − সৰ্বনিম্ন']],
  [['Class mark', 'শ্ৰেণী-চিহ্ন'], ['{upper limit + lower limit|2}', '{উচ্চ সীমা + নিম্ন সীমা|2}']],
  [['Histogram, unequal widths', 'অসমান প্ৰস্থৰ আয়তলেখ'], ['height = {frequency|class width} × smallest width', 'উচ্চতা = {বাৰংবাৰতা|শ্ৰেণী-প্ৰস্থ} × সৰ্বনিম্ন প্ৰস্থ']]]),
 G(['Central tendency', 'কেন্দ্ৰীয় প্ৰৱণতা'], [
  [['Mean', 'মাধ্য'], 'x̄ = {Σx|n} = {Σf_ix_i|Σf_i}'],
  [['Median, n odd', 'মধ্যমা, n অযুগ্ম'], ['({n + 1|2})th value', '({n + 1|2}) তম মান']],
  [['Median, n even', 'মধ্যমা, n যুগ্ম'], ['mean of ({n|2})th and ({n|2} + 1)th values', '({n|2}) আৰু ({n|2} + 1) তম মানৰ গড়']],
  [['Mode', 'বহুলক'], ['the most frequent value', 'আটাইতকৈ বেছিকৈ থকা মান']]])
], { q: ['Median of 7, 3, 9, 5, 11.', '7, 3, 9, 5, 11 ৰ মধ্যমা।'], s: ['3, 5, 7, 9, 11  →  7'] },
 ['Arrange the data in order before finding the median.', 'মধ্যমা উলিওৱাৰ আগতে তথ্যবোৰ ক্ৰমত সজাবা।']),
F(14, '', [
 G(['Probability', 'সম্ভাৱিতা'], [
  [['Experimental probability', 'পৰীক্ষামূলক সম্ভাৱিতা'], ['P(E) = {times E happened|total trials}', 'P(E) = {E ঘটা বাৰ|মুঠ পৰীক্ষা}']],
  [['Range', 'সীমা'], '0 ≤ P(E) ≤ 1'],
  [['All elementary events', 'সকলো প্ৰাথমিক ঘটনা'], ['their probabilities add to 1', 'সম্ভাৱিতাৰ যোগফল 1']]])
], { q: ['Heads came 45 times in 100 tosses. Find P(head).', '100 বাৰ টছত 45 বাৰ মুণ্ড পৰিল। P(মুণ্ড)?'], s: ['{45|100} = 0.45'] },
 ['Experimental probability changes with the number of trials.', 'পৰীক্ষাৰ সংখ্যা সলনি হ’লে পৰীক্ষামূলক সম্ভাৱিতাও সলনি হয়।']),
F(15, '', [
 G(['Constructions with ruler and compasses', 'স্কেল আৰু কম্পাছেৰে অংকন'], [
  [['Basic', 'মৌলিক'], ['bisector of an angle, perpendicular bisector of a segment, 60°', 'কোণৰ সমদ্বিখণ্ডক, ৰেখাখণ্ডৰ লম্ব সমদ্বিখণ্ডক, 60°']],
  [['Angles from 60° and 90°', '60° আৰু 90° ৰ পৰা'], '30°, 15°, 45°, 75°, 105°, 120°'],
  [['Triangle: base, base angle, sum of other sides', 'ভূমি, ভূমিকোণ, আন দুই বাহুৰ যোগফল'], ['possible only if the sum > base', 'যোগফল > ভূমি হ’লেহে সম্ভৱ']],
  [['Triangle: perimeter and two base angles', 'পৰিসীমা আৰু দুটা ভূমিকোণ'], ['draw a segment equal to the perimeter and bisect the angles', 'পৰিসীমাৰ সমান ৰেখাখণ্ড টানি কোণ দুটা সমদ্বিখণ্ডিত কৰা']]])
], { q: ['How do you get 75°?', '75° কেনেকৈ আঁকিবা?'], s: ['60° + ½ × (90° − 60°) = 75°'] },
 ['Do not rub out the construction arcs.', 'অংকনৰ চাপবোৰ মচি নেপেলাবা।'])
];
module.exports = { 10: C10, 9: C9 };
