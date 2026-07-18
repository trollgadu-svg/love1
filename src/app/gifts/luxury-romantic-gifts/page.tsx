import { Metadata } from 'next'
import { getSEOTitle } from '@/lib/seo-utils';;
import { SmartImage } from '@/components/ui/SmartImage';
import Link from 'next/link';
import {
  ChevronRight,
  Diamond,
  MapPin,
  Sparkles,
} from 'lucide-react';

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Luxury Romantic Gifts (2026) | 101 Premium Ideas | LoveVerse",
  description: 'Discover luxury romantic gifts for girlfriends, boyfriends, wives, husbands, anniversaries, proposals, and special occasions. Explore premium jewelry, luxury travel experiences, designer gifts, and unforgettable romantic surprises.',
  keywords: 'luxury romantic gifts, premium gift ideas, luxury gifts for wife, luxury gifts for husband, luxury anniversary gifts, luxury proposal gifts',
  alternates: {
    canonical: 'https://myloveverse.com/gifts/luxury-romantic-gifts',
  },
  
    openGraph: {
      title: "Luxury Romantic Gifts (2026) | 101 Premium Ideas | LoveVerse",
      description: "Discover luxury romantic gifts for girlfriends, boyfriends, wives, husbands, anniversaries, proposals, and special occasions. Explore premium jewelry, luxury travel experiences, designer gifts, and unforgettable romantic surprises.",
      url: "/og/gifts.jpg",
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: "/og/gifts.jpg",
          width: 1200,
          height: 630,
          alt: "Luxury Romantic Gifts (2026) | 101 Premium Ideas | LoveVerse",
        },
      ],
    },
  twitter: {
    card: 'summary_large_image',
    title: "Luxury Romantic Gifts (2026) | 101 Premium Ideas | LoveVerse",
    description: 'Premium gift ideas and curated luxury experiences for couples.',
    images: ['/og/gifts.jpg'],
  },
};

const editorPicks = [
  {
    title: 'Best Overall Luxury Gift',
    item: 'Private Paris Escape',
    description: 'An immersive romantic journey filled with designer dinners, Seine views, and unforgettable luxury moments.',
    image: 'https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Best Luxury Jewelry',
    item: 'Diamond Necklace',
    description: 'A timeless diamond necklace that combines craftsmanship, sparkle, and heirloom-worthy meaning.',
    image: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Best Luxury Experience',
    item: 'Maldives Overwater Villa',
    description: 'A private water villa retreat where romance meets flawless service, ocean views, and memorable indulgence.',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
  },
];

const magazineGallery = [
  { src: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=1200&q=80', title: 'Diamond Elegance' },
  { src: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80', title: 'Suite Dreams' },
  { src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80', title: 'The Proposal' },
  { src: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80', title: 'Timeless Craft' },
  { src: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80', title: 'The Reveal' },
  { src: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=600&q=80', title: 'Candlelit' },
];

const editorialShowcase = [
  {
    title: 'Paris',
    subtitle: 'The Ultimate Luxury Gift',
    description: 'A romantic city built for unforgettable gestures. Private Seine cruises, Michelin-starred dinners, and atelier appointments create a gift that feels cinematic, meaningful, and deeply personal.',
    image: 'https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?auto=format&fit=crop&w=1200&q=80',
    href: '/travel/romantic-destinations',
  },
  {
    title: 'Maldives',
    subtitle: 'Overwater Romance',
    description: 'A private island escape where luxury is quiet, immersive, and entirely dedicated to connection. Private villas, underwater dining, and endless ocean views make it a gift that is both rare and unforgettable.',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
    href: '/travel/romantic-destinations',
  },
  {
    title: 'Jewelry',
    subtitle: 'A Legacy In Every Detail',
    description: 'Luxury jewelry is more than sparkle. It is a story captured in metal and gemstones — a gift that becomes a daily reminder of love, intention, and the moment you chose to make it permanent.',
    image: 'https://images.unsplash.com/photo-1520333789090-1afc82db536a?auto=format&fit=crop&w=1200&q=80',
    href: '/gifts/proposal-gifts',
  },
];

const luxuryMoments = [
  {
    year: 'First Meeting',
    title: 'The Beginning Of A Story',
    description: 'A first luxury gift sets the tone for romance and thoughtful intention. It is not about the price, but the message it carries — that you see them, you value them, and you want to create something beautiful together.',
    image: 'https://images.unsplash.com/photo-1473187983305-f615310e7daa?auto=format&fit=crop&w=1200&q=80',
  },
  {
    year: 'Engagement',
    title: 'The Promise',
    description: 'An elevated proposal gift celebrates depth, commitment, and the next chapter. This is the moment where luxury becomes a symbol of forever — a ring, a destination, a carefully orchestrated surprise.',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80',
  },
  {
    year: 'Marriage',
    title: 'A Life Shared',
    description: 'Luxury gifts now honor shared history, inside jokes, and growing partnership. The best gifts at this stage reflect how well you know each other — a custom artwork, a private vow renewal, a trip to the place you first said "I love you."',
    image: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1200&q=80',
  },
  {
    year: 'Decades Together',
    title: 'Tradition & Legacy',
    description: 'Milestone gifts become about tradition, legacy, and the life you are building together. A luxury gift at this stage should feel historic, bespoke, and worthy of decades of love — an heirloom watch, a family treasure, a journey back to where it all began.',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
  },
];

const giftCategories = [
  { label: 'For Her', href: '/gifts/gifts-for-wife' },
  { label: 'For Him', href: '/gifts/gifts-for-husband' },
  { label: 'Anniversary', href: '/gifts/anniversary-gifts' },
  { label: 'Proposal', href: '/proposal-ideas' },
  { label: 'Jewelry', href: '#jewelry-story' },
  { label: 'Travel', href: '#travel-story' },
];

const faqs = [
  { question: 'What is considered a luxury romantic gift?', answer: 'A luxury romantic gift is something crafted with premium materials, thoughtful design, and emotional significance. It should feel rare, elegant, and aligned with the recipient\'s taste.' },
  { question: 'What is the best luxury gift for a wife?', answer: 'The best luxury gift for a wife blends high-end quality with personal meaning — fine jewelry, a custom experience, or a premium travel escape that reflects her interests.' },
  { question: 'Are experiences better than luxury items?', answer: 'Both have value. The most unforgettable gifts combine them: a luxury item paired with a meaningful experience creates a complete romantic moment.' },
  { question: 'What luxury gift feels most personal?', answer: 'Personalized luxury items — custom jewelry, engraved keepsakes, tailored experiences — feel the most personal because they reflect the recipient specifically.' },
  { question: 'What is a luxury gift for someone who has everything?', answer: 'Rare, personalized, or experiential gifts such as bespoke items, once-in-a-lifetime trips, or curated collections tailored to their tastes.' },
];

const exploreCollections = [
  {
    title: 'Gifts For Wife',
    description: 'Timeless jewelry and curated experiences for the woman who deserves everything.',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80',
    href: '/gifts/gifts-for-wife',
  },
  {
    title: 'Anniversary Gifts',
    description: 'Milestone-worthy pieces that celebrate years of love and shared memories.',
    image: 'https://images.unsplash.com/photo-1518893883800-45cd0954574b?auto=format&fit=crop&w=600&q=80',
    href: '/gifts/anniversary-gifts',
  },
  {
    title: 'Romantic Travel',
    description: 'Curated destinations for the ultimate luxury romantic escape.',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80',
    href: '/travel/romantic-destinations',
  },
];

export default function LuxuryRomanticGiftsPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://myloveverse.com/' },
      { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://myloveverse.com/gifts' },
      { '@type': 'ListItem', position: 3, name: 'Luxury Romantic Gifts', item: 'https://myloveverse.com/gifts/luxury-romantic-gifts' },
    ],
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Luxury Romantic Gifts (2026): 101 Premium Gift Ideas | LoveVerse',
    description: 'Discover luxury romantic gifts for girlfriends, boyfriends, wives, husbands, anniversaries, proposals, and special occasions.',
    url: "/og/gifts.jpg",
    author: { '@type': 'Organization', name: 'LoveVerse Editorial Team' },
    publisher: {
      '@type': 'Organization',
      name: 'LoveVerse',
      logo: { '@type': 'ImageObject', url: 'https://myloveverse.com/logo.png' },
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  return (
    <main className="min-h-screen bg-[#F8F5EF]">
      {/* Breadcrumb */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto py-4 text-sm text-[#6B6B6B]">
          <nav aria-label="Breadcrumb" className="inline-flex items-center gap-2">
            <Link href="/" className="hover:text-[#C9A96E]">Home</Link>
            <span>/</span>
            <Link href="/gifts" className="hover:text-[#C9A96E]">Gifts</Link>
            <span>/</span>
            <span className="font-semibold text-[#111111]">Luxury Romantic Gifts</span>
          </nav>
        </div>
      </section>

      {/* 1. Hero — Full Screen Image */}
      <section className="relative h-[80vh] md:h-[90vh] min-h-[500px] overflow-hidden">
        <SmartImage
          src="https://images.unsplash.com/photo-1518893883800-45cd0954574b?auto=format&fit=crop&w=1920&q=90"
          alt="Luxury romantic gift"
          fill
          className="object-cover scale-110"
          priority
          variant="hero"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-12 lg:p-20">
          <div className="max-w-7xl mx-auto">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-4 font-medium">
              Editor's Collection 2026
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-4 leading-tight">
              Luxury Romantic Gifts
            </h1>
            <p className="text-xl sm:text-2xl text-white/80 mb-8 max-w-7xl font-light">
              For Extraordinary Love Stories
            </p>
            <Link
              href="#gallery"
              className="inline-flex items-center gap-3 border-2 border-white/30 text-white px-8 py-4 rounded-full text-sm font-semibold tracking-[0.1em] uppercase hover:bg-white hover:text-[#111111] transition-all duration-500"
            >
              Discover Collection <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* TOC — hidden lg:block sidebar only */}
      <div className="hidden lg:block fixed left-4 xl:left-10 top-1/2 -translate-y-1/2 z-40">
        <nav className="flex flex-col gap-3">
          {[
            { label: 'Gallery', href: '#gallery' },
            { label: 'Editor\'s Choice', href: '#editors-choice' },
            { label: 'Paris', href: '#paris-story' },
            { label: 'Moments', href: '#luxury-moments' },
            { label: 'Principles', href: '#principles' },
            { label: 'FAQ', href: '#faq' },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-xs uppercase tracking-[0.2em] text-[#6B6B6B] hover:text-[#C9A96E] transition-colors duration-300 py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Luxury Section Divider */}
      <div className="w-24 h-px bg-[#C9A96E]/30 mx-auto" />

      {/* 2. Luxury Magazine Gallery + Gift Quiz */}
      <section id="gallery" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#F8F5EF]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">Visual Stories</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-[#111111]">Luxury In Every Frame</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[220px] md:auto-rows-[250px]">
            {magazineGallery.map((item, i) => (
              <div
                key={i}
                className={`relative overflow-hidden group cursor-pointer rounded-[32px] ${i === 0 ? 'row-span-2 col-span-1 sm:col-span-2 md:row-span-2 md:col-span-2' : ''}`}
              >
                <SmartImage
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover scale-110 transition-all duration-700 group-hover:scale-125"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-500" />
                <div className="absolute bottom-4 left-4">
                  <p className="text-white text-sm font-medium tracking-[0.1em] uppercase">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
          {/* Luxury Gift Quiz CTA */}
          <div className="mt-12 text-center">
            <Link
              href="/gifts/gifts-for-girlfriend"
              className="inline-flex items-center gap-3 bg-[#111111] text-white px-8 py-4 rounded-full text-sm font-semibold tracking-[0.1em] uppercase hover:bg-[#C9A96E] transition-all duration-300"
            >
              <Sparkles className="w-4 h-4" />
              Find Your Perfect Luxury Gift
            </Link>
          </div>
        </div>
      </section>

      {/* Luxury Section Divider */}
      <div className="w-24 h-px bg-[#C9A96E]/30 mx-auto" />

      {/* 3. Editor's Story — Big Image + Story */}
      <section id="editors-choice" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">Editor's Choice</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-[#111111]">Curated For You</h2>
          </div>
          <div className="space-y-16">
            {editorPicks.map((pick, index) => (
              <div key={pick.title} className={`grid gap-8 lg:gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''} lg:grid-cols-2`}>
                <div className={`relative h-[400px] lg:h-[500px] rounded-[32px] overflow-hidden ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <SmartImage
                    src={pick.image}
                    alt={pick.item}
                    fill
                    className="object-cover scale-110 transition-all duration-700 hover:scale-125"
                  />
                </div>
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <p className="text-[#C9A96E] uppercase tracking-[0.2em] text-xs mb-3 font-medium">{pick.title}</p>
                  <h3 className="text-3xl sm:text-4xl font-bold text-[#111111] mb-4">{pick.item}</h3>
                  <p className="text-[#6B6B6B] leading-relaxed text-lg">{pick.description}</p>
                  <Link
                    href="/gifts"
                    className="inline-flex items-center gap-2 mt-6 text-[#C9A96E] font-semibold hover:text-[#B8860B] transition-colors"
                  >
                    Explore Similar <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Luxury Section Divider */}
      <div className="w-24 h-px bg-[#C9A96E]/30 mx-auto" />

      {/* 4. Paris Story — Big Image Editorial (Vogue style) */}
      <section id="paris-story" className="relative h-[450px] lg:h-[550px] overflow-hidden">
        <SmartImage
          src="https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?auto=format&fit=crop&w=1920&q=90"
          alt="Paris luxury experience"
          fill
          className="object-cover scale-110 transition-all duration-700 hover:scale-125"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-12 lg:p-20">
          <div className="max-w-7xl mx-auto">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">Feature Story</p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 max-w-3xl">Paris: The Ultimate Luxury Gift</h2>
            <p className="text-white/80 text-lg max-w-7xl mb-6 leading-relaxed">
              A romantic city built for unforgettable gestures. Private Seine cruises, couture shopping, and Michelin-starred dinners create a gift that becomes a story you still tell years later.
            </p>
            <Link
              href="/travel/romantic-destinations"
              className="inline-flex items-center gap-2 text-[#C9A96E] font-semibold hover:text-[#B8860B] transition-colors"
            >
              Discover Paris Luxury <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Luxury Section Divider */}
      <div className="w-24 h-px bg-[#C9A96E]/30 mx-auto" />

      {/* 5. Luxury Travel Story */}
      <section id="travel-story" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#F8F5EF]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">Travel</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-[#111111]">Extraordinary Destinations</h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {[
              {
                title: 'Santorini',
                description: 'Whitewashed cliffs and cerulean sunsets create the backdrop for an unforgettable romantic escape.',
                image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80',
                href: '/travel/romantic-destinations',
              },
              {
                title: 'Venice',
                description: 'Gondola rides through ancient canals and candlelit dinners in hidden palazzos define Venetian romance.',
                image: 'https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&w=800&q=80',
                href: '/travel/romantic-destinations/venice-for-couples',
              },
              {
                title: 'Bali',
                description: 'Tropical luxury meets spiritual serenity in a destination designed for connection and discovery.',
                image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
                href: '/travel/romantic-destinations/bali-for-couples',
              },
            ].map((dest) => (
              <Link key={dest.title} href={dest.href} className="group">
                <div className="relative h-[400px] rounded-[32px] overflow-hidden mb-4">
                  <SmartImage
                    src={dest.image}
                    alt={dest.title}
                    fill
                    className="object-cover scale-110 transition-all duration-700 group-hover:scale-125"
                  />
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="absolute bottom-4 left-4">
                    <p className="text-white text-lg font-semibold">{dest.title}</p>
                  </div>
                </div>
                <p className="text-[#6B6B6B] leading-relaxed">{dest.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Luxury Section Divider */}
      <div className="w-24 h-px bg-[#C9A96E]/30 mx-auto" />

      {/* 6. Luxury Jewelry Story */}
      <section id="jewelry-story" className="relative h-[450px] lg:h-[550px] overflow-hidden">
        <SmartImage
          src="https://images.unsplash.com/photo-1520333789090-1afc82db536a?auto=format&fit=crop&w=1920&q=90"
          alt="Luxury jewelry"
          fill
          className="object-cover scale-110 transition-all duration-700 hover:scale-125"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-12 lg:p-20">
          <div className="max-w-7xl mx-auto">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">Jewelry</p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 max-w-3xl">Jewelry That Becomes A Legacy</h2>
            <p className="text-white/80 text-lg max-w-7xl mb-6 leading-relaxed">
              Luxury jewelry is more than sparkle. It is a story captured in metal and gemstones — a gift that becomes a daily reminder of your love, your intention, and the moment you chose to make it permanent.
            </p>
            <Link
              href="/gifts/proposal-gifts"
              className="inline-flex items-center gap-2 text-[#C9A96E] font-semibold hover:text-[#B8860B] transition-colors"
            >
              Explore Jewelry <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Luxury Section Divider */}
      <div className="w-24 h-px bg-[#C9A96E]/30 mx-auto" />

      {/* 7. Luxury Moments — editorial panels */}
      <section id="luxury-moments" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">Through The Years</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-[#111111]">Luxury Moments Through The Years</h2>
          </div>
          <div className="space-y-16">
            {luxuryMoments.map((moment, index) => (
              <div key={moment.year} className={`grid gap-8 lg:gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''} lg:grid-cols-2`}>
                <div className={`relative h-[400px] lg:h-[500px] rounded-[32px] overflow-hidden ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <SmartImage
                    src={moment.image}
                    alt={moment.title}
                    fill
                    className="object-cover scale-110 transition-all duration-700 hover:scale-125"
                  />
                  <div className="absolute top-4 left-4 bg-[#C9A96E] text-white px-4 py-2 rounded-full text-sm font-medium">
                    {moment.year}
                  </div>
                </div>
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <h3 className="text-3xl font-bold text-[#111111] mb-4">{moment.title}</h3>
                  <p className="text-[#6B6B6B] leading-relaxed text-lg">{moment.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Luxury Section Divider */}
      <div className="w-24 h-px bg-[#C9A96E]/30 mx-auto" />

      {/* 8. Gift Categories */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#111111] text-white">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">Find Your Gift</p>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Curated Collections</h2>
          <p className="text-white/60 text-lg mb-10 max-w-7xl mx-auto">
            Discover the perfect luxury gift tailored to your relationship
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {giftCategories.map((cat) => (
              <Link
                key={cat.label}
                href={cat.href}
                className="border border-white/20 rounded-full px-6 py-4 text-white/80 hover:bg-[#C9A96E] hover:text-[#111111] hover:border-[#C9A96E] transition-all duration-300 font-medium"
              >
                {cat.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Luxury Section Divider */}
      <div className="w-24 h-px bg-[#C9A96E]/30 mx-auto" />

      {/* 9. Three Principles Of Luxury Gifting */}
      <section id="principles" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#F8F5EF]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 text-center">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">Philosophy</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-[#111111]">Three Principles Of Luxury Gifting</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center p-8">
              <div className="w-16 h-16 rounded-full bg-[#111111] flex items-center justify-center mx-auto mb-6">
                <Diamond className="w-6 h-6 text-[#C9A96E]" />
              </div>
              <h3 className="text-2xl font-bold text-[#111111] mb-4">Craftsmanship</h3>
              <p className="text-[#6B6B6B] leading-relaxed">
                True luxury begins with exceptional craftsmanship. Every piece should be made with precision, premium materials, and expert finishing that communicates care and quality.
              </p>
            </div>
            <div className="text-center p-8 border-x border-[#E5D9C5]">
              <div className="w-16 h-16 rounded-full bg-[#111111] flex items-center justify-center mx-auto mb-6">
                <svg className="w-6 h-6 text-[#C9A96E]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
              </div>
              <h3 className="text-2xl font-bold text-[#111111] mb-4">Meaning</h3>
              <p className="text-[#6B6B6B] leading-relaxed">
                The most powerful gifts carry emotional resonance. Personalization, thoughtfulness, and intention transform a beautiful item into a keepsake that tells your story.
              </p>
            </div>
            <div className="text-center p-8">
              <div className="w-16 h-16 rounded-full bg-[#111111] flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-6 h-6 text-[#C9A96E]" />
              </div>
              <h3 className="text-2xl font-bold text-[#111111] mb-4">Experience</h3>
              <p className="text-[#6B6B6B] leading-relaxed">
                Luxury is not just an object — it is a moment. The finest gifts create memories through travel, private dinners, and once-in-a-lifetime experiences that last forever.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Luxury Section Divider */}
      <div className="w-24 h-px bg-[#C9A96E]/30 mx-auto" />

      {/* 10. Editorial Showcase — Vogue style with images + overlays */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">Editorial</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-[#111111]">Featured Stories</h2>
          </div>
          <div className="space-y-12">
            {editorialShowcase.map((item) => (
              <Link key={item.title} href={item.href} className="group block relative h-[450px] lg:h-[550px] rounded-[32px] overflow-hidden">
                <SmartImage
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover scale-110 transition-all duration-700 group-hover:scale-125"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-12">
                  <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-2 font-medium">{item.subtitle}</p>
                  <h3 className="text-4xl lg:text-5xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-white/70 text-lg max-w-7xl leading-relaxed">{item.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Luxury Section Divider */}
      <div className="w-24 h-px bg-[#C9A96E]/30 mx-auto" />

      {/* 11. FAQ — Apple style border-b only */}
      <section id="faq" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#F8F5EF]">
        <div className="max-w-3xl mx-auto">
          <div className="mb-12 text-center">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">Questions</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-[#111111]">Frequently Asked Questions</h2>
          </div>
          <div className="divide-y divide-[#E5D9C5]">
            {faqs.map((faq, index) => (
              <details key={index} className="group py-5">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-lg font-medium text-[#111111] pr-4">{faq.question}</span>
                  <span className="text-[#C9A96E] text-2xl font-light transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <div className="mt-4 text-[#6B6B6B] leading-relaxed pr-8">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Luxury Section Divider */}
      <div className="w-24 h-px bg-[#C9A96E]/30 mx-auto" />

      {/* 12. Explore LoveVerse Collections — replaces Related Guides */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">Collections</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-[#111111]">Explore LoveVerse Collections</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {exploreCollections.map((col) => (
              <Link key={col.title} href={col.href} className="group">
                <div className="relative h-[320px] rounded-[32px] overflow-hidden mb-4">
                  <SmartImage
                    src={col.image}
                    alt={col.title}
                    fill
                    className="object-cover scale-110 transition-all duration-700 group-hover:scale-125"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <p className="text-white text-xl font-bold">{col.title}</p>
                  </div>
                </div>
                <p className="text-[#6B6B6B] leading-relaxed">{col.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Luxury Section Divider */}
      <div className="w-24 h-px bg-[#C9A96E]/30 mx-auto" />

      {/* 13. Author Section — EEAT */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-[#F8F5EF]">
        <div className="max-w-7xl mx-auto text-center">
          <div className="w-16 h-16 rounded-full bg-[#111111] flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-[#C9A96E]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          </div>
          <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-xs mb-2 font-medium">Written By</p>
          <h3 className="text-2xl font-bold text-[#111111] mb-2">LoveVerse Editorial Team</h3>
          <p className="text-[#6B6B6B]">Luxury Travel Experts &bull; Relationship Researchers</p>
          <div className="w-12 h-px bg-[#C9A96E]/40 mx-auto mt-4" />
          <p className="text-[#6B6B6B] text-sm mt-4">Updated June 2026</p>
        </div>
      </section>

      {/* 14. Dark CTA */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#111111] text-white">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-4 font-medium">LoveVerse</p>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">
            The Most Valuable Gifts Are The Ones That Tell A Story
          </h2>
          <p className="text-white/60 text-lg mb-8 max-w-7xl mx-auto leading-relaxed">
            Whether it's a diamond necklace, a handwritten letter, or a once-in-a-lifetime journey, the best luxury gifts create memories that last forever.
          </p>
          <Link
            href="/gifts"
            className="inline-flex items-center gap-3 bg-[#C9A96E] text-[#111111] font-bold py-4 px-8 rounded-full hover:bg-[#B8860B] transition-all"
          >
            Explore All Gift Guides <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Floating Mobile CTA */}
      <div className="fixed bottom-4 left-4 right-4 z-50 md:hidden">
        <Link
          href="/gifts/gifts-for-girlfriend"
          className="flex items-center justify-center gap-2 bg-[#111111] text-white py-4 px-6 rounded-full shadow-2xl text-sm font-semibold tracking-[0.1em] uppercase hover:bg-[#C9A96E] transition-all duration-300"
        >
          <Sparkles className="w-4 h-4" />
          Find Perfect Gift
        </Link>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </main>
  );
}