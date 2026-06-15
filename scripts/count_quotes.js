const fs = require('fs');
const files = {
  'romantic-love-quotes': 'romanticLoveQuotes',
  'deep-love-quotes': 'deepLoveQuotes',
  'i-love-you-quotes': 'iLoveYouQuotes',
  'soulmate-quotes': 'soulmateQuotes',
  'relationship-quotes': 'relationshipQuotes',
  'short-love-quotes': 'shortLoveQuotes',
  'missing-you-quotes': 'missingYouQuotes'
};
Object.entries(files).forEach(([dir, exportName]) => {
  const content = fs.readFileSync(`src/app/quotes/${dir}/${exportName}.ts`, 'utf8');
  const quotes = (content.match(/["'].*?["']/g) || []).length;
  console.log(`${dir}: ${quotes} quotes (${Math.ceil(quotes / 40)} pages)`);
});