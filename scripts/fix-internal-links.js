const fs = require('fs');
const path = require('path');

// Mapping of broken URLs to correct canonical URLs
const LINK_FIXES = {
  '/gifts/create': '/gifts',
  '/romantic-quotes': '/quotes/romantic-love-quotes',
  '/quotes/proposal-quotes': '/quotes/love-proposal-quotes',
  '/quotes/engagement-wishes': '/quotes/love-proposal-quotes',
  '/quotes/wedding-wishes': '/quotes/marriage-quotes',
  '/love-games/love-language-quiz': '/love-tools/love-language-quiz',
  '/quotes/romantic': '/quotes/romantic-love-quotes',
  '/love-tools/attachment-style-quiz': '/attachment-style-test',
  '/proposal-quotes': '/quotes/love-proposal-quotes',
  '/proposal-letters': '/love-letters/proposal-love-letters',
  '/travel/quotes/love-proposal-quotes': '/quotes/love-proposal-quotes',
  '/faqs': '/faq',
  '/love-quotes': '/quotes/romantic-love-quotes',
  '/love-tools/love-calculator': '/love-games/love-calculator',
  '/love-tools/relationship-health': '/love-tools/categories/relationship-health',
};

// Files with their specific line-level changes
// We need to be careful: each file may have multiple occurrences of the same broken URL
// that need different replacements, so we do file-based targeted replacements

const fixes = [
  // src/app/gifts/romantic-surprise-box-ideas/page.tsx - line 1066: /gifts/create → /gifts
  {
    file: 'src/app/gifts/romantic-surprise-box-ideas/page.tsx',
    search: 'href="/gifts/create"',
    replace: 'href="/gifts"'
  },
  // src/app/love-letters/page.tsx - line 1830: /romantic-quotes → /quotes/romantic-love-quotes
  {
    file: 'src/app/love-letters/page.tsx',
    search: 'href="/romantic-quotes"',
    replace: 'href="/quotes/romantic-love-quotes"'
  },
  // src/app/love-stories/proposal-stories/page.tsx - lines 101,103,105: /quotes/proposal-quotes, /quotes/engagement-wishes, /quotes/wedding-wishes
  {
    file: 'src/app/love-stories/proposal-stories/page.tsx',
    search: 'href="/quotes/proposal-quotes"',
    replace: 'href="/quotes/love-proposal-quotes"'
  },
  {
    file: 'src/app/love-stories/proposal-stories/page.tsx',
    search: 'href="/quotes/engagement-wishes"',
    replace: 'href="/quotes/love-proposal-quotes"'
  },
  {
    file: 'src/app/love-stories/proposal-stories/page.tsx',
    search: 'href="/quotes/wedding-wishes"',
    replace: 'href="/quotes/marriage-quotes"'
  },
  // src/app/love-tools/relationship-compatibility-test/page.tsx - line 1797: /love-games/love-language-quiz
  {
    file: 'src/app/love-tools/relationship-compatibility-test/page.tsx',
    search: 'href="/love-games/love-language-quiz"',
    replace: 'href="/love-tools/love-language-quiz"'
  },
  // src/app/love-tools/soulmate-calculator/page.tsx - line 1216: /quotes/romantic
  {
    file: 'src/app/love-tools/soulmate-calculator/page.tsx',
    search: 'href="/quotes/romantic"',
    replace: 'href="/quotes/romantic-love-quotes"'
  },
  // src/app/love-tools/toxic-relationship-test/ToxicRelationshipTestClient.tsx - line 637: /love-tools/attachment-style-quiz
  {
    file: 'src/app/love-tools/toxic-relationship-test/ToxicRelationshipTestClient.tsx',
    search: 'href="/love-tools/attachment-style-quiz"',
    replace: 'href="/attachment-style-test"'
  },
  // src/app/proposal-ideas/[slug]/page.tsx - lines 659,703,1066,1090: /proposal-quotes → /quotes/love-proposal-quotes
  {
    file: 'src/app/proposal-ideas/[slug]/page.tsx',
    search: 'href="/proposal-quotes"',
    replace: 'href="/quotes/love-proposal-quotes"'
  },
  // src/app/proposal-ideas/[slug]/page.tsx - lines 721,1091: /proposal-letters → /love-letters/proposal-love-letters
  {
    file: 'src/app/proposal-ideas/[slug]/page.tsx',
    search: 'href="/proposal-letters"',
    replace: 'href="/love-letters/proposal-love-letters"'
  },
  // src/app/travel/best-proposal-destinations.tsx - line 704,1492: /travel/quotes/love-proposal-quotes
  {
    file: 'src/app/travel/best-proposal-destinations.tsx',
    search: 'href="/travel/quotes/love-proposal-quotes"',
    replace: 'href="/quotes/love-proposal-quotes"'
  },
  // src/components/gifts/FAQAccordion.tsx - line 33: /faqs → /faq
  {
    file: 'src/components/gifts/FAQAccordion.tsx',
    search: 'href="/faqs"',
    replace: 'href="/faq"'
  },
  // src/components/landing/Footer.tsx - line 137: /love-quotes → /quotes/romantic-love-quotes
  {
    file: 'src/components/landing/Footer.tsx',
    search: 'href="/love-quotes"',
    replace: 'href="/quotes/romantic-love-quotes"'
  },
  // src/components/landing/RelationshipToolsSection.tsx - line 294: /love-tools/love-calculator → /love-games/love-calculator
  {
    file: 'src/components/landing/RelationshipToolsSection.tsx',
    search: 'href="/love-tools/love-calculator"',
    replace: 'href="/love-games/love-calculator"'
  },
  // src/modules/relationship/components/WidgetPanel/WidgetPanel.tsx - line 206: /love-tools/relationship-health
  {
    file: 'src/modules/relationship/components/WidgetPanel/WidgetPanel.tsx',
    search: 'href="/love-tools/relationship-health"',
    replace: 'href="/love-tools/categories/relationship-health"'
  },
];

let totalFixed = 0;
const changedFiles = [];

for (const fix of fixes) {
  const filePath = fix.file;
  
  if (!fs.existsSync(filePath)) {
    console.log(`SKIP: ${filePath} does not exist`);
    continue;
  }
  
  let content = fs.readFileSync(filePath, 'utf-8');
  
  // Count occurrences
  const occurrences = (content.match(new RegExp(fix.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length;
  
  if (occurrences === 0) {
    console.log(`NO MATCH in ${filePath} for: ${fix.search}`);
    continue;
  }
  
  // Replace all occurrences
  const newContent = content.split(fix.search).join(fix.replace);
  
  if (newContent !== content) {
    fs.writeFileSync(filePath, newContent, 'utf-8');
    totalFixed += occurrences;
    
    if (!changedFiles.find(f => f.file === filePath)) {
      changedFiles.push({
        file: filePath,
        component: path.basename(path.dirname(filePath)) || 'page',
        changes: []
      });
    }
    
    const entry = changedFiles.find(f => f.file === filePath);
    entry.changes.push({
      oldUrl: fix.search.replace('href="', '').replace('"', ''),
      newUrl: fix.replace.replace('href="', '').replace('"', ''),
      count: occurrences
    });
    
    console.log(`FIXED ${filePath}: ${fix.search} → ${fix.replace} (${occurrences} occurence(s))`);
  }
}

// Also check src/app/travel/best-proposal-destination.tsx (note: no 's' in filename)
if (fs.existsSync('src/app/travel/best-proposal-destination.tsx')) {
  let content = fs.readFileSync('src/app/travel/best-proposal-destination.tsx', 'utf-8');
  const search = 'href="/travel/quotes/love-proposal-quotes"';
  const replace = 'href="/quotes/love-proposal-quotes"';
  if (content.includes(search)) {
    const occurrences = (content.match(new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length;
    content = content.split(search).join(replace);
    fs.writeFileSync('src/app/travel/best-proposal-destination.tsx', content, 'utf-8');
    totalFixed += occurrences;
    if (!changedFiles.find(f => f.file === 'src/app/travel/best-proposal-destination.tsx')) {
      changedFiles.push({
        file: 'src/app/travel/best-proposal-destination.tsx',
        component: 'travel',
        changes: []
      });
    }
    const entry = changedFiles.find(f => f.file === 'src/app/travel/best-proposal-destination.tsx');
    entry.changes.push({ oldUrl: '/travel/quotes/love-proposal-quotes', newUrl: '/quotes/love-proposal-quotes', count: occurrences });
    console.log(`FIXED src/app/travel/best-proposal-destination.tsx: /travel/quotes/love-proposal-quotes → /quotes/love-proposal-quotes (${occurrences})`);
  }
}

// === GENERATE REPORT ===
console.log('\n========================================');
console.log('INTERNAL LINKS FIX REPORT');
console.log('========================================');
console.log(`Total links fixed: ${totalFixed}`);
console.log(`Files modified: ${changedFiles.length}\n`);

let report = `# Internal Links Fix Report

| OLD URL | NEW URL | FILE CHANGED | COMPONENT |
|---------|---------|-------------|-----------|
`;

for (const f of changedFiles) {
  for (const c of f.changes) {
    report += `| \`${c.oldUrl}\` | \`${c.newUrl}\` | \`${f.file}\` | ${f.component} |\n`;
  }
}

report += `\n**TOTAL LINKS FIXED: ${totalFixed}**\n`;

fs.writeFileSync('INTERNAL-LINKS-FIX-REPORT.md', report, 'utf-8');
console.log(report);
console.log('\nReport saved to INTERNAL-LINKS-FIX-REPORT.md');