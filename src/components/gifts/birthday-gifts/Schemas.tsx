/**
 * LoveVerse Birthday Gifts — Structured Data (JSON-LD)
 * Multiple schema types for maximum Google AI Overviews compatibility.
 */

import { FAQS, GIFT_IDEAS } from '@/data/birthday-gifts/data';

const BASE_URL = 'https://www.myloveverse.com';

export function BirthdayGiftsSchemas() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      // 1. WebPage
      {
        '@type': 'WebPage',
        '@id': `${BASE_URL}/gifts/birthday-gifts`,
        url: `${BASE_URL}/gifts/birthday-gifts`,
        name: 'Best Birthday Gifts: 50+ Ideas for Her, Him & Couples (2026) | LoveVerse',
        description:
          'Discover the best birthday gifts for girlfriend, boyfriend, wife, husband and couples, including personalized gifts, romantic surprises, luxury presents and experience gifts for every budget.',
        inLanguage: 'en-US',
        isPartOf: {
          '@type': 'WebSite',
          name: 'LoveVerse',
          url: BASE_URL,
        },
        about: {
          '@type': 'Thing',
          name: 'Birthday Gifts',
        },
        datePublished: '2026-01-15',
        dateModified: '2026-09-14',
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
            { '@type': 'ListItem', position: 2, name: 'Gifts', item: `${BASE_URL}/gifts` },
            { '@type': 'ListItem', position: 3, name: 'Birthday Gifts', item: `${BASE_URL}/gifts/birthday-gifts` },
          ],
        },
      },

      // 2. BreadcrumbList
      {
        '@type': 'BreadcrumbList',
        '@id': `${BASE_URL}/gifts/birthday-gifts#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: 'Gifts', item: `${BASE_URL}/gifts` },
          { '@type': 'ListItem', position: 3, name: 'Birthday Gifts', item: `${BASE_URL}/gifts/birthday-gifts` },
        ],
      },

      // 3. ItemList
      {
        '@type': 'ItemList',
        '@id': `${BASE_URL}/gifts/birthday-gifts#gift-list`,
        name: '50+ Best Birthday Gift Ideas',
        numberOfItems: GIFT_IDEAS.length,
        itemListElement: GIFT_IDEAS.map((gift, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: gift.name,
        })),
      },

      // 4. FAQPage
      {
        '@type': 'FAQPage',
        '@id': `${BASE_URL}/gifts/birthday-gifts#faq`,
        mainEntity: FAQS.slice(0, 15).map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },

      // 5. Article (editorial)
      {
        '@type': 'Article',
        '@id': `${BASE_URL}/gifts/birthday-gifts#article`,
        headline: 'Best Birthday Gifts: 50+ Ideas for Her, Him & Couples (2026)',
        description:
          'Explore 50+ birthday gift ideas for girlfriend, boyfriend, wife, husband and couples, including personalized gifts, romantic surprises, luxury presents, experience gifts and budget-friendly ideas.',
        image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781116421/arjun-mj-UEeiZeKFlks-unsplash_ymdfow.jpg',
        author: {
          '@type': 'Organization',
          name: 'LoveVerse Editorial Team',
          url: `${BASE_URL}/authors/loveverse-editorial-team`,
        },
        publisher: {
          '@type': 'Organization',
          name: 'LoveVerse',
          logo: { '@type': 'ImageObject', url: 'https://www.myloveverse.com/logo.png' },
        },
        datePublished: '2026-01-15',
        dateModified: '2026-09-14',
      },

      // 6. Organization
      {
        '@type': 'Organization',
        '@id': `${BASE_URL}/#organization`,
        name: 'LoveVerse',
        url: BASE_URL,
        logo: 'https://www.myloveverse.com/logo.png',
        description: 'Where Love Stories Begin — Romantic gifts, date ideas, love tools, and relationship inspiration.',
        sameAs: [
          'https://instagram.com/myloveverseofficial',
          'https://pinterest.com/myloveverseofficial',
          'https://facebook.com/myloveverse',
        ],
      },

      // 7. WebSite
      {
        '@type': 'WebSite',
        '@id': `${BASE_URL}/#website`,
        name: 'LoveVerse',
        url: BASE_URL,
      },

      // 8. ImageObject (hero image)
      {
        '@type': 'ImageObject',
        '@id': `${BASE_URL}/gifts/birthday-gifts#hero-image`,
        url: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781116421/arjun-mj-UEeiZeKFlks-unsplash_ymdfow.jpg',
        caption: 'Best Birthday Gifts 2026 — LoveVerse curated collection of romantic birthday presents.',
        representativeOfPage: true,
      },

    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}