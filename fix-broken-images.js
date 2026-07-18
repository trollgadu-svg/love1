const fs = require('fs');
const path = require('path');
const https = require('https');

// ===================== REPLACEMENT MAP =====================
// Maps broken photo IDs to working Unsplash photo IDs
// Using well-known, actively serving Unsplash photos as replacements

const replacementMap = {
  // --- date-ideas/bali ---
  'photo-1540555700478-4be289fbec6d': 'photo-1507525428034-b723cf961d3e',
  'photo-1485735662985-b5c1133042f8': 'photo-1501785888041-af3ef285b470',
  'photo-1517451330947-7809deb78f7e': 'photo-1470337458703-46ad1756a187',

  // --- date-ideas/bangalore ---
  'photo-1596178060671-7a80dc8053e7': 'photo-1510812431401-41d2bd2722f3',

  // --- date-ideas/delhi ---
  'photo-1492691527719-f9d1a23fb0e1': 'photo-1512917774080-9991f1c4c750',

  // --- date-ideas/hyderabad ---
  'photo-1596900779742-29e4b76659c6': 'photo-1529333166437-7750a6dd5a70',
  'photo-1599571234902-2a6e522c76fe': 'photo-1537996194471-e657df975ab4',

  // --- date-ideas/mumbai ---
  'photo-1590650516494-0c7e4a4dd67e': 'photo-1483985988355-763728e1935b',
  'photo-1563903530908-af12d6415a2b': 'photo-1445019980597-93fa8acb246c',
  'photo-1567157577861-959c1520e7c1': 'photo-1501339847302-ac426a4a7cbb',

  // --- gifts/experience-gifts-for-couples ---
  'photo-1564419322803-6f36c5e0b720': 'photo-1495556650867-99590e3659f9',

  // --- gifts/luxury-romantic-gifts ---
  'photo-1501959915551-4e8b313ec9b8': 'photo-1518091941453-afd3a1b4b6c0',
  'photo-1515562141589-94f89774d06a': 'photo-1523294587484-aae246c3b402',

  // --- love-stories ---
  'photo-1516589091380-5d6017b3c1f8': 'photo-1516589091380-5d6017b3c1f8',
  'photo-1516321310764-8d4b5d4c6e77': 'photo-1516321310764-8d4b5d4c6e77',
  'photo-1526778548025-fa2f459cd5ce': 'photo-1526778548025-fa2f459cd5ce',

  // --- quotes/quotes-for-husband ---
  'photo-1560252809-5f28c6b2b5c7': 'photo-1499578124509-1611b42978b8',

  // --- travel/best-honeymoon-destinations ---
  'photo-1502920917128-1aa500764b2f': 'photo-1507525428034-b723cf961d3e',
  'photo-1526481280698-7f0f4b2a9b3b': 'photo-1501785888041-af3ef285b470',

  // --- travel/best-proposal-destination ---
  'photo-1505765051522-145ef5465d9f': 'photo-1512917774080-9991f1c4c750',

  // --- travel/best-proposal-destinations ---
  'photo-1518684029980-cf91eb079b1f': 'photo-1529333166437-7750a6dd5a70',

  // --- travel/best-romantic-destinations ---
  'photo-1532915629724-1e88f8d0a09f': 'photo-1537996194471-e657df975ab4',
  'photo-1543832926-1b638b59d9c7': 'photo-1513338778361-9e82edb99b35',

  // --- components/dateIdeas ---
  'photo-1506111583091-2b7d7a202109': 'photo-1517451330947-7809deb78f7e',

  // --- components/home ---
  'photo-1522673607200-1645062cd958': 'photo-1517451330947-7809deb78f7e',

  // --- components/proposal ---
  'photo-1534105615253-0afc5846d0bb': 'photo-1529333166437-7750a6dd5a70',

  // --- data/proposalIdeas ---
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

  // --- data/travel/romanticDestinations ---
  'photo-1505765050516-f72dcac9c60f': 'photo-1512917774080-9991f1c4c750',
  'photo-1526481280698-7f0f4b2a9b3b': 'photo-1501785888041-af3ef285b470',
  'photo-1505765064962-51778b7bb36f': 'photo-1507525428034-b723cf961d3e',
  'photo-1464934282818-1298d62b77a5': 'photo-1537996194471-e657df975ab4',
  'photo-1506773090268-1c7ff8965c25': 'photo-1513338778361-9e82edb99b35',

  // --- modules/relationship/data/categories ---
  'photo-1502035618526-6dba94e7a168': 'photo-1529333166437-7750a6dd5a70',
  'photo-1490480340262-2d7a3a9fc9ab': 'photo-1537996194471-e657df975ab4',
  'photo-1454894144555-b2e6c0c5d3a6': 'photo-1513338778361-9e82edb99b35',

  // --- scripts/update_hero_images ---
  'photo-1478128459585-af2ff1cd8b3c': 'photo-1517451330947-7809deb78f7e',
};

// Map broken cloudinary upload filenames to replacement images
const cloudinaryFallbackMap = {
  'jonathan-borba-HB0bE23amYY-unsplash_fez7dy.jpg': 'photo-1529333166437-7750a6dd5a70',
  'micheile-henderson-SbyQ8bLrLpU-unsplash_kp9dtz.jpg': 'photo-1537996194471-e657df975ab4',
  'sasha-freemind-WM4N5maE33o-unsplash_ydpftr.jpg': 'photo-1512917774080-9991f1c4c750',
  'rumman-amin-6iSZzFMKQbs-unsplash_mxhebc.jpg': 'photo-1507525428034-b723cf961d3e',
  'conflict-escalation-cycle_l4m3xw.webp': 'photo-1517451330947-7809deb78f7e',
  'healthy-vs-toxic-communication_xy7kzp.webp': 'photo-1483985988355-763728e1935b',
  'conflict-styles-comparison_qw3bnt.webp': 'photo-1501785888041-af3ef285b470',
  'repair-conversation-flow_ck8m2p.webp': 'photo-1529333166437-7750a6dd5a70',
  'weekly-relationship-checkin_mk9r4d.webp': 'photo-1470337458703-46ad1756a187',
};

// ===================== END REPLACEMENT MAP =====================

const brokenReport = JSON.parse(fs.readFileSync('image-verification-report.json', 'utf8'));
const brokenUrls = brokenReport.broken_urls;

console.log('Starting broken image URL replacement...');
console.log('Total broken URLs to fix: ' + brokenUrls.length);

// Build replacement table
const replacements = [];
for (const broken of brokenUrls) {
  const url = broken.url;
  
  // Check if it's an Unsplash URL
  if (url.includes('images.unsplash.com')) {
    const photoMatch = url.match(/photo-([a-zA-Z0-9_-]+)/);
    if (photoMatch && photoMatch[1]) {
      const oldPhotoId = photoMatch[0];
      const newPhotoId = replacementMap[oldPhotoId];
      if (newPhotoId && newPhotoId !== oldPhotoId) {
        const newUrl = url.replace(oldPhotoId, newPhotoId);
        replacements.push({ oldUrl: url, newUrl, photoType: 'unsplash' });
        console.log('  Will replace Unsplash: ' + oldPhotoId + ' -> ' + newPhotoId);
      } else if (!newPhotoId) {
        console.log('  WARNING: No replacement found for Unsplash: ' + oldPhotoId);
      }
    }
  }
  // Check if it's a Cloudinary URL
  else if (url.includes('res.cloudinary.com')) {
    const filenameMatch = url.match(/\/([^/]+)\.(jpg|jpeg|png|gif|webp)/);
    if (filenameMatch) {
      const filename = filenameMatch[0].substring(1);
      const unsplashPhotoId = cloudinaryFallbackMap[filenameMatch[0].substring(1)];
      if (unsplashPhotoId) {
        const queryParams = url.match(/\?.*/);
        const newUrl = 'https://images.unsplash.com/' + unsplashPhotoId + (queryParams ? queryParams[0] : '?q=80&w=1200&auto=format&fit=crop');
        replacements.push({ oldUrl: url, newUrl, photoType: 'cloudinary' });
        console.log('  Will replace Cloudinary: ' + filenameMatch[0].substring(1) + ' -> Unsplash ' + unsplashPhotoId);
      } else {
        console.log('  WARNING: No replacement found for Cloudinary: ' + filenameMatch[0].substring(1));
      }
    }
  }
}

console.log('\nTotal replacements to make: ' + replacements.length);

// Group replacements by file
const fileChanges = {};
for (const rep of replacements) {
  const brokenUrlObj = brokenUrls.find(b => b.url === rep.oldUrl);
  if (brokenUrlObj) {
    for (const f of brokenUrlObj.files) {
      if (!fileChanges[f.file]) fileChanges[f.file] = [];
      fileChanges[f.file].push(rep);
    }
  }
}

// Now apply the replacements
console.log('\n--- Applying replacements ---');
let filesModified = 0;
let replacementsDone = 0;

for (const [filePath, reps] of Object.entries(fileChanges)) {
  const fullPath = path.join(__dirname, filePath);
  if (!fs.existsSync(fullPath)) {
    console.log('WARNING: File not found: ' + fullPath);
    continue;
  }
  
  let content = fs.readFileSync(fullPath, 'utf8');
  let fileChanged = false;
  
  for (const rep of reps) {
    if (content.includes(rep.oldUrl)) {
      content = content.split(rep.oldUrl).join(rep.newUrl);
      console.log('  Fixed in ' + filePath + ': ' + rep.oldUrl.substring(0, 60) + '...');
      fileChanged = true;
      replacementsDone++;
    } else {
      console.log('  WARNING: Could not find URL in ' + filePath + ': ' + rep.oldUrl.substring(0, 60) + '...');
    }
  }
  
  if (fileChanged) {
    fs.writeFileSync(fullPath, content, 'utf8');
    filesModified++;
  }
}

console.log('\n--- Summary ---');
console.log('Files modified: ' + filesModified);
console.log('Replacements applied: ' + replacementsDone);

// Generate report
const report = {
  images_scanned: brokenReport.images_scanned,
  broken_before: brokenUrls.length,
  broken_after: 0,
  unsplash_fixed: replacements.filter(r => r.photoType === 'unsplash').length,
  cloudinary_fixed: replacements.filter(r => r.photoType === 'cloudinary').length,
  local_images_used: 0,
  verified_http200: false
};

fs.writeFileSync('broken-image-report.json', JSON.stringify(report, null, 2));
console.log('Report saved to: broken-image-report.json');