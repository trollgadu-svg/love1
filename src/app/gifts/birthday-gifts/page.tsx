
import GiftDecisionNotes from "@/components/gifts/GiftDecisionNotes";
import { Metadata } from 'next'
import Link from 'next/link'
import { SmartImage } from '@/components/ui/SmartImage'
import { ArrowRight, Gift, Heart, Sparkles, Star, Shield, CheckCircle } from 'lucide-react'
import {
  FAQS, BUDGET_TIERS, GIFT_IDEAS, OCCASION_LINKS, RECIPIENT_IMAGES,
} from '@/data/birthday-gifts/data'
import { SectionDivider, GiftCard } from '@/components/gifts/birthday-gifts/shared'
import { GiftRecommendationQuiz } from '@/components/gifts/birthday-gifts/GiftRecommendationQuiz'
import { BirthdayGiftsSchemas } from '@/components/gifts/birthday-gifts/Schemas'
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';

export const metadata: Metadata = {
  title: 'Best Birthday Gifts: 50 Ideas for Her, Him & Couples (2026) | LoveVerse',
  description:
    'Discover the best birthday gifts for girlfriend, boyfriend, wife, husband and couples. Explore personalized gifts, romantic surprises, luxury presents, experience gifts and thoughtful ideas for every budget.',
  openGraph: {
    title: 'Best Birthday Gifts: 50 Ideas for Her, Him & Couples (2026) | LoveVerse',
    description: 'Explore 50 birthday gift ideas for girlfriend, boyfriend, wife, husband and couples, from personalized keepsakes and romantic surprises to luxury and experience gifts.',
    url: 'https://www.myloveverse.com/gifts/birthday-gifts',
    siteName: 'LoveVerse',
    images: [{ url: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781116421/arjun-mj-UEeiZeKFlks-unsplash_ymdfow.jpg', width: 1200, height: 630, alt: 'Best Birthday Gifts 2026 - LoveVerse' }],
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Birthday Gifts: 50 Ideas for Her, Him & Couples | LoveVerse',
    description: 'Find thoughtful birthday gifts for girlfriend, boyfriend, wife, husband and couples, including personalized, romantic, luxury and experience gifts.',
    images: ['https://res.cloudinary.com/dsxxjksi2/image/upload/v1781116421/arjun-mj-UEeiZeKFlks-unsplash_ymdfow.jpg'],
  },
  alternates: { canonical: 'https://www.myloveverse.com/gifts/birthday-gifts' },
}

export default function BirthdayGiftsPage() {
  const recipients = [
    { title: 'Birthday Gifts for Girlfriend', desc: 'Romantic, personalized, and luxury birthday gifts for the woman you love. Thoughtful keepsakes, elegant jewelry, and curated experiences.', href: '/gifts/gifts-for-girlfriend', tag: 'Most Popular', image: RECIPIENT_IMAGES.img1 },
    { title: 'Birthday Gifts for Boyfriend', desc: 'Thoughtful, unique birthday gifts to make him feel celebrated. Adventure experiences, premium accessories, and personalized keepsakes.', href: '/gifts/gifts-for-boyfriend', tag: 'Trending', image: RECIPIENT_IMAGES.img2 },
    { title: 'Surprise Birthday Ideas', desc: 'Create an unforgettable surprise birthday experience with layered reveals, curated boxes, and memory-driven celebrations.', href: '/gifts/romantic-surprise-box-ideas', tag: "Editor's Pick", image: RECIPIENT_IMAGES.img4 },
    { title: 'Luxury Birthday Gifts', desc: 'Premium birthday gifts for milestone celebrations, including designer jewelry, watches, experiences, and heirloom-quality keepsakes.', href: '/gifts/luxury-romantic-gifts', tag: 'Luxury', image: RECIPIENT_IMAGES.birthdayCake },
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
              <Shield className="h-3 w-3 text-amber-400" /> LoveVerse Editorial Review
            </span>
            <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-rose-300 bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full">
              <Heart className="h-3 w-3 text-amber-400" /> 50 Gift Ideas
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-7xl font-black tracking-tight text-white leading-tight">Best Birthday Gifts: 50 Ideas for Her, Him &amp; Couples</h1>
          <p className="mt-8 text-base sm:text-lg md:text-xl text-rose-100 max-w-5xl mx-auto leading-relaxed">
            Discover thoughtful birthday gifts for your girlfriend, boyfriend, wife, husband, partner, or someone special — from personalized keepsakes and romantic surprises to luxury presents, experience gifts, and affordable ideas for every budget.
          </p>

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
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Featured Birthday Gift Guides</h2>
            <p className="text-gray-600 mt-4 max-w-6xl mx-auto">Choose a birthday gift by recipient, relationship, personality, and the kind of memory you want to create.</p>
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
          BUDGET SECTION — Birthday Gifts For Every Budget
      ============================================================ */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#f8f3ee]" aria-labelledby="budget-heading">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-rose-500">By Budget</p>
            <h2 id="budget-heading" className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Birthday Gifts For Every Budget</h2>
            <p className="text-gray-600 max-w-6xl mx-auto mt-4">Find the right birthday gift within your budget, from thoughtful affordable options to premium luxury selections.</p>
          </div>

          {/* Budget Tier Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {BUDGET_TIERS.map((item, i) => (
              <Link key={i} href={item.href} className="group block rounded-3xl bg-zinc-900 p-5 sm:p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 border border-rose-900/30 hover:border-rose-500/50">
                <p className="text-xs uppercase tracking-[0.2em] text-rose-400 mb-1">Budget</p>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">{item.title}</h3>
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
                Affordable birthday gifts can feel deeply thoughtful. Handwritten love letters, custom photo prints,
                memory jars filled with shared moments, and small keepsakes prove that meaningful gifts do not need a big budget.
              </p>
              <p className="text-xs text-rose-600 font-semibold mt-2">Best for: New couples, students, surprise add-on gifts</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Birthday Gifts Under ₹1,000</h3>
              <p className="text-gray-600 text-sm mt-2">
                At this budget you can find personalized photo frames, custom mugs with romantic messages,
                small jewelry pieces, curated memory jars, and bespoke playlists. Choose an idea that reflects a detail they have shared with you.
              </p>
              <p className="text-xs text-rose-600 font-semibold mt-2">Best for: Dating couples, thoughtful add-ons</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Birthday Gifts Under ₹2,000</h3>
              <p className="text-gray-600 text-sm mt-2">
                Premium personalized gifts, romantic surprise boxes, matching couple accessories, and
                experience-based gifts become available at this tier. Thoughtful presentation can make a modest gift feel considered and complete.
              </p>
              <p className="text-xs text-rose-600 font-semibold mt-2">Best for: Close relationships, milestone birthdays</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Birthday Gifts Under ₹5,000</h3>
              <p className="text-gray-600 text-sm mt-2">
                Designer accessories, custom jewelry with engraving, experience vouchers for couples,
                premium keepsakes, and curated gift boxes with elegant presentation suit serious relationships and milestone celebrations.
              </p>
              <p className="text-xs text-rose-600 font-semibold mt-2">Best for: Wife, husband, long-term partners</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Birthday Gifts Under ₹10,000</h3>
              <p className="text-gray-600 text-sm mt-2">
                Premium watches, fine jewelry pieces, luxury weekend experiences, designer handbags, and
                exclusive curated collections with heirloom-quality presentation suit birthdays that call for something extraordinary.
              </p>
              <p className="text-xs text-rose-600 font-semibold mt-2">Best for: Milestone birthdays, life partners</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Birthday Gifts Under $25</h3>
              <p className="text-gray-600 text-sm mt-2">Choose a handwritten note set, custom photo print, small self-care gift, favorite treat, or thoughtful digital experience.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Birthday Gifts Under $50</h3>
              <p className="text-gray-600 text-sm mt-2">Personalized mugs, books, candles, accessories, and simple date-night gifts fit this practical budget.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Birthday Gifts Under $100</h3>
              <p className="text-gray-600 text-sm mt-2">Consider a quality accessory, curated gift box, meal, class, or experience that reflects their interests.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Birthday Gifts Under $250</h3>
              <p className="text-gray-600 text-sm mt-2">A premium keepsake, couples activity, concert tickets, or weekend day trip can make a memorable birthday.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">How To Choose Your Budget Tier</h3>
              <p className="text-gray-600 text-sm mt-2">
                LoveVerse recommends matching your budget to your relationship stage and the occasion.
                A 1-year anniversary deserves a different investment than a 10-year milestone.
                Consider: the thought behind the gift matters more than the price. A thoughtful presentation
                can make a gift feel more complete, regardless of budget.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ============================================================
          EDITORIAL SELECTION CRITERIA
      ============================================================ */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#fffdf9] via-rose-50 to-amber-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-rose-600">Our Editorial Approach</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">How We Choose Birthday Gift Ideas</h2>
            <p className="text-gray-600 mt-4 max-w-4xl mx-auto">We look for ideas that are personal, useful, memorable, and realistic for different recipients, relationships, and budgets.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              ['Personalization', 'Ideas should connect to the recipient’s interests, memories, or everyday life.'],
              ['Usefulness', 'A beautiful gift is more valuable when it suits how the recipient actually lives.'],
              ['Emotional meaning', 'Keepsakes, letters, and shared experiences can make a birthday feel personal.'],
              ['Presentation', 'Thoughtful wrapping, timing, and a handwritten note can elevate a simple present.'],
              ['Budget fit', 'The guide includes affordable, mid-range, and luxury options without equating price with care.'],
              ['Recipient fit', 'We consider relationship stage, personality, hobbies, and whether the gift suits her, him, or a couple.'],
            ].map(([title, description]) => (
              <div key={title} className="group rounded-3xl border border-rose-100 bg-white p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
                <h3 className="text-lg font-bold text-gray-900">{title}</h3>
                <p className="text-sm text-gray-600 mt-2">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ============================================================
          50 GIFT IDEAS GRID
      ============================================================ */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#fffdf9]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-rose-600">Comprehensive Guide</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">50 Best Birthday Gift Ideas</h2>
            <p className="text-gray-600 mt-4 max-w-6xl mx-auto">Browse romantic, personalized, luxury, experience, DIY, and budget-friendly ideas organized by category.</p>
          </div>

          {/* Gift Categories */}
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
                bestFor={idea.bestFor}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ============================================================
          GIFT IDEAS BY STYLE AND SITUATION
      ============================================================ */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#f8f3ee]" aria-labelledby="gift-styles-heading">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-rose-600">Find the right fit</p>
            <h2 id="gift-styles-heading" className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Birthday Gifts by Style and Situation</h2>
            <p className="text-gray-600 mt-4 max-w-4xl mx-auto">Start with the kind of feeling or occasion you want the gift to create, then choose an idea that fits the recipient and your budget.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              ['Personalized Birthday Gifts', 'Choose engraved jewelry, photo books, custom art, or a keepsake tied to a shared memory.'],
              ['Romantic Birthday Gifts', 'Pair a thoughtful present with a handwritten note, favorite meal, or meaningful date.'],
              ['Unique Birthday Gifts', 'Look for unusual experiences, custom artwork, or a creative gift connected to their interests.'],
              ['Birthday Experience Gifts', 'Plan a class, concert, tasting, getaway, or adventure you can enjoy together.'],
              ['Birthday Gifts for Couples', 'Choose a shared activity, matching keepsake, or gift that gives both people time together.'],
              ['Luxury Birthday Gifts', 'Consider fine jewelry, premium accessories, private dining, or an elevated weekend experience.'],
              ['Affordable Birthday Gifts', 'A letter, memory jar, photo print, homemade breakfast, or small personalized keepsake can feel deeply considered.'],
              ['Birthday Gifts for Someone Who Has Everything', 'Favor memories, customized pieces, subscriptions, and experiences over another generic object.'],
              ['Last-Minute Birthday Gifts', 'Choose a digital experience, local activity, same-day delivery option, or a simple gift paired with a personal message.'],
            ].map(([title, description]) => (
              <article key={title} className="rounded-2xl border border-rose-100 bg-white p-5 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{description}</p>
              </article>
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
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 text-center mb-8">How To Choose A Birthday Gift</h2>

            <p className="lead text-lg text-gray-700">A birthday is more than a celebration — it is an opportunity to show how deeply you know and love someone. The best birthday gifts feel chosen with intention, presented with care, and tied to your unique story together.</p>

            <h3 className="text-xl font-bold mt-10">Listen for the clues they leave</h3>
            <p>Your partner drops hints throughout the year — a restaurant they want to try, a book they mentioned, or a dream they shared. Gifts inspired by these casual mentions feel personal because they show that you were paying attention.</p>

            <h3 className="text-xl font-bold mt-10">Match the gift to their personality</h3>
            <p>For the sentimental partner, choose a personalized keepsake or a memory-driven gift. For the adventurer, plan an experience or a surprise getaway. For the luxury lover, select a premium item with elegant presentation. The best birthday gifts reflect who they are, not just what they need.</p>

            <h3 className="text-xl font-bold mt-10">Create a complete birthday experience</h3>
            <p>A morning surprise, a meaningful keepsake, an evening experience, and a heartfelt letter can make someone feel celebrated throughout the day. Layer the moments in a way that suits your relationship rather than adding gifts for the sake of quantity.</p>

            <h3 className="text-xl font-bold mt-10">Pair gifts with meaningful moments</h3>
            <p>A luxury gift becomes unforgettable when paired with a shared experience. A custom piece of jewelry revealed during a private dinner, a surprise trip tied to a memory, or a love letter presented with a curated playlist — these combinations create the kind of birthdays love stories are made of.</p>

            <h3 className="text-xl font-bold mt-10">Consider their love language</h3>
            <p>If your partner enjoys words of affirmation, quality time, thoughtful gifts, acts of service, or physical affection, choose a present and presentation that reflects how they naturally enjoy care.</p>

            <h3 className="text-xl font-bold mt-10">Match by relationship stage</h3>
            <p>New relationships benefit from thoughtful but not overwhelming gifts. Established relationships can handle more personalized and experience-driven gifts. Long-term and married couples may enjoy legacy gifts that celebrate the journey.</p>

            <h3 className="text-xl font-bold mt-10">Do not forget the presentation</h3>
            <p>Premium wrapping, a handwritten note, accompanying music, and thoughtful timing can make even a simple birthday gift feel memorable. Presentation should support the gift, not distract from it.</p>

            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-16">Birthday Gifts For Girlfriend</h2>
            <p>Looking for the right birthday gift for your girlfriend? Personalized keepsakes, romantic surprise boxes, custom jewelry, experience gifts, and memory books are meaningful choices. Match the gift to her interests and the way she enjoys receiving affection.</p>

            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-10">Birthday Gifts For Boyfriend</h2>
            <p>The best birthday gifts for boyfriends combine personality, adventure, and emotional connection. Consider luxury accessories, experience gifts, personalized keepsakes, and premium gadgets that align with his hobbies, whether gaming, fitness, music, or travel.</p>

            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-10">Birthday Gifts For Wife</h2>
            <p>Celebrate your wife with thoughtful birthday gifts that show appreciation and love. Luxury experiences, custom jewelry, romantic surprises, and curated moments that acknowledge your shared journey can create unforgettable memories.</p>

            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-10">Birthday Gifts For Husband</h2>
            <p>Birthday gifts for husbands should feel personal, thoughtful, and meaningful. Shared experiences, premium accessories, memory-driven gifts, and items he would not buy himself work especially well. Balance practicality with emotional meaning.</p>

            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-10">Birthday Gifts for Couples</h2>
            <p>Birthday gifts for couples can center on time together: choose a shared experience, matching keepsake, personalized artwork, or a thoughtful gift that celebrates their story as a pair.</p>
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
                  <th className="text-left p-4 sm:p-6 text-white font-bold text-sm sm:text-base">Editorial label</th>
                  <th className="text-left p-4 sm:p-6 text-white font-bold text-sm sm:text-base hidden md:table-cell">Impact Level</th>
                  <th className="text-left p-4 sm:p-6 text-white font-bold text-sm sm:text-base hidden lg:table-cell">Effort Required</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { type: 'Personalized Keepsake', best: 'Sentimental partners', score: "Editor's Pick", impact: 'Very High', effort: 'Medium' },
                  { type: 'Luxury Item', best: 'Milestone birthdays', score: 'Best Luxury Choice', impact: 'High', effort: 'Low' },
                  { type: 'Experience Gift', best: 'Adventurous partners', score: 'Best Experience', impact: 'Very High', effort: 'High' },
                  { type: 'DIY / Handmade', best: 'Creative couples', score: 'Most Personal', impact: 'Very High', effort: 'Very High' },
                  { type: 'Surprise Box', best: 'Any partner', score: 'Best Surprise', impact: 'High', effort: 'Medium' },
                  { type: 'Budget Gift', best: 'New relationships', score: 'Best Budget Option', impact: 'Moderate', effort: 'Medium' },
                  { type: 'Weekend Getaway', best: 'Wife/Husband', score: 'Best Milestone Gift', impact: 'Exceptional', effort: 'High' },
                  { type: 'Modern Gift', best: 'Tech-savvy couples', score: 'Best for Modern Couples', impact: 'High', effort: 'Low' },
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
            <p className="text-gray-600 mt-4 max-w-6xl mx-auto">From anniversaries to surprise boxes, find a thoughtful gift for every romantic occasion.</p>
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
                { icon: <CheckCircle className="h-5 w-5 text-rose-500" />, text: 'Personalized gifts feel especially meaningful when they reflect a shared memory.' },
                { icon: <CheckCircle className="h-5 w-5 text-rose-500" />, text: 'Layer a note, keepsake, or experience when you want the birthday to feel like a complete celebration.' },
                { icon: <CheckCircle className="h-5 w-5 text-rose-500" />, text: 'Experiences work well for someone who has everything or prefers making memories.' },
                { icon: <CheckCircle className="h-5 w-5 text-rose-500" />, text: 'Match the gift to their personality, hobbies, and preferred way of receiving affection.' },
                { icon: <CheckCircle className="h-5 w-5 text-rose-500" />, text: 'A thoughtful gift under ₹1,000 can be a strong choice when it is personal.' },
                { icon: <CheckCircle className="h-5 w-5 text-rose-500" />, text: 'Presentation, timing, and a handwritten message can make a simple gift memorable.' },
                { icon: <CheckCircle className="h-5 w-5 text-rose-500" />, text: 'Milestone birthdays suit a combination of an experience and a keepsake.' },
                { icon: <CheckCircle className="h-5 w-5 text-rose-500" />, text: 'For a last-minute gift, choose something available quickly and add a personal note.' },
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
            <p className="text-gray-600 mt-4 max-w-6xl mx-auto">Practical answers to common birthday gift questions, from choosing a budget to finding a personal and memorable gift.</p>
          </div>
          <div className="mx-auto max-w-6xl space-y-4">
            {FAQS.slice(0, 15).map((faq, i) => (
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
            The best birthday gifts are chosen with intention, presented with care, and remembered for the meaning behind them.
            LoveVerse helps you create memorable moments together.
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
      <GiftFinderBanner heading="Still Not Sure What to Get?" description="Answer 5 quick questions and our LoveVerse Gift Finder will match you with a birthday gift based on personality, budget, and relationship stage." />
    <GiftDecisionNotes category="birthday-gifts" /></main>
  );
}