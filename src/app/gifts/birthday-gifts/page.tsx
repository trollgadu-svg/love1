import { Metadata } from 'next'
import { getSEOTitle } from '@/lib/seo-utils';;
import Link from 'next/link';
import { SmartImage } from '@/components/ui/SmartImage';
import { ArrowRight, Gift, Heart, Sparkles } from 'lucide-react';

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Best Birthday Gifts (2026) | Romantic Ideas | LoveVerse",
  description: 'Discover the best birthday gifts for girlfriend, boyfriend, wife, and husband. From luxury experiences to personalized keepsakes and surprise ideas curated by LoveVerse.',
  keywords: [
    "birthday gifts",
    "birthday gifts for girlfriend",
    "birthday gifts for boyfriend",
    "birthday gifts for wife",
    "birthday gifts for husband",
    "romantic birthday gifts",
    "luxury birthday gifts",
    "personalized birthday gifts",
    "birthday surprise ideas",
    "meaningful birthday gifts",
    "unique birthday gifts",
    "birthday gifts for her",
    "birthday gifts for him",
    "birthday gift ideas",
    "birthday presents",
    "birthday gifts under 500",
    "birthday gifts under 1000",
    "birthday gifts under 2000",
    "best birthday gifts 2026"
  ],
  openGraph: {
    title: 'Birthday Gifts That Celebrate Your Love Story | LoveVerse',
    description: 'Make their birthday unforgettable with luxury romantic gifts curated for the one you love. Discover personalized, experience, and surprise birthday ideas.',
    url: 'https://myloveverse.com/gifts/birthday-gifts',
    siteName: 'LoveVerse',
    images: [{ url: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781116421/arjun-mj-UEeiZeKFlks-unsplash_ymdfow.jpg', width: 1200, height: 630, alt: 'Best Birthday Gifts 2026 - LoveVerse' }],
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Birthday Gifts That Celebrate Your Love Story | LoveVerse',
    description: 'Luxury, personalized, and surprise birthday gifts for the one you love.',
    images: ['https://res.cloudinary.com/dsxxjksi2/image/upload/v1781116421/arjun-mj-UEeiZeKFlks-unsplash_ymdfow.jpg'],
  },
  alternates: { canonical: 'https://myloveverse.com/gifts/birthday-gifts' },
};

const images = {
  hero: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781116421/arjun-mj-UEeiZeKFlks-unsplash_ymdfow.jpg',
  img1: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998539/tamara-bellis-IwVRO3TLjLc-unsplash_pwbrfa.jpg',
  img2: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998542/harper-sunday-uRuF9ABj0NY-unsplash_lzjp6i.jpg',
  img3: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998538/maddi-bazzocco-lk7s8i5NdqE-unsplash_b8w2ee.jpg',
  img4: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998537/nexaro-studio-FgTgTAyCgwQ-unsplash_adq5en.jpg',
  img5: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998539/carlos-esteves-1MWbwTaeJIA-unsplash_egsyva.jpg',
  birthdayCake: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780932093/lon-christensen-GVGBs3oN6pg-unsplash_tajr7i.jpg',
  surprise: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998545/jonathan-borba-HB0bE23amYY-unsplash_fez7dy.jpg',
};

const SectionDivider = () => (
  <div className="mx-auto my-16 flex items-center justify-center gap-4 text-rose-300 text-sm uppercase tracking-[0.45em]">
    <span className="inline-block h-px w-16 bg-rose-200" />
    <span>♥</span>
    <span className="inline-block h-px w-16 bg-rose-200" />
  </div>
);

export default function BirthdayGiftsPage() {
  const faqs = [
    { question: 'What is the best birthday gift for a girlfriend?', answer: 'The best birthday gift for your girlfriend combines thoughtfulness with personalization. A curated jewelry piece, a surprise experience tied to a shared memory, or a custom keepsake like a love story book often creates the most romantic impact.' },
    { question: 'What is the best birthday gift for a boyfriend?', answer: 'The best birthday gift for your boyfriend reflects his passions while feeling personal. A luxury accessory, a curated experience like a private whiskey tasting, or a personalized keepsake connected to your relationship works beautifully.' },
    { question: 'How can I surprise my partner on their birthday?', answer: 'Plan a multi-layered reveal: start with a heartfelt note in the morning, gift a meaningful keepsake at the main moment, and end with a shared experience. The element of surprise boosts the emotional impact significantly.' },
    { question: 'What are romantic birthday gift ideas on a budget?', answer: 'Romantic budget-friendly birthday gifts include a hand-written love letter, a curated playlist, a DIY memory jar, a planned picnic at a meaningful location, or a personalized photo album.' },
    { question: 'What makes a birthday gift feel luxurious?', answer: 'A luxury birthday gift feels refined through premium presentation, quality materials, and emotional personalization. Elegant packaging, a meaningful note, and an experience element elevate any gift.' },
    { question: 'How do I choose a birthday gift for someone who has everything?', answer: 'Focus on experiences and memories rather than objects. A surprise weekend getaway, a custom star map with your special date, a hot air balloon ride, or a private chef dinner creates lasting memories.' },
    { question: 'What are the best personalized birthday gifts?', answer: 'Personalized birthday gifts include engraved jewelry, custom artwork of a meaningful location, a love story book, a custom song, coordinates necklace, or a personalized photo album filled with your journey together.' },
    { question: 'How can I make a simple birthday gift feel more romantic?', answer: 'Presentation transforms any gift. Use premium wrapping, add a heartfelt handwritten letter, pair the gift with a romantic experience, and include small meaningful touches like their favorite flowers or a playlist.' },
    { question: 'What birthday gift makes a woman feel special?', answer: 'A gift that shows you listen — something connected to a story she told you, a detail she mentioned months ago, or a dream she shared. Pair a quality keepsake with a letter that explains why you chose it.' },
    { question: 'What birthday gift makes a man feel appreciated?', answer: 'Men feel appreciated when a gift reflects understanding. A premium accessory he wouldn\'t buy himself, an adventure experience, or a practical luxury item paired with a sincere note communicates deep appreciation.' },
    { question: 'What are the best birthday gifts for a wife?', answer: 'The best birthday gifts for a wife combine romance with thoughtfulness. Luxury jewelry, personalized keepsakes, surprise weekend getaways, and curated experience gifts create unforgettable celebrations that show deep appreciation and love.' },
    { question: 'What are the best birthday gifts for a husband?', answer: 'The best birthday gifts for a husband focus on his passions and personality. Premium accessories, adventure experiences, personalized keepsakes, and luxury gadgets that he wouldn\'t buy himself make the most impact.' },
    { question: 'What are luxury birthday gifts?', answer: 'Luxury birthday gifts include designer jewelry, premium watches, high-end experiences like private dining or hot air balloon rides, custom artwork, and curated surprise boxes with premium products and personalized touches.' },
    { question: 'What are personalized birthday gifts?', answer: 'Personalized birthday gifts are customized items that reflect your unique relationship. Popular options include engraved jewelry, custom star maps, love story books, personalized photo albums, coordinate necklaces, and custom couple portraits.' },
    { question: 'What are birthday gifts under ₹1000?', answer: 'Birthday gifts under ₹1000 include personalized photo frames, custom mugs, handwritten love letter sets, small jewelry pieces, memory jars, and curated playlists. These thoughtful options prove that meaningful gifts don\'t need a big budget.' },
    { question: 'How can I surprise my girlfriend on her birthday?', answer: 'Surprise your girlfriend with a multi-layered celebration: a morning love note, a personalized keepsake gift, a planned romantic dinner or experience, and a heartfelt letter. Adding elements like flowers, her favorite music, and a memory-filled setting amplifies the surprise.' },
    { question: 'How can I surprise my boyfriend on his birthday?', answer: 'Surprise your boyfriend with experiences tied to his interests — a planned adventure day, tickets to an event he loves, a curated gift box with his favorite items, or a surprise gathering with close friends. Pair it with a personalized gift for lasting impact.' },
    { question: 'What is a meaningful birthday gift?', answer: 'A meaningful birthday gift connects to your shared story and shows deep understanding. Examples include a custom star map of a significant date, a love letter collection, a memory book of your journey together, or an experience that revisits where you first met.' },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': 'https://myloveverse.com/gifts/birthday-gifts', url: 'https://myloveverse.com/gifts/birthday-gifts', name: 'Best Birthday Gifts (2026) | LoveVerse', description: 'Discover romantic birthday gifts for her and him. Luxury, personalized, and surprise gift ideas curated by LoveVerse.', inLanguage: 'en-US' },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://myloveverse.com/' }, { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://myloveverse.com/gifts' }, { '@type': 'ListItem', position: 3, name: 'Birthday Gifts', item: 'https://myloveverse.com/gifts/birthday-gifts' }] },
      { '@type': 'FAQPage', mainEntity: faqs.map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) },
      {
        '@type': 'ItemList',
        name: 'Best Birthday Gifts',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Personalized Photo Album' },
          { '@type': 'ListItem', position: 2, name: 'Custom Star Map' },
          { '@type': 'ListItem', position: 3, name: 'Luxury Jewelry' },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#faf7f2]">
      {/* HERO */}
      <section className="relative isolate overflow-hidden min-h-screen flex items-center">
        <div className="absolute inset-0 -z-10">
          <SmartImage src={images.hero} alt="Luxury birthday gift arrangements" fill className="object-cover" priority
          variant="hero"
        />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs sm:text-sm uppercase tracking-[0.4em] text-rose-300 mb-6">LoveVerse Curated 2026</p>
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
            Birthday Gifts
            <span className="block mt-2">For Your Forever Person</span>
          </h1>
          <p className="mt-8 text-base sm:text-lg md:text-xl text-rose-100 max-w-5xl mx-auto leading-relaxed">
            Discover the best birthday gifts for girlfriend, boyfriend,
            wife and husband. Explore personalized birthday gifts,
            luxury birthday presents, surprise gift ideas and meaningful
            birthday experiences curated by LoveVerse.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <Link href="#gift-guides" className="inline-flex items-center justify-center rounded-full bg-white px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-rose-700 shadow-lg shadow-rose-500/20 transition-all hover:bg-rose-50 hover:shadow-xl hover:-translate-y-0.5 w-full sm:w-auto">
              Explore Birthday Gifts <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link href="/gifts" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-white transition-all hover:bg-white/20 hover:border-white/50 w-full sm:w-auto">
              All Gift Guides
            </Link>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* FEATURED COLLECTIONS */}
      <section id="gift-guides" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-rose-600">Curated Collections</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Birthday Gifts By Recipient</h2>
            <p className="text-gray-600 mt-4 max-w-7xl mx-auto">Choose the perfect birthday gift for the one you love.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {[
              { title: 'Birthday Gifts For Her', desc: 'Romantic, personalized, and luxury birthday gifts for the woman you love', href: '/gifts/gifts-for-girlfriend', tag: 'Most Popular', image: images.img1 },
              { title: 'Birthday Gifts For Him', desc: 'Thoughtful, unique birthday gifts to make him feel celebrated', href: '/gifts/gifts-for-boyfriend', tag: 'Trending', image: images.img2 },
              { title: 'Surprise Birthday Ideas', desc: 'Create an unforgettable surprise birthday experience', href: '/gifts/romantic-surprise-box-ideas', tag: 'Editor\'s Pick', image: images.img4 },
              { title: 'Luxury Birthday Gifts', desc: 'Premium high-end gifts for milestone birthdays', href: '/gifts/luxury-romantic-gifts', tag: 'Luxury', image: images.birthdayCake },
            ].map((cat, i) => (
              <Link key={i} href={cat.href} className="group block rounded-[32px] overflow-hidden bg-white shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                <div className="relative aspect-[4/5] sm:aspect-[4/3] overflow-hidden">
                  <SmartImage src={cat.image} alt={cat.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110"
          variant="card"
        />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 lg:p-8">
                    <span className="inline-block text-xs uppercase tracking-[0.2em] text-rose-300 bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full mb-3">{cat.tag}</span>
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white">{cat.title}</h3>
                    <p className="text-sm text-rose-100 mt-2 line-clamp-2">{cat.desc}</p>
                    <div className="mt-4 text-white font-semibold text-sm inline-flex items-center gap-2 group-hover:gap-3 transition-all">Explore <ArrowRight className="h-4 w-4" /></div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* BUDGET SECTION */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#f8f3ee]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-rose-500">By Budget</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Birthday Gifts For Every Budget</h2>
            <p className="text-gray-600 max-w-7xl mx-auto mt-4">Find the perfect birthday gift within your budget, from thoughtful affordable options to premium luxury selections.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {[
              { title: 'Under ₹500', chip1: 'Thoughtful', chip2: 'Affordable', chip3: 'Sweet', href: '/gifts/under-500' },
              { title: 'Under ₹1,000', chip1: 'Charming', chip2: 'Thoughtful', chip3: 'Romantic', href: '/gifts/under-1000' },
              { title: 'Under ₹2,000', chip1: 'Premium', chip2: 'Classy', chip3: 'Meaningful', href: '/gifts/under-2000' },
              { title: 'Under ₹5,000', chip1: 'Luxury', chip2: 'Elegant', chip3: 'Impressive', href: '/gifts/under-5000' },
              { title: 'Under ₹10,000', chip1: 'Designer', chip2: 'Premium', chip3: 'Exclusive', href: '/gifts/under-10000' },
            ].map((item, i) => (
              <Link key={i} href={item.href} className="group block rounded-3xl bg-zinc-900 p-5 sm:p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 border border-rose-900/30 hover:border-rose-500/50">
                <p className="text-xs uppercase tracking-[0.2em] text-rose-400 mb-1">Budget</p>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">{item.title}</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-rose-300 bg-rose-900/30 border border-rose-700/30 px-3 py-1.5 rounded-full">{item.chip1}</span>
                  <span className="text-xs font-semibold uppercase tracking-wide text-rose-300 bg-rose-900/30 border border-rose-700/30 px-3 py-1.5 rounded-full">{item.chip2}</span>
                  <span className="text-xs font-semibold uppercase tracking-wide text-rose-300 bg-rose-900/30 border border-rose-700/30 px-3 py-1.5 rounded-full">{item.chip3}</span>
                </div>
                <div className="mt-6 text-rose-400 font-semibold text-sm inline-flex items-center gap-2 group-hover:gap-3 transition-all">See options <ArrowRight className="h-4 w-4" /></div>
              </Link>
            ))}
          </div>
          {/* BUDGET SEO CONTENT */}
          <div className="mt-12 max-w-7xl mx-auto prose prose-rose prose-lg">
            <h2>Birthday Gifts Under ₹500</h2>
            <p>
              Affordable birthday gifts can still feel thoughtful and romantic.
              Handwritten letters, custom photo prints and memory jars are popular options.
            </p>

            <h2>Birthday Gifts Under ₹1000</h2>
            <p>
              At this budget you can find personalized gifts,
              couple accessories and unique keepsakes.
            </p>

            <h2>Birthday Gifts Under ₹2000</h2>
            <p>
              Premium personalized gifts, surprise boxes,
              and experience-based gifts become available.
            </p>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* EDITORIAL CONTENT */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#fffdf9]">
        <div className="max-w-7xl mx-auto prose prose-rose prose-lg">
          <h2>How To Choose The Perfect Birthday Gift</h2>
          <p>A birthday is more than a celebration — it is an opportunity to show how deeply you know and love someone. The best birthday gifts feel chosen with intention, presented with care, and tied to your unique story together.</p>
          
          <h3>Listen for the clues they leave</h3>
          <p>Your partner drops hints throughout the year — a restaurant they want to try, a book they mentioned, a dream they shared. The most romantic birthday gifts connect to these unscripted moments. When you choose a gift based on something they casually mentioned months ago, it shows you listen on a deeper level.</p>
          
          <h3>Match the gift to their personality</h3>
          <p>For the sentimental partner, choose a personalized keepsake or a memory-driven gift. For the adventurer, plan an experience or a surprise getaway. For the luxury lover, select a premium item with elegant presentation. The best birthday gifts reflect who they are, not just what they need.</p>
          
          <h3>Create a complete birthday experience</h3>
          <p>The most unforgettable birthdays combine multiple thoughtful layers. A morning surprise, a midday keepsake, an evening experience, and a heartfelt letter woven throughout the day. This multi-sensory approach makes them feel celebrated from dawn until midnight.</p>
          
          <h3>Pair gifts with meaningful moments</h3>
          <p>A luxury gift becomes unforgettable when paired with a shared experience. A custom piece of jewelry revealed during a private dinner, a surprise trip tied to a memory, or a love letter presented with a curated playlist — these combinations create the kind of birthdays love stories are made of.</p>

          <h2>Birthday Gifts For Girlfriend</h2>
          <p>
            Looking for the perfect birthday gift for your girlfriend?
            Personalized keepsakes, romantic surprise boxes, custom jewelry,
            experience gifts and memory books remain some of the most meaningful choices.
          </p>

          <h2>Birthday Gifts For Boyfriend</h2>
          <p>
            The best birthday gifts for boyfriends combine personality,
            adventure and emotional connection. Consider luxury accessories,
            experience gifts and personalized keepsakes.
          </p>

          <h2>Birthday Gifts For Wife</h2>
          <p>
            Celebrate your wife with thoughtful birthday gifts that
            show appreciation and love. Luxury experiences,
            custom jewelry and romantic surprises create unforgettable memories.
          </p>

          <h2>Birthday Gifts For Husband</h2>
          <p>
            Birthday gifts for husbands should feel personal,
            thoughtful and meaningful. Shared experiences,
            premium accessories and memory-driven gifts work especially well.
          </p>

          <h2>25 Best Birthday Gift Ideas</h2>

          <ul>
            <li>Personalized Photo Album</li>
            <li>Custom Star Map</li>
            <li>Love Letter Box</li>
            <li>Memory Scrapbook</li>
            <li>Luxury Watch</li>
            <li>Custom Jewelry</li>
            <li>Weekend Getaway</li>
            <li>Spa Experience</li>
            <li>Couple Adventure Experience</li>
            <li>Romantic Dinner Date</li>
            <li>Personalized Music Plaque</li>
            <li>Photo Frame Collage</li>
            <li>Custom Couple Portrait</li>
            <li>Luxury Perfume</li>
            <li>Matching Bracelets</li>
            <li>Personalized Wallet</li>
            <li>Message Jar</li>
            <li>Chocolate Gift Box</li>
            <li>Love Story Book</li>
            <li>Birthday Surprise Box</li>
            <li>Engraved Necklace</li>
            <li>Adventure Trip</li>
            <li>Luxury Handbag</li>
            <li>Gaming Accessories</li>
            <li>Couple Experience Voucher</li>
          </ul>
        </div>
      </section>

      <SectionDivider />

      {/* OCCASION INTERLINKS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#f8f3ee]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-rose-600">Gift Ideas By Occasion</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Explore More Gift Guides</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              { title: 'Anniversary Gifts', href: '/gifts/anniversary-gifts' },
              { title: 'Christmas Gifts', href: '/gifts/christmas-gifts' },
              { title: 'Valentine Gifts', href: '/gifts/valentines-day-gifts' },
              { title: 'Wedding Gifts', href: '/gifts/wedding-gifts' },
              { title: 'Proposal Gifts', href: '/gifts/proposal-gifts' },
              { title: 'Apology Gifts', href: '/gifts/apology-gifts' },
              { title: 'Long Distance Gifts', href: '/gifts/long-distance-gifts' },
              { title: 'Soulmate Gifts', href: '/gifts/soulmate-gifts' },
              { title: 'Gifts For Her', href: '/gifts/gifts-for-girlfriend' },
              { title: 'Gifts For Him', href: '/gifts/gifts-for-boyfriend' },
              { title: 'Luxury Gifts', href: '/gifts/luxury-romantic-gifts' },
              { title: 'Personalized Gifts', href: '/gifts/personalized-romantic-gifts' },
              { title: 'Gifts For Wife', href: '/gifts/gifts-for-wife' },
              { title: 'Gifts For Husband', href: '/gifts/gifts-for-husband' },
              { title: 'Experience Gifts', href: '/gifts/experience-gifts-for-couples' },
              { title: 'Soulmate Gifts', href: '/gifts/soulmate-gifts' },
            ].map((item, i) => (
              <Link key={i} href={item.href} className="group rounded-2xl bg-white border border-gray-100 p-4 shadow-sm hover:shadow-lg hover:border-rose-200 transition-all duration-300 hover:-translate-y-0.5">
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 h-8 w-8 rounded-lg bg-rose-100 flex items-center justify-center">
                    <Gift className="h-4 w-4 text-rose-600" />
                  </div>
                  <span className="text-sm font-semibold text-gray-900 group-hover:text-rose-600 transition-colors leading-tight">{item.title}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* FAQ */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#fffdf9]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-rose-600">Frequently Asked Questions</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Birthday Gift FAQs</h2>
          </div>
          <div className="mx-auto max-w-7xl space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="group rounded-2xl bg-white border border-gray-100 shadow-sm overflow-hidden">
                <summary className="flex items-center justify-between p-5 sm:p-6 cursor-pointer list-none">
                  <span className="text-base sm:text-lg font-semibold text-gray-900 pr-4">{faq.question}</span>
                  <span className="flex-shrink-0 h-6 w-6 rounded-full bg-rose-100 flex items-center justify-center group-open:bg-rose-200 transition-colors">
                    <svg className="h-3 w-3 text-rose-600 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </span>
                </summary>
                <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#1C1B20] via-[#3E0E54] to-[#C32F75] text-white">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-rose-300 mb-6">LoveVerse Editorial</p>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold leading-tight">Celebrate their birthday with a gift that tells your story.</h2>
          <p className="mt-8 text-base sm:text-lg max-w-7xl mx-auto text-rose-100">
            The best birthday gifts are chosen with intention, presented with care, and remembered forever.<br />LoveVerse helps you create moments that last a lifetime.
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link href="/gifts/gifts-for-girlfriend" className="inline-flex items-center justify-center rounded-full bg-white px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-rose-700 shadow-lg shadow-rose-500/20 transition hover:bg-rose-100 hover:shadow-xl">Gifts For Her <ArrowRight className="ml-2 h-5 w-5" /></Link>
            <Link href="/gifts/gifts-for-boyfriend" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-white transition hover:bg-white/20">Gifts For Him</Link>
            <Link href="/gifts" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-white transition hover:bg-white/20">All Gift Guides</Link>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}