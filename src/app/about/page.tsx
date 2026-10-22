import type { Metadata } from "next";
import Link from "next/link";
import {
  Heart,
  Sparkles,
  ArrowRight,
  Quote,
  BookHeart,
  Gift,
  Star,
  Infinity,
  Gem,
  Crown,
  Globe,
  Users,
  Award
} from "lucide-react"
import { getSEOTitle } from '@/lib/seo-utils';;
import SectionDivider from "@/components/common/SectionDivider";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "About LoveVerse | Our Mission to Help Couples Create Beautiful Memories",
  description:
    "Discover what LoveVerse is, why it exists, who creates our content, and what readers can expect — from proposal ideas and relationship advice to love letters, quotes, and tools for couples.",
  alternates: {
    canonical: "https://www.myloveverse.com/about",
  },
  
    openGraph: {
      title: "About LoveVerse | Our Story, Editorial Standards & Values",
      description: "Discover what LoveVerse is, why it exists, who creates our content, and what readers can expect — from proposal ideas and relationship advice to love letters, quotes, and tools for couples.",
      url: "https://www.myloveverse.com/about",
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: "/og/about-og.jpg",
          width: 1200,
          height: 630,
          alt: "About LoveVerse | Our Story, Editorial Standards & Values",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: "About LoveVerse | Our Story, Editorial Standards & Values",
      description: "Discover what LoveVerse is, why it exists, who creates our content, and what readers can expect — from proposal ideas and relationship advice to love letters, quotes, and tools for couples.",
      images: ["/og/about-og.jpg"],
    },
};

const features = [
  {
    icon: Crown,
    title: "Premium Proposal Ideas",
    description:
      "Curated luxury, beach, rooftop, destination and creative proposal inspiration for every love story.",
  },
  {
    icon: Quote,
    title: "Love Quotes Collection",
    description:
      "Beautifully crafted words and heartfelt messages for every romantic moment and celebration.",
  },
  {
    icon: BookHeart,
    title: "Romantic Stories",
    description:
      "Heartwarming love journeys, proposal stories and unforgettable experiences from around the world.",
  },
  {
    icon: Gift,
    title: "Curated Experiences",
    description:
      "Unique surprises, date ideas, travel destinations and memorable experiences for every couple.",
  },
];

const stats = [
  { value: "43", label: "Message Collections", icon: Users },
  { value: "22", label: "Quote Collections", icon: Star },
  { value: "18", label: "Love Letter Collections", icon: Infinity },
  { value: "20+", label: "Relationship Advice Topics", icon: Gem },
];

const values = [
  {
    icon: Globe,
    title: "Global Inspiration",
    description: "Drawing romantic ideas and traditions from cultures around the world to inspire meaningful connections."
  },
  {
    icon: Award,
    title: "Editorial Quality",
    description: "Our editorial standards prioritize useful examples, clear limitations, source checking for factual claims, and corrections. Readers can report an error with the page URL through Contact."
  },
  {
    icon: Heart,
    title: "Love-Centered Design",
    description: "Everything we create is designed with love at its core, making every moment truly unforgettable."
  },
];

const editorialStandards = [
  {
    icon: BookHeart,
    title: "Who Creates Our Content",
    description:
      "LoveVerse publishes under the LoveVerse Editorial Team byline. The site offers relationship, celebration, gift, and romantic travel content, with AI assistance in parts of the workflow as described in our Editorial Policy. The byline does not imply licensed professional credentials. Relationship articles are informational and do not replace counseling.",
  },
  {
    icon: Users,
    title: "What Readers Can Expect",
    description:
      "Guides and examples that you can adapt to your own relationship. Travel costs and availability can change, and tool results are for entertainment or reflection. Confirm practical details directly before booking or buying.",
  },
  {
    icon: Sparkles,
    title: "Editorial Independence",
    description:
      "Our recommendations are made independently. We do not accept payment in exchange for positive coverage or placement in our guides, and any affiliate or commercial relationships are disclosed transparently.",
  },
  {
    icon: Infinity,
    title: "Tools & Editorial Content",
    description:
      "Our editorial articles and interactive tools are free to access. Quizzes, calculators, and letter generators are for inspiration, reflection, or entertainment, without diagnostic or predictive guarantees. Optional custom surprise pages are a separate service; confirm the scope and price before ordering.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#FAF8F7] overflow-hidden">

      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF8F7] via-white to-[#FAF8F7] py-16 sm:py-24 lg:py-32">
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-pink-200/15 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-rose-200/15 rounded-full blur-[120px]" />

        <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-6xl mx-auto">
            <div className="inline-flex items-center gap-3 rounded-full border border-[#F0E6E9] bg-white/80 backdrop-blur-sm px-5 py-2.5 shadow-sm mx-auto">
              <Heart className="w-4 h-4 text-[#D16D8A]" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#D16D8A]">
                About LoveVerse
              </span>
              <Sparkles className="w-3.5 h-3.5 text-[#E8A0BF]" />
            </div>

            <h1 className="mt-8 text-[28px] min-[400px]:text-[36px] sm:text-[56px] lg:text-[76px] xl:text-[86px] font-black leading-[0.9] tracking-[-0.05em] text-[#09122C] text-center">
              Every Love Story
              <span className="block mt-2 bg-gradient-to-r from-[#D16D8A] via-[#B76E79] to-[#E8A0BF] bg-clip-text text-transparent">
                Deserves To Be Remembered
              </span>
            </h1>

            <p className="mt-6 w-full max-w-6xl mx-auto text-[15px] sm:text-lg lg:text-xl leading-relaxed sm:leading-8 text-[#5F6675] text-center">
              LoveVerse is a premium destination for couples seeking unforgettable romantic experiences. 
              From breathtaking proposal ideas to heartfelt love quotes, inspiring stories, and 
              meticulously curated date concepts — we help you celebrate love in the most beautiful way.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/proposal-ideas"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#09122C] px-8 py-4 text-white font-bold text-sm sm:text-base shadow-lg hover:scale-105 transition-all duration-300"
              >
                Explore LoveVerse
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/love-stories"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#F0E6E9] bg-white/80 backdrop-blur-sm px-8 py-4 text-[#09122C] font-bold text-sm sm:text-base hover:bg-white transition-all duration-300"
              >
                <BookHeart className="w-4 h-4 text-[#D16D8A]" />
                Read Love Stories
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider/>

      {/* ===== STORY & MISSION ===== */}
      <section className="pb-20 lg:pb-28">
        <div className="w-full max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
            
            <div className="group bg-white rounded-[32px] p-8 lg:p-10 border border-[#F0E6E9] shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 text-center lg:text-left">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D16D8A] to-[#B76E79] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500 mx-auto lg:mx-0">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h2 className="mt-6 text-3xl lg:text-4xl font-black text-[#09122C] text-center lg:text-left">
                Why LoveVerse Exists
              </h2>
              <p className="mt-5 text-[#5F6675] leading-8 text-[15px] lg:text-[16px] text-center lg:text-left">
                Modern relationships deserve more than generic messages and ordinary moments. 
                LoveVerse was created to inspire meaningful connections through thoughtfully 
                curated proposal inspiration, romantic experiences, heartfelt surprises, 
                captivating love stories and unforgettable memories that last a lifetime.
              </p>
              <div className="mt-6 flex items-center gap-2 text-[#D16D8A] font-semibold text-sm justify-center lg:justify-start">
                <span>Inspired by real love</span>
                <Heart className="w-3.5 h-3.5" />
              </div>
            </div>

            <div className="group bg-white rounded-[32px] p-8 lg:p-10 border border-[#F0E6E9] shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 text-center lg:text-left">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#B76E79] to-[#D16D8A] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500 mx-auto lg:mx-0">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h2 className="mt-6 text-3xl lg:text-4xl font-black text-[#09122C] text-center lg:text-left">
                Our Mission
              </h2>
              <p className="mt-5 text-[#5F6675] leading-8 text-[15px] lg:text-[16px] text-center lg:text-left">
                Our mission is simple yet profound: help people create beautiful, 
                meaningful memories that last a lifetime. Whether you&apos;re planning
                an elaborate proposal, celebrating an anniversary, sending a heartfelt 
                quote, or seeking romantic inspiration — LoveVerse is here to elevate 
                every moment into something truly extraordinary.
              </p>
              <div className="mt-6 flex items-center gap-2 text-[#B76E79] font-semibold text-sm justify-center lg:justify-start">
                <span>Making love extraordinary</span>
                <Sparkles className="w-3.5 h-3.5" />
              </div>
            </div>

          </div>
        </div>
      </section>
      <SectionDivider/>

      {/* ===== FEATURES SECTION ===== */}
      <section className="pb-20 lg:pb-28">
        <div className="w-full max-w-6xl mx-auto px-5 sm:px-8">
          
          <div className="text-center max-w-6xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF5F8] border border-[#F7D7E1] px-5 py-2 shadow-sm mx-auto">
              <Gem className="w-4 h-4 text-[#D16D8A]" />
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#D16D8A]">
                Premium Offerings
              </span>
            </div>

            <h2 className="mt-6 text-[32px] sm:text-[44px] lg:text-[56px] font-black text-[#09122C] tracking-[-0.04em] leading-[0.95] text-center">
              What You&apos;ll Find
            </h2>
            <p className="mt-4 text-[#5F6675] text-base sm:text-lg text-center">
              Everything you need to create unforgettable romantic moments, all in one place.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="group bg-white rounded-[30px] border border-[#F0E6E9] p-8 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-500 text-center"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D16D8A] to-[#B76E79] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500 mx-auto">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="mt-6 text-xl font-black text-[#09122C] group-hover:text-[#D16D8A] transition-colors">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-[#5F6675] leading-7 text-[14px]">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <SectionDivider/>

      {/* ===== STATS SECTION ===== */}
      <section className="pb-20 lg:pb-28">
        <div className="w-full max-w-6xl mx-auto px-5 sm:px-8">
          <div className="bg-white rounded-[40px] border border-[#F0E6E9] p-8 lg:p-16 shadow-xl relative overflow-hidden">
            
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-pink-100/20 rounded-full blur-[80px]" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-rose-100/20 rounded-full blur-[80px]" />

            <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
              {stats.map((stat, index) => {
                const StatIcon = stat.icon;
                return (
                  <div key={index} className="text-center group">
                    <div className="w-14 h-14 rounded-full bg-[#FAF8F7] border border-[#F0E6E9] flex items-center justify-center mx-auto group-hover:scale-110 group-hover:shadow-lg transition-all duration-300">
                      <StatIcon className="w-6 h-6 text-[#D16D8A]" />
                    </div>
                    <h3 className="mt-4 text-4xl lg:text-5xl font-black bg-gradient-to-r from-[#D16D8A] to-[#B76E79] bg-clip-text text-transparent">
                      {stat.value}
                    </h3>
                    <p className="mt-2 text-[#5F6675] font-medium">
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
<SectionDivider/>
      {/* ===== VALUES SECTION ===== */}
      <section className="pb-20 lg:pb-28">
        <div className="w-full max-w-6xl mx-auto px-5 sm:px-8">
          
          <div className="text-center max-w-6xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF5F8] border border-[#F7D7E1] px-5 py-2 shadow-sm mx-auto">
              <Award className="w-4 h-4 text-[#D16D8A]" />
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#D16D8A]">
                Our Values
              </span>
            </div>
            <h2 className="mt-6 text-[32px] sm:text-[44px] lg:text-[56px] font-black text-[#09122C] tracking-[-0.04em] leading-[0.95] text-center">
              Built With Love
            </h2>
            <p className="mt-4 text-[#5F6675] text-base sm:text-lg text-center">
              Every aspect of LoveVerse is guided by our core values.
            </p>
          </div>

          <div className="mt-14 grid md:grid-cols-3 gap-6 lg:gap-8">
            {values.map((value, index) => {
              const ValIcon = value.icon;
              return (
                <div
                  key={index}
                  className="group bg-white rounded-[28px] border border-[#F0E6E9] p-8 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 text-center"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D16D8A] to-[#B76E79] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500 mx-auto">
                    <ValIcon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="mt-6 text-xl font-black text-[#09122C]">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-[#5F6675] leading-7">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <SectionDivider/>

      {/* ===== EDITORIAL STANDARDS ===== */}
      <section className="pb-20 lg:pb-28">
        <div className="w-full max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-6xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF5F8] border border-[#F7D7E1] px-5 py-2 shadow-sm mx-auto">
              <BookHeart className="w-4 h-4 text-[#D16D8A]" />
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#D16D8A]">
                Editorial Standards
              </span>
            </div>
            <h2 className="mt-6 text-[32px] sm:text-[44px] lg:text-[56px] font-black text-[#09122C] tracking-[-0.04em] leading-[0.95] text-center">
              Who Creates LoveVerse Content
            </h2>
            <p className="mt-4 text-[#5F6675] text-base sm:text-lg text-center">
              We want readers to know exactly what LoveVerse is, who makes it, and how to hold us accountable.
            </p>
          </div>

          <div className="mt-14 grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            {editorialStandards.map((standard, index) => {
              const EdIcon = standard.icon;
              return (
                <div
                  key={index}
                  className="group bg-white rounded-[28px] border border-[#F0E6E9] p-8 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 text-center"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#B76E79] to-[#D16D8A] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500 mx-auto">
                    <EdIcon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="mt-6 text-xl font-black text-[#09122C]">
                    {standard.title}
                  </h3>
                  <p className="mt-3 text-[#5F6675] leading-7">
                    {standard.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/editorial-policy"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#09122C] px-8 py-4 text-white font-bold text-sm sm:text-base shadow-lg hover:scale-105 transition-all duration-300"
            >
              <BookHeart className="w-4 h-4 text-[#E8A0BF]" />
              Read Our Editorial Policy
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/authors/loveverse-editorial-team"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#F0E6E9] bg-white/80 backdrop-blur-sm px-8 py-4 text-[#09122C] font-bold text-sm sm:text-base hover:bg-white transition-all duration-300"
            >
              Meet the Editorial Team
            </Link>
          </div>
        </div>
      </section>
      <SectionDivider/>
      <section className="pb-24">
        <div className="w-full max-w-6xl mx-auto px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-[40px] bg-[#09122C] p-10 sm:p-16 lg:p-20 text-center">
            
            <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-[#D16D8A]/10 blur-[120px]" />
            <div className="absolute left-0 bottom-0 w-[300px] h-[300px] bg-[#B76E79]/10 blur-[100px]" />
            
            <div className="relative max-w-6xl mx-auto">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm px-5 py-2.5 shadow-sm mx-auto">
                <Crown className="w-4 h-4 text-[#E8A0BF]" />
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-white/80">
                  Premium Experience
                </span>
              </div>

              <h2 className="mt-8 text-white text-[34px] sm:text-[52px] lg:text-[68px] font-black leading-[0.95] tracking-[-0.04em] text-center">
                Ready To Create
                <span className="block mt-2 bg-gradient-to-r from-[#D16D8A] via-[#B76E79] to-[#E8A0BF] bg-clip-text text-transparent">
                  Your Perfect Romantic Moment?
                </span>
              </h2>

              <p className="mt-6 text-white/60 text-base sm:text-lg lg:text-xl leading-8 max-w-6xl mx-auto text-center">
                Explore proposal ideas, relationship advice, love stories, quotes,
                and free tools designed to celebrate your unique relationship.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  href="/proposal-ideas"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-[#09122C] font-bold text-sm sm:text-base shadow-lg hover:scale-105 transition-all duration-300"
                >
                  Explore Premium Ideas
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/love-stories"
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm px-8 py-4 text-white font-bold text-sm sm:text-base hover:bg-white/10 hover:border-white/30 transition-all duration-300"
                >
                  <BookHeart className="w-4 h-4" />
                  Browse Love Stories
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}