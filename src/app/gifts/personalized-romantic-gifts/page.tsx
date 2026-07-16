import { SmartImage } from '@/components/ui/SmartImage'
import { getSEOTitle } from '@/lib/seo-utils';;
import { Metadata } from 'next';
import Link from 'next/link';

const pageUrl = 'https://myloveverse.com/gifts/personalized-romantic-gifts';

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Luxury Romantic Gifts (2026) | 101 Premium Ideas | LoveVerse",
  description:
    'Discover exquisitely personalized romantic gifts: custom jewelry, love story books, memory keepsakes, and luxury experiences crafted for one extraordinary love — yours.',
  keywords:
    'personalized romantic gifts, custom romantic gifts, personalized gifts for couples, custom jewelry, love story book, personalized anniversary gifts, luxury keepsakes, custom love gifts, personalized proposal gifts, custom gifts for girlfriend, custom gifts for boyfriend, personalized gifts for wife, personalized gifts for husband',
  openGraph: {
    title: 'Personalized Romantic Gifts — Custom Love Story Keepsakes | LoveVerse',
    description:
      'Discover exquisitely personalized romantic gifts: custom jewelry, love story books, memory keepsakes, and luxury experiences crafted for one extraordinary love.',
    url: pageUrl,
    siteName: 'LoveVerse',
    images: [
      {
        url: "https://myloveverse.com/gifts/personalized-romantic-gifts",
        width: 1200,
        height: 630,
        alt: 'Personalized romantic gift collection from LoveVerse featuring custom jewelry and keepsakes',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Personalized Romantic Gifts — Custom Love Story Keepsakes | LoveVerse',
    description:
      'Discover exquisitely personalized romantic gifts: custom jewelry, love story books, memory keepsakes, and luxury experiences crafted for one extraordinary love.',
    images: ['https://myloveverse.com/images/personalized-gifts-cover.jpg'],
  },
  alternates: {
    canonical: pageUrl,
  },
};

export default function PersonalizedRomanticGiftsPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://myloveverse.com' },
      { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://myloveverse.com/gifts' },
      { '@type': 'ListItem', position: 3, name: 'Personalized Romantic Gifts', item: pageUrl },
    ],
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Personalized Romantic Gifts — Custom Love Story Keepsakes & Luxury Gifts',
    description:
      'Discover exquisitely personalized romantic gifts: custom jewelry, love story books, memory keepsakes, and luxury experiences crafted for one extraordinary love.',
    image: 'https://myloveverse.com/images/personalized-gifts-cover.jpg',
    author: { '@type': 'Organization', name: 'LoveVerse Editorial Team' },
    publisher: {
      '@type': 'Organization',
      name: 'LoveVerse',
      logo: { '@type': 'ImageObject', url: 'https://myloveverse.com/logo.png' },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
    datePublished: '2026-06-06',
    dateModified: '2026-06-06',
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Personalized Romantic Gifts Collection',
    description:
      'LoveVerse curated collection of personalized romantic gifts, custom keepsakes, and luxury experiences designed for extraordinary love stories.',
    url: pageUrl,
  };

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'LoveVerse',
    url: 'https://myloveverse.com',
    logo: 'https://myloveverse.com/logo.png',
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is the best personalized romantic gift?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The best personalized romantic gift reflects your unique love story. Custom jewelry engraved with coordinates, a love story book chronicling your journey, or a memory box filled with keepsakes are consistently the most cherished choices because they are made for one person only.',
        },
      },
      {
        '@type': 'Question',
        name: 'Are personalized gifts more romantic than generic gifts?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Personalized gifts show thought, effort, and emotional investment. When a gift is customized with a name, date, location, or shared memory, it becomes a meaningful symbol of your relationship rather than just another present.',
        },
      },
      {
        '@type': 'Question',
        name: 'What should I engrave on a personalized jewelry gift?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Engrave a date that matters — your anniversary, the day you met, or the proposal date. Coordinates of a meaningful location, initials intertwined, or a short private phrase work beautifully. Keep it simple, intimate, and legible.',
        },
      },
      {
        '@type': 'Question',
        name: 'How far in advance should I order a personalized gift?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Most personalized gifts require 1–3 weeks for customization and delivery. Luxury or bespoke items may need 4–8 weeks. Order early to allow time for engraving, craftsmanship, and elegant packaging.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is the most meaningful personalized gift for couples?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'A love story book that chronicles your relationship from first meeting to present day is one of the most meaningful gifts. It transforms your shared memories into a tangible keepsake that can be revisited for years to come.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can personalized gifts feel luxurious?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Absolutely. Luxury personalized gifts combine premium materials — 18k gold, ethically sourced diamonds, Italian leather — with expert craftsmanship and meaningful details. The finest personalized gifts feel both precious and deeply personal.',
        },
      },
      {
        '@type': 'Question',
        name: 'How do I choose a personalized gift for my girlfriend?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Choose something that reflects her style and your relationship. Consider custom jewelry for daily wear, a photo book of your best memories, or a coordinates keepsake that marks a special place. The most thoughtful gifts show you know who she is.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is a good personalized anniversary gift for a wife?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'A personalized anniversary gift for your wife should honor your shared history. Custom artwork of a meaningful location, an engraved luxury keepsake box, or a wedding vow book are elegant choices that celebrate the life you have built together.',
        },
      },
    ],
  };

  const Divider = () => (
    <div className="w-24 h-px bg-[#C9A96E]/30 mx-auto my-16 lg:my-20" />
  );

  return (
    <main className="bg-[#F8F5EF] text-[#111111]">
      {/* ===== SIDE DOTS NAVIGATION (desktop only) ===== */}
      <nav className="fixed right-6 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-center gap-4 lg:flex">
        {[
          { label: 'Gallery', href: '#gallery' },
          { label: "Editor's Choice", href: '#editors-choice' },
          { label: 'Story', href: '#story' },
          { label: 'For Her', href: '#for-her' },
          { label: 'For Him', href: '#for-him' },
          { label: 'Collections', href: '#collections' },
          { label: 'FAQ', href: '#faq' },
        ].map((item) => (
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
        <div className="absolute inset-0 opacity-25">
          <SmartImage
            src="https://images.unsplash.com/photo-1518893883800-45cd0954574b?q=80&w=1800"
            alt="Personalized romantic gifts collection from LoveVerse featuring luxury keepsakes"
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
            <h1 className="mt-6 text-4xl font-light leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Personalized{' '}
              <span className="font-serif italic text-[#C9A96E]">Romantic Gifts</span>
            </h1>
            <h2 className="mt-4 text-lg font-light text-white/80 sm:text-xl lg:text-2xl">
              Every Love Story Deserves A Gift Created For One Person
            </h2>
            <p className="mx-auto mt-6 max-w-7xl text-base leading-relaxed text-white/60">
              Custom jewelry, love story keepsakes, memory books, and luxury experiences — each piece designed to honor a love that exists nowhere else.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2 text-xs font-light uppercase tracking-widest text-white/40">
              <span>Reviewed by LoveVerse Editorial Team</span>
              <span className="text-[#C9A96E]/50">·</span>
              <span>Updated June 2026</span>
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Link
                href="#gallery"
                className="rounded-full border border-[#C9A96E] bg-[#C9A96E] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#111111] transition-all hover:bg-white hover:border-white"
              >
                Explore Gallery
              </Link>
              <Link
                href="#collections"
                className="rounded-full border border-white/30 px-8 py-3 text-sm font-medium uppercase tracking-widest text-white transition-all hover:border-[#C9A96E] hover:text-[#C9A96E]"
              >
                View Collections
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 01 · LUXURY PERSONALIZED GALLERY ===== */}
      <section id="gallery" className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">01 — The Gallery</span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Personalized Gifts Gallery
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[#111111]/60">
              Four categories of bespoke romance — each one crafted to tell a story only you share.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'Custom Jewelry',
                image: 'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?q=80&w=1200',
                href: '#custom-jewelry',
                description: 'Engraved initials, coordinates, and hidden messages',
                alt: 'Personalized romantic gift necklace with engraved coordinates for girlfriend',
              },
              {
                title: 'Love Letters',
                image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1200',
                href: '#love-letters',
                description: 'Handwritten notes preserved in heirloom quality',
                alt: 'Romantic keepsake love letter with personalized message couple gift',
              },
              {
                title: 'Memory Books',
                image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=1200',
                href: '#memory-books',
                description: 'Your love story bound in archival pages',
                alt: 'Custom love story book anniversary gift for couples',
              },
              {
                title: 'Luxury Travel',
                image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1200',
                href: '#luxury-travel',
                description: 'Destination experiences designed for two',
                alt: 'Luxury romantic travel gift experience for couples personalized',
              },
            ].map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group relative overflow-hidden rounded-[32px] bg-[#111111]"
              >
                <div className="relative h-64 w-full overflow-hidden sm:h-80 md:h-96">
                  <SmartImage
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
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

      <Divider />

      {/* ===== 02 · EDITOR'S CHOICE ===== */}
      <section id="editors-choice" className="bg-[#F8F5EF] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">02 — Editor's Choice</span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Curated Selections
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Most Romantic', value: 'Custom Love Story Book', tag: 'The Keepsake' },
              { title: 'Best Jewelry', value: 'Coordinates Diamond Necklace', tag: 'The Heirloom' },
              { title: 'Most Thoughtful', value: 'Memory Timeline Box', tag: 'The Collection' },
              { title: 'Best Luxury', value: 'Bespoke Fragrance & Jewelry Set', tag: 'The Experience' },
              { title: 'Best Surprise', value: 'Hidden Message Pendant', tag: 'The Secret' },
              { title: 'Most Personal', value: 'Engraved Leather Journal', tag: 'The Story' },
            ].map((item) => (
              <article
                key={item.title}
                className="group rounded-[32px] border border-[#111111]/10 bg-white p-6 transition-all hover:border-[#C9A96E]/50 hover:shadow-lg sm:p-8"
              >
                <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">{item.tag}</span>
                <p className="mt-2 text-sm uppercase tracking-[0.2em] text-[#111111]/50">{item.title}</p>
                <h3 className="mt-3 text-xl font-light text-[#111111] sm:text-2xl">{item.value}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ===== 03 · FEATURED STORY (magazine layout) ===== */}
      <section id="story" className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">03 — Featured Story</span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              The Gift That Told Their Story
            </h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="group relative overflow-hidden rounded-[32px] bg-[#111111]">
              <div className="relative h-80 w-full md:h-[500px]">
                <SmartImage
                  src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1200"
                  alt="Custom love story book personalized anniversary gift for couples reading together"
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-[#111111]/40 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-10">
                <span className="text-xs uppercase tracking-[0.3em] text-[#C9A96E]">Love Story Book</span>
                <h3 className="mt-3 text-2xl font-light text-white sm:text-3xl">
                  The Book She Reopens Every Anniversary
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  A custom-bound love story book chronicled their journey from a chance meeting in Paris to a proposal at the same café one year later. Each page held a photograph, a handwritten note, and a detail only they understood.
                </p>
              </div>
            </div>
            <div className="grid gap-8">
              <div className="group relative overflow-hidden rounded-[32px] bg-[#111111]">
                <div className="relative h-56 w-full md:h-60">
                  <SmartImage
                    src="https://images.unsplash.com/photo-1606761568499-6d2451b23c66?q=80&w=1200"
                    alt="Luxury personalized jewelry gift for girlfriend with engraved coordinates"
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(min-width: 1024px) 25vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-[#111111]/30 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8">
                  <h3 className="text-xl font-light text-white">The Necklace With A Hidden Message</h3>
                  <p className="mt-1 text-sm text-white/60">Coordinates of their first kiss, engraved in gold.</p>
                </div>
              </div>
              <div className="group relative overflow-hidden rounded-[32px] bg-[#111111]">
                <div className="relative h-56 w-full md:h-60">
                  <SmartImage
                    src="https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=1200"
                    alt="Personalized memory book custom romantic gift for wife anniversary"
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(min-width: 1024px) 25vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-[#111111]/30 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8">
                  <h3 className="text-xl font-light text-white">The Memory Box That Became A Tradition</h3>
                  <p className="mt-1 text-sm text-white/60">A new keepsake added every anniversary.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== EDITORIAL QUOTE ===== */}
      <section className="bg-[#111111] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-3xl font-light leading-snug text-white sm:text-4xl lg:text-5xl">
            &ldquo;The most meaningful gifts are not bought.
          </p>
          <p className="mt-2 text-3xl font-light leading-snug text-[#C9A96E] sm:text-4xl lg:text-5xl">
            They are created from memory.&rdquo;
          </p>
          <span className="mt-6 inline-block text-xs uppercase tracking-[0.3em] text-white/40">— LoveVerse</span>
        </div>
      </section>

      <Divider />

      {/* ===== 04 · FOR HER (editorial layout) ===== */}
      <section id="for-her" className="bg-[#F8F5EF] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">04 — For Her</span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Personalized Gifts For Her
            </h2>
            <p className="mx-auto mt-4 max-w-7xl text-base leading-relaxed text-[#111111]/60">
              The most meaningful gifts for her are the ones that reflect who she is — her style, her memories, the places she holds dear. Each of these personalized gifts is designed to feel like it was made for her alone.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-[32px] border border-[#111111]/10 bg-white p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">Jewelry</span>
              <h3 className="mt-3 text-xl font-light text-[#111111]">Custom Coordinates Necklace</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                A delicate necklace engraved with the coordinates of where you first met, your first kiss, or the place you proposed. Available in 18k gold, rose gold, or sterling silver, it turns a specific place into a wearable memory she will never take off. Custom jewelry gifts like this are among the most requested personalized gifts for girlfriend because they combine elegance with emotional significance.
              </p>
            </div>
            <div className="rounded-[32px] border border-[#111111]/10 bg-white p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">Keepsake</span>
              <h3 className="mt-3 text-xl font-light text-[#111111]">Love Story Photo Book</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                A beautifully bound book chronicling your relationship through photographs, handwritten notes, and milestone memories. Personalized gifts for girlfriend that tell a narrative are especially powerful — they transform your shared history into a treasure she will revisit for years. The finest personalized anniversary gifts for wife also follow this storytelling approach, capturing decades of love in a single volume.
              </p>
            </div>
            <div className="rounded-[32px] border border-[#111111]/10 bg-white p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">Experience</span>
              <h3 className="mt-3 text-xl font-light text-[#111111]">Private Spa & Candlelit Dinner</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                For the woman who values quality time and sensory romance, a personalized experience gift combines a luxury spa day with a private candlelit dinner. Add a handwritten letter and a small keepsake box for a layered reveal that feels effortless and unforgettable. Romantic keepsakes like these create memories that last far longer than any store-bought present.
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

      <Divider />

      {/* ===== 05 · FOR HIM (editorial layout) ===== */}
      <section id="for-him" className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">05 — For Him</span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Personalized Gifts For Him
            </h2>
            <p className="mx-auto mt-4 max-w-7xl text-base leading-relaxed text-[#111111]/60">
              Personalized gifts for him should feel substantial, meaningful, and deeply personal. Whether he is an adventurer, a connoisseur, or a sentimentalist, these ideas move beyond the expected and create a moment that honors your story together.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-[32px] border border-[#111111]/10 bg-[#F8F5EF] p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">Timepiece</span>
              <h3 className="mt-3 text-xl font-light text-[#111111]">Engraved Luxury Watch</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                A premium watch engraved with your anniversary date or a meaningful message. It is a gift he can wear every day, carrying the memory of your love with him. Choose a classic design that suits his character and add a personal engraving on the case back. These custom gifts for boyfriend are especially cherished because they are both practical and deeply sentimental.
              </p>
            </div>
            <div className="rounded-[32px] border border-[#111111]/10 bg-[#F8F5EF] p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">Adventure</span>
              <h3 className="mt-3 text-xl font-light text-[#111111]">Surprise Weekend Escape</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                For the man who loves adventure, a surprise weekend trip is the ultimate personalized gift. Pack his bag, hand him a plane ticket, and reveal the destination only when you arrive. Personalized gifts for boyfriend that become shared experiences are the ones that create the deepest memories. Personalized gifts for husband who has everything often take this experiential route, prioritizing moments over material items.
              </p>
            </div>
            <div className="rounded-[32px] border border-[#111111]/10 bg-[#F8F5EF] p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">Personal</span>
              <h3 className="mt-3 text-xl font-light text-[#111111]">Custom Leather Journal</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                A handcrafted leather journal personalized with his initials and a note from you. Fill the first pages with your favorite memories, inside jokes, and the reasons you chose him. Leave the rest blank for your future together — a gift that grows more valuable with every page. Personalized gifts for husband often include items like this that encourage reflection and preserve your shared story.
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

      <Divider />

      {/* ===== 06 · LUXURY COLLECTION (editorial cards with rich text) ===== */}
      <section id="custom-jewelry" className="bg-[#F8F5EF] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">06 — Luxury Collection</span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Bespoke Personalized Gifts
            </h2>
            <p className="mx-auto mt-4 max-w-7xl text-base leading-relaxed text-[#111111]/60">
              For those who believe a gift should be as extraordinary as the love it celebrates. These are not just presents — they are heirlooms in the making, crafted with intention and designed to last.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-[32px] border border-[#111111]/10 bg-white p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">Craftsmanship</span>
              <h3 className="mt-3 text-xl font-light text-[#111111] sm:text-2xl">Custom Diamond Jewelry</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                The finest personalized gifts marry exceptional materials with emotional significance. Custom diamond jewelry — whether a necklace with hidden engraving, a ring with birthstones, or a bracelet with coordinates — combines heirloom-quality craftsmanship with a deeply personal story. Each piece is designed around your relationship, using ethically sourced diamonds, 18k gold, and hand-finished details that make it truly one of a kind. The presentation matters too: a velvet-lined leather box with a handwritten note elevates the reveal into a moment she will remember forever. For those seeking luxury personalized gifts that double as heirlooms, custom diamond pieces are the ultimate expression of devotion.
              </p>
            </div>
            <div className="rounded-[32px] border border-[#111111]/10 bg-white p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">Memory</span>
              <h3 className="mt-3 text-xl font-light text-[#111111] sm:text-2xl">Love Story Keepsake Books</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                A personalized love story book is one of the most romantic gifts you can give. Printed on archival-quality paper and bound in leather or linen, it chronicles your relationship from the day you met to the life you are building together. Each page features photographs, handwritten notes, and milestone markers that only you and your partner understand. For personalized anniversary gifts that deepen with time, a love story book becomes a tradition — pulled from the shelf each year to remember why you chose each other. This is the essence of custom romantic gifts: they become more valuable with every passing anniversary.
              </p>
            </div>
            <div className="rounded-[32px] border border-[#111111]/10 bg-white p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">Experience</span>
              <h3 className="mt-3 text-xl font-light text-[#111111] sm:text-2xl">Luxury Travel & Destination Surprises</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                The ultimate personalized gift is a shared experience designed around your love story. Imagine a private dinner on a Santorini cliffside at sunset, a helicopter ride over the Maldives with a ring reveal at the landing point, or a weekend in a secluded mountain cabin with a curated itinerary of your favorite activities. Luxury personalized travel gifts combine destination, surprise, and intimacy into a single unforgettable gesture. Pair the experience with a keepsake — engraved coordinates jewelry or a custom travel journal — to make the memory last beyond the journey. These personalized gifts for couples who love adventure create stories you will tell for a lifetime.
              </p>
            </div>
            <div className="rounded-[32px] border border-[#111111]/10 bg-white p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">Legacy</span>
              <h3 className="mt-3 text-xl font-light text-[#111111] sm:text-2xl">Heirloom Memory Boxes</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                A personalized memory box is more than a gift — it is a vessel for your shared history. Crafted from premium materials like walnut, leather, or marble, these boxes are designed to hold the treasures of your relationship: ticket stubs from your first date, dried flowers from the proposal, love letters, photographs, and small mementos that tell your story. What makes them truly special is the personalization — an engraved message on the lid, a hidden compartment for a ring, or a custom layout that mirrors your journey together. Romantic keepsakes like these become family heirlooms, passed down as testaments to a love that lasted.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* ===== SEO CONTENT: PERSONALIZED ANNIVERSARY GIFTS ===== */}
      <section id="personalized-anniversary-gifts" className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] items-start">
            <div className="relative overflow-hidden rounded-[32px] bg-[#111111] h-80 sm:h-96 lg:h-[500px]">
              <SmartImage
                src="https://images.unsplash.com/photo-1518893883800-45cd0954574b?q=80&w=800"
                alt="Personalized anniversary gifts for wife custom jewelry and keepsake box"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/60 to-transparent" />
            </div>
            <div>
              <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">Anniversary Gifts</span>
              <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                Personalized Anniversary Gifts
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#111111]/70">
                <p>
                  Personalized anniversary gifts are the most meaningful way to celebrate the years you have spent building a life together. Unlike generic presents that could be given to anyone, customized anniversary gifts reflect the unique journey of your relationship — the milestones you have reached, the challenges you have overcome, and the memories you continue to create.
                </p>
                <p>
                  The best personalized anniversary gifts for wife or husband are those that honor your shared history while looking forward to the future. A custom love story book that captures your relationship from the first meeting to the present day serves as a beautiful reminder of everything you have built. Engraved jewelry with your anniversary date or coordinates of your wedding venue turns a precious metal into a daily wearable memory. Custom artwork depicting a significant location — where you got engaged, where you honeymooned, or where you first said "I love you" — transforms a wall into a gallery of your love.
                </p>
                <p>
                  For milestone anniversaries — the first year, the fifth, the tenth, the twenty-fifth — personalized gifts carry even deeper significance. A silver necklace engraved with "25 years, one love" for a silver anniversary, a leather-bound journal documenting a decade of adventures, or a custom fragrance created to capture the scent of your wedding day are all examples of how personalized anniversary gifts elevate celebration into lasting memory. The key is to choose a gift that speaks not just to the number of years, but to the quality of the love that filled them. Whether you are searching for personalized gifts for wife who has everything or a unique token for a husband who values sentiment over spectacle, the most powerful anniversary gifts are those that could only have been created for your specific love story.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SEO CONTENT: PERSONALIZED GIFTS FOR COUPLES ===== */}
      <section className="bg-[#F8F5EF] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] items-start">
            <div className="order-2 lg:order-1">
              <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">For Couples</span>
              <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                Personalized Gifts For Couples
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#111111]/70">
                <p>
                  Personalized gifts for couples celebrate the beautiful reality that two people have chosen to build a life together. Unlike individual presents, these gifts are designed to be shared, displayed, and treasured as symbols of a partnership. From custom home decor that features both names to engraved keepsakes that commemorate a joint milestone, personalized gifts for couples transform ordinary objects into emblems of togetherness.
                </p>
                <p>
                  Some of the most beloved personalized gifts for couples include custom star maps that capture the night sky from the date they first met, coordinates artwork marking the location of their first home, and engraved cutting boards or whiskey decanters for couples who love to entertain. Love story books that document the couple's journey from two separate lives to one shared path are especially powerful for weddings, anniversaries, and housewarming gifts. For couples who prioritize experiences, personalized travel gifts like custom luggage tags, engraved passport holders, and destination journals encourage the adventures that strengthen their bond.
                </p>
                <p>
                  What makes personalized gifts for couples so special is their ability to honor both individuals while celebrating what they have created together. A custom illustration of the couple, a framed map showing where they met versus where they live now, or a subscription box tailored to their shared interests all say the same thing: "I see your love, and I celebrate it." When shopping for personalized gifts for couples, consider their shared hobbies, the stage of their relationship, and the spaces they inhabit together. The best gifts for couples are the ones that remind them why they chose each other in the first place, and personalized gifts do exactly that — they turn the ordinary into the extraordinary by adding the one ingredient no store can provide: your thoughtfulness.
                </p>
              </div>
            </div>
            <div className="relative order-1 overflow-hidden rounded-[32px] bg-[#111111] h-80 sm:h-96 lg:h-[500px] lg:order-2">
              <SmartImage
                src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=800"
                alt="Personalized gifts for couples custom keepsake and romantic love letters"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/60 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== SEO CONTENT: CUSTOM ROMANTIC GIFTS ===== */}
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] items-start">
            <div className="relative overflow-hidden rounded-[32px] bg-[#111111] h-80 sm:h-96 lg:h-[500px]">
              <SmartImage
                src="https://images.unsplash.com/photo-1606761568499-6d2451b23c66?q=80&w=800"
                alt="Custom romantic gifts personalized jewelry and love story keepsakes"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/60 to-transparent" />
            </div>
            <div>
              <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">Custom Gifts</span>
              <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                Custom Romantic Gifts
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#111111]/70">
                <p>
                  Custom romantic gifts represent the highest form of thoughtful gifting because they cannot be replicated. When you choose a custom romantic gift, you are not selecting from a catalog of pre-designed options — you are commissioning a piece that exists specifically for your relationship. This distinction matters. It transforms the act of giving from a transaction into an act of creation.
                </p>
                <p>
                  The world of custom romantic gifts spans far beyond simple engraving. Today's artisans can create bespoke fragrances that capture the scent of your favorite memory together, custom illustrations that depict the moment you fell in love, hand-painted portraits of your shared pet, and even custom furniture pieces that incorporate meaningful materials from your journey. Custom jewelry gifts remain the most popular category, with options ranging from fingerprint rings to coordinates bracelets, birthstone necklaces to hidden message pendants. What unites them all is the personal narrative woven into their design — each piece tells a story that only the two of you fully understand.
                </p>
                <p>
                  When investing in custom romantic gifts, the process matters as much as the product. The conversation with the artisan, the selection of materials, the deliberation over details — these steps become part of your love story themselves. For couples celebrating engagement, wedding, or milestone anniversaries, custom gifts often become the most treasured possessions in their home. They are the items that would be saved first in a fire, the pieces that get passed down to children and grandchildren, the objects that carry not just beauty but biography. Whether you are looking for custom gifts for girlfriend that will make her cry happy tears, or a unique masterpiece for a husband who deserves the world, custom romantic gifts deliver something no store-bought present can match: the undeniable proof that you created something beautiful, just for them.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SEO CONTENT: LUXURY PERSONALIZED GIFTS ===== */}
      <section className="bg-[#F8F5EF] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] items-start">
            <div className="order-2 lg:order-1">
              <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">Luxury</span>
              <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                Luxury Personalized Gifts
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#111111]/70">
                <p>
                  Luxury personalized gifts sit at the intersection of exceptional craftsmanship and profound emotional resonance. They are not defined solely by their price tag, but by the quality of materials, the precision of execution, and the depth of meaning they carry. A luxury personalized gift is one that feels precious in every sense of the word — precious because of what it is made from, and precious because of what it represents.
                </p>
                <p>
                  The most sought-after luxury personalized gifts include custom diamond jewelry from renowned ateliers, bespoke timepieces engraved with private messages, hand-stitched leather goods embossed with initials or coordinates, and custom perfumes blended exclusively for your partner by master perfumers. What sets luxury personalized gifts apart from their more accessible counterparts is the attention to detail at every stage. The consultation process is immersive. The materials are sourced from the finest suppliers around the world. The packaging itself — handcrafted boxes, silk pouches, wax-sealed envelopes — becomes part of the gift experience. For those seeking luxury personalized gifts that truly impress, the journey from concept to reveal is as carefully curated as the final piece.
                </p>
                <p>
                  Luxury personalized gifts are ideal for life's most significant milestones: engagements, milestone anniversaries, wedding days, and once-in-a-lifetime celebrations. They are also the perfect choice for partners who appreciate refined taste and have an eye for quality. When you give a luxury personalized gift, you are signaling that your partner deserves the best — not just the best materials, but the best expression of your love. For personalized gifts for wife who values elegance, or custom gifts for husband who appreciates fine craftsmanship, the luxury tier offers possibilities that elevate romantic gifting to an art form. Explore the full LoveVerse luxury collection to discover pieces that are as exceptional as the love they commemorate.
                </p>
                <div className="mt-6">
                  <Link
                    href="/gifts/luxury-romantic-gifts"
                    className="inline-block rounded-full border border-[#C9A96E] bg-[#C9A96E] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#111111] transition-all hover:bg-[#111111] hover:text-[#C9A96E]"
                  >
                    View Luxury Collection
                  </Link>
                </div>
              </div>
            </div>
            <div className="relative order-1 overflow-hidden rounded-[32px] bg-[#111111] h-80 sm:h-96 lg:h-[500px] lg:order-2">
              <SmartImage
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800"
                alt="Luxury personalized gifts diamond jewelry and bespoke romantic experiences"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/60 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* ===== 07 · PERSONALIZED COLLECTIONS (image-based grid) ===== */}
      <section id="collections" className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">07 — Collections</span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Gift Collections
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'For Her',
                image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=800',
                href: '/gifts/gifts-for-girlfriend',
                description: 'Jewelry, keepsakes, and romantic surprises',
                alt: 'Personalized gifts for girlfriend jewelry and keepsake collection',
              },
              {
                title: 'For Him',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800',
                href: '/gifts/gifts-for-boyfriend',
                description: 'Watches, adventure, and personal treasures',
                alt: 'Custom gifts for boyfriend luxury watch and adventure collection',
              },
              {
                title: 'Anniversary',
                image: 'https://images.unsplash.com/photo-1518893883800-45cd0954574b?q=80&w=800',
                href: '/gifts/anniversary-gifts',
                description: 'Timeless gifts for every milestone',
                alt: 'Personalized anniversary gifts for wife and husband collection',
              },
              {
                title: 'Luxury',
                image: 'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?q=80&w=800',
                href: '/gifts/luxury-romantic-gifts',
                description: 'High-end experiences and designer pieces',
                alt: 'Luxury personalized gifts custom jewelry and premium keepsakes',
              },
            ].map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group relative overflow-hidden rounded-[32px] bg-[#111111]"
              >
                <div className="relative h-72 w-full">
                  <SmartImage
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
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

      <Divider />

      {/* ===== RELATED GUIDES ===== */}
      <section className="bg-[#F8F5EF] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">
              Explore More
            </span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Related Guides
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Luxury Romantic Gifts', href: '/gifts/luxury-romantic-gifts', description: 'High-end gifts for extraordinary love stories.' },
              { title: 'Anniversary Gifts', href: '/gifts/anniversary-gifts', description: 'Celebrate every milestone with meaning.' },
              { title: 'Proposal Gifts', href: '/gifts/proposal-gifts', description: 'Gifts designed for the most important question.' },
              { title: 'Gifts For Wife', href: '/gifts/gifts-for-wife', description: 'Thoughtful presents for the woman you love.' },
              { title: 'Gifts For Husband', href: '/gifts/gifts-for-husband', description: 'Meaningful gifts for the man who has everything.' },
              { title: 'Experience Gifts', href: '/gifts/experience-gifts-for-couples', description: 'Memories that last a lifetime.' },
            ].map((guide) => (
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
      <section id="faq" className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">
              People Also Ask
            </span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Common Questions About Personalized Gifts
            </h2>
          </div>
          <div className="space-y-4">
            {[
              {
                question: 'What are the most popular personalized romantic gifts?',
                answer: 'The most popular personalized romantic gifts include custom coordinates jewelry, love story books, engraved keepsakes, memory boxes, and personalized experience gifts. Custom jewelry with meaningful engravings consistently ranks highest because it combines everyday wearability with deep emotional significance.'
              },
              {
                question: 'How do I choose the perfect personalized gift for my partner?',
                answer: 'Start by considering what matters most in your relationship — a specific date, a meaningful location, a shared passion, or an inside joke. The best personalized gifts reflect an authentic detail from your story rather than a generic customization. Think about their style, your most cherished memories together, and what would make them feel truly seen.'
              },
              {
                question: 'What is a reasonable budget for a personalized romantic gift?',
                answer: 'Thoughtful personalized gifts can be found under $100, while luxury personalized gifts typically range from $300 to $5,000 or more. The most important factor is not the price but how well the gift reflects your relationship. A beautifully curated memory box with handwritten notes can be more meaningful than an expensive but generic present.'
              },
              {
                question: 'How long does it take to create a custom personalized gift?',
                answer: 'Most personalized gifts require 1–3 weeks for design, customization, and delivery. Engraved jewelry typically takes 1–2 weeks, custom books take 2–3 weeks, and bespoke luxury items like diamond jewelry or commissioned artwork may require 4–8 weeks. Always order early to ensure the gift arrives in time.'
              },
              {
                question: 'What should I engrave on a personalized gift?',
                answer: 'Engrave a date that matters — anniversary, first meeting, proposal date. Coordinates of a meaningful location, initials, or a short private phrase like "Forever starts here" or "The day I knew." Keep it simple, intimate, and legible. The best engravings are those that only the two of you fully understand.'
              },
              {
                question: 'Are personalized experience gifts better than physical gifts?',
                answer: 'Both have unique merits. Experience gifts create lasting memories and are ideal for couples who value shared moments over material items. Physical gifts like jewelry and keepsakes provide tangible daily reminders of your love. Many couples choose to combine both — a destination trip with a personalized keepsake to commemorate the journey.'
              },
              {
                question: 'Can personalized gifts be returned or exchanged?',
                answer: 'Most personalized and custom gifts are made to order and cannot be returned. For this reason, choose a gift that aligns with your partner\'s known preferences and double-check all details before ordering. When in doubt, experience gifts or customizable items with flexible policies are safer choices.'
              },
              {
                question: 'What is the best way to present a personalized gift?',
                answer: 'Presentation elevates any personalized gift. Consider a memory trail that leads to the reveal, a beautifully wrapped box with dried flowers and a handwritten letter, or a staged setup at a meaningful location. The presentation should mirror the thoughtfulness of the gift itself — elegant, intentional, and emotionally resonant.'
              },
            ].map((item) => (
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

      {/* ===== DARK CTA ===== */}
      <section className="bg-[#111111] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl text-center">
          <span className="text-sm font-light uppercase tracking-[0.3em] text-[#C9A96E]">
            LoveVerse
          </span>
          <blockquote className="mt-8 text-2xl font-light leading-tight text-white sm:text-3xl lg:text-4xl">
            &ldquo;A personalized gift is not just an object. It is a moment wrapped in meaning, designed for one person, and destined to be remembered forever.&rdquo;
          </blockquote>
          <p className="mx-auto mt-6 max-w-7xl text-base leading-relaxed text-white/50">
            The finest gifts are not the most expensive — they are the ones that could only have been chosen by you, for them. When the story, the craftsmanship, and the intention align, the gift becomes timeless.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/gifts/luxury-romantic-gifts"
              className="rounded-full border border-[#C9A96E] bg-[#C9A96E] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#111111] transition-all hover:bg-white hover:border-white"
            >
              View Luxury Collection
            </Link>
            <Link
              href="/proposal-ideas"
              className="rounded-full border border-white/30 px-8 py-3 text-sm font-medium uppercase tracking-widest text-white transition-all hover:border-[#C9A96E] hover:text-[#C9A96E]"
            >
              Proposal Ideas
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
              At LoveVerse, we curate the world's most romantic gift collections, personalized keepsakes, and love story inspiration. Every recommendation is thoughtfully selected to help you create unforgettable moments for the people you love most.
            </p>
          </div>
        </div>
      </section>

      {/* ===== JSON-LD SCHEMA ===== */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </main>
  );
}