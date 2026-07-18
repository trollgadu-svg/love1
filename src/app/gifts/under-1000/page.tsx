import { Metadata } from 'next'
import { getSEOTitle } from '@/lib/seo-utils';;
import { SmartImage } from '@/components/ui/SmartImage';
import Link from 'next/link';
import { Heart, Gift, Sparkles, HelpCircle, ArrowRight, Star, Award, TrendingUp, Search, Calendar, BookOpen, Quote, ChevronRight } from 'lucide-react';
import { inrToUsd } from '@/utils/currency';

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "35 Romantic Gifts Under ₹1,000 (Best Romantic Gifts Under ₹1,000 (2026) | LoveVerse2) | Premium (2026) | LoveVerse",
  description: 'Discover beautiful romantic gifts under ₹1,000 ($12) for girlfriends, boyfriends, and couples. Affordable luxury gift ideas with premium presentation.',
  keywords: 'romantic gifts under 1000, gifts under 1000 for girlfriend, gifts under 1000 for boyfriend, affordable luxury gifts, premium gift ideas under 1000, best gifts under 1000',
  alternates: {
    canonical: "https://myloveverse.com/gifts/under-1000",
  },

    openGraph: {
      title: "Personalized Jewelry Box",
      description: "Discover beautiful romantic gifts under ₹1,000 ($12) for girlfriends, boyfriends, and couples. Affordable luxury gift ideas with premium presentation.",
      url: "https://myloveverse.com/gifts/under-1000",
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: "/og/gifts.jpg",
          width: 1200,
          height: 630,
          alt: "Personalized Jewelry Box",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "35 Romantic Gifts Under ₹1,000 (Best Romantic Gifts Under ₹1,000 (2026) | LoveVerse2) | Premium (2026) | LoveVerse",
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
  { title: 'Personalized Jewelry Box', budget: 800, emotion: '9/10', personalization: 'High', description: 'Premium wooden box engraved with initials. A keepsake that holds memories.' },
  { title: 'Luxury Photo Album', budget: 750, emotion: '9/10', personalization: 'High', description: 'High-quality leather album with custom cover design and printed photos.' },
  { title: 'Aromatherapy Diffuser Set', budget: 600, emotion: '8/10', personalization: 'Medium', description: 'Premium ultrasonic diffuser with curated essential oils blend.' },
  { title: 'Personalized Couple Jewelry', budget: 950, emotion: '9/10', personalization: 'High', description: 'Matching pieces engraved with dates or initials.' },
  { title: 'Luxury Candle Collection', budget: 700, emotion: '8/10', personalization: 'Low', description: 'Premium scented candles with soy wax and cotton wicks.' },
  { title: 'Custom Portrait Commission', budget: 900, emotion: '10/10', personalization: 'High', description: 'Commissioned art of you two by a talented artist.' },
  { title: 'Engraved Watch or Bracelet', budget: 950, emotion: '9/10', personalization: 'High', description: 'Timeless piece engraved with a meaningful date or message.' },
  { title: 'Premium Date Night Box', budget: 800, emotion: '9/10', personalization: 'Medium', description: 'Curated experience with wine, treats, and planned activities.' },
  { title: 'Personalized Book of Memories', budget: 600, emotion: '10/10', personalization: 'High', description: 'Handmade or printed book telling your love story.' },
  { title: 'Luxury Couple\'s Spa Kit', budget: 850, emotion: '8/10', personalization: 'Medium', description: 'Premium massage oils, bath products, and aromatherapy candles.' },
];

const remainingGifts = [
  { title: 'Monogrammed Throw Blanket', budget: 550, emotion: '8/10', personalization: 'Medium', bestFor: 'Long Distance Couples' },
  { title: 'Premium Fountain Pen Set', budget: 750, emotion: '8/10', personalization: 'High', bestFor: 'Professional Partners' },
  { title: 'Customized Playlist Vinyl', budget: 650, emotion: '9/10', personalization: 'High', bestFor: 'Music Lovers' },
  { title: 'Luxury Leather Journal', budget: 500, emotion: '8/10', personalization: 'High', bestFor: 'Thoughtful Partners' },
  { title: 'Engraved Picture Frame', budget: 400, emotion: '8/10', personalization: 'High', bestFor: 'Memory Keepers' },
  { title: 'Premium Cologne/Perfume Set', budget: 800, emotion: '7/10', personalization: 'Low', bestFor: 'Everyday Luxury' },
  { title: 'Couple\'s Experience Voucher', budget: 1000, emotion: '9/10', personalization: 'Medium', bestFor: 'Adventure Couples' },
  { title: 'Personalized Planner', budget: 600, emotion: '8/10', personalization: 'High', bestFor: 'Organized Partners' },
  { title: 'Luxury Chocolates Hamper', budget: 700, emotion: '7/10', personalization: 'Low', bestFor: 'Sweet Tooth' },
  { title: 'Custom Puzzle of Photo', budget: 500, emotion: '8/10', personalization: 'High', bestFor: 'Nostalgic Souls' },
  { title: 'Premium Desk Accessories', budget: 650, emotion: '7/10', personalization: 'Medium', bestFor: 'Work-From-Home' },
  { title: 'Engraved Cufflinks/Studs', budget: 900, emotion: '8/10', personalization: 'High', bestFor: 'Formal Occasions' },
  { title: 'Luxury Watch Strap', budget: 550, emotion: '7/10', personalization: 'Medium', bestFor: 'Watch Enthusiasts' },
  { title: 'Personalized Wine Carafe', budget: 650, emotion: '8/10', personalization: 'Medium', bestFor: 'Date Night Couples' },
  { title: 'Premium Leather Wallet', budget: 750, emotion: '7/10', personalization: 'Medium', bestFor: 'Daily Essential' },
  { title: 'Customized Board Game', budget: 800, emotion: '9/10', personalization: 'High', bestFor: 'Game Night Lovers' },
  { title: 'Luxury Travel Kit', budget: 700, emotion: '8/10', personalization: 'Low', bestFor: 'Travel Bugs' },
  { title: 'Personalized Scarf', budget: 600, emotion: '8/10', personalization: 'High', bestFor: 'Fashion Forward' },
  { title: 'Premium Home Fragrance Set', budget: 800, emotion: '7/10', personalization: 'Low', bestFor: 'Home Ambiance' },
  { title: 'Engraved Whiskey Glass Set', budget: 700, emotion: '8/10', personalization: 'Medium', bestFor: 'Whiskey Lovers' },
  { title: 'Luxury Skincare Set', budget: 900, emotion: '7/10', personalization: 'Low', bestFor: 'Self Care' },
  { title: 'Customized Book Jacket', budget: 500, emotion: '8/10', personalization: 'High', bestFor: 'Book Lovers' },
  { title: 'Premium Headphones', budget: 950, emotion: '7/10', personalization: 'Low', bestFor: 'Audio Lovers' },
  { title: 'Personalized Throw Pillow', budget: 600, emotion: '8/10', personalization: 'High', bestFor: 'Cozy Couples' },
  { title: 'Luxury Gift Box Bundle', budget: 850, emotion: '8/10', personalization: 'Medium', bestFor: 'Complete Surprise' },
];

const comparisonCards = [
  { type: 'Custom Portrait', emotion: '10/10', luxuryFeel: '9/10', bestFor: 'Anniversary' },
  { type: 'Personalized Jewelry', emotion: '9/10', luxuryFeel: '9/10', bestFor: 'Everyday Wear' },
  { type: 'Photo Album', emotion: '9/10', luxuryFeel: '8/10', bestFor: 'Preserving Memories' },
  { type: 'Experience Voucher', emotion: '9/10', luxuryFeel: '7/10', bestFor: 'Creating Memories' },
  { type: 'Luxury Candle', emotion: '8/10', luxuryFeel: '8/10', bestFor: 'Romantic Atmosphere' },
  { type: 'Luxury Spa Kit', emotion: '8/10', luxuryFeel: '8/10', bestFor: 'Relaxation Together' },
];

const occasionGifts = [
  { title: 'Birthday Gifts', href: '/gifts/under-1000', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025834/pexels-naresh99-5301351_gm69ow.jpg', excerpt: 'Make their birthday unforgettable with a personalized touch.' },
  { title: 'Anniversary Gifts', href: '/gifts/anniversary-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025831/pexels-harold-robles-21433282-13340660_nw8ips.jpg', excerpt: 'Celebrate your journey together with a meaningful keepsake.' },
  { title: 'Valentine Gifts', href: '/gifts/valentines-day-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998534/sheilabox-Ibrpih7rb4M-unsplash_cneh5q.jpg', excerpt: 'Romantic surprises that speak the language of love.' },
  { title: 'First Date Gifts', href: '/gifts/under-1000', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025497/sticker-it-E_dvFxEX9XU-unsplash_dnjbvm.jpg', excerpt: 'Thoughtful gestures that make a lasting first impression.' },
  { title: 'Long Distance Gifts', href: '/gifts/soulmate-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998542/cornelia-ng-zZLhoEwGCeM-unsplash_odptvd.jpg', excerpt: 'Bridge the miles with gifts that say "I\'m thinking of you."' },
  { title: 'Proposal Gifts', href: '/gifts/proposal-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025832/pexels-jill-wellington-1638660-3309877_wkmbve.jpg', excerpt: 'Make the moment magical with a gift that complements your question.' },
];

const trendingGifts = [
  { title: 'Custom Portraits', description: 'Commissioned art is the #1 trending gift of 2026', popularity: 'Trending' },
  { title: 'Personalized Jewelry', description: 'Engraved pieces remain the most searched category', popularity: 'Popular' },
  { title: 'Memory Books', description: 'Handcrafted love stories are making a comeback', popularity: 'Rising' },
  { title: 'Luxury Candles', description: 'Premium home fragrance experiences are soaring', popularity: 'Trending' },
  { title: 'Experience Gifts', description: 'Couples prefer memories over material items', popularity: 'Growing' },
];

const girlfriendGifts = [
  { title: 'Custom Portrait', description: 'Most Emotional Gift', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025834/pexels-naresh99-5301351_gm69ow.jpg' },
  { title: 'Personalized Jewelry Box', description: 'Premium Keepsake', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998534/sheilabox-Ibrpih7rb4M-unsplash_cneh5q.jpg' },
  { title: 'Luxury Photo Album', description: 'Memory Collection', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025497/sticker-it-E_dvFxEX9XU-unsplash_dnjbvm.jpg' },
];

const boyfriendGifts = [
  { title: 'Engraved Watch', description: 'Best Seller', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025831/pexels-harold-robles-21433282-13340660_nw8ips.jpg' },
  { title: 'Premium Leather Wallet', description: 'Daily Essential', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025832/pexels-jill-wellington-1638660-3309877_wkmbve.jpg' },
  { title: 'Experience Voucher', description: 'Adventure Gift', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998542/cornelia-ng-zZLhoEwGCeM-unsplash_odptvd.jpg' },
];

const internalLinks = [
  { title: 'Luxury Gifts For Girlfriend', href: '/gifts/gifts-for-girlfriend', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025834/pexels-naresh99-5301351_gm69ow.jpg', excerpt: 'Find the perfect premium gift she\'ll cherish forever.' },
  { title: 'Anniversary Gifts', href: '/gifts/anniversary-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025831/pexels-harold-robles-21433282-13340660_nw8ips.jpg', excerpt: 'Celebrate your love with a meaningful anniversary surprise.' },
  { title: 'Personalized Romantic Gifts', href: '/gifts/personalized-romantic-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998534/sheilabox-Ibrpih7rb4M-unsplash_cneh5q.jpg', excerpt: 'Custom gifts that show you put thought into every detail.' },
  { title: 'Luxury Romantic Gifts', href: '/gifts/luxury-romantic-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025497/sticker-it-E_dvFxEX9XU-unsplash_dnjbvm.jpg', excerpt: 'Premium curated gifts for those special milestone moments.' },
  { title: 'Experience Gifts For Couples', href: '/gifts/experience-gifts-for-couples', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998542/cornelia-ng-zZLhoEwGCeM-unsplash_odptvd.jpg', excerpt: 'Memories you\'ll share are the greatest gifts of all.' },
  { title: 'Gifts For Boyfriend', href: '/gifts/gifts-for-boyfriend', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025832/pexels-jill-wellington-1638660-3309877_wkmbve.jpg', excerpt: 'Premium picks for the special man in your life.' },
];

export default function Under1000Page() {
  const allGifts = [...topFeaturedGifts, ...remainingGifts];

  return (
    <main className="min-h-screen bg-emerald-50/30">
      {/* JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
          { '@type': 'Question', name: 'What is the best romantic gift under ₹1,000 ($12)?', acceptedAnswer: { '@type': 'Answer', text: 'At this budget level, focus on quality and personalization. Engraved jewelry, premium photo albums, and custom art pieces offer luxury feel with emotional depth.' } },
          { '@type': 'Question', name: 'What can I gift my girlfriend under ₹1,000 ($12)?', acceptedAnswer: { '@type': 'Answer', text: 'Personalized jewelry, luxury photo albums, custom portraits, or premium skincare sets work beautifully. Choose items she\'ll use or display daily.' } },
          { '@type': 'Question', name: 'What can I gift my boyfriend under ₹1,000 ($12)?', acceptedAnswer: { '@type': 'Answer', text: 'Engraved watches, premium wallets, experience vouchers, or custom board games. Focus on items he\'ll use regularly or experiences you\'ll enjoy together.' } },
          { '@type': 'Question', name: 'Is ₹1,000 ($12) enough for a luxury gift?', acceptedAnswer: { '@type': 'Answer', text: 'Absolutely. Luxury isn\'t just price—it\'s craftsmanship, personalization, and presentation. A ₹800 item beautifully wrapped and thoughtfully chosen feels more luxurious than a rushed ₹2,000 purchase.' } },
          { '@type': 'Question', name: 'What makes gifts under ₹1,000 ($12) feel premium?', acceptedAnswer: { '@type': 'Answer', text: 'Quality materials, personalization, and presentation. Choose leather, wood, quality printing, or professional services. Engraving, custom design, and premium packaging elevate perceived value.' } },
          { '@type': 'Question', name: 'Can I combine smaller gifts under ₹1,000?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. A curated collection of items (luxury candle, monogrammed blanket, engraved photo frame) feels more luxurious as a "collection" than individual items.' } },
        ]})
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://myloveverse.com' },
          { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://myloveverse.com/gifts' },
          { '@type': 'ListItem', position: 3, name: 'Under ₹1000', item: 'https://myloveverse.com/gifts/under-1000' },
        ]})
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '35 Romantic Gifts Under ₹1,000 ($12) - LoveVerse Editorial 2026 Guide', description: 'Discover premium romantic gifts under ₹1,000 that feel luxurious and thoughtful. Curated by LoveVerse editors.', author: { '@type': 'Organization', name: 'LoveVerse' }, datePublished: '2026-01-01', dateModified: '2026-06-01' })
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'ItemList', name: '35 Romantic Gifts Under ₹1,000 ($12) That Feel Premium and Thoughtful', description: 'Discover beautiful romantic gifts under ₹1,000 ($12) for girlfriends, boyfriends, and couples. Affordable luxury gift ideas with premium presentation.', numberOfItems: allGifts.length, itemListElement: allGifts.map((gift, index) => ({ '@type': 'ListItem', position: index + 1, name: gift.title })) })
      }} />

      {/* ===== 1. FRESH GREEN HERO ===== */}
      <section className="relative isolate overflow-hidden min-h-[90vh] flex items-center px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10">
          <SmartImage src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025832/pexels-jill-wellington-1638660-3309877_wkmbve.jpg" alt="Romantic gift background" fill sizes="100vw" className="object-cover" priority
          variant="hero"
        />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-emerald-950/80 via-emerald-900/60 to-teal-900/60" />
        <div className="mx-auto max-w-7xl w-full relative z-10 pt-24 pb-20">
          <div className="max-w-7xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-emerald-400" />
              <span className="text-emerald-300 text-xs sm:text-sm uppercase tracking-[0.4em] font-medium">LoveVerse Nature Collection</span>
              <div className="h-px w-8 bg-emerald-400" />
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] mb-6 text-white">2026 Curated Guide</h1>
            <p className="text-2xl sm:text-3xl md:text-4xl font-light text-emerald-100 mb-8">Romantic Gifts Under ₹1,000 <span className="text-emerald-300">($12)</span></p>
            <div className="flex flex-wrap gap-3 mb-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-5 py-2.5 text-sm text-white/90"><Sparkles className="h-4 w-4 text-emerald-300" /> 35 Premium Gift Ideas</span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-5 py-2.5 text-sm text-white/90"><Heart className="h-4 w-4 text-emerald-300" /> For Girlfriend • Boyfriend • Couples</span>
            </div>
            <div className="w-24 h-px bg-gradient-to-r from-emerald-400 to-transparent mb-8" />
            <p className="text-lg sm:text-xl text-white/80 max-w-7xl leading-relaxed font-light">Luxury Without Overspending. Discover premium, personalized gifts that prove thoughtfulness outshines price tags.</p>
          </div>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-7xl">
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 text-center">
              <div className="text-2xl sm:text-3xl font-bold text-emerald-200">35</div>
              <p className="text-xs text-white/60 mt-1 uppercase tracking-wider">Ideas</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 text-center">
              <div className="text-2xl sm:text-3xl font-bold text-emerald-200">₹500-1000</div>
              <p className="text-xs text-white/60 mt-1 uppercase tracking-wider">Price Range ($6-12)</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 text-center">
              <div className="text-2xl sm:text-3xl font-bold text-emerald-200">2026</div>
              <p className="text-xs text-white/60 mt-1 uppercase tracking-wider">Guide</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 text-center">
              <div className="text-2xl sm:text-3xl font-bold text-emerald-200">★ Premium</div>
              <p className="text-xs text-white/60 mt-1 uppercase tracking-wider">Picks</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 2. TOP 10 - GREEN CARDS ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <span className="inline-block text-[11px] uppercase tracking-[0.45em] text-emerald-600 mb-5 font-semibold">Premium Selection</span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight">Top 10 Gifts Under ₹1,000 <span className="text-emerald-500">($12)</span></h2>
            <div className="w-16 h-[3px] bg-emerald-600 mx-auto mt-5 rounded-full" />
            <p className="text-lg text-gray-600 mt-6 max-w-7xl mx-auto leading-relaxed">These premium options offer exceptional value, personalization potential, and lasting emotional impact.</p>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {topFeaturedGifts.map((gift, idx) => (
              <div key={gift.title} className="relative group rounded-3xl border border-emerald-200/60 bg-white p-6 sm:p-8 hover:shadow-xl hover:border-emerald-400 transition-all duration-500 overflow-hidden">
                <div className="absolute -top-4 -right-4 text-[120px] sm:text-[140px] font-black text-emerald-100/60 select-none leading-none pointer-events-none">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 flex-1">{gift.title}</h3>
                    <span className="text-2xl sm:text-3xl font-black text-emerald-600/20">0{idx + 1}</span>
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

      {/* ===== 3. STORYTELLING - 1000+ WORDS ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-emerald-50/60">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <span className="inline-block text-[11px] uppercase tracking-[0.45em] text-emerald-700 mb-5 font-semibold">LoveVerse Storytelling</span>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight">Why Gifts Under ₹1,000 <span className="text-emerald-600">($12)</span> Feel More Personal</h2>
            <div className="w-12 h-[3px] bg-emerald-600 mx-auto mt-5 rounded-full" />
          </div>
          <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed space-y-6">
            <p className="text-xl text-gray-700 font-medium leading-relaxed">The best gifts are rarely the most expensive. At this budget, every purchase requires thought. That thought becomes romance.</p>
            <p>There's a beautiful paradox in gift-giving under ₹1,000 ($12): the budget constraint forces creativity, and creativity breeds meaning. When you can't throw money at a solution, you must invest your heart. You start thinking about what actually matters to your partner—their hobbies, their dreams, the little things they mention in passing.</p>
            <p>A ₹500 ($6) leather journal becomes more than paper and binding when you know they've always wanted to write their thoughts. A ₹600 ($7.20) personalized book of memories transcends its physical form because it captures your journey together. The budget disappears, and all that remains is the gesture.</p>
            
            <div className="bg-emerald-100/60 rounded-3xl p-8 my-10 border-l-4 border-emerald-600">
              <Quote className="h-8 w-8 text-emerald-600 mb-4 opacity-60" />
              <p className="text-xl text-gray-700 italic font-light leading-relaxed">&ldquo;Luxury at ₹1,000 ($12) isn't an oxymoron—it's a mindset. Luxury is attention to detail. It's the quality of the leather, the precision of the engraving, the weight of the paper in your hands. It's knowing that they'll open this gift and feel seen, understood, and cherished.&rdquo;</p>
            </div>

            <p>Think about the most memorable gifts you've received. Were they the most expensive? Or were they the ones where someone clearly put thought into what you'd love? The playlist someone made for you, the framed photo from a perfect day, the handwritten letter that made you cry—these gifts cost little but mean everything.</p>
            <p>That's the power of a ₹1,000 ($12) budget. It strips away the noise and leaves only what matters: intention, personalization, and love. Every item on this list was chosen because it maximizes emotional impact relative to cost. We've done the curation so you can focus on the presentation and the moment.</p>
            <p>This is why luxury at ₹1,000 ($12) isn't an oxymoron—it's a mindset. Luxury is attention to detail. It's the quality of the leather, the precision of the engraving, the weight of the paper in your hands. It's knowing that they'll open this gift and feel seen, understood, and cherished. At ₹1,000 ($12), you can afford to be intentional. And that intentionality is what truly feels luxurious.</p>
            <p>The best part? When you give a thoughtfully chosen ₹1,000 ($12) gift, your partner won't think about the price. They'll think about the thought. And that's the most luxurious gift of all.</p>
            <p>At LoveVerse, we believe that romance isn't measured in rupees or dollars. It's measured in moments. In the gasp when they unwrap a custom portrait. In the tears when they read your words in a beautifully bound book. In the way they wear that engraved bracelet every single day. These are the luxuries that no budget can buy—but a ₹1,000 ($12) gift can unlock.</p>

            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-3xl p-8 my-10">
              <h4 className="text-lg font-bold text-gray-900 mb-4">The Three Pillars of Perfect Gifting Under ₹1,000 ($12)</h4>
              <div className="grid sm:grid-cols-3 gap-6">
                {[
                  { title: 'Quality Materials', desc: 'Leather, wood, quality printing—choose items that feel substantial and will last.' },
                  { title: 'Personalization', desc: 'Engraving, custom design, and tailored details make every gift uniquely theirs.' },
                  { title: 'Presentation', desc: 'Premium packaging and heartfelt notes elevate perceived value dramatically.' },
                ].map((pillar) => (
                  <div key={pillar.title} className="bg-white rounded-2xl p-5 shadow-sm">
                    <h5 className="font-bold text-gray-900 mb-2">{pillar.title}</h5>
                    <p className="text-sm text-gray-500">{pillar.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 4. COMPARISON CARDS ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <span className="inline-block text-[11px] uppercase tracking-[0.45em] text-emerald-700 mb-5 font-semibold">At a Glance</span>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight">Luxury Comparison Under ₹1,000 <span className="text-emerald-600">($12)</span></h2>
            <div className="w-12 h-[3px] bg-emerald-600 mx-auto mt-5 rounded-full" />
            <p className="text-lg text-gray-600 mt-6 max-w-7xl mx-auto leading-relaxed">See how premium budget gifts stack up. At ₹1,000 ($12), personalization and quality materials create luxury feel.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {comparisonCards.map((card) => (
              <div key={card.type} className="rounded-3xl border border-emerald-200 bg-white p-6 sm:p-8 hover:shadow-lg hover:border-emerald-400 transition-all duration-300">
                <h3 className="text-xl font-bold text-gray-900 mb-6">{card.type}</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Emotion</span>
                    <span className="text-lg font-bold text-emerald-700">{card.emotion}</span>
                  </div>
                  <div className="w-full bg-emerald-100 rounded-full h-2">
                    <div className="bg-emerald-600 rounded-full h-2 transition-all" style={{ width: `${parseInt(card.emotion[0]) * 10}%` }} />
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-sm text-gray-500">Luxury Feel</span>
                    <span className="text-lg font-bold text-emerald-700">{card.luxuryFeel}</span>
                  </div>
                  <div className="w-full bg-emerald-100 rounded-full h-2">
                    <div className="bg-emerald-600 rounded-full h-2 transition-all" style={{ width: `${parseInt(card.luxuryFeel[0]) * 10}%` }} />
                  </div>
                  <div className="border-t border-emerald-100 pt-4 mt-4">
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">Best For</p>
                    <p className="text-gray-900 font-semibold mt-1">{card.bestFor}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 5. GIFTS FOR GIRLFRIEND ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-emerald-50/50">
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Premium Gifts For Girlfriend <span className="text-emerald-600">($12)</span></h2>
              <p className="text-gray-600 mb-8 leading-relaxed">At this budget, choose pieces that blend luxury with personality. Premium materials, personal touches, and items she'll use or display daily.</p>
              <div className="space-y-4">
                {girlfriendGifts.slice(0, 4).map((idea) => (
                  <div key={idea.title} className="flex gap-4 items-start bg-white rounded-xl p-4 border border-emerald-100 shadow-sm">
                    <Heart className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-1" />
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
                <SmartImage src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025834/pexels-naresh99-5301351_gm69ow.jpg" alt="Gifts for girlfriend" fill className="object-cover"
          variant="card"
        />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-5 sm:p-6 text-white">
                  <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-3 py-1 text-xs mb-3 w-fit">
                    <Award className="h-3 w-3" /> Editor's Pick For Her
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-1">Custom Portrait</h3>
                  <p className="text-white/70 text-sm">Most Emotional Gift • Emotion Score 10/10</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 6. GIFTS FOR BOYFRIEND ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="relative h-[280px] sm:h-[400px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                <SmartImage src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025831/pexels-harold-robles-21433282-13340660_nw8ips.jpg" alt="Gifts for boyfriend" fill className="object-cover"
          variant="card"
        />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-5 sm:p-6 text-white">
                  <div className="inline-flex items-center gap-2 bg-emerald-600/40 backdrop-blur-sm rounded-full px-3 py-1 text-xs mb-3 w-fit border border-emerald-400/30">
                    <Sparkles className="h-3 w-3" /> Best Seller
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-1">Engraved Watch</h3>
                  <p className="text-white/70 text-sm">Premium Timepiece • Luxury Score 9.5</p>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Premium Gifts For Boyfriend <span className="text-emerald-600">($12)</span></h2>
              <p className="text-gray-600 mb-8 leading-relaxed">Choose items he'll use daily or experiences you'll share. At ₹1,000 ($12), prioritize quality materials and personalization that shows thoughtfulness.</p>
              <div className="space-y-4">
                {boyfriendGifts.slice(0, 4).map((idea) => (
                  <div key={idea.title} className="flex gap-4 items-start bg-gray-50 rounded-xl p-4 border border-gray-100 shadow-sm">
                    <Gift className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-1" />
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

      {/* ===== 7. 25 MORE CARDS ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-emerald-50/40">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <span className="inline-block text-[11px] uppercase tracking-[0.45em] text-emerald-700 mb-5 font-semibold">Complete Collection</span>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight">25 More Premium Ideas Under ₹1,000 <span className="text-emerald-600">($12)</span></h2>
            <div className="w-12 h-[3px] bg-emerald-600 mx-auto mt-5 rounded-full" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {remainingGifts.map((gift) => (
              <div key={gift.title} className="group relative rounded-2xl border border-emerald-200 bg-white p-5 hover:border-emerald-400 hover:shadow-lg transition-all duration-300 cursor-default">
                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-emerald-700 transition-colors">{gift.title}</h3>
                <div className="mb-3"><PriceTag inr={gift.budget} /></div>
                <div className="flex items-center gap-1 text-xs text-amber-500 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`h-3 w-3 ${i < parseInt(gift.emotion[0]) ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`} />
                  ))}
                  <span className="text-gray-400 ml-1">Score</span>
                </div>
                <div className="border-t border-emerald-100 pt-3 mt-3">
                  <p className="text-xs text-gray-500"><span className="font-medium text-gray-700">Perfect For:</span> {gift.bestFor}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 8. TRENDS ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-3 mb-3">
            <TrendingUp className="h-5 w-5 text-emerald-600" />
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Trending In 2026</h2>
          </div>
          <p className="text-gray-500 mb-16 max-w-7xl leading-relaxed">These gift categories are gaining popularity this year. Early adopters are already choosing them.</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {trendingGifts.map((item) => (
              <div key={item.title} className="group rounded-2xl border border-emerald-200 bg-gradient-to-b from-white to-emerald-50/30 p-6 hover:border-emerald-400 hover:shadow-lg transition-all duration-300">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700 mb-4">
                  <Calendar className="h-3 w-3" /> {item.popularity}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-emerald-700 transition-colors">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 9. OCCASIONS ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-emerald-50/50">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Gifts By Occasion</h2>
          <p className="text-gray-500 mb-16 max-w-7xl leading-relaxed">Find the perfect gift for every special moment.</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {occasionGifts.map((occasion) => (
              <Link key={occasion.title} href={occasion.href} className="group relative rounded-3xl overflow-hidden h-[300px] block">
                <SmartImage src={occasion.image} alt={occasion.title} fill className="object-cover transition duration-700 group-hover:scale-105"
          variant="card"
        />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-emerald-200 transition-colors">{occasion.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{occasion.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 10. PRESENTATION GUIDE ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Premium Presentation Guide</h2>
          <p className="text-gray-600 mb-16 max-w-7xl leading-relaxed">With a ₹1,000 ($12) gift, invest in premium packaging and presentation elements.</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Luxury Packaging', description: 'Velvet box, premium tissue, wax seal.', icon: '🎁' },
              { title: 'Personalized Card', description: 'Handwritten or custom printed note.', icon: '✍️' },
              { title: 'Gift Presentation', description: 'Present in a beautiful, meaningful setting.', icon: '✨' },
              { title: 'Styling Details', description: 'Add complementary items for a curated feel.', icon: '🌸' },
              { title: 'Photography', description: 'Capture the unboxing moment forever.', icon: '📸' },
              { title: 'Warranty & Care', description: 'Include care instructions for lasting value.', icon: '🛡️' },
            ].map((tip) => (
              <div key={tip.title} className="group rounded-2xl border border-emerald-200 bg-gradient-to-b from-white to-emerald-50/30 p-6 hover:border-emerald-400 hover:shadow-md transition-all">
                <span className="text-2xl mb-3 block">{tip.icon}</span>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-emerald-700 transition-colors">{tip.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm">{tip.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 11. PEOPLE ALSO SEARCH FOR ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-emerald-50/40 border-t border-emerald-100">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-3 mb-8">
            <Search className="h-5 w-5 text-emerald-600" />
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">People Also Search For</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              { text: 'Luxury Gifts For Girlfriend', href: '/gifts/gifts-for-girlfriend' },
              { text: 'Luxury Gifts For Boyfriend', href: '/gifts/gifts-for-boyfriend' },
              { text: 'Anniversary Gifts Under ₹1,000 ($12)', href: '/gifts/anniversary-gifts' },
              { text: 'Personalized Gifts', href: '/gifts/personalized-romantic-gifts' },
              { text: 'Cute Gifts For Couples', href: '/gifts/under-1000' },
              { text: 'Date Night Gift Ideas', href: '/gifts/experience-gifts-for-couples' },
              { text: 'Gifts Under ₹2,000 ($24)', href: '/gifts/under-2000' },
              { text: 'Gifts Under ₹5,000 ($60)', href: '/gifts/under-5000' },
            ].map((item) => (
              <Link key={item.text} href={item.href} className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-5 py-3 text-sm font-medium text-gray-700 hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-700 transition-all shadow-sm">
                <Search className="h-3.5 w-3.5 text-emerald-400" /> {item.text}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 12. FAQ ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.35em] text-emerald-600 mb-3 font-medium">Help & Guidance</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-500 mb-16 max-w-7xl leading-relaxed">Everything you need to know about choosing premium gifts under ₹1,000 ($12).</p>
          <div className="space-y-5">
            {[
              { q: 'What is the best romantic gift under ₹1,000 ($12)?', a: 'At this budget level, focus on quality and personalization. Engraved jewelry, premium photo albums, and custom art pieces offer luxury feel with emotional depth. A ₹900 ($10.80) commissioned portrait beats a generic ₹1,000 ($12) item.' },
              { q: 'What can I gift my girlfriend under ₹1,000 ($12)?', a: 'Personalized jewelry, luxury photo albums, custom portraits, or premium skincare sets work beautifully. Choose items she\'ll use or display daily—pieces that integrate into her life with meaning.' },
              { q: 'What can I gift my boyfriend under ₹1,000 ($12)?', a: 'Engraved watches, premium wallets, experience vouchers, or custom board games. Focus on items he\'ll use regularly or experiences you\'ll enjoy together.' },
              { q: 'Is ₹1,000 ($12) enough for a luxury gift?', a: 'Absolutely. Luxury isn\'t just price—it\'s craftsmanship, personalization, and presentation. A ₹800 ($9.60) item beautifully wrapped and thoughtfully chosen feels more luxurious than a rushed ₹2,000 ($24) purchase.' },
              { q: 'What makes gifts under ₹1,000 feel premium?', a: 'Quality materials, personalization, and presentation. Choose leather, wood, quality printing, or professional services. Engraving, custom design, and premium packaging elevate perceived value.' },
              { q: 'Can I combine smaller gifts under ₹1,000?', a: 'Yes. A curated collection of items (luxury candle, monogrammed blanket, engraved photo frame) feels more luxurious as a "collection" than individual items.' },
              { q: 'Are experiences better than physical gifts at this budget?', a: 'Both work brilliantly at ₹1,000 ($12) budget. Experiences create memories; physical gifts become keepsakes. Consider mixing: a premium experience with a meaningful keepsake.' },
              { q: 'Where do I find personalized items under ₹1,000?', a: 'Etsy, artisan platforms, local jewelers, and premium online retailers. Custom commissions offer the best value—unique items crafted specifically for your partner.' },
            ].map((faq) => (
              <details key={faq.q} className="group rounded-2xl border border-emerald-200/80 bg-white/80 backdrop-blur-sm p-6 hover:border-emerald-400/80 transition-all shadow-sm">
                <summary className="cursor-pointer flex items-start gap-4 text-base sm:text-lg font-semibold text-gray-900 list-none">
                  <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-emerald-100 text-emerald-700 text-sm font-bold flex-shrink-0 select-none group-open:bg-emerald-700 group-open:text-white transition-all">
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">−</span>
                  </span>
                  <span className="pt-1">{faq.q}</span>
                </summary>
                <div className="mt-5 ml-12 text-gray-600 leading-relaxed border-t border-emerald-100 pt-5"><p>{faq.a}</p></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 13. RELATED ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-emerald-50/30">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Related Gift Guides</h2>
          <p className="text-gray-500 mb-16 max-w-7xl leading-relaxed">Continue exploring our curated collection of romantic gift guides.</p>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {internalLinks.map((link) => (
              <Link key={link.title} href={link.href} className="group relative rounded-3xl overflow-hidden h-[320px] block shadow-sm hover:shadow-xl transition-all duration-500">
                <SmartImage src={link.image} alt={link.title} fill className="object-cover transition duration-700 group-hover:scale-105"
          variant="card"
        />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-emerald-200 transition-colors">{link.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed mb-4">{link.excerpt}</p>
                  <span className="inline-flex items-center gap-2 text-emerald-300 text-sm font-medium group-hover:gap-3 transition-all">Read Guide <ArrowRight className="h-4 w-4" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 14. CTA ===== */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-[200px] font-black text-emerald-200 select-none">LV</div>
          <div className="absolute bottom-10 right-10 text-[200px] font-black text-emerald-200 select-none">26</div>
        </div>
        <div className="mx-auto max-w-7xl text-center relative z-10">
          <p className="text-xs uppercase tracking-[0.4em] text-emerald-300 mb-6 font-medium">LoveVerse Editorial</p>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-tight mb-8">Luxury isn't about the price. It's about how thoughtfully you choose.</h2>
          <p className="text-lg sm:text-xl lg:text-2xl leading-relaxed max-w-7xl mx-auto text-emerald-100 font-light">At ₹1,000 ($12), you can afford to be intentional.</p>
          <div className="grid sm:grid-cols-3 gap-4 max-w-7xl mx-auto mt-12 mb-12">
            <div className="rounded-2xl border border-emerald-200/20 bg-white/5 backdrop-blur-sm p-5">
              <p className="text-2xl font-bold text-emerald-200">₹900</p>
              <p className="text-emerald-300 text-sm mt-1">($10.80) Portrait becomes priceless</p>
            </div>
            <div className="rounded-2xl border border-emerald-200/20 bg-white/5 backdrop-blur-sm p-5">
              <p className="text-2xl font-bold text-emerald-200">₹750</p>
              <p className="text-emerald-300 text-sm mt-1">($9) Album outshines luxury</p>
            </div>
            <div className="rounded-2xl border border-emerald-200/20 bg-white/5 backdrop-blur-sm p-5">
              <p className="text-2xl font-bold text-emerald-200">₹800</p>
              <p className="text-emerald-300 text-sm mt-1">($9.60) Personalized becomes favorite</p>
            </div>
          </div>
          <p className="text-emerald-200/80 font-light mb-10 max-w-7xl mx-auto">And that intentionality is what truly feels luxurious.</p>
          <Link href="/gifts" className="inline-flex items-center justify-center rounded-full border-2 border-emerald-200 bg-emerald-600 px-8 py-4 text-lg font-semibold text-white shadow-xl shadow-emerald-500/30 transition hover:bg-emerald-500 hover:border-emerald-300 hover:scale-105 active:scale-95">
            Explore All Gift Guides <ArrowRight className="ml-3 h-5 w-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}