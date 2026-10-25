import LoveSidebar from "@/components/landing/LoveSidebar";
import Hero from "@/components/landing/Hero";
import LoveLetterGeneratorSection from "@/components/landing/LoveLetterGeneratorSection";

import FeaturedCelebrationsSection from "@/components/featuredCelebrations/FeaturedCelebrationsSection";
import HomeSurprises from "@/components/landing/HomeSurprises";
import ProposalIdeasHomeSection from "@/components/landing/ProposalIdeasHomeSection";
import QuotesPreviewSection from "@/components/landing/QuotesPreviewSection";
import RelationshipToolsSection from "@/components/landing/RelationshipToolsSection";
import SurpriseMomentsSection from "@/components/landing/SurpriseMomentsSection";
import FinalCTASection from "@/components/landing/FinalCTASection";
import LoveStoriesSection from "@/components/landing/LoveStoriesSection";
import SectionDivider from "@/components/common/SectionDivider";
import DateIdeasShowcase from "@/components/landing/DateIdeasShowcase";
import GiftIdeasShowcase from "@/components/landing/GiftIdeasShowcase";
import TravelShowcase from "@/components/landing/TravelShowcase";
import { RelationshipHubSection } from "@/modules/home/components/RelationshipHub/RelationshipHubSection";

export const metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title:
    "LoveVerse | Proposal Ideas, Date Ideas, Love Letters & Relationship Advice",
  description:
    "Discover romantic proposal ideas, relationship advice, love letters, date ideas, gift inspiration, and heartfelt messages for every stage of love.",
  keywords: [
    "proposal ideas",
    "romantic proposal ideas",
    "relationship advice",
    "love letters",
    "romantic date ideas",
    "date ideas for couples",
    "gift ideas for couples",
    "romantic quotes",
    "love messages",
    "anniversary ideas",
    "love stories",
    "surprise ideas for girlfriend",
    "surprise ideas for boyfriend",
  ],
  alternates: {
    canonical: "https://www.myloveverse.com",
  },
  openGraph: {
    title:
      "LoveVerse | Proposal Ideas, Date Ideas, Love Letters & Relationship Advice",
    description:
      "Explore romantic proposal ideas, relationship advice, love letters, date ideas, and memorable surprise inspiration for couples.",
    url: "https://www.myloveverse.com",
    siteName: "LoveVerse",
    type: "website",
    images: [
      {
        url: "/og/loveverse-og.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse — proposal ideas, love letters, and relationship advice",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "LoveVerse | Proposal Ideas, Date Ideas, Love Letters & Relationship Advice",
    description:
      "Explore romantic proposal ideas, date ideas, love letters, and relationship advice for couples.",
    images: ["/og/loveverse-og.jpg"],
  },
};

export default function HomePage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="relative">
        <LoveSidebar />

        <Hero />
        <FeaturedCelebrationsSection />
        <HomeSurprises />
        <SurpriseMomentsSection />
        
        <RelationshipHubSection />
        <LoveLetterGeneratorSection />
        <SectionDivider compact />
        <LoveStoriesSection />
        <SectionDivider compact />
        <DateIdeasShowcase />
        <SectionDivider compact />
        <GiftIdeasShowcase />
        <SectionDivider compact />
        <TravelShowcase />
        <SectionDivider compact />
        <ProposalIdeasHomeSection />
        <SectionDivider compact />
        <RelationshipToolsSection />
        <SectionDivider compact />
        <QuotesPreviewSection />
        <FinalCTASection />
        <SectionDivider compact />
      </div>
    </div>
  );
}
