/**
 * LoveVerse Schema.org Structured Data Injector
 * Adds FAQPage, WebApplication, BreadcrumbList schemas to tool & content pages
 */

const fs = require('fs');
const path = require('path');

// ==========================================
// TOOL PAGES - WebApplication + FAQPage Schema
// ==========================================
const TOOL_PAGES = [
  {
    file: 'src/app/love-tools/love-bombing-test/page.tsx',
    name: 'Love Bombing Test',
    desc: 'Take the LoveVerse Love Bombing Test to identify signs of excessive affection, emotional manipulation, unhealthy attachment, and relationship warning signals.',
    faqs: [
      { q: 'What is love bombing?', a: 'Love bombing is a manipulative tactic where someone showers a partner with excessive affection, gifts, and attention early in a relationship to gain control and create emotional dependence.' },
      { q: 'How can I tell if someone is love bombing me?', a: 'Signs include overwhelming attention early on, extravagant gifts, constant communication, moving too fast, isolating you from others, and sudden withdrawal of affection as a control tactic.' },
      { q: 'Is love bombing always intentional?', a: 'Not always. Some people engage in love bombing unconsciously due to insecurity or attachment issues, but it can still be emotionally harmful and is often associated with narcissistic behavior patterns.' },
      { q: 'Can a relationship survive love bombing?', a: 'It depends on the individuals involved. Recognizing the behavior, setting boundaries, seeking couples therapy, and the love bomber being willing to change are essential for recovery.' },
    ]
  },
  {
    file: 'src/app/love-tools/red-flag-test/page.tsx',
    name: 'Red Flag Test',
    desc: 'Take our relationship red flag test to identify potential warning signs in your relationship and build healthier connections.',
    faqs: [
      { q: 'What are relationship red flags?', a: 'Red flags are warning signs that indicate potential problems in a relationship, such as controlling behavior, lack of trust, disrespect, poor communication, or emotional unavailability.' },
      { q: 'How accurate is the red flag test?', a: 'This test provides a helpful starting point for reflection but is not a clinical diagnosis. It is designed to help you identify patterns that may need attention in your relationship.' },
      { q: 'What should I do if I see red flags?', a: 'Open communication with your partner is key. Consider discussing your concerns, setting boundaries, and if needed, seeking guidance from a relationship counselor.' },
    ]
  },
  {
    file: 'src/app/love-tools/love-language-quiz/page.tsx',
    name: 'Love Language Quiz',
    desc: 'Discover your love language with our free quiz. Learn how you and your partner give and receive love best.',
    faqs: [
      { q: 'What are the 5 love languages?', a: 'The five love languages are Words of Affirmation, Acts of Service, Receiving Gifts, Quality Time, and Physical Touch. They describe different ways people express and experience love.' },
      { q: 'Why is knowing your love language important?', a: 'Understanding your love language helps you communicate your needs effectively and understand how your partner expresses love, leading to a stronger, more fulfilling relationship.' },
      { q: 'Can love languages change over time?', a: 'Yes, love languages can evolve with life experiences, relationship stages, and personal growth. It is helpful to periodically reassess your primary love language.' },
    ]
  },
  {
    file: 'src/app/love-tools/relationship-compatibility-test/page.tsx',
    name: 'Relationship Compatibility Test',
    desc: 'Test your relationship compatibility with our comprehensive quiz. Discover your strengths and areas for growth as a couple.',
    faqs: [
      { q: 'What does the relationship compatibility test measure?', a: 'It measures key dimensions of compatibility including communication styles, values alignment, emotional connection, conflict resolution, and shared interests.' },
      { q: 'How accurate is this compatibility test?', a: 'While no online test can guarantee results, this assessment is based on relationship psychology principles and provides meaningful insights into your dynamic.' },
      { q: 'What do my results mean?', a: 'Your results highlight areas of strength and potential growth in your relationship, helping you understand where you align and where you may need to work together.' },
    ]
  },
  {
    file: 'src/app/love-tools/soulmate-calculator/page.tsx',
    name: 'Soulmate Calculator',
    desc: 'Calculate your soulmate connection with our unique soulmate calculator. Discover the depth of your bond.',
    faqs: [
      { q: 'How does the soulmate calculator work?', a: 'Our soulmate calculator uses a unique algorithm based on relationship psychology principles to analyze your connection and compatibility factors.' },
      { q: 'Can a soulmate calculator really predict true love?', a: 'While fun and insightful, no calculator can definitively predict true love. Use it as a guide for reflection on your relationship dynamics.' },
      { q: 'What is a soulmate connection?', a: 'A soulmate connection is often described as a deep, immediate bond where you feel understood, accepted, and connected on a profound level with another person.' },
    ]
  },
  {
    file: 'src/app/love-tools/zodiac-compatibility-calculator/page.tsx',
    name: 'Zodiac Compatibility Calculator',
    desc: 'Find your perfect zodiac match with our astrology compatibility calculator. Discover love and relationship insights based on star signs.',
    faqs: [
      { q: 'How accurate is zodiac compatibility?', a: 'Zodiac compatibility provides general insights based on astrological traditions. Many find value in it as a tool for self-reflection and understanding relationship dynamics.' },
      { q: 'Which zodiac signs are most compatible?', a: 'Water signs (Cancer, Scorpio, Pisces) are typically compatible with each other and earth signs. Fire signs (Aries, Leo, Sagittarius) often match well with air signs.' },
      { q: 'Can incompatible zodiac signs still have a good relationship?', a: 'Absolutely. Astrology offers guidance, but successful relationships depend on communication, respect, shared values, and mutual effort regardless of zodiac compatibility.' },
    ]
  },
  {
    file: 'src/app/love-games/love-calculator/page.tsx',
    name: 'Love Calculator',
    desc: 'Calculate your love compatibility with our fun love calculator. Enter names and discover your love percentage score.',
    faqs: [
      { q: 'How does the love calculator work?', a: 'Our love calculator uses name analysis to generate a fun compatibility percentage. It is designed for entertainment and romantic inspiration.' },
      { q: 'Is the love calculator accurate?', a: 'The love calculator is for entertainment purposes. Real compatibility depends on communication, trust, shared values, and emotional connection.' },
      { q: 'Can I share my love calculator results?', a: 'Yes! You can share your results with your partner or on social media to celebrate your love connection.' },
    ]
  },
  {
    file: 'src/app/love-games/couple-quiz/page.tsx',
    name: 'Couple Quiz',
    desc: 'Take fun couple quizzes and love games together. Test your relationship knowledge and discover new things about each other.',
    faqs: [
      { q: 'How does the couple quiz work?', a: 'Each partner answers questions about their relationship, preferences, and knowledge of each other. Compare answers to see how well you know one another.' },
      { q: 'Is the couple quiz for serious couples only?', a: 'Not at all! The couple quiz is fun for all relationship stages, from new couples to longtime partners looking to deepen their connection.' },
      { q: 'Can we retake the quiz?', a: 'Yes, you can retake the quiz anytime to see how your answers evolve as your relationship grows.' },
    ]
  },
];

// ==========================================
// CONTENT PAGES - BreadcrumbList Schema
// ==========================================
const CONTENT_PAGES = [
  'src/app/love-tools/love-bombing-test/page.tsx',
  'src/app/love-tools/red-flag-test/page.tsx',
  'src/app/love-tools/love-language-quiz/page.tsx',
  'src/app/love-tools/relationship-compatibility-test/page.tsx',
  'src/app/love-tools/soulmate-calculator/page.tsx',
  'src/app/love-tools/zodiac-compatibility-calculator/page.tsx',
  'src/app/love-games/love-calculator/page.tsx',
  'src/app/love-games/couple-quiz/page.tsx',
];

/**
 * Fix "use client" + metadata conflict - metadata must be extracted to layout
 * For now, we add schema inline in the page components
 */
function addBreadcrumbSchema(content, route) {
  if (content.includes('BreadcrumbList') || content.includes('JsonLd') || content.includes('breadcrumbSchema')) {
    return content; // Already has it
  }

  const parts = route.split('/');
  const items = [
    { name: 'Home', url: 'https://loveverse.com' },
  ];
  let currentPath = '';
  for (const part of parts) {
    currentPath += '/' + part;
    const name = part.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    items.push({ name, url: 'https://loveverse.com' + currentPath });
  }

  const breadcrumbJson = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  });

  // Insert before the first JSX return or component
  const beforeReturn = content.lastIndexOf('return (');
  if (beforeReturn === -1) {
    // Try to inject after imports before export default function
    const funcMatch = content.match(/export default function/);
    if (funcMatch) {
      const insertPos = funcMatch.index;
      const insertText = `{/* BreadcrumbList Schema */}
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: ${JSON.stringify(JSON.stringify(JSON.parse(breadcrumbJson)))} }}
/>

`;
      content = content.substring(0, insertPos) + insertText + content.substring(insertPos);
    }
    return content;
  }

  const insertText = `{/* BreadcrumbList Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ${JSON.stringify(breadcrumbJson)} }}
      />
`;
  content = content.substring(0, beforeReturn) + insertText + content.substring(beforeReturn);
  return content;
}

function addWebApplicationSchema(content, name, desc) {
  if (content.includes('WebApplication')) return content;

  const schemaJson = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: name,
    description: desc,
    applicationCategory: 'LifestyleApplication',
    operatingSystem: 'Web',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  });

  const beforeReturn = content.lastIndexOf('return (');
  if (beforeReturn === -1) return content;

  const insertText = `{/* WebApplication Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ${JSON.stringify(schemaJson)} }}
      />
`;
  content = content.substring(0, beforeReturn) + insertText + content.substring(beforeReturn);
  return content;
}

function addFAQPageSchema(content, faqs) {
  if (content.includes('FAQPage')) return content;

  const faqJson = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  });

  // Insert FAQ schema near the bottom, before the final closing
  const schemaInsertText = `{/* FAQPage Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ${JSON.stringify(faqJson)} }}
      />
`;

  // Find a good insertion point - before the last </main> or </div>
  const lastMain = content.lastIndexOf('</main>');
  if (lastMain !== -1) {
    content = content.substring(0, lastMain) + schemaInsertText + content.substring(lastMain);
  } else {
    // Insert just before export default function
    const funcMatch = content.match(/export default function/);
    if (funcMatch) {
      content = content.substring(0, funcMatch.index) + schemaInsertText + '\n' + content.substring(funcMatch.index);
    }
  }
  return content;
}

function getRoute(filePath) {
  return filePath.replace(/\\/g, '/').replace(/^.*\/src\/app\//, '').replace(/\/page\.tsx$/, '');
}

function processFile(filePath, content) {
  const route = getRoute(filePath);
  const fullPath = path.join(__dirname, '..', filePath);

  if (!fs.existsSync(fullPath)) {
    console.log(`  NOT FOUND: ${filePath}`);
    return false;
  }

  let updated = content || fs.readFileSync(fullPath, 'utf-8');

  // Add BreadcrumbList
  if (!updated.includes('BreadcrumbList')) {
    updated = addBreadcrumbSchema(updated, route);
  }

  fs.writeFileSync(fullPath, updated, 'utf-8');
  console.log(`  UPDATED BREADCRUMB: ${filePath}`);
  return true;
}

// Process all pages
console.log('\n=== ADDING STRUCTURED DATA ===\n');

// 1. Process tool pages with FAQPage + WebApplication + Breadcrumb
let toolCount = 0;
for (const tool of TOOL_PAGES) {
  const fullPath = path.join(__dirname, '..', tool.file);
  if (!fs.existsSync(fullPath)) { 
    console.log(`  NOT FOUND: ${tool.file}`); 
    continue; 
  }
  
  let content = fs.readFileSync(fullPath, 'utf-8');
  const route = getRoute(tool.file);
  
  // Add WebApplication schema
  if (!content.includes('WebApplication')) {
    content = addWebApplicationSchema(content, tool.name, tool.desc);
  }
  
  // Add FAQPage schema
  if (!content.includes('FAQPage') && tool.faqs) {
    content = addFAQPageSchema(content, tool.faqs);
  }
  
  // Add BreadcrumbList schema
  if (!content.includes('BreadcrumbList')) {
    content = addBreadcrumbSchema(content, route);
  }
  
  fs.writeFileSync(fullPath, content, 'utf-8');
  console.log(`  COMPLETE: ${tool.file}`);
  toolCount++;
}

console.log(`\nUpdated ${toolCount} tool pages with schemas\n`);

// 2. Process content pages with BreadcrumbList only
let contentCount = 0;
for (const page of CONTENT_PAGES) {
  const fullPath = path.join(__dirname, '..', page);
  if (!fs.existsSync(fullPath)) { continue; }
  
  let content = fs.readFileSync(fullPath, 'utf-8');
  const route = getRoute(page);
  
  if (!content.includes('BreadcrumbList') && !content.includes('breadcrumbSchema')) {
    content = addBreadcrumbSchema(content, route);
    fs.writeFileSync(fullPath, content, 'utf-8');
    console.log(`  BREADCRUMB: ${page}`);
    contentCount++;
  }
}

console.log(`\nUpdated ${contentCount} content pages with BreadcrumbList\n`);
console.log('Done!\n');