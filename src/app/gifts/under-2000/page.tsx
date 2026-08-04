import { Metadata } from 'next'
import { SmartImage } from '@/components/ui/SmartImage';
import Link from 'next/link';
import { Heart, Gift, Sparkles, ArrowRight, Star, Award, TrendingUp, Calendar, Search, Quote, CheckCircle, ShoppingCart } from 'lucide-react';
import { inrToUsd } from '@/utils/currency';
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';
import { organizationSchema, websiteSchema, collectionPageSchema } from '@/lib/schema-utils';

export const metadata: Metadata = {
  title:"35 Romantic Gifts Under ₹2,000 (2026) | LoveVerse",
  description: '35 romantic gifts under ₹2,000 ($24), including luxury gifts for girlfriends, boyfriends, anniversaries, couples, and special occasions. Premium curated collection.',
  keywords: 'romantic gifts under 2000, gifts under 2000 for girlfriend, gifts under 2000 for boyfriend, luxury gifts under 2000, premium romantic gifts, romantic gifts under $25, gifts under $25, anniversary gifts under 2000, luxury gifts under $25',
  alternates: {
    canonical: "https://www.myloveverse.com/gifts/under-2000",
  },

    openGraph: {
      title: "35 Romantic Gifts Under ₹2,000 (2026) | LoveVerse",
      description: "35 romantic gifts under ₹2,000 ($24), including luxury gifts for girlfriends, boyfriends, anniversaries, couples, and special occasions. Premium curated collection.",
      url: "https://www.myloveverse.com/gifts/under-2000",
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: "/og/gifts.jpg",
          width: 1200,
          height: 630,
          alt: "35 Romantic Gifts Under ₹2,000 (2026)",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "35 Romantic Gifts Under ₹2,000 (2026) | LoveVerse",
      description: "35 romantic gifts under ₹2,000 ($24), including luxury gifts for girlfriends, boyfriends, anniversaries, couples, and special occasions. Premium curated collection.",
      images: ["/og/gifts.jpg"],
    },
  };

const PriceTag = ({ inr, size = 'lg' }: { inr: number; size?: 'sm' | 'lg' }) => (
  <span className={`flex items-baseline gap-1.5`}>
    <span className={`${size === 'sm' ? 'text-purple-700 font-bold text-base' : 'text-purple-700 font-bold text-lg'}`}>₹{inr.toLocaleString()}</span>
    <span className={`${size === 'sm' ? 'text-gray-400 text-[10px]' : 'text-gray-400 text-xs'} font-medium`}>(${inrToUsd(inr)})</span>
  </span>
);

const topFeaturedGifts = [
  { title: 'Designer Jewelry Collection', budget: 1800, emotion: '9/10', personalization: 'High', description: 'Premium pieces that blend timeless design with emotional meaning.' },
  { title: 'Luxury Watch or Bracelet', budget: 1900, emotion: '9/10', personalization: 'High', description: 'A timepiece that becomes part of their everyday elegance.' },
  { title: 'Premium Photo Book', budget: 1500, emotion: '10/10', personalization: 'High', description: 'Professionally printed coffee-table book of your favorite moments.' },
  { title: "Couples' Spa Experience", budget: 2000, emotion: '9/10', personalization: 'Medium', description: 'Gift certificate for a premium spa day for two.' },
  { title: 'Custom Oil Painting', budget: 1800, emotion: '10/10', personalization: 'High', description: 'Professional artist commission of a meaningful photo.' },
  { title: 'Premium Leather Goods', budget: 1700, emotion: '8/10', personalization: 'High', description: 'Premium monogrammed leather bag, wallet, or accessories.' },
  { title: 'Exclusive Fragrance Set', budget: 1600, emotion: '8/10', personalization: 'Medium', description: 'Premium luxury brand fragrance collection.' },
  { title: 'Personalized Fine Jewelry', budget: 1900, emotion: '9/10', personalization: 'High', description: 'Custom-designed piece by a jeweler.' },
  { title: 'Weekend Getaway Package', budget: 2000, emotion: '10/10', personalization: 'Medium', description: 'Romantic weekend at a premium resort.' },
  { title: 'Bespoke Planner Set', budget: 1400, emotion: '8/10', personalization: 'High', description: 'Premium leather planner with custom monogramming.' },
];

const remainingGifts = [
  { title: 'Premium Silk Scarf', budget: 1200, emotion: '8/10', personalization: 'High', bestFor: 'Fashion Forward' },
  { title: 'Handcrafted Candle Collection', budget: 1400, emotion: '7/10', personalization: 'Low', bestFor: 'Home Ambiance' },
  { title: 'Designer Sunglasses', budget: 1800, emotion: '7/10', personalization: 'Low', bestFor: 'Daily Style' },
  { title: 'Premium Leather Journal', budget: 900, emotion: '8/10', personalization: 'High', bestFor: 'Thoughtful Souls' },
  { title: 'Wine Tasting Experience', budget: 1500, emotion: '9/10', personalization: 'Medium', bestFor: 'Date Night' },
  { title: 'Custom Portrait Gallery', budget: 1700, emotion: '10/10', personalization: 'High', bestFor: 'Wall Display' },
  { title: 'Premium Headphones', budget: 1900, emotion: '7/10', personalization: 'Low', bestFor: 'Music Lovers' },
  { title: 'Designer Perfume Bottle', budget: 1600, emotion: '8/10', personalization: 'Low', bestFor: 'Signature Scent' },
  { title: 'Engraved Premium Pen', budget: 1200, emotion: '8/10', personalization: 'High', bestFor: 'Professionals' },
  { title: 'Premium Skincare Set', budget: 1800, emotion: '7/10', personalization: 'Low', bestFor: 'Self Care' },
  { title: 'Designer Watch Band', budget: 1000, emotion: '7/10', personalization: 'Medium', bestFor: 'Watch Enthusiasts' },
  { title: 'Elegant Silk Pillowcase', budget: 1300, emotion: '8/10', personalization: 'Medium', bestFor: 'Luxury Sleep' },
  { title: 'Curated Book Collection', budget: 1400, emotion: '8/10', personalization: 'Low', bestFor: 'Book Lovers' },
  { title: 'Premium Bedding Set', budget: 1900, emotion: '8/10', personalization: 'Low', bestFor: 'Home Luxury' },
  { title: 'Premium Bluetooth Speaker', budget: 1700, emotion: '7/10', personalization: 'Low', bestFor: 'Audio Lovers' },
  { title: 'Engraved Flask Set', budget: 1200, emotion: '8/10', personalization: 'High', bestFor: 'Whiskey Lovers' },
  { title: 'Designer Wallet', budget: 1500, emotion: '7/10', personalization: 'Medium', bestFor: 'Daily Essential' },
  { title: 'Premium Robe Set', budget: 1800, emotion: '8/10', personalization: 'Low', bestFor: 'Lazy Mornings' },
  { title: 'Premium Travel Kit', budget: 1600, emotion: '7/10', personalization: 'Medium', bestFor: 'Travel Bugs' },
  { title: 'Keepsake Ring Box Display', budget: 1100, emotion: '8/10', personalization: 'High', bestFor: 'Proposals' },
  { title: 'Designer Sunglasses Case', budget: 800, emotion: '7/10', personalization: 'Medium', bestFor: 'Accessories' },
  { title: 'Premium Luggage Tag', budget: 1000, emotion: '7/10', personalization: 'High', bestFor: 'Travel Style' },
  { title: 'Bath Bomb Collection', budget: 1400, emotion: '7/10', personalization: 'Low', bestFor: 'Relaxation' },
  { title: 'Premium Coffee Table Book', budget: 1500, emotion: '8/10', personalization: 'Low', bestFor: 'Decor' },
  { title: 'Designer Jewelry Box', budget: 1300, emotion: '8/10', personalization: 'High', bestFor: 'Storage' },
];

const comparisonCards = [
  { type: 'Designer Jewelry', budget: 1800, emotion: '9/10', luxuryFeel: '9.5', bestFor: 'Special Occasions' },
  { type: 'Premium Watch', budget: 1900, emotion: '9/10', luxuryFeel: '9.5', bestFor: 'Investment Piece' },
  { type: 'Photo Book', budget: 1500, emotion: '10/10', luxuryFeel: '9.0', bestFor: 'Milestones' },
  { type: 'Spa Experience', budget: 2000, emotion: '9/10', luxuryFeel: '8.5', bestFor: 'Shared Moments' },
  { type: 'Oil Painting', budget: 1800, emotion: '10/10', luxuryFeel: '9.5', bestFor: 'Wall Display' },
  { type: 'Leather Goods', budget: 1700, emotion: '8/10', luxuryFeel: '9.0', bestFor: 'Daily Elegance' },
];

const occasionGifts = [
  { title: 'Anniversary', href: '/gifts/anniversary-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025831/pexels-harold-robles-21433282-13340660_nw8ips.jpg', excerpt: 'Celebrate your journey together with a meaningful keepsake.' },
  { title: "Valentine's Day", href: '/gifts/valentines-day-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998534/sheilabox-Ibrpih7rb4M-unsplash_cneh5q.jpg', excerpt: 'Romantic surprises that speak the language of love.' },
  { title: 'Birthday', href: '/gifts/gifts-for-girlfriend', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025834/pexels-naresh99-5301351_gm69ow.jpg', excerpt: 'Make their birthday unforgettable with a premium touch.' },
  { title: 'Proposal', href: '/gifts/proposal-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025832/pexels-jill-wellington-1638660-3309877_wkmbve.jpg', excerpt: 'Make the moment magical with a gift that complements your question.' },
  { title: 'Long Distance', href: '/gifts/soulmate-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998542/cornelia-ng-zZLhoEwGCeM-unsplash_odptvd.jpg', excerpt: 'Bridge the miles with gifts that say "I\'m thinking of you."' },
  { title: 'Wedding', href: '/gifts/wedding-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025497/sticker-it-E_dvFxEX9XU-unsplash_dnjbvm.jpg', excerpt: 'Celebrate their new beginning with a timeless gift.' },
];

const trendingGifts = [
  { title: 'Custom Portraits', description: 'Commissioned art is the #1 trending gift of 2026', popularity: 'Trending' },
  { title: 'Personalized Jewelry', description: 'Engraved pieces remain the most searched category', popularity: 'Popular' },
  { title: 'Premium Photo Books', description: 'Premium memory keepsakes are making a comeback', popularity: 'Rising' },
  { title: 'Spa & Wellness Experiences', description: 'Couples prefer experiences over material items', popularity: 'Trending' },
  { title: 'Designer Accessories', description: 'Premium leather goods are soaring in demand', popularity: 'Growing' },
];

const girlfriendIdeas = [
  { title: 'Designer Jewelry', description: 'Premium pieces from luxury brands she\'ll treasure forever.' },
  { title: 'Premium Photo Book', description: 'Coffee-table book of your favorite memories together.' },
  { title: 'Luxury Watch', description: 'Timeless timepiece for her signature style.' },
  { title: 'Custom Oil Painting', description: 'Professional art commission of your best moment.' },
  { title: 'Premium Silk Robe', description: 'Luxury sleepwear for indulgent mornings.' },
  { title: 'Designer Handbag', description: 'Premium bag she\'ll carry thinking of you daily.' },
  { title: 'Designer Perfume', description: 'Signature scent as her personal luxury ritual.' },
  { title: 'Bespoke Jewelry Box', description: 'Custom luxury box for storing precious items.' },
];

const boyfriendIdeas = [
  { title: 'Premium Watch', description: 'Timeless timepiece for his everyday companion.' },
  { title: 'Designer Leather Wallet', description: 'Premium quality wallet he\'ll carry always.' },
  { title: 'Weekend Getaway', description: 'Meaningful time at a premium destination.' },
  { title: 'Designer Sunglasses', description: 'Premium eyewear for his signature style.' },
  { title: 'Premium Headphones', description: 'High-quality audio for the music lover.' },
  { title: 'Custom Oil Painting', description: 'Professional art of a meaningful moment.' },
  { title: 'Designer Cologne Set', description: 'Premium fragrance from a designer house.' },
  { title: 'Designer Accessory', description: 'Premium belt, tie, or cufflinks.' },
];

const internalLinks = [
  { title: 'Gifts For Girlfriend', href: '/gifts/gifts-for-girlfriend', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025834/pexels-naresh99-5301351_gm69ow.jpg', excerpt: 'Find the perfect premium gift she\'ll cherish forever.' },
  { title: 'Gifts For Boyfriend', href: '/gifts/gifts-for-boyfriend', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025831/pexels-harold-robles-21433282-13340660_nw8ips.jpg', excerpt: 'Premium picks for the special man in your life.' },
  { title: 'Anniversary Gifts', href: '/gifts/anniversary-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998534/sheilabox-Ibrpih7rb4M-unsplash_cneh5q.jpg', excerpt: 'Celebrate your love with a meaningful anniversary surprise.' },
  { title: 'Luxury Romantic Gifts', href: '/gifts/luxury-romantic-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025497/sticker-it-E_dvFxEX9XU-unsplash_dnjbvm.jpg', excerpt: 'Premium curated gifts for those special milestone moments.' },
  { title: 'Gifts Under ₹1,000', href: '/gifts/under-1000', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998542/cornelia-ng-zZLhoEwGCeM-unsplash_odptvd.jpg', excerpt: 'Beautiful romantic gifts at an affordable budget.' },
  { title: 'Gifts Under ₹5,000', href: '/gifts/under-5000', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025832/pexels-jill-wellington-1638660-3309877_wkmbve.jpg', excerpt: 'Upgrade to premium luxury gifts at the next level.' },
];

const evaluationCriteria = [
  { icon: Heart, title: 'Emotional Impact', desc: 'Does this gift create a genuine emotional response? We prioritize items that spark joy, nostalgia, and connection.' },
  { icon: Star, title: 'Value for Money', desc: 'Is the price justified by the quality? We compare material, craftsmanship, and brand reputation against the ₹2,000 ceiling.' },
  { icon: Gift, title: 'Personalization', desc: 'Can the gift be customized? Monograms, engravings, and personalized elements dramatically increase sentimental value.' },
  { icon: Award, title: 'Material Quality', desc: 'We assess materials—genuine leather, precious metals, premium fabrics—for durability and tactile appeal.' },
  { icon: TrendingUp, title: 'Long-Term Usefulness', desc: 'Will this gift be used and appreciated for years? We favor items that age beautifully and remain relevant.' },
  { icon: ShoppingCart, title: 'India & USA Availability', desc: 'Every gift on this list is available for purchase in both India and the United States through reliable retailers.' },
];

export default function Under2000Page() {
  const allGifts = [...topFeaturedGifts, ...remainingGifts];

  return (
    <main className="min-h-screen bg-white">
      {/* JSON-LD Schema - Organization */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }} />
      {/* JSON-LD Schema - WebSite */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema()) }} />
      {/* JSON-LD Schema - CollectionPage */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionPageSchema({
        name: '35 Romantic Gifts Under ₹2,000 (2026)',
        description: '35 romantic gifts under ₹2,000 ($24), including luxury gifts for girlfriends, boyfriends, anniversaries, couples, and special occasions. Premium curated collection.',
        url: '/gifts/under-2000',
      })) }} />
      {/* JSON-LD Schema - FAQPage */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
          { '@type': 'Question', name: 'What is the best romantic gift under ₹2,000 ($24)?', acceptedAnswer: { '@type': 'Answer', text: 'Premium watches, designer jewelry, professional photo books, or commissioned art offer lasting value. Quality and personalization matter most at this budget level.' } },
          { '@type': 'Question', name: 'What can I gift my girlfriend under ₹2,000 ($24)?', acceptedAnswer: { '@type': 'Answer', text: 'Designer jewelry, luxury watches, premium photo books, custom paintings, or luxury accessories she\'ll use or display daily. She\'ll appreciate the thoughtfulness.' } },
          { '@type': 'Question', name: 'What can I gift my boyfriend under ₹2,000 ($24)?', acceptedAnswer: { '@type': 'Answer', text: 'Premium watches, designer wallets, luxury experiences, custom art, or high-quality accessories he\'ll use regularly. Practical yet romantic.' } },
          { '@type': 'Question', name: 'Is ₹2,000 ($24) enough for true luxury?', acceptedAnswer: { '@type': 'Answer', text: 'Absolutely. A ₹1,800 ($22) designer piece feels more luxurious than a ₹5,000 ($60) generic item. Craftsmanship matters more than price.' } },
          { '@type': 'Question', name: 'What luxury brands should I consider under ₹2,000?', acceptedAnswer: { '@type': 'Answer', text: 'Mid-tier luxury brands: designer accessories, premium watch brands, luxury fragrances, and professional services like commissioned art.' } },
          { '@type': 'Question', name: 'One premium gift or multiple items at ₹2,000?', acceptedAnswer: { '@type': 'Answer', text: 'One carefully chosen luxury item often feels more special. A ₹1,800 ($22) designer watch has more impact than five ₹400 ($5) items.' } },
          { '@type': 'Question', name: 'How to make it feel truly special under ₹2,000?', acceptedAnswer: { '@type': 'Answer', text: 'Focus on personalization, quality materials, and presentation. Premium packaging, heartfelt letter, and right moment matter most.' } },
          { '@type': 'Question', name: 'Experiences vs. physical gifts under ₹2,000?', acceptedAnswer: { '@type': 'Answer', text: 'Both work beautifully. Luxury spa creates memories, while designer piece becomes lasting keepsake. Consider combining both for maximum impact.' } },
        ]})
      }} />
      {/* JSON-LD Schema - BreadcrumbList */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.myloveverse.com' },
          { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://www.myloveverse.com/gifts' },
          { '@type': 'ListItem', position: 3, name: 'Under ₹2,000', item: 'https://www.myloveverse.com/gifts/under-2000' },
        ]})
      }} />
      {/* JSON-LD Schema - Article */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'Best Romantic Gifts Under ₹2,000 (2026) | LoveVerse', description: 'Discover premium romantic gifts under ₹2,000 ($24) for couples. Luxury gift ideas with exquisite presentation and lasting sentimental value.', author: { '@type': 'Organization', name: 'LoveVerse' }, datePublished: '2026-01-01', dateModified: '2026-06-01' })
      }} />
      {/* JSON-LD Schema - ItemList */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'ItemList', name: 'Best Romantic Gifts Under ₹2,000 (2026) | LoveVerse', description: '35 romantic gifts under ₹2,000 ($24), including luxury gifts for girlfriends, boyfriends, anniversaries, couples, and special occasions. Premium curated collection.', numberOfItems: allGifts.length, itemListElement: allGifts.map((gift, index) => ({ '@type': 'ListItem', position: index + 1, name: gift.title })) })
      }} />

      {/* ===== 1. HERO ===== */}
      <section className="relative isolate overflow-hidden min-h-[75vh] flex items-center px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10">
          <SmartImage src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025828/pexels-faizialiphotography-9267840_bpmujj.jpg" alt="Romantic gifts under 2000" fill sizes="100vw" className="object-cover" priority
          variant="hero"
        />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-purple-950/80 via-violet-900/60 to-fuchsia-900/60" />
        <div className="mx-auto max-w-7xl w-full relative z-10 pt-20 pb-16">
          <div className="max-w-7xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-purple-400" />
              <span className="text-purple-300 text-xs sm:text-sm uppercase tracking-[0.4em] font-medium">LoveVerse Royal Collection</span>
              <div className="h-px w-8 bg-purple-400" />
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] mb-4 text-white">35 Romantic Gifts Under ₹2,000 <span className="text-purple-300">(2026)</span></h1>
            <p className="text-xl sm:text-2xl md:text-3xl font-light text-purple-100 mb-4">Luxury Collection</p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-5 py-2.5 text-sm text-white/90"><Sparkles className="h-4 w-4 text-purple-300" /> 35 Curated Gifts</span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-5 py-2.5 text-sm text-white/90"><Heart className="h-4 w-4 text-purple-300" /> For Girlfriend • Boyfriend • Couples</span>
            </div>
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <Link href="#top-10" className="inline-flex items-center gap-2 rounded-full bg-purple-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-purple-500/30 transition hover:bg-purple-500 hover:scale-105 active:scale-95">
                Explore 35 Gifts <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/gift-finder" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-7 py-3.5 text-base font-medium text-white transition hover:bg-white/20">
                Find Your Perfect Gift <Sparkles className="h-4 w-4" />
              </Link>
            </div>
            <div className="w-24 h-px bg-gradient-to-r from-purple-400 to-transparent mb-6" />
            <p className="text-lg sm:text-xl text-white/80 max-w-4xl leading-relaxed font-light">Discover premium, personalized gifts that prove thoughtfulness outshines price tags. Enter the world of curated gifting at ₹2,000 ($24).</p>
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-7xl">
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 text-center">
              <div className="text-2xl sm:text-3xl font-bold text-purple-200">35</div>
              <p className="text-xs text-white/60 mt-1 uppercase tracking-wider">Curated Ideas</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 text-center">
              <div className="text-2xl sm:text-3xl font-bold text-purple-200">₹1-2K</div>
              <p className="text-xs text-white/60 mt-1 uppercase tracking-wider">Price Range ($12-24)</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 text-center">
              <div className="text-2xl sm:text-3xl font-bold text-purple-200">9.5/10</div>
              <p className="text-xs text-white/60 mt-1 uppercase tracking-wider">Quality Score</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 text-center">
              <div className="text-2xl sm:text-3xl font-bold text-purple-200">2026</div>
              <p className="text-xs text-white/60 mt-1 uppercase tracking-wider">Edition</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 2. EDITOR'S CHOICE ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.35em] text-purple-600 mb-3 font-medium">Featured Collection</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">Editor's Choice</h2>
            <p className="text-gray-500 mt-3 max-w-xl leading-relaxed">Our editors personally curated these premium picks for maximum emotional impact.</p>
          </div>
          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-3xl overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-purple-900/40 shadow-2xl">
              <div className="grid md:grid-cols-2 h-full">
                <div className="relative h-[240px] md:h-full min-h-[280px]">
                  <SmartImage src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&h=600&fit=crop" alt="Editor's Choice Designer Jewelry" fill sizes="100vw" className="object-cover"
          variant="card"
        />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent md:bg-gradient-to-r md:from-black/50 md:to-transparent" />
                </div>
                <div className="p-8 sm:p-10 flex flex-col justify-center text-white">
                  <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 text-xs mb-6 w-fit border border-white/10">
                    <Award className="h-3.5 w-3.5 text-purple-300" /> Editor's Choice
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-3">Designer Jewelry Collection</h3>
                  <div className="flex items-center gap-2 mb-4">
                    <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-sm text-white/80">Quality Score <strong className="text-white">9.8</strong></span>
                  </div>
                  <p className="text-white/70 leading-relaxed mb-4 text-sm">Premium pieces that blend timeless design with emotional meaning.</p>
                  <PriceTag inr={1800} />
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="flex-1 rounded-2xl overflow-hidden bg-gradient-to-br from-purple-50 to-white border border-purple-100 shadow-sm hover:shadow-lg transition-all">
                <div className="grid grid-cols-2 h-full">
                  <div className="p-6 flex flex-col justify-center">
                    <p className="text-xs uppercase tracking-wider text-purple-600 font-medium mb-2">Curated Pick</p>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Premium Photo Book</h3>
                    <div className="flex items-center gap-1.5 mb-2">
                      <Star className="h-3.5 w-3.5 text-yellow-400 fill-yellow-400" />
                      <span className="text-xs text-gray-500">Score <strong>9.9</strong></span>
                    </div>
                    <p className="text-gray-600 text-xs leading-relaxed">Professionally printed coffee-table book.</p>
                    <PriceTag inr={1500} />
                  </div>
                  <div className="relative h-full min-h-[160px]">
                    <SmartImage src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=600&fit=crop" alt="Premium Photo Book" fill sizes="100vw" className="object-cover"
          variant="card"
        />
                  </div>
                </div>
              </div>
              <div className="flex-1 rounded-2xl overflow-hidden bg-gradient-to-br from-purple-50 to-white border border-purple-100 shadow-sm hover:shadow-lg transition-all">
                <div className="grid grid-cols-2 h-full">
                  <div className="p-6 flex flex-col justify-center">
                    <p className="text-xs uppercase tracking-wider text-purple-600 font-medium mb-2">Curated Pick</p>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Luxury Watch</h3>
                    <div className="flex items-center gap-1.5 mb-2">
                      <Star className="h-3.5 w-3.5 text-yellow-400 fill-yellow-400" />
                      <span className="text-xs text-gray-500">Score <strong>9.7</strong></span>
                    </div>
                    <p className="text-gray-600 text-xs leading-relaxed">A timepiece that becomes part of their everyday elegance.</p>
                    <PriceTag inr={1900} />
                  </div>
                  <div className="relative h-full min-h-[160px]">
                    <SmartImage src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&h=600&fit=crop" alt="Luxury Watch" fill sizes="100vw" className="object-cover"
          variant="card"
        />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 3. STORYTELLING ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-purple-50 to-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.35em] text-purple-600 mb-3 font-medium text-center">LoveVerse Storytelling</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-8 text-center">Why Gifts Under ₹2,000 <span className="text-purple-600">($24)</span> Feel Truly Special</h2>
          <div className="prose prose-lg prose-purple max-w-none">
            <div className="space-y-6 text-gray-700 leading-relaxed max-w-4xl mx-auto">
              <p className="text-xl text-gray-800 font-light leading-relaxed">At ₹2,000 ($24), you enter the sweet spot of meaningful gifting—where quality meets affordability, and craftsmanship outshines price tags.</p>
              <p>There is a magical threshold in gift-giving. Below ₹1,000 ($12), you're working with creativity and thoughtfulness. Above ₹5,000 ($60), you enter investment territory. But at ₹2,000 ($24), something special happens: you can afford genuine craftsmanship, premium materials, and lasting quality—all without breaking the bank.</p>

              <details className="group rounded-2xl border border-purple-200/60 bg-white/80 p-6 my-8 cursor-pointer open:shadow-md transition-all">
                <summary className="list-none flex items-center justify-between text-purple-700 font-semibold text-sm uppercase tracking-wider">
                  <span className="flex items-center gap-2"><Quote className="h-4 w-4" /> Continue Reading the Full Story</span>
                  <span className="text-xs text-purple-400 group-open:hidden">▼ Click to expand</span>
                  <span className="text-xs text-purple-400 hidden group-open:inline">▲ Click to collapse</span>
                </summary>
                <div className="mt-6 space-y-6 text-gray-700 leading-relaxed border-t border-purple-100 pt-6">
                  <p>This is the budget where a designer wallet becomes a daily reminder of your love. Where a handcrafted candle collection transforms an ordinary evening into a romantic ritual. Where a custom oil painting captures your most precious memory in a way that feels gallery-worthy. Each item at this price point carries weight. Not just emotional weight (though that's plentiful), but actual physical quality—leather that ages beautifully, wood that warms with time, metal that holds its polish.</p>
                  
                  <div className="bg-gradient-to-r from-purple-50 to-fuchsia-50 rounded-3xl p-8">
                    <Quote className="h-8 w-8 text-purple-600 mb-4 opacity-60" />
                    <p className="text-xl text-gray-700 italic font-light leading-relaxed">&ldquo;A ₹1,800 ($22) designer piece chosen with intention feels infinitely more elegant than a ₹5,000 ($60) generic item. True luxury is not about what you spend—it's about what you choose.&rdquo;</p>
                  </div>

                  <p>Think about the last truly meaningful gift you received. Was it the most expensive? Or was it the one that felt carefully selected—the one that proved the giver understood your taste, your style, your desires? At ₹2,000 ($24), you can afford to be both generous and specific. You can choose a premium brand without the premium anxiety. You can invest in quality without sacrificing practicality.</p>
                  <p>This is why curated gifts under ₹2,000 ($24) are having a moment in 2026. Couples are realizing that the most romantic gesture isn't the one that costs the most—it's the one that shows the most understanding. A monogrammed leather journal knows they love to write. A designer perfume set knows their favorite scent family. A premium spa voucher knows they need a break. These gifts whisper: <em>I see you. I know you. I chose this just for you.</em></p>
                  <p>At LoveVerse, we believe that true thoughtfulness is intention made tangible. And at ₹2,000 ($24), your intention can be as lavish as your imagination. Whether it's a designer piece she'll wear for years, a premium experience you'll share for a weekend, or a custom creation that captures your unique story—this is the budget where love becomes art.</p>
                  <p>The best part? When you give a thoughtfully chosen ₹2,000 ($24) gift, your partner won't think about the price. They'll think about the thought. They'll feel the quality. They'll treasure the memory. And they'll know, without a doubt, that your love is priceless.</p>
                </div>
              </details>

              <div className="bg-gradient-to-r from-purple-50 to-violet-50 rounded-3xl p-8 my-10">
                <h4 className="text-lg font-bold text-gray-900 mb-4">The Five Pillars of Meaningful Gifting at ₹2,000 ($24)</h4>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { title: 'Craftsmanship', desc: 'Look for hand-stitching, precision engineering, artisanal finishing.' },
                    { title: 'Material Quality', desc: 'Genuine leather, precious metals, premium fabrics that improve with age.' },
                    { title: 'Brand Heritage', desc: 'Choose brands with a story—their reputation adds intrinsic value.' },
                    { title: 'Personalization', desc: 'Monograms, engravings, and custom elements make it unmistakably theirs.' },
                    { title: 'Presentation', desc: 'Premium packaging elevates the unboxing into a ceremony of love.' },
                    { title: 'Lasting Value', desc: 'Items that can be treasured, used, and passed down through generations.' },
                  ].map((p) => (
                    <div key={p.title} className="bg-white rounded-2xl p-4 shadow-sm border border-purple-100">
                      <h5 className="font-bold text-gray-900 text-sm mb-1">{p.title}</h5>
                      <p className="text-xs text-gray-500">{p.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 4. TOP 10 FEATURED ===== */}
      <section id="top-10" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-purple-600 mb-3 font-medium">Premium Selection</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">Top 10 Featured Gifts Under ₹2,000 <span className="text-purple-600">($24)</span></h2>
            <p className="text-gray-500 mt-3 max-w-2xl leading-relaxed">These premium options offer exceptional value, personalization potential, and lasting emotional impact.</p>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {topFeaturedGifts.map((gift, idx) => (
              <div key={gift.title} className="relative group rounded-3xl border border-purple-200/60 bg-white p-6 sm:p-8 hover:shadow-xl hover:border-purple-400 transition-all duration-500 overflow-hidden">
                <div className="absolute -top-4 -right-4 text-[120px] sm:text-[140px] font-black text-purple-100/60 select-none leading-none pointer-events-none">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 flex-1">{gift.title}</h3>
                    <span className="text-2xl sm:text-3xl font-black text-purple-600/20">0{idx + 1}</span>
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-6 max-w-xl">{gift.description}</p>
                  <div className="flex flex-wrap gap-4 sm:gap-6">
                    <div className="bg-purple-50 rounded-xl px-4 py-2.5">
                      <PriceTag inr={gift.budget} />
                      <p className="text-gray-500 text-[10px] uppercase tracking-wider">Budget</p>
                    </div>
                    <div className="bg-purple-50 rounded-xl px-4 py-2.5">
                      <p className="text-purple-700 font-bold text-lg">{gift.emotion}</p>
                      <p className="text-gray-500 text-[10px] uppercase tracking-wider">Emotion</p>
                    </div>
                    <div className="bg-purple-50 rounded-xl px-4 py-2.5">
                      <p className="text-purple-700 font-bold text-lg">{gift.personalization}</p>
                      <p className="text-gray-500 text-[10px] uppercase tracking-wider">Custom</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 5. COMPARISON CARDS ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Gift Comparison</h2>
          <p className="text-gray-600 mb-12 max-w-2xl leading-relaxed">See how premium budget gifts stack up. At ₹2,000 ($24), quality is about craftsmanship and personalization.</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {comparisonCards.map((card) => (
              <div key={card.type} className="rounded-3xl border border-purple-200 bg-white p-6 sm:p-8 hover:shadow-lg hover:border-purple-400 transition-all">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{card.type}</h3>
                <div className="mb-4"><PriceTag inr={card.budget} /></div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Quality Feel</span>
                    <span className="text-lg font-bold text-purple-700">{card.luxuryFeel}</span>
                  </div>
                  <div className="w-full bg-purple-100 rounded-full h-2">
                    <div className="bg-purple-600 rounded-full h-2" style={{ width: `${parseFloat(card.luxuryFeel) * 10}%` }} />
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-sm text-gray-500">Emotion</span>
                    <span className="text-lg font-bold text-purple-700">{card.emotion}</span>
                  </div>
                  <div className="w-full bg-purple-100 rounded-full h-2">
                    <div className="bg-purple-600 rounded-full h-2" style={{ width: `${parseInt(card.emotion[0]) * 10}%` }} />
                  </div>
                  <div className="border-t border-purple-100 pt-4 mt-4">
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">Best For</p>
                    <p className="text-gray-900 font-semibold mt-1">{card.bestFor}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 6. GIFTS FOR GIRLFRIEND ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50/40 to-white">
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Thoughtful Gifts For Girlfriend</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">At ₹2,000 ($24), choose pieces that make her feel truly cherished. Premium materials, personal touches, and items she'll use or display daily.</p>
              <div className="space-y-4">
                {girlfriendIdeas.slice(0, 4).map((idea) => (
                  <div key={idea.title} className="flex gap-4 items-start bg-white rounded-xl p-4 border border-purple-100 shadow-sm">
                    <Heart className="h-5 w-5 text-purple-600 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900">{idea.title}</h4>
                      <p className="text-gray-500 text-sm mt-0.5">{idea.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2 relative">
              <div className="relative h-[260px] sm:h-[380px] lg:h-[420px] rounded-3xl overflow-hidden bg-gradient-to-br from-purple-200 via-purple-100 to-fuchsia-100 shadow-2xl flex items-center justify-center">
                <div className="text-center p-8">
                  <Heart className="h-16 w-16 text-purple-300/60 mx-auto mb-4" />
                  <p className="text-purple-400/80 font-medium text-lg">Designer Jewelry</p>
                  <p className="text-purple-300/60 text-sm mt-1">Quality Score 9.8</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 7. GIFTS FOR BOYFRIEND ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="relative h-[260px] sm:h-[380px] lg:h-[420px] rounded-3xl overflow-hidden bg-gradient-to-br from-violet-200 via-purple-100 to-indigo-100 shadow-2xl flex items-center justify-center">
                <div className="text-center p-8">
                  <Gift className="h-16 w-16 text-purple-300/60 mx-auto mb-4" />
                  <p className="text-purple-400/80 font-medium text-lg">Premium Watch</p>
                  <p className="text-purple-300/60 text-sm mt-1">Quality Score 9.5</p>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Thoughtful Gifts For Boyfriend</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">Choose items that reflect his style and aspirations. At ₹2,000 ($24), prioritize quality materials and personalization that shows thoughtfulness.</p>
              <div className="space-y-4">
                {boyfriendIdeas.slice(0, 4).map((idea) => (
                  <div key={idea.title} className="flex gap-4 items-start bg-white rounded-xl p-4 border border-purple-100 shadow-sm">
                    <Gift className="h-5 w-5 text-purple-600 flex-shrink-0 mt-1" />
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

      {/* ===== 8. 25 MORE CARDS ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50/30 to-white">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">25 More Curated Ideas Under ₹2,000 <span className="text-purple-600">($24)</span></h2>
          <p className="text-gray-600 mb-12 max-w-7xl leading-relaxed">Expand your options with these thoughtfully curated premium alternatives.</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {remainingGifts.map((gift) => (
              <div key={gift.title} className="group relative rounded-2xl border border-purple-200 bg-white p-5 hover:border-purple-400 hover:shadow-lg transition-all cursor-default">
                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-purple-700 transition-colors">{gift.title}</h3>
                <div className="mb-3"><PriceTag inr={gift.budget} /></div>
                <div className="flex items-center gap-1 text-xs text-yellow-500 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`h-3 w-3 ${i < parseInt(gift.emotion[0]) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`} />
                  ))}
                  <span className="text-gray-400 ml-1">Quality Score</span>
                </div>
                <div className="border-t border-purple-100 pt-3 mt-3">
                  <p className="text-xs text-gray-500"><span className="font-medium text-gray-700">Best For:</span> {gift.bestFor}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 9. TRENDS ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-3 mb-3">
            <TrendingUp className="h-5 w-5 text-purple-600" />
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Trending Gifts 2026</h2>
          </div>
          <p className="text-gray-500 mb-12 max-w-7xl leading-relaxed">These gift categories are gaining popularity this year.</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {trendingGifts.map((item) => (
              <div key={item.title} className="group rounded-2xl border border-purple-200 bg-gradient-to-b from-white to-purple-50/30 p-6 hover:border-purple-400 hover:shadow-lg transition-all">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1 text-xs font-medium text-purple-700 mb-4">
                  <Calendar className="h-3 w-3" /> {item.popularity}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-purple-700 transition-colors">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 10. OCCASIONS ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50/30 to-white">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Gifts By Occasion</h2>
          <p className="text-gray-500 mb-12 max-w-7xl leading-relaxed">Find the perfect gift for every special moment.</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {occasionGifts.map((occasion) => (
              <Link key={occasion.title} href={occasion.href} className="group relative rounded-3xl overflow-hidden h-[280px] block">
                <SmartImage src={occasion.image} alt={occasion.title} fill className="object-cover transition duration-700 group-hover:scale-105"
          variant="card"
        />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-purple-200 transition-colors">{occasion.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{occasion.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 11. HOW WE EVALUATED ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs uppercase tracking-[0.35em] text-purple-600 mb-3 font-medium text-center">Our Methodology</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 text-center">How We Evaluated These 35 Gifts</h2>
          <p className="text-gray-500 mb-12 text-center max-w-2xl mx-auto leading-relaxed">Every gift on this list was assessed against six rigorous criteria to ensure it meets the LoveVerse standard for quality, sentiment, and value.</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {evaluationCriteria.map((criterion) => (
              <div key={criterion.title} className="bg-white rounded-2xl p-6 border border-purple-100 shadow-sm hover:shadow-md transition-all">
                <div className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-purple-100 text-purple-700 mb-4">
                  <criterion.icon className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-2">{criterion.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{criterion.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 12. WHERE TO BUY ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50/30 to-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.35em] text-purple-600 mb-3 font-medium text-center">Shopping Guide</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 text-center">Where to Buy in India & the USA</h2>
          <p className="text-gray-500 mb-12 text-center max-w-2xl mx-auto leading-relaxed">These trusted retailers carry premium gifts under ₹2,000 ($24) with reliable delivery and customer service.</p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-3xl border border-purple-200 bg-gradient-to-br from-purple-50 to-white p-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">🇮🇳</span>
                <h3 className="text-2xl font-bold text-gray-900">Where to Buy in India</h3>
              </div>
              <ul className="space-y-4">
                {[
                  { name: 'Amazon India', url: 'https://www.amazon.in', desc: 'Wide selection of premium gifts with fast delivery across India.' },
                  { name: 'Flipkart', url: 'https://www.flipkart.com', desc: 'Competitive prices on designer accessories, watches, and more.' },
                  { name: 'Myntra', url: 'https://www.myntra.com', desc: 'Curated fashion and lifestyle gifts with easy returns.' },
                  { name: 'Archies', url: 'https://www.archiesonline.com', desc: 'Specialty romantic gifts, cards, and personalized items.' },
                  { name: 'Tata CLiQ Luxury', url: 'https://www.tatacliq.com', desc: 'Premium and luxury segment gifts with assured authenticity.' },
                ].map((store) => (
                  <li key={store.name} className="flex gap-3 items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <a href={store.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-purple-700 hover:text-purple-800 transition-colors">{store.name}</a>
                      <p className="text-sm text-gray-500 mt-0.5">{store.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-purple-200 bg-gradient-to-br from-purple-50 to-white p-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">🇺🇸</span>
                <h3 className="text-2xl font-bold text-gray-900">Where to Buy in the USA</h3>
              </div>
              <ul className="space-y-4">
                {[
                  { name: 'Amazon', url: 'https://www.amazon.com', desc: 'Vast selection with Prime shipping and easy returns.' },
                  { name: 'Etsy', url: 'https://www.etsy.com', desc: 'Handcrafted, personalized, and artisan-crafted unique gifts.' },
                  { name: 'Target', url: 'https://www.target.com', desc: 'Affordable premium brands with convenient in-store pickup.' },
                  { name: 'Walmart', url: 'https://www.walmart.com', desc: 'Budget-friendly options with free delivery on many items.' },
                  { name: 'Hallmark', url: 'https://www.hallmark.com', desc: 'Specialty romantic gifts, jewelry, and personalized keepsakes.' },
                ].map((store) => (
                  <li key={store.name} className="flex gap-3 items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <a href={store.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-purple-700 hover:text-purple-800 transition-colors">{store.name}</a>
                      <p className="text-sm text-gray-500 mt-0.5">{store.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 13. PEOPLE ALSO SEARCH FOR ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-3 mb-8">
            <Search className="h-5 w-5 text-purple-600" />
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">People Also Search For</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              { text: 'Gifts For Girlfriend Under ₹2,000', href: '/gifts/gifts-for-girlfriend' },
              { text: 'Gifts For Boyfriend Under ₹2,000', href: '/gifts/gifts-for-boyfriend' },
              { text: 'Anniversary Gifts Under ₹2,000 ($24)', href: '/gifts/anniversary-gifts' },
              { text: 'Premium Gifts For Couples', href: '/gifts/under-2000' },
              { text: 'Romantic Gifts Under $25', href: '/gifts/under-2000' },
              { text: 'Romantic Date Night Gifts', href: '/gifts/experience-gifts-for-couples' },
              { text: 'Gifts Under ₹5,000 ($60)', href: '/gifts/under-5000' },
              { text: 'Gifts Under ₹10,000 ($120)', href: '/gifts/under-10000' },
            ].map((item) => (
              <Link key={item.text} href={item.href} className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white px-5 py-3 text-sm font-medium text-gray-700 hover:border-purple-400 hover:bg-purple-50 hover:text-purple-700 transition-all shadow-sm">
                <Search className="h-3.5 w-3.5 text-purple-400" /> {item.text}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 14. EEAT TRUST BLOCK ===== */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-900 via-violet-900 to-purple-800 text-white">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.4em] text-purple-300 mb-3 font-medium">Trust & Authority</p>
            <h2 className="text-3xl sm:text-4xl font-bold">Reviewed by LoveVerse Editorial Team</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6 mb-10">
            <div className="rounded-2xl border border-purple-200/20 bg-white/5 backdrop-blur-sm p-6 text-center">
              <p className="text-2xl font-bold text-purple-200 mb-1">Last Updated</p>
              <p className="text-purple-300/70 text-sm">June 2026</p>
            </div>
            <div className="rounded-2xl border border-purple-200/20 bg-white/5 backdrop-blur-sm p-6 text-center">
              <p className="text-2xl font-bold text-purple-200 mb-1">Research Methodology</p>
              <p className="text-purple-300/70 text-sm">6-point evaluation framework</p>
            </div>
            <div className="rounded-2xl border border-purple-200/20 bg-white/5 backdrop-blur-sm p-6 text-center">
              <p className="text-2xl font-bold text-purple-200 mb-1">Expert Curated</p>
              <p className="text-purple-300/70 text-sm">50+ hours of research</p>
            </div>
          </div>
          <div className="max-w-3xl mx-auto">
            <p className="text-purple-200/80 text-center text-sm leading-relaxed">
              Every gift on this page has been independently researched, curated, and evaluated by the LoveVerse editorial team. We do not accept payment for inclusion in our gift guides. Our recommendations are based solely on quality, emotional impact, value for money, and availability in both India and the United States.
            </p>
          </div>
        </div>
      </section>

      {/* ===== 15. FAQ ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs uppercase tracking-[0.35em] text-purple-600 mb-3 font-medium">Help & Guidance</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-500 mb-12 max-w-7xl leading-relaxed">Everything you need to know about choosing premium gifts under ₹2,000 ($24).</p>
          <div className="space-y-5">
            {[
              { q: 'What is the best romantic gift under ₹2,000 ($24)?', a: 'Premium watches, designer jewelry, professional photo books, or commissioned art offer lasting value. Quality and personalization matter most at this budget level.' },
              { q: 'What can I gift my girlfriend under ₹2,000 ($24)?', a: 'Designer jewelry, luxury watches, premium photo books, custom paintings, or luxury accessories she\'ll use or display daily.' },
              { q: 'What can I gift my boyfriend under ₹2,000 ($24)?', a: 'Premium watches, designer wallets, luxury experiences, custom art, or high-quality accessories he\'ll use regularly.' },
              { q: 'Is ₹2,000 ($24) enough for true luxury?', a: 'Absolutely. A ₹1,800 ($22) designer piece feels more luxurious than a ₹5,000 ($60) generic item. Craftsmanship matters more than price.' },
              { q: 'One premium gift or multiple items at ₹2,000?', a: 'One carefully chosen luxury item often feels more special. A ₹1,800 ($22) designer watch has more impact than five ₹400 ($5) items.' },
              { q: 'How to make it feel truly special under ₹2,000?', a: 'Focus on personalization, quality materials, and presentation. Premium packaging, heartfelt letter, and right moment matter most.' },
              { q: 'Experiences vs. physical gifts under ₹2,000?', a: 'Both work beautifully. Luxury spa creates memories, while designer piece becomes lasting keepsake.' },
              { q: 'What luxury brands should I consider under ₹2,000?', a: 'Mid-tier luxury brands: designer accessories, premium watch brands, luxury fragrances, and professional services.' },
            ].map((faq) => (
              <details key={faq.q} className="group rounded-2xl border border-purple-200/80 bg-white/80 backdrop-blur-sm p-6 hover:border-purple-400/80 transition-all shadow-sm">
                <summary className="cursor-pointer flex items-start gap-4 text-base sm:text-lg font-semibold text-gray-900 list-none">
                  <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-purple-100 text-purple-700 text-sm font-bold flex-shrink-0 select-none group-open:bg-purple-700 group-open:text-white transition-all">
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">−</span>
                  </span>
                  <span className="pt-1">{faq.q}</span>
                </summary>
                <div className="mt-5 ml-12 text-gray-600 leading-relaxed border-t border-purple-100 pt-5"><p>{faq.a}</p></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 16. RELATED ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50/20 to-white">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Related Gift Guides</h2>
          <p className="text-gray-500 mb-12 max-w-7xl leading-relaxed">Continue exploring our curated collection.</p>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {internalLinks.map((link) => (
              <Link key={link.title} href={link.href} className="group relative rounded-3xl overflow-hidden h-[300px] block shadow-sm hover:shadow-xl transition-all duration-500">
                <SmartImage src={link.image} alt={link.title} fill className="object-cover transition duration-700 group-hover:scale-105"
          variant="card"
        />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-purple-200 transition-colors">{link.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed mb-4">{link.excerpt}</p>
                  <span className="inline-flex items-center gap-2 text-purple-300 text-sm font-medium group-hover:gap-3 transition-all">Read Guide <ArrowRight className="h-4 w-4" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 17. CTA ===== */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-950 via-violet-900 to-fuchsia-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-[200px] font-black text-purple-200 select-none">L</div>
          <div className="absolute bottom-10 right-10 text-[200px] font-black text-purple-200 select-none">V</div>
        </div>
        <div className="mx-auto max-w-7xl text-center relative z-10">
          <p className="text-xs uppercase tracking-[0.4em] text-purple-300 mb-6 font-medium">LoveVerse Royal Edit</p>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-tight mb-8">Thoughtfulness is intention made tangible.</h2>
          <p className="text-lg sm:text-xl lg:text-2xl leading-relaxed max-w-4xl mx-auto text-purple-100 font-light">At ₹2,000 ($24), every choice matters.</p>
          <div className="grid sm:grid-cols-3 gap-4 max-w-7xl mx-auto mt-12 mb-12">
            <div className="rounded-2xl border border-purple-200/20 bg-white/5 backdrop-blur-sm p-5">
              <p className="text-2xl font-bold text-purple-200">₹1,800</p>
              <p className="text-purple-300 text-sm mt-1">($22) Designer jewelry becomes heirloom</p>
            </div>
            <div className="rounded-2xl border border-purple-200/20 bg-white/5 backdrop-blur-sm p-5">
              <p className="text-2xl font-bold text-purple-200">₹1,500</p>
              <p className="text-purple-300 text-sm mt-1">($18) Photo book becomes legacy</p>
            </div>
            <div className="rounded-2xl border border-purple-200/20 bg-white/5 backdrop-blur-sm p-5">
              <p className="text-2xl font-bold text-purple-200">₹2,000</p>
              <p className="text-purple-300 text-sm mt-1">($24) Experience becomes memory</p>
            </div>
          </div>
          <p className="text-purple-200/70 font-light mb-10 max-w-4xl mx-auto">True quality is when your partner wears your gift, displays your gift, and shares your gift for years to come.</p>
          <Link href="/gifts" className="inline-flex items-center justify-center rounded-full border-2 border-purple-200 bg-purple-600 px-8 py-4 text-lg font-semibold text-white shadow-xl shadow-purple-500/30 transition hover:bg-purple-500 hover:border-purple-300 hover:scale-105 active:scale-95">
            Explore All Gift Guides <ArrowRight className="ml-3 h-5 w-5" />
          </Link>
        </div>
      </section>
    
      {/* ═══ GIFT FINDER ═══ */}
      <GiftFinderBanner heading="Still Not Sure?" description="Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect gift under ₹2,000 based on personality, occasion, and relationship stage." />
    </main>
  );
}