import SurpriseLeadCTA from "@/components/surprise/SurpriseLeadCTA";

import GiftDecisionNotes from "@/components/gifts/GiftDecisionNotes";
import { Metadata } from 'next';
import { getSEOTitle } from '@/lib/seo-utils';
import { pageMeta } from '@/data/romantic-surprise-box-ideas/data';
import { getStructuredData } from '@/components/gifts/romantic-surprise-box-ideas/Schemas';
import { HeroSection } from '@/components/gifts/romantic-surprise-box-ideas/HeroSection';
import { QuickNavigation } from '@/components/gifts/romantic-surprise-box-ideas/QuickNavigation';
import { GiftFinder } from '@/components/gifts/romantic-surprise-box-ideas/GiftFinder';
import { EditorsChoice } from '@/components/gifts/romantic-surprise-box-ideas/EditorsChoice';
import { MemoryTimeline } from '@/components/gifts/romantic-surprise-box-ideas/MemoryTimeline';
import { EditorialStory } from '@/components/gifts/romantic-surprise-box-ideas/EditorialStory';
import { BestIdeasGrid } from '@/components/gifts/romantic-surprise-box-ideas/BestIdeasGrid';
import {
  WhatIsSection,
  WhyPersonalSection,
  DIYSection,
  LuxurySection,
  PersonalizedSection,
  MemoryBoxesSection,
  LongDistanceSection,
  AnniversarySection,
  BirthdaySection,
  ValentineSection,
  ByOccasionSection,
} from '@/components/gifts/romantic-surprise-box-ideas/EditorsNote';
import {
  ForWifeSection,
  ForHusbandSection,
  ForCouplesSection,
  ForGirlfriendSection,
  ForBoyfriendSection,
} from '@/components/gifts/romantic-surprise-box-ideas/RecipientSections';
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';
import {
  QuoteBlock,
  LoveLanguageSection,
  PersonalitySection,
  StoriesSection,
  HowToSection,
  UnboxingSection,
  MistakesSection,
  ComparisonTable,
  PeopleAlsoAskSection,
  FAQSection,
  RelatedGuidesSection,
  CTASection,
} from '@/components/gifts/romantic-surprise-box-ideas/SecondarySections';

const optimizedTitle = getSEOTitle(__filename);

export const metadata: Metadata = {
  title: optimizedTitle || pageMeta.title,
  description: pageMeta.description,
  keywords: pageMeta.keywords,
  alternates: {
    canonical: pageMeta.canonical,
  },
  openGraph: {
    title: pageMeta.title,
    description: pageMeta.description,
    url: pageMeta.canonical,
    type: 'website',
    siteName: 'LoveVerse',
    images: [
      {
        url: pageMeta.ogImage,
        width: 1200,
        height: 630,
        alt: 'Romantic Surprise Box Ideas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: pageMeta.title,
    description: pageMeta.description,
    images: [pageMeta.ogImage],
  },
};

export default function RomanticSurpriseBoxPage() {
  const structuredData = getStructuredData();

  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* ─── Hero ─── */}
      <HeroSection />

      {/* ─── Quick Navigation ─── */}
      <QuickNavigation />

      {/* ─── Interactive Gift Finder ─── */}
      <GiftFinder />

      {/* ─── Editor's Choice with LoveVerse Scores ─── */}
      <EditorsChoice />

      {/* ─── Memory Timeline (editorial break) ─── */}
      <MemoryTimeline />

      {/* ─── Editorial Story ─── */}
      <EditorialStory />

      {/* ─── What Is A Romantic Surprise Box? ─── */}
      <WhatIsSection />

      {/* ─── Why Surprise Boxes Feel More Personal ─── */}
      <WhyPersonalSection />

      {/* ─── Quote Block ─── */}
      <QuoteBlock />

      {/* ─── Best Ideas Grid ─── */}
      <BestIdeasGrid />

      {/* ─── DIY ─── */}
      <DIYSection />

      {/* ─── Luxury ─── */}
      <LuxurySection />

      {/* ─── Personalized ─── */}
      <PersonalizedSection />

      {/* ─── Memory Boxes ─── */}
      <MemoryBoxesSection />

      {/* ─── Long Distance ─── */}
      <LongDistanceSection />

      {/* ─── Anniversary ─── */}
      <AnniversarySection />

      {/* ─── Birthday ─── */}
      <BirthdaySection />

      {/* ─── Valentine's ─── */}
      <ValentineSection />

      {/* ─── By Occasion ─── */}
      <ByOccasionSection />

      {/* ─── For Wife ─── */}
      <ForWifeSection />

      {/* ─── For Husband ─── */}
      <ForHusbandSection />

      {/* ─── For Couples ─── */}
      <ForCouplesSection />

      {/* ─── For Girlfriend ─── */}
      <ForGirlfriendSection />

      {/* ─── For Boyfriend ─── */}
      <ForBoyfriendSection />

      {/* ─── Love Language ─── */}
      <LoveLanguageSection />

      {/* ─── Personality ─── */}
      <PersonalitySection />

      {/* ─── Stories ─── */}
      <StoriesSection />

      {/* ─── How To ─── */}
      <HowToSection />

      {/* ─── Unboxing Guide ─── */}
      <UnboxingSection />

      {/* ─── Mistakes ─── */}
      <MistakesSection />

      {/* ─── Comparison Table ─── */}
      <ComparisonTable />

      {/* ─── People Also Ask ─── */}
      <PeopleAlsoAskSection />

      {/* ─── FAQ ─── */}
      <FAQSection />

      {/* ─── Related Guides ─── */}
      <RelatedGuidesSection />
      <SurpriseLeadCTA />

      {/* ─── Final CTA ─── */}
      <CTASection />

      {/* ─── JSON-LD Structured Data ─── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
    
      {/* ═══ GIFT FINDER ═══ */}
      <GiftFinderBanner heading="Still Not Sure?" description="Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect surprise box idea based on personality, budget, and occasion." />
    <GiftDecisionNotes category="romantic-surprise-box-ideas" /></main>
  );
}