// ADRE (Assam Direct Recruitment Examination) practice courses. They sit in the "Custom" group on the first page.
// ONE FILE: English, Assamese and Bengali medium courses, each with sample chapters and previous year questions (PYQ).
// Each course has `medium` ('English' | 'Assamese' | 'Bengali') and `base` ('gk' | 'maths' | 'reasoning' | 'english').
// PYQ chapters: 11 = Grade III, 12 = Grade IV (ADRE 2022 and 2024 papers). The English Language subject stays in English in every medium.
// Question ids: English ag11-1 / Assamese asg11-1 / Bengali bng11-1 (g, m, r, e = GK, Maths, Reasoning, English + chapter number + question number).
// `context` on a chapter is hidden from students and only sent to the AI (it holds the answer key, in English).
// Chapters with `locked: true` (and no sections) show a lock in the index until their questions are added.
const Q = (id, no, text, options, extra = {}) => ({ id, no, label: `Q${no}.`, text, options, ...extra });
const sec = (title, qs) => ({ title, questions: qs });

// ---------- Previous year questions, English (chapters 11 and 12) ----------
const PYQ = (() => {
return {
  gk: [
    {
      no: 11, title: 'PYQ: Grade III', kind: 'PYQ · Grade III · 2022 and 2024',
      context: `Answer key and notes (ADRE previous year questions, Grade III, gk). Each line shows the paper and its original question number:
Q1 (Grade III · 2024 · Paper IV, paper Q5) = B. India has a federal system with a strong Centre. Residual powers (subjects not listed in any list) rest with the Union. This idea is borrowed from the Constitution of Canada.
Q2 (Grade III · 2024 · Paper IV, paper Q12) = A. The Battle of Saraighat (1671) was fought on the Brahmaputra at Guwahati. The Ahoms under Lachit Borphukan defeated the Mughal army sent by Emperor Aurangzeb under Ram Singh I.
Q3 (Grade III · 2024 · Paper IV, paper Q21) = C. The Olympic flag has five rings (blue, yellow, black, green and red) on a white background. Orange is not used.
Q4 (Grade III · 2024 · Paper IV, paper Q34) = C. When a river cuts through the neck of a meander, the cut-off loop becomes a curved lake called an oxbow lake.
Q5 (Grade III · 2024 · Paper IV, paper Q63) = A. Umananda Temple (Shiva) stands on Bhasmachal hill on Peacock Island in the Brahmaputra at Guwahati. Nilachal is the hill of the Kamakhya Temple.
Q6 (Grade III · 2024 · Paper IV, paper Q88) = D. Volodymyr Zelenskyy has been the President of Ukraine since May 2019.
Q7 (Grade III · 2022 · Paper IV, paper Q9) = C. The Second Battle of Panipat was fought on 5 November 1556. Akbar's forces under Bairam Khan defeated Hemu. (1526 was the First Battle of Panipat.)
Q8 (Grade III · 2022 · Paper IV, paper Q18) = C. The Bodoland Territorial Council (formed in 2003) is an autonomous council under the Sixth Schedule, which covers tribal areas of Assam, Meghalaya, Tripura and Mizoram.
Q9 (Grade III · 2022 · Paper IV, paper Q44) = C. The Dikhow joins the Brahmaputra from the south (it rises in the Naga hills). Manas, Subansiri and Ranganadi are north-bank tributaries.
Q10 (Grade III · 2022 · Paper IV, paper Q46) = D. Manas National Park is a UNESCO World Heritage Site (natural, inscribed 1985). Majuli, Sualkuchi and Kamakhya Temple are not on the list.`,
      sections: [
        sec('Grade III · 2024 · Paper IV', [
          Q('ag11-1', 1, 'From the Constitution of which country has India borrowed the concept of residual powers?', ['A) Belgium', 'B) Canada', 'C) France', 'D) Switzerland']),
          Q('ag11-2', 2, 'Name the Mughal emperor whose army was defeated at the Battle of Saraighat.', ['A) Aurangzeb', 'B) Shah Jahan', 'C) Babur', 'D) Humayun']),
          Q('ag11-3', 3, 'Which of the following colours is NOT seen on the Olympic flag?', ['A) Green', 'B) Yellow', 'C) Orange', 'D) Black']),
          Q('ag11-4', 4, 'A curved waterbody formed when a river changes its course to take a shorter path is known as:', ['A) Archipelago', 'B) Isthmus', 'C) Oxbow lake', 'D) Delta']),
          Q('ag11-5', 5, 'On which island hillock is the Umananda Temple situated?', ['A) Bhasmachal', 'B) Sandhyachal', 'C) Nilachal', 'D) Chitrachal']),
          Q('ag11-6', 6, 'As on 1st of January, 2024, who is the President of Ukraine?', ['A) Joe Biden', 'B) Vladimir Putin', 'C) Valerii Zaluzhnyi', 'D) Volodymyr Zelenskyy'])
        ]),
        sec('Grade III · 2022 · Paper IV', [
          Q('ag11-7', 7, 'The second battle of Panipat, fought between Akbar and Hemu, was in the year:', ['A) 1526', 'B) 1536', 'C) 1556', 'D) 1576']),
          Q('ag11-8', 8, 'Bodoland Territorial Council is a result of which of the following Constitutional provisions?', ['A) Second Schedule', 'B) Seventh Schedule', 'C) Sixth Schedule', 'D) Fifth Schedule']),
          Q('ag11-9', 9, 'Which of the following rivers is on the south bank of the River Brahmaputra?', ['A) Manas', 'B) Subansiri', 'C) Dikhow', 'D) Ranganadi']),
          Q('ag11-10', 10, 'Which of the following is a UNESCO World Heritage Site?', ['A) Majuli River Island', 'B) Sualkuchi', 'C) Kamakhya Temple', 'D) Manas National Park'])
        ])
      ]
    },
    {
      no: 12, title: 'PYQ: Grade IV', kind: 'PYQ · Grade IV · 2022 and 2024',
      context: `Answer key and notes (ADRE previous year questions, Grade IV, gk). Each line shows the paper and its original question number:
Q1 (Grade IV · 2024 · Paper I, paper Q13) = D. NITI Aayog replaced the Planning Commission on 1 January 2015.
Q2 (Grade IV · 2024 · Paper I, paper Q18) = C. The Preamble speaks of Justice, Liberty, Equality and Fraternity assuring the dignity of the individual. "Modesty" is not in it.
Q3 (Grade IV · 2024 · Paper I, paper Q20) = A. The Barak Valley districts are Cachar, Hailakandi and Karimganj (Sribhumi). The others lie in the Brahmaputra valley.
Q4 (Grade IV · 2024 · Paper I, paper Q23) = B. Ali-Aye-Ligang is the spring sowing festival of the Mising (Mishing) community, celebrated in February.
Q5 (Grade IV · 2024 · Paper I, paper Q27) = C. The McMahon Line (1914) is the boundary between India (Arunachal Pradesh) and China (Tibet).
Q6 (Grade IV · 2024 · Paper I, paper Q83) = A. The Moidams (burial mounds of the Ahom kings) at Charaideo were inscribed as a UNESCO World Heritage Site in July 2024.
Q7 (Grade IV · 2022 · Paper II, paper Q1) = B. Lovlina Borgohain won a bronze medal in boxing at the Tokyo Olympics (2020).
Q8 (Grade IV · 2022 · Paper II, paper Q11) = B. Orunodoi was started in January 1846 by the American Baptist Missionaries at Sibsagar. Its first editor was Dr Nathan Brown.
Q9 (Grade IV · 2022 · Paper II, paper Q20) = D. Sainik School Goalpara is the only Sainik School in Assam.
Q10 (Grade IV · 2022 · Paper II, paper Q40) = D. Santhali, Bodo and Maithili are in the Eighth Schedule (added by the 92nd Amendment, 2003). Karbi is not.`,
      sections: [
        sec('Grade IV · 2024 · Paper I', [
          Q('ag12-1', 1, 'Which of the following has the NITI Aayog replaced?', ['A) Competition Commission of India', 'B) Staff Selection Commission', 'C) Union Public Service Commission', 'D) Planning Commission']),
          Q('ag12-2', 2, 'Which of the following words is NOT in the Preamble of the Constitution of India?', ['A) Fraternity', 'B) Dignity', 'C) Modesty', 'D) Liberty']),
          Q('ag12-3', 3, 'Which of the following districts of Assam is in the Barak Valley?', ['A) Hailakandi', 'B) South Salmara-Mankachar', 'C) Chirang', 'D) Morigaon']),
          Q('ag12-4', 4, 'Ali Aye Ligang is a festival of which community?', ['A) Khamti', 'B) Mishing', 'C) Karbi', 'D) Dimasa']),
          Q('ag12-5', 5, 'McMahon line separates which two countries?', ['A) Afghanistan and Pakistan', 'B) Myanmar and Bangladesh', 'C) India and China', 'D) Vietnam and Thailand']),
          Q('ag12-6', 6, 'Which of the following places of interest has been recently included in the UNESCO World Heritage Site List?', ['A) Charaideo Moidams', 'B) Batadrava Than', 'C) Poa Mecca', 'D) Sonai Rupai Wildlife Sanctuary'])
        ]),
        sec('Grade IV · 2022 · Paper II', [
          Q('ag12-7', 7, 'Who is the first athlete from Assam to win a medal in the Summer Olympics?', ['A) Hima Das', 'B) Lovlina Borgohain', 'C) Dipankar Bhattacharjee', 'D) Bhogeswar Baruah']),
          Q('ag12-8', 8, '"Orunodoi", the first Assamese language magazine, was published from:', ['A) Jorhat', 'B) Sibsagar', 'C) Naharkatiya', 'D) Kokrajhar']),
          Q('ag12-9', 9, 'The only Sainik School of Assam is at:', ['A) Silchar', 'B) Bongaigaon', 'C) Tinsukia', 'D) Goalpara']),
          Q('ag12-10', 10, 'Which among the following is NOT included in the Eighth Schedule, as per the Constitution of India?', ['A) Santhali', 'B) Bodo', 'C) Maithili', 'D) Karbi'])
        ])
      ]
    }
  ],
  maths: [
    {
      no: 11, title: 'PYQ: Grade III', kind: 'PYQ · Grade III · 2022 and 2024',
      context: `Answer key and notes (ADRE previous year questions, Grade III, maths). Each line shows the paper and its original question number:
Q1 (Grade III · 2024 · Paper IV, paper Q20) = C. Total of 9 observations = 9 × 9 = 81. First 5 total = 50, last 5 total = 40. The fifth observation is counted in both, so it is 50 + 40 − 81 = 9.
Q2 (Grade III · 2024 · Paper IV, paper Q22) = A. Volume of one piece = 1/8 of the volume. Volume depends on r³, so r³ becomes 1/8, so r becomes 1/2. New radius = 24 ÷ 2 = 12 cm.
Q3 (Grade III · 2024 · Paper IV, paper Q51) = B. LCM of 30 and 25 = 150 minutes = 2 hours 30 minutes. So 6:00 am + 2 h 30 min = 8:30 am.
Q4 (Grade III · 2024 · Paper IV, paper Q58) = A. 10,000 × 1.1 × 1.1 × 1.1 = 13,310.
Q5 (Grade III · 2024 · Paper IV, paper Q67) = D. In each case the remainder is 1 less than the divisor, so the number + 1 is a multiple of 2, 3 and 4. LCM = 12, so the least number = 12 − 1 = 11.
Q6 (Grade III · 2024 · Paper IV, paper Q93) = A. Descending digits: 763, 962, 985, 921, 973. Highest = 985, lowest = 763. Difference = 222.
Q7 (Grade III · 2024 · Paper IV, paper Q105) = B. Wrong total = 50 × 45.5 = 2275. Correction adds 85 − 58 = 27, so the correct total = 2302. Correct average = 2302 ÷ 50 = 46.04.
Q8 (Grade III · 2024 · Paper IV, paper Q111) = A. SI paid = 1,00,000 × 6% × 2 = 12,000. CI earned = 1,00,000 × (1.06² − 1) = 12,360. Profit = 12,360 − 12,000 = ₹360.
Q9 (Grade III · 2022 · Paper IV, paper Q59) = B. 18 months = 1.5 years. SI = 4000 × 12 × 1.5 ÷ 100 = ₹720.
Q10 (Grade III · 2022 · Paper IV, paper Q61) = C. Food = 120 × 45 = 5400 student-days. With 150 students it lasts 5400 ÷ 150 = 36 days.`,
      sections: [
        sec('Grade III · 2024 · Paper IV', [
          Q('am11-1', 1, 'The average of 9 observations was 9, that of the first 5 being 10 and that of the last 5 being 8. What was the fifth observation?', ['A) 8', 'B) 7', 'C) 9', 'D) 10']),
          Q('am11-2', 2, 'A metal sphere of radius 24 cm is cut into 8 equal pieces and one piece is melted in the form of a sphere. The radius of the new sphere is:', ['A) 12 cm', 'B) 8 cm', 'C) 15 cm', 'D) 10 cm']),
          Q('am11-3', 3, 'Two bells A and B are rung such that bell A rings every 30 minutes and bell B every 25 minutes. If both start ringing simultaneously at 6 am, the very next simultaneous ring will be at:', ['A) 8:00 am', 'B) 8:30 am', 'C) 9:00 am', 'D) 9:30 am']),
          Q('am11-4', 4, 'The population of a town increases at the rate of 10% every year. If the present population is 10,000, then after 3 years the population would be:', ['A) 13,310', 'B) 15,310', 'C) 13,510', 'D) 13,000']),
          Q('am11-5', 5, 'The least natural number which when divided by 2 gives remainder 1, when divided by 3 gives remainder 2 and when divided by 4 gives remainder 3, is:', ['A) 23', 'B) 17', 'C) 31', 'D) 11']),
          Q('am11-6', 6, 'Consider the five numbers: (i) 736 (ii) 269 (iii) 958 (iv) 219 (v) 793. Arrange the digits of each number in descending order. What is the difference between the highest and the lowest number?', ['A) 222', 'B) 716', 'C) 618', 'D) 12']),
          Q('am11-7', 7, 'At a class test for 50 students, the average score was 45.5 out of 100. On checking, it was found that 85 was incorrectly entered as 58. What should be the correct class average?', ['A) 54.50', 'B) 46.04', 'C) 46.40', 'D) 55.40']),
          Q('am11-8', 8, 'A person borrows ₹1,00,000 at simple interest of 6% per annum for 2 years and invests the amount at compound interest of 6% per annum for 2 years. After returning the borrowed amount with interest, the person earns a profit of:', ['A) ₹360', 'B) ₹120', 'C) ₹480', 'D) ₹240'])
        ]),
        sec('Grade III · 2022 · Paper IV', [
          Q('am11-9', 9, 'The simple interest earned by ₹4,000 in 18 months at 12% per annum is:', ['A) ₹216', 'B) ₹720', 'C) ₹360', 'D) ₹960']),
          Q('am11-10', 10, 'A hostel has 120 students and food supplies are for 45 days. If 30 more students join the hostel, for how many days will the existing food last?', ['A) 40 days', 'B) 38 days', 'C) 36 days', 'D) 32 days'])
        ])
      ]
    },
    {
      no: 12, title: 'PYQ: Grade IV', kind: 'PYQ · Grade IV · 2022 and 2024',
      context: `Answer key and notes (ADRE previous year questions, Grade IV, maths). Each line shows the paper and its original question number:
Q1 (Grade IV · 2024 · Paper I, paper Q41) = D. Let the son be S, father F = 60 − S. After 15 years: 75 − S = 2(S + 15) = 2S + 30, so 3S = 45 and S = 15.
Q2 (Grade IV · 2024 · Paper I, paper Q43) = C. Total parts = 7, so one part = 49 ÷ 7 = 7. Numbers are 3 × 7 = 21 and 4 × 7 = 28.
Q3 (Grade IV · 2024 · Paper I, paper Q46) = B. 40% of 60 = 24 and 60% of 40 = 24. Sum = 48.
Q4 (Grade IV · 2024 · Paper I, paper Q50) = C. Half-yearly rate = 5% for 2 periods. Amount = 1000 × 1.05 × 1.05 = 1102.50. Interest = ₹102.50.
Q5 (Grade IV · 2024 · Paper I, paper Q51) = D. Minute hand turns 6° per minute, so 180° = 30 minutes. The hour hand turns 0.5° per minute, so 30 × 0.5 = 15°.
Q6 (Grade IV · 2024 · Paper I, paper Q52) = B. Area of a square = (diagonal)² ÷ 2 = 100 ÷ 2 = 50 cm².
Q7 (Grade IV · 2024 · Paper I, paper Q57) = B. Product of two numbers = LCM × HCF = 24 × 4 = 96. Other number = 96 ÷ 12 = 8.
Q8 (Grade IV · 2022 · Paper II, paper Q61) = D. 87.5% of the number = 119, so the number = 119 ÷ 0.875 = 136.
Q9 (Grade IV · 2022 · Paper II, paper Q62) = B. l² + b² = 625 and lb = 300. (l + b)² = 625 + 2 × 300 = 1225, so l + b = 35. Perimeter = 2 × 35 = 70 cm. (The sides are 20 cm and 15 cm.)
Q10 (Grade IV · 2022 · Paper II, paper Q73) = D. 987 ÷ 35 = 28.2 minutes = 28 minutes + 0.2 × 60 seconds = 28 minutes 12 seconds.`,
      sections: [
        sec('Grade IV · 2024 · Paper I', [
          Q('am12-1', 1, 'The sum of the present ages of a father and his son is 60 years. After 15 years, the father\'s age will be twice that of the son. The present age of the son is:', ['A) 10 years', 'B) 25 years', 'C) 18 years', 'D) 15 years']),
          Q('am12-2', 2, 'Two numbers are in the ratio 3 : 4 and their sum is 49. The two numbers are:', ['A) 16, 33', 'B) 18, 31', 'C) 21, 28', 'D) 24, 25']),
          Q('am12-3', 3, '40% of 60 added to 60% of 40 would result in:', ['A) 40', 'B) 48', 'C) 60', 'D) 64']),
          Q('am12-4', 4, 'The total interest accrued on a principal of ₹1000 over 1 year at compound interest of 10% per annum compounded half-yearly is:', ['A) ₹105.20', 'B) ₹102.20', 'C) ₹102.50', 'D) ₹105.50']),
          Q('am12-5', 5, 'If the minute hand of a clock traverses an angle of 180°, the angle traversed by the hour hand during that time is:', ['A) 20°', 'B) 5°', 'C) 10°', 'D) 15°']),
          Q('am12-6', 6, 'The diagonal of a square is 10 cm. The area of the square is:', ['A) 100 cm²', 'B) 50 cm²', 'C) 64 cm²', 'D) 48 cm²']),
          Q('am12-7', 7, 'The LCM and HCF of two numbers are 24 and 4 respectively. If one of the numbers is 12, the other number is:', ['A) 20', 'B) 8', 'C) 10', 'D) 6'])
        ]),
        sec('Grade IV · 2022 · Paper II', [
          Q('am12-8', 8, 'A number when decreased by 12.5% becomes 119. The number is:', ['A) 130', 'B) 125', 'C) 148', 'D) 136']),
          Q('am12-9', 9, 'The area of a rectangle is 300 cm² and the length of its diagonal is 25 cm. The perimeter of the rectangle is:', ['A) 88 cm', 'B) 70 cm', 'C) 64 cm', 'D) 58 cm']),
          Q('am12-10', 10, 'A person types at the rate of 35 words per minute. How long will it take him to type 987 words?', ['A) 27 minutes 12 seconds', 'B) 28 minutes 8 seconds', 'C) 27 minutes 7 seconds', 'D) 28 minutes 12 seconds'])
        ])
      ]
    }
  ],
  reasoning: [
    {
      no: 11, title: 'PYQ: Grade III', kind: 'PYQ · Grade III · 2022 and 2024',
      context: `Answer key and notes (ADRE previous year questions, Grade III, reasoning). Each line shows the paper and its original question number:
Q1 (Grade III · 2024 · Paper IV, paper Q16) = A. Just after sunrise the sun is in the east, so shadows fall towards the west. The shadow is on Rajiv's right, so Rajiv faces north. Samir is facing Rajiv, so Samir faces south.
Q2 (Grade III · 2024 · Paper IV, paper Q43) = B. The differences should be 3, 5, 7, 9, 11, 13. So the terms are 5, 8, 13, 20, 29, 40, 53. The term 31 should be 29.
Q3 (Grade III · 2024 · Paper IV, paper Q52) = A. Neptune % Saturn: Neptune is east of Saturn. Saturn + Uranus: Saturn is north of Uranus. So Uranus is south of Saturn, and Saturn is west of Neptune, so Uranus is to the south-west of Neptune.
Q4 (Grade III · 2024 · Paper IV, paper Q76) = B. Letters alternately move +1 and −1: S+1=T, A−1=Z, T+1=U, U−1=T, R+1=S, N−1=M. For URANUS: U+1=V, R−1=Q, A+1=B, N−1=M, U+1=V, S−1=R, giving VQBMVR.
Q5 (Grade III · 2024 · Paper IV, paper Q79) = C. Ladies: grandmother 1 + daughter-in-law 1 + wives of the four sons 4 + daughters (4 sons × 2) 8 = 14.
Q6 (Grade III · 2022 · Paper IV, paper Q51) = B. B's wife is the mother of A and Q, and she is P's daughter. R is P's only son, so R is the brother of Q's mother. R is Q's (maternal) uncle.
Q7 (Grade III · 2022 · Paper IV, paper Q55) = B. The differences are 4, 8, 12, 16, 20. So the missing term is 31 + 16 = 47, and then 47 + 20 = 67.
Q8 (Grade III · 2022 · Paper IV, paper Q56) = D. Chairman: 12:20. MD arrived 20 min later = 12:40. MD was 30 min late, so the fixed time = 12:40 − 30 min = 12:10.`,
      sections: [
        sec('Grade III · 2024 · Paper IV', [
          Q('ar11-1', 1, 'Yesterday just after sunrise Rajiv met Samir and was talking, when Rajiv noticed that Samir\'s shadow was seen towards the right of Rajiv. Which direction was Samir facing?', ['A) South', 'B) East', 'C) West', 'D) North']),
          Q('ar11-2', 2, 'Identify the incorrect term in the series: 5, 8, 13, 20, 31, 40, 53', ['A) 13', 'B) 31', 'C) 20', 'D) 40']),
          Q('ar11-3', 3, 'A + B means A is to the North of B; A % B means A is to the East of B; A − B means A is to the West of B. In (Neptune % Saturn + Uranus − Jupiter), in which direction is Uranus with respect to Neptune?', ['A) South-West', 'B) North-East', 'C) North-West', 'D) South-East']),
          Q('ar11-4', 4, 'If SATURN is coded as TZUTSM, how will URANUS be coded by the same plan?', ['A) TSZOTT', 'B) VQBMVR', 'C) VQBOUS', 'D) VSBOVT']),
          Q('ar11-5', 5, 'Grandmother was cooking at a picnic, attended by her son and daughter-in-law, with their four sons and their wives, and one son and two daughters to each of the sons. How many ladies were there at the picnic?', ['A) 8', 'B) 12', 'C) 14', 'D) 10'])
        ]),
        sec('Grade III · 2022 · Paper IV', [
          Q('ar11-6', 6, 'Q is the only sister of A, who is the only son of B. B\'s wife is the daughter of P, who has only one son R. How is R related to Q?', ['A) Father-in-law', 'B) Uncle', 'C) Son', 'D) Father']),
          Q('ar11-7', 7, 'The missing term in the sequence 7, 11, 19, 31, ?, 67 is:', ['A) 43', 'B) 47', 'C) 51', 'D) 45']),
          Q('ar11-8', 8, 'The Chairman enters the Assembly Hall 10 min before 12:30 hours to conduct the interview. The Chairman was 20 min earlier than the MD. The MD was 30 min late as per the time fixed for the interview. The time fixed for the interview was:', ['A) 12:50 hours', 'B) 12:40 hours', 'C) 12:00 hours', 'D) 12:10 hours'])
        ])
      ]
    },
    {
      no: 12, title: 'PYQ: Grade IV', kind: 'PYQ · Grade IV · 2022 and 2024',
      context: `Answer key and notes (ADRE previous year questions, Grade IV, reasoning). Each line shows the paper and its original question number:
Q1 (Grade IV · 2024 · Paper I, paper Q99) = D. West 4 km, then left (south) 6 km, then left (east) 12 km. Net displacement: 12 − 4 = 8 km east and 6 km south. Distance = √(8² + 6²) = 10 km.
Q2 (Grade IV · 2024 · Paper I, paper Q102) = B. Bottom face = 7 − top. Bottoms: 4, 4, 5, 1. Total = 14.
Q3 (Grade IV · 2024 · Paper I, paper Q104) = D. Coming from the east he is travelling west. Left (south) is the railway station, straight ahead (west) is the museum. So the university is on the right, which is north.
Q4 (Grade IV · 2024 · Paper I, paper Q129) = D. Say he walks north 9 m, then east 4 m, then south 9 m (back level with Black, 4 m east of it). A left turn now faces east, so he walks 2 m more east. He is 4 + 2 = 6 m from Black.
Q5 (Grade IV · 2024 · Paper I, paper Q135) = C. The code is the sum of letter positions. WATER = 23+1+20+5+18 = 67 and DRINK = 4+18+9+14+11 = 56. RIVER = 18+9+22+5+18 = 72.
Q6 (Grade IV · 2022 · Paper II, paper Q101) = A. Each position moves one step forward: 1st letters A, B, C, D, E; 2nd letters C, D, E, F, G; 3rd letters R, S, T, U, V; 4th letters A, B, C, D, E. So the next term is EGVE.
Q7 (Grade IV · 2022 · Paper II, paper Q121) = B. The digits are 6, 3, 4, 7, 3, 4, 2, 7, 2, 5, 6. Even digits: 6 + 4 + 4 + 2 + 2 + 6 = 24.
Q8 (Grade IV · 2022 · Paper II, paper Q122) = A. There are two alternating series. 80, 70, 60, 50 goes down by 10, and 10, 15, 20 goes up by 5. So the next two numbers are 20 and 50.`,
      sections: [
        sec('Grade IV · 2024 · Paper I', [
          Q('ar12-1', 1, 'Soniya drives four km towards the west from her home, where she crosses a bridge. She takes a left turn and drives for six km till she arrives at the town centre. Here she takes a left again to drive another twelve km to reach her office. If she decides to take a shortcut on bicycle, what would be the shortest possible distance between her home and office?', ['A) 18 km', 'B) 12 km', 'C) 9 km', 'D) 10 km']),
          Q('ar12-2', 2, 'A six-faced regular die always has a total of 7 dots on opposite faces. Four such dice are thrown, and the tops show 3, 3, 2, 6. What would be the total of the dots on the faces touching the ground?', ['A) 15', 'B) 14', 'C) 21', 'D) 17']),
          Q('ar12-3', 3, 'Michael needs to go to university for his test. He started from the East and came to a crossing. The road to the left ends in a Railway station, straight ahead is the Museum. In which direction is the university?', ['A) South', 'B) East', 'C) West', 'D) North']),
          Q('ar12-4', 4, 'Lohit walks from Black to Pink, which are 9 metres apart. At Pink, he takes a right turn and walks 4 metres to Blue. He takes another right turn and walks 9 metres to Red. At Red he takes a left turn and walks 2 metres. How far is Lohit from Black?', ['A) 4 meters', 'B) 13 meters', 'C) 22 meters', 'D) 6 meters']),
          Q('ar12-5', 5, 'If the code for WATER is 67 and for DRINK is 56, then the code for RIVER is:', ['A) 48', 'B) 98', 'C) 72', 'D) 35'])
        ]),
        sec('Grade IV · 2022 · Paper II', [
          Q('ar12-6', 6, 'What should come next to continue the series: ACRA, BDSB, CETC, DFUD, ?', ['A) EGVE', 'B) EVGE', 'C) EFGE', 'D) EGFE']),
          Q('ar12-7', 7, 'In the series A6N3M4N7H3N4N2K7A2D5F6, the sum of all the even digits is:', ['A) 22', 'B) 24', 'C) 26', 'D) 20']),
          Q('ar12-8', 8, 'The next two numbers in the series 80, 10, 70, 15, 60, ... are:', ['A) 20, 50', 'B) 25, 45', 'C) 30, 90', 'D) 50, 20'])
        ])
      ]
    }
  ],
  english: [
    {
      no: 11, title: 'PYQ: Grade III', kind: 'PYQ · Grade III · 2022 and 2024',
      context: `Answer key and notes (ADRE previous year questions, Grade III, english). Each line shows the paper and its original question number:
Q1 (Grade III · 2024 · Paper IV, paper Q54) = A. A person who travels on foot is a pedestrian. (Pediatrician = child doctor.)
Q2 (Grade III · 2024 · Paper IV, paper Q64) = D. A proper noun names a particular place or person and starts with a capital letter. "Pacific Ocean" names one particular ocean.
Q3 (Grade III · 2024 · Paper IV, paper Q77) = D. A group of ships is a fleet. (A pack of wolves, a herd of cattle, a swarm of bees.)
Q4 (Grade III · 2024 · Paper IV, paper Q100) = C. Affluent means having a lot of money, which is the same as wealthy.
Q5 (Grade III · 2024 · Paper IV, paper Q132) = C. Present perfect = have/has + past participle. Past participle of "be" is "been". So: "Where have you been?" "I've been to the dentist."
Q6 (Grade III · 2024 · Paper IV, paper Q137) = B. The context (he believed even outlandish excuses) shows that "gullible" means easily fooled, which is naive.
Q7 (Grade III · 2022 · Paper IV, paper Q97) = D. Obligatory (compulsory) is opposite to voluntary (by choice). The other pairs are synonyms.
Q8 (Grade III · 2022 · Paper IV, paper Q98) = C. Use the past tense "did" (not "done"), the adverb "too" (excessively) and the adverb "quickly" to modify the verb: "She did it too quickly".
Q9 (Grade III · 2022 · Paper IV, paper Q99) = B. "To give up the ghost" is an idiom meaning to die (or, for a machine, to stop working).`,
      sections: [
        sec('Grade III · 2024 · Paper IV', [
          Q('ae11-1', 1, 'Which single word can replace the phrase "people who are walking" in: "The zebra stripes on roads are for crossing by people who are walking."?', ['A) Pedestrian', 'B) Pediatrician', 'C) Pollination', 'D) Postulation']),
          Q('ae11-2', 2, 'Identify the proper noun in the following list.', ['A) High mountain', 'B) Black car', 'C) Deep sea', 'D) Pacific Ocean']),
          Q('ae11-3', 3, 'Which of the following is a collective noun for ships?', ['A) pack', 'B) herd', 'C) swarm', 'D) fleet']),
          Q('ae11-4', 4, 'Mark the correct word as a synonym of "affluent".', ['A) Meeting', 'B) Discussion', 'C) Wealthy', 'D) Poverty']),
          Q('ae11-5', 5, 'Put the verb in brackets into the present perfect tense, and fill the space by repeating the auxiliary: Where you (be)? — I (be) to the dentist.', ['A) have you had, I have been', 'B) have you gone, I have been', 'C) have you been, I\'ve been', 'D) went, I went']),
          Q('ae11-6', 6, 'Choose the best meaning of the word "gullible" in the sentence: "Mr. Powers was so gullible that he believed even the most outlandish excuses of his insincere employees."', ['A) intelligent', 'B) naive', 'C) dishonest', 'D) critical'])
        ]),
        sec('Grade III · 2022 · Paper IV', [
          Q('ae11-7', 7, 'Choose the correct pair of words which are ANTONYMS of each other.', ['A) Lazy – Indolent', 'B) Glide – Drift', 'C) Entire – Total', 'D) Obligatory – Voluntary']),
          Q('ae11-8', 8, 'Choose the option which will best replace the underlined words to make it correct: "She done it to quick so it came out looking rough."', ['A) done it too quickly', 'B) did it too quick', 'C) did it too quickly', 'D) did it to quickly']),
          Q('ae11-9', 9, 'Choose the option which best explains the meaning of the idiom "To give up the ghost".', ['A) To exorcise a ghost', 'B) To die', 'C) To be possessed by the devil', 'D) To worship the devil'])
        ])
      ]
    },
    {
      no: 12, title: 'PYQ: Grade IV', kind: 'PYQ · Grade IV · 2022 and 2024',
      context: `Answer key and notes (ADRE previous year questions, Grade IV, english). Each line shows the paper and its original question number:
Q1 (Grade IV · 2024 · Paper I, paper Q1) = C. The opposite of arrival (coming) is departure (leaving).
Q2 (Grade IV · 2024 · Paper I, paper Q2) = C. The sentence asks a question, so it ends with a question mark (?).
Q3 (Grade IV · 2024 · Paper I, paper Q4) = C. "Hang up one's boots" is an idiom (from sport) meaning to retire.
Q4 (Grade IV · 2024 · Paper I, paper Q7) = D. "Insist on" + -ing is the correct phrasal pattern. Requested, promised and suggested are not followed by "on".
Q5 (Grade IV · 2024 · Paper I, paper Q9) = A. A person who is protected against a disease (resistant to infection) is immune.
Q6 (Grade IV · 2022 · Paper II, paper Q86) = A. Ordinal numbers such as "first" take the definite article "the".
Q7 (Grade IV · 2022 · Paper II, paper Q89) = A. We take precaution against something harmful (precaution against cold).
Q8 (Grade IV · 2022 · Paper II, paper Q99) = A. A group of dogs (or wolves) is a pack. (A swarm of bees, a herd of cattle, a flock of sheep.)`,
      sections: [
        sec('Grade IV · 2024 · Paper I', [
          Q('ae12-1', 1, 'Which word is the antonym of "Arrival"?', ['A) Conquer', 'B) Enemy', 'C) Departure', 'D) Welcome']),
          Q('ae12-2', 2, 'Choose the correct punctuation mark for the sentence: "Have you seen my school bag"', ['A) . (full stop)', 'B) ; (semicolon)', 'C) ? (question mark)', 'D) ! (exclamation mark)']),
          Q('ae12-3', 3, 'What does "hang up the boots" mean?', ['A) Place the boots for cleaning', 'B) Kill someone by hanging', 'C) Retire from active life', 'D) Peace after a war']),
          Q('ae12-4', 4, 'Fill in the blank: Yasmin ______ on paying the bill for her whole group.', ['A) requested', 'B) promised', 'C) suggested', 'D) insisted']),
          Q('ae12-5', 5, 'Which single word would mean the same as the phrase "resistant to infection" in: "The vaccine made the person resistant to infection from Covid-19 Virus."?', ['A) Immune', 'B) Healthy', 'C) Doctor', 'D) Medicine'])
        ]),
        sec('Grade IV · 2022 · Paper II', [
          Q('ae12-6', 6, 'Fill in the blank with the correct article: Edmund Hillary and Tenzing Norgay were ______ first to conquer Mt. Everest.', ['A) the', 'B) an', 'C) a', 'D) it']),
          Q('ae12-7', 7, 'Fill in the blank: Take precaution ______ cold.', ['A) against', 'B) for', 'C) with', 'D) within']),
          Q('ae12-8', 8, 'A group of dogs is called a:', ['A) Pack', 'B) Swarm', 'C) Herd', 'D) Flock'])
        ])
      ]
    }
  ],
};
})();

// ---------- English medium ----------
const GK = {
  id: 'adre-gk',
  group: 'Custom',
  exam: 'ADRE',
  medium: 'English',
  base: 'gk',
  subject: 'ADRE General Knowledge (English)',
  badge: 'G',
  chapters: [
    {
      no: 1, title: 'Assam: History and Culture', kind: 'Unit 1 · Assam GK',
      context: `Answer key and notes (ADRE practice, Assam history and culture):
Q1 = A. The Ahom kingdom in Assam was founded in 1228 by Sukaphaa (Chaolung Sukapha), who came from the east across the Patkai hills.
Q2 = B. The Battle of Saraighat was fought in 1671 on the Brahmaputra near Guwahati; the Ahoms led by Lachit Borphukan defeated the Mughal army.
Q3 = C. The Treaty of Yandabo (1826) ended the First Anglo-Burmese War; the Burmese gave up their claim to Assam and it passed to the British East India Company.
Q4 = A. Rongali (Bohag) Bihu is celebrated in mid-April and marks the Assamese New Year and the start of the sowing season.
Q5 = D. Srimanta Sankardeva (15th to 16th century) started the Neo-Vaishnavite Ekasarana movement and gave Assam the Borgeet, the Ankiya Nat and the Sattriya dance tradition.
Q6 = B. The Kamakhya Temple stands on Nilachal Hill in Guwahati.`,
      sections: [
        sec('Practice set 1', [
          Q('ag1-1', 1, 'Who founded the Ahom kingdom in Assam in 1228?', ['A) Sukaphaa', 'B) Lachit Borphukan', 'C) Rudra Singha', 'D) Pratap Singha']),
          Q('ag1-2', 2, 'The Battle of Saraighat between the Ahoms and the Mughals was fought in which year?', ['A) 1615', 'B) 1671', 'C) 1826', 'D) 1228']),
          Q('ag1-3', 3, 'Which treaty ended the First Anglo-Burmese War and brought Assam under British control?', ['A) Treaty of Sugauli', 'B) Treaty of Allahabad', 'C) Treaty of Yandabo', 'D) Treaty of Bassein']),
          Q('ag1-4', 4, 'Which Bihu marks the Assamese New Year?', ['A) Rongali (Bohag) Bihu', 'B) Kongali (Kati) Bihu', 'C) Bhogali (Magh) Bihu', 'D) Baisakhi Bihu']),
          Q('ag1-5', 5, 'Who started the Neo-Vaishnavite Ekasarana movement in Assam?', ['A) Madhavdev', 'B) Bhupen Hazarika', 'C) Jyotiprasad Agarwala', 'D) Srimanta Sankardeva']),
          Q('ag1-6', 6, 'On which hill in Guwahati is the Kamakhya Temple located?', ['A) Sarania Hill', 'B) Nilachal Hill', 'C) Umananda Hill', 'D) Chandrapur Hill'])
        ])
      ]
    },
    { no: 2, title: 'Assam: Geography and Rivers', kind: 'Unit 1 · Assam GK', locked: true },
    { no: 3, title: 'Indian Polity and Constitution', kind: 'Unit 2 · India GK', locked: true },
    { no: 4, title: 'Current Affairs', kind: 'Unit 3', locked: true }
  ]
};

const MATHS = {
  id: 'adre-maths',
  group: 'Custom',
  exam: 'ADRE',
  medium: 'English',
  base: 'maths',
  subject: 'ADRE Mathematics (English)',
  badge: 'M',
  chapters: [
    {
      no: 1, title: 'Arithmetic: Basic Problems', kind: 'Unit 1 · Arithmetic',
      context: `Answer key and working (ADRE practice, arithmetic):
Q1 = B. Cost price = selling price / 1.05 = 1260 / 1.05 = Rs 1,200.
Q2 = C. Simple interest = P × R × T / 100 = 5000 × 8 × 3 / 100 = Rs 1,200.
Q3 = A. In one day A does 1/12 and B does 1/18 of the work. Together 1/12 + 1/18 = 3/36 + 2/36 = 5/36, so the work takes 36/5 = 7.2 days (7 1/5 days).
Q4 = D. Sum of 5 numbers = 5 × 24 = 120. After removing 30 the sum is 90 for 4 numbers, so the average is 90 / 4 = 22.5.
Q5 = B. Speed = distance / time = 150 m / 15 s = 10 m/s = 10 × 18/5 = 36 km/h.
Q6 = C. Total parts = 3 + 5 = 8, so one part = 2400 / 8 = 300. Shares are 3 × 300 = Rs 900 and 5 × 300 = Rs 1,500.`,
      sections: [
        sec('Practice set 1', [
          Q('am1-1', 1, 'A shopkeeper sells an article for ₹1,260 and makes a profit of 5%. What is the cost price?', ['A) ₹1,150', 'B) ₹1,200', 'C) ₹1,240', 'D) ₹1,300']),
          Q('am1-2', 2, 'What is the simple interest on ₹5,000 at 8% per annum for 3 years?', ['A) ₹1,000', 'B) ₹1,100', 'C) ₹1,200', 'D) ₹1,400']),
          Q('am1-3', 3, 'A can do a piece of work in 12 days and B can do it in 18 days. In how many days can they finish it working together?', ['A) 7 1/5 days', 'B) 8 days', 'C) 7 days', 'D) 15 days']),
          Q('am1-4', 4, 'The average of 5 numbers is 24. If one number, 30, is removed, what is the average of the remaining 4 numbers?', ['A) 21', 'B) 22', 'C) 24', 'D) 22.5']),
          Q('am1-5', 5, 'A train 150 m long passes a pole in 15 seconds. What is its speed in km/h?', ['A) 30 km/h', 'B) 36 km/h', 'C) 45 km/h', 'D) 54 km/h']),
          Q('am1-6', 6, 'Divide ₹2,400 between two people in the ratio 3 : 5. What are the two shares?', ['A) ₹800 and ₹1,600', 'B) ₹1,000 and ₹1,400', 'C) ₹900 and ₹1,500', 'D) ₹1,200 and ₹1,200'])
        ])
      ]
    },
    { no: 2, title: 'Number System', kind: 'Unit 2', locked: true },
    { no: 3, title: 'Algebra and Mensuration', kind: 'Unit 3', locked: true }
  ]
};

const REASONING = {
  id: 'adre-reasoning',
  group: 'Custom',
  exam: 'ADRE',
  medium: 'English',
  base: 'reasoning',
  subject: 'ADRE Reasoning (English)',
  badge: 'R',
  chapters: [
    {
      no: 1, title: 'Series, Coding and Relations', kind: 'Unit 1 · Reasoning',
      context: `Answer key and working (ADRE practice, reasoning):
Q1 = C. The differences are 4, 6, 8, 10, so the next difference is 12 and the next number is 30 + 12 = 42.
Q2 = B. Each letter is moved one step forward: C→D, A→B, T→U gives DBU, so D→E, O→P, G→H gives EPH.
Q3 = C. Apple, Mango and Banana are fruits; Potato is a vegetable, so Potato is the odd one out.
Q4 = A. "My mother's only son" is Ravi himself, so the man is Ravi's son.
Q5 = D. The 5 km north and the 5 km south cancel out, so the man is only 3 km from the start, towards the east.
Q6 = B. A(1), C(3), F(6), J(10): the gaps are +2, +3, +4, so the next gap is +5 and the letter is 15th, which is O.`,
      sections: [
        sec('Practice set 1', [
          Q('ar1-1', 1, 'Find the next number in the series: 2, 6, 12, 20, 30, ?', ['A) 36', 'B) 40', 'C) 42', 'D) 44']),
          Q('ar1-2', 2, 'If CAT is written as DBU in a code, how is DOG written in the same code?', ['A) EOH', 'B) EPH', 'C) DPH', 'D) EPG']),
          Q('ar1-3', 3, 'Find the odd one out: Apple, Mango, Potato, Banana', ['A) Apple', 'B) Mango', 'C) Potato', 'D) Banana']),
          Q('ar1-4', 4, 'Pointing to a man, Ravi said, "He is the son of my mother\'s only son." How is the man related to Ravi?', ['A) Son', 'B) Brother', 'C) Nephew', 'D) Father']),
          Q('ar1-5', 5, 'A man walks 5 km north, then 3 km east, then 5 km south. How far is he from the starting point, and in which direction?', ['A) 5 km north', 'B) 13 km east', 'C) 3 km west', 'D) 3 km east']),
          Q('ar1-6', 6, 'Find the next letter in the series: A, C, F, J, ?', ['A) N', 'B) O', 'C) P', 'D) M'])
        ])
      ]
    },
    { no: 2, title: 'Syllogism and Logical Deduction', kind: 'Unit 2', locked: true },
    { no: 3, title: 'Seating Arrangement', kind: 'Unit 3', locked: true }
  ]
};

const ENGLISH = {
  id: 'adre-english',
  group: 'Custom',
  exam: 'ADRE',
  medium: 'English',
  base: 'english',
  subject: 'ADRE English Language (English)',
  badge: 'E',
  chapters: [
    {
      no: 1, title: 'Grammar and Vocabulary Basics', kind: 'Unit 1 · English',
      context: `Answer key and notes (ADRE practice, English):
Q1 = B. The subject "She" is singular and the sentence is in the simple present, so the verb takes -s: "goes".
Q2 = A. "Rapid" means very fast, so the synonym is "quick".
Q3 = D. "Ancient" means very old; its opposite is "modern".
Q4 = C. A person who writes poems is a "poet".
Q5 = B. The correct phrase is "good at" a subject: "He is good at mathematics."
Q6 = B. The correct spelling is "receive" (i before e except after c).`,
      sections: [
        sec('Practice set 1', [
          Q('ae1-1', 1, 'Choose the correct word: She ___ to school every day.', ['A) go', 'B) goes', 'C) going', 'D) gone']),
          Q('ae1-2', 2, 'Choose the word that is closest in meaning to "Rapid".', ['A) Quick', 'B) Slow', 'C) Weak', 'D) Late']),
          Q('ae1-3', 3, 'Choose the word that is opposite in meaning to "Ancient".', ['A) Old', 'B) Historic', 'C) Antique', 'D) Modern']),
          Q('ae1-4', 4, 'Choose one word for: "a person who writes poems".', ['A) Author', 'B) Novelist', 'C) Poet', 'D) Editor']),
          Q('ae1-5', 5, 'Fill in the blank with the correct preposition: He is good ___ mathematics.', ['A) in', 'B) at', 'C) on', 'D) with']),
          Q('ae1-6', 6, 'Choose the correctly spelt word.', ['A) Recieve', 'B) Receive', 'C) Receeve', 'D) Riceive'])
        ])
      ]
    },
    { no: 2, title: 'Reading Comprehension', kind: 'Unit 2', locked: true },
    { no: 3, title: 'Error Spotting and Sentence Correction', kind: 'Unit 3', locked: true }
  ]
};

// Previous year questions (ADRE 2022 and 2024): chapter 11 = Grade III, chapter 12 = Grade IV.
GK.chapters.push(...PYQ.gk);
MATHS.chapters.push(...PYQ.maths);
REASONING.chapters.push(...PYQ.reasoning);
ENGLISH.chapters.push(...PYQ.english);

// ---------- Assamese medium ----------
const ADRE_AS = (() => {
const GK = {
  id: 'adre-as-gk',
  group: 'Custom',
  exam: 'ADRE',
  medium: 'Assamese',
  base: 'gk',
  subject: 'ADRE General Knowledge (Assamese)',
  badge: 'G',
  chapters: [
    {
      no: 1, title: 'অসম: ইতিহাস আৰু সংস্কৃতি', kind: 'একক 1 · অসমৰ সাধাৰণ জ্ঞান',
      context: `Answer key and notes (ADRE practice, Assam history and culture):
Q1 = A. The Ahom kingdom in Assam was founded in 1228 by Sukaphaa (Chaolung Sukapha), who came from the east across the Patkai hills.
Q2 = B. The Battle of Saraighat was fought in 1671 on the Brahmaputra near Guwahati; the Ahoms led by Lachit Borphukan defeated the Mughal army.
Q3 = C. The Treaty of Yandabo (1826) ended the First Anglo-Burmese War; the Burmese gave up their claim to Assam and it passed to the British East India Company.
Q4 = A. Rongali (Bohag) Bihu is celebrated in mid-April and marks the Assamese New Year and the start of the sowing season.
Q5 = D. Srimanta Sankardeva (15th to 16th century) started the Neo-Vaishnavite Ekasarana movement and gave Assam the Borgeet, the Ankiya Nat and the Sattriya dance tradition.
Q6 = B. The Kamakhya Temple stands on Nilachal Hill in Guwahati.`,
      sections: [
        sec('অনুশীলনী 1', [
          Q('asg1-1', 1, '1228 চনত অসমত অহোম ৰাজ্যৰ প্ৰতিষ্ঠা কোনে কৰিছিল?', ['A) সুকাফা', 'B) লাচিত বৰফুকন', 'C) ৰুদ্ৰ সিংহ', 'D) প্ৰতাপ সিংহ']),
          Q('asg1-2', 2, 'অহোম আৰু মোগলৰ মাজত হোৱা সৰাইঘাটৰ যুদ্ধ কোন বছৰত সংঘটিত হৈছিল?', ['A) 1615', 'B) 1671', 'C) 1826', 'D) 1228']),
          Q('asg1-3', 3, 'কোনখন চুক্তিয়ে প্ৰথম ইংৰাজ-ব্ৰহ্ম যুদ্ধৰ অন্ত পেলাইছিল আৰু অসমক ব্ৰিটিছৰ নিয়ন্ত্ৰণলৈ আনিছিল?', ['A) সুগৌলী চুক্তি', 'B) এলাহাবাদ চুক্তি', 'C) ইয়াণ্ডাবু চুক্তি', 'D) বেচিন চুক্তি']),
          Q('asg1-4', 4, 'কোনটো বিহুৱে অসমীয়া নৱবৰ্ষ সূচায়?', ['A) ৰঙালী (বহাগ) বিহু', 'B) কঙালী (কাতি) বিহু', 'C) ভোগালী (মাঘ) বিহু', 'D) বৈশাখী বিহু']),
          Q('asg1-5', 5, 'অসমত নব্য-বৈষ্ণৱ একশৰণ আন্দোলন কোনে আৰম্ভ কৰিছিল?', ['A) মাধৱদেৱ', 'B) ভূপেন হাজৰিকা', 'C) জ্যোতিপ্ৰসাদ আগৰৱালা', 'D) শ্ৰীমন্ত শংকৰদেৱ']),
          Q('asg1-6', 6, 'গুৱাহাটীৰ কোনটো পাহাৰত কামাখ্যা মন্দিৰ অৱস্থিত?', ['A) সৰাণীয়া পাহাৰ', 'B) নীলাচল পাহাৰ', 'C) উমানন্দ পাহাৰ', 'D) চন্দ্ৰপুৰ পাহাৰ'])
        ])
      ]
    },
    {
      no: 2, title: 'অসম: ভূগোল আৰু নদ-নদী', kind: 'একক 1 · অসমৰ সাধাৰণ জ্ঞান', locked: true
    },
    {
      no: 3, title: 'ভাৰতীয় ৰাজনীতি আৰু সংবিধান', kind: 'একক 2 · ভাৰতৰ সাধাৰণ জ্ঞান', locked: true
    },
    {
      no: 4, title: 'সাম্প্ৰতিক ঘটনাৱলী', kind: 'একক 3', locked: true
    },
    {
      no: 11, title: 'PYQ: গ্ৰেড III', kind: 'PYQ · গ্ৰেড III · 2022 আৰু 2024',
      context: `Answer key and notes (ADRE previous year questions, Grade III, gk). Each line shows the paper and its original question number:
Q1 (Grade III · 2024 · Paper IV, paper Q5) = B. India has a federal system with a strong Centre. Residual powers (subjects not listed in any list) rest with the Union. This idea is borrowed from the Constitution of Canada.
Q2 (Grade III · 2024 · Paper IV, paper Q12) = A. The Battle of Saraighat (1671) was fought on the Brahmaputra at Guwahati. The Ahoms under Lachit Borphukan defeated the Mughal army sent by Emperor Aurangzeb under Ram Singh I.
Q3 (Grade III · 2024 · Paper IV, paper Q21) = C. The Olympic flag has five rings (blue, yellow, black, green and red) on a white background. Orange is not used.
Q4 (Grade III · 2024 · Paper IV, paper Q34) = C. When a river cuts through the neck of a meander, the cut-off loop becomes a curved lake called an oxbow lake.
Q5 (Grade III · 2024 · Paper IV, paper Q63) = A. Umananda Temple (Shiva) stands on Bhasmachal hill on Peacock Island in the Brahmaputra at Guwahati. Nilachal is the hill of the Kamakhya Temple.
Q6 (Grade III · 2024 · Paper IV, paper Q88) = D. Volodymyr Zelenskyy has been the President of Ukraine since May 2019.
Q7 (Grade III · 2022 · Paper IV, paper Q9) = C. The Second Battle of Panipat was fought on 5 November 1556. Akbar's forces under Bairam Khan defeated Hemu. (1526 was the First Battle of Panipat.)
Q8 (Grade III · 2022 · Paper IV, paper Q18) = C. The Bodoland Territorial Council (formed in 2003) is an autonomous council under the Sixth Schedule, which covers tribal areas of Assam, Meghalaya, Tripura and Mizoram.
Q9 (Grade III · 2022 · Paper IV, paper Q44) = C. The Dikhow joins the Brahmaputra from the south (it rises in the Naga hills). Manas, Subansiri and Ranganadi are north-bank tributaries.
Q10 (Grade III · 2022 · Paper IV, paper Q46) = D. Manas National Park is a UNESCO World Heritage Site (natural, inscribed 1985). Majuli, Sualkuchi and Kamakhya Temple are not on the list.`,
      sections: [
        sec('গ্ৰেড III · 2024 · পেপাৰ IV', [
          Q('asg11-1', 1, 'ভাৰতে অৱশিষ্ট ক্ষমতাৰ ধাৰণা কোনখন দেশৰ সংবিধানৰ পৰা ধাৰ কৰিছে?', ['A) বেলজিয়াম', 'B) কানাডা', 'C) ফ্ৰান্স', 'D) চুইজাৰলেণ্ড']),
          Q('asg11-2', 2, 'সৰাইঘাটৰ যুদ্ধত যি মোগল সম্ৰাটৰ সেনা পৰাজিত হৈছিল, তেওঁৰ নাম লিখা।', ['A) আওৰংগজেব', 'B) শ্বাহজাহান', 'C) বাবৰ', 'D) হুমায়ুন']),
          Q('asg11-3', 3, 'তলৰ কোনটো ৰং অলিম্পিক পতাকাত দেখা নাযায়?', ['A) সেউজীয়া', 'B) হালধীয়া', 'C) কমলা', 'D) ক\'লা']),
          Q('asg11-4', 4, 'নদীয়ে চুটি পথ ল\'বলৈ নিজৰ গতিপথ সলনি কৰাত গঠন হোৱা বক্ৰাকাৰ জলাশয়ক কি বোলে:', ['A) দ্বীপপুঞ্জ', 'B) যোজক', 'C) অশ্বক্ষুৰাকৃতি হ্ৰদ', 'D) ব-দ্বীপ']),
          Q('asg11-5', 5, 'উমানন্দ মন্দিৰ কোনটো দ্বীপীয় টিলাত অৱস্থিত?', ['A) ভস্মাচল', 'B) সন্ধ্যাচল', 'C) নীলাচল', 'D) চিত্ৰাচল']),
          Q('asg11-6', 6, '1 জানুৱাৰী, 2024 ৰ অৱস্থাত, ইউক্ৰেইনৰ ৰাষ্ট্ৰপতি কোন?', ['A) জো বাইডেন', 'B) ভ্লাদিমিৰ পুটিন', 'C) ভালেৰি জালুজনি', 'D) ভলোদিমিৰ জেলেনস্কি'])
        ]),
        sec('গ্ৰেড III · 2022 · পেপাৰ IV', [
          Q('asg11-7', 7, 'আকবৰ আৰু হেমুৰ মাজত সংঘটিত পানীপথৰ দ্বিতীয় যুদ্ধ কোন বছৰত হৈছিল:', ['A) 1526', 'B) 1536', 'C) 1556', 'D) 1576']),
          Q('asg11-8', 8, 'বড়োলেণ্ড আঞ্চলিক পৰিষদ তলৰ কোনটো সাংবিধানিক ব্যৱস্থাৰ ফলত গঠিত?', ['A) দ্বিতীয় অনুসূচী', 'B) সপ্তম অনুসূচী', 'C) ষষ্ঠ অনুসূচী', 'D) পঞ্চম অনুসূচী']),
          Q('asg11-9', 9, 'তলৰ কোনটো নদী ব্ৰহ্মপুত্ৰ নদীৰ দক্ষিণ পাৰত অৱস্থিত?', ['A) মানাহ', 'B) সুবনশিৰি', 'C) দিখৌ', 'D) ৰংগানদী']),
          Q('asg11-10', 10, 'তলৰ কোনটো ইউনেস্কো বিশ্ব ঐতিহ্যস্থল?', ['A) মাজুলী নদীদ্বীপ', 'B) সুৱালকুছি', 'C) কামাখ্যা মন্দিৰ', 'D) মানাহ ৰাষ্ট্ৰীয় উদ্যান'])
        ])
      ]
    },
    {
      no: 12, title: 'PYQ: গ্ৰেড IV', kind: 'PYQ · গ্ৰেড IV · 2022 আৰু 2024',
      context: `Answer key and notes (ADRE previous year questions, Grade IV, gk). Each line shows the paper and its original question number:
Q1 (Grade IV · 2024 · Paper I, paper Q13) = D. NITI Aayog replaced the Planning Commission on 1 January 2015.
Q2 (Grade IV · 2024 · Paper I, paper Q18) = C. The Preamble speaks of Justice, Liberty, Equality and Fraternity assuring the dignity of the individual. "Modesty" is not in it.
Q3 (Grade IV · 2024 · Paper I, paper Q20) = A. The Barak Valley districts are Cachar, Hailakandi and Karimganj (Sribhumi). The others lie in the Brahmaputra valley.
Q4 (Grade IV · 2024 · Paper I, paper Q23) = B. Ali-Aye-Ligang is the spring sowing festival of the Mising (Mishing) community, celebrated in February.
Q5 (Grade IV · 2024 · Paper I, paper Q27) = C. The McMahon Line (1914) is the boundary between India (Arunachal Pradesh) and China (Tibet).
Q6 (Grade IV · 2024 · Paper I, paper Q83) = A. The Moidams (burial mounds of the Ahom kings) at Charaideo were inscribed as a UNESCO World Heritage Site in July 2024.
Q7 (Grade IV · 2022 · Paper II, paper Q1) = B. Lovlina Borgohain won a bronze medal in boxing at the Tokyo Olympics (2020).
Q8 (Grade IV · 2022 · Paper II, paper Q11) = B. Orunodoi was started in January 1846 by the American Baptist Missionaries at Sibsagar. Its first editor was Dr Nathan Brown.
Q9 (Grade IV · 2022 · Paper II, paper Q20) = D. Sainik School Goalpara is the only Sainik School in Assam.
Q10 (Grade IV · 2022 · Paper II, paper Q40) = D. Santhali, Bodo and Maithili are in the Eighth Schedule (added by the 92nd Amendment, 2003). Karbi is not.`,
      sections: [
        sec('গ্ৰেড IV · 2024 · পেপাৰ I', [
          Q('asg12-1', 1, 'নীতি আয়োগে তলৰ কোনটোৰ ঠাই লৈছে?', ['A) ভাৰতীয় প্ৰতিযোগিতা আয়োগ', 'B) কৰ্মচাৰী নিৰ্বাচন আয়োগ', 'C) সংঘ লোকসেৱা আয়োগ', 'D) পৰিকল্পনা আয়োগ']),
          Q('asg12-2', 2, 'তলৰ কোনটো শব্দ ভাৰতৰ সংবিধানৰ প্ৰস্তাৱনাত নাই?', ['A) ভ্ৰাতৃত্ব', 'B) মৰ্যাদা', 'C) শালীনতা', 'D) স্বাধীনতা']),
          Q('asg12-3', 3, 'অসমৰ তলৰ কোনটো জিলা বৰাক উপত্যকাত অৱস্থিত?', ['A) হাইলাকান্দি', 'B) দক্ষিণ শালমাৰা-মানকাচৰ', 'C) চিৰাং', 'D) মৰিগাঁও']),
          Q('asg12-4', 4, 'আলি আয়ে লিগাং কোন সম্প্ৰদায়ৰ উৎসৱ?', ['A) খামটি', 'B) মিচিং', 'C) কাৰ্বি', 'D) দিমাছা']),
          Q('asg12-5', 5, 'ম্যাকমোহন ৰেখাই কোন দুখন দেশক পৃথক কৰে?', ['A) আফগানিস্তান আৰু পাকিস্তান', 'B) ম্যানমাৰ আৰু বাংলাদেশ', 'C) ভাৰত আৰু চীন', 'D) ভিয়েটনাম আৰু থাইলেণ্ড']),
          Q('asg12-6', 6, 'তলৰ কোনখন দৰ্শনীয় স্থান শেহতীয়াকৈ ইউনেস্কো বিশ্ব ঐতিহ্যস্থলৰ তালিকাত অন্তৰ্ভুক্ত কৰা হৈছে?', ['A) চৰাইদেউ মৈদাম', 'B) বটদ্ৰৱা থান', 'C) পোৱা মক্কা', 'D) সোণাই ৰূপাই বন্যপ্ৰাণী অভয়াৰণ্য'])
        ]),
        sec('গ্ৰেড IV · 2022 · পেপাৰ II', [
          Q('asg12-7', 7, 'গ্ৰীষ্মকালীন অলিম্পিকত পদক জয় কৰা অসমৰ প্ৰথমজন ক্ৰীড়াবিদ কোন?', ['A) হিমা দাস', 'B) লাভলিনা বৰগোহাঁই', 'C) দীপংকৰ ভট্টাচাৰ্য্য', 'D) ভোগেশ্বৰ বৰুৱা']),
          Q('asg12-8', 8, 'অসমীয়া ভাষাৰ প্ৰথম আলোচনী "অৰুণোদই" কোনখন ঠাইৰ পৰা প্ৰকাশ পাইছিল:', ['A) যোৰহাট', 'B) শিৱসাগৰ', 'C) নাহৰকটীয়া', 'D) কোকৰাঝাৰ']),
          Q('asg12-9', 9, 'অসমৰ একমাত্ৰ সৈনিক স্কুল ক\'ত অৱস্থিত:', ['A) শিলচৰ', 'B) বঙাইগাঁও', 'C) তিনিচুকীয়া', 'D) গোৱালপাৰা']),
          Q('asg12-10', 10, 'ভাৰতৰ সংবিধান অনুসৰি তলৰ কোনটো অষ্টম অনুসূচীত অন্তৰ্ভুক্ত নহয়?', ['A) সাঁওতালী', 'B) বড়ো', 'C) মৈথিলী', 'D) কাৰ্বি'])
        ])
      ]
    }
  ]
};

const MATHS = {
  id: 'adre-as-maths',
  group: 'Custom',
  exam: 'ADRE',
  medium: 'Assamese',
  base: 'maths',
  subject: 'ADRE Mathematics (Assamese)',
  badge: 'M',
  chapters: [
    {
      no: 1, title: 'পাটীগণিত: মৌলিক সমস্যা', kind: 'একক 1 · পাটীগণিত',
      context: `Answer key and working (ADRE practice, arithmetic):
Q1 = B. Cost price = selling price / 1.05 = 1260 / 1.05 = Rs 1,200.
Q2 = C. Simple interest = P × R × T / 100 = 5000 × 8 × 3 / 100 = Rs 1,200.
Q3 = A. In one day A does 1/12 and B does 1/18 of the work. Together 1/12 + 1/18 = 3/36 + 2/36 = 5/36, so the work takes 36/5 = 7.2 days (7 1/5 days).
Q4 = D. Sum of 5 numbers = 5 × 24 = 120. After removing 30 the sum is 90 for 4 numbers, so the average is 90 / 4 = 22.5.
Q5 = B. Speed = distance / time = 150 m / 15 s = 10 m/s = 10 × 18/5 = 36 km/h.
Q6 = C. Total parts = 3 + 5 = 8, so one part = 2400 / 8 = 300. Shares are 3 × 300 = Rs 900 and 5 × 300 = Rs 1,500.`,
      sections: [
        sec('অনুশীলনী 1', [
          Q('asm1-1', 1, 'এজন দোকানীয়ে এটা সামগ্ৰী ₹1,260 ত বিক্ৰী কৰি 5% লাভ কৰে। ক্ৰয়মূল্য কিমান?', ['A) ₹1,150', 'B) ₹1,200', 'C) ₹1,240', 'D) ₹1,300']),
          Q('asm1-2', 2, '₹5,000 ৰ ওপৰত বাৰ্ষিক 8% হাৰত 3 বছৰৰ সৰল সুদ কিমান?', ['A) ₹1,000', 'B) ₹1,100', 'C) ₹1,200', 'D) ₹1,400']),
          Q('asm1-3', 3, 'A এ এটা কাম 12 দিনত কৰিব পাৰে আৰু B এ সেই কাম 18 দিনত কৰিব পাৰে। দুয়ো একেলগে কাম কৰিলে কিমান দিনত শেষ কৰিব পাৰিব?', ['A) 7 1/5 দিন', 'B) 8 দিন', 'C) 7 দিন', 'D) 15 দিন']),
          Q('asm1-4', 4, '5 টা সংখ্যাৰ গড় 24। যদি এটা সংখ্যা 30 আঁতৰোৱা হয়, তেন্তে অৱশিষ্ট 4 টা সংখ্যাৰ গড় কিমান?', ['A) 21', 'B) 22', 'C) 24', 'D) 22.5']),
          Q('asm1-5', 5, '150 m দীঘল এখন ৰে\'লে এটা খুঁটা 15 ছেকেণ্ডত পাৰ হয়। ইয়াৰ বেগ কি.মি./ঘণ্টাত কিমান?', ['A) 30 কি.মি./ঘণ্টা', 'B) 36 কি.মি./ঘণ্টা', 'C) 45 কি.মি./ঘণ্টা', 'D) 54 কি.মি./ঘণ্টা']),
          Q('asm1-6', 6, '₹2,400 দুজন ব্যক্তিৰ মাজত 3 : 5 অনুপাতত ভাগ কৰা। দুটা অংশ কিমান কিমান?', ['A) ₹800 আৰু ₹1,600', 'B) ₹1,000 আৰু ₹1,400', 'C) ₹900 আৰু ₹1,500', 'D) ₹1,200 আৰু ₹1,200'])
        ])
      ]
    },
    {
      no: 2, title: 'সংখ্যা পদ্ধতি', kind: 'একক 2', locked: true
    },
    {
      no: 3, title: 'বীজগণিত আৰু ক্ষেত্ৰমিতি', kind: 'একক 3', locked: true
    },
    {
      no: 11, title: 'PYQ: গ্ৰেড III', kind: 'PYQ · গ্ৰেড III · 2022 আৰু 2024',
      context: `Answer key and notes (ADRE previous year questions, Grade III, maths). Each line shows the paper and its original question number:
Q1 (Grade III · 2024 · Paper IV, paper Q20) = C. Total of 9 observations = 9 × 9 = 81. First 5 total = 50, last 5 total = 40. The fifth observation is counted in both, so it is 50 + 40 − 81 = 9.
Q2 (Grade III · 2024 · Paper IV, paper Q22) = A. Volume of one piece = 1/8 of the volume. Volume depends on r³, so r³ becomes 1/8, so r becomes 1/2. New radius = 24 ÷ 2 = 12 cm.
Q3 (Grade III · 2024 · Paper IV, paper Q51) = B. LCM of 30 and 25 = 150 minutes = 2 hours 30 minutes. So 6:00 am + 2 h 30 min = 8:30 am.
Q4 (Grade III · 2024 · Paper IV, paper Q58) = A. 10,000 × 1.1 × 1.1 × 1.1 = 13,310.
Q5 (Grade III · 2024 · Paper IV, paper Q67) = D. In each case the remainder is 1 less than the divisor, so the number + 1 is a multiple of 2, 3 and 4. LCM = 12, so the least number = 12 − 1 = 11.
Q6 (Grade III · 2024 · Paper IV, paper Q93) = A. Descending digits: 763, 962, 985, 921, 973. Highest = 985, lowest = 763. Difference = 222.
Q7 (Grade III · 2024 · Paper IV, paper Q105) = B. Wrong total = 50 × 45.5 = 2275. Correction adds 85 − 58 = 27, so the correct total = 2302. Correct average = 2302 ÷ 50 = 46.04.
Q8 (Grade III · 2024 · Paper IV, paper Q111) = A. SI paid = 1,00,000 × 6% × 2 = 12,000. CI earned = 1,00,000 × (1.06² − 1) = 12,360. Profit = 12,360 − 12,000 = ₹360.
Q9 (Grade III · 2022 · Paper IV, paper Q59) = B. 18 months = 1.5 years. SI = 4000 × 12 × 1.5 ÷ 100 = ₹720.
Q10 (Grade III · 2022 · Paper IV, paper Q61) = C. Food = 120 × 45 = 5400 student-days. With 150 students it lasts 5400 ÷ 150 = 36 days.`,
      sections: [
        sec('গ্ৰেড III · 2024 · পেপাৰ IV', [
          Q('asm11-1', 1, '9 টা পৰ্যবেক্ষণৰ গড় আছিল 9, য\'ত প্ৰথম 5 টাৰ গড় 10 আৰু শেষৰ 5 টাৰ গড় 8। পঞ্চম পৰ্যবেক্ষণটো কিমান আছিল?', ['A) 8', 'B) 7', 'C) 9', 'D) 10']),
          Q('asm11-2', 2, '24 cm ব্যাসাৰ্ধৰ এটা ধাতুৰ গোলক 8 টা সমান অংশত কটা হয় আৰু এটা অংশ গলাই এটা গোলক তৈয়াৰ কৰা হয়। নতুন গোলকটোৰ ব্যাসাৰ্ধ:', ['A) 12 ছে.মি.', 'B) 8 ছে.মি.', 'C) 15 ছে.মি.', 'D) 10 ছে.মি.']),
          Q('asm11-3', 3, 'A আৰু B দুটা ঘণ্টা এনেদৰে বজোৱা হয় যে ঘণ্টা A 30 মিনিটৰ মূৰে মূৰে আৰু ঘণ্টা B 25 মিনিটৰ মূৰে মূৰে বাজে। যদি দুয়োটা পূৰ্বাহ্ন 6 বজাত একেলগে বাজিবলৈ আৰম্ভ কৰে, তেন্তে ঠিক পিছৰবাৰ একেলগে বজা সময় হ\'ব:', ['A) 8:00 পূৰ্বাহ্ন', 'B) 8:30 পূৰ্বাহ্ন', 'C) 9:00 পূৰ্বাহ্ন', 'D) 9:30 পূৰ্বাহ্ন']),
          Q('asm11-4', 4, 'এখন নগৰৰ জনসংখ্যা প্ৰতি বছৰে 10% হাৰত বৃদ্ধি পায়। যদি বৰ্তমান জনসংখ্যা 10,000, তেন্তে 3 বছৰৰ পিছত জনসংখ্যা হ\'ব:', ['A) 13,310', 'B) 15,310', 'C) 13,510', 'D) 13,000']),
          Q('asm11-5', 5, 'যি ক্ষুদ্ৰতম স্বাভাৱিক সংখ্যাক 2 ৰে হৰণ কৰিলে ভাগশেষ 1, 3 ৰে হৰণ কৰিলে ভাগশেষ 2 আৰু 4 ৰে হৰণ কৰিলে ভাগশেষ 3 হয়, সেইটো হ\'ল:', ['A) 23', 'B) 17', 'C) 31', 'D) 11']),
          Q('asm11-6', 6, 'পাঁচটা সংখ্যা বিবেচনা কৰা: (i) 736 (ii) 269 (iii) 958 (iv) 219 (v) 793। প্ৰতিটো সংখ্যাৰ অংকবোৰ অৱৰোহী ক্ৰমত সজোৱা। আটাইতকৈ ডাঙৰ আৰু আটাইতকৈ সৰু সংখ্যাৰ মাজৰ পাৰ্থক্য কিমান?', ['A) 222', 'B) 716', 'C) 618', 'D) 12']),
          Q('asm11-7', 7, '50 জন ছাত্ৰ-ছাত্ৰীৰ এটা শ্ৰেণী পৰীক্ষাত 100 ৰ ভিতৰত গড় নম্বৰ আছিল 45.5। পৰীক্ষা কৰি দেখা গ\'ল যে 85 ক ভুলকৈ 58 বুলি লিখা হৈছিল। শ্ৰেণীটোৰ শুদ্ধ গড় কিমান হ\'ব লাগে?', ['A) 54.50', 'B) 46.04', 'C) 46.40', 'D) 55.40']),
          Q('asm11-8', 8, 'এজন ব্যক্তিয়ে বাৰ্ষিক 6% সৰল সুদত 2 বছৰৰ বাবে ₹1,00,000 ধাৰ লয় আৰু সেই ধন বাৰ্ষিক 6% চক্ৰবৃদ্ধি সুদত 2 বছৰৰ বাবে বিনিয়োগ কৰে। সুদসহ ধাৰ লোৱা ধন ঘূৰাই দিয়াৰ পিছত, ব্যক্তিজনে লাভ কৰে:', ['A) ₹360', 'B) ₹120', 'C) ₹480', 'D) ₹240'])
        ]),
        sec('গ্ৰেড III · 2022 · পেপাৰ IV', [
          Q('asm11-9', 9, '₹4,000 ৰ ওপৰত বাৰ্ষিক 12% হাৰত 18 মাহত অৰ্জিত সৰল সুদ:', ['A) ₹216', 'B) ₹720', 'C) ₹360', 'D) ₹960']),
          Q('asm11-10', 10, 'এটা ছাত্ৰাবাসত 120 জন ছাত্ৰ আছে আৰু খাদ্য সামগ্ৰী 45 দিনৰ বাবে আছে। যদি আৰু 30 জন ছাত্ৰ ছাত্ৰাবাসত যোগ দিয়ে, তেন্তে বৰ্তমানৰ খাদ্যই কিমান দিন চলিব?', ['A) 40 দিন', 'B) 38 দিন', 'C) 36 দিন', 'D) 32 দিন'])
        ])
      ]
    },
    {
      no: 12, title: 'PYQ: গ্ৰেড IV', kind: 'PYQ · গ্ৰেড IV · 2022 আৰু 2024',
      context: `Answer key and notes (ADRE previous year questions, Grade IV, maths). Each line shows the paper and its original question number:
Q1 (Grade IV · 2024 · Paper I, paper Q41) = D. Let the son be S, father F = 60 − S. After 15 years: 75 − S = 2(S + 15) = 2S + 30, so 3S = 45 and S = 15.
Q2 (Grade IV · 2024 · Paper I, paper Q43) = C. Total parts = 7, so one part = 49 ÷ 7 = 7. Numbers are 3 × 7 = 21 and 4 × 7 = 28.
Q3 (Grade IV · 2024 · Paper I, paper Q46) = B. 40% of 60 = 24 and 60% of 40 = 24. Sum = 48.
Q4 (Grade IV · 2024 · Paper I, paper Q50) = C. Half-yearly rate = 5% for 2 periods. Amount = 1000 × 1.05 × 1.05 = 1102.50. Interest = ₹102.50.
Q5 (Grade IV · 2024 · Paper I, paper Q51) = D. Minute hand turns 6° per minute, so 180° = 30 minutes. The hour hand turns 0.5° per minute, so 30 × 0.5 = 15°.
Q6 (Grade IV · 2024 · Paper I, paper Q52) = B. Area of a square = (diagonal)² ÷ 2 = 100 ÷ 2 = 50 cm².
Q7 (Grade IV · 2024 · Paper I, paper Q57) = B. Product of two numbers = LCM × HCF = 24 × 4 = 96. Other number = 96 ÷ 12 = 8.
Q8 (Grade IV · 2022 · Paper II, paper Q61) = D. 87.5% of the number = 119, so the number = 119 ÷ 0.875 = 136.
Q9 (Grade IV · 2022 · Paper II, paper Q62) = B. l² + b² = 625 and lb = 300. (l + b)² = 625 + 2 × 300 = 1225, so l + b = 35. Perimeter = 2 × 35 = 70 cm. (The sides are 20 cm and 15 cm.)
Q10 (Grade IV · 2022 · Paper II, paper Q73) = D. 987 ÷ 35 = 28.2 minutes = 28 minutes + 0.2 × 60 seconds = 28 minutes 12 seconds.`,
      sections: [
        sec('গ্ৰেড IV · 2024 · পেপাৰ I', [
          Q('asm12-1', 1, 'এজন পিতৃ আৰু তেওঁৰ পুত্ৰৰ বৰ্তমান বয়সৰ যোগফল 60 বছৰ। 15 বছৰ পিছত পিতৃৰ বয়স পুত্ৰৰ বয়সৰ দুগুণ হ\'ব। পুত্ৰৰ বৰ্তমান বয়স:', ['A) 10 বছৰ', 'B) 25 বছৰ', 'C) 18 বছৰ', 'D) 15 বছৰ']),
          Q('asm12-2', 2, 'দুটা সংখ্যা 3 : 4 অনুপাতত আছে আৰু ইহঁতৰ যোগফল 49। সংখ্যা দুটা হ\'ল:', ['A) 16, 33', 'B) 18, 31', 'C) 21, 28', 'D) 24, 25']),
          Q('asm12-3', 3, '60 ৰ 40% ত 40 ৰ 60% যোগ কৰিলে ফলাফল হ\'ব:', ['A) 40', 'B) 48', 'C) 60', 'D) 64']),
          Q('asm12-4', 4, '₹1000 মূলধনৰ ওপৰত বাৰ্ষিক 10% চক্ৰবৃদ্ধি সুদৰ হাৰত, ষান্মাসিক চক্ৰবৃদ্ধিৰে 1 বছৰত জমা হোৱা মুঠ সুদ:', ['A) ₹105.20', 'B) ₹102.20', 'C) ₹102.50', 'D) ₹105.50']),
          Q('asm12-5', 5, 'যদি ঘড়ীৰ মিনিটৰ কাঁটাই 180° কোণ অতিক্ৰম কৰে, তেন্তে সেই সময়ত ঘণ্টাৰ কাঁটাই অতিক্ৰম কৰা কোণ:', ['A) 20°', 'B) 5°', 'C) 10°', 'D) 15°']),
          Q('asm12-6', 6, 'এটা বৰ্গৰ কৰ্ণ 10 cm। বৰ্গটোৰ ক্ষেত্ৰফল:', ['A) 100 ছে.মি.²', 'B) 50 ছে.মি.²', 'C) 64 ছে.মি.²', 'D) 48 ছে.মি.²']),
          Q('asm12-7', 7, 'দুটা সংখ্যাৰ ল.সা.গু. আৰু গ.সা.উ. ক্ৰমে 24 আৰু 4। যদি এটা সংখ্যা 12, তেন্তে আনটো সংখ্যা:', ['A) 20', 'B) 8', 'C) 10', 'D) 6'])
        ]),
        sec('গ্ৰেড IV · 2022 · পেপাৰ II', [
          Q('asm12-8', 8, 'এটা সংখ্যা 12.5% হ্ৰাস পালে 119 হয়। সংখ্যাটো হ\'ল:', ['A) 130', 'B) 125', 'C) 148', 'D) 136']),
          Q('asm12-9', 9, 'এটা আয়তৰ ক্ষেত্ৰফল 300 cm² আৰু ইয়াৰ কৰ্ণৰ দৈৰ্ঘ্য 25 cm। আয়তটোৰ পৰিসীমা:', ['A) 88 ছে.মি.', 'B) 70 ছে.মি.', 'C) 64 ছে.মি.', 'D) 58 ছে.মি.']),
          Q('asm12-10', 10, 'এজন ব্যক্তিয়ে প্ৰতি মিনিটত 35 টা শব্দৰ হাৰত টাইপ কৰে। 987 টা শব্দ টাইপ কৰিবলৈ তেওঁৰ কিমান সময় লাগিব?', ['A) 27 মিনিট 12 ছেকেণ্ড', 'B) 28 মিনিট 8 ছেকেণ্ড', 'C) 27 মিনিট 7 ছেকেণ্ড', 'D) 28 মিনিট 12 ছেকেণ্ড'])
        ])
      ]
    }
  ]
};

const REASONING = {
  id: 'adre-as-reasoning',
  group: 'Custom',
  exam: 'ADRE',
  medium: 'Assamese',
  base: 'reasoning',
  subject: 'ADRE Reasoning (Assamese)',
  badge: 'R',
  chapters: [
    {
      no: 1, title: 'শ্ৰেণী, সংকেতীকৰণ আৰু সম্পৰ্ক', kind: 'একক 1 · যুক্তিবিদ্যা',
      context: `Answer key and working (ADRE practice, reasoning):
Q1 = C. The differences are 4, 6, 8, 10, so the next difference is 12 and the next number is 30 + 12 = 42.
Q2 = B. Each letter is moved one step forward: C→D, A→B, T→U gives DBU, so D→E, O→P, G→H gives EPH.
Q3 = C. Apple, Mango and Banana are fruits; Potato is a vegetable, so Potato is the odd one out.
Q4 = A. "My mother's only son" is Ravi himself, so the man is Ravi's son.
Q5 = D. The 5 km north and the 5 km south cancel out, so the man is only 3 km from the start, towards the east.
Q6 = B. A(1), C(3), F(6), J(10): the gaps are +2, +3, +4, so the next gap is +5 and the letter is 15th, which is O.`,
      sections: [
        sec('অনুশীলনী 1', [
          Q('asr1-1', 1, 'শ্ৰেণীটোৰ পিছৰ সংখ্যাটো উলিওৱা: 2, 6, 12, 20, 30, ?', ['A) 36', 'B) 40', 'C) 42', 'D) 44']),
          Q('asr1-2', 2, 'যদি এটা সংকেতত CAT ক DBU বুলি লিখা হয়, তেন্তে একে সংকেতত DOG ক কেনেকৈ লিখা হ\'ব?', ['A) EOH', 'B) EPH', 'C) DPH', 'D) EPG']),
          Q('asr1-3', 3, 'অসমান পদটো বাছি উলিওৱা: আপেল, আম, আলু, কল', ['A) আপেল', 'B) আম', 'C) আলু', 'D) কল']),
          Q('asr1-4', 4, 'এজন মানুহক দেখুৱাই ৰবিয়ে ক\'লে, "তেওঁ মোৰ মাতৃৰ একমাত্ৰ পুত্ৰৰ পুত্ৰ।" সেই মানুহজন ৰবিৰ কি হয়?', ['A) পুত্ৰ', 'B) ভাই', 'C) ভতিজা', 'D) পিতৃ']),
          Q('asr1-5', 5, 'এজন মানুহে 5 কি.মি. উত্তৰলৈ, তাৰ পিছত 3 কি.মি. পূবলৈ, তাৰ পিছত 5 কি.মি. দক্ষিণলৈ খোজ কাঢ়ে। তেওঁ আৰম্ভণি বিন্দুৰ পৰা কিমান দূৰত আৰু কোন দিশত আছে?', ['A) 5 কি.মি. উত্তৰ', 'B) 13 কি.মি. পূব', 'C) 3 কি.মি. পশ্চিম', 'D) 3 কি.মি. পূব']),
          Q('asr1-6', 6, 'শ্ৰেণীটোৰ পিছৰ আখৰটো উলিওৱা: A, C, F, J, ?', ['A) N', 'B) O', 'C) P', 'D) M'])
        ])
      ]
    },
    {
      no: 2, title: 'যুক্তিবাক্য আৰু যৌক্তিক নিগমন', kind: 'একক 2', locked: true
    },
    {
      no: 3, title: 'আসন বিন্যাস', kind: 'একক 3', locked: true
    },
    {
      no: 11, title: 'PYQ: গ্ৰেড III', kind: 'PYQ · গ্ৰেড III · 2022 আৰু 2024',
      context: `Answer key and notes (ADRE previous year questions, Grade III, reasoning). Each line shows the paper and its original question number:
Q1 (Grade III · 2024 · Paper IV, paper Q16) = A. Just after sunrise the sun is in the east, so shadows fall towards the west. The shadow is on Rajiv's right, so Rajiv faces north. Samir is facing Rajiv, so Samir faces south.
Q2 (Grade III · 2024 · Paper IV, paper Q43) = B. The differences should be 3, 5, 7, 9, 11, 13. So the terms are 5, 8, 13, 20, 29, 40, 53. The term 31 should be 29.
Q3 (Grade III · 2024 · Paper IV, paper Q52) = A. Neptune % Saturn: Neptune is east of Saturn. Saturn + Uranus: Saturn is north of Uranus. So Uranus is south of Saturn, and Saturn is west of Neptune, so Uranus is to the south-west of Neptune.
Q4 (Grade III · 2024 · Paper IV, paper Q76) = B. Letters alternately move +1 and −1: S+1=T, A−1=Z, T+1=U, U−1=T, R+1=S, N−1=M. For URANUS: U+1=V, R−1=Q, A+1=B, N−1=M, U+1=V, S−1=R, giving VQBMVR.
Q5 (Grade III · 2024 · Paper IV, paper Q79) = C. Ladies: grandmother 1 + daughter-in-law 1 + wives of the four sons 4 + daughters (4 sons × 2) 8 = 14.
Q6 (Grade III · 2022 · Paper IV, paper Q51) = B. B's wife is the mother of A and Q, and she is P's daughter. R is P's only son, so R is the brother of Q's mother. R is Q's (maternal) uncle.
Q7 (Grade III · 2022 · Paper IV, paper Q55) = B. The differences are 4, 8, 12, 16, 20. So the missing term is 31 + 16 = 47, and then 47 + 20 = 67.
Q8 (Grade III · 2022 · Paper IV, paper Q56) = D. Chairman: 12:20. MD arrived 20 min later = 12:40. MD was 30 min late, so the fixed time = 12:40 − 30 min = 12:10.`,
      sections: [
        sec('গ্ৰেড III · 2024 · পেপাৰ IV', [
          Q('asr11-1', 1, 'যোৱাকালি সূৰ্যোদয়ৰ ঠিক পিছত ৰাজীৱে সমীৰক লগ পাইছিল আৰু কথা পাতি আছিল, তেতিয়া ৰাজীৱে লক্ষ্য কৰিলে যে সমীৰৰ ছাঁ ৰাজীৱৰ সোঁফালে দেখা গৈছিল। সমীৰ কোন দিশলৈ মুখ কৰি আছিল?', ['A) দক্ষিণ', 'B) পূব', 'C) পশ্চিম', 'D) উত্তৰ']),
          Q('asr11-2', 2, 'শ্ৰেণীটোত ভুল পদটো চিনাক্ত কৰা: 5, 8, 13, 20, 31, 40, 53', ['A) 13', 'B) 31', 'C) 20', 'D) 40']),
          Q('asr11-3', 3, 'A + B ৰ অৰ্থ A, B ৰ উত্তৰত; A % B ৰ অৰ্থ A, B ৰ পূবত; A − B ৰ অৰ্থ A, B ৰ পশ্চিমত। (Neptune % Saturn + Uranus − Jupiter) ত, Neptune ৰ সাপেক্ষে Uranus কোন দিশত আছে?', ['A) দক্ষিণ-পশ্চিম', 'B) উত্তৰ-পূব', 'C) উত্তৰ-পশ্চিম', 'D) দক্ষিণ-পূব']),
          Q('asr11-4', 4, 'যদি SATURN ক TZUTSM বুলি সাংকেতিকভাৱে লিখা হয়, তেন্তে একেটা নিয়মেৰে URANUS ক কেনেকৈ লিখা হ\'ব?', ['A) TSZOTT', 'B) VQBMVR', 'C) VQBOUS', 'D) VSBOVT']),
          Q('asr11-5', 5, 'আইতাই এটা পিকনিকত ৰান্ধি আছিল, য\'ত তেওঁৰ পুত্ৰ আৰু বোৱাৰী, তেওঁলোকৰ চাৰিজন পুত্ৰ আৰু তেওঁলোকৰ পত্নী, আৰু প্ৰতিজন পুত্ৰৰ এজন পুত্ৰ আৰু দুজনী জীয়ৰী উপস্থিত আছিল। পিকনিকত মুঠ কিমানজনী মহিলা আছিল?', ['A) 8', 'B) 12', 'C) 14', 'D) 10'])
        ]),
        sec('গ্ৰেড III · 2022 · পেপাৰ IV', [
          Q('asr11-6', 6, 'Q হ\'ল A ৰ একমাত্ৰ ভনী, যি B ৰ একমাত্ৰ পুত্ৰ। B ৰ পত্নী P ৰ জীয়ৰী, যাৰ মাত্ৰ এজন পুত্ৰ R। R, Q ৰ কি হয়?', ['A) শহুৰেক', 'B) খুড়া/মামা', 'C) পুত্ৰ', 'D) পিতৃ']),
          Q('asr11-7', 7, '7, 11, 19, 31, ?, 67 অনুক্ৰমটোৰ নোহোৱা পদটো হ\'ল:', ['A) 43', 'B) 47', 'C) 51', 'D) 45']),
          Q('asr11-8', 8, 'সাক্ষাৎকাৰ পৰিচালনা কৰিবলৈ সভাপতিজনে 12:30 বজাৰ 10 মিনিট আগতে সভাগৃহত প্ৰৱেশ কৰে। সভাপতি ব্যৱস্থাপনা সঞ্চালকতকৈ (MD) 20 মিনিট আগতে আছিল। ব্যৱস্থাপনা সঞ্চালক সাক্ষাৎকাৰৰ বাবে নিৰ্ধাৰিত সময়তকৈ 30 মিনিট পলমকৈ আহিছিল। সাক্ষাৎকাৰৰ বাবে নিৰ্ধাৰিত সময় আছিল:', ['A) 12:50 বজা', 'B) 12:40 বজা', 'C) 12:00 বজা', 'D) 12:10 বজা'])
        ])
      ]
    },
    {
      no: 12, title: 'PYQ: গ্ৰেড IV', kind: 'PYQ · গ্ৰেড IV · 2022 আৰু 2024',
      context: `Answer key and notes (ADRE previous year questions, Grade IV, reasoning). Each line shows the paper and its original question number:
Q1 (Grade IV · 2024 · Paper I, paper Q99) = D. West 4 km, then left (south) 6 km, then left (east) 12 km. Net displacement: 12 − 4 = 8 km east and 6 km south. Distance = √(8² + 6²) = 10 km.
Q2 (Grade IV · 2024 · Paper I, paper Q102) = B. Bottom face = 7 − top. Bottoms: 4, 4, 5, 1. Total = 14.
Q3 (Grade IV · 2024 · Paper I, paper Q104) = D. Coming from the east he is travelling west. Left (south) is the railway station, straight ahead (west) is the museum. So the university is on the right, which is north.
Q4 (Grade IV · 2024 · Paper I, paper Q129) = D. Say he walks north 9 m, then east 4 m, then south 9 m (back level with Black, 4 m east of it). A left turn now faces east, so he walks 2 m more east. He is 4 + 2 = 6 m from Black.
Q5 (Grade IV · 2024 · Paper I, paper Q135) = C. The code is the sum of letter positions. WATER = 23+1+20+5+18 = 67 and DRINK = 4+18+9+14+11 = 56. RIVER = 18+9+22+5+18 = 72.
Q6 (Grade IV · 2022 · Paper II, paper Q101) = A. Each position moves one step forward: 1st letters A, B, C, D, E; 2nd letters C, D, E, F, G; 3rd letters R, S, T, U, V; 4th letters A, B, C, D, E. So the next term is EGVE.
Q7 (Grade IV · 2022 · Paper II, paper Q121) = B. The digits are 6, 3, 4, 7, 3, 4, 2, 7, 2, 5, 6. Even digits: 6 + 4 + 4 + 2 + 2 + 6 = 24.
Q8 (Grade IV · 2022 · Paper II, paper Q122) = A. There are two alternating series. 80, 70, 60, 50 goes down by 10, and 10, 15, 20 goes up by 5. So the next two numbers are 20 and 50.`,
      sections: [
        sec('গ্ৰেড IV · 2024 · পেপাৰ I', [
          Q('asr12-1', 1, 'সনিয়াই ঘৰৰ পৰা পশ্চিমলৈ চাৰি কি.মি. গাড়ী চলায়, য\'ত তেওঁ এখন দলং পাৰ হয়। তেওঁ বাওঁফালে ঘূৰি ছয় কি.মি. গাড়ী চলাই নগৰৰ কেন্দ্ৰস্থল পায়। ইয়াত তেওঁ পুনৰ বাওঁফালে ঘূৰি আৰু বাৰ কি.মি. গাড়ী চলাই নিজৰ কাৰ্যালয়ত উপস্থিত হয়। যদি তেওঁ বাইচাইকেলেৰে চুটি বাট ল\'বলৈ সিদ্ধান্ত লয়, তেন্তে তেওঁৰ ঘৰ আৰু কাৰ্যালয়ৰ মাজৰ ক্ষুদ্ৰতম সম্ভাৱ্য দূৰত্ব কিমান হ\'ব?', ['A) 18 কি.মি.', 'B) 12 কি.মি.', 'C) 9 কি.মি.', 'D) 10 কি.মি.']),
          Q('asr12-2', 2, 'এটা ছয়-মুখীয়া নিয়মীয়া পাশাত বিপৰীত মুখবোৰত সদায় মুঠ 7 টা বিন্দু থাকে। এনে চাৰিটা পাশা দলিওৱা হ\'ল, আৰু ওপৰৰ মুখবোৰত 3, 3, 2, 6 দেখা গ\'ল। মাটি চুই থকা মুখবোৰৰ বিন্দুৰ মুঠ কিমান হ\'ব?', ['A) 15', 'B) 14', 'C) 21', 'D) 17']),
          Q('asr12-3', 3, 'মাইকেলে নিজৰ পৰীক্ষাৰ বাবে বিশ্ববিদ্যালয়লৈ যাব লাগে। তেওঁ পূবৰ পৰা আৰম্ভ কৰি এটা চাৰিআলিত উপস্থিত হ\'ল। বাওঁফালৰ ৰাস্তাটো ৰে\'লৱে ষ্টেচনত শেষ হৈছে, পোনে পোনে গ\'লে সংগ্ৰহালয়। বিশ্ববিদ্যালয়খন কোন দিশত?', ['A) দক্ষিণ', 'B) পূব', 'C) পশ্চিম', 'D) উত্তৰ']),
          Q('asr12-4', 4, 'লোহিতে ক\'লা বিন্দুৰ পৰা গোলাপী বিন্দুলৈ খোজ কাঢ়ে, যিবোৰ 9 মিটাৰ দূৰত। গোলাপী বিন্দুত তেওঁ সোঁফালে ঘূৰি 4 মিটাৰ খোজ কাঢ়ি নীলা বিন্দু পায়। তেওঁ পুনৰ সোঁফালে ঘূৰি 9 মিটাৰ খোজ কাঢ়ি ৰঙা বিন্দু পায়। ৰঙা বিন্দুত তেওঁ বাওঁফালে ঘূৰি 2 মিটাৰ খোজ কাঢ়ে। লোহিত ক\'লা বিন্দুৰ পৰা কিমান দূৰত আছে?', ['A) 4 মিটাৰ', 'B) 13 মিটাৰ', 'C) 22 মিটাৰ', 'D) 6 মিটাৰ']),
          Q('asr12-5', 5, 'যদি WATER ৰ সংকেত 67 আৰু DRINK ৰ সংকেত 56, তেন্তে RIVER ৰ সংকেত হ\'ব:', ['A) 48', 'B) 98', 'C) 72', 'D) 35'])
        ]),
        sec('গ্ৰেড IV · 2022 · পেপাৰ II', [
          Q('asr12-6', 6, 'শ্ৰেণীটো অব্যাহত ৰাখিবলৈ পিছত কি আহিব লাগে: ACRA, BDSB, CETC, DFUD, ?', ['A) EGVE', 'B) EVGE', 'C) EFGE', 'D) EGFE']),
          Q('asr12-7', 7, 'A6N3M4N7H3N4N2K7A2D5F6 শ্ৰেণীটোত সকলো যুগ্ম অংকৰ যোগফল:', ['A) 22', 'B) 24', 'C) 26', 'D) 20']),
          Q('asr12-8', 8, '80, 10, 70, 15, 60, ... শ্ৰেণীটোৰ পিছৰ দুটা সংখ্যা হ\'ল:', ['A) 20, 50', 'B) 25, 45', 'C) 30, 90', 'D) 50, 20'])
        ])
      ]
    }
  ]
};

const ENGLISH = {
  id: 'adre-as-english',
  group: 'Custom',
  exam: 'ADRE',
  medium: 'Assamese',
  base: 'english',
  subject: 'ADRE English Language (Assamese)',
  badge: 'E',
  chapters: [
    {
      no: 1, title: 'Grammar and Vocabulary Basics', kind: 'Unit 1 · English',
      context: `Answer key and notes (ADRE practice, English):
Q1 = B. The subject "She" is singular and the sentence is in the simple present, so the verb takes -s: "goes".
Q2 = A. "Rapid" means very fast, so the synonym is "quick".
Q3 = D. "Ancient" means very old; its opposite is "modern".
Q4 = C. A person who writes poems is a "poet".
Q5 = B. The correct phrase is "good at" a subject: "He is good at mathematics."
Q6 = B. The correct spelling is "receive" (i before e except after c).`,
      sections: [
        sec('Practice set 1', [
          Q('ase1-1', 1, 'Choose the correct word: She ___ to school every day.', ['A) go', 'B) goes', 'C) going', 'D) gone']),
          Q('ase1-2', 2, 'Choose the word that is closest in meaning to "Rapid".', ['A) Quick', 'B) Slow', 'C) Weak', 'D) Late']),
          Q('ase1-3', 3, 'Choose the word that is opposite in meaning to "Ancient".', ['A) Old', 'B) Historic', 'C) Antique', 'D) Modern']),
          Q('ase1-4', 4, 'Choose one word for: "a person who writes poems".', ['A) Author', 'B) Novelist', 'C) Poet', 'D) Editor']),
          Q('ase1-5', 5, 'Fill in the blank with the correct preposition: He is good ___ mathematics.', ['A) in', 'B) at', 'C) on', 'D) with']),
          Q('ase1-6', 6, 'Choose the correctly spelt word.', ['A) Recieve', 'B) Receive', 'C) Receeve', 'D) Riceive'])
        ])
      ]
    },
    {
      no: 2, title: 'Reading Comprehension', kind: 'Unit 2', locked: true
    },
    {
      no: 3, title: 'Error Spotting and Sentence Correction', kind: 'Unit 3', locked: true
    },
    {
      no: 11, title: 'PYQ: Grade III', kind: 'PYQ · Grade III · 2022 and 2024',
      context: `Answer key and notes (ADRE previous year questions, Grade III, english). Each line shows the paper and its original question number:
Q1 (Grade III · 2024 · Paper IV, paper Q54) = A. A person who travels on foot is a pedestrian. (Pediatrician = child doctor.)
Q2 (Grade III · 2024 · Paper IV, paper Q64) = D. A proper noun names a particular place or person and starts with a capital letter. "Pacific Ocean" names one particular ocean.
Q3 (Grade III · 2024 · Paper IV, paper Q77) = D. A group of ships is a fleet. (A pack of wolves, a herd of cattle, a swarm of bees.)
Q4 (Grade III · 2024 · Paper IV, paper Q100) = C. Affluent means having a lot of money, which is the same as wealthy.
Q5 (Grade III · 2024 · Paper IV, paper Q132) = C. Present perfect = have/has + past participle. Past participle of "be" is "been". So: "Where have you been?" "I've been to the dentist."
Q6 (Grade III · 2024 · Paper IV, paper Q137) = B. The context (he believed even outlandish excuses) shows that "gullible" means easily fooled, which is naive.
Q7 (Grade III · 2022 · Paper IV, paper Q97) = D. Obligatory (compulsory) is opposite to voluntary (by choice). The other pairs are synonyms.
Q8 (Grade III · 2022 · Paper IV, paper Q98) = C. Use the past tense "did" (not "done"), the adverb "too" (excessively) and the adverb "quickly" to modify the verb: "She did it too quickly".
Q9 (Grade III · 2022 · Paper IV, paper Q99) = B. "To give up the ghost" is an idiom meaning to die (or, for a machine, to stop working).`,
      sections: [
        sec('Grade III · 2024 · Paper IV', [
          Q('ase11-1', 1, 'Which single word can replace the phrase "people who are walking" in: "The zebra stripes on roads are for crossing by people who are walking."?', ['A) Pedestrian', 'B) Pediatrician', 'C) Pollination', 'D) Postulation']),
          Q('ase11-2', 2, 'Identify the proper noun in the following list.', ['A) High mountain', 'B) Black car', 'C) Deep sea', 'D) Pacific Ocean']),
          Q('ase11-3', 3, 'Which of the following is a collective noun for ships?', ['A) pack', 'B) herd', 'C) swarm', 'D) fleet']),
          Q('ase11-4', 4, 'Mark the correct word as a synonym of "affluent".', ['A) Meeting', 'B) Discussion', 'C) Wealthy', 'D) Poverty']),
          Q('ase11-5', 5, 'Put the verb in brackets into the present perfect tense, and fill the space by repeating the auxiliary: Where you (be)? — I (be) to the dentist.', ['A) have you had, I have been', 'B) have you gone, I have been', 'C) have you been, I\'ve been', 'D) went, I went']),
          Q('ase11-6', 6, 'Choose the best meaning of the word "gullible" in the sentence: "Mr. Powers was so gullible that he believed even the most outlandish excuses of his insincere employees."', ['A) intelligent', 'B) naive', 'C) dishonest', 'D) critical'])
        ]),
        sec('Grade III · 2022 · Paper IV', [
          Q('ase11-7', 7, 'Choose the correct pair of words which are ANTONYMS of each other.', ['A) Lazy – Indolent', 'B) Glide – Drift', 'C) Entire – Total', 'D) Obligatory – Voluntary']),
          Q('ase11-8', 8, 'Choose the option which will best replace the underlined words to make it correct: "She done it to quick so it came out looking rough."', ['A) done it too quickly', 'B) did it too quick', 'C) did it too quickly', 'D) did it to quickly']),
          Q('ase11-9', 9, 'Choose the option which best explains the meaning of the idiom "To give up the ghost".', ['A) To exorcise a ghost', 'B) To die', 'C) To be possessed by the devil', 'D) To worship the devil'])
        ])
      ]
    },
    {
      no: 12, title: 'PYQ: Grade IV', kind: 'PYQ · Grade IV · 2022 and 2024',
      context: `Answer key and notes (ADRE previous year questions, Grade IV, english). Each line shows the paper and its original question number:
Q1 (Grade IV · 2024 · Paper I, paper Q1) = C. The opposite of arrival (coming) is departure (leaving).
Q2 (Grade IV · 2024 · Paper I, paper Q2) = C. The sentence asks a question, so it ends with a question mark (?).
Q3 (Grade IV · 2024 · Paper I, paper Q4) = C. "Hang up one's boots" is an idiom (from sport) meaning to retire.
Q4 (Grade IV · 2024 · Paper I, paper Q7) = D. "Insist on" + -ing is the correct phrasal pattern. Requested, promised and suggested are not followed by "on".
Q5 (Grade IV · 2024 · Paper I, paper Q9) = A. A person who is protected against a disease (resistant to infection) is immune.
Q6 (Grade IV · 2022 · Paper II, paper Q86) = A. Ordinal numbers such as "first" take the definite article "the".
Q7 (Grade IV · 2022 · Paper II, paper Q89) = A. We take precaution against something harmful (precaution against cold).
Q8 (Grade IV · 2022 · Paper II, paper Q99) = A. A group of dogs (or wolves) is a pack. (A swarm of bees, a herd of cattle, a flock of sheep.)`,
      sections: [
        sec('Grade IV · 2024 · Paper I', [
          Q('ase12-1', 1, 'Which word is the antonym of "Arrival"?', ['A) Conquer', 'B) Enemy', 'C) Departure', 'D) Welcome']),
          Q('ase12-2', 2, 'Choose the correct punctuation mark for the sentence: "Have you seen my school bag"', ['A) . (full stop)', 'B) ; (semicolon)', 'C) ? (question mark)', 'D) ! (exclamation mark)']),
          Q('ase12-3', 3, 'What does "hang up the boots" mean?', ['A) Place the boots for cleaning', 'B) Kill someone by hanging', 'C) Retire from active life', 'D) Peace after a war']),
          Q('ase12-4', 4, 'Fill in the blank: Yasmin ______ on paying the bill for her whole group.', ['A) requested', 'B) promised', 'C) suggested', 'D) insisted']),
          Q('ase12-5', 5, 'Which single word would mean the same as the phrase "resistant to infection" in: "The vaccine made the person resistant to infection from Covid-19 Virus."?', ['A) Immune', 'B) Healthy', 'C) Doctor', 'D) Medicine'])
        ]),
        sec('Grade IV · 2022 · Paper II', [
          Q('ase12-6', 6, 'Fill in the blank with the correct article: Edmund Hillary and Tenzing Norgay were ______ first to conquer Mt. Everest.', ['A) the', 'B) an', 'C) a', 'D) it']),
          Q('ase12-7', 7, 'Fill in the blank: Take precaution ______ cold.', ['A) against', 'B) for', 'C) with', 'D) within']),
          Q('ase12-8', 8, 'A group of dogs is called a:', ['A) Pack', 'B) Swarm', 'C) Herd', 'D) Flock'])
        ])
      ]
    }
  ]
};

return [GK, MATHS, REASONING, ENGLISH];
})();

// ---------- Bengali medium ----------
const ADRE_BN = (() => {
const GK = {
  id: 'adre-bn-gk',
  group: 'Custom',
  exam: 'ADRE',
  medium: 'Bengali',
  base: 'gk',
  subject: 'ADRE General Knowledge (Bengali)',
  badge: 'G',
  chapters: [
    {
      no: 1, title: 'অসম: ইতিহাস ও সংস্কৃতি', kind: 'ইউনিট 1 · অসমের সাধারণ জ্ঞান',
      context: `Answer key and notes (ADRE practice, Assam history and culture):
Q1 = A. The Ahom kingdom in Assam was founded in 1228 by Sukaphaa (Chaolung Sukapha), who came from the east across the Patkai hills.
Q2 = B. The Battle of Saraighat was fought in 1671 on the Brahmaputra near Guwahati; the Ahoms led by Lachit Borphukan defeated the Mughal army.
Q3 = C. The Treaty of Yandabo (1826) ended the First Anglo-Burmese War; the Burmese gave up their claim to Assam and it passed to the British East India Company.
Q4 = A. Rongali (Bohag) Bihu is celebrated in mid-April and marks the Assamese New Year and the start of the sowing season.
Q5 = D. Srimanta Sankardeva (15th to 16th century) started the Neo-Vaishnavite Ekasarana movement and gave Assam the Borgeet, the Ankiya Nat and the Sattriya dance tradition.
Q6 = B. The Kamakhya Temple stands on Nilachal Hill in Guwahati.`,
      sections: [
        sec('অনুশীলনী 1', [
          Q('bng1-1', 1, '1228 সালে অসমে অহোম রাজ্যের প্রতিষ্ঠা কে করেছিলেন?', ['A) সুকাফা', 'B) লাচিত বরফুকন', 'C) রুদ্র সিংহ', 'D) প্রতাপ সিংহ']),
          Q('bng1-2', 2, 'অহোম ও মুঘলদের মধ্যে সরাইঘাটের যুদ্ধ কোন সালে হয়েছিল?', ['A) 1615', 'B) 1671', 'C) 1826', 'D) 1228']),
          Q('bng1-3', 3, 'কোন চুক্তির মাধ্যমে প্রথম ইঙ্গ-বার্মা যুদ্ধের অবসান হয় এবং অসম ব্রিটিশ নিয়ন্ত্রণে আসে?', ['A) সুগৌলির চুক্তি', 'B) এলাহাবাদের চুক্তি', 'C) ইয়ান্দাবু চুক্তি', 'D) বেসিনের চুক্তি']),
          Q('bng1-4', 4, 'কোন বিহু অসমীয়া নববর্ষের সূচনা করে?', ['A) রঙ্গালি (বহাগ) বিহু', 'B) কঙ্গালি (কাতি) বিহু', 'C) ভোগালি (মাঘ) বিহু', 'D) বৈশাখী বিহু']),
          Q('bng1-5', 5, 'অসমে নব-বৈষ্ণব একশরণ ধর্ম আন্দোলনের সূচনা কে করেছিলেন?', ['A) মাধবদেব', 'B) ভূপেন হাজারিকা', 'C) জ্যোতিপ্রসাদ আগরওয়ালা', 'D) শ্রীমন্ত শঙ্করদেব']),
          Q('bng1-6', 6, 'গুয়াহাটির কোন পাহাড়ে কামাখ্যা মন্দির অবস্থিত?', ['A) সরানিয়া পাহাড়', 'B) নীলাচল পাহাড়', 'C) উমানন্দ পাহাড়', 'D) চন্দ্রপুর পাহাড়'])
        ])
      ]
    },
    {
      no: 2, title: 'অসম: ভূগোল ও নদনদী', kind: 'ইউনিট 1 · অসমের সাধারণ জ্ঞান', locked: true
    },
    {
      no: 3, title: 'ভারতীয় রাজনীতি ও সংবিধান', kind: 'ইউনিট 2 · ভারতের সাধারণ জ্ঞান', locked: true
    },
    {
      no: 4, title: 'সাম্প্রতিক ঘটনাবলী', kind: 'ইউনিট 3', locked: true
    },
    {
      no: 11, title: 'PYQ: গ্রেড III', kind: 'PYQ · গ্রেড III · 2022 ও 2024',
      context: `Answer key and notes (ADRE previous year questions, Grade III, gk). Each line shows the paper and its original question number:
Q1 (Grade III · 2024 · Paper IV, paper Q5) = B. India has a federal system with a strong Centre. Residual powers (subjects not listed in any list) rest with the Union. This idea is borrowed from the Constitution of Canada.
Q2 (Grade III · 2024 · Paper IV, paper Q12) = A. The Battle of Saraighat (1671) was fought on the Brahmaputra at Guwahati. The Ahoms under Lachit Borphukan defeated the Mughal army sent by Emperor Aurangzeb under Ram Singh I.
Q3 (Grade III · 2024 · Paper IV, paper Q21) = C. The Olympic flag has five rings (blue, yellow, black, green and red) on a white background. Orange is not used.
Q4 (Grade III · 2024 · Paper IV, paper Q34) = C. When a river cuts through the neck of a meander, the cut-off loop becomes a curved lake called an oxbow lake.
Q5 (Grade III · 2024 · Paper IV, paper Q63) = A. Umananda Temple (Shiva) stands on Bhasmachal hill on Peacock Island in the Brahmaputra at Guwahati. Nilachal is the hill of the Kamakhya Temple.
Q6 (Grade III · 2024 · Paper IV, paper Q88) = D. Volodymyr Zelenskyy has been the President of Ukraine since May 2019.
Q7 (Grade III · 2022 · Paper IV, paper Q9) = C. The Second Battle of Panipat was fought on 5 November 1556. Akbar's forces under Bairam Khan defeated Hemu. (1526 was the First Battle of Panipat.)
Q8 (Grade III · 2022 · Paper IV, paper Q18) = C. The Bodoland Territorial Council (formed in 2003) is an autonomous council under the Sixth Schedule, which covers tribal areas of Assam, Meghalaya, Tripura and Mizoram.
Q9 (Grade III · 2022 · Paper IV, paper Q44) = C. The Dikhow joins the Brahmaputra from the south (it rises in the Naga hills). Manas, Subansiri and Ranganadi are north-bank tributaries.
Q10 (Grade III · 2022 · Paper IV, paper Q46) = D. Manas National Park is a UNESCO World Heritage Site (natural, inscribed 1985). Majuli, Sualkuchi and Kamakhya Temple are not on the list.`,
      sections: [
        sec('গ্রেড III · 2024 · পেপার IV', [
          Q('bng11-1', 1, 'ভারত কোন দেশের সংবিধান থেকে অবশিষ্ট ক্ষমতার ধারণাটি গ্রহণ করেছে?', ['A) বেলজিয়াম', 'B) কানাডা', 'C) ফ্রান্স', 'D) সুইজারল্যান্ড']),
          Q('bng11-2', 2, 'সরাইঘাটের যুদ্ধে যে মুঘল সম্রাটের সেনাবাহিনী পরাজিত হয়েছিল, তাঁর নাম কী?', ['A) ঔরঙ্গজেব', 'B) শাহজাহান', 'C) বাবর', 'D) হুমায়ুন']),
          Q('bng11-3', 3, 'নিচের কোন রংটি অলিম্পিক পতাকায় দেখা যায় না?', ['A) সবুজ', 'B) হলুদ', 'C) কমলা', 'D) কালো']),
          Q('bng11-4', 4, 'নদী ছোট পথ ধরার জন্য গতিপথ পরিবর্তন করলে যে বাঁকা জলাশয় সৃষ্টি হয়, তাকে বলে:', ['A) দ্বীপপুঞ্জ', 'B) স্থলসন্ধি', 'C) অশ্বক্ষুরাকৃতি হ্রদ', 'D) বদ্বীপ']),
          Q('bng11-5', 5, 'উমানন্দ মন্দির কোন দ্বীপ-টিলার উপর অবস্থিত?', ['A) ভস্মাচল', 'B) সন্ধ্যাচল', 'C) নীলাচল', 'D) চিত্রাচল']),
          Q('bng11-6', 6, '2024 সালের 1 জানুয়ারি অনুযায়ী ইউক্রেনের রাষ্ট্রপতি কে?', ['A) জো বাইডেন', 'B) ভ্লাদিমির পুতিন', 'C) ভ্যালেরি জালুঝনি', 'D) ভলোদিমির জেলেনস্কি'])
        ]),
        sec('গ্রেড III · 2022 · পেপার IV', [
          Q('bng11-7', 7, 'আকবর ও হেমুর মধ্যে সংঘটিত দ্বিতীয় পানিপথের যুদ্ধ কোন সালে হয়েছিল?', ['A) 1526', 'B) 1536', 'C) 1556', 'D) 1576']),
          Q('bng11-8', 8, 'বোড়োল্যান্ড টেরিটোরিয়াল কাউন্সিল সংবিধানের নিচের কোন বিধানের ফল?', ['A) দ্বিতীয় তফসিল', 'B) সপ্তম তফসিল', 'C) ষষ্ঠ তফসিল', 'D) পঞ্চম তফসিল']),
          Q('bng11-9', 9, 'নিচের কোন নদীটি ব্রহ্মপুত্র নদের দক্ষিণ তীরে অবস্থিত?', ['A) মানস', 'B) সুবনসিরি', 'C) দিখৌ', 'D) রঙ্গানদী']),
          Q('bng11-10', 10, 'নিচের কোনটি ইউনেস্কো বিশ্ব ঐতিহ্যবাহী স্থান?', ['A) মাজুলী নদী দ্বীপ', 'B) সুয়ালকুছি', 'C) কামাখ্যা মন্দির', 'D) মানস জাতীয় উদ্যান'])
        ])
      ]
    },
    {
      no: 12, title: 'PYQ: গ্রেড IV', kind: 'PYQ · গ্রেড IV · 2022 ও 2024',
      context: `Answer key and notes (ADRE previous year questions, Grade IV, gk). Each line shows the paper and its original question number:
Q1 (Grade IV · 2024 · Paper I, paper Q13) = D. NITI Aayog replaced the Planning Commission on 1 January 2015.
Q2 (Grade IV · 2024 · Paper I, paper Q18) = C. The Preamble speaks of Justice, Liberty, Equality and Fraternity assuring the dignity of the individual. "Modesty" is not in it.
Q3 (Grade IV · 2024 · Paper I, paper Q20) = A. The Barak Valley districts are Cachar, Hailakandi and Karimganj (Sribhumi). The others lie in the Brahmaputra valley.
Q4 (Grade IV · 2024 · Paper I, paper Q23) = B. Ali-Aye-Ligang is the spring sowing festival of the Mising (Mishing) community, celebrated in February.
Q5 (Grade IV · 2024 · Paper I, paper Q27) = C. The McMahon Line (1914) is the boundary between India (Arunachal Pradesh) and China (Tibet).
Q6 (Grade IV · 2024 · Paper I, paper Q83) = A. The Moidams (burial mounds of the Ahom kings) at Charaideo were inscribed as a UNESCO World Heritage Site in July 2024.
Q7 (Grade IV · 2022 · Paper II, paper Q1) = B. Lovlina Borgohain won a bronze medal in boxing at the Tokyo Olympics (2020).
Q8 (Grade IV · 2022 · Paper II, paper Q11) = B. Orunodoi was started in January 1846 by the American Baptist Missionaries at Sibsagar. Its first editor was Dr Nathan Brown.
Q9 (Grade IV · 2022 · Paper II, paper Q20) = D. Sainik School Goalpara is the only Sainik School in Assam.
Q10 (Grade IV · 2022 · Paper II, paper Q40) = D. Santhali, Bodo and Maithili are in the Eighth Schedule (added by the 92nd Amendment, 2003). Karbi is not.`,
      sections: [
        sec('গ্রেড IV · 2024 · পেপার I', [
          Q('bng12-1', 1, 'নীতি আয়োগ নিচের কোনটির স্থলাভিষিক্ত হয়েছে?', ['A) ভারতীয় প্রতিযোগিতা কমিশন', 'B) কর্মচারী নির্বাচন কমিশন', 'C) সংঘ লোক সেবা আয়োগ', 'D) পরিকল্পনা কমিশন']),
          Q('bng12-2', 2, 'নিচের কোন শব্দটি ভারতের সংবিধানের প্রস্তাবনায় নেই?', ['A) ভ্রাতৃত্ব', 'B) মর্যাদা', 'C) বিনয়', 'D) স্বাধীনতা']),
          Q('bng12-3', 3, 'অসমের নিচের কোন জেলাটি বরাক উপত্যকায় অবস্থিত?', ['A) হাইলাকান্দি', 'B) দক্ষিণ শালমারা-মানকাচর', 'C) চিরাং', 'D) মরিগাঁও']),
          Q('bng12-4', 4, 'আলি আয়ে লিগাং কোন জনগোষ্ঠীর উৎসব?', ['A) খামতি', 'B) মিশিং', 'C) কার্বি', 'D) দিমাসা']),
          Q('bng12-5', 5, 'ম্যাকমোহন রেখা কোন দুটি দেশকে পৃথক করেছে?', ['A) আফগানিস্তান ও পাকিস্তান', 'B) মায়ানমার ও বাংলাদেশ', 'C) ভারত ও চীন', 'D) ভিয়েতনাম ও থাইল্যান্ড']),
          Q('bng12-6', 6, 'নিচের কোন দর্শনীয় স্থানটি সম্প্রতি ইউনেস্কো বিশ্ব ঐতিহ্যবাহী স্থানের তালিকায় অন্তর্ভুক্ত হয়েছে?', ['A) চরাইদেও মৈদাম', 'B) বরদোয়া থান', 'C) পোয়া মক্কা', 'D) সোনাই রুপাই বন্যপ্রাণী অভয়ারণ্য'])
        ]),
        sec('গ্রেড IV · 2022 · পেপার II', [
          Q('bng12-7', 7, 'অলিম্পিকে পদক জয়ী অসমের প্রথম ক্রীড়াবিদ কে?', ['A) হিমা দাস', 'B) লভলিনা বরগোহাঁই', 'C) দীপঙ্কর ভট্টাচার্য', 'D) ভোগেশ্বর বরুয়া']),
          Q('bng12-8', 8, 'অসমীয়া ভাষার প্রথম সাময়িকী "অরুণোদই" কোথা থেকে প্রকাশিত হয়েছিল?', ['A) যোরহাট', 'B) শিবসাগর', 'C) নাহারকাটিয়া', 'D) কোকরাঝাড়']),
          Q('bng12-9', 9, 'অসমের একমাত্র সৈনিক স্কুল কোথায় অবস্থিত?', ['A) শিলচর', 'B) বঙ্গাইগাঁও', 'C) তিনসুকিয়া', 'D) গোয়ালপাড়া']),
          Q('bng12-10', 10, 'ভারতের সংবিধান অনুযায়ী নিচের কোনটি অষ্টম তফসিলের অন্তর্ভুক্ত নয়?', ['A) সাঁওতালি', 'B) বোড়ো', 'C) মৈথিলী', 'D) কার্বি'])
        ])
      ]
    }
  ]
};

const MATHS = {
  id: 'adre-bn-maths',
  group: 'Custom',
  exam: 'ADRE',
  medium: 'Bengali',
  base: 'maths',
  subject: 'ADRE Mathematics (Bengali)',
  badge: 'M',
  chapters: [
    {
      no: 1, title: 'পাটিগণিত: মৌলিক সমস্যা', kind: 'ইউনিট 1 · পাটিগণিত',
      context: `Answer key and working (ADRE practice, arithmetic):
Q1 = B. Cost price = selling price / 1.05 = 1260 / 1.05 = Rs 1,200.
Q2 = C. Simple interest = P × R × T / 100 = 5000 × 8 × 3 / 100 = Rs 1,200.
Q3 = A. In one day A does 1/12 and B does 1/18 of the work. Together 1/12 + 1/18 = 3/36 + 2/36 = 5/36, so the work takes 36/5 = 7.2 days (7 1/5 days).
Q4 = D. Sum of 5 numbers = 5 × 24 = 120. After removing 30 the sum is 90 for 4 numbers, so the average is 90 / 4 = 22.5.
Q5 = B. Speed = distance / time = 150 m / 15 s = 10 m/s = 10 × 18/5 = 36 km/h.
Q6 = C. Total parts = 3 + 5 = 8, so one part = 2400 / 8 = 300. Shares are 3 × 300 = Rs 900 and 5 × 300 = Rs 1,500.`,
      sections: [
        sec('অনুশীলনী 1', [
          Q('bnm1-1', 1, 'একজন দোকানদার একটি জিনিস ₹1,260 টাকায় বিক্রি করে 5% লাভ করে। জিনিসটির ক্রয়মূল্য কত?', ['A) ₹1,150', 'B) ₹1,200', 'C) ₹1,240', 'D) ₹1,300']),
          Q('bnm1-2', 2, '₹5,000 টাকার বার্ষিক 8% হারে 3 বছরের সরল সুদ কত?', ['A) ₹1,000', 'B) ₹1,100', 'C) ₹1,200', 'D) ₹1,400']),
          Q('bnm1-3', 3, 'A একটি কাজ 12 দিনে এবং B সেই কাজ 18 দিনে করতে পারে। একসঙ্গে কাজ করলে তারা কত দিনে কাজটি শেষ করবে?', ['A) 7 1/5 দিন', 'B) 8 দিন', 'C) 7 দিন', 'D) 15 দিন']),
          Q('bnm1-4', 4, '5টি সংখ্যার গড় 24। যদি একটি সংখ্যা 30 বাদ দেওয়া হয়, তবে বাকি 4টি সংখ্যার গড় কত?', ['A) 21', 'B) 22', 'C) 24', 'D) 22.5']),
          Q('bnm1-5', 5, '150 মিটার দীর্ঘ একটি ট্রেন 15 সেকেন্ডে একটি খুঁটি অতিক্রম করে। ট্রেনটির গতিবেগ কিমি/ঘণ্টায় কত?', ['A) 30 কিমি/ঘণ্টা', 'B) 36 কিমি/ঘণ্টা', 'C) 45 কিমি/ঘণ্টা', 'D) 54 কিমি/ঘণ্টা']),
          Q('bnm1-6', 6, '₹2,400 টাকা দুজনের মধ্যে 3 : 5 অনুপাতে ভাগ করলে দুটি অংশ কত কত হবে?', ['A) ₹800 এবং ₹1,600', 'B) ₹1,000 এবং ₹1,400', 'C) ₹900 এবং ₹1,500', 'D) ₹1,200 এবং ₹1,200'])
        ])
      ]
    },
    {
      no: 2, title: 'সংখ্যা পদ্ধতি', kind: 'ইউনিট 2', locked: true
    },
    {
      no: 3, title: 'বীজগণিত ও ক্ষেত্রমিতি', kind: 'ইউনিট 3', locked: true
    },
    {
      no: 11, title: 'PYQ: গ্রেড III', kind: 'PYQ · গ্রেড III · 2022 ও 2024',
      context: `Answer key and notes (ADRE previous year questions, Grade III, maths). Each line shows the paper and its original question number:
Q1 (Grade III · 2024 · Paper IV, paper Q20) = C. Total of 9 observations = 9 × 9 = 81. First 5 total = 50, last 5 total = 40. The fifth observation is counted in both, so it is 50 + 40 − 81 = 9.
Q2 (Grade III · 2024 · Paper IV, paper Q22) = A. Volume of one piece = 1/8 of the volume. Volume depends on r³, so r³ becomes 1/8, so r becomes 1/2. New radius = 24 ÷ 2 = 12 cm.
Q3 (Grade III · 2024 · Paper IV, paper Q51) = B. LCM of 30 and 25 = 150 minutes = 2 hours 30 minutes. So 6:00 am + 2 h 30 min = 8:30 am.
Q4 (Grade III · 2024 · Paper IV, paper Q58) = A. 10,000 × 1.1 × 1.1 × 1.1 = 13,310.
Q5 (Grade III · 2024 · Paper IV, paper Q67) = D. In each case the remainder is 1 less than the divisor, so the number + 1 is a multiple of 2, 3 and 4. LCM = 12, so the least number = 12 − 1 = 11.
Q6 (Grade III · 2024 · Paper IV, paper Q93) = A. Descending digits: 763, 962, 985, 921, 973. Highest = 985, lowest = 763. Difference = 222.
Q7 (Grade III · 2024 · Paper IV, paper Q105) = B. Wrong total = 50 × 45.5 = 2275. Correction adds 85 − 58 = 27, so the correct total = 2302. Correct average = 2302 ÷ 50 = 46.04.
Q8 (Grade III · 2024 · Paper IV, paper Q111) = A. SI paid = 1,00,000 × 6% × 2 = 12,000. CI earned = 1,00,000 × (1.06² − 1) = 12,360. Profit = 12,360 − 12,000 = ₹360.
Q9 (Grade III · 2022 · Paper IV, paper Q59) = B. 18 months = 1.5 years. SI = 4000 × 12 × 1.5 ÷ 100 = ₹720.
Q10 (Grade III · 2022 · Paper IV, paper Q61) = C. Food = 120 × 45 = 5400 student-days. With 150 students it lasts 5400 ÷ 150 = 36 days.`,
      sections: [
        sec('গ্রেড III · 2024 · পেপার IV', [
          Q('bnm11-1', 1, '9টি পর্যবেক্ষণের গড় 9, প্রথম 5টির গড় 10 এবং শেষ 5টির গড় 8। পঞ্চম পর্যবেক্ষণটি কত ছিল?', ['A) 8', 'B) 7', 'C) 9', 'D) 10']),
          Q('bnm11-2', 2, '24 সেমি ব্যাসার্ধের একটি ধাতব গোলককে 8টি সমান অংশে কাটা হল এবং একটি অংশ গলিয়ে একটি গোলক তৈরি করা হল। নতুন গোলকের ব্যাসার্ধ:', ['A) 12 সেমি', 'B) 8 সেমি', 'C) 15 সেমি', 'D) 10 সেমি']),
          Q('bnm11-3', 3, 'A ও B দুটি ঘণ্টা এমনভাবে বাজানো হয় যে ঘণ্টা A প্রতি 30 মিনিট অন্তর এবং ঘণ্টা B প্রতি 25 মিনিট অন্তর বাজে। উভয়ে যদি সকাল 6টায় একসঙ্গে বাজতে শুরু করে, তবে পরবর্তী একসঙ্গে বাজার সময় হবে:', ['A) সকাল 8:00', 'B) সকাল 8:30', 'C) সকাল 9:00', 'D) সকাল 9:30']),
          Q('bnm11-4', 4, 'একটি শহরের জনসংখ্যা প্রতি বছর 10% হারে বাড়ে। বর্তমান জনসংখ্যা 10,000 হলে, 3 বছর পর জনসংখ্যা হবে:', ['A) 13,310', 'B) 15,310', 'C) 13,510', 'D) 13,000']),
          Q('bnm11-5', 5, 'যে ক্ষুদ্রতম স্বাভাবিক সংখ্যাকে 2 দিয়ে ভাগ করলে ভাগশেষ 1, 3 দিয়ে ভাগ করলে ভাগশেষ 2 এবং 4 দিয়ে ভাগ করলে ভাগশেষ 3 হয়, সেটি হল:', ['A) 23', 'B) 17', 'C) 31', 'D) 11']),
          Q('bnm11-6', 6, 'পাঁচটি সংখ্যা বিবেচনা করো: (i) 736 (ii) 269 (iii) 958 (iv) 219 (v) 793। প্রতিটি সংখ্যার অঙ্কগুলিকে অবরোহী ক্রমে সাজালে বৃহত্তম ও ক্ষুদ্রতম সংখ্যার মধ্যে পার্থক্য কত?', ['A) 222', 'B) 716', 'C) 618', 'D) 12']),
          Q('bnm11-7', 7, '50 জন শিক্ষার্থীর একটি শ্রেণি পরীক্ষায় 100 নম্বরের মধ্যে গড় নম্বর ছিল 45.5। যাচাই করে দেখা গেল 85 ভুলবশত 58 লেখা হয়েছিল। শ্রেণির সঠিক গড় কত হবে?', ['A) 54.50', 'B) 46.04', 'C) 46.40', 'D) 55.40']),
          Q('bnm11-8', 8, 'একজন ব্যক্তি বার্ষিক 6% সরল সুদে 2 বছরের জন্য ₹1,00,000 ধার করে এবং সেই টাকা বার্ষিক 6% চক্রবৃদ্ধি সুদে 2 বছরের জন্য বিনিয়োগ করে। সুদসহ ধার শোধ করার পর ব্যক্তিটির লাভ হয়:', ['A) ₹360', 'B) ₹120', 'C) ₹480', 'D) ₹240'])
        ]),
        sec('গ্রেড III · 2022 · পেপার IV', [
          Q('bnm11-9', 9, '₹4,000 টাকার বার্ষিক 12% হারে 18 মাসে অর্জিত সরল সুদ:', ['A) ₹216', 'B) ₹720', 'C) ₹360', 'D) ₹960']),
          Q('bnm11-10', 10, 'একটি ছাত্রাবাসে 120 জন শিক্ষার্থী আছে এবং 45 দিনের খাবার মজুত আছে। আরও 30 জন শিক্ষার্থী যোগ দিলে বর্তমান খাদ্য কত দিন চলবে?', ['A) 40 দিন', 'B) 38 দিন', 'C) 36 দিন', 'D) 32 দিন'])
        ])
      ]
    },
    {
      no: 12, title: 'PYQ: গ্রেড IV', kind: 'PYQ · গ্রেড IV · 2022 ও 2024',
      context: `Answer key and notes (ADRE previous year questions, Grade IV, maths). Each line shows the paper and its original question number:
Q1 (Grade IV · 2024 · Paper I, paper Q41) = D. Let the son be S, father F = 60 − S. After 15 years: 75 − S = 2(S + 15) = 2S + 30, so 3S = 45 and S = 15.
Q2 (Grade IV · 2024 · Paper I, paper Q43) = C. Total parts = 7, so one part = 49 ÷ 7 = 7. Numbers are 3 × 7 = 21 and 4 × 7 = 28.
Q3 (Grade IV · 2024 · Paper I, paper Q46) = B. 40% of 60 = 24 and 60% of 40 = 24. Sum = 48.
Q4 (Grade IV · 2024 · Paper I, paper Q50) = C. Half-yearly rate = 5% for 2 periods. Amount = 1000 × 1.05 × 1.05 = 1102.50. Interest = ₹102.50.
Q5 (Grade IV · 2024 · Paper I, paper Q51) = D. Minute hand turns 6° per minute, so 180° = 30 minutes. The hour hand turns 0.5° per minute, so 30 × 0.5 = 15°.
Q6 (Grade IV · 2024 · Paper I, paper Q52) = B. Area of a square = (diagonal)² ÷ 2 = 100 ÷ 2 = 50 cm².
Q7 (Grade IV · 2024 · Paper I, paper Q57) = B. Product of two numbers = LCM × HCF = 24 × 4 = 96. Other number = 96 ÷ 12 = 8.
Q8 (Grade IV · 2022 · Paper II, paper Q61) = D. 87.5% of the number = 119, so the number = 119 ÷ 0.875 = 136.
Q9 (Grade IV · 2022 · Paper II, paper Q62) = B. l² + b² = 625 and lb = 300. (l + b)² = 625 + 2 × 300 = 1225, so l + b = 35. Perimeter = 2 × 35 = 70 cm. (The sides are 20 cm and 15 cm.)
Q10 (Grade IV · 2022 · Paper II, paper Q73) = D. 987 ÷ 35 = 28.2 minutes = 28 minutes + 0.2 × 60 seconds = 28 minutes 12 seconds.`,
      sections: [
        sec('গ্রেড IV · 2024 · পেপার I', [
          Q('bnm12-1', 1, 'একজন পিতা ও তাঁর পুত্রের বর্তমান বয়সের সমষ্টি 60 বছর। 15 বছর পর পিতার বয়স পুত্রের বয়সের দ্বিগুণ হবে। পুত্রের বর্তমান বয়স:', ['A) 10 বছর', 'B) 25 বছর', 'C) 18 বছর', 'D) 15 বছর']),
          Q('bnm12-2', 2, 'দুটি সংখ্যার অনুপাত 3 : 4 এবং তাদের যোগফল 49। সংখ্যা দুটি হল:', ['A) 16, 33', 'B) 18, 31', 'C) 21, 28', 'D) 24, 25']),
          Q('bnm12-3', 3, '60 এর 40% এর সঙ্গে 40 এর 60% যোগ করলে ফল হবে:', ['A) 40', 'B) 48', 'C) 60', 'D) 64']),
          Q('bnm12-4', 4, '₹1000 মূলধনের উপর বার্ষিক 10% চক্রবৃদ্ধি সুদের হারে (ষান্মাসিক হিসাবে) 1 বছরে মোট সুদ হবে:', ['A) ₹105.20', 'B) ₹102.20', 'C) ₹102.50', 'D) ₹105.50']),
          Q('bnm12-5', 5, 'ঘড়ির মিনিটের কাঁটা 180° কোণ ঘুরলে, সেই সময়ে ঘণ্টার কাঁটা যে কোণ ঘোরে তা হল:', ['A) 20°', 'B) 5°', 'C) 10°', 'D) 15°']),
          Q('bnm12-6', 6, 'একটি বর্গক্ষেত্রের কর্ণ 10 সেমি। বর্গক্ষেত্রটির ক্ষেত্রফল:', ['A) 100 সেমি²', 'B) 50 সেমি²', 'C) 64 সেমি²', 'D) 48 সেমি²']),
          Q('bnm12-7', 7, 'দুটি সংখ্যার ল.সা.গু. ও গ.সা.গু. যথাক্রমে 24 ও 4। একটি সংখ্যা 12 হলে অপর সংখ্যাটি:', ['A) 20', 'B) 8', 'C) 10', 'D) 6'])
        ]),
        sec('গ্রেড IV · 2022 · পেপার II', [
          Q('bnm12-8', 8, 'একটি সংখ্যাকে 12.5% কমালে 119 হয়। সংখ্যাটি হল:', ['A) 130', 'B) 125', 'C) 148', 'D) 136']),
          Q('bnm12-9', 9, 'একটি আয়তক্ষেত্রের ক্ষেত্রফল 300 সেমি² এবং কর্ণের দৈর্ঘ্য 25 সেমি। আয়তক্ষেত্রটির পরিসীমা:', ['A) 88 সেমি', 'B) 70 সেমি', 'C) 64 সেমি', 'D) 58 সেমি']),
          Q('bnm12-10', 10, 'একজন ব্যক্তি প্রতি মিনিটে 35টি শব্দ টাইপ করে। 987টি শব্দ টাইপ করতে তার কত সময় লাগবে?', ['A) 27 মিনিট 12 সেকেন্ড', 'B) 28 মিনিট 8 সেকেন্ড', 'C) 27 মিনিট 7 সেকেন্ড', 'D) 28 মিনিট 12 সেকেন্ড'])
        ])
      ]
    }
  ]
};

const REASONING = {
  id: 'adre-bn-reasoning',
  group: 'Custom',
  exam: 'ADRE',
  medium: 'Bengali',
  base: 'reasoning',
  subject: 'ADRE Reasoning (Bengali)',
  badge: 'R',
  chapters: [
    {
      no: 1, title: 'ধারা, সংকেত ও সম্পর্ক', kind: 'ইউনিট 1 · রিজনিং',
      context: `Answer key and working (ADRE practice, reasoning):
Q1 = C. The differences are 4, 6, 8, 10, so the next difference is 12 and the next number is 30 + 12 = 42.
Q2 = B. Each letter is moved one step forward: C→D, A→B, T→U gives DBU, so D→E, O→P, G→H gives EPH.
Q3 = C. Apple, Mango and Banana are fruits; Potato is a vegetable, so Potato is the odd one out.
Q4 = A. "My mother's only son" is Ravi himself, so the man is Ravi's son.
Q5 = D. The 5 km north and the 5 km south cancel out, so the man is only 3 km from the start, towards the east.
Q6 = B. A(1), C(3), F(6), J(10): the gaps are +2, +3, +4, so the next gap is +5 and the letter is 15th, which is O.`,
      sections: [
        sec('অনুশীলনী 1', [
          Q('bnr1-1', 1, 'ধারাটির পরবর্তী সংখ্যা নির্ণয় করো: 2, 6, 12, 20, 30, ?', ['A) 36', 'B) 40', 'C) 42', 'D) 44']),
          Q('bnr1-2', 2, 'কোনো সংকেতে CAT কে DBU লেখা হলে, একই সংকেতে DOG কীভাবে লেখা হবে?', ['A) EOH', 'B) EPH', 'C) DPH', 'D) EPG']),
          Q('bnr1-3', 3, 'বেমানান শব্দটি নির্ণয় করো: আপেল, আম, আলু, কলা', ['A) আপেল', 'B) আম', 'C) আলু', 'D) কলা']),
          Q('bnr1-4', 4, 'একজন মানুষের দিকে ইঙ্গিত করে রবি বলল, "সে আমার মায়ের একমাত্র ছেলের ছেলে।" লোকটি রবির কী হয়?', ['A) ছেলে', 'B) ভাই', 'C) ভাইপো', 'D) বাবা']),
          Q('bnr1-5', 5, 'একজন লোক 5 কিমি উত্তরে, তারপর 3 কিমি পূর্বে, তারপর 5 কিমি দক্ষিণে হাঁটল। সে শুরুর স্থান থেকে কত দূরে এবং কোন দিকে আছে?', ['A) 5 কিমি উত্তর', 'B) 13 কিমি পূর্ব', 'C) 3 কিমি পশ্চিম', 'D) 3 কিমি পূর্ব']),
          Q('bnr1-6', 6, 'ধারাটির পরবর্তী অক্ষর নির্ণয় করো: A, C, F, J, ?', ['A) N', 'B) O', 'C) P', 'D) M'])
        ])
      ]
    },
    {
      no: 2, title: 'ন্যায়ানুমান ও যৌক্তিক সিদ্ধান্ত', kind: 'ইউনিট 2', locked: true
    },
    {
      no: 3, title: 'আসন বিন্যাস', kind: 'ইউনিট 3', locked: true
    },
    {
      no: 11, title: 'PYQ: গ্রেড III', kind: 'PYQ · গ্রেড III · 2022 ও 2024',
      context: `Answer key and notes (ADRE previous year questions, Grade III, reasoning). Each line shows the paper and its original question number:
Q1 (Grade III · 2024 · Paper IV, paper Q16) = A. Just after sunrise the sun is in the east, so shadows fall towards the west. The shadow is on Rajiv's right, so Rajiv faces north. Samir is facing Rajiv, so Samir faces south.
Q2 (Grade III · 2024 · Paper IV, paper Q43) = B. The differences should be 3, 5, 7, 9, 11, 13. So the terms are 5, 8, 13, 20, 29, 40, 53. The term 31 should be 29.
Q3 (Grade III · 2024 · Paper IV, paper Q52) = A. Neptune % Saturn: Neptune is east of Saturn. Saturn + Uranus: Saturn is north of Uranus. So Uranus is south of Saturn, and Saturn is west of Neptune, so Uranus is to the south-west of Neptune.
Q4 (Grade III · 2024 · Paper IV, paper Q76) = B. Letters alternately move +1 and −1: S+1=T, A−1=Z, T+1=U, U−1=T, R+1=S, N−1=M. For URANUS: U+1=V, R−1=Q, A+1=B, N−1=M, U+1=V, S−1=R, giving VQBMVR.
Q5 (Grade III · 2024 · Paper IV, paper Q79) = C. Ladies: grandmother 1 + daughter-in-law 1 + wives of the four sons 4 + daughters (4 sons × 2) 8 = 14.
Q6 (Grade III · 2022 · Paper IV, paper Q51) = B. B's wife is the mother of A and Q, and she is P's daughter. R is P's only son, so R is the brother of Q's mother. R is Q's (maternal) uncle.
Q7 (Grade III · 2022 · Paper IV, paper Q55) = B. The differences are 4, 8, 12, 16, 20. So the missing term is 31 + 16 = 47, and then 47 + 20 = 67.
Q8 (Grade III · 2022 · Paper IV, paper Q56) = D. Chairman: 12:20. MD arrived 20 min later = 12:40. MD was 30 min late, so the fixed time = 12:40 − 30 min = 12:10.`,
      sections: [
        sec('গ্রেড III · 2024 · পেপার IV', [
          Q('bnr11-1', 1, 'গতকাল সূর্যোদয়ের ঠিক পরে রাজীব সমীরের সঙ্গে দেখা করে কথা বলছিল, তখন রাজীব লক্ষ্য করল সমীরের ছায়া রাজীবের ডান দিকে পড়েছে। সমীর কোন দিকে মুখ করে ছিল?', ['A) দক্ষিণ', 'B) পূর্ব', 'C) পশ্চিম', 'D) উত্তর']),
          Q('bnr11-2', 2, 'ধারাটিতে ভুল পদটি চিহ্নিত করো: 5, 8, 13, 20, 31, 40, 53', ['A) 13', 'B) 31', 'C) 20', 'D) 40']),
          Q('bnr11-3', 3, 'A + B মানে A, B এর উত্তরে; A % B মানে A, B এর পূর্বে; A − B মানে A, B এর পশ্চিমে। (Neptune % Saturn + Uranus − Jupiter) এ Neptune এর সাপেক্ষে Uranus কোন দিকে আছে?', ['A) দক্ষিণ-পশ্চিম', 'B) উত্তর-পূর্ব', 'C) উত্তর-পশ্চিম', 'D) দক্ষিণ-পূর্ব']),
          Q('bnr11-4', 4, 'SATURN কে যদি TZUTSM হিসেবে সংকেতিত করা হয়, তবে একই নিয়মে URANUS কীভাবে সংকেতিত হবে?', ['A) TSZOTT', 'B) VQBMVR', 'C) VQBOUS', 'D) VSBOVT']),
          Q('bnr11-5', 5, 'একটি পিকনিকে ঠাকুমা রান্না করছিলেন, সেখানে তাঁর ছেলে ও পুত্রবধূ, তাঁদের চার ছেলে ও তাদের স্ত্রীরা এবং প্রত্যেক ছেলের এক ছেলে ও দুই মেয়ে উপস্থিত ছিল। পিকনিকে মোট কতজন মহিলা ছিলেন?', ['A) 8', 'B) 12', 'C) 14', 'D) 10'])
        ]),
        sec('গ্রেড III · 2022 · পেপার IV', [
          Q('bnr11-6', 6, 'Q হল A এর একমাত্র বোন, যে B এর একমাত্র ছেলে। B এর স্ত্রী P এর মেয়ে, যার একটিই ছেলে R। R, Q এর কী হয়?', ['A) শ্বশুর', 'B) মামা', 'C) ছেলে', 'D) বাবা']),
          Q('bnr11-7', 7, '7, 11, 19, 31, ?, 67 ধারাটিতে বাদ পড়া পদটি হল:', ['A) 43', 'B) 47', 'C) 51', 'D) 45']),
          Q('bnr11-8', 8, 'সাক্ষাৎকার পরিচালনার জন্য সভাপতি 12:30 ঘণ্টার 10 মিনিট আগে সভাকক্ষে প্রবেশ করলেন। সভাপতি ম্যানেজিং ডিরেক্টরের চেয়ে 20 মিনিট আগে ছিলেন। ম্যানেজিং ডিরেক্টর সাক্ষাৎকারের নির্ধারিত সময়ের 30 মিনিট পরে এসেছিলেন। সাক্ষাৎকারের নির্ধারিত সময় ছিল:', ['A) 12:50 ঘণ্টা', 'B) 12:40 ঘণ্টা', 'C) 12:00 ঘণ্টা', 'D) 12:10 ঘণ্টা'])
        ])
      ]
    },
    {
      no: 12, title: 'PYQ: গ্রেড IV', kind: 'PYQ · গ্রেড IV · 2022 ও 2024',
      context: `Answer key and notes (ADRE previous year questions, Grade IV, reasoning). Each line shows the paper and its original question number:
Q1 (Grade IV · 2024 · Paper I, paper Q99) = D. West 4 km, then left (south) 6 km, then left (east) 12 km. Net displacement: 12 − 4 = 8 km east and 6 km south. Distance = √(8² + 6²) = 10 km.
Q2 (Grade IV · 2024 · Paper I, paper Q102) = B. Bottom face = 7 − top. Bottoms: 4, 4, 5, 1. Total = 14.
Q3 (Grade IV · 2024 · Paper I, paper Q104) = D. Coming from the east he is travelling west. Left (south) is the railway station, straight ahead (west) is the museum. So the university is on the right, which is north.
Q4 (Grade IV · 2024 · Paper I, paper Q129) = D. Say he walks north 9 m, then east 4 m, then south 9 m (back level with Black, 4 m east of it). A left turn now faces east, so he walks 2 m more east. He is 4 + 2 = 6 m from Black.
Q5 (Grade IV · 2024 · Paper I, paper Q135) = C. The code is the sum of letter positions. WATER = 23+1+20+5+18 = 67 and DRINK = 4+18+9+14+11 = 56. RIVER = 18+9+22+5+18 = 72.
Q6 (Grade IV · 2022 · Paper II, paper Q101) = A. Each position moves one step forward: 1st letters A, B, C, D, E; 2nd letters C, D, E, F, G; 3rd letters R, S, T, U, V; 4th letters A, B, C, D, E. So the next term is EGVE.
Q7 (Grade IV · 2022 · Paper II, paper Q121) = B. The digits are 6, 3, 4, 7, 3, 4, 2, 7, 2, 5, 6. Even digits: 6 + 4 + 4 + 2 + 2 + 6 = 24.
Q8 (Grade IV · 2022 · Paper II, paper Q122) = A. There are two alternating series. 80, 70, 60, 50 goes down by 10, and 10, 15, 20 goes up by 5. So the next two numbers are 20 and 50.`,
      sections: [
        sec('গ্রেড IV · 2024 · পেপার I', [
          Q('bnr12-1', 1, 'সোনিয়া তার বাড়ি থেকে পশ্চিম দিকে চার কিমি গাড়ি চালিয়ে যায়, সেখানে সে একটি সেতু পার হয়। সে বাঁ দিকে মোড় নিয়ে ছয় কিমি গাড়ি চালিয়ে শহরের কেন্দ্রে পৌঁছায়। এখানে আবার বাঁ দিকে মোড় নিয়ে আরও বারো কিমি গাড়ি চালিয়ে অফিসে পৌঁছায়। যদি সে সাইকেলে শর্টকাট নেওয়ার সিদ্ধান্ত নেয়, তবে তার বাড়ি ও অফিসের মধ্যে সংক্ষিপ্ততম সম্ভাব্য দূরত্ব কত হবে?', ['A) 18 কিমি', 'B) 12 কিমি', 'C) 9 কিমি', 'D) 10 কিমি']),
          Q('bnr12-2', 2, 'একটি ছয়-তলবিশিষ্ট সুষম ছক্কার বিপরীত তলগুলির বিন্দুর মোট সংখ্যা সর্বদা 7। এরকম চারটি ছক্কা ছোঁড়া হল এবং উপরের তলে 3, 3, 2, 6 দেখা গেল। মাটি স্পর্শকারী তলগুলির বিন্দুর মোট সংখ্যা কত হবে?', ['A) 15', 'B) 14', 'C) 21', 'D) 17']),
          Q('bnr12-3', 3, 'মাইকেলকে পরীক্ষার জন্য বিশ্ববিদ্যালয়ে যেতে হবে। সে পূর্ব দিক থেকে রওনা হয়ে একটি মোড়ে এল। বাঁ দিকের রাস্তা রেলস্টেশনে শেষ হয়েছে, সোজা সামনে জাদুঘর। বিশ্ববিদ্যালয়টি কোন দিকে?', ['A) দক্ষিণ', 'B) পূর্ব', 'C) পশ্চিম', 'D) উত্তর']),
          Q('bnr12-4', 4, 'লোহিত Black থেকে Pink এ হাঁটে, যাদের মধ্যে দূরত্ব 9 মিটার। Pink এ সে ডান দিকে মোড় নিয়ে 4 মিটার হেঁটে Blue এ যায়। আবার ডান দিকে মোড় নিয়ে 9 মিটার হেঁটে Red এ যায়। Red এ সে বাঁ দিকে মোড় নিয়ে 2 মিটার হাঁটে। লোহিত এখন Black থেকে কত দূরে?', ['A) 4 মিটার', 'B) 13 মিটার', 'C) 22 মিটার', 'D) 6 মিটার']),
          Q('bnr12-5', 5, 'যদি WATER এর সংকেত 67 এবং DRINK এর সংকেত 56 হয়, তবে RIVER এর সংকেত কত?', ['A) 48', 'B) 98', 'C) 72', 'D) 35'])
        ]),
        sec('গ্রেড IV · 2022 · পেপার II', [
          Q('bnr12-6', 6, 'ধারাটি চালিয়ে যেতে পরবর্তী পদ কী হবে: ACRA, BDSB, CETC, DFUD, ?', ['A) EGVE', 'B) EVGE', 'C) EFGE', 'D) EGFE']),
          Q('bnr12-7', 7, 'A6N3M4N7H3N4N2K7A2D5F6 ধারাটিতে সবকটি জোড় অঙ্কের যোগফল:', ['A) 22', 'B) 24', 'C) 26', 'D) 20']),
          Q('bnr12-8', 8, '80, 10, 70, 15, 60, ... ধারাটির পরবর্তী দুটি সংখ্যা হল:', ['A) 20, 50', 'B) 25, 45', 'C) 30, 90', 'D) 50, 20'])
        ])
      ]
    }
  ]
};

const ENGLISH = {
  id: 'adre-bn-english',
  group: 'Custom',
  exam: 'ADRE',
  medium: 'Bengali',
  base: 'english',
  subject: 'ADRE English Language (Bengali)',
  badge: 'E',
  chapters: [
    {
      no: 1, title: 'Grammar and Vocabulary Basics', kind: 'Unit 1 · English',
      context: `Answer key and notes (ADRE practice, English):
Q1 = B. The subject "She" is singular and the sentence is in the simple present, so the verb takes -s: "goes".
Q2 = A. "Rapid" means very fast, so the synonym is "quick".
Q3 = D. "Ancient" means very old; its opposite is "modern".
Q4 = C. A person who writes poems is a "poet".
Q5 = B. The correct phrase is "good at" a subject: "He is good at mathematics."
Q6 = B. The correct spelling is "receive" (i before e except after c).`,
      sections: [
        sec('Practice set 1', [
          Q('bne1-1', 1, 'Choose the correct word: She ___ to school every day.', ['A) go', 'B) goes', 'C) going', 'D) gone']),
          Q('bne1-2', 2, 'Choose the word that is closest in meaning to "Rapid".', ['A) Quick', 'B) Slow', 'C) Weak', 'D) Late']),
          Q('bne1-3', 3, 'Choose the word that is opposite in meaning to "Ancient".', ['A) Old', 'B) Historic', 'C) Antique', 'D) Modern']),
          Q('bne1-4', 4, 'Choose one word for: "a person who writes poems".', ['A) Author', 'B) Novelist', 'C) Poet', 'D) Editor']),
          Q('bne1-5', 5, 'Fill in the blank with the correct preposition: He is good ___ mathematics.', ['A) in', 'B) at', 'C) on', 'D) with']),
          Q('bne1-6', 6, 'Choose the correctly spelt word.', ['A) Recieve', 'B) Receive', 'C) Receeve', 'D) Riceive'])
        ])
      ]
    },
    {
      no: 2, title: 'Reading Comprehension', kind: 'Unit 2', locked: true
    },
    {
      no: 3, title: 'Error Spotting and Sentence Correction', kind: 'Unit 3', locked: true
    },
    {
      no: 11, title: 'PYQ: Grade III', kind: 'PYQ · Grade III · 2022 and 2024',
      context: `Answer key and notes (ADRE previous year questions, Grade III, english). Each line shows the paper and its original question number:
Q1 (Grade III · 2024 · Paper IV, paper Q54) = A. A person who travels on foot is a pedestrian. (Pediatrician = child doctor.)
Q2 (Grade III · 2024 · Paper IV, paper Q64) = D. A proper noun names a particular place or person and starts with a capital letter. "Pacific Ocean" names one particular ocean.
Q3 (Grade III · 2024 · Paper IV, paper Q77) = D. A group of ships is a fleet. (A pack of wolves, a herd of cattle, a swarm of bees.)
Q4 (Grade III · 2024 · Paper IV, paper Q100) = C. Affluent means having a lot of money, which is the same as wealthy.
Q5 (Grade III · 2024 · Paper IV, paper Q132) = C. Present perfect = have/has + past participle. Past participle of "be" is "been". So: "Where have you been?" "I've been to the dentist."
Q6 (Grade III · 2024 · Paper IV, paper Q137) = B. The context (he believed even outlandish excuses) shows that "gullible" means easily fooled, which is naive.
Q7 (Grade III · 2022 · Paper IV, paper Q97) = D. Obligatory (compulsory) is opposite to voluntary (by choice). The other pairs are synonyms.
Q8 (Grade III · 2022 · Paper IV, paper Q98) = C. Use the past tense "did" (not "done"), the adverb "too" (excessively) and the adverb "quickly" to modify the verb: "She did it too quickly".
Q9 (Grade III · 2022 · Paper IV, paper Q99) = B. "To give up the ghost" is an idiom meaning to die (or, for a machine, to stop working).`,
      sections: [
        sec('Grade III · 2024 · Paper IV', [
          Q('bne11-1', 1, 'Which single word can replace the phrase "people who are walking" in: "The zebra stripes on roads are for crossing by people who are walking."?', ['A) Pedestrian', 'B) Pediatrician', 'C) Pollination', 'D) Postulation']),
          Q('bne11-2', 2, 'Identify the proper noun in the following list.', ['A) High mountain', 'B) Black car', 'C) Deep sea', 'D) Pacific Ocean']),
          Q('bne11-3', 3, 'Which of the following is a collective noun for ships?', ['A) pack', 'B) herd', 'C) swarm', 'D) fleet']),
          Q('bne11-4', 4, 'Mark the correct word as a synonym of "affluent".', ['A) Meeting', 'B) Discussion', 'C) Wealthy', 'D) Poverty']),
          Q('bne11-5', 5, 'Put the verb in brackets into the present perfect tense, and fill the space by repeating the auxiliary: Where you (be)? — I (be) to the dentist.', ['A) have you had, I have been', 'B) have you gone, I have been', 'C) have you been, I\'ve been', 'D) went, I went']),
          Q('bne11-6', 6, 'Choose the best meaning of the word "gullible" in the sentence: "Mr. Powers was so gullible that he believed even the most outlandish excuses of his insincere employees."', ['A) intelligent', 'B) naive', 'C) dishonest', 'D) critical'])
        ]),
        sec('Grade III · 2022 · Paper IV', [
          Q('bne11-7', 7, 'Choose the correct pair of words which are ANTONYMS of each other.', ['A) Lazy – Indolent', 'B) Glide – Drift', 'C) Entire – Total', 'D) Obligatory – Voluntary']),
          Q('bne11-8', 8, 'Choose the option which will best replace the underlined words to make it correct: "She done it to quick so it came out looking rough."', ['A) done it too quickly', 'B) did it too quick', 'C) did it too quickly', 'D) did it to quickly']),
          Q('bne11-9', 9, 'Choose the option which best explains the meaning of the idiom "To give up the ghost".', ['A) To exorcise a ghost', 'B) To die', 'C) To be possessed by the devil', 'D) To worship the devil'])
        ])
      ]
    },
    {
      no: 12, title: 'PYQ: Grade IV', kind: 'PYQ · Grade IV · 2022 and 2024',
      context: `Answer key and notes (ADRE previous year questions, Grade IV, english). Each line shows the paper and its original question number:
Q1 (Grade IV · 2024 · Paper I, paper Q1) = C. The opposite of arrival (coming) is departure (leaving).
Q2 (Grade IV · 2024 · Paper I, paper Q2) = C. The sentence asks a question, so it ends with a question mark (?).
Q3 (Grade IV · 2024 · Paper I, paper Q4) = C. "Hang up one's boots" is an idiom (from sport) meaning to retire.
Q4 (Grade IV · 2024 · Paper I, paper Q7) = D. "Insist on" + -ing is the correct phrasal pattern. Requested, promised and suggested are not followed by "on".
Q5 (Grade IV · 2024 · Paper I, paper Q9) = A. A person who is protected against a disease (resistant to infection) is immune.
Q6 (Grade IV · 2022 · Paper II, paper Q86) = A. Ordinal numbers such as "first" take the definite article "the".
Q7 (Grade IV · 2022 · Paper II, paper Q89) = A. We take precaution against something harmful (precaution against cold).
Q8 (Grade IV · 2022 · Paper II, paper Q99) = A. A group of dogs (or wolves) is a pack. (A swarm of bees, a herd of cattle, a flock of sheep.)`,
      sections: [
        sec('Grade IV · 2024 · Paper I', [
          Q('bne12-1', 1, 'Which word is the antonym of "Arrival"?', ['A) Conquer', 'B) Enemy', 'C) Departure', 'D) Welcome']),
          Q('bne12-2', 2, 'Choose the correct punctuation mark for the sentence: "Have you seen my school bag"', ['A) . (full stop)', 'B) ; (semicolon)', 'C) ? (question mark)', 'D) ! (exclamation mark)']),
          Q('bne12-3', 3, 'What does "hang up the boots" mean?', ['A) Place the boots for cleaning', 'B) Kill someone by hanging', 'C) Retire from active life', 'D) Peace after a war']),
          Q('bne12-4', 4, 'Fill in the blank: Yasmin ______ on paying the bill for her whole group.', ['A) requested', 'B) promised', 'C) suggested', 'D) insisted']),
          Q('bne12-5', 5, 'Which single word would mean the same as the phrase "resistant to infection" in: "The vaccine made the person resistant to infection from Covid-19 Virus."?', ['A) Immune', 'B) Healthy', 'C) Doctor', 'D) Medicine'])
        ]),
        sec('Grade IV · 2022 · Paper II', [
          Q('bne12-6', 6, 'Fill in the blank with the correct article: Edmund Hillary and Tenzing Norgay were ______ first to conquer Mt. Everest.', ['A) the', 'B) an', 'C) a', 'D) it']),
          Q('bne12-7', 7, 'Fill in the blank: Take precaution ______ cold.', ['A) against', 'B) for', 'C) with', 'D) within']),
          Q('bne12-8', 8, 'A group of dogs is called a:', ['A) Pack', 'B) Swarm', 'C) Herd', 'D) Flock'])
        ])
      ]
    }
  ]
};

return [GK, MATHS, REASONING, ENGLISH];
})();

module.exports = [GK, MATHS, REASONING, ENGLISH, ...ADRE_AS, ...ADRE_BN];
