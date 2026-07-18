const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  const files = fs.readdirSync(dir);
  
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      walkDir(fullPath, callback);
    } else if (stat.isFile() && file === 'page.tsx' && fullPath.includes('[page]')) {
      callback(fullPath);
    }
  }
}

function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  
  if (content.includes('+ "/page/" +')) {
    const originalContent = content;
    content = content.replace(/\+ "\/page\/" \+/g, '+ "/" +');
    
    if (content !== originalContent) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Fixed: ${filePath}`);
      return true;
    }
  }
  return false;
}

console.log('Fixing pagination URLs...');

let messagesFixed = 0;
walkDir('c:\\Users\\saiww\\loveverse-frontend\\src\\app\\messages', (file) => {
  if (fixFile(file)) messagesFixed++;
});
console.log(`Fixed ${messagesFixed} message files`);

let quotesFixed = 0;
walkDir('c:\\Users\\saiww\\loveverse-frontend\\src\\app\\quotes', (file) => {
  if (fixFile(file)) quotesFixed++;
});
console.log(`Fixed ${quotesFixed} quote files`);

console.log(`Total fixed: ${messagesFixed + quotesFixed} files`);
