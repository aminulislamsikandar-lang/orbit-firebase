// Class 9 English Grammar (SEBA), English medium. Same grammar chapters as Class 10, so this course follows english10grammar.js
// with its own course id (c9-grammar), class 9 and its own question ids (g9c<chapter>-...). Edit english10grammar.js only: this follows it.
// Check the chapter list against the Class 9 syllabus before relying on it for exams.
const base = require('./english10grammar.js');
module.exports = JSON.parse(JSON.stringify(base).replace(/"id":"g10c/g, '"id":"g9c').replace(/Class 10/g, 'Class 9').replace(/"id":"c10-grammar"/, '"id":"c9-grammar"').replace(/"class":10/, '"class":9'));
module.exports.class = 9;
