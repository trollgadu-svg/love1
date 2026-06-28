"use client";

import Link from "next/link";
import {
  Heart,
  Camera,
  Gift,
  Sparkles,
  ArrowRight,
  Check,
  Mail,
  Video,
  Music,
  Palette,
  Smartphone,
  Share2,
  BookHeart,
  Star,
  Globe,
  Instagram,
} from "lucide-react";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({ subsets: ["latin"] });

export default function LoveVerseIntroPage() {
  const features = [
    "Romantic Storytelling",
    "Photo Galleries",
    "Videos & Messages",
    "Music Integration",
    "Love Letters",
    "Custom Themes",
    "Mobile Friendly",
    "Shareable Link",
  ];

  const pricingRows = [
    { name: "Image Showcase", desc: "Up to 3 Images", price: "₹99" },
    { name: "Video Showcase", desc: "1 Video + 2 Images", price: "₹149" },
    { name: "Premium Feature", desc: "Everything included", price: "₹249" },
  ];

  const timelineSteps = [
    "Contact",
    "Share",
    "Design",
    "Receive",
    "Surprise",
  ];

  return (
    <main className="bg-[#FAF8F7] overflow-hidden">

      {/* ========== 1. EDITORIAL HERO ========== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF8F7] via-white to-[#FAF8F7] py-16 sm:py-28 lg:py-36">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 h-[300px] sm:h-[400px] w-[300px] sm:w-[400px] -translate-x-1/2 rounded-full bg-pink-200/15 blur-[100px] sm:blur-[140px]" />
          <div className="absolute bottom-0 right-0 h-[200px] sm:h-[300px] w-[200px] sm:w-[300px] rounded-full bg-rose-200/15 blur-[80px] sm:blur-[120px]" />
        </div>

        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full bg-white/80 backdrop-blur-xl border border-[#F0E6E9] text-[#D16D8A] text-[10px] sm:text-xs font-black uppercase tracking-[0.2em]">
            <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
            LoveVerse Experiences
          </div>

          <h1 className={`${playfair.className} mt-8 sm:mt-10 text-[clamp(2.2rem,8vw,6rem)] leading-[0.92] tracking-[-0.04em] text-[#09122C]`}>
            Craft Extraordinary
            <span className="block bg-gradient-to-r from-[#D16D8A] via-[#B76E79] to-[#E8A0BF] bg-clip-text text-transparent">
              Love Experiences
            </span>
          </h1>

          <p className="max-w-[1400px] mx-auto mt-6 sm:mt-8 px-2 text-[14px] sm:text-[18px] lg:text-[20px] leading-[1.8] sm:leading-[1.9] text-[#5F6675]">
            A premium platform for proposals, romantic surprises and timeless memories beautifully crafted for the people who matter most.
          </p>

          <div className="mt-8 sm:mt-10 flex flex-col items-center justify-center gap-3 sm:gap-5">
            <Link
              href="/contact"
              className="inline-flex w-full max-w-[320px] sm:w-auto h-[52px] sm:h-[60px] items-center justify-center rounded-full bg-[#09122C] px-8 sm:px-10 text-sm sm:text-base font-semibold text-white shadow-lg transition hover:bg-slate-900"
            >
              Create Experience
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
            <Link
              href="#how-it-works"
              className="inline-flex w-full max-w-[320px] sm:w-auto h-[52px] sm:h-[60px] items-center justify-center rounded-full border border-[#F0E6E9] bg-white px-8 sm:px-10 text-sm sm:text-base font-semibold text-[#09122C] transition hover:bg-[#FAF8F7]"
            >
              Learn More
            </Link>
          </div>

          {/* Stats Row */}
          <div className="mt-12 sm:mt-20 grid grid-cols-3 gap-4 sm:gap-8 max-w-[400px] sm:max-w-[600px] mx-auto">
            <div>
              <p className="text-2xl sm:text-[36px] font-black text-[#09122C]">1000+</p>
              <p className="text-[#5F6675] text-[11px] sm:text-base leading-tight sm:leading-normal mt-1">Stories Published</p>
            </div>
            <div>
              <p className="text-2xl sm:text-[36px] font-black text-[#09122C]">50+</p>
              <p className="text-[#5F6675] text-[11px] sm:text-base leading-tight sm:leading-normal mt-1">Surprise Pages</p>
            </div>
            <div>
              <p className="text-2xl sm:text-[36px] font-black text-[#09122C]">Global</p>
              <p className="text-[#5F6675] text-[11px] sm:text-base leading-tight sm:leading-normal mt-1">Worldwide Visitors</p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== 2. SHARE YOUR LOVE STORY (Magazine Layout) ========== */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-32">
        <div className="grid lg:grid-cols-[1fr_420px] gap-10 lg:gap-24 items-start">
          {/* Left — Editorial */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FFF5F8] border border-[#F7D7E1] text-[#D16D8A] text-[9px] sm:text-xs uppercase tracking-[0.3em] mb-6 sm:mb-8">
              <BookHeart className="w-3 h-3" />
              Share Your Story
            </div>

            <h2 className={`${playfair.className} text-[clamp(1.8rem,6vw,4.5rem)] leading-[0.92] tracking-[-0.04em] text-[#09122C]`}>
              Every Love Story
              <span className="block text-[#D16D8A]">
                Deserves To Be Seen
              </span>
            </h2>

            <p className="max-w-[640px] mt-6 sm:mt-8 text-[14px] sm:text-[18px] lg:text-[20px] leading-[1.8] sm:leading-[1.9] text-[#5F6675]">
              Whether it began in childhood, survived distance, or started with a magical proposal — your journey deserves a premium stage. We transform your words into a timeless digital memory.
            </p>

            <div className="mt-8 sm:mt-12">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-[#09122C] font-semibold text-sm sm:text-base border-b-2 border-[#D16D8A] pb-1 hover:gap-3 transition-all"
              >
                Submit Your Love Story
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right — Guidelines */}
          <div className="bg-[#FAF8F7] rounded-[24px] sm:rounded-[32px] p-6 sm:p-10">
            <h3 className="font-bold text-base sm:text-lg text-[#09122C] mb-5 sm:mb-6">
              Submission Guidelines
            </h3>

            <ul className="space-y-4 sm:space-y-5 text-[#5F6675] text-sm sm:text-base">
              <li className="flex items-start gap-3">
                <div className="mt-0.5 w-5 h-5 rounded-full bg-[#09122C] flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-white" />
                </div>
                <span>Minimum 300 words</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-0.5 w-5 h-5 rounded-full bg-[#09122C] flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-white" />
                </div>
                <span>Original content only</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-0.5 w-5 h-5 rounded-full bg-[#09122C] flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-white" />
                </div>
                <span>Real-life stories preferred</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-0.5 w-5 h-5 rounded-full bg-[#09122C] flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-white" />
                </div>
                <span>Anonymous publishing available</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-0.5 w-5 h-5 rounded-full bg-[#09122C] flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-white" />
                </div>
                <span>Free submission — always</span>
              </li>
            </ul>

            <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-[#F0E6E9]">
              <p className="text-[#D16D8A] font-semibold text-xs sm:text-sm">
                ❤️ Your privacy matters
              </p>
              <p className="text-[#5F6675] text-xs sm:text-sm mt-1">
                Your identity remains secure and anonymous if requested.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== 3. FEATURED MOMENTS — PRICING (Minimal Rows) ========== */}
      <section className="bg-[#09122C] py-16 sm:py-32">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/80 text-[9px] sm:text-xs uppercase tracking-[0.3em] mb-6 sm:mb-8">
              <Star className="w-3 h-3" />
              Featured Moments
            </div>

            <h2 className={`${playfair.className} text-[clamp(1.8rem,6vw,3.5rem)] leading-[0.92] tracking-[-0.04em] text-white`}>
              Showcase Your
              <span className="block text-[#D16D8A]">
                Special Moments
              </span>
            </h2>

            <p className="max-w-[640px] mx-auto mt-4 sm:mt-6 text-white/60 text-[14px] sm:text-[18px] leading-[1.8] sm:leading-[1.9] px-2">
              Turn proposals, anniversaries, birthdays, and romantic surprises into unforgettable digital memories.
            </p>
          </div>

          {/* Pricing Rows */}
          <div className="space-y-0 px-2 sm:px-0">
            {pricingRows.map((row, index) => (
              <div
                key={row.name}
                className={`flex items-center justify-between py-6 sm:py-8 ${index < pricingRows.length - 1 ? "border-b border-white/10" : ""}`}
              >
                <div className="pr-4">
                  <p className="text-white font-bold text-base sm:text-xl">{row.name}</p>
                  <p className="text-white/50 text-xs sm:text-base mt-1">{row.desc}</p>
                </div>
                <p className="text-white font-black text-xl sm:text-3xl flex-shrink-0">{row.price}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8 sm:mt-12">
            <p className="text-[#D16D8A] font-semibold text-xs sm:text-base">
              Only 3 Featured Submissions Accepted Per Day
            </p>
          </div>
        </div>
      </section>

      {/* ========== 4. PERSONALIZED SURPRISE EXPERIENCE (Two-Column Checkmarks) ========== */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-32">
        <div className="max-w-[900px] mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FFF5F8] border border-[#F7D7E1] text-[#D16D8A] text-[9px] sm:text-xs uppercase tracking-[0.3em] mb-6 sm:mb-8">
              <Gift className="w-3 h-3" />
              Personalized Surprise
            </div>

            <h2 className={`${playfair.className} text-[clamp(1.8rem,6vw,3.5rem)] leading-[0.92] tracking-[-0.04em] text-[#09122C]`}>
              A Beautiful Page
              <span className="block text-[#D16D8A]">
                Designed For Your Loved One
              </span>
            </h2>

            <p className="max-w-[1400px] mx-auto mt-4 sm:mt-6 text-[#5F6675] text-[14px] sm:text-[18px] leading-[1.8] sm:leading-[1.9] px-2">
              Filled with memories, photos, videos, messages, and romantic storytelling — all crafted exclusively for your special someone.
            </p>
          </div>

          {/* Two-Column Checkmark List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 sm:gap-x-16 gap-y-2 sm:gap-y-4 px-2 sm:px-0">
            {features.map((feature) => (
              <div key={feature} className="flex items-center gap-3 py-2 sm:py-3">
                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#09122C] flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white" />
                </div>
                <span className="text-[#09122C] font-medium text-sm sm:text-lg">{feature}</span>
              </div>
            ))}
          </div>

          {/* Pricing Centerpiece */}
          <div className="text-center mt-16 sm:mt-20">
            <p className="text-[#5F6675] text-[10px] sm:text-sm uppercase tracking-[0.2em] font-medium mb-3 sm:mb-4">Starting at</p>
            <p className="text-5xl sm:text-7xl lg:text-8xl font-black text-[#09122C] leading-none">₹349</p>
            <p className="text-[#D16D8A] font-semibold text-sm sm:text-lg mt-3 sm:mt-4">Premium Personalized Experience</p>
            <p className="text-[#5F6675] text-xs sm:text-sm mt-1">$5 International</p>

            <div className="mt-8 sm:mt-10">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-[#09122C] px-8 sm:px-10 py-3 sm:py-4 text-sm sm:text-base font-semibold text-white shadow-lg transition hover:bg-slate-900"
              >
                Start Creating Your Surprise Page
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========== 5. HOW IT WORKS — LUXURY TIMELINE ========== */}
      <section id="how-it-works" className="bg-[#FAF8F7] py-16 sm:py-32">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FFF5F8] border border-[#F7D7E1] text-[#D16D8A] text-[9px] sm:text-xs uppercase tracking-[0.3em] mb-6 sm:mb-8">
              <Globe className="w-3 h-3" />
              How It Works
            </div>

            <h2 className={`${playfair.className} text-[clamp(1.8rem,6vw,3.5rem)] leading-[0.92] tracking-[-0.04em] text-[#09122C]`}>
              Three Simple Steps
              <span className="block text-[#D16D8A]">
                To A Beautiful Surprise
              </span>
            </h2>
          </div>

          {/* Desktop Timeline (horizontal) — hidden on mobile */}
          <div className="hidden sm:block">
            <div className="flex items-start justify-between max-w-[1000px] mx-auto">
              {timelineSteps.slice(0, 3).map((step, index) => (
                <div key={step} className="flex-1 text-center relative">
                  <div className="w-16 h-16 rounded-full bg-[#09122C] text-white flex items-center justify-center font-black text-xl mx-auto">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  {index < 2 && (
                    <div className="absolute top-8 left-[60%] right-[-40%] h-[2px] bg-[#D16D8A]/30 hidden lg:block" />
                  )}
                  <p className="mt-4 font-bold text-lg text-[#09122C]">{step}</p>
                  <p className="text-[#5F6675] text-sm mt-1 max-w-[160px] mx-auto">
                    {index === 0 && "Reach out through Gmail or Instagram"}
                    {index === 1 && "Send your photos, videos, and messages"}
                    {index === 2 && "Our team crafts your luxury surprise page"}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex items-start justify-between max-w-[1000px] mx-auto mt-16">
              {timelineSteps.slice(3).map((step, index) => {
                const actualIndex = index + 3;
                return (
                  <div key={step} className="flex-1 text-center relative">
                    <div className="w-16 h-16 rounded-full bg-[#D16D8A] text-white flex items-center justify-center font-black text-xl mx-auto">
                      {String(actualIndex + 1).padStart(2, "0")}
                    </div>
                    {index === 0 && (
                      <div className="absolute top-8 left-[60%] right-[-40%] h-[2px] bg-[#D16D8A]/30 hidden lg:block" />
                    )}
                    <p className="mt-4 font-bold text-lg text-[#09122C]">{step}</p>
                    <p className="text-[#5F6675] text-sm mt-1 max-w-[160px] mx-auto">
                      {index === 0 && "Receive your beautiful published page"}
                      {index === 1 && "Share it with your loved one forever"}
                    </p>
                  </div>
                );
              })}
              {/* Fill remaining space on last row */}
              <div className="flex-1" />
              <div className="flex-1" />
              <div className="flex-1" />
            </div>
          </div>

          {/* Mobile Timeline (vertical) */}
          <div className="sm:hidden max-w-[400px] mx-auto px-2">
            {timelineSteps.map((step, index) => (
              <div key={step} className="flex items-start gap-4 pb-8 relative last:pb-0">
                {/* Connector Line */}
                {index < timelineSteps.length - 1 && (
                  <div className="absolute left-[22px] top-12 bottom-0 w-[2px] bg-[#D16D8A]/20" />
                )}
                {/* Number */}
                <div className="w-11 h-11 rounded-full bg-[#09122C] text-white flex items-center justify-center font-black text-sm flex-shrink-0">
                  {String(index + 1).padStart(2, "0")}
                </div>
                {/* Content */}
                <div className="pt-1">
                  <p className="font-bold text-base text-[#09122C]">{step}</p>
                  <p className="text-[#5F6675] text-xs mt-1 leading-relaxed">
                    {index === 0 && "Reach out through Gmail or Instagram"}
                    {index === 1 && "Send your photos, videos, and messages"}
                    {index === 2 && "Our team crafts your luxury surprise page"}
                    {index === 3 && "Receive your beautiful published page"}
                    {index === 4 && "Share it with your loved one forever"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== 6. LUXURY CTA ========== */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-32">
        <div className="max-w-7xl mx-auto rounded-[32px] sm:rounded-[48px] bg-[#09122C] text-white p-8 sm:p-16 lg:p-24 text-center">
          <h2 className={`${playfair.className} text-[clamp(1.8rem,6vw,4rem)] leading-[0.92] tracking-[-0.04em]`}>
            Let's Create Something
            <span className="block text-[#D16D8A]">
              Unforgettable
            </span>
          </h2>

          <p className="max-w-[1400px] mx-auto mt-5 sm:mt-8 text-white/60 text-[14px] sm:text-[18px] leading-[1.8] sm:leading-[1.9] px-2">
            Every unforgettable story begins with a single message.
          </p>

          <div className="mt-8 sm:mt-12">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full bg-white px-8 sm:px-10 py-3 sm:py-4 text-sm sm:text-base font-semibold text-[#09122C] shadow-lg transition hover:scale-105"
            >
              <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
              Contact LoveVerse
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </Link>
          </div>

          <a
            href="https://www.instagram.com/myloveverseofficial/"
            target="_blank"
            rel="noreferrer"
            className="mt-6 sm:mt-8 inline-flex items-center gap-2 text-white/40 text-xs sm:text-sm hover:text-white/60 transition-colors"
          >
            <Instagram className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            Instagram: <span className="text-white/60">@myloveverseofficial</span>
          </a>
        </div>
      </section>

    </main>
  );
}