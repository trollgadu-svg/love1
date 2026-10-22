
import GiftDecisionNotes from "@/components/gifts/GiftDecisionNotes";
import { Metadata } from 'next'
import { SmartImage } from '@/components/ui/SmartImage';
import Link from 'next/link';
import { Heart, Gift, Sparkles, ArrowRight, Star, Award, TrendingUp, Search, Calendar, Quote, BookOpen, Shield, BadgeCheck } from 'lucide-react';
import { inrToUsd } from '@/utils/currency';

import { FAQSection, RelatedSection, GiftFinderLazy } from './lazy-sections-wrapper'

export const metadata: Metadata = {
  title: '35 Best Gifts Under ₹1,000 (2026): Unique & Thoughtful Ideas | LoveVerse',
  description: 'Discover 35 of the best gifts under ₹1,000 in 2026, including unique, useful, creative and thoughtful gift ideas for couples, friends, family and anyone on your list.',
  alternates: {
    canonical: 'https://www.myloveverse.com/gifts/under-1000',
  },
  openGraph: {
    title: '35 Best Gifts Under ₹1,000 (2026)',
    description: 'Discover 35 of the best gifts under ₹1,000 in 2026, including unique, useful, creative and thoughtful gift ideas for couples, friends, family and anyone on your list.',
    url: 'https://www.myloveverse.com/gifts/under-1000',
    type: 'website',
    siteName: 'LoveVerse',
    images: [
      {
        url: '/og/gifts.jpg',
        width: 1200,
        height: 630,
        alt: '35 Best Gifts Under ₹1,000 (2026)',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '35 Best Gifts Under ₹1,000 (2026): Unique & Thoughtful Ideas | LoveVerse',
    description: 'Discover 35 of the best gifts under ₹1,000 in 2026, including unique, useful, creative and thoughtful gift ideas for couples, friends, family and anyone on your list.',
    images: ['/og/gifts.jpg'],
  },
};

const PriceTag = ({ inr, size = 'lg' }: { inr: number; size?: 'sm' | 'lg' }) => (
  <span className={`flex items-baseline gap-1.5`}>
    <span className={`${size === 'sm' ? 'text-emerald-700 font-bold text-base' : 'text-emerald-700 font-bold text-lg'}`}>₹{inr.toLocaleString()}</span>
    <span className={`${size === 'sm' ? 'text-gray-400 text-[10px]' : 'text-gray-400 text-xs'} font-medium`}>(${inrToUsd(inr)})</span>
  </span>
);

const topFeaturedGifts = [
  { title: 'Wooden Keepsake Box', budget: 800, emotion: '9/10', personalization: 'High', description: 'A compact box for letters, photos, and small treasures that feels thoughtful and practical.' },
  { title: 'Photo Story Album', budget: 750, emotion: '9/10', personalization: 'High', description: 'A premium album for memorable moments, personal notes, and everyday keepsakes.' },
  { title: 'Aromatherapy Diffuser Set', budget: 600, emotion: '8/10', personalization: 'Medium', description: 'A calming home essential with a clean design and easy daily use.' },
  { title: 'Minimal Couple Bracelet', budget: 950, emotion: '9/10', personalization: 'High', description: 'A sleek, everyday accessory with a subtle personal touch.' },
  { title: 'Premium Candle Collection', budget: 700, emotion: '8/10', personalization: 'Low', description: 'High-quality candles in elegant packaging for cozy routines and giftable moments.' },
  { title: 'Sketch Portrait Print', budget: 900, emotion: '10/10', personalization: 'High', description: 'A custom illustration or portrait-style print that feels personal and memorable without being overly niche.' },
  { title: 'Leather Watch Strap', budget: 950, emotion: '9/10', personalization: 'High', description: 'A stylish upgrade that feels premium and useful for daily wear.' },
  { title: 'Curated Evening Box', budget: 800, emotion: '9/10', personalization: 'Medium', description: 'A thoughtful bundle of small daily luxuries for an easy, memorable surprise.' },
  { title: 'Memory Journal', budget: 600, emotion: '10/10', personalization: 'High', description: 'A well-made journal with space for thoughts, plans, and meaningful moments.' },
  { title: 'Spa Recovery Kit', budget: 850, emotion: '8/10', personalization: 'Medium', description: 'A care-focused set with practical essentials for stress-free downtime.' },
];

const remainingGifts = [
  { title: 'Soft Throw Blanket', budget: 550, emotion: '8/10', bestFor: 'Cozy Home Setup' },
  { title: 'Fountain Pen Set', budget: 750, emotion: '8/10', bestFor: 'Desk Essentials' },
  { title: 'Vinyl Playlist Record', budget: 650, emotion: '9/10', bestFor: 'Music Lovers' },
  { title: 'Leather Journal', budget: 500, emotion: '8/10', bestFor: 'Thoughtful Gifting' },
  { title: 'Photo Frame Set', budget: 400, emotion: '8/10', bestFor: 'Memory Keepers' },
  { title: 'Perfume Set', budget: 800, emotion: '7/10', bestFor: 'Daily Fragrance' },
  { title: 'Weekend Travel Kit', budget: 1000, emotion: '9/10', bestFor: 'Frequent Travellers' },
  { title: 'Daily Planner', budget: 600, emotion: '8/10', bestFor: 'Organized Folks' },
  { title: 'Artisan Chocolate Box', budget: 700, emotion: '7/10', bestFor: 'Sweet Treats' },
  { title: 'Puzzle Gift Set', budget: 500, emotion: '8/10', bestFor: 'Quiet Evenings' },
  { title: 'Desk Accessories Set', budget: 650, emotion: '7/10', bestFor: 'Work-From-Home' },
  { title: 'Classic Cufflinks', budget: 900, emotion: '8/10', bestFor: 'Formal Occasions' },
  { title: 'Premium Watch Strap', budget: 550, emotion: '7/10', bestFor: 'Wearable Style' },
  { title: 'Glass Bottle Set', budget: 650, emotion: '8/10', bestFor: 'Home Bar Setup' },
  { title: 'Leather Wallet', budget: 750, emotion: '7/10', bestFor: 'Daily Essential' },
  { title: 'Board Game', budget: 800, emotion: '9/10', bestFor: 'Game Night Lovers' },
  { title: 'Travel Organizer', budget: 700, emotion: '8/10', bestFor: 'Travel Bugs' },
  { title: 'Soft Scarf', budget: 600, emotion: '8/10', bestFor: 'Cold-Weather Style' },
  { title: 'Home Fragrance Set', budget: 800, emotion: '7/10', bestFor: 'Home Ambiance' },
  { title: 'Whiskey Glass Set', budget: 700, emotion: '8/10', bestFor: 'Whiskey Lovers' },
  { title: 'Skincare Set', budget: 900, emotion: '7/10', bestFor: 'Self Care' },
  { title: 'Book Sleeve', budget: 500, emotion: '8/10', bestFor: 'Book Lovers' },
  { title: 'Wireless Headphones', budget: 950, emotion: '7/10', bestFor: 'Audio Lovers' },
  { title: 'Throw Pillow Set', budget: 600, emotion: '8/10', bestFor: 'Cozy Living' },
  { title: 'Gift Box Bundle', budget: 850, emotion: '8/10', bestFor: 'Complete Surprise' },
];

const occasionGifts = [
  { title: 'Gift Ideas for Shared Moments', href: '/gifts/under-1000', excerpt: 'Thoughtful ideas for everyday appreciation, small celebrations, and memorable extras.' },
  { title: 'Gift Ideas for Friends', href: '/gifts/under-1000', excerpt: 'Budget-friendly picks that feel personal, useful, and easy to enjoy.' },
  { title: 'Gift Ideas for Family', href: '/gifts/under-1000', excerpt: 'Useful and uplifting choices for parents, siblings, and close relatives.' },
  { title: 'Everyday Useful Gifts', href: '/gifts/under-1000', excerpt: 'Simple, practical, and meaningful items that fit daily life beautifully.' },
  { title: 'Creative Budget Picks', href: '/gifts/under-1000', excerpt: 'Smart, fun gifts that deliver strong value without overspending.' },
  { title: 'Work-Friendly Gift Ideas', href: '/gifts/under-1000', excerpt: 'Desk and lifestyle items that feel polished, practical, and thoughtful.' },
];

const trendingGifts = [
  { title: 'Custom Prints', description: 'Custom art remains a standout budget-friendly favorite', popularity: 'Trending' },
  { title: 'Useful Accessories', description: 'Everyday essentials still win for practical gifting', popularity: 'Popular' },
  { title: 'Memory Keepsakes', description: 'Thoughtful keepsakes are rising in demand for meaningful gifting', popularity: 'Rising' },
  { title: 'Premium Home Fragrance', description: 'Home and self-care items continue to be top sellers', popularity: 'Trending' },
  { title: 'Budget-Friendly Bundles', description: 'Curated gift sets deliver strong perceived value at this price point', popularity: 'Growing' },
];

const sharedMomentGifts = [
  { title: 'Photo Story Album', description: 'Thoughtful and personal' },
  { title: 'Wooden Keepsake Box', description: 'Keepsake favorite' },
  { title: 'Aromatherapy Set', description: 'Relaxing everyday gift' },
];

const everydayGiftIdeas = [
  { title: 'Leather Watch Strap', description: 'Stylish upgrade' },
  { title: 'Leather Wallet', description: 'Practical everyday pick' },
  { title: 'Travel Organizer', description: 'Useful and portable' },
];

const howWeChose = [
  { criterion: 'Emotional Impact', detail: 'Does this gift feel thoughtful and memorable? We prioritize items that create a genuine reaction.' },
  { criterion: 'Usefulness', detail: 'The best gifts fit everyday life—whether at home, work, travel, or self-care.' },
  { criterion: 'Build Quality', detail: 'Materials matter. We favor durable finishes, reliable fabrics, and well-made essentials.' },
  { criterion: 'Value for Money', detail: 'At ₹1,000, every rupee should deliver real perceived value without overspending.' },
  { criterion: 'Availability', detail: 'Gifts should be easy to source from Amazon India, Flipkart, Etsy, or local retailers.' },
  { criterion: 'Lasting Appeal', detail: 'The strongest choices stay useful, display-worthy, or easy to enjoy over time.' },
];

export default function Under1000Page() {
  const allGifts = [...topFeaturedGifts, ...remainingGifts];

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.10),transparent_22%),linear-gradient(180deg,#f1fdf9_0%,#ffffff_36%,#f6faf8_100%)] text-slate-900">
      {/* JSON-LD: Organization */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'Organization',
          name: 'LoveVerse', url: 'https://www.myloveverse.com',
          logo: 'https://www.myloveverse.com/logo.png',
          description: 'Budget gift guides, thoughtful picks, and useful ideas for everyday gifting.',
          foundingDate: '2024', founder: { '@type': 'Person', name: 'LoveVerse Team' },
          sameAs: ['https://www.myloveverse.com']
        })
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'WebSite',
          name: 'LoveVerse', url: 'https://www.myloveverse.com',
          description: 'Budget gift guides, gifting inspiration, and practical ideas for thoughtful shopping.',
          publisher: { '@type': 'Organization', name: 'LoveVerse' }
        })
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'CollectionPage',
          name: '35 Best Gifts Under ₹1,000', description: 'A curated list of the best gifts under ₹1,000 in 2026, including unique, useful, creative, and thoughtful ideas.',
          url: 'https://www.myloveverse.com/gifts/under-1000',
          isPartOf: { '@type': 'WebSite', name: 'LoveVerse', url: 'https://www.myloveverse.com' },
          about: { '@type': 'Thing', name: 'Gifts Under ₹1,000' },
          numberOfItems: allGifts.length
        })
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'ImageObject',
          url: '/og/gifts.jpg', width: 1200, height: 630,
          caption: '35 Best Gifts Under ₹1,000 (2026) - LoveVerse',
          description: 'Best gifts under ₹1,000 in 2026 for couples, friends, family and everyday gifting.'
        })
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
          { '@type': 'Question', name: 'What are the best gifts under ₹1,000?', acceptedAnswer: { '@type': 'Answer', text: 'The best gifts under ₹1,000 combine usefulness, quality, and thoughtful presentation. Practical accessories, premium home essentials, and curated bundles usually perform best.' } },
          { '@type': 'Question', name: 'What are some unique gifts under ₹1,000?', acceptedAnswer: { '@type': 'Answer', text: 'Unique gifts under ₹1,000 include custom prints, memory albums, premium home fragrance sets, quality organizers, and well-made desk accessories.' } },
          { '@type': 'Question', name: 'What can I gift someone under ₹1,000?', acceptedAnswer: { '@type': 'Answer', text: 'A thoughtful gift under ₹1,000 can be practical or sentimental. Good examples include journals, travel organizers, fragrance sets, wallets, and carefully packaged everyday essentials.' } },
          { '@type': 'Question', name: 'What are useful gifts under ₹1,000?', acceptedAnswer: { '@type': 'Answer', text: 'Useful gifts under ₹1,000 are often the strongest choices because they fit into real life. Wallets, planners, organizers, fragrance sets, and desk items are especially reliable.' } },
          { '@type': 'Question', name: 'What are creative gifts under ₹1,000?', acceptedAnswer: { '@type': 'Answer', text: 'Creative gifts under ₹1,000 focus on presentation, memory, or function. A curated evening box, photo album, custom print, or premium home item can feel distinctive without losing practicality.' } },
          { '@type': 'Question', name: 'What can I gift a couple under ₹1,000?', acceptedAnswer: { '@type': 'Answer', text: 'For couples, practical and thoughtful gifts work best. Try a curated evening box, home fragrance set, memory album, board game, or cozy home accessory with a clean premium finish.' } },
          { '@type': 'Question', name: 'What are good gifts under ₹1,000 for friends?', acceptedAnswer: { '@type': 'Answer', text: 'Good gifts under ₹1,000 for friends usually balance usefulness and charm. Travel organizers, fragrance sets, journals, practical desk accessories, and polished everyday items all work well.' } },
          { '@type': 'Question', name: 'Where can I find gifts under ₹1,000 in India?', acceptedAnswer: { '@type': 'Answer', text: 'You can find strong options on Amazon India, Flipkart, Etsy, local artisan stores, and life-style retailers. Focus on quality, presentation, and usefulness for the best value.' } },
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
        __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '35 Best Gifts Under ₹1,000 (2026) - LoveVerse Editorial Guide', description: 'Discover 35 of the best gifts under ₹1,000 in 2026, including unique, useful, creative and thoughtful gift ideas for everyday gifting.', author: { '@type': 'Organization', name: 'LoveVerse' }, datePublished: '2026-01-01', dateModified: '2026-07-01' })
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'ItemList', name: '35 Best Gifts Under ₹1,000', description: 'A practical list of the best gifts under ₹1,000, including useful, creative, and thoughtful ideas for couples, friends, and family.', numberOfItems: allGifts.length, itemListElement: allGifts.map((gift, index) => ({ '@type': 'ListItem', position: index + 1, name: gift.title })) })
      }} />

      {/* ===== 1. HERO ===== */}
      <section className="relative isolate overflow-hidden min-h-[90vh] flex items-center px-4 shadow-[0_40px_90px_-50px_rgba(5,36,29,0.8)] sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10">
          <SmartImage src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025832/pexels-jill-wellington-1638660-3309877_wkmbve.jpg" alt="Budget gift inspiration background" fill sizes="100vw" className="object-cover" priority variant="hero" />
        </div>
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-emerald-950/85 via-emerald-900/72 to-teal-900/68" />
        <div className="mx-auto max-w-6xl w-full relative z-10 pt-24 pb-20">
          <div className="max-w-6xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-emerald-400" />
              <span className="text-emerald-300 text-xs sm:text-sm uppercase tracking-[0.4em] font-medium">LoveVerse Nature Collection</span>
              <div className="h-px w-8 bg-emerald-400" />
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] mb-6 text-white">35 Best Gifts Under ₹1,000 in 2026</h1>
            <p className="text-2xl sm:text-3xl md:text-4xl font-light text-emerald-100 mb-8">Unique, Useful & Thoughtful Picks <span className="text-emerald-300">($12)</span></p>
            <div className="flex flex-wrap gap-3 mb-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-5 py-2.5 text-sm text-white/90"><Sparkles aria-hidden="true" className="h-4 w-4 text-emerald-300" /> 35 Handpicked Ideas</span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-5 py-2.5 text-sm text-white/90"><Heart aria-hidden="true" className="h-4 w-4 text-emerald-300" /> For Couples • Friends • Family</span>
            </div>
            <div className="w-24 h-px bg-linear-to-r from-emerald-400 to-transparent mb-8" />
            <p className="text-lg sm:text-xl text-white/80 max-w-6xl leading-relaxed font-light">Budget-friendly gifts that feel thoughtful, practical, and worth gifting—without drifting away from the under-₹1,000 buying intent.</p>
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
            <div className="w-16 h-0.75 bg-emerald-600 mx-auto mt-5 rounded-full" />
            <p className="text-lg text-gray-600 mt-6 max-w-6xl mx-auto leading-relaxed">Every gift on this list was evaluated against six practical criteria to ensure it feels useful, thoughtful, and genuinely worth the budget.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {howWeChose.map((item) => (
              <div key={item.criterion} className="flex gap-4 items-start rounded-3xl border border-emerald-100 bg-linear-to-br from-emerald-50 via-white to-teal-50 p-5 shadow-[0_20px_45px_-35px_rgba(12,74,110,0.7)]">
                <BadgeCheck aria-hidden="true" className="h-6 w-6 text-emerald-600 shrink-0 mt-0.5" />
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
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight">Best Gifts Under ₹1,000 <span className="text-emerald-500">($12)</span></h2>
            <div className="w-16 h-0.75 bg-emerald-600 mx-auto mt-5 rounded-full" />
            <p className="text-lg text-gray-600 mt-6 max-w-6xl mx-auto leading-relaxed">These handpicked options offer the strongest mix of value, daily usefulness, and strong gifting appeal under a modest budget.</p>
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
            <div className="relative h-75 sm:h-112.5 rounded-3xl overflow-hidden shadow-xl order-2 lg:order-1">
              <SmartImage src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025834/pexels-naresh99-5301351_gm69ow.jpg" alt="Thoughtful budget gift on display" fill className="object-cover" variant="card" />
            </div>
            <div className="order-1 lg:order-2">
              <span className="inline-block text-[11px] uppercase tracking-[0.45em] text-emerald-700 mb-5 font-semibold">LoveVerse Storytelling</span>
              <h2 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight mb-6">Why Gifts Under ₹1,000 <span className="text-emerald-600">($12)</span> Feel So Good</h2>
              <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed space-y-4">
                <p className="text-xl text-gray-700 font-medium">The best gifts are rarely the most expensive. At this budget, every purchase needs to be thoughtful, useful, and easy to appreciate.</p>
                <p>That limit pushes you toward smart choices: practical essentials, memorable keepsakes, and well-made items that feel elevated without being overindulgent.</p>
                <p>A ₹500 journal, a quality desk item, or a carefully chosen home fragrance set can feel more memorable than a higher-priced but generic option because it fits real life and genuine taste.</p>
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
            <p className="text-xl sm:text-2xl text-gray-700 italic font-light leading-relaxed">&ldquo;A good gift under ₹1,000 does not need to be loud or expensive. It just needs to be useful, well-made, and chosen with attention. That is what makes it memorable.&rdquo;</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { title: 'Quality Materials', desc: 'Leather, wood, glass, and quality fabrics create a stronger feel without a higher price tag.', icon: '🎯' },
              { title: 'Thoughtful Fit', desc: 'The best gift matches the recipient’s life, taste, and everyday habits.', icon: '✍️' },
              { title: 'Good Presentation', desc: 'Packaging and a simple note make a modest gift feel more elevated and memorable.', icon: '🎁' },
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
            <div className="w-12 h-0.75 bg-emerald-600 mt-5 rounded-full" />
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
                  { type: 'Custom Print', emotion: '10/10', quality: '9/10', bestFor: 'Personal Keepsakes' },
                  { type: 'Leather Accessory', emotion: '9/10', quality: '9/10', bestFor: 'Everyday Wear' },
                  { type: 'Photo Album', emotion: '9/10', quality: '8/10', bestFor: 'Memory Collection' },
                  { type: 'Travel Organizer', emotion: '9/10', quality: '7/10', bestFor: 'Frequent Travellers' },
                  { type: 'Home Fragrance', emotion: '8/10', quality: '8/10', bestFor: 'Cozy Spaces' },
                  { type: 'Self-Care Kit', emotion: '8/10', quality: '8/10', bestFor: 'Daily Reset' },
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

      {/* ===== 7. GIFTS FOR DIFFERENT PEOPLE ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-emerald-50/50">
        <div className="mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl p-8 border border-emerald-100 shadow-sm">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Best for Shared Moments <span className="text-emerald-600">($12)</span></h2>
              <p className="text-gray-500 text-sm mb-6">Useful, memorable, and easy to enjoy in everyday life.</p>
              <div className="space-y-3">
                {sharedMomentGifts.map((idea) => (
                  <div key={idea.title} className="flex gap-3 items-center bg-emerald-50 rounded-xl p-4">
                    <Heart aria-hidden="true" className="h-5 w-5 text-emerald-600 shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">{idea.title}</h4>
                      <p className="text-gray-500 text-sm">{idea.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-3xl p-8 border border-emerald-100 shadow-sm">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Best for Everyday Giving <span className="text-emerald-600">($12)</span></h2>
              <p className="text-gray-500 text-sm mb-6">Practical and polished gifts with strong value.</p>
              <div className="space-y-3">
                {everydayGiftIdeas.map((idea) => (
                  <div key={idea.title} className="flex gap-3 items-center bg-emerald-50 rounded-xl p-4">
                    <Gift aria-hidden="true" className="h-5 w-5 text-emerald-600 shrink-0" />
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
            <div className="w-12 h-0.75 bg-emerald-600 mx-auto mt-5 rounded-full" />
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

      {/* ===== 10. PEOPLE / USE CASES ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Gifts Under ₹1,000 for Different People</h2>
          <p className="text-gray-500 mb-12 max-w-6xl leading-relaxed">Great budget gifts often work best when they fit the relationship, the routine, and the recipient’s habits.</p>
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
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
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
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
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
              { text: 'Gifts Under ₹500', href: '/gifts/under-500' },
              { text: 'Gifts Under ₹2,000', href: '/gifts/under-2000' },
              { text: 'Gifts Under ₹5,000', href: '/gifts/under-5000' },
              { text: 'Gifts Under ₹10,000', href: '/gifts/under-10000' },
              { text: 'Unique Gifts Under ₹1,000', href: '/gifts/under-1000' },
              { text: 'Useful Gifts Under ₹1,000', href: '/gifts/under-1000' },
              { text: 'Creative Gifts Under ₹1,000', href: '/gifts/under-1000' },
              { text: 'Gift Finder', href: '/gift-finder' },
              { text: 'Best Budget Gift Ideas', href: '/gifts/under-1000' },
              { text: 'Thoughtful Gifts Under ₹1,000', href: '/gifts/under-1000' },
              { text: 'Gift Ideas for Friends', href: '/gifts/under-1000' },
              { text: 'Gift Ideas for Family', href: '/gifts/under-1000' },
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
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-linear-to-r from-emerald-950 via-emerald-900 to-teal-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-[200px] font-black text-emerald-200 select-none" aria-hidden="true">LV</div>
          <div className="absolute bottom-10 right-10 text-[200px] font-black text-emerald-200 select-none" aria-hidden="true">26</div>
        </div>
        <div className="mx-auto max-w-6xl text-center relative z-10">
          <p className="text-xs uppercase tracking-[0.4em] text-emerald-300 mb-6 font-medium">LoveVerse Editorial</p>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-tight mb-8">Thoughtful gifting isn't about the price. It's about how well you choose.</h2>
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
              <p className="text-emerald-300 text-sm mt-1">($9.60) Well-chosen pick stands out</p>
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
    <GiftDecisionNotes category="under-1000" /></main>
  );
}