import { Metadata } from 'next';
import { getSEOTitle } from '@/lib/seo-utils';
import { HeroSection } from '@/components/gifts/gifts-for-wife/HeroSection';
import { StickyNavigation } from '@/components/gifts/gifts-for-wife/StickyNavigation';
import { EditorPicksSection } from '@/components/gifts/gifts-for-wife/EditorPicksSection';
import { QuickGiftFinder } from '@/components/gifts/gifts-for-wife/QuickGiftFinder';
import { TopGiftsSection } from '@/components/gifts/gifts-for-wife/TopGiftsSection';
import { LuxurySection } from '@/components/gifts/gifts-for-wife/LuxurySection';
import { PersonalizedSection } from '@/components/gifts/gifts-for-wife/PersonalizedSection';
import { UniqueGiftsSection } from '@/components/gifts/gifts-for-wife/UniqueGiftsSection';
import { AnniversarySection } from '@/components/gifts/gifts-for-wife/AnniversarySection';
import { ExperienceSection } from '@/components/gifts/gifts-for-wife/ExperienceSection';
import { OccasionSection } from '@/components/gifts/gifts-for-wife/OccasionSection';
import { MarriageStageSection } from '@/components/gifts/gifts-for-wife/MarriageStageSection';
import { PersonalitySection } from '@/components/gifts/gifts-for-wife/PersonalitySection';
import { LoveLanguageSection } from '@/components/gifts/gifts-for-wife/LoveLanguageSection';
import { LoveVerseStories } from '@/components/gifts/gifts-for-wife/LoveVerseStories';
import { MarriageTimeline } from '@/components/gifts/gifts-for-wife/MarriageTimeline';
import { QuoteSection } from '@/components/gifts/gifts-for-wife/QuoteSection';
import { BudgetSection } from '@/components/gifts/gifts-for-wife/BudgetSection';
import { DiySection } from '@/components/gifts/gifts-for-wife/DiySection';
import { HowToChooseSection } from '@/components/gifts/gifts-for-wife/HowToChooseSection';
import { MistakesSection } from '@/components/gifts/gifts-for-wife/MistakesSection';
import { FAQSection } from '@/components/gifts/gifts-for-wife/FAQSection';
import { RelatedGuides } from '@/components/gifts/gifts-for-wife/RelatedGuides';
import { LongFormContent } from '@/components/gifts/gifts-for-wife/LongFormContent';
import { CtaSection } from '@/components/gifts/gifts-for-wife/CtaSection';
import { BackToTop } from '@/components/gifts/gifts-for-wife/BackToTop';
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || 'Best Gifts for Wife (2026) | 100+ Romantic & Luxury Gift Ideas',
  description: 'Discover the best gifts for your wife - from romantic surprises to luxury presents, personalized keepsakes, and unforgettable experiences.',
  keywords: 'gifts for wife, best gifts for wife, romantic gifts for wife, anniversary gifts for wife, luxury wife gifts',
  alternates: {
    canonical: 'https://www.myloveverse.com/gifts/gifts-for-wife',
  },

  openGraph: {
    title: 'Best Gifts for Wife (2026) | 100+ Romantic & Luxury Gift Ideas',
    description: 'Discover the best gifts for your wife - from romantic surprises to luxury presents, personalized keepsakes, and unforgettable experiences.',
    url: 'https://www.myloveverse.com/gifts/gifts-for-wife',
    type: 'website',
    siteName: 'LoveVerse',
    images: [
      {
        url: '/og/gifts.jpg',
        width: 1200,
        height: 630,
        alt: 'Best Gifts for Wife (2026) | 100+ Romantic & Luxury Gift Ideas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Gifts for Wife (2026) | 100+ Romantic & Luxury Gift Ideas',
    description: 'Discover the best gifts for your wife - from romantic surprises to luxury presents, personalized keepsakes, and unforgettable experiences.',
    images: ['/og/gifts.jpg'],
  },
};

export default function GiftsForWifePage() {
  return (
    <main className="min-h-screen bg-white">
      <HeroSection />
      <StickyNavigation />
      <EditorPicksSection />
      <QuickGiftFinder />
      <TopGiftsSection />
      <LuxurySection />
      <PersonalizedSection />
      <UniqueGiftsSection />
      <AnniversarySection />
      <ExperienceSection />
      <OccasionSection />
      <MarriageStageSection />
      <PersonalitySection />
      <LoveLanguageSection />
      <LoveVerseStories />
      <MarriageTimeline />
      <QuoteSection />
      <BudgetSection />
      <DiySection />
      <HowToChooseSection />
      <MistakesSection />
      <FAQSection />
      <RelatedGuides />
      <LongFormContent />
      <CtaSection />
      <BackToTop />
    
      {/* ═══ GIFT FINDER ═══ */}
      <GiftFinderBanner heading="Still Not Sure What to Get Her?" description="Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect gift for your wife based on her personality, your budget, and the occasion." />
    </main>
  );
}