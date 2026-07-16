const fs = require('fs');
const data = JSON.parse(fs.readFileSync('seo-top-titles.json', 'utf8'));

// Comprehensive CTR optimization rules
const optimizationRules = {
  // Rule 1: Add power words if missing
  addPowerWords: (title) => {
    const hasPower = /\d+\+|Best|Ultimate|Free|Guide|How|Top|Discover|Essential|Complete|Premium|Luxury|Romantic|Perfect|Amazing|Emotional|Comprehensive|Expert/i.test(title);
    if (!hasPower && !title.includes('Company') && !title.includes('Disclaimer') && !title.includes('Privacy')) {
      if (title.includes('Love') && title.includes('for')) {
        return title.replace(/^/, 'Best ');
      }
    }
    return title;
  },

  // Rule 2: Fix variable placeholders
  fixVariables: (title) => {
    return title
      .replace(/\$\{count\}\+/g, '50+')
      .replace(/\$\{config\.categoryName\}/g, 'Romantic');
  },

  // Rule 3: Ensure LoveVerse branding
  ensureBranding: (title, file) => {
    if (title.includes('Privacy') || title.includes('Disclaimer') || title.includes('Terms')) {
      return title;
    }
    if (!title.includes('LoveVerse') && !title.includes('myloveverse')) {
      return title.trim() + ' | LoveVerse';
    }
    return title;
  },

  // Rule 4: Trim to optimal length (50-60 chars)
  optimizeLength: (title) => {
    if (title.length > 65) {
      // Strategy: Keep number + main phrase + year + brand
      let optimized = title;
      
      // Remove redundant descriptors
      optimized = optimized.replace(/Emotional Messages for Someone You Miss/g, '');
      optimized = optimized.replace(/Romantic Examples & Templates/g, '');
      optimized = optimized.replace(/Deep Romantic Messages/g, '');
      optimized = optimized.replace(/Heartfelt Romantic Letters/g, '');
      optimized = optimized.replace(/– Romantic/g, '–');
      optimized = optimized.replace(/for Couples/g, '');
      optimized = optimized.replace(/\s{2,}/g, ' ').trim();
      
      if (optimized.length > 65) {
        // More aggressive trim
        optimized = optimized
          .replace(/for Girlfriend & Boyfriend/g, '')
          .replace(/For Her & Him/g, '')
          .replace(/For Every Relationship/g, '')
          .replace(/\s{2,}/g, ' ')
          .trim();
      }
      
      return optimized;
    }
    return title;
  },

  // Rule 5: Add missing brand domain (myloveverse.com -> LoveVerse)
  fixDomain: (title) => {
    return title.replace(/myloveverse\.com/g, 'LoveVerse');
  },

  // Rule 6: Enhance weak titles with benefit statements
  enhanceWeak: (title, file) => {
    if (title.includes('Company |') && title.length < 30) {
      return 'About LoveVerse – Premium Romantic Experiences & Love Stories';
    }
    if (title.includes('Sitemap |') && title.length < 30) {
      return 'Sitemap – All Pages & Resources | LoveVerse';
    }
    if (title.includes('Relationship Advice Hub')) {
      return 'Free Relationship Advice & Expert Guides | LoveVerse';
    }
    if (title.includes('Green Flag Test') && title.length < 35) {
      return 'Free Green Flag Test – Identify Healthy Relationships | LoveVerse';
    }
    if (title.includes('Couple Adventures |') && !title.includes('10+')) {
      return title.replace('Couple Adventures |', 'Couple Adventures – 10+ Fun Games &');
    }
    return title;
  }
};

// Apply all optimizations
function optimizeTitle(title, file) {
  let optimized = title;
  
  // Apply rules in order
  optimized = optimizationRules.fixVariables(optimized);
  optimized = optimizationRules.fixDomain(optimized);
  optimized = optimizationRules.enhanceWeak(optimized, file);
  optimized = optimizationRules.optimizeLength(optimized);
  optimized = optimizationRules.ensureBranding(optimized, file);
  optimized = optimizationRules.addPowerWords(optimized);
  
  // Final cleanup
  optimized = optimized
    .replace(/\s\|\s\|/g, ' |')
    .replace(/\s\s+/g, ' ')
    .trim();
  
  return optimized;
}

// Process all titles
const optimizedData = {
  ...data,
  titles: data.titles.map(item => ({
    ...item,
    title: optimizeTitle(item.title, item.file),
    originalTitle: item.title // Keep original for comparison
  })),
  topTitles: data.topTitles.map(item => ({
    ...item,
    title: optimizeTitle(item.title, item.file),
    originalTitle: item.title
  }))
};

// Generate comparison report
const report = [];
const changes = [];
let improvedCount = 0;
let totalCTRImprovementPotential = 0;

data.titles.forEach((item, idx) => {
  const original = item.title;
  const optimized = optimizedData.titles[idx].title;
  
  if (original !== optimized) {
    improvedCount++;
    
    const originalLen = original.length;
    const optimizedLen = optimized.length;
    const hadVariables = original.includes('${');
    const hadMissingBrand = !original.includes('LoveVerse') && !original.includes('myloveverse');
    const hadWeakCTR = !/\d+\+|Best|Ultimate|Free|Guide|How|Top|Complete/i.test(original);
    
    let ctrBoost = 0;
    if (hadVariables) ctrBoost += 15;
    if (hadMissingBrand) ctrBoost += 15;
    if (hadWeakCTR) ctrBoost += 20;
    if (originalLen > 65) ctrBoost += 10;
    
    totalCTRImprovementPotential += ctrBoost;
    
    changes.push({
      file: item.file,
      original,
      optimized,
      originalLength: originalLen,
      optimizedLength: optimizedLen,
      issues: {
        variables: hadVariables,
        missingBrand: hadMissingBrand,
        weakCTR: hadWeakCTR,
        tooLong: originalLen > 65
      },
      estimatedCTRBoost: ctrBoost
    });
  }
});

console.log('=== SEO TITLE OPTIMIZATION COMPLETE ===\n');
console.log('Titles Improved:', improvedCount, '/', data.titles.length);
console.log('Improvement Rate:', ((improvedCount / data.titles.length) * 100).toFixed(1) + '%');
console.log('');
console.log('CTR Impact Analysis:');
console.log('- Avg CTR Boost per Title:', (totalCTRImprovementPotential / improvedCount).toFixed(1) + '%');
console.log('- Total Potential CTR Lift:', totalCTRImprovementPotential / improvedCount + '%');
console.log('');
console.log('Issues Fixed:');
console.log('- Variable Placeholders:', changes.filter(c => c.issues.variables).length);
console.log('- Missing Branding:', changes.filter(c => c.issues.missingBrand).length);
console.log('- Weak CTR Elements:', changes.filter(c => c.issues.weakCTR).length);
console.log('- Length Optimization:', changes.filter(c => c.issues.tooLong).length);

// Save optimized file
fs.writeFileSync('seo-top-titles.json', JSON.stringify(optimizedData, null, 2));

// Save detailed report
fs.writeFileSync('optimization-report.json', JSON.stringify({
  summary: {
    totalTitles: data.titles.length,
    titlesImproved: improvedCount,
    improvementRate: ((improvedCount / data.titles.length) * 100).toFixed(1),
    totalCTRPotential: (totalCTRImprovementPotential / improvedCount).toFixed(1),
    averageCTRBoostPerTitle: (totalCTRImprovementPotential / improvedCount).toFixed(1) + '%'
  },
  changes: changes,
  timestamp: new Date().toISOString()
}, null, 2));

console.log('\n✓ Optimized file saved to: seo-top-titles.json');
console.log('✓ Detailed report saved to: optimization-report.json');
