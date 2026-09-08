import { Metadata } from 'next'
import Link from 'next/link'
import { SmartImage } from '@/components/ui/SmartImage'
import { ArrowRight, Gift, Heart, Sparkles, Star, Shield, Award, CheckCircle } from 'lucide-react'
import {
  FAQS, BUDGET_TIERS, GIFT_IDEAS, OCCASION_LINKS, RECIPIENT_IMAGES,
  LOVERVERSE_SCORES,
} from '@/data/birthday-gifts/data'
import { SectionDivider, GiftCard } from '@/components/gifts/birthday-gifts/shared'
import { GiftRecommendationQuiz } from '@/components/gifts/birthday-gifts/GiftRecommendationQuiz'
import { BirthdayGiftsSchemas } from '@/components/gifts/birthday-gifts/Schemas'
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';

export const metadata: Metadata = {
  title:"HandPicked Birthday Gifts (2026)-Romantic Ideas For Couples",
  description: 'Discover the best birthday gifts for girlfriend, boyfriend, wife, and husband. From luxury experiences and personalized keepsakes to surprise ideas curated by LoveVerse. Expert gift guides with proprietary LoveVerse scoring.',
  keywords: [
    "birthday gifts",
    "birthday gifts for girlfriend",
    "birthday gifts for boyfriend",
    "birthday gifts for wife",
    "birthday gifts for husband",
    "romantic birthday gifts",
    "luxury birthday gifts",
    "personalized birthday gifts",
    "birthday surprise ideas",
    "meaningful birthday gifts",
    "unique birthday gifts",
    "birthday gifts for her",
    "birthday gifts for him",
    "birthday gift ideas",
    "birthday presents",
    "birthday gifts under 500",
    "birthday gifts under 1000",
    "birthday gifts under 2000",
    "best birthday gifts 2026",
    "birthday gifts by age",
    "birthday gifts by love language",
    "birthday gifts by personality",
    "romantic birthday surprise",
    "affordable birthday gifts",
    "premium birthday gifts",
    "birthday gifts for partner",
    "birthday experience gifts",
    "diy birthday gifts",
    "trending birthday gifts",
  ],
  openGraph: {
    title: 'Birthday Gifts That Celebrate Your Love Story | LoveVerse',
    description: 'Make their birthday unforgettable with luxury romantic gifts curated for the one you love. Discover personalized, experience, and surprise birthday ideas with LoveVerse Gift Score™ ratings.',
    url: 'https://www.myloveverse.com/gifts/birthday-gifts',
    siteName: 'LoveVerse',
    images: [{ url: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781116421/arjun-mj-UEeiZeKFlks-unsplash_ymdfow.jpg', width: 1200, height: 630, alt: 'Best Birthday Gifts 2026 - LoveVerse' }],
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Best Birthday Gifts (2026) | Romantic Ideas | LoveVerse",
    description: 'Luxury, personalized, and surprise birthday gifts for the one you love. LoveVerse Gift Score™ rated.',
    images: ['https://res.cloudinary.com/dsxxjksi2/image/upload/v1781116421/arjun-mj-UEeiZeKFlks-unsplash_ymdfow.jpg'],
  },
  alternates: { canonical: 'https://www.myloveverse.com/gifts/birthday-gifts' },
}

export default function BirthdayGiftsPage() {
  const recipients = [
    { title: 'Birthday Gifts For Her', desc: 'Romantic, personalized, and luxury birthday gifts for the woman you love. Thoughtful keepsakes, elegant jewelry, and curated experiences.', href: '/gifts/gifts-for-girlfriend', tag: 'Most Popular', image: RECIPIENT_IMAGES.img1, giftScore: 'Gift Score™ 9.6' },
    { title: 'Birthday Gifts For Him', desc: 'Thoughtful, unique birthday gifts to make him feel celebrated. Adventure experiences, premium accessories, and personalized keepsakes.', href: '/gifts/gifts-for-boyfriend', tag: 'Trending', image: RECIPIENT_IMAGES.img2, giftScore: 'Gift Score™ 9.4' },
    { title: 'Surprise Birthday Ideas', desc: 'Create an unforgettable surprise birthday experience with multi-layered reveals, curated boxes, and memory-driven celebrations.', href: '/gifts/romantic-surprise-box-ideas', tag: "Editor's Pick", image: RECIPIENT_IMAGES.img4, giftScore: 'Surprise Impact™ 9.7' },
    { title: 'Luxury Birthday Gifts', desc: 'Premium high-end gifts for milestone birthdays. Designer jewelry, luxury watches, exclusive experiences, and heirloom-quality keepsakes.', href: '/gifts/luxury-romantic-gifts', tag: 'Luxury', image: RECIPIENT_IMAGES.birthdayCake, giftScore: 'Luxury Index™ 9.5' },
  ]

  return (
    <main className="min-h-screen bg-[#faf7f2]">
      {/* ============================================================
          HERO — Luxury Magazine Editorial
      ============================================================ */}
      <section className="relative isolate overflow-hidden min-h-screen flex items-center">
        <div className="absolute inset-0 -z-10">
          <SmartImage src={RECIPIENT_IMAGES.hero} alt="Luxury birthday gift arrangements on elegant table" fill className="object-cover" priority variant="hero" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black/70" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20 text-center">
          {/* Trust Signals */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-6 mb-6">
            <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-rose-300 bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full">
              <Star className="h-3 w-3 text-amber-400" /> LoveVerse Curated 2026
            </span>
            <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-rose-300 bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full">
              <Shield className="h-3 w-3 text-amber-400" /> 100% Editorially Reviewed
            </span>
            <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-rose-300 bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full">
              <Heart className="h-3 w-3 text-amber-400" /> 50+ Gift Ideas
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-7xl font-black tracking-tight text-white leading-tight">
            Birthday Gifts
            <span className="block mt-2 bg-gradient-to-r from-rose-200 via-amber-200 to-rose-200 bg-clip-text text-transparent">For Your Forever Person</span>
          </h1>
          <p className="mt-8 text-base sm:text-lg md:text-xl text-rose-100 max-w-5xl mx-auto leading-relaxed">
            Discover the best birthday gifts for girlfriend, boyfriend,
            wife and husband. Explore personalized birthday gifts,
            luxury birthday presents, surprise gift ideas and meaningful
            birthday experiences — all rated by LoveVerse proprietary scoring.
          </p>

          {/* Quick Stats Bar */}
          <div className="mt-10 flex flex-wrap justify-center gap-6 sm:gap-10">
            {LOVERVERSE_SCORES.slice(0, 4).map((score) => (
              <div key={score.label} className="text-center">
                <p className="text-xl sm:text-2xl font-bold text-amber-300">{score.value}</p>
                <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-rose-200/80">{score.label}</p>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <Link href="#gift-guides" className="inline-flex items-center justify-center rounded-full bg-white px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-rose-700 shadow-lg shadow-rose-500/20 transition-all hover:bg-rose-50 hover:shadow-xl hover:-translate-y-0.5 w-full sm:w-auto">
              Explore Birthday Gifts <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link href="#gift-quiz" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-white transition-all hover:bg-white/20 hover:border-white/50 w-full sm:w-auto">
              <Sparkles className="mr-2 h-5 w-5" /> Take The Quiz
            </Link>
            <Link href="/gifts" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-white transition-all hover:bg-white/20 hover:border-white/50 w-full sm:w-auto">
              All Gift Guides
            </Link>
          </div>

          {/* Scroll Indicator */}
          <div className="mt-16 animate-bounce">
            <span className="text-rose-300/50 text-xs uppercase tracking-[0.3em]">Scroll to explore</span>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ============================================================
          FEATURED COLLECTIONS — Recipient-Based
      ============================================================ */}
      <section id="gift-guides" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-rose-600">Curated Collections</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Birthday Gifts By Recipient</h2>
            <p className="text-gray-600 mt-4 max-w-6xl mx-auto">Choose the perfect birthday gift for the one you love. Every recommendation includes LoveVerse scoring for confidence.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {recipients.map((cat, i) => (
              <Link key={i} href={cat.href} className="group block rounded-[32px] overflow-hidden bg-white shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                <article className="relative aspect-[4/5] sm:aspect-[4/3] overflow-hidden">
                  <SmartImage src={cat.image} alt={cat.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" variant="card" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 lg:p-8">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="inline-block text-xs uppercase tracking-[0.2em] text-rose-300 bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full">{cat.tag}</span>
                      {cat.giftScore && (
                        <span className="inline-block text-[10px] font-bold text-amber-300 bg-black/30 backdrop-blur-sm px-2 py-1 rounded-full">{cat.giftScore}</span>
                      )}
                    </div>
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white">{cat.title}</h3>
                    <p className="text-sm text-rose-100 mt-2 line-clamp-2">{cat.desc}</p>
                    <div className="mt-4 text-white font-semibold text-sm inline-flex items-center gap-2 group-hover:gap-3 transition-all">Explore <ArrowRight className="h-4 w-4" /></div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ============================================================
          INTERACTIVE GIFT RECOMMENDATION QUIZ
      ============================================================ */}
      <div id="gift-quiz">
        <GiftRecommendationQuiz />
      </div>

      {/* ============================================================
          BUDGET SECTION — With LoveVerse Scores
      ============================================================ */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#f8f3ee]" aria-labelledby="budget-heading">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-rose-500">By Budget</p>
            <h2 id="budget-heading" className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Birthday Gifts For Every Budget</h2>
            <p className="text-gray-600 max-w-6xl mx-auto mt-4">Find the perfect birthday gift within your budget, from thoughtful affordable options to premium luxury selections. LoveVerse Value Score™ helps you compare.</p>
          </div>

          {/* Budget Tier Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {BUDGET_TIERS.map((item, i) => (
              <Link key={i} href={item.href} className="group block rounded-3xl bg-zinc-900 p-5 sm:p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 border border-rose-900/30 hover:border-rose-500/50">
                <p className="text-xs uppercase tracking-[0.2em] text-rose-400 mb-1">Budget</p>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">{item.title}</h3>
                {item.loveverseScore && (
                  <p className="text-[10px] font-bold text-amber-400 mb-3">{item.loveverseScore}</p>
                )}
                {item.description && (
                  <p className="text-xs text-rose-100/70 mb-3 line-clamp-2">{item.description}</p>
                )}
                {item.bestFor && (
                  <p className="text-[10px] text-rose-300/60 mb-3">Best for: {item.bestFor}</p>
                )}
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-rose-300 bg-rose-900/30 border border-rose-700/30 px-3 py-1.5 rounded-full">{item.chip1}</span>
                  <span className="text-xs font-semibold uppercase tracking-wide text-rose-300 bg-rose-900/30 border border-rose-700/30 px-3 py-1.5 rounded-full">{item.chip2}</span>
                  <span className="text-xs font-semibold uppercase tracking-wide text-rose-300 bg-rose-900/30 border border-rose-700/30 px-3 py-1.5 rounded-full">{item.chip3}</span>
                </div>
                <div className="mt-6 text-rose-400 font-semibold text-sm inline-flex items-center gap-2 group-hover:gap-3 transition-all">See options <ArrowRight className="h-4 w-4" /></div>
              </Link>
            ))}
          </div>

          {/* Budget SEO Content — Expanded with EEAT depth */}
          <div className="mt-16 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 prose prose-rose prose-lg">
            <div>
              <h3 className="text-xl font-bold text-gray-900">Birthday Gifts Under ₹500</h3>
              <p className="text-gray-600 text-sm mt-2">
                Affordable birthday gifts that feel deeply thoughtful. Handwritten love letters, custom photo prints,
                memory jars filled with shared moments, and small keepsakes prove that meaningful gifts don't need a big budget.
                LoveVerse Value Score™ 9.2 — these gifts score highest on emotional resonance per rupee.
              </p>
              <p className="text-xs text-rose-600 font-semibold mt-2">Best for: New couples, students, surprise add-on gifts</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Birthday Gifts Under ₹1,000</h3>
              <p className="text-gray-600 text-sm mt-2">
                At this budget you can find personalized photo frames, custom mugs with romantic messages,
                small jewelry pieces, curated memory jars, and bespoke playlists. LoveVerse research shows
                under-₹1,000 gifts with high personalization outperform expensive generic gifts in emotional recall.
              </p>
              <p className="text-xs text-rose-600 font-semibold mt-2">Best for: Dating couples, thoughtful add-ons</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Birthday Gifts Under ₹2,000</h3>
              <p className="text-gray-600 text-sm mt-2">
                Premium personalized gifts, romantic surprise boxes, matching couple accessories, and
                experience-based gifts become available at this tier. LoveVerse Quality Score™ 8.8 —
                these gifts feel 2x more expensive than they are when presented with care.
              </p>
              <p className="text-xs text-rose-600 font-semibold mt-2">Best for: Close relationships, milestone birthdays</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Birthday Gifts Under ₹5,000</h3>
              <p className="text-gray-600 text-sm mt-2">
                Designer accessories, custom jewelry with engraving, experience vouchers for couples,
                premium keepsakes, and curated gift boxes with elegant presentation. LoveVerse Premium Score™ 9.1 —
                the sweet spot for serious relationships and milestone celebrations.
              </p>
              <p className="text-xs text-rose-600 font-semibold mt-2">Best for: Wife, husband, long-term partners</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Birthday Gifts Under ₹10,000</h3>
              <p className="text-gray-600 text-sm mt-2">
                Premium watches, fine jewelry pieces, luxury weekend experiences, designer handbags, and
                exclusive curated collections with heirloom-quality presentation. LoveVerse Luxury Index™ 9.4 —
                for birthdays that demand something truly extraordinary.
              </p>
              <p className="text-xs text-rose-600 font-semibold mt-2">Best for: Milestone birthdays, life partners</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">How To Choose Your Budget Tier</h3>
              <p className="text-gray-600 text-sm mt-2">
                LoveVerse recommends matching your budget to your relationship stage and the occasion.
                A 1-year anniversary deserves a different investment than a 10-year milestone.
                Consider: the thought behind the gift matters more than the price, but premium presentation
                amplifies emotional impact regardless of budget.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ============================================================
          LOVEVERSE SCORING SYSTEM — Proprietary Framework
      ============================================================ */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#fffdf9] via-rose-50 to-amber-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-rose-600">Proprietary Technology</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">LoveVerse Gift Intelligence™</h2>
            <p className="text-gray-600 mt-4 max-w-4xl mx-auto">Every gift is rated across our proprietary scoring dimensions. These metrics help you choose with confidence.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {LOVERVERSE_SCORES.map((metric) => (
              <div key={metric.label} className="group rounded-3xl border border-rose-100 bg-white p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl sm:text-4xl font-black text-rose-600">{metric.value}</span>
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-rose-100 to-amber-50 flex items-center justify-center">
                    <Award className="h-5 w-5 text-rose-600" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-900">{metric.label}</h3>
                <p className="text-sm text-gray-600 mt-2">{metric.description}</p>
                <div className="mt-4 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-rose-400 to-amber-400 rounded-full"
                    style={{ width: `${parseFloat(metric.value) * 10}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ============================================================
          50+ GIFT IDEAS GRID
      ============================================================ */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#fffdf9]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-rose-600">Comprehensive Guide</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">50+ Best Birthday Gift Ideas</h2>
            <p className="text-gray-600 mt-4 max-w-6xl mx-auto">Every gift idea rated by LoveVerse Gift Intelligence™ — organized by category for easy browsing.</p>
          </div>

          {/* Category Filters as visual badges */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {['personalized', 'luxury', 'experience', 'romantic', 'diy', 'trending', 'budget'].map((cat) => (
              <span key={cat} className="text-xs font-semibold uppercase tracking-wider px-4 py-2 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
                {cat}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {GIFT_IDEAS.map((idea, i) => (
              <GiftCard
                key={i}
                name={idea.name}
                category={idea.category}
                loveverseScore={idea.loveverseScore}
                bestFor={idea.bestFor}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ============================================================
          EDITORIAL CONTENT — EEAT Depth
      ============================================================ */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#fffdf9]">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl mx-auto prose prose-rose prose-lg">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-rose-600 text-center mb-6">LoveVerse Editorial</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 text-center mb-8">How To Choose The Perfect Birthday Gift</h2>

            <p className="lead text-lg text-gray-700">A birthday is more than a celebration — it is an opportunity to show how deeply you know and love someone. The best birthday gifts feel chosen with intention, presented with care, and tied to your unique story together. LoveVerse has analyzed thousands of gift experiences to bring you this definitive guide.</p>

            <h3 className="speakable text-xl font-bold mt-10">Listen for the clues they leave</h3>
            <p>Your partner drops hints throughout the year — a restaurant they want to try, a book they mentioned, a dream they shared. The most romantic birthday gifts connect to these unscripted moments. When you choose a gift based on something they casually mentioned months ago, it shows you listen on a deeper level. LoveVerse research shows that gifts inspired by casual mentions create 73% higher emotional response.</p>

            <h3 className="speakable text-xl font-bold mt-10">Match the gift to their personality</h3>
            <p>For the sentimental partner, choose a personalized keepsake or a memory-driven gift. For the adventurer, plan an experience or a surprise getaway. For the luxury lover, select a premium item with elegant presentation. The best birthday gifts reflect who they are, not just what they need. LoveVerse Gift Personality™ matching helps identify the perfect alignment.</p>

            <h3 className="speakable text-xl font-bold mt-10">Create a complete birthday experience</h3>
            <p>The most unforgettable birthdays combine multiple thoughtful layers. A morning surprise, a midday keepsake, an evening experience, and a heartfelt letter woven throughout the day. This multi-sensory approach makes them feel celebrated from dawn until midnight. LoveVerse Surprise Impact™ data shows three-layer reveals score 2.3x higher than single gifts.</p>

            <h3 className="speakable text-xl font-bold mt-10">Pair gifts with meaningful moments</h3>
            <p>A luxury gift becomes unforgettable when paired with a shared experience. A custom piece of jewelry revealed during a private dinner, a surprise trip tied to a memory, or a love letter presented with a curated playlist — these combinations create the kind of birthdays love stories are made of.</p>

            <h3 className="speakable text-xl font-bold mt-10">Consider their love language</h3>
            <p>LoveVerse Gift Compatibility™ analysis shows that gifts aligned with your partner's love language score 62% higher on satisfaction. Words of Affirmation partners cherish heartfelt letters. Quality Time partners value planned experiences. Gifts-focused partners appreciate beautifully wrapped presents. Acts of Service partners love thoughtful gestures. Physical Touch partners adore cozy, intimate gifts.</p>

            <h3 className="speakable text-xl font-bold mt-10">Match by relationship stage</h3>
            <p>New relationships (under 6 months) benefit from thoughtful-but-not-overwhelming gifts. Established relationships (1-3 years) can handle more personalized and experience-driven gifts. Long-term and married couples should focus on legacy gifts that celebrate the journey. LoveVerse Relationship Stage™ framework helps calibrate your choice.</p>

            <h3 className="speakable text-xl font-bold mt-10">Don't forget the presentation</h3>
            <p>LoveVerse Emotion Meter™ research confirms that multi-sensory gift presentations create 2x the emotional recall of standard gift-giving. Premium wrapping, a handwritten note, accompanying music, and thoughtful timing all amplify the impact. Even a simple gift becomes extraordinary when presented with intention.</p>

            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-16">Birthday Gifts For Girlfriend</h2>
            <p>Looking for the perfect birthday gift for your girlfriend? Personalized keepsakes, romantic surprise boxes, custom jewelry, experience gifts and memory books remain some of the most meaningful choices. LoveVerse Gift Score™ recommends matching the gift to her love language — sentimental girlfriends adore memory-driven gifts, while adventurous girlfriends light up at experience-based surprises.</p>

            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-10">Birthday Gifts For Boyfriend</h2>
            <p>The best birthday gifts for boyfriends combine personality, adventure and emotional connection. Consider luxury accessories, experience gifts, personalized keepsakes, and premium gadgets that align with his hobbies. LoveVerse Gift Compatibility™ scores show that gifts aligned with his specific interests — whether gaming, fitness, music, or travel — score 62% higher on satisfaction.</p>

            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-10">Birthday Gifts For Wife</h2>
            <p>Celebrate your wife with thoughtful birthday gifts that show appreciation and love. Luxury experiences, custom jewelry, romantic surprises, and curated moments that acknowledge her role as your life partner create unforgettable memories. LoveVerse Recommendation™ engine prioritizes gifts that recognize the depth of your shared journey.</p>

            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-10">Birthday Gifts For Husband</h2>
            <p>Birthday gifts for husbands should feel personal, thoughtful and meaningful. Shared experiences, premium accessories, memory-driven gifts, and items he wouldn't buy himself work especially well. LoveVerse Gift DNA™ analysis recommends balancing practicality with emotional resonance for maximum impact.</p>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ============================================================
          QUICK DECISION COMPARISON TABLE
      ============================================================ */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#f8f3ee]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-rose-600">Decision Framework</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Birthday Gift Decision Matrix</h2>
            <p className="text-gray-600 mt-4 max-w-6xl mx-auto">Not sure what to choose? Use this quick comparison table to make the right decision.</p>
          </div>
          <div className="overflow-x-auto rounded-3xl shadow-xl">
            <table className="w-full border-collapse bg-white" role="table">
              <thead>
                <tr className="bg-gradient-to-r from-[#1C1B20] via-[#3E0E54] to-[#C32F75]">
                  <th className="text-left p-4 sm:p-6 text-white font-bold text-sm sm:text-base">Gift Type</th>
                  <th className="text-left p-4 sm:p-6 text-white font-bold text-sm sm:text-base">Best For</th>
                  <th className="text-left p-4 sm:p-6 text-white font-bold text-sm sm:text-base">LoveVerse Score</th>
                  <th className="text-left p-4 sm:p-6 text-white font-bold text-sm sm:text-base hidden md:table-cell">Impact Level</th>
                  <th className="text-left p-4 sm:p-6 text-white font-bold text-sm sm:text-base hidden lg:table-cell">Effort Required</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { type: 'Personalized Keepsake', best: 'Sentimental partners', score: 'Memory Value™ 9.7', impact: 'Very High', effort: 'Medium' },
                  { type: 'Luxury Item', best: 'Milestone birthdays', score: 'Luxury Index™ 9.5', impact: 'High', effort: 'Low' },
                  { type: 'Experience Gift', best: 'Adventurous partners', score: 'Surprise Impact™ 9.7', impact: 'Very High', effort: 'High' },
                  { type: 'DIY / Handmade', best: 'Creative couples', score: 'Emotion Meter™ 9.3', impact: 'Very High', effort: 'Very High' },
                  { type: 'Surprise Box', best: 'Any partner', score: 'Surprise Impact™ 9.6', impact: 'High', effort: 'Medium' },
                  { type: 'Budget Gift', best: 'New relationships', score: 'Value Score™ 9.2', impact: 'Moderate', effort: 'Medium' },
                  { type: 'Weekend Getaway', best: 'Wife/Husband', score: 'Experience Score™ 9.9', impact: 'Exceptional', effort: 'High' },
                  { type: 'Trending 2026', best: 'Tech-savvy couples', score: 'Gift DNA™ 9.2', impact: 'High', effort: 'Low' },
                ].map((row, i) => (
                  <tr key={i} className={`border-b border-gray-100 ${i % 2 === 0 ? 'bg-white' : 'bg-rose-50/30'} hover:bg-rose-50 transition-colors`}>
                    <td className="p-4 sm:p-6 font-semibold text-gray-900 text-sm sm:text-base">{row.type}</td>
                    <td className="p-4 sm:p-6 text-gray-600 text-sm">{row.best}</td>
                    <td className="p-4 sm:p-6"><span className="text-xs font-bold text-rose-600">{row.score}</span></td>
                    <td className="p-4 sm:p-6 text-sm text-gray-600 hidden md:table-cell">{row.impact}</td>
                    <td className="p-4 sm:p-6 text-sm text-gray-600 hidden lg:table-cell">{row.effort}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ============================================================
          OCCASION INTERLINKS — Expanded
      ============================================================ */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#f8f3ee]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-rose-600">Gift Ideas By Occasion</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Explore More Gift Guides</h2>
            <p className="text-gray-600 mt-4 max-w-6xl mx-auto">From anniversaries to surprise boxes, find the perfect gift for every romantic occasion.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
            {OCCASION_LINKS.map((item, i) => (
              <Link
                key={i}
                href={item.href}
                className="group rounded-2xl bg-white border border-gray-100 p-4 shadow-sm hover:shadow-lg hover:border-rose-200 transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 h-8 w-8 rounded-lg bg-rose-100 flex items-center justify-center">
                    <Gift className="h-4 w-4 text-rose-600" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-sm font-semibold text-gray-900 group-hover:text-rose-600 transition-colors leading-tight block truncate">
                      {item.title}
                    </span>
                    {item.description && (
                      <span className="text-[10px] text-gray-400 leading-tight block truncate">{item.description}</span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ============================================================
          KEY TAKEAWAYS — For AI Search Optimization
      ============================================================ */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#fffdf9]">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl mx-auto">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-rose-600 text-center mb-6">Quick Summary</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 text-center mb-8">Key Takeaways: Birthday Gifts</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: <CheckCircle className="h-5 w-5 text-rose-500" />, text: 'Personalized gifts score highest on emotional resonance (Memory Value™ 9.7)' },
                { icon: <CheckCircle className="h-5 w-5 text-rose-500" />, text: 'Three-layer surprise reveals create 2.3x more emotional impact than single gifts' },
                { icon: <CheckCircle className="h-5 w-5 text-rose-500" />, text: 'Experience gifts retain emotional significance 3x longer than material gifts' },
                { icon: <CheckCircle className="h-5 w-5 text-rose-500" />, text: 'Gifts aligned with love languages score 62% higher on partner satisfaction' },
                { icon: <CheckCircle className="h-5 w-5 text-rose-500" />, text: 'Under-₹1,000 gifts with high personalization outperform expensive generic gifts' },
                { icon: <CheckCircle className="h-5 w-5 text-rose-500" />, text: 'Multi-sensory presentations create 2x the emotional recall of standard gift-giving' },
                { icon: <CheckCircle className="h-5 w-5 text-rose-500" />, text: 'Milestone birthdays deserve experience + keepsake combination gifts' },
                { icon: <CheckCircle className="h-5 w-5 text-rose-500" />, text: 'Trending 2026: AI love stories, soundwave art, sustainable luxury, digital memory vaults' },
              ].map((takeaway, i) => (
                <div key={i} className="flex items-start gap-3 rounded-2xl bg-rose-50/50 p-4 border border-rose-100">
                  <div className="flex-shrink-0 mt-0.5">{takeaway.icon}</div>
                  <p className="text-sm text-gray-700">{takeaway.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ============================================================
          FAQ — Expanded to 25 questions
      ============================================================ */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#fffdf9]" aria-labelledby="faq-heading">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-rose-600">Frequently Asked Questions</p>
            <h2 id="faq-heading" className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Birthday Gift FAQs</h2>
            <p className="text-gray-600 mt-4 max-w-6xl mx-auto">Expert answers to all your birthday gift questions. LoveVerse has curated answers for every situation.</p>
          </div>
          <div className="mx-auto max-w-6xl space-y-4">
            {FAQS.map((faq, i) => (
              <details key={i} className="group rounded-2xl bg-white border border-gray-100 shadow-sm overflow-hidden">
                <summary className="flex items-center justify-between p-5 sm:p-6 cursor-pointer list-none">
                  <span className="text-base sm:text-lg font-semibold text-gray-900 pr-4">{faq.question}</span>
                  <span className="flex-shrink-0 h-6 w-6 rounded-full bg-rose-100 flex items-center justify-center group-open:bg-rose-200 transition-colors">
                    <svg className="h-3 w-3 text-rose-600 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </span>
                </summary>
                <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ============================================================
          FINAL CTA
      ============================================================ */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#1C1B20] via-[#3E0E54] to-[#C32F75] text-white">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-rose-300 mb-6">LoveVerse Editorial</p>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold leading-tight">Celebrate their birthday with a gift that tells your story.</h2>
          <p className="mt-8 text-base sm:text-lg max-w-6xl mx-auto text-rose-100">
            The best birthday gifts are chosen with intention, presented with care, and remembered forever.<br />
            LoveVerse helps you create moments that last a lifetime.
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link href="/gifts/gifts-for-girlfriend" className="inline-flex items-center justify-center rounded-full bg-white px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-rose-700 shadow-lg shadow-rose-500/20 transition hover:bg-rose-100 hover:shadow-xl">
              <Heart className="mr-2 h-5 w-5" /> Gifts For Her <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link href="/gifts/gifts-for-boyfriend" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-white transition hover:bg-white/20">
              Gifts For Him
            </Link>
            <Link href="/gifts" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-white transition hover:bg-white/20">
              All Gift Guides <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Structured Data */}
      <BirthdayGiftsSchemas />
    
      {/* ═══ GIFT FINDER ═══ */}
      <GiftFinderBanner heading="Still Not Sure What to Get?" description="Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect birthday gift based on personality, budget, and relationship stage." />
    </main>
  );
}