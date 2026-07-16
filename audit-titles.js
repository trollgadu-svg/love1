const fs = require('fs');
const data = JSON.parse(fs.readFileSync('seo-top-titles.json', 'utf8'));
const titles = data.titles;

const analysis = {
  missingLoveVerse: [],
  variablePlaceholders: [],
  tooLong: [],
  tooShort: [],
  weakCTR: [],
  generic: [],
  wrongDomain: []
};

titles.forEach(item => {
  const title = item.title;
  const file = item.file;
  
  // Check 1: Missing LoveVerse branding
  if (!title.includes('LoveVerse') && !title.includes('myloveverse')) {
    analysis.missingLoveVerse.push({file, title});
  }
  
  // Check 2: Variable placeholders not resolved
  if (title.includes('${') || title.includes('${count}')) {
    analysis.variablePlaceholders.push({file, title});
  }
  
  // Check 3: Title too long
  if (title.length > 65) {
    analysis.tooLong.push({file, title, length: title.length});
  }
  
  // Check 4: Title too short
  if (title.length < 30) {
    analysis.tooShort.push({file, title, length: title.length});
  }
  
  // Check 5: Weak CTR elements (missing power words)
  const hasPowerWords = title.match(/\d+\+|Best|Ultimate|Free|Guide|How|Top|Discover|Essential|Complete/i);
  if (!hasPowerWords && !file.includes('company') && !file.includes('sitemap') && !file.includes('faq')) {
    analysis.weakCTR.push({file, title});
  }
  
  // Check 6: Generic/weak titles
  if (title.match(/^\w+(\s\w+)?\s\|\s/) && title.length < 35) {
    analysis.generic.push({file, title});
  }
  
  // Check 7: Wrong domain branding
  if (title.includes('myloveverse.com')) {
    analysis.wrongDomain.push({file, title});
  }
});

console.log('=== CTR & SEO TITLE AUDIT ===\n');
console.log('✗ Missing LoveVerse Branding:', analysis.missingLoveVerse.length);
console.log('✗ Variable Placeholders:', analysis.variablePlaceholders.length);
console.log('✗ Too Long (>65 chars):', analysis.tooLong.length);
console.log('✗ Too Short (<30 chars):', analysis.tooShort.length);
console.log('✗ Weak CTR Power Words:', analysis.weakCTR.length);
console.log('✗ Generic/Weak Titles:', analysis.generic.length);
console.log('✗ Wrong Domain Branding:', analysis.wrongDomain.length);

const totalIssues = Object.values(analysis).reduce((sum,arr) => sum + arr.length, 0);
console.log('\n>>> Total issues found:', totalIssues);

// Save detailed report
fs.writeFileSync('title-audit-results.json', JSON.stringify(analysis, null, 2));
console.log('\nDetailed report saved to: title-audit-results.json');
