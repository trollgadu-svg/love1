
import GiftDecisionNotes from "@/components/gifts/GiftDecisionNotes";
import { Metadata } from 'next';
import Script from 'next/script';
import Link from 'next/link';
import { SmartImage } from '@/components/ui/SmartImage';
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';

export const metadata: Metadata = {
  title: 'Best Luxury Romantic Gifts for Couples: 15 Premium Ideas (2026)',
  description:
    'Discover 15 luxury romantic gifts for couples in India and the USA, from fine jewelry and watches to personalized keepsakes, private dining, spa retreats and romantic getaways.',
  alternates: {
    canonical: 'https://www.myloveverse.com/gifts/luxury-romantic-gifts',
  },
  openGraph: {
    title: 'Best Luxury Romantic Gifts for Couples: 15 Premium Ideas (2026)',
    description:
      '15 carefully selected luxury romantic gifts with India and USA price ranges, best-for recommendations and practical buying advice.',
    url: 'https://www.myloveverse.com/gifts/luxury-romantic-gifts',
    type: 'website',
    siteName: 'LoveVerse',
    images: [
      {
        url: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804688/resized_ender-vatan-vzu-CXpBUTA-unsplash_svuimy.webp',
        width: 1200,
        height: 630,
        alt: 'Best Luxury Romantic Gifts for Couples: 15 Premium Ideas (2026)',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Luxury Romantic Gifts for Couples: 15 Premium Ideas (2026)',
    description:
      '15 carefully selected luxury romantic gifts with India and USA price ranges, best-for recommendations and practical buying advice.',
    images: [
      'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804688/resized_ender-vatan-vzu-CXpBUTA-unsplash_svuimy.webp',
    ],
  },
};

const gifts = [
  { number: '01', name: 'Personalized Fine Jewelry', type: 'PERSONALIZED', bestFor: 'Anniversary, proposal, milestone birthdays', india: '₹25,000–₹1.5L+', usa: '$300–$2,000+', why: 'Fine jewelry combines craftsmanship with a personal detail such as initials, a date, birthstone or a meaningful engraving.', personalization: 'Initials / date / birthstone / custom design', occasion: 'Anniversary, proposal, milestone birthdays', watchOut: 'Confirm metal preference and ring size before ordering.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781809340/resized_mel-poole-LUPXhXj2ip0-unsplash_pvgq0n.webp' },
  { number: '02', name: 'Luxury Watch', type: 'PHYSICAL', bestFor: 'Partner who wears watches, milestone birthdays, anniversaries', india: '₹50,000–₹3L+', usa: '$500–$4,000+', why: 'A well-chosen watch combines everyday usefulness with craftsmanship and long-term sentimental value.', personalization: 'Engraving where available', occasion: 'Milestone birthdays, anniversaries', watchOut: 'Choose based on wrist size and lifestyle, not simply brand prestige.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804688/resized_ender-vatan-vzu-CXpBUTA-unsplash_svuimy.webp' },
  { number: '03', name: 'Private Couple Getaway', type: 'EXPERIENCE', bestFor: 'Anniversary, milestone celebration, proposal', india: '₹75,000–₹3L+', usa: '$1,000–$4,000+', why: 'The gift becomes a shared memory rather than another object. A private scenic reset, boutique hotel, private villa or curated city escape can create a complete romantic story.', personalization: 'Destination, private moment, itinerary and welcome note', occasion: 'Anniversary, proposal, milestone', watchOut: 'Check dates, cancellation terms and travel logistics before promising the surprise.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1783579943/resized_fabien-maurin-x-S6ZlJ6dP0-unsplash_jr0mqg.webp' },
  { number: '04', name: 'Luxury Resort Stay', type: 'EXPERIENCE', bestFor: 'Couples who prefer relaxation', india: '₹30,000–₹1.5L+', usa: '$400–$2,500+', why: 'A premium stay creates time together without requiring a complicated itinerary. Palace hotels, beach resorts and mountain retreats are strongest when they feel calm and beautifully designed.', personalization: 'Room styling, local experience, breakfast pairing', occasion: 'Just because, anniversary, celebration', watchOut: 'Compare inclusions instead of judging the hotel only by room price.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804687/resized_gabrielle-henderson-pL1qsBqCatk-unsplash_dras0t.webp' },
  { number: '05', name: 'Private Chef Dinner', type: 'EXPERIENCE', bestFor: 'Anniversary, birthday, proposal, Valentine’s Day', india: '₹15,000–₹1L+', usa: '$250–$1,500+', why: 'A private meal creates intimacy and feels more memorable than a standard restaurant reservation. The meal becomes a setting for conversation, attention and a thoughtful surprise.', personalization: 'Favorite dishes, wine pairing, menu inspired by your first date', occasion: 'Anniversary, birthday, proposal, Valentine’s Day', watchOut: 'Confirm dietary requirements and venue logistics.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781811265/resized_darren-lawrence-EpeNGhitrlc-unsplash_wbdnn7.webp' },
  { number: '06', name: 'Couples Spa Experience', type: 'EXPERIENCE', bestFor: 'Relaxation, anniversary, just because', india: '₹15,000–₹1L+', usa: '$200–$1,500+', why: 'It gives couples uninterrupted time together and can be easier to personalize than a physical gift. An afternoon of treatments, gentle wellness and time away can feel quietly luxurious.', personalization: 'Treatment timing, room setup, follow-up wellness plan', occasion: 'Just because, anniversary, recovery or celebration', watchOut: 'Check whether treatments are genuinely designed for couples.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781809340/resized_mel-poole-LUPXhXj2ip0-unsplash_pvgq0n.webp' },
  { number: '07', name: 'Bespoke Fragrance', type: 'PERSONALIZED', bestFor: 'Someone who loves perfume, fashion or personal style', india: '₹10,000–₹75,000+', usa: '$150–$1,000+', why: 'Fragrance is intimate and personal without requiring jewelry sizing. A scent with a story creates a lasting connection and turns daily rituals into a memory.', personalization: 'Custom scent consultation / engraving / presentation', occasion: 'Birthday, just because, milestone', watchOut: 'Fragrance is highly subjective, so know their existing preferences.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781808875/resized_michael-blake-WPMAaIbnhQU-unsplash_tgww5l.webp' },
  { number: '08', name: 'Designer Handbag or Luxury Leather Piece', type: 'PHYSICAL', bestFor: 'Fashion-conscious partner', india: '₹50,000–₹3L+', usa: '$700–$4,000+', why: 'A well-chosen designer piece can become part of someone’s everyday style. Luxury leather also carries usefulness and premium presence every day.', personalization: 'Color, initials, styling note, leather finish', occasion: 'Birthday, anniversary, just because', watchOut: 'Choose according to wardrobe and preferred silhouettes rather than a logo or brand alone.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781811260/resized_the-now-time-vFO8pErjlh8-unsplash_jckbao.webp' },
  { number: '09', name: 'Custom Love Story Book', type: 'PERSONALIZED', bestFor: 'Sentimental partners and anniversaries', india: '₹3,000–₹30,000+', usa: '$50–$400+', why: 'It turns your relationship history into a physical keepsake. A carefully chosen book can capture the ordinary warmth of a relationship in a way objects rarely do.', personalization: 'First meeting, favorite memories, photographs, letters and milestones', occasion: 'Anniversary, birthday, celebration', watchOut: 'Quality of printing and paper matters more than adding dozens of pages.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781808875/resized_eli-pluma-Q87yXLaChXo-unsplash_zyccab.webp' },
  { number: '10', name: 'Custom Couple Portrait / Fine-Art Artwork', type: 'PERSONALIZED', bestFor: 'Couples who love home decor and meaningful keepsakes', india: '₹5,000–₹75,000+', usa: '$75–$1,000+', why: 'A high-quality portrait can turn a shared memory into something displayed for years. It becomes a conversation piece and a continuing symbol of the relationship.', personalization: 'Wedding day, first trip, proposal location, favorite photograph', occasion: 'Anniversary, wedding, just because', watchOut: 'Choose an artist or style that matches their home and visual taste.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804687/resized_gabrielle-henderson-pL1qsBqCatk-unsplash_dras0t.webp' },
  { number: '11', name: 'Luxury Dining Experience', type: 'EXPERIENCE', bestFor: 'Food lovers', india: '₹10,000–₹75,000+', usa: '$200–$1,000+', why: 'A memorable tasting menu or destination dining experience creates a shared event. It is less about showing off and more about placing attention on a meal together.', personalization: 'Favorite cuisine, chef’s table, private room or tasting menu', occasion: 'Birthday, Valentine’s Day, anniversary', watchOut: 'Reservations and dietary requirements should be checked early.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781811265/resized_darren-lawrence-EpeNGhitrlc-unsplash_wbdnn7.webp' },
  { number: '12', name: 'Luxury Romantic Cruise', type: 'EXPERIENCE', bestFor: 'Travel-loving couples who want a complete romantic itinerary', india: '₹80,000–₹4L+', usa: '$1,200–$7,000+', why: 'A cruise creates a sequence of views, meals, time together and carefully paced downtime. For many couples, it feels easier to plan and more clearly romantic than a generic travel list.', personalization: 'Cabin type, route, dinner styling, welcome surprise', occasion: 'Anniversary, milestone, honeymoon, special getaway', watchOut: 'Prices vary by cabin, season, route and included experiences, so compare the full itinerary instead of headline price alone.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1782310091/rayyu-maldives-xPsFXsbXJRg-unsplash_w0mffo.jpg' },
  { number: '13', name: 'Personalized Heirloom Keepsake', type: 'PERSONALIZED', bestFor: 'Long-term relationships and major milestones', india: '₹5,000–₹50,000+', usa: '$75–$700+', why: 'The emotional value grows with the relationship. An engraved jewelry box, custom leather piece or time capsule can turn an object into a narrative of your life together.', personalization: 'Names, date, place, quote, memory', occasion: 'Anniversary, wedding, long-term milestone', watchOut: 'Avoid generic personalization that only adds names and dates without meaning.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781811265/resized_darren-lawrence-EpeNGhitrlc-unsplash_wbdnn7.webp' },
  { number: '14', name: 'Luxury Wellness Retreat', type: 'EXPERIENCE', bestFor: 'Couples who value health, relaxation and slow travel', india: '₹30,000–₹2L+', usa: '$500–$3,000+', why: 'A wellness resort, spa weekend or quiet nature retreat creates intimacy through pace. It is useful for couples who want a slower, more mindful sort of luxury.', personalization: 'Retreat style, spa program, room preferences', occasion: 'Just because, anniversary, stress relief', watchOut: 'Make sure the retreat style matches the recipient’s comfort level, wellness goals and pace.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781809765/resized_dino-reichmuth-A5rCN8626Ck-unsplash_i5lw8i.webp' },
  { number: '15', name: 'Bespoke Gift for Someone Who Has Everything', type: 'HYBRID', bestFor: 'Hard-to-shop-for partner', india: '₹25,000–₹3L+', usa: '$300–$4,000+', why: 'When someone already owns most things, personalization, access and experience become more valuable than another generic luxury product. A highly specific memory, route, dinner or artwork can feel deeply considered.', personalization: 'Their true interest, a specific memory, a favorite place or a personal ritual', occasion: 'Birthday, celebration, milestone, hard-to-shop-for', watchOut: 'Make the experience specific, not vague. Specificity is what makes the gift feel personal.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781808875/resized_michael-blake-WPMAaIbnhQU-unsplash_tgww5l.webp' },
];

const quickAnswer = [
  { label: 'Best Overall', gift: 'Personalized Fine Jewelry', icon: '✦' },
  { label: 'Best Experience', gift: 'Private Couple Getaway', icon: '✈' },
  { label: 'Best for Anniversary', gift: 'Personalized Fine Jewelry', icon: '✎' },
  { label: 'Best Value', gift: 'Bespoke Fragrance', icon: '✧' },
  { label: 'Best Personalized', gift: 'Custom Love Story Book', icon: '♥' },
  { label: 'Best for Someone Who Has Everything', gift: 'Bespoke Experience', icon: '✺' },
];

const budgetIndia = [
  'Under ₹25K: Bespoke fragrance, love story book, custom artwork, premium dining',
  '₹25K–₹50K: Personalized jewelry, premium experience, luxury keepsake',
  '₹50K–₹1L: Luxury watch, designer accessory, resort stay, private dining',
  '₹1L–₹2.5L: Fine jewelry, premium resort, luxury cruise',
  '₹2.5L+: High-end jewelry, private villa, international luxury escape',
];

const budgetUSA = [
  'Under $250: Bespoke fragrance, love story book, custom artwork, premium dining',
  '$250–$500: Personalized jewelry, premium experience, luxury keepsake',
  '$500–$1,000: Luxury watch, designer accessory, resort stay, private dining',
  '$1,000–$2,500: Fine jewelry, premium resort, luxury cruise',
  '$2,500+: High-end jewelry, private villa, international luxury escape',
];

const recipientCards = [
  { title: 'Wife / Girlfriend / Partner', items: ['Personalized fine jewelry', 'Bespoke fragrance', 'Luxury getaway', 'Designer accessory'] },
  { title: 'Husband / Boyfriend / Partner', items: ['Luxury watch', 'Premium leather', 'Private dining', 'Travel experience'] },
  { title: 'Couples', items: ['Resort stay', 'Spa retreat', 'Private dining', 'Couple getaway'] },
  { title: 'Someone Who Has Everything', items: ['Bespoke experience', 'Custom artwork', 'Private travel', 'Personalized heirloom'] },
];

const occasionCards = [
  { title: 'Anniversary', items: ['Personalized jewelry', 'Couple getaway'] },
  { title: 'Proposal', items: ['Engagement ring', 'Private experience'] },
  { title: 'Birthday', items: ['Luxury watch', 'Bespoke fragrance', 'Personalized gift'] },
  { title: 'Valentine’s Day', items: ['Fine jewelry', 'Private dining', 'Experience'] },
  { title: 'Wedding / Engagement', items: ['Heirloom gift', 'Luxury experience'] },
  { title: 'Just Because', items: ['Spa retreat', 'Private dining', 'Personalized keepsake'] },
];

const faqs = [
  { question: 'What is the best luxury romantic gift for couples?', answer: 'The strongest option depends on the relationship and the occasion. A personal fine jewelry piece, a private experience, or a premium resort stay works well when it reflects shared taste, budget and personal meaning. For couples, luxury is less about price and more about the memory the gift creates.' },
  { question: 'What is the best luxury gift for a wife or partner?', answer: 'A personalized fine jewelry piece is usually the most meaningful because it combines craftsmanship, symbolism and daily visibility. Fragrance, a luxury leather piece, a custom portrait or a private experience can also work if the choice reflects her daily life and taste.' },
  { question: 'What is the best luxury gift for a husband or partner?', answer: 'A luxury watch is a classic choice because it can be useful, elegant and connected to milestones. A premium leather product, an experience such as a private dinner, or a travel experience may also feel better for a partner whose lifestyle is practical or active.' },
  { question: 'What luxury gift can I buy under ₹50,000?', answer: 'A meaningful gift under ₹50,000 can be a bespoke fragrance, a custom love story book, a premium keepsake or a personalized artwork. In India, this range also works well for thoughtful gifts with strong personalization and quality presentation, especially when delivery or customization time is considered.' },
  { question: 'What luxury gift can I buy under $500?', answer: 'The best under-$500 gifts are usually highly personal rather than purely expensive: a premium fragrance, a custom keepsake, a luxury book, a quality dining experience or a thoughtful custom artwork. In the USA, the most useful purchases are often smaller but more connected to the person’s taste.' },
  { question: 'What is a good luxury anniversary gift?', answer: 'The best luxury anniversary gift captures the story of the relationship. Personalized fine jewelry, a private getaway, a custom love story book, a luxury dinner or a meaningful piece of art all work when they carry a personal detail and a shared memory.' },
  { question: 'What should I give someone who has everything?', answer: 'Choose something highly specific to their interests, a private experience, or a custom keepsake tied to a relationship memory. Gifts for people who already own everything are often strongest when they create access, meaning or a conversation rather than adding one more object.' },
  { question: 'Is an experience better than a physical luxury gift?', answer: 'Not always. A physical gift gives daily presence and permanence, while an experience creates a story that can last for years. The best luxury romantic gifts often combine both: an elegant object that becomes part of the experience, or a meaningful experience that ends with a keepsake.' },
];

const relatedGuides = [
  { label: 'Gifts for Wife', href: '/gifts/gifts-for-wife' },
  { label: 'Gifts for Husband', href: '/gifts/gifts-for-husband' },
  { label: 'Anniversary Gifts', href: '/gifts/anniversary-gifts' },
  { label: 'Personalized Romantic Gifts', href: '/gifts/personalized-romantic-gifts' },
  { label: 'Experience Gifts for Couples', href: '/gifts/experience-gifts-for-couples' },
  { label: 'Wedding Gifts', href: '/gifts/wedding-gifts' },
  { label: 'Romantic Destinations', href: '/travel/romantic-destinations' },
  { label: 'Gift Finder', href: '/gift-finder' },
];

export default function LuxuryRomanticGiftsPage() {
  const graphSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', name: 'LoveVerse', url: 'https://www.myloveverse.com', logo: { '@type': 'ImageObject', url: 'https://www.myloveverse.com/LoveVerse.png' }, description: 'LoveVerse helps couples create beautiful romantic moments with curated gift guides, proposal ideas, love letters, and relationship tools.' },
      { '@type': 'WebSite', name: 'LoveVerse', url: 'https://www.myloveverse.com' },
      { '@type': 'WebPage', name: 'Best Luxury Romantic Gifts for Couples: 15 Premium Ideas (2026)', description: 'Discover 15 luxury romantic gifts for couples in India and the USA, from fine jewelry and watches to personalized keepsakes, private dining, spa retreats and romantic getaways.', url: 'https://www.myloveverse.com/gifts/luxury-romantic-gifts', isPartOf: { '@type': 'WebSite', name: 'LoveVerse', url: 'https://www.myloveverse.com' }, about: { '@type': 'Thing', name: 'Luxury Romantic Gifts', description: 'A premium editorial and shopping guide for choosing meaningful luxury romantic gifts for couples.' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.myloveverse.com/' },
        { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://www.myloveverse.com/gifts' },
        { '@type': 'ListItem', position: 3, name: 'Luxury Romantic Gifts', item: 'https://www.myloveverse.com/gifts/luxury-romantic-gifts' },
      ] },
      { '@type': 'Article', headline: '15 Luxury Romantic Gifts for Couples That Feel Truly Special', description: 'Discover 15 luxury romantic gifts for couples in India and the USA, from fine jewelry and watches to personalized keepsakes, private dining, spa retreats and romantic getaways.', datePublished: '2026-09-14', dateModified: '2026-09-14', author: { '@type': 'Organization', name: 'LoveVerse Editorial Team' }, publisher: { '@type': 'Organization', name: 'LoveVerse', logo: { '@type': 'ImageObject', url: 'https://www.myloveverse.com/LoveVerse.png' } }, image: { '@type': 'ImageObject', url: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804688/resized_ender-vatan-vzu-CXpBUTA-unsplash_svuimy.webp', width: 1200, height: 630 } },
      { '@type': 'ImageObject', name: 'Luxury Romantic Gifts Hero', url: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804688/resized_ender-vatan-vzu-CXpBUTA-unsplash_svuimy.webp', caption: 'Luxury romantic gift collection curated by LoveVerse editors.', representativeOfPage: true },
      { '@type': 'ItemList', name: '15 Best Luxury Romantic Gifts for Couples', description: 'A compact editorial list of fifteen luxury romantic gifts for couples in India and the USA.', numberOfItems: 15, itemListElement: gifts.map((gift, index) => ({ '@type': 'ListItem', position: index + 1, name: gift.name, item: { '@type': 'Thing', name: gift.name, description: gift.why, category: gift.type, image: gift.image } })) },
      { '@type': 'FAQPage', mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) },
    ],
  };

  return (
    <main className="min-h-screen bg-[#F8F5EF] text-[#111111]">
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto py-4 text-sm text-[#6B6B6B]">
          <nav aria-label="Breadcrumb" className="inline-flex items-center gap-2">
            <Link href="/" className="hover:text-[#C9A96E]">Home</Link>
            <span>/</span>
            <Link href="/gifts" className="hover:text-[#C9A96E]">Gifts</Link>
            <span>/</span>
            <span className="font-semibold text-[#111111]">Luxury Romantic Gifts</span>
          </nav>
        </div>
      </section>

      <section className="relative h-[55vh] md:h-[60vh] min-h-[420px] overflow-hidden">
        <SmartImage src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804688/resized_ender-vatan-vzu-CXpBUTA-unsplash_svuimy.webp" alt="Luxury romantic gift collection curated by LoveVerse editors" fill className="object-cover" variant="hero" sizes="100vw" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-14 lg:pb-20 w-full">
            <div className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm font-medium">LOVEVERSE EDITOR’S COLLECTION · 2026</div>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-white/80">
              <span>Updated September 2026</span>
              <span className="text-white/30">|</span>
            </div>
            <h1 className="mt-6 max-w-4xl text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight text-white">15 Luxury Romantic Gifts for Couples That Feel Truly Special</h1>
            <p className="mt-6 max-w-3xl text-lg sm:text-2xl text-white/80 leading-relaxed">A carefully curated selection of premium gifts and experiences for anniversaries, proposals, birthdays and unforgettable romantic moments.</p>
            <p className="mt-4 max-w-4xl text-sm font-medium text-white/85">
              Looking for something made specifically for them? Explore our <Link href="/gifts/personalized-romantic-gifts" className="underline decoration-[#C9A96E] underline-offset-4 hover:text-[#C9A96E]">personalized romantic gifts</Link> for custom jewelry, keepsakes, love story books and meaningful experiences.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="#top-15" className="inline-flex items-center gap-2 rounded-full border border-white text-white px-8 py-3 font-semibold uppercase tracking-[0.2em] hover:bg-white hover:text-[#111111] transition">Explore the Top 15</Link>
              <Link href="/gift-finder" className="inline-flex items-center gap-2 rounded-full bg-[#C9A96E] text-[#111111] px-8 py-3 font-semibold uppercase tracking-[0.2em] hover:bg-[#BA9B56] transition">Find My Gift</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="quick-answer" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 text-center">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">Quick Answer</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111111]">Quick Answer: Which Luxury Gift Should You Choose?</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {quickAnswer.map((item, idx) => (
              <article key={idx} className="rounded-2xl border border-[#E5D9C5] bg-white p-5">
                <div className="flex items-center justify-between">
                  <span className="text-[#C9A96E] text-2xl">{item.icon}</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#6B6B6B] font-semibold">{item.label}</span>
                </div>
                <div className="mt-5">
                  <h3 className="font-semibold text-[#111111] text-lg">{item.gift}</h3>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-[#E5D9C5] bg-[#fffaf3] p-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-[#111111] font-bold text-lg">Not sure which one fits them?</div>
              <div className="text-[#6B6B6B] text-sm mt-1">Answer 5 quick questions and LoveVerse will narrow the choices based on budget, personality, occasion and relationship stage.</div>
            </div>
            <Link href="/gift-finder" className="inline-flex items-center gap-2 rounded-full bg-[#111111] text-white px-7 py-3 font-semibold uppercase tracking-[0.2em] hover:bg-[#C9A96E] transition">Find My Gift</Link>
          </div>
        </div>
      </section>

      <section id="top-15" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 text-left">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">Top 15</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111111]">15 Best Luxury Romantic Gifts for Couples</h2>
            <p className="mt-4 max-w-3xl text-[#6B6B6B] leading-relaxed">Luxury does not have to mean the highest price. The strongest romantic gifts combine quality, personal meaning and an experience the recipient will genuinely enjoy. These 15 picks cover physical gifts, personalized keepsakes and shared experiences across a range of budgets.</p>
          </div>
          <div className="grid gap-6">
            {gifts.map((gift, idx) => (
              <article key={gift.name} className="border border-[#E5D9C5] bg-[#F8F5EF] rounded-3xl p-5 sm:p-6 lg:p-8">
                <div className="grid lg:grid-cols-[220px_minmax(0,1fr)] gap-6">
                  <div className="relative h-44 lg:h-full min-h-[220px] rounded-2xl overflow-hidden">
                    <SmartImage src={gift.image} alt={gift.name} fill className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <span className="absolute top-4 left-4 text-xl font-bold text-[#C9A96E] border border-white/60 rounded-full px-3 py-1 bg-black/40">{gift.number}</span>
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <div className="text-[#C9A96E] uppercase tracking-[0.2em] text-xs font-semibold">{gift.type}</div>
                        <h3 className="mt-2 text-2xl font-bold text-[#111111]">{gift.name}</h3>
                      </div>
                      <div className="text-right text-sm text-[#6B6B6B]">
                        <div className="font-semibold text-[#111111]">India: {gift.india}</div>
                        <div className="font-semibold text-[#111111]">USA: {gift.usa}</div>
                      </div>
                    </div>
                    <div className="mt-4 grid gap-2 text-sm text-[#6B6B6B]">
                      <div><span className="font-semibold text-[#111111]">Best for:</span> {gift.bestFor}</div>
                      <div><span className="font-semibold text-[#111111]">Why it works:</span> {gift.why}</div>
                      <div><span className="font-semibold text-[#111111]">Personalization:</span> {gift.personalization}</div>
                      <div><span className="font-semibold text-[#111111]">Best occasion:</span> {gift.occasion}</div>
                      <div><span className="font-semibold text-[#111111]">Watch out:</span> {gift.watchOut}</div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="comparison" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F8F5EF]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 text-center">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">Compare by Budget</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111111]">Compare Luxury Romantic Gifts by Budget</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white border border-[#E5D9C5] rounded-3xl p-6">
              <h3 className="font-bold text-2xl text-[#111111] mb-4">INDIA</h3>
              <div className="space-y-3">
                {budgetIndia.map((budget, idx) => <div key={idx} className="border-l-2 border-[#C9A96E] pl-4 text-[#6B6B6B]">{budget}</div>)}
              </div>
            </div>
            <div className="bg-white border border-[#E5D9C5] rounded-3xl p-6">
              <h3 className="font-bold text-2xl text-[#111111] mb-4">USA</h3>
              <div className="space-y-3">
                {budgetUSA.map((budget, idx) => <div key={idx} className="border-l-2 border-[#C9A96E] pl-4 text-[#6B6B6B]">{budget}</div>)}
              </div>
            </div>
          </div>
          <div className="mt-6 text-sm text-[#6B6B6B]">Typical price range: Prices vary significantly by brand, location, materials, season, customization and availability. The ranges below are practical editorial estimates, not fixed market prices.</div>
        </div>
      </section>

      <section id="recipient-choice" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 text-center">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">Best by Recipient + Occasion</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111111]">Best by Recipient and Occasion</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {recipientCards.map((row) => (
              <article key={row.title} className="border border-[#E5D9C5] rounded-2xl p-6">
                <h3 className="font-bold text-[#111111] text-xl">{row.title}</h3>
                <div className="mt-4 grid gap-2">
                  {row.items.map((item) => <div key={item} className="flex items-center gap-2 text-[#6B6B6B]"><span className="w-2 h-2 rounded-full bg-[#C9A96E]"></span><span>{item}</span></div>)}
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {occasionCards.map((row) => (
                <article key={row.title} className="border border-[#E5D9C5] bg-[#F8F5EF] rounded-2xl p-5">
                  <div className="font-bold text-[#111111]">{row.title}</div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {row.items.map((item) => <span key={item} className="border border-[#C9A96E]/50 rounded-full px-3 py-1 text-xs text-[#6B6B6B]">{item}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="how-to-choose" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F8F5EF]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 text-center">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">How to Choose</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111111]">How to Choose a Luxury Romantic Gift</h2>
          </div>
          <div className="grid gap-3">
            <div className="flex gap-4 border-l-2 border-[#C9A96E] pl-4"><span className="font-bold text-[#111111]">1.</span><span className="text-[#6B6B6B]">Start with their lifestyle. Observe how they spend time, what they value and which kind of experience feels natural to them.</span></div>
            <div className="flex gap-4 border-l-2 border-[#C9A96E] pl-4"><span className="font-bold text-[#111111]">2.</span><span className="text-[#6B6B6B]">Set the budget. Luxury is not only about price. A thoughtful gift in the right range can feel more premium than a larger but generic purchase.</span></div>
            <div className="flex gap-4 border-l-2 border-[#C9A96E] pl-4"><span className="font-bold text-[#111111]">3.</span><span className="text-[#6B6B6B]">Decide between object and experience. A physical item gives daily presence while an experience gives a lasting memory.</span></div>
            <div className="flex gap-4 border-l-2 border-[#C9A96E] pl-4"><span className="font-bold text-[#111111]">4.</span><span className="text-[#6B6B6B]">Add one personal detail. Initials, a date, a favorite place, a handwritten note or a meaningful design turns a good gift into a keepsake.</span></div>
            <div className="flex gap-4 border-l-2 border-[#C9A96E] pl-4"><span className="font-bold text-[#111111]">5.</span><span className="text-[#6B6B6B]">Verify quality, authenticity and return policy. For jewelry, watches, leather and travel, confirmation of brand, material, certification, delivery and timing matters.</span></div>
          </div>
          <div className="mt-8 text-sm text-[#6B6B6B]"><span className="font-semibold text-[#111111]">How We Choose:</span> LoveVerse selects recommendations based on quality, emotional relevance, personalization potential, usefulness and the kind of memory the gift can create. Prices are presented as typical ranges because luxury pricing varies by brand, location, materials and customization.</div>
        </div>
      </section>

      <section id="buying-notes" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 text-center">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">Buying Notes</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111111]">Buying Luxury Romantic Gifts in India and the USA</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <article className="rounded-3xl border border-[#E5D9C5] p-6 bg-[#F8F5EF]">
              <div className="font-bold text-[#111111] text-2xl mb-4">India</div>
              <div className="text-[#6B6B6B] leading-relaxed">In India, luxury romantic gifts are often judged by a clear ₹ price range. Customization is common for jewelry, keepsakes and leather goods. Domestic resort experiences can offer strong luxury value, and for jewelry it is important to check hallmark or certification before buying. Delivery and customization time can change the final experience.</div>
            </article>
            <article className="rounded-3xl border border-[#E5D9C5] p-6 bg-[#F8F5EF]">
              <div className="font-bold text-[#111111] text-2xl mb-4">USA</div>
              <div className="text-[#6B6B6B] leading-relaxed">In the USA, luxury brands often have broad online availability and strong personalization options. Pricing is usually shown in $, but sales tax can vary by location. Check shipping deadlines, return policy and personalization terms before ordering. Experience prices also vary heavily by city, venue and season.</div>
            </article>
          </div>
          <div className="mt-6 text-[#6B6B6B] text-sm">Whether you’re shopping in India or the USA, the same principle applies: choose quality and personal relevance first, then compare the final price, customization and delivery terms.</div>
        </div>
      </section>

      <section id="faq" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F8F5EF]">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 text-center">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">FAQ</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111111]">Frequently Asked Questions</h2>
          </div>
          <div className="divide-y divide-[#E5D9C5]">
            {faqs.map((faq, index) => (
              <details key={index} className="group py-5">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-semibold text-[#111111] pr-4">{faq.question}</span>
                  <span className="text-[#C9A96E] text-2xl font-light transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <div className="mt-3 text-[#6B6B6B] leading-relaxed text-sm">{faq.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 text-center">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">Gift Finder</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111111]">Not sure which one fits them?</h2>
            <p className="mt-4 max-w-3xl mx-auto text-[#6B6B6B] leading-relaxed">Answer 5 quick questions and LoveVerse will narrow the choices based on budget, personality, occasion and relationship stage.</p>
          </div>
          <div className="text-center">
            <Link href="/gift-finder" className="inline-flex items-center gap-2 rounded-full bg-[#111111] text-white px-8 py-3 font-semibold uppercase tracking-[0.2em] hover:bg-[#C9A96E] transition">Find My Gift</Link>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F8F5EF]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 text-center">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">Related LoveVerse Guides</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111111]">More Romantic Gift Inspiration</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {relatedGuides.map((guide) => <Link key={guide.label} href={guide.href} className="border border-[#C9A96E] rounded-full px-5 py-2.5 text-[#6B6B6B] hover:bg-[#C9A96E] hover:text-white transition">{guide.label}</Link>)}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#111111] text-white">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm font-medium mb-4">LoveVerse</div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Find Your Perfect Luxury Gift</h2>
          <div className="text-white/60 max-w-3xl mx-auto mb-8 leading-relaxed">Compare the best luxury romantic gifts by budget, occasion, style and relationship stage. Start with the gift finder and narrow the shortlist quickly.</div>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/gift-finder" className="rounded-full bg-[#C9A96E] text-[#111111] px-8 py-3 font-semibold uppercase tracking-[0.2em] hover:bg-[#BA9B56] transition">Find Your Perfect Luxury Gift</Link>
            <Link href="/gifts" className="rounded-full border border-white/60 text-white px-8 py-3 font-semibold uppercase tracking-[0.2em] hover:bg-white hover:text-[#111111] transition">Explore All Gift Guides</Link>
          </div>
        </div>
      </section>

      <div className="fixed bottom-4 left-4 right-4 z-50 md:hidden">
        <Link href="/gift-finder" className="flex items-center justify-center gap-2 bg-[#111111] text-white py-4 px-6 rounded-full shadow-2xl text-sm font-semibold tracking-[0.1em] uppercase hover:bg-[#C9A96E] transition-all duration-300"><span className="text-[#C9A96E]">✦</span>Find My Luxury Gift</Link>
      </div>

      <Script id="luxury-romantic-gifts-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graphSchema) }} />
      <GiftFinderBanner heading="Still Not Sure?" description="Answer 5 quick questions and LoveVerse will narrow the choices based on budget, personality, occasion and relationship stage." />
    <GiftDecisionNotes category="luxury-romantic-gifts" /></main>
  );
}