"use client";

import { useState } from "react";
import { Sparkles, Heart, Crown, Star, Globe, ArrowRight, BadgeCheck, Eye } from "lucide-react";
import Link from "next/link";
import {
  featuredCelebrations,
  celebrationSections,
  trustIndicators,
} from "@/data/featuredMoments";
import type { FeaturedCelebration } from "@/data/featuredMoments";
import FeaturedCelebrationCard from "./FeaturedCelebrationCard";
import FeaturedCelebrationModal from "./FeaturedCelebrationModal";

export default function FeaturedCelebrationsSection() {
  const [selectedCelebration, setSelectedCelebration] = useState<FeaturedCelebration | null>(null);

  // Get celebrations for first section (default: premium-spotlight)
  const [activeSectionId, setActiveSectionId] = useState(celebrationSections[0].id);
  const activeSection = celebrationSections.find((s) => s.id === activeSectionId) || celebrationSections[0];
  const displayCelebrations = featuredCelebrations.filter((c) =>
    activeSection.celebrationIds.includes(c.id)
  );

  return (
    <>
      <section className="relative overflow-hidden py-14 sm:py-20 lg:py-28">
        {/* Luxury Editorial Background - Glass, Rose, Gold tones */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#fcf9f7_0%,#ffffff_30%,#fdfbfa_70%,#fcf9f7_100%)]" />

        {/* Rose Gold Glow Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-rose-200/20 blur-[180px]" />
        <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full bg-amber-200/15 blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[450px] h-[450px] rounded-full bg-pink-200/15 blur-[140px]" />

        {/* Subtle Pattern Overlay */}
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#e879f9_1px,transparent_1px)] [background-size:24px_24px]" />

        {/* Floating Gold Orbs */}
        <div className="absolute top-[10%] right-[8%] w-3 h-3 rounded-full bg-amber-300/40 blur-[4px] animate-pulse" />
        <div className="absolute bottom-[15%] left-[5%] w-4 h-4 rounded-full bg-rose-300/30 blur-[6px] animate-pulse" style={{ animationDuration: '3s' }} />

        <div className="relative w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">

          {/* ===== SECTION HERO ===== */}
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">

            {/* Premium Badge - FEATURED WORLDWIDE */}
            <div className="flex justify-center mb-4 sm:mb-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 sm:px-6 sm:py-2.5 rounded-full bg-gradient-to-r from-amber-50 to-rose-50 backdrop-blur-md border border-amber-200/60 shadow-[0_4px_20px_-4px_rgba(225,29,72,0.1)]">
                <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500" />
                <span className="text-[10px] sm:text-xs font-black tracking-[0.18em] uppercase text-rose-600">
                  Featured Worldwide
                </span>
              </div>
            </div>

            {/* Main Heading - LOVEVERSE FEATURED CELEBRATIONS */}
            <h2 className="font-black tracking-[-0.04em] leading-[0.92]">
              <span className="block text-[#09122C] text-[30px] sm:text-[52px] md:text-[68px] lg:text-[64px]">
                LoveVerse
              </span>
              <span className="block bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 bg-clip-text text-transparent text-[36px] sm:text-[62px] md:text-[82px] lg:text-[76px]">
                Featured Celebrations
              </span>
            </h2>

            {/* Editorial Subtitle */}
            <p className="mt-4 sm:mt-6 max-w-7xl mx-auto text-[14px] sm:text-[17px] lg:text-[20px] leading-relaxed text-[#5B5565] font-medium">
              Celebrate love in the spotlight. Discover premium secrete messages,proposal announcements, anniversary tributes,
              birthday surprises and romantic dedications featured across LoveVerse.
            </p>

            {/* ===== TRUST INDICATORS ===== */}
            <div className="mt-10 sm:mt-14">
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 sm:gap-3 max-w-4xl mx-auto">
                
                {/* 10,000+ Featured Celebrations */}
                <div className="relative p-4 sm:p-5 rounded-2xl bg-white/60 backdrop-blur-sm border border-rose-100/40 shadow-sm hover:shadow-md transition-all duration-300 group">
                  <div className="flex items-center justify-center gap-1.5 mb-1.5">
                    <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400 text-amber-400" />
                    <span className="text-lg sm:text-xl font-black text-[#09122C]">{trustIndicators.totalCelebrations}</span>
                  </div>
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#7A8190] font-semibold text-center leading-tight">
                    Featured<br />Celebrations
                  </p>
                </div>

                {/* 120+ Countries Reached */}
                <div className="relative p-4 sm:p-5 rounded-2xl bg-white/60 backdrop-blur-sm border border-rose-100/40 shadow-sm hover:shadow-md transition-all duration-300 group">
                  <div className="flex items-center justify-center gap-1.5 mb-1.5">
                    <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-500" />
                    <span className="text-lg sm:text-xl font-black text-[#09122C]">120+</span>
                  </div>
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#7A8190] font-semibold text-center leading-tight">
                    Countries<br />Reached
                  </p>
                </div>

                {/* Millions Of Romantic Impressions */}
                <div className="relative p-4 sm:p-5 rounded-2xl bg-white/60 backdrop-blur-sm border border-rose-100/40 shadow-sm hover:shadow-md transition-all duration-300 group">
                  <div className="flex items-center justify-center gap-1.5 mb-1.5">
                    <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-400" />
                    <span className="text-lg sm:text-xl font-black text-[#09122C]">Millions</span>
                  </div>
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#7A8190] font-semibold text-center leading-tight">
                    Romantic<br />Impressions
                  </p>
                </div>

                {/* 24/7 Global Spotlight Placement */}
                <div className="relative p-4 sm:p-5 rounded-2xl bg-white/60 backdrop-blur-sm border border-rose-100/40 shadow-sm hover:shadow-md transition-all duration-300 group">
                  <div className="flex items-center justify-center gap-1.5 mb-1.5">
                    <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-sky-500" />
                    <span className="text-lg sm:text-xl font-black text-[#09122C]">24/7</span>
                  </div>
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#7A8190] font-semibold text-center leading-tight">
                    Global Spotlight<br />Placement
                  </p>
                </div>

                {/* Premium Featured Experience */}
                <div className="relative p-4 sm:p-5 rounded-2xl bg-white/60 backdrop-blur-sm border border-rose-100/40 shadow-sm hover:shadow-md transition-all duration-300 group">
                  <div className="flex items-center justify-center gap-1.5 mb-1.5">
                    <Crown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500" />
                    <span className="text-lg sm:text-xl font-black text-[#09122C]">Premium</span>
                  </div>
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#7A8190] font-semibold text-center leading-tight">
                    Featured<br />Experience
                  </p>
                </div>

              </div>
            </div>
            <br/>

            {/* Section Navigation - Admin Scalable: renders from celebrationSections config */}
            <div className="mt-8 sm:mt-12 flex flex-wrap justify-center gap-2 sm:gap-3">
              {celebrationSections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSectionId(section.id)}
                  className={`px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-[10px] sm:text-xs font-black tracking-[0.12em] uppercase transition-all duration-300 ${
                    section.id === activeSectionId
                      ? "bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-[0_4px_20px_-4px_rgba(225,29,72,0.3)]"
                      : "bg-white/70 text-[#7A8190] border border-rose-100/50 hover:bg-rose-50"
                  }`}
                >
                  {section.badge}
                </button>
              ))}
            </div>
          </div>
          <br/>

          {/* ===== CELEBRATION CARDS GRID ===== */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-8 xl:gap-10 max-w-[1500px] mx-auto">
            {displayCelebrations.map((celebration) => (
              <FeaturedCelebrationCard
                key={celebration.id}
                celebration={celebration}
                onView={setSelectedCelebration}
              />
            ))}
          </div>

          {/* Empty State */}
          {displayCelebrations.length === 0 && (
            <div className="text-center py-16 sm:py-24">
              <Heart className="w-12 h-12 sm:w-16 sm:h-16 text-rose-300 mx-auto mb-4" />
              <p className="text-[#5d6472] text-lg sm:text-xl font-medium">
                No featured celebrations at this moment.
              </p>
              <p className="text-[#7a8190] text-sm sm:text-base mt-2">
                Check back soon for new premium celebrations!
              </p>
            </div>
          )}

          {/* ===== LUXURY DIVIDER ===== */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 my-12 sm:my-16 lg:my-20">
            <div className="w-16 sm:w-24 lg:w-32 h-px bg-gradient-to-r from-transparent via-rose-300 to-rose-400" />
            <div className="w-2 h-2 rounded-full bg-rose-400 shadow-[0_0_12px_rgba(225,29,72,0.3)]" />
            <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-rose-400 fill-rose-400" />
            <div className="w-2 h-2 rounded-full bg-rose-400 shadow-[0_0_12px_rgba(225,29,72,0.3)]" />
            <div className="w-16 sm:w-24 lg:w-32 h-px bg-gradient-to-l from-transparent via-rose-300 to-rose-400" />
          </div>

         

          {/* ===== SECTION FOOTER ===== */}
          <div className="mt-8 sm:mt-10 text-center">
            <p className="text-[#7A8190] text-[11px] sm:text-sm font-medium">
              {trustIndicators.description}
            </p>
          </div>
        </div>
      </section>

      {/* ===== MODAL ===== */}
      <FeaturedCelebrationModal
        celebration={selectedCelebration}
        onClose={() => setSelectedCelebration(null)}
      />
    </>
  );
}