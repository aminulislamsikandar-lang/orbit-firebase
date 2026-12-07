// Class 9 General Science, SEBA, Assamese medium. Chapter titles only (all locked) until the questions are added.
// Question ids will start with sc9c<chapter>- so they never clash with other courses.
// Chapters with `locked: true` (and no sections) show a lock in the index.
const locked = (no, title) => ({ no, title, locked: true });

module.exports = {
  id: 'c9-science-as',
  subject: 'Science',
  class: 9,
  medium: 'Assamese',
  sourceLang: 'Assamese',
  chapters: [
    locked(1, 'আমাৰ চাৰিওকাষৰ বস্তুবোৰ'),
    locked(2, 'আমাৰ চাৰিওকাষৰ পদাৰ্থবোৰ বিশুদ্ধনে?'),
    locked(3, 'পৰমাণু আৰু অণু'),
    locked(4, 'পৰমাণুৰ গঠন'),
    locked(5, 'জীৱৰ মৌলিক একক'),
    locked(6, 'কলা'),
    locked(7, 'জীৱৰ বিচিত্ৰতা'),
    locked(8, 'গতি'),
    locked(9, 'বল আৰু গতি বিষয়ক সূত্ৰসমূহ'),
    locked(10, 'মহাকৰ্ষণ'),
    locked(11, 'কাৰ্য্য আৰু শক্তি'),
    locked(12, 'শব্দ'),
    locked(13, 'আমি অসুস্থ হওঁ কিয়?'),
    locked(14, 'প্ৰাকৃতিক সম্পদ'),
    locked(15, 'খাদ্য সম্পদৰ উৎকৰ্ষ সাধন')
  ]
};
