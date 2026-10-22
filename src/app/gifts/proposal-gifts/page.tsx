
import GiftDecisionNotes from "@/components/gifts/GiftDecisionNotes";
import { SmartImage } from '@/components/ui/SmartImage'
import { Metadata } from 'next';
import Link from 'next/link';
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';

const pageUrl = 'https://www.myloveverse.com/gifts/proposal-gifts';
export const metadata: Metadata = {
  title: 'Best Proposal Gifts: 25 Romantic Ideas for 2026 | LoveVerse',
  description:
    'Discover the best proposal gifts for her and him, from personalized keepsakes and jewelry to watches, proposal boxes and unforgettable experiences. Find the perfect proposal gift for 2026.',
  keywords:
    'proposal gifts, best proposal gifts, proposal gift ideas, proposal gifts for her, proposal gifts for him, romantic proposal gifts, personalized proposal gifts, proposal box ideas, engagement gift ideas',
  openGraph: {
    title: 'Best Proposal Gifts: 25 Romantic Ideas for 2026 | LoveVerse',
    description:
      'Discover 25 thoughtful proposal gifts for her, him and couples, including personalized keepsakes, jewelry, watches, proposal boxes and experiences.',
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
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Proposal Gifts: 25 Romantic Ideas for 2026 | LoveVerse',
    description:
      'Discover thoughtful proposal gift ideas for her, him and couples.',
    images: ['https://www.myloveverse.com/images/proposal-gifts-cover.jpg'],
  },
  alternates: {
    canonical: pageUrl,
  },
};

/* ===== HOISTED DATA (outside component to avoid re-creation on every render) ===== */

const quickAnswers = [
  { question: 'Do I need a gift besides the ring?', answer: 'No. A proposal gift is optional; the ring and the question are enough. Add a keepsake, letter, or experience only if it suits your partner.' },
  { question: 'What works best?', answer: 'Personalized keepsakes, practical engraved gifts, and shared experiences work well because they connect the proposal to your story.' },
  { question: 'What is a typical budget?', answer: 'Editorial ranges run from under ₹5,000 or $50 for a simple keepsake to ₹1,00,000+ or $1,000+ for luxury travel and fine jewelry.' },
  { question: 'Personalized or experience gift?', answer: 'Choose a personalized gift for a tangible reminder; choose an experience when time together matters more than an object.' },
];

const proposalGifts = [
  ['Personalized Love Story Book', 'Sentimental partner', 'Turns your relationship into a keepsake they can revisit.', '₹2,000–₹8,000', 'Add your first message, favorite photos, and a final page for the proposal.'],
  ['Coordinates Necklace', 'Romantic partner', 'Keeps a meaningful place close every day.', '₹1,000–₹6,000', 'Engrave where you met, shared your first kiss, or will propose.'],
  ['Engraved Watch', 'Him or a watch lover', 'A useful keepsake that marks the exact moment.', '₹5,000–₹30,000', 'Use a short date or private message on the case back.'],
  ['Personalized Proposal Box', 'Ring presentation', 'Creates a thoughtful home for the ring and small mementos.', '₹1,500–₹10,000', 'Include a letter, printed photo, and one clue from your story.'],
  ['Relationship Memory Box', 'Sentimental partner', 'Collects the small objects that made your relationship.', '₹1,000–₹7,000', 'Add ticket stubs, notes, and a timeline of your favorite milestones.'],
  ['Custom Couple Portrait', 'Art-loving couple', 'Makes your shared story part of the home.', '₹2,000–₹12,000', 'Commission the artwork in the place where you plan to propose.'],
  ['Personalized Photo Book', 'Nostalgic partner', 'Pairs a visual story with the question itself.', '₹1,500–₹8,000', 'End with a blank page titled “Our next chapter.”'],
  ['Engraved Bracelet', 'Everyday jewelry wearer', 'A subtle reminder of your commitment.', '₹1,500–₹12,000', 'Choose an inside engraving that only the two of you understand.'],
  ['Custom Leather Journal', 'Writer or planner', 'Invites them to record the life you are beginning together.', '₹1,000–₹6,000', 'Fill the first pages with reasons you want to marry them.'],
  ['Personalized Star Map', 'Stargazer', 'Captures the sky above a meaningful night.', '₹1,500–₹7,000', 'Use the date and location of your first date or proposal.'],
  ['Handwritten Love Letter', 'Any partner', 'The most personal gift is often the least expensive.', 'Under ₹1,000', 'Write specific memories and read it before revealing the ring.'],
  ['Custom Relationship Map', 'Traveler or hometown romantic', 'Connects the places that shaped your relationship.', '₹2,000–₹10,000', 'Mark your first meeting, favorite trip, and proposal location.'],
  ['Personalized Fragrance', 'Style-conscious partner', 'Associates a new scent with the beginning of your engagement.', '₹3,000–₹15,000', 'Choose notes from a place or season that matters to you both.'],
  ['Proposal Scrapbook', 'DIY-loving partner', 'Combines memories, photographs, and your own voice.', '₹1,000–₹5,000', 'Leave the final spread open for a photo from the proposal.'],
  ['Custom Vow Book', 'Traditional romantic', 'Gives the proposal a lasting ritual beyond the ring.', '₹1,000–₹6,000', 'Write a short promise inside and save the rest for your ceremony.'],
  ['Personalized Jewelry', 'Classic romantic', 'Adds a meaningful symbol without competing with the ring.', '₹3,000–₹25,000', 'Choose an initial, birthstone, or discreet shared symbol.'],
  ['Surprise Weekend Getaway', 'Experience seeker', 'Creates time to celebrate immediately after the question.', '₹5,000–₹40,000', 'Leave the itinerary flexible so the proposal remains the focus.'],
  ['Private Dinner Experience', 'Food lover', 'Makes the proposal feel intimate and celebratory.', '₹3,000–₹20,000', 'Ask the venue to serve a favorite dish or dessert after the reveal.'],
  ['Couples Spa Experience', 'Relaxed couple', 'Offers a calm shared memory after an emotional moment.', '₹3,000–₹15,000', 'Book a private treatment or quiet follow-up meal.'],
  ['Romantic Destination Experience', 'Big-moment planner', 'Turns the proposal into a story you can retell together.', '₹20,000+', 'Choose the destination for your partner, not just its visual appeal.'],
  ['Custom Illustration', 'Creative partner', 'Transforms an inside joke or favorite scene into art.', '₹2,000–₹12,000', 'Hide a small “Will you marry me?” detail in the illustration.'],
  ['Heirloom Keepsake', 'Family-oriented partner', 'Adds continuity and meaning to the engagement.', '₹3,000–₹30,000', 'Explain its history and why you want them to carry it forward.'],
  ['Personalized Champagne Glasses', 'Celebrating couple', 'Makes the first toast as an engaged couple feel intentional.', '₹1,500–₹8,000', 'Pair them with a favorite bottle and a short note.'],
  ['Custom Gift Box', 'Layered reveal', 'Brings several small proposal gift ideas into one story.', '₹2,000–₹15,000', 'Build it around three memories rather than filling it with extras.'],
  ['Experience Gift Voucher', 'Practical couple', 'Lets you choose an activity together after the proposal.', '₹3,000–₹25,000', 'Pick a shared class, concert, stay, or adventure they already enjoy.'],
].map(([title, bestFor, why, price, tip], index) => ({
  id: `gift-${index + 1}`,
  title,
  bestFor,
  why,
  price,
  tip,
}));

const tocLinks = [
  { label: 'Quick Picks', href: '#quick-picks' },
  { label: '25 Best Gifts', href: '#best-proposal-gifts' },
  { label: 'Compare Gifts', href: '#compare' },
  { label: 'Editor\'s Choice', href: '#editors-choice' },
  { label: 'Luxury Gifts', href: '#luxury-proposal-gifts' },
  { label: 'Gifts for Her', href: '#for-her' },
  { label: 'Gifts for Him', href: '#for-him' },
  { label: 'Gifts for Couples', href: '#for-couples' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Pro Tips', href: '#pro-tips' },
  { label: 'FAQ', href: '#faq' },
];

const byBudget = [
  { range: 'India: Under ₹5,000', picks: 'Handwritten letter, journal, photo book, or small engraved keepsake' },
  { range: 'India: ₹5,000–₹25,000', picks: 'Coordinates necklace, love story book, proposal box, or shared dinner' },
  { range: 'India: ₹25,000–₹1,00,000', picks: 'Watch, custom jewelry, weekend getaway, or commissioned artwork' },
  { range: 'India: ₹1,00,000+', picks: 'Destination experience, premium jewelry, or bespoke travel' },
  { range: 'USA: Under $50', picks: 'Handwritten letter, journal, photo book, or small engraved keepsake' },
  { range: 'USA: $50–$250', picks: 'Coordinates necklace, love story book, proposal box, or shared dinner' },
  { range: 'USA: $250–$1,000', picks: 'Watch, custom jewelry, weekend getaway, or commissioned artwork' },
  { range: 'USA: $1,000+', picks: 'Destination experience, premium jewelry, or bespoke travel' },
];

const byGiftType = [
  { type: 'Personalized keepsake', bestFor: 'Sentimental partner', budget: '₹1,000–₹15,000' },
  { type: 'Jewelry', bestFor: 'Romantic or classic partner', budget: '₹3,000+' },
  { type: 'Watch', bestFor: 'Him or a practical partner', budget: '₹5,000+' },
  { type: 'Proposal box', bestFor: 'Ring plus keepsakes', budget: '₹1,500–₹10,000' },
  { type: 'Experience', bestFor: 'Couples who value time together', budget: '₹3,000+' },
  { type: 'Travel', bestFor: 'A big, destination proposal', budget: '₹20,000+' },
];

const byRecipient = [
  { recipient: 'Proposal Gifts for Her', topPick: 'Custom Coordinates Necklace', why: 'Wearable memory of your special place' },
  { recipient: 'Proposal Gifts for Girlfriend', topPick: 'Personalized Love Story Book', why: 'A narrative keepsake for the moment you ask' },
  { recipient: 'Proposal Gifts for Him', topPick: 'Engraved Watch', why: 'Functional keepsake with a private message' },
  { recipient: 'Proposal Gifts for Boyfriend', topPick: 'Custom Leather Journal', why: 'Personal, useful, and easy to pair with the ring' },
  { recipient: 'Proposal Gifts for Couples', topPick: 'Private Dinner Experience', why: 'Shared time to celebrate the question' },
];

const byProposalStyle = [
  { style: 'Romantic', topPick: 'Paris Proposal + Love Story Book', why: 'Classic romance meets personalized storytelling' },
  { style: 'Adventure', topPick: 'Mountain Trek + Surprise Ring', why: 'Thrill and commitment in one moment' },
  { style: 'Luxury', topPick: 'Private Destination + Premium Keepsake', why: 'A polished experience with a lasting reminder' },
  { style: 'Intimate', topPick: 'Candlelit Dinner + Custom Keepsake', why: 'Quiet, personal, deeply emotional' },
];

const byPersonality = [
  { personality: 'Sentimental', topPick: 'Memory Box + Love Letters', why: 'Tangible nostalgia they can revisit over time' },
  { personality: 'Minimalist', topPick: 'Handwritten Letter + Engraved Keepsake', why: 'Understated, personal, and distinct from the engagement ring' },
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
  { tip: 'Match the gift to their personality, not the occasion', detail: 'A sentimental partner treasures keepsakes; an adventurer craves experiences. Think about how they naturally prefer to receive affection — through words, keepsakes, shared experiences, or practical gestures.' },
  { tip: 'Plan the reveal as carefully as the gift', detail: 'Hidden photographers, surprise locations, and timed reveals turn a beautiful gift into an unforgettable memory.' },
  { tip: 'Pair a physical gift with an experience', detail: 'A small keepsake can anchor a shared dinner, trip, or walk without making the proposal feel overproduced.' },
  { tip: 'Write a letter, not just a card', detail: 'Handwritten words outlast any object. A sincere letter becomes the most cherished part of the proposal.' },
];

const commonMistakes = [
  { mistake: 'Overshadowing the ring', fix: 'Choose a complementary gift — a keepsake box or experience — rather than something that competes for attention.' },
  { mistake: 'Ignoring their style', fix: 'Pay attention to what they already wear, use, and admire. A luxury gift that misses their taste feels impersonal.' },
  { mistake: 'Skipping the rehearsal', fix: 'Practice the timing, the words, and the ring reveal. A smooth delivery makes the moment feel effortless.' },
  { mistake: 'Forgetting the practical details', fix: 'Check ring size, confirm reservations, charge the camera, and pack the ring securely. Details matter.' },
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
  { title: 'Luxury Romantic Gifts', href: '/gifts/luxury-romantic-gifts', description: 'Premium choices for a carefully planned proposal.' },
  { title: 'Proposal Stories', href: '/love-stories/proposal-stories', description: 'Real proposal stories that inspire.' },
  { title: 'Experience Gifts', href: '/gifts/experience-gifts-for-couples', description: 'Memories that last a lifetime.' },
];

const faqList = [
  { question: 'What is the best proposal gift?', answer: 'The best proposal gift reflects your partner\'s story and makes the moment feel personal. Custom jewelry, a memory box, or a tailored experience are great starting points.' },
  { question: 'Do I need a gift besides the ring?', answer: 'A gift is optional; when chosen thoughtfully, it can add another personal detail to the proposal. If you choose one, make it connected to your relationship.' },
  { question: 'What are the best proposal gifts for her?', answer: 'Popular proposal gifts for her include coordinates jewelry, love story books, engraved keepsakes, memory boxes, and shared experiences chosen around her personality.' },
  { question: 'What are the best proposal gifts for him?', answer: 'Proposal gifts for him can include an engraved watch, custom leather journal, adventure experience, personalized accessory, or a keepsake tied to an important memory.' },
  { question: 'How much should I spend on a proposal gift?', answer: 'There is no required budget. Typical editorial ranges are under ₹5,000 or $50, ₹5,000–₹25,000 or $50–$250, ₹25,000–₹1,00,000 or $250–$1,000, and ₹1,00,000+ or $1,000+. These are guides, not fixed prices.' },
  { question: 'What should I put in a proposal box?', answer: 'Include personal items like a love note, favorite photos, a meaningful keepsake, and the ring reveal. Keep the story clear and the presentation elegant.' },
  { question: 'Are personalized proposal gifts worth it?', answer: 'They can be, especially when the detail reflects a shared place, date, photograph, or private message. Choose personalization that feels natural to your relationship rather than adding it for its own sake.' },
  { question: 'Should the gift match the engagement ring?', answer: 'The proposal gift should complement the ring rather than compete with it. A personalized keepsake, proposal box, or experience works with any ring style.' },
  { question: 'When should I give the proposal gift?', answer: 'Give it before or immediately after asking, depending on the reveal. Keep the ring secure and let the gift support the proposal instead of distracting from the question.' },
  { question: 'What is a good proposal gift for someone who has everything?', answer: 'Choose an experience, handwritten letter, custom artwork, or keepsake built around a shared memory. Meaning and specificity make these gifts feel personal.' },
];

const sideNavItems = [
  { label: 'Quick Picks', href: '#quick-picks' },
  { label: '25 Best Gifts', href: '#best-proposal-gifts' },
  { label: 'Compare', href: '#compare' },
  { label: 'Editor\'s Choice', href: '#editors-choice' },
  { label: 'Pro Tips', href: '#pro-tips' },
  { label: 'Gifts for Couples', href: '#for-couples' },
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
      headline: 'Best Proposal Gifts: 25 Romantic Ideas for 2026',
      description: 'Discover the best proposal gifts for her and him, including personalized keepsakes, jewelry, watches, proposal boxes and memorable experiences.',
      image: 'https://www.myloveverse.com/images/proposal-gifts-cover.jpg',
      author: { '@type': 'Organization', name: 'LoveVerse Editorial Team' },
      publisher: {
        '@type': 'Organization',
        name: 'LoveVerse',
        logo: { '@type': 'ImageObject', url: 'https://www.myloveverse.com/logo.png' },
      },
      mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
      datePublished: '2026-06-06',
      dateModified: '2026-09-14',
      timeRequired: 'PT10M',
    },
    {
      '@type': 'ItemList',
      name: '25 Best Proposal Gifts for 2026',
      itemListElement: proposalGifts.map((gift, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: gift.title,
        url: `${pageUrl}#${gift.id}`,
      })),
    },
    {
      '@type': 'WebPage',
      name: 'Best Proposal Gifts: 25 Romantic Ideas for 2026',
      description: 'A practical guide to proposal gifts for her, him and couples, including personalized keepsakes, jewelry, proposal boxes and experiences.',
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
      mainEntity: faqList.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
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
        <div className="relative mx-auto max-w-6xl">
          <div className="mx-auto max-w-6xl text-center">
            <span className="inline-block text-sm font-light uppercase tracking-[0.4em] text-[#C9A96E]">
              LoveVerse
            </span>
            <h1 className="mt-6 text-4xl font-light leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
              Best Proposal Gifts for an{' '}
              <span className="font-serif italic text-[#C9A96E]">Unforgettable Proposal</span>
            </h1>
            <h2 className="mt-4 text-2xl font-light text-white/80 sm:text-3xl lg:text-4xl">
              25 Romantic Proposal Gift Ideas for Her, Him &amp; Couples
            </h2>
            <p className="mx-auto mt-6 max-w-6xl text-base leading-relaxed text-white/70 sm:text-lg">
              Discover thoughtful proposal gift ideas for her, him and couples — from personalized keepsakes and jewelry to watches, proposal boxes and unforgettable experiences.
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
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs uppercase tracking-wider text-[#6B6B6B]">
          <span className="text-[#C9A96E] font-medium">Updated September 2026</span>
          <span className="hidden sm:inline text-[#C9A96E]/30">|</span>
          <span>Reviewed by LoveVerse Editorial Team</span>
          <span className="hidden sm:inline text-[#C9A96E]/30">|</span>
          <span>10 min read</span>
          <span className="hidden sm:inline text-[#C9A96E]/30">|</span>
          <span>Editorial guide to proposal gifting</span>
        </div>
      </section>

      {/* ===== TABLE OF CONTENTS ===== */}
      <section className="bg-white px-4 pb-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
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
        <div className="mx-auto max-w-6xl">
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

      {/* ===== 25 BEST PROPOSAL GIFTS ===== */}
      <section id="best-proposal-gifts" className="bg-[#F8F5EF] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-light uppercase tracking-[0.3em] text-[#C9A96E]">The Complete List</span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">25 Best Proposal Gifts for 2026</h2>
            <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-[#111111]/70">
              The best proposal gifts are personal rather than expensive. Popular choices include <Link href="/gifts/personalized-romantic-gifts" className="text-[#111111] underline decoration-[#C9A96E] underline-offset-4">personalized jewelry and keepsakes</Link>, love story books, engraved watches, memory boxes, handwritten letters, and <Link href="/gifts/experience-gifts-for-couples" className="text-[#111111] underline decoration-[#C9A96E] underline-offset-4">shared experiences</Link>. Choose something that reflects your relationship and complements the engagement ring rather than competing with it.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {proposalGifts.map((gift, index) => (
              <article id={gift.id} key={gift.id} className="scroll-mt-8 rounded-[24px] border border-[#111111]/10 bg-white p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#C9A96E]">{String(index + 1).padStart(2, '0')}</span>
                  <span className="text-right text-xs text-[#111111]/50">{gift.price}</span>
                </div>
                <h3 className="mt-3 text-xl font-light text-[#111111]">{gift.title}</h3>
                <dl className="mt-4 space-y-2 text-sm leading-relaxed">
                  <div><dt className="inline font-medium text-[#111111]">Best for: </dt><dd className="inline text-[#111111]/60">{gift.bestFor}</dd></div>
                  <div><dt className="inline font-medium text-[#111111]">Why it works for a proposal: </dt><dd className="inline text-[#111111]/60">{gift.why}</dd></div>
                  <div><dt className="inline font-medium text-[#111111]">Personalization idea: </dt><dd className="inline text-[#111111]/60">{gift.tip}</dd></div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HIGH-VALUE PROPOSAL GIFT INTENTS ===== */}
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-light uppercase tracking-[0.3em] text-[#C9A96E]">Choose With Intention</span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">Proposal Gift Ideas by Intent</h2>
            <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-[#111111]/70">
              A proposal gift should support the question, not create pressure. Use these short guides to choose between a unique keepsake, a budget-friendly gesture, a personalized gift, or a shared experience.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <article id="unique-proposal-gifts" className="scroll-mt-8 rounded-[24px] border border-[#111111]/10 bg-[#F8F5EF] p-6 sm:p-8">
              <h3 className="text-2xl font-light text-[#111111]">Unique Proposal Gifts</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/65">
                For a gift that feels unlike a standard present, consider a relationship map, custom illustration, proposal scrapbook, or a star map tied to a meaningful date. The most distinctive proposal gifts are specific to your shared history, such as a recreated first-date menu or a keepsake that references an inside joke.
              </p>
            </article>
            <article id="affordable-proposal-gifts" className="scroll-mt-8 rounded-[24px] border border-[#111111]/10 bg-[#F8F5EF] p-6 sm:p-8">
              <h3 className="text-2xl font-light text-[#111111]">Affordable Proposal Gifts</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/65">
                Budget proposal gifts can be deeply personal: write a detailed letter, assemble a small photo book, or engrave a modest keychain or journal. Under ₹5,000 or $50, prioritize your words and one meaningful detail instead of adding filler. The ring does not need an expensive companion.
              </p>
            </article>
            <article id="proposal-gifts-that-arent-jewelry" className="scroll-mt-8 rounded-[24px] border border-[#111111]/10 bg-[#F8F5EF] p-6 sm:p-8">
              <h3 className="text-2xl font-light text-[#111111]">Proposal Gifts That Aren&apos;t Jewelry</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/65">
                Choose a love story book, handwritten letter, memory box, engraved watch, custom artwork, journal, dinner, or weekend experience when another ring or necklace would feel unnecessary. These options leave room for the engagement ring to remain the visual focus.
              </p>
            </article>
            <article id="personalized-proposal-gifts" className="scroll-mt-8 rounded-[24px] border border-[#111111]/10 bg-[#F8F5EF] p-6 sm:p-8">
              <h3 className="text-2xl font-light text-[#111111]">Personalized Proposal Gifts</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/65">
                A personalized proposal gift changes an item for this relationship: add coordinates, initials, dates, photographs, or a private message. That is different from a general romantic gift, which may be lovely but interchangeable, and from an engagement gift, which is usually given after the couple is engaged. Explore more <Link href="/gifts/personalized-romantic-gifts" className="underline decoration-[#C9A96E] underline-offset-4">personalized romantic gifts</Link> when you want a broader custom-gifting guide.
              </p>
            </article>
            <article id="what-gift-when-proposing" className="scroll-mt-8 rounded-[24px] border border-[#111111]/10 bg-[#F8F5EF] p-6 sm:p-8 md:col-span-2">
              <h3 className="text-2xl font-light text-[#111111]">What Gift Should You Give When Proposing?</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/65">
                Start with your partner&apos;s habits and the setting. Give a handwritten letter or small keepsake for an intimate proposal, a proposal box when you want a layered ring reveal, or a dinner, trip, or class when shared time matters most. A gift to give when proposing is optional; choose one only when it makes the moment more recognizably yours. For the difference between the moment and the celebration afterward, see the short guide below.
              </p>
            </article>
          </div>
          <div className="mt-8 border-t border-[#111111]/10 pt-8">
            <h3 className="text-2xl font-light text-[#111111]">Proposal Gifts vs. Engagement Gifts</h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#111111]/65">
              A proposal gift is given around the moment you ask the question and should support the reveal. An engagement gift is given after the couple is engaged, often to mark the new chapter with a larger celebration. For post-proposal inspiration, browse our <Link href="/gifts/experience-gifts-for-couples" className="underline decoration-[#C9A96E] underline-offset-4">experience gifts for couples</Link> guide.
            </p>
          </div>
        </div>
      </section>

      {/* ===== COMPARISON TABLES ===== */}
      <section id="compare" className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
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

          {/* By Gift Type */}
          <div className="mb-12">
            <h3 className="mb-6 text-2xl font-light text-[#111111]">Compare Proposal Gifts by Type</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#C9A96E]/30">
                    <th className="pb-4 pr-4 font-medium uppercase tracking-wider text-[#C9A96E]">Gift type</th>
                    <th className="pb-4 pr-4 font-medium uppercase tracking-wider text-[#C9A96E]">Best for</th>
                    <th className="pb-4 pr-4 font-medium uppercase tracking-wider text-[#C9A96E]">Typical budget</th>
                  </tr>
                </thead>
                <tbody>
                  {byGiftType.map((row) => (
                    <tr key={row.type} className="border-b border-[#111111]/10">
                      <td className="py-4 pr-4 font-light text-[#111111]">{row.type}</td>
                      <td className="py-4 pr-4 text-[#111111]/70">{row.bestFor}</td>
                      <td className="py-4 pr-4 text-[#111111]/70">{row.budget}</td>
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
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-light uppercase tracking-[0.3em] text-[#C9A96E]">
              Editor&apos;s Choice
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
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-light uppercase tracking-[0.3em] text-[#C9A96E]">
              Luxury Collection
            </span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Luxury Proposal Gifts
            </h2>
            <p className="mx-auto mt-4 max-w-6xl text-base leading-relaxed text-[#111111]/60">
              For those who want the proposal to feel especially considered, luxury proposal gifts can turn a memorable moment into an heirloom. These are carefully planned experiences, bespoke keepsakes, and gestures designed to reflect the depth of your commitment. From private yacht proposals in the Maldives to custom-designed jewelry that tells your story, luxury proposal gifts are defined by intention, craftsmanship, and attention to detail.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-[32px] border border-[#111111]/10 bg-[#F8F5EF] p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">Experience</span>
              <h3 className="mt-3 text-xl font-light text-[#111111] sm:text-2xl">Private Destination Proposals</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                A luxury option is a destination experience designed around your love story. Imagine a helicopter ride over the Grand Canyon with the ring waiting at the landing point, or a private dinner on a Santorini cliffside as the sun sets over the caldera. These proposals combine travel, surprise, and intimacy in one planned experience. Pair the destination with a personalized keepsake — engraved coordinates jewelry, a custom love story book, or a proposal box that reveals the ring at the right moment. Paris, the Maldives, and Udaipur each offer a different atmosphere for a premium proposal.
              </p>
            </div>
            <div className="rounded-[32px] border border-[#111111]/10 bg-[#F8F5EF] p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">Craftsmanship</span>
              <h3 className="mt-3 text-xl font-light text-[#111111] sm:text-2xl">Bespoke Jewelry & Keepsakes</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                Luxury proposal gifts often center on pieces that can be treasured over many anniversaries. Custom engagement rings, engraved watches with your proposal date, and personalized necklaces featuring the coordinates of where you first met are premium proposal keepsakes. Consider craftsmanship such as hand-engraved details, premium materials, and presentation that suits the recipient. A leather or velvet proposal box accompanied by a handwritten letter can make the reveal feel especially polished. Proposal box ideas for luxury proposals include hidden compartments and custom illustrations that evoke a shared memory.
              </p>
            </div>
            <div className="rounded-[32px] border border-[#111111]/10 bg-[#F8F5EF] p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">Presentation</span>
              <h3 className="mt-3 text-xl font-light text-[#111111] sm:text-2xl">The Art of the Reveal</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                In luxury proposals, presentation is part of the experience. A photographer, a string quartet, or a custom-built proposal set may suit someone who enjoys a produced moment, while a quiet dinner may be more appropriate for someone private. Luxury proposal gifts can be unveiled through a treasure hunt, a memory timeline, or a destination surprise that builds anticipation. For engagement gift ideas with a premium feel, pair a luxury watch with a handwritten letter or present custom artwork alongside the ring.
              </p>
            </div>
            <div className="rounded-[32px] border border-[#111111]/10 bg-[#F8F5EF] p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">Heirlooms</span>
              <h3 className="mt-3 text-xl font-light text-[#111111] sm:text-2xl">Gifts That Become Legacy</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                A premium proposal keepsake can be designed to become part of your shared history. Consider a vintage-inspired piece, a custom love story book printed on archival paper, or a framed map of the proposal destination signed by both of you. Personalized proposal gifts in the luxury tier may include monogrammed leather journals, engraved compasses, or a fragrance selected around the proposal location. Choose an object whose meaning can grow with your anniversaries rather than one selected only for its price.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PROPOSAL GIFTS FOR HER (SEO ~400 words) ===== */}
      <section id="for-her" className="bg-[#F8F5EF] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-light uppercase tracking-[0.3em] text-[#C9A96E]">
              For Her
            </span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Proposal Gifts For Her
            </h2>
            <p className="mx-auto mt-4 max-w-6xl text-base leading-relaxed text-[#111111]/60">
              Finding proposal gifts for her means choosing something that reflects her personality, your relationship, and the significance of the moment. Whether she is romantic, adventurous, or minimalist, a thoughtful gift should feel recognizable as hers. From timeless jewelry to bespoke keepsakes, these proposal gift ideas for women complement the ring and create a layered experience.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-[32px] border border-[#111111]/10 bg-white p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">Jewelry</span>
              <h3 className="mt-3 text-xl font-light text-[#111111]">Custom Coordinates Necklace</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                A delicate necklace engraved with the coordinates of where you first met, your first kiss, or the proposal location itself. It turns a specific place into a wearable memory without asking the necklace to compete with the engagement ring. Available in gold, rose gold, or sterling silver, it can become a daily reminder of the occasion.
              </p>
            </div>
            <div className="rounded-[32px] border border-[#111111]/10 bg-white p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">Keepsake</span>
              <h3 className="mt-3 text-xl font-light text-[#111111]">Custom Love Story Book</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                A beautifully bound book that chronicles your relationship from the day you met to the moment you proposed. Each page can feature personalized text, photographs, and milestones unique to your story. Proposal gifts for girlfriend that tell a narrative make the proposal feel specific to the relationship. Pair it with a separate, secure ring reveal if the format allows.
              </p>
            </div>
            <div className="rounded-[32px] border border-[#111111]/10 bg-white p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">Experience</span>
              <h3 className="mt-3 text-xl font-light text-[#111111]">Private Spa & Candlelit Dinner</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                For the woman who values quality time, a spa day followed by a private dinner creates a calm way to celebrate. Proposal gifts for her can focus on shared experiences rather than objects when that better matches her preferences. Add a handwritten letter or small keepsake box for a layered reveal.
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
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-light uppercase tracking-[0.3em] text-[#C9A96E]">
              For Him
            </span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Proposal Gifts For Him
            </h2>
            <p className="mx-auto mt-4 max-w-6xl text-base leading-relaxed text-[#111111]/60">
              Proposal gifts for him should feel personal, useful, and reflective of his character. Whether he is an adventurer, a connoisseur, or a sentimentalist, a considered gift can make the proposal feel authentic to your relationship without relying on a standard format.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-[32px] border border-[#111111]/10 bg-[#F8F5EF] p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">Timepiece</span>
              <h3 className="mt-3 text-xl font-light text-[#111111]">Engraved Luxury Watch</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                A premium watch engraved with your proposal date or a meaningful message is a practical proposal gift for him. Choose a classic design that suits his style — minimalist, diver, or dress — and add a personal engraving on the case back. Pair it with a leather watch box for a polished presentation.
              </p>
            </div>
            <div className="rounded-[32px] border border-[#111111]/10 bg-[#F8F5EF] p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">Adventure</span>
              <h3 className="mt-3 text-xl font-light text-[#111111]">Surprise Weekend Escape</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                For the man who loves adventure and spontaneity, a surprise weekend proposal trip can make the setting part of the story. Whether it is a mountain cabin, a coastal resort, or a vibrant city, choose a plan that fits his comfort with surprises. Proposal gifts for boyfriend should feel exciting and personal; add a custom map or journal documenting your journey together.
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

      {/* ===== PROPOSAL GIFTS FOR COUPLES ===== */}
      <section id="for-couples" className="bg-[#F8F5EF] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-light uppercase tracking-[0.3em] text-[#C9A96E]">For Couples</span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">Proposal Gifts for Couples</h2>
            <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-[#111111]/60">
              Shared experiences make thoughtful proposal gifts for couples who value time together. Consider a private dinner, weekend getaway, couples spa, custom couple artwork, or a destination experience that gives you both a story to keep revisiting.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {['Private dinner', 'Weekend getaway', 'Couples spa', 'Custom couple artwork', 'Destination experience'].map((gift) => (
              <div key={gift} className="rounded-[24px] border border-[#111111]/10 bg-white p-5 text-center">
                <h3 className="text-lg font-light text-[#111111]">{gift}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#111111]/60">A shared memory designed around your relationship.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PRO TIPS + COMMON MISTAKES (original editorial content - replaces story section) ===== */}
      <section id="pro-tips" className="bg-[#F8F5EF] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-light uppercase tracking-[0.3em] text-[#C9A96E]">
              LoveVerse Editorial Team
            </span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Proposal Gift Tips & Common Mistakes
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[#111111]/60">
              Original editorial advice from the LoveVerse Editorial Team.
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
        <div className="mx-auto max-w-6xl">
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
        <div className="mx-auto max-w-6xl">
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
        <div className="mx-auto max-w-6xl">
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
        <div className="mx-auto max-w-6xl">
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

      {/* ===== FAQ ===== */}
      <section id="faq" className="bg-[#F8F5EF] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-light uppercase tracking-[0.3em] text-[#C9A96E]">
              FAQ
            </span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Frequently Asked Questions About Proposal Gifts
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
        <div className="mx-auto max-w-6xl text-center">
          <span className="text-sm font-light uppercase tracking-[0.3em] text-[#C9A96E]">
            LoveVerse
          </span>
          <blockquote className="mt-8 text-2xl font-light leading-tight text-white sm:text-3xl lg:text-4xl">
            &ldquo;Luxury is not the price tag — it is the thought, the presentation, and the feeling that this moment was created just for you.&rdquo;
          </blockquote>
          <p className="mx-auto mt-6 max-w-6xl text-base leading-relaxed text-white/50">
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
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
          <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-[#111111] text-lg font-light text-[#C9A96E]">
            LV
          </div>
          <div>
            <p className="text-sm font-medium text-[#111111]">LoveVerse Editorial Team</p>
            <p className="mt-1 text-sm leading-relaxed text-[#111111]/60">
              At LoveVerse, we curate the world&apos;s most romantic gift collections, destination guides, and proposal inspiration. Every recommendation is thoughtfully selected to help you create unforgettable moments for the people you love most.
            </p>
          </div>
        </div>
      </section>

      {/* ===== JSON-LD SCHEMA ===== */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graphSchema) }} />
    
      {/* ═══ GIFT FINDER ═══ */}
      <GiftFinderBanner heading="Still Planning?" description="Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect proposal gift based on your relationship stage, personality, and budget." />
    <GiftDecisionNotes category="proposal-gifts" /></main>
  );
}