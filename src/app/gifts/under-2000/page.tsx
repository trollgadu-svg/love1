
import GiftDecisionNotes from "@/components/gifts/GiftDecisionNotes";
import { Metadata } from 'next';
import Link from 'next/link';
import { Heart, Gift, Sparkles, ArrowRight, CheckCircle } from 'lucide-react';
import { inrToUsd } from '@/utils/currency';
import { SmartImage } from '@/components/ui/SmartImage';
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';
import { organizationSchema, websiteSchema, collectionPageSchema } from '@/lib/schema-utils';

export const metadata: Metadata = {
  title: '35 Best Gifts Under ₹2,000 (2026): Unique & Thoughtful Ideas | LoveVerse',
  description:
    'Discover 35 of the best gifts under ₹2,000 in 2026, including unique, useful, creative and thoughtful gift ideas for couples, friends, family and anyone on your list.',
  keywords: [
    'gifts under 2000',
    'gifts under ₹2,000',
    'best gifts under ₹2,000',
    'gift ideas under ₹2,000',
    'gifts under 2000 rupees',
    'affordable gifts under ₹2,000',
    'budget gifts under ₹2,000',
    'unique gifts under ₹2,000',
    'thoughtful gifts under ₹2,000',
    'useful gifts under ₹2,000',
    'creative gifts under ₹2,000',
    'gifts below ₹2,000',
    'gift ideas below ₹2,000',
    'gifts under ₹2,000 in India',
    'gifts under $25',
  ],
  alternates: {
    canonical: 'https://www.myloveverse.com/gifts/under-2000',
  },
  openGraph: {
    title: '35 Best Gifts Under ₹2,000 (2026): Unique & Thoughtful Ideas | LoveVerse',
    description:
      'Discover 35 of the best gifts under ₹2,000 in 2026, including unique, useful, creative and thoughtful gift ideas for couples, friends, family and anyone on your list.',
    url: 'https://www.myloveverse.com/gifts/under-2000',
    type: 'website',
    siteName: 'LoveVerse',
    images: [{ url: '/og/gifts.jpg', width: 1200, height: 630, alt: '35 Best Gifts Under ₹2,000 (2026)' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '35 Best Gifts Under ₹2,000 (2026): Unique & Thoughtful Ideas | LoveVerse',
    description:
      'Discover 35 of the best gifts under ₹2,000 in 2026, including unique, useful, creative and thoughtful gift ideas for couples, friends, family and anyone on your list.',
    images: ['/og/gifts.jpg'],
  },
};

const PriceTag = ({ inr, size = 'lg' }: { inr: number; size?: 'sm' | 'lg' }) => (
  <span className="flex items-baseline gap-1.5">
    <span className={`${size === 'sm' ? 'text-purple-700 font-bold text-base' : 'text-purple-700 font-bold text-lg'}`}>
      ₹{inr.toLocaleString()}
    </span>
    <span className={`${size === 'sm' ? 'text-gray-400 text-[10px]' : 'text-gray-400 text-xs'} font-medium`}>
      (${inrToUsd(inr)})
    </span>
  </span>
);

const topFeaturedGifts = [
  { title: 'Compact Tech Organizer', budget: 1200, tag: 'Useful', bestFor: 'Professionals', description: 'Keeps cables, chargers and small accessories organised in one place.' },
  { title: 'Multi-Purpose Desk Organizer', budget: 1400, tag: 'Desk', bestFor: 'Students', description: 'A practical upgrade that clears clutter and adds structure to a workspace.' },
  { title: 'Foldable Laptop Stand', budget: 1500, tag: 'Desk', bestFor: 'Remote workers', description: 'Improves comfort and posture while keeping a workstation tidy and portable.' },
  { title: 'Reusable Insulated Bottle', budget: 900, tag: 'Lifestyle', bestFor: 'Daily use', description: 'A useful everyday item that feels premium and is used often.' },
  { title: 'Compact Travel Essentials Pouch', budget: 1100, tag: 'Travel', bestFor: 'Travelers', description: 'Great for essentials, toiletries and quick organising on the go.' },
  { title: 'Everyday Tote Bag', budget: 1300, tag: 'Lifestyle', bestFor: 'City living', description: 'Practical, stylish and easy to use for commuting, errands and daily carry.' },
  { title: 'Portable Reading Light', budget: 1000, tag: 'Useful', bestFor: 'Readers', description: 'Helpful for bedtime reading, travel and evening routines.' },
  { title: 'Cable Management Kit', budget: 800, tag: 'Desk', bestFor: 'Workspaces', description: 'A simple but effective gift for anyone dealing with messy chargers and devices.' },
  { title: 'Digital Kitchen Timer', budget: 700, tag: 'Home', bestFor: 'Home cooks', description: 'A small tool that makes cooking easier and more enjoyable.' },
  { title: 'Compact Umbrella', budget: 900, tag: 'Travel', bestFor: 'Everyday carry', description: 'Compact and reliable for daily commutes, travel days and rain-heavy seasons.' },
];

const remainingGifts = [
  { title: 'Minimal Desk Calendar', budget: 500, tag: 'Desk', bestFor: 'Students', description: 'A neat planner-style gift that keeps routines and deadlines visible.' },
  { title: 'Mechanical Pencil Set', budget: 700, tag: 'Desk', bestFor: 'Writers', description: 'Useful for study, sketching and everyday note-taking.' },
  { title: 'Premium Sticky Note Set', budget: 600, tag: 'Desk', bestFor: 'Office users', description: 'A fun, useful desk upgrade with practical everyday value.' },
  { title: 'Magnetic Bookmark Collection', budget: 700, tag: 'Books', bestFor: 'Readers', description: 'A thoughtful gift for people who read often and like collection pieces.' },
  { title: 'Desktop Document Holder', budget: 1100, tag: 'Desk', bestFor: 'Professionals', description: 'Keeps papers and notes organised without wasting much space.' },
  { title: 'Notebook & Index Tab Set', budget: 900, tag: 'Desk', bestFor: 'Students', description: 'A clean and practical option for planning, study and organisation.' },
  { title: 'Mini Whiteboard', budget: 1200, tag: 'Desk', bestFor: 'Study rooms', description: 'Useful for quick ideas, notes and small planning tasks.' },
  { title: 'Desk Mat', budget: 1000, tag: 'Desk', bestFor: 'Workstations', description: 'Adds polish to a desk while protecting surfaces in daily use.' },
  { title: 'Book Stand', budget: 850, tag: 'Books', bestFor: 'Readers', description: 'Comfortable and practical for reading, studying and recipe browsing.' },
  { title: 'Pen & Pencil Organizer', budget: 800, tag: 'Desk', bestFor: 'Students', description: 'Keeps writing tools neat, accessible and easy to manage.' },
  { title: 'Adult Coloring Kit', budget: 1000, tag: 'Creative', bestFor: 'Creative minds', description: 'Relaxing, colourful and surprisingly satisfying for downtime.' },
  { title: 'Watercolor Starter Set', budget: 1500, tag: 'Creative', bestFor: 'Artists', description: 'A creative and affordable way to explore painting at home.' },
  { title: 'Hand Lettering Kit', budget: 1200, tag: 'Creative', bestFor: 'Calligraphy fans', description: 'A fun gift that supports a hobby and feels more personal than generic decor.' },
  { title: 'Origami Paper Set', budget: 600, tag: 'Creative', bestFor: 'Hobby lovers', description: 'A small but charming gift for people who enjoy hands-on creativity.' },
  { title: 'Mini Building Kit', budget: 900, tag: 'Creative', bestFor: 'Puzzle lovers', description: 'A thoughtful gift that adds fun without requiring a huge budget.' },
  { title: 'Puzzle Card Game', budget: 800, tag: 'Creative', bestFor: 'Family fun', description: 'A social, engaging gift that works for casual downtime together.' },
  { title: 'Brain Teaser Set', budget: 1100, tag: 'Creative', bestFor: 'Logic fans', description: 'Helps spark curiosity and gives someone a new hobby to enjoy at home.' },
  { title: 'Sketching Kit', budget: 1400, tag: 'Creative', bestFor: 'Artists', description: 'Useful and expressive, especially for people who like drawing or doodling.' },
  { title: 'DIY Plant Growing Kit', budget: 1100, tag: 'Creative', bestFor: 'Plant lovers', description: 'A fresh and practical gift that brings a little greenery into a space.' },
  { title: 'Mini Craft Kit', budget: 950, tag: 'Creative', bestFor: 'Busy hands', description: 'A compact kit that feels thoughtful and encourages creativity.' },
  { title: 'Compact Snack Variety Box', budget: 1200, tag: 'Food', bestFor: 'Snack lovers', description: 'A cheerful gift that feels more personal than a generic food hamper.' },
  { title: 'Tea Sampler', budget: 900, tag: 'Food', bestFor: 'Tea lovers', description: 'A thoughtful, useful option for people who enjoy slow routines and daily rituals.' },
  { title: 'Coffee Sampler', budget: 1000, tag: 'Food', bestFor: 'Coffee lovers', description: 'An easy gift choice for someone who enjoys quality morning rituals.' },
  { title: 'Reusable Food Storage Set', budget: 1100, tag: 'Home', bestFor: 'Home cooks', description: 'Useful in kitchens and daily routines without being over-the-top.' },
  { title: 'Small-Space Storage Set', budget: 1500, tag: 'Home', bestFor: 'Organised spaces', description: 'A practical gift that improves daily life through better storage and order.' },
];

const allGifts = [...topFeaturedGifts, ...remainingGifts];

export default function Under2000Page() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.12),transparent_28%),linear-gradient(180deg,#faf7ff_0%,#ffffff_35%,#f4f1ff_100%)] text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema()) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            collectionPageSchema({
              name: '35 Best Gifts Under ₹2,000 (2026)',
              description:
                'Discover 35 unique, useful, creative and thoughtful gift ideas under ₹2,000 for couples, friends, family and anyone on your list.',
              url: '/gifts/under-2000',
            }),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              { '@type': 'Question', name: 'What are the best gifts under ₹2,000?', acceptedAnswer: { '@type': 'Answer', text: 'The best gifts under ₹2,000 depend on the recipient, but useful everyday items, hobby gifts, creative kits, desk accessories and food or drink selections can all work well.' } },
              { '@type': 'Question', name: 'What are some unique gifts under ₹2,000?', acceptedAnswer: { '@type': 'Answer', text: 'Look for less-common hobby items, creative kits, compact organizers, specialty food selections and practical products that match the recipient\'s interests.' } },
              { '@type': 'Question', name: 'What can I gift someone under ₹2,000?', acceptedAnswer: { '@type': 'Answer', text: 'You can choose from useful, creative, lifestyle, desk, travel, hobby and food-related gifts while staying within a ₹2,000 budget.' } },
              { '@type': 'Question', name: 'What are useful gifts under ₹2,000?', acceptedAnswer: { '@type': 'Answer', text: 'Useful options include organizers, reusable everyday items, desk accessories, travel accessories and products that solve a small everyday problem.' } },
              { '@type': 'Question', name: 'What are creative gifts under ₹2,000?', acceptedAnswer: { '@type': 'Answer', text: 'Creative gifts can include sketching supplies, craft kits, puzzles, building sets, stationery collections and other activity-based products.' } },
              { '@type': 'Question', name: 'What can I gift a couple under ₹2,000?', acceptedAnswer: { '@type': 'Answer', text: 'Choose something two people can use or enjoy together, such as a game, food selection, home item or activity-based gift.' } },
              { '@type': 'Question', name: 'What are good gifts under ₹2,000 for friends?', acceptedAnswer: { '@type': 'Answer', text: 'Consider the friend\'s hobbies and routine. Desk accessories, books, creative kits, travel items, snacks and practical everyday products can all fit the budget.' } },
              { '@type': 'Question', name: 'Where can I find gifts under ₹2,000 in India?', acceptedAnswer: { '@type': 'Answer', text: 'You can find gifts under ₹2,000 through online marketplaces, bookstores, lifestyle retailers, specialty stores and local gift shops across India.' } },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.myloveverse.com' },
              { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://www.myloveverse.com/gifts' },
              { '@type': 'ListItem', position: 3, name: 'Under ₹2,000', item: 'https://www.myloveverse.com/gifts/under-2000' },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: '35 Best Gifts Under ₹2,000 (2026)',
            description:
              'Explore 35 unique, useful, creative and thoughtful gift ideas under ₹2,000 for couples, friends, family and everyday gifting.',
            author: { '@type': 'Organization', name: 'LoveVerse' },
            datePublished: '2026-01-01',
            dateModified: '2026-09-15',
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: '35 Best Gifts Under ₹2,000 (2026)',
            description: '35 unique, useful, creative and thoughtful gifts under ₹2,000 for people across budgets, lifestyles and interests.',
            numberOfItems: allGifts.length,
            itemListElement: allGifts.map((gift, index) => ({ '@type': 'ListItem', position: index + 1, name: gift.title })),
          }),
        }}
      />

      <section className="relative isolate overflow-hidden min-h-[75vh] flex items-center px-4 shadow-[0_40px_90px_-50px_rgba(79,70,229,0.8)] sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10">
          <SmartImage src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781037924/pexels-olly-2854012_kiw5ev.jpg" alt="Gift ideas under 2000" fill sizes="100vw" className="object-cover" priority variant="hero" />
        </div>
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-slate-950/80 via-violet-900/75 to-purple-900/70" />
        <div className="mx-auto max-w-6xl w-full relative z-10 pt-20 pb-16">
          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-purple-300" />
              <span className="text-purple-200 text-xs sm:text-sm uppercase tracking-[0.35em] font-medium">Budget Gift Guide</span>
              <div className="h-px w-8 bg-purple-300" />
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] mb-4 text-white">
              35 Best Gifts Under ₹2,000 <span className="text-purple-300">in 2026</span>
            </h1>
            <p className="text-xl sm:text-2xl text-purple-100 mb-4">Unique, useful and thoughtful ideas for every kind of gift recipient.</p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-5 py-2.5 text-sm text-white/90"><Sparkles className="h-4 w-4 text-purple-300" /> 35 Gift Ideas</span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-5 py-2.5 text-sm text-white/90"><Gift className="h-4 w-4 text-purple-300" /> ₹500–₹2,000</span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-5 py-2.5 text-sm text-white/90"><Heart className="h-4 w-4 text-purple-300" /> India budget guide</span>
            </div>
            <div className="flex flex-wrap gap-4 mb-8">
              <Link href="#top-gifts" className="inline-flex items-center gap-2 rounded-full bg-purple-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-purple-500/30 transition hover:bg-purple-500">
                Explore 35 Gifts <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/gift-finder" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-7 py-3.5 text-base font-medium text-white transition hover:bg-white/20">
                Find Your Perfect Gift <Sparkles className="h-4 w-4" />
              </Link>
            </div>
            <p className="text-lg sm:text-xl text-white/80 max-w-4xl leading-relaxed font-light">
              Discover thoughtful gifts under ₹2,000 for couples, friends, family, parents, siblings and colleagues. From useful everyday items to creative and memorable finds, these ideas help you choose a great gift without going over budget.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl">
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 text-center"><div className="text-2xl sm:text-3xl font-bold text-purple-200">35</div><p className="text-xs text-white/60 mt-1 uppercase tracking-wider">Gift Ideas</p></div>
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 text-center"><div className="text-2xl sm:text-3xl font-bold text-purple-200">₹2K</div><p className="text-xs text-white/60 mt-1 uppercase tracking-wider">Budget cap</p></div>
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 text-center"><div className="text-2xl sm:text-3xl font-bold text-purple-200">Useful</div><p className="text-xs text-white/60 mt-1 uppercase tracking-wider">Everyday value</p></div>
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 text-center"><div className="text-2xl sm:text-3xl font-bold text-purple-200">2026</div><p className="text-xs text-white/60 mt-1 uppercase tracking-wider">Guide</p></div>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 sm:py-16" aria-labelledby="gift-under-2000-recipients">
        <div className="mx-auto max-w-6xl">
          <h2 id="gift-under-2000-recipients" className="text-2xl font-bold text-gray-900 sm:text-4xl">Useful gifts under ₹2,000 for men and women</h2>
          <p className="mt-3 max-w-3xl leading-7 text-gray-700">Choose by the person&apos;s interests before choosing by gender. These are practical starting points for an Indian rupee budget; prices vary by seller and delivery location.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-purple-100 bg-white p-6">
              <h3 className="text-xl font-semibold text-gray-900">For him</h3>
              <p className="mt-2 leading-7 text-gray-700">A compact tech organizer suits someone who travels with chargers. A reading light is useful for a regular reader, while a coffee sampler works only if you know the flavors he enjoys.</p>
              <Link href="/gifts/gifts-for-boyfriend" className="mt-3 inline-block font-semibold text-purple-700 underline underline-offset-4">More gifts for boyfriend</Link>
            </div>
            <div className="rounded-2xl border border-purple-100 bg-white p-6">
              <h3 className="text-xl font-semibold text-gray-900">For her</h3>
              <p className="mt-2 leading-7 text-gray-700">A structured everyday tote, a small art kit or a photo book can feel thoughtful when it fits her routines. Check size, materials and return terms before buying.</p>
              <Link href="/gifts/gifts-for-girlfriend" className="mt-3 inline-block font-semibold text-purple-700 underline underline-offset-4">More gifts for girlfriend</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.35em] text-purple-600 mb-3 font-medium">Quick Picks</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">Best Gifts Under ₹2,000</h2>
            <p className="text-gray-500 mt-3 max-w-2xl leading-relaxed">Practical, memorable and unique across everyday use, desk setups, creative hobbies and personal routines.</p>
          </div>
          <div id="top-gifts" className="grid gap-6 lg:grid-cols-2">
            {topFeaturedGifts.map((gift, index) => (
              <div key={gift.title} className="relative group overflow-hidden rounded-[1.75rem] border border-purple-200/80 bg-linear-to-br from-white via-violet-50/80 to-fuchsia-50 p-6 shadow-[0_24px_60px_-40px_rgba(109,40,217,0.75)] transition-all duration-300 hover:-translate-y-1 hover:border-purple-400 hover:shadow-[0_30px_70px_-38px_rgba(109,40,217,0.8)] sm:p-8">
                <div className="absolute -top-4 -right-4 text-[120px] sm:text-[140px] font-black text-purple-100/70 select-none leading-none pointer-events-none">{String(index + 1).padStart(2, '0')}</div>
                <div className="relative z-10">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <h3 className="flex-1 text-xl font-bold text-gray-900 sm:text-2xl">{gift.title}</h3>
                    <span className="text-base font-semibold text-purple-600">#{index + 1}</span>
                  </div>
                  <p className="mb-5 max-w-xl leading-relaxed text-gray-600">{gift.description}</p>
                  <div className="flex flex-wrap gap-4 sm:gap-6">
                    <div className="rounded-2xl bg-purple-50 px-4 py-2.5"><PriceTag inr={gift.budget} size="sm" /><p className="text-[10px] uppercase tracking-wider text-gray-500">Budget</p></div>
                    <div className="rounded-2xl bg-purple-50 px-4 py-2.5"><p className="text-lg font-bold text-purple-700">{gift.tag}</p><p className="text-[10px] uppercase tracking-wider text-gray-500">Type</p></div>
                    <div className="rounded-2xl bg-purple-50 px-4 py-2.5"><p className="text-lg font-bold text-purple-700">{gift.bestFor}</p><p className="text-[10px] uppercase tracking-wider text-gray-500">Best For</p></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-purple-50 to-white">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.35em] text-purple-600 mb-3 font-medium">Short Answer</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-8">What can you get for ₹2,000?</h2>
          <div className="space-y-6 text-gray-700 leading-relaxed max-w-4xl mx-auto">
            <p className="text-xl text-gray-800 font-light leading-relaxed">A ₹2,000 budget gives you plenty of flexibility. You can choose something practical for everyday use, a hobby-related gift, a creative item, a food or drink selection, or a small product that makes someone&apos;s routine easier.</p>
            <p>The best choice depends less on the price and more on the recipient&apos;s interests, habits and needs. This budget works especially well for useful gifts, desk accessories, travel essentials, creative kits and small lifestyle upgrades.</p>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">35 Gift Ideas Under ₹2,000</h2>
          <p className="text-gray-600 mb-12 max-w-3xl leading-relaxed">A cleaner budget-first collection with useful, distinct gift ideas aligned to the actual search intent behind “gifts under ₹2,000”.</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {allGifts.map((gift) => (
              <div key={gift.title} className="group rounded-2xl border border-purple-200 bg-white p-5 hover:border-purple-400 hover:shadow-lg transition-all">
                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-purple-700 transition-colors">{gift.title}</h3>
                <div className="mb-3"><PriceTag inr={gift.budget} size="sm" /></div>
                <div className="border-t border-purple-100 pt-3 mt-3 space-y-2 text-sm text-gray-600">
                  <p><span className="font-medium text-gray-700">Category:</span> {gift.tag}</p>
                  <p><span className="font-medium text-gray-700">Best for:</span> {gift.bestFor}</p>
                  <p><span className="font-medium text-gray-700">Why it works:</span> {gift.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-br from-purple-50/30 to-white">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Popular Gift Categories Under ₹2,000</h2>
          <p className="text-gray-600 mb-12 max-w-2xl leading-relaxed">Use these categories to narrow the right fit without drifting into romantic or luxury-only searches.</p>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {[
              { title: 'Useful Gifts', items: ['Compact Tech Organizer', 'Reusable Insulated Bottle', 'Travel Pouch', 'Cable Management Kit'], accent: 'bg-purple-100 text-purple-700' },
              { title: 'Creative Gifts', items: ['Adult Coloring Kit', 'Watercolor Starter Set', 'Origami Paper Set', 'Mini Craft Kit'], accent: 'bg-pink-100 text-pink-700' },
              { title: 'Desk & Study', items: ['Desk Mat', 'Notebook & Index Tab Set', 'Mechanical Pencil Set', 'Book Stand'], accent: 'bg-indigo-100 text-indigo-700' },
              { title: 'Lifestyle', items: ['Tea Sampler', 'Coffee Sampler', 'Food Storage Set', 'Compact Snack Variety Box'], accent: 'bg-amber-100 text-amber-700' },
            ].map((group) => (
              <div key={group.title} className="rounded-3xl border border-purple-200 bg-white p-6 shadow-sm hover:shadow-md transition-all">
                <div className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${group.accent}`}>{group.title}</div>
                <ul className="space-y-3 mt-5 text-gray-600">
                  {group.items.map((item) => (<li key={item} className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-green-500 mt-0.5 shrink-0" /><span>{item}</span></li>))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Gifts Under ₹2,000 for Different People</h2>
          <p className="text-gray-600 mb-12 max-w-3xl leading-relaxed">Recipient-based shopping works best when it stays generic and useful instead of slipping into a romantic-only page.</p>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            {[
              { title: 'Couples', points: ['Co-op games', 'Shared snacks', 'Home organization', 'Travel pouch'] },
              { title: 'Friends', points: ['Desk organizer', 'Reusable bottle', 'Tea sampler', 'Mini craft kit'] },
              { title: 'Parents', points: ['Reading light', 'Food storage set', 'Coffee sampler', 'Compact umbrella'] },
              { title: 'Siblings', points: ['Notebook set', 'Portable stand', 'Puzzle card game', 'Cable organizer'] },
              { title: 'Colleagues', points: ['Desk mat', 'Insulated bottle', 'Document holder', 'Mechanical pencil set'] },
            ].map((group) => (
              <div key={group.title} className="rounded-3xl border border-purple-200 bg-linear-to-b from-white to-purple-50/40 p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">{group.title}</h3>
                <ul className="space-y-3 text-gray-600">
                  {group.points.map((point) => (<li key={point} className="flex items-start gap-2"><Heart className="h-4 w-4 text-purple-600 mt-0.5 shrink-0" /><span>{point}</span></li>))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-br from-purple-50/20 to-white">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">How to Choose a Gift Under ₹2,000</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              ['Start with the recipient', 'Choose based on routines, hobbies and daily habits rather than a generic aesthetic.'],
              ['Match the category', 'Useful, creative and travel-friendly gifts often feel more premium than expensive-but-random items.'],
              ['Add a thoughtful detail', 'Packaging, a handwritten note or a small personal touch makes any gift feel more intentional.'],
            ].map(([title, text]) => (
              <div key={title} className="rounded-3xl border border-purple-200 bg-white p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
                <p className="text-gray-600 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs uppercase tracking-[0.35em] text-purple-600 mb-3 font-medium">Help & Guidance</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions About Gifts Under ₹2,000</h2>
          <div className="space-y-5">
            {[
              { q: 'What are the best gifts under ₹2,000?', a: 'The best gifts under ₹2,000 depend on the recipient, but useful everyday items, hobby gifts, creative kits, desk accessories and food or drink selections can all work well.' },
              { q: 'What are some unique gifts under ₹2,000?', a: 'Look for less-common hobby items, creative kits, compact organizers, specialty food selections and practical products that match the recipient\'s interests.' },
              { q: 'What can I gift someone under ₹2,000?', a: 'You can choose from useful, creative, lifestyle, desk, travel, hobby and food-related gifts while staying within a ₹2,000 budget.' },
              { q: 'What are useful gifts under ₹2,000?', a: 'Useful options include organizers, reusable everyday items, desk accessories, travel accessories and products that solve a small everyday problem.' },
              { q: 'What are creative gifts under ₹2,000?', a: 'Creative gifts can include sketching supplies, craft kits, puzzles, building sets, stationery collections and other activity-based products.' },
              { q: 'What can I gift a couple under ₹2,000?', a: 'Choose something two people can use or enjoy together, such as a game, food selection, home item or activity-based gift.' },
              { q: 'What are good gifts under ₹2,000 for friends?', a: 'Consider the friend\'s hobbies and routine. Desk accessories, books, creative kits, travel items, snacks and practical everyday products can all fit the budget.' },
              { q: 'Where can I find gifts under ₹2,000 in India?', a: 'You can find gifts under ₹2,000 through online marketplaces, bookstores, lifestyle retailers, specialty stores and local gift shops across India.' },
            ].map((faq) => (
              <details key={faq.q} className="group rounded-2xl border border-purple-200/80 bg-white/80 backdrop-blur-sm p-6 hover:border-purple-400/80 transition-all shadow-sm">
                <summary className="cursor-pointer flex items-start gap-4 text-base sm:text-lg font-semibold text-gray-900 list-none">
                  <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-purple-100 text-purple-700 text-sm font-bold shrink-0 select-none group-open:bg-purple-700 group-open:text-white transition-all"><span className="group-open:hidden">+</span><span className="hidden group-open:inline">−</span></span>
                  <span className="pt-1">{faq.q}</span>
                </summary>
                <div className="mt-5 ml-12 text-gray-600 leading-relaxed border-t border-purple-100 pt-5"><p>{faq.a}</p></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-br from-purple-50/20 to-white">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">More Budget Gift Guides</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'Gifts Under ₹500', href: '/gifts/under-500', text: 'Smart picks when you want affordable, useful gifting.' },
              { title: 'Gifts Under ₹1,000', href: '/gifts/under-1000', text: 'Budget-conscious ideas that still feel thoughtful.' },
              { title: 'Gifts Under ₹5,000', href: '/gifts/under-5000', text: 'Stepping up for larger, more premium presents.' },
              { title: 'Gifts Under ₹10,000', href: '/gifts/under-10000', text: 'Broader gifting options for bigger budgets.' },
            ].map((link) => (
              <Link key={link.title} href={link.href} className="rounded-3xl border border-purple-200 bg-white p-6 shadow-sm hover:border-purple-400 hover:shadow-md transition-all">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{link.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{link.text}</p>
                <span className="inline-flex items-center gap-2 text-purple-700 font-medium">Explore <ArrowRight className="h-4 w-4" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-linear-to-r from-purple-950 via-violet-900 to-fuchsia-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"><div className="absolute top-10 left-10 text-[200px] font-black text-purple-200 select-none">L</div><div className="absolute bottom-10 right-10 text-[200px] font-black text-purple-200 select-none">V</div></div>
        <div className="mx-auto max-w-6xl text-center relative z-10">
          <p className="text-xs uppercase tracking-[0.4em] text-purple-300 mb-6 font-medium">LoveVerse Editorial Guide</p>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-tight mb-8">A thoughtful gift does not need a luxury label.</h2>
          <p className="text-lg sm:text-xl leading-relaxed max-w-4xl mx-auto text-purple-100 font-light">This guide is organized around budget, usefulness, variety and recipient fit. Gift ideas are reviewed for practical value and whether they make sense within the stated budget.</p>
          <div className="grid sm:grid-cols-3 gap-4 max-w-6xl mx-auto mt-12 mb-12">
            <div className="rounded-2xl border border-purple-200/20 bg-white/5 backdrop-blur-sm p-5"><p className="text-2xl font-bold text-purple-200">₹800</p><p className="text-purple-300 text-sm mt-1">Useful everyday finds</p></div>
            <div className="rounded-2xl border border-purple-200/20 bg-white/5 backdrop-blur-sm p-5"><p className="text-2xl font-bold text-purple-200">₹1,500</p><p className="text-purple-300 text-sm mt-1">Creative and lifestyle gifts</p></div>
            <div className="rounded-2xl border border-purple-200/20 bg-white/5 backdrop-blur-sm p-5"><p className="text-2xl font-bold text-purple-200">₹2,000</p><p className="text-purple-300 text-sm mt-1">Best value across categories</p></div>
          </div>
          <Link href="/gifts" className="inline-flex items-center justify-center rounded-full border-2 border-purple-200 bg-purple-600 px-8 py-4 text-lg font-semibold text-white shadow-xl shadow-purple-500/30 transition hover:bg-purple-500 hover:border-purple-300">
            Explore All Gift Guides <ArrowRight className="ml-3 h-5 w-5" />
          </Link>
        </div>
      </section>

      <GiftFinderBanner heading="Still Not Sure?" description="Answer 5 quick questions and find gift ideas under ₹2,000 based on your recipient, budget preference, interests and gift type." />
    <GiftDecisionNotes category="under-2000" /></main>
  );
}
