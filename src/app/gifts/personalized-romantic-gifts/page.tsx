
import GiftDecisionNotes from "@/components/gifts/GiftDecisionNotes";
import { SmartImage } from '@/components/ui/SmartImage';
import { Metadata } from 'next';
import Link from 'next/link';
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';

const pageUrl = 'https://www.myloveverse.com/gifts/personalized-romantic-gifts';
export const metadata: Metadata = {
  title: 'Best Personalized Romantic Gifts: 15 Meaningful Ideas (2026)',
  description:
    'Discover 15 personalized romantic gifts for couples, from custom jewelry and coordinates keepsakes to love story books, memory boxes and meaningful experience gifts.',
  keywords:
    'personalized romantic gifts, custom romantic gifts, personalized gifts for couples, custom jewelry, love story book, personalized anniversary gifts, luxury keepsakes, custom love gifts, personalized proposal gifts, custom gifts for girlfriend, custom gifts for boyfriend, personalized gifts for wife, personalized gifts for husband',
  openGraph: {
    title: 'Best Personalized Romantic Gifts: 15 Meaningful Ideas (2026)',
    description:
      'Explore 15 personalized romantic gifts that feel made just for them, from fine jewelry and custom artwork to memory boxes and keepsake experiences.',
    url: pageUrl,
    siteName: 'LoveVerse',
    images: [
      {
        url: "/og/gifts.jpg",
        width: 1200,
        height: 630,
        alt: 'Personalized romantic gift collection from LoveVerse featuring custom jewelry and keepsakes',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Personalized Romantic Gifts: 15 Meaningful Ideas (2026)',
    description:
      'Explore 15 personalized romantic gifts that feel made just for them, from fine jewelry and custom artwork to memory boxes and keepsake experiences.',
    images: ['https://www.myloveverse.com/images/personalized-gifts-cover.jpg'],
  },
  alternates: {
    canonical: pageUrl,
  },
};

/* ─── Shared signature components ─── */
const Divider = () => (
  <div className="mx-auto my-20 h-px w-24 bg-gradient-to-r from-transparent via-[#C9A96E]/40 to-transparent" />
);

const LVBadge = ({ text }: { text: string }) => (
  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C9A96E]/10 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-[#C9A96E]">
    <span className="h-1.5 w-1.5 rounded-full bg-[#C9A96E]" />
    {text}
  </span>
);

const SectionNumber = ({ num }: { num: string }) => (
  <span className="text-[10px] font-light uppercase tracking-[0.4em] text-[#C9A96E]/70">
    <span className="mr-2 text-[8px]">——</span>{num}<span className="ml-2 text-[8px]">——</span>
  </span>
);

const LVExpertTip = ({ children }: { children: React.ReactNode }) => (
  <div className="rounded-2xl border border-[#C9A96E]/10 bg-gradient-to-br from-[#C9A96E]/5 to-[#C9A96E]/[0.02] p-5">
    <span className="flex items-center gap-2 text-[9px] uppercase tracking-[0.25em] text-[#C9A96E]/60">
      <span className="h-1 w-1 rounded-full bg-[#C9A96E]" />
      Editor's Tip
    </span>
    <p className="mt-2 text-xs leading-relaxed text-[#111111]/60">{children}</p>
  </div>
);

export default function PersonalizedRomanticGiftsPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.myloveverse.com' },
      { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://www.myloveverse.com/gifts' },
      { '@type': 'ListItem', position: 3, name: 'Personalized Romantic Gifts', item: pageUrl },
    ],
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Best Personalized Romantic Gifts: 15 Meaningful Ideas (2026)',
    description:
      'Discover exquisitely personalized romantic gifts: custom jewelry, love story books, memory keepsakes, and luxury experiences crafted for one extraordinary love.',
    image: 'https://www.myloveverse.com/images/personalized-gifts-cover.jpg',
    author: { '@type': 'Organization', name: 'LoveVerse Editorial Team' },
    publisher: {
      '@type': 'Organization',
      name: 'LoveVerse',
      logo: { '@type': 'ImageObject', url: 'https://www.myloveverse.com/logo.png' },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
    datePublished: '2026-06-06',
    dateModified: '2026-09-14',
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Best Personalized Romantic Gifts: 15 Meaningful Ideas (2026)',
    description:
      'LoveVerse curated collection of personalized romantic gifts, custom keepsakes, and luxury experiences designed for extraordinary love stories.',
    url: pageUrl,
  };

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Best Personalized Romantic Gifts: 15 Meaningful Ideas',
    description: 'A focused list of 15 personalized romantic gift ideas spanning jewelry, keepsakes, books, artwork, memories and experiences.',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Personalized Fine Jewelry' },
      { '@type': 'ListItem', position: 2, name: 'Custom Love Story Book' },
      { '@type': 'ListItem', position: 3, name: 'Coordinates Jewelry' },
      { '@type': 'ListItem', position: 4, name: 'Personalized Couple Portrait' },
      { '@type': 'ListItem', position: 5, name: 'Memory Box' },
      { '@type': 'ListItem', position: 6, name: 'Engraved Watch' },
      { '@type': 'ListItem', position: 7, name: 'Custom Leather Gift' },
      { '@type': 'ListItem', position: 8, name: 'Personalized Fragrance' },
      { '@type': 'ListItem', position: 9, name: 'Custom Photo Book' },
      { '@type': 'ListItem', position: 10, name: 'Personalized Star Map' },
      { '@type': 'ListItem', position: 11, name: 'Custom Vow Book' },
      { '@type': 'ListItem', position: 12, name: 'Personalized Travel Keepsake' },
      { '@type': 'ListItem', position: 13, name: 'Custom Couple Artwork' },
      { '@type': 'ListItem', position: 14, name: 'Personalized Experience' },
      { '@type': 'ListItem', position: 15, name: 'Heirloom Keepsake' },
    ],
  };

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'LoveVerse',
    url: 'https://www.myloveverse.com',
    logo: 'https://www.myloveverse.com/logo.png',
  };

  const faqs = [
    {
      q: 'What are the most popular personalized romantic gifts?',
      a: 'Coordinates jewelry, love story books, engraved keepsakes, memory boxes, and personalized experiences. Custom jewelry with engraved dates ranks highly because it combines everyday elegance with emotional meaning.',
    },
    {
      q: 'How do I choose the perfect personalized gift?',
      a: 'Follow the four-step guide: determine your budget, identify the occasion, consider their love language, and check the timeline. The best gifts reflect an authentic detail from your relationship.',
    },
    {
      q: 'What is a reasonable budget?',
      a: 'Thoughtful gifts can start under ₹5,000 / $60. Mid-range options (₹5,000–₹20,000 / $60–$250) include personalized keepsakes and quality leather pieces. Luxury gifts often range from ₹20,000+ / $250+, and emotional impact depends more on meaning than price.',
    },
    {
      q: 'How long does customization take?',
      a: 'Engraved jewelry often takes 1–2 weeks, custom books 2–3 weeks, and bespoke luxury items 4–8 weeks. Always order at least 3 weeks before your occasion and confirm the vendor’s current lead time.',
    },
    {
      q: 'What should I engrave?',
      a: 'A meaningful date, coordinates, initials, or a short private phrase. Keep it simple: the best engravings are those only you understand.',
    },
    {
      q: 'Can personalized gifts be returned?',
      a: 'Most are made to order and cannot be returned. Verify your partner’s preferences and double-check all details before ordering.',
    },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };

  return (
    <main className="bg-[#F8F5EF] text-[#111111] selection:bg-[#C9A96E]/20 overflow-x-hidden">
      {/* ===== SIDE NAVIGATION ===== */}
      <nav aria-label="Section navigation" className="fixed right-5 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-center gap-4 lg:flex">
        {[
          { label: 'Discover', href: '#discover' },
          { label: 'Gift Finder', href: '#gift-finder' },
          { label: 'For Her', href: '#for-her' },
          { label: 'For Him', href: '#for-him' },
          { label: 'Luxury', href: '#luxury' },
          { label: 'Guide', href: '#guide' },
          { label: 'FAQ', href: '#faq' },
        ].map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="group relative flex items-center justify-center"
            aria-label={`Navigate to ${item.label}`}
          >
            <span className="h-2.5 w-2.5 rounded-full border border-[#C9A96E]/60 bg-[#F8F5EF] transition-all duration-500 group-hover:scale-150 group-hover:bg-[#C9A96E]" />
            <span className="absolute right-7 whitespace-nowrap text-[9px] uppercase tracking-[0.3em] text-[#C9A96E] opacity-0 transition-all duration-300 group-hover:opacity-100">
              {item.label}
            </span>
          </a>
        ))}
      </nav>

      {/* ===== HERO ===== */}
      <section className="relative min-h-[90vh] ">
        <div className="absolute inset-0 opacity-10">
          <SmartImage
            src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025835/pexels-pecapslight-7413284_vnqbus.jpg"
            alt="Personalized romantic gifts collection"
            fill
            className="object-cover"
            priority
            sizes="100vw"
            variant="hero"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/30 via-[#0a0a0a]/70 to-[#0a0a0a]" />
        <div className="relative z-10 mx-auto flex min-h-[90vh] max-w-6xl flex-col items-center justify-center px-6 text-center">
          <span className="text-[10px] font-light uppercase tracking-[0.5em] text-[#C9A96E] motion-safe:animate-[fadeUp_0.6s_ease-out_both]">
            LoveVerse Gifts
          </span>
          <h1 className="mt-8 text-5xl font-extralight leading-tight tracking-tight text-white motion-safe:animate-[fadeUp_0.7s_ease-out_both] sm:text-6xl lg:text-7xl">
            Personalized{' '}
            <span className="block font-serif italic text-[#C9A96E] sm:inline">Romantic Gifts</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base font-light leading-relaxed text-white/60 motion-safe:animate-[fadeUp_0.8s_ease-out_both] sm:text-lg">
            A gift chosen for one person — not from a catalog, but from the heart. <br className="hidden sm:inline" />
            This guide shows you how to find the one that tells your story.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 text-[10px] font-light uppercase tracking-[0.25em] text-white/30">
            <span>LoveVerse Editors</span>
            <span aria-hidden className="text-[#C9A96E]/40">✦</span>
            <span>Updated September 2026</span>
            <span aria-hidden className="text-[#C9A96E]/40">✦</span>
            <span>8 min read</span>
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4 motion-safe:animate-[fadeUp_0.9s_ease-out_both]">
            <Link
              href="#gift-finder"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#C9A96E] px-10 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#0a0a0a] transition-all hover:bg-white"
            >
              <span className="relative z-10">Find Your Gift</span>
              <span className="absolute inset-0 -translate-x-full bg-white transition-transform duration-500 group-hover:translate-x-0" />
            </Link>
            <Link
              href="#guide"
              className="rounded-full border border-white/20 px-10 py-4 text-xs font-light uppercase tracking-[0.2em] text-white/80 transition-all hover:border-[#C9A96E] hover:text-[#C9A96E]"
            >
              Read The Guide
            </Link>
          </div>
        </div>
      </section>

      {/* ===== 01 · GIFT FINDER ===== */}
      <section id="gift-finder" className="relative bg-gradient-to-b from-[#0a0a0a] to-[#1a1a1a] px-6 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <SectionNumber num="01" />
            <h2 className="mt-4 text-3xl font-extralight text-white sm:text-4xl lg:text-5xl">
              Start With What Matters Most
            </h2>
            <p className="mx-auto mt-4 max-w-6xl text-sm font-light leading-relaxed text-white/40">
              Use this checklist to narrow your direction before choosing from the full Top 15 list below.
            </p>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-3">
            {[
              { step: '01', title: 'Who Is It For?', pills: ['Girlfriend', 'Boyfriend', 'Wife', 'Husband', 'Partner'] },
              { step: '02', title: 'What Is The Budget?', pills: ['Under ₹5,000 / $60', '₹5,000–₹20,000 / $60–$250', '₹20,000–₹50,000 / $250–$600', '₹50,000+ / $600+'] },
              { step: '03', title: 'The Occasion', pills: ['Anniversary', 'Birthday', 'Valentine’s', 'Proposal', 'Just Because'] },
            ].map((s) => (
              <div
                key={s.step}
                className="group rounded-3xl border border-white/[0.06] bg-white/[0.02] p-8 backdrop-blur-sm transition-all duration-500 hover:border-[#C9A96E]/25 hover:bg-white/[0.05]"
              >
                <span className="text-[10px] font-light uppercase tracking-[0.3em] text-[#C9A96E]/50">Step {s.step}</span>
                <h3 className="mt-3 text-lg font-light text-white">{s.title}</h3>
                <div className="mt-5 flex flex-wrap gap-2" role="list" aria-label="Filter options for gift selection">
                  {s.pills.map((p) => (
                    <span
                      key={p}
                      className="inline-block rounded-full border border-white/[0.08] px-4 py-2 text-xs font-light text-white/50 transition-all duration-300 hover:border-[#C9A96E]/40 hover:bg-[#C9A96E]/10 hover:text-[#C9A96E]"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-xs font-light text-white/25">
            Browse the list below. Each option helps you identify which gift type best matches your needs.
          </p>
        </div>
      </section>

      {/* ===== 02 · TOP 15 ===== */}
      <section id="discover" className="bg-white px-6 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <SectionNumber num="02" />
            <h2 className="mt-4 text-3xl font-extralight text-[#111111] sm:text-4xl lg:text-5xl">
              15 Best Personalized Romantic Gifts
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-sm font-light leading-relaxed text-[#111111]/50">
              These 15 personalized gift ideas were selected for emotional meaning, usefulness, personalization potential, and suitability across different budgets and relationship milestones.
            </p>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {[
              { num: '01', title: 'Personalized Fine Jewelry', bestFor: 'Anniversary / birthday', india: '₹4,000–₹40,000', usa: '$50–$500', why: 'A wearable keepsake that blends beauty, meaning, and everyday relevance.', idea: 'Engrave initials, a date, or a hidden message inside the piece.' },
              { num: '02', title: 'Custom Love Story Book', bestFor: 'Anniversary / relationship milestone', india: '₹3,000–₹30,000', usa: '$40–$400', why: 'Turns your timeline into a tactile memory that feels deeply personal.', idea: 'Add photos, notes, and milestones from your first date onward.' },
              { num: '03', title: 'Coordinates Jewelry', bestFor: 'Proposal / anniversary', india: '₹4,000–₹35,000', usa: '$50–$450', why: 'It anchors the relationship to a place that matters deeply.', idea: 'Use your first meeting, engagement, or wedding coordinates.' },
              { num: '04', title: 'Personalized Couple Portrait', bestFor: 'Anniversary / gifting moment', india: '₹3,000–₹25,000', usa: '$40–$300', why: 'It creates a beautiful keepsake that matches your relationship style.', idea: 'Paint an illustration of your favorite place or shared memory.' },
              { num: '05', title: 'Memory Box', bestFor: 'Milestone relationship moments', india: '₹2,500–₹20,000', usa: '$30–$250', why: 'A keepsake box lets you preserve meaningful objects and notes in one place.', idea: 'Include a ticket stub, letter, photo, and a short note with the date.' },
              { num: '06', title: 'Engraved Watch', bestFor: 'Wedding / milestone birthday', india: '₹10,000–₹80,000', usa: '$120–$1,000', why: 'It feels classic, useful, and long-lasting without being overly loud.', idea: 'Engrave your anniversary date or a brief personal message.' },
              { num: '07', title: 'Custom Leather Gift', bestFor: 'Daily-use romance', india: '₹2,000–₹18,000', usa: '$30–$220', why: 'Leather pieces age beautifully and become practical reminders of your bond.', idea: 'Initials, a name, or a short line from your love story.' },
              { num: '08', title: 'Personalized Fragrance', bestFor: 'Birthday / romantic date night', india: '₹3,000–₹25,000', usa: '$40–$300', why: 'It creates a sensory memory tied to your relationship.', idea: 'Build a custom scent or add a monogrammed bottle.' },
              { num: '09', title: 'Custom Photo Book', bestFor: 'Anniversary / celebration', india: '₹2,500–₹22,000', usa: '$35–$280', why: 'Photo books give your story a narrative arc and feel highly personal.', idea: 'Arrange photos by year, trip, or chapter of your life.' },
              { num: '10', title: 'Personalized Star Map', bestFor: 'Proposal / first date anniversary', india: '₹2,000–₹18,000', usa: '$30–$220', why: 'It connects your story to a meaningful night sky.', idea: 'Map the exact date, time, and place where you met or got engaged.' },
              { num: '11', title: 'Custom Vow Book', bestFor: 'Wedding / engagement', india: '₹3,500–₹25,000', usa: '$45–$300', why: 'It turns your promise into something you can revisit over and over.', idea: 'Write your vows, favorite memories, and future promises inside.' },
              { num: '12', title: 'Personalized Travel Keepsake', bestFor: 'Couples trip / honeymoon', india: '₹5,000–₹60,000', usa: '$60–$700', why: 'It preserves the excitement of shared experiences in a lasting form.', idea: 'Add a destination map, dates, and little narrative details.' },
              { num: '13', title: 'Custom Couple Artwork', bestFor: 'Home / anniversary', india: '₹4,000–₹35,000', usa: '$50–$450', why: 'It turns a gesture into decor that keeps your story visible.', idea: 'Commission a piece that tells your love story in one frame.' },
              { num: '14', title: 'Personalized Experience', bestFor: 'Big romantic gesture / milestone', india: '₹10,000–₹1,00,000+', usa: '$120–$1,200+', why: 'A shared experience often outweighs a physical object in emotional value.', idea: 'Pair it with a handwritten letter or a small personalized detail.' },
              { num: '15', title: 'Heirloom Keepsake', bestFor: 'Wedding / long-term relationship', india: '₹8,000–₹75,000', usa: '$100–$900', why: 'It is designed to become part of your family story, not just a temporary gift.', idea: 'Include initials, a date, a quote, or a meaningful symbol.' },
            ].map((item) => (
              <article key={item.title} className="rounded-[28px] border border-[#111111]/5 bg-[#F8F5EF] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A96E]/30 hover:shadow-md">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#C9A96E]">{item.num}</span>
                  <span className="rounded-full bg-white px-2.5 py-1 text-[9px] uppercase tracking-widest text-[#111111]/50">{item.bestFor}</span>
                </div>
                <h3 className="mt-4 text-lg font-light text-[#111111]">{item.title}</h3>
                <div className="mt-4 grid gap-2 text-[11px] text-[#111111]/55">
                  <div><span className="font-medium text-[#111111]/70">India:</span> {item.india}</div>
                  <div><span className="font-medium text-[#111111]/70">USA:</span> {item.usa}</div>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-[#111111]/60">{item.why}</p>
                <div className="mt-4 rounded-2xl border border-[#C9A96E]/10 bg-white/60 p-3">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#C9A96E]/70">Personalization idea</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#111111]/60">{item.idea}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ===== 04 · LOVE LANGUAGE GUIDE ===== */}
      <section className="bg-white px-6 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <SectionNumber num="04" />
            <h2 className="mt-4 text-3xl font-extralight text-[#111111] sm:text-4xl lg:text-5xl">
              Match The Gift To Their <span className="font-serif italic text-[#C9A96E]">Love Language</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm font-light leading-relaxed text-[#111111]/50">
              The best personalized gift speaks directly to how your partner receives love. Here is what works for each language.
            </p>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { lang: 'Words of Affirmation', icon: '✿', gifts: 'Love letters, engraved messages, custom books, vow keepsakes', idea: 'A leather journal with your first love letter already written inside', gradient: 'from-rose-50 to-white', border: 'border-rose-200/50', color: 'text-rose-500/80' },
              { lang: 'Quality Time', icon: '✦', gifts: 'Surprise trips, planned dates, experience gifts, staycations', idea: 'A weekend itinerary revealed stop by stop', gradient: 'from-amber-50 to-white', border: 'border-amber-200/50', color: 'text-amber-500/80' },
              { lang: 'Receiving Gifts', icon: '♥', gifts: 'Custom jewelry, keepsake boxes, luxury items, curated sets', idea: 'A memory box with one gift for each year together', gradient: 'from-[#C9A96E]/5 to-white', border: 'border-[#C9A96E]/20', color: 'text-[#C9A96E]' },
              { lang: 'Physical Touch', icon: '◈', gifts: 'Spa experiences, massage packages, cozy luxury gifts', idea: 'A couples spa day with personalized robes', gradient: 'from-purple-50 to-white', border: 'border-purple-200/50', color: 'text-purple-500/80' },
              { lang: 'Acts of Service', icon: '★', gifts: 'Planned surprises, curated experiences, stress-relief gifts', idea: 'A date night where every detail is handled for them', gradient: 'from-blue-50 to-white', border: 'border-blue-200/50', color: 'text-blue-500/80' },
            ].map((item) => (
              <div
                key={item.lang}
                className={`group rounded-3xl border ${item.border} bg-gradient-to-b ${item.gradient} p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-md sm:p-8`}
              >
                <span className={`flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-lg shadow-sm ${item.color}`}>{item.icon}</span>
                <h3 className="mt-4 text-sm font-medium text-[#111111]">{item.lang}</h3>
                <p className="mt-3 text-xs leading-relaxed text-[#111111]/60">{item.gifts}</p>
                <LVExpertTip>{item.idea}</LVExpertTip>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ===== 05 · FOR HER ===== */}
      <section id="for-her" className="bg-[#F8F5EF] px-6 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <SectionNumber num="05" />
            <h2 className="mt-4 text-3xl font-extralight text-[#111111] sm:text-4xl lg:text-5xl">
              For <span className="font-serif italic text-[#C9A96E]">Her</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm font-light leading-relaxed text-[#111111]/50">
              Gifts that match her style, honor your memories, and feel like they were made for her alone.
            </p>
          </div>

          {[
            {
              title: 'Custom Coordinates Necklace',
              tag: 'Jewelry',
              price: '$50\u2013$500',
              image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705857/resized_pexels-moonlightshotz-11139371_urychy.webp',
              story: 'A delicate necklace engraved with the coordinates of where your story began. When she wears it, she carries that place with her — always.',
              pros: ['Wearable daily', 'Subtle & elegant', 'Multiple metals'],
              cons: ['Premium metals cost more', 'Small text needs care'],
              best: 'Girlfriend, wife, fianc\u00e9e',
              occasions: 'Anniversary, Valentine\u2019s, Birthday',
            },
          ].map((item) => (
            <div key={item.title} className="grid overflow-hidden rounded-[32px] bg-white shadow-sm lg:grid-cols-2">
              <div className="relative min-h-[280px] lg:min-h-[460px]">
                <SmartImage src={item.image} alt={item.title} fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/50 to-transparent" />
              </div>
              <div className="flex flex-col justify-center p-8 lg:p-12">
                <div className="flex items-start justify-between">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#C9A96E]">{item.tag}</span>
                  <span className="rounded-full bg-[#111111]/5 px-3 py-1 text-xs text-[#111111]/50">{item.price}</span>
                </div>
                <h3 className="mt-4 text-2xl font-light text-[#111111] lg:text-3xl">{item.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-[#111111]/60">{item.story}</p>
                <div className="mt-6 grid grid-cols-2 gap-5">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-green-600/60">&#10003; Pros</p>
                    <ul className="mt-2 space-y-1">
                      {item.pros.map((pro) => (
                        <li key={pro} className="flex items-center gap-2 text-xs text-[#111111]/50"><span className="h-1 w-1 rounded-full bg-green-400/60" />{pro}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-red-400/60">&times; Cons</p>
                    <ul className="mt-2 space-y-1">
                      {item.cons.map((con) => (
                        <li key={con} className="flex items-center gap-2 text-xs text-[#111111]/50"><span className="h-1 w-1 rounded-full bg-red-400/60" />{con}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#C9A96E]/10 px-3 py-1 text-[10px] text-[#C9A96E]">{item.best}</span>
                  <span className="rounded-full bg-[#111111]/5 px-3 py-1 text-[10px] text-[#111111]/40">{item.occasions}</span>
                </div>
              </div>
            </div>
          ))}

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {[
              { title: 'Love Story Photo Book', tag: 'Keepsake', price: '$40\u2013$400', desc: 'Beautifully bound book chronicling your relationship through photographs, notes, and milestones.', best: 'Wife, long-term partner', custom: 'Photos, notes, timeline' },
              { title: 'Private Spa & Dinner', tag: 'Experience', price: '$300\u2013$2,000', desc: 'Luxury spa paired with a private candlelit dinner and a handwritten letter.', best: 'Wife, busy partner', custom: 'Her favorite cuisine, flowers, music' },
            ].map((item) => (
              <div key={item.title} className="rounded-[32px] border border-[#111111]/5 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A96E]/30 hover:shadow-md">
                <div className="flex items-start justify-between">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#C9A96E]">{item.tag}</span>
                  <span className="rounded-full bg-[#111111]/5 px-3 py-1 text-xs text-[#111111]/50">{item.price}</span>
                </div>
                <h3 className="mt-4 text-xl font-light text-[#111111]">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">{item.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#C9A96E]/10 px-3 py-1 text-[10px] text-[#C9A96E]">{item.best}</span>
                </div>
                <LVExpertTip>Customize with {item.custom}</LVExpertTip>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/gifts/gifts-for-girlfriend"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#C9A96E] px-10 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#111111] transition-all hover:bg-[#111111] hover:text-[#C9A96E]"
            >
              Explore All Gifts For Her
            </Link>
          </div>
        </div>
      </section>

      <Divider />

      {/* ===== 06 · FOR HIM ===== */}
      <section id="for-him" className="bg-white px-6 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <SectionNumber num="06" />
            <h2 className="mt-4 text-3xl font-extralight text-[#111111] sm:text-4xl lg:text-5xl">
              For <span className="font-serif italic text-[#C9A96E]">Him</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm font-light leading-relaxed text-[#111111]/50">
              Substantial, useful, deeply personal. Gifts that honor who he is and the life you share.
            </p>
          </div>

          {[
            {
              title: 'Engraved Luxury Watch',
              tag: 'Timepiece',
              price: '$200\u2013$5,000',
              image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025827/pexels-perfect-shutters-1353567885-30250930_t6zh8x.jpg',
              story: 'A premium watch engraved with your anniversary date. Every glance at his wrist reminds him of the moment you chose each other.',
              pros: ['Worn daily', 'Can become a long-term keepsake', 'Built for lasting use'],
              cons: ['Higher price point', 'Must know his style'],
              best: 'Husband, long-term partner',
              occasions: 'Anniversary, Milestone Birthday',
            },
          ].map((item) => (
            <div key={item.title} className="grid overflow-hidden rounded-[32px] bg-[#F8F5EF] shadow-sm lg:grid-cols-2">
              <div className="order-2 flex flex-col justify-center p-8 lg:order-1 lg:p-12">
                <div className="flex items-start justify-between">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#C9A96E]">{item.tag}</span>
                  <span className="rounded-full bg-[#111111]/5 px-3 py-1 text-xs text-[#111111]/50">{item.price}</span>
                </div>
                <h3 className="mt-4 text-2xl font-light text-[#111111] lg:text-3xl">{item.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-[#111111]/60">{item.story}</p>
                <div className="mt-6 grid grid-cols-2 gap-5">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-green-600/60">&#10003; Pros</p>
                    <ul className="mt-2 space-y-1">
                      {item.pros.map((pro) => (
                        <li key={pro} className="flex items-center gap-2 text-xs text-[#111111]/50"><span className="h-1 w-1 rounded-full bg-green-400/60" />{pro}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-red-400/60">&times; Cons</p>
                    <ul className="mt-2 space-y-1">
                      {item.cons.map((con) => (
                        <li key={con} className="flex items-center gap-2 text-xs text-[#111111]/50"><span className="h-1 w-1 rounded-full bg-red-400/60" />{con}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#C9A96E]/10 px-3 py-1 text-[10px] text-[#C9A96E]">{item.best}</span>
                  <span className="rounded-full bg-[#111111]/5 px-3 py-1 text-[10px] text-[#111111]/40">{item.occasions}</span>
                </div>
              </div>
              <div className="relative order-1 min-h-[280px] lg:order-2 lg:min-h-[460px]">
                <SmartImage src={item.image} alt={item.title} fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/50 to-transparent" />
              </div>
            </div>
          ))}

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {[
              { title: 'Surprise Weekend Escape', tag: 'Adventure', price: '$500\u2013$5,000', desc: 'Pack his bag, hand him a ticket, reveal the destination on arrival.', best: 'Adventurous partner', custom: 'Destination around his interests' },
              { title: 'Custom Leather Journal', tag: 'Personal', price: '$30\u2013$200', desc: 'Handcrafted leather with his initials. Fill the first pages with memories.', best: 'Boyfriend, new partner', custom: 'Initials + pre-filled first pages' },
            ].map((item) => (
              <div key={item.title} className="rounded-[32px] border border-[#111111]/5 bg-[#F8F5EF] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A96E]/30 hover:shadow-md">
                <div className="flex items-start justify-between">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#C9A96E]">{item.tag}</span>
                  <span className="rounded-full bg-[#111111]/5 px-3 py-1 text-xs text-[#111111]/50">{item.price}</span>
                </div>
                <h3 className="mt-4 text-xl font-light text-[#111111]">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">{item.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#C9A96E]/10 px-3 py-1 text-[10px] text-[#C9A96E]">{item.best}</span>
                </div>
                <LVExpertTip>Customize with {item.custom}</LVExpertTip>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/gifts/gifts-for-boyfriend"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#C9A96E] px-10 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#111111] transition-all hover:bg-[#111111] hover:text-[#C9A96E]"
            >
              Explore All Gifts For Him
            </Link>
          </div>
        </div>
      </section>

      <Divider />

      {/* ===== 07 · BESPOKE & LUXURY ===== */}
      <section id="luxury" className="bg-[#0a0a0a] px-6 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <SectionNumber num="07" />
            <h2 className="mt-4 text-3xl font-extralight text-white sm:text-4xl lg:text-5xl">
              Bespoke <span className="font-serif italic text-[#C9A96E]">& Luxury</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm font-light leading-relaxed text-white/40">
              Four categories for those who seek the exceptional. Each suits a different partner personality.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {[
              { category: 'Craftsmanship', title: 'Custom Diamond Jewelry', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1785134021/resized_pexels-the-glorious-studio-3584518-29245548_wvnuzu.webp', details: [{ l: 'Materials', v: '18k gold and diamonds' }, { l: 'Price', v: '$500\u2013$10,000' }, { l: 'Timeline', v: '3\u20136 weeks' }, { l: 'Difficulty', v: 'Expert consultation required' }], idea: 'Hidden engraving inside a diamond pendant \u2014 a message only she knows is there.' },
              { category: 'Memory', title: 'Love Story Keepsake Books', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1785134022/resized_pexels-rdne-7763913_y7lfr1.webp', details: [{ l: 'Materials', v: 'Archival paper, leather binding' }, { l: 'Price', v: '$40\u2013$400' }, { l: 'Timeline', v: '2\u20133 weeks' }, { l: 'Difficulty', v: 'Medium \u2013 photo gathering' }], idea: 'Include a sealed letter to open on a future anniversary.' },
              { category: 'Experience', title: 'Luxury Travel Surprises', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1785134022/resized_pexels-michael-pointner-134459625-17909710_kclxc9.webp', details: [{ l: 'Includes', v: 'Curated itinerary, VIP access' }, { l: 'Price', v: '$1,000\u2013$15,000+' }, { l: 'Timeline', v: '4\u20138 weeks' }, { l: 'Difficulty', v: 'Complex \u2013 multiple bookings' }], idea: 'Pair the trip with engraved coordinates jewelry as a permanent reminder.' },
              { category: 'Legacy', title: 'Heirloom Memory Boxes', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1785134022/resized_pexels-karola-g2-5842_sasxyx.webp', details: [{ l: 'Materials', v: 'Walnut, leather, velvet lining' }, { l: 'Price', v: '$60\u2013$500' }, { l: 'Timeline', v: '1\u20133 weeks' }, { l: 'Difficulty', v: 'Easy \u2013 choose design and engraving' }], idea: 'Start with your first date memento and add one item each anniversary.' },
            ].map((item) => (
              <div key={item.title} className="group overflow-hidden rounded-[32px] border border-white/[0.06] bg-white/[0.02] transition-all duration-500 hover:border-[#C9A96E]/20 hover:bg-white/[0.05]">
                <div className="relative h-56 w-full sm:h-64">
                  <SmartImage src={item.image} alt={item.title} fill className="object-cover transition-all duration-700 group-hover:scale-105" sizes="(min-width: 1024px) 50vw, 100vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 to-transparent" />
                </div>
                <div className="p-8">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#C9A96E]/60">{item.category}</span>
                  <h3 className="mt-3 text-xl font-light text-white sm:text-2xl">{item.title}</h3>
                  <div className="mt-6 grid grid-cols-2 gap-y-4 gap-x-6 text-xs">
                    {item.details.map((d) => (
                      <div key={d.l}>
                        <span className="block text-[9px] uppercase tracking-wider text-white/30">{d.l}</span>
                        <span className="mt-0.5 block font-light text-white/60">{d.v}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 rounded-2xl bg-white/[0.06] p-4">
                    <p className="text-xs leading-relaxed text-white/40">
                      <span className="font-medium text-[#C9A96E]/70">Editor's Tip:</span> {item.idea}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ===== 08 · BUYING GUIDE ===== */}
      <section id="guide" className="bg-[#F8F5EF] px-6 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <SectionNumber num="08" />
            <h2 className="mt-4 text-3xl font-extralight text-[#111111] sm:text-4xl lg:text-5xl">
              The LoveVerse <span className="font-serif italic text-[#C9A96E]">Buying Guide</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm font-light leading-relaxed text-[#111111]/50">
              Four questions to ask before you buy. The answers determine which gift is right for your situation.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { step: '01', q: 'What is your budget?', a: 'Under ₹5,000 / $60: photo books, prints. ₹5,000–₹20,000 / $60–$250: coordinates jewelry, leather goods. ₹20,000+ / $250+: diamond jewelry, bespoke experiences.' },
                { step: '02', q: 'What occasion?', a: 'Anniversaries: love story books. Valentine’s: jewelry. Wedding or engagement: custom vow books, engraved jewelry, couple artwork, or heirloom keepsakes.' },
                { step: '03', q: 'Their love language?', a: 'Words: letters, books. Quality time: experiences. Gifts: jewelry, keepsakes. Touch: spa. Service: planned surprises.' },
                { step: '04', q: 'How much time?', a: 'Typical lead times vary by vendor: custom prints often take around 1 week; engraved jewelry or photo books often take 1–3 weeks; bespoke luxury pieces may take 4–8 weeks.' },
              ].map((item) => (
                <div key={item.step} className="rounded-2xl border border-[#111111]/5 bg-white p-6 transition-all hover:border-[#C9A96E]/30 hover:shadow-sm">
                  <span className="text-lg font-light text-[#C9A96E]/40">0{item.step}</span>
                  <h3 className="mt-2 text-sm font-medium text-[#111111]">{item.q}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#111111]/50">{item.a}</p>
                </div>
              ))}
            </div>

            <div className="overflow-hidden rounded-[24px] border border-[#111111]/5 bg-white">
              <div className="border-b border-[#111111]/5 bg-[#F8F5EF] px-6 py-4">
                <h3 className="text-sm font-light text-[#111111]">Quick Decision Table</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#111111]/5">
                      <th className="px-6 py-3 font-light text-[#111111]">Gift Type</th>
                      <th className="px-6 py-3 font-light text-[#111111]">Best For</th>
                      <th className="px-6 py-3 font-light text-[#111111]">Budget</th>
                      <th className="px-6 py-3 font-light text-[#111111]">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#111111]/5">
                    {[
                      ['Coordinates Necklace', 'Daily reminder', '₹4,000–₹40,000 / $50–$500', '1–3 wks'],
                      ['Love Story Book', 'Anniversary', '₹3,000–₹30,000 / $40–$400', '2–4 wks'],
                      ['Memory Box', 'Milestone', '₹2,500–₹20,000 / $30–$250', '1–3 wks'],
                      ['Custom Portrait', 'Celebration', '₹3,000–₹25,000 / $40–$300', '2–4 wks'],
                      ['Engraved Watch', 'Major milestone', '₹10,000–₹80,000 / $120–$1,000', '1–3 wks'],
                      ['Experience / Travel', 'Adventure couple', '₹10,000+ / $120+', 'Varies'],
                    ].map((row) => (
                      <tr key={row[0]} className="transition-colors hover:bg-[#F8F5EF]/50">
                        <td className="px-6 py-3 font-medium text-[#111111]">{row[0]}</td>
                        <td className="px-6 py-3 text-[#111111]/50">{row[1]}</td>
                        <td className="px-6 py-3 text-[#111111]/50">{row[2]}</td>
                        <td className="px-6 py-3 text-[#111111]/50">{row[3]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { tier: 'Under ₹5,000 / $60', color: 'bg-green-50', border: 'border-green-200/40', ideas: ['Custom mug', 'Engraved keychain', 'Card set', 'Photo frame'], best: 'New relationships' },
              { tier: '₹5,000–₹20,000 / $60–$250', color: 'bg-blue-50', border: 'border-blue-200/40', ideas: ['Coordinates necklace', 'Leather journal', 'Star map print', 'Cutting board'], best: 'Established relationships' },
              { tier: '₹20,000–₹50,000 / $250–$600', color: 'bg-purple-50', border: 'border-purple-200/40', ideas: ['Gold coordinates', 'Premium story book', 'Engraved watch', 'Memory box'], best: 'Serious relationships' },
              { tier: '₹50,000+ / $600+', color: 'bg-[#C9A96E]/5', border: 'border-[#C9A96E]/20', ideas: ['Diamond jewelry', 'Luxury watch', 'Bespoke fragrance', 'Commissioned art'], best: 'Wife / husband, milestones' },
            ].map((item) => (
              <div key={item.tier} className={`rounded-2xl border ${item.border} ${item.color} p-6`}>
                <h3 className="text-xl font-light text-[#111111]">{item.tier}</h3>
                <ul className="mt-4 space-y-1.5">
                  {item.ideas.map((idea) => (
                    <li key={idea} className="flex items-center gap-2 text-xs text-[#111111]/50"><span className="h-1 w-1 rounded-full bg-[#C9A96E]" />{idea}</li>
                  ))}
                </ul>
                <div className="mt-4 rounded-xl bg-white/50 p-3">
                  <p className="text-[10px] text-[#111111]/40"><span className="font-medium text-[#111111]/70">Best:</span> {item.best}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ===== 09 · MISTAKES + RELATIONSHIP STAGE ===== */}
      <section className="bg-white px-6 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-20 text-center">
            <SectionNumber num="09" />
            <h2 className="mt-4 text-3xl font-extralight text-[#111111] sm:text-4xl lg:text-5xl">
              Mistakes Even Thoughtful People <span className="font-serif italic text-[#C9A96E]">Make</span>
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { m: 'Wrong metal or material', f: 'Check what they already wear. Gold, silver, or rose gold? Match their style.' },
              { m: 'Generic engraving', f: 'Avoid phrases that could apply to anyone. Engrave a date, coordinates, or inside joke only you share.' },
              { m: 'Ordering too late', f: 'Personalized items take 1\u20138 weeks. Order at least 3 weeks before the occasion.' },
              { m: 'Spelling or details wrong', f: 'Triple-check names, dates, coordinates. Most custom items cannot be returned.' },
              { m: 'Wrong size', f: 'Borrow an existing piece to measure. Guessing leads to disappointment.' },
              { m: 'Overcomplicating it', f: 'Simple engravings age better. A date and initials beat a paragraph.' },
            ].map((item) => (
              <div key={item.m} className="group rounded-2xl border border-[#111111]/5 bg-[#F8F5EF] p-6 transition-all hover:border-red-200/50">
                <div className="flex items-start gap-3">
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-red-100 text-[10px] text-red-500" aria-hidden>&times;</span>
                  <div>
                    <h3 className="text-sm font-light text-[#111111]">{item.m}</h3>
                    <div className="mt-2 flex items-start gap-2">
                      <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-green-100 text-[8px] text-green-600" aria-hidden>&#10003;</span>
                      <p className="text-xs leading-relaxed text-[#111111]/50">{item.f}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-24 text-center">
            <h2 className="text-3xl font-extralight text-[#111111] sm:text-4xl lg:text-5xl">
              Best Gifts By <span className="font-serif italic text-[#C9A96E]">Relationship Stage</span>
            </h2>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { stage: 'New relationship', period: 'Early days', vibe: 'Playful & Light', gifts: ['Custom photo frame', 'Engraved keychain', 'Inside joke print'], avoid: 'Expensive jewelry' },
              { stage: 'Established relationship', period: 'Growing together', vibe: 'Meaningful & Personal', gifts: ['Coordinates necklace', 'Engraved journal', 'Custom star map'], avoid: 'Wedding items' },
              { stage: 'Long-term partnership', period: 'Shared life', vibe: 'Deep & Personal', gifts: ['Love story book', 'Engraved watch', 'Memory box'], avoid: 'Generic items' },
              { stage: 'Engaged / married', period: 'Legacy stage', vibe: 'Heirloom & Intimate', gifts: ['Diamond jewelry', 'Bespoke experience', 'Custom artwork'], avoid: 'Impersonal gifts' },
            ].map((item) => (
              <div key={item.stage} className="rounded-2xl border border-[#111111]/5 bg-[#F8F5EF] p-6 transition-all hover:border-[#C9A96E]/30">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium text-[#111111]">{item.stage}</h3>
                  <span className="rounded-full bg-[#C9A96E]/10 px-2.5 py-0.5 text-[9px] text-[#C9A96E]">{item.period}</span>
                </div>
                <p className="mt-1 text-[10px] italic text-[#111111]/30">{item.vibe}</p>
                <ul className="mt-4 space-y-1.5">
                  {item.gifts.map((gift) => (
                    <li key={gift} className="flex items-center gap-2 text-xs text-[#111111]/50"><span className="h-1 w-1 rounded-full bg-[#C9A96E]" />{gift}</li>
                  ))}
                </ul>
                <div className="mt-3 rounded-xl bg-red-50/50 p-2.5">
                  <p className="text-[10px] text-[#111111]/40"><span className="font-medium text-red-400">Avoid:</span> {item.avoid}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ===== 10 · TRUST / METHODOLOGY ===== */}
      <section className="bg-[#F8F5EF] px-6 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <SectionNumber num="10" />
            <h2 className="mt-4 text-3xl font-extralight text-[#111111] sm:text-4xl lg:text-5xl">
              How LoveVerse <span className="font-serif italic text-[#C9A96E]">Evaluates Gifts</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm font-light leading-relaxed text-[#111111]/50">
              Every recommendation in this guide is backed by a rigorous evaluation process. Here is how we choose.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2">
            {[
              { icon: '✦', title: 'Material Quality', desc: 'We assess craftsmanship, material grade, durability, and finish. Only gifts built to last earn our recommendation.' },
              { icon: '♥', title: 'Emotional Impact', desc: 'A gift must carry meaning beyond its physical form. We evaluate how deeply it connects to a relationship story.' },
              { icon: '✎', title: 'Personalization Depth', desc: 'True personalization goes beyond adding a name. We look for gifts that cannot be replicated for anyone else.' },
              { icon: '★', title: 'Value & Reliability', desc: 'Price is considered alongside quality and delivery reliability. The best gifts justify their cost through lasting impact.' },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-[#111111]/5 bg-white p-6 transition-all hover:border-[#C9A96E]/20 hover:shadow-sm">
                <span className="text-xl text-[#C9A96E]/60">{item.icon}</span>
                <h3 className="mt-3 text-sm font-medium text-[#111111]">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#111111]/50">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#C9A96E]/10 bg-white/60 p-6 text-center">
            <p className="text-xs leading-relaxed text-[#111111]/50">
              <strong className="text-[#111111]/80">Editorial independence.</strong> LoveVerse editors evaluate every gift independently. We only recommend products we believe in, regardless of commercial relationships. We review and update our gift guides periodically to keep recommendations, pricing guidance, and practical advice useful.
            </p>
          </div>
        </div>
      </section>

      <Divider />

      {/* ===== 11 · COLLECTIONS ===== */}
      <section id="collections" className="bg-white px-6 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <SectionNumber num="11" />
            <h2 className="mt-4 text-3xl font-extralight text-[#111111] sm:text-4xl lg:text-5xl">
              Browse By <span className="font-serif italic text-[#C9A96E]">Collection</span>
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'For Her', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781811624/resized_andre-jackson-IXLS59CTgDE-unsplash_vkw8xd.webp', href: '/gifts/gifts-for-girlfriend', desc: 'Jewelry, keepsakes & surprises' },
              { title: 'For Him', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780933504/vinarija-perak-ddZBB09L0KI-unsplash_znrpx4.jpg', href: '/gifts/gifts-for-boyfriend', desc: 'Watches, adventure & treasures' },
              { title: 'Anniversary', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781720411/resized_pexels-asyafilmco-19717358_nnsgvq.webp', href: '/gifts/anniversary-gifts', desc: 'Timeless gifts for milestones' },
              { title: 'Luxury', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781811267/resized_upgraded-points-xjTp2RjWg3A-unsplash_myzx45.webp', href: '/gifts/luxury-romantic-gifts', desc: 'High-end experiences & design' },
            ].map((item) => (
              <Link key={item.title} href={item.href} className="group relative overflow-hidden rounded-[24px] bg-[#0a0a0a]">
                <div className="relative h-64 w-full">
                  <SmartImage src={item.image} alt={item.title} fill className="object-cover transition-all duration-700 group-hover:scale-110" sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/90 via-[#0a0a0a]/30 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <h3 className="text-xl font-light text-white">{item.title}</h3>
                  <p className="mt-1 text-sm text-white/50">{item.desc}</p>
                  <span className="mt-3 inline-block text-[10px] uppercase tracking-widest text-[#C9A96E] opacity-0 transition-all duration-500 group-hover:opacity-100">Explore &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ===== 12 · RELATED GUIDES ===== */}
      <section className="bg-[#F8F5EF] px-6 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <SectionNumber num="12" />
            <h2 className="mt-4 text-3xl font-extralight text-[#111111] sm:text-4xl lg:text-5xl">
              Related <span className="font-serif italic text-[#C9A96E]">LoveVerse</span> Guides
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Luxury Romantic Gifts', href: '/gifts/luxury-romantic-gifts', desc: 'High-end gifts for extraordinary love stories.' },
              { title: 'Anniversary Gifts', href: '/gifts/anniversary-gifts', desc: 'Celebrate every milestone with meaning.' },
              { title: 'Proposal Gifts', href: '/gifts/proposal-gifts', desc: 'Gifts for the most important question.' },
              { title: 'Gifts For Wife', href: '/gifts/gifts-for-wife', desc: 'Thoughtful presents for the woman you love.' },
              { title: 'Gifts For Husband', href: '/gifts/gifts-for-husband', desc: 'Meaningful gifts for the man who has everything.' },
              { title: 'Experience Gifts', href: '/gifts/experience-gifts-for-couples', desc: 'Memories that last a lifetime.' },
            ].map((guide) => (
              <Link key={guide.title} href={guide.href} className="group rounded-2xl border border-[#111111]/5 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A96E]/30 hover:shadow-sm">
                <h3 className="text-base font-light text-[#111111]">{guide.title}</h3>
                <p className="mt-2 text-xs text-[#111111]/50">{guide.desc}</p>
                <span className="mt-3 inline-block text-[10px] uppercase tracking-widest text-[#C9A96E] opacity-0 transition-all duration-300 group-hover:opacity-100">Explore &rarr;</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ===== 13 · FAQ ===== */}
      <section id="faq" className="bg-white px-6 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl">
          <div className="mb-16 text-center">
            <SectionNumber num="13" />
            <h2 className="mt-4 text-3xl font-extralight text-[#111111] sm:text-4xl lg:text-5xl">
              People Also <span className="font-serif italic text-[#C9A96E]">Ask</span>
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((item) => (
              <details key={item.q} className="group rounded-2xl border border-[#111111]/5 transition-all open:border-[#C9A96E]/30 open:shadow-sm">
                <summary className="flex cursor-pointer items-center justify-between p-5 text-sm font-light text-[#111111] transition-colors hover:text-[#C9A96E] sm:p-6">
                  {item.q}
                  <span className="ml-4 text-lg text-[#C9A96E] transition-transform duration-300 group-open:rotate-45" aria-hidden>+</span>
                </summary>
                <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                  <p className="text-xs leading-relaxed text-[#111111]/50">{item.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 14 · PREMIUM CTA ===== */}
      <section className="relative overflow-hidden bg-[#0a0a0a] px-6 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="absolute inset-0 opacity-10">
          <SmartImage
            src="https://images.unsplash.com/photo-1518893883800-45cd0954574b?q=80&w=2000"
            alt="CTA"
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/60 via-[#0a0a0a] to-[#0a0a0a]" />
        <div className="relative mx-auto max-w-6xl text-center">
          <span className="text-[10px] font-light uppercase tracking-[0.5em] text-[#C9A96E]/60">LoveVerse</span>
          <blockquote className="mt-8 text-2xl font-extralight leading-snug text-white sm:text-3xl lg:text-4xl">
            &ldquo;A personalized gift is not just an object. It is a moment wrapped in meaning, designed for one person, and destined to be remembered forever.&rdquo;
          </blockquote>
          <p className="mx-auto mt-6 max-w-6xl text-sm font-light leading-relaxed text-white/40">
            The finest gifts are not the most expensive. They are the ones that could only have been chosen by you, for them.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/gifts/luxury-romantic-gifts"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#C9A96E] px-10 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#0a0a0a] transition-all hover:bg-white"
            >
              <span className="relative z-10">View Luxury Collection</span>
              <span className="absolute inset-0 -translate-x-full bg-white transition-transform duration-500 group-hover:translate-x-0" />
            </Link>
            <Link
              href="/proposal-ideas"
              className="rounded-full border border-white/20 px-10 py-4 text-xs font-light uppercase tracking-[0.2em] text-white/80 transition-all hover:border-[#C9A96E] hover:text-[#C9A96E]"
            >
              Proposal Ideas
            </Link>
          </div>
        </div>
      </section>

      {/* ===== AUTHOR BOX (EEAT) ===== */}
      <section className="border-t border-[#111111]/5 bg-white px-6 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
          <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-[#111111] text-lg font-light text-[#C9A96E]" aria-hidden>
            LV
          </div>
          <div>
            <p className="text-sm font-medium text-[#111111]">LoveVerse Editorial Team</p>
            <p className="mt-1 text-xs leading-relaxed text-[#111111]/50">
              At LoveVerse, we curate the world\u2019s most romantic gift collections, personalized keepsakes, and love story inspiration. Every recommendation is evaluated for quality, emotional impact, and value. We review and update our gift guides periodically to keep recommendations, pricing guidance, and practical advice useful.
            </p>
          </div>
        </div>
      </section>

      {/* ===== JSON-LD ===== */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    
      {/* ═══ GIFT FINDER ═══ */}
      <GiftFinderBanner heading="Still Not Sure?" description="Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect personalized gift based on personality, budget, occasion, and relationship stage." />
    <GiftDecisionNotes category="personalized-romantic-gifts" /></main>
  );
}