
import GiftDecisionNotes from "@/components/gifts/GiftDecisionNotes";
import { Metadata } from 'next';
import Link from 'next/link';
import { SmartImage } from '@/components/ui/SmartImage';
import { ArrowRight, Gift } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Best Christmas Gifts (2026): Romantic & Thoughtful Ideas | LoveVerse',
  description: 'Explore romantic Christmas gifts for your partner and thoughtful holiday ideas for family and friends, with practical picks by recipient, budget and delivery time.',
  keywords: [
    'christmas gifts',
    'best christmas gifts',
    'christmas gift ideas',
    'best christmas gift ideas',
    'unique christmas gifts',
    'thoughtful christmas gifts',
    'meaningful christmas gifts',
    'christmas presents',
    'christmas gifts 2026',
    'christmas gift ideas 2026',
    'holiday gifts',
    'holiday gift ideas',
    'christmas gifts for couples',
    'christmas gifts for her',
    'christmas gifts for him',
    'christmas gifts for girlfriend',
    'christmas gifts for boyfriend',
    'christmas gifts for wife',
    'christmas gifts for husband',
    'romantic christmas gifts',
    'affordable christmas gifts',
    'budget christmas gifts',
    'christmas gifts under 500',
    'christmas gifts under 1000',
    'christmas gifts under 2000',
    'christmas gifts under 5000',
    'christmas gifts under 10000',
    'last minute christmas gifts',
    'christmas gifts for someone special',
    'christmas gifts for loved ones',
  ],
  openGraph: {
    title: 'Best Christmas Gifts (2026): Romantic & Thoughtful Ideas | LoveVerse',
    description: 'Unique and thoughtful Christmas gift ideas for couples, partners, family and friends across every budget.',
    url: 'https://www.myloveverse.com/gifts/christmas-gifts',
    siteName: 'LoveVerse',
    images: [{ url: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780932093/lon-christensen-GVGBs3oN6pg-unsplash_tajr7i.jpg', width: 1200, height: 630, alt: 'Best Christmas Gifts 2026 - LoveVerse' }],
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Christmas Gifts (2026) | LoveVerse',
    description: 'Thoughtful Christmas gift ideas for everyone on your list, from affordable presents to memorable holiday surprises.',
    images: ['https://res.cloudinary.com/dsxxjksi2/image/upload/v1780932093/lon-christensen-GVGBs3oN6pg-unsplash_tajr7i.jpg'],
  },
  alternates: { canonical: 'https://www.myloveverse.com/gifts/christmas-gifts' },
};

const images = {
  hero: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780932093/lon-christensen-GVGBs3oN6pg-unsplash_tajr7i.jpg',
  img1: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998539/tamara-bellis-IwVRO3TLjLc-unsplash_pwbrfa.jpg',
  img2: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998542/harper-sunday-uRuF9ABj0NY-unsplash_lzjp6i.jpg',
  img3: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998538/maddi-bazzocco-lk7s8i5NdqE-unsplash_b8w2ee.jpg',
  img4: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998537/nexaro-studio-FgTgTAyCgwQ-unsplash_adq5en.jpg',
  img5: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998539/carlos-esteves-1MWbwTaeJIA-unsplash_egsyva.jpg',
  img6: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998539/sabrianna-AhIQL2CKq7g-unsplash_ipff5t.jpg',
  candles: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200&auto=format&fit=crop',
};

const christmasGiftIdeas = [
  'Christmas Gift Box',
  'Personalized Christmas Ornament',
  'Christmas Photo Album',
  'Christmas Memory Book',
  'Cozy Winter Gift Set',
  'Christmas Candle Set',
  'Holiday Treat Box',
  'Christmas Pajama Set',
  'Personalized Christmas Mug',
  'Christmas Movie Night Box',
  'Hot Chocolate Gift Set',
  'Christmas Baking Kit',
  'Festive Home Decor Gift',
  'Christmas Scented Candle Collection',
  'Winter Self-Care Gift Set',
  'Christmas Stocking Gift Set',
  'Holiday Coffee Gift Box',
  'Christmas Breakfast Basket',
  'Personalized Christmas Keepsake',
  'Christmas Letter Gift',
  'Christmas Date Night Box',
  'Winter Reading Gift Set',
  'Christmas Snack Box',
  'Christmas Surprise Box',
  'Christmas Memory Jar',
];

const romanticChristmasPicks = [
  { name: 'A year of shared dates', bestFor: 'Couples who value time together', detail: 'Write 12 simple date plans on cards, one for each month. Include a realistic budget and a backup for busy weeks.' },
  { name: 'A holiday memory book', bestFor: 'Sentimental partners', detail: 'Choose a few photos from the year and add short captions about what you remember, including ordinary moments.' },
  { name: 'A winter night in box', bestFor: 'Homebodies', detail: 'Pair their favorite drink or snack with a film, game or book you can enjoy together. Check food preferences first.' },
  { name: 'An experience you book together', bestFor: 'Partners who prefer activities', detail: 'Offer two dates for a class, concert or local outing. Check voucher expiry and accessibility before purchasing.' },
];

const SectionDivider = () => (
  <div className="mx-auto my-16 flex items-center justify-center gap-4 text-red-300 text-sm uppercase tracking-[0.45em]">
    <span className="inline-block h-px w-16 bg-red-200" />
    <span>♥</span>
    <span className="inline-block h-px w-16 bg-red-200" />
  </div>
);

export default function ChristmasGiftsPage() {
  const faqs = [
    { question: 'What are the best Christmas gifts for 2026?', answer: 'The best Christmas gifts for 2026 balance usefulness, personality and a festive sense of occasion. Consider a cozy winter set, a holiday food or coffee box, a keepsake ornament, a thoughtful book, or a shared Christmas activity.' },
    { question: 'What are unique Christmas gift ideas?', answer: 'Unique Christmas gift ideas include a personalized ornament, Christmas memory jar, holiday breakfast basket, winter reading set, Christmas movie night box, or a themed gift box built around the recipient’s favorite interests.' },
    { question: 'What are thoughtful Christmas gifts?', answer: 'Thoughtful Christmas gifts reflect the recipient’s routines, interests or shared memories. A handwritten Christmas letter, photo album, useful winter accessory or carefully assembled treat box can feel personal without being extravagant.' },
    { question: 'What are good Christmas gifts for couples?', answer: 'Good Christmas gifts for couples include a Christmas date night box, matching pajamas, a shared breakfast basket, a movie night set, festive home decor or a keepsake they can bring out every holiday season.' },
    { question: 'What is a romantic Christmas gift for a partner?', answer: 'A romantic Christmas gift reflects a memory or an activity you both enjoy. Try a holiday photo book, a box for a favorite night in, or a planned date with a handwritten note explaining why you chose it.' },
    { question: 'What are good Christmas gifts for her?', answer: 'Good Christmas gifts for her can include a winter self-care set, scented candles, a personalized mug, a cozy reading bundle, festive accessories or a Christmas keepsake chosen around her favorite colors and interests.' },
    { question: 'What are good Christmas gifts for him?', answer: 'Good Christmas gifts for him include a holiday coffee box, useful winter accessories, a Christmas snack set, a book connected to his interests, a cozy pajama set or a practical gift paired with a handwritten note.' },
    { question: 'What are affordable Christmas gifts?', answer: 'Affordable Christmas gifts can be warm and memorable: try a hot chocolate set, Christmas mug, homemade treat box, small candle set, festive ornament, photo print or handwritten Christmas letter.' },
    { question: 'What are Christmas gifts under ₹1000?', answer: 'Christmas gifts under ₹1000 include personalized mugs, small candle sets, festive ornaments, hot chocolate kits, Christmas snacks, photo prints, cozy accessories and handwritten letter sets.' },
    { question: 'What are good last-minute Christmas gifts?', answer: 'Good last-minute Christmas gifts are easy to assemble or find quickly, such as a Christmas gift box, digital book or subscription, holiday treats, a local coffee set, a festive candle or a printable experience planned for a later date.' },
    { question: 'How do I choose a Christmas gift?', answer: 'Choose a Christmas gift by considering the recipient’s interests, daily routines and relationship to you. Set a budget, select something useful or memorable, and add a festive presentation or personal note.' },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': 'https://www.myloveverse.com/gifts/christmas-gifts', url: 'https://www.myloveverse.com/gifts/christmas-gifts', name: 'Best Christmas Gifts (2026) | LoveVerse', description: 'Unique and thoughtful Christmas gifts for everyone on your list, curated by LoveVerse.', inLanguage: 'en-US' },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.myloveverse.com/' }, { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://www.myloveverse.com/gifts' }, { '@type': 'ListItem', position: 3, name: 'Christmas Gifts', item: 'https://www.myloveverse.com/gifts/christmas-gifts' }] },
      { '@type': 'FAQPage', mainEntity: faqs.map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) },
      {
        '@type': 'ItemList',
        'name': '25 Best Christmas Gift Ideas',
        'itemListElement': christmasGiftIdeas.map((item, index) => ({
          '@type': 'ListItem',
          'position': index + 1,
          'name': item,
        })),
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#faf7f2]">
      {/* HERO */}
      <section className="relative isolate overflow-hidden min-h-screen flex items-center">
        <div className="absolute inset-0 -z-10">
          <SmartImage src={images.hero} alt="Cozy Christmas gift arrangements" fill className="object-cover" priority
          variant="hero"
        />
        </div>
        <div className="absolute inset-0 bg-linear-to-b from-black/50 via-black/40 to-black/70" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs sm:text-sm uppercase tracking-[0.4em] text-red-300 mb-6">LoveVerse Holiday Collection</p>
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
            Best Christmas Gifts for 2026
            <span className="block mt-2">Unique &amp; Thoughtful Ideas for Everyone</span>
          </h1>
          <p className="mt-8 text-base sm:text-lg md:text-xl text-red-100 max-w-5xl mx-auto leading-relaxed">
            Discover the best Christmas gifts for 2026, from unique and thoughtful presents to affordable holiday surprises. Explore Christmas gift ideas for couples, partners, family and friends across different budgets and interests.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <Link href="#gift-guides" className="inline-flex items-center justify-center rounded-full bg-white px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-red-700 shadow-lg shadow-red-500/20 transition-all hover:bg-red-50 hover:shadow-xl hover:-translate-y-0.5 w-full sm:w-auto">
              Explore Christmas Gifts <ArrowRight className="ml-2 h-5 w-5" />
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
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-red-600">Curated Collections</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Christmas Gifts By Recipient</h2>
            <p className="text-gray-600 mt-4 max-w-6xl mx-auto">Find thoughtful Christmas gifts for everyone on your list, from partners and spouses to family and friends.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              { title: 'Christmas Gifts For Girlfriend', desc: 'Thoughtful holiday gifts for your girlfriend, from cozy keepsakes to festive surprises', href: '/gifts/gifts-for-girlfriend', tag: 'For Girlfriend', image: images.img1 },
              { title: 'Christmas Gifts For Boyfriend', desc: 'Useful and meaningful Christmas gifts for your boyfriend, chosen around his interests', href: '/gifts/gifts-for-boyfriend', tag: 'For Boyfriend', image: images.img2 },
              { title: 'Christmas Gifts For Wife', desc: 'Warm and thoughtful Christmas gifts to celebrate your wife', href: '/gifts/gifts-for-wife', tag: 'For Wife', image: images.img3 },
              { title: 'Christmas Gifts For Husband', desc: 'Meaningful Christmas gifts chosen around his interests and routines', href: '/gifts/gifts-for-husband', tag: 'For Husband', image: images.img5 },
            ].map((cat, i) => (
              <Link key={i} href={cat.href} className="group block rounded-4xl overflow-hidden bg-white shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                <div className="relative aspect-4/5 sm:aspect-4/3 overflow-hidden">
                  <SmartImage src={cat.image} alt={cat.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110"
          variant="card"
        />
                  <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 lg:p-8">
                    <span className="inline-block text-xs uppercase tracking-[0.2em] text-red-300 bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full mb-3">{cat.tag}</span>
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white">{cat.title}</h3>
                    <p className="text-sm text-red-100 mt-2 line-clamp-2">{cat.desc}</p>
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
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-red-500">By Budget</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Christmas Gifts For Every Budget</h2>
            <p className="text-gray-600 max-w-6xl mx-auto mt-4">Thoughtful holiday gifts at every price point.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {[
              { title: 'Under ₹500', chip1: 'Cozy', chip2: 'Sweet', chip3: 'Thoughtful', href: '/gifts/under-500' },
              { title: 'Under ₹1,000', chip1: 'Charming', chip2: 'Holiday', chip3: 'Romantic', href: '/gifts/under-1000' },
              { title: 'Under ₹2,000', chip1: 'Premium', chip2: 'Festive', chip3: 'Classy', href: '/gifts/under-2000' },
              { title: 'Under ₹5,000', chip1: 'Luxury', chip2: 'Elegant', chip3: 'Impressive', href: '/gifts/under-5000' },
              { title: 'Under ₹10,000', chip1: 'Designer', chip2: 'Premium', chip3: 'Exclusive', href: '/gifts/under-10000' },
            ].map((item, i) => (
              <Link key={i} href={item.href} className="group block rounded-3xl bg-zinc-900 p-5 sm:p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 border border-red-900/30 hover:border-red-500/50">
                <p className="text-xs uppercase tracking-[0.2em] text-red-400 mb-1">Budget</p>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">{item.title}</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-red-300 bg-red-900/30 border border-red-700/30 px-3 py-1.5 rounded-full">{item.chip1}</span>
                  <span className="text-xs font-semibold uppercase tracking-wide text-red-300 bg-red-900/30 border border-red-700/30 px-3 py-1.5 rounded-full">{item.chip2}</span>
                  <span className="text-xs font-semibold uppercase tracking-wide text-red-300 bg-red-900/30 border border-red-700/30 px-3 py-1.5 rounded-full">{item.chip3}</span>
                </div>
                <div className="mt-6 text-red-400 font-semibold text-sm inline-flex items-center gap-2 group-hover:gap-3 transition-all">See options <ArrowRight className="h-4 w-4" /></div>
              </Link>
            ))}
          </div>

          {/* BUDGET SEO CONTENT */}
          <div className="mt-16 max-w-4xl mx-auto space-y-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Christmas Gifts Under ₹500</h2>
              <p className="text-gray-600 leading-relaxed">
                Affordable Christmas gifts can still feel meaningful when they are chosen with care. Look for small keepsakes, festive mugs, handwritten Christmas letters, photo prints, snack boxes, ornaments and simple winter accessories. A small gift becomes more memorable when it reflects a shared joke, a favorite color or a seasonal tradition. Add a handwritten note and thoughtful wrapping to make a budget Christmas gift feel complete without stretching your spending.
              </p>
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Christmas Gifts Under ₹1000</h2>
              <p className="text-gray-600 leading-relaxed">
                Christmas gifts under ₹1000 can combine usefulness with festive charm. Consider a hot chocolate gift set, candle collection, personalized mug, coffee box, Christmas baking kit or a small home decor piece. For someone special, pair one practical item with a Christmas card or a favorite treat. These affordable holiday gift ideas work well for friends, colleagues, family members and partners because they are easy to tailor without feeling generic.
              </p>
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Christmas Gifts Under ₹2000</h2>
              <p className="text-gray-600 leading-relaxed">
                With a budget of ₹2000, choose Christmas presents that feel substantial while staying personal. A cozy winter gift set, Christmas movie night box, holiday breakfast basket, winter reading bundle or curated snack box can suit different interests. This range also leaves room for festive presentation, a keepsake ornament or a small personal touch. Focus on a complete Christmas moment rather than buying several unrelated items.
              </p>
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Christmas Gifts Under ₹5000</h2>
              <p className="text-gray-600 leading-relaxed">
                Christmas gifts under ₹5000 are ideal for a more considered holiday surprise. Explore a quality winter accessory, premium coffee or treat box, festive home decor, self-care collection, reading set or a larger personalized keepsake. Choose something the recipient will use beyond Christmas, then connect it to the season with a thoughtful card, ribbon or small ornament. A focused theme makes a mid-range gift feel polished and intentional.
              </p>
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Christmas Gifts Under ₹10000</h2>
              <p className="text-gray-600 leading-relaxed">
                For Christmas gifts under ₹10000, prioritize lasting quality and the recipient’s genuine interests. A premium winter set, elegant home piece, carefully planned couple’s Christmas date, curated collection or meaningful keepsake can make a memorable present. This budget does not require excess; it gives you room to choose better materials, stronger presentation and a gift that fits the person. Add a personal message so the holiday surprise still feels warm rather than purely expensive.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* EDITORIAL CONTENT */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#fffdf9]">
        <div className="max-w-6xl mx-auto prose prose-red prose-lg">
          <h2>How To Choose The Perfect Christmas Gift</h2>
          <p>Christmas gifts feel most special when they show attention to the person receiving them. Start with what they enjoy, how they spend their time and what would make the holiday season easier, cozier or more memorable.</p>
          
          <h3>Think about the recipient</h3>
          <p>Consider whether you are choosing for a partner, friend, family member or colleague. Christmas gifts for loved ones can be sentimental, while a useful festive gift may be better for someone whose preferences you know less well.</p>
          
          <h3>Consider their interests</h3>
          <p>Build your Christmas gift ideas around a hobby, routine or favorite seasonal tradition. A coffee gift box, reading set, baking kit, winter accessory or movie night box is more thoughtful when it matches how the recipient actually relaxes.</p>
          
          <h3>Set a Christmas gift budget</h3>
          <p>Decide what you want to spend before browsing. Affordable Christmas gifts can be just as meaningful as larger presents when they are specific to the recipient and presented with care.</p>
          
          <h3>Choose something useful or memorable</h3>
          <p>The best Christmas gifts either become part of someone’s routine or preserve a meaningful moment. Look for quality, seasonal usefulness and a clear reason why this particular gift belongs with this particular person.</p>

          <h3>Make the presentation special</h3>
          <p>Festive wrapping, a Christmas card, a small ornament or a favorite treat can turn a simple present into a complete holiday experience. Presentation should support the gift, not compensate for one that does not fit.</p>
        </div>
      </section>

      <SectionDivider />

      {/* HIGH-VOLUME SECTIONS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#f8f3ee]">
        <div className="max-w-6xl mx-auto space-y-12">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Christmas Gifts For Girlfriend</h2>
            <p className="text-gray-600 leading-relaxed">
              Christmas gifts for a girlfriend can be romantic without losing the warmth of the season. Consider a cozy winter gift set, Christmas photo album, personalized ornament, self-care collection, favorite treat box or a Christmas date night box built around something you both enjoy.
            </p>
            <Link href="/gifts/gifts-for-girlfriend" className="mt-4 inline-flex items-center gap-2 text-red-600 font-semibold hover:text-red-700 transition-colors">
              Browse gifts for girlfriend <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Christmas Gifts For Boyfriend</h2>
            <p className="text-gray-600 leading-relaxed">
              Christmas gifts for a boyfriend work best when they connect with his interests and daily routine. A holiday coffee box, winter accessory, snack set, reading gift, useful gadget or Christmas movie night box can feel personal when paired with a note explaining why you chose it.
            </p>
            <Link href="/gifts/gifts-for-boyfriend" className="mt-4 inline-flex items-center gap-2 text-red-600 font-semibold hover:text-red-700 transition-colors">
              Browse gifts for boyfriend <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Christmas Gifts For Wife</h2>
            <p className="text-gray-600 leading-relaxed">
              Christmas gifts for a wife can celebrate her interests, comfort and the traditions you share. A winter self-care set, festive home decor gift, Christmas breakfast basket, personalized keepsake or carefully chosen reading and relaxation bundle can make the holiday feel considered.
            </p>
            <Link href="/gifts/gifts-for-wife" className="mt-4 inline-flex items-center gap-2 text-red-600 font-semibold hover:text-red-700 transition-colors">
              Browse gifts for wife <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Christmas Gifts For Husband</h2>
            <p className="text-gray-600 leading-relaxed">
              Thoughtful Christmas gifts for a husband can be practical, cozy or connected to a favorite hobby. Try a holiday coffee box, winter reading set, quality accessory, Christmas snack box, movie night kit or a small keepsake that recalls a shared holiday memory.
            </p>
            <Link href="/gifts/gifts-for-husband" className="mt-4 inline-flex items-center gap-2 text-red-600 font-semibold hover:text-red-700 transition-colors">
              Browse gifts for husband <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* 25 BEST CHRISTMAS GIFT IDEAS LIST */}
      <section className="px-4 py-12 sm:px-6 sm:py-16" aria-labelledby="romantic-christmas-gifts">
        <div className="mx-auto max-w-6xl">
          <h2 id="romantic-christmas-gifts" className="text-2xl font-bold text-gray-900 sm:text-4xl">Romantic Christmas Gifts for Couples</h2>
          <p className="mt-3 max-w-3xl leading-7 text-gray-700">For a partner, pick a gift that feels specific to your relationship. If you are ordering in the US, check the retailer&apos;s holiday shipping cutoff and return window before relying on a delivery estimate.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {romanticChristmasPicks.map((pick) => (
              <div key={pick.name} className="rounded-2xl border border-red-100 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900">{pick.name}</h3>
                <p className="mt-1 text-sm font-medium text-red-700">Best for: {pick.bestFor}</p>
                <p className="mt-3 leading-7 text-gray-700">{pick.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#fffdf9]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-red-600">Curated Selection</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">25 Best Christmas Gift Ideas</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              ...christmasGiftIdeas,
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-red-200 transition-all duration-300">
                <span className="shrink-0 h-8 w-8 rounded-full bg-red-100 flex items-center justify-center text-sm font-bold text-red-600">{i + 1}</span>
                <span className="text-sm font-medium text-gray-800">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* CHRISTMAS INTERLINKS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#f8f3ee]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-red-600">Keep Exploring</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">More Christmas Gift Ideas</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              { title: 'Christmas Gifts For Her', href: '/gifts/gifts-for-girlfriend' },
              { title: 'Christmas Gifts For Him', href: '/gifts/gifts-for-boyfriend' },
              { title: 'Christmas Gifts For Wife', href: '/gifts/gifts-for-wife' },
              { title: 'Christmas Gifts For Husband', href: '/gifts/gifts-for-husband' },
              { title: 'Christmas Gifts Under ₹1,000', href: '/gifts/under-1000' },
              { title: 'Christmas Gifts Under ₹2,000', href: '/gifts/under-2000' },
            ].map((item, i) => (
              <Link key={i} href={item.href} className="group rounded-2xl bg-white border border-gray-100 p-4 shadow-sm hover:shadow-lg hover:border-red-200 transition-all duration-300 hover:-translate-y-0.5">
                <div className="flex items-center gap-3">
                  <div className="shrink-0 h-8 w-8 rounded-lg bg-red-100 flex items-center justify-center">
                    <Gift className="h-4 w-4 text-red-600" />
                  </div>
                  <span className="text-sm font-semibold text-gray-900 group-hover:text-red-600 transition-colors leading-tight">{item.title}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* FAQ */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#fffdf9]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-red-600">Frequently Asked Questions</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Christmas Gift FAQs</h2>
          </div>
          <div className="mx-auto max-w-6xl space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="group rounded-2xl bg-white border border-gray-100 shadow-sm overflow-hidden">
                <summary className="flex items-center justify-between p-5 sm:p-6 cursor-pointer list-none">
                  <span className="text-base sm:text-lg font-semibold text-gray-900 pr-4">{faq.question}</span>
                  <span className="shrink-0 h-6 w-6 rounded-full bg-red-100 flex items-center justify-center group-open:bg-red-200 transition-colors">
                    <svg className="h-3 w-3 text-red-600 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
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
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-linear-to-r from-[#1C1B20] via-[#3E0E54] to-[#C32F75] text-white">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-red-300 mb-6">LoveVerse Holiday Collection</p>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold leading-tight">Make this Christmas one they will never forget.</h2>
          <p className="mt-8 text-base sm:text-lg max-w-6xl mx-auto text-red-100">
            The best holiday gifts are chosen with intention and presented with care.<br />LoveVerse helps you create Christmas magic that lasts a lifetime.
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link href="/gifts/gifts-for-girlfriend" className="inline-flex items-center justify-center rounded-full bg-white px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-red-700 shadow-lg shadow-red-500/20 transition hover:bg-red-100 hover:shadow-xl">Gifts For Her <ArrowRight className="ml-2 h-5 w-5" /></Link>
            <Link href="/gifts/gifts-for-boyfriend" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-white transition hover:bg-white/20">Gifts For Him</Link>
            <Link href="/gifts/gifts-for-wife" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-white transition hover:bg-white/20">Gifts For Wife</Link>
            <Link href="/gifts" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-white transition hover:bg-white/20">All Gift Guides</Link>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <GiftDecisionNotes category="christmas-gifts" /></main>
  );
}
