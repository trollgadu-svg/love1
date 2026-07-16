const fs = require('fs');
const path = require('path');
const glob = require('glob');

// Find all page files with getSEOTitle imports
const files = glob.sync('src/app/**/page.tsx', { cwd: process.cwd() });

const missingDeclarations = [];
const hasDeclarations = [];

files.forEach(filePath => {
  const content = fs.readFileSync(filePath, 'utf8');
  
  if (content.includes("import { getSEOTitle }") || content.includes('import { getSEOTitle }')) {
    // Check if the declaration exists
    if (!content.includes('const optimizedTitle = getSEOTitle(__filename)')) {
      missingDeclarations.push(filePath);
    } else {
      hasDeclarations.push(filePath);
    }
  }
});

console.log(`\n📊 SEO Title Declaration Status\n`);
console.log(`Files WITH declaration: ${hasDeclarations.length}`);
console.log(`Files MISSING declaration: ${missingDeclarations.length}`);

if (missingDeclarations.length > 0) {
  console.log(`\n❌ Files missing 'const optimizedTitle = getSEOTitle(__filename);':\n`);
  missingDeclarations.forEach(file => {
    console.log(`  - ${file}`);
  });
}
