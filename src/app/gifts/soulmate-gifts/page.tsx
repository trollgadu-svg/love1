import { Metadata } from 'next'
import { getSEOTitle } from '@/lib/seo-utils';;
import Link from 'next/link';
import { Heart, Sparkles, Crown, MapPin, Gift, Globe, ChevronRight, ArrowRight } from 'lucide-react';

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Soulmate Gifts (2026) | 101 Deep Ideas | LoveVerse",
  description:
    'Discover soulmate gifts that celebrate deep connection, destiny, and forever love. Explore meaningful keepsakes, personalized gifts, luxury experiences, memory gifts, and romantic soulmate gift ideas.',
  keywords:
    'soulmate gifts, meaningful gifts for soulmate, gifts for my forever person, deep romantic gifts, soulmate jewelry, memory gifts for soulmate, luxury romantic gifts',
  openGraph: {
    url: "https://myloveverse.com/gifts/soulmate-gifts",
    title: 'Soulmate Gifts (2026): 101 Deep & Meaningful Gift Ideas For Your Forever Person | LoveVerse',
    description:
      'Discover soulmate gifts that celebrate connection, destiny, memories, and forever love through keepsakes, experiences, jewelry, and personalized ideas.',
  
   siteName: 'LoveVerse',
    images: [
      {
        url: "/og/gifts.jpg",
        width: 1200,
        height: 630,
        alt: 'LoveVerse Soulmate Gift Collection',
      },
    ],
    type: 'website',
    },
  twitter: {
    card: 'summary_large_image',
    title: 'Soulmate Gifts — LoveVerse',
    description:
      'Explore meaningful soulmate gifts, personalized keepsakes, luxury experiences, and unforgettable romantic ideas for your forever person.',
  },
  alternates: {
    canonical: "https://myloveverse.com/gifts/soulmate-gifts",
  },
};

const finderWho = [
  { label: 'Girlfriend', icon: Heart, href: '/gifts/gifts-for-girlfriend' },
  { label: 'Boyfriend', icon: Crown, href: '/gifts/gifts-for-boyfriend' },
  { label: 'Wife', icon: Sparkles, href: '/gifts/gifts-for-wife' },
  { label: 'Husband', icon: Gift, href: '/gifts/gifts-for-husband' },
  { label: 'Partner', icon: Globe, href: '/gifts' },
  { label: 'Couple', icon: MapPin, href: '/gifts/experience-gifts-for-couples' },
];

const finderStyles = [
  'Memory',
  'Luxury',
  'Experience',
  'Jewelry',
  'Personalized',
  'Adventure',
];

const editorPicks = [
  {
    title: '🏆 Best Overall Soulmate Gift',
    item: 'Custom Love Story Book',
    description:
      'A beautifully designed book that traces your journey together, from first meetings to future promises. Perfect for a soulmate who treasures every chapter of your love story.',
  },
  {
    title: '🏆 Most Emotional',
    item: 'Letters For The Future',
    description:
      'A set of handwritten letters saved for future milestones, quiet mornings, and the days when they need to feel loved all over again.',
  },
  {
    title: '🏆 Best Luxury',
    item: 'Private Maldives Escape',
    description:
      'A sunset villa, crystal waters, and a private celebration designed to make your soulmate feel both adored and deeply known.',
  },
  {
    title: '🏆 Best Memory Gift',
    item: 'Relationship Timeline Album',
    description:
      'A custom album that turns your milestones into a visual story — from first dates and anniversaries to the moments you knew forever was real.',
  },
  {
    title: '🏆 Best Personalized',
    item: 'Coordinates Necklace',
    description:
      'A delicate necklace engraved with the place you first met, first kissed, or said “forever.” It becomes a secret symbol only the two of you share.',
  },
];

const soulmateJewelry = [
  'Coordinates Necklace',
  'Engraved Ring',
  'Matching Bracelets',
  'Birthstone Pendant',
  'Lockets With Photos',
  'Hidden Message Jewelry',
];

const memoryGifts = [
  'Memory Box',
  'Relationship Journal',
  'Future Letter Set',
  'Custom Photo Album',
  'First Date Map',
  'Heirloom Keepsake Box',
];

const experienceGifts = [
  'Weekend Escape',
  'Sunset Cruise',
  'Spa Retreat',
  'Private Chef Dinner',
  'Hot Air Balloon',
  'Adventure Weekend',
];

const stageSections = [
  {
    title: 'New Relationship',
    items: ['Handwritten Note', 'Experience Gift', 'Photo Keepsake', 'Custom Jewelry'],
  },
  {
    title: '1 Year',
    items: ['Relationship Timeline Album', 'Engraved Piece', 'Memory Box', 'Anniversary Trip'],
  },
  {
    title: 'Engaged',
    items: ['Proposal Keepsake', 'Love Story Book', 'Partner Portrait', 'Custom Ring Box'],
  },
  {
    title: 'Newly Married',
    items: ['Wedding Memory Book', 'Personalized Artwork', 'Romantic Retreat', 'Keepsake Box'],
  },
  {
    title: '5 Years',
    items: ['Heirloom Jewelry', 'Custom Collection', 'Destination Gift', 'Letters For The Future'],
  },
  {
    title: '10 Years',
    items: ['Legacy Gift', 'Private Getaway', 'Anniversary Album', 'Personalized Timepiece'],
  },
  {
    title: '25 Years',
    items: ['Silver Keepsake', 'Memory Vault', 'Luxury Experience', 'Custom Family Gift'],
  },
];

const loveLanguageSections = [
  {
    label: 'Quality Time',
    gift: 'Weekend Getaway',
    description:
      'Choose a gift that gives you space to be together without distractions. A soulmate values moments that feel truly shared and uninterrupted.',
  },
  {
    label: 'Words Of Affirmation',
    gift: 'Future Letters',
    description:
      'A gift of written love holds the words they can return to again and again, especially when life gets busy or they need to feel understood.',
  },
  {
    label: 'Receiving Gifts',
    gift: 'Heirloom Jewelry',
    description:
      'A physical token can become a daily reminder of your bond, especially when it is chosen with their story and style in mind.',
  },
  {
    label: 'Acts Of Service',
    gift: 'Surprise Experience',
    description:
      'Take the burden away from them by planning the experience, the details, and the reveal so they only feel cared for and seen.',
  },
  {
    label: 'Physical Touch',
    gift: 'Spa Retreat',
    description:
      'Choose a gift that invites closeness, comfort, and a slow, intentional moment to reconnect physically and emotionally.',
  },
];

const personalitySections = [
  { title: 'Romantic Souls', items: ['Love Letters', 'Candlelit Dinner', 'Keepsake Jewelry', 'Love Story Book'] },
  { title: 'Travel Lovers', items: ['Surprise Getaway', 'First Date Map', 'Destination Journal', 'Passport Photo Album'] },
  { title: 'Book Lovers', items: ['Custom Book', 'Reading Nook Gift', 'Love Poetry Collection', 'Personalized Bookmark'] },
  { title: 'Food Lovers', items: ['Private Chef Dinner', 'Gourmet Gift Basket', 'Cooking Class', 'Wine Tasting Experience'] },
  { title: 'Luxury Lovers', items: ['Designer Jewelry', 'Private Retreat', 'Fine Watch', 'Artisan Keepsake'] },
  { title: 'Creative Souls', items: ['Custom Artwork', 'Couples Workshop', 'Handmade Gift Set', 'Memory Collage'] },
  { title: 'Adventure Seekers', items: ['Hot Air Balloon', 'Outdoor Escape', 'Couples Hiking Trip', 'Adventure Journal'] },
];

const occasionSections = [
  { title: 'Birthday', items: ['Custom Keepsake', 'Experience Gift', 'Personalized Surprise', 'Memory Box'] },
  { title: 'Anniversary', items: ['Memory Album', 'Matching Jewelry', 'Private Trip', 'Future Letters'] },
  { title: 'Valentine’s Day', items: ['Love Story Book', 'Romantic Dinner', 'Engraved Gift', 'Memory Timeline'] },
  { title: 'Christmas', items: ['Personalized Ornament', 'Keepsake Box', 'Cozy Gift Bundle', 'Custom Photo Gift'] },
  { title: 'Wedding', items: ['Wedding Memory Book', 'Couples Artwork', 'Anniversary Gift', 'Luxury Experience'] },
  { title: 'Proposal', items: ['Proposal Keepsake', 'Engraved Jewelry', 'Private Dinner', 'Destination Gift'] },
];

const comparisonRows = [
  { giftType: 'Love Story Book', romance: '10/10', personalization: '10/10', longevity: '10/10' },
  { giftType: 'Jewelry', romance: '9/10', personalization: '8/10', longevity: '10/10' },
  { giftType: 'Travel Experience', romance: '10/10', personalization: '6/10', longevity: '9/10' },
  { giftType: 'Memory Box', romance: '10/10', personalization: '10/10', longevity: '10/10' },
];

const budgetSections = [
  {
    title: 'Soulmate Gifts Under ₹4,000 ($50)',
    description:
      'Small budgets can still feel deeply soulful. Choose a perfectly written card, a custom playlist, a framed photo, or a tiny keepsake that carries a big story.',
    items: ['Handwritten note collection', 'Custom photo keychain', 'Personalized candle', 'Memory jar'],
  },
  {
    title: 'Soulmate Gifts Under ₹8,000 ($100)',
    description:
      'This range is ideal for meaningful, affordable soulmate gifts. Look for thoughtful personalization, small keepsakes, and experiences that feel intimate and intentional.',
    items: ['Engraved jewelry charm', 'Love letter set', 'Photo collage frame', 'Custom love map print'],
  },
  {
    title: 'Soulmate Gifts Under ₹20,000 ($250)',
    description:
      'At this level, you can choose premium materials and rich storytelling. Think custom journals, engraved necklaces, memory boxes, or a surprise experience with special details.',
    items: ['Relationship timeline album', 'Coordinates necklace', 'Custom story book', 'Private dinner experience'],
  },
  {
    title: 'Luxury Soulmate Gifts',
    description:
      'Luxury soulmate gifts are about emotional richness as much as quality. Choose experiences or keepsakes that feel rare, elegant, and deeply personal.',
    items: ['Bespoke jewelry piece', 'Private getaway', 'Fine art keepsake', 'Custom engagement surprise'],
  },
  {
    title: 'Ultra Luxury Soulmate Gifts',
    description:
      'For milestone moments, ultra luxury soulmate gifts create stories that last a lifetime. Think private island retreats, commissioned heirloom jewelry, or once-in-a-lifetime experiences.',
    items: ['Private villa escape', 'Commissioned artwork', 'Luxury destination celebration', 'Bespoke family heirloom'],
  },
];

const timelineSteps = [
  {
    title: 'First Connection',
    detail: 'Choose a gift that reminds them of the moment you first knew you were meant to be together. It becomes the first chapter of your shared narrative.',
  },
  {
    title: 'Meaningful Milestone',
    detail: 'Mark anniversaries, engagement moments, or major life changes with a gift that feels like a promise preserved in time.',
  },
  {
    title: 'Private Ritual',
    detail: 'Create a giving ritual that belongs to just the two of you — a yearly keepsake, a recurring travel tradition, or a letter exchange.',
  },
  {
    title: 'Future Memory',
    detail: 'Choose a gift that looks forward as much as it looks back, inviting you both to build the next chapter together.',
  },
];

const peopleAlsoSearchFor = [
  'Meaningful Gifts',
  'Forever Gifts',
  'Long Distance Gifts',
  'Anniversary Gifts',
  'Proposal Gifts',
  'Luxury Romantic Gifts',
];

const quickFinderCards = [
  { emoji: '💌', label: 'Emotion', items: 'Letters, Keepsakes, Jewelry' },
  { emoji: '🌍', label: 'Adventure', items: 'Trips, Retreats, Getaways' },
  { emoji: '💎', label: 'Luxury', items: 'Fine Jewelry, Private Dinners, Bespoke Gifts' },
  { emoji: '📝', label: 'Personalized', items: 'Custom Books, Engravings, Memory Maps' },
  { emoji: '🎁', label: 'Budget Friendly', items: 'DIY Moments, Photo Gifts, Thoughtful Tokens' },
  { emoji: '💕', label: 'Couples', items: 'Shared Rituals, Date Experiences, Keepsake Albums' },
];

const loveVerseStories = [
  {
    title: 'The Letter She Opened 10 Years Later',
    tagline: 'A promise kept in ink, sealed for the moments she needed it most.',
    story:
      'When he proposed, he gave her thirteen envelopes. Each one was labeled with a future moment — “Open when you miss me,” “Open on your next big day,” “Open when you need to remember why we chose forever.” The first few were read with laughter, the later ones with tears. Ten years later, the last envelope was opened on a rainy night when they were both exhausted and quietly grateful. In the letter, he reminded her of the first time he knew she was the one, of a kitchen dance, of a shared sunrise in a cheap motel room. The words were simple, but the timing made them sacred. She still keeps the unopened envelope from the day she retires, the idea that their story is not just yesterday’s memories but every tomorrow he wants to write with her.',
  },
  {
    title: 'The Necklace He Never Removed',
    tagline: 'A gift that became the quiet anchor of a busy life.',
    story:
      'She thought the evening would end with a dinner. Instead, he arrived at her door with a small velvet box and a map of the city they had explored together. Inside was a delicate necklace engraved with the coordinates of the cafe where they had first met. The inscription was hidden in a way only she would see when she raised her hand to brush her hair away. It became part of her morning routine, a shimmering reminder on days when travel, work, and family pulled her in every direction. Over the years, the necklace was polished, layered, and sometimes forgotten beneath sweaters. Still, each time she reached for it, the memory of that unforgettable night returned, making the gift feel like a pact they had made with themselves to keep choosing each other.',
  },
  {
    title: 'The Gift That Followed Them Around The World',
    tagline: 'A travel keepsake that turned every destination into a shared chapter.',
    story:
      'They had promised each other that travel would always be part of their love story. On their fifth anniversary, he gave her a leather travel journal and a matching passport holder engraved with their initials. The first page was filled with a map and a short letter describing their journey so far — the markets in Marrakech, the quiet train ride through Tuscany, the midnight street food in Bangkok. Every country added a new page, each paragraph written in cafes, hotel rooms, and airport lounges. The journal became less about places and more about how they felt there: the thrill of discovering a new culture, the way her hand fit in his on the cobblestone streets, the quiet moments of watching sunsets that felt too perfect to be real. Years later, when they looked back at the journal, it read like a love story stitched together by the world itself.',
  },
  {
    title: 'The Memory Box Their Children Discovered',
    tagline: 'A small wooden box that turned family history into a treasured lesson.',
    story:
      'They had built a quiet ritual of collecting small pieces of their life together — ticket stubs, handwritten notes, a pressed flower from their wedding bouquet. He found a hand-carved wooden box at an antique market and asked her to help fill it with the moments that mattered most. The box sat on their shelf for years, a private archive of ordinary days and unforgettable evenings. One afternoon, their children opened it while searching for a game, and what they found became a family story. The children read the letters, traced the photos, and listened to the way their parents described their first home, a surprise trip, and a simple dinner that had changed everything. The box became more than a gift; it became a bridge between the world they had created and the one they were passing on. It taught the next generation that love is built from both grand gestures and quiet, tender details.',
  },
];

const giftMistakes = [
  'Being Generic',
  'Ignoring Shared Memories',
  'Choosing Price Over Meaning',
  'Copying Trends',
  'Rushing The Gift',
];

const soulmateChecklist = [
  {
    title: 'Start with one shared memory',
    description: 'Pick a single moment that changed your relationship, then let the gift bring that memory back in a meaningful way.',
  },
  {
    title: 'Match the gift to their love language',
    description: 'Think of whether they feel most loved by words, time together, thoughtful acts, gifts, or physical closeness.',
  },
  {
    title: 'Choose a personal detail',
    description: 'Add a secret engraving, a location, a phrase, or a keepsake that only your soulmate would recognize.',
  },
  {
    title: 'Make the presentation part of the experience',
    description: 'A beautiful reveal, a handwritten note, or a small ritual will make the gift feel intentional and unforgettable.',
  },
  {
    title: 'Balance beauty with meaning',
    description: 'The best soulmate gifts are more about what they represent than what they cost. Choose something that feels timeless, not trendy.',
  },
];

const faqs = [
  { question: 'What is a soulmate gift?', answer: 'A soulmate gift is a present chosen for its emotional meaning, connection to shared history, and the sense that it honors a deep, lasting relationship.' },
  { question: 'What do you give your soulmate?', answer: 'Give your soulmate a gift that reflects your shared story, their love language, and the future you want to build together. Think memory gifts, personalized keepsakes, or a meaningful experience.' },
  { question: 'What is the most meaningful soulmate gift?', answer: 'The most meaningful soulmate gifts are personalized items or experiences that tie directly to your journey — like a custom love story book, a private escape, or a piece of jewelry engraved with a special location.' },
  { question: 'Are soulmate gifts romantic?', answer: 'Yes. Soulmate gifts are romantic because they celebrate deep connection, emotional intimacy, and the shared promise of forever love.' },
  { question: 'Can soulmate gifts be personalized?', answer: 'Absolutely. Personalized gifts are often the strongest soulmate gifts because they feel unique, thoughtful, and deeply connected to your story.' },
  { question: 'How do I choose a soulmate gift?', answer: 'Choose a soulmate gift by listening closely to their dreams, honoring your shared memories, and selecting something that feels timeless rather than trendy.' },
  { question: 'Is a soulmate gift the same as a romantic gift?', answer: 'A soulmate gift is a type of romantic gift that emphasizes connection, destiny, and emotional resonance over simply being beautiful or expensive.' },
  { question: 'Can an experience be a soulmate gift?', answer: 'Yes. A shared experience can be one of the most powerful soulmate gifts because it creates memories and deepens your bond in real time.' },
];

const relatedGuides = [
  { title: 'Gifts For Girlfriend', href: '/gifts/gifts-for-girlfriend' },
  { title: 'Gifts For Wife', href: '/gifts/gifts-for-wife' },
  { title: 'Personalized Romantic Gifts', href: '/gifts/personalized-romantic-gifts' },
  { title: 'Luxury Romantic Gifts', href: '/gifts/luxury-romantic-gifts' },
  { title: 'Proposal Gifts', href: '/gifts/proposal-gifts' },
];

export default function SoulmateGiftsPage() {
  return (
    <main className="bg-white text-slate-900">
      <section className="relative overflow-hidden bg-linear-to-br from-pink-50 via-white to-red-50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(236,72,153,0.15),transparent_40%)]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="mx-auto max-w-7xl lg:mx-0">
              <p className="mb-6 text-sm font-semibold uppercase tracking-[0.3em] text-pink-700">Soulmate Gifts</p>
              <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                101 Meaningful Gifts
                <br />
                For Your Forever Person
              </h1>
              <p className="mt-8 text-lg leading-8 text-slate-700">
                Some gifts are purchased. The best soulmate gifts are remembered forever. Discover keepsakes, experiences, and unforgettable ways to celebrate the deepest connection in your life.
              </p>
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                <div className="rounded-3xl bg-white/90 px-6 py-5 shadow-sm ring-1 ring-pink-100">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Read</p>
                  <p className="mt-2 text-3xl font-bold text-slate-950">18 Min</p>
                </div>
                <div className="rounded-3xl bg-white/90 px-6 py-5 shadow-sm ring-1 ring-pink-100">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Ideas</p>
                  <p className="mt-2 text-3xl font-bold text-slate-950">101 Gift Ideas</p>
                </div>
                <div className="rounded-3xl bg-white/90 px-6 py-5 shadow-sm ring-1 ring-pink-100">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Updated</p>
                  <p className="mt-2 text-3xl font-bold text-slate-950">2026</p>
                </div>
              </div>
            </div>
            <div className="relative mx-auto max-w-md lg:mx-0">
              <div className="rounded-4xl bg-linear-to-br from-pink-100 via-white to-red-100 p-6 shadow-2xl ring-1 ring-pink-200">
                <div className="rounded-3xl bg-slate-950 p-6 text-white shadow-lg">
                  <p className="uppercase tracking-[0.35em] text-xs text-pink-200">Premium</p>
                  <h2 className="mt-4 text-3xl font-black">Luxury Couple</h2>
                  <p className="mt-4 text-sm leading-6 text-slate-200">A refined moment for two, wrapped in intimacy and unforgettable style.</p>
                </div>
                <div className="mt-6 grid gap-4">
                  <div className="rounded-3xl bg-white p-6 shadow-lg ring-1 ring-slate-200">
                    <p className="text-sm uppercase tracking-[0.35em] text-pink-700">Feature</p>
                    <p className="mt-3 text-xl font-semibold text-slate-950">Memory Book</p>
                  </div>
                  <div className="rounded-3xl bg-white p-6 shadow-lg ring-1 ring-slate-200">
                    <p className="text-sm uppercase tracking-[0.35em] text-pink-700">Feature</p>
                    <p className="mt-3 text-xl font-semibold text-slate-950">Soulmate Jewelry</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="table-of-contents" className="border-t border-slate-200 bg-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-slate-950">On this page</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { label: 'What Is A Soulmate Gift', href: '#what-is-a-soulmate-gift' },
              { label: 'Best Soulmate Gifts', href: '#best-gifts' },
              { label: 'Budget Guide', href: '#budget-guides' },
              { label: 'Personalized Gifts', href: '#personalized' },
              { label: 'Luxury Gifts', href: '#luxury' },
              { label: 'Jewelry', href: '#jewelry' },
              { label: 'Stories', href: '#stories' },
              { label: 'FAQ', href: '#faq' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm font-semibold text-slate-950 transition hover:border-pink-300 hover:bg-pink-50"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div className="rounded-4xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
              <h2 className="text-3xl font-bold text-slate-950">Soulmate Gift Finder</h2>
              <p className="mt-4 text-slate-600">
                Find the perfect soulmate gift by the person, the style, and the story you want to honor. Start with who they are, then choose a gift that feels timeless.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {finderWho.map((card) => {
                  const Icon = card.icon;
                  return (
                    <Link
                      key={card.label}
                      href={card.href}
                      className="group rounded-3xl border border-slate-200 bg-slate-50 p-6 transition hover:border-pink-300 hover:bg-pink-50"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-pink-100 text-pink-600">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="font-semibold text-slate-900">{card.label}</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {finderStyles.map((style) => (
                  <div key={style} className="rounded-3xl border border-slate-200 bg-white p-5 text-center text-sm font-semibold text-slate-700 shadow-sm">
                    {style}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-4xl bg-linear-to-br from-pink-100 via-white to-red-100 p-8 shadow-sm ring-1 ring-pink-200">
              <h3 className="text-xl font-semibold text-slate-950">How to use this guide</h3>
              <p className="mt-4 text-slate-600">
                Start with a section that matches your soulmate’s story. Whether you want keepsakes, experiences, personalized jewelry, or luxury moments, each section will help you choose a gift that feels intentional and unforgettable.
              </p>
              <div className="mt-6 space-y-4 text-sm text-slate-700">
                <p>• Discover gifts that feel like destiny, not just another present.</p>
                <p>• Choose from categories built around love language, occasion, personality, and relationship stage.</p>
                <p>• Use stories, symbolism, and historic soulmate traditions to make your gift feel extra meaningful.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-slate-950">Editor’s Choice</h2>
          <p className="mt-3 max-w-7xl text-slate-600">These are the soulmate gifts our editors believe tell the strongest love story.</p>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {editorPicks.map((pick) => (
              <div key={pick.title} className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-700">{pick.title}</p>
                <h3 className="mt-4 text-2xl font-semibold text-slate-950">{pick.item}</h3>
                <p className="mt-4 text-slate-600">{pick.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="what-is-a-soulmate-gift" className="border-t border-slate-200 bg-slate-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <div className="rounded-4xl bg-white p-10 shadow-sm ring-1 ring-slate-200">
              <h2 className="text-3xl font-bold text-slate-950">What Is A Soulmate Gift?</h2>
              <p className="mt-6 text-slate-700 leading-8">
                A soulmate gift goes far beyond the object itself. It is chosen to mirror the emotional connection, the memories you have built, and the promise of what comes next. Soulmate gifts are both a tangible reminder of the past and a quiet vow for the future.
              </p>
              <div className="mt-8 space-y-6 text-slate-700 leading-8">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">Emotional connection</h3>
                  <p>
                    The best soulmate gifts are rooted in understanding. They speak to how well you know your partner, what matters to them most, and the moments that made your relationship feel inevitable.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">Symbolism</h3>
                  <p>
                    Symbols make a gift memorable. A necklace that marks your first meeting place, a book that tells your shared story, or a ring that reflects your future all turn ordinary items into meaningful tokens.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">Destiny and shared journey</h3>
                  <p>
                    Soulmate gifts often feel like they were meant to be. They honour the path you walked together, the choices that brought you to each other, and the way you imagine your life unfolding.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">Memories and future vision</h3>
                  <p>
                    The strongest gifts combine a memory with a future intention. A memory gift reminds your soulmate of what you have already built; a future-focused gift invites them into the promise of what’s still to come.
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-4xl bg-pink-950/5 p-10 text-slate-950 shadow-sm ring-1 ring-pink-200">
              <h3 className="text-2xl font-semibold">Words that matter</h3>
              <p className="mt-4 leading-8 text-slate-700">
                Soulmate gifts are about more than beauty. They are about the feeling of being seen, understood, and chosen again and again. When you choose a soulmate gift, you are choosing a gesture that can be held, read, worn, or remembered forever.
              </p>
              <div className="mt-8 space-y-4 rounded-3xl bg-white p-6 text-slate-700 shadow-sm">
                <p className="font-semibold text-slate-900">Best soulmate gifts:</p>
                <ul className="list-disc space-y-2 pl-5 text-sm">
                  <li>Personalized keepsakes with private meaning.</li>
                  <li>Memory-rich experiences that become stories.</li>
                  <li>Jewelry with an emotional secret or symbol.</li>
                  <li>Luxury gestures that feel intimate, not showy.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="signs" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.75fr] lg:items-start">
            <div>
              <h2 className="text-3xl font-bold text-slate-950">Signs You’ve Found Your Soulmate</h2>
              <p className="mt-4 text-slate-600 leading-8">
                These are the feelings that make a soulmate gift feel right. They are the deep, searchable ideas people look for when they want to celebrate forever love.
              </p>
            </div>
            <div className="rounded-4xl bg-slate-50 p-8 shadow-sm ring-1 ring-slate-200">
              <p className="text-sm uppercase tracking-[0.3em] text-pink-700">Soulmate signs</p>
              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-lg font-semibold text-slate-950">You feel understood.</p>
                  <p className="text-slate-600">They know the small things, the hidden ways you feel loved, and the quiet details that matter most.</p>
                </div>
                <div>
                  <p className="text-lg font-semibold text-slate-950">You grow together.</p>
                  <p className="text-slate-600">Your relationship feels like a shared journey, not a fixed destination. You push each other forward with care.</p>
                </div>
                <div>
                  <p className="text-lg font-semibold text-slate-950">You feel safe.</p>
                  <p className="text-slate-600">There is comfort in vulnerability, trust in the hard conversations, and peace in knowing you can be your whole self.</p>
                </div>
                <div>
                  <p className="text-lg font-semibold text-slate-950">You share values.</p>
                  <p className="text-slate-600">The big decisions align, the way you love feels similar, and you both care about the same future.</p>
                </div>
                <div>
                  <p className="text-lg font-semibold text-slate-950">You imagine the future together.</p>
                  <p className="text-slate-600">Your gift should feel like part of that future — a promise, a memory, or a tradition you both want to keep.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="best-gifts" className="border-t border-slate-200 bg-slate-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_0.65fr] lg:items-start">
            <div>
              <h2 className="text-3xl font-bold text-slate-950">Best Soulmate Gifts</h2>
              <p className="mt-4 max-w-7xl text-slate-600">A quick comparison of soulmate gift categories helps you choose the right direction — the type of gift, the emotional pull, and the moments it is made to celebrate.</p>
              <div className="mt-10 overflow-hidden rounded-4xl border border-slate-200 bg-white shadow-sm">
                <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-6 py-4 font-semibold uppercase tracking-[0.18em] text-slate-700">Gift type</th>
                      <th className="px-6 py-4 font-semibold uppercase tracking-[0.18em] text-slate-700">Romance</th>
                      <th className="px-6 py-4 font-semibold uppercase tracking-[0.18em] text-slate-700">Personalization</th>
                      <th className="px-6 py-4 font-semibold uppercase tracking-[0.18em] text-slate-700">Longevity</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {comparisonRows.map((row) => (
                      <tr key={row.giftType} className="hover:bg-slate-50">
                        <td className="px-6 py-5 font-semibold text-slate-950">{row.giftType}</td>
                        <td className="px-6 py-5 text-slate-700">{row.romance}</td>
                        <td className="px-6 py-5 text-slate-700">{row.personalization}</td>
                        <td className="px-6 py-5 text-slate-700">{row.longevity}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="rounded-4xl bg-pink-50 p-8 shadow-sm ring-1 ring-pink-200">
              <h3 className="text-2xl font-semibold text-slate-950">How to read the chart</h3>
              <p className="mt-4 text-slate-600 leading-8">Use romance as the emotional spark, personalization as the level of private meaning, and longevity as the gift’s ability to become a keepsake you return to again and again.</p>
              <ul className="mt-6 space-y-3 text-slate-700">
                <li>Love Story Books are ideal when memory and meaning matter most.</li>
                <li>Jewelry works best when you want a daily reminder of your connection.</li>
                <li>Travel and experiences deepen the relationship with a shared chapter.</li>
                <li>Memory Boxes capture the small moments that become your family history.</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              'Custom Love Story Book',
              'Memory Box',
              'Coordinates Necklace',
              'Relationship Journal',
              'Soulmate Artwork',
              'Photo Album',
              'Forever Letter Collection',
              'Star Map',
              'Engraved Keepsake',
            ].map((item) => (
              <div key={item} className="rounded-4xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-lg">
                <p className="text-xl font-semibold text-slate-950">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="budget-guides" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-slate-950">Soulmate Gift Budget Guide</h2>
          <p className="mt-4 max-w-7xl text-slate-600">Find soulmate gifts that feel meaningful at every budget level, from intimate tokens to luxurious experiences that become part of your shared story.</p>
          <div className="mt-10 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {budgetSections.map((section) => (
              <div key={section.title} className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
                <h3 className="text-2xl font-semibold text-slate-950">{section.title}</h3>
                <p className="mt-4 text-slate-600 leading-7">{section.description}</p>
                <ul className="mt-6 space-y-3 text-slate-700">
                  {section.items.map((item) => (
                    <li key={item} className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-800">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="personalized" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="rounded-4xl bg-pink-50 p-10 shadow-sm ring-1 ring-pink-200">
              <h2 className="text-3xl font-bold text-slate-950">Personalized Soulmate Gifts</h2>
              <p className="mt-4 text-slate-600 leading-8">
                Personalized gifts tell your soulmate that your relationship has a private language all its own. These are gifts that only the two of you can fully understand.
              </p>
              <ul className="mt-6 space-y-3 text-slate-700">
                <li>Engraved Jewelry</li>
                <li>Coordinates Gifts</li>
                <li>Custom Books</li>
                <li>Love Letters</li>
                <li>Custom Maps</li>
                <li>Photo Books</li>
              </ul>
              <Link
                href="/gifts/personalized-romantic-gifts"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-pink-600 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-pink-700 transition"
              >
                Explore Personalized Gifts <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {soulmateJewelry.slice(0, 6).map((item) => (
                <div key={item} className="rounded-4xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                  <p className="font-semibold text-slate-950">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="luxury" className="border-t border-slate-200 bg-slate-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-950">Luxury Soulmate Gifts</h2>
              <p className="mt-4 text-slate-600 leading-8">
                Luxury soulmate gifts should feel intimate, not showy. They are luxury because of the thought, the experience, and the way they are designed around your unique love story.
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {['Private Island', 'Luxury Travel', 'Designer Jewelry', 'Fine Watches', 'Luxury Wellness Retreats', 'Custom Art Commissions'].map((item) => (
                  <li key={item} className="rounded-3xl bg-white p-4 text-slate-700 shadow-sm ring-1 ring-slate-200">{item}</li>
                ))}
              </ul>
              <Link
                href="/gifts/luxury-romantic-gifts"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-slate-800 transition"
              >
                See Luxury Romantic Gifts <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="rounded-4xl bg-white p-10 shadow-sm ring-1 ring-slate-200">
              <h3 className="text-2xl font-semibold text-slate-950">Luxury gift ideas for a soulmate</h3>
              <div className="mt-6 space-y-5 text-slate-700">
                <p>
                  A private Maldives escape, a surprise weekend in a historic villa, or a bespoke jewelry piece can all be soulmate gifts when they are chosen for emotional meaning as much as quality.
                </p>
                <p>
                  Luxury does not mean distant. It means a thoughtful, elevated moment that feels personal — a gift that can be cherished again and again.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="jewelry" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-4xl bg-linear-to-tr from-pink-50 via-white to-red-50 p-10 shadow-sm ring-1 ring-pink-200">
            <h2 className="text-3xl font-bold text-slate-950">Soulmate Jewelry</h2>
            <p className="mt-4 text-slate-600 leading-8">
              Jewelry for a soulmate is not just beautiful. It is meaningful every time it is worn, whether through engraved names, birthstones, coordinates, or a secret message you both carry close.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {soulmateJewelry.map((item) => (
                <div key={item} className="rounded-3xl bg-white p-6 text-slate-700 shadow-sm ring-1 ring-slate-200">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="memory-gifts" className="border-t border-slate-200 bg-slate-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-slate-950">Soulmate Memory Gifts</h2>
          <p className="mt-4 text-slate-600 leading-8">
            Memory gifts are the soulmate gift category that feels most like a personal time capsule. They preserve the small moments, the inside jokes, and the milestones you will revisit for years.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {memoryGifts.map((item) => (
              <div key={item} className="rounded-4xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <p className="font-semibold text-slate-950">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="experience-gifts" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-slate-950">Soulmate Experience Gifts</h2>
          <p className="mt-4 text-slate-600 leading-8">
            Experiences are gifts you carry in your heart. For soulmates, they create new memories, deepen trust, and turn ordinary days into stories you tell forever.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {experienceGifts.map((item) => (
              <div key={item} className="rounded-4xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <p className="font-semibold text-slate-950">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="soulmate-quote" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-4xl bg-linear-to-r from-pink-50 via-white to-slate-50 p-12 text-center shadow-sm ring-1 ring-pink-200">
            <p className="text-6xl font-black leading-none text-pink-200">“</p>
            <p className="mt-6 text-2xl font-semibold text-slate-950">The soulmate gift is the one that feels like it belonged in your story before it was ever wrapped. It arrives as a memory, a promise, and a bridge to every chapter yet to come.</p>
            <p className="mt-6 text-base text-slate-600">Make your gift feel like a secret language only the two of you understand — one that will be remembered long after the moment has passed.</p>
          </div>
        </div>
      </section>

      <section id="gift-timeline" className="border-t border-slate-200 bg-slate-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-slate-950">A Soulmate Gift Timeline</h2>
          <p className="mt-4 max-w-7xl text-slate-600">Soulmate gifts are not just one moment. They can be part of a timeline of connection — from first sparks to lifelong rituals.</p>
          <div className="mt-10 relative">
            <div className="absolute left-5 top-0 h-full w-px bg-pink-200" aria-hidden="true" />
            <div className="space-y-10">
              {timelineSteps.map((step, index) => (
                <div key={step.title} className="relative pl-14">
                  <div className="absolute left-0 top-2 flex h-10 w-10 items-center justify-center rounded-full bg-pink-600 text-sm font-semibold text-white">{index + 1}</div>
                  <h3 className="text-2xl font-semibold text-slate-950">{step.title}</h3>
                  <p className="mt-3 text-slate-600 leading-8 max-w-7xl">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="relationship-stage" className="border-t border-slate-200 bg-slate-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-slate-950">Soulmate Gifts By Relationship Stage</h2>
          <p className="mt-4 text-slate-600 leading-8">
            The right soulmate gift changes as your relationship grows. Use this guide to match the moment you are in with a gift that feels meaningful for now.</p>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {stageSections.map((section) => (
              <div key={section.title} className="rounded-4xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
                <h3 className="text-2xl font-semibold text-slate-950">{section.title}</h3>
                <ul className="mt-4 space-y-2 text-slate-700">
                  {section.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="love-language" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:items-start">
            <div>
              <h2 className="text-3xl font-bold text-slate-950">Soulmate Gifts By Love Language</h2>
              <p className="mt-4 text-slate-600 leading-8">
                When you match a gift to a soulmate’s love language, it feels more thoughtful and more likely to land in their heart.
              </p>
            </div>
            <div className="rounded-4xl bg-pink-50 p-8 shadow-sm ring-1 ring-pink-200">
              <div className="space-y-6">
                {loveLanguageSections.map((section) => (
                  <div key={section.label}>
                    <p className="text-lg font-semibold text-slate-950">{section.label}</p>
                    <p className="mt-2 text-slate-700">{section.description}</p>
                    <p className="mt-2 text-sm font-semibold text-pink-700">Perfect gift: {section.gift}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="personality" className="border-t border-slate-200 bg-slate-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-slate-950">Soulmate Gifts By Personality</h2>
          <p className="mt-4 text-slate-600 leading-8">
            Choose a soulmate gift that fits the personality behind the love. Different hearts are moved by different expressions of romance.
          </p>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {personalitySections.map((section) => (
              <div key={section.title} className="rounded-4xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
                <h3 className="text-2xl font-semibold text-slate-950">{section.title}</h3>
                <ul className="mt-4 space-y-2 text-slate-700">
                  {section.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="occasion" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-slate-950">Soulmate Gifts By Occasion</h2>
          <p className="mt-4 text-slate-600 leading-8">
            Certain occasions call for soulmate gifts that feel ceremonial, deliberate, and built to last.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {occasionSections.map((section) => (
              <div key={section.title} className="rounded-4xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
                <h3 className="text-2xl font-semibold text-slate-950">{section.title}</h3>
                <ul className="mt-4 space-y-2 text-slate-700">
                  {section.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="for-her" className="border-t border-slate-200 bg-slate-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[1fr_0.95fr] lg:items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-950">Best Soulmate Gifts For Women</h2>
              <p className="mt-4 text-slate-600 leading-8">
                The best soulmate gifts for her are rooted in the feeling of being seen. They should celebrate the parts of her that you love most: the quiet strength, the laughter, the dreams she has shared with you in private.</p>
              <p className="mt-6 text-slate-600 leading-8">
                That means choosing a gift that reflects her style, her memory habits, and the way your relationship has grown. An engraved necklace can become a daily reminder of the place you first met, while a custom love story book turns your inside jokes and milestone moments into a beautifully edited keepsake.</p>
              <p className="mt-6 text-slate-600 leading-8">
                For her soulmate gift, think beyond the object. Consider the unboxing moment, the message you write, and the way it can be shared between you on a rainy morning or an anniversary night. Gifts like a memory album, a personalized spa retreat, or a letter kit are gifts she can return to again and again.</p>
              <p className="mt-6 text-slate-600 leading-8">
                The goal is to choose something that feels like part of her story. A soulmate gift for her should not be just beautiful — it should be one of the pieces of your life together that she treasures when she wants to remember how deeply she is loved.</p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {['Engraved Necklace', 'Memory Album', 'Spa Retreat', 'Custom Love Story Book', 'Love Letter Kit', 'Luxury Jewelry'].map((item) => (
                  <li key={item} className="rounded-3xl bg-white p-4 text-slate-700 shadow-sm ring-1 ring-slate-200">{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-4xl bg-white p-10 shadow-sm ring-1 ring-slate-200">
              <p className="text-slate-600 leading-8">
                She will remember the gift more when it feels like it belongs only to your relationship. Personalization is important, but so is emotional intelligence. Consider what makes her feel secure, adventurous, playful, or deeply loved, and match the gift to that tone.</p>
              <p className="mt-6 text-slate-600 leading-8">
                In the long run, a soulmate gift for her should look and feel like a small heirloom — something she can carry, revisit, and pass down as part of the history you build together.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="for-him" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.95fr_1fr] lg:items-center">
            <div className="rounded-4xl bg-white p-10 shadow-sm ring-1 ring-slate-200">
              <h2 className="text-3xl font-bold text-slate-950">Best Soulmate Gifts For Men</h2>
              <p className="mt-4 text-slate-600 leading-8">
                For him, soulmate gifts are often about quiet meaning and lasting craftsmanship. He may treasure an item that feels designed to hold your story in a way that is both strong and intimate.</p>
              <p className="mt-6 text-slate-600 leading-8">
                That might be an engraved watch with a secret message, a custom travel journal to record the journeys you take together, or a leather keepsake that sits on his desk and reminds him of your shared future.</p>
              <p className="mt-6 text-slate-600 leading-8">
                Experience gifts also work beautifully for him when they are chosen to match his sense of adventure: a weekend escape, a private cooking class, or a hand-picked wellness retreat that gives you both space to reconnect.</p>
              <p className="mt-6 text-slate-600 leading-8">
                Choose a soulmate gift for him that feels intentional rather than generic. The details matter — the choice of material, the personalization, the way the gift tells him you understand what he values most.</p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {['Engraved Watch', 'Custom Travel Journal', 'Memory Box', 'Handwritten Letter Set', 'Leather Keepsake', 'Adventure Experience'].map((item) => (
                  <li key={item} className="rounded-3xl bg-slate-50 p-4 text-slate-700 shadow-sm ring-1 ring-slate-200">{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-slate-600 leading-8">
                The most memorable gifts for him are the ones he can keep close and that remind him of your partnership during busy days. He should feel the gift was chosen because of who he is, not because it was easy to buy.</p>
              <p className="mt-6 text-slate-600 leading-8">
                When a gift elevates his everyday life, whether through style, sentiment, or shared adventure, it becomes more than a present — it becomes a symbol of how he is loved and understood.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="couples" className="border-t border-slate-200 bg-slate-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-slate-950">Soulmate Gifts For Couples</h2>
          <p className="mt-4 text-slate-600 leading-8">
            Gifts for soulmate couples are meant to be experienced together. They are the ideas that help build shared rituals, new memories, and a stronger partnership.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {['Couples Spa Day', 'Private Dinner', 'Couples Retreat', 'Customized Photo Book', 'Adventure Trip', 'Shared Keepsake Box'].map((item) => (
              <div key={item} className="rounded-4xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="traditions" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-slate-950">Soulmate Traditions Around The World</h2>
          <p className="mt-4 text-slate-600 leading-8">
            Unique cultural rituals can inspire your soulmate gift. These traditions show how love is celebrated differently, and how you can borrow the most romantic ideas for your own story.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Paris', description: 'Lock a bridge with a love padlock, then keep the key as a symbol of forever.' },
              { title: 'Japan', description: 'Share a custom love poem or calligraphy to honor your feelings and future vows.' },
              { title: 'India', description: 'Choose a gift that reflects the colors, rituals, and depth of a lifelong partnership.' },
              { title: 'Italy', description: 'Give something that smells of lemon trees, cobblestones, and the slow romance of old streets.' },
              { title: 'Greece', description: 'Honor mythology and ancient promise with a gift that feels timeless and sunlit.' },
            ].map((item) => (
              <div key={item.title} className="rounded-4xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
                <h3 className="text-2xl font-semibold text-slate-950">{item.title}</h3>
                <p className="mt-3 text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="stories" className="border-t border-slate-200 bg-slate-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-slate-950">LoveVerse Soulmate Stories</h2>
          <p className="mt-4 text-slate-600 leading-8">
            Real soulmate stories make gift ideas feel alive. These moments show how thoughtful presents become treasured parts of a couple’s shared history.
          </p>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {loveVerseStories.map((story) => (
              <div key={story.title} className="rounded-4xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
                <p className="text-sm uppercase tracking-[0.3em] text-pink-700">Story</p>
                <h3 className="mt-3 text-2xl font-semibold text-slate-950">{story.title}</h3>
                <p className="mt-2 text-sm uppercase tracking-[0.2em] text-pink-700">{story.tagline}</p>
                <p className="mt-4 text-slate-600 leading-7">{story.story}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="mistakes" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-4xl bg-linear-to-br from-white via-pink-50 to-red-50 p-10 shadow-sm ring-1 ring-pink-200">
            <h2 className="text-3xl font-bold text-slate-950">Soulmate Gift Mistakes</h2>
            <p className="mt-4 text-slate-600 leading-8">
              Avoid these common mistakes so your soulmate gift feels intentional, meaningful, and true to your connection.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {giftMistakes.map((item) => (
                <div key={item} className="rounded-4xl bg-white p-6 text-slate-700 shadow-sm ring-1 ring-slate-200">
                  <p className="font-semibold text-slate-950">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="people-also-ask" className="border-t border-slate-200 bg-slate-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-slate-950">People Also Ask</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              'What is a soulmate gift?',
              'What do you give your soulmate?',
              'What is the most meaningful soulmate gift?',
              'Are soulmate gifts romantic?',
              'Can soulmate gifts be personalized?',
            ].map((question) => (
              <div key={question} className="rounded-4xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <p className="font-semibold text-slate-950">{question}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="people-also-search" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-slate-950">People Also Search For</h2>
          <p className="mt-4 max-w-7xl text-slate-600">These related search ideas help capture the wider soulmate gift intent and suggest other ways people look for meaning, memory, and romance.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {peopleAlsoSearchFor.map((term) => (
              <div key={term} className="rounded-4xl border border-slate-200 bg-pink-50 p-6 shadow-sm">
                <p className="font-semibold text-slate-950">{term}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="quick-gift-finder" className="border-t border-slate-200 bg-slate-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-slate-950">Quick Soulmate Gift Finder</h2>
          <p className="mt-4 max-w-7xl text-slate-600">If you want to choose fast, start with the mood that matches your relationship and then pick one of the gift styles below.</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {quickFinderCards.map((card) => (
              <div key={card.label} className="rounded-4xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <div className="flex items-center gap-3 text-2xl">{card.emoji}<span className="text-lg font-semibold text-slate-950">{card.label}</span></div>
                <p className="mt-4 text-slate-600 text-sm">{card.items}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="gift-checklist" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-slate-950">How To Choose The Perfect Soulmate Gift</h2>
          <p className="mt-4 max-w-7xl text-slate-600">Use this checklist to keep your soulmate gift meaningful, memorable, and truly connected to the love you share.</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {soulmateChecklist.map((item) => (
              <div key={item.title} className="rounded-4xl border border-slate-200 bg-slate-50 p-8 shadow-sm">
                <h3 className="text-xl font-semibold text-slate-950">{item.title}</h3>
                <p className="mt-4 text-slate-600 leading-7">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-slate-950">Soulmate Gifts FAQ</h2>
          <p className="mt-4 text-slate-600 leading-8">
            The most common soulmate gift questions, answered with romance, clarity, and practical advice.
          </p>
          <div className="mt-10 space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-4xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
                <p className="text-xl font-semibold text-slate-950">{faq.question}</p>
                <p className="mt-3 text-slate-600 leading-7">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-slate-950">Related Guides</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedGuides.map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="rounded-4xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-pink-300 hover:bg-pink-50"
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="text-lg font-semibold text-slate-950">{guide.title}</p>
                  <ChevronRight className="h-5 w-5 text-pink-600" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl rounded-4xl border border-slate-200 bg-slate-50 p-10 shadow-sm">
          <p className="text-sm uppercase tracking-[0.28em] text-pink-700">Written By</p>
          <h2 className="mt-3 text-3xl font-bold text-slate-950">LoveVerse</h2>
          <p className="mt-4 text-slate-600 leading-8">Relationship writers · Gift experts</p>
          <p className="mt-6 text-sm text-slate-500">Updated June 2026</p>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-4xl bg-white p-10 shadow-sm ring-1 ring-slate-200">
          <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-950">Ready to choose a soulmate gift?</h2>
              <p className="mt-4 text-slate-600 leading-8">
                Start with your story, choose something that feels private, and give a gift that your forever person will revisit in memory for years to come.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-end">
              <Link href="/gifts/personalized-romantic-gifts" className="inline-flex items-center justify-center rounded-full bg-pink-600 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-pink-700 transition">
                Shop Personalized Gifts
              </Link>
              <Link href="/gifts/luxury-romantic-gifts" className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-slate-100 transition">
                Explore Luxury Gifts
              </Link>
            </div>
          </div>
        </div>
      </section>

      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://myloveverse.com/' },
                { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://myloveverse.com/gifts' },
                { '@type': 'ListItem', position: 3, name: 'Soulmate Gifts', item: 'https://myloveverse.com/gifts/soulmate-gifts' },
              ],
            },
            {
              '@type': 'FAQPage',
              mainEntity: faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            },
            {
              '@type': 'Person',
              name: 'LoveVerse Editorial Team',
            },
          ],
        })}
      </script>
    </main>
  );
}
