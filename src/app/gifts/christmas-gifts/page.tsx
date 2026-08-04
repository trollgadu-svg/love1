import { Metadata } from 'next';
import Link from 'next/link';
import { SmartImage } from '@/components/ui/SmartImage';
import { ArrowRight, Gift, Heart, Sparkles } from 'lucide-react';
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';

export const metadata: Metadata = {
  title:"unique Christmas Gifts (2026) - HandPicked",
  description: 'Discover romantic Christmas gifts for couples, girlfriend, boyfriend, wife, and husband. From cozy experiences to luxury holiday keepsakes curated by LoveVerse.',
  keywords: [
    "christmas gifts",
    "christmas gifts for girlfriend",
    "christmas gifts for boyfriend",
    "christmas gifts for wife",
    "christmas gifts for husband",
    "romantic christmas gifts",
    "luxury christmas gifts",
    "personalized christmas gifts",
    "christmas gifts for couples",
    "holiday gifts for couples",
    "meaningful christmas gifts",
    "christmas gift ideas",
    "unique christmas gifts",
    "christmas presents",
    "christmas gifts under 500",
    "christmas gifts under 1000",
    "christmas gifts under 2000",
  ],
  openGraph: {
    title: 'Romantic Christmas Gifts That Warm The Heart | LoveVerse',
    description: 'Curated romantic Christmas gifts for couples — from cozy experiences and personalized keepsakes to luxury holiday surprises that celebrate your love.',
    url: 'https://www.myloveverse.com/gifts/christmas-gifts',
    siteName: 'LoveVerse',
    images: [{ url: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780932093/lon-christensen-GVGBs3oN6pg-unsplash_tajr7i.jpg', width: 1200, height: 630, alt: 'Best Christmas Gifts 2026 - LoveVerse' }],
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Best Christmas Gifts | Romantic Holiday Ideas | LoveVerse",
    description: 'Romantic Christmas gifts for couples — holiday keepsakes, experiences, and surprises curated by LoveVerse.',
    images: ['https://res.cloudinary.com/dsxxjksi2/image/upload/v1780932093/lon-christensen-GVGBs3oN6pg-unsplash_tajr7i.jpg'],
  },
  alternates: { canonical: 'https://www.myloveverse.com/gifts/christmas-gifts' },
};

const images = {
  hero: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780932093/lon-christensen-GVGBs3oN6pg-unsplash_tajr7i.jpg',
  img1: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998539/tamara-bellis-IwVRO3TLjLc-unsplash_pwbrfa.jpg',
  img2: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998542/harper-sunday-uRuF9ABj0NY-unsplash_lzjp6i.jpg',
  img3: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998538/maddi-bazzocco-lk7s8i5NdqE-unsplash_b8w2ee.jpg',
  img4: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998537/nexaro-studio-FgTgTAyCgwQ-unsplash_adq5en.jpg',
  img5: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998539/carlos-esteves-1MWbwTaeJIA-unsplash_egsyva.jpg',
  img6: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998539/sabrianna-AhIQL2CKq7g-unsplash_ipff5t.jpg',
  candles: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200&auto=format&fit=crop',
};

const SectionDivider = () => (
  <div className="mx-auto my-16 flex items-center justify-center gap-4 text-red-300 text-sm uppercase tracking-[0.45em]">
    <span className="inline-block h-px w-16 bg-red-200" />
    <span>♥</span>
    <span className="inline-block h-px w-16 bg-red-200" />
  </div>
);

export default function ChristmasGiftsPage() {
  const faqs = [
    { question: 'What is the most romantic Christmas gift for couples?', answer: 'The most romantic Christmas gift for couples is one that creates shared memories. A cozy weekend cabin getaway, a matching keepsake set, or a personalized love story book often makes the holiday season unforgettable.' },
    { question: 'What Christmas gift makes a girlfriend feel special?', answer: 'A Christmas gift that makes a girlfriend feel special combines romance with holiday magic. Think custom jewelry with a winter-themed design, a cozy luxury robe set, a surprise winter getaway, or a personalized advent calendar filled with love notes.' },
    { question: 'What Christmas gift makes a boyfriend feel appreciated?', answer: 'A thoughtful Christmas gift for a boyfriend should align with his interests while feeling personal. A premium watch, a curated whiskey tasting set, a cozy cashmere sweater, or a personalized leather wallet shows you care.' },
    { question: 'What are the best Christmas gifts for a wife?', answer: 'The best Christmas gifts for a wife include personalized jewelry, a luxury spa experience, a romantic weekend getaway, a custom photo album filled with memories, or a designer accessory she has been eyeing.' },
    { question: 'What are the best Christmas gifts for a husband?', answer: 'Great Christmas gifts for a husband include premium gadgets, a personalized leather wallet, an experience gift like a concert or sports event, a luxury watch, or a curated grooming kit.' },
    { question: 'What are luxury Christmas gifts?', answer: 'Luxury Christmas gifts include a designer fragrance set, a premium cashmere robe, a fine jewelry piece, a luxury spa weekend, or a first-class winter escape to a snowy destination.' },
    { question: 'What are personalized Christmas gifts?', answer: 'Personalized Christmas gifts like custom ornaments with your anniversary date, a star map of the night you met, a personalized photo blanket, or a custom love story book are deeply meaningful.' },
    { question: 'What are Christmas gifts for couples?', answer: 'Christmas gifts for couples include matching keepsakes, cozy staycation packages, personalized home decor, couple adventure experiences, and romantic holiday date night boxes.' },
    { question: 'How do I surprise my girlfriend on Christmas?', answer: 'Surprise your girlfriend on Christmas with a thoughtful gift presentation — hide gifts around the house with clues, create a romantic breakfast with small wrapped surprises, or plan a surprise winter picnic with personalized gifts.' },
    { question: 'How do I surprise my boyfriend on Christmas?', answer: 'Surprise your boyfriend on Christmas with an experience-driven approach — set up a scavenger hunt leading to a main gift, arrange a surprise game night with his friends, or plan a weekend getaway as the final reveal.' },
    { question: 'What are Christmas gifts under ₹1000?', answer: 'Christmas gifts under ₹1000 include personalized mugs, custom photo prints, handmade love coupons, scented candles, small planters, handwritten letter sets, and DIY hot chocolate kits that feel thoughtful without breaking the bank.' },
    { question: 'What are the best budget-friendly Christmas gifts?', answer: 'Budget-friendly romantic Christmas gifts include a DIY hot cocoa kit, a handwritten love letter in a special frame, a curated playlist on a vintage mixtape, or a homemade coupon book for date nights.' },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': 'https://www.myloveverse.com/gifts/christmas-gifts', url: 'https://www.myloveverse.com/gifts/christmas-gifts', name: 'Best Christmas Gifts (2026) | LoveVerse', description: 'Romantic Christmas gifts for couples, girlfriend, boyfriend, wife, and husband curated by LoveVerse.', inLanguage: 'en-US' },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.myloveverse.com/' }, { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://www.myloveverse.com/gifts' }, { '@type': 'ListItem', position: 3, name: 'Christmas Gifts', item: 'https://www.myloveverse.com/gifts/christmas-gifts' }] },
      { '@type': 'FAQPage', mainEntity: faqs.map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) },
      {
        '@type': 'ItemList',
        'name': 'Best Christmas Gifts',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Custom Christmas Ornament' },
          { '@type': 'ListItem', 'position': 2, 'name': 'Personalized Photo Album' },
          { '@type': 'ListItem', 'position': 3, 'name': 'Luxury Christmas Experience' },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#faf7f2]">
      {/* HERO */}
      <section className="relative isolate overflow-hidden min-h-screen flex items-center">
        <div className="absolute inset-0 -z-10">
          <SmartImage src={images.hero} alt="Cozy Christmas gift arrangements" fill className="object-cover" priority
          variant="hero"
        />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/70" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs sm:text-sm uppercase tracking-[0.4em] text-red-300 mb-6">LoveVerse Holiday Collection</p>
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
            Romantic Christmas Gifts
            <span className="block mt-2">For The One You Love</span>
          </h1>
          <p className="mt-8 text-base sm:text-lg md:text-xl text-red-100 max-w-5xl mx-auto leading-relaxed">
            Discover the best Christmas gifts for girlfriend,
            boyfriend, wife and husband. Explore personalized
            Christmas gifts, luxury holiday presents, romantic
            surprises and unforgettable Christmas experiences
            curated by LoveVerse.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <Link href="#gift-guides" className="inline-flex items-center justify-center rounded-full bg-white px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-red-700 shadow-lg shadow-red-500/20 transition-all hover:bg-red-50 hover:shadow-xl hover:-translate-y-0.5 w-full sm:w-auto">
              Explore Christmas Gifts <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link href="/gifts" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-white transition-all hover:bg-white/20 hover:border-white/50 w-full sm:w-auto">
              All Gift Guides
            </Link>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* FEATURED COLLECTIONS */}
      <section id="gift-guides" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-red-600">Curated Collections</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Christmas Gifts By Recipient</h2>
            <p className="text-gray-600 mt-4 max-w-7xl mx-auto">Find the perfect Christmas gift for your partner.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              { title: 'Christmas Gifts For Her', desc: 'Romantic, cozy, and luxury Christmas gifts for the woman you love', href: '/gifts/gifts-for-girlfriend', tag: 'Most Popular', image: images.img1 },
              { title: 'Christmas Gifts For Him', desc: 'Thoughtful holiday gifts to make his Christmas morning special', href: '/gifts/gifts-for-boyfriend', tag: 'Trending', image: images.img2 },
              { title: 'Christmas Gifts For Wife', desc: 'Thoughtful Christmas gifts to show your wife how much she means to you', href: '/gifts/gifts-for-wife', tag: 'Romantic', image: images.img3 },
              { title: 'Christmas Gifts For Husband', desc: 'Meaningful Christmas gifts that make your husband feel appreciated', href: '/gifts/gifts-for-husband', tag: 'Thoughtful', image: images.img5 },
              { title: 'Luxury Christmas Gifts', desc: 'Premium holiday gifts that make a statement', href: '/gifts/luxury-romantic-gifts', tag: 'Editor\'s Pick', image: images.img4 },
              { title: 'Christmas Experience Gifts', desc: 'Holiday experiences that create lasting memories', href: '/gifts/experience-gifts-for-couples', tag: 'Memorable', image: images.candles },
            ].map((cat, i) => (
              <Link key={i} href={cat.href} className="group block rounded-[32px] overflow-hidden bg-white shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                <div className="relative aspect-[4/5] sm:aspect-[4/3] overflow-hidden">
                  <SmartImage src={cat.image} alt={cat.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110"
          variant="card"
        />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 lg:p-8">
                    <span className="inline-block text-xs uppercase tracking-[0.2em] text-red-300 bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full mb-3">{cat.tag}</span>
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white">{cat.title}</h3>
                    <p className="text-sm text-red-100 mt-2 line-clamp-2">{cat.desc}</p>
                    <div className="mt-4 text-white font-semibold text-sm inline-flex items-center gap-2 group-hover:gap-3 transition-all">Explore <ArrowRight className="h-4 w-4" /></div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* BUDGET SECTION */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#f8f3ee]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-red-500">By Budget</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Christmas Gifts For Every Budget</h2>
            <p className="text-gray-600 max-w-7xl mx-auto mt-4">Thoughtful holiday gifts at every price point.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {[
              { title: 'Under ₹500', chip1: 'Cozy', chip2: 'Sweet', chip3: 'Thoughtful', href: '/gifts/under-500' },
              { title: 'Under ₹1,000', chip1: 'Charming', chip2: 'Holiday', chip3: 'Romantic', href: '/gifts/under-1000' },
              { title: 'Under ₹2,000', chip1: 'Premium', chip2: 'Festive', chip3: 'Classy', href: '/gifts/under-2000' },
              { title: 'Under ₹5,000', chip1: 'Luxury', chip2: 'Elegant', chip3: 'Impressive', href: '/gifts/under-5000' },
              { title: 'Under ₹10,000', chip1: 'Designer', chip2: 'Premium', chip3: 'Exclusive', href: '/gifts/under-10000' },
            ].map((item, i) => (
              <Link key={i} href={item.href} className="group block rounded-3xl bg-zinc-900 p-5 sm:p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 border border-red-900/30 hover:border-red-500/50">
                <p className="text-xs uppercase tracking-[0.2em] text-red-400 mb-1">Budget</p>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">{item.title}</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-red-300 bg-red-900/30 border border-red-700/30 px-3 py-1.5 rounded-full">{item.chip1}</span>
                  <span className="text-xs font-semibold uppercase tracking-wide text-red-300 bg-red-900/30 border border-red-700/30 px-3 py-1.5 rounded-full">{item.chip2}</span>
                  <span className="text-xs font-semibold uppercase tracking-wide text-red-300 bg-red-900/30 border border-red-700/30 px-3 py-1.5 rounded-full">{item.chip3}</span>
                </div>
                <div className="mt-6 text-red-400 font-semibold text-sm inline-flex items-center gap-2 group-hover:gap-3 transition-all">See options <ArrowRight className="h-4 w-4" /></div>
              </Link>
            ))}
          </div>

          {/* BUDGET SEO CONTENT */}
          <div className="mt-16 max-w-4xl mx-auto space-y-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Christmas Gifts Under ₹500</h2>
              <p className="text-gray-600 leading-relaxed">
                Affordable Christmas gifts can still feel meaningful.
                Photo prints, handwritten letters, personalized mugs
                and holiday treats remain popular choices.
              </p>
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Christmas Gifts Under ₹1000</h2>
              <p className="text-gray-600 leading-relaxed">
                Personalized gifts, couple accessories and creative
                holiday surprise boxes fit perfectly within this budget.
              </p>
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Christmas Gifts Under ₹2000</h2>
              <p className="text-gray-600 leading-relaxed">
                Premium keepsakes, experience gifts and customized
                holiday packages become available at this range.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* EDITORIAL CONTENT */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#fffdf9]">
        <div className="max-w-7xl mx-auto prose prose-red prose-lg">
          <h2>How To Choose The Perfect Christmas Gift</h2>
          <p>Christmas is a season of warmth, togetherness, and love. The most romantic Christmas gifts feel chosen with intention — they reflect your partner's heart and create memories that outlast the holiday season.</p>
          
          <h3>Think beyond the wrapped box</h3>
          <p>The best Christmas gifts are often those that create shared experiences. A cozy cabin getaway, a festive cooking class together, a holiday concert — these moments become traditions you'll treasure for years.</p>
          
          <h3>Personalize the holiday magic</h3>
          <p>Add a personal touch to every gift. Custom ornaments with your names and anniversary date, a photo blanket of your best memories together, or a handwritten letter tucked into a keepsake box — the details make the holiday magic real.</p>
          
          <h3>Create a Christmas morning experience</h3>
          <p>Transform gift-giving into a full experience. Start with a small sentimental gift, follow with a personalized keepsake, and reveal a larger experience gift as the finale. Layer your gifts with love notes and festive touches throughout.</p>
          
          <h3>Balance cozy and luxurious</h3>
          <p>A romantic Christmas combines comfort with elegance. Pair a cashmere blanket with a premium champagne set, or match a personalized ornament with a luxury weekend getaway. The contrast between cozy and luxurious creates the most memorable holiday moments.</p>
        </div>
      </section>

      <SectionDivider />

      {/* HIGH-VOLUME SECTIONS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#f8f3ee]">
        <div className="max-w-7xl mx-auto space-y-12">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Christmas Gifts For Girlfriend</h2>
            <p className="text-gray-600 leading-relaxed">
              The best Christmas gifts for girlfriends combine romance,
              thoughtfulness and holiday magic. Personalized keepsakes,
              custom jewelry and surprise experiences remain popular choices.
            </p>
            <Link href="/gifts/gifts-for-girlfriend" className="mt-4 inline-flex items-center gap-2 text-red-600 font-semibold hover:text-red-700 transition-colors">
              Browse gifts for girlfriend <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Christmas Gifts For Boyfriend</h2>
            <p className="text-gray-600 leading-relaxed">
              Looking for Christmas gifts for your boyfriend?
              Adventure experiences, premium accessories and meaningful
              personalized gifts create unforgettable holiday memories.
            </p>
            <Link href="/gifts/gifts-for-boyfriend" className="mt-4 inline-flex items-center gap-2 text-red-600 font-semibold hover:text-red-700 transition-colors">
              Browse gifts for boyfriend <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Christmas Gifts For Wife</h2>
            <p className="text-gray-600 leading-relaxed">
              Show your appreciation this holiday season with luxury
              Christmas gifts, romantic surprises and personalized
              keepsakes designed for your wife.
            </p>
            <Link href="/gifts/gifts-for-wife" className="mt-4 inline-flex items-center gap-2 text-red-600 font-semibold hover:text-red-700 transition-colors">
              Browse gifts for wife <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Christmas Gifts For Husband</h2>
            <p className="text-gray-600 leading-relaxed">
              Thoughtful Christmas gifts for husbands include experience
              gifts, premium gadgets, luxury accessories and meaningful
              memory-driven presents.
            </p>
            <Link href="/gifts/gifts-for-husband" className="mt-4 inline-flex items-center gap-2 text-red-600 font-semibold hover:text-red-700 transition-colors">
              Browse gifts for husband <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* 25 BEST CHRISTMAS GIFT IDEAS LIST */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#fffdf9]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-red-600">Curated Selection</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">25 Best Christmas Gift Ideas</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              'Personalized Photo Album',
              'Custom Christmas Ornament',
              'Luxury Watch',
              'Custom Jewelry',
              'Winter Cabin Getaway',
              'Spa Experience',
              'Love Letter Box',
              'Memory Scrapbook',
              'Custom Star Map',
              'Personalized Blanket',
              'Matching Pajamas',
              'Chocolate Gift Basket',
              'Premium Perfume',
              'Couple Adventure Experience',
              'Movie Night Gift Box',
              'Luxury Handbag',
              'Custom Wallet',
              'Holiday Date Night Box',
              'Christmas Surprise Box',
              'Fine Jewelry',
              'Personalized Music Plaque',
              'Weekend Getaway',
              'Designer Accessories',
              'Hot Chocolate Experience Kit',
              'Couple Memory Jar',
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-red-200 transition-all duration-300">
                <span className="flex-shrink-0 h-8 w-8 rounded-full bg-red-100 flex items-center justify-center text-sm font-bold text-red-600">{i + 1}</span>
                <span className="text-sm font-medium text-gray-800">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* OCCASION INTERLINKS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#f8f3ee]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-red-600">Gift Ideas By Occasion</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Explore More Gift Guides</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              { title: 'Birthday Gifts', href: '/gifts/birthday-gifts' },
              { title: 'Anniversary Gifts', href: '/gifts/anniversary-gifts' },
              { title: 'Valentine Gifts', href: '/gifts/valentines-day-gifts' },
              { title: 'Wedding Gifts', href: '/gifts/wedding-gifts' },
              { title: 'Proposal Gifts', href: '/gifts/proposal-gifts' },
              { title: 'Apology Gifts', href: '/gifts/apology-gifts' },
              { title: 'Long Distance Gifts', href: '/gifts/long-distance-gifts' },
              { title: 'Soulmate Gifts', href: '/gifts/soulmate-gifts' },
              { title: 'Gifts For Her', href: '/gifts/gifts-for-girlfriend' },
              { title: 'Gifts For Him', href: '/gifts/gifts-for-boyfriend' },
              { title: 'Gifts For Wife', href: '/gifts/gifts-for-wife' },
              { title: 'Gifts For Husband', href: '/gifts/gifts-for-husband' },
              { title: 'Luxury Gifts', href: '/gifts/luxury-romantic-gifts' },
              { title: 'Personalized Gifts', href: '/gifts/personalized-romantic-gifts' },
              { title: 'Experience Gifts', href: '/gifts/experience-gifts-for-couples' },
              { title: 'Soulmate Gifts', href: '/gifts/soulmate-gifts' },
            ].map((item, i) => (
              <Link key={i} href={item.href} className="group rounded-2xl bg-white border border-gray-100 p-4 shadow-sm hover:shadow-lg hover:border-red-200 transition-all duration-300 hover:-translate-y-0.5">
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 h-8 w-8 rounded-lg bg-red-100 flex items-center justify-center">
                    <Gift className="h-4 w-4 text-red-600" />
                  </div>
                  <span className="text-sm font-semibold text-gray-900 group-hover:text-red-600 transition-colors leading-tight">{item.title}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* FAQ */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#fffdf9]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-red-600">Frequently Asked Questions</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Christmas Gift FAQs</h2>
          </div>
          <div className="mx-auto max-w-7xl space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="group rounded-2xl bg-white border border-gray-100 shadow-sm overflow-hidden">
                <summary className="flex items-center justify-between p-5 sm:p-6 cursor-pointer list-none">
                  <span className="text-base sm:text-lg font-semibold text-gray-900 pr-4">{faq.question}</span>
                  <span className="flex-shrink-0 h-6 w-6 rounded-full bg-red-100 flex items-center justify-center group-open:bg-red-200 transition-colors">
                    <svg className="h-3 w-3 text-red-600 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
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

      {/* CTA */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#1C1B20] via-[#3E0E54] to-[#C32F75] text-white">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-red-300 mb-6">LoveVerse Holiday Collection</p>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold leading-tight">Make this Christmas one they will never forget.</h2>
          <p className="mt-8 text-base sm:text-lg max-w-7xl mx-auto text-red-100">
            The most romantic holiday gifts are chosen with intention and presented with love.<br />LoveVerse helps you create Christmas magic that lasts a lifetime.
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link href="/gifts/gifts-for-girlfriend" className="inline-flex items-center justify-center rounded-full bg-white px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-red-700 shadow-lg shadow-red-500/20 transition hover:bg-red-100 hover:shadow-xl">Gifts For Her <ArrowRight className="ml-2 h-5 w-5" /></Link>
            <Link href="/gifts/gifts-for-boyfriend" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-white transition hover:bg-white/20">Gifts For Him</Link>
            <Link href="/gifts/gifts-for-wife" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-white transition hover:bg-white/20">Gifts For Wife</Link>
            <Link href="/gifts" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-white transition hover:bg-white/20">All Gift Guides</Link>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    
      {/* ═══ GIFT FINDER ═══ */}
      <GiftFinderBanner heading="Still Not Sure?" description="Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect Christmas gift based on budget, personality, and relationship stage." />
    </main>
  );
}