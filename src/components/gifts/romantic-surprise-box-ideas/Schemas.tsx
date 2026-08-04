/**
 * Structured Data (JSON-LD) for the Romantic Surprise Box Ideas page.
 * Separated from page logic for maintainability and tree-shaking.
 */
import { FAQS } from '@/data/romantic-surprise-box-ideas/data';

const pageUrl = 'https://www.myloveverse.com/gifts/romantic-surprise-box-ideas';

export function getStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.myloveverse.com/' },
          { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://www.myloveverse.com/gifts' },
          { '@type': 'ListItem', position: 3, name: 'Romantic Surprise Box Ideas', item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      {
        '@type': 'Article',
        headline: '101 Romantic Surprise Box Ideas for Couples (2026) | LoveVerse',
        description:
          'Discover romantic surprise box ideas for girlfriends, boyfriends, wives, husbands, and long-distance relationships. Explore DIY gift boxes, luxury surprise boxes, memory boxes, anniversary packages, and personalized romantic gifts.',
        image: ['https://www.myloveverse.com/og-image.jpg'],
        author: { '@type': 'Organization', name: 'LoveVerse' },
        publisher: {
          '@type': 'Organization',
          name: 'LoveVerse',
          logo: {
            '@type': 'ImageObject',
            url: 'https://www.myloveverse.com/logo.png',
          },
        },
        datePublished: '2026-06-07',
        dateModified: '2026-06-07',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': pageUrl,
        },
      },
    ],
  };
}