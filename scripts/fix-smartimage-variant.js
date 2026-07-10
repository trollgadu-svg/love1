const fs = require('fs');

const files = [
  'src/app/gifts/anniversary-gifts/page.tsx',
  'src/app/gifts/apology-gifts/page.tsx',
  'src/app/gifts/birthday-gifts/page.tsx',
  'src/app/gifts/christmas-gifts/page.tsx',
  'src/app/gifts/experience-gifts-for-couples/page.tsx',
  'src/app/gifts/long-distance-gifts/page.tsx',
  'src/app/gifts/luxury-romantic-gifts/page.tsx',
  'src/app/gifts/personalized-romantic-gifts/page.tsx',
  'src/app/gifts/proposal-gifts/page.tsx',
  'src/app/gifts/under-1000/page.tsx',
  'src/app/gifts/under-10000/page.tsx',
  'src/app/gifts/under-2000/page.tsx',
  'src/app/gifts/under-500/page.tsx',
  'src/app/gifts/under-5000/page.tsx',
  'src/app/gifts/gifts-for-boyfriend/ClientInteractive.tsx',
];

let fixed = 0;
let noChange = 0;

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  
  // Fix pattern: `  / variant="hero">` → move variant before `/>`
  const newContent = content.replace(
    /(\s+)\/\s+variant="(hero|card)">/g,
    '\n          variant="$2"\n        />'
  );
  
  if (newContent !== content) {
    fs.writeFileSync(file, newContent, 'utf8');
    console.log('FIXED: ' + file);
    fixed++;
  } else {
    console.log('NO CHANGE: ' + file);
    noChange++;
  }
}

console.log('\nDone. Fixed: ' + fixed + ', No change: ' + noChange);