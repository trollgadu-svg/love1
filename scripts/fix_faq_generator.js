const fs = require('fs');
const path = require('path');

// Fix the generator script - replace q and a with question and answer
const generatorPath = 'scripts/generate_remaining_quote_pages.js';
let genContent = fs.readFileSync(generatorPath, 'utf8');

genContent = genContent.replace(/{ q: /g, '{ question: ');
genContent = genContent.replace(/, a: /g, ', answer: ');

fs.writeFileSync(generatorPath, genContent, 'utf8');
console.log('Fixed generator script');

// Now run it
require('./generate_remaining_quote_pages.js');