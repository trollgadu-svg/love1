import { Metadata } from 'next';
import Link from 'next/link';
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';

import HeroSection from '@/components/gifts/redesigned/HeroSection';
import FeaturedCollections from '@/components/gifts/redesigned/FeaturedCollections';
import BudgetSection from '@/components/gifts/redesigned/BudgetSection';
import SEOGrid from '@/components/gifts/redesigned/SEOGrid';
import FAQSection from '@/components/gifts/redesigned/FAQSection';
import InternalLinkingHub from '@/components/gifts/redesigned/InternalLinkingHub';
import { LightweightCTA, FinalCTA } from '@/components/gifts/redesigned/CTASections';

export const metadata: Metadata = {
  title: 'Romantic Gift Ideas for Couples, Girlfriend & Boyfriend (2026) | LoveVerse',
  description: 'Find romantic gift ideas for your girlfriend, boyfriend or partner, with thoughtful picks for birthdays, anniversaries and Christmas. Browse by recipient, occasion and budget.',
  keywords: 'romantic gifts, gifts for girlfriend, gifts for boyfriend, luxury romantic gifts, personalized romantic gifts, anniversary gifts, birthday gifts, christmas gifts, apology gifts, long distance gifts, valentines day gifts, wedding gifts, proposal gifts, under 500 gifts, under 1000 gifts, under 2000 gifts, under 5000 gifts, under 10000 gifts, soulmate gifts, experience gifts',
  alternates: {
    canonical: "https://www.myloveverse.com/gifts",
  },

    openGraph: {
      title: 'Romantic Gift Ideas for Couples, Girlfriend & Boyfriend | LoveVerse',
      description: 'Browse thoughtful romantic gifts by recipient, occasion and budget.',
      url: "https://www.myloveverse.com/gifts",
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: "/og/gifts.jpg",
          width: 1200,
          height: 630,
          alt: 'Romantic gift ideas from LoveVerse',
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: 'Romantic Gift Ideas for Couples, Girlfriend & Boyfriend | LoveVerse',
      description: 'Browse thoughtful romantic gifts by recipient, occasion and budget.',
      images: ["/og/gifts.jpg"],
    },
  };

const faqs = [
  { question: 'What is the best romantic gift for her?', answer: 'A personalized gift is often the most meaningful because it shows that you paid attention to her tastes, memories, and future.' },
  { question: 'What is the best romantic gift for him?', answer: 'The best romantic gift for him is something that feels thoughtful and useful. Choose an item that aligns with his passions.' },
  { question: 'What are the most meaningful anniversary gifts?', answer: 'Meaningful anniversary gifts honor your time together and the story you are still creating.' },
  { question: 'What are luxury gifts for couples?', answer: 'Luxury gifts for couples combine elegant quality with a shared emotional experience.' },
  { question: 'What is a meaningful Valentine\'s gift?', answer: 'A meaningful Valentine\'s gift pairs romance and personalization.' },
  { question: 'What are personalized romantic gift ideas?', answer: 'Personalized romantic gift ideas include engraved jewelry, custom artwork, monogrammed accessories, bespoke fragrance, and a photo book filled with love notes.' },
  { question: 'How do I choose the right gift for my girlfriend?', answer: 'Start by listening for the details she mentions most often. Look for clues in her style, her favorite experiences, and the memories she treasures.' },
  { question: 'How do I choose the right gift for my boyfriend?', answer: 'Think about the things he enjoys and the moments that make him feel seen.' },
  { question: 'What gift makes a woman emotional?', answer: 'A gift that makes a woman emotional often includes a personal story, a heartfelt message, and thoughtful details.' },
  { question: 'What gift makes a man feel appreciated?', answer: 'Men feel appreciated when the gift reflects an understanding of who they are.' },
  { question: 'What are the top gifts for long distance relationships?', answer: 'Top gifts for long distance relationships create closeness and shared memory.' },
  { question: 'How can I make a gift feel more luxurious?', answer: 'Make a gift feel more luxurious with premium materials, elegant packaging, and a polished presentation.' },
  { question: 'What romantic gift can I give on a budget?', answer: 'A romantic budget gift can still feel premium when chosen with care and presented beautifully.' },
  { question: 'What is the most memorable proposal gift?', answer: 'The most memorable proposal gift enhances the moment without overshadowing it.' },
  { question: 'How can I personalize a romantic gift?', answer: 'Personalize a romantic gift by adding names, dates, locations, or shared symbols.' },
  { question: 'What are the best gifts for first anniversaries?', answer: 'First anniversary gifts should celebrate your first year together with something thoughtful and memorable.' },
  { question: 'What are the most popular Valentine\'s Day gifts?', answer: 'Popular Valentine\'s Day gifts include premium chocolate, flowers, jewelry, intimate experiences, and personalized keepsakes.' },
  { question: 'What gifts are perfect for wedding celebrations?', answer: 'Wedding celebration gifts should feel elegant, thoughtful, and supportive of the couple\'s future.' },
  { question: 'How can I turn a gift into an experience?', answer: 'Turn a gift into an experience by pairing a physical item with a shared moment.' },
  { question: 'What are the best luxury gifts under ₹50,000?', answer: 'Luxury gifts under ₹50,000 can still feel premium when you focus on quality and presentation.' },
  { question: 'What are thoughtful gifts for her birthday?', answer: 'Thoughtful birthday gifts for her reflect her personality and your relationship.' },
  { question: 'What are thoughtful gifts for his birthday?', answer: 'Thoughtful birthday gifts for him combine his interests with a premium feel.' },
  { question: 'How do I make a romantic gift feel timeless?', answer: 'A romantic gift feels timeless when it is elegant, well-made, and emotionally resonant.' },
  { question: 'What are the best creative date-night gifts?', answer: 'Creative date-night gifts include surprise dinner kits, unique experience vouchers, curated playlists, or themed gift boxes.' },
  { question: 'How can I elevate a classic romantic gift?', answer: 'Elevate a classic romantic gift with personalization, premium presentation, or a thoughtful experience.' },
  { question: 'What gift helps build lasting memories?', answer: 'A gift that helps build lasting memories creates a shared experience or becomes a treasured keepsake.' },
  { question: 'Can a luxury gift be budget-friendly?', answer: 'Yes, a luxury gift can be budget-friendly when you prioritize quality, presentation, and thoughtful details over price.' },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': 'https://www.myloveverse.com/gifts', url: 'https://www.myloveverse.com/gifts', name: 'Romantic Gift Ideas for Couples, Girlfriend & Boyfriend | LoveVerse', description: 'Browse romantic gift ideas by recipient, occasion and budget.', inLanguage: 'en-US' },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.myloveverse.com/' }, { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://www.myloveverse.com/gifts' }] },
    { '@type': 'Organization', name: 'LoveVerse', url: 'https://www.myloveverse.com' },
    { '@type': 'FAQPage', mainEntity: faqs.map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) },
  ],
};

export default function GiftsPage() {
  return (
    <main className="min-h-screen bg-[#faf7f2]">
      {/* ===== 1. HERO ===== */}
      <HeroSection />

      {/* ===== 2. FEATURED COLLECTIONS ===== */}
      <FeaturedCollections />

      <section className="px-4 py-12 sm:px-6 sm:py-16" aria-labelledby="romantic-gift-start">
        <div className="mx-auto max-w-6xl">
          <h2 id="romantic-gift-start" className="text-2xl font-bold text-gray-900 sm:text-4xl">Where to start with a romantic gift</h2>
          <p className="mt-3 max-w-3xl text-gray-700">Choose one detail your partner cares about, then match the gift to the occasion. These ideas are starting points you can make your own.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'For a girlfriend', idea: 'Make a small photo book of ordinary moments and write why each one matters.', href: '/gifts/gifts-for-girlfriend', label: 'Gifts for girlfriend' },
              { title: 'For a boyfriend', idea: 'Plan an activity around a hobby he already enjoys, with the booking details handled.', href: '/gifts/gifts-for-boyfriend', label: 'Gifts for boyfriend' },
              { title: 'For an anniversary', idea: 'Pair a keepsake from a shared memory with an experience you can enjoy together.', href: '/gifts/anniversary-gifts', label: 'Anniversary gifts' },
              { title: 'For Christmas', idea: 'Build a cozy holiday box around their favorite drink, snack or winter activity.', href: '/gifts/christmas-gifts', label: 'Christmas gifts' },
            ].map((pick) => (
              <div key={pick.title} className="rounded-2xl border border-rose-100 bg-white p-5 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900">{pick.title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-700">{pick.idea}</p>
                <Link href={pick.href} className="mt-4 inline-block text-sm font-semibold text-rose-700 underline underline-offset-4">{pick.label}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 3. WHY LOVERVERSE ===== */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#f8f3ee]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-600">Why Choose Us</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">The LoveVerse Difference</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { heading: 'Choose by the person', text: 'Start with the recipient\'s interests, routines and the details they have mentioned. Our guides offer ideas for partners and couples at different stages.' },
              { heading: 'Compare practical details', text: 'Look beyond the presentation: check sizing, delivery, returns and whether the gift fits the recipient before you buy.' },
              { heading: 'Personalized Gift Inspiration', text: 'Generic recommendations don\'t work for love. We help you match gifts to personality, relationship stage, and the unique story you share.' },
              { heading: 'Experience First Philosophy', text: 'We believe the best gifts create memories, not clutter. Our focus is on experiences, presentation, and the emotional journey.' },
            ].map((item, i) => (
              <div key={i} className="border-t-2 border-pink-200 pt-5">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900">{item.heading}</h3>
                <p className="mt-3 text-gray-600 text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 5. BUDGET CATEGORIES ===== */}
      <BudgetSection />


      {/* ===== 8. SEO GRID ===== */}
      <SEOGrid />

      {/* ===== 9. LIGHTWEIGHT CTA (solid bg, no images) ===== */}
      <LightweightCTA />

      {/* ===== 10. EXTENDED EDITORIAL CONTENT ===== */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-[#fffdf9]">
        <div className="max-w-6xl mx-auto prose prose-pink prose-lg">
          <h2>How To Choose Romantic Gifts That Feel Luxurious</h2>
          <p>Luxury is a feeling, not just a price tag. The most meaningful romantic gifts are the ones crafted for your partner&apos;s tastes, presented beautifully, and given at the right moment.</p>
          <h3>Build trust with every gift</h3>
          <p>When you choose a romantic gift, think beyond the object. Consider how it will be used, remembered, and displayed. A high-quality gift that fits your partner&apos;s lifestyle becomes a symbol of your care.</p>
          <h3>Match the gift to the relationship season</h3>
          <p>Early relationship gifts are about discovery. Anniversary and milestone gifts are about celebration. Proposal and wedding gifts are about commitment. Align your choice with the stage of your love story.</p>
          <h3>Personalize without overthinking</h3>
          <p>Engravings, custom messages, and shared dates turn ordinary objects into treasured keepsakes.</p>
          <h3>Create a complete romantic experience</h3>
          <p>Pairing a physical gift with an experience is one of the easiest ways to elevate it. A luxury watch and a weekend escape, a custom song and a candlelit dinner — these combinations are what LoveVerse calls unforgettable.</p>
        </div>
      </section>

      {/* ===== 11. FAQ ===== */}
      <FAQSection faqs={faqs} />

      {/* ===== 12. GIFT FINDER ===== */}
      <GiftFinderBanner heading="Can't Decide?" description="Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect romantic gift based on budget, personality, occasion, and relationship stage." />

      {/* ===== 13. INTERNAL LINKING HUB ===== */}
      <InternalLinkingHub />

      {/* ===== 14. FINAL CTA ===== */}
      <FinalCTA />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
