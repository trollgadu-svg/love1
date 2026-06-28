const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  const files = fs.readdirSync(dir, { withFileTypes: true });
  for (const file of files) {
    const fullPath = path.join(dir, file.name);
    if (file.isDirectory()) {
      walkDir(fullPath, callback);
    } else if (file.name === 'page.tsx') {
      callback(fullPath);
    }
  }
}

let count = 0;
walkDir('src/app/messages', (filePath) => {
  let content = fs.readFileSync(filePath, 'utf8');
  const original = content;
  
  // Replace /images/ with /og/ in URL paths
  content = content.replace(/\/images\//g, '/og/');
  
  if (content !== original) {
    fs.writeFileSync(filePath, content);
    count++;
    console.log('Fixed: ' + filePath);
  }
});

console.log('\nFixed ' + count + ' files.');