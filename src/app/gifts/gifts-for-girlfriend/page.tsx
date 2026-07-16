const pageUrl = "https://myloveverse.com/gifts/gifts-for-girlfriend";

import { Metadata } from 'next'
import { getSEOTitle } from '@/lib/seo-utils';;
import Link from 'next/link';
import { SmartImage } from '@/components/ui/SmartImage';
import { realLoveStories } from '../../love-stories/data/realLoveStories';

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Luxury Romantic Gifts (2026) | 101 Premium Ideas | LoveVerse",
  description: 'Discover the best gifts for your girlfriend, from romantic surprises and luxury presents to personalized keepsakes, anniversary gifts, birthday ideas, and unforgettable experiences.',
  keywords: 'gifts for girlfriend, best gifts for girlfriend, romantic gifts for girlfriend, gift ideas for girlfriend, unique gifts for girlfriend, luxury gifts for girlfriend, birthday gifts for girlfriend, anniversary gifts for girlfriend, personalized gifts for girlfriend',
  alternates: { canonical: pageUrl,
  },
  openGraph: {
    title: 'Best Gifts For Girlfriend (2026): 101 Romantic, Unique & Luxury Gift Ideas | LoveVerse',
    description: 'Discover the best gifts for your girlfriend, from romantic surprises and luxury presents to personalized keepsakes, anniversary gifts, birthday ideas, and unforgettable experiences.',
    url: 'https://myloveverse.com/gifts/gifts-for-girlfriend',
    images: [
      {
        url: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025835/pexels-pecapslight-7413284_vnqbus.jpg',
        width: 1200,
        height: 630,
        alt: 'Best Gifts For Girlfriend - LoveVerse',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function GiftsForGirlfriendPage() {
  const topGifts = [
    {
      title: 'Love Letter Collection',
      description: 'A handwritten collection of heartfelt letters often becomes more meaningful than expensive presents. Write one letter for different scenarios—during tough times, happy moments, or just to remind her why you love her.',
    },
    {
      title: 'Memory Scrapbook',
      description: 'Capture your relationship journey through photos, tickets, messages, and special moments. This tangible keepsake becomes a timeline of your love story that she\'ll treasure forever.',
    },
    {
      title: 'Couple Star Map',
      description: 'A custom map showing the stars on the night you met or became a couple. This personalized artwork turns a meaningful astronomical moment into beautiful wall décor.',
    },
    {
      title: 'Personalized Jewelry',
      description: 'Necklaces, bracelets, and rings engraved with initials, dates, or meaningful messages. Jewelry that tells your love story makes a perfect everyday reminder of your connection.',
    },
    {
      title: 'Romantic Getaway',
      description: 'A weekend trip can become one of the most memorable gifts you ever give. Whether it\'s a nearby retreat or distant adventure, experiences create lasting memories together.',
    },
  ];

  const luxuryOptions = [
    {
      category: 'Designer Jewelry',
      items: ['Diamond Necklace', 'Gold Bracelet', 'Luxury Watch', 'Birthstone Jewelry', 'Custom Engagement Style Ring'],
    },
    {
      category: 'Luxury Travel Experiences',
      items: ['Paris Getaway', 'Maldives Escape', 'Santorini Vacation', 'Luxury Resort Stay', 'Private Villa Experience'],
    },
    {
      category: 'Designer Fashion Gifts',
      items: ['Luxury Handbags', 'Designer Shoes', 'Premium Perfumes', 'Luxury Silk Sets', 'Exclusive Accessories'],
    },
  ];

  const realLoveStoryCards = realLoveStories.filter((story) => story.featured).slice(0, 3);

  const romanticDestinations = [
    {
      label: 'Paris',
      href: '/travel/romantic-destinations/paris-for-couples',
      image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780945282/chris-karidis-nnzkZNYWHaU-unsplash_d1lduv.jpg'
    },
    {
      label: 'Maldives',
      href: '/travel/romantic-destinations/maldives-honeymoon-guide',
      image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780947431/rumman-amin-6iSZzFMKQbs-unsplash_mxhebc.jpg'
    },
    {
      label: 'Bali',
      href: '/travel/romantic-destinations/bali-for-couples',
      image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941966/katarzyna-zygnerska-Y0UUhY1V7Po-unsplash_kx5sea.jpg'
    },
    {
      label: 'Santorini',
      href: '/travel/romantic-destinations/santorini-romance-guide',
      image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781076409/pexels-diego-f-parra-33199-15532995_viqiq8.jpg'
    },
    {
      label: 'Venice',
      href: '/travel/romantic-destinations/venice-for-couples',
      image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781076407/pexels-gryziu-36406197_o2us9x.jpg'
    },
    {
      label: 'Kyoto',
      href: '/travel/romantic-destinations/kyoto-romance-guide',
      image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780947422/david-edelstein-N4DbvTUDikw-unsplash_vvfckj.jpg'
    },
  ];

  const sectionSubtitle = "text-sm uppercase tracking-[0.35em] text-[#C9A96E]/90 mb-4";

  const faqs = [
    {
      question: 'What gift makes a girl happiest?',
      answer: 'The happiest gifts are those that feel personal and thoughtful. A meaningful experience combined with a small keepsake often creates the strongest emotional reaction.',
    },
    {
      question: 'What is the most romantic gift?',
      answer: 'A romantic gift is one that reflects your shared story: personalized jewelry, a surprise trip, a curated memory book, or a handwritten letter can all be deeply romantic.',
    },
    {
      question: 'What can I gift my girlfriend with low budget?',
      answer: 'Budget-friendly gifts like love letters, photo collages, DIY memory jars, and curated date-night kits can feel incredibly special when presented with intention.',
    },
    {
      question: 'How do I surprise my girlfriend?',
      answer: 'Create a thoughtful reveal by planning an experience, timing the moment, and using a personal detail that shows you paid attention to what she loves.',
    },
    {
      question: 'What is the best gift for a girlfriend?',
      answer: 'The best gift matches her personality, reflects what she values, and shows that you remember the little things that matter to her.',
    },
    {
      question: 'What should I gift my girlfriend on her birthday?',
      answer: 'Consider her interests, favorite experiences, and what would make her feel celebrated — from personalized keepsakes to a surprise weekend getaway.',
    },
    {
      question: 'What is a luxury gift for a girlfriend?',
      answer: 'Luxury gifts can include designer jewelry, romantic travel experiences, upscale wellness treatments, or high-end accessories chosen with her personal style in mind.',
    },
    {
      question: 'What are budget-friendly romantic gifts?',
      answer: 'Handwritten letters, photo books, memory jars, custom playlists, and thoughtful homemade gifts show love without needing a big budget.',
    },
    {
      question: 'Are experience gifts better than physical gifts?',
      answer: 'Shared experiences often create stronger memories, while physical gifts offer a daily reminder. The best gifts combine both where possible.',
    },
    {
      question: 'What is the best Valentine\'s Day gift for girlfriend?',
      answer: 'A romantic experience or personalized keepsake paired with her favorite flowers and a thoughtful note is a classic Valentine\'s Day win.',
    },
    {
      question: 'How do I find the right gift for a girlfriend who has everything?',
      answer: 'Choose a gift that highlights a memory, a shared future plan, or a personal interest instead of trying to match what she already owns.',
    },
    {
      question: 'What gift is good for a girlfriend who loves travel?',
      answer: 'Travel-themed gifts such as custom maps, getaway itineraries, travel jewelry, or a surprise trip are perfect for a travel-loving girlfriend.',
    },
    {
      question: 'How can I make a gift feel more personal?',
      answer: 'Add a handwritten message, personalize with names or dates, choose something tied to your shared memories, and wrap it beautifully.',
    },
    {
      question: 'Should I give a practical gift or a romantic gift?',
      answer: 'The best choice depends on her style. Practical gifts can be romantic if they solve a problem she cares about, but emotional gifts usually feel more memorable.',
    },
  ];

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: 'Home', item: 'https://myloveverse.com/' },
      { "@type": "ListItem", position: 2, name: 'Gifts', item: 'https://myloveverse.com/gifts' },
      { "@type": "ListItem", position: 3, name: 'Gifts For Girlfriend', item: 'https://myloveverse.com/gifts/gifts-for-girlfriend' },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: 'Best Gifts For Girlfriend (2026): 101 Romantic, Unique & Luxury Gift Ideas',
    description: 'Discover the best gifts for girlfriend with luxurious, romantic, and personalized ideas to create unforgettable moments. From birthday surprises to luxury keepsakes, this guide covers every occasion.',
    datePublished: '2026-06-01',
    dateModified: '2026-06-12',
    author: { "@type": "Organization", name: 'LoveVerse Editorial Team' },
    publisher: {
      "@type": "Organization",
      name: 'LoveVerse',
      logo: { "@type": "ImageObject", url: 'https://myloveverse.com/logo.png' },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": 'https://myloveverse.com/gifts/gifts-for-girlfriend',
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: 'LoveVerse',
    url: 'https://myloveverse.com',
    logo: 'https://myloveverse.com/logo.png',
    description: 'LoveVerse helps couples find thoughtful gifts, romantic experiences, and meaningful ways to express love.',
  };

  const webpageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: 'Best Gifts For Girlfriend (2026): 101 Romantic, Unique & Luxury Gift Ideas',
    description: 'Discover the best gifts for your girlfriend, from romantic surprises and luxury presents to personalized keepsakes, anniversary gifts, birthday ideas, and unforgettable experiences.',
    url: 'https://myloveverse.com/gifts/gifts-for-girlfriend',
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: 'Home', item: 'https://myloveverse.com/' },
        { "@type": "ListItem", position: 2, name: 'Gifts', item: 'https://myloveverse.com/gifts' },
        { "@type": "ListItem", position: 3, name: 'Gifts For Girlfriend', item: 'https://myloveverse.com/gifts/gifts-for-girlfriend' },
      ],
    },
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: 'Top Romantic Gifts For Girlfriend',
    description: 'Our curated selection of the most romantic gifts for your girlfriend.',
    numberOfItems: topGifts.length,
    itemListElement: topGifts.map((gift, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: gift.title,
      description: gift.description,
    })),
  };

  const imageObjectSchemas = [
    {
      "@context": "https://schema.org",
      "@type": "ImageObject",
      contentUrl: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025835/pexels-pecapslight-7413284_vnqbus.jpg',
      name: 'Best Gifts For Girlfriend Hero Image',
      description: 'Luxury jewelry and romantic gifts for girlfriend displayed on elegant surface.',
      representativeOfPage: true,
    },
    {
      "@context": "https://schema.org",
      "@type": "ImageObject",
      contentUrl: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780945282/chris-karidis-nnzkZNYWHaU-unsplash_d1lduv.jpg',
      name: 'Romantic Destination Paris',
      description: 'Eiffel Tower in Paris, a top romantic destination for couples.',
    },
    {
      "@context": "https://schema.org",
      "@type": "ImageObject",
      contentUrl: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780947431/rumman-amin-6iSZzFMKQbs-unsplash_mxhebc.jpg',
      name: 'Romantic Destination Maldives',
      description: 'Overwater bungalows in Maldives, perfect for a romantic getaway.',
    },
  ];

  return (
    <main className="min-h-screen bg-[#F8F5EF]">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[85vh] flex items-center justify-center px-6">
        <div className="absolute inset-0">
          <SmartImage src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025835/pexels-pecapslight-7413284_vnqbus.jpg" alt="Best gifts for girlfriend hero" fill className="object-cover" priority variant="hero" />
          <div className="absolute inset-0 bg-black/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/30" />
        </div>
        <div className="relative max-w-7xl mx-auto text-center">
          <span className="inline-flex items-center justify-center text-sm uppercase tracking-[0.45em] text-[#C9A96E]">
            LOVEVERSE EDITORIAL
          </span>

          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-[-0.02em] text-white">
            <span className="block">101 Best Gifts For</span>
            <span className="block mt-2 text-[#C9A96E]">Your Girlfriend</span>
          </h1>

          <p className="mt-5 max-w-2xl mx-auto text-base sm:text-lg text-white/80 leading-relaxed">
            A luxe gift guide crafted for romantic moments,
            premium experiences, and thoughtful keepsakes
            that feel cinematic from start to finish.
          </p>

          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-white/60">
            <span>Reviewed by <strong className="text-white/80">LoveVerse Editorial Team</strong></span>
            <span className="w-1 h-1 rounded-full bg-white/30" />
            <span>Updated June 2026</span>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="#featured-gifts" className="inline-block rounded-full px-10 py-4 bg-[#C9A96E] text-[#111111] font-semibold shadow-2xl transition-all duration-500 hover:bg-white hover:-translate-y-0.5">
              Explore Gifts
            </a>
          </div>
        </div>
      </section>

      {/* Luxury Editorial Gallery */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-7xl mb-10">
            <p className={sectionSubtitle}>LOVEVERSE EDITORIAL</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[#111111]">Luxury Collection</h2>
            <p className="mt-4 text-lg text-[#111111]/70">A refined edit of premium gift categories curated for the woman who deserves the extraordinary.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { title: 'Luxury Jewelry', subtitle: 'Timeless elegance and unforgettable sparkle.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025835/pexels-pecapslight-7413284_vnqbus.jpg', href: '/gifts/luxury-romantic-gifts' },
              { title: 'Luxury Travel', subtitle: 'Cinematic escapes designed for two.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780947431/rumman-amin-6iSZzFMKQbs-unsplash_mxhebc.jpg', href: '/travel/romantic-destinations' },
              { title: 'Personalized Keepsakes', subtitle: 'Custom gifts that tell your love story.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781074680/pexels-cup-of-couple-6633075_re3ega.jpg', href: '/gifts/personalized-romantic-gifts' },
              { title: 'Designer Fashion', subtitle: 'Curated style for the modern woman.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998542/cornelia-ng-zZLhoEwGCeM-unsplash_odptvd.jpg', href: '/gifts/luxury-romantic-gifts' },
            ].map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group relative h-[320px] sm:h-[380px] overflow-hidden rounded-[32px] bg-[#111111] shadow-2xl"
                style={{ backgroundImage: `url(${item.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
              >
                <div className="absolute inset-0 bg-black/35 transition duration-700 group-hover:bg-black/45" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <span className="inline-flex rounded-full bg-[#C9A96E]/90 text-[10px] uppercase tracking-[0.3em] text-white px-4 py-2 mb-3">LoveVerse Pick</span>
                  <h3 className="text-3xl font-semibold text-white mt-2">{item.title}</h3>
                  <p className="mt-2 text-sm text-white/70 max-w-xs">{item.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Gifts */}
      <section id="featured-gifts" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F8F5EF]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-7xl">
            <p className={sectionSubtitle}>LOVEVERSE CURATION</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[#111111]">Top Romantic Gifts For Girlfriend</h2>
            <p className="mt-4 text-lg text-[#111111]/70">An editorial layout with alternating content for a premium magazine feel.</p>
          </div>

          <div className="mt-14 space-y-14">
            {topGifts.map((gift, index) => (
              <div key={gift.title} className={`flex flex-col gap-6 lg:items-center lg:gap-10 ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
                <div className="flex-1 overflow-hidden rounded-[36px] bg-[#111111] text-white shadow-2xl">
                  <div className="h-64 bg-[radial-gradient(circle_at_top_left,_rgba(201,169,110,0.2),_transparent_35%),linear-gradient(135deg,_rgba(17,17,17,0.9),_rgba(17,17,17,0.7))] p-8 flex items-end">
                    <div>
                      <span className="text-sm uppercase tracking-[0.35em] text-[#C9A96E]">Signature Gift</span>
                      <h3 className="mt-4 text-3xl font-semibold leading-tight">{gift.title}</h3>
                    </div>
                  </div>
                </div>
                <div className="flex-1 space-y-5 rounded-[32px] bg-white p-8 shadow-xl border border-[#111111]/5">
                  <div className="inline-flex rounded-full bg-[#C9A96E]/10 px-4 py-2 text-sm font-semibold text-[#C9A96E]">Editor's Choice</div>
                  <h3 className="text-2xl font-semibold text-[#111111]">{gift.title}</h3>
                  <p className="text-[#111111]/70 leading-relaxed">{gift.description}</p>
                  <div className="flex flex-wrap gap-3 text-sm text-[#111111]/60">
                    <span className="rounded-full border border-[#111111]/10 px-4 py-2">Thoughtful</span>
                    <span className="rounded-full border border-[#111111]/10 px-4 py-2">Premium</span>
                    <span className="rounded-full border border-[#111111]/10 px-4 py-2">Editor Pick</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gifts For Girlfriend By Occasion */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-7xl">
            <p className={sectionSubtitle}>LOVEVERSE CURATION</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[#111111]">Gifts For Girlfriend By Occasion</h2>
            <p className="mt-4 text-lg text-[#111111]/70">Every celebration deserves a gift that matches the moment. Whether it is her birthday, your anniversary, or a holiday surprise, here are curated ideas for every special occasion.</p>
          </div>

          <div className="mt-10 space-y-8">
            <article className="rounded-[32px] border border-[#111111]/5 bg-white p-8 shadow-sm">
              <h3 className="text-2xl font-semibold text-[#111111]">Birthday Gifts For Girlfriend</h3>
              <p className="mt-4 text-[#111111]/70 leading-relaxed">
                Her birthday is the one day each year when she should feel completely celebrated. The best <Link href="/gifts" className="text-[#C9A96E] underline underline-offset-2">birthday gifts for girlfriend</Link> combine thoughtfulness with a touch of surprise. Consider a curated jewelry box with a note for each piece, a surprise weekend getaway planned around her favourite activities, or a subscription service tailored to her interests — from book deliveries to artisan coffee. If she values experiences, a private cooking class or a hot air balloon ride can create memories far more precious than any material gift. For the sentimental type, a photo book chronicling your year together, paired with a handwritten letter, will remind her how deeply she is loved. The key is to make her feel seen: note what she mentions in passing, and turn those small observations into a birthday she will never forget.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link href="/gifts/anniversary-gifts" className="text-sm text-[#C9A96E] hover:underline">Anniversary Gifts →</Link>
                <Link href="/gifts/valentines-day-gifts" className="text-sm text-[#C9A96E] hover:underline">Valentine's Day Gifts →</Link>
              </div>
            </article>

            <article className="rounded-[32px] border border-[#111111]/5 bg-white p-8 shadow-sm">
              <h3 className="text-2xl font-semibold text-[#111111]">Anniversary Gifts For Girlfriend</h3>
              <p className="mt-4 text-[#111111]/70 leading-relaxed">
                Anniversaries are milestones that deserve recognition. The most memorable <Link href="/gifts/anniversary-gifts" className="text-[#C9A96E] underline underline-offset-2">anniversary gifts for girlfriend</Link> honour the time you have shared while looking ahead to your future together. Traditional anniversary gifts follow a theme by year — paper for the first, cotton for the second, leather for the third — but modern interpretations allow more creative freedom. A star map of the night you first met, a custom-engraved watch with your anniversary date, or a renewal of vows ceremony with a small gathering of close friends can all mark the occasion beautifully. For longer relationships, consider heirloom-quality pieces like a pearl necklace or a gold bracelet that she can pass down. Whatever you choose, include a letter that reflects on your journey and expresses gratitude for the life you are building together.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link href="/gifts/personalized-romantic-gifts" className="text-sm text-[#C9A96E] hover:underline">Personalized Gifts →</Link>
                <Link href="/gifts/luxury-romantic-gifts" className="text-sm text-[#C9A96E] hover:underline">Luxury Gifts →</Link>
              </div>
            </article>

            <article className="rounded-[32px] border border-[#111111]/5 bg-white p-8 shadow-sm">
              <h3 className="text-2xl font-semibold text-[#111111]">Valentine's Day & Christmas Gifts For Girlfriend</h3>
              <p className="mt-4 text-[#111111]/70 leading-relaxed">
                Holiday gifting comes with its own set of expectations. For <Link href="/gifts/valentines-day-gifts" className="text-[#C9A96E] underline underline-offset-2">Valentine's Day gifts for girlfriend</Link>, romance is the centrepiece — think red roses with a meaningful twist, like a preserved rose that lasts a year, paired with a piece of heart-shaped jewellery or a couples' spa day. The presentation matters just as much as the gift itself: a candlelit dinner at home with a trail of rose petals leading to her present creates an unforgettable reveal. For Christmas, warmth and thoughtfulness take precedence. Cozy cashmere blankets, matching his-and-hers pyjama sets, a premium fragrance collection, or a curated box of her favourite treats wrapped in festive packaging all work beautifully. Layered gifting — where one small gift leads to another — adds an element of surprise that holiday mornings are made for.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link href="/gifts/romantic-surprise-box-ideas" className="text-sm text-[#C9A96E] hover:underline">Surprise Box Ideas →</Link>
                <Link href="/gifts/wedding-gifts" className="text-sm text-[#C9A96E] hover:underline">Wedding Gifts →</Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Gifts For Girlfriend By Budget */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F8F5EF]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-7xl">
            <p className={sectionSubtitle}>LOVEVERSE CURATION</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[#111111]">Gifts For Girlfriend By Budget</h2>
            <p className="mt-4 text-lg text-[#111111]/70">Finding the perfect gift is not about how much you spend — it is about how much thought you put in. Here are recommendations across every price range.</p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-[32px] border border-[#111111]/5 bg-white p-8 shadow-sm">
              <span className="inline-flex rounded-full bg-[#C9A96E]/10 px-4 py-2 text-sm font-semibold text-[#C9A96E]">Budget-Friendly</span>
              <h3 className="mt-6 text-2xl font-semibold text-[#111111]">Under ₹1,000 — Thoughtful & Affordable</h3>
              <p className="mt-4 text-[#111111]/70 leading-relaxed">
                Some of the most meaningful gifts cost very little. A handwritten love letter on premium paper, a framed photo from your favourite memory together, a curated Spotify playlist presented as a QR code on a small card, or a jar filled with 365 reasons you love her — one for each day of the year. Browse our <Link href="/gifts/under-1000" className="text-[#C9A96E] underline underline-offset-2">gifts for girlfriend under ₹1000</Link> for more affordable yet deeply personal ideas.
              </p>
              <Link href="/gifts/under-1000" className="mt-4 inline-block text-sm text-[#C9A96E] hover:underline">Browse Under ₹1,000 →</Link>
            </div>

            <div className="rounded-[32px] border border-[#111111]/5 bg-white p-8 shadow-sm">
              <span className="inline-flex rounded-full bg-[#C9A96E]/10 px-4 py-2 text-sm font-semibold text-[#C9A96E]">Mid-Range</span>
              <h3 className="mt-6 text-2xl font-semibold text-[#111111]">Under ₹5,000 — Quality & Meaning</h3>
              <p className="mt-4 text-[#111111]/70 leading-relaxed">
                In this range, you can combine emotional value with lasting quality. Personalised jewellery with her initials, a custom portrait of the two of you, a premium perfume sampler set, a weekend staycation at a boutique hotel, or a professional photoshoot for couples all make excellent gifts. Check our <Link href="/gifts/under-5000" className="text-[#C9A96E] underline underline-offset-2">gifts for girlfriend under ₹5000</Link> collection for more curated options.
              </p>
              <Link href="/gifts/under-5000" className="mt-4 inline-block text-sm text-[#C9A96E] hover:underline">Browse Under ₹5,000 →</Link>
            </div>

            <div className="rounded-[32px] border border-[#111111]/5 bg-white p-8 shadow-sm">
              <span className="inline-flex rounded-full bg-[#C9A96E]/10 px-4 py-2 text-sm font-semibold text-[#C9A96E]">Premium</span>
              <h3 className="mt-6 text-2xl font-semibold text-[#111111]">Under ₹10,000 — Luxurious & Memorable</h3>
              <p className="mt-4 text-[#111111]/70 leading-relaxed">
                At this level, you are investing in pieces that create lasting memories. Designer accessories from trusted brands, a couples' spa package at a five-star hotel, a weekend getaway to a nearby luxury resort, or a custom-made piece of art that captures your relationship story. Explore our <Link href="/gifts/under-10000" className="text-[#C9A96E] underline underline-offset-2">gifts for girlfriend under ₹10000</Link> selection for premium recommendations.
              </p>
              <Link href="/gifts/under-10000" className="mt-4 inline-block text-sm text-[#C9A96E] hover:underline">Browse Under ₹10,000 →</Link>
            </div>

            <div className="rounded-[32px] border border-[#111111]/5 bg-white p-8 shadow-sm">
              <span className="inline-flex rounded-full bg-[#C9A96E]/10 px-4 py-2 text-sm font-semibold text-[#C9A96E]">Luxury</span>
              <h3 className="mt-6 text-2xl font-semibold text-[#111111]">Premium Luxury — No Budget Limits</h3>
              <p className="mt-4 text-[#111111]/70 leading-relaxed">
                When only the finest will do, <Link href="/gifts/luxury-romantic-gifts" className="text-[#C9A96E] underline underline-offset-2">luxury gifts for girlfriend</Link> include diamond jewellery, designer handbags, first-class international travel, exclusive watch collections, and bespoke experiences. Think a private dinner on a Maldives sandbank, a week in a Santorini cliffside suite, or a custom-designed engagement ring. These gifts are about creating once-in-a-lifetime moments that transcend ordinary gifting.
              </p>
              <Link href="/gifts/luxury-romantic-gifts" className="mt-4 inline-block text-sm text-[#C9A96E] hover:underline">Explore Luxury Gifts →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Personalized Gifts For Girlfriend */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-7xl">
            <p className={sectionSubtitle}>LOVEVERSE CURATION</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[#111111]">Personalized Gifts For Girlfriend</h2>
            <p className="mt-4 text-lg text-[#111111]/70">Custom gifts carry an emotional weight that store-bought items can never match. When you personalise a gift, you are saying &ldquo;I thought about you specifically.&rdquo; These are the best <Link href="/gifts/personalized-romantic-gifts" className="text-[#C9A96E] underline underline-offset-2">personalized gifts for girlfriend</Link> that combine creativity with lasting sentimental value.</p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <article className="rounded-[32px] border border-[#111111]/5 bg-white p-8 shadow-sm">
              <h3 className="text-2xl font-semibold text-[#111111]">Custom Jewellery & Accessories</h3>
              <p className="mt-4 text-[#111111]/70 leading-relaxed">
                Nothing says &ldquo;you are special&rdquo; quite like a piece of jewellery made just for her. Initial necklaces, coordinate bracelets engraved with the spot where you first met, rings with your birthstones side by side, and custom-engraved watches with a private message on the back are all timeless options. Personalised jewellery becomes a daily reminder of your connection — something she can wear and feel close to you no matter where she is. Many artisans now offer hand-stamped metal, custom calligraphy engraving, and even fingerprint jewellery that captures a unique imprint of your love.
              </p>
            </article>
            <article className="rounded-[32px] border border-[#111111]/5 bg-white p-8 shadow-sm">
              <h3 className="text-2xl font-semibold text-[#111111]">Custom Art & Home Décor</h3>
              <p className="mt-4 text-[#111111]/70 leading-relaxed">
                Turn your relationship into art. Custom star maps showing the alignment on the night you became a couple, illustrated portraits of the two of you in your favourite style, personalised map prints marking where you met, and custom neon signs with her name or your couple motto all make stunning home décor gifts. For the ultimate personal touch, commission a local artist to paint a scene from your most cherished memory — your first date location, the place you said &ldquo;I love you,&rdquo; or the spot where you proposed. These pieces become the most treasured items in your home.
              </p>
            </article>
            <article className="rounded-[32px] border border-[#111111]/5 bg-white p-8 shadow-sm">
              <h3 className="text-2xl font-semibold text-[#111111]">Memory & Experience Books</h3>
              <p className="mt-4 text-[#111111]/70 leading-relaxed">
                A custom-made book that tells your love story is a gift she will return to again and again. Photo books with captions that narrate your journey, &ldquo;open when&rdquo; letter sets for different moods and occasions, memory jars filled with handwritten notes from friends and family, and adventure books where you plan 50 future dates together are all deeply romantic. These <Link href="/gifts/personalized-romantic-gifts" className="text-[#C9A96E] underline underline-offset-2">custom gifts for girlfriend</Link> capture the essence of your relationship in a tangible, beautiful format that no store-bought item can replicate.
              </p>
            </article>
            <article className="rounded-[32px] border border-[#111111]/5 bg-white p-8 shadow-sm">
              <h3 className="text-2xl font-semibold text-[#111111]">Subscription & Experience Personalisation</h3>
              <p className="mt-4 text-[#111111]/70 leading-relaxed">
                Personalisation is not limited to physical items. Curate a subscription box delivered monthly with items that reflect her taste — from artisan chocolates and hand-poured candles to books and skincare. Plan a personalised experience day where every hour is tailored to her preferences: breakfast at her favourite café, a visit to the gallery she has been wanting to see, a picnic in the park where you had your first date, and dinner at the restaurant where she ordered dessert first. The thought behind each detail makes the gift unforgettable.
              </p>
            </article>
          </div>
          <div className="mt-8 text-center">
            <Link href="/gifts/personalized-romantic-gifts" className="inline-block rounded-full px-10 py-4 bg-[#C9A96E] text-[#111111] font-semibold shadow-xl transition-all duration-300 hover:bg-[#111111] hover:text-white">
              Browse All Personalized Gifts
            </Link>
          </div>
        </div>
      </section>

      {/* Luxury Gifts (with enhanced content) */}
      <section id="luxury-gifts" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#111111] text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(201,169,110,0.12),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.05),transparent_30%)]" />
        <div className="relative max-w-7xl mx-auto">
          <div className="max-w-7xl">
            <p className={sectionSubtitle}>LOVEVERSE CURATION</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.03em]">Luxury Gifts For Girlfriend</h2>
            <p className="mt-4 text-lg text-white/60">For the woman who appreciates the finest things in life, these <Link href="/gifts/luxury-romantic-gifts" className="text-[#C9A96E] underline underline-offset-2">luxury gifts for girlfriend</Link> combine exclusivity, craftsmanship, and unforgettable presentation. Whether you are celebrating a milestone anniversary, a promotion, or simply want to show her how much she means to you, these premium categories deliver an experience as extraordinary as she is.</p>
          </div>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {luxuryOptions.map((option) => (
              <div key={option.category} className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl shadow-2xl">
                <h3 className="text-xl font-semibold text-[#C9A96E] mb-4">{option.category}</h3>
                <ul className="space-y-3 text-sm text-white/70">
                  {option.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-3">
                      <span className="mt-1.5 inline-flex h-2 w-2 rounded-full bg-[#C9A96E]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-10 max-w-7xl text-white/60 text-sm leading-relaxed">
            <p><strong className="text-white/80">Designer gifts for girlfriend</strong> go beyond price tags — they represent a commitment to quality and taste. From Maison de l&rsquo;Amour diamond collections to private villa escapes in Santorini, each gift in this category is selected for its ability to create a moment of pure, unfiltered joy. Luxury gifting is not about excess; it is about choosing something that reflects her unique spirit and the depth of your appreciation for her.</p>
          </div>
        </div>
      </section>

      {/* Romantic Destinations */}
      <section id="romantic-destinations" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F8F5EF]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-7xl">
            <p className={sectionSubtitle}>LOVEVERSE CURATION</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[#111111]">Romantic Destinations</h2>
            <p className="mt-4 text-lg text-[#111111]/70">Image-rich destination cards designed for premium travel inspiration.</p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {romanticDestinations.map((destination) => (
              <Link
                key={destination.label}
                href={`/travel/${destination.label.toLowerCase()}`}
                className="group relative h-[260px] md:h-[380px] overflow-hidden rounded-[32px] bg-[#111111] text-white shadow-2xl"
                style={{ backgroundImage: `url(${destination.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
              >
                <div className="absolute inset-0 bg-black/35 transition duration-500 group-hover:bg-black/45" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/80 backdrop-blur-md">Destination</span>
                  <h3 className="mt-3 text-3xl font-semibold">{destination.label}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Love Stories */}
      <section id="loveverse-stories" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-7xl">
            <p className={sectionSubtitle}>LOVEVERSE CURATION</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[#111111]">LoveVerse Stories</h2>
            <p className="mt-4 text-lg text-[#111111]/70">Bold, cinematic stories with a luxury editorial feel.</p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {realLoveStoryCards.map((story) => (
              <Link
                key={story.slug}
                href={`/love-stories/${story.slug}`}
                className="group relative overflow-hidden rounded-[50px] bg-[#111111] shadow-2xl transition-transform duration-500 hover:scale-105"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(201,169,110,0.2),transparent_25%),linear-gradient(180deg,rgba(17,17,17,0.4),rgba(17,17,17,0.9))]" />
                <div className="absolute inset-0 bg-cover bg-center opacity-70" style={{ backgroundImage: `url(${story.image})` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                <div className="relative flex h-[350px] md:h-[500px] flex-col justify-end p-8 text-white">
                  <span className="text-sm uppercase tracking-[0.35em] text-[#C9A96E]/80 mb-3">Real Love Story</span>
                  <h3 className="text-3xl font-semibold leading-tight mb-4">{story.title}</h3>
                  <p className="max-w-xs text-sm text-white/80">{story.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Guide */}
      <section className="py-20 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#F8F5EF]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-7xl">
            <p className={sectionSubtitle}>LOVEVERSE CURATION</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[#111111]">Perfect Gifts For Your Girlfriend: An Exhaustive Guide</h2>
            <p className="mt-4 text-lg text-[#111111]/70">A luxury editorial guide to help you choose thoughtful, memorable gifts with premium presentation and emotional impact.</p>
          </div>

          <div className="mt-12 grid gap-10">
            <article className="grid gap-6 lg:grid-cols-[1fr_0.9fr] items-center rounded-[32px] border border-[#111111]/5 bg-white p-8 shadow-sm">
              <div className="overflow-hidden rounded-[28px] bg-[url('https://res.cloudinary.com/dsxxjksi2/image/upload/v1781074680/pexels-shameel-mukkath-3421394-11196806_ahe1hb.jpg')] bg-cover bg-center h-72" />
              <div>
                <h3 className="text-2xl font-semibold text-[#111111]">What Makes a Gift Truly Memorable?</h3>
                <p className="mt-4 text-[#111111]/70">Relevance, thoughtfulness, and presentation turn an item into a moment. Gifts that reflect her interests and your shared story feel far more luxurious than anything generic.</p>
                <ul className="mt-6 space-y-3 text-[#111111]/70">
                  <li><strong>Relevance:</strong> Choose something that fits her lifestyle and taste.</li>
                  <li><strong>Thoughtfulness:</strong> Add personal details like an inside joke, special date, or favorite scent.</li>
                  <li><strong>Presentation:</strong> Use layered wrapping, hand-written notes, or a dramatic reveal to elevate the moment.</li>
                </ul>
              </div>
            </article>

            <article className="grid gap-6 lg:grid-cols-[0.9fr_1fr] items-center rounded-[32px] border border-[#111111]/5 bg-white p-8 shadow-sm">
              <div className="overflow-hidden rounded-[28px] bg-[url('https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025831/pexels-harold-robles-21433282-13340660_nw8ips.jpg')] bg-cover bg-center h-72" />
              <div>
                <h3 className="text-2xl font-semibold text-[#111111]">How To Choose With Confidence</h3>
                <p className="mt-4 text-[#111111]/70">Start with her personality, the occasion, and your budget. Then build a gift that feels meaningful and well-matched to what she loves.</p>
                <ol className="mt-6 space-y-3 text-[#111111]/70">
                  <li><strong>Observe:</strong> Note the brands, styles, and experiences she mentions.</li>
                  <li><strong>Define the occasion:</strong> Choose keepsakes for milestones, playful items for casual celebrations.</li>
                  <li><strong>Set a budget:</strong> Creativity beats overspending every time.</li>
                  <li><strong>Personalize:</strong> Add initials, dates, or a private message.</li>
                  <li><strong>Plan the reveal:</strong> Timing and delivery can make the gift feel cinematic.</li>
                </ol>
              </div>
            </article>

            <article className="grid gap-6 lg:grid-cols-[1fr_0.9fr] items-center rounded-[32px] border border-[#111111]/5 bg-white p-8 shadow-sm">
              <div className="overflow-hidden rounded-[28px] bg-[url('https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025827/pexels-perfect-shutters-1353567885-30250930_t6zh8x.jpg')] bg-cover bg-center h-72" />
              <div>
                <h3 className="text-2xl font-semibold text-[#111111]">Experience Gifts That Create Memories</h3>
                <p className="mt-4 text-[#111111]/70">Shared moments often become the most treasured gifts. Choose experiences that suit her mood and your relationship's rhythm.</p>
                <ul className="mt-6 space-y-3 text-[#111111]/70">
                  <li><strong>Weekend getaway:</strong> Curate time away with intention and luxury.</li>
                  <li><strong>Classes together:</strong> Cooking, dancing, or art lessons create a meaningful shared memory.</li>
                  <li><strong>Private experiences:</strong> Private dinners, photo sessions, or surprise days feel indulgent and thoughtful.</li>
                  <li><strong>Surprise day:</strong> Plan small, beautifully composed moments over an entire day.</li>
                </ul>
              </div>
            </article>

            <article className="grid gap-6 lg:grid-cols-[0.9fr_1fr] items-center rounded-[32px] border border-[#111111]/5 bg-white p-8 shadow-sm">
              <div className="overflow-hidden rounded-[28px] bg-[url('https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998539/tamara-bellis-IwVRO3TLjLc-unsplash_pwbrfa.jpg')] bg-cover bg-center h-72" />
              <div>
                <h3 className="text-2xl font-semibold text-[#111111]">Presentation Ideas That Elevate Any Gift</h3>
                <p className="mt-4 text-[#111111]/70">Packaging and reveal can lift even a simple present into a luxury experience.</p>
                <ul className="mt-6 space-y-3 text-[#111111]/70">
                  <li><strong>Layered unwrapping:</strong> Use nested boxes or a multi-step reveal.</li>
                  <li><strong>Themed gift sets:</strong> Curate a box around a mood like relaxation or adventure.</li>
                  <li><strong>Personal touches:</strong> Add a handwritten note, sprig of flowers, or custom playlist.</li>
                </ul>
              </div>
            </article>

            <article className="grid gap-6 lg:grid-cols-[1fr_0.9fr] items-center rounded-[32px] border border-[#111111]/5 bg-white p-8 shadow-sm">
              <div className="overflow-hidden rounded-[28px] bg-[url('https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998542/harper-sunday-uRuF9ABj0NY-unsplash_lzjp6i.jpg')] bg-cover bg-center h-72" />
              <div>
                <h3 className="text-2xl font-semibold text-[#111111]">Budget & Sustainable Gifts That Still Feel Premium</h3>
                <p className="mt-4 text-[#111111]/70">Luxury is as much about intention as it is about price. Thoughtful budget and ethical choices can feel truly special.</p>
                <ul className="mt-6 space-y-3 text-[#111111]/70">
                  <li><strong>Under ₹2,500:</strong> Personalized notes, framed photos, or curated small keepsakes.</li>
                  <li><strong>Mid-range:</strong> Jewelry, experience vouchers, and premium self-care gifts.</li>
                  <li><strong>Luxury:</strong> Designer accessories, destination experiences, and heirloom-quality pieces.</li>
                  <li><strong>Sustainable options:</strong> Recycled, upcycled, or experience-based gifts that reduce waste.</li>
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* FAQ - Apple style */}
      <section id="faqs" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14">
            <p className={sectionSubtitle}>LOVEVERSE CURATION</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[#111111]">Frequently Asked Questions</h2>
          </div>

          <div className="divide-y divide-[#111111]/10">
            {faqs.map((faq, index) => (
              <details key={index} className="group py-6">
                <summary className="cursor-pointer text-lg font-semibold text-[#111111] list-none flex items-center justify-between">
                  {faq.question}
                  <span className="ml-4 text-2xl text-[#C9A96E] transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <div className="mt-4 text-[#111111]/70 text-sm leading-relaxed transition-all duration-300 pr-8">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#111111] text-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready To Create A Memory She'll Never Forget?
          </h2>
          <p className="text-lg text-white/60 mb-8">
            Choose a stunning gift that feels thoughtful, luxurious, and entirely her own. Start exploring premium ideas designed to make her feel deeply seen.
          </p>
          <Link
            href="/gifts"
            className="inline-block rounded-full px-10 py-5 bg-[#C9A96E] text-[#111111] font-bold shadow-2xl transition-transform duration-300 hover:scale-105"
          >
            Explore All Gift Categories
          </Link>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webpageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      {imageObjectSchemas.map((schema, i) => (
        <script key={`img-${i}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
    </main>
  );
}