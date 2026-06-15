/**
 * Add Twitter cards to date-ideas city pages
 */
const fs = require('fs');
const path = require('path');

const pages = [
  'src/app/date-ideas/bangalore/page.tsx',
  'src/app/date-ideas/delhi/page.tsx',
  'src/app/date-ideas/goa/page.tsx',
  'src/app/date-ideas/hyderabad/page.tsx',
  'src/app/date-ideas/mumbai/page.tsx',
];

for (const p of pages) {
  const fullPath = path.join(__dirname, '..', p);
  let content = fs.readFileSync(fullPath, 'utf-8');
  
  // Skip if already has twitter
  if (content.includes('twitter:') && content.includes('summary_large_image')) {
    console.log(`  SKIP (has twitter): ${p}`);
    continue;
  }
  
  // Find the openGraph block to extract metadata
  const ogTitleMatch = content.match(/title:\s*"([^"]+)"/);
  const ogDescMatch = content.match(/description:\s*"([^"]+)"/);
  const ogImageMatch = content.match(/url:\s*"([^"]+\.(?:jpg|jpeg|png))"/);
  
  const title = ogTitleMatch ? ogTitleMatch[1].replace(/\([^)]*\)/g, '').trim() : 'Date Ideas';
  const description = ogDescMatch ? ogDescMatch[1] : 'Explore romantic date ideas';
  const image = ogImageMatch ? ogImageMatch[1] : '/og/home-og.jpg';
  
  // Find the closing of the metadata object
  const metadataEnd = content.lastIndexOf('};');
  if (metadataEnd === -1) { console.log(`  FAIL: ${p}`); continue; }
  
  // Find the last '};' that closes the metadata - before the component
  // Look for the openGraph closing
  const closeBrace = content.lastIndexOf('  },\n};');
  if (closeBrace === -1) { console.log(`  FAIL (parse): ${p}`); continue; }
  
  const twitterBlock = `  twitter: {
    card: "summary_large_image",
    title: "${title}",
    description: "${description}",
    images: ["${image}"],
  },`;
  
  // Insert twitter before the last item in metadata
  // The openGraph is the last property, insert after its closing
  const ogCloseIndex = content.indexOf('  },\n};');
  if (ogCloseIndex === -1) { console.log(`  FAIL (og close): ${p}`); continue; }
  
  content = content.substring(0, ogCloseIndex) + '  },\n' + twitterBlock + '\n' + content.substring(ogCloseIndex + 3);
  
  fs.writeFileSync(fullPath, content, 'utf-8');
  console.log(`  ADDED TWITTER: ${p}`);
}

console.log('\nDone!');