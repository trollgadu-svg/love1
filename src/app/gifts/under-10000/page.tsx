
import GiftDecisionNotes from "@/components/gifts/GiftDecisionNotes";
import { Metadata } from 'next'
import { SmartImage } from '@/components/ui/SmartImage';
import Link from 'next/link';
import { Heart, Gift, Sparkles, ArrowRight, Star, Award, TrendingUp, Calendar, Search, Quote } from 'lucide-react';
import { inrToUsd } from '@/utils/currency';
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';
import { EEATSection } from '@/components/gifts/under-10000/EEATSection';
import { HowToChooseSection } from '@/components/gifts/under-10000/HowToChooseSection';
import { RetailerSection } from '@/components/gifts/under-10000/RetailerSection';
import {
  topFeaturedGifts, remainingGifts, comparisonCards, occasionGifts,
  trendingGifts, girlfriendIdeas, boyfriendIdeas, internalLinks,
  faqData, heroStats, searchLinks,
} from '@/data/under-10000/giftData';

const ogTitle = "35 Best Romantic Gifts Under ₹10,000 (2026) | Luxury Gift Ideas | LoveVerse";
const metaDescription = 'Discover 35+ ultimate luxury romantic gifts under ₹10,000 ($120) featuring fine jewelry, Swiss watches, bespoke experiences, and heirloom-quality pieces for couples. Curated by LoveVerse editors.';

export const metadata: Metadata = {
  title: ogTitle,
  description: metaDescription,
  keywords: 'romantic gifts under 10000, luxury gifts under 10000, premium romantic gifts, high-end gifts for couples, investment gift ideas, romantic gifts under $120, luxury gifts under $120',
  alternates: {
    canonical: "https://www.myloveverse.com/gifts/under-10000",
  },
  openGraph: {
    title: ogTitle,
    description: metaDescription,
    url: "https://www.myloveverse.com/gifts/under-10000",
    type: "website",
    siteName: "LoveVerse",
    images: [
      {
        url: "/og/gifts.jpg",
        width: 1200,
        height: 630,
        alt: "35 Best Romantic Gifts Under ₹10,000 (2026) | Luxury Gift Ideas | LoveVerse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: ogTitle,
    description: metaDescription,
    images: ["/og/gifts.jpg"],
  },
};

const PriceTag = ({ inr }: { inr: number }) => (
  <span className="flex items-baseline gap-1.5">
    <span className="text-gray-900 font-bold text-lg">₹{inr.toLocaleString()}</span>
    <span className="text-gray-500 text-xs font-medium">(${inrToUsd(inr)})</span>
  </span>
);

export default function Under10000Page() {
  const allGifts = [...topFeaturedGifts, ...remainingGifts];
  const currentUrl = "https://www.myloveverse.com/gifts/under-10000";

  return (
    <main className="min-h-screen bg-[#0B0B0F]">
      {/* ===== STRUCTURED DATA: WebPage + CollectionPage + Organization ===== */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': currentUrl,
          url: currentUrl,
          name: ogTitle,
          description: metaDescription,
          isPartOf: { '@id': 'https://www.myloveverse.com/#website' },
          about: { '@type': 'Thing', name: 'Ultimate Luxury Romantic Gifts Under ₹10,000' },
          author: { '@type': 'Organization', name: 'LoveVerse', url: 'https://www.myloveverse.com/about' },
          datePublished: '2026-01-01',
          dateModified: '2026-06-01',
          breadcrumb: { '@id': `${currentUrl}#breadcrumb` },
        })
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          '@id': `${currentUrl}#collection`,
          url: currentUrl,
          name: '35+ Ultimate Luxury Romantic Gifts Under ₹10,000 ($120) [2026]',
          description: 'Discover ultimate luxury romantic gifts under ₹10,000 ($120) for couples.',
          isPartOf: { '@id': currentUrl },
          about: { '@type': 'Thing', name: 'Ultimate Romantic Gifts Under ₹10,000' },
          mainEntity: { '@type': 'ItemList', itemListElement: allGifts.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: g.title })) },
        })
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Organization',
          '@id': 'https://www.myloveverse.com/#organization',
          name: 'LoveVerse',
          url: 'https://www.myloveverse.com',
          description: 'LoveVerse helps couples express love through curated gifts, relationship advice, and romantic ideas.',
          foundingDate: '2024',
        })
      }} />
      {/* FAQ Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqData.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) })
      }} />
      {/* Breadcrumb Schema (myverse.com consistent) */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${currentUrl}#breadcrumb`, itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.myloveverse.com' },
          { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://www.myloveverse.com/gifts' },
          { '@type': 'ListItem', position: 3, name: 'Under ₹10,000', item: currentUrl },
        ]})
      }} />
      {/* Article Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '35+ Ultimate Luxury Romantic Gifts Under ₹10,000 ($120) [2026]', description: metaDescription, author: { '@type': 'Organization', name: 'LoveVerse' }, datePublished: '2026-01-01', dateModified: '2026-06-01' })
      }} />
      {/* ItemList Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'ItemList',
          name: 'Best Luxury Gifts Under ₹10,000 (2026) | LoveVerse',
          description: metaDescription,
          numberOfItems: allGifts.length,
          itemListElement: allGifts.map((gift, index) => ({
            '@type': 'ListItem', position: index + 1, name: gift.title
          }))
        })
      }} />

      {/* ===== 1. LUXURY HERO ===== */}
      <section className="relative isolate overflow-hidden min-h-[90vh] flex items-center px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10">
          <SmartImage src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025828/pexels-faizialiphotography-9267840_bpmujj.jpg" alt="Ultimate luxury gifts" fill sizes="(max-width: 768px) 100vw, 100vw" className="object-cover" priority
          variant="hero"
        />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/50 to-pink-900/60" />
        <div className="mx-auto max-w-6xl w-full relative z-10 pt-24 pb-20">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-pink-400" />
              <span className="text-pink-300 text-xs sm:text-sm uppercase tracking-[0.4em] font-medium">LoveVerse Editorial</span>
              <div className="h-px w-8 bg-pink-400" />
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] mb-6 text-white">
              35 Best Romantic Gifts Under ₹10,000 (2026)
            </h1>
            <p className="text-2xl sm:text-3xl md:text-4xl font-light text-pink-100 mb-4">
              Ultimate Luxury Collection
            </p>
            <p className="text-lg sm:text-xl text-pink-200/80 font-light mb-8">
              ($120 Budget Guide)
            </p>
            <div className="flex flex-wrap gap-3 mb-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-5 py-2.5 text-sm text-white/90">
                <Sparkles className="h-4 w-4 text-pink-300" />
                35+ Ultimate Gifts
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-5 py-2.5 text-sm text-white/90">
                <Heart className="h-4 w-4 text-pink-300" />
                Heirloom Quality &bull; Investment Grade
              </span>
            </div>
            <div className="w-24 h-px bg-gradient-to-r from-pink-400 to-transparent mb-8" />
            <p className="text-lg sm:text-xl text-white/80 max-w-6xl leading-relaxed font-light">
              Enter the pinnacle of luxury gifting. Investment-grade pieces, bespoke creations, and experiences that become the defining moments of your love story.
            </p>
          </div>
          {/* Stats Row */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl">
            {heroStats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 text-center">
                <div className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</div>
                <p className="text-xs text-white/60 mt-1 uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 2. EDITOR'S CHOICE ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16">
            <p className="text-xs uppercase tracking-[0.35em] text-pink-600 mb-3 font-medium">Featured Collection</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">Editor's Choice</h2>
            <p className="text-gray-500 mt-3 max-w-xl leading-relaxed">Our editors personally curated these ultimate picks for maximum emotional impact.</p>
          </div>
          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-3xl overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-pink-900/40 shadow-2xl">
              <div className="grid md:grid-cols-2 h-full">
                <div className="relative h-[280px] md:h-full min-h-[320px]">
                  <SmartImage src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&h=600&fit=crop" alt="Editor's Choice Luxury Swiss Watch" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover"
          variant="card"
        />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent md:bg-gradient-to-r md:from-black/50 md:to-transparent" />
                </div>
                <div className="p-8 sm:p-10 flex flex-col justify-center text-white">
                  <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 text-xs mb-6 w-fit border border-white/10">
                    <Award className="h-3.5 w-3.5 text-pink-300" />
                    Editor's Choice
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-3">Luxury Swiss Watch</h3>
                  <div className="flex items-center gap-2 mb-4">
                    <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-sm text-white/80">Luxury Score <strong className="text-white">10</strong></span>
                  </div>
                  <p className="text-white/70 leading-relaxed mb-4 text-sm">Investment-grade timepiece from prestigious Swiss brands. Heirloom quality.</p>
                  <PriceTag inr={9800} />
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="flex-1 rounded-2xl overflow-hidden bg-gradient-to-br from-pink-50 to-white border border-pink-100 shadow-sm hover:shadow-lg transition-all duration-300">
                <div className="grid grid-cols-2 h-full">
                  <div className="p-6 flex flex-col justify-center">
                    <p className="text-xs uppercase tracking-wider text-pink-600 font-medium mb-2">Curated Pick</p>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Fine Diamond Jewelry</h3>
                    <div className="flex items-center gap-1.5 mb-2">
                      <Star className="h-3.5 w-3.5 text-yellow-400 fill-yellow-400" />
                      <span className="text-xs text-gray-500">Score <strong>10</strong></span>
                    </div>
                    <p className="text-gray-600 text-xs leading-relaxed">Premium diamonds, precious metals. Certified luxury.</p>
                    <PriceTag inr={9500} />
                  </div>
                  <div className="relative h-full min-h-[180px]">
                    <SmartImage src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=600&fit=crop" alt="Fine Diamond Jewelry" fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover"
          variant="card"
        />
                  </div>
                </div>
              </div>
              <div className="flex-1 rounded-2xl overflow-hidden bg-gradient-to-br from-pink-50 to-white border border-pink-100 shadow-sm hover:shadow-lg transition-all duration-300">
                <div className="grid grid-cols-2 h-full">
                  <div className="p-6 flex flex-col justify-center">
                    <p className="text-xs uppercase tracking-wider text-pink-600 font-medium mb-2">Curated Pick</p>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Ultimate Luxury Getaway</h3>
                    <div className="flex items-center gap-1.5 mb-2">
                      <Star className="h-3.5 w-3.5 text-yellow-400 fill-yellow-400" />
                      <span className="text-xs text-gray-500">Score <strong>10</strong></span>
                    </div>
                    <p className="text-gray-600 text-xs leading-relaxed">Exclusive resort or yacht experience for two.</p>
                    <PriceTag inr={10000} />
                  </div>
                  <div className="relative h-full min-h-[180px]">
                    <SmartImage src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&h=600&fit=crop" alt="Ultimate Luxury Getaway" fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover"
          variant="card"
        />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 3. TOP 10 - MAGAZINE STYLE ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-pink-50 to-white">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16">
            <p className="text-xs uppercase tracking-[0.35em] text-pink-600 mb-3 font-medium">Ultimate Selection</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">Top 10 Ultimate Ideas</h2>
            <p className="text-gray-500 mt-3 max-w-6xl leading-relaxed">These investment-grade options represent the pinnacle of luxury gifting.</p>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {topFeaturedGifts.map((gift, idx) => (
              <div key={gift.title} className="relative group rounded-3xl border border-gray-200 bg-white p-6 sm:p-8 hover:shadow-xl hover:border-pink-200 transition-all duration-500 overflow-hidden">
                <div className="absolute -top-4 -right-4 text-[120px] sm:text-[140px] font-black text-gray-900/5 select-none leading-none pointer-events-none">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 flex-1">{gift.title}</h3>
                    <span className="text-2xl sm:text-3xl font-black text-pink-600/20">0{idx + 1}</span>
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-6 max-w-xl">{gift.description}</p>
                  <div className="flex flex-wrap gap-4 sm:gap-6">
                    <div className="bg-pink-50 rounded-xl px-4 py-2.5">
                      <PriceTag inr={gift.budget} />
                      <p className="text-gray-500 text-[10px] uppercase tracking-wider">Budget</p>
                    </div>
                    <div className="bg-pink-50 rounded-xl px-4 py-2.5">
                      <p className="text-pink-700 font-bold text-lg">{gift.emotion}</p>
                      <p className="text-gray-500 text-[10px] uppercase tracking-wider">Emotion</p>
                    </div>
                    <div className="bg-pink-50 rounded-xl px-4 py-2.5">
                      <p className="text-pink-700 font-bold text-lg">{gift.personalization}</p>
                      <p className="text-gray-500 text-[10px] uppercase tracking-wider">Custom</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 4. TRENDING ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-3 mb-3">
            <TrendingUp className="h-5 w-5 text-pink-600" />
            <p className="text-xs uppercase tracking-[0.35em] text-pink-600 font-medium">Fresh & Trending</p>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Trending Ultimate Gifts 2026</h2>
          <p className="text-gray-500 mb-16 max-w-6xl leading-relaxed">These premium gift categories define luxury in 2026.</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {trendingGifts.map((item) => (
              <div key={item.title} className="group rounded-2xl border border-gray-200 bg-gradient-to-b from-white to-pink-50/30 p-6 hover:border-pink-300 hover:shadow-lg transition-all duration-300">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-pink-100 px-3 py-1 text-xs font-medium text-pink-700 mb-4">
                  <Calendar className="h-3 w-3" />
                  {item.popularity}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-pink-700 transition-colors">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 5. GIRLFRIEND ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-pink-50">
        <div className="mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <p className="text-xs uppercase tracking-[0.35em] text-pink-600 mb-3 font-medium">For Her</p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Ultimate Gifts For Girlfriend</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">At ₹10,000 ($120), choose heirloom pieces that will be treasured forever. Investment-grade quality and timeless design. Browse premium Indian jewelers like <Link href="https://www.tanishq.co.in" className="text-pink-600 underline hover:text-pink-800">Tanishq</Link> or <Link href="https://www.caratlane.com" className="text-pink-600 underline hover:text-pink-800">CaratLane</Link> for certified pieces.</p>
              <div className="space-y-4">
                {girlfriendIdeas.slice(0, 4).map((idea) => (
                  <div key={idea.title} className="flex gap-4 items-start bg-white rounded-xl p-4 border border-pink-100 shadow-sm">
                    <Heart className="h-5 w-5 text-pink-600 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900">{idea.title}</h4>
                      <p className="text-gray-500 text-sm mt-0.5">{idea.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2 relative">
              <div className="relative h-[280px] sm:h-[400px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                <SmartImage src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=700&fit=crop" alt="Gifts for girlfriend" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover"
          variant="card"
        />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 sm:left-8 sm:right-8 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-5 sm:p-6 text-white">
                  <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-3 py-1 text-xs mb-3 w-fit">
                    <Award className="h-3 w-3" />
                    Editor's Pick For Her
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-1">Fine Diamond Jewelry</h3>
                  <p className="text-white/70 text-sm">Luxury Score 10/10 &bull; Family Heirloom</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 6. BOYFRIEND ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="relative h-[280px] sm:h-[400px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                <SmartImage src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781000955/jens-kreuter-PKnn-nXCNhs-unsplash_ckxrkq.jpg" alt="Gifts for boyfriend" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover"
          variant="card"
        />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 sm:left-8 sm:right-8 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-5 sm:p-6 text-white">
                  <div className="inline-flex items-center gap-2 bg-pink-600/40 backdrop-blur-sm rounded-full px-3 py-1 text-xs mb-3 w-fit border border-pink-400/30">
                    <Sparkles className="h-3 w-3" />
                    Most Popular
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-1">Premium Swiss Watch</h3>
                  <p className="text-white/70 text-sm">Investment Grade &bull; Score 10/10</p>
                </div>
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-pink-600 mb-3 font-medium">For Him</p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Ultimate Gifts For Boyfriend</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">Choose legacy pieces that reflect his ultimate status and taste. At ₹10,000 ($120), you're creating history. Shop trusted Indian watch retailers like <Link href="https://www.ethoswatches.com" className="text-pink-600 underline hover:text-pink-800">Ethos Watches</Link> or <Link href="https://www.helioswatches.com" className="text-pink-600 underline hover:text-pink-800">Helios</Link>.</p>
              <div className="space-y-4">
                {boyfriendIdeas.slice(0, 4).map((idea) => (
                  <div key={idea.title} className="flex gap-4 items-start bg-gray-50 rounded-xl p-4 border border-gray-100 shadow-sm">
                    <Gift className="h-5 w-5 text-pink-600 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900">{idea.title}</h4>
                      <p className="text-gray-500 text-sm mt-0.5">{idea.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 7. 25 MORE ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-pink-50 to-white">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.35em] text-pink-600 mb-3 font-medium">Complete Collection</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">25+ More Ultimate Ideas</h2>
          <p className="text-gray-600 mb-16 max-w-6xl leading-relaxed">Explore premium alternatives at the highest luxury tiers. Each one selected for maximum emotional impact.</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {remainingGifts.map((gift) => (
              <div key={gift.title} className="group relative rounded-2xl border border-gray-200 bg-white p-5 hover:border-pink-200 hover:shadow-lg transition-all duration-300 cursor-default">
                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-pink-700 transition-colors">{gift.title}</h3>
                <div className="mb-3">
                  <PriceTag inr={gift.budget} />
                </div>
                <div className="flex items-center gap-1 text-xs text-yellow-500 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`h-3 w-3 ${i < parseInt(gift.emotion[0]) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`} />
                  ))}
                  <span className="text-gray-400 ml-1">Luxury Score</span>
                </div>
                <div className="border-t border-gray-100 pt-3 mt-3">
                  <p className="text-xs text-gray-500"><span className="font-medium text-gray-700">Best For:</span> {gift.bestFor}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 8. COMPARISON CARDS ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.35em] text-pink-600 mb-3 font-medium">At a Glance</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Ultimate Gift Comparison</h2>
          <p className="text-gray-600 mb-16 max-w-6xl leading-relaxed">At ₹10,000 ($120), you're creating legacy moments.</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {comparisonCards.map((card) => (
              <div key={card.type} className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-8 hover:shadow-lg hover:border-pink-200 transition-all duration-300">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{card.type}</h3>
                <div className="mb-4"><PriceTag inr={card.budget} /></div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Luxury Feel</span>
                    <span className="text-lg font-bold text-pink-700">{card.luxuryFeel}</span>
                  </div>
                  <div className="w-full bg-pink-100 rounded-full h-2">
                    <div className="bg-pink-600 rounded-full h-2 transition-all" style={{ width: `${parseFloat(card.luxuryFeel) * 10}%` }} />
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-sm text-gray-500">Emotion</span>
                    <span className="text-lg font-bold text-pink-700">{card.emotion}</span>
                  </div>
                  <div className="w-full bg-pink-100 rounded-full h-2">
                    <div className="bg-pink-600 rounded-full h-2 transition-all" style={{ width: `${parseInt(card.emotion[0]) * 10}%` }} />
                  </div>
                  <div className="border-t border-gray-100 pt-4 mt-4">
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">Best For</p>
                    <p className="text-gray-900 font-semibold mt-1">{card.bestFor}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 9. STORYTELLING (with inline internal links) ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-rose-50">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.35em] text-rose-600 mb-3 font-medium text-center">LoveVerse Storytelling</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-8 text-center">Why Gifts Under ₹10,000 ($120) Create Eternal Legacies</h2>
          <div className="prose prose-lg prose-rose max-w-none">
            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p className="text-xl text-gray-800 font-light leading-relaxed">At ₹10,000 ($120), you transcend gifting entirely. You are no longer buying a present—you are creating a legacy, an heirloom, a story that will be told for generations. A ₹9,800 ($118) Swiss watch doesn't just mark time—it marks every milestone of your lives together. For anniversary milestones, explore our curated <Link href="/gifts/anniversary-gifts" className="text-pink-600 underline hover:text-pink-800">anniversary gifts guide</Link> for more inspiration.</p>
              <p>This is the budget where love meets eternity. Fine diamond jewelry doesn't just accessorize—it becomes part of their identity. A ₹9,500 ($114) diamond set with GIA certification isn't just jewelry—it's a documented piece of your love story. For proposals that deserve the best, see our <Link href="/gifts/proposal-gifts" className="text-pink-600 underline hover:text-pink-800">premium proposal gifts</Link> collection.</p>
              <div className="bg-gradient-to-r from-rose-50 to-purple-50 rounded-3xl p-8 my-10">
                <Quote className="h-8 w-8 text-rose-600 mb-4 opacity-60" />
                <p className="text-xl text-gray-700 italic font-light leading-relaxed">&ldquo;A ₹9,800 ($118) Swiss watch is not a purchase. It is a statement that your love is timeless. A ₹9,500 ($114) diamond set is not an expense. It is an investment in forever. At ₹10,000 ($120), you don't just give a gift—you create a monument to your love. A ₹8,500 ($102) master art commission doesn't just decorate a wall—it becomes a family artifact, a visual chronicle of a love that defied time.&rdquo;</p>
              </div>
              <p>Think about what you're truly choosing at this level. A bespoke engagement ring that captures the exact moment you knew they were the one. A master artist commission that transforms your love story into fine art. An exclusive experiential package that creates memories you'll still be recounting at your golden anniversary. For wedding celebrations, browse our <Link href="/gifts/wedding-gifts" className="text-pink-600 underline hover:text-pink-800">wedding gifts</Link> collection.</p>
              <p>These are not items that get used up or go out of style. They are investments that appreciate in emotional value every single day—and quite often in financial value too. A premium Swiss watch from a heritage brand often appreciates over time. Fine diamonds and precious metals have historically held their value. For the full spectrum of premium options, visit <Link href="/gifts/luxury-romantic-gifts" className="text-pink-600 underline hover:text-pink-800">luxury romantic gifts</Link> at LoveVerse.</p>
              <p>This is why 2026 is the year of investment gifting. Couples are realizing that a single ₹9,500 ($114) piece of fine jewelry has more emotional and financial impact than a dozen lesser gifts. It says: <em>Our love is worth the best. Not because of what it costs, but because of what it represents: forever.</em></p>
              <p>At LoveVerse, we believe that love at this level deserves nothing less than excellence. Whether it's the unboxing of a certified diamond under the soft glow of candlelight, the presentation of a Swiss watch during a private dinner overlooking the ocean, or the surprise reveal of a luxury getaway with a handwritten itinerary, the moment should match the magnitude of what you're saying: <em>You are my forever. And this is the proof.</em></p>
              <p>The most beautiful truth is this: when you give a ₹10,000 ($120) ultimate luxury gift, your partner doesn't think about the price. They think about the forever. They feel the weight of the watch on their wrist, the sparkle of the diamond catching every light, the enormity of your gesture settling into their heart. They know, with absolute certainty, that your love is not just felt—it's enshrined. These are not gifts. They are testimony. At ₹10,000 ($120), your love becomes legacy. And legacies, by definition, are eternal.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== HOW TO CHOOSE (6 new content sections) ===== */}
      <HowToChooseSection />

      {/* ===== RETAILER SECTION (India + USA) ===== */}
      <RetailerSection />

      {/* ===== EEAT SECTION ===== */}
      <EEATSection />

      {/* ===== 10. PEOPLE ALSO SEARCH FOR ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-100">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-3 mb-8">
            <Search className="h-5 w-5 text-pink-600" />
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">People Also Search For</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {searchLinks.map((item) => (
              <Link key={item.text} href={item.href} className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-3 text-sm font-medium text-gray-700 hover:border-pink-300 hover:bg-pink-50 hover:text-pink-700 transition-all shadow-sm">
                {item.text}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 11. FAQ ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-pink-50/50 to-white">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.35em] text-pink-600 mb-3 font-medium">Help & Guidance</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Ultimate Gift FAQs</h2>
          <p className="text-gray-500 mb-16 max-w-6xl leading-relaxed">Everything you need to know about choosing ultimate gifts under ₹10,000 ($120).</p>
          <div className="space-y-5">
            {faqData.map((faq) => (
              <details key={faq.q} className="group rounded-2xl border border-gray-200/80 bg-white/80 backdrop-blur-sm p-6 hover:border-pink-200/80 transition-all duration-300 shadow-sm">
                <summary className="cursor-pointer flex items-start gap-4 text-base sm:text-lg font-semibold text-gray-900 list-none">
                  <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-pink-100 text-pink-700 text-sm font-bold flex-shrink-0 select-none group-open:bg-pink-700 group-open:text-white transition-all">
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">−</span>
                  </span>
                  <span className="pt-1">{faq.q}</span>
                </summary>
                <div className="mt-5 ml-12 text-gray-600 leading-relaxed border-t border-gray-100 pt-5"><p>{faq.a}</p></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 12. RELATED GUIDES ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.35em] text-pink-600 mb-3 font-medium">Explore More</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Related Gift Guides</h2>
          <p className="text-gray-500 mb-16 max-w-6xl leading-relaxed">Continue exploring our curated collection of romantic gift guides.</p>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {internalLinks.map((link) => (
              <Link key={link.title} href={link.href} className="group relative rounded-3xl overflow-hidden h-[320px] block shadow-sm hover:shadow-xl transition-all duration-500">
                <SmartImage src={link.image} alt={link.title} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105"
          variant="card"
        />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-pink-200 transition-colors">{link.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed mb-4">{link.excerpt}</p>
                  <span className="inline-flex items-center gap-2 text-pink-300 text-sm font-medium group-hover:gap-3 transition-all">
                    Read Guide <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 13. CTA ===== */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#1C1B20] via-[#3E0E54] to-[#C32F75] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 text-[200px] font-black text-white select-none">LV</div>
          <div className="absolute bottom-10 right-10 text-[200px] font-black text-white select-none">26</div>
        </div>
        <div className="mx-auto max-w-6xl text-center relative z-10">
          <p className="text-xs uppercase tracking-[0.4em] text-pink-300 mb-6 font-medium">LoveVerse Editorial</p>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-tight mb-8">At ₹10,000 ($120), love becomes legacy.</h2>
          <p className="text-lg sm:text-xl lg:text-2xl leading-relaxed max-w-3xl mx-auto text-pink-100 font-light">These are not just gifts—they are monuments to your love.</p>
          <div className="grid sm:grid-cols-3 gap-4 max-w-2xl mx-auto mt-12 mb-12">
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-5">
              <p className="text-2xl font-bold">₹9,800</p>
              <p className="text-pink-300 text-sm mt-1">($118) Swiss watch marks every moment together</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-5">
              <p className="text-2xl font-bold">₹9,500</p>
              <p className="text-pink-300 text-sm mt-1">($114) Diamond jewelry becomes family heirloom</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-5">
              <p className="text-2xl font-bold">₹10,000</p>
              <p className="text-pink-300 text-sm mt-1">($120) Experience becomes eternal memory</p>
            </div>
          </div>
          <p className="text-pink-200 font-light mb-10 max-w-6xl mx-auto">Premium gifts aren't purchased—they're inherited by time itself, becoming more precious with every passing year.</p>
          <Link href="/gifts" className="inline-flex items-center justify-center rounded-full border-2 border-white bg-white px-8 py-4 text-lg font-semibold text-pink-700 shadow-xl shadow-pink-500/30 transition hover:bg-pink-100 hover:border-pink-100 hover:scale-105 active:scale-95">
            Explore All Gift Guides <ArrowRight className="ml-3 h-5 w-5" />
          </Link>
        </div>
      </section>
    
      {/* ═══ GIFT FINDER ═══ */}
      <GiftFinderBanner heading="Still Not Sure?" description="Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect gift under ₹10,000 based on personality, occasion, and relationship stage." />
    <GiftDecisionNotes category="under-10000" /></main>
  );
}