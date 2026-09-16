import { Metadata } from 'next';
import Link from 'next/link';
import { SmartImage } from '@/components/ui/SmartImage';
import { Clock, Shield, CheckCircle, Star, Heart, Calendar, User } from 'lucide-react';
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';
export const metadata: Metadata = {
  title: 'Best Anniversary Gifts: 20 Romantic & Meaningful Ideas (2026)',
  description: 'Looking for the best anniversary gift? Discover 20 romantic, personalized, unique and meaningful gift ideas for wife, husband and couples, with picks by budget, milestone and gift style.',
  keywords: [
    'anniversary gifts',
    'best anniversary gifts',
    'anniversary gift ideas',
    'best anniversary gift ideas',
    'romantic anniversary gifts',
    'romantic anniversary gift ideas',
    'unique anniversary gifts',
    'unique anniversary gift ideas',
    'meaningful anniversary gifts',
    'meaningful anniversary gift ideas',
    'thoughtful anniversary gifts',
    'special anniversary gifts',
    'memorable anniversary gifts',
    'creative anniversary gifts',
    'personalized anniversary gifts',
    'personalized anniversary gift ideas',
    'custom anniversary gifts',
    'luxury anniversary gifts',
    'luxury anniversary gift ideas',
    'premium anniversary gifts',
    'anniversary gifts for wife',
    'anniversary gift ideas for wife',
    'anniversary gifts for husband',
    'anniversary gift ideas for husband',
    'anniversary gifts for her',
    'anniversary gifts for him',
    'anniversary gifts for girlfriend',
    'anniversary gifts for boyfriend',
    'anniversary gifts for couples',
    'anniversary gifts for parents',
    'wedding anniversary gifts',
    'first anniversary gifts',
    '1st anniversary gifts',
    'first anniversary gift ideas',
    '5th anniversary gifts',
    '10th anniversary gifts',
    '25th anniversary gifts',
    'milestone anniversary gifts',
    'anniversary gifts under ₹500',
    'anniversary gifts under ₹1000',
    'anniversary gifts under ₹2000',
    'anniversary gifts under ₹5000',
    'anniversary gifts under ₹10000',
    'affordable anniversary gifts',
    'budget anniversary gifts',
    'anniversary presents',
    'anniversary present ideas',
    'experience anniversary gifts',
  ],
  openGraph: {
    title: 'Best Anniversary Gifts: 20 Romantic & Meaningful Ideas | LoveVerse',
    description: 'Discover 20 romantic anniversary gift ideas for wife, husband and couples, from personalized keepsakes to meaningful experiences and budget-friendly ideas.',
    url: 'https://www.myloveverse.com/gifts/anniversary-gifts',
    siteName: 'LoveVerse',
    images: [
      {
        url: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781116427/pablo-heimplatz-ZODcBkEohk8-unsplash_lyfljx.jpg',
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
    title: 'Best Anniversary Gifts: 20 Romantic & Meaningful Ideas | LoveVerse',
    description: 'Discover 20 romantic anniversary gift ideas for wife, husband and couples, from personalized keepsakes to meaningful experiences and budget-friendly ideas.',
    images: ['https://res.cloudinary.com/dsxxjksi2/image/upload/v1781116427/pablo-heimplatz-ZODcBkEohk8-unsplash_lyfljx.jpg'],
  },
  alternates: {
    canonical: 'https://www.myloveverse.com/gifts/anniversary-gifts',
  },
};

// ── Build-time constants ──────────────────────────────────────────
const BUILD_DATE = "September 13, 2026";
const PUBLISHED_DATE = "2026-01-15";
const MODIFIED_DATE = "2026-09-13";
const BASE_URL = 'https://www.myloveverse.com';

const allGiftGuideLinks = [
  { label: 'Gifts for Wife', href: '/gifts/gifts-for-wife' },
  { label: 'Gifts for Husband', href: '/gifts/gifts-for-husband' },
  { label: 'Personalized Romantic Gifts', href: '/gifts/personalized-romantic-gifts' },
  { label: 'Luxury Romantic Gifts', href: '/gifts/luxury-romantic-gifts' },
  { label: 'Experience Gifts for Couples', href: '/gifts/experience-gifts-for-couples' },
  { label: 'Gifts Under ₹1,000', href: '/gifts/under-1000' },
  { label: 'Gifts Under ₹5,000', href: '/gifts/under-5000' },
  { label: 'Wedding Gifts', href: '/gifts/wedding-gifts' },
];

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
        name: 'Best Anniversary Gifts: 20 Romantic & Meaningful Ideas | LoveVerse',
        description:
          'Discover 20 romantic, personalized, unique and meaningful anniversary gift ideas for wife, husband and couples, with picks by budget, milestone and gift style.',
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
          'anniversary gifts, best anniversary gifts, anniversary gift ideas, best anniversary gift ideas, romantic anniversary gifts, romantic anniversary gift ideas, unique anniversary gifts, unique anniversary gift ideas, meaningful anniversary gifts, meaningful anniversary gift ideas, thoughtful anniversary gifts, special anniversary gifts, memorable anniversary gifts, creative anniversary gifts, personalized anniversary gifts, personalized anniversary gift ideas, custom anniversary gifts, luxury anniversary gifts, luxury anniversary gift ideas, premium anniversary gifts, anniversary gifts for wife, anniversary gift ideas for wife, anniversary gifts for husband, anniversary gift ideas for husband, anniversary gifts for her, anniversary gifts for him, anniversary gifts for girlfriend, anniversary gifts for boyfriend, anniversary gifts for couples, anniversary gifts for parents, wedding anniversary gifts, first anniversary gifts, 1st anniversary gifts, first anniversary gift ideas, 5th anniversary gifts, 10th anniversary gifts, 25th anniversary gifts, milestone anniversary gifts, anniversary gifts under ₹500, anniversary gifts under ₹1000, anniversary gifts under ₹2000, anniversary gifts under ₹5000, anniversary gifts under ₹10000, affordable anniversary gifts, budget anniversary gifts, anniversary presents, anniversary present ideas, experience anniversary gifts',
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
        headline: 'Best Anniversary Gifts (2026): 20 Romantic & Meaningful Ideas',
        description:
          'Discover 20 romantic, personalized, unique and meaningful anniversary gift ideas for wife, husband and couples, with picks by budget, milestone and gift style.',
        image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781116427/pablo-heimplatz-ZODcBkEohk8-unsplash_lyfljx.jpg',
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
            name: 'What is a good anniversary gift?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'A good anniversary gift reflects your shared story, matches the relationship, and feels personal through a note, keepsake, experience, or thoughtful presentation.',
            },
          },
          {
            '@type': 'Question',
            name: 'What are the best anniversary gifts for a wife?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'For a wife, meaningful anniversary gifts often include jewelry, personalized keepsakes, romantic dinners, a custom photo book, or a thoughtful experience that reflects her style and your shared memories.',
            },
          },
          {
            '@type': 'Question',
            name: 'What are the best anniversary gifts for a husband?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'For a husband, thoughtful anniversary gifts can include premium accessories, a watch, a couples experience, a personalized keepsake, or a gift paired with a handwritten note about why he matters to you.',
            },
          },
          {
            '@type': 'Question',
            name: 'What is a good first anniversary gift?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'A good first anniversary gift celebrates your first year together with a meaningful keepsake such as a custom illustration, a love letter book, a paper-themed keepsake, or a date night experience.',
            },
          },

          {
            '@type': 'Question',
            name: 'What are some romantic anniversary gift ideas?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Romantic anniversary gift ideas include handwritten love letters, personalized star maps, custom photo books, jewelry, romantic dinners, couples spa days, weekend getaways, and surprise experiences.',
            },
          },
          {
            '@type': 'Question',
            name: 'What is a good personalized anniversary gift?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'A good personalized anniversary gift turns a shared memory into a keepsake through a star map, a custom print, a photo book, engraved jewelry, a memory box, or a personalized letter.',
            },
          },
          {
            '@type': 'Question',
            name: 'How much should I spend on an anniversary gift?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Spend what feels comfortable for your budget. A meaningful gift can be affordable or premium as long as the message, personalization, and presentation show that you understand your partner.',
            },
          },
          {
            '@type': 'Question',
            name: 'Should I choose an experience or physical anniversary gift?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'If your partner values memories, choose an experience such as a romantic dinner, getaway, or couples spa day. If they value keepsakes, choose a physical gift that can be personalized and displayed.',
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
      // 6. ItemList — Top 3 Anniversary Gifts
      {
        '@type': 'ItemList',
        '@id': `${pageUrl}#itemlist`,
        name: 'Best Anniversary Gift Picks: Best Overall, Best Sentimental, Best Experience',
        description: 'Three strong starting points for anniversary gifts: a personalized star map for best overall, a custom photo book for best sentimental, and a romantic experience for best experience.',
        url: pageUrl,
        numberOfItems: 3,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Personalized Star Map' },
          { '@type': 'ListItem', position: 2, name: 'Custom Photo Book' },
          { '@type': 'ListItem', position: 3, name: 'Romantic Experience or Getaway' },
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
          <h1 className="max-w-6xl text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.92] text-white mb-6">
            Best Anniversary Gifts:
            <br />
            <span className="italic font-serif font-light">20 Romantic & Meaningful Ideas</span>
          </h1>
          <p className="max-w-2xl text-lg md:text-xl text-white/80 leading-relaxed mb-10">
            Romantic, personalized, unique and thoughtful anniversary gifts for wife, husband and couples — organized by budget, milestone and gift style.
          </p>
          <div className="flex flex-col sm:flex-row gap-5">
            <Link
              href="#TopAnniversaryGifts"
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
              <span>Editorially Reviewed</span>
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
              <span>updated for 2026</span>
            </span>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────── */}
      {/* TOP 3 — Primary search-intent answer */}
      {/* ─────────────────────────────────────── */}
      <section id="TopAnniversaryGifts" className="py-16 md:py-24 px-5 md:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mb-12">
            <p className="uppercase tracking-[0.4em] text-xs md:text-sm text-rose-600 font-semibold mb-5">
              Our Top 3 Picks
            </p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 leading-[1.05]">
              3 Best Anniversary Gifts: Romantic, Personalized & Experience Ideas
            </h2>
            <p className="mt-5 text-lg text-gray-600 leading-relaxed">
              If you only want three strong starting points, these cover three useful gift directions: personal, sentimental and experience-led.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                rank: '01',
                title: 'Personalized Star Map',
                type: 'Best personalized anniversary gift',
                desc: 'A custom night-sky print based on a meaningful date or place. It turns a shared memory into a displayable keepsake.',
                bestFor: '1st–10th anniversaries',
              },
              {
                rank: '02',
                title: 'Custom Photo Book',
                type: 'Best sentimental anniversary gift',
                desc: 'A curated photo and story book that brings favorite moments, milestones and inside jokes together in one keepsake.',
                bestFor: 'Couples who value memories',
              },
              {
                rank: '03',
                title: 'Romantic Experience or Getaway',
                type: 'Best experience anniversary gift',
                desc: 'Plan a private dinner, couples class, spa day or weekend escape that gives you meaningful time together.',
                bestFor: 'Milestone anniversaries',
              },
            ].map((gift) => (
              <article key={gift.rank} className="relative rounded-[28px] border border-gray-200 bg-stone-50 p-7 md:p-8 shadow-sm hover:shadow-xl transition-shadow">
                <div className="flex items-center justify-between mb-7">
                  <span className="text-xs font-bold tracking-[0.25em] text-rose-600">#{gift.rank}</span>
                  <Star size={18} className="text-amber-500" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{gift.title}</h3>
                <p className="text-sm font-semibold text-rose-700 mb-4">{gift.type}</p>
                <p className="text-gray-600 leading-relaxed mb-6">{gift.desc}</p>
                <p className="text-sm text-gray-500">
                  <span className="font-semibold text-gray-800">Best for:</span> {gift.bestFor}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-[20px] border border-rose-100 bg-rose-50/60 p-5 text-sm text-gray-700">
            <strong>Quick answer:</strong> Choose a personalized star map for a personal keepsake, a custom photo book for a sentimental gift, or a romantic experience or getaway when you would rather create a shared memory.
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────── */}
      {/* 20 COLLECTION — CTR-focused product-style curation */}
      {/* ─────────────────────────────────────── */}
      <section className="py-20 md:py-28 px-5 md:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl mb-12">
            <p className="uppercase tracking-[0.4em] text-xs md:text-sm text-rose-600 font-semibold mb-5">Gift Collection</p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 leading-[1.05]">
              20 Best Anniversary Gifts
            </h2>
            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              Start with a gift that turns a memory into an object, a feeling into an experience, or a date into a celebration.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Personalized Star Map', label: 'Best Personalized', bestFor: 'Couples who love meaningful keepsakes', why: 'Turns a shared date into a framed keepsake that makes the memory visible every day.', budget: '₹700–₹2,000' },
              { name: 'Custom Photo Book', label: 'Best Sentimental', bestFor: 'Couples who value shared stories', why: 'Combines photos, notes and milestones into one thoughtful story of your relationship.', budget: '₹800–₹2,500' },
              { name: 'Romantic Getaway', label: 'Best Experience', bestFor: 'Couples ready to make a memory', why: 'Creates an immersive anniversary experience instead of just another physical object.', budget: '₹3,000–₹10,000+' },
              { name: 'Engraved Jewelry', label: 'Best for Wife', bestFor: 'Wife or partner who loves elegant keepsakes', why: 'A personal engraving turns a familiar jewelry piece into a meaningful ritual.', budget: '₹1,500–₹5,000' },
              { name: 'Personalized Watch', label: 'Best for Husband', bestFor: 'Husband or partner who likes practical luxury', why: 'Pairs wearable usefulness with a personal date, engraving or message.', budget: '₹2,000–₹6,000+' },
              { name: 'Memory Box', label: 'Best Memory Gift', bestFor: 'Couples who collect photos and little reminders', why: 'Curates tickets, notes, photos and past moments into one lasting object.', budget: '₹500–₹2,500' },
              { name: 'Love Letter Book', label: 'Best Romantic', bestFor: 'Romantic couples who want words over objects', why: 'A letter book gives the relationship a lasting emotional centerpiece.', budget: '₹700–₹2,000' },
              { name: 'Couples Spa Experience', label: 'Best Relaxing Gift', bestFor: 'Couples wanting a peaceful shared reset', why: 'It makes the anniversary feel restorative instead of just decorative.', budget: '₹2,000–₹5,000' },
              { name: 'Custom Couple Portrait', label: 'Best Unique Gift', bestFor: 'Couples with a strong visual or home-style keepsake taste', why: 'A custom portrait turns your relationship into a work of art.', budget: '₹1,000–₹4,000' },
              { name: 'Anniversary Date Night Box', label: 'Best Budget-Friendly', bestFor: 'Couples who want a full evening without a major spend', why: 'It bundles thoughtful details into one simple, memorable date-night plan.', budget: '₹500–₹1,500' },
              { name: 'Personalized Song Plaque', label: 'Best Music Gift', bestFor: 'Couples with a song that marked their story', why: 'It makes a personal soundtrack feel physical and gift-worthy.', budget: '₹800–₹2,500' },
              { name: 'Engraved Bracelet', label: 'Best Everyday Keepsake', bestFor: 'Partners who like small wearable reminders', why: 'A light daily gift becomes personal through engraving or a date.', budget: '₹1,000–₹3,000' },
              { name: 'Custom Illustration', label: 'Best Art Gift', bestFor: 'Couples who like interiors and art', why: 'A illustrated version of your place, story or scene feels thoughtful and distinctive.', budget: '₹1,000–₹3,500' },
              { name: 'Digital Photo Frame', label: 'Best Modern Keepsake', bestFor: 'Couples living together or apart', why: 'It turns everyday photos into a continuous relationship memory.', budget: '₹1,500–₹4,000' },
              { name: 'Anniversary Scrapbook', label: 'Best DIY Keepsake', bestFor: 'Couples who collect photos, notes and tickets', why: 'It gives your relationship timeline a handmade, nostalgic finish.', budget: '₹500–₹2,000' },
              { name: 'Custom Calendar', label: 'Best Home Gift', bestFor: 'Couples who like everyday reminders', why: 'It keeps memories visible through the year without becoming too formal.', budget: '₹500–₹1,800' },
              { name: 'Memory Jar', label: 'Best Small Gesture', bestFor: 'Couples who like handwritten notes', why: 'A jar of reasons, memories or promises is intimate and very personal.', budget: '₹300–₹1,000' },
              { name: 'Personalized Mug Set', label: 'Best Daily Ritual', bestFor: 'Couples who cherish everyday closeness', why: 'It keeps the relationship warm through small morning or evening moments.', budget: '₹500–₹1,500' },
              { name: 'Romantic Dinner Experience', label: 'Best Dinner Gift', bestFor: 'Couples who want an elegant, simple celebration', why: 'A thoughtful meal creates emotion, atmosphere and time together.', budget: '₹1,000–₹4,000' },
              { name: 'Custom Coordinates Print', label: 'Best Place Gift', bestFor: 'Couples who want to mark a first date, home or city', why: 'Coordinates capture a place that holds meaning and turn it into home decor.', budget: '₹700–₹2,500' },
            ].map((gift, index) => (
              <article key={gift.name} className="rounded-[24px] border border-gray-200 bg-stone-50 p-5 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-bold tracking-[0.2em] text-rose-600">{String(index + 1).padStart(2, '0')}</span>
                  <Heart size={16} className="text-rose-500" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{gift.name}</h3>
                <span className="inline-flex items-center rounded-full bg-rose-100 px-3 py-1 text-[11px] font-bold text-rose-700 mb-3">{gift.label}</span>
                <div className="space-y-2 text-sm text-gray-600 leading-relaxed">
                  <p><span className="font-semibold text-gray-900">Best for:</span> {gift.bestFor}</p>
                  <p><span className="font-semibold text-gray-900">Why it works:</span> {gift.why}</p>
                  <p><span className="font-semibold text-gray-900">Budget:</span> {gift.budget}</p>
                </div>
              </article>
            ))}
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
      {/* QUICK NAV — Internal section discovery */}
      {/* ─────────────────────────────────────── */}
      <nav aria-label="Anniversary gift guide sections" className="px-5 md:px-8 py-6 border-y border-gray-100 bg-white">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-3 text-sm">
          {[
            ['#TopAnniversaryGifts', 'Top 3 Gifts'],
            ['#ComparisonGuides', 'Compare Gifts'],
            ['#ExploreByYear', 'By Anniversary Year'],
            ['#AnniversaryFAQs', 'FAQs'],
          ].map(([href, label]) => (
            <Link key={href} href={href} className="rounded-full border border-gray-200 px-4 py-2 font-medium text-gray-700 hover:border-rose-300 hover:text-rose-700 transition">
              {label}
            </Link>
          ))}
        </div>
      </nav>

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
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Anniversary Gifts by Budget</h3>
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
                    <td className="px-6 py-5 font-semibold text-gray-900">Under ₹500</td>
                    <td className="px-6 py-5 text-gray-700">Personalized card, custom photo frame, engraved keychain</td>
                    <td className="px-6 py-5 text-gray-700">Thoughtful gestures, early anniversaries</td>
                  </tr>
                  <tr className="hover:bg-rose-50/50 transition-colors">
                    <td className="px-6 py-5 font-semibold text-gray-900">₹500 – ₹1,000</td>
                    <td className="px-6 py-5 text-gray-700">Custom star map, love story book, memory scrapbook</td>
                    <td className="px-6 py-5 text-gray-700">Personalized keepsakes, milestone gifts</td>
                  </tr>
                  <tr className="hover:bg-rose-50/50 transition-colors">
                    <td className="px-6 py-5 font-semibold text-gray-900">₹1,000 – ₹2,000</td>
                    <td className="px-6 py-5 text-gray-700">Personalized jewelry, premium fragrance, photo gift, date-night box</td>
                    <td className="px-6 py-5 text-gray-700">Personalized keepsakes, thoughtful premium tokens</td>
                  </tr>
                  <tr className="hover:bg-rose-50/50 transition-colors">
                    <td className="px-6 py-5 font-semibold text-gray-900">₹2,000 – ₹5,000</td>
                    <td className="px-6 py-5 text-gray-700">Premium jewelry, couples experience, smartwatch or accessory</td>
                    <td className="px-6 py-5 text-gray-700">Milestone anniversaries and strong relationship moments</td>
                  </tr>
                  <tr className="hover:bg-rose-50/50 transition-colors">
                    <td className="px-6 py-5 font-semibold text-gray-900">₹5,000+</td>
                    <td className="px-6 py-5 text-gray-700">Luxury watch, resort stay, romantic getaway, premium experience</td>
                    <td className="px-6 py-5 text-gray-700">Major milestones and high-impact celebrations</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Compare by Recipient */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Anniversary Gifts for Wife, Husband, Parents & Couples</h3>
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
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Anniversary Gifts by Year: 1st, 5th, 10th, 25th & 40th</h3>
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
                    <td className="px-6 py-5 font-semibold text-gray-900">40th</td>
                    <td className="px-6 py-5 text-gray-700">Ruby</td>
                    <td className="px-6 py-5 text-gray-700">Ruby jewelry, elegant dinner, framed relationship story</td>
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
                    <td className="px-6 py-5 text-gray-700">Custom Coordinates Print, Engraved Bracelet, Custom Illustration</td>
                  </tr>
                  <tr className="hover:bg-rose-50/50 transition-colors">
                    <td className="px-6 py-5 font-semibold text-gray-900">Luxury</td>
                    <td className="px-6 py-5 text-gray-700">Premium, exclusive, timeless</td>
                    <td className="px-6 py-5 text-gray-700">Engraved Jewelry, Personalized Watch, Romantic Getaway</td>
                  </tr>
                  <tr className="hover:bg-rose-50/50 transition-colors">
                    <td className="px-6 py-5 font-semibold text-gray-900">Traveler</td>
                    <td className="px-6 py-5 text-gray-700">Experience-driven, adventurous</td>
                    <td className="px-6 py-5 text-gray-700">Romantic Getaway, Custom Coordinates Print, Romantic Dinner Experience</td>
                  </tr>
                  <tr className="hover:bg-rose-50/50 transition-colors">
                    <td className="px-6 py-5 font-semibold text-gray-900">Romantic</td>
                    <td className="px-6 py-5 text-gray-700">Sentimental, personal, emotional</td>
                    <td className="px-6 py-5 text-gray-700">Personalized Star Map, Custom Photo Book, Memory Box</td>
                  </tr>
                </tbody>
              </table>
            </div>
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
                Anniversary Gift Guide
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
                      Experiences can be a strong choice when you would rather create a shared memory than add another physical item. A shared adventure, romantic dinner, or weekend getaway gives you time together to remember.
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
                    Rushed gifts feel rushed. For a smoother anniversary experience, plan early enough to choose something that truly reflects your relationship rather than reaching for last minute anniversary gifts.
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
                  <strong>Our editorial process:</strong> Every anniversary gift guide on LoveVerse is reviewed by our editorial team for clarity, usefulness and relevance. We update this page as gift trends, recommendations and internal links change, with the goal of helping readers choose a gift that fits the recipient, milestone and budget.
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
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="uppercase tracking-[0.4em] text-xs md:text-sm text-rose-600 font-semibold mb-5">
              The Philosophy
            </p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 leading-[1.05]">
              Why Anniversary Gifts Matter
            </h2>
          </div>
          <div className="rounded-[30px] border border-rose-100 bg-rose-50/50 p-8 md:p-12 text-gray-600 leading-relaxed">
            <p>
              Anniversary gifts are useful when they help couples mark a chapter of shared memory with care. The best gifts do more than look beautiful: they make a relationship feel seen, remembered and celebrated. A thoughtful keepsake, an experience, or a personalized detail can turn a simple date into a meaningful moment that strengthens the connection between two people.
            </p>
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
              Anniversary Gifts by Year: 1st, 5th, 10th, 25th & 40th
            </h2>
            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              Not all anniversary years are created equal. These milestone years deserve a thoughtful theme, a meaningful tradition, and a gift that matches the moment.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {year:'1', label:'First Anniversary', theme:'Paper', desc:'A first year deserves a thoughtful keepsake, note, or paper-inspired gift.', gradient:'from-rose-100 to-pink-100', href:'#ComparisonGuides'},
              {year:'5', label:'Five Years', theme:'Wood', desc:'A wood-themed keepsake marks the first shared chapter of real home life.', gradient:'from-amber-100 to-orange-100', href:'#ComparisonGuides'},
              {year:'10', label:'Ten Years', theme:'Tin / Aluminum', desc:'A decade together deserves a durable gift with polish and meaning.', gradient:'from-stone-100 to-slate-100', href:'#ComparisonGuides'},
              {year:'25', label:'Silver', theme:'Silver', desc:'A quarter century. The gift should feel as radiant as the love.', gradient:'from-slate-100 to-stone-100', href:'#ComparisonGuides'},
              {year:'40', label:'Ruby', theme:'Ruby', desc:'Deep, rich, rare. A gift worthy of a lifetime of devotion.', gradient:'from-red-100 to-rose-100', href:'#ComparisonGuides'},
            ].map((m, i) => (
              <Link
                key={i}
                href={m.href}
                aria-label={`Anniversary gifts for ${m.label} — ${m.year} years`}
                className="group rounded-[32px] bg-white p-8 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-shadow border border-gray-100 flex flex-col justify-between"
              >
                <div>
                  <div className={`inline-block px-4 py-2 rounded-full bg-gradient-to-br ${m.gradient} text-sm font-bold text-gray-900 mb-5`}>
                    {m.year}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{m.label}</h3>
                  <p className="text-xs uppercase tracking-widest text-rose-600 font-semibold mb-4">{m.theme}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{m.desc}</p>
                </div>
                <div className="mt-8 text-rose-700 text-sm font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-transform">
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
            <Link href="#ComparisonGuides" className="group">
              <div className="rounded-[32px] bg-gradient-to-br from-rose-50 to-pink-50 p-8 border border-rose-200 h-full hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true" focusable="false">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-rose-700 transition-colors">Romantic Anniversary Gift Ideas</h3>
                <p className="text-gray-600 text-sm leading-relaxed">Love letters, custom photo books, star maps and romantic anniversary surprises help create a meaningful anniversary gift for couples, wife or husband.</p>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-rose-700 group-hover:gap-2 transition-transform">
                  Explore →
                </span>
              </div>
            </Link>

            <Link href="/gifts/luxury-romantic-gifts" className="group">
              <div className="rounded-[32px] bg-gradient-to-br from-stone-50 to-slate-50 p-8 border border-gray-200 h-full hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-stone-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true" focusable="false">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-stone-700 transition-colors">Luxury Anniversary Gifts</h3>
                <p className="text-gray-600 text-sm leading-relaxed">Fine jewelry, premium watches, luxurious experiences, romantic travel and premium keepsakes can make luxury anniversary gifts feel truly memorable.</p>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-stone-700 group-hover:gap-2 transition-transform">
                  Explore →
                </span>
              </div>
            </Link>

            <Link href="/gifts/personalized-romantic-gifts" className="group">
              <div className="rounded-[32px] bg-gradient-to-br from-blue-50 to-indigo-50 p-8 border border-blue-200 h-full hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true" focusable="false">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors">Personalized Anniversary Gifts</h3>
                <p className="text-gray-600 text-sm leading-relaxed">Custom engravings, custom illustrations, star maps, personalized photo books, memory boxes and custom prints make personalized anniversary gifts feel deeply personal.</p>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-blue-700 group-hover:gap-2 transition-transform">
                  Explore →
                </span>
              </div>
            </Link>

            <Link href="/gifts/experience-gifts-for-couples" className="group">
              <div className="rounded-[32px] bg-gradient-to-br from-emerald-50 to-teal-50 p-8 border border-emerald-200 h-full hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true" focusable="false">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-700 transition-colors">Experience Gifts</h3>
                <p className="text-gray-600 text-sm leading-relaxed">Private dinners, weekend escapes, spa retreats — anniversary gifts for husband and wife that become lasting memories.</p>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 group-hover:gap-2 transition-transform">
                  Explore →
                </span>
              </div>
            </Link>

            <Link href="/gifts/gifts-for-wife" className="group">
              <div className="rounded-[32px] bg-gradient-to-br from-purple-50 to-violet-50 p-8 border border-purple-200 h-full hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true" focusable="false">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-700 transition-colors">Gifts for Her</h3>
                <p className="text-gray-600 text-sm leading-relaxed">Curated anniversary gift ideas for wife and girlfriends — from personalized keepsakes to luxury experiences.</p>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-purple-700 group-hover:gap-2 transition-transform">
                  Explore →
                </span>
              </div>
            </Link>

            <Link href="/gifts/gifts-for-husband" className="group">
              <div className="rounded-[32px] bg-gradient-to-br from-amber-50 to-orange-50 p-8 border border-amber-200 h-full hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true" focusable="false">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.806c-.067.123-.147.239-.238.341-.288.326-.706.536-1.167.536-.445 0-.858-.197-1.146-.534a2.54 2.54 0 01-.214-.301m-12 0a2.18 2.18 0 01-.75 1.661v-4.25m.75 4.25c.067.123.147.239.238.341.288.326.706.536 1.167.536.445 0 .858-.197 1.146-.534a2.54 2.54 0 00.214-.301M3.75 11.25c.067.123.147.239.238.341.288.326.706.536 1.167.536.445 0 .858-.197 1.146-.534a2.54 2.54 0 00.214-.301M12 6.75a.75.75 0 010-1.5.75.75 0 010 1.5zm0 0c-2.016 0-3.973.14-5.873.414m5.873.586c2.016 0 3.973.14 5.873.414m-5.873-.414a54.228 54.228 0 005.873 2.73M12 5.25a54.23 54.23 0 00-5.873 2.73m0 0A48.101 48.101 0 013.75 9.504c.302.135.603.273.924.405" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-amber-700 transition-colors">Gifts for Him</h3>
                <p className="text-gray-600 text-sm leading-relaxed">Thoughtful anniversary gifts for husband and boyfriends — from premium accessories to unforgettable experiences.</p>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-amber-700 group-hover:gap-2 transition-transform">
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
              How LoveVerse Chooses Anniversary Gifts
            </h2>
            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              We evaluate anniversary gift ideas based on personalization potential, usefulness, budget fit, milestone relevance and the experience of giving the gift.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-[28px] bg-white p-8 border border-stone-200 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <Star size={20} className="text-amber-500 flex-shrink-0" aria-hidden="true" />
                <h3 className="text-xl font-bold text-gray-900">A Thoughtful Anniversary Gift on a Small Budget</h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-sm">
                A handwritten letter paired with a framed photo, a tiny keepsake, or a small engraved token can feel deeply personal even when the price remains modest. The point is the note, the detail, and the memory you are choosing to honor.
              </p>
            </div>

            <div className="rounded-[28px] bg-white p-8 border border-stone-200 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <Star size={20} className="text-amber-500 flex-shrink-0" aria-hidden="true" />
                <h3 className="text-xl font-bold text-gray-900">Why a Personalized Star Map Is Worth Considering</h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-sm">
                A custom star map of your anniversary night can be a meaningful choice for couples who enjoy personalized keepsakes. It combines a memorable date with artwork that can remain part of your home for years.
              </p>
            </div>

            <div className="rounded-[28px] bg-white p-8 border border-stone-200 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <Star size={20} className="text-amber-500 flex-shrink-0" aria-hidden="true" />
                <h3 className="text-xl font-bold text-gray-900">Why an Experience Can Make a Memorable Anniversary Gift</h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-sm">
                For many couples, a shared experience can feel more memorable than another physical item. An experience paired with a small keepsake, such as a custom apron or a letter, can make the celebration feel complete.
              </p>
            </div>

            <div className="rounded-[28px] bg-white p-8 border border-stone-200 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <Star size={20} className="text-amber-500 flex-shrink-0" aria-hidden="true" />
                <h3 className="text-xl font-bold text-gray-900">Why We Skip Generic Gift Baskets</h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-sm">
                Instead, assemble your own around their tastes: a favorite book, a handwritten note, a small treat, and something that references an inside joke. The result can feel more personal because each item has a reason for being there.
              </p>
            </div>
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
                Related Anniversary Gift Guides
              </h2>

              <div className="space-y-4">
                {allGiftGuideLinks.map((link) => (
                  <Link key={link.href} href={link.href} className="group flex items-center justify-between p-5 bg-gray-50 rounded-[20px] border border-gray-100 hover:border-rose-200 hover:shadow-md transition-shadow">
                    <span className="text-lg font-semibold text-gray-900 group-hover:text-rose-700 transition-colors">{link.label}</span>
                    <span className="text-rose-600 group-hover:translate-x-1 transition-transform">→</span>
                  </Link>
                ))}
              </div>
              <div className="mt-8">
                <Link href="/gifts" className="inline-flex items-center gap-2 text-sm font-semibold text-rose-700 hover:text-rose-900">
                  View All Gift Guides →
                </Link>
              </div>
            </div>

            {/* FAQ */}
            <div id="AnniversaryFAQs">
              <p className="uppercase tracking-[0.4em] text-xs md:text-sm text-rose-600 font-semibold mb-5">
                FAQ
              </p>
              <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-gray-900 leading-[1.05] mb-10">
                Frequently Asked Questions About Anniversary Gifts
              </h2>

              <div className="space-y-3">
                <details className="group rounded-[20px] bg-gray-50 p-5 cursor-pointer border border-gray-100">
                  <summary className="flex items-center justify-between text-base font-semibold text-gray-900">
                    What is a good anniversary gift?
                    <span className="text-rose-600 group-open:rotate-45 transition-transform text-xl">+</span>
                  </summary>
                  <div className="mt-3 text-gray-600 leading-relaxed text-sm">
                    A good anniversary gift reflects your shared story, matches the relationship, and feels personal through a note, keepsake, experience, or thoughtful presentation.
                  </div>
                </details>

                <details className="group rounded-[20px] bg-gray-50 p-5 cursor-pointer border border-gray-100">
                  <summary className="flex items-center justify-between text-base font-semibold text-gray-900">
                    What are the best anniversary gifts for a wife?
                    <span className="text-rose-600 group-open:rotate-45 transition-transform text-xl">+</span>
                  </summary>
                  <div className="mt-3 text-gray-600 leading-relaxed text-sm">
                    For a wife, meaningful anniversary gifts often include jewelry, personalized keepsakes, romantic dinners, a custom photo book, or a thoughtful experience that reflects her style and your shared memories.
                  </div>
                </details>

                <details className="group rounded-[20px] bg-gray-50 p-5 cursor-pointer border border-gray-100">
                  <summary className="flex items-center justify-between text-base font-semibold text-gray-900">
                    What are the best anniversary gifts for a husband?
                    <span className="text-rose-600 group-open:rotate-45 transition-transform text-xl">+</span>
                  </summary>
                  <div className="mt-3 text-gray-600 leading-relaxed text-sm">
                    For a husband, thoughtful anniversary gifts can include premium accessories, a watch, a couples experience, a personalized keepsake, or a gift paired with a handwritten note about why he matters to you.
                  </div>
                </details>

                <details className="group rounded-[20px] bg-gray-50 p-5 cursor-pointer border border-gray-100">
                  <summary className="flex items-center justify-between text-base font-semibold text-gray-900">
                    What is a good first anniversary gift?
                    <span className="text-rose-600 group-open:rotate-45 transition-transform text-xl">+</span>
                  </summary>
                  <div className="mt-3 text-gray-600 leading-relaxed text-sm">
                    A good first anniversary gift celebrates your first year together with a meaningful keepsake such as a custom illustration, a love letter book, a paper-themed keepsake, or a date night experience.
                  </div>
                </details>

                <details className="group rounded-[20px] bg-gray-50 p-5 cursor-pointer border border-gray-100">
                  <summary className="flex items-center justify-between text-base font-semibold text-gray-900">
                    What are some romantic anniversary gift ideas?
                    <span className="text-rose-600 group-open:rotate-45 transition-transform text-xl">+</span>
                  </summary>
                  <div className="mt-3 text-gray-600 leading-relaxed text-sm">
                    Romantic anniversary gift ideas include handwritten love letters, personalized star maps, custom photo books, jewelry, romantic dinners, couples spa days, weekend getaways, and surprise experiences.
                  </div>
                </details>

                <details className="group rounded-[20px] bg-gray-50 p-5 cursor-pointer border border-gray-100">
                  <summary className="flex items-center justify-between text-base font-semibold text-gray-900">
                    What is a good personalized anniversary gift?
                    <span className="text-rose-600 group-open:rotate-45 transition-transform text-xl">+</span>
                  </summary>
                  <div className="mt-3 text-gray-600 leading-relaxed text-sm">
                    A good personalized anniversary gift turns a shared memory into a keepsake through a star map, a custom print, a photo book, engraved jewelry, a memory box, or a personalized letter.
                  </div>
                </details>

                <details className="group rounded-[20px] bg-gray-50 p-5 cursor-pointer border border-gray-100">
                  <summary className="flex items-center justify-between text-base font-semibold text-gray-900">
                    How much should I spend on an anniversary gift?
                    <span className="text-rose-600 group-open:rotate-45 transition-transform text-xl">+</span>
                  </summary>
                  <div className="mt-3 text-gray-600 leading-relaxed text-sm">
                    Spend what feels comfortable for your budget. A meaningful gift can be affordable or premium as long as the message, personalization, and presentation show that you understand your partner.
                  </div>
                </details>

                <details className="group rounded-[20px] bg-gray-50 p-5 cursor-pointer border border-gray-100">
                  <summary className="flex items-center justify-between text-base font-semibold text-gray-900">
                    Should I choose an experience or physical anniversary gift?
                    <span className="text-rose-600 group-open:rotate-45 transition-transform text-xl">+</span>
                  </summary>
                  <div className="mt-3 text-gray-600 leading-relaxed text-sm">
                    If your partner values memories, choose an experience such as a romantic dinner, getaway, or couples spa day. If they value keepsakes, choose a physical gift that can be personalized and displayed.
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
      {/* STICKY MOBILE CTA                        */}
      {/* ─────────────────────────────────────── */}
      <div className="fixed inset-x-0 bottom-0 z-50 md:hidden bg-white/95 border-t border-gray-200 px-4 py-3 shadow-2xl">
        <Link
          href="#TopAnniversaryGifts"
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