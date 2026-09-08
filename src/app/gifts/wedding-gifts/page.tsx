import { Metadata } from 'next'
import Link from 'next/link';

import { ExpandedGiftCards } from '@/components/gifts/wedding-gifts/ExpandedGiftCards';
import { BuyingGuideSection } from '@/components/gifts/wedding-gifts/BuyingGuideSection';
import { ComparisonTableSection } from '@/components/gifts/wedding-gifts/ComparisonTableSection';
import { DecisionTreeSection } from '@/components/gifts/wedding-gifts/DecisionTreeSection';
import { EEATSection } from '@/components/gifts/wedding-gifts/EEATSection';
import { LongTailBudgetSection } from '@/components/gifts/wedding-gifts/LongTailBudgetSection';
import { LongTailSearchSection } from '@/components/gifts/wedding-gifts/LongTailSearchSection';
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';
import {
  bestWeddingGifts,
  buyingGuideSections,
  comparisonGifts,
  decisionTree,
  longTailBudgetSections,
  longTailSearchSections,
  evolvedNewlywedSections,
  editorialOpinions,
  editorialExtraContent,
  explanatoryContextSections,
} from '@/data/wedding-gifts/data';

export const metadata: Metadata = {
  title:"Best Wedding Gifts (2026) | 101 Luxury Ideas | LoveVerse",
  description:
    'Discover the best wedding gifts for newlyweds, couples, friends, and family. Explore personalized keepsakes, luxury wedding gifts, registry favorites, experience gifts, and meaningful ideas that celebrate a lifetime of love.',
  keywords:
    'best wedding gifts, wedding gifts 2026, wedding gifts for newlyweds, luxury wedding gifts, personalized wedding gifts, wedding registry gifts, wedding keepsakes, wedding experience gifts',
  openGraph: {
    url: "https://www.myloveverse.com/gifts/wedding-gifts",
    title: 'Best Wedding Gifts (2026): 101 Thoughtful, Luxury & Meaningful Ideas For Newlyweds | LoveVerse',
    description:
      'Discover the best wedding gifts for newlyweds, couples, friends, and family. Explore personalized keepsakes, luxury wedding gifts, registry favorites, experience gifts, and meaningful ideas that celebrate a lifetime of love.',
  
   siteName: 'LoveVerse',
    images: [
      {
        url: "/og/gifts.jpg",
        width: 1200,
        height: 630,
        alt: 'LoveVerse Wedding Gift Collection',
      },
    ],
    type: 'website',
    },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Wedding Gifts — LoveVerse',
    description:
      'Explore the strongest wedding gift ideas for newlyweds and couples. From luxury experiences to personalized keepsakes, find the perfect gift for every relationship and budget.',
  },
  alternates: {
    canonical: 'https://www.myloveverse.com/gifts/wedding-gifts',
  },
};

const shopByCollections = [
  {
    title: 'Luxury Gifts',
    href: '/gifts/luxury-romantic-gifts',
    gradient: 'from-amber-900/90 to-stone-900/90',
    description: 'Premium, handcrafted & unforgettable',
  },
  {
    title: 'Personalized Gifts',
    href: '/gifts/personalized-romantic-gifts',
    gradient: 'from-rose-900/90 to-slate-900/90',
    description: 'Made uniquely for them',
  },
  {
    title: 'Experience Gifts',
    href: '/gifts/experience-gifts-for-couples',
    gradient: 'from-emerald-900/90 to-slate-900/90',
    description: 'Moments that become memories',
  },
  {
    title: 'Keepsakes',
    href: '#wedding-keepsakes',
    gradient: 'from-indigo-900/90 to-slate-900/90',
    description: 'Treasures for a lifetime',
  },
  {
    title: 'Travel Gifts',
    href: '/travel',
    gradient: 'from-blue-900/90 to-slate-900/90',
    description: 'Adventures to share',
  },
  {
    title: 'Registry Favorites',
    href: '#wedding-registry-gifts',
    gradient: 'from-violet-900/90 to-slate-900/90',
    description: 'Beautifully curated essentials',
  },
];

const editorPicks = [
  {
    title: 'Best Overall',
    item: 'Wedding Memory Box',
    description:
      'A beautiful box that collects vows, photos, first notes, and keepsakes from the wedding and the first year together.',
    gradient: 'from-amber-700 via-amber-800 to-stone-900',
  },
  {
    title: 'Best Luxury',
    item: 'Private Honeymoon Upgrade',
    description:
      'Surprise the couple with a luxury upgrade that makes the first trip as newlyweds feel unforgettable and indulgent.',
    gradient: 'from-yellow-700 via-amber-800 to-stone-900',
  },
  {
    title: 'Best Personalized',
    item: 'Custom Vows Book',
    description:
      'A handcrafted book for their vows, promises, and love notes that becomes a wedding day heirloom they can revisit forever.',
    gradient: 'from-rose-700 via-pink-800 to-stone-900',
  },
  {
    title: 'Best Experience',
    item: 'Wine Tasting Escape',
    description:
      'A private tasting, vineyard stay, or culinary experience that turns a gift into a memory they share long after the vows.',
    gradient: 'from-emerald-700 via-teal-800 to-stone-900',
  },
];

const luxuryEditorial = [
  'Luxury wedding gifting is not defined by price tags. It is defined by the intention behind the choice, the quality of the craftsmanship, the story it carries, and the permanence it promises.',
  'At LoveVerse, luxury begins with a story. It begins with a gift that feels like a response to the life the couple is creating together — not a generic present, but a carefully chosen object or experience that honors the people they are and the future they want.',
];

const personalGiftsList = [
  'Custom Name Art',
  'Wedding Coordinates',
  'Photo Books',
  'Custom Vows Book',
  'Wedding Star Map',
  'Custom Song Plaque',
];

const experienceGiftsList = [
  'Weekend Escape',
  'Spa Retreat',
  'Wine Tasting',
  'Private Dinner',
  'Cooking Class',
  'Travel Experience',
];

const personalitySections = [
  { title: 'Romantic Couples', items: ['Love Letters', 'Couples Journal', 'Candlelit Dinner', 'Custom Keepsake'] },
  { title: 'Travel Couples', items: ['Travel Voucher', 'Destination Guidebook', 'Passport Photo Album', 'Weekend Escape'] },
  { title: 'Food Lovers', items: ['Private Chef Experience', 'Wine Tasting', 'Cooking Class', 'Gourmet Gift Basket'] },
  { title: 'Luxury Lovers', items: ['Designer Home Decor', 'Fine Jewelry', 'Private Resort Stay', 'Custom Artwork'] },
  { title: 'Creative Couples', items: ['Custom Art', 'Photo Story Book', 'Personalized Workshop', 'Keepsake Box'] },
  { title: 'Adventure Couples', items: ['Hiking Retreat', 'Hot Air Balloon', 'Outdoor Escape', 'Experience Voucher'] },
];

const relationshipSections = [
  { title: 'Wedding Gift For Sister', items: ['Personalized Jewelry', 'Memory Book', 'Spa Experience', 'Custom Portrait'] },
  { title: 'Wedding Gift For Brother', items: ['Whiskey Set', 'Adventure Experience', 'Custom Watch Box', 'Memory Journal'] },
  { title: 'Wedding Gift For Best Friend', items: ['Experience Day', 'Photo Keepsake', 'Custom Playlist', 'Personalized Gift'] },
  { title: 'Wedding Gift For Daughter', items: ['Heirloom Keepsake', 'Love Letter Collection', 'Custom Artwork', 'Memory Chest'] },
  { title: 'Wedding Gift For Son', items: ['Luxury Accessory', 'Adventure Experience', 'Personalized Keepsake', 'Family Memory Book'] },
];

const relationshipLengthSections = [
  { title: 'After 1 Year', items: ['First Anniversary Album', 'Personalized Map', 'Couples Journal', 'Engraved Wine Glasses'] },
  { title: 'After 5 Years', items: ['Luxury Weekend Escape', 'Custom Portrait', 'Renewal Vow Set', 'Keepsake Chest'] },
  { title: 'After 10 Years', items: ['Fine Jewelry', 'Private Chef Dinner', 'Travel Experience', 'Heirloom Watch'] },
  { title: 'After 25 Years', items: ['Luxury Resort Stay', 'Gold Anniversary Gift', 'Family Memory Book', 'Custom Artwork'] },
];

const zodiacSections = [
  { title: 'Aries Couples', items: ['Adventure Voucher', 'Experience Gift', 'Bold Artwork', 'Weekend Escape'] },
  { title: 'Taurus Couples', items: ['Luxury Home Decor', 'Fine Wine', 'Spa Retreat', 'Gourmet Basket'] },
  { title: 'Gemini Couples', items: ['Date Night Set', 'Experience Pass', 'Subscription Box', 'Travel Voucher'] },
  { title: 'Cancer Couples', items: ['Keepsake Box', 'Photo Album', 'Home Decor', 'Memory Chest'] },
];

const professionSections = [
  { title: 'For Doctors', items: ['Luxury Spa Retreat', 'Weekend Escape', 'Fine Watch', 'Private Dinner'] },
  { title: 'For Engineers', items: ['Custom Artwork', 'Travel Experience', 'Smart Home Gift', 'Unique Keepsake'] },
  { title: 'For Teachers', items: ['Personalized Journal', 'Classroom Memory Book', 'Relaxation Set', 'Experience Voucher'] },
  { title: 'For Entrepreneurs', items: ['Luxury Accessory', 'Retreat Experience', 'Custom Planner', 'Networking Dinner'] },
];

const weddingStories = [
  {
    title: 'The Album They Open Every Anniversary',
    paragraphs: [
      'They kept the album on the coffee table through every move, every milestone, and eventually every new home. Each page became a touchstone — the dress rehearsal dinner, the rooftop toast, the first kiss beneath the oak tree.',
      'A wedding gift like a custom photo book or memory album becomes more than a collection of images. It becomes a shared archive of a relationship, one that can be rediscovered in quiet mornings, loud celebrations, and the moments in between.',
    ],
  },
  {
    title: 'The Letter They Saved For Ten Years',
    paragraphs: [
      'She placed the letter in a brass envelope box and sealed it with the promise, "Open on our tenth anniversary." On the tenth year, they opened the letter together — the same words she had written from the heart when love felt young and wild.',
      'A written gift can become part of a couple\'s private language. The power of a wedding letter set or anniversary collection is that it is both intimate and timeless.',
    ],
  },
  {
    title: 'The Gift That Became A Family Tradition',
    paragraphs: [
      'They received a set of engraved wine glasses from one of their oldest friends. The first time they used the glasses, they agreed to save them for every anniversary dinner. Suddenly the glasses were the anchor for a new ritual.',
      'Years later, the wine glasses sat on a shelf in their kitchen, and their children knew exactly which glasses were for "grown-up toasts." The simple gift had become more than an object; it had become a family ritual.',
    ],
  },
  {
    title: 'The Keepsake Box Their Children Found',
    paragraphs: [
      'The box lived on a shelf for years, mostly unopened. Inside were dried flowers from the bouquet, a handwritten copy of the vows, a pressed invitation, and a small note about the honeymoon destination.',
      'A keepsake gift can become part of a family narrative. It is not only an item for two people; it can be a piece of family lore that is discovered by the next generation.',
    ],
  },
];

const timelineEvents = [
  {
    stage: 'Wedding Day',
    description:
      'Choose a gift that marks the beginning of their marriage with elegance and intention. A wedding day gift should feel celebratory and timeless.',
  },
  {
    stage: '1 Month',
    description:
      'At one month, gifts that help new routines feel warm and connected are best. Think cozy rituals and practical items that support their first weeks together.',
  },
  {
    stage: '6 Months',
    description:
      'By six months, the couple has settled into life together. A gift that honors the rhythms they have created can feel especially thoughtful.',
  },
  {
    stage: 'First Anniversary',
    description:
      'The first anniversary is a milestone gift opportunity. Choose something that honors the year they built while looking ahead to future chapters.',
  },
];

const peopleAlsoAsk = [
  {
    question: 'What are the best wedding gifts for newlyweds?',
    answer:
      'The best wedding gifts are thoughtful, personalized, and useful. Choose items that support their new home, celebrate their love story, or create lasting memories.',
  },
  {
    question: 'Should I give cash or a gift at a wedding?',
    answer:
      'Cash is always welcome, but a curated gift can feel more personal. If you choose an item, make it meaningful and aligned with the couple\'s style and life stage.',
  },
  {
    question: 'What is a luxury wedding gift?',
    answer:
      'Luxury wedding gifts blend quality, rarity, and meaning. Think private experiences, designer decor, fine jewelry, or bespoke keepsakes that feel unforgettable.',
  },
  {
    question: 'How do I choose a wedding gift for the couple?',
    answer:
      'Start with their registry, then add a personalized touch. Consider their home, travel plans, relationship rituals, and the life they are building together.',
  },
];

const faqItems = [
  {
    question: 'Is it okay to give a personalized gift for a wedding?',
    answer:
      'Yes. Personalized gifts are often the most memorable because they feel unique and intentional. Choose a keepsake, artwork, or experience that reflects the couple\'s story.',
  },
  {
    question: 'What should I buy for a couple who already has everything?',
    answer:
      'Choose experiences, luxury moments, or curated keepsakes. A custom artwork, private dinner, or memory box will feel special even if they already own many possessions.',
  },
  {
    question: 'How can I make a wedding gift feel more meaningful?',
    answer:
      'Add written notes, choose something that ties to a shared memory, or select a gift that supports their future together. The meaning often comes from why you chose it, not how much you spent.',
  },
  {
    question: 'Can wedding gifts be experience-based?',
    answer:
      'Absolutely. Experience gifts are some of the most cherished because they become memories. A retreat, dinner, class, or adventure can be a powerful way to celebrate love.',
  },
];

const trendingGiftIdeas2026 = [
  'Smart Home Registry Bundle',
  'Sustainable Luxury Gift Set',
  'Personalized Wedding NFT Art',
  'Curated Date Night Subscription',
  'Luxury Honeymoon Fund Contribution',
  'Custom Wedding Documentary',
  'AI-Generated Couple Portrait',
  'Experience Box Subscription',
];

const schemaData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.myloveverse.com/gifts/wedding-gifts',
      'url': 'https://www.myloveverse.com/gifts/wedding-gifts',
      'name': 'Best Wedding Gifts (2026): 101 Thoughtful, Luxury & Meaningful Ideas For Newlyweds',
      'description':
        'Discover the best wedding gifts for newlyweds, couples, friends, and family. Explore personalized keepsakes, luxury wedding gifts, registry favorites, experience gifts, and meaningful ideas that celebrate a lifetime of love.',
      'publisher': {
        '@type': 'Organization',
        'name': 'LoveVerse',
      },
    },
    {
      '@type': 'Organization',
      'name': 'LoveVerse',
      'url': 'https://www.myloveverse.com',
    },
    {
      '@type': 'BreadcrumbList',
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://www.myloveverse.com/' },
        { '@type': 'ListItem', 'position': 2, 'name': 'Gifts', 'item': 'https://www.myloveverse.com/gifts' },
        { '@type': 'ListItem', 'position': 3, 'name': 'Wedding Gifts', 'item': 'https://www.myloveverse.com/gifts/wedding-gifts' },
      ],
    },
    {
      '@type': 'FAQPage',
      'mainEntity': faqItems.map((item) => ({
        '@type': 'Question',
        'name': item.question,
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': item.answer,
        },
      })),
    },
    {
      '@type': 'ItemList',
      'itemListElement': bestWeddingGifts.map((gift, index) => ({
        '@type': 'ListItem',
        'position': index + 1,
        'name': gift.name,
      })),
    },
    {
      '@type': 'Article',
      'headline': 'Best Wedding Gifts (2026): 101 Thoughtful, Luxury & Meaningful Ideas For Newlyweds',
      'description': 'Discover the best wedding gifts for newlyweds, couples, friends, and family. Explore personalized keepsakes, luxury wedding gifts, registry favorites, experience gifts, and meaningful ideas that celebrate a lifetime of love.',
      'author': { '@type': 'Person', 'name': 'LoveVerse Editorial Team' },
      'publisher': { '@type': 'Organization', 'name': 'LoveVerse' },
      'datePublished': '2026-06-07',
      'dateModified': '2026-06-07',
    },
  ],
};

const relatedGuides = [
  { label: 'Gifts For Wife', href: '/gifts/gifts-for-wife' },
  { label: 'Luxury Romantic Gifts', href: '/gifts/luxury-romantic-gifts' },
  { label: 'Personalized Romantic Gifts', href: '/gifts/personalized-romantic-gifts' },
  { label: 'Proposal Gifts', href: '/gifts/proposal-gifts' },
  { label: 'Soulmate Gifts', href: '/gifts/soulmate-gifts' },
  { label: 'Honeymoon Guides', href: '/travel' },
  { label: 'Gifts For Girlfriend', href: '/gifts/gifts-for-girlfriend' },
  { label: 'Gifts For Boyfriend', href: '/gifts/gifts-for-boyfriend' },
];

export default function WeddingGiftsPage() {
  return (
    <main className="bg-white">
      {/* ===== LUXURY EDITORIAL HERO ===== */}
      <section className="relative min-h-[85vh] flex items-center bg-black/60">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-stone-950 to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(212,175,55,0.08),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(212,175,55,0.05),transparent_50%)]" />

        {/* Subtle pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(0deg, transparent 24%, rgba(212, 175, 55, 0.3) 25%, rgba(212, 175, 55, 0.3) 26%, transparent 27%, transparent 74%, rgba(212, 175, 55, 0.3) 75%, rgba(212, 175, 55, 0.3) 76%, transparent 77%, transparent)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-6xl">
            {/* Gold badge */}
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="h-px w-8 bg-amber-400/60" />
              <span className="text-xs uppercase tracking-[0.35em] text-amber-400/80 font-medium">
                Luxury Wedding Gifts
              </span>
              <span className="h-px w-8 bg-amber-400/60" />
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-tight text-white leading-[1.05]">
              A Curated Collection Of
              <br />
              <span className="font-semibold text-amber-400">101 Timeless</span>
              <br />
              Wedding Gifts
            </h1>

            <p className="mt-8 text-lg sm:text-xl leading-relaxed text-stone-300 max-w-xl font-light">
              Meaningful keepsakes,
              <br />
              luxury experiences,
              <br />
              and unforgettable gifts
              <br />
              for newlyweds.
            </p>

            <div className="mt-10 flex flex-wrap gap-4 items-center">
              <Link
                href="#featured-collections"
                className="group inline-flex items-center gap-3 rounded-full border border-amber-400/40 bg-amber-400/10 px-10 py-4 text-sm font-semibold text-amber-300 backdrop-blur-sm transition-all hover:bg-amber-400/20 hover:border-amber-400/60"
              >
                <span className="inline-block w-5 h-px bg-amber-400/60 group-hover:w-8 transition-all" />
                Explore Gifts
              </Link>

              {/* Elegant badges */}
              <div className="flex flex-wrap gap-3 ml-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-xs font-medium tracking-wide text-stone-400 backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400/60" />
                  Luxury Picks
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-xs font-medium tracking-wide text-stone-400 backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400/60" />
                  Editor Curated
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-xs font-medium tracking-wide text-stone-400 backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400/60" />
                  Updated 2026
                </span>
              </div>
            </div>
          </div>

          {/* Decorative line */}
          <div className="mt-16 max-w-sm">
            <div className="h-px bg-gradient-to-r from-amber-400/40 via-amber-400/20 to-transparent" />
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* ===== SHOP BY COLLECTION ===== */}
      <section id="featured-collections" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.35em] text-amber-600 font-medium">Shop By Collection</p>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950">
              Curated Collections
            </h2>
            <p className="mt-4 max-w-6xl text-stone-600 text-lg leading-relaxed">
              Browse our most-loved wedding gift collections, each crafted with intention and meaning.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shopByCollections.map((collection) => (
              <Link
                key={collection.title}
                href={collection.href}
                className="group relative overflow-hidden rounded-[32px] aspect-[4/5] block"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${collection.gradient} transition-transform duration-700 group-hover:scale-105`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06),transparent_50%)]" />

                <div className="relative z-10 flex flex-col justify-end h-full p-8">
                  <div className="mb-3">
                    <span className="inline-block h-px w-10 bg-amber-400/60" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">{collection.title}</h3>
                  <p className="mt-2 text-sm text-stone-300/90 font-light">{collection.description}</p>
                  <div className="mt-6 flex items-center gap-2 text-amber-400 text-sm font-medium transition-all group-hover:gap-4">
                    <span>Explore</span>
                    <span className="text-lg">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EDITOR'S CHOICE - LARGE CARDS ===== */}
      <section className="bg-stone-950 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-amber-400/60" />
              <span className="text-xs uppercase tracking-[0.35em] text-amber-400/80 font-medium">
                Editor's Choice
              </span>
            </div>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              The gifts our editors believe become stories.
            </h2>
            <p className="mt-4 max-w-6xl text-stone-400 text-lg font-light">
              These are wedding gifts chosen for their lasting meaning, emotional impact, and the way they become part
              of a couple's first married traditions.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            {editorPicks.map((pick) => (
              <div
                key={pick.item}
                className="relative overflow-hidden rounded-[32px] aspect-[4/5] group"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${pick.gradient} transition-transform duration-700 group-hover:scale-105`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.08),transparent_50%)]" />

                {/* Decorative gold line */}
                <div className="absolute top-8 left-8 right-8">
                  <div className="h-px bg-gradient-to-r from-amber-400/40 to-transparent" />
                </div>

                <div className="relative z-10 flex flex-col justify-end h-full p-8">
                  <div className="mb-3">
                    <span className="inline-block text-[10px] uppercase tracking-[0.35em] text-amber-400/70 font-medium">
                      {pick.title}
                    </span>
                  </div>
                  <h3 className="text-3xl font-bold text-white">{pick.item}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone-300/90">{pick.description}</p>
                  <div className="mt-6 flex items-center gap-2 text-amber-400 text-sm font-medium">
                    <span>Discover</span>
                    <span className="text-lg">→</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EXPANDED BEST WEDDING GIFTS (with decision-support) ===== */}
      <ExpandedGiftCards
        id="best-wedding-gifts"
        gifts={bestWeddingGifts}
        badge="Best Wedding Gifts"
        title="The strongest wedding gifts for every couple"
        subtitle="These gifts are chosen for their balance of romance, practicality, and long-term significance. Each includes guidance on who it is best for, what budget fits, and how to choose."
      />

      {/* ===== COMPARISON TABLE ===== */}
      <ComparisonTableSection gifts={comparisonGifts} />

      {/* ===== DECISION TREE / GIFT CHOOSER ===== */}
      <DecisionTreeSection tree={decisionTree} />

      {/* ===== WEDDING GIFTS FOR NEWLYWEDS (with expanded guidance) ===== */}
      <section id="wedding-gifts-for-newlyweds" className="bg-stone-50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.35em] text-amber-600 font-medium">Wedding Gifts For Newlyweds</p>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950">
              Life after the wedding
            </h2>
            <p className="mt-4 max-w-6xl text-stone-600 text-lg leading-relaxed">
              Newlyweds are writing their first pages together. The right gift helps them build the rituals, spaces,
              and traditions that make their new life feel grounded and deeply personal.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {evolvedNewlywedSections.map((section) => (
              <div
                key={section.title}
                className="group rounded-[32px] border border-stone-200 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-300/40 hover:shadow-lg"
              >
                <span className="inline-block text-3xl mb-4">{section.icon}</span>
                <h3 className="text-2xl font-bold text-slate-950">{section.title}</h3>
                <p className="mt-3 text-stone-600 leading-relaxed">{section.description}</p>
                <p className="mt-3 text-sm text-amber-700 italic">{section.guidance}</p>
                <div className="mt-6 flex items-center gap-2 text-amber-600 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Explore gifts for {section.title.toLowerCase()}</span>
                  <span>→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BUYING GUIDE (mistakes, etiquette, budget, etc.) ===== */}
      <BuyingGuideSection
        id="wedding-gift-buying-guide"
        sections={buyingGuideSections}
        title="Wedding Gift Buying Guide"
        subtitle="Practical advice on gift etiquette, common mistakes, how much to spend, and when to choose cash over a physical gift."
      />

      {/* ===== EDITORIAL OPINIONS ===== */}
      <section className="bg-stone-950 border-t border-white/5 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-3 mb-8">
            <span className="h-px w-8 bg-amber-400/60" />
            <span className="text-xs uppercase tracking-[0.35em] text-amber-400/80 font-medium">
              Our Honest Take
            </span>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {editorialOpinions.map((opinion) => (
              <div
                key={opinion.category}
                className="rounded-[32px] bg-white/5 border border-white/10 p-8 backdrop-blur-sm"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-white">{opinion.category}</h3>
                  <span className="text-amber-400 text-sm">{opinion.rating}</span>
                </div>
                <p className="text-stone-400 leading-relaxed text-sm italic">
                  &ldquo;{opinion.verdict}&rdquo;
                </p>
              </div>
            ))}
          </div>

          {/* Overall editorial verdict */}
          <div className="mt-10 rounded-[32px] bg-amber-400/5 border border-amber-400/20 p-10 text-center">
            <span className="inline-block text-5xl text-amber-400/30 font-serif mb-4">"</span>
            <p className="text-2xl font-light leading-relaxed text-white max-w-4xl mx-auto -mt-4">
              {editorialExtraContent.overallVerdict}
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-amber-400/40" />
              <span className="text-xs uppercase tracking-[0.35em] text-amber-400/60">LoveVerse Editorial Team</span>
              <span className="h-px w-8 bg-amber-400/40" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== EXPLANATORY CONTEXT SECTIONS (before list-heavy sections) ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.35em] text-amber-600 font-medium">How To Choose</p>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950">
              Choosing the Right Wedding Gift
            </h2>
            <p className="mt-4 max-w-6xl text-stone-600 text-lg leading-relaxed">
              Considerations that go beyond the price tag — personality, relationship length, shared values, and lifestyle all matter.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {explanatoryContextSections.map((section) => (
              <article
                key={section.title}
                className="rounded-[32px] border border-stone-200 bg-white p-8 shadow-sm"
              >
                <h3 className="text-xl font-bold text-slate-950 mb-4">{section.title}</h3>
                <p className="text-stone-600 leading-relaxed text-sm">{section.content}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PERSONALIZED GIFTS ===== */}
      <section id="personalized-wedding-gifts" className="py-20 px-4 sm:px-6 lg:px-8 bg-stone-50">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-6xl mb-12">
            <p className="text-xs uppercase tracking-[0.35em] text-amber-600 font-medium">Personalized</p>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950">Personalized Wedding Gifts</h2>
            <p className="mt-4 text-stone-600 text-lg leading-relaxed">
              Personalized gifts show that you chose something with the couple in mind. They become a favorite because
              they are unique to the people receiving them.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {personalGiftsList.map((item) => (
              <div
                key={item}
                className="group rounded-3xl border border-stone-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-300/40 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="text-base font-semibold text-slate-900">{item}</span>
                  <span className="text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <Link
              href="/gifts/personalized-romantic-gifts"
              className="inline-flex items-center gap-2 text-amber-600 font-medium transition-all hover:gap-4"
            >
              Explore personalized romantic gifts <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== EXPERIENCE GIFTS ===== */}
      <section id="wedding-experience-gifts" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-6xl mb-12">
            <p className="text-xs uppercase tracking-[0.35em] text-amber-600 font-medium">Experiences</p>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950">Wedding Experience Gifts</h2>
            <p className="mt-4 text-stone-600 text-lg leading-relaxed">
              Experience gifts become memories instead of simply things. Perfect for couples who value connection more
              than clutter.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {experienceGiftsList.map((item) => (
              <div
                key={item}
                className="group rounded-3xl border border-stone-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-300/40 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="text-base font-semibold text-slate-900">{item}</span>
                  <span className="text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== NEW: LONG-TAIL BUDGET SECTIONS ===== */}
      <LongTailBudgetSection sections={longTailBudgetSections} />

      {/* ===== NEW: LONG-TAIL SEARCH SECTIONS ===== */}
      <LongTailSearchSection sections={longTailSearchSections} />

      {/* ===== BY PERSONALITY ===== */}
      <section id="wedding-gifts-by-personality" className="py-20 px-4 sm:px-6 lg:px-8 bg-stone-50">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.35em] text-amber-600 font-medium">By Personality</p>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950">Wedding Gifts By Personality</h2>
            <p className="mt-4 max-w-6xl text-stone-600 text-lg leading-relaxed">
              Match the gift to the couple's personality for a more meaningful and memorable choice. A romantic couple
              values different things than an adventure-seeking pair.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {personalitySections.map((section) => (
              <article
                key={section.title}
                className="group rounded-3xl border border-stone-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-300/40 hover:shadow-lg"
              >
                <h3 className="text-xl font-semibold text-slate-950">{section.title}</h3>
                <ul className="mt-4 space-y-2">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-stone-600 text-sm">
                      <span className="h-1 w-1 rounded-full bg-amber-400/60" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BY RELATIONSHIP ===== */}
      <section id="wedding-gifts-by-relationship" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.35em] text-amber-600 font-medium">By Relationship</p>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950">Wedding Gifts By Relationship</h2>
            <p className="mt-4 max-w-6xl text-stone-600 text-lg leading-relaxed">
              Tailored ideas for every wedding role — from sister to son, best friend to family member.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {relationshipSections.map((section) => (
              <article
                key={section.title}
                className="group rounded-3xl border border-stone-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-300/40 hover:shadow-lg"
              >
                <h3 className="text-2xl font-semibold text-slate-950">{section.title}</h3>
                <ul className="mt-4 space-y-2">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-stone-600">
                      <span className="h-1 w-1 rounded-full bg-amber-400/60" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BY RELATIONSHIP LENGTH ===== */}
      <section className="bg-stone-50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.35em] text-amber-600 font-medium">By Length</p>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950">Wedding Gifts By Relationship Length</h2>
            <p className="mt-4 max-w-6xl text-stone-600 text-lg leading-relaxed">
              Find the perfect gift for couples celebrating milestones at every stage of their relationship.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relationshipLengthSections.map((section) => (
              <article
                key={section.title}
                className="group rounded-3xl border border-stone-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-300/40 hover:shadow-lg"
              >
                <h3 className="text-xl font-semibold text-slate-950">{section.title}</h3>
                <ul className="mt-4 space-y-2">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-stone-600 text-sm">
                      <span className="h-1 w-1 rounded-full bg-amber-400/60" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BY ZODIAC SIGN ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.35em] text-amber-600 font-medium">By Zodiac</p>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950">Wedding Gifts By Zodiac Sign</h2>
            <p className="mt-4 max-w-6xl text-stone-600 text-lg leading-relaxed">
              Find gifts that align with the couple's zodiac signs for a uniquely personal touch.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {zodiacSections.map((section) => (
              <article
                key={section.title}
                className="group rounded-3xl border border-stone-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-300/40 hover:shadow-lg"
              >
                <h3 className="text-xl font-semibold text-slate-950">{section.title}</h3>
                <ul className="mt-4 space-y-2">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-stone-600 text-sm">
                      <span className="h-1 w-1 rounded-full bg-amber-400/60" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BY PROFESSION ===== */}
      <section className="bg-stone-50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.35em] text-amber-600 font-medium">By Profession</p>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950">Wedding Gifts By Profession</h2>
            <p className="mt-4 max-w-6xl text-stone-600 text-lg leading-relaxed">
              Gifts tailored to the couple's professional lives — thoughtful picks for doctors, engineers, teachers, and entrepreneurs.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {professionSections.map((section) => (
              <article
                key={section.title}
                className="group rounded-3xl border border-stone-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-300/40 hover:shadow-lg"
              >
                <h3 className="text-xl font-semibold text-slate-950">{section.title}</h3>
                <ul className="mt-4 space-y-2">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-stone-600 text-sm">
                      <span className="h-1 w-1 rounded-full bg-amber-400/60" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TRENDING WEDDING GIFTS 2026 ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.35em] text-amber-600 font-medium">Trending 2026</p>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950">
              Trending Wedding Gifts 2026
            </h2>
            <p className="mt-4 max-w-6xl text-stone-600 text-lg leading-relaxed">
              The most sought-after wedding gifts this year, chosen for their freshness, innovation, and emotional impact.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trendingGiftIdeas2026.map((gift) => (
              <div
                key={gift}
                className="group rounded-2xl border border-stone-200 bg-white px-6 py-5 transition-all hover:-translate-y-1 hover:border-amber-300/50 hover:shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400/60 flex-shrink-0" />
                  <h3 className="text-sm font-medium text-slate-900">{gift}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== (Existing) LUXURY WEDDING GIFTS ===== */}
      <section id="luxury-wedding-gifts" className="bg-stone-950 py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-amber-400/60" />
                <span className="text-xs uppercase tracking-[0.35em] text-amber-400/80 font-medium">
                  Luxury Focus
                </span>
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                The Art Of Luxury
                <br />
                <span className="text-amber-400">Wedding Gifting</span>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-stone-400">
                Luxury is not about price. Luxury is about meaning, craftsmanship, story, and permanence.
              </p>
              <div className="mt-10 space-y-4">
                {luxuryEditorial.map((paragraph, index) => (
                  <p key={index} className="text-stone-300 leading-relaxed text-sm">
                    {paragraph}
                  </p>
                ))}
              </div>
              <Link
                href="/gifts/luxury-romantic-gifts"
                className="mt-10 inline-flex items-center gap-3 rounded-full border border-amber-400/30 bg-amber-400/10 px-8 py-4 text-sm font-semibold text-amber-300 backdrop-blur-sm transition-all hover:bg-amber-400/20"
              >
                <span className="inline-block w-5 h-px bg-amber-400/60" />
                Explore luxury wedding gifts
              </Link>
            </div>

            <div className="space-y-6">
              <div className="rounded-[32px] bg-white/5 border border-white/10 p-8 backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-white">Private Honeymoon Upgrade</h3>
                <p className="mt-3 text-stone-400">
                  A surprise travel experience that elevates their first married getaway into a once-in-a-lifetime memory.
                </p>
              </div>
              <div className="rounded-[32px] bg-white/5 border border-white/10 p-8 backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-white">Luxury Watch</h3>
                <p className="mt-3 text-stone-400">
                  An elegant timepiece created to mark a milestone and stay close for every anniversary.
                </p>
              </div>
              <div className="rounded-[32px] bg-white/5 border border-white/10 p-8 backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-white">Designer Home Decor</h3>
                <p className="mt-3 text-stone-400">
                  A statement piece that brings beauty and intention to the home they are building together.
                </p>
              </div>
              <div className="rounded-[32px] bg-white/5 border border-white/10 p-8 backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-white">Private Chef Experience</h3>
                <p className="mt-3 text-stone-400">
                  A meal curated with care, served in a setting designed for quiet celebration.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== QUOTE DIVIDER ===== */}
      <section className="bg-stone-950 border-t border-white/5 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <span className="inline-block text-6xl text-amber-400/30 font-serif">"</span>
          <blockquote className="mt-4 text-3xl sm:text-4xl font-light leading-tight text-white -mt-6">
            The best wedding gifts don't celebrate a single day. They celebrate a lifetime.
          </blockquote>
          <div className="mt-8 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-amber-400/40" />
            <span className="text-xs uppercase tracking-[0.35em] text-amber-400/60">LoveVerse</span>
            <span className="h-px w-8 bg-amber-400/40" />
          </div>
        </div>
      </section>

      {/* ===== LOVEVERSE WEDDING STORIES ===== */}
      <section id="loveverse-wedding-stories" className="bg-stone-50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.35em] text-amber-600 font-medium">Stories</p>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950">
              Real wedding gifts, real memories, real love
            </h2>
            <p className="mt-4 text-stone-600 text-lg leading-relaxed">
              These stories show how the right gift can become a tradition, a family artifact, and a memory the couple
              cherishes forever.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {weddingStories.map((story) => (
              <article
                key={story.title}
                className="group rounded-[32px] border border-stone-200 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-300/40 hover:shadow-lg"
              >
                <h3 className="text-2xl font-bold text-slate-950">{story.title}</h3>
                <div className="mt-6 space-y-4">
                  {story.paragraphs.map((paragraph, index) => (
                    <p key={index} className="text-stone-600 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FIRST YEAR TIMELINE ===== */}
      <section id="first-year-timeline" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-6xl mb-12">
            <p className="text-xs uppercase tracking-[0.35em] text-amber-600 font-medium">Timeline</p>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950">
              First Year Of Marriage Gift Timeline
            </h2>
            <p className="mt-4 text-stone-600 text-lg leading-relaxed">
              A wedding gift can be the first step in a year of thoughtful rituals. These ideas help you support the
              couple at milestones that matter.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {timelineEvents.map((event) => (
              <article
                key={event.stage}
                className="group rounded-3xl border border-stone-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-300/40 hover:shadow-lg"
              >
                <div className="flex items-center gap-4 mb-3">
                  <span className="h-2 w-2 rounded-full bg-amber-400" />
                  <h3 className="text-xl font-semibold text-slate-950">{event.stage}</h3>
                </div>
                <p className="text-stone-600 ml-6">{event.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PEOPLE ALSO ASK ===== */}
      <section className="bg-stone-50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.35em] text-amber-600 font-medium">People Also Ask</p>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950">Common questions wedding shoppers search for</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {peopleAlsoAsk.map((qa) => (
              <article
                key={qa.question}
                className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-xl font-semibold text-slate-950">{qa.question}</h3>
                <p className="mt-3 text-stone-600">{qa.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.35em] text-amber-600 font-medium">FAQ</p>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950">Wedding gift questions answered</h2>
          </div>
          <div className="space-y-6">
            {faqItems.map((item) => (
              <article
                key={item.question}
                className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-300/40"
              >
                <h3 className="text-xl font-semibold text-slate-950">{item.question}</h3>
                <p className="mt-3 text-stone-600">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EEAT SECTION ===== */}
      <EEATSection />

      {/* ===== RELATED GUIDES ===== */}
      <section id="related-guides" className="bg-stone-50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.35em] text-amber-600 font-medium">Related Guides</p>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950">Explore more LoveVerse gift guides</h2>
          </div>

          {/* Mobile: horizontal scroll, Desktop: grid */}
          <div className="overflow-x-auto whitespace-nowrap lg:overflow-visible lg:whitespace-normal pb-4 -mx-4 px-4 lg:px-0 lg:pb-0 lg:mx-0">
            <div className="inline-flex gap-3 lg:grid lg:grid-cols-2 xl:grid-cols-4">
              {relatedGuides.map((guide) => (
                <Link
                  key={guide.label}
                  href={guide.href}
                  className="group inline-flex items-center justify-between rounded-3xl border border-stone-200 bg-white px-6 py-5 text-base font-medium text-slate-900 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-300/50 hover:shadow-lg lg:w-auto whitespace-nowrap lg:whitespace-normal"
                >
                  <span>{guide.label}</span>
                  <span className="ml-3 text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="bg-stone-950 py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-3 mb-6 justify-center">
            <span className="h-px w-8 bg-amber-400/60" />
            <span className="text-xs uppercase tracking-[0.35em] text-amber-400/80 font-medium">
              Final CTA
            </span>
            <span className="h-px w-8 bg-amber-400/60" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-6xl mx-auto leading-tight">
            Give a wedding gift that feels timeless and unforgettable
          </h2>
          <p className="mx-auto mt-6 max-w-6xl text-lg leading-relaxed text-stone-400">
            Choose a gift that honors the couple's story, supports their new life together, and creates a memory the
            newlyweds will come back to for years.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/gifts/luxury-romantic-gifts"
              className="inline-flex items-center gap-3 rounded-full border border-amber-400/30 bg-amber-400/10 px-10 py-4 text-sm font-semibold text-amber-300 backdrop-blur-sm transition-all hover:bg-amber-400/20"
            >
              <span className="inline-block w-5 h-px bg-amber-400/60" />
              Shop Luxury Wedding Gifts
            </Link>
            <Link
              href="/gifts/personalized-romantic-gifts"
              className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-10 py-4 text-sm font-semibold text-stone-300 backdrop-blur-sm transition-all hover:bg-white/10"
            >
              Explore Personalized Gifts
            </Link>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
    
      {/* ═══ GIFT FINDER ═══ */}
      <GiftFinderBanner heading="Still Not Sure?" description="Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect wedding gift based on budget, relationship stage, and the couple's personality." />
    </main>
  );
}