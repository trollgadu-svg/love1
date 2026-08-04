import { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Link from 'next/link';

import { giftList } from '@/data/experience-gifts/giftData';
import { loveverseStories } from '@/data/experience-gifts/stories';
import { luxuryGalleryItems, adventureGalleryItems, wellnessGalleryItems, destinationGalleryItems } from '@/data/experience-gifts/gallery';
import { faqData } from '@/data/experience-gifts/faq';
import { allSchemas } from '@/data/experience-gifts/schema';
import { experienceGiftCompanies } from '@/data/experience-gifts/companies';
import { comparisonData } from '@/data/experience-gifts/comparison';
import { longTailBudgetSections, longTailOccasionSections, longTailTypeSections } from '@/data/experience-gifts/longTail';

import { Hero } from '@/components/gifts/experience-gifts/Hero';
import { InfoBar } from '@/components/gifts/experience-gifts/InfoBar';
import { TOC } from '@/components/gifts/experience-gifts/TOC';
import { Divider } from '@/components/gifts/experience-gifts/Divider';
import { ComparisonTable } from '@/components/gifts/experience-gifts/ComparisonTable';
import { HowToChoose } from '@/components/gifts/experience-gifts/HowToChoose';
import { EditorRecommendation } from '@/components/gifts/experience-gifts/EditorRecommendation';
import { LongTailSections } from '@/components/gifts/experience-gifts/LongTailSections';
import { PartnersCompanies } from '@/components/gifts/experience-gifts/PartnersCompanies';
import { TravelSection } from '@/components/gifts/experience-gifts/TravelSection';
import { MoreInspiration } from '@/components/gifts/experience-gifts/MoreInspiration';
import { QuoteSection } from '@/components/gifts/experience-gifts/QuoteSection';
import { RelatedGuides } from '@/components/gifts/experience-gifts/RelatedGuides';
import { CTASection } from '@/components/gifts/experience-gifts/CTASection';
import { EditorialIntro } from '@/components/gifts/experience-gifts/EditorialIntro';
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';

// Dynamic imports for heavier sections
const GiftGrid = dynamic(() => import('@/components/gifts/experience-gifts/GiftGrid').then(m => ({ default: m.GiftGrid })));
const LuxurySection = dynamic(() => import('@/components/gifts/experience-gifts/LuxurySection').then(m => ({ default: m.LuxurySection })));
const AdventureSection = dynamic(() => import('@/components/gifts/experience-gifts/AdventureSection').then(m => ({ default: m.AdventureSection })));
const FoodWellnessSection = dynamic(() => import('@/components/gifts/experience-gifts/FoodWellnessSection').then(m => ({ default: m.FoodWellnessSection })));
const DestinationGallery = dynamic(() => import('@/components/gifts/experience-gifts/DestinationGallery').then(m => ({ default: m.DestinationGallery })));
const Stories = dynamic(() => import('@/components/gifts/experience-gifts/Stories').then(m => ({ default: m.Stories })));
const FAQ = dynamic(() => import('@/components/gifts/experience-gifts/FAQ').then(m => ({ default: m.FAQ })));

const pageUrl = 'https://www.myloveverse.com/gifts/experience-gifts-for-couples';

export const metadata: Metadata = {
  title:"Experience Gifts for Couples | Luxury Romantic Escapes | LoveVerse",
  description:
    'Discover curated experience gifts for couples: luxury romantic escapes, adventure experiences, private yacht days, hot air balloon rides, spa retreats, and bucket-list memories designed for two.',
  keywords:
    'experience gifts for couples, couples experience gifts, romantic experiences for couples, adventure gifts for couples, date experience gifts, gift experiences for two, couples bucket list ideas, unique gifts for couples, weekend getaway gifts, romantic gift experiences, best gifts for couples, luxury couple experiences, cheap experience gifts, last minute couple gifts, romantic experiences for couples, couple bucket list ideas, anniversary experiences, weekend getaway gifts, last minute experience gifts, cheap experience gifts',
  openGraph: {
    title: 'Experience Gifts For Couples — Luxury Romantic Escapes & Adventures | LoveVerse',
    description:
      'Curated experience gifts for couples: luxury romantic escapes, private yacht days, hot air balloon rides, spa retreats, and bucket-list memories designed for two.',
    url: pageUrl,
    siteName: 'LoveVerse',
    images: [
      {
        url: "/og/gifts.jpg",
        width: 1200,
        height: 630,
        alt: 'Luxury experience gifts for couples from LoveVerse featuring romantic escapes and adventures',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Experience Gifts for Couples | Luxury Romantic Escapes | LoveVerse",
    description:
      'Curated experience gifts for couples: luxury romantic escapes, private yacht days, hot air balloon rides, spa retreats, and bucket-list memories.',
    images: ['https://images.unsplash.com/photo-1474552226712-ac0f0961a954?q=80&w=1200&h=630&fit=crop'],
  },
  alternates: {
    canonical: pageUrl,
  },
};

export default function ExperienceGiftsForCouplesPage() {
  return (
    <main className="bg-[#F8F5EF] text-[#111111]">
      {allSchemas.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      {/* ===== HERO ===== */}
      <Hero />

      {/* ===== INFO BAR ===== */}
      <InfoBar />

      {/* ===== TOC ===== */}
      <TOC />

      {/* ===== EDITORIAL INTRO: WHY EXPERIENCES ===== */}
      <EditorialIntro />

      <Divider />

      {/* ===== BEST GIFTS GRID (with decision-help cards) ===== */}
      <GiftGrid
        gifts={giftList}
        badge="Best Gifts"
        title="Experience Gifts For Couples — Compare & Choose"
        subtitle="Every card includes romance rating, budget, duration, adventure level, and editor notes to help you choose the right gift."
      />

      <Divider />

      {/* ===== HOW TO CHOOSE ===== */}
      <HowToChoose />

      <Divider />

      {/* ===== COMPARISON TABLE ===== */}
      <ComparisonTable data={comparisonData} />

      <Divider />

      {/* ===== EDITOR'S TOP RECOMMENDATION ===== */}
      <EditorRecommendation />

      <Divider />

      {/* ===== LUXURY ===== */}
      <LuxurySection galleryItems={luxuryGalleryItems} />

      <Divider />

      {/* ===== ADVENTURE ===== */}
      <AdventureSection galleryItems={adventureGalleryItems} />

      <Divider />

      {/* ===== TRAVEL ===== */}
      <TravelSection />

      <Divider />

      {/* ===== FOOD & WELLNESS ===== */}
      <FoodWellnessSection galleryItems={wellnessGalleryItems} />

      <Divider />

      {/* ===== FEATURED STORIES ===== */}
      <Stories stories={loveverseStories} />

      <Divider />

      {/* ===== DESTINATION GALLERY ===== */}
      <DestinationGallery galleryItems={destinationGalleryItems} />

      <Divider />

      {/* ===== LONG-TAIL BUDGET SECTIONS ===== */}
      <LongTailSections
        sections={longTailBudgetSections}
        badge="By Budget"
        title="Experience Gifts By Budget"
        subtitle="Find the perfect experience for every price point — from under $50 to luxury over $500."
      />

      <Divider />

      {/* ===== LONG-TAIL OCCASION SECTIONS ===== */}
      <LongTailSections
        sections={longTailOccasionSections}
        badge="By Occasion"
        title="Experience Gifts By Occasion"
        subtitle="Anniversaries, birthdays, Valentine's Day, or just because — find the right experience for any celebration."
      />

      <Divider />

      {/* ===== LONG-TAIL TYPE SECTIONS ===== */}
      <LongTailSections
        sections={longTailTypeSections}
        badge="By Type"
        title="Experience Gifts By Type"
        subtitle="Indoor, outdoor, long-distance, or winter — find experiences tailored to every situation."
      />

      <Divider />

      {/* ===== MORE INSPIRATION ===== */}
      <MoreInspiration />

      <Divider />

      {/* ===== QUOTE ===== */}
      <QuoteSection />

      <Divider />

      {/* ===== PARTNERS ===== */}
      <PartnersCompanies companies={experienceGiftCompanies} />

      <Divider />

      {/* ===== FAQ ===== */}
      <FAQ items={faqData} />

      <Divider />

      {/* ===== RELATED GUIDES ===== */}
      <RelatedGuides />

      {/* ===== CTA ===== */}
      <CTASection />
    
      {/* ═══ GIFT FINDER ═══ */}
      <GiftFinderBanner heading="Still Not Sure?" description="Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect experience gift based on your relationship stage, personality, and budget." />
    </main>
  );
}