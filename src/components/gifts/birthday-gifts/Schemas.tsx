/**
 * LoveVerse Birthday Gifts — Structured Data (JSON-LD)
 * Multiple schema types for maximum Google AI Overviews compatibility.
 */

import { FAQS } from '@/data/birthday-gifts/data';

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
        name: 'Best Birthday Gifts (2026) | Romantic Ideas For Her & Him | LoveVerse',
        description:
          'Discover the best birthday gifts for girlfriend, boyfriend, wife, and husband. From luxury experiences to personalized keepsakes and surprise ideas curated by LoveVerse.',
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
        keywords:
          'birthday gifts, romantic birthday gifts, personalized birthday gifts, luxury birthday gifts, birthday surprise ideas, birthday gifts for girlfriend, birthday gifts for boyfriend, birthday gifts for wife, birthday gifts for husband',
        datePublished: '2026-01-15',
        dateModified: '2026-07-20',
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

      // 3. CollectionPage
      {
        '@type': 'CollectionPage',
        '@id': `${BASE_URL}/gifts/birthday-gifts#collection`,
        name: 'Best Birthday Gifts Collection',
        description: 'Curated collection of the best birthday gifts for every relationship and budget.',
        url: `${BASE_URL}/gifts/birthday-gifts`,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Personalized Photo Album' },
            { '@type': 'ListItem', position: 2, name: 'Custom Star Map' },
            { '@type': 'ListItem', position: 3, name: 'Luxury Jewelry' },
            { '@type': 'ListItem', position: 4, name: 'Weekend Getaway' },
            { '@type': 'ListItem', position: 5, name: 'Love Story Book' },
            { '@type': 'ListItem', position: 6, name: 'Memory Scrapbook' },
            { '@type': 'ListItem', position: 7, name: 'Designer Perfume' },
            { '@type': 'ListItem', position: 8, name: 'Custom Couple Portrait' },
            { '@type': 'ListItem', position: 9, name: 'Adventure Experience' },
            { '@type': 'ListItem', position: 10, name: 'Birthday Surprise Box' },
          ],
          numberOfItems: 10,
        },
      },

      // 4. FAQPage
      {
        '@type': 'FAQPage',
        '@id': `${BASE_URL}/gifts/birthday-gifts#faq`,
        mainEntity: FAQS.map((faq) => ({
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
        headline: 'How To Choose The Perfect Birthday Gift: LoveVerse Ultimate Guide',
        description:
          'Expert guide on choosing the perfect birthday gift for your partner. Tips on personalization, budget, love languages, and creating unforgettable birthday experiences.',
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
        dateModified: '2026-07-20',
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
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${BASE_URL}/search?q={search_term_string}`,
          },
          'query-input': 'required name=search_term_string',
        },
      },

      // 8. ImageObject (hero image)
      {
        '@type': 'ImageObject',
        '@id': `${BASE_URL}/gifts/birthday-gifts#hero-image`,
        url: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781116421/arjun-mj-UEeiZeKFlks-unsplash_ymdfow.jpg',
        caption: 'Best Birthday Gifts 2026 — LoveVerse curated collection of romantic birthday presents.',
        representativeOfPage: 'True',
      },

      // 9. SpeakableSpecification (for Google Assistant / voice search)
      {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', 'h2.speakable', '.drop-cap'],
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