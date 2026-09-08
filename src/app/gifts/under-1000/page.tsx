import { Metadata } from 'next'
import { SmartImage } from '@/components/ui/SmartImage';
import Link from 'next/link';
import { Heart, Gift, Sparkles, ArrowRight, Star, Award, TrendingUp, Search, Calendar, Quote, BookOpen, Shield, BadgeCheck } from 'lucide-react';
import { inrToUsd } from '@/utils/currency';

import { FAQSection, RelatedSection, GiftFinderLazy } from './lazy-sections-wrapper'

export const metadata: Metadata = {
  title: "35 Romantic Gifts Under ₹1,000 (2026) | Gifts for Girlfriend & Boyfriend",
  description: 'Discover beautiful romantic gifts under ₹1,000 ($12) for girlfriends, boyfriends, and couples. Affordable luxury gift ideas with premium presentation.',
  alternates: {
    canonical: "https://www.myloveverse.com/gifts/under-1000",
  },
    openGraph: {
      title: "35 Romantic Gifts Under ₹1,000 (2026)",
      description: "Discover beautiful romantic gifts under ₹1,000 ($12) for girlfriends, boyfriends, and couples. Affordable luxury gift ideas with premium presentation.",
      url: "https://www.myloveverse.com/gifts/under-1000",
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: "/og/gifts.jpg",
          width: 1200,
          height: 630,
          alt: "35 Romantic Gifts Under ₹1,000 (2026)",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "35 Romantic Gifts Under ₹1,000 (2026) | Gifts for Girlfriend & Boyfriend",
      description: "Discover beautiful romantic gifts under ₹1,000 ($12) for girlfriends, boyfriends, and couples. Affordable luxury gift ideas with premium presentation.",
      images: ["/og/gifts.jpg"],
    },
  };

const PriceTag = ({ inr, size = 'lg' }: { inr: number; size?: 'sm' | 'lg' }) => (
  <span className={`flex items-baseline gap-1.5`}>
    <span className={`${size === 'sm' ? 'text-emerald-700 font-bold text-base' : 'text-emerald-700 font-bold text-lg'}`}>₹{inr.toLocaleString()}</span>
    <span className={`${size === 'sm' ? 'text-gray-400 text-[10px]' : 'text-gray-400 text-xs'} font-medium`}>(${inrToUsd(inr)})</span>
  </span>
);

const topFeaturedGifts = [
  { title: 'Personalized Jewelry Box', budget: 800, emotion: '9/10', personalization: 'High', description: 'Handcrafted wooden box engraved with initials. A timeless keepsake that holds memories.' },
  { title: 'Luxury Photo Album', budget: 750, emotion: '9/10', personalization: 'High', description: 'Quality leather album with custom cover design and printed photos.' },
  { title: 'Aromatherapy Diffuser Set', budget: 600, emotion: '8/10', personalization: 'Medium', description: 'Premium ultrasonic diffuser with curated essential oils blend.' },
  { title: 'Personalized Couple Jewelry', budget: 950, emotion: '9/10', personalization: 'High', description: 'Matching pieces engraved with meaningful dates or initials.' },
  { title: 'Luxury Candle Collection', budget: 700, emotion: '8/10', personalization: 'Low', description: 'Soy wax candles with premium cotton wicks and bespoke fragrances.' },
  { title: 'Custom Portrait Commission', budget: 900, emotion: '10/10', personalization: 'High', description: 'Commissioned artwork of you two by a talented artist.' },
  { title: 'Engraved Watch or Bracelet', budget: 950, emotion: '9/10', personalization: 'High', description: 'Timeless piece engraved with a meaningful date or message.' },
  { title: 'Premium Date Night Box', budget: 800, emotion: '9/10', personalization: 'Medium', description: 'Curated experience with wine, treats, and planned activities.' },
  { title: 'Personalized Book of Memories', budget: 600, emotion: '10/10', personalization: 'High', description: 'Handmade or printed book telling your unique love story.' },
  { title: 'Couple\'s Spa Kit', budget: 850, emotion: '8/10', personalization: 'Medium', description: 'Massage oils, bath products, and aromatherapy candles for two.' },
];

const remainingGifts = [
  { title: 'Monogrammed Throw Blanket', budget: 550, emotion: '8/10', bestFor: 'Long Distance Couples' },
  { title: 'Premium Fountain Pen Set', budget: 750, emotion: '8/10', bestFor: 'Professional Partners' },
  { title: 'Customized Playlist Vinyl', budget: 650, emotion: '9/10', bestFor: 'Music Lovers' },
  { title: 'Leather Journal', budget: 500, emotion: '8/10', bestFor: 'Thoughtful Partners' },
  { title: 'Engraved Picture Frame', budget: 400, emotion: '8/10', bestFor: 'Memory Keepers' },
  { title: 'Cologne/Perfume Set', budget: 800, emotion: '7/10', bestFor: 'Everyday Luxury' },
  { title: 'Couple\'s Experience Voucher', budget: 1000, emotion: '9/10', bestFor: 'Adventure Couples' },
  { title: 'Personalized Planner', budget: 600, emotion: '8/10', bestFor: 'Organized Partners' },
  { title: 'Artisan Chocolates Hamper', budget: 700, emotion: '7/10', bestFor: 'Sweet Tooth' },
  { title: 'Custom Puzzle of Photo', budget: 500, emotion: '8/10', bestFor: 'Nostalgic Souls' },
  { title: 'Desk Accessories Set', budget: 650, emotion: '7/10', bestFor: 'Work-From-Home' },
  { title: 'Engraved Cufflinks/Studs', budget: 900, emotion: '8/10', bestFor: 'Formal Occasions' },
  { title: 'Watch Strap', budget: 550, emotion: '7/10', bestFor: 'Watch Enthusiasts' },
  { title: 'Personalized Wine Carafe', budget: 650, emotion: '8/10', bestFor: 'Date Night Couples' },
  { title: 'Leather Wallet', budget: 750, emotion: '7/10', bestFor: 'Daily Essential' },
  { title: 'Custom Board Game', budget: 800, emotion: '9/10', bestFor: 'Game Night Lovers' },
  { title: 'Travel Kit', budget: 700, emotion: '8/10', bestFor: 'Travel Bugs' },
  { title: 'Personalized Scarf', budget: 600, emotion: '8/10', bestFor: 'Fashion Forward' },
  { title: 'Home Fragrance Set', budget: 800, emotion: '7/10', bestFor: 'Home Ambiance' },
  { title: 'Engraved Whiskey Glass Set', budget: 700, emotion: '8/10', bestFor: 'Whiskey Lovers' },
  { title: 'Skincare Set', budget: 900, emotion: '7/10', bestFor: 'Self Care' },
  { title: 'Customized Book Jacket', budget: 500, emotion: '8/10', bestFor: 'Book Lovers' },
  { title: 'Headphones', budget: 950, emotion: '7/10', bestFor: 'Audio Lovers' },
  { title: 'Personalized Throw Pillow', budget: 600, emotion: '8/10', bestFor: 'Cozy Couples' },
  { title: 'Gift Box Bundle', budget: 850, emotion: '8/10', bestFor: 'Complete Surprise' },
];

const occasionGifts = [
  { title: 'Birthday Gifts', href: '/gifts/under-1000', excerpt: 'Make their birthday unforgettable with a personalized touch.' },
  { title: 'Anniversary Gifts', href: '/gifts/anniversary-gifts', excerpt: 'Celebrate your journey together with a meaningful keepsake.' },
  { title: 'Valentine Gifts', href: '/gifts/valentines-day-gifts', excerpt: 'Romantic surprises that speak the language of love.' },
  { title: 'Long Distance Gifts', href: '/gifts/soulmate-gifts', excerpt: 'Bridge the miles with gifts that say "I\'m thinking of you."' },
  { title: 'Proposal Gifts', href: '/gifts/proposal-gifts', excerpt: 'Make the moment magical with a gift that complements your question.' },
  { title: 'First Date Gifts', href: '/gifts/under-1000', excerpt: 'Thoughtful gestures that make a lasting first impression.' },
];

const trendingGifts = [
  { title: 'Custom Portraits', description: 'Commissioned art is the #1 trending gift of 2026', popularity: 'Trending' },
  { title: 'Personalized Jewelry', description: 'Engraved pieces remain the most searched category', popularity: 'Popular' },
  { title: 'Memory Books', description: 'Handcrafted love stories are making a comeback', popularity: 'Rising' },
  { title: 'Luxury Candles', description: 'Premium home fragrance experiences are soaring', popularity: 'Trending' },
  { title: 'Experience Gifts', description: 'Couples prefer memories over material items', popularity: 'Growing' },
];

const girlfriendGifts = [
  { title: 'Custom Portrait', description: 'Most Emotional Gift' },
  { title: 'Personalized Jewelry Box', description: 'Timeless Keepsake' },
  { title: 'Luxury Photo Album', description: 'Memory Collection' },
];

const boyfriendGifts = [
  { title: 'Engraved Watch', description: 'Best Seller' },
  { title: 'Leather Wallet', description: 'Daily Essential' },
  { title: 'Experience Voucher', description: 'Adventure Gift' },
];

const howWeChose = [
  { criterion: 'Emotional Impact', detail: 'Does this gift create a genuine emotional response? We prioritize items that spark joy, nostalgia, or connection.' },
  { criterion: 'Personalization Potential', detail: 'Can the gift be tailored to the recipient? Engraving, custom design, and handmade options score highest.' },
  { criterion: 'Build Quality', detail: 'Materials matter. We select leather, wood, quality textiles, and durable finishes that feel substantial.' },
  { criterion: 'Value for Money', detail: 'At ₹1,000 ($12), every rupee should deliver perceived value well beyond the price tag.' },
  { criterion: 'Availability', detail: 'Gifts should be easy to find on major platforms like Amazon India, Flipkart, Etsy, or local artisans.' },
  { criterion: 'Lasting Usefulness', detail: 'The best gifts integrate into daily life—worn, displayed, or used regularly.' },
];

export default function Under1000Page() {
  const allGifts = [...topFeaturedGifts, ...remainingGifts];

  return (
    <main className="min-h-screen bg-emerald-50/30">
      {/* JSON-LD: Organization */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'Organization',
          name: 'LoveVerse', url: 'https://www.myloveverse.com',
          logo: 'https://www.myloveverse.com/logo.png',
          description: 'Premium romantic gift guides and relationship inspiration.',
          foundingDate: '2024', founder: { '@type': 'Person', name: 'LoveVerse Team' },
          sameAs: ['https://www.myloveverse.com']
        })
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'WebSite',
          name: 'LoveVerse', url: 'https://www.myloveverse.com',
          description: 'Premium romantic gift guides, relationship advice, and love tools.',
          publisher: { '@type': 'Organization', name: 'LoveVerse' }
        })
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'CollectionPage',
          name: '35 Romantic Gifts Under ₹1,000', description: 'A curated collection of premium romantic gifts under ₹1,000 ($12) that feel thoughtful and luxurious.',
          url: 'https://www.myloveverse.com/gifts/under-1000',
          isPartOf: { '@type': 'WebSite', name: 'LoveVerse', url: 'https://www.myloveverse.com' },
          about: { '@type': 'Thing', name: 'Romantic Gifts Under ₹1,000' },
          numberOfItems: allGifts.length
        })
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'ImageObject',
          url: '/og/gifts.jpg', width: 1200, height: 630,
          caption: '35 Romantic Gifts Under ₹1,000 (2026) - LoveVerse',
          description: 'Premium romantic gift ideas under ₹1,000'
        })
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
          { '@type': 'Question', name: 'What is the best romantic gift under ₹1,000 ($12)?', acceptedAnswer: { '@type': 'Answer', text: 'At this budget level, focus on quality and personalization. Engraved jewelry, photo albums, and custom art pieces offer luxury feel with emotional depth.' } },
          { '@type': 'Question', name: 'What can I gift my girlfriend under ₹1,000 ($12)?', acceptedAnswer: { '@type': 'Answer', text: 'Personalized jewelry, luxury photo albums, custom portraits, or skincare sets work beautifully. Choose items she\'ll use or display daily.' } },
          { '@type': 'Question', name: 'What can I gift my boyfriend under ₹1,000 ($12)?', acceptedAnswer: { '@type': 'Answer', text: 'Engraved watches, premium wallets, experience vouchers, or custom board games. Focus on items he\'ll use regularly or experiences you\'ll enjoy together.' } },
          { '@type': 'Question', name: 'Is ₹1,000 ($12) enough for a luxury gift?', acceptedAnswer: { '@type': 'Answer', text: 'Absolutely. Luxury isn\'t just price—it\'s craftsmanship, personalization, and presentation. A ₹800 item beautifully wrapped and thoughtfully chosen feels more luxurious than a rushed ₹2,000 purchase.' } },
          { '@type': 'Question', name: 'Where do I find personalized items under ₹1,000?', acceptedAnswer: { '@type': 'Answer', text: 'Etsy, artisan platforms, local jewelers, and premium online retailers. Custom commissions offer the best value—unique items crafted specifically for your partner.' } },
        ]})
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.myloveverse.com' },
          { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://www.myloveverse.com/gifts' },
          { '@type': 'ListItem', position: 3, name: 'Under ₹1000', item: 'https://www.myloveverse.com/gifts/under-1000' },
        ]})
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '35 Romantic Gifts Under ₹1,000 ($12) - LoveVerse Editorial 2026 Guide', description: 'Discover thoughtful romantic gifts under ₹1,000 that feel luxurious and personal. Curated by LoveVerse editors.', author: { '@type': 'Organization', name: 'LoveVerse' }, datePublished: '2026-01-01', dateModified: '2026-07-01' })
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'ItemList', name: '35 Romantic Gifts Under ₹1,000 ($12) That Feel Premium and Thoughtful', description: 'Discover beautiful romantic gifts under ₹1,000 ($12) for girlfriends, boyfriends, and couples. Affordable luxury gift ideas with premium presentation.', numberOfItems: allGifts.length, itemListElement: allGifts.map((gift, index) => ({ '@type': 'ListItem', position: index + 1, name: gift.title })) })
      }} />

      {/* ===== 1. HERO ===== */}
      <section className="relative isolate overflow-hidden min-h-[90vh] flex items-center px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10">
          <SmartImage src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025832/pexels-jill-wellington-1638660-3309877_wkmbve.jpg" alt="Romantic gift background" fill sizes="100vw" className="object-cover" priority variant="hero" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-emerald-950/80 via-emerald-900/60 to-teal-900/60" />
        <div className="mx-auto max-w-6xl w-full relative z-10 pt-24 pb-20">
          <div className="max-w-6xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-emerald-400" />
              <span className="text-emerald-300 text-xs sm:text-sm uppercase tracking-[0.4em] font-medium">LoveVerse Nature Collection</span>
              <div className="h-px w-8 bg-emerald-400" />
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] mb-6 text-white">35 Romantic Gifts Under ₹1,000</h1>
            <p className="text-2xl sm:text-3xl md:text-4xl font-light text-emerald-100 mb-8">Thoughtful Gifts <span className="text-emerald-300">($12)</span></p>
            <div className="flex flex-wrap gap-3 mb-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-5 py-2.5 text-sm text-white/90"><Sparkles aria-hidden="true" className="h-4 w-4 text-emerald-300" /> 35 Handpicked Ideas</span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-5 py-2.5 text-sm text-white/90"><Heart aria-hidden="true" className="h-4 w-4 text-emerald-300" /> For Girlfriend • Boyfriend • Couples</span>
            </div>
            <div className="w-24 h-px bg-gradient-to-r from-emerald-400 to-transparent mb-8" />
            <p className="text-lg sm:text-xl text-white/80 max-w-6xl leading-relaxed font-light">Meaningful Gifts Without Overspending. Discover handpicked, personalized presents that prove thoughtfulness outshines price tags.</p>
          </div>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl">
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 text-center">
              <div className="text-2xl sm:text-3xl font-bold text-emerald-200">35</div>
              <p className="text-xs text-white/60 mt-1 uppercase tracking-wider" aria-hidden="true">Ideas</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 text-center">
              <div className="text-2xl sm:text-3xl font-bold text-emerald-200">₹500-1000</div>
              <p className="text-xs text-white/60 mt-1 uppercase tracking-wider" aria-hidden="true">Price Range</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 text-center">
              <div className="text-2xl sm:text-3xl font-bold text-emerald-200">2026</div>
              <p className="text-xs text-white/60 mt-1 uppercase tracking-wider" aria-hidden="true">Guide</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 text-center">
              <div className="text-2xl sm:text-3xl font-bold text-emerald-200">★ Curated</div>
              <p className="text-xs text-white/60 mt-1 uppercase tracking-wider" aria-hidden="true">Picks</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 2. HOW WE CHOSE ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <span className="inline-block text-[11px] uppercase tracking-[0.45em] text-emerald-600 mb-5 font-semibold">Editorial Process</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight">How We Chose These 35 Gifts</h2>
            <div className="w-16 h-[3px] bg-emerald-600 mx-auto mt-5 rounded-full" />
            <p className="text-lg text-gray-600 mt-6 max-w-6xl mx-auto leading-relaxed">Every gift on this list was evaluated against six criteria to ensure it delivers genuine value and emotional resonance.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {howWeChose.map((item) => (
              <div key={item.criterion} className="flex gap-4 items-start bg-emerald-50/60 rounded-2xl p-5 border border-emerald-100">
                <BadgeCheck aria-hidden="true" className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{item.criterion}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
            <span className="flex items-center gap-2"><Shield aria-hidden="true" className="h-4 w-4 text-emerald-500" /> Reviewed by LoveVerse Editorial Team</span>
            <span className="flex items-center gap-2"><Calendar aria-hidden="true" className="h-4 w-4 text-emerald-500" /> Updated July 2026</span>
            <span className="flex items-center gap-2"><BookOpen aria-hidden="true" className="h-4 w-4 text-emerald-500" /> Research-based Selection</span>
          </div>
        </div>
      </section>

      {/* ===== 3. TOP 10 - GREEN CARDS ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-emerald-50/40">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <span className="inline-block text-[11px] uppercase tracking-[0.45em] text-emerald-600 mb-5 font-semibold">Top Picks</span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight">Top 10 Gifts Under ₹1,000 <span className="text-emerald-500">($12)</span></h2>
            <div className="w-16 h-[3px] bg-emerald-600 mx-auto mt-5 rounded-full" />
            <p className="text-lg text-gray-600 mt-6 max-w-6xl mx-auto leading-relaxed">These handpicked options offer exceptional value, personalization potential, and lasting emotional impact.</p>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {topFeaturedGifts.map((gift, idx) => (
              <div key={gift.title} className="relative group rounded-3xl border border-emerald-200/60 bg-white p-6 sm:p-8 hover:shadow-xl hover:border-emerald-400 transition-all duration-500 overflow-hidden">
                <div className="absolute -top-4 -right-4 text-[120px] sm:text-[140px] font-black text-emerald-100/60 select-none leading-none pointer-events-none" aria-hidden="true">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 flex-1">{gift.title}</h3>
                    <span className="text-2xl sm:text-3xl font-black text-emerald-600/20" aria-hidden="true">0{idx + 1}</span>
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-6 max-w-xl">{gift.description}</p>
                  <div className="flex flex-wrap gap-4 sm:gap-6">
                    <div className="bg-emerald-50 rounded-xl px-4 py-2.5">
                      <PriceTag inr={gift.budget} />
                      <p className="text-gray-500 text-[10px] uppercase tracking-wider">Budget</p>
                    </div>
                    <div className="bg-emerald-50 rounded-xl px-4 py-2.5">
                      <p className="text-emerald-700 font-bold text-lg">{gift.emotion}</p>
                      <p className="text-gray-500 text-[10px] uppercase tracking-wider">Emotion</p>
                    </div>
                    <div className="bg-emerald-50 rounded-xl px-4 py-2.5">
                      <p className="text-emerald-700 font-bold text-lg">{gift.personalization}</p>
                      <p className="text-gray-500 text-[10px] uppercase tracking-wider">Custom</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 4. STORYTELLING - IMAGE LEFT / TEXT RIGHT ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[300px] sm:h-[450px] rounded-3xl overflow-hidden shadow-xl order-2 lg:order-1">
              <SmartImage src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025834/pexels-naresh99-5301351_gm69ow.jpg" alt="Thoughtful romantic gift on display" fill className="object-cover" variant="card" />
            </div>
            <div className="order-1 lg:order-2">
              <span className="inline-block text-[11px] uppercase tracking-[0.45em] text-emerald-700 mb-5 font-semibold">LoveVerse Storytelling</span>
              <h2 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight mb-6">Why Gifts Under ₹1,000 <span className="text-emerald-600">($12)</span> Feel More Personal</h2>
              <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed space-y-4">
                <p className="text-xl text-gray-700 font-medium">The best gifts are rarely the most expensive. At this budget, every purchase requires thought. That thought becomes romance.</p>
                <p>There's a beautiful paradox in gift-giving under ₹1,000 ($12): the budget constraint forces creativity, and creativity breeds meaning. When you can't throw money at a solution, you must invest your heart.</p>
                <p>A ₹500 ($6) leather journal becomes more than paper and binding when you know they've always wanted to write their thoughts. A ₹600 ($7.20) personalized book of memories transcends its physical form because it captures your journey together.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 5. QUOTE + THREE PILLARS ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-emerald-50/60">
        <div className="mx-auto max-w-6xl">
          <div className="bg-emerald-100/60 rounded-3xl p-8 sm:p-12 mb-12 border-l-4 border-emerald-600">
            <Quote aria-hidden="true" className="h-8 w-8 text-emerald-600 mb-4 opacity-60" />
            <p className="text-xl sm:text-2xl text-gray-700 italic font-light leading-relaxed">&ldquo;Luxury at ₹1,000 ($12) isn't an oxymoron—it's a mindset. It's attention to detail. The quality of the leather, the precision of the engraving, the weight of the paper. It's knowing they'll open this gift and feel seen, understood, and cherished.&rdquo;</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { title: 'Quality Materials', desc: 'Leather, wood, quality printing—choose items that feel substantial and will last.', icon: '🎯' },
              { title: 'Meaningful Personalization', desc: 'Engraving, custom design, and tailored details make every gift uniquely theirs.', icon: '✍️' },
              { title: 'Artful Presentation', desc: 'Packaging and heartfelt notes elevate perceived value dramatically.', icon: '🎁' },
            ].map((pillar) => (
              <div key={pillar.title} className="bg-white rounded-2xl p-6 shadow-sm border border-emerald-100">
                <span aria-hidden="true" className="text-2xl mb-3 block">{pillar.icon}</span>
                <h3 className="font-bold text-gray-900 mb-2">{pillar.title}</h3>
                <p className="text-sm text-gray-500">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 6. COMPARISON TABLE ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14">
            <span className="inline-block text-[11px] uppercase tracking-[0.45em] text-emerald-700 mb-5 font-semibold">At a Glance</span>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight">Comparison Table</h2>
            <div className="w-12 h-[3px] bg-emerald-600 mt-5 rounded-full" />
            <p className="text-lg text-gray-600 mt-6 max-w-6xl leading-relaxed">See how top gift categories compare across emotion, quality, and best use cases.</p>
          </div>
          <div className="overflow-x-auto rounded-3xl border border-emerald-200 shadow-sm">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-emerald-50 border-b border-emerald-200">
                  <th className="p-5 text-sm font-bold text-gray-900 uppercase tracking-wider">Gift Type</th>
                  <th className="p-5 text-sm font-bold text-gray-900 uppercase tracking-wider">Emotion Score</th>
                  <th className="p-5 text-sm font-bold text-gray-900 uppercase tracking-wider">Craftsmanship</th>
                  <th className="p-5 text-sm font-bold text-gray-900 uppercase tracking-wider">Best For</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { type: 'Custom Portrait', emotion: '10/10', quality: '9/10', bestFor: 'Anniversary' },
                  { type: 'Personalized Jewelry', emotion: '9/10', quality: '9/10', bestFor: 'Everyday Wear' },
                  { type: 'Photo Album', emotion: '9/10', quality: '8/10', bestFor: 'Preserving Memories' },
                  { type: 'Experience Voucher', emotion: '9/10', quality: '7/10', bestFor: 'Creating Memories' },
                  { type: 'Luxury Candle', emotion: '8/10', quality: '8/10', bestFor: 'Romantic Ambiance' },
                  { type: 'Spa Kit', emotion: '8/10', quality: '8/10', bestFor: 'Relaxation Together' },
                ].map((row) => (
                  <tr key={row.type} className="border-b border-emerald-100 last:border-0 hover:bg-emerald-50/50 transition-colors">
                    <td className="p-5 font-semibold text-gray-900">{row.type}</td>
                    <td className="p-5"><span className="inline-flex items-center gap-1.5 text-emerald-700 font-bold">{row.emotion} <Star aria-hidden="true" className="h-3.5 w-3.5 fill-emerald-500 text-emerald-500" /></span></td>
                    <td className="p-5"><span className="inline-flex items-center gap-1.5 text-emerald-700 font-bold">{row.quality} <Award aria-hidden="true" className="h-3.5 w-3.5 text-emerald-500" /></span></td>
                    <td className="p-5 text-gray-600">{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ===== 7. GIFTS FOR GIRLFRIEND + BOYFRIEND (side-by-side) ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-emerald-50/50">
        <div className="mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl p-8 border border-emerald-100 shadow-sm">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">For Her <span className="text-emerald-600">($12)</span></h2>
              <p className="text-gray-500 text-sm mb-6">Choose pieces that blend elegance with personality.</p>
              <div className="space-y-3">
                {girlfriendGifts.map((idea) => (
                  <div key={idea.title} className="flex gap-3 items-center bg-emerald-50 rounded-xl p-4">
                    <Heart aria-hidden="true" className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">{idea.title}</h4>
                      <p className="text-gray-500 text-sm">{idea.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-3xl p-8 border border-emerald-100 shadow-sm">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">For Him <span className="text-emerald-600">($12)</span></h2>
              <p className="text-gray-500 text-sm mb-6">Choose items he'll use daily or experiences you'll share.</p>
              <div className="space-y-3">
                {boyfriendGifts.map((idea) => (
                  <div key={idea.title} className="flex gap-3 items-center bg-emerald-50 rounded-xl p-4">
                    <Gift aria-hidden="true" className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">{idea.title}</h4>
                      <p className="text-gray-500 text-sm">{idea.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 8. 25 MORE CARDS ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <span className="inline-block text-[11px] uppercase tracking-[0.45em] text-emerald-700 mb-5 font-semibold">Complete Collection</span>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight">25 More Ideas Under ₹1,000 <span className="text-emerald-600">($12)</span></h2>
            <div className="w-12 h-[3px] bg-emerald-600 mx-auto mt-5 rounded-full" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {remainingGifts.map((gift) => (
              <div key={gift.title} className="group relative rounded-2xl border border-emerald-200 bg-white p-5 hover:border-emerald-400 hover:shadow-lg transition-all duration-300 cursor-default">
                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-emerald-700 transition-colors">{gift.title}</h3>
                <div className="mb-3"><PriceTag inr={gift.budget} /></div>
                <div className="flex items-center gap-1 text-xs text-amber-500 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} aria-hidden="true" className={`h-3 w-3 ${i < parseInt(gift.emotion[0]) ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`} />
                  ))}
                  <span className="text-gray-400 ml-1">Score</span>
                </div>
                <div className="border-t border-emerald-100 pt-3 mt-3">
                  <p className="text-xs text-gray-500"><span className="font-medium text-gray-700">For:</span> {gift.bestFor}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 9. TRENDS ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-emerald-50/30">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-3 mb-3">
            <TrendingUp aria-hidden="true" className="h-5 w-5 text-emerald-600" />
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Trending In 2026</h2>
          </div>
          <p className="text-gray-500 mb-12 max-w-6xl leading-relaxed">These gift categories are gaining popularity this year.</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {trendingGifts.map((item) => (
              <div key={item.title} className="rounded-2xl border border-emerald-200 bg-white p-6 hover:border-emerald-400 hover:shadow-lg transition-all duration-300">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700 mb-4">
                  <Calendar aria-hidden="true" className="h-3 w-3" /> {item.popularity}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 10. OCCASIONS (no images - reduces image count) ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Gifts By Occasion</h2>
          <p className="text-gray-500 mb-12 max-w-6xl leading-relaxed">Find the perfect gift for every special moment.</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {occasionGifts.map((occasion) => (
              <Link key={occasion.title} href={occasion.href} className="group rounded-2xl border border-emerald-200 bg-white p-6 hover:border-emerald-400 hover:shadow-md transition-all">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-emerald-700 transition-colors">{occasion.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{occasion.excerpt}</p>
                <span className="inline-flex items-center gap-1 text-emerald-600 text-sm font-medium mt-3 group-hover:gap-2 transition-all">Explore <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 11. USA SEO - Buying Guides ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-emerald-50/40 border-t border-emerald-100">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Where to Buy</h2>
          <p className="text-gray-500 mb-12 max-w-6xl leading-relaxed">Whether you're shopping in India or the USA, here are the best places to find these thoughtful gifts.</p>
          <div className="grid sm:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-6 border border-emerald-200 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2"><span className="text-2xl" aria-hidden="true">🇮🇳</span> Buying in India</h3>
              <ul className="space-y-3">
                {['Amazon India', 'Flipkart', 'Archies', 'Miniso', 'Crossword Books'].map((store) => (
                  <li key={store} className="flex items-center gap-3 text-gray-600 text-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                    {store}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-gray-400 mt-4">Prices in ₹. Free delivery available on most items.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-emerald-200 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2"><span className="text-2xl" aria-hidden="true">🇺🇸</span> Buying in USA</h3>
              <ul className="space-y-3">
                {['Amazon', 'Etsy', 'Target', 'Walmart', 'Hallmark', 'Uncommon Goods'].map((store) => (
                  <li key={store} className="flex items-center gap-3 text-gray-600 text-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                    {store}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-gray-400 mt-4">Prices around $12. Many items ship internationally.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 12. PEOPLE ALSO SEARCH FOR ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-emerald-100">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-3 mb-8">
            <Search aria-hidden="true" className="h-5 w-5 text-emerald-600" />
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">People Also Search For</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              { text: 'Gifts For Girlfriend', href: '/gifts/gifts-for-girlfriend' },
              { text: 'Gifts For Boyfriend', href: '/gifts/gifts-for-boyfriend' },
              { text: 'Anniversary Gifts', href: '/gifts/anniversary-gifts' },
              { text: 'Personalized Gifts', href: '/gifts/personalized-romantic-gifts' },
              { text: 'Date Night Ideas', href: '/gifts/experience-gifts-for-couples' },
              { text: 'Proposal Ideas', href: '/proposal-ideas' },
              { text: 'Romantic Date Ideas', href: '/travel/romantic-destinations' },
              { text: 'Anniversary Quotes', href: '/quotes' },
              { text: 'Love Letters', href: '/love-letters' },
              { text: 'Gift Finder', href: '/gift-finder' },
              { text: 'Birthday Wishes', href: '/messages' },
              { text: 'Love Calculator', href: '/love-games/love-calculator' },
            ].map((item) => (
              <Link key={item.text} href={item.href} className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-5 py-3 text-sm font-medium text-gray-700 hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-700 transition-all shadow-sm">
                <Search aria-hidden="true" className="h-3.5 w-3.5 text-emerald-400" /> {item.text}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 13. FAQ (LAZY) ===== */}
      <FAQSection />

      {/* ===== 14. RELATED GUIDES (LAZY) ===== */}
      <RelatedSection />

      {/* ===== 15. CTA ===== */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-[200px] font-black text-emerald-200 select-none" aria-hidden="true">LV</div>
          <div className="absolute bottom-10 right-10 text-[200px] font-black text-emerald-200 select-none" aria-hidden="true">26</div>
        </div>
        <div className="mx-auto max-w-6xl text-center relative z-10">
          <p className="text-xs uppercase tracking-[0.4em] text-emerald-300 mb-6 font-medium">LoveVerse Editorial</p>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-tight mb-8">Luxury isn't about the price. It's about how thoughtfully you choose.</h2>
          <p className="text-lg sm:text-xl lg:text-2xl leading-relaxed max-w-6xl mx-auto text-emerald-100 font-light">At ₹1,000 ($12), you can afford to be intentional.</p>
          <div className="grid sm:grid-cols-3 gap-4 max-w-4xl mx-auto mt-12 mb-12">
            <div className="rounded-2xl border border-emerald-200/20 bg-white/5 backdrop-blur-sm p-5">
              <p className="text-2xl font-bold text-emerald-200">₹900</p>
              <p className="text-emerald-300 text-sm mt-1">($10.80) Portrait becomes priceless</p>
            </div>
            <div className="rounded-2xl border border-emerald-200/20 bg-white/5 backdrop-blur-sm p-5">
              <p className="text-2xl font-bold text-emerald-200">₹750</p>
              <p className="text-emerald-300 text-sm mt-1">($9) Album outshines price</p>
            </div>
            <div className="rounded-2xl border border-emerald-200/20 bg-white/5 backdrop-blur-sm p-5">
              <p className="text-2xl font-bold text-emerald-200">₹800</p>
              <p className="text-emerald-300 text-sm mt-1">($9.60) Personalized becomes favorite</p>
            </div>
          </div>
          <p className="text-emerald-200/80 font-light mb-10 max-w-6xl mx-auto">And that intentionality is what truly feels luxurious.</p>
          <Link href="/gifts" className="inline-flex items-center justify-center rounded-full border-2 border-emerald-200 bg-emerald-600 px-8 py-4 text-lg font-semibold text-white shadow-xl shadow-emerald-500/30 transition hover:bg-emerald-500 hover:border-emerald-300 hover:scale-105 active:scale-95">
            Explore All Gift Guides <ArrowRight aria-hidden="true" className="ml-3 h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* ═══ GIFT FINDER (LAZY) ═══ */}
      <GiftFinderLazy />
    </main>
  );
}