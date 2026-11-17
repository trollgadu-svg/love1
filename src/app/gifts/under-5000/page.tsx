
import GiftDecisionNotes from "@/components/gifts/GiftDecisionNotes";
import { Metadata } from 'next'
import Link from 'next/link';
import { Heart, Gift, Sparkles, ArrowRight, Award, Calendar, Search } from 'lucide-react';
import { inrToUsd } from '@/utils/currency';
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';
import {
  topFeaturedGifts, remainingGifts, comparisonCards, occasionGifts,
  trendingGifts, girlfriendIdeas, boyfriendIdeas, internalLinks,
  faqData, heroStats, searchLinks,
} from '@/data/under-5000/giftData';
import { SmartImage } from '@/components/ui/SmartImage';

const ogTitle = '35 Gifts Under ₹5,000 for Women, Men & Couples (2026) | LoveVerse';
const metaDescription = 'Explore thoughtful gifts under ₹5,000 for women, men and couples in India, with ideas for useful accessories, personalized keepsakes and shared experiences.';

export const metadata: Metadata = {
  title: ogTitle,
  description: metaDescription,
  keywords: 'gifts under 5000, gifts for women under 5000, gifts for men under 5000, romantic gifts under 5000, gifts under 5000 for girlfriend, gifts under 5000 for boyfriend',
  alternates: {
    canonical: "https://www.myloveverse.com/gifts/under-5000",
  },
  openGraph: {
    title: ogTitle,
    description: metaDescription,
    url: "https://www.myloveverse.com/gifts/under-5000",
    type: "website",
    siteName: "LoveVerse",
    images: [
      {
        url: "/og/gifts.jpg",
        width: 1200,
        height: 630,
        alt: "35 Best Romantic Gifts Under ₹5,000 (2026) | LoveVerse",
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
    <span className="text-blue-700 font-bold text-lg">₹{inr.toLocaleString()}</span>
    <span className="text-gray-400 text-xs font-medium">(${inrToUsd(inr)})</span>
  </span>
);

export default function Under5000Page() {
  const allGifts = [...topFeaturedGifts, ...remainingGifts];
  const currentUrl = "https://www.myloveverse.com/gifts/under-5000";

  return (
    <main className="min-h-screen bg-white">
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
          about: { '@type': 'Thing', name: 'Premium Romantic Gifts Under ₹5,000' },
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
          name: ogTitle,
          description: metaDescription,
          isPartOf: { '@id': currentUrl },
          about: { '@type': 'Thing', name: 'Romantic Gifts Under ₹5,000' },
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqData.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) })
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${currentUrl}#breadcrumb`, itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.myloveverse.com' },
          { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://www.myloveverse.com/gifts' },
          { '@type': 'ListItem', position: 3, name: 'Under ₹5,000', item: currentUrl },
        ]})
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: ogTitle, description: metaDescription, author: { '@type': 'Organization', name: 'LoveVerse' }, datePublished: '2026-01-01', dateModified: '2026-06-01' })
      }} />

      {/* ===== 1. HERO ===== */}
      <section className="relative isolate overflow-hidden min-h-[90vh] flex items-center px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10">
          <SmartImage src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025828/pexels-faizialiphotography-9267840_bpmujj.jpg" alt="Premium luxury gifts" fill sizes="(max-width: 768px) 100vw, 100vw" className="object-cover" priority
            variant="hero"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-950/80 via-blue-900/60 to-indigo-900/60" />
        <div className="mx-auto max-w-6xl w-full relative z-10 pt-24 pb-20">
          <div className="max-w-6xl">
            <div className="flex items-center gap-3 mb-6"><div className="h-px w-8 bg-blue-400" /><span className="text-blue-300 text-xs sm:text-sm uppercase tracking-[0.4em] font-medium">LoveVerse Premium Edit</span><div className="h-px w-8 bg-blue-400" /></div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] mb-6 text-white">35 Gifts Under ₹5,000 for Women, Men &amp; Couples (2026)</h1>
            <p className="text-2xl sm:text-3xl md:text-4xl font-light text-blue-100 mb-4">Thoughtful gift ideas for girlfriend, boyfriend and couples</p>
            <div className="flex flex-wrap gap-3 mb-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-5 py-2.5 text-sm text-white/90"><Sparkles className="h-4 w-4 text-blue-300" /> 35+ Premium Gifts</span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-5 py-2.5 text-sm text-white/90"><Heart className="h-4 w-4 text-blue-300" /> Ideas by interest and occasion</span>
            </div>
            <p className="text-lg sm:text-xl text-white/80 max-w-6xl leading-relaxed font-light">Discover premium, personalized gifts that prove thoughtfulness outshines price tags.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="#editors-choice" className="inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 text-base font-semibold shadow-xl shadow-blue-500/30 transition hover:scale-105">
                Explore Top Picks <ArrowRight className="h-5 w-5" />
              </Link>
              <Link href="#gift-grid" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-8 py-4 text-base font-semibold transition">
                Browse All 35 Ideas
              </Link>
            </div>
          </div>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl">
            {heroStats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 text-center">
                <div className="text-2xl sm:text-3xl font-bold text-blue-200">{stat.value}</div>
                <p className="text-xs text-white/60 mt-1 uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 sm:py-16" aria-labelledby="under-5000-for-women">
        <div className="mx-auto max-w-6xl">
          <h2 id="under-5000-for-women" className="text-2xl font-bold text-gray-900 sm:text-4xl">Gifts for women under ₹5,000</h2>
          <p className="mt-3 max-w-3xl leading-7 text-gray-700">Start with the person&apos;s style and interests. Under this budget, a useful or personal gift is a better fit than a luxury label that does not match the actual item.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { name: 'Personalized photo book', detail: 'Choose a small set of photos and add your own captions. Check print quality and production time.' },
              { name: 'Everyday leather or fabric accessory', detail: 'A wallet, tote or pouch can work if you know her preferred color, size and materials.' },
              { name: 'A class or local experience', detail: 'Pick an activity she has mentioned, and confirm available dates before buying a voucher.' },
            ].map((gift) => (
              <div key={gift.name} className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900">{gift.name}</h3>
                <p className="mt-2 leading-7 text-gray-700">{gift.detail}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm text-gray-600">Prices are guide estimates. Compare the final checkout total and seller&apos;s return terms in India before ordering.</p>
        </div>
      </section>

      {/* ===== 2. EDITOR'S CHOICE ===== */}
      <section id="editors-choice" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16"><p className="text-xs uppercase tracking-[0.35em] text-blue-600 mb-3 font-medium">Featured Collection</p><h2 className="text-4xl sm:text-5xl font-bold text-gray-900">Editor&apos;s Choice</h2><p className="text-gray-500 mt-3 max-w-xl leading-relaxed">Compare the recipient&apos;s preferences, the item details and the full cost before choosing a gift.</p></div>
          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900/80 to-indigo-900/40 shadow-2xl">
              <div className="grid md:grid-cols-2 h-full">
                <div className="relative h-[280px] md:h-full min-h-[320px]">
                  <SmartImage src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&h=600&fit=crop" alt="Thoughtful accessory gift" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" loading="lazy"
                    variant="card"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent md:bg-gradient-to-r md:from-black/50 md:to-transparent" />
                </div>
                <div className="p-8 sm:p-10 flex flex-col justify-center text-white">
                  <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 text-xs mb-6 w-fit border border-white/10"><Award className="h-3.5 w-3.5 text-blue-300" /> Editor&apos;s Choice</div>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-3">Everyday Watch</h3>
                  <p className="text-white/70 leading-relaxed mb-4 text-sm">Choose a reliable style the recipient would wear, then check the warranty and return policy.</p>
                  <PriceTag inr={4500} />
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-6">
              {[
                { title: 'Silver or Artisan Jewelry', budget: 3500, desc: 'Choose a design and material that fit the recipient; check the metal description before ordering.', img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=600&fit=crop' },
                { title: 'Local Experience for Two', budget: 4000, desc: 'Look for a class or activity nearby, and check the total cost and available dates.', img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&h=600&fit=crop' },
              ].map((item) => (
                <div key={item.title} className="flex-1 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-50 to-white border border-blue-100 shadow-sm hover:shadow-lg">
                  <div className="grid grid-cols-2 h-full">
                    <div className="p-6 flex flex-col justify-center"><p className="text-xs uppercase tracking-wider text-blue-600 font-medium mb-2">Curated Pick</p><h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3><p className="text-gray-600 text-xs leading-relaxed mb-2">{item.desc}</p><PriceTag inr={item.budget} /></div>
                    <div className="relative h-full min-h-[180px]">
                      <SmartImage src={item.img} alt={item.title} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" loading="lazy"
                        variant="card"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== 3. TOP 10 ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16"><p className="text-xs uppercase tracking-[0.35em] text-blue-600 mb-3 font-medium">Gift Shortlist</p><h2 className="text-4xl sm:text-5xl font-bold text-gray-900">Top 10 Gift Ideas Under ₹5,000</h2><p className="text-gray-500 mt-3 max-w-6xl leading-relaxed">Use these ideas as a shortlist and compare actual prices before ordering.</p></div>
          <div className="grid gap-6 lg:grid-cols-2">
            {topFeaturedGifts.map((gift, idx) => (
              <div key={gift.title} className="relative group rounded-3xl border border-blue-200/60 bg-white p-6 sm:p-8 hover:shadow-xl hover:border-blue-400 transition-all duration-500 overflow-hidden">
                <div className="absolute -top-4 -right-4 text-[120px] sm:text-[140px] font-black text-blue-100/60 select-none leading-none pointer-events-none">{String(idx + 1).padStart(2, '0')}</div>
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">{gift.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6 max-w-xl">{gift.description}</p>
                  <div className="flex flex-wrap gap-4 sm:gap-6">
                    <div className="bg-blue-50 rounded-xl px-4 py-2.5"><PriceTag inr={gift.budget} /><p className="text-gray-500 text-[10px] uppercase tracking-wider">Budget</p></div>
                    <div className="bg-blue-50 rounded-xl px-4 py-2.5"><p className="text-blue-700 font-bold text-lg">{gift.personalization}</p><p className="text-gray-500 text-[10px] uppercase tracking-wider">Personalization</p></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 4. STORYTELLING (with inline internal links) ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.35em] text-blue-600 mb-3 font-medium text-center">LoveVerse Premium Story</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-8 text-center">How to make the most of a ₹5,000 gift budget</h2>
          <div className="prose prose-lg prose-blue max-w-none">
            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p className="text-xl text-gray-800 font-light leading-relaxed">Choose the recipient first, then decide how much of the budget to use for the main gift, personalization and delivery. A thoughtful option can be a photo book, a useful accessory or a local activity they actually want. For lower budgets, see our <Link href="/gifts/under-2000" className="text-blue-600 underline hover:text-blue-800">gifts under ₹2,000</Link> guide.</p>
              <p>For a girlfriend, compare her preferred styles and materials before choosing jewelry, a bag or a personalized item. Our <Link href="/gifts/gifts-for-girlfriend" className="text-blue-600 underline hover:text-blue-800">gifts for girlfriend</Link> guide has more ideas by interest and occasion. For a boyfriend, start with a hobby or everyday need and browse our <Link href="/gifts/gifts-for-boyfriend" className="text-blue-600 underline hover:text-blue-800">gifts for boyfriend</Link> guide.</p>
              <p>Before ordering, check whether the item is available at the shown price. A watch, jewelry item or weekend trip can vary widely by seller, material and location. Do not assume a branded or precious-metal item fits this budget without checking the actual listing.</p>
              <p>For a milestone, a shared experience or custom print can be more meaningful than an expensive-looking object. Confirm booking restrictions for activities and approve the proof for personalized gifts. See our <Link href="/gifts/anniversary-gifts" className="text-blue-600 underline hover:text-blue-800">anniversary gift ideas</Link> for ways to match the gift to the occasion.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 5. COMPARISON ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-blue-50/40">
        <div className="mx-auto max-w-6xl"><h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Gift Comparison</h2><p className="text-gray-600 mb-16 max-w-6xl leading-relaxed">Compare each idea against the recipient&apos;s interests and the final checkout cost.</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {comparisonCards.map((card) => (
              <div key={card.type} className="rounded-3xl border border-blue-200 bg-white p-6 sm:p-8 hover:shadow-lg hover:border-blue-400 transition-all">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{card.type}</h3>
                <div className="mb-4"><PriceTag inr={card.budget} /></div>
                <div className="space-y-4">
                  <div className="border-t border-blue-100 pt-4 mt-4"><p className="text-xs text-gray-500 uppercase tracking-wider font-medium">Best For</p><p className="text-gray-900 font-semibold mt-1">{card.bestFor}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 6. GIRLFRIEND ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Gifts for Girlfriend Under ₹5,000</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">Choose a gift that fits her style and interests, then check the final price.</p>
              <div className="space-y-4">{girlfriendIdeas.slice(0, 4).map((idea) => (
                <div key={idea.title} className="flex gap-4 items-start bg-white rounded-xl p-4 border border-blue-100 shadow-sm"><Heart className="h-5 w-5 text-blue-600 flex-shrink-0 mt-1" /><div><h4 className="font-semibold text-gray-900">{idea.title}</h4><p className="text-gray-500 text-sm mt-0.5">{idea.description}</p></div></div>
              ))}</div>
            </div>
            <div className="relative">
              <div className="relative h-[280px] sm:h-[400px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                <SmartImage src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=700&fit=crop" alt="Premium gifts for her" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" loading="lazy"
                  variant="card"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-5 sm:p-6 text-white">
                  <div className="inline-flex items-center gap-2 bg-blue-600/40 rounded-full px-3 py-1 text-xs mb-3 w-fit border border-blue-400/30"><Sparkles className="h-3 w-3" /> Editor&apos;s Choice</div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-1">A gift that fits her style</h3>
                  <p className="text-white/70 text-sm">Compare materials, sizing and returns</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 7. BOYFRIEND ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-blue-50/30">
        <div className="mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="relative h-[280px] sm:h-[400px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                <SmartImage src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781000955/jens-kreuter-PKnn-nXCNhs-unsplash_ckxrkq.jpg" alt="Premium gifts for him" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" loading="lazy"
                  variant="card"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-5 sm:p-6 text-white">
                  <div className="inline-flex items-center gap-2 bg-blue-600/40 rounded-full px-3 py-1 text-xs mb-3 w-fit"><Award className="h-3 w-3" /> Gift idea</div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-1">A useful everyday accessory</h3>
                  <p className="text-white/70 text-sm">Choose around his interests</p>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Gifts for Boyfriend Under ₹5,000</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">Choose something he would use or an experience he would enjoy.</p>
              <div className="space-y-4">{boyfriendIdeas.slice(0, 4).map((idea) => (
                <div key={idea.title} className="flex gap-4 items-start bg-white rounded-xl p-4 border border-blue-100 shadow-sm"><Gift className="h-5 w-5 text-blue-600 flex-shrink-0 mt-1" /><div><h4 className="font-semibold text-gray-900">{idea.title}</h4><p className="text-gray-500 text-sm mt-0.5">{idea.description}</p></div></div>
              ))}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 8. GIFT GRID ===== */}
      <section id="gift-grid" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">25 More Gift Ideas Under ₹5,000</h2>
          <p className="text-gray-600 mb-16 max-w-6xl leading-relaxed">Compare these ideas by interest, usefulness and the actual seller price.</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {remainingGifts.map((gift) => (
              <div key={gift.title} className="group relative rounded-2xl border border-blue-200 bg-white p-5 hover:border-blue-400 hover:shadow-lg transition-all cursor-default">
                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-blue-700 transition-colors">{gift.title}</h3>
                <div className="mb-3"><PriceTag inr={gift.budget} /></div>
                <div className="border-t border-blue-100 pt-3 mt-3"><p className="text-xs text-gray-500"><span className="font-medium text-gray-700">Best For:</span> {gift.bestFor}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 9. TRENDS ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-blue-50/30">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-4xl font-bold text-gray-900 sm:text-5xl">More gift styles to consider</h2>
          <p className="text-gray-500 mb-16 max-w-6xl leading-relaxed">Explore these ideas by the recipient&apos;s interests and how they would use the gift.</p>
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
        <div className="mx-auto max-w-6xl"><h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Premium Gifts By Occasion</h2><p className="text-gray-500 mb-16 max-w-6xl leading-relaxed">Find the perfect premium gift for every milestone moment.</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {occasionGifts.map((occasion) => (
              <Link key={occasion.title} href={occasion.href} className="group relative rounded-3xl overflow-hidden h-[300px] block">
                <SmartImage src={occasion.image} alt={occasion.title} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" loading="lazy"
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
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-3 mb-8"><Search className="h-5 w-5 text-blue-600" /><h2 className="text-2xl sm:text-3xl font-bold text-gray-900">People Also Search For</h2></div>
          <div className="flex flex-wrap gap-3">
            {searchLinks.map((item) => (
              <Link key={item.text} href={item.href} className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-5 py-3 text-sm font-medium text-gray-700 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 transition-all shadow-sm">
                <Search className="h-3.5 w-3.5 text-blue-400" /> {item.text}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 12. FAQ ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-blue-50/30">
        <div className="mx-auto max-w-6xl"><p className="text-xs uppercase tracking-[0.35em] text-blue-600 mb-3 font-medium">Help & Guidance</p><h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2><p className="text-gray-500 mb-16 max-w-6xl leading-relaxed">Practical answers for choosing gifts within a ₹5,000 budget.</p>
          <div className="space-y-5">
            {faqData.map((faq) => (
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
        <div className="mx-auto max-w-6xl"><h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Related Gift Guides</h2><p className="text-gray-500 mb-16 max-w-6xl leading-relaxed">Continue exploring our curated collection.</p>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {internalLinks.map((link) => (
              <Link key={link.title} href={link.href} className="group relative rounded-3xl overflow-hidden h-[320px] block shadow-sm hover:shadow-xl duration-500">
                <SmartImage src={link.image} alt={link.title} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" loading="lazy"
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
        <div className="mx-auto max-w-6xl text-center relative z-10">
          <p className="text-xs uppercase tracking-[0.4em] text-blue-300 mb-6 font-medium">LoveVerse Premium</p>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-tight mb-8">Choose a gift that fits them and your budget.</h2>
          <p className="text-lg sm:text-xl lg:text-2xl max-w-6xl mx-auto text-blue-100 font-light">These are not just gifts—they are monuments to your love.</p>
          <Link href="/gifts" className="mt-10 inline-flex items-center justify-center rounded-full border-2 border-blue-200 bg-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-xl shadow-blue-500/30 transition hover:bg-blue-500 hover:border-blue-300 hover:scale-105">
            Explore All Gift Guides <ArrowRight className="ml-3 h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* ═══ GIFT FINDER ═══ */}
      <GiftFinderBanner heading="Still Not Sure?" description="Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect gift under ₹5,000 based on personality, occasion, and relationship stage." />
    <GiftDecisionNotes category="under-5000" /></main>
  );
}
