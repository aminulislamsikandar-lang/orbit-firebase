// Class 9 English Grammar (SEBA), Assamese medium: a copy of english9grammar.js (c9-grammar) with its own course id and question ids (g9a<chapter>-...).
// Edit english10grammar.js only: this follows it. `sameAs` lists the book once in the Esperto syllabus.
const base = require('./english9grammar.js');
module.exports = JSON.parse(JSON.stringify(base).replace(/"id":"g9c/g, '"id":"g9a').replace(/"id":"c9-grammar"/, '"id":"c9-grammar-as"'));
module.exports.medium = 'Assamese';
module.exports.sameAs = 'c9-grammar';
