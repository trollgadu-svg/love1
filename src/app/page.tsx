import Navbar from "@/components/layout/Navbar";
import LoveSidebar from "@/components/landing/LoveSidebar";
import Hero from "@/components/landing/Hero";
import TodaysSpecialMoments from "@/components/home/TodaysSpecialMoments";
import HomeSurprises from "@/components/landing/HomeSurprises";
import ProposalIdeasHomeSection from "@/components/landing/ProposalIdeasHomeSection";
import QuotesPreviewSection from "@/components/landing/QuotesPreviewSection";
import GameHero from "@/components/landing/GameHero";
import RelationshipToolsSection from "@/components/landing/RelationshipToolsSection";
import SurpriseMomentsSection from "@/components/landing/SurpriseMomentsSection";
import FinalCTASection from "@/components/landing/FinalCTASection";
import Footer from "@/components/landing/Footer";
import LoveStoriesSection from "@/components/landing/LoveStoriesSection";
import SectionDivider from "@/components/common/SectionDivider";
import DateIdeasShowcase from "@/components/landing/DateIdeasShowcase";
import GiftIdeasShowcase from "@/components/landing/GiftIdeasShowcase";
import TravelShowcase from "@/components/landing/TravelShowcase";
export default function HomePage() {
  return (
    <main className="min-h-screen relative overflow-hidden">

      {/* SPACE BELOW FIXED NAVBAR */}
      <div className="h-[3px]" />

      <div className="relative">

        <LoveSidebar />

        <Hero />
        <SectionDivider />

        <TodaysSpecialMoments />
        <SectionDivider />

        <HomeSurprises />
        <SurpriseMomentsSection />
        <SectionDivider />

         <RelationshipToolsSection />
        <SectionDivider />

       <LoveStoriesSection/>
       <SectionDivider />

       <DateIdeasShowcase/>
       <SectionDivider/>

       <GiftIdeasShowcase/>
       <SectionDivider />

       <TravelShowcase/>
        <SectionDivider/>
       

        <GameHero />
        <SectionDivider />

        <ProposalIdeasHomeSection />
        <SectionDivider />

        <QuotesPreviewSection/>
        <SectionDivider />

        <FinalCTASection />
        <SectionDivider />

      </div>

    </main>
  );
}