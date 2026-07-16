import { Metadata } from 'next'
import { getSEOTitle } from '@/lib/seo-utils';;
import Link from 'next/link';
import { SmartImage } from '@/components/ui/SmartImage';
import { ArrowRight, Gift, Heart } from 'lucide-react';

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Long Distance Gifts (2026) | 50+ Thoughtful Ideas | LoveVerse",
  description: 'Discover the best long distance relationship gifts to bridge the miles. From personalized keepsakes and surprise care packages to experience gifts for LDR couples curated by LoveVerse.',
  keywords: 'long distance gifts, long distance relationship gifts, LDR gifts, gifts for long distance couples, long distance gifts for girlfriend, long distance gifts for boyfriend, long distance gifts for wife, long distance gifts for husband, personalized long distance gifts, romantic long distance gifts, care package ideas, missing you gifts, virtual date gifts, long distance anniversary gifts, best long distance gifts 2026, LDR care package, long distance couple gifts, long distance birthday gifts',
  openGraph: {
    title: 'Long Distance Relationship Gifts That Bridge The Miles | LoveVerse',
    description: 'Curated gifts for long distance couples — from personalized keepsakes and surprise care packages to technology and experience gifts that bring you closer.',
    url: 'https://myloveverse.com/gifts/long-distance-gifts',
    siteName: 'LoveVerse',
    images: [{ url: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998542/harper-sunday-uRuF9ABj0NY-unsplash_lzjp6i.jpg', width: 1200, height: 630, alt: 'Long Distance Relationship Gifts - LoveVerse' }],
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Long Distance Relationship Gifts That Bridge The Miles | LoveVerse',
    description: 'Personalized keepsakes, surprise care packages, and experience gifts for long distance couples curated by LoveVerse.',
    images: ['https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998542/harper-sunday-uRuF9ABj0NY-unsplash_lzjp6i.jpg'],
  },
  alternates: { canonical: 'https://myloveverse.com/gifts/long-distance-gifts' },
};

const images = {
  hero: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998542/harper-sunday-uRuF9ABj0NY-unsplash_lzjp6i.jpg',
  img1: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998539/tamara-bellis-IwVRO3TLjLc-unsplash_pwbrfa.jpg',
  img2: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998539/sabrianna-AhIQL2CKq7g-unsplash_ipff5t.jpg',
  img3: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998538/maddi-bazzocco-lk7s8i5NdqE-unsplash_b8w2ee.jpg',
  img4: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998537/nexaro-studio-FgTgTAyCgwQ-unsplash_adq5en.jpg',
  img5: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998539/carlos-esteves-1MWbwTaeJIA-unsplash_egsyva.jpg',
  img6: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998545/jonathan-borba-HB0bE23amYY-unsplash_fez7dy.jpg',
  candles: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998549/micheile-henderson-SbyQ8bLrLpU-unsplash_kp9dtz.jpg',
};

const SectionDivider = () => (
  <div className="mx-auto my-16 flex items-center justify-center gap-4 text-rose-300 text-sm uppercase tracking-[0.45em]">
    <span className="inline-block h-px w-16 bg-rose-200" />
    <span>♥</span>
    <span className="inline-block h-px w-16 bg-rose-200" />
  </div>
);

export default function LongDistanceGiftsPage() {
  const faqs = [
    { question: 'What is the best long distance relationship gift?', answer: 'The best long distance relationship gift creates a sense of closeness across the miles. A custom photo book, a personalized map of your love story, a surprise care package, or a pair of keepsakes that connect you both — like matching bracelets or necklaces.' },
    { question: 'What gifts bring couples closer in a long distance relationship?', answer: 'Gifts that create shared experiences are best for LDR couples. A subscription box for date nights, a long distance touch lamp, a custom star map of your special date, a pair of engraved keepsakes, or a planned visit surprise all help bridge the distance.' },
    { question: 'What should I put in a long distance care package?', answer: 'Fill a care package with items that feel personal and comforting: their favorite snacks, a handwritten letter, a small keepsake, a playlist QR code, a piece of your clothing with your scent, photos of shared memories, and a countdown calendar to your next visit.' },
    { question: 'What are the best technology gifts for LDR?', answer: 'Technology gifts like a long distance touch lamp, a smart picture frame that updates in real-time, a couples app subscription for private messages, or synchronized bracelets that light up when your partner touches theirs help you feel connected daily.' },
    { question: 'How can I surprise my long distance partner?', answer: 'Plan a surprise delivery — a food delivery from their favorite restaurant, a letter in the mail, a custom video message, or a surprise package at their doorstep. Coordinate with the element of surprise by doing it on an ordinary day, not a special occasion.' },
    { question: 'What are romantic anniversary gifts for LDR couples?', answer: 'Romantic anniversary gifts for long distance couples include a custom love story book, a surprise visit planned with their friends, a matching set of keepsake jewelry, or a virtual date experience like a private cooking class or wine tasting together on video call.' },
    { question: 'What personalized gifts work best for distance?', answer: 'Personalized LDR gifts like a coordinates necklace of where you met, a custom illustration of both of you, a handwritten letter book, a personalized map marking your love journey, or an engraved watch with your anniversary date are deeply meaningful.' },
    { question: 'How do I make my long distance partner feel loved?', answer: 'Consistency and creativity matter most. Send unexpected letters, plan virtual dates, surprise them with small gifts on ordinary days, create shared rituals like watching the same show, and always count down to your next visit with visible excitement.' },
    { question: 'What are the best long distance gifts for a girlfriend?', answer: 'The best long distance gifts for a girlfriend include personalized jewelry, care packages filled with her favorite things, handwritten love letters, matching keepsakes, and surprise deliveries that make her feel cherished across the miles.' },
    { question: 'What are the best long distance gifts for a boyfriend?', answer: 'The best long distance gifts for a boyfriend include personalized accessories, gaming gear, experience gifts like virtual date nights, care packages with his favorite snacks, and custom keepsakes that remind him of your bond.' },
    { question: 'What are long distance anniversary gifts?', answer: 'Long distance anniversary gifts include custom love story books, surprise visit plans, matching jewelry sets, virtual date experiences like private cooking classes, and personalized star maps of your special date.' },
    { question: 'What are personalized long distance gifts?', answer: 'Personalized long distance gifts include coordinates jewelry, custom couple portraits, engraved keepsakes, personalized maps marking your love journey, and custom photo books that tell your story.' },
    { question: 'How do I surprise my long distance partner?', answer: 'Surprise your long distance partner with unexpected deliveries — their favorite food, a handwritten letter on an ordinary day, a custom video message, or a surprise care package at their doorstep coordinated with their friends.' },
    { question: 'What should I put in a long distance care package?', answer: 'Fill a long distance care package with their favorite snacks, a handwritten letter, a small keepsake, a playlist QR code, a piece of your clothing with your scent, printed photos, and a countdown calendar to your next visit.' },
    { question: 'What are long distance gifts under ₹1000?', answer: 'Long distance gifts under ₹1000 include personalized keychains, photo prints, handwritten letter sets, small care packages, matching bracelets, and custom couple illustrations.' },
    { question: 'What gifts help couples feel closer in a long distance relationship?', answer: 'Gifts that help couples feel closer include long distance touch lamps, synchronized bracelets, smart picture frames, subscription boxes for virtual date nights, and shared experience gifts like online classes or games.' },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': 'https://myloveverse.com/gifts/long-distance-gifts', url: 'https://myloveverse.com/gifts/long-distance-gifts', name: 'Long Distance Relationship Gifts (2026) | LoveVerse', description: 'Discover thoughtful long distance relationship gifts that bridge the miles. Care packages, personalized keepsakes, and experience gifts for LDR couples.', inLanguage: 'en-US' },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://myloveverse.com/' }, { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://myloveverse.com/gifts' }, { '@type': 'ListItem', position: 3, name: 'Long Distance Gifts', item: 'https://myloveverse.com/gifts/long-distance-gifts' }] },
      { '@type': 'FAQPage', mainEntity: faqs.map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) },
      { '@type': 'ItemList', name: 'Best Long Distance Gifts', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Long Distance Touch Lamp' }, { '@type': 'ListItem', position: 2, name: 'Care Package' }, { '@type': 'ListItem', position: 3, name: 'Personalized Photo Album' }] },
    ],
  };

  return (
    <main className="min-h-screen bg-[#faf7f2]">
      {/* HERO */}
      <section className="relative isolate overflow-hidden min-h-screen flex items-center">
        <div className="absolute inset-0 -z-10">
          <SmartImage src={images.hero} alt="Long distance relationship gift ideas" fill className="object-cover" priority
          variant="hero"
        />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs sm:text-sm uppercase tracking-[0.4em] text-rose-300 mb-6">LoveVerse LDR Collection</p>
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
            Long Distance Gifts
            <span className="block mt-2">That Bridge The Miles</span>
          </h1>
          <p className="mt-8 text-base sm:text-lg md:text-xl text-rose-100 max-w-5xl mx-auto leading-relaxed">
            Discover the best long distance relationship gifts for
            girlfriend, boyfriend, wife and husband. Explore care
            packages, personalized keepsakes, virtual date gifts,
            matching accessories and meaningful LDR gift ideas curated
            by LoveVerse.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <Link href="#gift-guides" className="inline-flex items-center justify-center rounded-full bg-white px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-rose-700 shadow-lg shadow-rose-500/20 transition-all hover:bg-rose-50 hover:shadow-xl hover:-translate-y-0.5 w-full sm:w-auto">
              Explore LDR Gifts <ArrowRight className="ml-2 h-5 w-5" />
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
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">LDR Gift Ideas By Type</h2>
            <p className="text-gray-600 mt-4 max-w-7xl mx-auto">Bridge the distance with gifts chosen from the heart.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {[
              { title: 'Care Packages', desc: 'Curated surprise packages filled with love, snacks, and keepsakes', href: '/gifts/romantic-surprise-box-ideas', tag: 'Surprise', image: images.img1 },
              { title: 'Personalized LDR Gifts', desc: 'Custom keepsakes that remind them of your connection', href: '/gifts/personalized-romantic-gifts', tag: 'Thoughtful', image: images.img3 },
              { title: 'Experience Gifts', desc: 'Shared experiences you can enjoy together even apart', href: '/gifts/experience-gifts-for-couples', tag: 'Together', image: images.candles },
              { title: 'Luxury Distance Gifts', desc: 'Premium gifts that make them feel cherished across the miles', href: '/gifts/luxury-romantic-gifts', tag: 'Luxury', image: images.img4 },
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
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Long Distance Gifts For Every Budget</h2>
            <p className="text-gray-600 max-w-7xl mx-auto mt-4">Thoughtful LDR gifts at every price point.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {[
              { title: 'Under ₹500', chip1: 'Sweet', chip2: 'Thoughtful', chip3: 'Cute', href: '/gifts/under-500' },
              { title: 'Under ₹1,000', chip1: 'Charming', chip2: 'Sentimental', chip3: 'Romantic', href: '/gifts/under-1000' },
              { title: 'Under ₹2,000', chip1: 'Premium', chip2: 'Meaningful', chip3: 'Classy', href: '/gifts/under-2000' },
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
        </div>
      </section>

      <SectionDivider />

      {/* EDITORIAL CONTENT */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#fffdf9]">
        <div className="max-w-7xl mx-auto prose prose-rose prose-lg">
          <h2>How To Choose The Perfect Long Distance Gift</h2>
          <p>Distance tests love, but thoughtful gifts keep the connection alive. The best long distance relationship gifts are personal, intentional, and designed to make your partner feel seen and cherished even when you cannot be together.</p>
          
          <h3>Create a sense of presence</h3>
          <p>The most powerful LDR gifts create the feeling that you are there with them. A voice-recorded bedtime story, a care package with your favorite hoodie that still carries your scent, or a frame that displays new photos throughout the day — these gifts make the distance feel smaller.</p>
          
          <h3>Focus on shared experiences</h3>
          <p>The strongest LDRs are built on shared experiences, even from afar. A subscription to a couple date night box, a book you read together, a virtual cooking class you take simultaneously, or a playlist you both add to creates moments of togetherness across the miles.</p>
          
          <h3>Send surprise reminders of your love</h3>
          <p>Unexpected surprises are powerful in long distance relationships. A letter on an ordinary Tuesday, a food delivery on a stressful work day, a small gift with a note saying "thinking of you" — these moments remind your partner that the distance is temporary, but your love is constant.</p>
          
          <h3>Plan for the reunion</h3>
          <p>The best LDR gifts look forward to the next time you will be together. A "countdown to us" calendar, a surprise trip planned, a custom map of the places you will explore — these gifts turn the pain of distance into the joy of anticipation.</p>
        </div>
      </section>

      <SectionDivider />

      {/* LONG DISTANCE GIFTS FOR GIRLFRIEND */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#fffdf9]">
        <div className="max-w-7xl mx-auto prose prose-rose prose-lg">
          <h2>Long Distance Gifts For Girlfriend</h2>
          <p>
            The best long distance gifts for girlfriends include
            personalized keepsakes, care packages, matching jewelry,
            love letters and surprise deliveries that remind her she
            is always in your heart.
          </p>
        </div>
      </section>

      <SectionDivider />

      {/* LONG DISTANCE GIFTS FOR BOYFRIEND */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#f8f3ee]">
        <div className="max-w-7xl mx-auto prose prose-rose prose-lg">
          <h2>Long Distance Gifts For Boyfriend</h2>
          <p>
            Long distance gifts for boyfriends should create
            connection despite the miles. Personalized accessories,
            gaming gifts, experience gifts and care packages work well.
          </p>
        </div>
      </section>

      <SectionDivider />

      {/* LONG DISTANCE GIFTS FOR WIFE */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#fffdf9]">
        <div className="max-w-7xl mx-auto prose prose-rose prose-lg">
          <h2>Long Distance Gifts For Wife</h2>
          <p>
            Thoughtful long distance gifts for wives include custom
            jewelry, memory books, surprise flower deliveries and
            romantic experiences planned for your next reunion.
          </p>
        </div>
      </section>

      <SectionDivider />

      {/* LONG DISTANCE GIFTS FOR HUSBAND */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#f8f3ee]">
        <div className="max-w-7xl mx-auto prose prose-rose prose-lg">
          <h2>Long Distance Gifts For Husband</h2>
          <p>
            Long distance gifts for husbands can include luxury
            accessories, custom keepsakes, care packages and
            shared virtual experiences.
          </p>
        </div>
      </section>

      <SectionDivider />

      {/* 25 BEST LONG DISTANCE GIFT IDEAS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#fffdf9]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-rose-600">Top Picks</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">25 Best Long Distance Relationship Gift Ideas</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              'Long Distance Touch Lamps',
              'Custom Photo Album',
              'Love Letter Box',
              'Care Package',
              'Personalized Star Map',
              'Matching Bracelets',
              'Matching Necklaces',
              'Coordinates Jewelry',
              'Virtual Date Night Box',
              'Custom Couple Portrait',
              'Voice Message Keepsake',
              'Memory Scrapbook',
              'Countdown Calendar',
              'Personalized Wallet Card',
              'Digital Picture Frame',
              'Customized Playlist Plaque',
              'Movie Night Gift Box',
              'Adventure Fund Jar',
              'Personalized Blanket',
              'Handwritten Letter Collection',
              'Matching Hoodies',
              'Couple Journal',
              'Surprise Snack Box',
              'Future Travel Map',
              'Reunion Experience Voucher',
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 rounded-2xl bg-white border border-gray-100 p-4 shadow-sm hover:shadow-md hover:border-rose-200 transition-all duration-300">
                <span className="flex-shrink-0 h-8 w-8 rounded-full bg-rose-100 flex items-center justify-center text-rose-700 font-bold text-sm">{i + 1}</span>
                <span className="text-sm font-medium text-gray-800">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* BUDGET SEO CONTENT */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#f8f3ee]">
        <div className="max-w-7xl mx-auto prose prose-rose prose-lg">
          <h2>Long Distance Gifts Under ₹500</h2>
          <p>
            Affordable LDR gifts include handwritten letters,
            photo prints, personalized keychains and small care packages.
          </p>

          <h2>Long Distance Gifts Under ₹1000</h2>
          <p>
            At this budget you can find personalized gifts,
            matching accessories and creative care package ideas.
          </p>

          <h2>Long Distance Gifts Under ₹2000</h2>
          <p>
            Premium keepsakes, custom jewelry and virtual
            experience gifts become available within this range.
          </p>
        </div>
      </section>

      <SectionDivider />

      {/* OCCASION INTERLINKS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#f8f3ee]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-rose-600">More Gift Guides</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Explore LoveVerse Gift Collections</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              { title: 'Birthday Gifts', href: '/gifts/birthday-gifts' },
              { title: 'Anniversary Gifts', href: '/gifts/anniversary-gifts' },
              { title: 'Christmas Gifts', href: '/gifts/christmas-gifts' },
              { title: 'Valentine Gifts', href: '/gifts/valentines-day-gifts' },
              { title: 'Wedding Gifts', href: '/gifts/wedding-gifts' },
              { title: 'Proposal Gifts', href: '/gifts/proposal-gifts' },
              { title: 'Apology Gifts', href: '/gifts/apology-gifts' },
              { title: 'Soulmate Gifts', href: '/gifts/soulmate-gifts' },
              { title: 'Gifts For Her', href: '/gifts/gifts-for-girlfriend' },
              { title: 'Gifts For Him', href: '/gifts/gifts-for-boyfriend' },
              { title: 'Gifts For Wife', href: '/gifts/gifts-for-wife' },
              { title: 'Gifts For Husband', href: '/gifts/gifts-for-husband' },
              { title: 'Luxury Gifts', href: '/gifts/luxury-romantic-gifts' },
              { title: 'Personalized Gifts', href: '/gifts/personalized-romantic-gifts' },
              { title: 'Soulmate Gifts', href: '/gifts/soulmate-gifts' },
              { title: 'Experience Gifts', href: '/gifts/experience-gifts-for-couples' },
            ].map((item, i) => (
              <Link key={i} href={item.href} className="group rounded-2xl bg-white border border-gray-100 p-4 shadow-sm hover:shadow-lg hover:border-rose-200 transition-all duration-300 hover:-translate-y-0.5">
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 h-8 w-8 rounded-lg bg-rose-100 flex items-center justify-center">
                    <Heart className="h-4 w-4 text-rose-600" />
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
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Long Distance Gift FAQs</h2>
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
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-rose-300 mb-6">LoveVerse LDR Collection</p>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold leading-tight">Distance is temporary. Love is forever.</h2>
          <p className="mt-8 text-base sm:text-lg max-w-7xl mx-auto text-rose-100">
            Let LoveVerse help you find gifts that make the miles feel smaller<br />and your connection feel stronger than ever.
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link href="/gifts/personalized-romantic-gifts" className="inline-flex items-center justify-center rounded-full bg-white px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-rose-700 shadow-lg shadow-rose-500/20 transition hover:bg-rose-100 hover:shadow-xl">Personalized Gifts <ArrowRight className="ml-2 h-5 w-5" /></Link>
            <Link href="/gifts/experience-gifts-for-couples" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-white transition hover:bg-white/20">Experience Gifts</Link>
            <Link href="/gifts" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-white transition hover:bg-white/20">All Gift Guides</Link>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}