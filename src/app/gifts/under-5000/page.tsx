import { Metadata } from 'next'
import { getSEOTitle } from '@/lib/seo-utils';;
import { SmartImage } from '@/components/ui/SmartImage';
import Link from 'next/link';
import { Heart, Gift, Sparkles, ArrowRight, Star, Award, TrendingUp, Calendar, Search, Quote } from 'lucide-react';
import { inrToUsd } from '@/utils/currency';

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Best Premium Gifts Under ₹5,000 (2026) | LoveVerse",
  description: 'Discover premium romantic gifts under ₹5,000 ($60) featuring luxury jewelry, exclusive experiences, and bespoke gifts for couples. Curated by LoveVerse editors.',
  keywords: 'romantic gifts under 5000, luxury gifts under 5000, premium gift ideas',
  alternates: {
    canonical: "https://myloveverse.com/gifts/under-5000",
  },

    openGraph: {
      title: "Premium Designer Watch",
      description: "Discover premium romantic gifts under ₹5,000 ($60) featuring luxury jewelry, exclusive experiences, and bespoke gifts for couples. Curated by LoveVerse editors.",
      url: "https://myloveverse.com/gifts/under-5000",
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: "/og/gifts.jpg",
          width: 1200,
          height: 630,
          alt: "Premium Designer Watch",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Best Premium Gifts Under ₹5,000 (2026) | LoveVerse",
      description: "Discover premium romantic gifts under ₹5,000 ($60) featuring luxury jewelry, exclusive experiences, and bespoke gifts for couples. Curated by LoveVerse editors.",
      images: ["/og/gifts.jpg"],
    },
  };

const PriceTag = ({ inr }: { inr: number }) => (
  <span className="flex items-baseline gap-1.5">
    <span className="text-blue-700 font-bold text-lg">₹{inr.toLocaleString()}</span>
    <span className="text-gray-400 text-xs font-medium">(${inrToUsd(inr)})</span>
  </span>
);

const topFeaturedGifts = [
  { title: 'Premium Designer Watch', budget: 4500, emotion: '9/10', personalization: 'High', description: 'Luxury timepiece from premium brands. An investment that lasts lifetimes.' },
  { title: 'Fine Jewelry Collection', budget: 4800, emotion: '10/10', personalization: 'High', description: 'Premium diamonds, gold, or precious stones. Timeless elegance.' },
  { title: 'Luxury Getaway Package', budget: 5000, emotion: '10/10', personalization: 'Medium', description: 'Premium resort or exotic destination for two.' },
  { title: 'Custom Commissioned Art', budget: 4200, emotion: '10/10', personalization: 'High', description: 'Professional artist creates your story on canvas.' },
  { title: 'Luxury Leather Collection', budget: 4000, emotion: '8/10', personalization: 'High', description: 'Premium Italian or designer leather goods ensemble.' },
  { title: 'Exclusive Jewelry Set', budget: 4700, emotion: '9/10', personalization: 'High', description: 'Bespoke jewelry crafted by premium artisans.' },
  { title: 'Luxury Spa & Wellness', budget: 3800, emotion: '9/10', personalization: 'Medium', description: 'Premium spa retreat with luxury treatments.' },
  { title: 'Personalized Luxury Book', budget: 3500, emotion: '10/10', personalization: 'High', description: 'Coffee-table book with premium printing and binding.' },
  { title: 'Bespoke Fragrance', budget: 4300, emotion: '8/10', personalization: 'High', description: 'Custom perfume creation from master perfumers.' },
  { title: 'Luxury Watch & Jewelry', budget: 4900, emotion: '9/10', personalization: 'High', description: 'Designer watch paired with premium jewelry.' },
];

const remainingGifts = [
  { title: 'Premium Leather Accessories Set', budget: 3500, emotion: '8/10', personalization: 'High', bestFor: 'Daily Luxury' },
  { title: 'Luxury Home Decor Collection', budget: 4500, emotion: '7/10', personalization: 'Low', bestFor: 'Home Ambiance' },
  { title: 'Designer Fashion Accessories', budget: 4000, emotion: '7/10', personalization: 'Medium', bestFor: 'Signature Style' },
  { title: 'Bespoke Jewelry Box', budget: 3200, emotion: '8/10', personalization: 'High', bestFor: 'Storage Display' },
  { title: 'Luxury Weekend Getaway', budget: 4800, emotion: '10/10', personalization: 'Medium', bestFor: 'Romantic Escape' },
  { title: 'Premium Art Commission', budget: 4500, emotion: '10/10', personalization: 'High', bestFor: 'Wall Masterpiece' },
  { title: 'Exclusive Experience Package', budget: 5000, emotion: '9/10', personalization: 'Medium', bestFor: 'Unforgettable Memories' },
  { title: 'Luxury Fragrance Collection', budget: 3800, emotion: '8/10', personalization: 'Low', bestFor: 'Signature Scent' },
  { title: 'Designer Handbag & Accessories', budget: 4700, emotion: '8/10', personalization: 'Medium', bestFor: 'Daily Elegance' },
  { title: 'Premium Bedding & Linens', budget: 4000, emotion: '7/10', personalization: 'Low', bestFor: 'Luxury Sleep' },
  { title: 'Luxury Watch Strap Bundle', budget: 3200, emotion: '7/10', personalization: 'High', bestFor: 'Watch Enthusiasts' },
  { title: 'Bespoke Tailored Clothing', budget: 4600, emotion: '8/10', personalization: 'High', bestFor: 'Custom Style' },
  { title: 'Premium Photo Book Deluxe', budget: 3400, emotion: '10/10', personalization: 'High', bestFor: 'Memory Keeper' },
  { title: 'Luxury Furniture Piece', budget: 4900, emotion: '7/10', personalization: 'Low', bestFor: 'Home Investment' },
  { title: 'Designer Sunglasses Bundle', budget: 4200, emotion: '7/10', personalization: 'Low', bestFor: 'Summer Style' },
  { title: 'Luxury Travel Package', budget: 5000, emotion: '10/10', personalization: 'Medium', bestFor: 'Adventure Couple' },
  { title: 'Premium Skincare Luxury Set', budget: 3600, emotion: '7/10', personalization: 'Low', bestFor: 'Self Care' },
  { title: 'Bespoke Leather Goods Bundle', budget: 4300, emotion: '8/10', personalization: 'High', bestFor: 'Daily Carry' },
  { title: 'Luxury Home Theater System', budget: 4800, emotion: '7/10', personalization: 'Low', bestFor: 'Movie Nights' },
  { title: 'Designer Jewelry Showcase Box', budget: 3100, emotion: '8/10', personalization: 'High', bestFor: 'Jewelry Display' },
  { title: 'Premium Cocktail Experience', budget: 3400, emotion: '9/10', personalization: 'Medium', bestFor: 'Date Night' },
  { title: 'Luxury Musical Instrument', budget: 4700, emotion: '8/10', personalization: 'Low', bestFor: 'Music Lovers' },
  { title: 'Bespoke Wedding Planning', budget: 4500, emotion: '10/10', personalization: 'High', bestFor: 'Engagement' },
  { title: 'Premium Binoculars & Kit', budget: 3800, emotion: '7/10', personalization: 'Low', bestFor: 'Outdoor Lovers' },
  { title: 'Luxury Desk Accessory Set', budget: 2800, emotion: '7/10', personalization: 'Medium', bestFor: 'Home Office' },
];

const comparisonCards = [
  { type: 'Premium Designer Watch', budget: 4500, emotion: '9/10', luxuryFeel: '9.8', bestFor: 'Lifetime Investment' },
  { type: 'Fine Jewelry', budget: 4800, emotion: '10/10', luxuryFeel: '10', bestFor: 'Heirloom Quality' },
  { type: 'Luxury Getaway', budget: 5000, emotion: '10/10', luxuryFeel: '9.5', bestFor: 'Shared Experience' },
  { type: 'Custom Art Commission', budget: 4200, emotion: '10/10', luxuryFeel: '9.5', bestFor: 'Unique Wall Art' },
  { type: 'Luxury Leather', budget: 4000, emotion: '8/10', luxuryFeel: '9.0', bestFor: 'Daily Luxury' },
  { type: 'Bespoke Fragrance', budget: 4300, emotion: '8/10', luxuryFeel: '9.0', bestFor: 'Personal Ritual' },
];

const occasionGifts = [
  { title: 'Anniversary', href: '/gifts/anniversary-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025831/pexels-harold-robles-21433282-13340660_nw8ips.jpg', excerpt: 'Celebrate your milestone with an investment-grade gift.' },
  { title: "Valentine's Day", href: '/gifts/valentines-day-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998534/sheilabox-Ibrpih7rb4M-unsplash_cneh5q.jpg', excerpt: 'Luxury gifts that make every Valentine unforgettable.' },
  { title: 'Birthday', href: '/gifts/gifts-for-girlfriend', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025834/pexels-naresh99-5301351_gm69ow.jpg', excerpt: 'Premium birthday gifts that show how much you care.' },
  { title: 'Proposal', href: '/gifts/proposal-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025832/pexels-jill-wellington-1638660-3309877_wkmbve.jpg', excerpt: 'Make the question unforgettable with a premium setting.' },
  { title: 'Wedding', href: '/gifts/wedding-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998542/cornelia-ng-zZLhoEwGCeM-unsplash_odptvd.jpg', excerpt: 'Celebrate their union with a timeless wedding gift.' },
  { title: 'Long Distance', href: '/gifts/soulmate-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025497/sticker-it-E_dvFxEX9XU-unsplash_dnjbvm.jpg', excerpt: 'Bridge the distance with a gift that speaks volumes.' },
];

const trendingGifts = [
  { title: 'Fine Jewelry', description: 'Diamond and gold pieces are the most gifted luxury items', popularity: 'Trending' },
  { title: 'Designer Watches', description: 'Premium timepieces remain the top investment gift', popularity: 'Popular' },
  { title: 'Custom Art', description: 'Commissioned portraits and paintings are rising fast', popularity: 'Rising' },
  { title: 'Luxury Experiences', description: 'Premium getaways are the most romantic choice', popularity: 'Trending' },
  { title: 'Bespoke Fragrances', description: 'Custom perfumes are the new luxury statement', popularity: 'Growing' },
];

const girlfriendIdeas = [
  { title: 'Fine Jewelry', description: 'Premium diamond or gemstone pieces from luxury brands.' },
  { title: 'Designer Watch', description: 'Premium timepiece that becomes her signature accessory.' },
  { title: 'Luxury Handbag', description: 'Investment-grade designer bag she\'ll carry daily.' },
  { title: 'Custom Portrait Art', description: 'Professional-commissioned fine art of you two.' },
  { title: 'Luxury Spa Retreat', description: 'Premium wellness experience for ultimate relaxation.' },
  { title: 'Bespoke Jewelry', description: 'Custom-designed piece by premium jewelry artisans.' },
  { title: 'Luxury Fashion Items', description: 'Designer clothing or accessories from premium brands.' },
  { title: 'Exclusive Travel Package', description: 'Luxury destination getaway for romantic escape.' },
];

const boyfriendIdeas = [
  { title: 'Premium Designer Watch', description: 'Luxury timepiece he\'ll wear and treasure forever.' },
  { title: 'Designer Leather Bundle', description: 'Premium wallet, belt, and accessories set.' },
  { title: 'Luxury Getaway', description: 'Adventure or relaxation at premium destination.' },
  { title: 'Exclusive Tech Gadgets', description: 'Premium quality electronics or tech equipment.' },
  { title: 'Custom Art Commission', description: 'Fine art piece capturing meaningful moments.' },
  { title: 'Luxury Fragrance Collection', description: 'Premium designer cologne collection.' },
  { title: 'Designer Fashion', description: 'Premium clothing or accessories from luxury brands.' },
  { title: 'Bespoke Tailoring Experience', description: 'Custom suit creation from premium tailors.' },
];

const internalLinks = [
  { title: 'Gifts For Girlfriend', href: '/gifts/gifts-for-girlfriend', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025834/pexels-naresh99-5301351_gm69ow.jpg', excerpt: 'Find the perfect premium gift she\'ll cherish forever.' },
  { title: 'Gifts For Boyfriend', href: '/gifts/gifts-for-boyfriend', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025831/pexels-harold-robles-21433282-13340660_nw8ips.jpg', excerpt: 'Premium picks for the special man in your life.' },
  { title: 'Anniversary Gifts', href: '/gifts/anniversary-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998534/sheilabox-Ibrpih7rb4M-unsplash_cneh5q.jpg', excerpt: 'Celebrate your love with a meaningful anniversary surprise.' },
  { title: 'Luxury Romantic Gifts', href: '/gifts/luxury-romantic-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025497/sticker-it-E_dvFxEX9XU-unsplash_dnjbvm.jpg', excerpt: 'Premium curated gifts for those special milestone moments.' },
  { title: 'Gifts Under ₹2,000', href: '/gifts/under-2000', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998542/cornelia-ng-zZLhoEwGCeM-unsplash_odptvd.jpg', excerpt: 'Beautiful romantic gifts at a mid-range budget.' },
  { title: 'Gifts Under ₹10,000', href: '/gifts/under-10000', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025832/pexels-jill-wellington-1638660-3309877_wkmbve.jpg', excerpt: 'Ultimate luxury gifts for the most special occasions.' },
];

export default function Under5000Page() {
  const allGifts = [...topFeaturedGifts, ...remainingGifts];

  return (
    <main className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
          { '@type': 'Question', name: 'What is the best romantic gift under ₹5,000 ($60)?', acceptedAnswer: { '@type': 'Answer', text: 'Premium watches, fine jewelry, luxury getaways, or custom art commissions. At this level, focus on investment-grade quality and exclusivity.' } },
          { '@type': 'Question', name: 'What luxury brands should I consider under ₹5,000?', acceptedAnswer: { '@type': 'Answer', text: 'Look at mid-to-high tier luxury: Swiss watches, designer jewelry, luxury fashion, and bespoke services.' } },
          { '@type': 'Question', name: 'Are luxury experiences worth the investment at ₹5,000?', acceptedAnswer: { '@type': 'Answer', text: 'Absolutely. A ₹5,000 ($60) weekend at a luxury resort creates memories worth far more than any physical item.' } },
          { '@type': 'Question', name: 'Should I go for one premium gift at ₹5,000?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. One carefully chosen luxury item at ₹4,500 ($54) has more impact than multiple smaller items.' } },
          { '@type': 'Question', name: 'How to ensure quality at this price point?', acceptedAnswer: { '@type': 'Answer', text: 'Research brands, check authenticity, and buy from authorized dealers.' } },
          { '@type': 'Question', name: 'Best for girlfriend vs. boyfriend at ₹5,000?', acceptedAnswer: { '@type': 'Answer', text: 'Women often prefer jewelry or experiences; men often prefer watches or tech. Know your partner\'s preferences.' } },
          { '@type': 'Question', name: 'Customization vs. brand names at ₹5,000?', acceptedAnswer: { '@type': 'Answer', text: 'Both work beautifully. Bespoke services feel incredibly special, as do premium brand pieces.' } },
          { '@type': 'Question', name: 'Investment pieces that hold value under ₹5,000?', acceptedAnswer: { '@type': 'Answer', text: 'Designer watches, fine jewelry, and luxury leather goods often appreciate or hold value.' } },
        ]})
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://myloveverse.com' },
          { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://myloveverse.com/gifts' },
          { '@type': 'ListItem', position: 3, name: 'Under ₹5,000', item: 'https://myloveverse.com/gifts/under-5000' },
        ]})
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '35+ Premium Romantic Gifts Under ₹5,000 ($60) [2026]', description: 'Discover premium romantic gifts under ₹5,000 ($60) for couples.', author: { '@type': 'Organization', name: 'LoveVerse' }, datePublished: '2026-01-01', dateModified: '2026-06-01' })
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'ItemList', name: '35+ Premium Romantic Gifts Under ₹5,000 ($60) [2026]', description: 'Discover premium romantic gifts under ₹5,000 ($60) for couples.', numberOfItems: allGifts.length, itemListElement: allGifts.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: g.title })) })
      }} />

      {/* ===== 1. NAVY HERO ===== */}
      <section className="relative isolate overflow-hidden min-h-[90vh] flex items-center px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10"><SmartImage src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025828/pexels-faizialiphotography-9267840_bpmujj.jpg" alt="Premium luxury gifts" fill sizes="100vw" className="object-cover" priority
          variant="hero"
        /></div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-950/80 via-blue-900/60 to-indigo-900/60" />
        <div className="mx-auto max-w-7xl w-full relative z-10 pt-24 pb-20">
          <div className="max-w-7xl">
            <div className="flex items-center gap-3 mb-6"><div className="h-px w-8 bg-blue-400" /><span className="text-blue-300 text-xs sm:text-sm uppercase tracking-[0.4em] font-medium">LoveVerse Premium Edit</span><div className="h-px w-8 bg-blue-400" /></div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] mb-6 text-white">2026 Premium Collection</h1>
            <p className="text-2xl sm:text-3xl md:text-4xl font-light text-blue-100 mb-4">Romantic Gifts Under ₹5,000 <span className="text-blue-300">($60)</span></p>
            <div className="flex flex-wrap gap-3 mb-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-5 py-2.5 text-sm text-white/90"><Sparkles className="h-4 w-4 text-blue-300" /> 35+ Premium Gifts</span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-5 py-2.5 text-sm text-white/90"><Heart className="h-4 w-4 text-blue-300" /> Investment Grade • Heirloom Quality</span>
            </div>
            <p className="text-lg sm:text-xl text-white/80 max-w-7xl leading-relaxed font-light">Discover premium, personalized gifts that prove thoughtfulness outshines price tags.</p>
          </div>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl">
            {[
              { value: '35+', label: 'Premium Ideas' },
              { value: '₹3-5K', label: 'Price Range ($36-60)' },
              { value: '9.5/10', label: 'Luxury Score' },
              { value: '2026', label: 'Edition' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 text-center">
                <div className="text-2xl sm:text-3xl font-bold text-blue-200">{stat.value}</div>
                <p className="text-xs text-white/60 mt-1 uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 2. EDITOR'S CHOICE ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16"><p className="text-xs uppercase tracking-[0.35em] text-blue-600 mb-3 font-medium">Featured Collection</p><h2 className="text-4xl sm:text-5xl font-bold text-gray-900">Editor's Choice</h2><p className="text-gray-500 mt-3 max-w-xl leading-relaxed">Our editors personally curated these premium picks for maximum emotional impact.</p></div>
          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900/80 to-indigo-900/40 shadow-2xl">
              <div className="grid md:grid-cols-2 h-full">
                <div className="relative h-[280px] md:h-full min-h-[320px]"><SmartImage src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&h=600&fit=crop" alt="Premium Designer Watch" fill sizes="100vw" className="object-cover"
          variant="card"
        /><div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent md:bg-gradient-to-r md:from-black/50 md:to-transparent" /></div>
                <div className="p-8 sm:p-10 flex flex-col justify-center text-white">
                  <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 text-xs mb-6 w-fit border border-white/10"><Award className="h-3.5 w-3.5 text-blue-300" /> Editor's Choice</div>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-3">Premium Designer Watch</h3>
                  <p className="text-white/70 leading-relaxed mb-4 text-sm">Luxury timepiece from premium brands. An investment that lasts lifetimes.</p>
                  <PriceTag inr={4500} />
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-6">
              {[
                { title: 'Fine Jewelry Collection', budget: 4800, desc: 'Premium diamonds, gold, or precious stones. Timeless elegance.', img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=600&fit=crop' },
                { title: 'Luxury Getaway', budget: 5000, desc: 'Premium resort or exotic destination for two.', img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&h=600&fit=crop' },
              ].map((item) => (
                <div key={item.title} className="flex-1 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-50 to-white border border-blue-100 shadow-sm hover:shadow-lg">
                  <div className="grid grid-cols-2 h-full">
                    <div className="p-6 flex flex-col justify-center"><p className="text-xs uppercase tracking-wider text-blue-600 font-medium mb-2">Curated Pick</p><h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3><p className="text-gray-600 text-xs leading-relaxed mb-2">{item.desc}</p><PriceTag inr={item.budget} /></div>
                    <div className="relative h-full min-h-[180px]"><SmartImage src={item.img} alt={item.title} fill sizes="100vw" className="object-cover"
          variant="card"
        /></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== 3. TOP 10 ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16"><p className="text-xs uppercase tracking-[0.35em] text-blue-600 mb-3 font-medium">Premium Selection</p><h2 className="text-4xl sm:text-5xl font-bold text-gray-900">Top 10 Premium Ideas Under ₹5,000 <span className="text-blue-600">($60)</span></h2><p className="text-gray-500 mt-3 max-w-7xl leading-relaxed">These investment-grade options represent the pinnacle of premium gifting.</p></div>
          <div className="grid gap-6 lg:grid-cols-2">
            {topFeaturedGifts.map((gift, idx) => (
              <div key={gift.title} className="relative group rounded-3xl border border-blue-200/60 bg-white p-6 sm:p-8 hover:shadow-xl hover:border-blue-400 transition-all duration-500 overflow-hidden">
                <div className="absolute -top-4 -right-4 text-[120px] sm:text-[140px] font-black text-blue-100/60 select-none leading-none pointer-events-none">{String(idx + 1).padStart(2, '0')}</div>
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">{gift.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6 max-w-xl">{gift.description}</p>
                  <div className="flex flex-wrap gap-4 sm:gap-6">
                    <div className="bg-blue-50 rounded-xl px-4 py-2.5"><PriceTag inr={gift.budget} /><p className="text-gray-500 text-[10px] uppercase tracking-wider">Budget</p></div>
                    <div className="bg-blue-50 rounded-xl px-4 py-2.5"><p className="text-blue-700 font-bold text-lg">{gift.emotion}</p><p className="text-gray-500 text-[10px] uppercase tracking-wider">Emotion</p></div>
                    <div className="bg-blue-50 rounded-xl px-4 py-2.5"><p className="text-blue-700 font-bold text-lg">{gift.personalization}</p><p className="text-gray-500 text-[10px] uppercase tracking-wider">Custom</p></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 4. STORYTELLING ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.35em] text-blue-600 mb-3 font-medium text-center">LoveVerse Premium Story</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-8 text-center">Why ₹5,000 <span className="text-blue-600">($60)</span> Is The Sweet Spot of Premium Gifting</h2>
          <div className="prose prose-lg prose-blue max-w-none">
            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p className="text-xl text-gray-800 font-light leading-relaxed">At ₹5,000 ($60), you enter the realm of investment gifting. This is no longer about impulse purchases or quick fixes. This is about choosing items that will be treasured for years—pieces that appreciate in emotional value and often financial value too.</p>
              <p>There comes a moment in every relationship when a gift transcends the ordinary. At ₹5,000 ($60), every choice carries weight. A premium designer watch isn't just telling time—it's marking the moments of your love story. A fine jewelry collection isn't merely decoration—it's an heirloom in the making. A luxury getaway isn't a simple trip—it's the creation of memories that will warm your hearts for decades.</p>
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl p-8 my-10"><Quote className="h-8 w-8 text-blue-600 mb-4 opacity-60" /><p className="text-xl text-gray-700 italic font-light leading-relaxed">&ldquo;A ₹4,500 ($54) Swiss watch is not a purchase. It is a statement that your love is timeless. A ₹4,800 ($58) diamond set is not an expense. It is an investment in forever. At ₹5,000 ($60), you don't just give a gift—you create a monument to your love.&rdquo;</p></div>
              <p>Think about what you're truly choosing at this level. A bespoke engagement ring that captures the exact moment you knew they were the one. A master artist commission that transforms your love story into fine art. An exclusive experiential package that creates memories you'll still be recounting at your golden anniversary.</p>
              <p>This is why 2026 is the year of investment gifting. Couples are realizing that a single ₹4,800 ($58) piece of fine jewelry has more emotional and financial impact than a dozen lesser gifts. It says: <em>Our love is worth the best. Not because of what it costs, but because of what it represents: forever.</em></p>
              <p>At LoveVerse, we believe that love at this level deserves nothing less than excellence. A ₹5,000 ($60) gift should feel like an event. It should come with a story, a ceremony, a sense of occasion. Whether it's the unboxing of a certified diamond, the presentation of a Swiss watch at a candlelit dinner, or the surprise reveal of a luxury getaway, the moment should match the magnitude.</p>
              <p>The most beautiful truth is this: when you give a ₹5,000 ($60) premium gift, your partner doesn't think about the price. They think about the forever. They feel the weight of the watch, the sparkle of the diamond, the enormity of your gesture. And they know, with absolute certainty, that your love is not just felt—it's enshrined.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 5. COMPARISON ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-blue-50/40">
        <div className="mx-auto max-w-7xl"><h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Premium Gift Comparison</h2><p className="text-gray-600 mb-16 max-w-7xl leading-relaxed">At ₹5,000 ($60), you're making investment-grade choices.</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {comparisonCards.map((card) => (
              <div key={card.type} className="rounded-3xl border border-blue-200 bg-white p-6 sm:p-8 hover:shadow-lg hover:border-blue-400 transition-all">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{card.type}</h3>
                <div className="mb-4"><PriceTag inr={card.budget} /></div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between"><span className="text-sm text-gray-500">Luxury Feel</span><span className="text-lg font-bold text-blue-700">{card.luxuryFeel}</span></div>
                  <div className="w-full bg-blue-100 rounded-full h-2"><div className="bg-blue-600 rounded-full h-2" style={{ width: `${parseFloat(card.luxuryFeel) * 10}%` }} /></div>
                  <div className="flex items-center justify-between mt-4"><span className="text-sm text-gray-500">Emotion</span><span className="text-lg font-bold text-blue-700">{card.emotion}</span></div>
                  <div className="w-full bg-blue-100 rounded-full h-2"><div className="bg-blue-600 rounded-full h-2" style={{ width: `${parseInt(card.emotion[0]) * 10}%` }} /></div>
                  <div className="border-t border-blue-100 pt-4 mt-4"><p className="text-xs text-gray-500 uppercase tracking-wider font-medium">Best For</p><p className="text-gray-900 font-semibold mt-1">{card.bestFor}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 6. GIRLFRIEND + 25 MORE ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Premium Gifts For Girlfriend <span className="text-blue-600">($60)</span></h2>
              <p className="text-gray-600 mb-8 leading-relaxed">At ₹5,000 ($60), choose investment-grade pieces she'll treasure forever.</p>
              <div className="space-y-4">{girlfriendIdeas.slice(0, 4).map((idea) => (
                <div key={idea.title} className="flex gap-4 items-start bg-white rounded-xl p-4 border border-blue-100 shadow-sm"><Heart className="h-5 w-5 text-blue-600 flex-shrink-0 mt-1" /><div><h4 className="font-semibold text-gray-900">{idea.title}</h4><p className="text-gray-500 text-sm mt-0.5">{idea.description}</p></div></div>
              ))}</div>
            </div>
            <div className="relative">
              <div className="relative h-[280px] sm:h-[400px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                <SmartImage src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=700&fit=crop" alt="Premium gifts for her" fill className="object-cover"
          variant="card"
        />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-5 sm:p-6 text-white">
                  <div className="inline-flex items-center gap-2 bg-blue-600/40 rounded-full px-3 py-1 text-xs mb-3 w-fit border border-blue-400/30"><Sparkles className="h-3 w-3" /> Editor's Choice</div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-1">Fine Jewelry Collection</h3>
                  <p className="text-white/70 text-sm">Heirloom Quality • Score 10/10</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 7. BOYFRIEND ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-blue-50/30">
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="relative h-[280px] sm:h-[400px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                <SmartImage src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781000955/jens-kreuter-PKnn-nXCNhs-unsplash_ckxrkq.jpg" alt="Premium gifts for him" fill className="object-cover"
          variant="card"
        />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-5 sm:p-6 text-white">
                  <div className="inline-flex items-center gap-2 bg-blue-600/40 rounded-full px-3 py-1 text-xs mb-3 w-fit"><Award className="h-3 w-3" /> Best Seller</div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-1">Premium Designer Watch</h3>
                  <p className="text-white/70 text-sm">Investment Grade • Score 9/10</p>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Premium Gifts For Boyfriend <span className="text-blue-600">($60)</span></h2>
              <p className="text-gray-600 mb-8 leading-relaxed">Choose legacy pieces that reflect his premium status and taste.</p>
              <div className="space-y-4">{boyfriendIdeas.slice(0, 4).map((idea) => (
                <div key={idea.title} className="flex gap-4 items-start bg-white rounded-xl p-4 border border-blue-100 shadow-sm"><Gift className="h-5 w-5 text-blue-600 flex-shrink-0 mt-1" /><div><h4 className="font-semibold text-gray-900">{idea.title}</h4><p className="text-gray-500 text-sm mt-0.5">{idea.description}</p></div></div>
              ))}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 8. 25 MORE CARDS ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">25+ More Premium Ideas Under ₹5,000 <span className="text-blue-600">($60)</span></h2>
          <p className="text-gray-600 mb-16 max-w-7xl leading-relaxed">Explore premium alternatives at the highest luxury tiers.</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {remainingGifts.map((gift) => (
              <div key={gift.title} className="group relative rounded-2xl border border-blue-200 bg-white p-5 hover:border-blue-400 hover:shadow-lg transition-all cursor-default">
                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-blue-700 transition-colors">{gift.title}</h3>
                <div className="mb-3"><PriceTag inr={gift.budget} /></div>
                <div className="flex items-center gap-1 text-xs text-yellow-500 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (<Star key={i} className={`h-3 w-3 ${i < parseInt(gift.emotion[0]) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`} />))}
                  <span className="text-gray-400 ml-1">Score</span>
                </div>
                <div className="border-t border-blue-100 pt-3 mt-3"><p className="text-xs text-gray-500"><span className="font-medium text-gray-700">Best For:</span> {gift.bestFor}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 9. TRENDS ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-blue-50/30">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-3 mb-3"><TrendingUp className="h-5 w-5 text-blue-600" /><h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Trending Premium Gifts 2026</h2></div>
          <p className="text-gray-500 mb-16 max-w-7xl leading-relaxed">These premium gift categories define luxury in 2026.</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {trendingGifts.map((item) => (
              <div key={item.title} className="group rounded-2xl border border-blue-200 bg-gradient-to-b from-white to-blue-50/30 p-6 hover:border-blue-400 hover:shadow-lg">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700 mb-4"><Calendar className="h-3 w-3" /> {item.popularity}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-700 transition-colors">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 10. OCCASIONS ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl"><h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Premium Gifts By Occasion</h2><p className="text-gray-500 mb-16 max-w-7xl leading-relaxed">Find the perfect premium gift for every milestone moment.</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {occasionGifts.map((occasion) => (
              <Link key={occasion.title} href={occasion.href} className="group relative rounded-3xl overflow-hidden h-[300px] block">
                <SmartImage src={occasion.image} alt={occasion.title} fill className="object-cover transition duration-700 group-hover:scale-105"
          variant="card"
        />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8"><h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-200 transition-colors">{occasion.title}</h3><p className="text-white/70 text-sm leading-relaxed">{occasion.excerpt}</p></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 11. PEOPLE ALSO SEARCH FOR ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-50/20 border-t border-blue-100">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-3 mb-8"><Search className="h-5 w-5 text-blue-600" /><h2 className="text-2xl sm:text-3xl font-bold text-gray-900">People Also Search For</h2></div>
          <div className="flex flex-wrap gap-3">
            {[
              { text: 'Luxury Gifts For Girlfriend', href: '/gifts/gifts-for-girlfriend' },
              { text: 'Luxury Gifts For Boyfriend', href: '/gifts/gifts-for-boyfriend' },
              { text: 'Anniversary Gifts Under ₹5,000 ($60)', href: '/gifts/anniversary-gifts' },
              { text: 'Premium Gifts For Couples', href: '/gifts/under-5000' },
              { text: 'Luxury Gifts Under $60', href: '/gifts/under-5000' },
              { text: 'Wedding Gift Ideas', href: '/gifts/wedding-gifts' },
              { text: 'Gifts Under ₹10,000 ($120)', href: '/gifts/under-10000' },
              { text: 'Gifts Under ₹2,000 ($24)', href: '/gifts/under-2000' },
            ].map((item) => (
              <Link key={item.text} href={item.href} className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-5 py-3 text-sm font-medium text-gray-700 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 transition-all shadow-sm">
                <Search className="h-3.5 w-3.5 text-blue-400" /> {item.text}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 12. FAQ ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-blue-50/30">
        <div className="mx-auto max-w-7xl"><p className="text-xs uppercase tracking-[0.35em] text-blue-600 mb-3 font-medium">Help & Guidance</p><h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2><p className="text-gray-500 mb-16 max-w-7xl leading-relaxed">Everything you need to know about choosing premium gifts under ₹5,000 ($60).</p>
          <div className="space-y-5">
            {[
              { q: 'What is the best romantic gift under ₹5,000 ($60)?', a: 'Premium watches, fine jewelry, luxury getaways, or custom art commissions. Focus on investment-grade quality.' },
              { q: 'What luxury brands should I consider under ₹5,000?', a: 'Mid-to-high tier luxury: Swiss watches, designer jewelry, luxury fashion, and bespoke services.' },
              { q: 'Are luxury experiences worth the investment at ₹5,000?', a: 'Absolutely. A weekend at a luxury resort creates priceless memories.' },
              { q: 'Should I go for one premium gift at ₹5,000?', a: 'Yes. One carefully chosen luxury item has more impact than multiple smaller items.' },
              { q: 'How to ensure quality at this price point?', a: 'Research brands, check authenticity, and buy from authorized dealers.' },
              { q: 'Best for girlfriend vs. boyfriend at ₹5,000?', a: 'Women prefer jewelry/experiences; men prefer watches/tech. Know their preferences.' },
              { q: 'Customization vs. brand names at ₹5,000?', a: 'Both work beautifully. Bespoke services feel incredibly special.' },
              { q: 'Investment pieces that hold value under ₹5,000?', a: 'Watches, fine jewelry, and luxury leather goods often hold value.' },
            ].map((faq) => (
              <details key={faq.q} className="group rounded-2xl border border-blue-200/80 bg-white/80 backdrop-blur-sm p-6 hover:border-blue-400/80 transition-all shadow-sm">
                <summary className="cursor-pointer flex items-start gap-4 text-base sm:text-lg font-semibold text-gray-900 list-none">
                  <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-blue-100 text-blue-700 text-sm font-bold flex-shrink-0 select-none group-open:bg-blue-700 group-open:text-white"><span className="group-open:hidden">+</span><span className="hidden group-open:inline">−</span></span>
                  <span className="pt-1">{faq.q}</span>
                </summary>
                <div className="mt-5 ml-12 text-gray-600 leading-relaxed border-t border-blue-100 pt-5"><p>{faq.a}</p></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 13. RELATED ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl"><h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Related Gift Guides</h2><p className="text-gray-500 mb-16 max-w-7xl leading-relaxed">Continue exploring our curated collection.</p>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {internalLinks.map((link) => (
              <Link key={link.title} href={link.href} className="group relative rounded-3xl overflow-hidden h-[320px] block shadow-sm hover:shadow-xl duration-500">
                <SmartImage src={link.image} alt={link.title} fill className="object-cover transition duration-700 group-hover:scale-105"
          variant="card"
        />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8"><h3 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-blue-200">{link.title}</h3><p className="text-white/60 text-sm leading-relaxed mb-4">{link.excerpt}</p>
                  <span className="inline-flex items-center gap-2 text-blue-300 text-sm font-medium group-hover:gap-3">Read Guide <ArrowRight className="h-4 w-4" /></span></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 14. CTA ===== */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-950 via-indigo-900 to-blue-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"><div className="absolute top-10 left-10 text-[200px] font-black text-blue-200 select-none">LV</div><div className="absolute bottom-10 right-10 text-[200px] font-black text-blue-200 select-none">26</div></div>
        <div className="mx-auto max-w-7xl text-center relative z-10">
          <p className="text-xs uppercase tracking-[0.4em] text-blue-300 mb-6 font-medium">LoveVerse Premium</p>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-tight mb-8">At ₹5,000 ($60), every choice creates a legacy.</h2>
          <p className="text-lg sm:text-xl lg:text-2xl max-w-7xl mx-auto text-blue-100 font-light">These are not just gifts—they are monuments to your love.</p>
          <Link href="/gifts" className="mt-10 inline-flex items-center justify-center rounded-full border-2 border-blue-200 bg-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-xl shadow-blue-500/30 transition hover:bg-blue-500 hover:border-blue-300 hover:scale-105">
            Explore All Gift Guides <ArrowRight className="ml-3 h-5 w-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}