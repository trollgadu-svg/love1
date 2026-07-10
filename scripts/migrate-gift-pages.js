const fs = require('fs');
const path = require('path');

const giftFiles = [
  'src/app/gifts/anniversary-gifts/page.tsx',
  'src/app/gifts/apology-gifts/page.tsx',
  'src/app/gifts/birthday-gifts/page.tsx',
  'src/app/gifts/christmas-gifts/page.tsx',
  'src/app/gifts/experience-gifts-for-couples/page.tsx',
  'src/app/gifts/gifts-for-boyfriend/ClientInteractive.tsx',
  'src/app/gifts/long-distance-gifts/page.tsx',
  'src/app/gifts/luxury-romantic-gifts/page.tsx',
  'src/app/gifts/personalized-romantic-gifts/page.tsx',
  'src/app/gifts/proposal-gifts/page.tsx',
  'src/app/gifts/under-500/page.tsx',
  'src/app/gifts/under-1000/page.tsx',
  'src/app/gifts/under-2000/page.tsx',
  'src/app/gifts/under-5000/page.tsx',
  'src/app/gifts/under-10000/page.tsx',
];

let totalReplaced = 0;

for (const relPath of giftFiles) {
  const filePath = path.resolve(relPath);
  if (!fs.existsSync(filePath)) {
    console.log(`SKIP (not found): ${relPath}`);
    continue;
  }

  let content = fs.readFileSync(filePath, 'utf8');
  const original = content;

  // 1. Replace import Image from 'next/image' with SmartImage import
  content = content.replace(
    /import Image from ['"]next\/image['"];?\s*/g,
    `import { SmartImage } from '@/components/ui/SmartImage';\n`
  );

  // 2. Remove duplicate imports of SmartImage if they appear
  const lines = content.split('\n');
  const seen = new Set();
  const deduped = lines.filter(line => {
    if (line.includes("from '@components/ui/SmartImage'") || line.includes("from '@/components/ui/SmartImage'")) {
      if (seen.has('smartimage')) return false;
      seen.add('smartimage');
    }
    return true;
  });
  content = deduped.join('\n');

  // 3. Replace <Image with <SmartImage (but not if already SmartImage)
  // Simple approach: replace standalone <Image with <SmartImage
  content = content.replace(/(?<!Smart)(<Image\b)/g, '<SmartImage');

  // 4. For images with priority, add variant="hero"
  // We need to be smarter - only add variant if not already present
  // Pattern: <SmartImage ... priority ... (no variant)>
  content = content.replace(
    /(<SmartImage[^>]*?priority[^>]*?)>/g,
    (match) => {
      if (match.includes('variant=')) return match;
      // Find the src attribute to determine if it's a hero
      return match.replace(/>$/, ' variant="hero">');
    }
  );

  // 5. For non-priority filled images without variant, add variant="card"
  // Match <SmartImage ... fill ... (no variant, no priority)>
  const fillNoVariantRegex = /(<SmartImage(?!.*?variant=)(?=.*?fill)[^>]*?)>/g;
  content = content.replace(fillNoVariantRegex, (match) => {
    if (match.includes('variant=') || match.includes('priority')) return match;
    return match.replace(/>$/, ' variant="card">');
  });

  // Also handle SmartImage with sizes but no variant/priority
  content = content.replace(
    /(<SmartImage(?!.*?variant=)(?!.*?priority)(?=.*?sizes=)[^>]*?)>/g,
    (match) => {
      if (match.includes('variant=') || match.includes('priority')) return match;
      return match.replace(/>$/, ' variant="card">');
    }
  );

  // Clean up: remove empty lines before imports
  content = content.replace(/\n{3,}/g, '\n\n');

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    const replaced = (content.match(/SmartImage/g) || []).length - (original.match(/SmartImage|Image/g) || []).length;
    totalReplaced += replaced;
    console.log(`✅ ${relPath}`);
  } else {
    console.log(`⏭️ ${relPath} (no changes)`);
  }
}

console.log(`\n📊 Total SmartImage replacements: ${totalReplaced}`);