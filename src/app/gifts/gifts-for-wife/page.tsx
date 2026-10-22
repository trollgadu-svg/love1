
import GiftDecisionNotes from "@/components/gifts/GiftDecisionNotes";
import type { Metadata } from 'next';
import { getSEOTitle } from '@/lib/seo-utils';
import { HeroSection } from '@/components/gifts/gifts-for-wife/HeroSection';
import { QuickGiftFinder } from '@/components/gifts/gifts-for-wife/QuickGiftFinder';
import { GiftPicksSection } from '@/components/gifts/gifts-for-wife/GiftPicksSection';
import { GiftTypesSection } from '@/components/gifts/gifts-for-wife/GiftTypesSection';
import { OccasionsSection } from '@/components/gifts/gifts-for-wife/OccasionsSection';
import { BudgetSection } from '@/components/gifts/gifts-for-wife/BudgetSection';
import { HasEverythingSection } from '@/components/gifts/gifts-for-wife/HasEverythingSection';
import { HowToChooseSection } from '@/components/gifts/gifts-for-wife/HowToChooseSection';
import { MistakesSection } from '@/components/gifts/gifts-for-wife/MistakesSection';
import { FAQSection } from '@/components/gifts/gifts-for-wife/FAQSection';
import { RelatedGuides } from '@/components/gifts/gifts-for-wife/RelatedGuides';
import { faqItems, giftPicks } from '@/components/gifts/gifts-for-wife/editorial-data';

const pageUrl = 'https://www.myloveverse.com/gifts/gifts-for-wife';
const title = 'Best Gifts for Wife (2026): 15 Thoughtful & Romantic Ideas';
const description = 'Find the best gifts for your wife in 2026, from romantic and personalized keepsakes to practical, luxury and experience gifts for every budget in India and the USA.';
const optimizedTitle = getSEOTitle(__filename);

export const metadata: Metadata = {
  title: optimizedTitle || title,
  description,
  keywords: ['gifts for wife', 'best gifts for wife', 'wife gift ideas', 'gift ideas for wife', 'romantic gifts for wife', 'thoughtful gifts for wife', 'unique gifts for wife', 'meaningful gifts for wife', 'personalized gifts for wife', 'luxury gifts for wife', 'practical gifts for wife', 'affordable gifts for wife', 'gifts for wife who has everything', 'last minute gifts for wife', 'birthday gifts for wife', 'anniversary gifts for wife', "Valentine's gifts for wife"].join(', '),
  alternates: { canonical: pageUrl },
  openGraph: { title, description, url: pageUrl, type: 'article', siteName: 'LoveVerse', images: [{ url: '/og/gifts.jpg', width: 1200, height: 630, alt: title }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og/gifts.jpg'] },
};

function StructuredData() {
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': pageUrl, url: pageUrl, name: title, description, inLanguage: 'en-US', isPartOf: { '@id': `${pageUrl}#website` }, about: { '@type': 'Thing', name: 'Gifts for Wife' } },
    { '@type': 'WebSite', '@id': `${pageUrl}#website`, name: 'LoveVerse', url: 'https://www.myloveverse.com', publisher: { '@type': 'Organization', name: 'LoveVerse', url: 'https://www.myloveverse.com' } },
    { '@type': 'Organization', '@id': 'https://www.myloveverse.com/#organization', name: 'LoveVerse', url: 'https://www.myloveverse.com' },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.myloveverse.com' }, { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://www.myloveverse.com/gifts' }, { '@type': 'ListItem', position: 3, name: 'Gifts for Wife', item: pageUrl }] },
    { '@type': 'Article', '@id': `${pageUrl}#article`, headline: title, description, author: { '@type': 'Organization', name: 'LoveVerse Editorial Team' }, publisher: { '@type': 'Organization', name: 'LoveVerse' }, datePublished: '2026-09-14', dateModified: '2026-09-14' },
    { '@type': 'ItemList', '@id': `${pageUrl}#gift-list`, name: '15 Best Gifts for Your Wife', numberOfItems: giftPicks.length, itemListElement: giftPicks.map((gift, index) => ({ '@type': 'ListItem', position: index + 1, name: gift.title, description: gift.description })) },
    { '@type': 'FAQPage', '@id': `${pageUrl}#faq`, mainEntity: faqItems.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) },
  ] };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export default function GiftsForWifePage() {
  return <main className="min-h-screen bg-white text-[#292321]"><StructuredData /><HeroSection /><QuickGiftFinder /><GiftPicksSection /><GiftTypesSection /><OccasionsSection /><BudgetSection /><HasEverythingSection /><HowToChooseSection /><MistakesSection /><FAQSection /><RelatedGuides /><GiftDecisionNotes category="gifts-for-wife" /></main>;
}
