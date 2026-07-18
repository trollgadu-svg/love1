const fs = require('fs');

// Quote collection slugs
const quoteCollectionSlugs = [
  "anniversary-quotes",
  "cute-love-quotes",
  "deep-love-quotes",
  "friendship-love-quotes",
  "funny-anniversary-quotes",
  "good-morning-love-quotes",
  "heart-touching-love-quotes",
  "i-love-you-quotes",
  "instagram-anniversary-captions",
  "instagram-captions",
  "long-distance-love-quotes",
  "love-proposal-quotes",
  "marriage-quotes",
  "missing-you-quotes",
  "quotes-for-husband",
  "quotes-for-wife",
  "relationship-quotes",
  "romantic-love-quotes",
  "sad-love-quotes",
  "short-anniversary-captions",
  "short-love-quotes",
  "soulmate-quotes",
];

// Message collection slugs
const messageCollectionSlugs = [
  "good-morning-messages",
  "good-night-messages",
  "love-messages",
  "romantic-messages",
  "miss-you-messages",
  "thinking-of-you-messages",
  "sorry-messages",
  "apology-messages",
  "thank-you-love-messages",
  "appreciation-messages",
  "long-distance-messages",
  "anniversary-messages",
  "wedding-anniversary-messages",
  "birthday-messages-for-boyfriend",
  "birthday-messages-for-girlfriend",
  "birthday-messages-for-husband",
  "birthday-messages-for-wife",
  "proposal-messages",
  "engagement-messages",
  "valentine-messages",
  "wedding-wishes",
  "marriage-wishes",
  "relationship-messages",
  "flirty-text-messages",
  "cute-text-messages",
  "emotional-love-messages",
  "deep-love-messages",
  "soulmate-messages",
  "i-love-you-messages",
  "good-luck-messages",
  "breakup-messages",
  "get-well-soon-love-messages",
  "congratulations-messages",
  "christmas-love-messages",
  "new-year-love-messages",
  "morning-texts-for-her",
  "morning-texts-for-him",
  "night-texts-for-her",
  "night-texts-for-him",
  "paragraphs-for-boyfriend",
  "paragraphs-for-girlfriend",
  "paragraphs-for-husband",
  "paragraphs-for-wife",
];

// Generate redirects for pages 2-10
const paginationPages = [2, 3, 4, 5, 6, 7, 8, 9, 10];

// Quote pagination redirects
const quotePaginationRedirects = [];
for (const slug of quoteCollectionSlugs) {
  for (const page of paginationPages) {
    quotePaginationRedirects.push({
      source: `/quotes/${slug}/page/${page}`,
      destination: `/quotes/${slug}/${page}`,
      permanent: true
    });
  }
}

// Message pagination redirects
const messagePaginationRedirects = [];
for (const slug of messageCollectionSlugs) {
  for (const page of paginationPages) {
    messagePaginationRedirects.push({
      source: `/messages/${slug}/page/${page}`,
      destination: `/messages/${slug}/${page}`,
      permanent: true
    });
  }
}

// Proposal pagination redirects
const proposalPaginationRedirects = paginationPages.map(page => ({
  source: `/proposal-ideas/page/${page}`,
  destination: `/proposal-ideas`,
  permanent: true
}));

// Combine all redirects
const allPaginationRedirects = [
  ...quotePaginationRedirects,
  ...messagePaginationRedirects,
  ...proposalPaginationRedirects
];

console.log(`Generated ${allPaginationRedirects.length} pagination redirects:`);
console.log(`- Quote paginations: ${quotePaginationRedirects.length}`);
console.log(`- Message paginations: ${messagePaginationRedirects.length}`);
console.log(`- Proposal paginations: ${proposalPaginationRedirects.length}`);

// Write to file for reference
fs.writeFileSync('pagination-redirects.json', JSON.stringify(allPaginationRedirects, null, 2));
console.log('\nRedirects saved to pagination-redirects.json');

// Now generate the code snippet to insert into next.config.ts
const redirectsCode = `
// ===== PAGINATION REDIRECTS - Phase 21 =====
// Redirects for old /page/X pagination URLs to new format
const paginationRedirects = [
  ${quoteCollectionSlugs.map(slug => 
    paginationPages.map(page =>
      `{ source: '/quotes/${slug}/page/${page}', destination: '/quotes/${slug}/${page}', permanent: true },`
    ).join('\n  ')
  ).join('\n  ')}
  ${messageCollectionSlugs.map(slug =>
    paginationPages.map(page =>
      `{ source: '/messages/${slug}/page/${page}', destination: '/messages/${slug}/${page}', permanent: true },`
    ).join('\n  ')
  ).join('\n  ')}
  ${paginationPages.map(page =>
    `{ source: '/proposal-ideas/page/${page}', destination: '/proposal-ideas', permanent: true },`
  ).join('\n  ')}
];
`;

fs.writeFileSync('pagination-redirects-code.txt', redirectsCode);
console.log('Code snippet saved to pagination-redirects-code.txt');
