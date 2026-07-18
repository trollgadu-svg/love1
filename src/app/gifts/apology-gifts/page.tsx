import { Metadata } from 'next'
import { getSEOTitle } from '@/lib/seo-utils';;
import Link from 'next/link';
import { SmartImage } from '@/components/ui/SmartImage';
import { ArrowRight, Gift, Heart } from 'lucide-react';

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Apology Gifts (2026) | Meaningful Ideas to Heal Relationships | LoveVerse",
  description: 'Discover the most meaningful apology gifts to show you care. From personalized keepsakes to heartfelt experiences, find the perfect sorry gift for girlfriend, boyfriend, wife, or husband.',
  keywords: [
    "apology gifts",
    "sorry gifts",
    "i am sorry gifts",
    "apology gifts for girlfriend",
    "apology gifts for boyfriend",
    "apology gifts for wife",
    "apology gifts for husband",
    "romantic apology gifts",
    "meaningful apology gifts",
    "gift ideas to say sorry",
    "best apology gifts",
    "forgive me gifts",
    "sorry gift ideas",
    "personalized apology gifts",
    "luxury apology gifts",
    "relationship apology gifts"
  ],
  openGraph: {
    title: 'Apology Gifts That Speak From The Heart | LoveVerse',
    description: 'Meaningful apology gifts curated to help you express regret and rebuild connection. From personalized keepsakes to heartfelt experiences for her or him.',
    url: 'https://myloveverse.com/gifts/apology-gifts',
    siteName: 'LoveVerse',
    images: [{ url: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998538/maddi-bazzocco-lk7s8i5NdqE-unsplash_b8w2ee.jpg', width: 1200, height: 630, alt: 'Meaningful Apology Gifts - LoveVerse' }],
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Apology Gifts (2026) | Meaningful Ideas to Heal Relationships | LoveVerse",
    description: 'Curated apology gifts to help you express regret and rebuild connection with a meaningful keepsake or experience.',
    images: ['https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998538/maddi-bazzocco-lk7s8i5NdqE-unsplash_b8w2ee.jpg'],
  },
  alternates: { canonical: 'https://myloveverse.com/gifts/apology-gifts' },
};

const images = {
  hero: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998538/maddi-bazzocco-lk7s8i5NdqE-unsplash_b8w2ee.jpg',
  img1: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998539/tamara-bellis-IwVRO3TLjLc-unsplash_pwbrfa.jpg',
  img2: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998542/harper-sunday-uRuF9ABj0NY-unsplash_lzjp6i.jpg',
  img3: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998544/kira-auf-der-heide-IPx7J1n_xUc-unsplash_gep3lq.jpg',
  img4: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998537/nexaro-studio-FgTgTAyCgwQ-unsplash_adq5en.jpg',
  img5: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998539/carlos-esteves-1MWbwTaeJIA-unsplash_egsyva.jpg',
  proposal: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1200&auto=format&fit=crop',
};

const SectionDivider = () => (
  <div className="mx-auto my-16 flex items-center justify-center gap-4 text-rose-300 text-sm uppercase tracking-[0.45em]">
    <span className="inline-block h-px w-16 bg-rose-200" />
    <span>♥</span>
    <span className="inline-block h-px w-16 bg-rose-200" />
  </div>
);

export default function ApologyGiftsPage() {
  const faqs = [
    { question: 'What is the best apology gift for a girlfriend?', answer: 'The best apology gift for a girlfriend combines sincerity with a meaningful token. A heartfelt handwritten letter paired with her favorite flowers, a personalized piece of jewelry, or a curated experience that shows you remember what she loves most.' },
    { question: 'What is the best apology gift for a boyfriend?', answer: 'The best apology gift for a boyfriend is thoughtful and sincere. A personalized keepsake, a premium item he has been wanting, or a planned experience that shows genuine effort, paired with an honest conversation.' },
    { question: 'How do I apologize with a gift?', answer: 'An apology gift works best when paired with a sincere conversation. The gift should be a symbol of your commitment to change, not a replacement for words. Choose something that reflects what you know about your partner and why you value them.' },
    { question: 'What makes an apology gift meaningful?', answer: 'Meaningful apology gifts show that you have listened and understood. A personalized item connected to a shared memory, a heartfelt letter explaining your feelings, or an experience that creates space for rebuilding trust.' },
    { question: 'What apology gift makes a woman emotional?', answer: 'A personal letter that honestly addresses the situation, paired with a meaningful keepsake — like a piece of jewelry engraved with a significant date, a custom photo book of your happiest memories, or a surprise plan that shows effort.' },
    { question: 'What apology gift makes a man feel understood?', answer: 'Men appreciate apology gifts that show effort and understanding. A planned experience he will enjoy, a practical luxury item he mentioned, or a sincere letter paired with a small meaningful token.' },
    { question: 'Should I give an apology gift in person?', answer: 'Yes — an apology gift is most impactful when given in person with a sincere conversation. The physical presence and honest words together create the foundation for rebuilding trust.' },
    { question: 'Can a romantic gesture fix a relationship?', answer: 'A romantic gesture alone cannot fix a relationship, but it can open the door to healing. The most important part is the sincere conversation and commitment to change. A gift shows you care, but words and actions rebuild trust.' },
    { question: 'What are the best apology gifts for her?', answer: 'The best apology gifts for her include personalized jewelry, handwritten letters, custom photo albums, spa experiences, and romantic surprise dates. Choose something that reflects her personality and shows you truly understand what she values.' },
    { question: 'What are the best apology gifts for him?', answer: 'The best apology gifts for him include premium accessories, experience gifts like concert tickets or weekend getaways, custom keepsakes, grooming sets, and thoughtful items that align with his hobbies and interests.' },
    { question: 'Can gifts save a relationship?', answer: 'Gifts alone cannot save a relationship, but they can be a powerful symbol of your commitment to change. A sincere apology paired with meaningful action and consistent effort over time is what truly heals a relationship.' },
    { question: 'What should I write in an apology gift?', answer: 'Write honestly about what happened, take full responsibility without excuses, express genuine remorse, acknowledge the hurt caused, and share your commitment to doing better. Keep it personal and specific to your situation.' },
    { question: 'Are personalized apology gifts better?', answer: 'Yes, personalized apology gifts are often more meaningful because they show extra thought and effort. Custom engravings, photo books, and monogrammed items demonstrate that you invested time in creating something unique for your partner.' },
    { question: 'What apology gifts work for long distance relationships?', answer: 'For long distance relationships, consider sending a care package with handwritten letters, a custom star map of a significant date, a subscription box, a surprise delivery of their favorite treats, or a planned virtual date experience.' },
    { question: 'How much should I spend on an apology gift?', answer: 'The amount you spend matters less than the thought behind it. Focus on choosing something meaningful within your budget. A heartfelt letter with a small thoughtful gift can be more powerful than an expensive item without sincerity.' },
    { question: 'What is a luxury apology gift?', answer: 'A luxury apology gift is a premium item that shows you went above and beyond to express regret. This could include designer jewelry, a luxury watch, a high-end spa package, a first-class weekend getaway, or a custom-made piece of art.' },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': 'https://myloveverse.com/gifts/apology-gifts', url: 'https://myloveverse.com/gifts/apology-gifts', name: 'Meaningful Apology Gifts (2026) | LoveVerse', description: 'Discover apology gifts that speak from the heart. Personalized keepsakes and heartfelt experiences to help heal and rebuild connection.', inLanguage: 'en-US' },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://myloveverse.com/' }, { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://myloveverse.com/gifts' }, { '@type': 'ListItem', position: 3, name: 'Apology Gifts', item: 'https://myloveverse.com/gifts/apology-gifts' }] },
      { '@type': 'FAQPage', mainEntity: faqs.map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) },
      {
        '@type': 'ItemList',
        'name': 'Best Apology Gifts',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Personalized Photo Frame' },
          { '@type': 'ListItem', 'position': 2, 'name': 'Custom Jewelry' },
          { '@type': 'ListItem', 'position': 3, 'name': 'Romantic Experience Gift' },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#faf7f2]">
      {/* HERO */}
      <section className="relative isolate overflow-hidden min-h-screen flex items-center">
        <div className="absolute inset-0 -z-10">
          <SmartImage src={images.hero} alt="Thoughtful apology gift arrangements" fill className="object-cover" priority
          variant="hero"
        />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs sm:text-sm uppercase tracking-[0.4em] text-rose-300 mb-6">LoveVerse Curated</p>
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
            Apology Gifts
            <span className="block mt-2">That Speak From The Heart</span>
          </h1>
          <p className="mt-8 text-base sm:text-lg md:text-xl text-rose-100 max-w-7xl mx-auto leading-relaxed">
            When words are not enough, a thoughtful gift can open the door to healing. Curated keepsakes and experiences that show you care.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <Link href="#gift-guides" className="inline-flex items-center justify-center rounded-full bg-white px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-rose-700 shadow-lg shadow-rose-500/20 transition-all hover:bg-rose-50 hover:shadow-xl hover:-translate-y-0.5 w-full sm:w-auto">
              Explore Apology Gifts <ArrowRight className="ml-2 h-5 w-5" />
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
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-rose-600">Thoughtful Collections</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Apology Gifts By Recipient</h2>
            <p className="text-gray-600 mt-4 max-w-7xl mx-auto">Choose a meaningful gift to express your sincere apology.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {[
              { title: 'Apology Gifts For Her', desc: 'Heartfelt and meaningful apology gifts for the woman you love', href: '/gifts/gifts-for-girlfriend', tag: 'Most Thoughtful', image: images.img1 },
              { title: 'Apology Gifts For Him', desc: 'Sincere apology gifts that make him feel understood and valued', href: '/gifts/gifts-for-boyfriend', tag: 'Sincere', image: images.img2 },
              { title: 'Personalized Keepsakes', desc: 'Custom gifts that show you put thought into every detail', href: '/gifts/personalized-romantic-gifts', tag: 'Meaningful', image: images.img4 },
              { title: 'Experience Gifts', desc: 'Shared experiences that create space for healing and connection', href: '/gifts/experience-gifts-for-couples', tag: 'Rebuilding', image: images.proposal },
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

      {/* EDITORIAL CONTENT */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#fffdf9]">
        <div className="max-w-7xl mx-auto prose prose-rose prose-lg">
          <h2>How To Choose The Right Apology Gift</h2>
          <p>An apology gift is not about buying forgiveness — it is about showing that you understand the hurt and are committed to making things right. The most meaningful apology gifts reflect genuine thought, sincere emotion, and a promise to do better.</p>
          
          <h3>Start with sincerity, not the gift</h3>
          <p>Before presenting any gift, have an honest conversation. Acknowledge what happened, take responsibility, and express genuine regret. The gift should come after the apology, not instead of it. When your words are sincere, the gift becomes a symbol of your commitment rather than a distraction.</p>
          
          <h3>Choose something deeply personal</h3>
          <p>The most powerful apology gifts are connected to your relationship's unique history. A book they have been wanting to read, a playlist of songs from your early days, a simple item from a place that holds meaning — these show that you know them on a deeper level and value what you share.</p>
          
          <h3>Include a heartfelt letter</h3>
          <p>A handwritten letter is often more powerful than the gift itself. Write honestly about what happened, why you are sorry, and what you plan to do differently. When paired with a meaningful keepsake, the letter becomes the emotional centerpiece of your apology.</p>
          
          <h3>Pair with a promise for the future</h3>
          <p>The most meaningful apology gifts include a commitment to change. Whether it is a couple experience that rebuilds connection, a journal for better communication, or a plan you will follow through on — the gift becomes the first step in a new direction together.</p>
        </div>
      </section>

      <SectionDivider />

      {/* APOLOGY GIFTS FOR GIRLFRIEND */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto prose prose-rose prose-lg">
          <h2>Apology Gifts For Girlfriend</h2>
          <p>
            Looking for the perfect apology gift for your girlfriend?
            Meaningful gifts, heartfelt letters, flowers, personalized
            keepsakes and romantic surprises can help rebuild trust.
          </p>
        </div>
      </section>

      <SectionDivider />

      {/* APOLOGY GIFTS FOR BOYFRIEND */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#fffdf9]">
        <div className="max-w-7xl mx-auto prose prose-rose prose-lg">
          <h2>Apology Gifts For Boyfriend</h2>
          <p>
            The best apology gifts for him combine sincerity,
            effort and personal meaning. Experience gifts,
            premium accessories and custom keepsakes work well.
          </p>
        </div>
      </section>

      <SectionDivider />

      {/* APOLOGY GIFTS FOR WIFE */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto prose prose-rose prose-lg">
          <h2>Apology Gifts For Wife</h2>
          <p>
            Show your wife that you value your relationship
            with thoughtful apology gifts that focus on
            rebuilding connection and appreciation.
          </p>
        </div>
      </section>

      <SectionDivider />

      {/* APOLOGY GIFTS FOR HUSBAND */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#fffdf9]">
        <div className="max-w-7xl mx-auto prose prose-rose prose-lg">
          <h2>Apology Gifts For Husband</h2>
          <p>
            Apology gifts for husbands should emphasize
            understanding, effort and meaningful actions.
            Shared experiences often work better than expensive items.
          </p>
        </div>
      </section>

      <SectionDivider />

      {/* 20 BEST APOLOGY GIFT IDEAS */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-rose-600">Curated List</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">20 Best Apology Gift Ideas</h2>
            <p className="text-gray-600 mt-4 max-w-7xl mx-auto">Thoughtfully curated apology gifts that show genuine remorse and a commitment to making things right.</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                'Handwritten apology letter',
                'Personalized photo frame',
                'Custom star map',
                'Memory scrapbook',
                'Love coupon book',
                'Romantic dinner date',
                'Spa experience',
                'Weekend getaway',
                'Luxury flowers',
                'Custom jewelry',
                'Message in a bottle',
                'Relationship journal',
                'Couple experience box',
                'Matching bracelets',
                'Customized music plaque',
                'Love jar with notes',
                'Favorite book collection',
                'Chocolate gift box',
                'Memory video montage',
                'Surprise date night',
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 rounded-2xl bg-white border border-gray-100 p-4 shadow-sm hover:shadow-md hover:border-rose-200 transition-all duration-300">
                  <span className="flex-shrink-0 h-8 w-8 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 font-bold text-sm">{i + 1}</span>
                  <span className="text-gray-800 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* INTERNAL LINK GRID */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#f8f3ee]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-rose-600">More Gift Guides</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Explore LoveVerse Gift Collections</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { title: 'Gifts For Girlfriend', href: '/gifts/gifts-for-girlfriend' },
              { title: 'Gifts For Boyfriend', href: '/gifts/gifts-for-boyfriend' },
              { title: 'Gifts For Wife', href: '/gifts/gifts-for-wife' },
              { title: 'Gifts For Husband', href: '/gifts/gifts-for-husband' },
              { title: 'Personalized Gifts', href: '/gifts/personalized-romantic-gifts' },
              { title: 'Luxury Gifts', href: '/gifts/luxury-romantic-gifts' },
              { title: 'Long Distance Gifts', href: '/gifts/long-distance-gifts' },
              { title: 'Proposal Gifts', href: '/gifts/proposal-gifts' },
              { title: 'Soulmate Gifts', href: '/gifts/soulmate-gifts' },
              { title: 'Birthday Gifts', href: '/gifts/birthday-gifts' },
              { title: 'Christmas Gifts', href: '/gifts/christmas-gifts' },
              { title: 'Experience Gifts', href: '/gifts/experience-gifts-for-couples' },
              { title: 'Under ₹500', href: '/gifts/under-500' },
              { title: 'Under ₹1000', href: '/gifts/under-1000' },
              { title: 'Under ₹2000', href: '/gifts/under-2000' },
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
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Apology Gift FAQs</h2>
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
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold leading-tight">The best apology is sincere words followed by meaningful action.</h2>
          <p className="mt-8 text-base sm:text-lg max-w-7xl mx-auto text-rose-100">
            Let LoveVerse help you find a gift that opens the door to healing.<br />Because every relationship deserves a chance to grow stronger.
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link href="/gifts/personalized-romantic-gifts" className="inline-flex items-center justify-center rounded-full bg-white px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-rose-700 shadow-lg shadow-rose-500/20 transition hover:bg-rose-100 hover:shadow-xl">Personalized Gifts <ArrowRight className="ml-2 h-5 w-5" /></Link>
            <Link href="/gifts" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-white transition hover:bg-white/20">All Gift Guides</Link>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}