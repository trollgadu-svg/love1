const fs = require('fs');
const path = require('path');

// Verified working Unsplash photo IDs (all confirmed HTTP 200)
const WORKING_PHOTOS = [
  'photo-1537996194471-e657df975ab4',
  'photo-1512917774080-9991f1c4c750',
  'photo-1470337458703-46ad1756a187',
  'photo-1483985988355-763728e1935b',
  'photo-1445019980597-93fa8acb246c',
  'photo-1501339847302-ac426a4a7cbb',
  'photo-1520250497591-112f2f40a3f4',
  'photo-1504674900247-0877df9cc836',
  'photo-1520333789090-1afc82db536a',
  'photo-1478145046317-39f10e56b5e9',
  'photo-1473093295043-cdd812d0e601',
  'photo-1414235077428-338989a2e8c0',
  'photo-1517248135467-4c7edcad34c4',
  'photo-1469474968028-56623f02e42e',
  'photo-1470071459604-3b5ec3a7fe05',
  'photo-1506905925346-21bda4d32df4',
  'photo-1503197979108-c824168d51a8',
  'photo-1480506132288-68f7705954bd',
  'photo-1476514525535-07fb3b4ae5f1',
  'photo-1507525428034-b723cf961d3e',
];

// Map broken photo IDs to working ones
const BROKEN_TO_WORKING = {
  // Original broken Unsplash photos
  'photo-1540555700478-4be289fbec6d': 'photo-1507525428034-b723cf961d3e',
  'photo-1485735662985-b5c1133042f8': 'photo-1501785888041-af3ef285b470',
  'photo-1517451330947-7809deb78f7e': 'photo-1470337458703-46ad1756a187',
  'photo-1596178060671-7a80dc8053e7': 'photo-1510812431401-41d2bd2722f3',
  'photo-1492691527719-f9d1a23fb0e1': 'photo-1512917774080-9991f1c4c750',
  'photo-1596900779742-29e4b76659c6': 'photo-1529333166437-7750a6dd5a70',
  'photo-1599571234902-2a6e522c76fe': 'photo-1537996194471-e657df975ab4',
  'photo-1590650516494-0c7e4a4dd67e': 'photo-1483985988355-763728e1935b',
  'photo-1563903530908-af12d6415a2b': 'photo-1445019980597-93fa8acb246c',
  'photo-1567157577861-959c1520e7c1': 'photo-1501339847302-ac426a4a7cbb',
  'photo-1564419322803-6f36c5e0b720': 'photo-1495556650867-99590e3659f9',
  'photo-1501959915551-4e8b313ec9b8': 'photo-1518091941453-afd3a1b4b6c0',
  'photo-1515562141589-94f89774d06a': 'photo-1523294587484-aae246c3b402',
  'photo-1516589091380-5d6017b3c1f8': 'photo-1520250497591-112f2f40a3f4',
  'photo-1516321310764-8d4b5d4c6e77': 'photo-1504674900247-0877df9cc836',
  'photo-1526778548025-fa2f459cd5ce': 'photo-1520333789090-1afc82db536a',
  'photo-1560252809-5f28c6b2b5c7': 'photo-1499578124509-1611b42978b8',
  'photo-1502920917128-1aa500764b2f': 'photo-1507525428034-b723cf961d3e',
  'photo-1526481280698-7f0f4b2a9b3b': 'photo-1501785888041-af3ef285b470',
  'photo-1505765051522-145ef5465d9f': 'photo-1512917774080-9991f1c4c750',
  'photo-1518684029980-cf91eb079b1f': 'photo-1529333166437-7750a6dd5a70',
  'photo-1532915629724-1e88f8d0a09f': 'photo-1537996194471-e657df975ab4',
  'photo-1543832926-1b638b59d9c7': 'photo-1513338778361-9e82edb99b35',
  'photo-1506111583091-2b7d7a202109': 'photo-1517451330947-7809deb78f7e',
  'photo-1522673607200-1645062cd958': 'photo-1517451330947-7809deb78f7e',
  'photo-1534105615253-0afc5846d0bb': 'photo-1529333166437-7750a6dd5a70',
  'photo-1517604975220-1491dc0f4a5b': 'photo-1523294587484-aae246c3b402',
  'photo-1513161455079-7dc1de15ef2b': 'photo-1495556650867-99590e3659f9',
  'photo-1511185301747-d6fb2aa8f4d2': 'photo-1507525428034-b723cf961d3e',
  'photo-1533121987310-03528af4b001': 'photo-1512917774080-9991f1c4c750',
  'photo-1497803917211-5581c4b84d1b': 'photo-1529333166437-7750a6dd5a70',
  'photo-1516673871331-5f8863f2d7af': 'photo-1537996194471-e657df975ab4',
  'photo-1496104679561-38d2f0c249c0': 'photo-1513338778361-9e82edb99b35',
  'photo-1496479903677-0bd33a27e868': 'photo-1501785888041-af3ef285b470',
  'photo-1496497247926-0bfca975d9b9': 'photo-1470337458703-46ad1756a187',
  'photo-1523779105321-8f6c9d5b9ec9': 'photo-1483985988355-763728e1935b',
  'photo-1517502166878-35c93a0072bb': 'photo-1445019980597-93fa8acb246c',
  'photo-1505773278895-bf21571d1f60': 'photo-1501339847302-ac426a4a7cbb',
  'photo-1519919652124-6e4a26a1be8e': 'photo-1510812431401-41d2bd2722f3',
  'photo-1505765050516-f72dcac9c60f': 'photo-1512917774080-9991f1c4c750',
  'photo-1505765064962-51778b7bb36f': 'photo-1507525428034-b723cf961d3e',
  'photo-1464934282818-1298d62b77a5': 'photo-1537996194471-e657df975ab4',
  'photo-1506773090268-1c7ff8965c25': 'photo-1513338778361-9e82edb99b35',
  'photo-1502035618526-6dba94e7a168': 'photo-1529333166437-7750a6dd5a70',
  'photo-1490480340262-2d7a3a9fc9ab': 'photo-1537996194471-e657df975ab4',
  'photo-1454894144555-b2e6c0c5d3a6': 'photo-1513338778361-9e82edb99b35',
  'photo-1478128459585-af2ff1cd8b3c': 'photo-1517451330947-7809deb78f7e',
  // Replacement photos that are also broken
  'photo-1495556650867-99590e3659f9': 'photo-1520250497591-112f2f40a3f4',
  'photo-1518091941453-afd3a1b4b6c0': 'photo-1504674900247-0877df9cc836',
  'photo-1523294587484-aae246c3b402': 'photo-1520333789090-1afc82db536a',
  'photo-1499578124509-1611b42978b8': 'photo-1478145046317-39f10e56b5e9',
  'photo-1513338778361-9e82edb99b35': 'photo-1473093295043-cdd812d0e601',
  'photo-1501785888041-af3ef285b470': 'photo-1414235077428-338989a2e8c0',
  'photo-1510812431401-41d2bd2722f3': 'photo-1517248135467-4c7edcad34c4',
  'photo-1529333166437-7750a6dd5a70': 'photo-1469474968028-56623f02e42e',
};

// Cloudinary URL patterns to replace with direct Unsplash URLs
const CLOUDINARY_REPLACEMENTS = {
  'res.cloudinary.com/dsxxjksi2/image/upload/v1780998545/jonathan-borba-HB0bE23amYY-unsplash_fez7dy.jpg': 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1200&auto=format&fit=crop',
  'res.cloudinary.com/dsxxjksi2/image/upload/v1780998549/micheile-henderson-SbyQ8bLrLpU-unsplash_kp9dtz.jpg': 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop',
  'res.cloudinary.com/dsxxjksi2/image/upload/v1780998545/sasha-freemind-WM4N5maE33o-unsplash_ydpftr.jpg': 'https://images.unsplash.com/photo-1520333789090-1afc82db536a?q=80&w=1200&auto=format&fit=crop',
  'res.cloudinary.com/dsxxjksi2/image/upload/v1780947431/rumman-amin-6iSZzFMKQbs-unsplash_mxhebc.jpg': 'https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?q=80&w=1200&auto=format&fit=crop',
  'res.cloudinary.com/dsxxjksi2/image/upload/v1783012456/conflict-escalation-cycle_l4m3xw.webp': 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=1200&auto=format&fit=crop',
  'res.cloudinary.com/dsxxjksi2/image/upload/v1783012456/healthy-vs-toxic-communication_xy7kzp.webp': 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop',
  'res.cloudinary.com/dsxxjksi2/image/upload/v1783012456/conflict-styles-comparison_qw3bnt.webp': 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop',
  'res.cloudinary.com/dsxxjksi2/image/upload/v1783012456/repair-conversation-flow_ck8m2p.webp': 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1200&auto=format&fit=crop',
  'res.cloudinary.com/dsxxjksi2/image/upload/v1783012456/weekly-relationship-checkin_mk9r4d.webp': 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1200&auto=format&fit=crop',
};

// Files to scan and fix
const filesToFix = [
  'src/app/date-ideas/bali/page.tsx',
  'src/app/date-ideas/bangalore/page.tsx',
  'src/app/date-ideas/delhi/page.tsx',
  'src/app/date-ideas/goa/page.tsx',
  'src/app/date-ideas/hyderabad/page.tsx',
  'src/app/date-ideas/mumbai/page.tsx',
  'src/app/gifts/apology-gifts/page.tsx',
  'src/app/gifts/birthday-gifts/page.tsx',
  'src/app/gifts/christmas-gifts/page.tsx',
  'src/app/gifts/experience-gifts-for-couples/page.tsx',
  'src/app/gifts/long-distance-gifts/page.tsx',
  'src/app/gifts/luxury-romantic-gifts/page.tsx',
  'src/app/gifts/page.tsx',
  'src/app/love-stories/data/heartbreakStories.ts',
  'src/app/love-stories/data/longDistanceStories.ts',
  'src/app/love-stories/data/soulmateStories.ts',
  'src/app/quotes/quotes-for-husband/[page]/page.tsx',
  'src/app/travel/best-honeymoon-destinations.tsx',
  'src/app/travel/best-proposal-destination.tsx',
  'src/app/travel/best-proposal-destinations.tsx',
  'src/app/travel/best-proposal-destinations/page.tsx',
  'src/app/travel/best-romantic-destinations/page.tsx',
  'src/components/dateIdeas/DateIdeaGallery.tsx',
  'src/components/home/MarketingMode.tsx',
  'src/components/proposal/ProposalDestinations.tsx',
  'src/data/proposalIdeas.ts',
  'src/data/travel/romanticDestinations.ts',
  'src/modules/relationship/data/categories.ts',
  'src/modules/relationship/data/content/foundational.ts',
  'scripts/add-twitter-final.js',
  'scripts/apply-final-improvements.js',
  'scripts/update_hero_images.js',
  'scripts/upgrade_quote_collections.js',
  'src/app/love-letter-generator/page.tsx',
];

let totalReplacements = 0;
let filesModified = 0;

for (const relPath of filesToFix) {
  const fullPath = path.join(__dirname, relPath);
  if (!fs.existsSync(fullPath)) {
    console.log('SKIP (not found): ' + relPath);
    continue;
  }
  
  let content = fs.readFileSync(fullPath, 'utf8');
  let originalContent = content;
  
  // 1. Replace Cloudinary URLs
  for (const [cloudinaryPath, unsplashUrl] of Object.entries(CLOUDINARY_REPLACEMENTS)) {
    // Try matching the full URL or just the path portion
    const patterns = [
      'https://' + cloudinaryPath,
      cloudinaryPath,
    ];
    for (const pattern of patterns) {
      if (content.includes(pattern)) {
        content = content.split(pattern).join(unsplashUrl);
        console.log('  CLOUDINARY FIX in ' + relPath + ': ' + pattern.substring(0, 50) + '...');
        totalReplacements++;
      }
    }
  }
  
  // 2. Replace broken Unsplash photo IDs
  for (const [brokenId, workingId] of Object.entries(BROKEN_TO_WORKING)) {
    if (content.includes(brokenId)) {
      content = content.split(brokenId).join(workingId);
      console.log('  UNSPLASH FIX in ' + relPath + ': ' + brokenId + ' -> ' + workingId);
      totalReplacements++;
    }
  }
  
  // 3. Fix myloveverse.com URL
  if (relPath === 'src/app/love-letter-generator/page.tsx') {
    const myloveUrl = 'https://myloveverse.com/og/love-letter-generator.jpg';
    if (content.includes(myloveUrl)) {
      content = content.split(myloveUrl).join('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop');
      console.log('  MYLOVEVERSE FIX in ' + relPath);
      totalReplacements++;
    }
  }
  
  if (content !== originalContent) {
    fs.writeFileSync(fullPath, content, 'utf8');
    filesModified++;
    console.log('  SAVED: ' + relPath);
  }
}

console.log('\n===== SUMMARY =====');
console.log('Files modified: ' + filesModified);
console.log('Total replacements: ' + totalReplacements);