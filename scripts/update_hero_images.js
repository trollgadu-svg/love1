const fs = require('fs');
const path = require('path');

const heroImages = {
  "long-distance-love-quotes": "https://images.unsplash.com/photo-1463100099107-aa0980c362e6?w=1200&h=500&fit=crop",
  "love-proposal-quotes": "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=1200&h=500&fit=crop",
  "marriage-quotes": "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&h=500&fit=crop",
  "sad-love-quotes": "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=1200&h=500&fit=crop",
  "friendship-love-quotes": "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=1200&h=500&fit=crop",
  "quotes-for-husband": "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1200&h=500&fit=crop",
  "quotes-for-wife": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1200&h=500&fit=crop",
  "funny-anniversary-quotes": "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1200&h=500&fit=crop",
  "short-anniversary-captions": "https://images.unsplash.com/photo-1478128459585-af2ff1cd8b3c?w=1200&h=500&fit=crop",
  "instagram-anniversary-captions": "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&h=500&fit=crop",
  "instagram-captions": "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?w=1200&h=500&fit=crop",
};

const baseDir = "src/app/quotes";

for (const [category, heroUrl] of Object.entries(heroImages)) {
  const filepath = path.join(baseDir, category, "[page]", "page.tsx");
  try {
    let content = fs.readFileSync(filepath, 'utf8');
    if (!content.includes("heroImage")) {
      // Replace isFirstPage={currentPage === 1} with isFirstPage={currentPage === 1} heroImage="..."
      const newContent = content.replace(
        'isFirstPage={currentPage === 1}',
        `isFirstPage={currentPage === 1} heroImage="${heroUrl}"`
      );
      if (newContent !== content) {
        fs.writeFileSync(filepath, newContent, 'utf8');
        console.log(`✓ Updated ${category}`);
      } else {
        console.log(`✗ Could not update ${category} - pattern not found`);
      }
    } else {
      console.log(`- Skipped ${category} - already has heroImage`);
    }
  } catch (err) {
    if (err.code === 'ENOENT') {
      console.log(`! File not found: ${filepath}`);
    } else {
      console.log(`! Error processing ${category}: ${err.message}`);
    }
  }
}

console.log("\nDone!");