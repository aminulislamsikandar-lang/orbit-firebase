// Class 3 Social Science (সমাজ বিজ্ঞান), Assamese medium (Halimon Nessa Academy). Only chapter 1 so far; other chapters are not listed until their pages are supplied.
// Question ids start with s3ac<chapter>- so they never clash with other courses. `context` is hidden from students and only sent to the AI; notes in our own words.
// Exercise question 1 (the two-pictures question) is left out on the teacher's instruction. Questions 3 and 4: the textbook answer pages were not supplied, so their keys are general knowledge.
const RULE = 'Write every answer in very simple Assamese (Assamese script) for a Class 3 child: short sentences, easy words. 4 marks = 4 short points or 4 to 5 short sentences. Use only the facts listed here; if you are not sure, say the child should ask the teacher.';

module.exports = {
  id: 'c3-social-as',
  subject: 'Social Science',
  class: 3,
  medium: 'Assamese',
  sourceLang: 'Assamese',
  chapters: [
    {
      no: 1, title: 'আমাৰ চৌপাশৰ পৰিবেশ', kind: 'অনুশীলনী',
      words: [
        ['পৰিবেশ', 'surroundings'], ['চৌপাশ', 'around us'], ['পৰিষ্কাৰ', 'clean'], ['লেতেৰা', 'dirty'], ['জাবৰ-জোঁথৰ', 'waste, garbage'],
        ['ডাষ্টবিন', 'dustbin'], ['নৰ্দমা', 'drain'], ['গাঁত', 'pit'], ['সাৰ', 'fertilizer, manure'], ['শাক-পাচলি', 'vegetables'],
        ['বীজাণু', 'germs'], ['বেমাৰ', 'illness'], ['ৰোগমুক্ত', 'free of disease'], ['স্বাস্থ্যৱান', 'healthy'], ['মুকলি', 'open'], ['দূষিত', 'polluted']
      ],
      context: `Chapter 1 "আমাৰ চৌপাশৰ পৰিবেশ" (Our surroundings), Class 3 Social Science. Notes for the AI, written in our own words. ${RULE}

Chapter gist: the book shows two pictures, one clean and tidy surrounding and one dirty. A clean surrounding is good for everybody. Activity: the child visits five houses nearby and lists the waste at each, where people throw it, whether there is a dustbin, and whether there is a drain for water collected in the yard. Waste can be put to use: dig a pit in the yard and throw the waste in; when it is full cover it with soil; after some days the waste rots, mixes with the soil and becomes manure (সাৰ), good for the vegetable garden at home. This keeps our surroundings clean and free of germs. For good health and to stay free of disease people need an open, clean surrounding. The teacher may dig a pit in the school ground too, and dig it up after some days so children see what happened to the waste.

Answer keys:
- Q2 ক সত্য (clean, open surroundings suit our living). খ অসত্য (waste goes in a dustbin or pit, not anywhere). গ সত্য (we make our surroundings dirty by careless throwing). ঘ সত্য (polluted air and dirty surroundings carry germs).
- Q3 (general knowledge, any 3 or 4 sensible points): put waste in a dustbin or pit and not anywhere; do not let water collect in the yard and keep a drain; keep the house and yard clean every day; put waste in a pit, cover with soil and make manure.
- Q4 (general knowledge, any 3 or 4 sensible points): germs grow in dirty places, waste and standing water; flies and mosquitoes carry germs to food; polluted air and dirty water spread germs; eating with dirty hands takes germs to the stomach.
- Q5 (from the chapter): dig a pit in the yard, throw waste in it, when full cover with soil, after some days it rots and becomes manure, put the manure in the vegetable garden; so the surroundings stay clean and germ-free.`,
      sections: [
        { title: 'অনুশীলনী', questions: [
          { id: 's3ac1-2', no: 2, label: '2.', text: 'সত্য নে অসত্য লিখা :',
            parts: ['ক) পৰিষ্কাৰ আৰু মুকলি পৰিবেশ আমাৰ বসবাসৰ বাবে উপযোগী।', `খ) জাবৰ-জোঁথৰ য'তে-ত'তে পেলাব লাগে।`, 'গ) আমাৰ চৌপাশৰ পৰিবেশ আমিয়েই লেতেৰা কৰোঁ।', 'ঘ) দূষিত বায়ু, অপৰিষ্কাৰ পৰিবেশে বেমাৰৰ বীজাণু কঢ়িয়ায়।'] },
          { id: 's3ac1-3', no: 3, label: '3.', text: 'আমাৰ চৌপাশৰ পৰিবেশ আমি কেনেকৈ পৰিষ্কাৰ কৰি ৰাখিব পাৰোঁ লিখা। (4)' },
          { id: 's3ac1-4', no: 4, label: '4.', text: 'বেমাৰৰ বীজাণু কেনেকৈ বিয়পি পৰে লিখা। (4)' },
          { id: 's3ac1-5', no: 5, label: '5.', text: 'পেলনীয়া জাবৰ কেনেদৰে কামত লগাব পাৰি বৰ্ণনা কৰা। (4)' }
        ] }
      ]
    }
  ]
};
