const pageUrl = "https://www.myloveverse.com/gifts/long-distance-gifts";
const siteName = "LoveVerse";

import { Metadata } from 'next'
import Link from 'next/link';
import { SmartImage } from '@/components/ui/SmartImage';
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';

export const metadata: Metadata = {
  title: 'Long Distance Relationship Gifts- 50+ Romantic Ideas',
  description: 'The ultimate LDR gift guide. Compare ideas by budget, personality, and occasion. LoveVerse Distance Score™ ratings, care package checklist, and expert tips for long distance couples.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'Long Distance Relationship Gifts That Bridge The Miles | LoveVerse',
    description: 'Compare 50+ LDR gift ideas by budget, personality, and occasion. LoveVerse Distance Score™ ratings and expert tips for long distance couples.',
    url: pageUrl,
    siteName,
    images: [{ url: 'https://res.cloudinary.com/dsxxjksi2/image/upload/f_auto,q_auto,c_limit,w_1200/v1780998542/harper-sunday-uRuF9ABj0NY-unsplash_lzjp6i.jpg', width: 1200, height: 630, alt: 'Long Distance Relationship Gifts - LoveVerse' }],
    locale: 'en_US',
    type: 'article',
  },
  twitter: { card: 'summary_large_image', title: 'Long Distance Gifts (2026) | 50+ Ideas | LoveVerse', description: 'The ultimate LDR gift guide. Compare ideas by budget, personality, occasion. Expert tips for long distance couples.' },
};

/* ── Static data ── */

const IMAGES = {
  hero: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998542/harper-sunday-uRuF9ABj0NY-unsplash_lzjp6i.jpg',
  care: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998539/tamara-bellis-IwVRO3TLjLc-unsplash_pwbrfa.jpg',
  keepsake: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998538/maddi-bazzocco-lk7s8i5NdqE-unsplash_b8w2ee.jpg',
  experience: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998537/nexaro-studio-FgTgTAyCgwQ-unsplash_adq5en.jpg',
  luxury: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998539/carlos-esteves-1MWbwTaeJIA-unsplash_egsyva.jpg',
};

const TOP_PICKS = [
  { name: 'Long Distance Touch Lamp', score: 98, desc: 'Synchronized lamps that glow when your partner touches theirs. Creates instant connection across any distance.' },
  { name: 'Love Letter Collection', score: 97, desc: 'Handwritten letters in a keepsake box. Under ₹500, maximum emotional impact.' },
  { name: 'Custom Photo Album', score: 95, desc: 'Curated photo book chronicling your relationship. Each page triggers a shared memory.' },
  { name: 'Matching Keepsake Jewelry', score: 94, desc: 'Bracelets or necklaces you both wear. Physical reminder of your bond.' },
  { name: 'Surprise Care Package', score: 93, desc: 'Curated box with snacks, keepsakes, and a handwritten note. Makes ordinary days special.' },
];

const SCORE_CRITERIA = [
  { factor: 'Emotional Impact', weight: '30%', what: 'How deeply does it make them feel loved and remembered?' },
  { factor: 'Practicality', weight: '20%', what: 'Can they use it regularly in their daily life?' },
  { factor: 'Surprise Factor', weight: '20%', what: 'How unexpected and delightful is the gift experience?' },
  { factor: 'Personalization', weight: '15%', what: 'How uniquely tailored is it to your relationship?' },
  { factor: 'Long-term Value', weight: '15%', what: 'Does it remain meaningful over months and years?' },
];

const CATEGORIES = [
  { title: 'Care Packages', desc: 'Curated surprise boxes filled with love, snacks, and keepsakes', href: '/gifts/romantic-surprise-box-ideas', tag: 'Surprise', image: IMAGES.care },
  { title: 'Personalized Keepsakes', desc: 'Custom gifts that remind them of your connection every day', href: '/gifts/personalized-romantic-gifts', tag: 'Thoughtful', image: IMAGES.keepsake },
  { title: 'Experience Gifts', desc: 'Shared activities you can enjoy together even apart', href: '/gifts/experience-gifts-for-couples', tag: 'Together', image: IMAGES.experience },
  { title: 'Luxury Distance Gifts', desc: 'Premium gifts that make them feel cherished across the miles', href: '/gifts/luxury-romantic-gifts', tag: 'Luxury', image: IMAGES.luxury },
];

const BUDGET_ITEMS = [
  { range: 'Under ₹500', vibe: 'Sweet', href: '/gifts/under-500' },
  { range: 'Under ₹1,000', vibe: 'Charming', href: '/gifts/under-1000' },
  { range: 'Under ₹2,000', vibe: 'Premium', href: '/gifts/under-2000' },
  { range: 'Under ₹5,000', vibe: 'Luxury', href: '/gifts/under-5000' },
  { range: 'Under ₹10,000', vibe: 'Designer', href: '/gifts/under-10000' },
];

const GIFT_IDEAS = [
  { name: 'Touch Lamps', score: 98, best: 'Daily connection', price: '₹2K-₹5K' },
  { name: 'Love Letters', score: 97, best: 'Deep emotion', price: 'Under ₹500' },
  { name: 'Photo Album', score: 95, best: 'Memory sharing', price: '₹500-₹2K' },
  { name: 'Matching Jewelry', score: 94, best: 'Daily reminder', price: '₹2K-₹10K' },
  { name: 'Care Package', score: 93, best: 'Surprise joy', price: '₹1K-₹3K' },
  { name: 'Star Map', score: 90, best: 'Anniversary', price: '₹1.5K-₹4K' },
  { name: 'Custom Portrait', score: 89, best: 'Wall art', price: '₹2K-₹6K' },
  { name: 'Digital Frame', score: 88, best: 'Real-time photos', price: '₹3K-₹8K' },
  { name: 'Voice Keepsake', score: 87, best: 'Audio messages', price: '₹1K-₹3K' },
  { name: 'Couple Journal', score: 86, best: 'Shared thoughts', price: '₹500-₹1.5K' },
];

const PERSONALITY = [
  { type: 'The Romantic', gift: 'Love letters, star maps, photo books', why: 'Values emotional connection above all.' },
  { type: 'The Techie', gift: 'Touch lamps, smart frames, couple apps', why: 'Loves gadgets that bridge distance.' },
  { type: 'The Sentimentalist', gift: 'Engraved jewelry, memory boxes', why: 'Treasures keepsakes and mementos.' },
  { type: 'The Adventurer', gift: 'Experience vouchers, future trip maps', why: 'Thrives on shared future plans.' },
  { type: 'The Foodie', gift: 'Snack boxes, virtual cooking classes', why: 'Connects through taste and aroma.' },
  { type: 'The Homebody', gift: 'Matching loungewear, cozy blankets', why: 'Finds comfort in physical warmth.' },
];

const OCCASIONS = [
  { occ: 'Anniversary', idea: 'Custom love story book + surprise visit plan', link: '/gifts/anniversary-gifts' },
  { occ: 'Birthday', idea: 'Care package + personalized jewelry + video call surprise', link: '/gifts/birthday-gifts' },
  { occ: 'Valentine\'s Day', idea: 'Touch lamp + love letters + virtual dinner date', link: '/gifts/valentines-day-gifts' },
  { occ: 'Christmas', idea: 'Smart frame + matching hoodies + gift box', link: '/gifts/christmas-gifts' },
  { occ: 'Just Because', idea: 'Unexpected letter + snack delivery + small keepsake', link: '/gifts' },
  { occ: 'Reunion', idea: 'Experience voucher + custom map of your next trip', link: '/gifts/experience-gifts-for-couples' },
];

const MISTAKES = [
  { m: 'Buying generic gifts she could get from anyone', f: 'Personalize with inside jokes, shared memories, or custom engravings.' },
  { m: 'Forgetting the unboxing experience', f: 'Wrap thoughtfully, include a handwritten note, and time the delivery for maximum surprise.' },
  { m: 'Focusing only on big occasions', f: 'Send unexpected gifts on ordinary days — they often mean more than birthday presents.' },
  { m: 'Ignoring delivery logistics', f: 'Check shipping times, customs rules, and whether the recipient will be home to receive it.' },
  { m: 'Choosing what YOU want instead of what THEY want', f: 'Think about their love language and current needs before deciding.' },
];

const CHECKLIST = [
  'Is it personal to your relationship?',
  'Can they use or enjoy it regularly?',
  'Does it create a sense of shared experience?',
  'Is the delivery reliable and timed well?',
  'Does it fit your budget without strain?',
  'Have you added a handwritten note?',
];

const FAQS = [
  { q: 'What is the best long distance relationship gift?', a: 'The best LDR gift creates a sense of closeness across the miles. A touch lamp, custom photo book, surprise care package, or matching keepsake jewelry all work exceptionally well.' },
  { q: 'What should I put in a long distance care package?', a: 'Fill it with their favorite snacks, a handwritten letter, a small keepsake, a playlist QR code, a piece of your clothing with your scent, printed photos, and a countdown to your next visit.' },
  { q: 'What are the best technology gifts for LDR?', a: 'Touch lamps, smart picture frames that update in real-time, couples app subscriptions, and synchronized bracelets that light up when your partner touches theirs.' },
  { q: 'How can I surprise my long distance partner?', a: 'Send unexpected deliveries — food from their favorite restaurant, a letter on an ordinary day, a custom video message, or a surprise package coordinated with their friends.' },
  { q: 'What personalized gifts work best for distance?', a: 'Coordinates jewelry, custom couple portraits, engraved keepsakes, personalized maps of your love journey, and custom photo books.' },
  { q: 'How do I make my long distance partner feel loved daily?', a: 'Send unexpected letters, plan virtual dates, surprise them on ordinary days, create shared rituals, and count down to your next visit with visible excitement.' },
  { q: 'What are affordable LDR gifts under ₹1,000?', a: 'Personalized keychains, photo prints, handwritten letter sets, small care packages, matching bracelets, and custom couple illustrations.' },
  { q: 'What gifts help couples feel closer in an LDR?', a: 'Touch lamps, synchronized bracelets, smart picture frames, subscription boxes for date nights, and shared experiences like online classes.' },
];

const MORE_GUIDES = [
  { title: 'Birthday Gifts', href: '/gifts/birthday-gifts' }, { title: 'Anniversary Gifts', href: '/gifts/anniversary-gifts' },
  { title: 'Christmas Gifts', href: '/gifts/christmas-gifts' }, { title: 'Valentine Gifts', href: '/gifts/valentines-day-gifts' },
  { title: 'Wedding Gifts', href: '/gifts/wedding-gifts' }, { title: 'Proposal Gifts', href: '/gifts/proposal-gifts' },
  { title: 'Apology Gifts', href: '/gifts/apology-gifts' }, { title: 'Soulmate Gifts', href: '/gifts/soulmate-gifts' },
  { title: 'Gifts For Her', href: '/gifts/gifts-for-girlfriend' }, { title: 'Gifts For Him', href: '/gifts/gifts-for-boyfriend' },
  { title: 'Luxury Gifts', href: '/gifts/luxury-romantic-gifts' }, { title: 'Personalized Gifts', href: '/gifts/personalized-romantic-gifts' },
];

const TOC_ITEMS = [
  { label: 'Top Picks', href: '#picks' }, { label: 'Comparison', href: '#comparison' },
  { label: 'Gift Types', href: '#types' }, { label: 'Budget Guide', href: '#budget-guide' },
  { label: 'Personality Guide', href: '#personality-guide' }, { label: 'Occasion Guide', href: '#occasion-guide' },
  { label: 'Mistakes', href: '#mistakes' }, { label: 'Checklist', href: '#checklist' },
  { label: 'FAQs', href: '#faqs' },
];

/* ── JSON-LD ── */

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": pageUrl, name: "Long Distance Relationship Gifts (2026) | LoveVerse", description: "The ultimate LDR gift guide. Compare ideas by budget, personality, occasion.", url: pageUrl, breadcrumb: { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com/" }, { "@type": "ListItem", position: 2, name: "Gifts", item: "https://www.myloveverse.com/gifts" }, { "@type": "ListItem", position: 3, name: "Long Distance Gifts", item: pageUrl }] } },
    { "@type": "Article", headline: "Long Distance Relationship Gifts That Bridge The Miles", description: "The ultimate LDR gift guide.", datePublished: "2026-06-01", dateModified: "2026-06-15", author: { "@type": "Organization", name: "LoveVerse Editorial Team" }, publisher: { "@type": "Organization", name: "LoveVerse", logo: { "@type": "ImageObject", url: "https://www.myloveverse.com/logo.png" } } },
    { "@type": "FAQPage", mainEntity: FAQS.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    { "@type": "ItemList", name: "Best Long Distance Gifts Ranked", numberOfItems: GIFT_IDEAS.length, itemListElement: GIFT_IDEAS.map((g, i) => ({ "@type": "ListItem", position: i + 1, name: g.name })) },
    { "@type": "Organization", name: "LoveVerse", url: "https://www.myloveverse.com", logo: "https://www.myloveverse.com/logo.png" },
  ],
};

/* ── Component ── */

export default function LongDistanceGiftsPage() {
  return (
    <main className="min-h-screen bg-[#faf7f2]">
      {/* ═══ HERO ═══ */}
      <section className="relative overflow-hidden min-h-[65vh] flex items-center justify-center px-4 sm:px-6" aria-label="Hero">
        <div className="absolute inset-0 -z-10">
          <SmartImage src={IMAGES.hero} alt="Long distance relationship gift ideas - couple connected by distance" fill className="object-cover" priority variant="hero" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
        <div className="relative max-w-4xl mx-auto text-center">
          <p className="text-xs sm:text-sm uppercase tracking-[0.4em] text-rose-300 mb-4">LoveVerse LDR Collection</p>
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
            Long Distance Gifts
            <span className="block mt-2">That Bridge The Miles</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-rose-100 max-w-3xl mx-auto leading-relaxed">
            50+ curated ideas for girlfriend, boyfriend, wife, and husband.
            Compare by budget, personality, and occasion with LoveVerse Distance Score™ ratings.
          </p>
          {/* EEAT + trust row */}
          <div className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-1 text-xs text-rose-200/70">
            <span className="flex items-center gap-1"><span className="w-1 h-1 rounded-full bg-rose-400" />By LoveVerse Editorial Team</span>
            <span className="flex items-center gap-1"><span className="w-1 h-1 rounded-full bg-rose-400" />Updated June 2026</span>
            <span className="flex items-center gap-1"><span className="w-1 h-1 rounded-full bg-rose-400" />50+ curated ideas</span>
            <span className="flex items-center gap-1"><span className="w-1 h-1 rounded-full bg-rose-400" />Distance Score™ rated</span>
          </div>
          <nav className="mt-5 flex flex-wrap justify-center gap-2" aria-label="Quick links">
            <a href="#quick-answer" className="rounded-full px-5 py-2.5 bg-white text-rose-700 text-sm font-semibold transition-all duration-300 hover:bg-rose-50">Quick Answer</a>
            <a href="#picks" className="rounded-full px-5 py-2.5 bg-white/10 text-white text-sm font-medium border border-white/20 backdrop-blur-sm transition-all duration-300 hover:bg-white/20">Top Picks</a>
            <a href="#comparison" className="rounded-full px-5 py-2.5 bg-white/10 text-white text-sm font-medium border border-white/20 backdrop-blur-sm transition-all duration-300 hover:bg-white/20">Compare</a>
            <a href="#mistakes" className="rounded-full px-5 py-2.5 bg-white/10 text-white text-sm font-medium border border-white/20 backdrop-blur-sm transition-all duration-300 hover:bg-white/20">Mistakes</a>
            <a href="#faqs" className="rounded-full px-5 py-2.5 bg-white/10 text-white text-sm font-medium border border-white/20 backdrop-blur-sm transition-all duration-300 hover:bg-white/20">FAQs</a>
          </nav>
        </div>
      </section>

      {/* ═══ QUICK ANSWER ═══ */}
      <section id="quick-answer" className="py-12 px-4 sm:px-6 bg-white" aria-label="Quick answer">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mb-4">
            <span className="font-semibold text-rose-600">By LoveVerse Editorial Team</span>
            <span className="w-1 h-1 rounded-full bg-gray-300" />
            <span>Updated June 2026</span>
            <span className="w-1 h-1 rounded-full bg-gray-300" />
            <span>8 min read</span>
          </div>
          <p className="text-xs uppercase tracking-[0.35em] text-rose-500 mb-3">LoveVerse Quick Answer</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">What Is The Best Long Distance Gift?</h2>
          <div className="mt-5 p-5 sm:p-6 rounded-[20px] bg-[#faf7f2] border-l-4 border-rose-400">
            <p className="text-base sm:text-lg text-gray-800 leading-relaxed">
              <strong className="text-gray-900">The best long distance gift creates a sense of presence across the miles.</strong>{' '}
              For daily connection, choose a <strong>touch lamp</strong> or <strong>synchronized bracelet</strong>.
              For emotional depth, a <strong>handwritten love letter collection</strong> costs under ₹500 but delivers maximum impact.
              For surprises, a <strong>curated care package</strong> with their favorite snacks and a keepsake makes ordinary days special.
              <em className="text-rose-600"> The golden rule: choose something that makes the distance feel smaller and your connection feel stronger.</em>
            </p>
          </div>
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="p-3 rounded-xl bg-[#faf7f2]"><span className="block text-xl font-bold text-rose-600">50+</span><span className="text-xs text-gray-500">Gift Ideas</span></div>
            <div className="p-3 rounded-xl bg-[#faf7f2]"><span className="block text-xl font-bold text-rose-600">6</span><span className="text-xs text-gray-500">Personality Types</span></div>
            <div className="p-3 rounded-xl bg-[#faf7f2]"><span className="block text-xl font-bold text-rose-600">6</span><span className="text-xs text-gray-500">Occasions</span></div>
            <div className="p-3 rounded-xl bg-[#faf7f2]"><span className="block text-xl font-bold text-rose-600">5</span><span className="text-xs text-gray-500">Budget Tiers</span></div>
          </div>
        </div>
      </section>

      {/* ═══ TABLE OF CONTENTS ═══ */}
      <section className="py-8 px-4 sm:px-6 bg-[#faf7f2]" aria-label="Table of contents">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs uppercase tracking-[0.35em] text-rose-500 mb-3 text-center">On This Page</p>
          <nav className="flex flex-wrap justify-center gap-2" aria-label="Section index">
            {TOC_ITEMS.map(i => (
              <a key={i.href} href={i.href} className="px-3 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-medium text-gray-700 hover:text-rose-600 hover:border-rose-300 transition-all">{i.label}</a>
            ))}
          </nav>
        </div>
      </section>

      {/* ═══ TOP PICKS + SCORE EXPLANATION ═══ */}
      <section id="picks" className="py-14 px-4 sm:px-6 bg-white" aria-label="Top picks">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs uppercase tracking-[0.35em] text-rose-500 mb-3">LoveVerse Top Picks</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">Best Long Distance Gifts Ranked</h2>
          <p className="mt-3 text-gray-600">Every gift scored by our <span className="text-rose-600 font-medium">LoveVerse Distance Score™</span>.</p>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-3">
              {TOP_PICKS.map((pick, i) => (
                <div key={pick.name} className="flex items-start gap-3 p-4 rounded-[16px] bg-[#faf7f2] border border-gray-100">
                  <span className="shrink-0 w-8 h-8 rounded-full bg-rose-100 text-rose-700 font-bold flex items-center justify-center text-sm">#{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-sm font-semibold text-gray-900">{pick.name}</h3>
                      <span className="shrink-0 text-xs font-bold text-rose-600">{pick.score}<span className="text-gray-400">/100</span></span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{pick.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Score methodology callout */}
            <div className="p-5 rounded-[20px] bg-gradient-to-br from-rose-50 to-white border border-rose-100">
              <p className="text-xs font-bold text-rose-600 uppercase tracking-wider mb-3">How The Score Works</p>
              <p className="text-xs text-gray-600 mb-4">The LoveVerse Distance Score™ is a composite of five weighted factors:</p>
              <div className="space-y-2.5">
                {SCORE_CRITERIA.map(c => (
                  <div key={c.factor} className="flex items-start gap-2">
                    <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5" />
                    <div className="text-xs">
                      <span className="font-semibold text-gray-900">{c.factor}</span>
                      <span className="text-gray-400"> ({c.weight})</span>
                      <p className="text-gray-500">{c.what}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ COMPARISON TABLE ═══ */}
      <section id="comparison" className="py-14 px-4 sm:px-6 bg-[#faf7f2]" aria-label="Gift comparison">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs uppercase tracking-[0.35em] text-rose-500 mb-3">Quick Compare</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">Compare Top Gifts Side By Side</h2>
          <p className="mt-3 text-gray-600">Find the perfect match by score, use case, and price range.</p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-sm border-collapse" role="table" aria-label="Gift comparison">
              <thead>
                <tr className="border-b-2 border-rose-200">
                  <th className="p-3 text-left font-semibold text-gray-900">Gift</th>
                  <th className="p-3 text-left font-semibold text-gray-900">Score</th>
                  <th className="p-3 text-left font-semibold text-gray-900">Best For</th>
                  <th className="p-3 text-left font-semibold text-gray-900">Price</th>
                </tr>
              </thead>
              <tbody>
                {GIFT_IDEAS.map((g, i) => (
                  <tr key={g.name} className={`border-b border-gray-100 ${i % 2 === 0 ? 'bg-white' : 'bg-[#faf7f2]'}`}>
                    <td className="p-3 font-medium text-gray-900">{g.name}</td>
                    <td className="p-3"><span className="text-xs font-bold text-rose-600">{g.score}</span></td>
                    <td className="p-3 text-gray-600 text-xs">{g.best}</td>
                    <td className="p-3 text-gray-500 text-xs">{g.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ═══ GIFT TYPES (editorial grid) ═══ */}
      <section id="types" className="py-14 px-4 sm:px-6 bg-white" aria-label="Gift types">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs uppercase tracking-[0.35em] text-rose-500 mb-3">Curated Collections</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">LDR Gift Ideas By Type</h2>
          <p className="mt-3 text-gray-600">Bridge the distance with gifts chosen from the heart.</p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CATEGORIES.map(cat => (
              <Link key={cat.title} href={cat.href} className="group block rounded-[24px] overflow-hidden bg-white shadow-md hover:shadow-xl transition-all duration-500">
                <div className="relative aspect-[3/2] overflow-hidden">
                  <SmartImage src={cat.image} alt={cat.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" variant="card" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <span className="inline-block text-[10px] uppercase tracking-[0.2em] text-rose-300 bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full mb-2">{cat.tag}</span>
                    <h3 className="text-xl font-bold text-white">{cat.title}</h3>
                    <p className="text-xs text-rose-100 mt-1">{cat.desc}</p>
                    <span className="mt-3 inline-block text-xs font-semibold text-white">Explore →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ BUDGET + PERSONALITY + OCCASION (3-column) ═══ */}
      <section className="py-14 px-4 sm:px-6 bg-[#faf7f2]" aria-label="Gift guides">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div id="budget-guide" className="p-5 rounded-[20px] bg-white border border-gray-100 shadow-sm">
            <p className="text-xs uppercase tracking-[0.35em] text-rose-500 mb-3">By Budget</p>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Every Price Point</h3>
            <div className="space-y-2">
              {BUDGET_ITEMS.map(b => (
                <Link key={b.range} href={b.href} className="flex items-center justify-between p-3 rounded-[12px] bg-[#faf7f2] hover:bg-rose-50 transition-colors">
                  <span className="text-sm font-medium text-gray-900">{b.range}</span>
                  <span className="text-xs text-rose-500 font-medium">{b.vibe} →</span>
                </Link>
              ))}
            </div>
          </div>
          <div id="personality-guide" className="p-5 rounded-[20px] bg-white border border-gray-100 shadow-sm">
            <p className="text-xs uppercase tracking-[0.35em] text-rose-500 mb-3">By Personality</p>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Match Their Style</h3>
            <div className="space-y-2">
              {PERSONALITY.map(p => (
                <div key={p.type} className="p-3 rounded-[12px] bg-[#faf7f2]">
                  <span className="text-xs font-semibold text-rose-600">{p.type}</span>
                  <p className="text-xs text-gray-600 mt-0.5">{p.gift} — {p.why}</p>
                </div>
              ))}
            </div>
          </div>
          <div id="occasion-guide" className="p-5 rounded-[20px] bg-white border border-gray-100 shadow-sm">
            <p className="text-xs uppercase tracking-[0.35em] text-rose-500 mb-3">By Occasion</p>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Every Celebration</h3>
            <div className="space-y-2">
              {OCCASIONS.map(o => (
                <Link key={o.occ} href={o.link} className="block p-3 rounded-[12px] bg-[#faf7f2] hover:bg-rose-50 transition-colors">
                  <span className="text-xs font-semibold text-rose-600">{o.occ}</span>
                  <p className="text-xs text-gray-600 mt-0.5">{o.idea}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ EDITORIAL GUIDE (horizontal split layout) ═══ */}
      <section className="py-14 px-4 sm:px-6 bg-white" aria-label="How to choose guide">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs uppercase tracking-[0.35em] text-rose-500 mb-3">LoveVerse Guide</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">How To Choose The Perfect Long Distance Gift</h2>

          {/* Horizontal timeline-style blocks */}
          <div className="mt-8 space-y-6">
            {[
              { step: 1, title: 'Create a sense of presence', body: 'The most powerful LDR gifts make your partner feel like you are there with them. A voice-recorded bedtime story, a care package with your hoodie that carries your scent, or a <Link href="/gifts/personalized-romantic-gifts">personalized photo frame</Link> that updates throughout the day — these make the distance feel smaller.' },
              { step: 2, title: 'Focus on shared experiences', body: 'The strongest LDRs are built on shared activities, even from afar. A subscription date night box, a book you read together, a virtual cooking class you take simultaneously — these create moments of togetherness across the miles. Explore our <Link href="/gifts/experience-gifts-for-couples">experience gifts for couples</Link> collection.' },
              { step: 3, title: 'Send surprise reminders on ordinary days', body: 'Unexpected surprises are powerful in LDRs. A letter on an ordinary Tuesday, a food delivery on a stressful day, a small gift with a note saying "thinking of you" — these remind your partner the distance is temporary but your love is constant.' },
              { step: 4, title: 'Plan for the next reunion', body: 'The best LDR gifts look forward to your next time together. A countdown calendar, a surprise trip planned, a custom map of places you will explore — these turn the pain of distance into the joy of anticipation. See our <Link href="/gifts">romantic gift ideas</Link> for inspiration.' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 p-5 rounded-[20px] bg-[#faf7f2] border border-gray-100">
                <span className="shrink-0 w-10 h-10 rounded-full bg-rose-100 text-rose-700 font-bold flex items-center justify-center text-sm">{item.step}</span>
                <div>
                  <h3 className="text-base font-semibold text-gray-900">{item.title}</h3>
                  <p className="mt-1 text-sm text-gray-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: item.body.replace(/<Link href="([^"]+)">([^<]+)<\/Link>/g, '<a href="$1" class="text-rose-600 underline underline-offset-2 hover:text-rose-800">$2</a>') }} />
                </div>
              </div>
            ))}
          </div>

          {/* Recipient cards */}
          <div className="mt-6 p-5 rounded-[20px] bg-gradient-to-r from-rose-50 to-white border border-rose-100">
            <p className="text-sm font-bold text-gray-900 mb-3">Quick Ideas By Recipient</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { label: 'For Girlfriend', tip: 'Personalized jewelry, care packages, love letters' },
                { label: 'For Boyfriend', tip: 'Accessories, gaming gifts, snack care packages' },
                { label: 'For Wife', tip: 'Custom jewelry, memory books, flower deliveries' },
                { label: 'For Husband', tip: 'Luxury accessories, keepsakes, virtual experiences' },
              ].map(r => (
                <div key={r.label} className="p-3 rounded-[12px] bg-white border border-rose-100">
                  <span className="text-xs font-bold text-rose-600 uppercase">{r.label}</span>
                  <p className="text-xs text-gray-600 mt-0.5">{r.tip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ COMMON MISTAKES ═══ */}
      <section id="mistakes" className="py-14 px-4 sm:px-6 bg-[#111111] text-white" aria-label="Common mistakes to avoid">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs uppercase tracking-[0.35em] text-rose-300 mb-3">LoveVerse Practical advice</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">5 Mistakes To Avoid When Buying Long Distance Gifts</h2>
          <p className="mt-3 text-gray-400 text-sm">Even well-intentioned gifts can miss the mark. Here&rsquo;s what to watch out for.</p>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {MISTAKES.map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-4 rounded-[16px] bg-white/5 border border-white/10">
                <span className="shrink-0 w-7 h-7 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center text-sm font-bold">✕</span>
                <div>
                  <p className="text-sm font-semibold text-white">{item.m}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{item.f}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ BUYING CHECKLIST ═══ */}
      <section id="checklist" className="py-14 px-4 sm:px-6 bg-white" aria-label="Buying checklist">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs uppercase tracking-[0.35em] text-rose-500 mb-3">LoveVerse Checklist</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">LDR Gift Buying Checklist</h2>
          <p className="mt-3 text-gray-600">Before you buy, run through these 6 checks.</p>
          <div className="mt-6 p-5 sm:p-6 rounded-[20px] bg-[#faf7f2] border border-gray-100">
            <ul className="space-y-3">
              {CHECKLIST.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700">
                  <span className="shrink-0 w-4 h-4 rounded-full border-2 border-rose-400 flex items-center justify-center mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ═══ 25 IDEAS (compact) ═══ */}
      <section className="py-14 px-4 sm:px-6 bg-[#faf7f2]" aria-label="25 gift ideas">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs uppercase tracking-[0.35em] text-rose-500 mb-3">The Complete List</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">25 Best Long Distance Gift Ideas</h2>
          <p className="mt-3 text-gray-600">Every idea ranked by <span className="text-rose-600 font-medium">LoveVerse Distance Score™</span>.</p>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {[
              'Touch Lamp (Score: 98)', 'Custom Photo Album (95)', 'Love Letter Collection (97)',
              'Surprise Care Package (93)', 'Matching Bracelets (94)', 'Star Map (90)',
              'Digital Picture Frame (88)', 'Matching Necklaces (92)', 'Couple Journal (86)',
              'Voice Message Keepsake (87)', 'Countdown Calendar (82)', 'Personalized Wallet Card (79)',
              'Movie Night Gift Box (81)', 'Adventure Fund Jar (80)', 'Personalized Blanket (83)',
              'Matching Hoodies (84)', 'Future Travel Map (85)', 'Surprise Snack Box (78)',
              'Coordinates Jewelry (91)', 'Custom Couple Portrait (89)', 'Experience Voucher (88)',
              'Subscription Date Box (87)', 'Reunion Plan Kit (86)', 'Scented Candle Set (76)',
              'Personalized Playlist (85)',
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2.5 rounded-[12px] bg-white border border-gray-100 p-2.5 shadow-sm hover:shadow-md hover:border-rose-200 transition-all duration-200">
                <span className="shrink-0 w-6 h-6 rounded-full bg-rose-100 flex items-center justify-center text-rose-700 font-bold text-[10px]">{i + 1}</span>
                <span className="text-xs font-medium text-gray-800">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section id="faqs" className="py-14 px-4 sm:px-6 bg-white" aria-label="Frequently asked questions">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs uppercase tracking-[0.35em] text-rose-500 mb-3">LoveVerse FAQ</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">Long Distance Gift FAQs</h2>
          <div className="mt-8 divide-y divide-gray-100">
            {FAQS.map((faq, i) => (
              <details key={i} className="group py-4">
                <summary className="cursor-pointer text-sm font-semibold text-gray-900 list-none flex items-center justify-between" aria-expanded="false">
                  {faq.q}
                  <span className="ml-4 text-lg text-rose-400 transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed pr-8">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ GIFT FINDER ═══ */}
      <GiftFinderBanner heading="Still Not Sure What to Get?" description="Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect long-distance gift based on distance, personality, budget, and occasion." />

      {/* ═══ RELATED GUIDES ═══ */}
      <section className="py-14 px-4 sm:px-6 bg-[#faf7f2]" aria-label="Related guides">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs uppercase tracking-[0.35em] text-rose-500 mb-3">LoveVerse Guides</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">Explore LoveVerse Gift Collections</h2>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
            {MORE_GUIDES.map(g => (
              <Link key={g.href} href={g.href} className="p-3 rounded-[12px] bg-white border border-gray-100 hover:shadow-md hover:border-rose-200 transition-all duration-200 text-center">
                <span className="text-xs font-medium text-gray-900">{g.title}</span>
                <span className="block mt-0.5 text-[10px] text-rose-500">Read →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="py-16 px-4 sm:px-6 bg-[#111111] text-white text-center" aria-label="Final call to action">
        <div className="max-w-xl mx-auto">
          <p className="text-xs uppercase tracking-[0.4em] text-rose-300 mb-4">LoveVerse LDR Collection</p>
          <h2 className="text-2xl sm:text-3xl font-bold">Distance is temporary. Love is forever.</h2>
          <p className="mt-3 text-sm text-gray-400">Let LoveVerse help you find gifts that make the miles feel smaller.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/gifts/personalized-romantic-gifts" className="rounded-full px-6 py-3 bg-white text-rose-700 text-sm font-semibold transition hover:bg-rose-50">Personalized Gifts</Link>
            <Link href="/gifts/experience-gifts-for-couples" className="rounded-full px-6 py-3 border border-white/20 text-white text-sm font-semibold transition hover:bg-white/10">Experience Gifts</Link>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}