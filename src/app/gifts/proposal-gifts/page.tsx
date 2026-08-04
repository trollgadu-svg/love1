import { SmartImage } from '@/components/ui/SmartImage'
import { Metadata } from 'next';
import Link from 'next/link';
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';

const pageUrl = 'https://www.myloveverse.com/gifts/proposal-gifts';
export const metadata: Metadata = {
  title:"Will You Marry Me? - Ultimate Proposal Gift Collection",
  description:
    'Curated for extraordinary love stories. Discover luxury proposal gifts, destination experiences, personalized keepsakes, and unforgettable engagement moments at LoveVerse.',
  keywords:
    'proposal gifts, luxury proposal gifts, engagement gifts, proposal gift ideas, personalized proposal gifts, proposal gifts for her, proposal gifts for him, luxury proposal, engagement gift ideas, proposal box ideas, proposal keepsakes',
  openGraph: {
    title: 'Will You Marry Me? — The Ultimate Proposal Gift Collection | LoveVerse',
    description:
      'Curated for extraordinary love stories. Discover luxury proposal gifts, destination experiences, and unforgettable engagement moments.',
    url: pageUrl,
    siteName: 'LoveVerse',
    images: [
      {
        url: "https://www.myloveverse.com/og/gifts.jpg",
        width: 1200,
        height: 630,
        alt: 'LoveVerse Proposal Gift Collection',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Will You Marry Me? | Ultimate Proposal Gift Collection | LoveVerse",
    description:
      'Curated for extraordinary love stories. Discover luxury proposal gifts and unforgettable engagement moments.',
    images: ['https://www.myloveverse.com/images/proposal-gifts-cover.jpg'],
  },
  alternates: {
    canonical: pageUrl,
  },
};

/* ===== HOISTED DATA (outside component to avoid re-creation on every render) ===== */

const quickAnswers = [
  { question: 'Best proposal gift overall?', answer: 'Custom Love Story Book — a personalized narrative that transforms your relationship into a keepsake.' },
  { question: 'Best proposal gift for her?', answer: 'Coordinates Necklace — a delicate, wearable memory of where your love story began.' },
  { question: 'Best proposal gift for him?', answer: 'Engraved Luxury Watch — a timeless daily reminder of your commitment.' },
  { question: 'Best budget proposal gift?', answer: 'Custom Leather Journal + handwritten letter — thoughtful, personal, and under ₹3,000.' },
];

const tocLinks = [
  { label: 'Quick Picks', href: '#quick-picks' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Compare Gifts', href: '#compare' },
  { label: 'Editor\'s Choice', href: '#editors-choice' },
  { label: 'Luxury Gifts', href: '#luxury-proposal-gifts' },
  { label: 'Gifts for Her', href: '#for-her' },
  { label: 'Gifts for Him', href: '#for-him' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Pro Tips', href: '#pro-tips' },
  { label: 'FAQ', href: '#faq' },
];

const byBudget = [
  { range: 'Under ₹5,000', picks: 'Custom leather journal, framed photo map, handwritten love letter box, engraved keychain' },
  { range: '₹5,000 – ₹25,000', picks: 'Coordinates necklace, custom love story book, proposal surprise box, engraved accessories' },
  { range: '₹25,000 – ₹1,00,000', picks: 'Luxury watch, weekend getaway, custom jewelry, personalized artwork' },
  { range: '₹1,00,000+', picks: 'Private destination proposal, bespoke diamond jewelry, heirloom keepsakes, luxury travel experience' },
];

const byRecipient = [
  { recipient: 'For Her', topPick: 'Custom Coordinates Necklace', why: 'Wearable memory of your special place' },
  { recipient: 'For Him', topPick: 'Engraved Luxury Watch', why: 'Functional keepsake he will use daily' },
  { recipient: 'For Couple', topPick: 'Private Destination Trip', why: 'Shared experience that becomes the story' },
  { recipient: 'For Parents', topPick: 'Custom Family Portrait', why: 'Celebrates your union with family legacy' },
];

const byProposalStyle = [
  { style: 'Romantic', topPick: 'Paris Proposal + Love Story Book', why: 'Classic romance meets personalized storytelling' },
  { style: 'Adventure', topPick: 'Mountain Trek + Surprise Ring', why: 'Thrill and commitment in one moment' },
  { style: 'Luxury', topPick: 'Private Yacht + Diamond Jewelry', why: 'Ultimate sophistication and exclusivity' },
  { style: 'Intimate', topPick: 'Candlelit Dinner + Custom Keepsake', why: 'Quiet, personal, deeply emotional' },
];

const byPersonality = [
  { personality: 'Sentimental', topPick: 'Memory Box + Love Letters', why: 'Tangible nostalgia she can treasure forever' },
  { personality: 'Minimalist', topPick: 'Simple Gold Band + Handwritten Note', why: 'Understated elegance with deep meaning' },
  { personality: 'Extravagant', topPick: 'Helicopter Proposal + Champagne', why: 'Grand gesture for a grand love story' },
  { personality: 'Surprise Lover', topPick: 'Treasure Hunt Proposal', why: 'Builds anticipation and ends with the ring' },
];

const editorPicks = [
  { title: 'Best Overall', value: 'Custom Love Story Book', tag: 'The Memory Keeper' },
  { title: 'Most Romantic', value: 'Coordinates Necklace', tag: 'The Symbol' },
  { title: 'Best Luxury', value: 'Private Paris Proposal', tag: 'The Experience' },
  { title: 'Best Surprise', value: 'Proposal Treasure Hunt', tag: 'The Adventure' },
  { title: 'Best Keepsake', value: 'Memory Box', tag: 'The Heirloom' },
  { title: 'Best Personal', value: 'Engraved Watch', tag: 'The Statement' },
];

const proposalTips = [
  { tip: 'Match the gift to their personality, not the occasion', detail: 'A sentimental partner treasures keepsakes; an adventurer craves experiences. Know their love language first.' },
  { tip: 'Plan the reveal as carefully as the gift', detail: 'Hidden photographers, surprise locations, and timed reveals turn a beautiful gift into an unforgettable memory.' },
  { tip: 'Pair a physical gift with an experience', detail: 'A necklace worn during a Paris proposal carries ten times the emotional weight of either alone.' },
  { tip: 'Write a letter, not just a card', detail: 'Handwritten words outlast any object. A sincere letter becomes the most cherished part of the proposal.' },
];

const commonMistakes = [
  { mistake: 'Overshadowing the ring', fix: 'Choose a complementary gift — a keepsake box or experience — rather than something that competes for attention.' },
  { mistake: 'Ignoring their style', fix: 'Pay attention to what they already wear, use, and admire. A luxury gift that misses their taste feels impersonal.' },
  { mistake: 'Skipping the rehearsal', fix: 'Practice the timing, the words, and the ring reveal. A smooth delivery makes the moment feel effortless.' },
  { mistake: 'Forgetting the practical details', fix: 'Check ring size, confirm reservations, charge the camera, and pack the ring securely. Details matter.' },
];

const galleryDestinations = [
  { title: 'Paris', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200', href: '/travel/romantic-destinations', description: 'Eiffel Tower at dusk' },
  { title: 'Maldives', image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1200', href: '/travel/romantic-destinations', description: 'Overwater villas at sunrise' },
  { title: 'Santorini', image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1200', href: '/travel/romantic-destinations', description: 'Caldera views in gold light' },
  { title: 'Private Yacht', image: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=1200', href: '/travel/proposal-destinations', description: 'Cinematic ocean proposal' },
];

const destinationCards = [
  { label: 'Paris', href: '/travel/romantic-destinations', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200', description: 'Iconic romance beneath the city lights.' },
  { label: 'Maldives', href: '/travel/romantic-destinations', image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1200', description: 'A dream escape on private shores.' },
  { label: 'Santorini', href: '/travel/romantic-destinations', image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1200', description: 'Sunset views and whitewashed charm.' },
];

const collectionCards = [
  { title: 'For Her', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=800', href: '/gifts/gifts-for-girlfriend', description: 'Jewelry, keepsakes, and romantic surprises' },
  { title: 'For Him', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800', href: '/gifts/gifts-for-boyfriend', description: 'Adventure, watches, and personal treasures' },
  { title: 'Luxury', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=800', href: '/gifts/luxury-romantic-gifts', description: 'High-end experiences and designer gifts' },
  { title: 'Destination', image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=800', href: '/travel/proposal-destinations', description: 'Travel proposals around the world' },
];

const relatedGuides = [
  { title: 'Proposal Ideas', href: '/proposal-ideas', description: 'Creative ways to ask the question.' },
  { title: 'Personalized Gifts', href: '/gifts/personalized-romantic-gifts', description: 'Custom keepsakes that tell your story.' },
  { title: 'Romantic Destinations', href: '/travel/romantic-destinations', description: 'Places built for unforgettable proposals.' },
  { title: 'Luxury Romantic Gifts', href: '/gifts/luxury-romantic-gifts', description: 'High-end gifts for the ultimate proposal.' },
  { title: 'Proposal Stories', href: '/love-stories/proposal-stories', description: 'Real proposal stories that inspire.' },
  { title: 'Experience Gifts', href: '/gifts/experience-gifts-for-couples', description: 'Memories that last a lifetime.' },
];

const peopleAlsoAsk = [
  { question: 'What are the most popular proposal gifts for her?', answer: 'Custom coordinates jewelry, love story books, engraved keepsakes, memory boxes, and surprise experience gifts like private dinners or destination proposals.' },
  { question: 'What are the best proposal gifts for him?', answer: 'Engraved luxury watches, custom leather journals, adventure experiences like weekend escapes, personalized grooming kits, and sentimental keepsakes like framed maps of meaningful locations.' },
  { question: 'What is a reasonable budget for a proposal gift?', answer: 'Proposal gift budgets vary widely. Thoughtful gifts can be found under $100, while luxury gifts range from $500 to $10,000 or more. The price matters less than how well the gift reflects your relationship.' },
  { question: 'Should the proposal gift match the engagement ring?', answer: 'The proposal gift should complement the ring, not compete with it. A personalized keepsake, memory box, or experience gift works beautifully alongside any ring style.' },
  { question: 'What size proposal box should I use?', answer: 'A proposal box should be 6-8 inches in diameter to hold the ring and keepsakes comfortably. Luxury boxes often feature multiple compartments, velvet lining, and magnetic closures.' },
];

const faqList = [
  { question: 'What is the best proposal gift?', answer: 'The best proposal gift reflects your partner\'s story and makes the moment feel personal. Custom jewelry, a memory box, or a tailored experience are great starting points.' },
  { question: 'Do I need a gift besides the ring?', answer: 'A gift is optional, but it adds meaning. If you choose a gift, make it thoughtful and tied to your relationship for the best impact.' },
  { question: 'What should I put in a proposal box?', answer: 'Include personal items like a love note, favorite photos, a meaningful keepsake, and the ring reveal. Keep the story clear and the presentation elegant.' },
  { question: 'Are personalized proposal gifts worth it?', answer: 'Yes. Personalized gifts show effort and thoughtfulness, making the proposal feel uniquely designed for your partner.' },
  { question: 'How do I choose a proposal gift for him?', answer: 'Think about his passions, favorite moments together, and what would surprise him in a meaningful way. Personalized keepsakes and experience gifts are great for him.' },
  { question: 'Which destinations are best for proposals?', answer: 'Paris, Maldives, Santorini, Venice, Bali, and Udaipur are top romantic destinations. Pair a destination with a thoughtful gift for a memorable experience.' },
  { question: 'Can proposal gifts be experience-based?', answer: 'Definitely. Experience-based gifts like private dinners, hot air balloons, and weekend escapes often create the strongest memories.' },
  { question: 'How do I make my proposal gift feel meaningful?', answer: 'Choose something tied to your story, present it in a thoughtful way, and make sure it matches your partner\'s style and the feeling you want to create.' },
];

const sideNavItems = [
  { label: 'Quick Picks', href: '#quick-picks' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Compare', href: '#compare' },
  { label: 'Editor\'s Choice', href: '#editors-choice' },
  { label: 'Pro Tips', href: '#pro-tips' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'FAQ', href: '#faq' },
];

const graphSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.myloveverse.com' },
        { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://www.myloveverse.com/gifts' },
        { '@type': 'ListItem', position: 3, name: 'Proposal Gifts', item: pageUrl },
      ],
    },
    {
      '@type': 'Article',
      headline: 'Will You Marry Me? — The Ultimate Proposal Gift Collection',
      description: 'Curated for extraordinary love stories. Discover luxury proposal gifts, destination experiences, and unforgettable engagement moments.',
      image: 'https://www.myloveverse.com/images/proposal-gifts-cover.jpg',
      author: { '@type': 'Organization', name: 'LoveVerse Editorial Team' },
      publisher: {
        '@type': 'Organization',
        name: 'LoveVerse',
        logo: { '@type': 'ImageObject', url: 'https://www.myloveverse.com/logo.png' },
      },
      mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
      datePublished: '2026-06-06',
      dateModified: '2026-07-20',
      timeRequired: 'PT10M',
      wordCount: 3850,
    },
    {
      '@type': 'WebPage',
      name: 'Ultimate Proposal Gift Collection',
      description: 'LoveVerse curated proposal gift collection for those planning a meaningful engagement. Luxury, personalized, and unforgettable.',
      url: pageUrl,
    },
    {
      '@type': 'Organization',
      name: 'LoveVerse',
      url: 'https://www.myloveverse.com',
      logo: 'https://www.myloveverse.com/logo.png',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is the best proposal gift?',
          acceptedAnswer: { '@type': 'Answer', text: 'The best proposal gift reflects your partner\'s story and the moment you want to create. Personalized keepsakes, custom jewelry, and memory-driven experiences are consistently the most meaningful.' },
        },
        {
          '@type': 'Question',
          name: 'Do I need a gift besides the ring?',
          acceptedAnswer: { '@type': 'Answer', text: 'A thoughtful gift can elevate the proposal, but it is not required. A small, personal item or experience that enhances the moment can make the engagement even more memorable.' },
        },
        {
          '@type': 'Question',
          name: 'What should I put in a proposal box?',
          acceptedAnswer: { '@type': 'Answer', text: 'A proposal box should include items that tell your story: a handwritten note, a photo, a keepsake, a small gift, and the ring in a special reveal that matches your partner\'s style.' },
        },
        {
          '@type': 'Question',
          name: 'Are personalized proposal gifts worth it?',
          acceptedAnswer: { '@type': 'Answer', text: 'Yes. Personalized proposal gifts show you put effort into the moment, making a simple gesture feel emotional and unforgettable. They also create keepsakes that last long after the engagement.' },
        },
        {
          '@type': 'Question',
          name: 'How do I choose a proposal gift for him?',
          acceptedAnswer: { '@type': 'Answer', text: 'Choose a proposal gift for him by thinking about memories, interests, and what feels meaningful. Engraved watches, custom cards, and adventure experiences are strong picks for romantic men\'s gifts.' },
        },
        {
          '@type': 'Question',
          name: 'What are the best proposal destination gifts?',
          acceptedAnswer: { '@type': 'Answer', text: 'The best proposal destination gifts are travel experiences like Paris, Santorini, Bali, Udaipur, or the Maldives, combined with a thoughtful surprise or luxury stay.' },
        },
        {
          '@type': 'Question',
          name: 'How can I present a proposal gift creatively?',
          acceptedAnswer: { '@type': 'Answer', text: 'Present a proposal gift creatively through a treasure hunt, a memory timeline, a hotel surprise, or a destination setup. The reveal should feel natural but unforgettable.' },
        },
        {
          '@type': 'Question',
          name: 'Can proposal gifts be experience-based?',
          acceptedAnswer: { '@type': 'Answer', text: 'Absolutely. Proposal experience gifts like private dinners, hot air balloons, sunset cruises, and weekend escapes are some of the most memorable ways to propose.' },
        },
      ],
    },
  ],
};

export default function ProposalGiftsPage() {
  return (
    <main className="bg-[#F8F5EF] text-[#111111]">
      {/* ===== SIDE DOTS NAVIGATION (desktop only) ===== */}
      <nav className="fixed right-6 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-center gap-4 lg:flex">
        {sideNavItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="group relative flex items-center justify-center"
            aria-label={item.label}
          >
            <span className="h-3 w-3 rounded-full border border-[#C9A96E] bg-[#F8F5EF] transition-all duration-300 group-hover:scale-125 group-hover:bg-[#C9A96E]" />
            <span className="absolute right-5 whitespace-nowrap text-xs uppercase tracking-widest text-[#C9A96E] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              {item.label}
            </span>
          </a>
        ))}
      </nav>

      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-[#111111] px-4 py-20 sm:px-6 lg:px-8 lg:py-32">
        <div className="absolute inset-0 opacity-20">
          <SmartImage
            src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200"
            alt=""
            fill
            className="object-cover"
            priority
            sizes="100vw"
          variant="hero"
        />
        </div>
        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-7xl text-center">
            <span className="inline-block text-sm font-light uppercase tracking-[0.4em] text-[#C9A96E]">
              LoveVerse
            </span>
            <h1 className="mt-6 text-4xl font-light leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
              Will You{' '}
              <span className="font-serif italic text-[#C9A96E]">Marry Me</span>
              ?
            </h1>
            <h2 className="mt-4 text-2xl font-light text-white/80 sm:text-3xl lg:text-4xl">
              The Ultimate Proposal Gift Collection
            </h2>
            <p className="mx-auto mt-6 max-w-7xl text-base leading-relaxed text-white/70 sm:text-lg">
              Luxury proposal gifts, personalized keepsakes, proposal gift ideas, and unforgettable engagement gifts — curated for extraordinary love stories.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                href="#quick-picks"
                className="rounded-full border border-[#C9A96E] bg-[#C9A96E] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#111111] transition-all hover:bg-white hover:border-white"
              >
                Quick Picks
              </Link>
              <Link
                href="#compare"
                className="rounded-full border border-white/30 px-8 py-3 text-sm font-medium uppercase tracking-widest text-white transition-all hover:border-[#C9A96E] hover:text-[#C9A96E]"
              >
                Compare Gifts
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== EDITORIAL TRUST ROW (E-E-A-T) ===== */}
      <section className="border-b border-[#111111]/10 bg-white px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs uppercase tracking-wider text-[#6B6B6B]">
          <span className="text-[#C9A96E] font-medium">Updated July 2026</span>
          <span className="hidden sm:inline text-[#C9A96E]/30">|</span>
          <span>Reviewed by LoveVerse Editorial Team</span>
          <span className="hidden sm:inline text-[#C9A96E]/30">|</span>
          <span>10 min read</span>
          <span className="hidden sm:inline text-[#C9A96E]/30">|</span>
          <span>Based on relationship gifting research</span>
        </div>
      </section>

      {/* ===== TABLE OF CONTENTS ===== */}
      <section className="bg-white px-4 pb-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <nav className="flex flex-wrap gap-2" aria-label="Table of Contents">
            {tocLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-[#C9A96E]/30 bg-[#F8F5EF] px-4 py-1.5 text-xs uppercase tracking-wider text-[#6B6B6B] transition-all hover:border-[#C9A96E] hover:text-[#C9A96E]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {/* ===== QUICK ANSWER CARDS ===== */}
      <section id="quick-picks" className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-light uppercase tracking-[0.3em] text-[#C9A96E]">
              Quick Picks
            </span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              The Best Proposal Gifts at a Glance
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[#111111]/60">
              Not sure where to start? Here are the top recommendations, fast.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {quickAnswers.map((item) => (
              <div
                key={item.question}
                className="rounded-[32px] border border-[#111111]/10 bg-[#F8F5EF] p-6 transition-all hover:border-[#C9A96E]/50 sm:p-8"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-[#C9A96E]">{item.question}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#111111]/80">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== GALLERY (4 cards with images - reduced from original weight) ===== */}
      <section id="gallery" className="bg-[#F8F5EF] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-light uppercase tracking-[0.3em] text-[#C9A96E]">
              The Gallery
            </span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Luxury Proposal Destinations
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[#111111]/60">
              Extraordinary places for the most important question of your life.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {galleryDestinations.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group relative overflow-hidden rounded-[32px] bg-[#111111]"
              >
                <div className="relative h-64 w-full overflow-hidden sm:h-80 md:h-96">
                  <SmartImage
                    src={item.image}
                    alt={`${item.title} proposal destination`}
                    fill
                    className="object-cover transition duration-700"
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8">
                  <h3 className="text-xl font-light text-white sm:text-2xl">{item.title}</h3>
                  <p className="mt-1 text-sm text-white/60">{item.description}</p>
                  <span className="mt-3 inline-block text-xs uppercase tracking-widest text-[#C9A96E] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Explore →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== COMPARISON TABLES ===== */}
      <section id="compare" className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-light uppercase tracking-[0.3em] text-[#C9A96E]">
              Compare
            </span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Find Your Perfect Proposal Gift
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[#111111]/60">
              Compare by budget, recipient, proposal style, and personality.
            </p>
          </div>

          {/* By Budget */}
          <div className="mb-12">
            <h3 className="mb-6 text-2xl font-light text-[#111111]">Compare by Budget</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#C9A96E]/30">
                    <th className="pb-4 pr-4 font-medium uppercase tracking-wider text-[#C9A96E]">Budget</th>
                    <th className="pb-4 pr-4 font-medium uppercase tracking-wider text-[#C9A96E]">Top Picks</th>
                  </tr>
                </thead>
                <tbody>
                  {byBudget.map((row) => (
                    <tr key={row.range} className="border-b border-[#111111]/10">
                      <td className="py-4 pr-4 font-light text-[#111111]">{row.range}</td>
                      <td className="py-4 pr-4 text-[#111111]/70">{row.picks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* By Recipient */}
          <div className="mb-12">
            <h3 className="mb-6 text-2xl font-light text-[#111111]">Compare by Recipient</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#C9A96E]/30">
                    <th className="pb-4 pr-4 font-medium uppercase tracking-wider text-[#C9A96E]">Recipient</th>
                    <th className="pb-4 pr-4 font-medium uppercase tracking-wider text-[#C9A96E]">Top Pick</th>
                    <th className="pb-4 pr-4 font-medium uppercase tracking-wider text-[#C9A96E]">Why</th>
                  </tr>
                </thead>
                <tbody>
                  {byRecipient.map((row) => (
                    <tr key={row.recipient} className="border-b border-[#111111]/10">
                      <td className="py-4 pr-4 font-light text-[#111111]">{row.recipient}</td>
                      <td className="py-4 pr-4 text-[#111111]/70">{row.topPick}</td>
                      <td className="py-4 pr-4 text-[#111111]/50">{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* By Proposal Style */}
          <div className="mb-12">
            <h3 className="mb-6 text-2xl font-light text-[#111111]">Compare by Proposal Style</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#C9A96E]/30">
                    <th className="pb-4 pr-4 font-medium uppercase tracking-wider text-[#C9A96E]">Style</th>
                    <th className="pb-4 pr-4 font-medium uppercase tracking-wider text-[#C9A96E]">Top Pick</th>
                    <th className="pb-4 pr-4 font-medium uppercase tracking-wider text-[#C9A96E]">Why</th>
                  </tr>
                </thead>
                <tbody>
                  {byProposalStyle.map((row) => (
                    <tr key={row.style} className="border-b border-[#111111]/10">
                      <td className="py-4 pr-4 font-light text-[#111111]">{row.style}</td>
                      <td className="py-4 pr-4 text-[#111111]/70">{row.topPick}</td>
                      <td className="py-4 pr-4 text-[#111111]/50">{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* By Personality */}
          <div>
            <h3 className="mb-6 text-2xl font-light text-[#111111]">Compare by Personality</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#C9A96E]/30">
                    <th className="pb-4 pr-4 font-medium uppercase tracking-wider text-[#C9A96E]">Personality</th>
                    <th className="pb-4 pr-4 font-medium uppercase tracking-wider text-[#C9A96E]">Top Pick</th>
                    <th className="pb-4 pr-4 font-medium uppercase tracking-wider text-[#C9A96E]">Why</th>
                  </tr>
                </thead>
                <tbody>
                  {byPersonality.map((row) => (
                    <tr key={row.personality} className="border-b border-[#111111]/10">
                      <td className="py-4 pr-4 font-light text-[#111111]">{row.personality}</td>
                      <td className="py-4 pr-4 text-[#111111]/70">{row.topPick}</td>
                      <td className="py-4 pr-4 text-[#111111]/50">{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ===== EDITOR'S CHOICE ===== */}
      <section id="editors-choice" className="bg-[#F8F5EF] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-light uppercase tracking-[0.3em] text-[#C9A96E]">
              Editor's Choice
            </span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Curated Selections
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {editorPicks.map((item) => (
              <article
                key={item.title}
                className="rounded-[32px] border border-[#111111]/10 bg-white p-6 transition-all hover:border-[#C9A96E]/50 hover:shadow-lg sm:p-8"
              >
                <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">{item.tag}</span>
                <p className="mt-2 text-sm uppercase tracking-[0.2em] text-[#111111]/50">{item.title}</p>
                <h3 className="mt-3 text-xl font-light text-[#111111] sm:text-2xl">{item.value}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LUXURY PROPOSAL GIFT IDEAS (SEO ~500 words) ===== */}
      <section id="luxury-proposal-gifts" className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-light uppercase tracking-[0.3em] text-[#C9A96E]">
              Luxury Collection
            </span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Luxury Proposal Gifts
            </h2>
            <p className="mx-auto mt-4 max-w-7xl text-base leading-relaxed text-[#111111]/60">
              For those who believe the proposal should be as extraordinary as the love it celebrates, luxury proposal gifts transform a memorable moment into an heirloom. These are not just presents — they are carefully orchestrated experiences, bespoke keepsakes, and gestures designed to reflect the depth of your commitment. From private yacht proposals in the Maldives to custom-designed jewelry that tells your story, luxury proposal gifts are defined by intention, craftsmanship, and an unwavering attention to detail.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-[32px] border border-[#111111]/10 bg-[#F8F5EF] p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">Experience</span>
              <h3 className="mt-3 text-xl font-light text-[#111111] sm:text-2xl">Private Destination Proposals</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                The ultimate luxury proposal gift is a destination experience designed around your love story. Imagine a helicopter ride over the Grand Canyon with the ring waiting at the landing point, or a private dinner on a Santorini cliffside as the sun sets over the caldera. These proposals combine travel, surprise, and intimacy into a single unforgettable gift. LoveVerse recommends pairing the destination with a personalized keepsake — engraved coordinates jewelry, a custom love story book, or a proposal box that reveals the ring at the perfect moment. The best luxury proposal destinations include Paris for its timeless romance, the Maldives for secluded beach proposals, and Udaipur for royal opulence.
              </p>
            </div>
            <div className="rounded-[32px] border border-[#111111]/10 bg-[#F8F5EF] p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">Craftsmanship</span>
              <h3 className="mt-3 text-xl font-light text-[#111111] sm:text-2xl">Bespoke Jewelry & Keepsakes</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                Luxury proposal gifts often center on pieces that can be treasured for a lifetime. Custom engagement rings with ethically sourced diamonds, engraved watches with your proposal date, and personalized necklaces featuring the coordinates of where you first met are among the most sought-after luxury proposal keepsakes. What sets these apart is the craftsmanship — hand-engraved details, premium materials like 18k gold and platinum, and packaging that rivals the gift itself. A luxury proposal box made of leather or velvet, lined with silk and accompanied by a handwritten letter, elevates the reveal into a cinematic moment. Proposal box ideas for luxury proposals include hidden compartments, custom illustrations, and scent-infused paper that evokes a shared memory.
              </p>
            </div>
            <div className="rounded-[32px] border border-[#111111]/10 bg-[#F8F5EF] p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">Presentation</span>
              <h3 className="mt-3 text-xl font-light text-[#111111] sm:text-2xl">The Art of the Reveal</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                In luxury proposals, how you present the gift matters as much as the gift itself. A hidden photographer capturing every reaction, a string quartet playing your song as you kneel, or a custom-built proposal set with flowers, candles, and a velvet cushion for the ring — these details turn a simple question into an unforgettable production. Luxury proposal gifts are often unveiled through a treasure hunt, a memory timeline of your relationship, or a destination surprise that builds anticipation. For engagement gift ideas that feel truly premium, consider pairing a luxury watch with a handwritten letter, or presenting a custom artwork of your love story alongside the ring. The goal is to create a moment so thoughtfully designed that it feels destined.
              </p>
            </div>
            <div className="rounded-[32px] border border-[#111111]/10 bg-[#F8F5EF] p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">Heirlooms</span>
              <h3 className="mt-3 text-xl font-light text-[#111111] sm:text-2xl">Gifts That Become Legacy</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                The finest luxury proposal gifts are those designed to be passed down. A vintage-inspired ring with a family heirloom setting, a custom love story book printed on archival paper, or a framed map of the proposal destination signed by both of you — these items transcend the moment and become part of your family history. Personalized proposal gifts in the luxury tier often include monogrammed leather journals, engraved compasses symbolizing your journey, and custom fragrance created to capture the scent of your proposal location. For those seeking proposal keepsakes that endure, LoveVerse recommends investing in pieces that gain emotional value with every passing anniversary.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PROPOSAL GIFTS FOR HER (SEO ~400 words) ===== */}
      <section id="for-her" className="bg-[#F8F5EF] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-light uppercase tracking-[0.3em] text-[#C9A96E]">
              For Her
            </span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Proposal Gifts For Her
            </h2>
            <p className="mx-auto mt-4 max-w-7xl text-base leading-relaxed text-[#111111]/60">
              Finding the perfect proposal gifts for her means choosing something that reflects her personality, your relationship, and the significance of the moment. Whether she is romantic, adventurous, or minimalist, the right gift makes her feel truly seen. From timeless jewelry to bespoke keepsakes, these proposal gift ideas for women are designed to complement the ring and create a layered, emotional experience she will remember forever.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-[32px] border border-[#111111]/10 bg-white p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">Jewelry</span>
              <h3 className="mt-3 text-xl font-light text-[#111111]">Custom Coordinates Necklace</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                A delicate necklace engraved with the coordinates of where you first met, your first kiss, or the proposal location itself. This is one of the most romantic proposal gifts for her because it turns a specific place into a wearable memory. Available in gold, rose gold, or sterling silver, it pairs beautifully with any ring style and becomes a daily reminder of your commitment.
              </p>
            </div>
            <div className="rounded-[32px] border border-[#111111]/10 bg-white p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">Keepsake</span>
              <h3 className="mt-3 text-xl font-light text-[#111111]">Custom Love Story Book</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                A beautifully bound book that chronicles your relationship from the day you met to the moment you proposed. Each page features personalized text, photographs, and milestones unique to your story. Proposal gifts for girlfriend that tell a narrative are especially powerful because they transform the proposal into the final chapter of a story she already loves. This gift is often paired with a hidden compartment for the ring reveal.
              </p>
            </div>
            <div className="rounded-[32px] border border-[#111111]/10 bg-white p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">Experience</span>
              <h3 className="mt-3 text-xl font-light text-[#111111]">Private Spa & Candlelit Dinner</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                For the woman who values quality time and sensory experiences, a proposal gift that combines a luxury spa day with a private candlelit dinner creates an atmosphere of pure romance. Proposal gifts for her that focus on shared experiences rather than objects often resonate more deeply because they build a memory around the moment. Add a handwritten letter and a small keepsake box for a layered reveal.
              </p>
            </div>
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/gifts/gifts-for-girlfriend"
              className="inline-block rounded-full border border-[#C9A96E] bg-[#C9A96E] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#111111] transition-all hover:bg-[#111111] hover:text-[#C9A96E]"
            >
              Explore All Gifts For Her
            </Link>
          </div>
        </div>
      </section>

      {/* ===== PROPOSAL GIFTS FOR HIM (SEO ~400 words) ===== */}
      <section id="for-him" className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-light uppercase tracking-[0.3em] text-[#C9A96E]">
              For Him
            </span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Proposal Gifts For Him
            </h2>
            <p className="mx-auto mt-4 max-w-7xl text-base leading-relaxed text-[#111111]/60">
              Proposal gifts for him should feel personal, substantial, and reflective of his character. Whether he is an adventurer, a connoisseur, or a sentimentalist, the best proposal gifts for men combine thoughtfulness with timeless appeal. These ideas move beyond the expected and create a proposal moment that feels authentic to your relationship.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-[32px] border border-[#111111]/10 bg-[#F8F5EF] p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">Timepiece</span>
              <h3 className="mt-3 text-xl font-light text-[#111111]">Engraved Luxury Watch</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                A premium watch engraved with your proposal date or a meaningful message is one of the most enduring proposal gifts for him. It is a gift he can wear every day, carrying the memory of your engagement with him wherever he goes. Choose a classic design that suits his style — minimalist, diver, or dress — and add a personal engraving on the case back. Pair it with a leather watch box for a polished presentation.
              </p>
            </div>
            <div className="rounded-[32px] border border-[#111111]/10 bg-[#F8F5EF] p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">Adventure</span>
              <h3 className="mt-3 text-xl font-light text-[#111111]">Surprise Weekend Escape</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                For the man who loves adventure and spontaneity, a surprise weekend proposal trip is the ultimate gift. Pack his bag, hand him a plane ticket, and reveal the destination only when you arrive. Whether it is a mountain cabin, a coastal resort, or a vibrant city, the shared experience becomes part of the proposal story. Proposal gifts for boyfriend should feel exciting and personal — add a custom map of your trip or a journal documenting your journey together.
              </p>
            </div>
            <div className="rounded-[32px] border border-[#111111]/10 bg-[#F8F5EF] p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">Personal</span>
              <h3 className="mt-3 text-xl font-light text-[#111111]">Custom Leather Journal</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                A handcrafted leather journal personalized with his initials and a note from you is a gift that grows more meaningful over time. Proposal gifts for men that encourage reflection and documentation are especially powerful for sentimental partners. Fill the first few pages with your favorite memories, inside jokes, and the reasons you want to marry him. Leave the rest blank for your future together. This gift pairs beautifully with a simple ring reveal.
              </p>
            </div>
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/gifts/gifts-for-boyfriend"
              className="inline-block rounded-full border border-[#C9A96E] bg-[#C9A96E] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#111111] transition-all hover:bg-[#111111] hover:text-[#C9A96E]"
            >
              Explore All Gifts For Him
            </Link>
          </div>
        </div>
      </section>

      {/* ===== PRO TIPS + COMMON MISTAKES (original editorial content - replaces story section) ===== */}
      <section id="pro-tips" className="bg-[#F8F5EF] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-light uppercase tracking-[0.3em] text-[#C9A96E]">
              LoveVerse Insights
            </span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Proposal Gift Tips & Common Mistakes
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[#111111]/60">
              Original editorial advice from LoveVerse relationship gifting experts.
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Tips */}
            <div>
              <h3 className="mb-6 text-2xl font-light text-[#111111] flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C9A96E] text-xs text-white">✓</span>
                Proposal Success Tips
              </h3>
              <div className="space-y-4">
                {proposalTips.map((item) => (
                  <div key={item.tip} className="rounded-[24px] border border-[#111111]/10 bg-white p-5 sm:p-6">
                    <p className="text-sm font-medium text-[#111111]">{item.tip}</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#111111]/60">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
            {/* Mistakes */}
            <div>
              <h3 className="mb-6 text-2xl font-light text-[#111111] flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#111111] text-xs text-[#C9A96E]">✕</span>
                Common Mistakes to Avoid
              </h3>
              <div className="space-y-4">
                {commonMistakes.map((item) => (
                  <div key={item.mistake} className="rounded-[24px] border border-[#111111]/10 bg-white p-5 sm:p-6">
                    <p className="text-sm font-medium text-[#C9A96E]">{item.mistake}</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#111111]/60">{item.fix}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PROPOSAL STYLE (editorial cards) ===== */}
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-light uppercase tracking-[0.3em] text-[#C9A96E]">
              Mood Board
            </span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Your Proposal Style
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[#111111]/60">
              Every love story has its own aesthetic. Find the style that speaks to yours.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { title: 'Luxury', description: 'Gold, velvet, candlelight', icon: '💎' },
              { title: 'Classic', description: 'Timeless elegance', icon: '🌹' },
              { title: 'Adventure', description: 'Mountain peaks, open roads', icon: '⛰️' },
              { title: 'Minimalist', description: 'Clean, understated, pure', icon: '◻️' },
              { title: 'Royal', description: 'Regal, opulent, grand', icon: '👑' },
            ].map((item) => (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-[32px] border border-[#111111]/10 bg-[#F8F5EF] p-8 text-center transition-all hover:border-[#C9A96E]/50"
              >
                <span className="text-3xl">{item.icon}</span>
                <h3 className="mt-4 text-lg font-light text-[#111111]">{item.title}</h3>
                <p className="mt-2 text-xs text-[#111111]/60">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== DESTINATIONS ===== */}
      <section id="destinations" className="bg-[#F8F5EF] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-light uppercase tracking-[0.3em] text-[#C9A96E]">
              Destinations
            </span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Where Love Meets Forever
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[#111111]/60">
              The right setting turns a proposal into an unforgettable memory.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {destinationCards.map((destination) => (
              <Link
                key={destination.label}
                href={destination.href}
                className="group overflow-hidden rounded-[32px] bg-white transition-all hover:-translate-y-1"
              >
                <div className="relative h-56 w-full md:h-72">
                  <SmartImage
                    src={destination.image}
                    alt={`${destination.label} proposal destination`}
                    fill
                    className="object-cover transition duration-700"
                    sizes="(min-width: 1024px) 30vw, 100vw"
                  />
                </div>
                <div className="p-5 md:p-8">
                  <span className="text-xs uppercase tracking-[0.3em] text-[#C9A96E]">{destination.label}</span>
                  <h3 className="mt-3 text-xl font-light text-[#111111] sm:text-2xl">
                    {destination.label} Proposal
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#111111]/60">{destination.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PROPOSAL COLLECTIONS ===== */}
      <section id="collections" className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-light uppercase tracking-[0.3em] text-[#C9A96E]">
              Collections
            </span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Gift Collections
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {collectionCards.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group relative overflow-hidden rounded-[32px] bg-[#111111]"
              >
                <div className="relative h-72 w-full">
                  <SmartImage
                    src={item.image}
                    alt={`${item.title} proposal gifts`}
                    fill
                    className="object-cover transition duration-700"
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-[#111111]/30 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8">
                  <h3 className="text-xl font-light text-white sm:text-2xl">{item.title}</h3>
                  <p className="mt-1 text-sm text-white/60">{item.description}</p>
                  <span className="mt-3 inline-block text-xs uppercase tracking-widest text-[#C9A96E] opacity-0 transition-opacity group-hover:opacity-100">
                    Explore →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== RELATED GUIDES ===== */}
      <section className="bg-[#F8F5EF] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-light uppercase tracking-[0.3em] text-[#C9A96E]">
              Explore More
            </span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Related Guides
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedGuides.map((guide) => (
              <Link
                key={guide.title}
                href={guide.href}
                className="group rounded-[32px] border border-[#111111]/10 bg-white p-6 transition-all hover:border-[#C9A96E]/50 hover:-translate-y-1 sm:p-8"
              >
                <h3 className="text-lg font-light text-[#111111] sm:text-xl">{guide.title}</h3>
                <p className="mt-2 text-sm text-[#111111]/60">{guide.description}</p>
                <span className="mt-3 inline-block text-xs uppercase tracking-widest text-[#C9A96E] opacity-0 transition-opacity group-hover:opacity-100">
                  Explore →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PEOPLE ALSO ASK (focused on practical/logistics questions) ===== */}
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-light uppercase tracking-[0.3em] text-[#C9A96E]">
              People Also Ask
            </span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Practical Questions About Proposal Gifts
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[#111111]/60">
              Quick answers to logistics, budget, and planning questions.
            </p>
          </div>
          <div className="space-y-4">
            {peopleAlsoAsk.map((item) => (
              <details
                key={item.question}
                className="group rounded-[32px] border border-[#111111]/10 bg-[#F8F5EF] transition-all open:border-[#C9A96E]/50"
              >
                <summary className="flex cursor-pointer items-center justify-between p-5 text-base font-light text-[#111111] sm:p-6 sm:text-lg">
                  {item.question}
                  <span className="ml-4 text-[#C9A96E] transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                  <p className="text-sm leading-relaxed text-[#111111]/60">{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ (focused on meaning/style/emotion - complementary to People Also Ask) ===== */}
      <section id="faq" className="bg-[#F8F5EF] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-light uppercase tracking-[0.3em] text-[#C9A96E]">
              FAQ
            </span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Frequently Asked Questions
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[#111111]/60">
              Deeper guidance on choosing the perfect proposal gift.
            </p>
          </div>
          <div className="space-y-4">
            {faqList.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-[32px] border border-[#111111]/10 bg-white transition-all open:border-[#C9A96E]/50"
              >
                <summary className="flex cursor-pointer items-center justify-between p-5 text-base font-light text-[#111111] sm:p-6 sm:text-lg">
                  {faq.question}
                  <span className="ml-4 text-[#C9A96E] transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                  <p className="text-sm leading-relaxed text-[#111111]/60">{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ===== DARK CTA ===== */}
      <section className="bg-[#111111] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl text-center">
          <span className="text-sm font-light uppercase tracking-[0.3em] text-[#C9A96E]">
            LoveVerse
          </span>
          <blockquote className="mt-8 text-2xl font-light leading-tight text-white sm:text-3xl lg:text-4xl">
            &ldquo;Luxury is not the price tag — it is the thought, the presentation, and the feeling that this moment was created just for you.&rdquo;
          </blockquote>
          <p className="mx-auto mt-6 max-w-7xl text-base leading-relaxed text-white/50">
            The most memorable proposals feel effortless because every detail was designed with care. When the gift, the setting, and the story are aligned, the moment becomes timeless.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/proposal-ideas"
              className="rounded-full border border-[#C9A96E] bg-[#C9A96E] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#111111] transition-all hover:bg-white hover:border-white"
            >
              Explore Proposal Ideas
            </Link>
            <Link
              href="/gifts/personalized-romantic-gifts"
              className="rounded-full border border-white/30 px-8 py-3 text-sm font-medium uppercase tracking-widest text-white transition-all hover:border-[#C9A96E] hover:text-[#C9A96E]"
            >
              Personalized Gifts
            </Link>
          </div>
        </div>
      </section>

      {/* ===== AUTHOR BOX (EEAT) ===== */}
      <section className="border-t border-[#111111]/10 bg-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
          <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-[#111111] text-lg font-light text-[#C9A96E]">
            LV
          </div>
          <div>
            <p className="text-sm font-medium text-[#111111]">LoveVerse Editorial Team</p>
            <p className="mt-1 text-sm leading-relaxed text-[#111111]/60">
              At LoveVerse, we curate the world's most romantic gift collections, destination guides, and proposal inspiration. Every recommendation is thoughtfully selected to help you create unforgettable moments for the people you love most.
            </p>
          </div>
        </div>
      </section>

      {/* ===== JSON-LD SCHEMA ===== */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graphSchema) }} />
    
      {/* ═══ GIFT FINDER ═══ */}
      <GiftFinderBanner heading="Still Planning?" description="Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect proposal gift based on your relationship stage, personality, and budget." />
    </main>
  );
}