import type { GiftRecommendation } from './giftData';
import type { FAQItem } from './faq';

export function buildSchema(
  bestGifts: GiftRecommendation[],
  faqItems: FAQItem[]
) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.myloveverse.com/gifts/valentines-day-gifts',
        url: 'https://www.myloveverse.com/gifts/valentines-day-gifts',
        name: "101 Best Valentine's Day Gifts (2026): Romantic, Luxury & Personalized Ideas | LoveVerse",
        description:
          'Discover 101 curated Valentine\'s Day gifts for every relationship. Expert-recommended romantic, luxury, personalized & experience-based ideas.',
        isPartOf: { '@id': 'https://www.myloveverse.com/#website' },
        about: { '@id': 'https://www.myloveverse.com/#organization' },
        datePublished: '2026-01-01',
        dateModified: '2026-07-21',
        breadcrumb: { '@id': 'https://www.myloveverse.com/gifts/valentines-day-gifts/#breadcrumb' },
        primaryImageOfPage: { '@id': 'https://www.myloveverse.com/gifts/valentines-day-gifts/#hero-image' },
        inLanguage: 'en-US',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', 'h2', '#quick-answer', '.item-description'],
        },
      },
      {
        '@type': 'ImageObject',
        '@id': 'https://www.myloveverse.com/gifts/valentines-day-gifts/#hero-image',
        url: 'https://www.myloveverse.com/og/gifts.jpg',
        width: 1200,
        height: 630,
        caption: "Valentine's Day Gifts - LoveVerse",
      },
      {
        '@type': 'Organization',
        '@id': 'https://www.myloveverse.com/#organization',
        name: 'LoveVerse',
        url: 'https://www.myloveverse.com',
        logo: 'https://www.myloveverse.com/LoveVerse.png',
        description: 'Premium romantic gift ideas, love stories, and relationship inspiration.',
        sameAs: [
          'https://facebook.com/loveverse',
          'https://instagram.com/loveverse',
          'https://pinterest.com/loveverse',
        ],
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.myloveverse.com/gifts/valentines-day-gifts/#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.myloveverse.com/' },
          { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://www.myloveverse.com/gifts' },
          { '@type': 'ListItem', position: 3, name: "Valentine's Day Gifts", item: 'https://www.myloveverse.com/gifts/valentines-day-gifts' },
        ],
      },
      {
        '@type': 'Article',
        '@id': 'https://www.myloveverse.com/gifts/valentines-day-gifts/#article',
        headline: "101 Best Valentine's Day Gifts (2026): Romantic, Luxury & Personalized Ideas | LoveVerse",
        description:
          'Discover 101 curated Valentine\'s Day gifts for every relationship. Expert-recommended romantic, luxury, personalized & experience-based ideas.',
        name: "101 Best Valentine's Day Gifts (2026)",
        author: [{ '@type': 'Organization', name: 'LoveVerse Editorial Team' }],
        publisher: { '@type': 'Organization', name: 'LoveVerse' },
        url: 'https://www.myloveverse.com/gifts/valentines-day-gifts',
        mainEntityOfPage: 'https://www.myloveverse.com/gifts/valentines-day-gifts',
        image: { '@id': 'https://www.myloveverse.com/gifts/valentines-day-gifts/#hero-image' },
        datePublished: '2026-01-01',
        dateModified: '2026-07-21',
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://www.myloveverse.com/gifts/valentines-day-gifts/#faq',
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
      {
        '@type': 'HowTo',
        '@id': 'https://www.myloveverse.com/gifts/valentines-day-gifts/#howto',
        name: 'How to Choose the Perfect Valentine\'s Day Gift',
        description: 'A step-by-step guide to selecting a Valentine\'s Day gift that feels personal and meaningful.',
        step: [
          { '@type': 'HowToStep', position: 1, name: 'Set your budget', text: 'Determine how much you want to spend.' },
          { '@type': 'HowToStep', position: 2, name: 'Consider their personality', text: 'Think about what they love and value.' },
          { '@type': 'HowToStep', position: 3, name: 'Choose a gift category', text: 'Luxury, personalized, experience, or sentimental.' },
          { '@type': 'HowToStep', position: 4, name: 'Add a personal touch', text: 'Include a handwritten note or custom detail.' },
          { '@type': 'HowToStep', position: 5, name: 'Plan the presentation', text: 'Wrap beautifully and choose the right moment.' },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': 'https://www.myloveverse.com/gifts/valentines-day-gifts/#gift-list',
        itemListElement: bestGifts.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.name,
          description: item.description,
          url: `https://www.myloveverse.com/gifts/valentines-day-gifts#best-gifts`,
        })),
        numberOfItems: bestGifts.length,
      },
      {
        '@type': 'Review',
        '@id': 'https://www.myloveverse.com/gifts/valentines-day-gifts/#review',
        itemReviewed: {
          '@type': 'CreativeWork',
          name: "LoveVerse Valentine's Day Gift Guide 2026",
        },
        author: { '@type': 'Organization', name: 'LoveVerse Editorial Team' },
        reviewRating: {
          '@type': 'Rating',
          ratingValue: '4.8',
          bestRating: '5',
          worstRating: '1',
        },
        reviewBody: 'Comprehensive Valentine\'s Day gift guide covering 101 curated ideas across luxury, personalized, experience, and sentimental categories with expert recommendations.',
        datePublished: '2026-01-01',
      },
    ],
  };
}