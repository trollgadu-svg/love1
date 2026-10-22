
import GiftDecisionNotes from "@/components/gifts/GiftDecisionNotes";
import type { Metadata } from 'next';
import Link from 'next/link';

import { HeroSection } from '@/components/gifts/wedding-gifts/HeroSection';
import { QuickWeddingGiftFinder } from '@/components/gifts/wedding-gifts/QuickWeddingGiftFinder';
import { WeddingGiftPicks } from '@/components/gifts/wedding-gifts/WeddingGiftPicks';
import { WeddingGiftStyleSection } from '@/components/gifts/wedding-gifts/WeddingGiftStyleSection';
import { WeddingGiftRelationshipSection } from '@/components/gifts/wedding-gifts/WeddingGiftRelationshipSection';
import { WeddingGiftBudgetSection } from '@/components/gifts/wedding-gifts/WeddingGiftBudgetSection';
import { TraditionalModernSection } from '@/components/gifts/wedding-gifts/TraditionalModernSection';
import { WeddingGiftsForEverythingCouple } from '@/components/gifts/wedding-gifts/WeddingGiftsForEverythingCouple';
import { LastMinuteWeddingGifts } from '@/components/gifts/wedding-gifts/LastMinuteWeddingGifts';
import { WeddingGiftBuyingGuide } from '@/components/gifts/wedding-gifts/WeddingGiftBuyingGuide';
import { WeddingGiftMistakes } from '@/components/gifts/wedding-gifts/WeddingGiftMistakes';
import { WeddingGiftFAQ } from '@/components/gifts/wedding-gifts/WeddingGiftFAQ';
import { RelatedWeddingGuides } from '@/components/gifts/wedding-gifts/RelatedWeddingGuides';
import { WeddingGiftFinalCTA } from '@/components/gifts/wedding-gifts/WeddingGiftFinalCTA';

import {
  weddingGifts,
  faqs,
  relatedGuides,
  styleGuidance,
  relationshipGuidance,
  budgetGuidance,
} from '@/data/wedding-gifts/weddingPageData';

const pageUrl = 'https://www.myloveverse.com/gifts/wedding-gifts';
const title = 'Best Wedding Gifts (2026): 20 Thoughtful Ideas for Couples';
const description = 'Find the best wedding gifts for newlyweds, from personalized keepsakes and elegant home gifts to practical upgrades, experiences and cash-gift ideas for different budgets in India and the USA.';
const heroImage = 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1800&auto=format&fit=crop';

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    'wedding gifts',
    'best wedding gifts',
    'wedding gift ideas',
    'wedding gifts for couples',
    'wedding gifts for newlyweds',
    'wedding gifts for newly married couples',
    'wedding gift ideas for couples',
    'wedding present ideas',
    'wedding gifts for bride and groom',
    'unique wedding gifts',
    'thoughtful wedding gifts',
    'meaningful wedding gifts',
    'practical wedding gifts',
    'personalized wedding gifts',
    'luxury wedding gifts',
    'traditional wedding gifts',
    'modern wedding gifts',
    'experience wedding gifts',
    'useful wedding gifts',
    'affordable wedding gifts',
    'wedding gifts for friends',
    'wedding gifts for family',
    'wedding gifts for siblings',
    'wedding gifts for coworkers',
    'last minute wedding gifts',
    'cash wedding gift ideas',
    'wedding gifts for couples who have everything',
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title,
    description: 'Thoughtful wedding gift ideas for newlyweds, including personalized keepsakes, useful home gifts, experiences and flexible options for different budgets.',
    url: pageUrl,
    siteName: 'LoveVerse',
    type: 'article',
    images: [{ url: heroImage, width: 1800, height: 1200, alt: 'Elegant wedding gift arrangement for newlyweds' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: 'Thoughtful wedding gift ideas for newlyweds, including personalized keepsakes, useful home gifts, experiences and flexible options for different budgets.',
    images: [heroImage],
  },
};

function JsonLd() {
  const graph = [
    {
      '@type': 'WebPage',
      '@id': pageUrl,
      url: pageUrl,
      name: title,
      description,
      inLanguage: 'en-US',
      isPartOf: { '@id': 'https://www.myloveverse.com/#website' },
      about: { '@type': 'Thing', name: 'Wedding gifts' },
    },
    {
      '@type': 'Article',
      '@id': `${pageUrl}#article`,
      headline: title,
      description,
      author: { '@type': 'Organization', name: 'LoveVerse' },
      publisher: { '@type': 'Organization', name: 'LoveVerse' },
      datePublished: '2025-08-12',
      dateModified: '2026-09-15',
      mainEntityOfPage: pageUrl,
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.myloveverse.com/' },
        { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://www.myloveverse.com/gifts' },
        { '@type': 'ListItem', position: 3, name: 'Wedding Gifts', item: pageUrl },
      ],
    },
    {
      '@type': 'ItemList',
      '@id': `${pageUrl}#gift-list`,
      name: '20 Best Wedding Gifts for Newlyweds',
      numberOfItems: 20,
      itemListElement: weddingGifts.map((gift, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: gift.name,
        description: gift.shortDescription,
      })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.myloveverse.com/#organization',
      name: 'LoveVerse',
      url: 'https://www.myloveverse.com',
      logo: 'https://www.myloveverse.com/LoveVerse.png',
    },
    { '@type': 'WebSite', '@id': 'https://www.myloveverse.com/#website', name: 'LoveVerse', url: 'https://www.myloveverse.com' },
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }}
    />
  );
}

export default function WeddingGiftsPage() {
  return (
    <main className="bg-[#f8f4ee] text-[#29251f]">
      <JsonLd />
      <HeroSection />

      <section className="mx-auto max-w-7xl px-5 py-7 sm:px-8 lg:px-12">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#786d60]">
          <Link href="/" className="transition hover:text-[#29251f]">Home</Link>
          <span aria-hidden="true">→</span>
          <Link href="/gifts" className="transition hover:text-[#29251f]">Gifts</Link>
          <span aria-hidden="true">→</span>
          <span className="font-semibold text-[#986b3f]">Wedding Gifts</span>
        </nav>
      </section>

      <QuickWeddingGiftFinder />
      <WeddingGiftPicks />
      <WeddingGiftStyleSection styleGuidance={styleGuidance} />
      <WeddingGiftRelationshipSection relationshipGuidance={relationshipGuidance} />
      <WeddingGiftBudgetSection budgetGuidance={budgetGuidance} />
      <TraditionalModernSection />
      <WeddingGiftsForEverythingCouple />
      <LastMinuteWeddingGifts />
      <WeddingGiftBuyingGuide />
      <WeddingGiftMistakes />
      <section className="border-y border-[#d8c8b4] bg-[#fffdf9] px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-(--font-playfair) text-4xl sm:text-5xl">Wedding Gift FAQs</h2>
          <div className="mt-10">
            <WeddingGiftFAQ faqs={faqs} />
          </div>
        </div>
      </section>
      <RelatedWeddingGuides relatedGuides={relatedGuides} />
      <WeddingGiftFinalCTA />
    <GiftDecisionNotes category="wedding-gifts" /></main>
  );
}


