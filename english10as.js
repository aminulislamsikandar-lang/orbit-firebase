// Class 10 English (First Flight), Assamese medium. The English subject is the same in both mediums, so this course is a copy of english10.js
// (c10-english) with its own course id and its own question ids (e10a<chapter>-...), and medium 'Assamese'. Edit english10.js only: this follows it.
// `sameAs` tells the Esperto syllabus builder to list the book once (the content is identical).
const base = require('./english10.js');
module.exports = JSON.parse(JSON.stringify(base).replace(/"id":"e10c/g, '"id":"e10a').replace(/"id":"c10-english"/, '"id":"c10-english-as"'));
module.exports.medium = 'Assamese';
module.exports.sameAs = 'c10-english';
