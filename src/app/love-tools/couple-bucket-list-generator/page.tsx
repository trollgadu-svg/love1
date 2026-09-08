import type { Metadata } from "next";
import type { ReactNode } from "react";
import SectionDivider from "@/components/common/SectionDivider";
import ClientBucketListGenerator from "@/components/couple-bucket-list/ClientBucketListGenerator";
import { DynIcon } from "@/components/couple-bucket-list/Icon";
import { HeroButtons, CategoryGrid, FinalCTAButton } from "@/components/couple-bucket-list/BucketListInteractive";
import { BUCKET_LIST, CATEGORIES } from "@/data/couple-bucket-list/constants";
import { jsonLdSchemas } from "@/data/couple-bucket-list/schemas";

/* ================================================================
   METADATA
   ================================================================ */
export const metadata: Metadata = {
  title: "Couple Bucket List Generator – 500+ Romantic Ideas for Couples | LoveVerse",
  description:
    "Generate your personalized couple bucket list with 500+ romantic, adventurous, and fun ideas. Discover date nights, travel goals, relationship challenges, and memory-making experiences tailored to your love story.",
  keywords: [
    "couple bucket list", "relationship bucket list", "romantic bucket list ideas",
    "things to do as a couple", "date night ideas", "couple travel goals",
    "relationship goals list", "bucket list for couples", "romantic experiences for couples",
    "couple adventure ideas", "love bucket list", "relationship challenge ideas",
    "couple memory book ideas", "romantic date ideas", "couple activities",
  ],
  openGraph: {
    title: "Couple Bucket List Generator – 500+ Romantic Ideas for Couples | LoveVerse",
    description: "Generate your personalized couple bucket list with 500+ romantic, adventurous, and fun ideas. Tailored to your love story.",
    url: "https://www.myloveverse.com/love-tools/couple-bucket-list-generator",
    siteName: "LoveVerse",
    images: [{ url: "/og/loveverse-og.jpg", width: 1200, height: 630, alt: "LoveVerse Couple Bucket List Generator" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Couple Bucket List Generator – 500+ Romantic Ideas for Couples | LoveVerse",
    description: "Generate your personalized couple bucket list with 500+ romantic, adventurous, and fun ideas. Tailored to your love story.",
    images: ["/og/loveverse-og.jpg"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://www.myloveverse.com/love-tools/couple-bucket-list-generator" },
  authors: [{ name: "LoveVerse Editorial Team", url: "https://www.myloveverse.com/about" }],
  creator: "LoveVerse",
  publisher: "LoveVerse",
  category: "Relationships",
  classification: "Lifestyle",
  other: {
    "article:published_time": "2024-01-01",
    "article:modified_time": "2025-01-01",
  },
};

/* ================================================================
   SHARED UI COMPONENTS
   ================================================================ */
function FloatingElement({ icon, className }: { icon: ReactNode; className: string }) {
  return <div className={`absolute pointer-events-none select-none animate-float ${className}`} aria-hidden="true">{icon}</div>;
}

function TrustBadge({ icon, text }: { icon: ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.06]" role="listitem">
      <span className="text-amber-400">{icon}</span>
      <span className="text-white/60 text-[11px] sm:text-xs font-medium whitespace-nowrap">{text}</span>
    </div>
  );
}

function RelatedGuide({ icon, title, href }: { icon: string; title: string; href: string }) {
  return (
    <a href={href} className="group rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 hover:bg-white/[0.06] hover:border-fuchsia-500/20 transition-all duration-300">
      <div className="text-fuchsia-300 mb-3 group-hover:scale-110 transition-transform duration-300"><DynIcon name={icon} /></div>
      <h3 className="text-base font-bold text-white group-hover:text-fuchsia-200 transition-colors font-serif">{title}</h3>
    </a>
  );
}

/* ================================================================
   PAGE
   ================================================================ */
export default function CoupleBucketListPage() {
  return (
    <main className="relative overflow-hidden min-h-screen text-white bg-[radial-gradient(circle_at_top,#312e81_0%,#111827_35%,#020617_100%)]">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-fuchsia-500/8 blur-[180px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-pink-500/8 blur-[180px] rounded-full" />
        <div className="absolute top-[40%] left-[40%] w-[500px] h-[500px] bg-amber-500/5 blur-[150px] rounded-full" />
        <FloatingElement icon={<DynIcon name="Star" className="w-4 h-4 text-white/10" />} className="top-[5%] left-[3%]" />
        <FloatingElement icon={<DynIcon name="Sparkles" className="w-5 h-5 text-white/10" />} className="top-[10%] right-[6%]" />
        <FloatingElement icon={<DynIcon name="Heart" className="w-4 h-4 text-white/10" />} className="top-[25%] left-[12%]" />
        <FloatingElement icon={<DynIcon name="Moon" className="w-4 h-4 text-white/10" />} className="top-[35%] right-[3%]" />
        <FloatingElement icon={<DynIcon name="Gem" className="w-5 h-5 text-white/10" />} className="top-[70%] left-[8%]" />
        <FloatingElement icon={<DynIcon name="Infinity" className="w-4 h-4 text-white/10" />} className="top-[80%] right-[4%]" />
      </div>

      {/* JSON-LD Schemas */}
      {jsonLdSchemas.map((schema, i) => (
        <script key={`jsonld-${i}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      {/* ========== BREADCRUMB ========== */}
      <nav className="relative px-4 sm:px-6 lg:px-10 pt-6" aria-label="Breadcrumb">
        <ol className="max-w-6xl mx-auto flex items-center gap-2 text-xs text-white/30">
          <li><a href="/" className="hover:text-white/60 transition-colors">Home</a></li>
          <li aria-hidden="true">/</li>
          <li><a href="/love-tools" className="hover:text-white/60 transition-colors">Love Tools</a></li>
          <li aria-hidden="true">/</li>
          <li className="text-white/50" aria-current="page">Couple Bucket List Generator</li>
        </ol>
      </nav>

      {/* ========== HERO ========== */}
      <section className="relative px-4 sm:px-6 lg:px-10 pt-8 sm:pt-16 lg:pt-24 pb-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-6 sm:mb-8">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl text-fuchsia-300 text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
              <DynIcon name="Sparkles" className="w-3 h-3" />
              Premium Love Tool
            </div>
          </div>

          <div className="mb-6 sm:mb-10">
            <h1 className="text-[34px] sm:text-[64px] lg:text-[80px] xl:text-[100px] font-black tracking-[-0.08em] leading-[0.9] font-serif">
              Couple Bucket
              <span className="block bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent mt-2">
                List Generator
              </span>
            </h1>
            <p className="text-white/50 text-[15px] sm:text-[18px] leading-relaxed max-w-3xl mx-auto font-medium mt-4 sm:mt-6">
              Create 500+ personalized romantic goals, date ideas, couple adventures, travel destinations, and relationship challenges with our free couple bucket list generator. Build your dream relationship bucket list with tailored suggestions for every love language, budget, and season — from intimate date nights to lifetime travel goals and unforgettable shared memories.
            </p>
          </div>

          {/* Statistics */}
          <div className="flex flex-wrap justify-center gap-6 sm:gap-10 mb-8">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-black text-fuchsia-300">{BUCKET_LIST.length}+</div>
              <div className="text-[10px] text-white/30 font-medium uppercase tracking-wider">Bucket List Ideas</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-black text-pink-300">8</div>
              <div className="text-[10px] text-white/30 font-medium uppercase tracking-wider">Categories</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-black text-amber-300">500+</div>
              <div className="text-[10px] text-white/30 font-medium uppercase tracking-wider">Couples Served</div>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8" role="list" aria-label="Trust badges">
            <TrustBadge icon={<DynIcon name="Star" className="w-3 h-3 text-amber-400" />} text="★★★★★" />
            <TrustBadge icon={<DynIcon name="Heart" className="w-3 h-3 text-fuchsia-400" />} text="Free Forever" />
            <TrustBadge icon={<DynIcon name="Zap" className="w-3 h-3 text-amber-400" />} text="Instant Results" />
            <TrustBadge icon={<DynIcon name="Shield" className="w-3 h-3 text-emerald-400" />} text="No Signup Required" />
            <TrustBadge icon={<DynIcon name="Award" className="w-3 h-3 text-fuchsia-400" />} text="Premium Quality" />
          </div>

          {/* CTAs */}
          <HeroButtons />

          {/* Quick Chips */}
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {["Romantic", "Adventure", "Travel", "Date Night", "Seasonal"].map((chip) => (
              <span key={chip} className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.06] text-[11px] text-white/40 font-medium hover:bg-white/[0.08] hover:text-white/60 transition-all">
                {chip}
              </span>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ========== INTRODUCTION ========== */}
      <section id="introduction" className="relative px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 font-serif">What is a Couple Bucket List?</h2>
            <p className="text-white/50 text-base sm:text-lg leading-relaxed">
              A couple bucket list is more than just a checklist — it's a living document of your shared dreams,
              adventures, and romantic moments waiting to happen. It's the roadmap to your love story.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-6 text-center hover:bg-white/[0.06] transition-all">
              <div className="w-14 h-14 rounded-full bg-fuchsia-500/10 flex items-center justify-center mx-auto mb-4"><DynIcon name="Heart" className="w-6 h-6 text-fuchsia-300" /></div>
              <h3 className="text-lg font-bold text-white mb-2 font-serif">Strengthen Your Bond</h3>
              <p className="text-sm text-white/40 leading-relaxed">Shared experiences create stronger connections. Each completed item deepens your relationship.</p>
            </div>
            <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-6 text-center hover:bg-white/[0.06] transition-all">
              <div className="w-14 h-14 rounded-full bg-pink-500/10 flex items-center justify-center mx-auto mb-4"><DynIcon name="Star" className="w-6 h-6 text-pink-300" /></div>
              <h3 className="text-lg font-bold text-white mb-2 font-serif">Create Lasting Memories</h3>
              <p className="text-sm text-white/40 leading-relaxed">From quiet nights in to epic adventures, every moment becomes a cherished memory.</p>
            </div>
            <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-6 text-center hover:bg-white/[0.06] transition-all">
              <div className="w-14 h-14 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto mb-4"><DynIcon name="Target" className="w-6 h-6 text-amber-300" /></div>
              <h3 className="text-lg font-bold text-white mb-2 font-serif">Grow Together</h3>
              <p className="text-sm text-white/40 leading-relaxed">Each challenge and adventure pushes you both to learn, grow, and evolve as a couple.</p>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ========== INTERACTIVE GENERATOR ========== */}
      <section id="bucket-list-generator" className="relative px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-xs font-bold tracking-[0.18em] uppercase mb-4">
              <DynIcon name="Sparkles" className="w-3 h-3" />
              Interactive Generator
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 font-serif">Create Your Personalized List</h2>
            <p className="text-white/50 text-base sm:text-lg max-w-2xl mx-auto">Answer a few questions and we'll curate the perfect bucket list for your relationship.</p>
          </div>
          <ClientBucketListGenerator />
        </div>
      </section>

      <SectionDivider />

      {/* ========== BROWSE CATEGORIES ========== */}
      <section id="browse-categories" className="relative px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 font-serif">Browse All Categories</h2>
            <p className="text-white/50 text-base sm:text-lg max-w-2xl mx-auto">Explore {BUCKET_LIST.length}+ ideas across 8 categories designed for every type of couple.</p>
          </div>
          <CategoryGrid />
        </div>
      </section>

      <SectionDivider />

      {/* ========== FAQ ========== */}
      <section id="faq" className="relative px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 font-serif">Frequently Asked Questions</h2>
            <p className="text-white/50 text-base sm:text-lg">Everything you need to know about creating your couple bucket list.</p>
          </div>
          <div className="space-y-3">
            {[
              { q: "What is a couple bucket list?", a: "A couple bucket list is a curated collection of experiences, adventures, and romantic moments that partners want to share together. It includes date nights, travel destinations, relationship challenges, and memory-making activities designed to strengthen your bond and create lasting memories." },
              { q: "How does the generator work?", a: "Our generator asks about your relationship stage, interests, budget, love language, and preferences. Using your answers, it creates a personalized bucket list with romantic goals, date ideas, travel destinations, adventures, and relationship challenges tailored to your unique love story." },
              { q: "How many items are in the list?", a: `Our database includes over ${BUCKET_LIST.length} carefully curated bucket list items across multiple categories including romantic goals, date ideas, travel destinations, adventures, memory-making, photo opportunities, and relationship challenges.` },
              { q: "Can we track our progress?", a: "Yes! Our built-in progress tracker lets you mark items as completed, see your completion percentage, earn achievement badges, and view your journey on a timeline. You can track everything from weekend activities to lifetime goals." },
              { q: "What are the best bucket list ideas for couples?", a: "The best couple bucket list ideas include romantic getaways, cooking classes together, stargazing nights, hiking adventures, learning a new skill as a pair, creating a memory jar, writing love letters, planning surprise date nights, traveling to new destinations, and completing relationship challenges together." },
              { q: "Are there free ideas included?", a: "Absolutely! Many of our bucket list items are completely free, including stargazing, hiking, having a picnic in the park, watching a sunset, writing love letters, creating a playlist together, cooking a meal at home, and exploring a new neighborhood on foot." },
              { q: "Can we customize our list?", a: "Yes! Our generator personalizes your bucket list based on your preferences. You can filter by category, search for specific ideas, and mark items as completed. Each time you generate, you'll get a unique combination of suggestions." },
              { q: "What are relationship challenges?", a: "Relationship challenges include 30-day gratitude challenges, 100-day communication challenges, 365-day love letter challenges, weekly date night commitments, monthly adventure challenges, and seasonal goal-setting activities that strengthen your bond." },
              { q: "How do we start?", a: "Start by using our interactive generator to create a personalized list based on your preferences. Then pick your first item, plan it together, and start creating memories. Use our progress tracker to stay motivated and celebrate each completed experience." },
              { q: "Can we use this for special occasions?", a: "Absolutely! Our bucket list is perfect for anniversaries, birthdays, Valentine's Day, New Year's resolutions, or just because. You can generate themed lists for any occasion or season." },
              { q: "What seasons are covered?", a: "We have seasonal ideas for summer, winter, spring, autumn, plus special activities for Christmas, Valentine's Day, New Year's Eve, and rainy days. Each season brings unique romantic opportunities." },
              { q: "How do we earn badges?", a: "As you complete items on your bucket list, you automatically earn achievement badges. Complete 10 items for 'First Steps', 25 for 'Adventurers', 50 for 'Explorers', 100 for 'Bucket List Heroes', and 200 for 'Love Legends'." },
              { q: "Is there a memory keeping feature?", a: "Yes! Our photo checklist section helps you capture memories from each bucket list item. You can track which moments to photograph, create a timeline of your adventures, and build a beautiful collection of shared experiences." },
              { q: "What's the LoveVerse Score?", a: "The LoveVerse Score is a compatibility rating we calculate based on your answers. It reflects how well the generated list aligns with your relationship stage, interests, love language, and preferences." },
              { q: "Is this really free?", a: "Yes! The Couple Bucket List Generator is completely free to use. No signup, no credit card, no hidden fees. Just pure inspiration for your love story." },
            ].map((faq, i) => (
              <details key={i} className="group rounded-2xl bg-white/[0.03] border border-white/[0.06] overflow-hidden">
                <summary className="flex items-center justify-between px-5 py-4 cursor-pointer text-white font-medium text-sm sm:text-base hover:bg-white/[0.03] transition-colors">
                  {faq.q}
                  <svg className="w-4 h-4 text-white/30 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </summary>
                <div className="px-5 pb-4">
                  <p className="text-sm text-white/40 leading-relaxed">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ========== RELATED GUIDES - ALL LOVE TOOLS ========== */}
      <section className="relative px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 font-serif">All Love Tools</h2>
            <p className="text-white/50 text-base sm:text-lg">Explore more free relationship tools, quizzes, and calculators.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            <RelatedGuide icon="Flag" title="Red Flag Test" href="/love-tools/red-flag-test" />
            <RelatedGuide icon="CheckCircle" title="Green Flag Test" href="/love-tools/green-flag-test" />
            <RelatedGuide icon="AlertTriangle" title="Toxic Relationship Test" href="/love-tools/toxic-relationship-test" />
            <RelatedGuide icon="AlertTriangle" title="Love Bombing Test" href="/love-tools/love-bombing-test" />
            <RelatedGuide icon="HeartHandshake" title="Relationship Compatibility" href="/love-tools/relationship-compatibility-test" />
            <RelatedGuide icon="Gem" title="Marriage Compatibility" href="/love-tools/marriage-compatibility-test" />
            <RelatedGuide icon="Star" title="Zodiac Compatibility" href="/love-tools/zodiac-compatibility-calculator" />
            <RelatedGuide icon="Sparkles" title="Soulmate Calculator" href="/love-tools/soulmate-calculator" />
            <RelatedGuide icon="Heart" title="Love Language Quiz" href="/love-tools/love-language-quiz" />
            <RelatedGuide icon="Brain" title="Attachment Style Test" href="/attachment-style-test" />
            <RelatedGuide icon="Flame" title="Crush Compatibility" href="/love-tools/crush-compatibility-test" />
            <RelatedGuide icon="Heart" title="Love Percentage" href="/love-tools/love-percentage-calculator" />
            <RelatedGuide icon="Gamepad2" title="Would You Rather" href="/would-you-rather-couples" />
            <RelatedGuide icon="Brain" title="Relationship Readiness" href="/love-tools/relationship-readiness-test" />
            <RelatedGuide icon="Heart" title="First Kiss Calculator" href="/love-tools/first-kiss-calculator" />
            <RelatedGuide icon="Sparkles" title="Flirting Style Quiz" href="/love-tools/flirting-style-quiz" />
            <RelatedGuide icon="MoonStar" title="Soulmate Predictor" href="/love-tools/soulmate-initial-predictor" />
            <RelatedGuide icon="Heart" title="Love Calculator" href="/love-games/love-calculator" />
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ========== EDITORIAL INFO ========== */}
      <section className="relative px-4 sm:px-6 lg:px-10 py-12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs text-white/30">
            <span>Updated: January 2025</span>
            <span className="w-px h-4 bg-white/10" aria-hidden="true" />
            <span>Written by: LoveVerse Editorial Team</span>
            <span className="w-px h-4 bg-white/10" aria-hidden="true" />
            <span>Reviewed by: Relationship Experts</span>
            <span className="w-px h-4 bg-white/10" aria-hidden="true" />
            <span>500+ ideas curated with care</span>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ========== FINAL CTA ========== */}
      <section className="relative px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
        <div className="max-w-3xl mx-auto text-center">
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-xs font-bold tracking-[0.18em] uppercase">
              <DynIcon name="Heart" className="w-3 h-3" />
              Start Your Journey
            </div>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 font-serif">
            Your Love Story Awaits
            <span className="block bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent mt-2">
              Start Your Bucket List
            </span>
          </h2>
          <p className="text-white/50 text-base sm:text-lg mb-8 max-w-xl mx-auto">Every great love story is written one adventure at a time. Start creating yours today.</p>
          <FinalCTAButton />
        </div>
      </section>
    </main>
  );
}