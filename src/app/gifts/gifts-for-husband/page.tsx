
import GiftDecisionNotes from "@/components/gifts/GiftDecisionNotes";
import { Metadata } from 'next';
import Link from 'next/link';
import { Heart, Sparkles, Star, DollarSign } from 'lucide-react';
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';

export const metadata: Metadata = {
  title: 'Best Gifts for Husband (2026): 15 Unique & Thoughtful Ideas',
  description:
    'Find the best gifts for your husband in 2026, from practical and hobby-based presents to romantic, personalized and experience gifts for every budget.',
  keywords:
    'gifts for husband, best gifts for husband, husband gift ideas, unique gifts for husband, thoughtful gifts for husband, meaningful gifts for husband, romantic gifts for husband, practical gifts for husband, gift ideas for husband, gifts for husband who has everything, gifts for new husband, gifts for newly married husband, last minute gifts for husband, long distance husband gifts, affordable gifts for husband',
  alternates: {
    canonical: 'https://www.myloveverse.com/gifts/gifts-for-husband',
  },
  openGraph: {
    title: 'Best Gifts for Husband (2026): 15 Unique & Thoughtful Ideas | LoveVerse',
    description: 'Find the best gifts for your husband in 2026, from practical and hobby-based presents to romantic, personalized and experience gifts for every budget.',
    url: 'https://www.myloveverse.com/gifts/gifts-for-husband',
    type: 'website',
    siteName: 'LoveVerse',
    images: [
      {
        url: '/og/gifts.jpg',
        width: 1200,
        height: 630,
        alt: 'Best Gifts for Husband (2026): 15 Unique & Thoughtful Ideas | LoveVerse',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Gifts for Husband (2026): 15 Unique & Thoughtful Ideas | LoveVerse',
    description: 'Find the best gifts for your husband in 2026, from practical and hobby-based presents to romantic, personalized and experience gifts for every budget.',
    images: ['/og/gifts.jpg'],
  },
};

export default function GiftsForHusbandPage() {
  const quickMatchRows = [
    { gift: 'For the Practical Husband', bestFor: 'Everyday-focused', benefit: 'Useful and durable' },
    { gift: 'For the Hobby-Focused Husband', bestFor: 'Passionate about a hobby', benefit: 'Supports what he loves' },
    { gift: 'For the Sentimental Husband', bestFor: 'Memory-driven', benefit: 'Adds personal meaning' },
    { gift: 'For the Adventurous Husband', bestFor: 'Loves new experiences', benefit: 'Creates shared memories' },
  ];

  const bestGifts = [
    {
      title: "A Watch He'll Actually Wear",
      description: 'A clean, quality timepiece is practical, durable, and easy to wear every day. It feels premium without becoming a shelf item.',
    },
    {
      title: 'A Premium Hobby Upgrade',
      description: 'Upgrade something he already loves—golf gear, gaming accessories, camera equipment, fitness tools, or cooking essentials.',
    },
    {
      title: 'A Personalized Memory Book',
      description: 'A handmade or professionally designed memory book is intimate, keepsake-worthy, and full of your shared story.',
    },
    {
      title: 'A Quality Everyday Leather Accessory',
      description: 'A wallet, card holder, travel organizer, or leather carry piece offers everyday usefulness and a refined finish.',
    },
    {
      title: 'A Tech Upgrade',
      description: 'Choose a device that solves a real need—noise-canceling headphones, a better speaker, a smarter charging setup, or a practical gadget he will use often.',
    },
    {
      title: 'A Shared Adventure',
      description: 'A day trip, outdoor experience, or activity aligned with his interests creates a memory you both talk about for years.',
    },
    {
      title: 'A Private Dinner Experience',
      description: 'A thoughtful dinner, tasting menu, or date night makes the gift feel intimate and memorable without being too flashy.',
    },
    {
      title: 'A Custom Artwork Piece',
      description: 'A framed print, custom map, or meaningful illustration adds personality to your home and carries emotional weight.',
    },
    {
      title: 'A Personalized Travel Keepsake',
      description: 'Capture a trip, destination, or shared moment with custom engravings or a framed keepsake he will display with pride.',
    },
    {
      title: 'A Hobby Workshop or Class',
      description: 'Cooking, photography, driving, music, craft, or fitness classes add depth and make the gift feel tailored to him.',
    },
    {
      title: 'A Premium Grooming or Self-Care Set',
      description: 'Useful and elevated, a grooming kit or self-care bundle makes daily rituals feel more luxurious without becoming excessive.',
    },
    {
      title: 'A Book With a Personal Note',
      description: 'Pick a book connected to his interests and add a handwritten note that makes the gesture personal and meaningful.',
    },
    {
      title: 'A Planned Surprise Day',
      description: 'Build a day around his favorite food, activity, and place so the experience feels deeply personal and not formulaic.',
    },
    {
      title: 'A Gift for His Workspace',
      description: 'A premium desk accessory, organizer, or practical upgrade for his work setup makes the gift useful and thoughtful.',
    },
    {
      title: 'A Personalized Heirloom',
      description: 'A meaningful object designed to last—engraved, custom, or tied to a milestone—feels far more lasting than a trendy item.',
    },
  ];

  const personalityGifts = [
    {
      title: 'The Practical Husband',
      description: 'Look for things that improve his daily routine, solve a small problem, or replace something he already uses.',
    },
    {
      title: 'The Tech Lover',
      description: 'Focus on useful upgrades rather than novelty gadgets. Think about the devices, setup, or routines he already relies on.',
    },
    {
      title: 'The Adventurous Husband',
      description: 'Choose something connected to how he spends his free time—outdoor activities, travel, driving, sports, or discovering new places.',
    },
    {
      title: 'The Sentimental Husband',
      description: 'Choose something connected to a shared memory, milestone, or private detail between you.',
    },
    {
      title: 'The Hobby-Focused Husband',
      description: 'Upgrade something within the hobby he already enjoys instead of introducing him to an entirely new interest.',
    },
  ];

  const budgetCategories = [
    { budget: 'Under ₹1,000', items: ['Desk calendar', 'Favorite snack box', 'Small desk accessory', 'Printed photo strip'] },
    { budget: '₹1,000–₹5,000', items: ['Travel toiletry kit', 'Premium coffee set', 'Compact Bluetooth speaker', 'Hardcover book edition'] },
    { budget: '₹5,000–₹15,000', items: ['Restaurant tasting', 'Quality backpack', 'Fitness recovery accessory', 'Premium headphones'] },
    { budget: '₹15,000+', items: ['Short domestic trip', 'Premium office chair accessory', 'Specialist hobby equipment', 'Bespoke clothing'] },
  ];

  const lastMinuteGifts = [
    { title: 'Digital Gift Card', description: 'Let him choose a suitable gift with a premium digital gift card from his favorite brand or store.' },
    { title: 'Subscription Box', description: 'A curated monthly subscription tailored to his interests—coffee, grooming, books, or snacks.' },
    { title: 'Coupon Book', description: 'Create redeemable coupons—movie night, breakfast in bed, massage, favorite dinner—all printable instantly.' },
    { title: 'Virtual Experience', description: 'Book an online masterclass or virtual tasting experience he can enjoy from home.' },
  ];

  const longDistanceGifts = [
    { title: 'Long Distance Touch Lamp', description: 'When one lamp is touched, the other glows across the miles—a beautiful way to say "thinking of you."' },
    { title: 'Custom Map of Your Distance', description: 'A framed map showing the distance between you, with a heart marking each location.' },
    { title: 'Subscription for Two', description: 'A streaming service, book club, or meal kit you can enjoy together despite the distance.' },
    { title: 'Care Package Delivery', description: 'A curated surprise box filled with his favorite snacks, photos, and small meaningful items.' },
  ];

  const faqs = [
    {
      question: 'What is a good gift for a husband?',
      answer: 'Choose a gift that matches how he lives, what he values, and what he enjoys daily. The strongest ideas combine usefulness, a thoughtful detail, and a bit of personal meaning.',
    },
    {
      question: 'What are the best gifts for husband?',
      answer: 'The best gifts for a husband are practical, sentimental, or experience-led items that fit his personality. A quality watch, hobby upgrade, memory book, or private experience are all strong choices.',
    },
    {
      question: 'What should I get my husband who has everything?',
      answer: 'Think beyond more stuff. A personalized heirloom, private experience, hobby upgrade, or planned surprise day feels more memorable than another generic luxury item.',
    },
    {
      question: 'What are unique gifts for husband?',
      answer: 'Unique gifts for a husband usually connect to his personality or a shared memory. Custom artwork, a personalized travel keepsake, or a hobby-related upgrade often feels more special than a standard present.',
    },
    {
      question: 'What are meaningful gifts for husband?',
      answer: 'Meaningful gifts are often linked to your story together, such as a memory book, engraved accessory, custom art piece, or an experience designed around a favorite ritual or interest.',
    },
    {
      question: 'What are romantic gifts for husband?',
      answer: 'Romantic gifts for a husband can be as simple as a handwritten note paired with a meaningful object or as immersive as a private dinner or surprise day out. The goal is to make him feel deeply seen.',
    },
    {
      question: 'What can I get my husband at the last minute?',
      answer: 'A digital gift card paired with a handwritten note, a subscription box, a printed coupon book, or a planned experience can feel thoughtful even when time is tight.',
    },
    {
      question: 'How much should I spend on my husband?',
      answer: 'There is no fixed rule. A thoughtful gift under ₹1,000 can feel great, and a premium item above ₹15,000 can also work if it matches his life and your relationship.',
    },
  ];

  const mistakes = [
    {
      title: 'Buying what looks impressive, not what he actually likes',
      description: 'Choose based on his real habits and passions rather than a generic idea that seems expensive.',
    },
    {
      title: 'Skipping the personal detail',
      description: 'A note, engraving, date, or shared memory can turn a good gift into a memorable one.',
    },
    {
      title: 'Overloading the gift with too many ideas',
      description: 'A single strong idea is usually more thoughtful than a pile of unrelated extras.',
    },
    {
      title: 'Choosing only decor, not usefulness',
      description: 'The best husband gifts usually add value to his day-to-day life or create a shared memory.',
    },
  ];

  const hasEverythingIdeas = [
    {
      title: 'Something he would not buy for himself',
      description: 'A polished, personal, or indulgent pick that feels thoughtful rather than simply expensive.',
    },
    {
      title: 'Something connected to a shared memory',
      description: 'A keepsake, date, place, or moment that turns the gift into a story you both remember.',
    },
    {
      title: 'Something he can experience',
      description: 'An outing, class, tasting, trip, or activity creates a better memory than another object on a shelf.',
    },
    {
      title: 'Something that improves an existing hobby',
      description: 'When he already has most things, the best gift is often a premium upgrade tied to what he already loves.',
    },
  ];

  const newHusbandIdeas = [
    'Wedding-vow keepsake',
    'First-year memory journal',
    'First Trip Together Travel Kit',
    'Newlywed Date-Night Plan',
    'Shared-home upgrade',
  ];

  const relatedGuides = [
    { title: 'Birthday Gifts for Husband', href: '/gifts/birthday-gifts', description: 'For birthday-specific ideas by budget, personality and recipient.' },
    { title: 'Anniversary Gifts', href: '/gifts/anniversary-gifts', description: 'Milestone ideas with meaning and emotional weight.' },
    { title: 'Personalized Romantic Gifts', href: '/gifts/personalized-romantic-gifts', description: 'Small personal details that feel extra special.' },
    { title: 'Luxury Romantic Gifts', href: '/gifts/luxury-romantic-gifts', description: 'Premium gift ideas with a refined finish.' },
    { title: 'Experience Gifts for Couples', href: '/gifts/experience-gifts-for-couples', description: 'Shared moments that create lasting memories.' },
  ];

  const pageSections = [
    { label: '15 Picks', href: '#top-gifts' },
    { label: 'Personality', href: '#gift-by-personality' },
    { label: 'Budget', href: '#gift-by-budget' },
    { label: 'Has Everything', href: '#husband-has-everything' },
    { label: 'FAQ', href: '#faqs' },
  ];

  const fullSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.myloveverse.com/gifts/gifts-for-husband',
        url: 'https://www.myloveverse.com/gifts/gifts-for-husband',
        name: 'Best Gifts for Husband (2026): 15 Unique & Thoughtful Ideas',
        description: 'Find the best gifts for your husband in 2026, from practical and hobby-based presents to romantic, personalized and experience gifts for every budget.',
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.myloveverse.com/' },
            { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://www.myloveverse.com/gifts' },
            { '@type': 'ListItem', position: 3, name: 'Gifts For Husband', item: 'https://www.myloveverse.com/gifts/gifts-for-husband' },
          ],
        },
        mainEntity: {
          '@type': 'Article',
          headline: 'Best Gifts for Husband (2026): 15 Unique & Thoughtful Ideas',
          datePublished: '2026-06-01',
          dateModified: '2026-09-14',
          author: { '@type': 'Organization', name: 'LoveVerse' },
          publisher: { '@type': 'Organization', name: 'LoveVerse' },
        },
      },
      {
        '@type': 'ItemList',
        name: 'Best Gifts for Husband',
        description: 'Curated list of the best gifts for husband in 2026',
        numberOfItems: 15,
        itemListElement: bestGifts.map((gift, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: gift.title,
          description: gift.description,
        })),
      },
    ],
  };

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <section className="relative overflow-hidden bg-linear-to-br from-slate-50 via-white to-blue-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex flex-wrap gap-2 sm:gap-3">
            <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">LoveVerse Editorial Guide</span>
            <span className="inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">Updated September 2026</span>
            <span className="inline-block rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700">15 curated gift ideas</span>
          </div>

          <h1 className="mb-6 text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Best Gifts for Husband (2026):
            <span className="mt-2 block bg-linear-to-r from-slate-600 to-blue-600 bg-clip-text text-transparent">15 Unique &amp; Thoughtful Ideas</span>
          </h1>

          <p className="mb-8 max-w-3xl text-lg leading-relaxed text-gray-700 sm:text-xl">
            Find the best gifts for your husband in 2026, from practical and hobby-based presents to romantic, personalized and experience gifts for every budget.
          </p>

          <div className="mb-6 flex flex-wrap gap-4">
            <Link href="#top-gifts" className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-8 py-3 font-semibold text-white transition hover:bg-slate-800">
              <Star className="h-5 w-5" aria-hidden="true" />
              Explore Gift Ideas
            </Link>
            <Link href="#gift-finder" className="inline-flex items-center gap-2 rounded-full border-2 border-slate-300 bg-white px-8 py-3 font-semibold text-slate-900 transition hover:border-slate-400">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
              Find a Suitable Gift
            </Link>
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-3 text-sm">
            <span className="inline-block rounded-full bg-slate-100 px-4 py-2 font-semibold text-slate-700">15 Thoughtful Picks</span>
            <span className="inline-block rounded-full bg-blue-100 px-4 py-2 font-semibold text-blue-700">All Budgets</span>
            <span className="inline-block rounded-full bg-indigo-100 px-4 py-2 font-semibold text-indigo-700">Focused on husbands</span>
          </div>
        </div>
      </section>

      <section className="bg-white py-8 sm:py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-4xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-slate-600">Quick Match</div>
            <div className="overflow-auto rounded-2xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 py-3 font-semibold text-slate-900">Gift</th>
                    <th className="px-4 py-3 font-semibold text-slate-900">Best for</th>
                    <th className="px-4 py-3 font-semibold text-slate-900">Main benefit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {quickMatchRows.map((row) => (
                    <tr key={row.gift}>
                      <td className="px-4 py-3 font-medium text-slate-900">{row.gift}</td>
                      <td className="px-4 py-3 text-slate-700">{row.bestFor}</td>
                      <td className="px-4 py-3 text-slate-700">{row.benefit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="sticky top-16 z-10 border-b border-slate-200 bg-white py-4">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm md:p-5">
            <div className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-slate-600">Jump to</div>
            <div className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-5 md:gap-3">
              {pageSections.map((section) => (
                <a key={section.label} href={section.href} className="rounded-full border border-slate-200 px-4 py-2 text-center text-slate-700 transition hover:border-slate-400 hover:text-slate-900">{section.label}</a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="top-gifts" className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-2xl font-bold text-gray-900 sm:text-3xl">15 Best Gifts for Husband</h2>
          <p className="mb-8 max-w-3xl text-lg text-gray-600">These are the most useful, differentiated and gift-worthy ideas for husbands across practical, sentimental, experience and hobby-focused interests.</p>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {bestGifts.map((gift, index) => (
              <div key={gift.title} className="rounded-4xl border border-slate-200 bg-slate-50 p-6 shadow-sm transition hover:shadow-md">
                <div className="mb-4 flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">{index + 1}</span>
                  <Heart className="h-5 w-5 text-slate-500" aria-hidden="true" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-gray-900">{gift.title}</h3>
                <p className="text-gray-700 leading-relaxed">{gift.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="personalized-gifts" className="bg-slate-50 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-2xl font-bold text-gray-900 sm:text-3xl">Personalized Gifts for Husband</h2>
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="mb-4 text-gray-700 leading-relaxed">
              If he appreciates personal details, look for a gift connected to a shared date, place, memory, or inside joke. For a larger collection of custom and personalized ideas, explore our{' '}
              <Link href="/gifts/personalized-romantic-gifts" className="text-blue-600 underline">Personalized Romantic Gifts</Link> guide.
            </p>
          </div>
        </div>
      </section>

      <section id="luxury-gifts" className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-900 sm:text-3xl">Luxury Gifts for Husband</h2>
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-gray-700 leading-relaxed">
              For a husband who appreciates premium materials and craftsmanship, consider a refined gift that fits his existing lifestyle rather than buying something simply because it is expensive. For more premium recommendations, explore our{' '}
              <Link href="/gifts/luxury-romantic-gifts" className="text-blue-600 underline">Luxury Romantic Gifts</Link> guide.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-2xl font-bold text-gray-900 sm:text-3xl">Anniversary Gifts for Husband</h2>
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-gray-700 leading-relaxed">If you are shopping specifically for an anniversary, our dedicated <Link href="/gifts/anniversary-gifts" className="text-blue-600 underline">anniversary gift guide</Link> covers milestone-specific ideas and more meaningful options.</p>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-2xl font-bold text-gray-900 sm:text-3xl">Birthday Gifts for Husband</h2>
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-gray-700 leading-relaxed">For birthday-specific ideas, browse our complete <Link href="/gifts/birthday-gifts" className="text-blue-600 underline">birthday gift guide</Link> for options by budget, personality and recipient.</p>
          </div>
        </div>
      </section>

      <section id="gift-by-personality" className="bg-slate-50 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-900 sm:text-3xl">Choose a Gift Based on His Personality</h2>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {personalityGifts.map((personality) => (
              <div key={personality.title} className="rounded-4xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="mb-2 text-xl font-semibold text-gray-900">{personality.title}</h3>
                <p className="text-gray-600">{personality.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="gift-by-budget" className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-900 sm:text-3xl">Gifts by Budget</h2>
          <p className="mb-6 text-sm italic text-slate-600">Examples by budget — not additional picks.</p>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {budgetCategories.map((category) => (
              <div key={category.budget} className="rounded-4xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
                <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900"><DollarSign className="h-5 w-5 text-green-600" aria-hidden="true" />{category.budget}</h3>
                <ul className="space-y-3 text-gray-700">
                  {category.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-2 h-2 w-2 rounded-full bg-green-600" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="husband-has-everything" className="bg-slate-50 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-2xl font-bold text-gray-900 sm:text-3xl">Gifts for a Husband Who Has Everything</h2>
          <p className="mb-8 max-w-3xl text-gray-600">When he already owns most things he wants, do not compete with his existing collection. Look for something consumable, experiential, highly personal, or connected to a hobby he already enjoys.</p>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {hasEverythingIdeas.map((item, index) => (
              <div key={item.title} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">{index + 1}</div>
                <h3 className="mb-2 text-lg font-semibold text-gray-900">{item.title}</h3>
                <p className="text-sm text-gray-700">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-2xl font-bold text-gray-900 sm:text-3xl">Gifts for a New or Newly Married Husband</h2>
          <p className="mb-8 max-w-3xl text-gray-600">Keep this section short, specific and meaningful rather than repeating the bigger general gift list.</p>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            {newHusbandIdeas.map((item, index) => (
              <div key={item} className="rounded-4xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">{index + 1}</div>
                <p className="text-gray-800 font-medium">{item}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-gray-700">For milestone-specific ideas, see our <Link href="/gifts/anniversary-gifts" className="text-blue-600 underline">anniversary gift guide</Link>.</p>
        </div>
      </section>

      <section className="bg-slate-50 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-2xl font-bold text-gray-900 sm:text-3xl">Last-Minute Gifts for Husband</h2>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {lastMinuteGifts.map((gift) => (
              <div key={gift.title} className="rounded-4xl border border-amber-200 bg-amber-50 p-6 shadow-sm">
                <h3 className="mb-2 text-lg font-semibold text-gray-900">{gift.title}</h3>
                <p className="text-gray-700">{gift.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-2xl font-bold text-gray-900 sm:text-3xl">Long-Distance Husband Gifts</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {longDistanceGifts.map((gift) => (
              <div key={gift.title} className="rounded-4xl border border-indigo-200 bg-indigo-50 p-6 shadow-sm">
                <h3 className="mb-2 text-lg font-semibold text-gray-900">{gift.title}</h3>
                <p className="text-gray-700">{gift.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 px-4 py-12 text-white sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-3 text-2xl font-bold sm:text-3xl">How to Choose the Right Gift</h2>
          <p className="mb-8 max-w-3xl text-slate-300">Keep the selection practical, personal, and built around his actual life rather than a generic list.</p>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            {[
              'Choose something he will actually use.',
              'Match the gift to his real interests.',
              'Add a personal detail or handwritten note.',
              'Keep it useful, not just expensive.',
              'Balance a physical gift with a shared memory.',
            ].map((rule, index) => (
              <div key={rule} className="rounded-4xl border border-slate-700 bg-slate-900/90 p-5">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-sky-500 text-sm font-bold text-white">{index + 1}</div>
                <p className="text-slate-200">{rule}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-8 text-2xl font-bold text-gray-900 sm:text-3xl">Common Gift Mistakes</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {mistakes.map((mistake) => (
              <div key={mistake.title} className="rounded-4xl border border-red-200 bg-red-50 p-6 shadow-sm">
                <h3 className="mb-2 text-lg font-semibold text-red-900">{mistake.title}</h3>
                <p className="text-red-800">{mistake.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faqs" className="bg-slate-50 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-8 text-2xl font-bold text-gray-900 sm:text-3xl">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details key={faq.question} className="overflow-hidden rounded-2xl border border-slate-200 bg-white group">
                <summary className="flex cursor-pointer items-center justify-between gap-4 p-5 text-left font-semibold text-gray-900 transition hover:bg-slate-50">
                  <span>{index + 1}. {faq.question}</span>
                  <span className="text-xl text-slate-500 group-open:rotate-45 transition">+</span>
                </summary>
                <div className="border-t border-slate-200 px-5 py-4 text-gray-700">{faq.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-8 text-2xl font-bold text-gray-900 sm:text-3xl">Related Gift Guides</h2>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {relatedGuides.map((guide) => (
              <Link key={guide.title} href={guide.href} className="rounded-4xl border border-slate-200 bg-linear-to-br from-slate-50 to-blue-50 p-6 shadow-sm transition hover:shadow-md">
                <h3 className="mb-2 text-lg font-semibold text-gray-900">{guide.title} →</h3>
                <p className="text-gray-600">{guide.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(fullSchema) }} />

      <section id="gift-finder" className="px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <GiftFinderBanner heading="Find a Gift for Your Husband" description="Answer a few quick questions and get more tailored gift ideas based on his personality, your budget, and the moment you're celebrating." />
      </section>
    <GiftDecisionNotes category="gifts-for-husband" /></main>
  );
}
