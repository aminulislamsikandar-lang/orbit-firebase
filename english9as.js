// SEBA Class 9 English (Beehive and Moments), Assamese medium. The English subject is the same in both mediums, so this course is a copy of english9.js
// (c9-english) with its own course id and its own question ids (en9asc<chapter>-...), and medium 'Assamese'. Edit english9.js only: this follows it.
const base = require('./english9.js');
module.exports = JSON.parse(JSON.stringify(base).replace(/"id":"en9c/g, '"id":"en9asc').replace(/"id":"c9-english"/, '"id":"c9-english-as"'));
module.exports.medium = 'Assamese';
module.exports.sourceLang = 'English';
