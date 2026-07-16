const fs = require('fs');
const data = JSON.parse(fs.readFileSync('seo-top-titles.json', 'utf8'));
const titles = data.titles;

const fixes = [];

const titleMap = {
  // Variable placeholders - need to resolve
  '${config.categoryName} Messages - Page ${currentPage} | LoveVerse': {
    file: 'src\\data\\messages\\messageSEOData.ts',
    current: '${config.categoryName} Messages - Page ${currentPage} | LoveVerse',
    suggested: '${config.categoryName} Messages - Page ${currentPage} | LoveVerse',
    note: 'Template should resolve at build time - currently shows variables',
    issue: 'Variable Placeholder',
    length: 'N/A'
  },
  
  // Missing LoveVerse
  '150+ Romantic Date Ideas For Couples (2026) | Luxury & Anniversary Date Ideas': {
    file: 'src\\app\\date-ideas\\page.tsx',
    current: '150+ Romantic Date Ideas For Couples (2026) | Luxury & Anniversary Date Ideas',
    suggested: '150+ Romantic Date Ideas For Couples (2026) | LoveVerse',
    note: 'Missing LoveVerse branding, secondary info instead of brand',
    issue: 'Missing Branding + Too Long',
    length: 77
  },
  
  '25 Most Romantic Date Ideas In Paris For Couples (2026)': {
    file: 'src\\app\\date-ideas\\paris\\page.tsx',
    current: '25 Most Romantic Date Ideas In Paris For Couples (2026)',
    suggested: '25 Best Date Ideas In Paris (2026) | LoveVerse',
    note: 'Missing branding, redundant "romantic"',
    issue: 'Missing Branding',
    length: 53
  },
  
  // Too long + weak power words
  '100+ Missing You Love Letters – Emotional Messages for Someone You Miss (2026) | LoveVerse': {
    file: 'src\\app\\love-letters\\missing-you-love-letters\\page.tsx',
    current: '100+ Missing You Love Letters – Emotional Messages for Someone You Miss (2026) | LoveVerse',
    suggested: '100+ Missing You Love Letters (2026) | LoveVerse',
    note: 'Cut redundant "Emotional Messages for Someone You Miss"',
    issue: 'Too Long',
    length: 90
  },
  
  // Weak CTR
  'Relationship Advice Hub': {
    file: 'src\\modules\\relationship\\data\\seo.ts',
    current: 'Relationship Advice Hub',
    suggested: 'Free Relationship Advice & Expert Guides | LoveVerse',
    note: 'Generic, add power words (Free) and branding',
    issue: 'Weak CTR + Missing Branding',
    length: 23
  },
  
  'Company | LoveVerse': {
    file: 'src\\app\\company\\page.tsx',
    current: 'Company | LoveVerse',
    suggested: 'About LoveVerse – Premium Romantic Experiences & Love Stories',
    note: 'Too generic, add value proposition',
    issue: 'Too Short + Weak CTR',
    length: 19
  },
  
  'Couple Adventures | LoveVerse': {
    file: 'src\\app\\couple-adventures\\page.tsx',
    current: 'Couple Adventures | LoveVerse',
    suggested: 'Couple Adventures - 10+ Fun Games & Challenges | LoveVerse',
    note: 'Add numbers and power words for CTR',
    issue: 'Weak CTR',
    length: 28
  },
  
  'Green Flag Test | LoveVerse': {
    file: 'src\\app\\love-tools\\green-flag-test\\layout.tsx',
    current: 'Green Flag Test | LoveVerse',
    suggested: 'Free Green Flag Test - Identify Healthy Relationships | LoveVerse',
    note: 'Add "Free" and benefit statement',
    issue: 'Weak CTR',
    length: 27
  },
  
  'Sitemap | LoveVerse': {
    file: 'src\\app\\sitemap\\page.tsx',
    current: 'Sitemap | LoveVerse',
    suggested: 'Sitemap - All Pages & Resources | LoveVerse',
    note: 'Utility page, keep simple but descriptive',
    issue: 'Too Short',
    length: 19
  },
  
  'Luxury Romantic Gifts (2026): 101 Premium Gift Ideas For Every Relationship | myloveverse.com': {
    file: 'src\\app\\gifts\\luxury-romantic-gifts\\page.tsx',
    current: 'Luxury Romantic Gifts (2026): 101 Premium Gift Ideas For Every Relationship | myloveverse.com',
    suggested: 'Luxury Romantic Gifts (2026): 101 Premium Ideas | LoveVerse',
    note: 'Fix domain to LoveVerse, trim redundancy',
    issue: 'Wrong Domain + Too Long',
    length: 91
  },
  
  'Deep Would You Rather Questions for Couples (${count}+ Thought-Provoking Questions)': {
    file: 'src\\app\\would-you-rather-couples-deep\\page.tsx',
    current: 'Deep Would You Rather Questions for Couples (${count}+ Thought-Provoking Questions)',
    suggested: '50+ Deep Would You Rather Questions for Couples | LoveVerse',
    note: 'Resolve ${count}+ to 50+, add branding',
    issue: 'Variable Placeholder + Missing Branding',
    length: 82
  },
  
  'Funny Would You Rather Questions for Couples (${count}+ Hilarious Questions)': {
    file: 'src\\app\\would-you-rather-couples-funny\\page.tsx',
    current: 'Funny Would You Rather Questions for Couples (${count}+ Hilarious Questions)',
    suggested: '50+ Funny Would You Rather Questions for Couples | LoveVerse',
    note: 'Resolve ${count}+, add branding',
    issue: 'Variable Placeholder + Missing Branding',
    length: 76
  },
  
  'Long Distance Would You Rather Questions (${count}+ Fun Questions for LDR Couples)': {
    file: 'src\\app\\would-you-rather-couples-long-distance\\page.tsx',
    current: 'Long Distance Would You Rather Questions (${count}+ Fun Questions for LDR Couples)',
    suggested: '50+ Long Distance Would You Rather Questions | LoveVerse',
    note: 'Simplify, resolve variables, add branding',
    issue: 'Variable Placeholder + Missing Branding + Too Long',
    length: 81
  },
  
  'Married Would You Rather Questions (${count}+ Fun Questions for Married Couples)': {
    file: 'src\\app\\would-you-rather-couples-married\\page.tsx',
    current: 'Married Would You Rather Questions (${count}+ Fun Questions for Married Couples)',
    suggested: '50+ Married Couples Questions | LoveVerse',
    note: 'Resolve variables, trim redundancy, add branding',
    issue: 'Variable Placeholder + Missing Branding',
    length: 79
  },
  
  'Romantic Would You Rather Questions for Couples (${count}+ Sweet Questions)': {
    file: 'src\\app\\would-you-rather-couples-romantic\\page.tsx',
    current: 'Romantic Would You Rather Questions for Couples (${count}+ Sweet Questions)',
    suggested: '50+ Romantic Would You Rather Questions | LoveVerse',
    note: 'Resolve variables, add branding',
    issue: 'Variable Placeholder + Missing Branding',
    length: 75
  },
  
  'Spicy Would You Rather Questions for Couples (${count}+ Exciting Questions)': {
    file: 'src\\app\\would-you-rather-couples-spicy\\page.tsx',
    current: 'Spicy Would You Rather Questions for Couples (${count}+ Exciting Questions)',
    suggested: '50+ Spicy Would You Rather Questions | LoveVerse',
    note: 'Resolve variables, add branding',
    issue: 'Variable Placeholder + Missing Branding',
    length: 74
  },
  
  'Would You Rather Questions for Couples (${count}+ Romantic, Fun & Deep Questions)': {
    file: 'src\\app\\would-you-rather-couples\\page.tsx',
    current: 'Would You Rather Questions for Couples (${count}+ Romantic, Fun & Deep Questions)',
    suggested: '100+ Would You Rather Questions for Couples | LoveVerse',
    note: 'Resolve variables, trim categories, add branding',
    issue: 'Variable Placeholder + Missing Branding',
    length: 80
  },
  
  'Would You Rather Questions for New Couples (${count}+ Fun & Getting-to-Know-You Questions)': {
    file: 'src\\app\\would-you-rather-new-couples\\page.tsx',
    current: 'Would You Rather Questions for New Couples (${count}+ Fun & Getting-to-Know-You Questions)',
    suggested: '50+ Would You Rather Questions for New Couples | LoveVerse',
    note: 'Resolve variables, trim redundancy, add branding',
    issue: 'Variable Placeholder + Missing Branding + Too Long',
    length: 90
  },
  
  'Love Games for Couples (2026) - Free Online Romantic Games & Couple Quizzes': {
    file: 'src\\app\\love-games\\page.tsx',
    current: 'Love Games for Couples (2026) - Free Online Romantic Games & Couple Quizzes',
    suggested: '50+ Love Games for Couples (2026) | Free Quizzes | LoveVerse',
    note: 'Add number, improve format, add branding',
    issue: 'Missing Branding + Weak CTR',
    length: 75
  },
  
  'Love Tools 2026 - Free Relationship Tests, Quizzes & Compatibility Calculators': {
    file: 'src\\app\\love-tools\\page.tsx',
    current: 'Love Tools 2026 - Free Relationship Tests, Quizzes & Compatibility Calculators',
    suggested: 'Love Tools – 100+ Free Compatibility Tests & Quizzes | LoveVerse',
    note: 'Add number, reorganize, add branding',
    issue: 'Missing Branding + Too Long',
    length: 78
  },
  
  'The Ultimate Guide To Love Letters (2026) | Romantic Letter Examples, Templates & Messages': {
    file: 'src\\app\\love-letters\\page.tsx',
    current: 'The Ultimate Guide To Love Letters (2026) | Romantic Letter Examples, Templates & Messages',
    suggested: 'The Ultimate Love Letters Guide (2026) | Examples & Templates | LoveVerse',
    note: 'Keep "Ultimate" power word, reorganize, add branding',
    issue: 'Missing Branding + Too Long',
    length: 90
  }
};

// Generate fix list
const fixList = [];
titles.forEach(item => {
  const title = item.title;
  const file = item.file;
  
  // Check if we have specific recommendations
  if (titleMap[title]) {
    const recommendation = titleMap[title];
    fixList.push({
      file: recommendation.file,
      current: recommendation.current,
      suggested: recommendation.suggested,
      issue: recommendation.issue,
      length: recommendation.length,
      note: recommendation.note
    });
  }
});

// Group by issue type
const groupedFixes = {
  'Variable Placeholder': [],
  'Missing Branding': [],
  'Too Long': [],
  'Weak CTR': [],
  'Too Short': [],
  'Wrong Domain': [],
  'Generic': []
};

fixList.forEach(fix => {
  const issues = fix.issue.split(' + ');
  issues.forEach(issue => {
    if (groupedFixes[issue]) {
      groupedFixes[issue].push(fix);
    }
  });
});

// Save report
const report = {
  summary: {
    totalFixes: fixList.length,
    byType: Object.keys(groupedFixes).map(key => ({
      type: key,
      count: groupedFixes[key].length
    }))
  },
  grouped: groupedFixes,
  allFixes: fixList
};

fs.writeFileSync('title-fixes-detailed.json', JSON.stringify(report, null, 2));
console.log('Detailed fixes saved to: title-fixes-detailed.json');
console.log('Total priority fixes identified:', fixList.length);
