import { Metadata } from 'next'
import { getSEOTitle } from '@/lib/seo-utils';;
import { SmartImage } from '@/components/ui/SmartImage';
import Link from 'next/link';
import { Heart, Gift, Sparkles, ArrowRight, Star, Award, TrendingUp, Calendar, Search, Quote } from 'lucide-react';
import { inrToUsd } from '@/utils/currency';

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Luxury Romantic Gifts (2026) | 101 Premium Ideas | LoveVerse",
  description: 'Discover ultimate luxury romantic gifts under ₹10,000 ($120) featuring fine jewelry, exclusive watches, bespoke experiences, and heirloom-quality pieces for couples.',
  keywords: 'romantic gifts under 10000, luxury gifts under 10000, premium romantic gifts, high-end gifts for couples, investment gift ideas, romantic gifts under $120, luxury gifts under $120',
  alternates: {
    canonical: "https://myloveverse.com/gifts/under-10000",
  },

    openGraph: {
      title: "Luxury Swiss Watch",
      description: "Discover ultimate luxury romantic gifts under ₹10,000 ($120) featuring fine jewelry, exclusive watches, bespoke experiences, and heirloom-quality pieces for couples.",
      url: "https://myloveverse.com/gifts/under-10000",
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: "/og/gifts.jpg",
          width: 1200,
          height: 630,
          alt: "Luxury Swiss Watch",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Luxury Romantic Gifts (2026) | 101 Premium Ideas | LoveVerse",
      description: "Discover ultimate luxury romantic gifts under ₹10,000 ($120) featuring fine jewelry, exclusive watches, bespoke experiences, and heirloom-quality pieces for couples.",
      images: ["/og/gifts.jpg"],
    },
  };

const topFeaturedGifts = [
  { title: 'Luxury Swiss Watch', budget: 9800, emotion: '10/10', personalization: 'High', description: 'Investment-grade timepiece from prestigious Swiss brands. Heirloom quality.' },
  { title: 'Fine Diamond Jewelry', budget: 9500, emotion: '10/10', personalization: 'High', description: 'Premium diamonds, precious metals. Certified luxury.' },
  { title: 'Ultimate Luxury Getaway', budget: 10000, emotion: '10/10', personalization: 'Medium', description: 'Exclusive resort or yacht experience for two.' },
  { title: 'Bespoke Jewelry Creation', budget: 9000, emotion: '10/10', personalization: 'High', description: 'Custom-designed by master jewelers with rare stones.' },
  { title: 'Premium Art Collection', budget: 8500, emotion: '10/10', personalization: 'High', description: 'Original artwork or master commission.' },
  { title: 'Luxury Watch & Jewelry Set', budget: 9200, emotion: '10/10', personalization: 'High', description: 'Premium watch paired with fine jewelry.' },
  { title: 'Exclusive Experiential Package', budget: 9600, emotion: '10/10', personalization: 'Medium', description: 'VIP experiences, private services, exclusive access.' },
  { title: 'Personalized Luxury Home Item', budget: 8800, emotion: '9/10', personalization: 'High', description: 'Custom luxury furniture or decor piece.' },
  { title: 'Bespoke Luxury Watch', budget: 9700, emotion: '10/10', personalization: 'High', description: 'Custom-designed luxury timepiece.' },
  { title: 'Heritage Jewelry Heirloom', budget: 9900, emotion: '10/10', personalization: 'High', description: 'Investment-grade jewelry set to become family heirloom.' },
];

const remainingGifts = [
  { title: 'Premium Designer Watch Set', budget: 7500, emotion: '9/10', personalization: 'High', bestFor: 'Watch Collector' },
  { title: 'Bespoke Tailored Wardrobe', budget: 8500, emotion: '8/10', personalization: 'High', bestFor: 'Fashion Forward' },
  { title: 'Luxury Car Experience', budget: 9500, emotion: '9/10', personalization: 'Medium', bestFor: 'Adventure Seekers' },
  { title: 'Fine Art Original', budget: 8800, emotion: '10/10', personalization: 'High', bestFor: 'Art Collector' },
  { title: 'Exclusive Diamond Collection', budget: 9200, emotion: '10/10', personalization: 'High', bestFor: 'Investment Piece' },
  { title: 'Luxury Honeymoon Package', budget: 10000, emotion: '10/10', personalization: 'Medium', bestFor: 'Newlyweds' },
  { title: 'Bespoke Perfume Creation', budget: 7200, emotion: '9/10', personalization: 'High', bestFor: 'Signature Scent' },
  { title: 'Premium Jewelry Safe', budget: 6000, emotion: '7/10', personalization: 'Low', bestFor: 'Secure Storage' },
  { title: 'Luxury Watch Rotation Set', budget: 9000, emotion: '9/10', personalization: 'Low', bestFor: 'Watch Enthusiast' },
  { title: 'Exclusive Experience Bundle', budget: 8500, emotion: '10/10', personalization: 'Medium', bestFor: 'Memory Makers' },
  { title: 'Bespoke Engagement Ring', budget: 9800, emotion: '10/10', personalization: 'High', bestFor: 'Proposals' },
  { title: 'Master Artist Commission', budget: 8200, emotion: '10/10', personalization: 'High', bestFor: 'Wall Masterpiece' },
  { title: 'Luxury Furniture Collection', budget: 9500, emotion: '8/10', personalization: 'Low', bestFor: 'Home Upgrade' },
  { title: 'Exclusive Membership Bundle', budget: 7800, emotion: '9/10', personalization: 'Medium', bestFor: 'VIP Access' },
  { title: 'Premium Leather Goods Set', budget: 6500, emotion: '8/10', personalization: 'High', bestFor: 'Daily Luxury' },
  { title: 'Bespoke Home Theater', budget: 9200, emotion: '8/10', personalization: 'Low', bestFor: 'Movie Nights' },
  { title: 'Luxury Wine Collection', budget: 5500, emotion: '8/10', personalization: 'Medium', bestFor: 'Connoisseurs' },
  { title: 'Exclusive Travel Package', budget: 10000, emotion: '10/10', personalization: 'Medium', bestFor: 'Getaway Lovers' },
  { title: 'Certified Gem Collection', budget: 8900, emotion: '10/10', personalization: 'High', bestFor: 'Gem Enthusiast' },
  { title: 'Bespoke Sculpture', budget: 7800, emotion: '9/10', personalization: 'High', bestFor: 'Art Lovers' },
  { title: 'Luxury Home Renovation', budget: 9500, emotion: '8/10', personalization: 'Low', bestFor: 'Homeowners' },
  { title: 'Exclusive Luxury Concierge', budget: 3500, emotion: '8/10', personalization: 'Medium', bestFor: 'VIP Treatment' },
  { title: 'Bespoke Luxury Travel', budget: 10000, emotion: '10/10', personalization: 'High', bestFor: 'Luxury Traveler' },
  { title: 'Master Jewelry Class', budget: 5000, emotion: '7/10', personalization: 'Medium', bestFor: 'Learning Experience' },
  { title: 'Premium Watch Winder', budget: 4500, emotion: '7/10', personalization: 'Low', bestFor: 'Watch Care' },
];

const comparisonCards = [
  { type: 'Swiss Luxury Watch', budget: 9800, emotion: '10/10', luxuryFeel: '10', bestFor: 'Lifetime Investment' },
  { type: 'Fine Diamond Jewelry', budget: 9500, emotion: '10/10', luxuryFeel: '10', bestFor: 'Family Heirloom' },
  { type: 'Ultimate Getaway', budget: 10000, emotion: '10/10', luxuryFeel: '9.8', bestFor: 'Life Milestone' },
  { type: 'Bespoke Jewelry', budget: 9000, emotion: '10/10', luxuryFeel: '10', bestFor: 'Unique Statement' },
  { type: 'Master Art Commission', budget: 8500, emotion: '10/10', luxuryFeel: '9.5', bestFor: 'Legacy Art' },
  { type: 'Exclusive Experiences', budget: 9600, emotion: '10/10', luxuryFeel: '9.5', bestFor: 'Unforgettable Moments' },
];

const occasionGifts = [
  { title: 'Anniversary', href: '/gifts/anniversary-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025831/pexels-harold-robles-21433282-13340660_nw8ips.jpg', excerpt: 'Celebrate with an heirloom-quality gift that will last generations.' },
  { title: "Valentine's Day", href: '/gifts/valentines-day-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998534/sheilabox-Ibrpih7rb4M-unsplash_cneh5q.jpg', excerpt: 'The ultimate luxury Valentine\'s Day gift experience.' },
  { title: 'Proposal', href: '/gifts/proposal-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025832/pexels-jill-wellington-1638660-3309877_wkmbve.jpg', excerpt: 'Make your proposal unforgettable with an investment-grade piece.' },
  { title: 'Wedding', href: '/gifts/wedding-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998542/cornelia-ng-zZLhoEwGCeM-unsplash_odptvd.jpg', excerpt: 'Celebrate their union with a timeless wedding treasure.' },
  { title: 'Birthday', href: '/gifts/gifts-for-girlfriend', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025834/pexels-naresh99-5301351_gm69ow.jpg', excerpt: 'A milestone birthday deserves a milestone gift.' },
  { title: 'Long Distance', href: '/gifts/soulmate-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025497/sticker-it-E_dvFxEX9XU-unsplash_dnjbvm.jpg', excerpt: 'Bridge any distance with a gift that speaks forever.' },
];

const trendingGifts = [
  { title: 'Swiss Watches', description: 'Premium timepieces are the ultimate investment gift', popularity: 'Trending' },
  { title: 'Diamond Jewelry', description: 'Certified diamonds remain the top luxury choice', popularity: 'Popular' },
  { title: 'Bespoke Creations', description: 'Custom-made luxury items are rising exponentially', popularity: 'Rising' },
  { title: 'VIP Experiences', description: 'Exclusive getaways are the most sought-after gift', popularity: 'Trending' },
  { title: 'Fine Art', description: 'Original artwork commissions are booming in 2026', popularity: 'Growing' },
];

const girlfriendIdeas = [
  { title: 'Fine Diamond Jewelry', description: 'Investment-grade diamond pieces that become family heirlooms.' },
  { title: 'Luxury Swiss Watch', description: 'Premium timepiece she\'ll wear for decades.' },
  { title: 'Bespoke Engagement Ring', description: 'Custom-designed by master jewelers with rare stones.' },
  { title: 'Exclusive Luxury Experience', description: 'VIP travel, luxury spa, or exclusive access.' },
  { title: 'Master Artist Commission', description: 'Original fine art created by renowned artists.' },
  { title: 'Premium Jewelry Collection', description: 'Investment-grade pieces from prestige brands.' },
  { title: 'Luxury Destination Getaway', description: 'Exclusive resort or private island experience.' },
  { title: 'Bespoke Luxury Home Item', description: 'Custom furniture or decor for lifetime enjoyment.' },
];

const boyfriendIdeas = [
  { title: 'Premium Swiss Watch', description: 'Investment-grade luxury timepiece for life.' },
  { title: 'Luxury Car Experience', description: 'Premium driving experience with exclusive vehicles.' },
  { title: 'Bespoke Tailoring Experience', description: 'Custom suit creation from master tailors.' },
  { title: 'Exclusive Golf Experience', description: 'VIP access to world-class golf courses.' },
  { title: 'Luxury Yacht Experience', description: 'Private yacht charter for romantic getaway.' },
  { title: 'Master Class Experience', description: 'Private lessons from industry masters.' },
  { title: 'Investment Art Piece', description: 'Original artwork for collection.' },
  { title: 'Luxury Membership Bundle', description: 'Exclusive access to premium clubs and services.' },
];

const faqs = [
  { question: 'What is the best gift under ₹10,000 ($120)?', answer: 'Premium watches, fine jewelry, or exclusive experiences. At this level, focus on investment-grade quality and legacy value.' },
  { question: 'Are luxury watches good investments under ₹10,000?', answer: 'Premium Swiss watches often appreciate in value and can be worn for lifetimes. They\'re both emotional and financial investments.' },
  { question: 'How to ensure authenticity at ₹10,000?', answer: 'Buy from authorized dealers, get certifications, verify serial numbers, and research brands thoroughly. Premium brands have authentication.' },
  { question: 'Should I choose jewelry or experiences at ₹10,000?', answer: 'Both are valuable. Jewelry becomes heirloom; experiences become memories. Consider your partner\'s preferences and lifestyle.' },
  { question: 'What brands are worth the investment at ₹10,000?', answer: 'Luxury watch brands: Rolex, Omega, Cartier. Jewelry: Tiffany, Van Cleef & Arpels, Harry Winston. Research heritage and craftsmanship.' },
  { question: 'Are custom pieces worth the premium at ₹10,000?', answer: 'Absolutely. Bespoke jewelry from master craftsmen is unique, meaningful, and often appreciates in value.' },
  { question: 'How to present a ₹10,000 ($120) gift?', answer: 'Premium gifts deserve premium presentation: luxury packaging, special venue, professional documentation, and heartfelt narrative.' },
  { question: 'Will luxury gifts depreciate at this level?', answer: 'Investment-grade watches and jewelry often hold or appreciate value. Focus on brands with heritage and timeless design.' },
];

const peopleAlsoSearchFor = [
  { text: 'Luxury Gifts For Girlfriend', href: '/gifts/gifts-for-girlfriend' },
  { text: 'Luxury Gifts For Boyfriend', href: '/gifts/gifts-for-boyfriend' },
  { text: 'Anniversary Gifts Under ₹10,000', href: '/gifts/anniversary-gifts' },
  { text: 'Engagement Ring Ideas', href: '/gifts/proposal-gifts' },
  { text: 'Luxury Gifts Under $120', href: '/gifts/under-10000' },
  { text: 'Investment Jewelry', href: '/gifts/luxury-romantic-gifts' },
];

const internalLinks = [
  { title: 'Gifts For Girlfriend', href: '/gifts/gifts-for-girlfriend', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025834/pexels-naresh99-5301351_gm69ow.jpg', excerpt: 'Find the perfect premium gift she\'ll cherish forever.' },
  { title: 'Gifts For Boyfriend', href: '/gifts/gifts-for-boyfriend', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025831/pexels-harold-robles-21433282-13340660_nw8ips.jpg', excerpt: 'Premium picks for the special man in your life.' },
  { title: 'Proposal Gifts', href: '/gifts/proposal-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025832/pexels-jill-wellington-1638660-3309877_wkmbve.jpg', excerpt: 'Make the moment magical with a gift that complements your question.' },
  { title: 'Luxury Romantic Gifts', href: '/gifts/luxury-romantic-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025497/sticker-it-E_dvFxEX9XU-unsplash_dnjbvm.jpg', excerpt: 'Premium curated gifts for those special milestone moments.' },
  { title: 'Wedding Gifts', href: '/gifts/wedding-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998534/sheilabox-Ibrpih7rb4M-unsplash_cneh5q.jpg', excerpt: 'Celebrate their new beginning with a timeless gift.' },
  { title: 'Gifts Under ₹5,000', href: '/gifts/under-5000', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998542/cornelia-ng-zZLhoEwGCeM-unsplash_odptvd.jpg', excerpt: 'Premium luxury gifts at a more accessible budget.' },
];

const PriceTag = ({ inr }: { inr: number }) => (
  <span className="flex items-baseline gap-1.5">
    <span className="text-gray-900 font-bold text-lg">₹{inr.toLocaleString()}</span>
    <span className="text-gray-500 text-xs font-medium">(${inrToUsd(inr)})</span>
  </span>
);

export default function Under10000Page() {
  const allGifts = [...topFeaturedGifts, ...remainingGifts];

  return (
    <main className="min-h-screen bg-[#0B0B0F]">
      {/* FAQ Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'FAQPage',
          mainEntity: faqs.map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } }))
        })
      }} />
      {/* Breadcrumb Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://loveverse.in' },
            { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://loveverse.in/gifts' },
            { '@type': 'ListItem', position: 3, name: 'Under ₹10,000', item: 'https://loveverse.in/gifts/under-10000' },
          ]
        })
      }} />
      {/* Article Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'Article',
          headline: 'Best Luxury Gifts Under ₹10,000 (2026) | LoveVerse',
          description: 'Discover ultimate luxury romantic gifts under ₹10,000 ($120) featuring fine jewelry, exclusive watches, and bespoke experiences.',
          author: { '@type': 'Organization', name: 'LoveVerse' },
          datePublished: '2026-01-01', dateModified: '2026-06-01',
        })
      }} />
      {/* ItemList Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'ItemList',
          name: 'Best Luxury Gifts Under ₹10,000 (2026) | LoveVerse',
          description: 'Discover ultimate luxury romantic gifts under ₹10,000 ($120) featuring fine jewelry, exclusive watches, and bespoke experiences.',
          numberOfItems: allGifts.length,
          itemListElement: allGifts.map((gift, index) => ({
            '@type': 'ListItem', position: index + 1, name: gift.title
          }))
        })
      }} />

      {/* ===== 1. LUXURY HERO ===== */}
      <section className="relative isolate overflow-hidden min-h-[90vh] flex items-center px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10">
          <SmartImage src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025828/pexels-faizialiphotography-9267840_bpmujj.jpg" alt="Ultimate luxury gifts" fill sizes="100vw" className="object-cover" priority
          variant="hero"
        />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/50 to-pink-900/60" />
        <div className="mx-auto max-w-7xl w-full relative z-10 pt-24 pb-20">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-pink-400" />
              <span className="text-pink-300 text-xs sm:text-sm uppercase tracking-[0.4em] font-medium">LoveVerse Editorial</span>
              <div className="h-px w-8 bg-pink-400" />
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] mb-6 text-white">
              2026 Ultimate Collection
            </h1>
            <p className="text-2xl sm:text-3xl md:text-4xl font-light text-pink-100 mb-4">
              Romantic Gifts Under ₹10,000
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
            <p className="text-lg sm:text-xl text-white/80 max-w-7xl leading-relaxed font-light">
              Enter the pinnacle of luxury gifting. Investment-grade pieces, bespoke creations, and experiences that become the defining moments of your love story.
            </p>
          </div>
          {/* Stats Row */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl">
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 text-center">
              <div className="text-2xl sm:text-3xl font-bold text-white">35+</div>
              <p className="text-xs text-white/60 mt-1 uppercase tracking-wider">Ultimate Ideas</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 text-center">
              <div className="text-2xl sm:text-3xl font-bold text-white">₹5-10K</div>
              <p className="text-xs text-white/60 mt-1 uppercase tracking-wider">Price Range ($60-120)</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 text-center">
              <div className="text-2xl sm:text-3xl font-bold text-white">10/10</div>
              <p className="text-xs text-white/60 mt-1 uppercase tracking-wider">Luxury Rating</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 text-center">
              <div className="text-2xl sm:text-3xl font-bold text-white">2026</div>
              <p className="text-xs text-white/60 mt-1 uppercase tracking-wider">Edition</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 2. EDITOR'S CHOICE ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16">
            <p className="text-xs uppercase tracking-[0.35em] text-pink-600 mb-3 font-medium">Featured Collection</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">Editor's Choice</h2>
            <p className="text-gray-500 mt-3 max-w-xl leading-relaxed">Our editors personally curated these ultimate picks for maximum emotional impact.</p>
          </div>
          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-3xl overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-pink-900/40 shadow-2xl">
              <div className="grid md:grid-cols-2 h-full">
                <div className="relative h-[280px] md:h-full min-h-[320px]">
                  <SmartImage src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&h=600&fit=crop" alt="Editor's Choice Luxury Swiss Watch" fill sizes="100vw" className="object-cover"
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
                    <SmartImage src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=600&fit=crop" alt="Fine Diamond Jewelry" fill sizes="100vw" className="object-cover"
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
                    <SmartImage src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&h=600&fit=crop" alt="Ultimate Luxury Getaway" fill sizes="100vw" className="object-cover"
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
        <div className="mx-auto max-w-7xl">
          <div className="mb-16">
            <p className="text-xs uppercase tracking-[0.35em] text-pink-600 mb-3 font-medium">Ultimate Selection</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">Top 10 Ultimate Ideas</h2>
            <p className="text-gray-500 mt-3 max-w-7xl leading-relaxed">These investment-grade options represent the pinnacle of luxury gifting.</p>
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
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-3 mb-3">
            <TrendingUp className="h-5 w-5 text-pink-600" />
            <p className="text-xs uppercase tracking-[0.35em] text-pink-600 font-medium">Fresh & Trending</p>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Trending Ultimate Gifts 2026</h2>
          <p className="text-gray-500 mb-16 max-w-7xl leading-relaxed">These premium gift categories define luxury in 2026.</p>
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
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <p className="text-xs uppercase tracking-[0.35em] text-pink-600 mb-3 font-medium">For Her</p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Ultimate Gifts For Girlfriend</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">At ₹10,000 ($120), choose heirloom pieces that will be treasured forever. Investment-grade quality and timeless design.</p>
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
                <SmartImage src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=700&fit=crop" alt="Gifts for girlfriend" fill sizes="100vw" className="object-cover"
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
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="relative h-[280px] sm:h-[400px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                <SmartImage src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781000955/jens-kreuter-PKnn-nXCNhs-unsplash_ckxrkq.jpg" alt="Gifts for boyfriend" fill sizes="100vw" className="object-cover"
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
              <p className="text-gray-600 mb-8 leading-relaxed">Choose legacy pieces that reflect his ultimate status and taste. At ₹10,000 ($120), you're creating history.</p>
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
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.35em] text-pink-600 mb-3 font-medium">Complete Collection</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">25+ More Ultimate Ideas</h2>
          <p className="text-gray-600 mb-16 max-w-7xl leading-relaxed">Explore premium alternatives at the highest luxury tiers. Each one selected for maximum emotional impact.</p>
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
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.35em] text-pink-600 mb-3 font-medium">At a Glance</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Ultimate Gift Comparison</h2>
          <p className="text-gray-600 mb-16 max-w-7xl leading-relaxed">At ₹10,000 ($120), you're creating legacy moments.</p>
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

      {/* ===== 9. OCCASIONS ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-pink-50">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.35em] text-pink-600 mb-3 font-medium">Occasion Guide</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Ultimate Gifts By Occasion</h2>
          <p className="text-gray-500 mb-16 max-w-7xl leading-relaxed">Find the perfect ultimate gift for every milestone moment.</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {occasionGifts.map((occasion) => (
              <Link key={occasion.title} href={occasion.href} className="group relative rounded-3xl overflow-hidden h-[300px] block">
                <SmartImage src={occasion.image} alt={occasion.title} fill sizes="100vw" className="object-cover transition duration-700 group-hover:scale-105"
          variant="card"
        />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-pink-200 transition-colors">{occasion.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{occasion.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 10. STORYTELLING ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-rose-50">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.35em] text-rose-600 mb-3 font-medium text-center">LoveVerse Storytelling</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-8 text-center">Why Gifts Under ₹10,000 ($120) Create Eternal Legacies</h2>
          <div className="prose prose-lg prose-rose max-w-none">
            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p className="text-xl text-gray-800 font-light leading-relaxed">At ₹10,000 ($120), you transcend gifting entirely. You are no longer buying a present—you are creating a legacy, an heirloom, a story that will be told for generations. A ₹9,800 ($118) Swiss watch doesn't just mark time—it marks every milestone of your lives together, ticking through anniversaries, birthdays, and quiet Sunday mornings, eventually passing to the next generation as a symbol of enduring devotion.</p>
              <p>This is the budget where love meets eternity. Fine diamond jewelry doesn't just accessorize—it becomes part of their identity, a piece of you they carry always, a treasure that grows more precious with every year worn. A ₹9,500 ($114) diamond set with GIA certification isn't just jewelry—it's a documented piece of your love story, complete with the clarity, cut, and color of your commitment. Every time she wears it, she's not just accessorizing—she's telling the world that someone loves her enough to give her forever.</p>
              <div className="bg-gradient-to-r from-rose-50 to-purple-50 rounded-3xl p-8 my-10">
                <Quote className="h-8 w-8 text-rose-600 mb-4 opacity-60" />
                <p className="text-xl text-gray-700 italic font-light leading-relaxed">&ldquo;A ₹9,800 ($118) Swiss watch is not a purchase. It is a statement that your love is timeless. A ₹9,500 ($114) diamond set is not an expense. It is an investment in forever. At ₹10,000 ($120), you don't just give a gift—you create a monument to your love. A ₹8,500 ($102) master art commission doesn't just decorate a wall—it becomes a family artifact, a visual chronicle of a love that defied time.&rdquo;</p>
              </div>
              <p>Think about what you're truly choosing at this level. A bespoke engagement ring that captures the exact moment you knew they were the one—designed over months, with stones selected for their specific energy and meaning. A master artist commission that transforms your love story into fine art—every brushstroke carrying the weight of your journey together. An exclusive experiential package that creates memories you'll still be recounting at your golden anniversary—the sunset cruise, the private chef, the stars aligned just for you.</p>
              <p>These are not items that get used up or go out of style. They are investments that appreciate in emotional value every single day—and quite often in financial value too. A premium Swiss watch from a heritage brand often appreciates over time. Fine diamonds and precious metals have historically held or increased their value. A bespoke piece from a renowned artist becomes more valuable as their career grows. At ₹10,000 ($120), you're not spending money—you're moving it from a bank account into a treasure that will outlive you.</p>
              <p>This is why 2026 is the year of investment gifting. Couples are realizing that a single ₹9,500 ($114) piece of fine jewelry has more emotional and financial impact than a dozen lesser gifts. It says: <em>Our love is worth the best. Not because of what it costs, but because of what it represents: forever. This isn't a purchase—it's a provision. A provision for a future where your daughter wears your diamond on her wedding day, where your son winds his grandfather's watch before his own wedding, where the painting you commissioned hangs in your grandchildren's home.</em></p>
              <p>At LoveVerse, we believe that love at this level deserves nothing less than excellence. A ₹10,000 ($120) gift should feel like an event. It should come with a story, a ceremony, a sense of occasion. Whether it's the unboxing of a certified diamond under the soft glow of candlelight, the presentation of a Swiss watch during a private dinner overlooking the ocean, or the surprise reveal of a luxury getaway with a handwritten itinerary, the moment should match the magnitude of what you're saying: <em>You are my forever. And this is the proof.</em></p>
              <p>The most beautiful truth is this: when you give a ₹10,000 ($120) ultimate luxury gift, your partner doesn't think about the price. They think about the forever. They feel the weight of the watch on their wrist, the sparkle of the diamond catching every light, the enormity of your gesture settling into their heart. They know, with absolute certainty, that your love is not just felt—it's enshrined. These are not gifts. They are testimony. They are the physical proof of a love that will outlive them, passed down through generations as the ultimate symbol of what it means to love completely. At ₹10,000 ($120), your love becomes legacy. And legacies, by definition, are eternal.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 11. PEOPLE ALSO SEARCH FOR ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-100">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-3 mb-8">
            <Search className="h-5 w-5 text-pink-600" />
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">People Also Search For</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {peopleAlsoSearchFor.map((item) => (
              <Link key={item.text} href={item.href} className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-3 text-sm font-medium text-gray-700 hover:border-pink-300 hover:bg-pink-50 hover:text-pink-700 transition-all shadow-sm">
                {item.text}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 12. FAQ ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-pink-50/50 to-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.35em] text-pink-600 mb-3 font-medium">Help & Guidance</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Ultimate Gift FAQs</h2>
          <p className="text-gray-500 mb-16 max-w-7xl leading-relaxed">Everything you need to know about choosing ultimate gifts under ₹10,000 ($120).</p>
          <div className="space-y-5">
            {faqs.map((faq) => (
              <details key={faq.question} className="group rounded-2xl border border-gray-200/80 bg-white/80 backdrop-blur-sm p-6 hover:border-pink-200/80 transition-all duration-300 shadow-sm">
                <summary className="cursor-pointer flex items-start gap-4 text-base sm:text-lg font-semibold text-gray-900 list-none">
                  <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-pink-100 text-pink-700 text-sm font-bold flex-shrink-0 select-none group-open:bg-pink-700 group-open:text-white transition-all">
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">−</span>
                  </span>
                  <span className="pt-1">{faq.question}</span>
                </summary>
                <div className="mt-5 ml-12 text-gray-600 leading-relaxed border-t border-gray-100 pt-5"><p>{faq.answer}</p></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 13. RELATED GUIDES ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.35em] text-pink-600 mb-3 font-medium">Explore More</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Related Gift Guides</h2>
          <p className="text-gray-500 mb-16 max-w-7xl leading-relaxed">Continue exploring our curated collection of romantic gift guides.</p>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {internalLinks.map((link) => (
              <Link key={link.title} href={link.href} className="group relative rounded-3xl overflow-hidden h-[320px] block shadow-sm hover:shadow-xl transition-all duration-500">
                <SmartImage src={link.image} alt={link.title} fill sizes="100vw" className="object-cover transition duration-700 group-hover:scale-105"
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

      {/* ===== 14. CTA ===== */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#1C1B20] via-[#3E0E54] to-[#C32F75] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 text-[200px] font-black text-white select-none">LV</div>
          <div className="absolute bottom-10 right-10 text-[200px] font-black text-white select-none">26</div>
        </div>
        <div className="mx-auto max-w-7xl text-center relative z-10">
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
          <p className="text-pink-200 font-light mb-10 max-w-7xl mx-auto">Premium gifts aren't purchased—they're inherited by time itself, becoming more precious with every passing year.</p>
          <Link href="/gifts" className="inline-flex items-center justify-center rounded-full border-2 border-white bg-white px-8 py-4 text-lg font-semibold text-pink-700 shadow-xl shadow-pink-500/30 transition hover:bg-pink-100 hover:border-pink-100 hover:scale-105 active:scale-95">
            Explore All Gift Guides <ArrowRight className="ml-3 h-5 w-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}