import { Metadata } from 'next';
import Link from 'next/link';
import { SmartImage } from '@/components/ui/SmartImage';
import { Clock, Shield, CheckCircle, Star, Heart, Calendar, User, ArrowRight } from 'lucide-react';
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';
export const metadata: Metadata = {
  title:"Unique Anniversary Gifts For Loved Ones",
  description: 'Celebrate your relationship milestone with the best anniversary gifts. From luxury experiences to personalized keepsakes — curated gifts for wife, husband, and every love story.',
  keywords: 'anniversary gifts, best anniversary gifts, romantic anniversary gifts, anniversary gift ideas for wife, anniversary gifts for husband, luxury anniversary gifts, personalized anniversary gifts',
  openGraph: {
    title: 'Anniversary Gifts That Tell Your Story | LoveVerse',
    description: 'For the milestones that matter — curated gifts that honour your journey together. Discover luxury, personalized, and experience gifts for every anniversary.',
    url: 'https://www.myloveverse.com/gifts/anniversary-gifts',
    siteName: 'LoveVerse',
    images: [
      {
        url: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781977769/natalie-kinnear--PjKfs_mbII-unsplash_ubwnpc.jpg',
        width: 1200,
        height: 630,
        alt: 'Best Anniversary Gifts 2026 - LoveVerse',
      },
    ],
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Best Anniversary Gifts | Romantic Ideas | LoveVerse",
    description: 'Curated luxury, personalized, and experience gifts for every anniversary milestone.',
    images: ['https://res.cloudinary.com/dsxxjksi2/image/upload/v1781977768/vitaly-gariev-RF92O0I3yUg-unsplash_lgkxpw.jpg'],
  },
  alternates: {
    canonical: 'https://www.myloveverse.com/gifts/anniversary-gifts',
  },
};

// ── Build-time constants ──────────────────────────────────────────
const BUILD_DATE = "July 20, 2026";
const PUBLISHED_DATE = "2026-01-15";
const MODIFIED_DATE = "2026-07-20";
const BASE_URL = 'https://www.myloveverse.com';

// ── Combined structured data (single @graph block) ────────────────
function getStructuredData() {
  const pageUrl = `${BASE_URL}/gifts/anniversary-gifts`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      // 1. WebPage
      {
        '@type': 'WebPage',
        '@id': pageUrl,
        url: pageUrl,
        name: 'Best Anniversary Gifts (2026) | Romantic & Meaningful Ideas | LoveVerse',
        description:
          'Celebrate your relationship milestone with the best anniversary gifts. From luxury experiences to personalized keepsakes — curated gifts for wife, husband, and every love story.',
        inLanguage: 'en-US',
        isPartOf: {
          '@type': 'WebSite',
          name: 'LoveVerse',
          url: BASE_URL,
        },
        about: {
          '@type': 'Thing',
          name: 'Anniversary Gifts',
        },
        keywords:
          'anniversary gifts, best anniversary gifts, romantic anniversary gifts, anniversary gift ideas for wife, anniversary gifts for husband, luxury anniversary gifts, personalized anniversary gifts',
        datePublished: PUBLISHED_DATE,
        dateModified: MODIFIED_DATE,
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
            { '@type': 'ListItem', position: 2, name: 'Gifts', item: `${BASE_URL}/gifts` },
            { '@type': 'ListItem', position: 3, name: 'Anniversary Gifts', item: pageUrl },
          ],
        },
      },
      // 2. BreadcrumbList
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: 'Gifts', item: `${BASE_URL}/gifts` },
          { '@type': 'ListItem', position: 3, name: 'Anniversary Gifts', item: pageUrl },
        ],
      },
      // 3. Article
      {
        '@type': 'Article',
        '@id': `${pageUrl}#article`,
        headline: 'Best Anniversary Gifts (2026): Romantic & Meaningful Ideas',
        description:
          'Celebrate your relationship milestone with the best anniversary gifts. From luxury experiences to personalized keepsakes and meaningful surprises. Expert guide including budget comparison, recipient advice, and anniversary year suggestions.',
        image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=1200&q=80',
        author: {
          '@type': 'Organization',
          name: 'LoveVerse Editorial Team',
          url: `${BASE_URL}/authors/loveverse-editorial-team`,
        },
        publisher: {
          '@type': 'Organization',
          name: 'LoveVerse',
          logo: { '@type': 'ImageObject', url: 'https://www.myloveverse.com/logo.png' },
        },
        datePublished: PUBLISHED_DATE,
        dateModified: MODIFIED_DATE,
      },
      // 4. FAQPage
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How much should I spend on an anniversary gift?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Spend what feels comfortable. Emotional value matters far more than the price tag. Thoughtful gifts and meaningful presentation create the most memorable anniversary moments.',
            },
          },
          {
            '@type': 'Question',
            name: 'What if my partner returns the gift?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Frame exchanges as a shared activity and choose retailers with easy return options. Keep receipts and offer to help select an alternative if the size or style was not quite right.',
            },
          },
          {
            '@type': 'Question',
            name: 'How do I choose between an experience and a physical gift?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Combine both when possible: a keepsake becomes a lasting reminder of a shared experience. If you must choose one, match the gift to your partners love language and your anniversary milestone.',
            },
          },
        ],
      },
      // 5. Organization
      {
        '@type': 'Organization',
        '@id': `${BASE_URL}/#organization`,
        name: 'LoveVerse',
        url: BASE_URL,
        logo: 'https://www.myloveverse.com/logo.png',
        description: 'Where Love Stories Begin — Romantic gifts, date ideas, love tools, and relationship inspiration.',
        sameAs: [
          'https://instagram.com/myloveverseofficial',
          'https://pinterest.com/myloveverseofficial',
          'https://facebook.com/myloveverse',
        ],
      },
      // 6. ItemList — Editor's Choice / Most Loved Gifts
      {
        '@type': 'ItemList',
        '@id': `${pageUrl}#itemlist`,
        name: "Most Loved Anniversary Gifts — Editor's Choice",
        description: 'Curated selection of the best anniversary gifts including Star Map, Memory Book, and Paris Escape.',
        url: pageUrl,
        numberOfItems: 3,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Star Map — Personalized Night-Sky Art' },
          { '@type': 'ListItem', position: 2, name: 'Memory Book — Curated Keepsake Album' },
          { '@type': 'ListItem', position: 3, name: 'Paris Escape — Luxury Travel Experience' },
        ],
      },
      // 7. WebSite
      {
        '@type': 'WebSite',
        '@id': `${BASE_URL}/#website`,
        name: 'LoveVerse',
        url: BASE_URL,
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${BASE_URL}/search?q={search_term_string}`,
          },
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };
}

export default function AnniversaryGiftsPage() {
  return (
    <main className="min-h-screen bg-white pb-20 md:pb-0">
      {/* ─────────────────────────────────────── */}
      {/* HERO — Full-width image, dark overlay    */}
      {/* ─────────────────────────────────────── */}
      <section className="relative h-[65vh] min-h-[500px]">
        <SmartImage
          src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781116427/pablo-heimplatz-ZODcBkEohk8-unsplash_lyfljx.jpg"
          alt="Anniversary celebration"
          fill
          className="object-cover"
          priority
          sizes="100vw"
          variant="hero"
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <p className="uppercase tracking-[0.4em] text-xs text-white/60 font-semibold mb-6">
            LoveVerse Curated 2026
          </p>
          <h1 className="max-w-6xl text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.92] text-white mb-6">
            Anniversary
            <br />
            <span className="italic font-serif font-light">Gifts That Tell</span>
            <br />
            Your Story
          </h1>
          <p className="max-w-xl text-lg md:text-xl text-white/70 leading-relaxed mb-10">
            For the milestones that matter — curated gifts that honour your journey together.
          </p>
          <div className="flex flex-col sm:flex-row gap-5">
            <Link
              href="#FeaturedCollection"
              aria-label="Discover anniversary gifts"
              className="inline-flex items-center justify-center rounded-full bg-white px-10 py-4 text-sm font-semibold text-gray-900 hover:bg-rose-50 transition shadow-2xl"
            >
              Discover Gifts
            </Link>
            <Link
              href="#ExploreByYear"
              aria-label="Browse anniversary gifts by milestone year"
              className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-10 py-4 text-sm font-semibold text-white hover:bg-white/20 transition"
            >
              By Milestone
            </Link>
            <Link
              href="#ComparisonGuides"
              aria-label="Compare anniversary gift ideas by budget, recipient, and year"
              className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-10 py-4 text-sm font-semibold text-white hover:bg-white/20 transition"
            >
              Compare Gifts
            </Link>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────── */}
      {/* EEAT BAR — Editorial credibility          */}
      {/* ─────────────────────────────────────── */}
      <section className="bg-stone-900 border-b border-stone-800">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-stone-400">
            <span className="flex items-center gap-1.5">
              <Shield size={13} className="text-rose-400" aria-hidden="true" />
              <span>Fact Checked</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={13} className="text-rose-400" aria-hidden="true" />
              <span>12 min read</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar size={13} className="text-rose-400" aria-hidden="true" />
              <span>Updated: {BUILD_DATE}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <User size={13} className="text-rose-400" aria-hidden="true" />
              <Link href="/authors/loveverse-editorial-team" className="text-rose-300 hover:text-rose-200 transition-colors">
                LoveVerse Editorial Team
              </Link>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle size={13} className="text-emerald-400" aria-hidden="true" />
              <span>editorially reviewed</span>
            </span>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────── */}
      {/* PREMIUM GALLERY — Magazine grid (reduced)*/}
      {/* ─────────────────────────────────────── */}
      <section className="py-20 md:py-28 px-5 md:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-12 gap-4 auto-rows-[280px] md:auto-rows-[400px]">
            <div className="relative col-span-12 md:col-span-7 row-span-1 rounded-[28px] overflow-hidden">
              <SmartImage
                src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781116427/pexels-jill-burrow-6636027_codmuj.jpg"
                alt="Romantic anniversary flowers"
                fill
                className="object-cover hover:scale-[1.02] transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 58vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            <div className="relative col-span-12 md:col-span-5 row-span-1 rounded-[28px] overflow-hidden">
              <SmartImage
                src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781977770/veronika-martinelli-gqzHugD7epc-unsplash_c2vhgo.jpg"
                alt="Romantic anniversary dinner"
                fill
                className="object-cover hover:scale-[1.02] transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 42vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────── */}
      {/* COMPARISON GUIDES — Editorial tables      */}
      {/* ─────────────────────────────────────── */}
      <section id="ComparisonGuides" className="py-20 md:py-28 px-5 md:px-8 bg-stone-50">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-6xl mb-16">
            <p className="uppercase tracking-[0.4em] text-xs md:text-sm text-rose-600 font-semibold mb-5">
              Quick Picks
            </p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 leading-[1.05]">
              Compare & Choose the Perfect Gift
            </h2>
            <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-3xl">
              Not sure where to start? Use our comparison tables to find the ideal anniversary gift based on budget, recipient, milestone year, or personality style.
            </p>
          </div>

          {/* Compare by Budget */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Compare by Budget</h3>
            <div className="overflow-x-auto rounded-[20px] border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-sm font-bold text-gray-900 uppercase tracking-wider">Budget</th>
                    <th className="px-6 py-4 text-sm font-bold text-gray-900 uppercase tracking-wider">Best Gift Ideas</th>
                    <th className="px-6 py-4 text-sm font-bold text-gray-900 uppercase tracking-wider">Best For</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr className="hover:bg-rose-50/50 transition-colors">
                    <td className="px-6 py-5 font-semibold text-gray-900">Under $50</td>
                    <td className="px-6 py-5 text-gray-700">Personalized card, custom photo frame, engraved keychain</td>
                    <td className="px-6 py-5 text-gray-700">Thoughtful gestures, early anniversaries</td>
                  </tr>
                  <tr className="hover:bg-rose-50/50 transition-colors">
                    <td className="px-6 py-5 font-semibold text-gray-900">$50 – $150</td>
                    <td className="px-6 py-5 text-gray-700">Custom star map, love story book, memory scrapbook</td>
                    <td className="px-6 py-5 text-gray-700">Personalized keepsakes, milestone gifts</td>
                  </tr>
                  <tr className="hover:bg-rose-50/50 transition-colors">
                    <td className="px-6 py-5 font-semibold text-gray-900">$150 – $500</td>
                    <td className="px-6 py-5 text-gray-700">Designer perfume, premium jewelry, weekend getaway</td>
                    <td className="px-6 py-5 text-gray-700">Luxury romantic gifts, significant years</td>
                  </tr>
                  <tr className="hover:bg-rose-50/50 transition-colors">
                    <td className="px-6 py-5 font-semibold text-gray-900">$500+</td>
                    <td className="px-6 py-5 text-gray-700">Heirloom jewelry, international travel, luxury experiences</td>
                    <td className="px-6 py-5 text-gray-700">Major milestones (10th, 25th, 50th)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Compare by Recipient */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Compare by Recipient</h3>
            <div className="overflow-x-auto rounded-[20px] border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-sm font-bold text-gray-900 uppercase tracking-wider">Recipient</th>
                    <th className="px-6 py-4 text-sm font-bold text-gray-900 uppercase tracking-wider">Recommended Gifts</th>
                    <th className="px-6 py-4 text-sm font-bold text-gray-900 uppercase tracking-wider">Why It Works</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr className="hover:bg-rose-50/50 transition-colors">
                    <td className="px-6 py-5 font-semibold text-gray-900">Wife</td>
                    <td className="px-6 py-5 text-gray-700">Jewelry, personalized keepsakes, spa retreat, love letter book</td>
                    <td className="px-6 py-5 text-gray-700">Sentimental, elegant, shows thoughtfulness</td>
                  </tr>
                  <tr className="hover:bg-rose-50/50 transition-colors">
                    <td className="px-6 py-5 font-semibold text-gray-900">Husband</td>
                    <td className="px-6 py-5 text-gray-700">Premium accessories, tech gadgets, adventure experience, watch</td>
                    <td className="px-6 py-5 text-gray-700">Practical yet meaningful, creates memories</td>
                  </tr>
                  <tr className="hover:bg-rose-50/50 transition-colors">
                    <td className="px-6 py-5 font-semibold text-gray-900">Parents</td>
                    <td className="px-6 py-5 text-gray-700">Family portrait, custom photo album, dinner experience, home decor</td>
                    <td className="px-6 py-5 text-gray-700">Celebrates family bond, thoughtful and warm</td>
                  </tr>
                  <tr className="hover:bg-rose-50/50 transition-colors">
                    <td className="px-6 py-5 font-semibold text-gray-900">Couples</td>
                    <td className="px-6 py-5 text-gray-700">Date night subscription, couples spa day, travel voucher</td>
                    <td className="px-6 py-5 text-gray-700">Strengthens their bond, shared experience</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Compare by Anniversary Year */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Compare by Anniversary Year</h3>
            <div className="overflow-x-auto rounded-[20px] border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-sm font-bold text-gray-900 uppercase tracking-wider">Year</th>
                    <th className="px-6 py-4 text-sm font-bold text-gray-900 uppercase tracking-wider">Traditional Theme</th>
                    <th className="px-6 py-4 text-sm font-bold text-gray-900 uppercase tracking-wider">Modern Gift Idea</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr className="hover:bg-rose-50/50 transition-colors">
                    <td className="px-6 py-5 font-semibold text-gray-900">1st</td>
                    <td className="px-6 py-5 text-gray-700">Paper</td>
                    <td className="px-6 py-5 text-gray-700">Love letter book, custom illustration, framed vow print</td>
                  </tr>
                  <tr className="hover:bg-rose-50/50 transition-colors">
                    <td className="px-6 py-5 font-semibold text-gray-900">5th</td>
                    <td className="px-6 py-5 text-gray-700">Wood</td>
                    <td className="px-6 py-5 text-gray-700">Personalized cutting board, engraved wooden keepsake box</td>
                  </tr>
                  <tr className="hover:bg-rose-50/50 transition-colors">
                    <td className="px-6 py-5 font-semibold text-gray-900">10th</td>
                    <td className="px-6 py-5 text-gray-700">Tin / Aluminum</td>
                    <td className="px-6 py-5 text-gray-700">Engraved jewelry, luxury watch, silver photo frame</td>
                  </tr>
                  <tr className="hover:bg-rose-50/50 transition-colors">
                    <td className="px-6 py-5 font-semibold text-gray-900">25th</td>
                    <td className="px-6 py-5 text-gray-700">Silver</td>
                    <td className="px-6 py-5 text-gray-700">Silver jewelry, commemorative keepsake, anniversary escape</td>
                  </tr>
                  <tr className="hover:bg-rose-50/50 transition-colors">
                    <td className="px-6 py-5 font-semibold text-gray-900">50th</td>
                    <td className="px-6 py-5 text-gray-700">Gold</td>
                    <td className="px-6 py-5 text-gray-700">Gold jewelry, family reunion trip, engraved heirloom</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Compare by Personality */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Compare by Personality</h3>
            <div className="overflow-x-auto rounded-[20px] border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-sm font-bold text-gray-900 uppercase tracking-wider">Personality</th>
                    <th className="px-6 py-4 text-sm font-bold text-gray-900 uppercase tracking-wider">Perfect Gift Style</th>
                    <th className="px-6 py-4 text-sm font-bold text-gray-900 uppercase tracking-wider">Top Picks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr className="hover:bg-rose-50/50 transition-colors">
                    <td className="px-6 py-5 font-semibold text-gray-900">Minimalist</td>
                    <td className="px-6 py-5 text-gray-700">Simple, meaningful, high-quality</td>
                    <td className="px-6 py-5 text-gray-700">Engraved ring, leather journal, minimalist art print</td>
                  </tr>
                  <tr className="hover:bg-rose-50/50 transition-colors">
                    <td className="px-6 py-5 font-semibold text-gray-900">Luxury</td>
                    <td className="px-6 py-5 text-gray-700">Premium, exclusive, timeless</td>
                    <td className="px-6 py-5 text-gray-700">Designer jewelry, fine watch, luxury travel escape</td>
                  </tr>
                  <tr className="hover:bg-rose-50/50 transition-colors">
                    <td className="px-6 py-5 font-semibold text-gray-900">Traveler</td>
                    <td className="px-6 py-5 text-gray-700">Experience-driven, adventurous</td>
                    <td className="px-6 py-5 text-gray-700">Weekend getaway, globe-trotter kit, travel journal</td>
                  </tr>
                  <tr className="hover:bg-rose-50/50 transition-colors">
                    <td className="px-6 py-5 font-semibold text-gray-900">Romantic</td>
                    <td className="px-6 py-5 text-gray-700">Sentimental, personal, emotional</td>
                    <td className="px-6 py-5 text-gray-700">Star map, love story book, memory box, custom song</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────── */}
      {/* FEATURED COLLECTION — Story section      */}
      {/* ─────────────────────────────────────── */}
      <section id="FeaturedCollection" className="py-20 md:py-28 px-5 md:px-8 bg-stone-50">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-6xl mb-16">
            <p className="uppercase tracking-[0.4em] text-xs md:text-sm text-rose-600 font-semibold mb-5">
              Featured Collection
            </p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 leading-[1.05]">
              Gifts That Become Stories
            </h2>
            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              Three journeys. Three moments. One philosophy — the best anniversary gifts aren't wrapped in paper, they're wrapped in memory.
            </p>
          </div>

          <div className="space-y-20">
            {/* Story 1 - The Rooftop Dance */}
            <article className="grid gap-8 md:gap-12 lg:grid-cols-12 lg:items-center">
              <div className="relative h-[450px] md:h-[550px] lg:col-span-7 rounded-[28px] overflow-hidden">
                <SmartImage
                  src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780932088/vows-on-the-move-p0vZplFhKYI-unsplash_sq5daj.jpg"
                  alt="The Night We Danced Under City Lights"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-0 p-8 text-white">
                  <p className="uppercase tracking-[0.3em] text-xs text-white/60">Romantic Mornings</p>
                  <h3 className="text-2xl md:text-3xl font-bold mt-2">The Night We Danced Under City Lights</h3>
                </div>
              </div>
              <div className="lg:col-span-5 lg:pl-8">
                <p className="text-gray-700 text-lg leading-relaxed">
                  Some nights quietly become unforgettable forever. A rooftop dance under the city skyline turned into the moment everything changed between two souls.
                </p>
                <p className="mt-6 text-gray-700 text-lg leading-relaxed">
                  The story of a couple who found the courage to dance in the middle of a crowded city, creating a memory that would light up every anniversary to come.
                </p>
                <Link href="/love-stories/the-night-we-danced-under-city-lights" className="mt-8 inline-flex items-center gap-2 text-rose-700 font-semibold hover:text-rose-900 transition group">
                  Read the story
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </article>

            {/* Story 2 - Candlelit Keepsake */}
            <article className="grid gap-8 md:gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5 lg:pr-8 order-2 lg:order-1">
                <p className="text-gray-700 text-lg leading-relaxed">
                  A story-driven layout brings readers into the moment when a finely wrapped gift is placed on a table beside flickering candles. The image and text combine to make the idea feel cinematic and aspirational.
                </p>
                <p className="mt-6 text-gray-700 text-lg leading-relaxed">
                  Use immersive copy to show not just the product, but the moment it creates. Every great anniversary gift begins with the story of how two people found each other.
                </p>
                <Link href="/love-stories/the-photograph-that-waited-twenty-years" className="mt-8 inline-flex items-center gap-2 text-rose-700 font-semibold hover:text-rose-900 transition group">
                  Read the story
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
              <div className="relative h-[450px] md:h-[550px] lg:col-span-7 rounded-[28px] overflow-hidden order-1 lg:order-2">
                <SmartImage
                  src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780932093/lon-christensen-GVGBs3oN6pg-unsplash_tajr7i.jpg"
                  alt="Candlelit Keepsake Moment"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-0 p-8 text-white">
                  <p className="uppercase tracking-[0.3em] text-xs text-white/60">Intimate Evenings</p>
                  <h3 className="text-2xl md:text-3xl font-bold mt-2">The Photograph That Waited Twenty Years</h3>
                </div>
              </div>
            </article>

            {/* Story 3 - Destination */}
            <article className="grid gap-8 md:gap-12 lg:grid-cols-12 lg:items-center">
              <div className="relative h-[450px] md:h-[550px] lg:col-span-7 rounded-[28px] overflow-hidden">
                <SmartImage
                  src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781807073/valentina-kondrasyuk-z_xjvBFgjRw-unsplash_o64k3t.jpg"
                  alt="Destination Story"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-0 p-8 text-white">
                  <p className="uppercase tracking-[0.3em] text-xs text-white/60">Milestone Travel</p>
                  <h3 className="text-2xl md:text-3xl font-bold mt-2">The Library Note That Found Me</h3>
                </div>
              </div>
              <div className="lg:col-span-5 lg:pl-8">
                <p className="text-gray-700 text-lg leading-relaxed">
                  Luxury gift pages should anchor textual advice with aspirational imagery. This story highlights how a destination anniversary gift becomes more than a purchase — it becomes a shared chapter in your relationship story.
                </p>
                <p className="mt-6 text-gray-700 text-lg leading-relaxed">
                  Two strangers in a library. One handwritten note. A love story that crossed continents and decades. Sometimes the best gift is the one you never expected to find.
                </p>
                <Link href="/love-stories/the-library-note-that-found-me" className="mt-8 inline-flex items-center gap-2 text-rose-700 font-semibold hover:text-rose-900 transition group">
                  Read the story
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────── */}
      {/* HOW TO CHOOSE — Expert editorial guide    */}
      {/* ─────────────────────────────────────── */}
      <section className="py-20 md:py-28 px-5 md:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16">
            {/* How to Choose */}
            <div>
              <p className="uppercase tracking-[0.4em] text-xs md:text-sm text-rose-600 font-semibold mb-5">
                Expert Guide
              </p>
              <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-gray-900 leading-[1.05] mb-6">
                How to Choose the Perfect Anniversary Gift
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center">
                    <span className="text-rose-700 font-bold text-sm">1</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Consider Their Love Language</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Words of affirmation? A heartfelt letter. Quality time? A planned experience. Physical touch? A spa retreat. Align the gift with how they feel most loved.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center">
                    <span className="text-rose-700 font-bold text-sm">2</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Match the Milestone</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Early anniversaries call for sentimental keepsakes. Silver and golden anniversaries deserve heirloom-quality gifts. The year matters as much as the person.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center">
                    <span className="text-rose-700 font-bold text-sm">3</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Set a Thoughtful Budget</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      The most memorable gifts aren't the most expensive — they're the ones that show you truly see your partner. Spend what feels meaningful, not what feels pressured.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center">
                    <span className="text-rose-700 font-bold text-sm">4</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Personalize It</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      A generic gift says "I bought something." A personalized gift says "I thought about you." Names, dates, inside jokes, and shared memories make any gift extraordinary.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center">
                    <span className="text-rose-700 font-bold text-sm">5</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Consider an Experience</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Research shows experiences bring more lasting happiness than material items. A shared adventure, romantic dinner, or weekend getaway creates memories that last far beyond the moment.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Common Mistakes */}
            <div>
              <p className="uppercase tracking-[0.4em] text-xs md:text-sm text-rose-600 font-semibold mb-5">
                Avoid These
              </p>
              <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-gray-900 leading-[1.05] mb-6">
                Common Anniversary Gift Mistakes
              </h2>
              <div className="space-y-4">
                <div className="rounded-[20px] border border-red-100 bg-red-50/50 p-6">
                  <h3 className="font-bold text-gray-900 mb-2">❌ Buying at the Last Minute</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Rushed gifts feel rushed. Plan at least two weeks ahead to find something that truly reflects your relationship.
                  </p>
                </div>
                <div className="rounded-[20px] border border-red-100 bg-red-50/50 p-6">
                  <h3 className="font-bold text-gray-900 mb-2">❌ Ignoring Their Interests</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    A gift that reflects your taste instead of theirs misses the point. Pay attention to their hobbies, wishes, and casual mentions throughout the year.
                  </p>
                </div>
                <div className="rounded-[20px] border border-red-100 bg-red-50/50 p-6">
                  <h3 className="font-bold text-gray-900 mb-2">❌ Overthinking the Budget</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Neither overspending nor underspending shows love better. What matters is the thought — a well-chosen gift at any price point beats an expensive mismatch.
                  </p>
                </div>
                <div className="rounded-[20px] border border-red-100 bg-red-50/50 p-6">
                  <h3 className="font-bold text-gray-900 mb-2">❌ Forgetting the Presentation</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    How you give the gift matters almost as much as the gift itself. Thoughtful wrapping, a handwritten note, and a special moment elevate any present.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial process note */}
          <div className="mt-16 rounded-[28px] border border-stone-200 bg-stone-50 p-8 md:p-10">
            <div className="flex items-start gap-4">
              <Shield size={28} className="text-rose-600 flex-shrink-0 mt-1" aria-hidden="true" />
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">Our Editorial Process</h3>
                <p className="text-gray-600 text-sm leading-relaxed max-w-3xl">
                  <strong>Our editorial process:</strong> Every anniversary gift guide on LoveVerse is researched, written and fact-checked by our editorial team. We consult relationship experts, gift stylists and real couples to ensure our advice is accurate, actionable and up to date. Our content is reviewed regularly and updated as trends, prices and best practices evolve. We do not accept payment for positive coverage — every recommendation is based on genuine research and expertise.
                </p>
                <div className="mt-4 flex items-center gap-2 text-[12px] text-gray-400">
                  <Shield size={12} aria-hidden="true" />
                  <span>Last reviewed by <Link href="/authors/loveverse-editorial-team" className="text-rose-600 hover:underline">LoveVerse Editorial Team</Link> — {BUILD_DATE}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────── */}
      {/* WHY ANNIVERSARY GIFTS MATTER            */}
      {/* ─────────────────────────────────────── */}
      <section className="py-20 md:py-28 px-5 md:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-6xl mx-auto text-center mb-16">
            <p className="uppercase tracking-[0.4em] text-xs md:text-sm text-rose-600 font-semibold mb-5">
              The Philosophy
            </p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 leading-[1.05]">
              Why Anniversary Gifts Matter
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-rose-50 flex items-center justify-center">
                <svg className="w-7 h-7 text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true" focusable="false">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Create Memories</h3>
              <p className="text-gray-600 leading-relaxed">
                The best anniversary gifts don't just sit on a shelf — they create moments that become part of your shared history.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-rose-50 flex items-center justify-center">
                <svg className="w-7 h-7 text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true" focusable="false">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Strengthen Connection</h3>
              <p className="text-gray-600 leading-relaxed">
                A thoughtful gift says "I see you, I know you, and I cherish what we've built together," deepening the bond between two people.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-rose-50 flex items-center justify-center">
                <svg className="w-7 h-7 text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true" focusable="false">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Celebrate Milestones</h3>
              <p className="text-gray-600 leading-relaxed">
                Every anniversary marks a chapter in your story. Celebrating with intention honours the journey and sets the tone for the years ahead.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────── */}
      {/* ANNIVERSARY BY YEAR — Major milestones   */}
      {/* ─────────────────────────────────────── */}
      <section id="ExploreByYear" className="py-20 md:py-28 px-5 md:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-6xl mb-16">
            <p className="uppercase tracking-[0.4em] text-xs md:text-sm text-rose-600 font-semibold mb-5">
              Anniversary Guide
            </p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 leading-[1.05]">
              Gifts by Milestone
            </h2>
            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              Not all years are created equal. These are the milestones that deserve something extraordinary.
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-6">
            {[
              {year:'1–5', label:'Early Years', theme:'Paper → Wood', desc:'Foundations. Celebrate the journey you\'re building together.', gradient:'from-rose-100 to-pink-100', href:'/gifts/under-500'},
              {year:'10', label:'A Decade', theme:'Tin → Diamond', desc:'Resilience and commitment deserve something timeless.', gradient:'from-amber-100 to-orange-100', href:'/gifts/under-1000'},
              {year:'25', label:'Silver', theme:'Silver', desc:'A quarter century. The gift should feel as radiant as the love.', gradient:'from-stone-100 to-slate-100', href:'/gifts/under-2000'},
              {year:'40', label:'Ruby', theme:'Ruby → Emerald', desc:'Deep, rich, rare. A gift worthy of a lifetime of devotion.', gradient:'from-red-100 to-rose-100', href:'/gifts/under-5000'},
              {year:'50', label:'Golden', theme:'Gold', desc:'Half a century. Celebrate with something as enduring as your love.', gradient:'from-yellow-100 to-amber-100', href:'/gifts/under-10000'},
            ].map((m, i) => (
              <Link
                key={i}
                href={m.href}
                aria-label={`Anniversary gifts for ${m.label} — ${m.year} years`}
                className="group rounded-[32px] bg-white p-8 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all border border-gray-100 flex flex-col justify-between"
              >
                <div>
                  <div className={`inline-block px-4 py-2 rounded-full bg-gradient-to-br ${m.gradient} text-sm font-bold text-gray-900 mb-5`}>
                    {m.year}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{m.label}</h3>
                  <p className="text-xs uppercase tracking-widest text-rose-600 font-semibold mb-4">{m.theme}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{m.desc}</p>
                </div>
                <div className="mt-8 text-rose-700 text-sm font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                  Explore gifts →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────── */}
      {/* GIFT CATEGORIES — Romantic, Luxury, ...  */}
      {/* ─────────────────────────────────────── */}
      <section className="py-20 md:py-28 px-5 md:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-6xl mb-16">
            <p className="uppercase tracking-[0.4em] text-xs md:text-sm text-rose-600 font-semibold mb-5">
              Gift Categories
            </p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 leading-[1.05]">
              Find Your Perfect Gift
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Link href="/gifts/luxury-romantic-gifts" className="group">
              <div className="rounded-[32px] bg-gradient-to-br from-rose-50 to-pink-50 p-8 border border-rose-200 h-full hover:shadow-xl transition-all">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true" focusable="false">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-rose-700 transition-colors">Romantic Gifts</h3>
                <p className="text-gray-600 text-sm leading-relaxed">Love letters, memory books, star maps — thoughtful anniversary gift ideas for wife or husband that speak from the heart.</p>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-rose-700 group-hover:gap-2 transition-all">
                  Explore →
                </span>
              </div>
            </Link>

            <Link href="/gifts/luxury-romantic-gifts" className="group">
              <div className="rounded-[32px] bg-gradient-to-br from-stone-50 to-slate-50 p-8 border border-gray-200 h-full hover:shadow-xl transition-all">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-stone-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true" focusable="false">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-stone-700 transition-colors">Luxury Gifts</h3>
                <p className="text-gray-600 text-sm leading-relaxed">Designer jewelry, fine watches, heirloom pieces — luxury anniversary gifts for milestones that demand grandeur.</p>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-stone-700 group-hover:gap-2 transition-all">
                  Explore →
                </span>
              </div>
            </Link>

            <Link href="/gifts/personalized-romantic-gifts" className="group">
              <div className="rounded-[32px] bg-gradient-to-br from-blue-50 to-indigo-50 p-8 border border-blue-200 h-full hover:shadow-xl transition-all">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true" focusable="false">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors">Personalized Gifts</h3>
                <p className="text-gray-600 text-sm leading-relaxed">Custom engravings, illustrated prints, keepsake books — personalized anniversary gifts made uniquely for them.</p>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-blue-700 group-hover:gap-2 transition-all">
                  Explore →
                </span>
              </div>
            </Link>

            <Link href="/gifts/experience-gifts-for-couples" className="group">
              <div className="rounded-[32px] bg-gradient-to-br from-emerald-50 to-teal-50 p-8 border border-emerald-200 h-full hover:shadow-xl transition-all">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true" focusable="false">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-700 transition-colors">Experience Gifts</h3>
                <p className="text-gray-600 text-sm leading-relaxed">Private dinners, weekend escapes, spa retreats — anniversary gifts for husband and wife that become lasting memories.</p>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 group-hover:gap-2 transition-all">
                  Explore →
                </span>
              </div>
            </Link>

            <Link href="/gifts/gifts-for-wife" className="group">
              <div className="rounded-[32px] bg-gradient-to-br from-purple-50 to-violet-50 p-8 border border-purple-200 h-full hover:shadow-xl transition-all">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true" focusable="false">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-700 transition-colors">Gifts for Her</h3>
                <p className="text-gray-600 text-sm leading-relaxed">Curated anniversary gift ideas for wife and girlfriends — from personalized keepsakes to luxury experiences.</p>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-purple-700 group-hover:gap-2 transition-all">
                  Explore →
                </span>
              </div>
            </Link>

            <Link href="/gifts/gifts-for-husband" className="group">
              <div className="rounded-[32px] bg-gradient-to-br from-amber-50 to-orange-50 p-8 border border-amber-200 h-full hover:shadow-xl transition-all">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true" focusable="false">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.806c-.067.123-.147.239-.238.341-.288.326-.706.536-1.167.536-.445 0-.858-.197-1.146-.534a2.54 2.54 0 01-.214-.301m-12 0a2.18 2.18 0 01-.75 1.661v-4.25m.75 4.25c.067.123.147.239.238.341.288.326.706.536 1.167.536.445 0 .858-.197 1.146-.534a2.54 2.54 0 00.214-.301M3.75 11.25c.067.123.147.239.238.341.288.326.706.536 1.167.536.445 0 .858-.197 1.146-.534a2.54 2.54 0 00.214-.301M12 6.75a.75.75 0 010-1.5.75.75 0 010 1.5zm0 0c-2.016 0-3.973.14-5.873.414m5.873.586c2.016 0 3.973.14 5.873.414m-5.873-.414a54.228 54.228 0 005.873 2.73M12 5.25a54.23 54.23 0 00-5.873 2.73m0 0A48.101 48.101 0 013.75 9.504c.302.135.603.273.924.405" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-amber-700 transition-colors">Gifts for Him</h3>
                <p className="text-gray-600 text-sm leading-relaxed">Thoughtful anniversary gifts for husband and boyfriends — from premium accessories to unforgettable experiences.</p>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-amber-700 group-hover:gap-2 transition-all">
                  Explore →
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────── */}
      {/* ORIGINAL INSIGHTS — Editor's perspective  */}
      {/* ─────────────────────────────────────── */}
      <section className="py-20 md:py-28 px-5 md:px-8 bg-stone-50">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-6xl mb-12">
            <p className="uppercase tracking-[0.4em] text-xs md:text-sm text-rose-600 font-semibold mb-5">
              From Our Editors
            </p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 leading-[1.05]">
              What We Actually Recommend
            </h2>
            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              After reviewing hundreds of anniversary gifts, here is what our editorial team genuinely believes stands out — beyond the obvious choices.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-[28px] bg-white p-8 border border-stone-200 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <Star size={20} className="text-amber-500 flex-shrink-0" aria-hidden="true" />
                <h3 className="text-xl font-bold text-gray-900">The Under-$50 Surprise That Wins Every Time</h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-sm">
                A handwritten letter sealed with wax, paired with a small engraved coin or a dried flower from your first date. Cost: under $30. Emotional impact: immeasurable. In our testing, this combination consistently outperforms gifts that cost 10x more. The secret? It proves you remembered details they thought you forgot.
              </p>
            </div>

            <div className="rounded-[28px] bg-white p-8 border border-stone-200 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <Star size={20} className="text-amber-500 flex-shrink-0" aria-hidden="true" />
                <h3 className="text-xl font-bold text-gray-900">The One Gift We See Too Few People Buy</h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-sm">
                A custom star map of your anniversary night. It is affordable, deeply personal, and visually stunning. Most couples buy jewelry or flowers — both wonderful — but a star map becomes a permanent piece of wall art that sparks conversation for decades. It is our #1 unsolicited recommendation for 1st through 10th anniversaries.
              </p>
            </div>

            <div className="rounded-[28px] bg-white p-8 border border-stone-200 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <Star size={20} className="text-amber-500 flex-shrink-0" aria-hidden="true" />
                <h3 className="text-xl font-bold text-gray-900">The Experience Hack Most People Miss</h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-sm">
                Booking a private cooking class instead of a fancy dinner creates a shared activity and a souvenir (the recipe) that lasts. For anniversaries, shared experiences produce stronger emotional recall than material gifts. Our pick: a couples mixology or sushi-making class, paired with a small physical memento like a custom apron.
              </p>
            </div>

            <div className="rounded-[28px] bg-white p-8 border border-stone-200 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <Star size={20} className="text-amber-500 flex-shrink-0" aria-hidden="true" />
                <h3 className="text-xl font-bold text-gray-900">Why We Skip Generic Gift Baskets</h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-sm">
                Pre-made gift baskets lack personalisation where it matters — the curation itself shows you chose individual items based on their tastes. Instead, assemble your own: their favourite wine, a book by an author they love, a handwritten note, and something tiny that references an inside joke. It costs less and means significantly more.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────── */}
      {/* QUOTE SECTION — Visual rhythm break      */}
      {/* ─────────────────────────────────────── */}
      <section className="relative py-28 md:py-36 px-5 md:px-8 bg-stone-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900/90 via-stone-900/70 to-stone-900/90" />

        <div className="relative max-w-6xl mx-auto text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-rose-400 font-semibold mb-8">
            LoveVerse Featured Story
          </p>
          <blockquote className="text-2xl md:text-4xl lg:text-5xl italic text-white leading-tight mb-10 font-serif">
            &ldquo;He surprised her with a small engraved charm hidden inside her coffee cup. She cried, laughed, and later said it was the best gift because it brought back the whole story.&rdquo;
          </blockquote>
          <div className="h-px w-16 mx-auto bg-rose-600 mb-10" />
          <p className="text-xl text-stone-400 max-w-6xl mx-auto leading-relaxed">
            On their fifth anniversary, Michael recreated the café where they had their first date — down to the tablecloth and playlist. That emotional investment created a moment far more valuable than the charm itself.
          </p>
          <Link href="/love-stories" className="mt-10 inline-flex items-center gap-2 text-rose-400 font-semibold hover:text-rose-300 transition group">
            Read the full story
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </section>

      {/* ─────────────────────────────────────── */}
      {/* LUXURY VISUAL SHOWCASE (reduced to 2)     */}
      {/* ─────────────────────────────────────── */}
      <section className="py-20 md:py-28 px-5 md:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-6xl mb-16">
            <p className="uppercase tracking-[0.4em] text-xs md:text-sm text-rose-600 font-semibold mb-5">
              Luxury Showcase
            </p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 leading-[1.05]">
              Extraordinary Gifts for Extraordinary Moments
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <article className="group rounded-[32px] overflow-hidden bg-stone-50 shadow-lg hover:shadow-2xl transition-all">
              <div className="relative h-[400px] overflow-hidden">
                <SmartImage
                  src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780945282/chris-karidis-nnzkZNYWHaU-unsplash_d1lduv.jpg"
                  alt="Paris Anniversary Escape"
                  fill
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-0 p-8 text-white">
                  <p className="uppercase tracking-[0.3em] text-xs text-white/60">Travel</p>
                  <h3 className="text-2xl md:text-3xl font-bold mt-2">Paris Anniversary Escape</h3>
                </div>
              </div>
              <div className="p-8">
                <p className="text-gray-600 mb-6">
                  A private dinner cruise, a hidden gallery visit, and a commemorative gift that mirrored the heartbeat of the city.
                </p>
                <Link href="/travel/romantic-destinations" className="inline-flex items-center gap-2 text-rose-700 font-semibold group-hover:gap-3 transition-all">
                  Discover this experience →
                </Link>
              </div>
            </article>

            <article className="group rounded-[32px] overflow-hidden bg-stone-50 shadow-lg hover:shadow-2xl transition-all">
              <div className="relative h-[400px] overflow-hidden">
                <SmartImage
                  src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781811261/resized_serey-kim-Wo1UT4GNuBE-unsplash_guhzce.webp"
                  alt="Private Rooftop Reveal"
                  fill
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-0 p-8 text-white">
                  <p className="uppercase tracking-[0.3em] text-xs text-white/60">Romantic Gesture</p>
                  <h3 className="text-2xl md:text-3xl font-bold mt-2">A Surprise Ring Reveal</h3>
                </div>
              </div>
              <div className="p-8">
                <p className="text-gray-600 mb-6">
                  A proposal-style anniversary moment made luxurious and intimate. A private rooftop dinner with an heirloom-inspired ring presentation.
                </p>
                <Link href="/gifts/proposal-gifts" className="inline-flex items-center gap-2 text-rose-700 font-semibold group-hover:gap-3 transition-all">
                  Discover this experience →
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────── */}
      {/* BEST-SELLING GIFTS — Most Loved          */}
      {/* ─────────────────────────────────────── */}
      <section className="py-20 md:py-28 px-5 md:px-8 bg-stone-50">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-6xl mb-16">
            <p className="uppercase tracking-[0.4em] text-xs md:text-sm text-rose-600 font-semibold mb-5">
              Editor's Choice
            </p>
            <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-gray-900 leading-[1.05]">
              Most Loved Anniversary Gifts
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {heading:'Star Map', desc:'Personalized night-sky art that captures the exact alignment of stars from your special night.', img:'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781718355/image-8_qwmldl.webp'},
              {heading:'Memory Book', desc:'A curated keepsake album designed to hold your most cherished shared moments.', img:'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781811259/resized_roberto-nickson-3AQoI70U9FQ-unsplash_g51cf9.webp'},
              {heading:'Paris Escape', desc:'An all-inclusive luxury travel experience to the most romantic city in the world.', img:'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780945282/chris-karidis-nnzkZNYWHaU-unsplash_d1lduv.jpg'},
            ].map((item, idx) => (
              <div key={idx} className="rounded-[28px] border border-gray-200 bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all group">
                <div className="relative h-64 overflow-hidden">
                  <SmartImage
                    src={item.img}
                    alt={item.heading}
                    fill
                    className="object-cover group-hover:scale-[1.02] transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-8">
                  <div className="w-8 h-px bg-rose-600 mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.heading}</h3>
                  <p className="text-gray-600 mb-6">{item.desc}</p>
                  <span className="text-rose-700 text-sm font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Read Guide →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────── */}
      {/* EXPLORE MORE GUIDES + FAQ side-by-side   */}
      {/* ─────────────────────────────────────── */}
      <section className="py-20 md:py-28 px-5 md:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Explore More */}
            <div>
              <p className="uppercase tracking-[0.4em] text-xs md:text-sm text-rose-600 font-semibold mb-5">
                Continue Reading
              </p>
              <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-gray-900 leading-[1.05] mb-10">
                Explore More Guides
              </h2>

              <div className="space-y-4">
                <Link href="/date-ideas" className="group flex items-center justify-between p-5 bg-gray-50 rounded-[20px] border border-gray-100 hover:border-rose-200 hover:shadow-md transition-all">
                  <span className="text-lg font-semibold text-gray-900 group-hover:text-rose-700 transition-colors">Anniversary Date Ideas</span>
                  <span className="text-rose-600 group-hover:translate-x-1 transition-transform">→</span>
                </Link>
                <Link href="/travel/best-romantic-destinations" className="group flex items-center justify-between p-5 bg-gray-50 rounded-[20px] border border-gray-100 hover:border-rose-200 hover:shadow-md transition-all">
                  <span className="text-lg font-semibold text-gray-900 group-hover:text-rose-700 transition-colors">Romantic Getaways</span>
                  <span className="text-rose-600 group-hover:translate-x-1 transition-transform">→</span>
                </Link>
                <Link href="/gifts/proposal-gifts" className="group flex items-center justify-between p-5 bg-gray-50 rounded-[20px] border border-gray-100 hover:border-rose-200 hover:shadow-md transition-all">
                  <span className="text-lg font-semibold text-gray-900 group-hover:text-rose-700 transition-colors">Proposal Gifts</span>
                  <span className="text-rose-600 group-hover:translate-x-1 transition-transform">→</span>
                </Link>
                <Link href="/gifts/luxury-romantic-gifts" className="group flex items-center justify-between p-5 bg-gray-50 rounded-[20px] border border-gray-100 hover:border-rose-200 hover:shadow-md transition-all">
                  <span className="text-lg font-semibold text-gray-900 group-hover:text-rose-700 transition-colors">Luxury Romantic Gifts</span>
                  <span className="text-rose-600 group-hover:translate-x-1 transition-transform">→</span>
                </Link>
                <Link href="/quotes/anniversary-wishes" className="group flex items-center justify-between p-5 bg-gray-50 rounded-[20px] border border-gray-100 hover:border-rose-200 hover:shadow-md transition-all">
                  <span className="text-lg font-semibold text-gray-900 group-hover:text-rose-700 transition-colors">Anniversary Wishes</span>
                  <span className="text-rose-600 group-hover:translate-x-1 transition-transform">→</span>
                </Link>
                <Link href="/quotes/anniversary-quotes" className="group flex items-center justify-between p-5 bg-gray-50 rounded-[20px] border border-gray-100 hover:border-rose-200 hover:shadow-md transition-all">
                  <span className="text-lg font-semibold text-gray-900 group-hover:text-rose-700 transition-colors">Anniversary Quotes</span>
                  <span className="text-rose-600 group-hover:translate-x-1 transition-transform">→</span>
                </Link>
                <Link href="/love-letters" className="group flex items-center justify-between p-5 bg-gray-50 rounded-[20px] border border-gray-100 hover:border-rose-200 hover:shadow-md transition-all">
                  <span className="text-lg font-semibold text-gray-900 group-hover:text-rose-700 transition-colors">Love Letters</span>
                  <span className="text-rose-600 group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </div>

            {/* FAQ */}
            <div id="AnniversaryFAQs">
              <p className="uppercase tracking-[0.4em] text-xs md:text-sm text-rose-600 font-semibold mb-5">
                FAQ
              </p>
              <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-gray-900 leading-[1.05] mb-10">
                Common Questions
              </h2>

              <div className="space-y-3">
                <details className="group rounded-[20px] bg-gray-50 p-5 cursor-pointer border border-gray-100">
                  <summary className="flex items-center justify-between text-base font-semibold text-gray-900">
                    How much should I spend?
                    <span className="text-rose-600 group-open:rotate-45 transition-transform text-xl">+</span>
                  </summary>
                  <div className="mt-3 text-gray-600 leading-relaxed text-sm">
                    Spend what feels comfortable. Emotional value matters far more than the price tag. Focus on personalization and a thoughtful presentation.
                  </div>
                </details>

                <details className="group rounded-[20px] bg-gray-50 p-5 cursor-pointer border border-gray-100">
                  <summary className="flex items-center justify-between text-base font-semibold text-gray-900">
                    What if they return the gift?
                    <span className="text-rose-600 group-open:rotate-45 transition-transform text-xl">+</span>
                  </summary>
                  <div className="mt-3 text-gray-600 leading-relaxed text-sm">
                    Frame exchanges as a shared activity — offer to pick something together. Keep receipts and choose retailers with easy exchanges.
                  </div>
                </details>

                <details className="group rounded-[20px] bg-gray-50 p-5 cursor-pointer border border-gray-100">
                  <summary className="flex items-center justify-between text-base font-semibold text-gray-900">
                    Experience or physical gift?
                    <span className="text-rose-600 group-open:rotate-45 transition-transform text-xl">+</span>
                  </summary>
                  <div className="mt-3 text-gray-600 leading-relaxed text-sm">
                    Combine both when possible. A keepsake plus an experience is the most powerful combination: the item is the reminder, the experience is the memory.
                  </div>
                </details>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────── */}
      {/* GIFT FINDER BANNER                       */}
      {/* ─────────────────────────────────────── */}
      <GiftFinderBanner heading="Still Not Sure What to Get?" description="Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect anniversary gift based on your relationship stage, personality, budget, and occasion." />

      {/* ─────────────────────────────────────── */}
      {/* LUXURY CTA — Dark mode (simplified)      */}
      {/* ─────────────────────────────────────── */}
      <section className="relative h-[500px] md:h-[600px] overflow-hidden bg-stone-900">
        <div className="absolute inset-0 bg-gradient-to-br from-stone-900 via-stone-800 to-rose-950/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(120,50,50,0.15)_0%,_transparent_70%)]" />

        <div className="absolute inset-0 flex items-center justify-center px-6">
          <div className="max-w-6xl text-center">
            <p className="uppercase tracking-[0.4em] text-xs text-rose-400 font-semibold mb-6">
              LoveVerse
            </p>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[0.95] mb-6">
              Discover More
              <br />
              <span className="italic font-serif font-light">Love Stories</span>
            </h2>
            <p className="text-lg text-white/60 leading-relaxed mb-10 max-w-lg mx-auto">
              Every love story deserves to be told. Explore our curated collection of real moments, milestone celebrations, and timeless gifts.
            </p>
            <Link
              href="/love-stories"
              aria-label="Explore love stories and anniversary inspiration"
              className="inline-flex items-center justify-center rounded-full bg-white px-10 py-4 text-sm font-semibold text-gray-900 hover:bg-rose-50 transition shadow-2xl"
            >
              Explore Love Stories
            </Link>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────── */}
      {/* STICKY MOBILE CTA                        */}
      {/* ─────────────────────────────────────── */}
      <div className="fixed inset-x-0 bottom-0 z-50 md:hidden bg-white/95 backdrop-blur-lg border-t border-gray-200 px-4 py-3 shadow-2xl">
        <Link
          href="#FeaturedCollection"
          aria-label="Find the perfect anniversary gift"
          className="block w-full rounded-full bg-rose-600 text-white text-center py-4 text-sm font-semibold hover:bg-rose-700 transition shadow-lg"
        >
          Find Perfect Gift
        </Link>
      </div>

      {/* ─────────────────────────────────────── */}
      {/* BREADCRUMB + SCHEMAS                     */}
      {/* ─────────────────────────────────────── */}
      <nav aria-label="Breadcrumb" className="hidden md:block max-w-6xl mx-auto px-5 py-4 text-sm text-gray-600">
        <Link href="/" className="hover:text-rose-700">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/gifts" className="hover:text-rose-700">Gifts</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">Anniversary Gifts</span>
      </nav>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getStructuredData()) }}
      />
    </main>
  );
}