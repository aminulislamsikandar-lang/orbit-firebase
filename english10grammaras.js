// Class 10 English Grammar (SEBA), Assamese medium. The grammar is the same in both mediums, so this course is a copy of english10grammar.js
// (c10-grammar) with its own course id and its own question ids (g10a<chapter>-...), and medium 'Assamese'. Edit english10grammar.js only: this follows it.
// `sameAs` tells the Esperto syllabus builder to list the book once (the content is identical).
const base = require('./english10grammar.js');
module.exports = JSON.parse(JSON.stringify(base).replace(/"id":"g10c/g, '"id":"g10a').replace(/"id":"c10-grammar"/, '"id":"c10-grammar-as"'));
module.exports.medium = 'Assamese';
module.exports.sameAs = 'c10-grammar';
