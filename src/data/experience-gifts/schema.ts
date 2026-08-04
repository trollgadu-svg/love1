import { faqData } from './faq';
import { giftList } from './giftData';

const pageUrl = 'https://www.myloveverse.com/gifts/experience-gifts-for-couples';

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.myloveverse.com' },
    { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://www.myloveverse.com/gifts' },
    { '@type': 'ListItem', position: 3, name: 'Experience Gifts For Couples', item: pageUrl },
  ],
};

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Experience Gifts For Couples — Luxury Romantic Escapes & Adventures',
  description:
    'Discover curated experience gifts for couples: luxury romantic escapes, adventure experiences, private yacht days, hot air balloon rides, spa retreats, and bucket-list memories.',
  image: 'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?q=80&w=1200',
  author: { '@type': 'Person', name: 'LoveVerse Editorial Team', url: 'https://www.myloveverse.com/about/editorial-team' },
  publisher: {
    '@type': 'Organization',
    name: 'LoveVerse',
    logo: { '@type': 'ImageObject', url: 'https://www.myloveverse.com/logo.png' },
  },
  mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
  datePublished: '2026-06-07',
  dateModified: new Date().toISOString().split('T')[0],
};

export const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Experience Gifts For Couples Collection',
  description:
    'LoveVerse curated collection of luxury experience gifts for couples, romantic escapes, and adventure memories designed for two.',
  url: pageUrl,
};

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'LoveVerse',
  url: 'https://www.myloveverse.com',
  logo: 'https://www.myloveverse.com/logo.png',
};

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
};

export const itemListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Best Experience Gifts For Couples',
  description: 'Twenty curated experience gifts for every style of couple.',
  numberOfItems: giftList.length,
  itemListElement: giftList.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
  })),
};

export const allSchemas = [
  breadcrumbSchema,
  articleSchema,
  faqSchema,
  webPageSchema,
  organizationSchema,
  itemListSchema,
];