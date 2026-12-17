// Class 9 English Grammar (SEBA), English medium. Class 9 studies the same grammar as Class 10, so this course is a copy of english10grammar.js
// with its own course id and question ids (g9c<chapter>-...). Edit english10grammar.js only: this follows it.
const base = require('./english10grammar.js');
module.exports = JSON.parse(JSON.stringify(base).replace(/"id":"g10c/g, '"id":"g9c').replace(/"id":"c10-grammar"/, '"id":"c9-grammar"').replace(/Class 10/g, 'Class 9'));
module.exports.class = 9;
