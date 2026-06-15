const fs = require('fs');

const categories = ['quotes-for-wife', 'funny-anniversary-quotes', 'short-anniversary-captions', 'instagram-captions'];

categories.forEach(slug => {
  const filePath = `src/app/quotes/${slug}/[page]/page.tsx`;
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Replace q: with question: and a: with answer: in faqItems
  content = content.replace(/{ q: /g, '{ question: ');
  content = content.replace(/, a: /g, ', answer: ');
  
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Fixed: ${filePath}`);
});

console.log('All FAQ types fixed!');