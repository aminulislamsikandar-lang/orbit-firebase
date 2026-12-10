// Class 10 SEBA Assamese (Assamese medium). Chapter list only for now: every chapter is locked until its text, notes and questions are added.
const C = ['বৰগীত', 'জিকিৰ', 'প্ৰশস্তি', 'মই অসমীয়া', 'দৃশ্যান্তৰ', 'উদ্যোগী হওঁ আহাঁ', 'ভাৰতীয় সংস্কৃতি', 'অসমৰ জনগোষ্ঠীৰ গাঁথনি আৰু সংস্কৃতি', 'ইণ্টাৰনেটৰ তিতা–মিঠা', 'অৰুণিমা সিনহা', 'অৰণ্য যাত্ৰা', 'পাৰস্যত এভুমুখি', 'কানাইৰ চাতুৰী', 'ধৰ ঝাড়ু ধৰ ভাই', 'বিষাদযোগ', 'প্ৰাচীন ভাৰতীয় শিক্ষা', 'ঋজুভাৰতী'];
const X = [['বৈচিত্ৰ্যময় অসম', 'দ্ৰুত পাঠ'], ['ব্যাকৰণ', 'ব্যাকৰণ'], ['আবেদন আৰু প্ৰতিবেদন লিখন', 'ৰচনা'], ['ৰচনা', 'ৰচনা'], ['ভাৱ সম্প্ৰসাৰণ', 'ৰচনা']];
module.exports = {
  id: 'c10-assamese',
  subject: 'Assamese',
  class: 10,
  medium: 'Assamese',
  sourceLang: 'Assamese',
  chapters: C.map((title, i) => ({ no: i + 1, title, locked: true, sections: [] })).concat(X.map(([title, kind], i) => ({ no: C.length + i + 1, title, kind, locked: true, sections: [] })))
};
