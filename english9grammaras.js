// Class 9 English Grammar (SEBA), Assamese medium: the same book as english9grammar.js, with its own course id and question ids (g9a<chapter>-...).
const base = require('./english9grammar.js');
module.exports = JSON.parse(JSON.stringify(base).replace(/"id":"g9c/g, '"id":"g9a').replace(/"id":"c9-grammar"/, '"id":"c9-grammar-as"'));
module.exports.medium = 'Assamese';
module.exports.sameAs = 'c9-grammar';
