// Class 9 SEBA Arabic ("Arabi Adhyayan", Part 1, Assamese-medium textbook, 77 pages, 12 lessons).
// All 12 lessons have notes and exercise questions (no locked placeholders remain).
// Question ids start with a9c<lesson>- so they never clash with other courses. `context` is hidden from students and only sent to the AI.
const L = [['الدرس الأول', 'حروف الهجاء'], ['الدرس الثاني', 'الحركات (١) الأول'], ['الدرس الثالث', 'الحركات (٢) الثاني'], ['الدرس الرابع', 'الحركات (٣) الثالث'], ['الدرس الخامس', 'الألفاظ مع الصور'], ['الدرس السادس', 'تحية و تحادث'], ['الدرس السابع', 'نشيد قطتي'], ['الدرس الثامن', 'بيتي'], ['الدرس التاسع', 'مبينة والعصفور'], ['الدرس العاشر', 'أمينة وأمها'], ['الدرس الحادي عشر', 'يوم العيد'], ['الدرس الثاني عشر', 'دكان الفواكه']];

const Q = c => (no, label, text, context) => ({ id: 'a9c' + c + '-' + no, no, label, text, ...(context ? { context } : {}) });
const q = Q(1);

const NOTES1 = `Lesson 1: حروف الهجاء (the Arabic alphabet), textbook pages 1-4. Notes in our own words. Answer in simple Assamese; when the student must write Arabic letters or words, accept the Arabic and add the Assamese meaning or name.

THE ALPHABET (الحروف الهجائية): Arabic has 28 letters, written from right to left, in this order: ا (alif, with hamza ء) ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي. The textbook chart lays them out in rows of five (the sixth row has three letters ي و ه).
Alif and hamza: ا (alif) is a letter that stays without a short-vowel sign (harakat); when a short-vowel sign is on it, it is called hamza (ء, written أ إ). Hamza (ء) is also a letter by itself; it is written on alif, on waw (ؤ), on ya (ئ) or alone, and it has different forms (the textbook gives a table). Some books list lam-alif (لا) in the alphabet; it is only the joined form of ل and ا.
LETTER NAMES: hamza، ba، ta، tha، jim، ha، kha، dal، dhal، ra، zay، sin، shin، sad، dad، ta (ط)، za (ظ)، ayn، ghayn، fa، qaf، kaf، lam، mim، nun، ha (ه)، waw، ya.
FORMS OF LETTERS (أشكال الحروف): most letters have four shapes: alone (منفصل), at the start of a word (أول الكلمة), in the middle (في الوسط) and at the end (في الآخر). Example: ب = بـ (start) ـبـ (middle) ـب (end) ب (alone). Six letters join only to the letter before them and never to the one after: ا د ذ ر ز و. So these letters have only two shapes (alone and joined at the end), and the next letter after them starts a new shape. Letters like ء also have special forms.
JOINING: letters are joined to make words: ب + ك = بك; م + ن = من; م + س = مس; ك + و = كو. Words such as أختي (my sister), قلم (pen), كتابي (my book), يسمع (he hears), شجرة (tree) are made by joining letters in the correct order and shape.

EXERCISES (تدريبات): Ex 1 اقرأ (read) the letters shown in a grid. Ex 2 arrange the letters in alphabet order (letters given: ل ء ج ك ث و س ص م ظ). Ex 3 fill the blanks with the missing letters. Ex 4 learn the table of letter shapes. Ex 5 (ألف) join two letters into one word; (ب) break joined words into letters. Ex 6 join the loose letters to make words as in the example.

ANSWER KEYS: Ex 2 correct order: ء ث ج س ص ظ ك ل م و. Ex 3 line 1: ا ب [ت] ث [ج] ح خ [د] ذ [ر] [ز] س [ش]; line 2: ص [ض] ط [ظ] ع [غ] ف ق [ك] ل [م] ن ه [و] ي. Ex 5 (ألف): ت+ك = تك، ج+ب = جب، ث+ن = ثن، ح+ج = حج، خ+ف = خف، د+ق = دق، ق+د = قد، ك+ض = كض، ط+ش = طش. Ex 5 (ب): حم = ح+م، هب = ه+ب، سن = س+ن، فك = ف+ك، به = ب+ه، صف = ص+ف، سو = س+و، غم = غ+م، لفظ = ل+ف+ظ. Ex 6: ك ت ا ب ي = كتابي; ي س م ع = يسمع; ش ج ر ة = شجرة.
VERIFY with a teacher: the gaps in Ex 3 and the letters in Ex 5 were read from a scan; the printed example words under the boxes in Ex 6 are used as the keys.`;

const lesson1 = {
  no: 1,
  title: L[0][1],
  kind: 'পাঠ 1 · ' + L[0][0],
  context: NOTES1,
  sections: [
    { title: 'Exercises 1-3: Read, arrange, fill the missing letters (pages 2-3)', questions: [
      q(1, '1', 'Read the letters in the grid aloud (اقرأ). How many letters are there in the Arabic alphabet and in which direction is Arabic written?', 'Answer: the Arabic alphabet has 28 letters and it is written from right to left. The student should read the letters one by one by name (for example ب = ba, ت = ta).'),
      q(2, '2', 'Arrange the letters in the order of the Arabic alphabet (رتّب بترتيب حروف الهجاء): ل . ء . ج . ك . ث . و . س . ص . م . ظ', 'Answer: ء ث ج س ص ظ ك ل م و.'),
      q(3, '3 (1)', 'Fill the blanks with the missing letters (إملاء الفراغات بالحروف المفقودة), first line: ا ب .... ث .... ح خ .... ذ .... .... س ....', 'Answer: ا ب ت ث ج ح خ د ذ ر ز س ش. Missing: ت، ج، د، ر، ز، ش.'),
      q(4, '3 (2)', 'Fill the blanks with the missing letters, second line: ص .... ط .... ع .... ف ق .... ل .... ن ه .... ي', 'Answer: ص ض ط ظ ع غ ف ق ك ل م ن ه و ي. Missing: ض، ظ، غ، ك، م، و.'),
      q(5, '3 (3)', 'Write the whole Arabic alphabet in order, from أ to ي (28 letters).', 'Answer: ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي.')
    ] },
    { title: 'Exercise 4: Forms of the letters (page 3)', questions: [
      q(6, '4 (1)', 'Learn the shapes of the letters (أشكال الحروف). What are the four places in which a letter can be written?', 'Answer: a letter can be alone (منفصل), at the start of a word (أول الكلمة), in the middle (في الوسط) and at the end (في الآخر); most letters change their shape in these places.'),
      q(7, '4 (2)', 'Write the shape of ب at the start, in the middle and at the end of a word.', 'Answer: at the start بـ، in the middle ـبـ، at the end ـب (alone: ب). Example words: بيت (start), كتب (end), عبد (middle).'),
      q(8, '4 (3)', 'Name the six letters that join only to the letter before them and not to the letter after.', 'Answer: ا، د، ذ، ر، ز، و. They do not join to the next letter, so the next letter starts a new shape.')
    ] },
    { title: 'Exercise 5: Join two letters (page 4)', questions: [
      q(9, '5 (أ) 1', 'Join the letters as in the example (مثال: ب + ك = بك): ت + ك', 'Answer: تك.'),
      q(10, '5 (أ) 2', 'Join: ج + ب', 'Answer: جب.'),
      q(11, '5 (أ) 3', 'Join: ث + ن', 'Answer: ثن.'),
      q(12, '5 (أ) 4', 'Join: ح + ج', 'Answer: حج.'),
      q(13, '5 (أ) 5', 'Join: خ + ف', 'Answer: خف.'),
      q(14, '5 (أ) 6', 'Join: د + ق', 'Answer: دق. (د does not join forward, so the shapes stay separate but close together.)'),
      q(15, '5 (أ) 7', 'Join: ق + د', 'Answer: قد.'),
      q(16, '5 (أ) 8', 'Join: ك + ض', 'Answer: كض.'),
      q(17, '5 (أ) 9', 'Join: ط + ش', 'Answer: طش.'),
      q(18, '5 (ب)', 'Split each word into its letters, as in the example (مثال: مس = م + س): حم، هب، سن، فك، به، صف، سو، غم، لفظ', 'Answer: حم = ح + م، هب = ه + ب، سن = س + ن، فك = ف + ك، به = ب + ه، صف = ص + ف، سو = س + و، غم = غ + م، لفظ = ل + ف + ظ.')
    ] },
    { title: 'Exercise 6: Make words from letters (page 4)', questions: [
      q(19, '6 (1)', 'Join the suitable letters to make a word, as in the example (صِلْ كلّ كلمة بالحروف المناسبة كما في المثال): ف ك خ ت ش ا د ب ل ي', 'Answer: كتابي (my book), made from ك ت ا ب ي.'),
      q(20, '6 (2)', 'Make a word from: ن ي ق س ت م ء ع و', 'Answer: يسمع (he hears), made from ي س م ع.'),
      q(21, '6 (3)', 'Make a word from: ب ت ش ل ج ي ر ذ و ة ق', 'Answer: شجرة (tree), made from ش ج ر ة.'),
      q(22, '6 (4)', 'The textbook examples are أختي (from أ خ ت ي) and قلم (from ق ل م). Write what each word means.', 'Answer: أختي = my sister; قلم = pen.')
    ] }
  ]
};

const NOTES2 = `Lesson 2: الحركات (١) الأول (the short-vowel signs, part 1), textbook pages 5-9. Notes in our own words. Answer in simple Assamese; when Arabic words are asked, accept the Arabic and add the Assamese meaning or the names of the signs.

THE THREE HARAKAT (الحركات, short-vowel signs): Arabic has three basic short-vowel signs. (1) الفتحة fatha: a small slanted stroke ABOVE the letter (ـَ), the short sound "a" (ب = ba). (2) الضمّة damma: a small waw-like curl ABOVE the letter (ـُ), the short sound "u" (ب = bu). (3) الكسرة kasra: a small slanted stroke BELOW the letter (ـِ), the short sound "i" (ب = bi). Other names (textbook note): damma is also called الرفع (raf), fatha الفتح/النصب (nasb), kasra الجرّ (jarr). In Persian and Urdu fatha is called zabar (জবৰ), damma pesh (পেশ) and kasra zer (জেৰ). Every letter can take each of the three signs; the textbook chart shows all 28 letters with fatha, then with kasra, then with damma (أَ بَ تَ ثَ ... / إِ بِ تِ ثِ ... / أُ بُ تُ ثُ ...).

WORDS USED IN THE EXERCISES (meanings from general knowledge, for the student's help): دَرَسَ he studied; وَجَدَ he found; أَخَذَ he took; حَمِدَ he praised; بَلَدُ country or town; شَرِبَ he drank; رُسُلُ messengers; نُكِسَ was turned upside down; قَلَمُ pen; حَرُمَ it was forbidden; نُصِرَ he was helped; كَتَبَ he wrote; جَلَسَ he sat; كَرُمَ he was generous; لَبِسَ he wore; فُتِحَ it was opened; لَعِبَ he played; كَبِرَ he grew big; قَرُبَ he came near; يَرِثُ he inherits.

EXERCISES (تدريبات): Ex 1 read (اقرأ): (أ) single letters with signs; (ب) short sound-groups; (ج) twelve words. Ex 2 join the letters and signs into a word (أ) and split a word into its lettered parts (ب). Ex 3 write the word and put the signs named in brackets. Ex 4 write the names of the signs in each word. Ex 5 complete the words with the letters in the brackets. Ex 6 read the table again and again (each letter with fatha, kasra, damma).

ANSWER KEYS: Ex 1(أ) first line signs: كَ نَ جَ غَ = fatha; ضِ قِ وِ لِ = kasra; دُ = damma. Second line: مُ زُ عُ = damma; بَ = fatha; شِ = kasra; ظُ = damma; صِ = kasra; هُ = damma; ثَ = fatha. Ex 2(أ): جَلَسَ، كَرُمَ، شَرِبَ، نَجِدُ، جُمِعَ، لَبِسَ. Ex 2(ب): فُقِدَ = فُ + قِ + دَ; شَجُرَ = شَ + جُ + رَ; بَعُدَ = بَ + عُ + دَ; سَخِرَ = سَ + خِ + رَ; أَخَذَ = أَ + خَ + ذَ; كَمَثَلِ = كَ + مَ + ثَ + لِ. Ex 3: حُبِسَ، كَرُمَ، شَجَرُ، نَعِمَ، عِصَمَ (printed with kasra, fatha, kasra: عِصَمِ), رُسُلُ. Ex 4: بَلَدُ = fatha, fatha, damma; قَرُبَ = fatha, damma, fatha; لَعِبَ = fatha, kasra, fatha; كَبِرَ = fatha, kasra, fatha; يَرِثُ = fatha, kasra, damma; رُسُلِكَ = damma, damma, kasra, fatha. Ex 5: كتب، نكس، وجد، حمد، لبس، شرب، لعب، حرم. Example in the book: فُتِحَ = damma, kasra, fatha.
VERIFY with a teacher: the sign order printed in Ex 3 and Ex 4 and the letters of Ex 5 were read from a scan; the last word of Ex 4 and Ex 3 item 5 are the least clear.`;

const q2 = Q(2);
const lesson2 = {
  no: 2,
  title: L[1][1],
  kind: 'পাঠ 2 · ' + L[1][0],
  context: NOTES2,
  sections: [
    { title: 'The three short-vowel signs (page 6)', questions: [
      q2(1, '1', 'Name the three basic short-vowel signs (الحركات) of Arabic and say where each is written on the letter.', 'Answer: الفتحة (fatha, a small slanted stroke above the letter, sound a), الضمّة (damma, a small waw-like curl above the letter, sound u), الكسرة (kasra, a small stroke below the letter, sound i).'),
      q2(2, '2', 'By what other names are the three harakat also known in Arabic grammar (الرفع، النصب، الجرّ)? Match each name with its sign.', 'Answer: damma = الرفع (raf), fatha = النصب (nasb), kasra = الجرّ (jarr). The textbook note gives these names after the three signs; accept damma-raf, fatha-nasb, kasra-jarr.'),
      q2(3, '3', 'What are the three signs called in Persian and Urdu?', 'Answer: fatha = zabar (জবৰ), damma = pesh (পেশ), kasra = zer (জেৰ).'),
      q2(4, '4', 'Write the letter ب with the three signs and say how each is read.', 'Answer: بَ (ba), بِ (bi), بُ (bu).')
    ] },
    { title: 'Exercise 1: Read (page 6)', questions: [
      q2(5, '1 (أ)', 'Read and name the sign on each letter: كَ نَ جَ غَ ضِ قِ وِ لِ دُ', 'Answer: كَ نَ جَ غَ = fatha; ضِ قِ وِ لِ = kasra; دُ = damma. Read: ka na ja gha di qi wi li du.'),
      q2(6, '1 (أ) 2', 'Read and name the sign on each letter: مُ زُ عُ بَ شِ ظُ صِ هُ ثَ', 'Answer: مُ زُ عُ = damma; بَ = fatha; شِ = kasra; ظُ = damma; صِ = kasra; هُ = damma; ثَ = fatha.'),
      q2(7, '1 (ج)', 'Read the words and give the meaning of any five: دَرَسَ، وَجَدَ، أَخَذَ، حَمِدَ، بَلَدُ، شَرِبَ، رُسُلُ، نُكِسَ، قَلَمُ، حَرُمَ، نُصِرَ', 'Answer (meanings): دَرَسَ he studied; وَجَدَ he found; أَخَذَ he took; حَمِدَ he praised; بَلَدُ town or country; شَرِبَ he drank; رُسُلُ messengers; نُكِسَ was turned upside down; قَلَمُ pen; حَرُمَ was forbidden; نُصِرَ was helped. Accept any five correct.')
    ] },
    { title: 'Exercise 2: Join letters with signs (page 7)', questions: [
      q2(8, '2 (أ)', 'Write the word as in the example (مثال: كَ + تَ + بَ = كَتَبَ): (1) جَ + لَ + سَ (2) كَ + رُ + مَ (3) شَ + رِ + بَ (4) نَ + جِ + دُ (5) جُ + مِ + عَ (6) لَ + بِ + سَ', 'Answer: (1) جَلَسَ (2) كَرُمَ (3) شَرِبَ (4) نَجِدُ (5) جُمِعَ (6) لَبِسَ.'),
      q2(9, '2 (ب)', 'Split each word into its parts, as in the example (مثال: بَصُرَ = بَ + صُ + رَ): (1) فُقِدَ (2) شَجُرَ (3) بَعُدَ (4) سَخِرَ (5) أَخَذَ (6) كَمَثَلِ', 'Answer: (1) فُ + قِ + دَ (2) شَ + جُ + رَ (3) بَ + عُ + دَ (4) سَ + خِ + رَ (5) أَ + خَ + ذَ (6) كَ + مَ + ثَ + لِ.')
    ] },
    { title: 'Exercises 3-4: Write the signs (pages 7-8)', questions: [
      q2(10, '3', 'Write the word and put the signs named in the brackets, as in the example (نصر: ضمة، كسرة، فتحة = نُصِرَ): (1) حبس (ضمة، كسرة، فتحة) (2) كرم (فتحة، ضمة، فتحة) (3) شجر (فتحة، فتحة، ضمة) (4) نعم (فتحة، كسرة، فتحة) (5) عصم (كسرة، فتحة، كسرة) (6) رسل (ضمة، ضمة، ضمة)', 'Answer: (1) حُبِسَ (2) كَرُمَ (3) شَجَرُ (4) نَعِمَ (5) عِصَمِ (6) رُسُلُ.'),
      q2(11, '4', 'Write the names of the signs in each word, as in the example (فُتِحَ: ضمة، كسرة، فتحة): (1) بَلَدُ (2) قَرُبَ (3) لَعِبَ (4) كَبِرَ (5) يَرِثُ (6) رُسُلِكَ', 'Answer: (1) فتحة، فتحة، ضمة (2) فتحة، ضمة، فتحة (3) فتحة، كسرة، فتحة (4) فتحة، كسرة، فتحة (5) فتحة، كسرة، ضمة (6) ضمة، ضمة، كسرة، فتحة.')
    ] },
    { title: 'Exercises 5-6: Complete the words, read again and again (pages 8-9)', questions: [
      q2(12, '5', 'Complete each word with a letter from the bracket (م . ر . ع . ل . ب . ح . س . ش . ك . د), as in the example (قـ....م = قلم): (1) كتـ.... (2) نـ.... س (3) و جـ.... (4) .... مد (5) لبـ.... (6) .... رب (7) لـ.... ب (8) حر ....', 'Answer: (1) كتب (2) نكس (3) وجد (4) حمد (5) لبس (6) شرب (7) لعب (8) حرم.'),
      q2(13, '6 (1)', 'Write the letters ك، ظ، هـ، ي with fatha, kasra and damma and read them.', 'Answer: كَ كِ كُ؛ ظَ ظِ ظُ؛ هَ هِ هُ؛ يَ يِ يُ. Read: ka ki ku, za zi zu, ha hi hu, ya yi yu.'),
      q2(14, '6 (2)', 'Write أ، ت، خ، س، ع، ل، ن، ط، ر، و with fatha, kasra and damma, as in the practice table.', 'Answer: أَ إِ أُ؛ تَ تِ تُ؛ خَ خِ خُ؛ سَ سِ سُ؛ عَ عِ عُ؛ لَ لِ لُ؛ نَ نِ نُ؛ طَ طِ طُ؛ رَ رِ رُ؛ وَ وِ وُ.')
    ] }
  ]
};

const NOTES3 = `Lesson 3: الحركات (٢) الثاني (long vowels, sukun and madd), textbook pages 10-14. Notes in our own words. Answer in simple Assamese; accept Arabic examples.

THE CHART: when a letter with fatha is followed by ا the sound is long: بَا تَا ثَا جَا حَا (baa, taa...). When a letter with damma is followed by و (with sukun) the sound is long: بُو تُو ثُو (buu...). When a letter with kasra is followed by ي (with sukun) the sound is long: بِي تِي ثِي (bii...). The textbook gives all 28 letters in these three patterns (page 10 and 11).

SUKUN (سكون): a letter with no vowel sign (no fatha, damma or kasra) is called ساكن (saakin, quiet, Assamese ছাকিন). The sign that shows this is called سكون (sukun, ছুকুন) and it is written as a small circle ( ـْ ) or a small head-shaped mark above the letter.

HUROOF AL-ILLA (حروف العلّة): the letters ا، و، ي are the weak or vowel letters (স্বৰবৰ্ণ in the textbook). The remaining letters are حروف الصحيح (the sound or consonant letters, ব্যঞ্জনবৰ্ণ).

LONG VOWELS: a short sign followed by its own sukun letter becomes long: fatha + ا (سَا), damma + و ساكنة (سُو), kasra + ي ساكنة (سِي). There are also long vowel signs written without the letter: the standing fatha (ـٰ, পোণ জবৰ, "half zabar"), the inverted damma (ـٗ, ওলোটা পেশ) and the short-hanging kasra (ـٖ, পোণ জেৰ). They also make the sound long.
MADD (مدّ): the sign ( ~ ) written over a letter, usually over alif (آ), makes the sound very long (extra long).

WORDS (for the exercises): خَافَ he feared; عَادَ he returned; كَذَا thus; نُورُ light; قَالُوا they said; تُوبُوا repent!; فِيهِ in it; كِتَابِي my book; أُجِيبُ I answer; مَقَادِيرُ measures; هٰذِهِ this (f); دَاوُدُ David; وَرِثَهُ he inherited it; أَوْحَى he revealed; يَسْمَعُونَ they hear; تَفْعَلِينَ you (f) do; أَعْلَمُ I know; نَقْرَأُ we read; كُتِبَتْ was written; كَبِيرُ big; بَارِدُ cold; مَفْتُوحُ open; ثَقِيلُ heavy.

ANSWER KEYS: Ex 2: ق+و = قُو; د+ا = دَا; ك+ي = كِي; ش+ا = شَا; ط+ي = طِي; ص+و = صُو; ف+ي = فِي; ر+و = رُو; ل+ا = لَا. Examples in the book: ف+و = فُو, م+ا = مَا, ن+ي = نِي.
Ex 3(أ): سَوْفَ = سَ + وْ + فَ; طِفْلُ = طِ + فْ + لُ; رَشِيدُ = رَ + شِ + ي + دُ; تَكُونُ = تَ + كُ + و + نُ; مَغْرِبُ (printed مَعْرِبُ) = مَ + غْ + رِ + بُ; صَالِحُ = صَ + ا + لِ + حُ. Ex 3(ب): ذٰلِكَ = ذَ + ا + لِ + كَ; كِتَابُ = كِ + تَ + ا + بُ; رُسُلِهِ = رُ + سُ + لِ + هِ; دَمِهِ = دَ + مِ + هِ; وَرِثَهُ = وَ + رِ + ثَ + هُ; جَعَلَهُ = جَ + عَ + لَ + هُ.
Ex 4 (weak letter, sign before it): جَدِيدُ = ي, kasra (example); كَبِيرُ = ي, kasra; نُورُ = و, damma; بَارِدُ = ا, fatha; مَفْتُوحُ = و, damma; ثَقِيلُ = ي, kasra; كِتَابُ = ا, fatha.
Ex 5 asks the student to write several words of his own and put signs (any correct words). Ex 6: copy عِبَادِي، تُوبُوا، رَاجِعِينَ، سَمٰوَاتِ، مَشْرِقُ، اِمْتِحَانٌ again and again in good handwriting.
VERIFY with a teacher: the split of the words in Ex 3 was derived by us (the book has no key); the word printed in Ex 3(أ) as مَعْرِبُ is probably مَغْرِبُ.`;

const q3 = Q(3);
const lesson3 = {
  no: 3,
  title: L[2][1],
  kind: 'পাঠ 3 · ' + L[2][0],
  context: NOTES3,
  sections: [
    { title: 'Long vowels, sukun and madd (page 11)', questions: [
      q3(1, '1', 'What is the difference between a short and a long vowel in Arabic? Give one example of each with the letter ب.', 'Answer: a short vowel is a single sign (بَ ba, بُ bu, بِ bi); a long vowel is when the sign is followed by its own weak letter: بَا (baa), بُو (buu), بِي (bii). Accept similar examples.'),
      q3(2, '2', 'What are حروف العلّة? Name the three letters and say what the remaining letters are called.', 'Answer: the weak or vowel letters ا، و، ي (স্বৰবৰ্ণ). The other letters are حروف الصحيح (ব্যঞ্জনবৰ্ণ, consonants).'),
      q3(3, '3', 'What is سكون (sukun)? When is a letter called ساكن? Write its sign.', 'Answer: a letter with no vowel sign (no fatha, damma or kasra) is called ساكن (ছাকিন). The sign used to show this is sukun (ছুকুন), a small circle or head-shaped mark ( ـْ ) over the letter.'),
      q3(4, '4', 'When does the sound of fatha, damma and kasra become long? Give an example of each.', 'Answer: when a sukun alif follows fatha (سَا), a sukun waw follows damma (سُو), a sukun ya follows kasra (سِي).'),
      q3(5, '5', 'Name the long vowel signs and the sign of مدّ. What is its effect?', 'Answer: standing fatha (পোণ জবৰ), inverted damma (ওলোটা পেশ) and the short kasra (পোণ জেৰ) make the sound long. Madd (a wavy mark over a letter, usually alif) makes the sound very long.')
    ] },
    { title: 'Exercise 1: Read (page 12)', questions: [
      q3(6, '1 (1)', 'Read the words and give the meaning of any five: خَافَ، عَادَ، بِمَا، كَذَا، نُورُ، قَالُوا، تُوبُوا', 'Answer: خَافَ he feared; عَادَ he returned; بِمَا by what; كَذَا thus; نُورُ light; قَالُوا they said; تُوبُوا repent. Accept any five.'),
      q3(7, '1 (2)', 'Read the words and underline the long vowel in each: تَكُونُ، فِيهِ، كِتَابِي، أُجِيبُ، مَقَادِيرُ، هٰذِهِ، دَاوُدُ، وَرِثَهُ، أَوْحَى، يَسْمَعُونَ، تَفْعَلِينَ، أَعْلَمُ، نَقْرَأُ، كُتِبَتْ', 'Answer: long vowels: تَكُونُ (ـُو), فِيهِ (ـِي), كِتَابِي (ـَا and ـِي), أُجِيبُ (ـِي), مَقَادِيرُ (ـَا and ـِي), هٰذِهِ (standing fatha), دَاوُدُ (ـَا and ـُو), وَرِثَهُ (none), أَوْحَى (alif-maqsura), يَسْمَعُونَ (ـُو), تَفْعَلِينَ (ـِي), أَعْلَمُ (none), نَقْرَأُ (none), كُتِبَتْ (none).')
    ] },
    { title: 'Exercise 2: Join letters (page 12)', questions: [
      q3(8, '2', 'Write as in the example (ف+و = فُو، م+ا = مَا، ن+ي = نِي): ق+و، د+ا، ك+ي، ش+ا، ط+ي، ص+و، ف+ي، ر+و، ل+ا', 'Answer: قُو، دَا، كِي، شَا، طِي، صُو، فِي، رُو، لَا.')
    ] },
    { title: 'Exercise 3: Read and write as in the example (pages 12-13)', questions: [
      q3(9, '3 (أ)', 'Split into letters with signs, as in the example (أُوفِ = أُ + و + فِ؛ حُزْنُ = حُ + زْ + نُ): (1) سَوْفَ (2) طِفْلُ (3) رَشِيدُ (4) تَكُونُ (5) مَغْرِبُ (6) صَالِحُ', 'Answer: (1) سَ + وْ + فَ (2) طِ + فْ + لُ (3) رَ + شِ + ي + دُ (4) تَ + كُ + و + نُ (5) مَ + غْ + رِ + بُ (6) صَ + ا + لِ + حُ. The book prints (5) as مَعْرِبُ; accept both.'),
      q3(10, '3 (ب)', 'Split into letters with signs, as in the example (مٰلِكِ = مَ + ا + لِ + كِ): (1) ذٰلِكَ (2) كِتَابُ (3) رُسُلِهِ (4) دَمِهِ (5) وَرِثَهُ (6) جَعَلَهُ', 'Answer: (1) ذَ + ا + لِ + كَ (2) كِ + تَ + ا + بُ (3) رُ + سُ + لِ + هِ (4) دَ + مِ + هِ (5) وَ + رِ + ثَ + هُ (6) جَ + عَ + لَ + هُ.')
    ] },
    { title: 'Exercise 4: Weak letter and the sign before it (page 13)', questions: [
      q3(11, '4', 'Write the weak letter (حرف العلّة) and the sign before it for each word, as in the example (جَدِيدُ: ي، كسرة): (1) كَبِيرُ (2) نُورُ (3) بَارِدُ (4) مَفْتُوحُ (5) ثَقِيلُ (6) كِتَابُ', 'Answer: (1) ي، كسرة (2) و، ضمة (3) ا، فتحة (4) و، ضمة (5) ي، كسرة (6) ا، فتحة.')
    ] },
    { title: 'Exercises 5-6: Write words and practise handwriting (page 14)', questions: [
      q3(12, '5', 'Write a few words of your own and put the signs on them (اكتب بضعة ألفاظ من عندك ثم ضع الحركات فيها).', 'Answer: open exercise. Accept any correct Arabic words with correct signs, for example كَتَبَ، كِتَابُ، نُورُ، قَالَ، بَابُ.'),
      q3(13, '6', 'Write these words several times in good handwriting: عِبَادِي، تُوبُوا، رَاجِعِينَ، سَمٰوَاتِ، مَشْرِقُ، اِمْتِحَانٌ', 'Answer: practice exercise. The student copies the six words again and again with all signs.')
    ] }
  ]
};

const NOTES4 = `Lesson 4: الحركات (٣) الثالث (tanwin, shadda, sun and moon letters), textbook pages 15-20. Notes in our own words. Answer in simple Assamese; accept Arabic examples.

TANWIN (تنوين): the double signs: two fathas (ـً), two dammas (ـٌ), two kasras (ـٍ). Tanwin means nunation: the word ends with an extra "n" sound (an, un, in) which is pronounced but not written as a letter. Tanwin is only at the END of a word, e.g. كِتَابٌ (kitaabun), كِتَابًا (kitaaban), كِتَابٍ (kitaabin). In the textbook chart (pages 15-16) each letter carries tanwin-fatha (with alif), tanwin-kasra and tanwin-damma.

SHADDA (شدّة): the sign ( ـّ ) written over a letter, meaning the letter is doubled (مشدّد, mushaddad). The first of the two letters is saakin (no vowel) and the second carries the vowel, so the letter is pronounced twice: أَنَّ = أَنْ + نَ; قُلَّ = قُلْ + لَ; مِنَّ = مِنْ + نَ.

SUN AND MOON LETTERS (الحروف القمرية والشمسية), page 18-19: the 28 letters are in two groups of 14, shown with the article ال.
MOON letters (قمرية), the lam of ال is pronounced clearly: أ ب ج ح خ ع غ ف ق ك م و ه ي. Examples: الأَبُ the father, البَابُ the door, الجَنَّةُ paradise, الحِمَارُ the donkey, الخُبْزُ bread, العَيْنُ the eye, الغَدَاءُ lunch, الفَمُ the mouth, القَمَرُ the moon, الكَلْبُ the dog, الماءُ water, الوَلَدُ the boy, الهَوَاءُ the air, اليَدُ the hand.
SUN letters (شمسية), the lam of ال is not pronounced and the next letter is doubled by shadda (general rule): ت ث د ذ ر ز س ش ص ض ط ظ ل ن. Examples: التَّاجِرُ the merchant, الثَّوْبُ the garment, الدِّيكُ the rooster, الذَّهَبُ gold, الرَّجُلُ the man, الزَّهْرَةُ the flower, السَّمَكُ fish, الشَّمْسُ the sun, الصَّدْرُ the chest, الضَّيْفُ the guest, الطَّالِبُ the student, الظَّهْرُ the back, اللَّحْمُ meat, النَّجْمُ the star.

READING LISTS (pages 17-20): singular and plural pairs: بِنْتٌ بَنَاتٌ; أَخٌ إِخْوَةٌ; نَجْمٌ نُجُومٌ; كِتَابٌ كُتُبٌ; قَلَمٌ أَقْلَامٌ; وَرْدٌ وُرُودٌ; طَالِبٌ طُلَّابٌ; رَجُلٌ رِجَالٌ; ثَوْبٌ ثِيَابٌ; بَيْتٌ بُيُوتٌ. Sentences: الوَلَدُ صَغِيرٌ the boy is small; الطَّالِبُ صَالِحٌ the student is good; المُدَرِّسُ جَالِسٌ the teacher is sitting; الكِتَابُ مُفِيدٌ the book is useful; القَلَمُ جَدِيدٌ the pen is new; الشَّجَرَةُ طَوِيلَةٌ the tree is tall; الدَّرْسُ سَهْلٌ the lesson is easy; البَيْتُ جَدِيدٌ the house is new; دُرُوسُ الكِتَابِ مُفِيدَةٌ the lessons of the book are useful; رُسُومُ الكِتَابِ جَمِيلَةٌ; أَثْمَارُ الحَدِيقَةِ كَثِيرَةٌ; أَزْهَارُ الحَدِيقَةِ قَلِيلَةٌ; مَدِينَةُ غُوَاهَاتِي كَبِيرَةٌ Guwahati is a big city; مَدِينَةُ نَوْغَاؤ صَغِيرَةٌ Nagaon is a small city. Writing sentence: نُزْهَةُ الصَّبَاحِ مُفِيدَةٌ (the morning walk is useful).

ANSWER KEYS: Ex 1 (tanwin = vowel + nun): بًا = بَنْ; بٍ = بِنْ; تٌ = تُنْ; ثًا = ثَنْ; جٌ = جُنْ; خًا = خَنْ; دٍ = دِنْ; شًا = شَنْ; غًا = غَنْ; قٌ = قُنْ; لٍ = لِنْ; نٌ = نُنْ.
Ex 3(أ) (example ثِنْ = ثٍ، مَنْ = مًا، وُنْ = وٌ): أَنْ = أً; ثُنْ = ثٌ; جَنْ = جًا; حِنْ = حٍ; دُنْ = دٌ; ذَنْ = ذًا; رِنْ = رٍ; صُنْ = صٌ; ظُنْ = ظٌ; غِنْ = غٍ; فُنْ = فٌ; لَنْ = لًا.
Ex 3(ب): بَنَّ = بَ+نْ+نَ; ثُنَّ = ثُ+نْ+نَ; جُنَّ = جُ+نْ+نَ; رُبَّ = رُ+بْ+بَ; سَنِّ = سَ+نْ+نِ; صُنَّ = صُ+نْ+نَ; ظَنِّ = ظَ+نْ+نِ; غَنَّ = غَ+نْ+نَ; أَقَلَّ = أَ+قَ+لْ+لَ.
Ex 3(ج) (example أَ+نْ+نَ = أَنَّ): حُ+بْ+بَ = حُبَّ; دَ+لْ+لَ = دَلَّ; رِ+نْ+نَ = رِنَّ; إِ+مْ+مَ = إِمَّ; قِ+صْ+صَ = قِصَّ; ظُ+لْ+لُ = ظُلُّ; كُ+نْ+نَ = كُنَّ; مِ+مْ+مَ = مِمَّ; وَ+دْ+دُ = وَدُّ.
VERIFY with a teacher: the vowels of several Ex 3(أ) and Ex 3(ب) words (for example أَنْ, ثُنَّ, سَنِّ) were read from a scan; the sun-letter rule above is the general rule of Arabic, not printed on these pages.`;

const q4 = Q(4);
const lesson4 = {
  no: 4,
  title: L[3][1],
  kind: 'পাঠ 4 · ' + L[3][0],
  context: NOTES4,
  sections: [
    { title: 'Tanwin and shadda (page 16)', questions: [
      q4(1, '1', 'What is تنوين (tanwin)? Name its three signs and say where it is used.', 'Answer: the double signs: two fathas, two dammas, two kasras (ـً ـٌ ـٍ). It adds an "n" sound at the end of a word (an, un, in) that is pronounced but not written as a letter. Used only at the end of a word.'),
      q4(2, '2', 'Write كِتَاب with the three kinds of tanwin and read each.', 'Answer: كِتَابٌ (kitaabun), كِتَابًا (kitaaban), كِتَابٍ (kitaabin).'),
      q4(3, '3', 'What is شدّة (shadda)? What is a letter with shadda called?', 'Answer: the sign ( ـّ ) written over a letter; the letter is doubled. A letter with shadda is called مشدّد (mushaddad).'),
      q4(4, '4', 'How is a mushaddad letter pronounced? Give two examples.', 'Answer: it is pronounced twice: the first is saakin (no vowel) and the second carries the vowel. Examples: أَنَّ = أَنْ + نَ, قُلَّ = قُلْ + لَ, مِنَّ = مِنْ + نَ.'),
      q4(5, '5', 'Which two signs make the sound of a nun? Compare tanwin with نون ساكنة.', 'Answer: tanwin gives a nun sound at the end of a word without a written letter; an ordinary nun is written as a letter. The pronunciation is the same (an, un, in).')
    ] },
    { title: 'Exercise 1: Learn (page 16)', questions: [
      q4(6, '1', 'Write the letters with tanwin as nun-vowel pairs: بًا، بٍ، تٌ، ثًا، جٌ، خًا، دٍ، شًا، غًا، قٌ، لٍ، نٌ', 'Answer: بًا = بَنْ; بٍ = بِنْ; تٌ = تُنْ; ثًا = ثَنْ; جٌ = جُنْ; خًا = خَنْ; دٍ = دِنْ; شًا = شَنْ; غًا = غَنْ; قٌ = قُنْ; لٍ = لِنْ; نٌ = نُنْ.')
    ] },
    { title: 'Exercise 2: Read (page 17)', questions: [
      q4(7, '2', 'Read and give the meaning of any six: بَيْتٌ، رَسُولٌ، قَلِيلًا، مَكَانًا، صَغِيرٌ، مَاءً، جَالِسٌ، قَرِيبٌ، طَوِيلٌ، فَاكِهَةٍ', 'Answer: بَيْتٌ a house; رَسُولٌ a messenger; قَلِيلًا a little; مَكَانًا a place; صَغِيرٌ small; مَاءً water; جَالِسٌ sitting; قَرِيبٌ near; طَوِيلٌ long; فَاكِهَةٍ fruit. Accept any six.')
    ] },
    { title: 'Exercise 3: Study and write (pages 17-18)', questions: [
      q4(8, '3 (أ)', 'Write as in the example (ثِنْ = ثٍ، مَنْ = مًا، وُنْ = وٌ): أَنْ، ثُنْ، جَنْ، حِنْ، دُنْ، ذَنْ، رِنْ، صُنْ، ظُنْ، غِنْ، فُنْ، لَنْ', 'Answer: أً، ثٌ، جًا، حٍ، دٌ، ذًا، رٍ، صٌ، ظٌ، غٍ، فٌ، لًا.'),
      q4(9, '3 (ب)', 'Split each word, as in the example (أَنَّ = أَ+نْ+نَ؛ قُلَّ = قُ+لْ+لَ): بَنَّ، ثُنَّ، جُنَّ، رُبَّ، سَنِّ، صُنَّ، ظَنِّ، غَنَّ، أَقَلَّ', 'Answer: بَ+نْ+نَ؛ ثُ+نْ+نَ؛ جُ+نْ+نَ؛ رُ+بْ+بَ؛ سَ+نْ+نِ؛ صُ+نْ+نَ؛ ظَ+نْ+نِ؛ غَ+نْ+نَ؛ أَ+قَ+لْ+لَ.'),
      q4(10, '3 (ج)', 'Join the letters, as in the example (أَ+نْ+نَ = أَنَّ): حُ+بْ+بَ، دَ+لْ+لَ، رِ+نْ+نَ، إِ+مْ+مَ، قِ+صْ+صَ، ظُ+لْ+لُ، كُ+نْ+نَ، مِ+مْ+مَ، وَ+دْ+دُ', 'Answer: حُبَّ، دَلَّ، رِنَّ، إِمَّ، قِصَّ، ظُلُّ، كُنَّ، مِمَّ، وَدُّ.')
    ] },
    { title: 'Exercise 4: Moon and sun letters (pages 18-19)', questions: [
      q4(11, '4 (1)', 'Write the moon letters (الحروف القمرية) with an example for any five.', 'Answer: أ ب ج ح خ ع غ ف ق ك م و ه ي (14 letters). Examples: الأَبُ، البَابُ، الجَنَّةُ، الحِمَارُ، الخُبْزُ، العَيْنُ، الغَدَاءُ، الفَمُ، القَمَرُ، الكَلْبُ، الماءُ، الوَلَدُ، الهَوَاءُ، اليَدُ. Accept any five.'),
      q4(12, '4 (2)', 'Write the sun letters (الحروف الشمسية) with an example for any five.', 'Answer: ت ث د ذ ر ز س ش ص ض ط ظ ل ن (14 letters). Examples: التَّاجِرُ، الثَّوْبُ، الدِّيكُ، الذَّهَبُ، الرَّجُلُ، الزَّهْرَةُ، السَّمَكُ، الشَّمْسُ، الصَّدْرُ، الضَّيْفُ، الطَّالِبُ، الظَّهْرُ، اللَّحْمُ، النَّجْمُ. Accept any five.'),
      q4(13, '4 (3)', 'How many moon letters and how many sun letters are there? How does the lam of ال behave with each group?', 'Answer: 14 and 14. With moon letters the lam is pronounced; with sun letters the lam is silent and the next letter is doubled with shadda (general rule).')
    ] },
    { title: 'Exercise 5: Read again and again (pages 19-20)', questions: [
      q4(14, '5 (أ)', 'Write the plural of each word: بِنْتٌ، أَخٌ، نَجْمٌ، كِتَابٌ، قَلَمٌ، وَرْدٌ، طَالِبٌ، رَجُلٌ، ثَوْبٌ، بَيْتٌ', 'Answer: بَنَاتٌ، إِخْوَةٌ، نُجُومٌ، كُتُبٌ، أَقْلَامٌ، وُرُودٌ، طُلَّابٌ، رِجَالٌ، ثِيَابٌ، بُيُوتٌ.'),
      q4(15, '5 (ج-د)', 'Give the meaning of: الوَلَدُ صَغِيرٌ، الطَّالِبُ صَالِحٌ، الكِتَابُ مُفِيدٌ، الشَّجَرَةُ طَوِيلَةٌ، مَدِينَةُ غُوَاهَاتِي كَبِيرَةٌ، مَدِينَةُ نَوْغَاؤ صَغِيرَةٌ', 'Answer: the boy is small; the student is good; the book is useful; the tree is tall; the city of Guwahati is big; the city of Nagaon is small.')
    ] },
    { title: 'Exercise 6: Handwriting (page 20)', questions: [
      q4(16, '6', 'Write the sentence in good handwriting and give its meaning: نُزْهَةُ الصَّبَاحِ مُفِيدَةٌ', 'Answer: the morning walk is useful. The student copies the sentence with all signs and tanwin.')
    ] }
  ]
};

const NOTES5 = `Lesson 5: الألفاظ مع الصور (words with pictures), textbook pages 21-30. A picture-vocabulary lesson. Notes in our own words. Accept the Arabic word with all signs (small sign mistakes are minor) and give Assamese meaning where asked.

ALPHABET PICTURES (pp 21-24, one word for each letter): أ أَسَدٌ lion; ب بَقَرَةٌ cow; ت تُفَّاحٌ apple; ث ثَلَّاجَةٌ fridge; ج جَمَلٌ camel; ح حَيَّةٌ snake; خ خَرُوفٌ sheep; د دِيكٌ rooster; ذ ذُرَةٌ maize; ر رُمَّانٌ pomegranate; ز زَهْرَةٌ flower; س سُلَحْفَاةٌ tortoise; ش شَجَرَةٌ tree; ص صُنْدُوقٌ box; ض ضِفْدَعٌ frog; ط طَائِرَةٌ aeroplane; ظ ظَبْيٌ deer; ع عَيْنٌ eye; غ غُرَابٌ crow; ف فَرَسٌ horse; ق قِطَّةٌ cat; ك كَلْبٌ dog; ل لُعْبَةٌ doll; م مِفْتَاحٌ key; ن نَمِرٌ tiger; ه هِلَالٌ crescent moon; و وَرْدَةٌ rose; ي يَدٌ hand. (The book also splits each word into letters, e.g. أَسَدٌ = أ + س + د.)

EXERCISE 1 PICTURES (pp 25-28): animals and birds: أَرْنَبٌ rabbit; فِيلٌ elephant; مَاعِزَةٌ goat; قِرْدٌ monkey; زَرَافَةٌ giraffe; فَأْرٌ mouse; حَمَامَةٌ pigeon; فَرَاشَةٌ butterfly; بُومَةٌ owl; عَنْكَبُوتٌ spider; سَمَكَةٌ fish; غُرْنُوقٌ crane; ثَوْرٌ ox; جَامُوسَةٌ buffalo; بُلْبُلٌ bulbul; بَطَّةٌ duck; بَبْغَاءُ parrot. Plants, fruit, vegetables: نِيلُوفَرٌ lotus; نَخْلٌ palm tree; أَنْبَجٌ mango; طَمَاطِمُ tomato; جَزَرٌ carrot; بَصَلٌ onion; كُرُنْبٌ cabbage; قُنَّبِيطٌ cauliflower; بَطَاطِسُ potato; بُرْتُقَالٌ orange; لَيْمُونٌ lemon; مَوْزٌ banana; فُجْلٌ radish; خِيَارٌ cucumber; كَتَلٌ jackfruit (word as printed, unsure). Vehicles: دَرَّاجَةٌ bicycle; سَيَّارَةٌ bus or car (the book uses it for the bus picture); قِطَارٌ train; شَاحِنَةٌ truck; تَكْسِي taxi; سَفِينَةٌ ship. Objects: كُرْسِيٌّ chair; مِظَلَّةٌ umbrella; سَاعَةٌ watch; مِرْوَحَةٌ fan; كَامِيرَا camera; سَيْفٌ sword; مِيزَانٌ balance; مِنْظَرٌ spectacles (as printed); حَقِيبَةٌ bag; كَأْسٌ glass; حِذَاءٌ shoe; مِطْرَقَةٌ hammer; رُوبِيَةٌ rupee; تِلِيفُون telephone; كَمْبِيُوتَر computer; تِلْفِزْيُون television. People and places: فَلَّاحٌ farmer; نَجَّارٌ carpenter; مَرِيضٌ patient; بَيْتٌ house; بِئْرٌ well; حَدِيقَةٌ عَامَّةٌ public garden.

EXERCISE 3 meanings in Assamese: بَقَرَةٌ গৰু; تُفَّاحٌ আপেল; دِيكٌ কুকুৰা; زَهْرَةٌ ফুল; طَائِرَةٌ উৰাজাহাজ; غُرَابٌ কাউৰী; كَلْبٌ কুকুৰ; لُعْبَةٌ পুতলা; وَرْدَةٌ গোলাপ; هِلَالٌ নতুন বেঁকা চান্দ; مَاعِزَةٌ ছাগলী; فَأْرٌ নিগনি; فَلَّاحٌ খেতিয়ক; حَمَامَةٌ পাৰ; مِظَلَّةٌ ছাতি; سَفِينَةٌ জাহাজ; سَمَكَةٌ মাছ; أَنْبَجٌ আম; بَصَلٌ পিয়াজ; بَطَاطِسُ আলু.
EXERCISE 4 Arabic for Assamese: সিংহ أَسَدٌ; গছ شَجَرَةٌ; চকু عَيْنٌ; মেকুৰী قِطَّةٌ; পখিলা فَرَاشَةٌ; চকী كُرْسِيٌّ; ফুলকবি قُنَّبِيطٌ; ছাইকেল دَرَّاجَةٌ; বগলী غُرْنُوقٌ; ম'হ جَامُوسَةٌ; বলধ/নাদ ثَوْرٌ (guess); বাছগাড়ী سَيَّارَةٌ or حَافِلَةٌ; ৰেলগাড়ী قِطَارٌ; বান্দৰ قِرْدٌ; জোতা حِذَاءٌ; ফুল زَهْرَةٌ or وَرْدَةٌ.
EXERCISE 2 picture answers: mango أَنْبَجٌ; rose وَرْدَةٌ; duck بَطَّةٌ; umbrella مِظَلَّةٌ; snake حَيَّةٌ; rooster دِيكٌ; fish سَمَكَةٌ; pigeon حَمَامَةٌ; bus سَيَّارَةٌ; horse فَرَسٌ; tree شَجَرَةٌ; shoe حِذَاءٌ.
EXERCISE 5 sentence: اَلْبِنْتُ مَشْغُولَةٌ بِالْقِرَاءَةِ = the girl is busy with reading.
VERIFY with a teacher: كَتَلٌ (jackfruit), مِنْظَرٌ (spectacles), the word for ম'হ and নাদ, and the bus word (سَيَّارَةٌ or حَافِلَةٌ) were read from pictures and scans.`;

const q5 = Q(5);
const lesson5 = {
  no: 5,
  title: L[4][1],
  kind: 'পাঠ 5 · ' + L[4][0],
  context: NOTES5,
  sections: [
    { title: 'Words for each letter (pages 21-24)', questions: [
      q5(1, '1 (أ-ح)', 'Write the Arabic word for each picture and give its meaning for the letters أ ب ت ث ج ح.', 'Answer: أَسَدٌ lion; بَقَرَةٌ cow; تُفَّاحٌ apple; ثَلَّاجَةٌ fridge; جَمَلٌ camel; حَيَّةٌ snake.'),
      q5(2, '1 (خ-ص)', 'Write the Arabic word for each picture and give its meaning for the letters خ د ذ ر ز س ش ص.', 'Answer: خَرُوفٌ sheep; دِيكٌ rooster; ذُرَةٌ maize; رُمَّانٌ pomegranate; زَهْرَةٌ flower; سُلَحْفَاةٌ tortoise; شَجَرَةٌ tree; صُنْدُوقٌ box.'),
      q5(3, '1 (ض-ك)', 'Write the Arabic word for each picture and give its meaning for the letters ض ط ظ ع غ ف ق ك.', 'Answer: ضِفْدَعٌ frog; طَائِرَةٌ aeroplane; ظَبْيٌ deer; عَيْنٌ eye; غُرَابٌ crow; فَرَسٌ horse; قِطَّةٌ cat; كَلْبٌ dog.'),
      q5(4, '1 (ل-ي)', 'Write the Arabic word for each picture and give its meaning for the letters ل م ن ه و ي.', 'Answer: لُعْبَةٌ doll; مِفْتَاحٌ key; نَمِرٌ tiger; هِلَالٌ crescent moon; وَرْدَةٌ rose; يَدٌ hand.')
    ] },
    { title: 'Exercise 1: Learn the Arabic for the pictures (pages 25-28)', questions: [
      q5(5, '1 (1)', 'Name the animals, birds and insects: أَرْنَبٌ، فِيلٌ، مَاعِزَةٌ، قِرْدٌ، زَرَافَةٌ، فَأْرٌ، حَمَامَةٌ، فَرَاشَةٌ، بُومَةٌ، عَنْكَبُوتٌ. Give the meaning of each.', 'Answer: rabbit; elephant; goat; monkey; giraffe; mouse; pigeon; butterfly; owl; spider.'),
      q5(6, '1 (2)', 'Give the meaning of these words for plants, fruit and vegetables: نِيلُوفَرٌ، نَخْلٌ، أَنْبَجٌ، طَمَاطِمُ، جَزَرٌ، بَصَلٌ، كُرُنْبٌ، قُنَّبِيطٌ، بَطَاطِسُ، بُرْتُقَالٌ، لَيْمُونٌ، مَوْزٌ، فُجْلٌ، خِيَارٌ', 'Answer: lotus; palm tree; mango; tomato; carrot; onion; cabbage; cauliflower; potato; orange; lemon; banana; radish; cucumber.'),
      q5(7, '1 (3)', 'Give the meaning of the vehicles: دَرَّاجَةٌ، سَيَّارَةٌ، قِطَارٌ، شَاحِنَةٌ، تَكْسِي، سَفِينَةٌ، طَائِرَةٌ', 'Answer: bicycle; car or bus; train; truck; taxi; ship; aeroplane.'),
      q5(8, '1 (4)', 'Give the meaning of these household and everyday objects: كُرْسِيٌّ، مِظَلَّةٌ، سَاعَةٌ، مِرْوَحَةٌ، كَامِيرَا، سَيْفٌ، مِيزَانٌ، حَقِيبَةٌ، كَأْسٌ، حِذَاءٌ، مِطْرَقَةٌ، رُوبِيَةٌ، تِلِيفُون، كَمْبِيُوتَر، تِلْفِزْيُون', 'Answer: chair; umbrella; watch; fan; camera; sword; balance; bag; glass; shoe; hammer; rupee; telephone; computer; television.'),
      q5(9, '1 (5)', 'Give the meaning of: فَلَّاحٌ، نَجَّارٌ، مَرِيضٌ، بَيْتٌ، بِئْرٌ، حَدِيقَةٌ عَامَّةٌ، بُلْبُلٌ، بَطَّةٌ، بَبْغَاءُ، ثَوْرٌ، جَامُوسَةٌ', 'Answer: farmer; carpenter; patient; house; well; public garden; bulbul; duck; parrot; ox; buffalo.')
    ] },
    { title: 'Exercise 2: Write the Arabic for the pictures (page 29)', questions: [
      q5(10, '2', 'Write the Arabic word for each picture: mango, rose, duck, umbrella, snake, rooster, fish, pigeon, bus, horse, tree, shoe.', 'Answer: أَنْبَجٌ، وَرْدَةٌ، بَطَّةٌ، مِظَلَّةٌ، حَيَّةٌ، دِيكٌ، سَمَكَةٌ، حَمَامَةٌ، سَيَّارَةٌ (or حَافِلَةٌ)، فَرَسٌ، شَجَرَةٌ، حِذَاءٌ.')
    ] },
    { title: 'Exercises 3-4: Meanings and Arabic words (page 30)', questions: [
      q5(11, '3 (1)', 'Write in Assamese the meaning of: بَقَرَةٌ، تُفَّاحٌ، دِيكٌ، زَهْرَةٌ، طَائِرَةٌ، غُرَابٌ، كَلْبٌ، لُعْبَةٌ، وَرْدَةٌ، هِلَالٌ', 'Answer: গৰু, আপেল, কুকুৰা, ফুল, উৰাজাহাজ, কাউৰী, কুকুৰ, পুতলা, গোলাপ, নতুন বেঁকা চান্দ.'),
      q5(12, '3 (2)', 'Write in Assamese the meaning of: مَاعِزَةٌ، فَأْرٌ، فَلَّاحٌ، حَمَامَةٌ، مِظَلَّةٌ، سَفِينَةٌ، سَمَكَةٌ، أَنْبَجٌ، بَصَلٌ، بَطَاطِسُ', 'Answer: ছাগলী, নিগনি, খেতিয়ক, পাৰ, ছাতি, জাহাজ, মাছ, আম, পিয়াজ, আলু.'),
      q5(13, '4', 'Write the Arabic for: সিংহ, গছ, চকু, মেকুৰী, পখিলা, চকী, ফুলকবি, ছাইকেল, বগলী, ম\'হ, বাছগাড়ী, ৰেলগাড়ী, বান্দৰ, জোতা, ফুল', 'Answer: أَسَدٌ، شَجَرَةٌ، عَيْنٌ، قِطَّةٌ، فَرَاشَةٌ، كُرْسِيٌّ، قُنَّبِيطٌ، دَرَّاجَةٌ، غُرْنُوقٌ، جَامُوسَةٌ، سَيَّارَةٌ (or حَافِلَةٌ)، قِطَارٌ، قِرْدٌ، حِذَاءٌ، زَهْرَةٌ (or وَرْدَةٌ).')
    ] },
    { title: 'Exercise 5: Handwriting (page 30)', questions: [
      q5(14, '5', 'Write the sentence in good handwriting and give its meaning: اَلْبِنْتُ مَشْغُولَةٌ بِالْقِرَاءَةِ', 'Answer: the girl is busy with reading. The student copies the sentence with all signs.')
    ] }
  ]
};

const NOTES6 = `Lesson 6: تحية و تحادث (greetings and conversation), textbook pages 31-37. Notes in our own words. Answer in Assamese or simple Arabic; accept Arabic answers with small sign mistakes.

DIALOGUE 1 (Suhail and Jamila, p 31). سُهَيْل: صَبَاحُ الْخَيْرِ. جَمِيلَة: صَبَاحُ النُّورِ. سُهَيْل: مِنْ أَيْنَ أَنْتِ؟ جَمِيلَة: أَنَا مِنَ الْبَيْتِ. سُهَيْل: وَمَنْ هٰذِهِ؟ جَمِيلَة: هٰذِهِ أُخْتِي. سُهَيْل: مَا اسْمُهَا؟ جَمِيلَة: اِسْمُهَا سَلِيمَةُ. سُهَيْل: وَمَنْ تِلْكَ؟ جَمِيلَة: تِلْكَ صَدِيقَتِي نَبِيلَةُ.
DIALOGUE 2 (Kabita and Nabil, pp 31-32). كَبِيتَة: اَلسَّلَامُ عَلَيْكُمْ. نَبِيل: وَعَلَيْكُمُ السَّلَامُ. كَبِيتَة: كَيْفَ حَالُكَ يَا نَبِيلُ؟ نَبِيل: اَلْحَمْدُ لِلّٰهِ، أَنَا بِخَيْرٍ. كَبِيتَة: مَنْ هٰذَا مَعَكَ؟ نَبِيل: هٰذَا أَخِي الصَّغِيرُ. كَبِيتَة: مَا اسْمُهُ وَأَيْنَ يَدْرُسُ؟ نَبِيل: اِسْمُهُ سَلِيمٌ وَهُوَ يَدْرُسُ فِي الْمَدْرَسَةِ الاِبْتِدَائِيَّةِ. كَبِيتَة: وَمَنْ ذٰلِكَ؟ نَبِيل: ذٰلِكَ صَدِيقِي سُومَن، وَهُوَ مِنْ دِهْلِي.

TA MARBUTA (التاء المربوطة): the round ة (ha shape with two dots above) is called التاء المربوطة. The ordinary ت is التاء المبسوطة. The round ة usually shows the FEMININE in nouns and adjectives (مَدْرَسَة، صَدِيقَة، سَلِيمَة).

PRONOUNS (الضمائر), page 35. Separate (منفصل) / attached (متصل): 3rd person absent (غائب) masculine: هُوَ / ـهُ (he, his); هُمَا / ـهُمَا (they two); هُمْ / ـهُمْ (they). Feminine: هِيَ / ـهَا; هُمَا / ـهُمَا; هُنَّ / ـهُنَّ. 2nd person present (حاضر) masculine: أَنْتَ / ـكَ; أَنْتُمَا / ـكُمَا; أَنْتُمْ / ـكُمْ. Feminine: أَنْتِ / ـكِ; أَنْتُمَا / ـكُمَا; أَنْتُنَّ / ـكُنَّ. 1st person (متكلم): أَنَا / ـي، ـنِي; نَحْنُ / ـنَا. Number: واحد singular, تثنية dual, جمع plural; مذكّر masculine, مؤنّث feminine.

WORD MEANINGS (page 36-37): تَحِيَّة greeting; تَحَادُث conversation; حِوَار dialogue; صَبَاح morning; الْخَيْر good; صَبَاحُ الْخَيْر good morning; النُّور light; صَبَاحُ النُّور reply to good morning; مِنْ from; أَيْنَ where; أَنْتِ you (f); أَنَا I; الْبَيْت the house; وَ and; مَنْ who; هٰذِهِ this (f); أُخْتِي my sister; مَا what; اِسْمُهَا her name; تِلْكَ that (f); صَدِيقَتِي my friend (f); الْحَمْد praise; لِلّٰه for Allah; بِخَيْر well; هٰذَا this (m); مَعَكَ with you; أَخِي my brother; الصَّغِير the small; يَدْرُس he studies; هُوَ he; فِي in; الْمَدْرَسَة school; الاِبْتِدَائِيَّة primary; ذٰلِكَ that (m); صَدِيقِي my friend (m); السَّلَام peace; عَلَيْكُمْ upon you; السَّلَامُ عَلَيْكُمْ peace be upon you; وَعَلَيْكُمُ السَّلَام and upon you peace; كَيْفَ how; حَال state; يَا O.

ANSWER KEYS: Ex 1: (1) جَاءَتْ جَمِيلَةُ مِنَ الْبَيْتِ. (2) اِسْمُهَا سَلِيمَةُ. (3) نَبِيلَةُ صَدِيقَةُ جَمِيلَةَ. (4) هُوَ أَخُوهُ الصَّغِيرُ سَلِيمٌ. (5) يَدْرُسُ سَلِيمٌ فِي الْمَدْرَسَةِ الاِبْتِدَائِيَّةِ. (6) سُومَن مِنْ دِهْلِي.
Ex 2: (1) أَنَا مِنَ الْبَيْتِ (2) وَمَنْ تِلْكَ (3) كَيْفَ حَالُكَ يَا نَبِيلُ (4) مَنْ هٰذَا مَعَكَ (5) هُوَ يَدْرُسُ فِي الْمَدْرَسَةِ (6) هُوَ مِنْ دِهْلِي. (Example: مِنْ أَيْنَ أَنْتَ.)
Ex 3: (1) ب (لجميلة) (2) أ (نبيل) (3) ج (لنبيل) (4) ب (دهلي). Example: ج من البيت.
Ex 4: رَحِيم: مَنْ أَنْتَ؟ رَمِن: أَنَا طَالِبٌ. رَحِيم: مَا اسْمُكَ يَا أَخِي؟ رَمِن: اِسْمِي رَمِنُ. رَحِيم: أَيْنَ تَدْرُسُ؟ رَمِن: أَدْرُسُ فِي الصَّفِّ الثَّامِنِ. Blanks in order: أنا، يا، اسمي، أين، في.
Ex 5: (1) أَنَا مِنَ الْبَيْتِ (2) تِلْكَ صَدِيقَتِي نَبِيلَةُ (3) كَيْفَ حَالُكَ يَا نَبِيلُ (4) هٰذَا أَخِي الصَّغِيرُ (5) هُوَ يَدْرُسُ فِي الْمَدْرَسَةِ الاِبْتِدَائِيَّةِ (6) ذٰلِكَ صَدِيقِي سُومَن.
Ex 7 (saakin letter): خَيْر = ي (example); تِلْك = ل (example); أَنْت = ن; بَيْت = ي; نُور = و; اِسْم = س; كَيْف = ي; يَدْرُس = د; صَبَاح = ا (long vowel alif); مَدْرَسَة = د.
VERIFY with a teacher: the blanks in Ex 2 and Ex 4 were completed from the dialogue (the book has no key); the Ex 7 answer for صَبَاح (alif) and the printed spelling of the Dialogue 2 names (كَبِيتَة) were taken from the scan.`;

const q6 = Q(6);
const lesson6 = {
  no: 6,
  title: L[5][1],
  kind: 'পাঠ 6 · ' + L[5][0],
  context: NOTES6,
  sections: [
    { title: 'The dialogues and notes (pages 31-32)', questions: [
      q6(1, '1', 'Write in Arabic how two Muslims greet each other, and the reply, and give the meaning.', 'Answer: اَلسَّلَامُ عَلَيْكُمْ (peace be upon you); reply وَعَلَيْكُمُ السَّلَامُ (and peace be upon you). Morning greeting: صَبَاحُ الْخَيْرِ (good morning), reply صَبَاحُ النُّورِ.'),
      q6(2, '2', 'What is التاء المربوطة? How is it different from التاء المبسوطة and what does it usually show?', 'Answer: the round ة with two dots above is التاء المربوطة and it usually shows the feminine in nouns and adjectives (مَدْرَسَة، صَدِيقَة). The ordinary ت is التاء المبسوطة.'),
      q6(3, '3', 'In Dialogue 1, who is سَلِيمَةُ and who is نَبِيلَةُ? Where does Jamila come from?', 'Answer: Salima is Jamila\'s sister (أُخْتِي); Nabila is Jamila\'s friend (صَدِيقَتِي). Jamila is from the house (مِنَ الْبَيْتِ).'),
      q6(4, '4', 'In Dialogue 2, answer in Assamese: Who is the small boy with Nabil? Where does he study? Where is Suman from?', 'Answer: the small boy is Nabil\'s younger brother Salim; he studies in the primary school (الْمَدْرَسَةِ الاِبْتِدَائِيَّةِ); Suman, Nabil\'s friend, is from Delhi (دِهْلِي).')
    ] },
    { title: 'Exercise 1: Answer in Arabic (page 32)', questions: [
      q6(5, '1 (1-3)', 'Answer in Arabic: (1) من أين جاءت جميلة؟ (2) ما اسم أخت جميلة؟ (3) نبيلة من هي؟', 'Answer: (1) جَاءَتْ جَمِيلَةُ مِنَ الْبَيْتِ (2) اِسْمُهَا سَلِيمَةُ (3) نَبِيلَةُ صَدِيقَةُ جَمِيلَةَ.'),
      q6(6, '1 (4-6)', 'Answer in Arabic: (4) من هو مع نبيل؟ (5) أين يدرس سليم؟ (6) من أين سومن؟', 'Answer: (4) هُوَ أَخُوهُ الصَّغِيرُ سَلِيمٌ (5) يَدْرُسُ فِي الْمَدْرَسَةِ الاِبْتِدَائِيَّةِ (6) هُوَ مِنْ دِهْلِي.')
    ] },
    { title: 'Exercises 2-5 (pages 33-35)', questions: [
      q6(7, '2', 'Fill each gap with a suitable word: (1) أنا ... البيت (2) و ... ... تلك؟ (3) كيف حالك ... نبيل؟ (4) من ... ... معك؟ (5) هو يدرس ... المدرسة (6) هو ... دهلي', 'Answer: (1) مِنَ (2) وَمَنْ تِلْكَ (3) يَا (4) مَنْ هٰذَا (5) فِي (6) مِنْ.'),
      q6(8, '3', 'Tick the correct statement: (1) سليمة هي أخت (لسهيل / لجميلة / لنبيلة) (2) من قال "أنا بخير"؟ (نبيل / سهيل / جميلة) (3) سليم هو أخ الصغير (لسومن / لكبيتة / لنبيل) (4) سومن هو من (ممبائي / دهلي / غواهاتي)', 'Answer: (1) لجميلة (2) نبيل (3) لنبيل (4) دهلي.'),
      q6(9, '4', 'Complete the dialogue between Rahim and Ramin: رحيم: من أنت؟ رمن: ... طالب. رحيم: ما اسمك ... أخي؟ رمن: ... رمن. رحيم: ... تدرس؟ رمن: أدرس ... الصف الثامن.', 'Answer: أَنَا طَالِبٌ؛ يَا أَخِي؛ اِسْمِي رَمِنُ؛ أَيْنَ تَدْرُسُ؛ أَدْرُسُ فِي الصَّفِّ الثَّامِنِ.'),
      q6(10, '5', 'Arrange the words into a meaningful sentence: (1) البيت . من . أنا (2) صديقتي . نبيلة . تلك (3) يا . حالك . كيف . نبيل (4) الصغير . هذا . أخي (5) يدرس . الابتدائية . هو . المدرسة . في (6) سومن . ذلك . صديقي', 'Answer: (1) أَنَا مِنَ الْبَيْتِ (2) تِلْكَ صَدِيقَتِي نَبِيلَةُ (3) كَيْفَ حَالُكَ يَا نَبِيلُ (4) هٰذَا أَخِي الصَّغِيرُ (5) هُوَ يَدْرُسُ فِي الْمَدْرَسَةِ الاِبْتِدَائِيَّةِ (6) ذٰلِكَ صَدِيقِي سُومَن.')
    ] },
    { title: 'Pronouns (page 35)', questions: [
      q6(11, '6 (1)', 'Write the separate pronouns (الضمير المنفصل) for the 3rd person (غائب), masculine and feminine, singular, dual and plural.', 'Answer: masculine: هُوَ، هُمَا، هُمْ; feminine: هِيَ، هُمَا، هُنَّ.'),
      q6(12, '6 (2)', 'Write the separate and attached pronouns (منفصل / متصل) of the 2nd person (حاضر) and 1st person (متكلم).', 'Answer: 2nd masculine: أَنْتَ / ـكَ، أَنْتُمَا / ـكُمَا، أَنْتُمْ / ـكُمْ; 2nd feminine: أَنْتِ / ـكِ، أَنْتُمَا / ـكُمَا، أَنْتُنَّ / ـكُنَّ; 1st: أَنَا / ـي، نَحْنُ / ـنَا.')
    ] },
    { title: 'Exercises 7-8: Saakin letters and meanings (page 36-37)', questions: [
      q6(13, '7', 'Write the saakin letter in each word, as in the example (خَيْر: ي): أَنْت، نُور، كَيْف، صَبَاح، بَيْت، اِسْم، يَدْرُس، مَدْرَسَة', 'Answer: أَنْت = ن; نُور = و; كَيْف = ي; صَبَاح = ا; بَيْت = ي; اِسْم = س; يَدْرُس = د; مَدْرَسَة = د.'),
      q6(14, '8 (1)', 'Write the Assamese meaning of: تَحِيَّة، تَحَادُث، حِوَار، صَبَاح، الْخَيْر، صَبَاحُ الْخَيْر، النُّور، صَبَاحُ النُّور، مِنْ، أَيْنَ، أَنْتِ، أَنَا', 'Answer: greeting (অভিবাদন); conversation (কথাবাৰ্তা); dialogue (কথোপকথন); morning (ৰাতিপুৱা); good (শুভ); good morning (সুপ্ৰভাত); light (পোহৰ); reply to good morning; from (পৰা); where (ক\'ত); you (f) (তুমি); I (মই).'),
      q6(15, '8 (2)', 'Write the Assamese meaning of: يَا، الْحَمْد، لِلّٰه، بِخَيْر، هٰذَا، مَعَكَ، أَخِي، الصَّغِير، يَدْرُس، هُوَ، فِي، الْمَدْرَسَة، الاِبْتِدَائِيَّة، ذٰلِكَ، كَيْف، حَال', 'Answer: O (হে); praise (প্ৰশংসা); for Allah (আল্লাহৰ বাবে); well (ভালেই); this (m) (এইজন); with you (তোমাৰ লগত); my brother (মোৰ ভাই); the small (সৰু); he studies (তেওঁ পঢ়ে); he (তেওঁ); in (ত); school (বিদ্যালয়); primary (প্ৰাথমিক); that (m) (সেইজন); how (কেনেকুৱা); state (অৱস্থা).')
    ] }
  ]
};

const NOTES7 = `Lesson 7: نشيد قطتي (the song of my cat), textbook pages 38-41. Notes in our own words. Answer in Assamese or simple Arabic; accept Arabic answers with small sign mistakes.

THE POEM (p 38): قِطَّتِي صَغِيرَةٌ، اِسْمُهَا سَمِيرَةُ. ذَيْلُهَا طَوِيلٌ، شَكْلُهَا جَمِيلٌ. لَوْنُهَا أَصْفَرُ، وَجْهُهَا أَسْمَرُ. شَعْرُهَا نَظِيفٌ، لَعِبُهَا لَطِيفٌ.
MEANING: my cat is small, her name is Samira; her tail is long, her shape is beautiful; her colour is yellow, her face is brown; her fur is clean, her play is pleasant.

GRAMMAR: a noun with the attached pronoun ـهَا means "her" (قِطَّتِي my cat; اِسْمُهَا her name; ذَيْلُهَا her tail). The pronoun ـهُ means "his" (اِسْمُهُ his name). The feminine noun قِطَّة takes the feminine pronoun ـهَا. The pattern "noun + pronoun + adjective" is a complete sentence (ذَيْلُهَا طَوِيلٌ). The question word هَلْ asks a yes or no question; the answer begins with نَعَمْ (yes) or لَا (no).

WORD MEANINGS (p 41): نَشِيد song, hymn (গীত); قِطَّة cat (মেকুৰী); ذَيْل tail (নেজ); طَوِيل long (দীঘল); شَكْل shape (আকৃতি); جَمِيل beautiful (ধুনীয়া); لَوْن colour (ৰং); أَصْفَر yellow (হালধীয়া); وَجْه face (মুখ); أَسْمَر brown (মুগা, বাদামী); شَعْر hair or fur (নোম, চুলি); نَظِيف clean (পৰিষ্কাৰ); لَعِب play (খেলা); لَطِيف pleasant (মনোৰম).

ANSWER KEYS: Ex 2: (1) اِسْمُ الْقِطَّةِ سَمِيرَةُ (2) شَكْلُهَا جَمِيلٌ (3) لَوْنُهَا أَصْفَرُ (4) لَا، وَجْهُ الْقِطَّةِ أَسْمَرُ (5) شَعْرُهَا نَظِيفٌ (6) نَعَمْ، لَعِبُ الْقِطَّةِ لَطِيفٌ.
Ex 3 (missing words in order): صَغِيرَةٌ، طَوِيلٌ، جَمِيلٌ، لَوْنُهَا أَصْفَرُ، نَظِيفٌ، لَعِبُهَا.
Ex 4 (ـهُ or ـهَا): (1) اِسْمُهَا زَيْنَب (2) وَابْنُهُ مُهَنْدِسٌ (3) اِسْمُهُ عَبْدُ اللّٰهِ (4) وَأُمُّهَا فِي الْمَطْبَخِ (5) وَأُخْتُهَا مُمَرِّضَةٌ (6) وَأُخْتُهُ مُدَرِّسَةٌ.
Ex 5: (1) نَعَمْ (2) نَعَمْ (3) لَا (4) لَا (5) نَعَمْ (6) نَعَمْ.
Ex 6 text (p 41): اَلنَّظَافَةُ مِنَ الْإِيمَانِ. أَمَرَنَا اللّٰهُ بِالطَّهَارَةِ: طَهَارَةِ النَّفْسِ، وَطَهَارَةِ الْجِسْمِ، وَطَهَارَةِ الثَّوْبِ، وَطَهَارَةِ الْمَكَانِ وَالْمَسْكَنِ. Meaning: cleanliness is part of faith; Allah commanded us purity: purity of the soul, the body, the clothes, the place and the dwelling.
VERIFY with a teacher: the blanks in Ex 3, 4 and 5 were completed by us (no printed key); the sign on لَعِبُهَا (the book prints لِعْبُهَا) and the last item of Ex 4 (أُخْتُهُ, his sister) were read from the scan.`;

const q7 = Q(7);
const lesson7 = {
  no: 7,
  title: L[6][1],
  kind: 'পাঠ 7 · ' + L[6][0],
  context: NOTES7,
  sections: [
    { title: 'The poem and its words (pages 38, 41)', questions: [
      q7(1, '1', 'Recite the poem "نَشِيدُ قِطَّتِي" and give its meaning in Assamese.', 'Answer: my cat is small, her name is Samira; her tail is long, her shape is beautiful; her colour is yellow, her face is brown; her fur is clean, her play is pleasant. Accept the Arabic lines of the poem and a correct Assamese meaning.'),
      q7(2, '2', 'Write the Assamese meaning of: نَشِيد، قِطَّة، ذَيْل، طَوِيل، شَكْل، جَمِيل', 'Answer: song or hymn (গীত); cat (মেকুৰী); tail (নেজ); long (দীঘল); shape (আকৃতি); beautiful (ধুনীয়া).'),
      q7(3, '3', 'Write the Assamese meaning of: لَوْن، أَصْفَر، وَجْه، أَسْمَر، شَعْر، نَظِيف، لَعِب، لَطِيف', 'Answer: colour (ৰং); yellow (হালধীয়া); face (মুখ); brown (মুগা বা বাদামী); hair or fur (নোম, চুলি); clean (পৰিষ্কাৰ); play (খেলা); pleasant (মনোৰম).')
    ] },
    { title: 'Exercise 2: Answer in Arabic (page 39)', questions: [
      q7(4, '2 (1-3)', 'Answer in Arabic: (1) ما اسم القطة؟ (2) القطة، كيف شكلها؟ (3) ما لون القطة؟', 'Answer: (1) اِسْمُ الْقِطَّةِ سَمِيرَةُ (2) شَكْلُهَا جَمِيلٌ (3) لَوْنُهَا أَصْفَرُ.'),
      q7(5, '2 (4-6)', 'Answer in Arabic: (4) هل وجه القطة أصفر؟ (5) كيف شعر القطة؟ (6) هل لعب القطة لطيف؟', 'Answer: (4) لَا، وَجْهُ الْقِطَّةِ أَسْمَرُ (5) شَعْرُهَا نَظِيفٌ (6) نَعَمْ، لَعِبُ الْقِطَّةِ لَطِيفٌ.')
    ] },
    { title: 'Exercise 3: Missing words (page 39)', questions: [
      q7(6, '3', 'Write the missing words in the poem: قطتي ...... / ذيلها ...... / شكلها ...... / ...... أصفر / شعرها ...... / ...... لطيف', 'Answer: صَغِيرَةٌ، طَوِيلٌ، جَمِيلٌ، لَوْنُهَا أَصْفَرُ، نَظِيفٌ، لَعِبُهَا.')
    ] },
    { title: 'Exercise 4: Attached pronouns ـهُ / ـهَا (pages 39-40)', questions: [
      q7(7, '4', 'Fill the gap with ـهُ or ـهَا: (1) هذه البنت طالبة. اسم.... زينب (2) سيد رمن طبيب، وابن.... مهندس (3) هذا الرجل تاجر كبير. اسم.... عبد الله (4) آمنة في الغرفة وأم.... في المطبخ (5) عائشة طبيبة وأخت.... ممرضة (6) رتن هو صديقي وأخت.... مدرسة', 'Answer: (1) اِسْمُهَا (2) ابْنُهُ (3) اِسْمُهُ (4) أُمُّهَا (5) أُخْتُهَا (6) أُخْتُهُ.')
    ] },
    { title: 'Exercise 5: Answer with نعم or لا (page 40)', questions: [
      q7(8, '5', 'Answer with نَعَمْ or لَا: (1) هل أحمد طالب؟ ...، هو طبيب (2) هل اسم القطة سميرة؟ ...، اسمها سميرة (3) هل اسمها زينب؟ ...، اسمها جميلة (4) هل نبيلة طبيبة؟ ...، هي مهندسة (5) هل سيد ربين مدرس؟ ...، هو مدرس (6) هل سُشِيلة طالبة؟ ...، هي طالبة', 'Answer: (1) لَا (2) نَعَمْ (3) لَا (4) لَا (5) نَعَمْ (6) نَعَمْ.')
    ] },
    { title: 'Exercise 6: Reading (page 41)', questions: [
      q7(9, '6', 'Read the passage "النظافة من الإيمان" and give its meaning in Assamese.', 'Answer: cleanliness is part of faith; Allah commanded us purity: purity of the soul, the body, the clothes, the place and the dwelling.'),
      q7(10, '6 (2)', 'What kinds of purity (طهارة) does the passage name?', 'Answer: طَهَارَةُ النَّفْسِ (soul), طَهَارَةُ الْجِسْمِ (body), طَهَارَةُ الثَّوْبِ (clothes), طَهَارَةُ الْمَكَانِ وَالْمَسْكَنِ (place and dwelling).')
    ] }
  ]
};

const NOTES8 = `Lesson 8: بيتي (my house), textbook pages 42-48. Notes in our own words. Answer in Assamese or simple Arabic; accept Arabic answers with small sign mistakes.

THE TEXT (pp 42-43), in short: أَنَا طَالِبٌ لِلصَّفِّ التَّاسِعِ. اِسْمِي سُلَيْمَانُ. وَهٰذَا بَيْتِي. أَمَامَ الْبَيْتِ حَدِيقَةٌ صَغِيرَةٌ وَفِيهَا أَزْهَارٌ مُخْتَلِفَةٌ. هٰذِهِ غُرْفَتِي. فِيهَا بَابٌ وَاسِعٌ وَنَافِذَةٌ كَبِيرَةٌ وَمِرْوَحَةٌ جَمِيلَةٌ. هٰذَا سَرِيرِي وَهٰذَا كُرْسِيِّي وَهٰذَا مَكْتَبِي. قَلَمِي وَكِتَابِي عَلَى الْمَكْتَبِ. وَحَقِيبَتِي تَحْتَ الْمَكْتَبِ وَدَفْتَرِي خَلْفَ الْكِتَابِ. نَافِذَةُ غُرْفَتِي مَفْتُوحَةٌ وَبَابُهَا مَغْلُوقٌ. هٰذِهِ غُرْفَةُ أَخِي وَتِلْكَ غُرْفَةُ أُخْتِي. غُرْفَةُ أَخِي كَبِيرَةٌ وَغُرْفَةُ أُخْتِي صَغِيرَةٌ. غُرْفَةُ أَخِي بِقُرْبِ غُرْفَتِي وَغُرْفَةُ أُخْتِي أَمَامَ الْمَطْبَخِ. تِلْكَ الْغُرْفَةُ الْكَبِيرَةُ لِأَبِي وَأُمِّي. أَنَا أُحِبُّ أَخِي وَأُخْتِي، وَنَحْنُ نَحْتَرِمُ أَبَانَا وَأُمَّنَا.
MEANING: I am a student of class nine, my name is Sulaiman. This is my house. In front of the house there is a small garden with different flowers. This is my room: a wide door, a big window and a beautiful fan. This is my bed, my chair and my table. My pen and book are on the table, my bag is under the table and my notebook is behind the book. The window of my room is open and its door is closed. This is my brother's room and that is my sister's room. My brother's room is big and my sister's is small. My brother's room is near mine and my sister's is in front of the kitchen. That big room is for my father and mother. I love my brother and sister and we respect our father and mother. (Note: the book text says التَّاسِع, ninth, but its Ex 2 example ticks الثَّامِن, eighth; follow the text.)

DEMONSTRATIVES (أسماء الإشارة), p 46. NEAR (للقريب): masculine هٰذَا (sing), هٰذَانِ (dual), هٰؤُلَاءِ (plural); feminine هٰذِهِ, هَاتَانِ, هٰؤُلَاءِ. FAR (للبعيد): masculine ذٰلِكَ, ذَانِكَ, أُولٰئِكَ; feminine تِلْكَ, تَانِكَ, أُولٰئِكَ.

ANSWER KEYS: Ex 1: (1) يَدْرُسُ فِي الصَّفِّ التَّاسِعِ (2) أَمَامَ الْبَيْتِ حَدِيقَةٌ صَغِيرَةٌ (3) نَافِذَةُ الْغُرْفَةِ مَفْتُوحَةٌ (4) قَلَمُ سُلَيْمَانَ عَلَى الْمَكْتَبِ (5) تَحْتَ الْمَكْتَبِ حَقِيبَةٌ (6) الْغُرْفَةُ لِأُخْتِ سُلَيْمَانَ أَمَامَ الْمَطْبَخِ.
Ex 2 (tick): (1) ج حديقة صغيرة (2) أ باب واسع (3) ب خلف الكتاب (4) أ بقرب غرفته.
Ex 3 (opposites): صغيرة ↔ كبيرة (example); فوق ↔ تحت; صباح ↔ مساء; أمام ↔ خلف; قبيح ↔ جميل; نهار ↔ ليل; مفتوح ↔ مغلوق; بعيد ↔ قريب; واسع ↔ ضيق.
Ex 4: هٰذِهِ غُرْفَةُ أَخِي وَتِلْكَ غُرْفَةُ أُخْتِي. غُرْفَةُ أَخِي كَبِيرَةٌ وَغُرْفَةُ أُخْتِي صَغِيرَةٌ. غُرْفَةُ أَخِي بِقُرْبِ غُرْفَتِي وَغُرْفَةُ أُخْتِي أَمَامَ الْمَطْبَخِ. تِلْكَ الْغُرْفَةُ الْكَبِيرَةُ لِأَبِي وَأُمِّي. أَنَا أُحِبُّ أَخِي وَأُخْتِي. وَنَحْنُ نَحْتَرِمُ أَبَانَا وَأُمَّنَا.
Ex 5 (match): في الحديقة = أزهار مختلفة; باب الغرفة = واسع; مروحة الغرفة = جميلة; نافذة الغرفة = كبيرة; الغرفة لأخت سليمان = أمام المطبخ.
Ex 7 reading (p 47): (أ) فِي بَيْتِي أَبِي وَأُمِّي. بَيْتُ عَمِّي جَدِيدٌ. بَيْتُ خَالِي وَاسِعٌ. بَيْتُ خَالَتِي طَرَفَ شَارِعٍ. بَيْتُ جَدِّي جَمِيلٌ. (ب) Question and answer: ما اسمك؟ اسمي راجيب. كيف أنت؟ أنا طيب، الحمد لله. ما في يدك؟ في يدي محفظة. ما في محفظتك؟ كتاب وقلم وكراسة. إلى أين أنت ذاهب؟ أنا ذاهب إلى المدرسة. متى امتحانك؟ امتحاني بعد ثلاثة أيام. أي شيء هذا؟ هذه تذكرة الامتحان. إلى اللقاء، مع السلامة.
Ex 8 meanings: طَالِب student (ছাত্ৰ); الصَّفّ class (শ্ৰেণী); الثَّامِن eighth (অষ্টম); أَمَام in front (সন্মুখত); حَدِيقَة garden (বাগিচা); صَغِيرَة small (সৰু); فِيهَا in it (তাত); أَزْهَار flowers (ফুলবোৰ); مُخْتَلِفَة different (নানাধৰণৰ); غُرْفَتِي my room (মোৰ কোঠা); بَاب door (দুৱাৰ); وَاسِع wide (আহল-বহল); نَافِذَة window (খিৰিকী); كَبِيرَة big (ডাঙৰ); مِرْوَحَة fan (বিচনী); جَمِيلَة beautiful (ধুনীয়া); سَرِيرِي my bed; كُرْسِيِّي my chair; مَكْتَبِي my table; قَلَمِي my pen; كِتَابِي my book; عَلَى on; حَقِيبَتِي my bag; تَحْت under; دَفْتَرِي my notebook; خَلْف behind; مَفْتُوحَة open; مَغْلُوق closed; أُخْتِي my sister; بِقُرْب near; الْمَطْبَخ kitchen; أَبِي my father; أُمِّي my mother; أُحِبُّ I love; نَحْتَرِمُ we respect; أَبَانَا our father; أُمَّنَا our mother.
VERIFY with a teacher: class nine (text) against class eight (Ex 2 example and the word list); the answers of Ex 4 were rebuilt from the passage; the opposites of Ex 3 are the standard pairs.`;

const q8 = Q(8);
const lesson8 = {
  no: 8,
  title: L[7][1],
  kind: 'পাঠ 8 · ' + L[7][0],
  context: NOTES8,
  sections: [
    { title: 'The lesson text (pages 42-43)', questions: [
      q8(1, '1', 'Read the lesson "بيتي" and give its meaning in Assamese.', 'Answer: Sulaiman, a student of class nine, describes his house: a small garden with different flowers in front, his room with a wide door, big window, beautiful fan, bed, chair and table; the pen and book on the table, the bag under it, the notebook behind the book; the open window and closed door; his brother\'s and sister\'s rooms; his love for brother and sister and respect for his father and mother.'),
      q8(2, '2', 'Where are these things in Sulaiman\'s room: قلمه، كتابه، حقيبته، دفتره؟', 'Answer: his pen and book are on the table (عَلَى الْمَكْتَبِ); his bag is under the table (تَحْتَ الْمَكْتَبِ); his notebook is behind the book (خَلْفَ الْكِتَابِ).')
    ] },
    { title: 'Exercise 1: Answer in Arabic (page 43)', questions: [
      q8(3, '1 (1-3)', 'Answer in Arabic: (1) في أي صف يدرس سليمان؟ (2) ما هي أمام البيت؟ (3) كيف نافذة الغرفة؟', 'Answer: (1) يَدْرُسُ فِي الصَّفِّ التَّاسِعِ (2) أَمَامَ الْبَيْتِ حَدِيقَةٌ صَغِيرَةٌ (3) نَافِذَةُ الْغُرْفَةِ مَفْتُوحَةٌ.'),
      q8(4, '1 (4-6)', 'Answer in Arabic: (4) أين قلم سليمان؟ (5) ما هي تحت المكتب؟ (6) أين الغرفة لأخت سليمان؟', 'Answer: (4) قَلَمُ سُلَيْمَانَ عَلَى الْمَكْتَبِ (5) تَحْتَ الْمَكْتَبِ حَقِيبَةٌ (6) الْغُرْفَةُ لِأُخْتِ سُلَيْمَانَ أَمَامَ الْمَطْبَخِ.')
    ] },
    { title: 'Exercise 2: Tick the correct statement (pages 43-44)', questions: [
      q8(5, '2', 'Choose the right option: (1) أمام البيت (حديقة كبيرة / حديقة كثيرة / حديقة صغيرة) (2) في الغرفة (باب واسع / باب جميل / باب ضيق) (3) دفتر سليمان (على الكتاب / خلف الكتاب / أمام الكتاب) (4) الغرفة لأخ سليمان (بقرب غرفته / ببعد غرفته / بيمين غرفته)', 'Answer: (1) حديقة صغيرة (2) باب واسع (3) خلف الكتاب (4) بقرب غرفته.')
    ] },
    { title: 'Exercise 3: Opposites (page 45)', questions: [
      q8(6, '3', 'Write the opposite of each word, as in the example (صغيرة ↔ كبيرة): فوق، صباح، أمام، قبيح، نهار، مفتوح، بعيد، واسع', 'Answer: فوق ↔ تحت; صباح ↔ مساء; أمام ↔ خلف; قبيح ↔ جميل; نهار ↔ ليل; مفتوح ↔ مغلوق; بعيد ↔ قريب; واسع ↔ ضيق.')
    ] },
    { title: 'Exercise 4: Fill the gaps from the text (page 45)', questions: [
      q8(7, '4', 'Complete the sentences: هذا ... أخي و ... غرفة أختي. غرفة أخي ... و غرفة ... صغيرة. ... أنا أحب ... و أختي. و ... نحترم ... و أمنا.', 'Answer: هٰذِهِ غُرْفَةُ أَخِي وَتِلْكَ غُرْفَةُ أُخْتِي. غُرْفَةُ أَخِي كَبِيرَةٌ وَغُرْفَةُ أُخْتِي صَغِيرَةٌ. أَنَا أُحِبُّ أَخِي وَأُخْتِي. وَنَحْنُ نَحْتَرِمُ أَبَانَا وَأُمَّنَا.')
    ] },
    { title: 'Exercise 5: Match the sentence parts (page 46)', questions: [
      q8(8, '5', 'Match the parts of column الف with column ب: في الحديقة / باب الغرفة / مروحة الغرفة / نافذة الغرفة / الغرفة لأخت سليمان with أزهار مختلفة / واسع / جميلة / كبيرة / أمام المطبخ.', 'Answer: في الحديقة أزهار مختلفة؛ باب الغرفة واسع؛ مروحة الغرفة جميلة؛ نافذة الغرفة كبيرة؛ الغرفة لأخت سليمان أمام المطبخ.')
    ] },
    { title: 'Demonstrative nouns (page 46)', questions: [
      q8(9, '6 (1)', 'What are أسماء الإشارة للقريب? Write them for masculine and feminine, singular, dual and plural.', 'Answer: masculine: هٰذَا، هٰذَانِ، هٰؤُلَاءِ; feminine: هٰذِهِ، هَاتَانِ، هٰؤُلَاءِ.'),
      q8(10, '6 (2)', 'What are أسماء الإشارة للبعيد? Write them for masculine and feminine, singular, dual and plural.', 'Answer: masculine: ذٰلِكَ، ذَانِكَ، أُولٰئِكَ; feminine: تِلْكَ، تَانِكَ، أُولٰئِكَ.')
    ] },
    { title: 'Exercise 7: Reading (page 47)', questions: [
      q8(11, '7 (أ)', 'Read and give the meaning: في بيتي أبي وأمي. بيت عمي جديد. بيت خالي واسع. بيت جدي جميل.', 'Answer: in my house are my father and mother; my paternal uncle\'s house is new; my maternal uncle\'s house is wide; my grandfather\'s house is beautiful.'),
      q8(12, '7 (ب)', 'Read the questions and answers, then answer: ما اسمك؟ كيف أنت؟ ما في يدك؟ إلى أين أنت ذاهب؟ متى امتحانك؟', 'Answer: اِسْمِي ... (my name is ...); أَنَا طَيِّبٌ، الْحَمْدُ لِلّٰهِ; فِي يَدِي مِحْفَظَةٌ; أَنَا ذَاهِبٌ إِلَى الْمَدْرَسَةِ; اِمْتِحَانِي بَعْدَ ثَلَاثَةِ أَيَّامٍ.')
    ] },
    { title: 'Exercise 8: Word meanings (page 48)', questions: [
      q8(13, '8 (1)', 'Write the Assamese meaning of: طَالِب، الصَّفّ، الثَّامِن، أَمَام، حَدِيقَة، صَغِيرَة، فِيهَا، أَزْهَار، مُخْتَلِفَة، غُرْفَتِي، بَاب، وَاسِع', 'Answer: student (ছাত্ৰ); class (শ্ৰেণী); eighth (অষ্টম); in front (সন্মুখত); garden (বাগিচা); small (সৰু); in it (তাত); flowers (ফুলবোৰ); different (নানাধৰণৰ); my room (মোৰ কোঠা); door (দুৱাৰ); wide (আহল-বহল).'),
      q8(14, '8 (2)', 'Write the Assamese meaning of: نَافِذَة، مِرْوَحَة، سَرِيرِي، كُرْسِيِّي، مَكْتَبِي، تَحْت، خَلْف، مَفْتُوحَة، مَغْلُوق، بِقُرْب، الْمَطْبَخ، أُحِبُّ، نَحْتَرِمُ', 'Answer: window (খিৰিকী); fan (বিচনী); my bed (মোৰ বিছনা); my chair (মোৰ চকী); my table (মোৰ টেবুল); under (তলত); behind (পিছফালে); open (খোলা); closed (বন্ধ); near (ওচৰত); kitchen (পাকঘৰ); I love (মই ভাল পাওঁ); we respect (আমি শ্ৰদ্ধা কৰোঁ).')
    ] }
  ]
};

const NOTES9 = `Lesson 9: مبينة والعصفور (Mubina and the sparrow), textbook pages 49-54. Notes in our own words. Answer in Assamese or simple Arabic; accept Arabic answers with small sign mistakes.

THE STORY (pp 49-50): مُبِينَةُ طِفْلَةٌ صَغِيرَةٌ وَبَيْتُهَا فِي مَدِينَةِ دُهُوبْرِي. أَمَامَ بَيْتِهَا بِرْكَةٌ وَجُنَيْنَةٌ. فِي الْبِرْكَةِ سَمَكٌ وَفِي الْجُنَيْنَةِ شَجَرَةٌ عَلَيْهَا عُصْفُورٌ. جَاءَتْ مُبِينَةُ إِلَى الشَّجَرَةِ وَرَأَتِ الْعُصْفُورَ. الْعُصْفُورُ نَظَرَ إِلَيْهَا وَقَالَ: لِي صَوْتٌ جَمِيلٌ وَغِنَاءٌ حُلْوٌ، لِي جَنَاحٌ رَقِيقٌ، أَطِيرُ بِالْجَنَاحِ فِي الْفَضَاءِ، أَنَا طَائِرٌ حُرٌّ، الْحُرِّيَّةُ مَحْبُوبَةٌ لِي. مُبِينَةُ: عِنْدِي قَفَصٌ جَمِيلٌ، الْقَفَصُ مِنْ ذَهَبٍ، وَطَعَامٌ لَذِيذٌ وَمَاءٌ عَذْبٌ، فَتَعَالَ يَا عُصْفُورُ وَادْخُلِ الْقَفَصَ، الْقَفَصُ بَيْتٌ لَطِيفٌ لَكَ، وَعِشْ فِي هٰذَا الْبَيْتِ اللَّطِيفِ. الْعُصْفُورُ: لَا يَا حَبِيبَتِي، الْعُشُّ لِي بَيْتٌ حَسَنٌ، أَنَا أَدْخُلُ الْعُشَّ وَأَخْرُجُ مِنْهُ بِحُرِّيَّةٍ، وَالْقَفَصُ لِي مَحْبِسٌ، فَعَفْوًا يَا حَبِيبَتِي، أَنَا أَبْنِي عُشِّي وَأَنَا مَسْرُورٌ.
MEANING: Mubina is a small girl, her house is in the city of Dhubri. In front is a pond and a small garden; fish in the pond, a tree in the garden with a sparrow on it. Mubina came and saw the sparrow. The sparrow said: I have a beautiful voice and sweet song and a delicate wing, I fly in the sky, I am a free bird, freedom is dear to me. Mubina offered a beautiful golden cage, tasty food and sweet water. The sparrow refused: the nest is my good home, I enter and leave it freely, the cage is a prison for me; forgive me dear, I build my nest and I am happy.

HARF JARR (حروف الجرّ, p 53): ب with, by (দ্বাৰা, সৈতে, ত): كَتَبْتُ بِالْقَلَمِ; كَ like (নিচিনা): خَدُّهَا كَالْوَرْدِ; لِ for (বাবে): الْغُرْفَةُ لِأَخِي; مِنْ from (পৰা): جَاءَتْ مِنَ الْبَيْتِ; فِي in (ভিতৰত): أُمُّكَ فِي الْمَطْبَخِ; عَلَى on (ওপৰত): الْكِتَابُ عَلَى الطَّاوِلَةِ; إِلَى to (লৈ): ذَهَبْتُ إِلَى السُّوقِ.
PRONOUNS (p 53): separate with طالب: هُوَ طَالِبٌ، هِيَ طَالِبَةٌ، أَنْتَ طَالِبٌ، أَنْتِ طَالِبَةٌ، أَنَا طَالِبٌ، أَنَا طَالِبَةٌ; plural: هُمْ طُلَّابٌ، هُنَّ طَالِبَاتٌ، أَنْتُمْ طُلَّابٌ، أَنْتُنَّ طَالِبَاتٌ، نَحْنُ طُلَّابٌ، نَحْنُ طَالِبَاتٌ. Attached with بَيْت: بَيْتُهُ، بَيْتُهَا، بَيْتُكَ، بَيْتُكِ، بَيْتِي، بَيْتُهُمْ، بَيْتُهُنَّ، بَيْتُكُمْ، بَيْتُكُنَّ، بَيْتُنَا.

ANSWER KEYS: Ex 1: (1) تَسْكُنُ مُبِينَةُ فِي مَدِينَةِ دُهُوبْرِي (2) أَمَامَ بَيْتِ مُبِينَةَ بِرْكَةٌ وَجُنَيْنَةٌ (3) الْعُصْفُورُ عَلَى الشَّجَرَةِ (4) يَطِيرُ الْعُصْفُورُ بِالْجَنَاحِ فِي الْفَضَاءِ (5) قَالَ هٰذَا الْعُصْفُورُ (6) الْقَفَصُ جَمِيلٌ وَمِنْ ذَهَبٍ (7) الْعُشُّ بَيْتٌ حَسَنٌ لِلْعُصْفُورِ (8) الْقَفَصُ مَحْبِسٌ لِلْعُصْفُورِ.
Ex 2 (corrected sentences): (1) مُبِينَةُ طِفْلَةٌ صَغِيرَةٌ (2) وَفِي الْبِرْكَةِ سَمَكٌ (3) جَاءَتْ مُبِينَةُ إِلَى الشَّجَرَةِ وَرَأَتِ الْعُصْفُورَ (4) صَوْتُ الْعُصْفُورِ جَمِيلٌ (5) الْعُصْفُورُ يَدْخُلُ الْعُشَّ بِحُرِّيَّةٍ (6) الْعُصْفُورُ يَبْنِي عُشَّهُ فَهُوَ مَسْرُورٌ.
Ex 3 (synonyms): جميل = حسن; بيت = دار; طالب = تلميذ; حلو = عذب. (طفلة has no partner in the list.)
Ex 4 (arrange): (1) أَمَامَ بَيْتِهَا بِرْكَةٌ وَجُنَيْنَةٌ (2) جَاءَتْ مُبِينَةُ إِلَى الشَّجَرَةِ (3) الْقَفَصُ بَيْتٌ لَطِيفٌ لَكَ (4) الْعُشُّ لِي بَيْتٌ حَسَنٌ (5) أَنَا أَبْنِي عُشِّي وَأَنَا مَسْرُورٌ.
Ex 5 (add ال): الْجَمِيلُ، الْبَيْتُ، الْقَفَصُ، اللَّطِيفُ، الْعُشُّ، الْقَلَمُ، الْبِرْكَةُ، السَّمَكُ، الطَّائِرُ. (ل in اللَّطِيفُ, س in السَّمَكُ and ط in الطَّائِرُ are sun letters, so the next letter is doubled.)
Ex 6 reading: حَيَاتُهُ مَحْبُوبَةٌ لَهُ؛ حَيَاتُهَا مَحْبُوبَةٌ لَهَا؛ حَيَاتُكَ مَحْبُوبَةٌ لَكَ؛ حَيَاتُكِ مَحْبُوبَةٌ لَكِ؛ حَيَاتِي مَحْبُوبَةٌ لِي؛ حَيَاتُنَا مَحْبُوبَةٌ لَنَا.
Ex 7 sentence: اَلْحُرِّيَّةُ مَحْبُوبَةٌ لِكُلِّ حَيَوَانٍ = freedom is dear to every animal.
Ex 10 meanings (Assamese, p 54): طِفْلَة child (girl) শিশু; صَغِيرَة small সৰু; مَدِينَة city নগৰ; بِرْكَة pond পুখুৰী; جُنَيْنَة small garden বাগিচা; سَمَك fish মাছ; شَجَرَة tree গছ; عُصْفُور sparrow চৰাই; جَاءَتْ she came; رَأَتْ she saw; نَظَرَ he looked; لِي I have; صَوْت sound; جَمِيل beautiful; غِنَاء song; حُلْو sweet; جَنَاح wing; رَقِيق thin; الْفَضَاء space; أَطِيرُ I fly; طَائِر bird; حُرّ free; الْحُرِّيَّة freedom; مَحْبُوبَة dear; عِنْدِي I have; قَفَص cage; ذَهَب gold; طَعَام food; لَذِيذ tasty; مَاء water; عَذْب sweet; تَعَالَ come; اُدْخُلْ enter; عِشْ live; الْعُشّ nest; حَبِيبَتِي my dear; حَسَن good; أَخْرُجُ I go out; مَحْبِس prison; عَفْوًا pardon; أَبْنِي I build; مَسْرُور happy.
VERIFY with a teacher: Ex 3 has one extra word (طفلة) with no partner; the answers of Ex 1 (6) (the word كيف هذا القفص asks the quality of the cage) and Ex 5 (the sun letters) were derived by us; the printed spelling دُهُوبُرِي of the city name was read from the scan.`;

const q9 = Q(9);
const lesson9 = {
  no: 9,
  title: L[8][1],
  kind: 'পাঠ 9 · ' + L[8][0],
  context: NOTES9,
  sections: [
    { title: 'The story (pages 49-50)', questions: [
      q9(1, '1', 'Read the story "مبينة والعصفور" and give its meaning in Assamese.', 'Answer: Mubina, a small girl of Dhubri, sees a sparrow on a tree in her garden. The sparrow says it has a beautiful voice and wing and loves freedom. Mubina offers a golden cage, food and water, but the sparrow refuses because the cage is a prison for him and his nest is his home where he is happy.'),
      q9(2, '2', 'What did the sparrow say about itself and about the cage?', 'Answer: لِي صَوْتٌ جَمِيلٌ، غِنَاءٌ حُلْوٌ، جَنَاحٌ رَقِيقٌ، أَنَا طَائِرٌ حُرٌّ، الْحُرِّيَّةُ مَحْبُوبَةٌ لِي; the cage is a prison (مَحْبِسٌ) and the nest is a good home.')
    ] },
    { title: 'Exercise 1: Answer in Arabic (page 50)', questions: [
      q9(3, '1 (1-4)', 'Answer in Arabic: (1) في أي مدينة تسكن مبينة؟ (2) ما هي أمام بيت مبينة؟ (3) العصفور أين هو؟ (4) أين العصفور يطير بالجناح؟', 'Answer: (1) فِي مَدِينَةِ دُهُوبْرِي (2) بِرْكَةٌ وَجُنَيْنَةٌ (3) الْعُصْفُورُ عَلَى الشَّجَرَةِ (4) يَطِيرُ فِي الْفَضَاءِ.'),
      q9(4, '1 (5-8)', 'Answer in Arabic: (5) "الحرية محبوبة لي" من قال هذا؟ (6) القفص كيف هذا؟ (7) لمن العش بيت حسن؟ (8) ما هو محبس للعصفور؟', 'Answer: (5) قَالَ الْعُصْفُورُ (6) جَمِيلٌ وَمِنْ ذَهَبٍ (7) لِلْعُصْفُورِ (8) الْقَفَصُ.')
    ] },
    { title: 'Exercise 2: Correct the sentences (pages 50-51)', questions: [
      q9(5, '2', 'Correct the wrong sentences: (1) مبينة طفلة كبيرة (2) وفي البركة طائر (3) جاءت مبينة إلى البركة ورأت العصفور (4) صوت العصفور خشن (5) العصفور لا يدخل العش بحرية (6) العصفور يبني عشه فليس هو مسرورا', 'Answer: (1) مُبِينَةُ طِفْلَةٌ صَغِيرَةٌ (2) وَفِي الْبِرْكَةِ سَمَكٌ (3) جَاءَتْ مُبِينَةُ إِلَى الشَّجَرَةِ وَرَأَتِ الْعُصْفُورَ (4) صَوْتُ الْعُصْفُورِ جَمِيلٌ (5) الْعُصْفُورُ يَدْخُلُ الْعُشَّ بِحُرِّيَّةٍ (6) الْعُصْفُورُ يَبْنِي عُشَّهُ فَهُوَ مَسْرُورٌ.')
    ] },
    { title: 'Exercises 3-4: Synonyms and sentence order (page 51)', questions: [
      q9(6, '3', 'Write the synonym of each word: جميل، بيت، طالب، حلو', 'Answer: جَمِيلٌ = حَسَنٌ; بَيْتٌ = دَارٌ; طَالِبٌ = تِلْمِيذٌ; حُلْوٌ = عَذْبٌ.'),
      q9(7, '4', 'Arrange the words into a sentence: (1) بركة . أمام . و . جنينة . بيتها (2) مبينة . الشجرة . جاءت . إلى (3) بيت . لك . القفص . لطيف (4) لي . بيت . حسن . العش (5) أبني . مسرور . أنا . عشي . أنا . و', 'Answer: (1) أَمَامَ بَيْتِهَا بِرْكَةٌ وَجُنَيْنَةٌ (2) جَاءَتْ مُبِينَةُ إِلَى الشَّجَرَةِ (3) الْقَفَصُ بَيْتٌ لَطِيفٌ لَكَ (4) الْعُشُّ لِي بَيْتٌ حَسَنٌ (5) أَنَا أَبْنِي عُشِّي وَأَنَا مَسْرُورٌ.')
    ] },
    { title: 'Exercise 5: Add ال (page 52)', questions: [
      q9(8, '5', 'Add ال with the signs, as in the example (صَوْتٌ = الصَّوْتُ): جَمِيلٌ، بَيْتٌ، قَفَصٌ، لَطِيفٌ، عُشٌّ، قَلَمٌ، بِرْكَةٌ، سَمَكٌ، طَائِرٌ', 'Answer: الْجَمِيلُ، الْبَيْتُ، الْقَفَصُ، اللَّطِيفُ، الْعُشُّ، الْقَلَمُ، الْبِرْكَةُ، السَّمَكُ، الطَّائِرُ.')
    ] },
    { title: 'Exercises 6-7: Reading and handwriting (page 52)', questions: [
      q9(9, '6', 'Read and give the meaning: حَيَاتُهُ مَحْبُوبَةٌ لَهُ، حَيَاتُهَا مَحْبُوبَةٌ لَهَا، حَيَاتُكَ مَحْبُوبَةٌ لَكَ، حَيَاتِي مَحْبُوبَةٌ لِي، حَيَاتُنَا مَحْبُوبَةٌ لَنَا', 'Answer: his life is dear to him; her life is dear to her; your life is dear to you; my life is dear to me; our life is dear to us.'),
      q9(10, '7', 'Write the sentence in good handwriting and give its meaning: اَلْحُرِّيَّةُ مَحْبُوبَةٌ لِكُلِّ حَيَوَانٍ', 'Answer: freedom is dear to every animal. The student copies the sentence with all signs.')
    ] },
    { title: 'Exercise 8: Harf jarr (page 53)', questions: [
      q9(11, '8', 'Name the harf jarr (حرف جرّ) letters in the table, give the meaning of each in Assamese and use two of them in sentences.', 'Answer: ب (দ্বাৰা, সৈতে, ত) كَتَبْتُ بِالْقَلَمِ; كَ (নিচিনা) خَدُّهَا كَالْوَرْدِ; لِ (বাবে) الْغُرْفَةُ لِأَخِي; مِنْ (পৰা) جَاءَتْ مِنَ الْبَيْتِ; فِي (ভিতৰত) أُمُّكَ فِي الْمَطْبَخِ; عَلَى (ওপৰত) الْكِتَابُ عَلَى الطَّاوِلَةِ; إِلَى (লৈ) ذَهَبْتُ إِلَى السُّوقِ.')
    ] },
    { title: 'Exercise 9: Pronouns (page 53)', questions: [
      q9(12, '9 (1)', 'Write the separate pronouns with طالب or طالبة for all persons, singular and plural.', 'Answer: هُوَ طَالِبٌ، هِيَ طَالِبَةٌ، أَنْتَ طَالِبٌ، أَنْتِ طَالِبَةٌ، أَنَا طَالِبٌ، أَنَا طَالِبَةٌ؛ هُمْ طُلَّابٌ، هُنَّ طَالِبَاتٌ، أَنْتُمْ طُلَّابٌ، أَنْتُنَّ طَالِبَاتٌ، نَحْنُ طُلَّابٌ، نَحْنُ طَالِبَاتٌ.'),
      q9(13, '9 (2)', 'Write بَيْت with the attached pronouns: his, her, your (m), your (f), my, their (m), their (f), your (m pl), your (f pl), our.', 'Answer: بَيْتُهُ، بَيْتُهَا، بَيْتُكَ، بَيْتُكِ، بَيْتِي، بَيْتُهُمْ، بَيْتُهُنَّ، بَيْتُكُمْ، بَيْتُكُنَّ، بَيْتُنَا.')
    ] },
    { title: 'Exercise 10: Word meanings (page 54)', questions: [
      q9(14, '10 (1)', 'Write the Assamese meaning of: طِفْلَة، صَغِيرَة، مَدِينَة، بِرْكَة، جُنَيْنَة، سَمَك، شَجَرَة، عُصْفُور، الْحُرِّيَّة، مَحْبُوبَة، قَفَص، ذَهَب', 'Answer: child (শিশু); small (সৰু); city (নগৰ); pond (পুখুৰী); small garden (বাগিচা); fish (মাছ); tree (গছ); sparrow (চৰাই); freedom (স্বাধীনতা); dear (প্ৰিয়); cage (পিঞ্জৰা); gold (সোণ).'),
      q9(15, '10 (2)', 'Write the Assamese meaning of: صَوْت، غِنَاء، جَنَاح، الْفَضَاء، طَائِر، حُرّ، طَعَام، لَذِيذ، عَذْب، تَعَالَ، الْعُشّ، مَحْبِس، عَفْوًا، مَسْرُور', 'Answer: sound (শব্দ); song (গীত, গান); wing (ডেউকা); space (শূন্য, আকাশ); bird (চৰাই, পখী); free (স্বাধীন); food (খাদ্য বস্তু); tasty (সুস্বাদু); sweet water (মিঠা, নিৰ্মল); come (আহা); nest (চৰাইৰ বাহ); prison (বন্দীশাল); pardon (ক্ষমা কৰা); happy (সুখী).')
    ] }
  ]
};

const NOTES10 = `Lesson 10: أمينة وأمها (Amina and her mother), textbook pages 55-63. Notes in our own words. Answer in Assamese or simple Arabic; accept Arabic answers with small sign mistakes.

THE STORY (p 55): أَمِينَةُ بِنْتٌ جَمِيلَةٌ تَدْرُسُ فِي الصَّفِّ التَّاسِعِ. إِنَّهَا طَالِبَةٌ مُجْتَهِدَةٌ وَمُطِيعَةٌ إِلَى وَالِدَيْهَا. يَوْمًا عَادَتْ أَمِينَةُ مِنَ الْمَدْرَسَةِ فَوَجَدَتْ أُمَّهَا تُنَظِّفُ الْبَيْتَ وَتُحَضِّرُ الْغَدَاءَ، وَكَانَتِ الْأُمُّ تَعْبَةً. أَسْرَعَتْ أَمِينَةُ إِلَى غُرْفَتِهَا وَوَضَعَتِ الْحَقِيبَةَ وَلَبِسَتْ ثِيَابَ الْبَيْتِ وَقَالَتْ: أَنَا أُسَاعِدُكِ يَا أُمِّي. فَقَالَتِ الْأُمُّ: أَنْتِ صَغِيرَةٌ يَا أَمِينَةُ. فَقَالَتْ أَمِينَةُ: سَأُحَاوِلُ يَا أُمِّي. وَمَدَّتِ الْغِطَاءَ النَّظِيفَ فَوْقَ الْمَائِدَةِ وَوَضَعَتِ الْكَرَاسِيَّ حَوْلَهَا بِنِظَامٍ ثُمَّ رَتَّبَتِ الْأَطْبَاقَ وَأَحْضَرَتِ الْخُبْزَ وَالْإِدَامَ وَالْمَاءَ. دَخَلَتِ الْأُمُّ غُرْفَةَ الطَّعَامِ وَفَرِحَتْ لِعَمَلِهَا وَشَكَرَتْهَا عَلَى نَشَاطِهَا وَمُسَاعَدَتِهَا.
MEANING: Amina is a beautiful girl of class nine, a hard-working and obedient student. One day she came home from school and found her tired mother cleaning the house and preparing lunch. She hurried to her room, put down her bag, put on house clothes and offered to help. Her mother said she was small; Amina said she would try. She spread the clean cloth over the table, placed the chairs around it neatly, arranged the plates and brought bread, curry and water. Her mother entered the dining room, was happy with her work and thanked her for her energy and help.

GRAMMAR (عند, to have): عِنْدِي (I have), عِنْدَنَا (we), عِنْدَكَ (you m), عِنْدَكِ (you f), عِنْدَهُ (he), عِنْدَهَا (she), عِنْدَكُمْ (you m pl), عِنْدَكُنَّ (you f pl), عِنْدَهُمْ (they m), عِنْدَهُنَّ (they f). To say "I do not have" use لَيْسَ عِنْدِي.

NUMBERS 0-10 (p 60): masculine (with a plural noun): صِفْرٌ، وَاحِدٌ/أَحَدٌ، اِثْنَانِ، ثَلَاثَةٌ، أَرْبَعَةٌ، خَمْسَةٌ، سِتَّةٌ، سَبْعَةٌ، ثَمَانِيَةٌ، تِسْعَةٌ، عَشَرَةٌ (e.g. ثَلَاثَةُ طُلَّابٍ). Feminine: وَاحِدَةٌ/إِحْدَى، اِثْنَتَانِ، ثَلَاثٌ، أَرْبَعٌ، خَمْسٌ، سِتٌّ، سَبْعٌ، ثَمَانٍ/ثَمَانِي، تِسْعٌ، عَشْرٌ (e.g. ثَلَاثُ طَالِبَاتٍ). Note: the number takes the OPPOSITE gender of the counted noun (3 to 10).

SINGULAR AND PLURAL (p 59): أَخ إِخْوَة; أُخْت أَخَوَات; اِسْم أَسْمَاء; مَكْتَب مَكَاتِب; كِتَاب كُتُب; مَدْرَسَة مَدَارِس; مَدِينَة مُدُن; تَاجِر تُجَّار; عَالِم عُلَمَاء; دَرْس دُرُوس; قَلَم أَقْلَام; زَمِيل زُمَلَاء; صَدِيق أَصْدِقَاء; رَجُل رِجَال; اِمْرَأَة نِسَاء; وَلَد أَوْلَاد; اِبْن أَبْنَاء; طِفْل أَطْفَال; أُمّ أُمَّهَات; أَب آبَاء; مُدَرِّس مُدَرِّسُونَ; فَلَّاح فَلَّاحُونَ.

HADITH (p 62): عَنْ أَنَسٍ رَضِيَ اللّٰهُ عَنْهُ قَالَ قَالَ رَسُولُ اللّٰهِ ﷺ: فَلَا يَغْرِسُ الْمُسْلِمُ غَرْسًا فَيَأْكُلَ مِنْهُ إِنْسَانٌ وَلَا دَابَّةٌ وَلَا طَيْرٌ إِلَّا كَانَ لَهُ صَدَقَةً إِلَى يَوْمِ الْقِيَامَةِ (البخاري). Meaning: no Muslim plants a tree from which a person, an animal or a bird eats except that it is a charity (sadaqa) for him until the Day of Resurrection.

ANSWER KEYS: Ex 1: (1) تَدْرُسُ فِي الصَّفِّ التَّاسِعِ (2) هِيَ طَالِبَةٌ مُجْتَهِدَةٌ (3) عَادَتْ مِنَ الْمَدْرَسَةِ (4) أَسْرَعَتْ إِلَى غُرْفَتِهَا (5) لَبِسَتْ ثِيَابَ الْبَيْتِ (6) when Amina said "I will help you" (7) مَدَّتِ الْغِطَاءَ النَّظِيفَ (8) وَضَعَتْهَا حَوْلَ الْمَائِدَةِ بِنِظَامٍ (9) عَلَى نَشَاطِهَا وَمُسَاعَدَتِهَا.
Ex 3: (1) مُطِيعَةٌ (2) تَعْبَةً (3) طَالِبٌ (4) هٰؤُلَاءِ (5) فِي.
Ex 4: (1) تَدْرُسُ أَمِينَةُ فِي الصَّفِّ التَّاسِعِ (2) عَادَتْ أَمِينَةُ مِنَ الْمَدْرَسَةِ يَوْمًا (3) وَقَالَتْ أَنَا أُسَاعِدُكِ يَا أُمِّي (4) وَوَضَعَتِ الْكَرَاسِيَّ حَوْلَهَا بِنِظَامٍ (5) دَخَلَتِ الْأُمُّ غُرْفَةَ الطَّعَامِ.
Ex 5 pattern with عِنْد (examples): أَنْتَ عِنْدَكَ كِتَابٌ مُفِيدٌ; أَنْتِ عِنْدَكِ; هُوَ عِنْدَهُ; هِيَ عِنْدَهَا; أَنْتُمْ عِنْدَكُمْ قَلَمٌ جَمِيلٌ; أَنْتُنَّ عِنْدَكُنَّ; هُمْ عِنْدَهُمْ; هُنَّ عِنْدَهُنَّ.
Ex 6: positive نَعَمْ، عِنْدِي ... ; negative لَا، لَيْسَ عِنْدِي ... for قَلَم، سَاعَة، كِتَاب، رُوبِيَة، مِنْدِيل.
Ex 9 (count the pictures): butterflies 4 (أَرْبَعُ فَرَاشَاتٍ), cabbages or green apples 7 (سَبْعُ), watches 6 (سِتُّ سَاعَاتٍ), bells 3 (ثَلَاثَةُ أَجْرَاسٍ), apples 5 (خَمْسُ تُفَّاحَاتٍ), hands 8 (ثَمَانِي أَيْدٍ), bananas 9 (تِسْعُ مَوْزَاتٍ), balls 2 (كُرَتَانِ اثْنَتَانِ).
Ex 11 meanings (Assamese): جَمِيلَة ধুনীয়া; تَدْرُس পঢ়ে; الصَّفّ শ্ৰেণী; التَّاسِع নৱম; طَالِبَة ছাত্ৰী; مُجْتَهِدَة পৰিশ্ৰমী; مُطِيعَة অনুগত; وَالِدَيْهَا তাইৰ পিতৃ-মাতৃ; يَوْمًا এদিনাখন; عَادَتْ ঘূৰি আহিছিল; وَجَدَتْ পাইছিল; تُنَظِّفُ চাফ কৰি থকা; تُحَضِّرُ তৈয়াৰ কৰি থকা; الْغَدَاء দুপৰীয়াৰ আহাৰ; تَعْبَة ক্লান্ত; أَسْرَعَتْ ততাতৈয়াকৈ গৈছিল; غُرْفَتِهَا তাইৰ কোঠালি; وَضَعَتْ থৈছিল; الْحَقِيبَة বেগ; لَبِسَتْ পিন্ধিছিল; ثِيَاب الْبَيْت ঘৰুৱা পোচাক; أُسَاعِدُكِ মই আপোনাক সহায় কৰিম; صَغِيرَة সৰু; سَأُحَاوِلُ মই চেষ্টা কৰিম; مَدَّتْ বিছাইছিল; الْغِطَاء বিছনাকাপোৰ; النَّظِيف পৰিষ্কাৰ; فَوْق ওপৰত; الْمَائِدَة খোৱা টেবুল; الْكَرَاسِيّ চকীবোৰ; حَوْل চাৰিওফালে; بِنِظَام পৰিপাটিকৈ; رَتَّبَتْ সজাইছিল; الْأَطْبَاق কাঁহী-বাটি; أَحْضَرَتْ আনিছিল; الْخُبْز ৰুটি; الْإِدَام আঞ্জা; الْمَاء পানী; دَخَلَتْ সোমাইছিল; غُرْفَةُ الطَّعَام খোৱা কোঠালি; فَرِحَتْ আনন্দিত হৈছিল; لِعَمَلِهَا তাইৰ কামৰ বাবে; شَكَرَتْ প্ৰশংসা কৰিছিল; نَشَاط উৎসাহ; مُسَاعَدَة সহায়.
VERIFY with a teacher: Ex 2 and Ex 5 are open exercises; the picture counts in Ex 9 were counted by us from the scan (butterflies 4, 7, watches 6, bells 3, apples 5, hands 8, bananas 9, balls 2); the title "GRAMMAR (عند, to have)" above is only our label.`;

const q10 = Q(10);
const lesson10 = {
  no: 10,
  title: L[9][1],
  kind: 'পাঠ 10 · ' + L[9][0],
  context: NOTES10,
  sections: [
    { title: 'The story (page 55)', questions: [
      q10(1, '1', 'Read the story "أمينة وأمها" and give its meaning in Assamese.', 'Answer: Amina, a hard-working and obedient class nine girl, comes home from school and finds her tired mother cleaning and preparing lunch. She changes into house clothes, offers help, spreads the cloth, arranges chairs and plates, and brings bread, curry and water. Her mother is happy and thanks her for her energy and help.'),
      q10(2, '2', 'What qualities of Amina does the story show?', 'Answer: she is hard-working (مُجْتَهِدَة), obedient to her parents (مُطِيعَة), helpful and energetic (نَشِيطَة), and tidy (she arranges the table with order).')
    ] },
    { title: 'Exercise 1: Answer in Arabic (page 56)', questions: [
      q10(3, '1 (1-3)', 'Answer in Arabic: (1) في أي صف تدرس أمينة؟ (2) كيف أمينة طالبة؟ (3) من أين عادت أمينة؟', 'Answer: (1) تَدْرُسُ فِي الصَّفِّ التَّاسِعِ (2) هِيَ طَالِبَةٌ مُجْتَهِدَةٌ (3) عَادَتْ مِنَ الْمَدْرَسَةِ.'),
      q10(4, '1 (4-6)', 'Answer in Arabic: (4) إلى أين أسرعت أمينة؟ (5) ماذا لبست أمينة في غرفتها؟ (6) متى قالت الأم "أنت صغيرة يا أمينة"؟', 'Answer: (4) أَسْرَعَتْ إِلَى غُرْفَتِهَا (5) لَبِسَتْ ثِيَابَ الْبَيْتِ (6) when Amina said "I will help you, mother".'),
      q10(5, '1 (7-9)', 'Answer in Arabic: (7) ماذا مدت أمينة فوق المائدة؟ (8) أين وضعت أمينة الكراسي؟ (9) على ما شكرت الأم أمينة؟', 'Answer: (7) مَدَّتِ الْغِطَاءَ النَّظِيفَ (8) وَضَعَتْهَا حَوْلَ الْمَائِدَةِ بِنِظَامٍ (9) شَكَرَتْهَا عَلَى نَشَاطِهَا وَمُسَاعَدَتِهَا.')
    ] },
    { title: 'Exercises 2-4: Sentences (pages 56-57)', questions: [
      q10(6, '2', 'Make sentences with the words: بنت، في، قلم، إنها، والد، جميلة، من، البيت، غرفة، ثياب، أنا، أنت، صغيرة، فوق، الماء، الطعام، شكرا.', 'Answer: open exercise. Accept correct Arabic sentences, for example: أَمِينَةُ بِنْتٌ جَمِيلَةٌ؛ فِي غُرْفَتِي قَلَمٌ؛ إِنَّهَا طَالِبَةٌ؛ أَنَا مِنَ الْبَيْتِ؛ أَنْتِ صَغِيرَةٌ؛ الْمَاءُ فَوْقَ الْمَائِدَةِ؛ شُكْرًا.'),
      q10(7, '3', 'Fill the gaps from (في، تعبة، هؤلاء، مطيعة، طالب): (1) أمينة ... إلى والديها (2) كانت أم أمينة ... (3) هل أنت ...؟ (4) من أين ... الطلاب؟ (5) هل أمك ... البيت؟', 'Answer: (1) مُطِيعَةٌ (2) تَعْبَةً (3) طَالِبٌ (4) هٰؤُلَاءِ (5) فِي.'),
      q10(8, '4', 'Arrange the words into a sentence: (1) تدرس - الصف التاسع - في - أمينة (2) المدرسة - عادت - من - أمينة - يوما (3) أساعدك - أنا - وقالت - يا أمي (4) بنظام - الكراسي - وضعت - حولها (5) الطعام - دخلت - غرفة - الأم', 'Answer: (1) تَدْرُسُ أَمِينَةُ فِي الصَّفِّ التَّاسِعِ (2) عَادَتْ أَمِينَةُ مِنَ الْمَدْرَسَةِ يَوْمًا (3) وَقَالَتْ أَنَا أُسَاعِدُكِ يَا أُمِّي (4) وَوَضَعَتِ الْكَرَاسِيَّ حَوْلَهَا بِنِظَامٍ (5) دَخَلَتِ الْأُمُّ غُرْفَةَ الطَّعَامِ.')
    ] },
    { title: 'Exercises 5-6: عند (pages 57-58)', questions: [
      q10(9, '5', 'Complete on the pattern (أَنَا عِنْدِي كِتَابٌ مُفِيدٌ، نَحْنُ عِنْدَنَا قَلَمٌ جَمِيلٌ): أَنْتَ، أَنْتِ، هُوَ، هِيَ، أَنْتُمْ، أَنْتُنَّ، هُمْ، هُنَّ', 'Answer: أَنْتَ عِنْدَكَ كِتَابٌ مُفِيدٌ؛ أَنْتِ عِنْدَكِ كِتَابٌ مُفِيدٌ؛ هُوَ عِنْدَهُ كِتَابٌ مُفِيدٌ؛ هِيَ عِنْدَهَا كِتَابٌ مُفِيدٌ؛ أَنْتُمْ عِنْدَكُمْ قَلَمٌ جَمِيلٌ؛ أَنْتُنَّ عِنْدَكُنَّ قَلَمٌ جَمِيلٌ؛ هُمْ عِنْدَهُمْ قَلَمٌ جَمِيلٌ؛ هُنَّ عِنْدَهُنَّ قَلَمٌ جَمِيلٌ.'),
      q10(10, '6', 'Answer once with نَعَمْ and once with لَا, as in the example (هل عندك تفاح؟ نعم، عندي تفاح. لا، ليس عندي تفاح): (1) هل عندك قلم؟ (2) هل عندك ساعة؟ (3) هل عندك كتاب؟ (4) هل عندك روبية؟ (5) هل عندك منديل؟', 'Answer: نَعَمْ، عِنْدِي قَلَمٌ / لَا، لَيْسَ عِنْدِي قَلَمٌ; and the same pattern for سَاعَة، كِتَاب، رُوبِيَة، مِنْدِيل.')
    ] },
    { title: 'Exercise 7: Singular and plural (page 59)', questions: [
      q10(11, '7 (1)', 'Write the plural of: أخ، أخت، اسم، مكتب، كتاب، مدرسة، مدينة، تاجر، عالم، درس، قلم', 'Answer: إِخْوَة، أَخَوَات، أَسْمَاء، مَكَاتِب، كُتُب، مَدَارِس، مُدُن، تُجَّار، عُلَمَاء، دُرُوس، أَقْلَام.'),
      q10(12, '7 (2)', 'Write the plural of: زميل، صديق، رجل، امرأة، ولد، ابن، طفل، أم، أب، مدرس، فلاح', 'Answer: زُمَلَاء، أَصْدِقَاء، رِجَال، نِسَاء، أَوْلَاد، أَبْنَاء، أَطْفَال، أُمَّهَات، آبَاء، مُدَرِّسُون، فَلَّاحُون.')
    ] },
    { title: 'Exercises 8-9: Numbers (pages 60-61)', questions: [
      q10(13, '8 (1)', 'Write the Arabic numbers from 0 to 10 for the masculine noun.', 'Answer: صِفْرٌ، وَاحِدٌ، اِثْنَانِ، ثَلَاثَةٌ، أَرْبَعَةٌ، خَمْسَةٌ، سِتَّةٌ، سَبْعَةٌ، ثَمَانِيَةٌ، تِسْعَةٌ، عَشَرَةٌ.'),
      q10(14, '8 (2)', 'Write the Arabic numbers from 1 to 10 for the feminine noun.', 'Answer: وَاحِدَةٌ، اِثْنَتَانِ، ثَلَاثٌ، أَرْبَعٌ، خَمْسٌ، سِتٌّ، سَبْعٌ، ثَمَانٍ (or ثَمَانِي)، تِسْعٌ، عَشْرٌ.'),
      q10(15, '9', 'Count the pictures and write the numbers in letters: 4 butterflies, 7 green fruits, 6 watches, 3 bells, 5 apples, 8 hands, 9 bananas, 2 balls.', 'Answer: أَرْبَعُ فَرَاشَاتٍ، سَبْعُ تُفَّاحَاتٍ (as printed), سِتُّ سَاعَاتٍ، ثَلَاثَةُ أَجْرَاسٍ، خَمْسُ تُفَّاحَاتٍ، ثَمَانِي أَيْدٍ، تِسْعُ مَوْزَاتٍ، كُرَتَانِ اثْنَتَانِ.')
    ] },
    { title: 'Exercise 10: Hadith (page 62)', questions: [
      q10(16, '10', 'Read the hadith "فلا يغرس المسلم غرسا..." and give its meaning in Assamese.', 'Answer: any Muslim who plants a tree, from which a person, an animal or a bird eats, will have it as sadaqa (charity) until the Day of Resurrection. Narrated by Anas, recorded by Bukhari.')
    ] },
    { title: 'Exercise 11: Word meanings (pages 62-63)', questions: [
      q10(17, '11 (1)', 'Write the Assamese meaning of: تَدْرُس، مُجْتَهِدَة، مُطِيعَة، وَالِدَيْهَا، عَادَتْ، وَجَدَتْ، تُنَظِّفُ، تُحَضِّرُ، الْغَدَاء، تَعْبَة، أَسْرَعَتْ، الْحَقِيبَة، لَبِسَتْ، سَأُحَاوِلُ', 'Answer: studies (পঢ়ে); hard-working (পৰিশ্ৰমী); obedient (অনুগত); her parents (তাইৰ পিতৃ-মাতৃ); returned (ঘূৰি আহিছিল); found (পাইছিল); cleaning (চাফ কৰি থকা); preparing (তৈয়াৰ কৰি থকা); lunch (দুপৰীয়াৰ আহাৰ); tired (ক্লান্ত); hurried (ততাতৈয়াকৈ গৈছিল); bag (বেগ); wore (পিন্ধিছিল); I will try (মই চেষ্টা কৰিম).'),
      q10(18, '11 (2)', 'Write the Assamese meaning of: مَدَّتْ، الْغِطَاء، فَوْق، الْمَائِدَة، حَوْل، بِنِظَام، رَتَّبَتْ، الْأَطْبَاق، الْخُبْز، الْإِدَام، فَرِحَتْ، شَكَرَتْ، نَشَاط، مُسَاعَدَة', 'Answer: spread (বিছাইছিল); cloth (বিছনাকাপোৰ); above (ওপৰত); dining table (খোৱা টেবুল); around (চাৰিওফালে); neatly (পৰিপাটিকৈ); arranged (সজাইছিল); plates (কাঁহী-বাটি); bread (ৰুটি); curry (আঞ্জা); was happy (আনন্দিত হৈছিল); thanked (প্ৰশংসা কৰিছিল); energy (উৎসাহ); help (সহায়).')
    ] }
  ]
};

const NOTES11 = `Lesson 11: يوم العيد (the day of Eid), textbook pages 64-68. Notes in our own words. Answer in Assamese or simple Arabic; accept Arabic answers with small sign mistakes.

THE POEM (p 64): خَرَجْنَا يَوْمَ الْعِيدِ فِي مَلْبَسِ الْجَدِيدِ؛ نَقُولُ لِلْإِخْوَانِ هَيَّا إِلَى الدُّكَّانِ؛ فَيَوْمُنَا سَعِيدٌ وَعِنْدَنَا نُقُودٌ؛ سَنَشْتَرِي طَيَّارَةً سَنَشْتَرِي صَفَّارَةً؛ نَلْعَبُ طُولَ الْيَوْمِ إِلَى زَمَانِ النَّوْمِ؛ نَحْنُ نُحِبُّ الْعِيدَا نُحِبُّ أَنْ يَعُودَا؛ فَكُلُّهُ جَمَالٌ يُحِبُّهُ الْأَطْفَالُ؛ وَنَهْتِفُ: عِيدٌ سَعِيدٌ، عِيدٌ سَعِيدٌ.
MEANING: we went out on the day of Eid in new clothes; we say to our brothers: come to the shop; our day is happy and we have money; we will buy a kite and a whistle; we play all day until bedtime; we love Eid and love that it comes again; all of it is beauty, children love it; and we cry out: a happy Eid, a happy Eid.

ANSWER KEYS: Ex 1: (1) خَرَجْنَا فِي مَلْبَسِ الْجَدِيدِ (2) نَقُولُ هَيَّا إِلَى الدُّكَّانِ (3) عِنْدَنَا نُقُودٌ (4) سَنَشْتَرِي طَيَّارَةً وَصَفَّارَةً (5) نَلْعَبُ طُولَ الْيَوْمِ إِلَى زَمَانِ النَّوْمِ (6) يُحِبُّ الْأَطْفَالُ الْعِيدَ.
Ex 3 (gaps in order): يَوْمَ، الْجَدِيدِ، نَقُولُ، إِلَى، عِنْدَنَا، سَعِيدٌ، طَيَّارَةً وَ.
Ex 4: open exercise (make a sentence from the word list), e.g. ذَهَبَ أَخِي إِلَى الدُّكَّانِ يَوْمَ الْعِيدِ؛ عِنْدِي نُقُودٌ؛ أَشْتَرِي طَيَّارَةً؛ الْأَطْفَالُ يُحِبُّونَ الْجَمَالَ.
Ex 5 (words: رمضان، الصبح، الملابس، الأطفال): (1) نَشْتَرِي قَبْلَ يَوْمِ الْعِيدِ الْمَلَابِسَ الْجَدِيدَةَ (2) يَفْرَحُ الْأَطْفَالُ بِيَوْمِ الْعِيدِ (3) نُصَلِّي صَلَاةَ الْعِيدِ فِي الصُّبْحِ (4) يَصُومُ الْمُسْلِمُونَ فِي شَهْرِ رَمَضَانَ.
Ex 6 (tick): (1) ج اِسْمِي سَنْكَر (2) ب أَنَا فِي الْعِشْرِينَ (3) أ عَلَى الطَّاوِلَةِ (4) ب نَعَمْ، هِيَ طَبِيبَةٌ (5) ج أَنَا بِخَيْرٍ، شُكْرًا.
Ex 7 plurals: بَاب أَبْوَاب; بَيْت بُيُوت; نَجْم نُجُوم; قَلَم أَقْلَام; كِتَاب كُتُب; دَرْس دُرُوس; طَائِرَة طَائِرَات; حَقْل حُقُول; يَوْم أَيَّام; وَلَد أَوْلَاد; طَالِب طُلَّاب; بِنْت بَنَات.
Ex 8 (feminine from masculine, and the reverse): أَخ أُخْت; أَب أُمّ; خَال خَالَة; عَمّ عَمَّة; زَوْج زَوْجَة; طِفْل طِفْلَة; طَالِب طَالِبَة; صَدِيق صَدِيقَة; حَبِيب حَبِيبَة; قِطّ قِطَّة; جَمِيل جَمِيلَة; صَغِير صَغِيرَة; تِلْمِيذ تِلْمِيذَة; مُدَرِّس مُدَرِّسَة.
Ex 9 text: أَيُّهَا الْأَوْلَادُ: اصْدُقُوا دَائِمًا، فَإِنَّ الصِّدْقَ مَحْمُودٌ، وَلَا تَكْذِبُوا، فَإِنَّ الْكَذِبَ مَذْمُومٌ. الصِّدْقُ يَهْدِي إِلَى الْبِرِّ، وَإِنَّ الْبِرَّ يَهْدِي إِلَى الْجَنَّةِ. الْكَذِبُ يَهْدِي إِلَى الْفُجُورِ، وَإِنَّ الْفُجُورَ يَهْدِي إِلَى النَّارِ. MEANING: boys, always speak the truth, for truth is praiseworthy; do not lie, for lying is blameworthy; truth leads to goodness and goodness leads to Paradise; lying leads to wickedness and wickedness leads to Hell.
Ex 10 meanings (Assamese): يَوْمُ الْعِيد ঈদৰ দিন; خَرَجْنَا আমি ওলালোঁ; مَلْبَس পোছাক; جَدِيد নতুন; نَقُولُ আমি কওঁ; الْإِخْوَان ভাইসকল, বন্ধুসকল; هَيَّا ব'লা যাওঁ; الدُّكَّان দোকান; سَعِيد আনন্দময়; عِنْدَنَا আমাৰ ওচৰত; نُقُود পইচা, নগদ ধন; سَنَشْتَرِي আমি কিনিম; طَيَّارَة চিলা (kite); صَفَّارَة বাঁহী (whistle); نَلْعَبُ আমি খেলিম; طُولَ الْيَوْم গোটেই দিন; زَمَان সময়; النَّوْم টোপনি; نُحِبُّ আমি ভাল পাওঁ; أَنْ يَعُودَا ই যেন পুনৰ ঘুৰি আহে; كُلُّهُ ইয়াৰ সকলোখিনি; جَمَال মনমোহা, সুন্দৰ; الْأَطْفَال শিশুবোৰ; نَهْتِفُ আমি আনন্দত চিঞৰি কওঁ.
VERIFY with a teacher: Ex 4 is an open exercise; Ex 5 and Ex 3 were completed by us (no printed key); in Ex 6 (3) both على الطاولة and في الطاولة are printed, and only the first is natural Arabic.`;

const q11 = Q(11);
const lesson11 = {
  no: 11,
  title: L[10][1],
  kind: 'পাঠ 11 · ' + L[10][0],
  context: NOTES11,
  sections: [
    { title: 'The poem (page 64)', questions: [
      q11(1, '1', 'Recite the poem "يوم العيد" in a group and give its meaning in Assamese.', 'Answer: we go out on Eid day in new clothes, call our brothers to the shop, our day is happy and we have money, we will buy a kite and a whistle, play all day until bedtime, love Eid and wish it comes again; children love its beauty and cry "a happy Eid".'),
      q11(2, '2', 'What will the children buy and what do they do all day on Eid, according to the poem?', 'Answer: they will buy a kite (طَيَّارَة) and a whistle (صَفَّارَة); they play all day long until bedtime (نَلْعَبُ طُولَ الْيَوْمِ إِلَى زَمَانِ النَّوْمِ).')
    ] },
    { title: 'Exercise 1: Answer in Arabic (pages 64-65)', questions: [
      q11(3, '1 (1-3)', 'Answer in Arabic: (1) كيف خرجتم يوم العيد؟ (2) ماذا تقولون للإخوان؟ (3) ما عندكم في يوم العيد؟', 'Answer: (1) خَرَجْنَا فِي مَلْبَسِ الْجَدِيدِ (2) نَقُولُ هَيَّا إِلَى الدُّكَّانِ (3) عِنْدَنَا نُقُودٌ.'),
      q11(4, '1 (4-6)', 'Answer in Arabic: (4) ماذا تشترون في يوم العيد؟ (5) إلى متى تلعبون؟ (6) ماذا يحب الأطفال؟', 'Answer: (4) سَنَشْتَرِي طَيَّارَةً وَصَفَّارَةً (5) نَلْعَبُ طُولَ الْيَوْمِ إِلَى زَمَانِ النَّوْمِ (6) يُحِبُّ الْأَطْفَالُ الْعِيدَ.')
    ] },
    { title: 'Exercises 3-5: Gaps and sentences (page 65-66)', questions: [
      q11(5, '3', 'Fill the gaps from the poem: خرجنا ... العيد في ملبس ... ؛ ... للإخوان؛ هيا ... الدكان؛ و... نقود؛ فيومنا ...؛ سنشتري ... صفارة', 'Answer: يَوْمَ، الْجَدِيدِ، نَقُولُ، إِلَى، عِنْدَنَا، سَعِيدٌ، طَيَّارَةً وَ.'),
      q11(6, '4', 'Make a sentence with the words: يوم، الجديد، أخ، الدكان، إلى، نقود، طيارة، أشتري، جمال، أطفال.', 'Answer: open exercise. Accept correct sentences, for example: ذَهَبَ أَخِي إِلَى الدُّكَّانِ يَوْمَ الْعِيدِ؛ عِنْدِي نُقُودٌ؛ أَشْتَرِي طَيَّارَةً؛ الْأَطْفَالُ يُحِبُّونَ الْجَمَالَ.'),
      q11(7, '5', 'Choose from (رمضان، الصبح، الملابس، الأطفال): (1) نشتري قبل يوم العيد ... الجديدة (2) يفرح ... بيوم العيد (3) نصلي صلاة العيد في ... (4) يصوم المسلمون في شهر ...', 'Answer: (1) الْمَلَابِسَ (2) الْأَطْفَالُ (3) الصُّبْحِ (4) رَمَضَانَ.')
    ] },
    { title: 'Exercise 6: Tick the right answer (pages 66-67)', questions: [
      q11(8, '6', 'Choose the suitable answer: (1) ما اسمك؟ (2) ما عمرك؟ (3) أين الكتاب؟ (4) هل هي طبيبة؟ (5) أهلا كفيل، كيف حالك؟', 'Answer: (1) اِسْمِي سَنْكَر (2) أَنَا فِي الْعِشْرِينَ (3) عَلَى الطَّاوِلَةِ (4) نَعَمْ، هِيَ طَبِيبَةٌ (5) أَنَا بِخَيْرٍ، شُكْرًا.')
    ] },
    { title: 'Exercises 7-8: Plural and gender (page 67)', questions: [
      q11(9, '7', 'Write the plural of: باب، بيت، نجم، قلم، كتاب، درس، طائرة، حقل، يوم، ولد، طالب، بنت', 'Answer: أَبْوَاب، بُيُوت، نُجُوم، أَقْلَام، كُتُب، دُرُوس، طَائِرَات، حُقُول، أَيَّام، أَوْلَاد، طُلَّاب، بَنَات.'),
      q11(10, '8', 'Write the opposite gender of: أخ، أب، خال، عم، زوج، طفل، طالب، صديق، حبيب، قط، جميل، صغير، تلميذ، مدرس', 'Answer: أُخْت، أُمّ، خَالَة، عَمَّة، زَوْجَة، طِفْلَة، طَالِبَة، صَدِيقَة، حَبِيبَة، قِطَّة، جَمِيلَة، صَغِيرَة، تِلْمِيذَة، مُدَرِّسَة.')
    ] },
    { title: 'Exercise 9: Reading (page 68)', questions: [
      q11(11, '9', 'Read "أيها الأولاد: اصدقوا دائما..." and give its meaning in Assamese.', 'Answer: boys, always speak the truth, for truth is praiseworthy; do not lie, for lying is blameworthy; truth leads to goodness and goodness to Paradise; lying leads to wickedness and wickedness to Hell.')
    ] },
    { title: 'Exercise 10: Word meanings (page 68)', questions: [
      q11(12, '10 (1)', 'Write the Assamese meaning of: يَوْمُ الْعِيد، خَرَجْنَا، مَلْبَس، جَدِيد، نَقُولُ، الْإِخْوَان، هَيَّا، الدُّكَّان، سَعِيد، عِنْدَنَا، نُقُود', 'Answer: day of Eid (ঈদৰ দিন); we went out (আমি ওলালোঁ); clothes (পোছাক); new (নতুন); we say (আমি কওঁ); brothers (ভাইসকল); come on (ব\'লা যাওঁ); shop (দোকান); happy (আনন্দময়); we have (আমাৰ ওচৰত); money (পইচা).'),
      q11(13, '10 (2)', 'Write the Assamese meaning of: سَنَشْتَرِي، طَيَّارَة، صَفَّارَة، نَلْعَبُ، طُولَ الْيَوْمِ، زَمَان، النَّوْم، نُحِبُّ، جَمَال، الْأَطْفَال، نَهْتِفُ', 'Answer: we will buy (আমি কিনিম); kite (চিলা); whistle (বাঁহী); we play (আমি খেলিম); all day (গোটেই দিন); time (সময়); sleep (টোপনি); we love (আমি ভাল পাওঁ); beauty (সুন্দৰ); children (শিশুবোৰ); we cry out in joy (আমি আনন্দত চিঞৰি কওঁ).')
    ] }
  ]
};

const NOTES12 = `Lesson 12: دكان الفواكه (the fruit shop), textbook pages 69-77. Notes in our own words. Answer in Assamese or simple Arabic; accept Arabic answers with small sign mistakes.

THE TEXT (pp 69-70): هٰذَا دُكَّانُ الْفَوَاكِهِ. فِيهِ كُلُّ قِسْمٍ مِنَ الْفَاكِهَةِ مَوْجُودٌ: تَمْرٌ وَرُمَّانٌ وَعِنَبٌ وَتُفَّاحٌ وَمَوْزٌ وَجَوَافَةٌ وَبُرْتُقَالٌ وَأَنْبَجٌ وَأَنَانَاسٌ وَكُمَّثْرَى وَغَيْرُهَا. الرُّمَّانُ مُفِيدٌ جِدًّا فِي الصَّيْفِ وَالْبُرْتُقَالُ أَيْضًا. قِنْوُ الْمَوْزِ مُعَلَّقٌ وَفِيهِ مَوْزٌ أَصْفَرُ، وَفِي الدُّكَّانِ مَوْزٌ أَخْضَرُ أَيْضًا. هٰذَا الدُّكَّانُ مَشْهُورٌ فِي "فَانْسِي بَازَار" وَهُوَ لِرَجُلٍ اسْمُهُ فَرِيدٌ، وَهُوَ تَاجِرٌ شَرِيفٌ. ذٰلِكَ الدُّكَّانُ يُغْلَقُ يَوْمَ الْأَحَدِ مِنْ كُلِّ أُسْبُوعٍ وَيُفْتَحُ بَقِيَّةَ أَيَّامِ الْأُسْبُوعِ: الْإِثْنَانِ وَالثُّلَاثَاءُ وَالْأَرْبِعَاءُ وَالْخَمِيسُ وَالْجُمُعَةُ وَالسَّبْتُ.
MEANING: this is a fruit shop with every kind of fruit: dates, pomegranate, grapes, apple, banana, guava, orange, mango, pineapple, pear and others. Pomegranate (and orange) is very useful in summer. A hanging bunch of ripe yellow bananas, and green bananas also. The shop is famous in Fancy Bazar and belongs to a man named Farid, an honest merchant. It is closed on Sunday every week and open on the other days: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday.

QUESTION WORDS (p 74): حرف الاستفهام: هَلْ and أَ (is it so?, আছেনে?): هَلْ أَنْتَ طَالِبٌ؟ أَهٰذَا مَوْزٌ؟ Question nouns: مَنْ who (কোন); مَا what (কি); مَاذَا what (কি, কিটো); كَيْفَ how (কেনে); أَيْنَ where (ক'ত); مَتَى when (কেতিয়া); كَمْ how many (কিমান); أَيّ which (কোন).

PAST AND PRESENT OF كَتَبَ (p 76): past: كَتَبَ كَتَبَا كَتَبُوا (he, they two, they); كَتَبَتْ كَتَبَتَا كَتَبْنَ (she...); كَتَبْتَ كَتَبْتُمَا كَتَبْتُمْ (you m); كَتَبْتِ كَتَبْتُمَا كَتَبْتُنَّ (you f); كَتَبْتُ كَتَبْنَا (I, we). Present: يَكْتُبُ يَكْتُبَانِ يَكْتُبُونَ; تَكْتُبُ تَكْتُبَانِ يَكْتُبْنَ; تَكْتُبُ تَكْتُبَانِ تَكْتُبُونَ; تَكْتُبِينَ تَكْتُبَانِ تَكْتُبْنَ; أَكْتُبُ نَكْتُبُ.

ANSWER KEYS: Ex 1: (1) هٰذَا الدُّكَّانُ لِبَيْعِ الْفَوَاكِهِ (2) الرُّمَّانُ (3) فِي قِنْوِ الْمَوْزِ الْمُعَلَّقِ فِي الدُّكَّانِ (4) فِي فَانْسِي بَازَار (5) فَرِيدٌ (6) هُوَ تَاجِرٌ شَرِيفٌ (7) يُغْلَقُ يَوْمَ الْأَحَدِ مِنْ كُلِّ أُسْبُوعٍ (8) any five fruits of the text (9) الْأَحَدُ، الْإِثْنَانِ، الثُّلَاثَاءُ، الْأَرْبِعَاءُ، الْخَمِيسُ، الْجُمُعَةُ، السَّبْتُ.
Ex 2: (1) نَعَمْ (2) لَا، هُوَ مُفِيدٌ جِدًّا فِي الصَّيْفِ (3) نَعَمْ (4) نَعَمْ، فِي فَانْسِي بَازَار (5) نَعَمْ (6) نَعَمْ (7) لَا، يُغْلَقُ يَوْمَ الْأَحَدِ (8) لَا، هُوَ تَاجِرٌ شَرِيفٌ (9) لَا، يُغْلَقُ يَوْمَ الْأَحَدِ.
Ex 3 (match): عندي = كتاب جديد; الأنبج = نوع من الفاكهة; كيف = حالك يا صديقي؟; هذا الدكان = مشهور في فانسي بازار; البرتقال = مفيد جدا في الصيف; فريد = هو تاجر شريف.
Ex 4 (questions): (1) مَنْ هٰذِهِ؟ (2) مَنْ هٰذَا؟ (3) مَنْ هٰذِهِ؟ (4) هَلْ هٰذَا جَدُّكَ؟ (5) هَلْ هٰذِهِ خَالَتُكَ؟ (6) هَلْ أَنْتَ طَالِبٌ جَدِيدٌ؟ (7) مَنْ هٰؤُلَاءِ؟
Ex 5: (1) فِي (2) أَخْضَرُ (3) اِسْمُهُ (4) فِي كُلِّ (5) أَنْتَ.
Ex 7: (1) هَلْ (2) أَيْنَ (3) هَلْ (4) مَاذَا (5) أَيْنَ (6) كَمْ (7) كَمْ (8) مَاذَا.
Ex 8 sentence: اَلنِّظَامُ أَسَاسُ النَّجَاحِ = order is the basis of success.
Ex 10 meanings: دُكَّان দোকান; الْفَوَاكِه ফল-মূল; قِسْم প্ৰকাৰ; مَوْجُود মজুত; تَمْر খেজুৰ; رُمَّان ডালিম; عِنَب আঙুৰ; تُفَّاح আপেল; مَوْز কল; جَوَافَة মধুৰী আম; بُرْتُقَال সুমথিৰা টেঙা; أَنْبَج আম; أَنَانَاس আনাৰস; كُمَّثْرَى নাচপতি; مُفِيد উপকাৰী; جِدًّا অতি; الصَّيْف গ্ৰীষ্ম কাল; أَيْضًا ও; قِنْو থোক; مُعَلَّق ওলোমা; أَصْفَر হালধীয়া; أَخْضَر সেউজীয়া; مَشْهُور প্ৰসিদ্ধ; تَاجِر ব্যৱসায়ী; شَرِيف সৎ; يُغْلَق বন্ধ থাকে; أُسْبُوع সপ্তাহ; يُفْتَح খোলা থাকে; بَقِيَّة অৱশিষ্ট; days الْأَحَد ৰবিবাৰ, الْإِثْنَان সোমবাৰ, الثُّلَاثَاء মঙ্গলবাৰ, الْأَرْبِعَاء বুধবাৰ, الْخَمِيس বৃহস্পতিবাৰ, الْجُمُعَة শুক্ৰবাৰ, السَّبْت শনিবাৰ.
VERIFY with a teacher: Ex 2 (4) asks about Assam while the text says Fancy Bazar (we answered yes because Fancy Bazar is in Assam); Ex 2 (6) is not stated in the text; Ex 3 and Ex 7 are matched by us (the book has no key).`;

const q12 = Q(12);
const lesson12 = {
  no: 12,
  title: L[11][1],
  kind: 'পাঠ 12 · ' + L[11][0],
  context: NOTES12,
  sections: [
    { title: 'The text (pages 69-70)', questions: [
      q12(1, '1', 'Read the lesson "دكان الفواكه" and give its meaning in Assamese.', 'Answer: this is a fruit shop with every kind of fruit (dates, pomegranate, grapes, apple, banana, guava, orange, mango, pineapple, pear); pomegranate and orange are useful in summer; there are yellow and green bananas; the shop is famous in Fancy Bazar and belongs to Farid, an honest merchant; it is closed on Sunday and open on the other days.'),
      q12(2, '2', 'Write the names of the days of the week in Arabic and in Assamese.', 'Answer: الْأَحَدُ ৰবিবাৰ, الْإِثْنَانِ সোমবাৰ, الثُّلَاثَاءُ মঙ্গলবাৰ, الْأَرْبِعَاءُ বুধবাৰ, الْخَمِيسُ বৃহস্পতিবাৰ, الْجُمُعَةُ শুক্ৰবাৰ, السَّبْتُ শনিবাৰ.')
    ] },
    { title: 'Exercise 1: Answer in Arabic (page 70)', questions: [
      q12(3, '1 (1-3)', 'Answer in Arabic: (1) لأي شيء هذا الدكان؟ (2) أي فاكهة مفيدة جدا في الصيف؟ (3) أين موز أصفر؟', 'Answer: (1) هٰذَا الدُّكَّانُ لِبَيْعِ الْفَوَاكِهِ (2) الرُّمَّانُ (3) فِي قِنْوِ الْمَوْزِ الْمُعَلَّقِ فِي الدُّكَّانِ.'),
      q12(4, '1 (4-6)', 'Answer in Arabic: (4) أين هذا الدكان قائم؟ (5) ما اسم صاحب الدكان؟ (6) صاحب الدكان، كيف هو تاجرا؟', 'Answer: (4) فِي فَانْسِي بَازَار (5) اِسْمُهُ فَرِيدٌ (6) هُوَ تَاجِرٌ شَرِيفٌ.'),
      q12(5, '1 (7-9)', 'Answer in Arabic: (7) متى كان الدكان يغلق؟ (8) اكتب خمسة أسماء من الفواكه الموجودة في الدكان (9) ما هي أيام الأسبوع؟', 'Answer: (7) يُغْلَقُ يَوْمَ الْأَحَدِ مِنْ كُلِّ أُسْبُوعٍ (8) any five: تَمْر، رُمَّان، عِنَب، تُفَّاح، مَوْز، جَوَافَة، بُرْتُقَال، أَنْبَج، أَنَانَاس، كُمَّثْرَى (9) الْأَحَد، الْإِثْنَان، الثُّلَاثَاء، الْأَرْبِعَاء، الْخَمِيس، الْجُمُعَة، السَّبْت.')
    ] },
    { title: 'Exercise 2: Answer with نعم or لا (pages 70-71)', questions: [
      q12(6, '2 (1-4)', 'Answer with نَعَمْ or لَا: (1) أهذا دكان الفواكه؟ (2) هل الرمان مفيد جدا في الشتاء؟ (3) هل الموز الأخضر موجود في الدكان؟ (4) أهذا الدكان مشهور في آسام؟', 'Answer: (1) نَعَمْ (2) لَا، هُوَ مُفِيدٌ جِدًّا فِي الصَّيْفِ (3) نَعَمْ (4) نَعَمْ، فِي فَانْسِي بَازَار.'),
      q12(7, '2 (5-9)', 'Answer with نَعَمْ or لَا: (5) أاسم الفاكهاني فريد؟ (6) هل الفاكهاني موجود في الدكان؟ (7) أكان الدكان يغلق في كل يوم الأربعاء؟ (8) هل صاحب الدكان تاجر خادع؟ (9) أكان الدكان يفتح يوم الأحد من كل أسبوع؟', 'Answer: (5) نَعَمْ (6) نَعَمْ (7) لَا، يُغْلَقُ يَوْمَ الْأَحَدِ (8) لَا، هُوَ تَاجِرٌ شَرِيفٌ (9) لَا، يُغْلَقُ يَوْمَ الْأَحَدِ.')
    ] },
    { title: 'Exercises 3-4: Match and make questions (pages 71-72)', questions: [
      q12(8, '3', 'Match each word with the suitable phrase: عندي، الأنبج، كيف، هذا الدكان، البرتقال، فريد', 'Answer: عندي كتاب جديد؛ الأنبج نوع من الفاكهة؛ كيف حالك يا صديقي؟ هذا الدكان مشهور في فانسي بازار؛ البرتقال مفيد جدا في الصيف؛ فريد هو تاجر شريف.'),
      q12(9, '4', 'Make the question for each answer: (1) هذه أمي (2) هذا أخي (3) هذه أختي (4) نعم، هذا جدي (5) لا، هذه عمتي (6) نعم، أنا طالب جديد (7) هؤلاء أصدقائي', 'Answer: (1) مَنْ هٰذِهِ؟ (2) مَنْ هٰذَا؟ (3) مَنْ هٰذِهِ؟ (4) هَلْ هٰذَا جَدُّكَ؟ (5) هَلْ هٰذِهِ خَالَتُكَ؟ (6) هَلْ أَنْتَ طَالِبٌ جَدِيدٌ؟ (7) مَنْ هٰؤُلَاءِ؟')
    ] },
    { title: 'Exercise 5: Choose the suitable word (pages 72-73)', questions: [
      q12(10, '5', 'Complete with the right word: (1) الرمان مفيد جدا (إلى / في / على) الصيف (2) وفي الدكان موز (أخضر / أسمر / أحمر) أيضا (3) وهذا الدكان لرجل (اسمها / اسمك / اسمه) فريد (4) الدكان يغلق يوم الأحد (في كل / من كل / على كل) أسبوع (5) يا صديقي، هل (أنت / أنتِ / أنا) طالب؟', 'Answer: (1) فِي (2) أَخْضَرُ (3) اِسْمُهُ (4) فِي كُلِّ (5) أَنْتَ.')
    ] },
    { title: 'Exercises 6-7: Question words (pages 74-75)', questions: [
      q12(11, '6', 'Name the question particle and question nouns, with their meaning in Assamese.', 'Answer: حرف الاستفهام: هَلْ and أَ (আছেনে?); question nouns: مَنْ who (কোন), مَا what (কি), مَاذَا what (কি, কিটো), كَيْفَ how (কেনে), أَيْنَ where (ক\'ত), مَتَى when (কেতিয়া), كَمْ how many (কিমান), أَيّ which (কোন).'),
      q12(12, '7', 'Fill with (هل، أين، ماذا، كم): (1) ... كتابا عندك؟ (2) ... يعيش السمك؟ (3) ... تتعلم اللغة العربية؟ (4) ... تحمل معك إلى المدرسة؟ (5) ... يسكن الفلاح؟ (6) ... طالبا في صفك؟ (7) ... عندك روبية؟ (8) ... يفعل في الغرفة؟', 'Answer: (1) هَلْ (2) أَيْنَ (3) هَلْ (4) مَاذَا (5) أَيْنَ (6) كَمْ (7) كَمْ (8) مَاذَا.')
    ] },
    { title: 'Exercise 8: Handwriting (page 75)', questions: [
      q12(13, '8', 'Write the sentence in good handwriting and give its meaning: اَلنِّظَامُ أَسَاسُ النَّجَاحِ', 'Answer: order (discipline) is the basis of success. The student copies the sentence with all signs.')
    ] },
    { title: 'Exercise 9: The verb كَتَبَ (page 76)', questions: [
      q12(14, '9 (1)', 'Write the past tense (الماضي) of كَتَبَ for the 3rd person (غائب), masculine and feminine, singular, dual and plural.', 'Answer: masculine: كَتَبَ، كَتَبَا، كَتَبُوا; feminine: كَتَبَتْ، كَتَبَتَا، كَتَبْنَ.'),
      q12(15, '9 (2)', 'Write the present tense (المضارع) of كَتَبَ for all persons.', 'Answer: غائب: يَكْتُبُ، يَكْتُبَانِ، يَكْتُبُونَ؛ تَكْتُبُ، تَكْتُبَانِ، يَكْتُبْنَ. حاضر: تَكْتُبُ، تَكْتُبَانِ، تَكْتُبُونَ؛ تَكْتُبِينَ، تَكْتُبَانِ، تَكْتُبْنَ. متكلم: أَكْتُبُ، نَكْتُبُ.')
    ] },
    { title: 'Exercise 10: Word meanings (page 77)', questions: [
      q12(16, '10 (1)', 'Write the Assamese meaning of: دُكَّان، الْفَوَاكِه، قِسْم، مَوْجُود، تَمْر، رُمَّان، عِنَب، تُفَّاح، مَوْز، جَوَافَة، بُرْتُقَال، أَنْبَج، أَنَانَاس، كُمَّثْرَى', 'Answer: shop (দোকান); fruits (ফল-মূল); kind (প্ৰকাৰ); available (মজুত); dates (খেজুৰ); pomegranate (ডালিম); grapes (আঙুৰ); apple (আপেল); banana (কল); guava (মধুৰী আম); orange (সুমথিৰা টেঙা); mango (আম); pineapple (আনাৰস); pear (নাচপতি).'),
      q12(17, '10 (2)', 'Write the Assamese meaning of: مُفِيد، جِدًّا، الصَّيْف، أَيْضًا، قِنْو، مُعَلَّق، أَصْفَر، أَخْضَر، مَشْهُور، تَاجِر، شَرِيف، يُغْلَق، أُسْبُوع، يُفْتَح، بَقِيَّة', 'Answer: useful (উপকাৰী); very (অতি); summer (গ্ৰীষ্ম কাল); also (ও); bunch (থোক); hanging (ওলোমা); yellow (হালধীয়া); green (সেউজীয়া); famous (প্ৰসিদ্ধ); merchant (ব্যৱসায়ী); honest (সৎ); is closed (বন্ধ থাকে); week (সপ্তাহ); is opened (খোলা থাকে); remaining (অৱশিষ্ট).')
    ] }
  ]
};

const LESSONS = { 1: lesson1, 2: lesson2, 3: lesson3, 4: lesson4, 5: lesson5, 6: lesson6, 7: lesson7, 8: lesson8, 9: lesson9, 10: lesson10, 11: lesson11, 12: lesson12 };

module.exports = {
  id: 'c9-arabic-as',
  both: true,   // same textbook in Assamese and English medium
  subject: 'Arabic',
  class: 9,
  medium: 'Assamese',
  sourceLang: 'Assamese',
  chapters: L.map(([kind, title], i) => LESSONS[i + 1] || { no: i + 1, title, kind: 'পাঠ ' + (i + 1) + ' · ' + kind, locked: true, sections: [] })
};
