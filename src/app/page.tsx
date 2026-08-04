import Navbar from "@/components/layout/Navbar";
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
import Footer from "@/components/landing/Footer";
import LoveStoriesSection from "@/components/landing/LoveStoriesSection";
import SectionDivider from "@/components/common/SectionDivider";
import DateIdeasShowcase from "@/components/landing/DateIdeasShowcase";
import GiftIdeasShowcase from "@/components/landing/GiftIdeasShowcase";
import TravelShowcase from "@/components/landing/TravelShowcase";
import { RelationshipHubSection } from "@/modules/home/components/RelationshipHub/RelationshipHubSection";
import LuxurySurpriseSection from "@/components/home/LuxurySurpriseSection";

export const metadata = {
  alternates: {
    canonical: "https://www.myloveverse.com",
  },
};

export default function HomePage() {
  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* SPACE BELOW FIXED NAVBAR */}
      <div className="h-[3px]" />

      <div className="relative">
        <LoveSidebar />

        <Hero />
     {/* <LuxurySurpriseSection /> */}
      <FeaturedCelebrationsSection />
        <HomeSurprises />
        <SurpriseMomentsSection />
        
        <RelationshipHubSection />
        <LoveLetterGeneratorSection />
        <SectionDivider />
        <LoveStoriesSection />
        <SectionDivider />
        <DateIdeasShowcase />
        <SectionDivider />
        <GiftIdeasShowcase />
        <SectionDivider />
        <TravelShowcase />
        <SectionDivider />
        <ProposalIdeasHomeSection />
        <SectionDivider />
        <RelationshipToolsSection />
        <SectionDivider />
        <QuotesPreviewSection />
        <FinalCTASection />
        <SectionDivider />
      </div>
    </main>
  );
}
