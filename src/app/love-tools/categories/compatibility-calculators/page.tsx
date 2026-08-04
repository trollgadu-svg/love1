import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next"
import { getSEOTitle } from '@/lib/seo-utils';;
import {
  ArrowRight,
  Heart,
  Sparkles,
  Clock,
  TrendingUp,
  BarChart3,
  CheckCircle,
  Brain,
  Moon,
  Shield,
  Gem,
} from "lucide-react";
import { loveTools } from "@/data/loveTools";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Free Compatibility Calculators | Relationship Tests | LoveVerse",
  description: "Use free compatibility calculators including First Kiss Calculator, Zodiac Compatibility Calculator and Soulmate Calculator. Track romantic milestones, discover cosmic connections and love scores.",
  keywords: [
    "compatibility calculator",
    "zodiac compatibility calculator",
    "soulmate calculator",
    "love calculator",
    "first kiss calculator",
    "days since first kiss",
    "relationship milestone calculator",
    "kiss anniversary calculator",
    "zodiac love match",
    "astrology compatibility",
    "sun sign compatibility",
    "zodiac match calculator",
    "soulmate compatibility test",
    "love match calculator",
    "astrological compatibility",
    "couple zodiac compatibility",
    "romantic compatibility calculator",
    "cosmic compatibility test",
    "zodiac love compatibility",
    "soulmate score",
    "astrology love match",
    "star sign compatibility",
    "zodiac couple match",
    "cosmic love calculator",
  ],
  openGraph: {
    title: "Compatibility Calculators - Free Love Calculator, Zodiac & First Kiss Calculator | LoveVerse",
    description: "Use free compatibility calculators including First Kiss Calculator, Zodiac Compatibility Calculator and Soulmate Calculator. Track romantic milestones and discover cosmic connections.",
    url: "https://www.myloveverse.com/love-tools/categories/compatibility-calculators",
    siteName: "LoveVerse",
    type: "website",
    images: [
      {
        url: "https://www.myloveverse.com/og/love-tools.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Compatibility Calculators",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Compatibility Calculators | Relationship Tests | LoveVerse",
    description: "Discover cosmic connections with free compatibility calculators including Zodiac and Soulmate Calculator.",
    images: ["https://www.myloveverse.com/og/love-tools.jpg"],
  },
  alternates: {
    canonical: "https://www.myloveverse.com/love-tools/categories/compatibility-calculators",
  },
};

export default function CompatibilityCalculatorsPage() {
  const catTools = loveTools.filter((t) => t.category === "compatibility-calculators");

  return (
    <main className="bg-[#0a0a0f] text-white overflow-x-hidden">

      {/* ─────── HERO ─────── */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781807073/greg-rakozy-SSxIGsySh8o-unsplash_jgxm0n.jpg"
            alt="Compatibility Calculators"
            fill className="object-cover scale-105"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-black/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(217,119,6,0.08),transparent_60%)]" />

        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-amber-500/5 rounded-full blur-[100px]" aria-hidden="true" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-[120px]" aria-hidden="true" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-white/5 px-4 py-2 backdrop-blur-xl mb-6 md:mb-8">
            <Sparkles className="w-3 h-3 text-amber-400 md:w-4 md:h-4" aria-hidden="true" />
            <span className="text-[10px] uppercase tracking-[0.4em] text-amber-300/80 md:text-xs font-medium">
              LoveVerse Collection 2026
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-[-0.03em] leading-[1.05] mb-4 md:mb-6">
            <span className="bg-gradient-to-r from-white via-white to-amber-200 bg-clip-text text-transparent">
              Compatibility
            </span>
            <br />
            <span className="bg-gradient-to-r from-amber-300 via-orange-300 to-amber-200 bg-clip-text text-transparent">
              Calculators
            </span>
          </h1>

          <p className="max-w-7xl mx-auto text-sm sm:text-base md:text-lg text-white/60 leading-relaxed mb-6 md:mb-10">
            Playful calculators to measure your romantic connection and discover cosmic compatibility. Try our Zodiac Compatibility Calculator and Soulmate Calculator today.
          </p>

          <div className="flex flex-wrap justify-center gap-3 md:gap-5">
            <Link
              href="#collection"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 px-6 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-black transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(217,119,6,0.3)]"
            >
              <Heart className="w-3.5 h-3.5 md:w-4 md:h-4" fill="currentColor" aria-hidden="true" />
              Explore Calculators
              <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link
              href="#why"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-white/70 backdrop-blur-xl transition-all duration-500 hover:bg-white/10 hover:text-white"
            >
              Why It Matters
            </Link>
          </div>

          {/* Feature badges */}
          <div className="mt-10 md:mt-16 flex flex-wrap justify-center gap-x-6 gap-y-3 md:gap-x-12" aria-label="Key features">
            {["Free", "Instant Results", "Mobile Friendly", "Privacy Friendly", "No Signup"].map((badge) => (
              <div key={badge} className="flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 md:w-4 md:h-4 text-emerald-500" strokeWidth={2.5} aria-hidden="true" />
                <span className="text-xs md:text-sm font-semibold text-white/70">{badge}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────── TOOLS SECTION ─────── */}
      <section id="collection" className="max-w-7xl mx-auto px-5 pb-8 md:pb-20">
        <div className="text-center mb-8 md:mb-16">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Curated Tools</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-3 md:mb-4">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">
              Available Calculators
            </span>
          </h2>
          <p className="max-w-xl mx-auto text-xs md:text-sm text-white/40">
            Fun, engaging tools to explore your cosmic connection and discover romantic compatibility in playful ways.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
          {catTools.map((tool, index) => (
            <Link
              key={index}
              href={tool.href}
              className="group relative overflow-hidden rounded-2xl md:rounded-3xl bg-white/[0.03] border border-white/5 transition-all duration-500 hover:border-amber-500/20 hover:bg-white/[0.06] hover:-translate-y-1"
            >
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${tool.gradient}`} />

              <div className="relative p-4 md:p-6">
                <div className={`absolute top-3 md:top-4 right-3 md:right-4 z-10 px-2 py-1 rounded-full bg-gradient-to-r ${tool.gradient} text-white text-[8px] md:text-[10px] font-bold tracking-[0.1em] uppercase shadow`}>
                  {tool.tag}
                </div>

                <div className="mb-3 md:mb-4 mt-8 md:mt-10">
                  <span className="inline-flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-2xl md:text-3xl shadow-sm group-hover:scale-110 transition-transform duration-500">
                    {tool.icon}
                  </span>
                </div>

                <h2 className="text-sm md:text-xl lg:text-2xl font-bold text-white/90 mb-1.5 md:mb-2 group-hover:text-white transition-colors">{tool.title}</h2>

                <p className="text-[10px] md:text-xs text-white/40 font-medium leading-relaxed mb-3 md:mb-4 line-clamp-3">{tool.description}</p>

                <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-3 md:mb-4 pb-3 md:pb-4 border-b border-white/5 text-[9px] md:text-[10px] text-white/30 font-semibold">
                  <div className="flex items-center gap-1"><Clock className="w-2.5 h-2.5" strokeWidth={2} aria-hidden="true" />{tool.playTime}</div>
                  <div className="flex items-center gap-1"><BarChart3 className="w-2.5 h-2.5" strokeWidth={2} aria-hidden="true" />{tool.questions}</div>
                  <div className="flex items-center gap-1"><TrendingUp className="w-2.5 h-2.5" strokeWidth={2} aria-hidden="true" />{tool.popularity}</div>
                </div>

                <div className="space-y-1.5 mb-3 md:mb-4">
                  {tool.features.slice(0, 3).map((f, i) => (
                    <div key={i} className="flex items-start gap-1.5">
                      <CheckCircle className="w-3 h-3 md:w-3.5 md:h-3.5 text-emerald-500 mt-0.5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                      <span className="text-[9px] md:text-[11px] text-white/40 font-medium">{f}</span>
                    </div>
                  ))}
                </div>

                <div className="inline-flex items-center gap-1 text-amber-400 font-bold text-[10px] md:text-xs uppercase tracking-[0.15em] group-hover:gap-2 transition-all duration-300">
                  Calculate Now <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" strokeWidth={2.5} aria-hidden="true" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ─────── WHY CALCULATORS MATTER ─────── */}
      <section id="why" className="max-w-7xl mx-auto px-5 py-8 md:py-16">
        <div className="text-center mb-6 md:mb-10">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Deep Dive</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Cosmic Fun for Couples</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-4 md:gap-6">
          <div className="relative overflow-hidden rounded-2xl md:rounded-3xl bg-gradient-to-br from-amber-900/40 via-orange-900/30 to-amber-900/40 border border-amber-500/10 p-5 md:p-10 lg:p-14">
            <div className="absolute top-0 right-0 w-40 h-40 md:w-60 md:h-60 bg-amber-500/5 blur-[80px] rounded-full" aria-hidden="true" />
            <div className="absolute bottom-0 left-0 w-32 h-32 md:w-40 md:h-40 bg-orange-500/5 blur-[60px] rounded-full" aria-hidden="true" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/60 text-[10px] md:text-xs font-bold uppercase tracking-[0.12em] mb-4 md:mb-6">
                <Moon className="w-3 h-3 md:w-3.5 md:h-3.5" aria-hidden="true" />Why Calculators Matter
              </div>
              <h3 className="text-lg md:text-3xl lg:text-4xl font-black tracking-tight text-white mb-4 md:mb-6">Our calculators bring cosmic magic to your relationship</h3>
              <div className="space-y-3 md:space-y-4 text-xs md:text-sm leading-relaxed text-white/50">
                <p>Our compatibility calculators bring a touch of cosmic magic to your relationship. Whether you're exploring zodiac compatibility or calculating your soulmate connection, these tools are designed for fun, conversation, and connection.</p>
                <p>Perfect for date nights, anniversaries, or whenever you want to celebrate your unique bond with a sprinkle of stardust.</p>
              </div>
              {/* Feature badges */}
              <div className="mt-6 md:mt-8 flex flex-wrap gap-3 md:gap-4" aria-label="Key features">
                {["Free", "Instant Results", "Mobile Friendly", "Privacy Friendly", "No Signup"].map((badge) => (
                  <div key={badge} className="flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-white/5 border border-white/5">
                    <CheckCircle className="w-3.5 h-3.5 md:w-4 md:h-4 text-emerald-500" strokeWidth={2.5} aria-hidden="true" />
                    <span className="text-[10px] md:text-xs font-semibold text-white/70">{badge}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3 md:space-y-4">
            <div className="rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] p-4 md:p-6">
              <h4 className="text-sm md:text-lg font-bold text-white mb-2 md:mb-3 flex items-center gap-2">
                <Brain className="w-4 h-4 md:w-5 md:h-5 text-amber-400" aria-hidden="true" /> What You'll Explore
              </h4>
              <ul className="space-y-2 md:space-y-3">
                {[
                  { title: "Zodiac Compatibility", desc: "Sun signs, elements, and cosmic harmony analysis" },
                  { title: "Soulmate Connection", desc: "Romantic indicators and deep bond measurement" },
                  { title: "Cosmic Alignment", desc: "Planetary influences on your relationship" },
                  { title: "Shareable Results", desc: "Beautiful results to share with your partner" },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 md:gap-3">
                    <div className="w-4 h-4 md:w-5 md:h-5 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle className="w-2.5 h-2.5 md:w-3 md:h-3 text-amber-400" strokeWidth={3} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs md:text-sm font-bold text-white/80">{item.title}</p>
                      <p className="text-[10px] md:text-xs text-white/40">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {catTools.map((tool, i) => (
              <Link
                key={i}
                href={tool.href}
                className="block rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-3 md:p-4 transition-all duration-500 hover:border-amber-500/20 hover:bg-white/[0.04] hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3 md:gap-4">
                  <span className="text-xl md:text-2xl">{tool.icon}</span>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs md:text-sm font-bold text-white/80 truncate">{tool.title}</h4>
                    <p className="text-[10px] md:text-[11px] text-white/40 line-clamp-1">{tool.tag} · {tool.questions} · {tool.playTime}</p>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 text-amber-400 shrink-0 group-hover:translate-x-1 transition-transform" strokeWidth={2.5} aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─────── SEO CONTENT ─────── */}
      <section className="max-w-7xl mx-auto px-5 py-8 md:py-16">
        <div className="rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] p-5 md:p-10 lg:p-16">
          <h2 className="text-xl md:text-4xl lg:text-5xl font-black tracking-tight mb-4 md:mb-8">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">The Complete Guide to Compatibility Calculators for Couples</span>
          </h2>
          <div className="space-y-4 md:space-y-6 text-xs md:text-sm leading-relaxed text-white/50">
            <p className="text-sm md:text-base font-semibold text-white/80">What is a Compatibility Calculator?</p>
            <p>A <strong className="text-white/80">compatibility calculator</strong> is a fun, interactive tool that helps couples explore their connection through cosmic and romantic lenses. Our <strong className="text-white/80">Zodiac Compatibility Calculator</strong> analyzes astrological alignment between sun signs, while the <strong className="text-white/80">Soulmate Calculator</strong> measures emotional connection and romantic indicators. These playful tools spark meaningful conversations and help couples celebrate their unique bond in a lighthearted way.</p>
            <p>Elements play a key role in zodiac compatibility. <strong className="text-white/80">Fire signs</strong> (Aries, Leo, Sagittarius) bring passion and adventure. <strong className="text-white/80">Earth signs</strong> (Taurus, Virgo, Capricorn) offer stability and loyalty. <strong className="text-white/80">Air signs</strong> (Gemini, Libra, Aquarius) connect through intellect and communication. <strong className="text-white/80">Water signs</strong> (Cancer, Scorpio, Pisces) create deep emotional bonds. Understanding these dynamics adds a fun layer to any relationship.</p>
          </div>
        </div>
      </section>

      {/* ─────── CTA ─────── */}
      <section className="max-w-7xl mx-auto px-5 py-8 md:py-16">
        <div className="relative overflow-hidden rounded-3xl md:rounded-[48px] bg-gradient-to-br from-amber-900/40 via-orange-900/30 to-amber-900/40 border border-amber-500/10 p-8 md:p-16 lg:p-20 text-center">
          <div className="absolute -top-20 -right-20 w-60 h-60 md:w-80 md:h-80 bg-amber-500/5 blur-[120px] rounded-full" aria-hidden="true" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 md:w-80 md:h-80 bg-orange-500/5 blur-[120px] rounded-full" aria-hidden="true" />
          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="mb-4 md:mb-8 flex justify-center">
              <div className="w-14 h-14 md:w-20 md:h-20 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                <Moon className="w-6 h-6 md:w-10 md:h-10 text-amber-400" strokeWidth={1.5} aria-hidden="true" />
              </div>
            </div>
            <h2 className="text-2xl md:text-5xl lg:text-6xl font-black tracking-tight text-white mb-3 md:mb-6">
              Discover Your Cosmic Connection
            </h2>
            <p className="text-white/50 text-xs md:text-sm leading-relaxed font-medium mb-6 md:mb-10 max-w-7xl mx-auto px-2 md:px-0">
              Calculate your zodiac compatibility or soulmate score today. Fun, free, and designed for couples who love a little cosmic magic.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 md:gap-5">
              <Link
                href="/love-tools/zodiac-compatibility-calculator"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 px-6 py-3 md:px-10 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-black transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(217,119,6,0.3)]"
              >
                Check Zodiac Match <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" strokeWidth={2.5} aria-hidden="true" />
              </Link>
              <Link
                href="/love-tools"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 md:px-10 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-white/70 backdrop-blur-xl transition-all duration-500 hover:bg-white/10 hover:text-white hover:scale-105"
              >
                Explore All Tools <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─────── INTERNAL LINKS ─────── */}
      <section className="border-t border-white/5 max-w-7xl mx-auto px-5 py-8 md:py-16">
        <div className="text-center mb-6 md:mb-10">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Explore More LoveVerse</span>
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4">
          {[
            { href: "/love-tools", title: "All Love Tools", desc: "Browse all relationship tests", icon: Heart },
            { href: "/love-games/couple-quiz", title: "Couple Quiz", desc: "Test how well you know your partner", icon: Heart },
            { href: "/love-games/love-calculator", title: "Love Calculator", desc: "Calculate your love percentage", icon: Sparkles },
            { href: "/love-tools/categories/compatibility-tests", title: "Compatibility Tests", desc: "Deep-dive compatibility assessments", icon: Sparkles },
            { href: "/love-tools/categories/relationship-health", title: "Relationship Health", desc: "Assess your relationship strength", icon: Shield },
            { href: "/love-tools/categories/quizzes", title: "Love Quizzes", desc: "Fun quizzes to learn about each other", icon: Gem },
          ].map((link, i) => {
            const IconComponent = link.icon;
            return (
              <Link
                key={i}
                href={link.href}
                className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-3 md:p-5 transition-all duration-500 hover:border-amber-500/20 hover:bg-white/[0.04] hover:-translate-y-0.5"
              >
                <div className="mb-2 md:mb-3"><IconComponent className="w-5 h-5 md:w-8 md:h-8 text-amber-400/60 group-hover:text-amber-400 transition-colors" strokeWidth={1.5} aria-hidden="true" /></div>
                <h3 className="text-xs md:text-base font-bold text-white/80 group-hover:text-white transition-colors mb-1">{link.title}</h3>
                <p className="text-[10px] md:text-xs text-white/40 font-medium leading-snug">{link.desc}</p>
                <div className="mt-2 md:mt-3 inline-flex items-center gap-1 text-amber-400 font-bold text-[10px] md:text-xs uppercase tracking-[0.15em] group-hover:gap-1.5 transition-all duration-300">
                  Explore <ArrowRight className="w-2.5 h-2.5" strokeWidth={2.5} aria-hidden="true" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

    </main>
  );
}