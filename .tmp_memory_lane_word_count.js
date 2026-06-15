const fs = require('fs');
const text = fs.readFileSync('src/data/proposalIdeas.ts', 'utf8');
const match = text.match(/longStory: `([\s\S]*?)`,\n\n  atmosphere:/);
if (!match) {
  console.error('longStory block not found');
  process.exit(1);
}
const story = match[1];
const count = story.trim().split(/\s+/).filter(Boolean).length;
console.log('wordCount', count);
