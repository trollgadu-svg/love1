const fs = require('fs');
const content = fs.readFileSync('src/modules/relationship/data/content/trust/how-to-deal-with-jealousy-in-a-relationship.ts', 'utf8');

function countWords(str) {
  return str.split(/\s+/).filter(w => w.length > 0).length;
}

// Extract everything between "content: {" and the last "}," before "seo:"
const contentStart = content.indexOf('content: {');
const seoStart = content.indexOf('seo: {', contentStart);
const contentBody = content.substring(contentStart, seoStart);

// Now extract all string values from this content body
// Match all double-quoted strings
const stringMatches = contentBody.match(/"((?:[^"\\]|\\.)*)"/g);
let totalWords = 0;
if (stringMatches) {
  for (const s of stringMatches) {
    // Remove the surrounding quotes
    const clean = s.slice(1, -1).replace(/\\n/g, ' ').replace(/\\"/g, '"').replace(/\\t/g, ' ');
    totalWords += countWords(clean);
  }
}

console.log(`Total word count (content body only): ${totalWords}`);