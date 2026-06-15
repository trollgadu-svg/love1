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
  Award,
  ChevronRight
} from "lucide-react";
import SectionDivider from "@/components/common/SectionDivider";

export const metadata: Metadata = {
  title: "About LoveVerse | Premium Romantic Experiences & Love Stories",
  description:
    "Discover the story behind LoveVerse - a premium platform dedicated to helping couples create unforgettable romantic moments, proposals, and memories."
};

const features = [
  {
    icon: Crown,
    title: "Premium Proposal Ideas",
    description:
      "Curated luxury, beach, rooftop, destination and creative proposal inspiration for every love story.",
    gradient: "from-pink-500 to-rose-500"
  },
  {
    icon: Quote,
    title: "Love Quotes Collection",
    description:
      "Beautifully crafted words and heartfelt messages for every romantic moment and celebration.",
    gradient: "from-purple-500 to-pink-500"
  },
  {
    icon: BookHeart,
    title: "Romantic Stories",
    description:
      "Heartwarming love journeys, proposal stories and unforgettable experiences from around the world.",
    gradient: "from-rose-500 to-fuchsia-500"
  },
  {
    icon: Gift,
    title: "Curated Experiences",
    description:
      "Unique surprises, date ideas, travel destinations and memorable experiences for every couple.",
    gradient: "from-amber-500 to-pink-500"
  },
];

const stats = [
  { value: "50K+", label: "Monthly Readers", icon: Users },
  { value: "1,000+", label: "Proposal Ideas", icon: Gem },
  { value: "500+", label: "Love Quotes", icon: Star },
  { value: "200+", label: "Romantic Stories", icon: Infinity },
];

const values = [
  {
    icon: Globe,
    title: "Global Inspiration",
    description: "Drawing romantic ideas and traditions from cultures around the world to inspire meaningful connections."
  },
  {
    icon: Award,
    title: "Premium Quality",
    description: "Every piece of content is carefully curated and crafted to the highest standards of quality and thoughtfulness."
  },
  {
    icon: Heart,
    title: "Love-Centered Design",
    description: "Everything we create is designed with love at its core, making every moment truly unforgettable."
  },
];

export default function AboutPage() {
  return (
    <main className="bg-[#faf7fb] overflow-hidden">

      <section className="relative min-h-[70vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-b from-[#fff0f5] via-white to-[#faf7fb]" />
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-pink-200/20 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-rose-200/20 rounded-full blur-[120px]" />

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-24 lg:py-32">
          <div className="text-center max-w-7xl mx-auto">
            <div className="inline-flex items-center gap-3 rounded-full border border-pink-200/60 bg-white/80 backdrop-blur-sm px-6 py-2.5 shadow-sm mx-auto">
              <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.25em] text-pink-600">
                About LoveVerse
              </span>
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            </div>

            <h1 className="mt-8 text-[28px] min-[400px]:text-[36px] sm:text-[56px] lg:text-[76px] xl:text-[86px] font-black leading-[0.9] tracking-[-0.05em] text-[#09122C] text-center">
              Every Love Story
              <span className="block mt-2 bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-500 bg-clip-text text-transparent">
                Deserves To Be Remembered
              </span>
            </h1>

            <p className="mt-6 w-full max-w-7xl mx-auto text-[15px] sm:text-lg lg:text-xl leading-relaxed sm:leading-8 text-[#5d6472] text-center">
              LoveVerse is a premium destination for couples seeking unforgettable romantic experiences. 
              From breathtaking proposal ideas to heartfelt love quotes, inspiring stories, and 
              meticulously curated date concepts — we help you celebrate love in the most beautiful way.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/proposal-ideas/page/1"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-8 py-4 text-white font-bold text-sm sm:text-base shadow-lg shadow-pink-200/50 hover:shadow-xl hover:shadow-pink-300/50 hover:-translate-y-0.5 transition-all duration-300"
              >
                Explore LoveVerse
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/love-stories"
                className="group inline-flex items-center justify-center gap-2 rounded-full border-2 border-pink-200 bg-white/80 backdrop-blur-sm px-8 py-4 text-[#09122C] font-bold text-sm sm:text-base hover:border-pink-300 hover:bg-white transition-all duration-300"
              >
                <BookHeart className="w-4 h-4 text-pink-500" />
                Read Love Stories
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#faf7fb] to-transparent" />
      </section>

      <SectionDivider/>

      {/* ===== STORY & MISSION ===== */}
      <section className="pb-20 lg:pb-28">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
            
            <div className="group bg-white rounded-[32px] p-8 lg:p-10 border border-pink-100 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 text-center lg:text-left">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center shadow-lg shadow-pink-200/50 group-hover:scale-110 transition-transform duration-500 mx-auto lg:mx-0">
                <Heart className="w-8 h-8 text-white fill-white" />
              </div>
              <h2 className="mt-6 text-3xl lg:text-4xl font-black text-[#09122C] text-center lg:text-left">
                Why LoveVerse Exists
              </h2>
              <p className="mt-5 text-[#5d6472] leading-8 text-[15px] lg:text-[16px] text-center lg:text-left">
                Modern relationships deserve more than generic messages and ordinary moments. 
                LoveVerse was created to inspire meaningful connections through thoughtfully 
                curated proposal inspiration, romantic experiences, heartfelt surprises, 
                captivating love stories and unforgettable memories that last a lifetime.
              </p>
              <div className="mt-6 flex items-center gap-2 text-pink-500 font-semibold text-sm justify-center lg:justify-start">
                <span>Inspired by real love</span>
                <Heart className="w-3.5 h-3.5 fill-pink-500" />
              </div>
            </div>

            <div className="group bg-white rounded-[32px] p-8 lg:p-10 border border-pink-100 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 text-center lg:text-left">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-200/50 group-hover:scale-110 transition-transform duration-500 mx-auto lg:mx-0">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h2 className="mt-6 text-3xl lg:text-4xl font-black text-[#09122C] text-center lg:text-left">
                Our Mission
              </h2>
              <p className="mt-5 text-[#5d6472] leading-8 text-[15px] lg:text-[16px] text-center lg:text-left">
                Our mission is simple yet profound: help people create beautiful, 
                meaningful memories that last a lifetime. Whether you're planning 
                an elaborate proposal, celebrating an anniversary, sending a heartfelt 
                quote, or seeking romantic inspiration — LoveVerse is here to elevate 
                every moment into something truly extraordinary.
              </p>
              <div className="mt-6 flex items-center gap-2 text-purple-500 font-semibold text-sm justify-center lg:justify-start">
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
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8">
          
          <div className="text-center max-w-7xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full bg-pink-50 border border-pink-100 px-5 py-2 shadow-sm mx-auto">
              <Gem className="w-4 h-4 text-pink-500" />
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-pink-600">
                Premium Offerings
              </span>
            </div>

            <h2 className="mt-6 text-[32px] sm:text-[44px] lg:text-[56px] font-black text-[#09122C] tracking-[-0.04em] leading-[0.95] text-center">
              What You'll Find
            </h2>
            <p className="mt-4 text-[#5d6472] text-base sm:text-lg max-w-7xl mx-auto text-center">
              Everything you need to create unforgettable romantic moments, all in one place.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="group bg-white rounded-[30px] border border-pink-100 p-8 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-500 text-center"
                >
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500 mx-auto`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="mt-6 text-xl font-black text-[#09122C] group-hover:text-pink-600 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-[#5d6472] leading-7 text-[14px]">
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
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8">
          <div className="bg-white rounded-[40px] border border-pink-100 p-8 lg:p-16 shadow-xl relative overflow-hidden">
            
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-pink-100/30 rounded-full blur-[80px]" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-rose-100/30 rounded-full blur-[80px]" />

            <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
              {stats.map((stat, index) => {
                const StatIcon = stat.icon;
                return (
                  <div key={index} className="text-center group">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-pink-50 to-rose-50 border border-pink-100 flex items-center justify-center mx-auto group-hover:scale-110 group-hover:shadow-lg transition-all duration-300">
                      <StatIcon className="w-6 h-6 text-pink-500" />
                    </div>
                    <h3 className="mt-4 text-4xl lg:text-5xl font-black bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
                      {stat.value}
                    </h3>
                    <p className="mt-2 text-[#5d6472] font-medium">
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
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8">
          
          <div className="text-center max-w-7xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full bg-pink-50 border border-pink-100 px-5 py-2 shadow-sm mx-auto">
              <Award className="w-4 h-4 text-pink-500" />
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-pink-600">
                Our Values
              </span>
            </div>
            <h2 className="mt-6 text-[32px] sm:text-[44px] lg:text-[56px] font-black text-[#09122C] tracking-[-0.04em] leading-[0.95] text-center">
              Built With Love
            </h2>
            <p className="mt-4 text-[#5d6472] text-base sm:text-lg max-w-7xl mx-auto text-center">
              Every aspect of LoveVerse is guided by our core values.
            </p>
          </div>

          <div className="mt-14 grid md:grid-cols-3 gap-6 lg:gap-8">
            {values.map((value, index) => {
              const ValIcon = value.icon;
              return (
                <div
                  key={index}
                  className="group bg-gradient-to-br from-white to-pink-50/50 rounded-[28px] border border-pink-100 p-8 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 text-center"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500 mx-auto">
                    <ValIcon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="mt-6 text-xl font-black text-[#09122C]">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-[#5d6472] leading-7">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
<SectionDivider/>
      {/* ===== CTA SECTION ===== */}
      <section className="pb-24">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-[#0a0a1a] via-[#120A24] to-[#1A0D2E] p-10 sm:p-16 lg:p-20 text-center">
            
            <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-pink-500/10 blur-[120px]" />
            <div className="absolute left-0 bottom-0 w-[300px] h-[300px] bg-purple-500/10 blur-[100px]" />
            
            <div className="absolute top-10 right-10 opacity-20">
              <Heart className="w-12 h-12 text-pink-400" />
            </div>
            <div className="absolute bottom-10 left-10 opacity-20">
              <Heart className="w-8 h-8 text-pink-400" />
            </div>

            <div className="relative max-w-7xl mx-auto">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm px-5 py-2.5 shadow-sm mx-auto">
                <Crown className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-white/80">
                  Premium Experience
                </span>
              </div>

              <h2 className="mt-8 text-white text-[34px] sm:text-[52px] lg:text-[68px] font-black leading-[0.95] tracking-[-0.04em] text-center">
                Ready To Create
                <span className="block mt-2 bg-gradient-to-r from-pink-400 via-rose-400 to-fuchsia-400 bg-clip-text text-transparent">
                  Your Perfect Romantic Moment?
                </span>
              </h2>

              <p className="mt-6 text-white/60 text-base sm:text-lg lg:text-xl leading-8 max-w-7xl mx-auto text-center">
                Explore thousands of premium proposal ideas, romantic stories, love quotes 
                and unforgettable experiences designed to celebrate your unique relationship.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  href="/proposal-ideas/page/1"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-8 py-4 text-white font-bold text-sm sm:text-base shadow-lg shadow-pink-500/25 hover:shadow-xl hover:shadow-pink-500/30 hover:-translate-y-0.5 transition-all duration-300"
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
<SectionDivider/>
    </main>
  );
}