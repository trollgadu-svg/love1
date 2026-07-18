import { Metadata } from 'next'
import { getSEOTitle } from '@/lib/seo-utils';;
import Link from 'next/link';
import { SmartImage } from "@/components/ui/SmartImage";
import FAQAccordion from '../../components/gifts/FAQAccordion';
import { Gift, ArrowRight, ChevronRight } from 'lucide-react';

const SectionDivider = () => (
  <div className="mx-auto my-16 flex items-center justify-center gap-4 text-amber-300 text-sm uppercase tracking-[0.45em]">
    <span className="inline-block h-px w-16 bg-amber-200" />
    <span>♥</span>
    <span className="inline-block h-px w-16 bg-amber-200" />
  </div>
);

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "101 Romantic Gift Ideas for Couples (2026) | LoveVerse",
  description: 'Discover romantic gifts for girlfriend, boyfriend, anniversary, birthday, Valentine\'s Day, Christmas, apology, long distance, luxury and personalized gifts. Explore premium gift guides and budget-friendly ideas under ₹500, ₹1,000, ₹2,000, ₹5,000, and ₹10,000.',
  keywords: 'romantic gifts, gifts for girlfriend, gifts for boyfriend, luxury romantic gifts, personalized romantic gifts, anniversary gifts, birthday gifts, christmas gifts, apology gifts, long distance gifts, valentines day gifts, wedding gifts, proposal gifts, under 500 gifts, under 1000 gifts, under 2000 gifts, under 5000 gifts, under 10000 gifts, soulmate gifts, experience gifts',
  alternates: {
    canonical: "https://myloveverse.com/gifts",
  },

    openGraph: {
      title: "Gifts For Girlfriend",
      description: "Discover romantic gifts for girlfriend, boyfriend, anniversary, birthday, Valentine\\",
      url: "https://myloveverse.com/gifts",
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: "/og/gifts.jpg",
          width: 1200,
          height: 630,
          alt: "Gifts For Girlfriend",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "101 Romantic Gift Ideas for Couples (2026) | LoveVerse",
      description: "Discover romantic gifts for girlfriend, boyfriend, anniversary, birthday, Valentine\\",
      images: ["/og/gifts.jpg"],
    },
  };

const images = {
  hero: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998544/kira-auf-der-heide-IPx7J1n_xUc-unsplash_gep3lq.jpg',
  img1: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998539/tamara-bellis-IwVRO3TLjLc-unsplash_pwbrfa.jpg',
  img2: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998542/harper-sunday-uRuF9ABj0NY-unsplash_lzjp6i.jpg',
  img3: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998538/maddi-bazzocco-lk7s8i5NdqE-unsplash_b8w2ee.jpg',
  img4: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998537/nexaro-studio-FgTgTAyCgwQ-unsplash_adq5en.jpg',
  img5: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998539/carlos-esteves-1MWbwTaeJIA-unsplash_egsyva.jpg',
  img6: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998539/sabrianna-AhIQL2CKq7g-unsplash_ipff5t.jpg',
  candles: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop',
  proposal: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1200&auto=format&fit=crop',
  wedding: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop',
  anniversary: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781442821/resized_travis-grossen--CaJIE1MiA4-unsplash_ttfkgk.webp',
  cta: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998544/kira-auf-der-heide-IPx7J1n_xUc-unsplash_gep3lq.jpg',
};

const editorialImgs = [
  { src: images.img1, alt: 'Luxury romantic gift display with silk ribbons' },
  { src: images.img2, alt: 'Couple sharing an elegant dinner experience' },
  { src: images.img4, alt: 'Wrapped keepsake gift box with gold accents' },
  { src: images.img5, alt: 'Luxury travel gift set with candlelight' },
  { src: images.img6, alt: 'Romantic gift presentation with soft lighting' },
];

const seoLinks = [
  { title: 'Gifts For Girlfriend', href: '/gifts/gifts-for-girlfriend' },
  { title: 'Gifts For Boyfriend', href: '/gifts/gifts-for-boyfriend' },
  { title: 'Luxury Romantic Gifts', href: '/gifts/luxury-romantic-gifts' },
  { title: 'Anniversary Gifts', href: '/gifts/anniversary-gifts' },
  { title: 'Birthday Gifts', href: '/gifts/birthday-gifts' },
  { title: 'Christmas Gifts', href: '/gifts/christmas-gifts' },
  { title: 'Apology Gifts', href: '/gifts/apology-gifts' },
  { title: 'Long Distance Gifts', href: '/gifts/long-distance-gifts' },
  { title: 'Personalized Gifts', href: '/gifts/personalized-romantic-gifts' },
  { title: 'Experience Gifts', href: '/gifts/experience-gifts-for-couples' },
  { title: 'Valentine Gifts', href: '/gifts/valentines-day-gifts' },
  { title: 'Proposal Gifts', href: '/gifts/proposal-gifts' },
  { title: 'Wedding Gifts', href: '/gifts/wedding-gifts' },
  { title: 'Soulmate Gifts', href: '/gifts/soulmate-gifts' },
  { title: 'Gifts For Wife', href: '/gifts/gifts-for-wife' },
  { title: 'Gifts For Husband', href: '/gifts/gifts-for-husband' },
  { title: 'Under ₹500 Gifts', href: '/gifts/under-500' },
  { title: 'Under ₹1,000 Gifts', href: '/gifts/under-1000' },
  { title: 'Under ₹2,000 Gifts', href: '/gifts/under-2000' },
  { title: 'Under ₹5,000 Gifts', href: '/gifts/under-5000' },
  { title: 'Under ₹10,000 Gifts', href: '/gifts/under-10000' },
  { title: 'Surprise Box Ideas', href: '/gifts/romantic-surprise-box-ideas' },
];

export default function GiftsPage() {
  const editorialSections = [
    {
      id: 'girlfriend',
      title: 'Romantic Gifts For Girlfriend',
      introduction: 'The best romantic gifts for your girlfriend are the ones that feel like they were chosen with her heart in mind. This section helps you go deeper than clichés and create a memory she will carry long after the day is over.',
      subsections: [
        { heading: 'Start with stories she loves', content: 'Pay attention to the details she mentions most: the art she admires, the perfume notes she loves, and the quiet hobbies she returns to. Romantic gifts for girlfriend should feel like a thoughtful extension of those everyday moments.' },
        { heading: 'Personalize the feeling', content: 'Custom engraving, initials, and exact dates make a simple gift sing. For her, a piece of jewelry with a hidden message, a silk scarf printed with a meaningful location, or a handwritten letter tucked into the box can elevate the entire experience.' },
        { heading: 'Balance polish with personality', content: 'Luxury for her does not always mean the most expensive item. It means selecting something beautifully presented that also feels authentic. Pair a quality keepsake with a personal note, or choose an experiential gift that reflects her favorite type of day.' },
        { heading: 'Create a multi-sensory reveal', content: 'Presentation matters just as much as the gift itself. A curated box with texture, scent, and a soft opening experience will make her feel cherished from the first moment.' },
      ],
      conclusion: 'Romantic gifts for girlfriend are strongest when they combine intimacy, story, and presentation.',
    },
    {
      id: 'boyfriend',
      title: 'Romantic Gifts For Boyfriend',
      introduction: 'Romantic gifts for your boyfriend should feel thoughtful, unexpected, and grounded in the parts of his personality that make him feel valued.',
      subsections: [
        { heading: 'Lead with his passions', content: 'Choose gifts that reflect what he already loves and what he has not yet treated himself to. A curated set for his favorite hobby, an upgrade to his daily routine, or an experience that feels like a true surprise.' },
        { heading: 'Make luxury feel easy', content: 'A romantic gift for boyfriend can be a premium experience delivered in a way that feels effortless. A private wine tasting, a custom leather accessory, or a luxe weekend escape.' },
        { heading: 'Honor meaningful moments', content: 'The most romantic gifts for boyfriend often connect to shared memories or future plans. A gift tied to your first trip together, a promise you want to keep, or a milestone you are approaching.' },
        { heading: 'Write it with sincerity', content: 'A note that explains why you chose the gift and what he means to you can turn a practical item into a romantic gesture.' },
      ],
      conclusion: 'The most powerful romantic gifts for boyfriend combine personal context with quality and ease.',
    },
    {
      id: 'luxury',
      title: 'Luxury Romantic Gifts',
      introduction: 'Luxury romantic gifts are not defined solely by price. They are defined by exceptional quality, thoughtful curation, and an emotional payoff that feels lasting.',
      subsections: [
        { heading: 'Choose craftsmanship first', content: 'A luxury romantic gift should feel refined the moment it is held. Quality materials, elegant details, and careful craftsmanship are the foundation.' },
        { heading: 'Pair luxury with intimacy', content: 'The most memorable luxury gifts are the ones that feel personal. A high-end watch is more romantic when it is engraved with a date. A luxury spa package is more meaningful when chosen for the way your partner relaxes.' },
        { heading: 'Create a polished reveal', content: 'Luxury is also about how a gift is presented. Use premium wrapping, soft lighting, and a thoughtful reveal to make the moment feel cinematic.' },
        { heading: 'Select timeless keepsakes', content: 'High-end romantic gifts should feel enduring. Choose items that can be worn, displayed, or revisited for years.' },
      ],
      conclusion: 'Luxury romantic gifts work best when built around your partner\'s tastes and paired with emotional meaning.',
    },
    {
      id: 'personalized',
      title: 'Personalized Romantic Gifts',
      introduction: 'Personalized romantic gifts are among the strongest choices because they turn a present into a private story.',
      subsections: [
        { heading: 'Use meaningful details', content: 'Personalization is most effective when it is specific. Add a favorite lyric, a place name, a shared date, or an inside joke. The best personalized romantic gifts feel like they were created only for your relationship.' },
        { heading: 'Keep the craftsmanship high', content: 'Custom gifts are only luxurious when the execution is refined. Choose premium materials, professional engraving, and elegant design.' },
        { heading: 'Pair it with an experience', content: 'A personalized item becomes even more memorable when gifted alongside a shared experience. Present a custom journal with a reservation for a gallery night.' },
        { heading: 'Make the story visible', content: 'The strongest personalized gifts include a small narrative. Explain why the detail matters, where the date comes from, or what the symbol represents.' },
      ],
      conclusion: 'When personalization is specific, high-quality, and beautifully presented, a romantic gift becomes a keepsake rather than a commodity.',
    },
    {
      id: 'experience',
      title: 'Experience Gifts For Couples',
      introduction: 'Experience gifts for couples are among the most romantic choices because they create stories instead of clutter.',
      subsections: [
        { heading: 'Choose the right pace', content: 'Couples experiences are most romantic when they match your shared rhythm. For some, a relaxed weekend escape feels luxurious. For others, an elevated date night feels more meaningful.' },
        { heading: 'Focus on togetherness', content: 'The strongest experience gifts are those you do together. Choose something that encourages connection, conversation, and shared discovery.' },
        { heading: 'Make it one-of-a-kind', content: 'To make an experience gift feel luxurious, choose details that feel special. A private room, a guided adventure, or a bespoke itinerary creates exclusivity.' },
        { heading: 'Capture the memory', content: 'An experience gift lasts longer when you capture the moment. Bring a small camera, write a note after the day, or create a keepsake.' },
      ],
      conclusion: 'Experience gifts are powerful because they become shared stories. When selected with intention, the memory lasts far beyond the day.',
    },
  ];

  const faqs = [
    { question: 'What is the best romantic gift for her?', answer: 'A personalized gift is often the most meaningful because it shows that you paid attention to her tastes, memories, and future. Think about what she loves most, then choose a premium keepsake or experience that reflects those details.' },
    { question: 'What is the best romantic gift for him?', answer: 'The best romantic gift for him is something that feels thoughtful and useful. Choose an item that aligns with his passions, whether it is a luxury accessory, an experience he has wanted to try, or a curated daily ritual.' },
    { question: 'What are the most meaningful anniversary gifts?', answer: 'Meaningful anniversary gifts honor your time together and the story you are still creating. Personalized keepsakes, luxury experiences, custom jewelry, and memory-driven gifts all work well.' },
    { question: 'What are luxury gifts for couples?', answer: 'Luxury gifts for couples combine elegant quality with a shared emotional experience. Think tailored travel moments, premium dining experiences, designer keepsakes, or custom couple gifts.' },
    { question: 'What is a meaningful Valentine\'s gift?', answer: 'A meaningful Valentine\'s gift pairs romance and personalization. Choose something that reflects your partner\'s preferences, such as a custom piece of jewelry, a private dinner, or a keepsake.' },
    { question: 'What are personalized romantic gift ideas?', answer: 'Personalized romantic gift ideas include engraved jewelry, custom artwork, monogrammed accessories, bespoke fragrance, and a photo book filled with love notes.' },
    { question: 'How do I choose the right gift for my girlfriend?', answer: 'Start by listening for the details she mentions most often. Look for clues in her style, her favorite experiences, and the memories she treasures.' },
    { question: 'How do I choose the right gift for my boyfriend?', answer: 'Think about the things he enjoys and the moments that make him feel seen. Choose a gift that feels practical yet luxurious, such as a premium accessory or curated experience.' },
    { question: 'What gift makes a woman emotional?', answer: 'A gift that makes a woman emotional often includes a personal story, a heartfelt message, and thoughtful details. A custom keepsake or surprise experience tied to your history can open her heart.' },
    { question: 'What gift makes a man feel appreciated?', answer: 'Men feel appreciated when the gift reflects an understanding of who they are. A thoughtful experience, a premium accessory, or a personalized item paired with gratitude communicates appreciation.' },
    { question: 'What are the top gifts for long distance relationships?', answer: 'Top gifts for long distance relationships create closeness and shared memory. A surprise care package, a customized photo album, or matching keepsakes can help bridge distance.' },
    { question: 'How can I make a gift feel more luxurious?', answer: 'Make a gift feel more luxurious with premium materials, elegant packaging, and a polished presentation. Choose quality over quantity, add thoughtful details.' },
    { question: 'What romantic gift can I give on a budget?', answer: 'A romantic budget gift can still feel premium when chosen with care and presented beautifully. A heartfelt note, a handmade keepsake, or a memorable date night at home can express deep emotion.' },
    { question: 'What is the most memorable proposal gift?', answer: 'The most memorable proposal gift enhances the moment without overshadowing it. A custom ring box, a thoughtful keepsake, or beautifully designed presentation detail makes the proposal feel special.' },
    { question: 'How can I personalize a romantic gift?', answer: 'Personalize a romantic gift by adding names, dates, locations, or shared symbols. Choose a detail meaningful to your relationship.' },
    { question: 'What are the best gifts for first anniversaries?', answer: 'First anniversary gifts should celebrate your first year together with something thoughtful and memorable. Consider classic keepsakes, engraved jewelry, or a curated memory book.' },
    { question: 'What are the most popular Valentine\'s Day gifts?', answer: 'Popular Valentine\'s Day gifts include premium chocolate, flowers, jewelry, intimate experiences, and personalized keepsakes.' },
    { question: 'What gifts are perfect for wedding celebrations?', answer: 'Wedding celebration gifts should feel elegant, thoughtful, and supportive of the couple\'s future. Timeless home items, luxury experiences, or heirloom-quality gifts make excellent choices.' },
    { question: 'How can I turn a gift into an experience?', answer: 'Turn a gift into an experience by pairing a physical item with a shared moment. Present a custom keepsake before a romantic outing, or gift a luxurious item with a planned evening.' },
    { question: 'What are the best luxury gifts under ₹50,000?', answer: 'Luxury gifts under ₹50,000 can still feel premium when you focus on quality and presentation. Select beautifully designed accessories, personalized keepsakes, or curated experiences.' },
    { question: 'What are thoughtful gifts for her birthday?', answer: 'Thoughtful birthday gifts for her reflect her personality and your relationship. Consider something she has wanted, a personalized keepsake, or a curated experience.' },
    { question: 'What are thoughtful gifts for his birthday?', answer: 'Thoughtful birthday gifts for him combine his interests with a premium feel. Choose a quality accessory, a meaningful experience, or a personalized item.' },
    { question: 'How do I make a romantic gift feel timeless?', answer: 'A romantic gift feels timeless when it is elegant, well-made, and emotionally resonant. Choose classic materials, understated design, and meaningful personalization.' },
    { question: 'What are the best creative date-night gifts?', answer: 'Creative date-night gifts include surprise dinner kits, unique experience vouchers, curated playlists, or themed gift boxes.' },
    { question: 'How can I elevate a classic romantic gift?', answer: 'Elevate a classic romantic gift with personalization, premium presentation, or a thoughtful experience. A classic bouquet feels more special with a custom message.' },
    { question: 'What gift helps build lasting memories?', answer: 'A gift that helps build lasting memories creates a shared experience or becomes a treasured keepsake. A photo book, custom jewelry, or an immersive couple experience all work.' },
    { question: 'Can a luxury gift be budget-friendly?', answer: 'Yes, a luxury gift can be budget-friendly when you prioritize quality, presentation, and thoughtful details over price. Smaller premium items and curated experiences feel luxurious.' },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': 'https://myloveverse.com/gifts', url: 'https://myloveverse.com/gifts', name: 'Luxury Romantic Gifts & Gift Ideas | LoveVerse', description: 'Discover romantic gifts for girlfriend, boyfriend, anniversary, Valentine\'s Day, luxury and personalized gifts.', inLanguage: 'en-US' },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://myloveverse.com/' }, { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://myloveverse.com/gifts' }] },
      { '@type': 'Organization', name: 'LoveVerse', url: 'https://myloveverse.com' },
      { '@type': 'FAQPage', mainEntity: faqs.map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) },
    ],
  };

  return (
    <main className="min-h-screen bg-[#faf7f2]">
      {/* ===== HERO ===== */}
      <section className="relative isolate overflow-hidden min-h-screen flex items-center">
        <div className="absolute inset-0 -z-10">
          <SmartImage src={images.hero} alt="Editorial luxury gift styling" className="object-cover" priority variant="hero" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-7xl mx-auto">
            <p className="text-xs sm:text-sm uppercase tracking-[0.4em] text-pink-300 mb-6">Luxury Editorial Collection</p>
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
              Luxury Romantic Gifts
              <span className="block mt-2">For Every Love Story</span>
            </h1>
            <p className="mt-8 text-base sm:text-lg md:text-xl text-pink-100 max-w-7xl mx-auto leading-relaxed">
              Editorial photography, premium presentation, and ideas chosen to feel as polished as the moment they create.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
              <Link href="/gifts/luxury-romantic-gifts" className="inline-flex items-center justify-center rounded-full bg-white px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-pink-700 shadow-lg shadow-pink-500/20 transition-all hover:bg-pink-50 hover:shadow-xl hover:-translate-y-0.5 w-full sm:w-auto">
                Explore Collection <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link href="/gifts/gifts-for-girlfriend" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-white transition-all hover:bg-white/20 hover:border-white/50 w-full sm:w-auto">
                View Luxury Gifts
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ===== FEATURED COLLECTIONS ===== */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-600">Curated Collections</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Featured Collections</h2>
            <p className="text-gray-600 mt-4 max-w-7xl mx-auto">The most sought-after gift guides, presented as large editorial features.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {[
              { title: 'Gifts For Girlfriend', desc: 'Romantic, personalized, and luxury gift ideas for the woman you love', href: '/gifts/gifts-for-girlfriend', tag: 'Most Popular', image: images.img1 },
              { title: 'Gifts For Boyfriend', desc: 'Unique, thoughtful gifts to show him how much he means to you', href: '/gifts/gifts-for-boyfriend', tag: 'Trending', image: images.img2 },
              { title: 'Luxury Romantic Gifts', desc: 'Premium and high-end gifts for special occasions', href: '/gifts/luxury-romantic-gifts', tag: 'Editor\'s Pick', image: images.img3 },
              { title: 'Anniversary Gifts', desc: 'Celebrate your love story with meaningful anniversary gift ideas', href: '/gifts/anniversary-gifts', tag: 'Popular', image: images.anniversary },
            ].map((cat, i) => (
              <Link key={i} href={cat.href} className="group block rounded-[32px] overflow-hidden bg-white shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                <div className="relative aspect-[4/5] sm:aspect-[4/3] overflow-hidden">
                  <SmartImage src={cat.image} alt={cat.title} className="object-cover transition-transform duration-700 group-hover:scale-110" aspectRatio="4/5" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 lg:p-8">
                    <span className="inline-block text-xs uppercase tracking-[0.2em] text-pink-300 bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full mb-3">{cat.tag}</span>
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white">{cat.title}</h3>
                    <p className="text-sm text-pink-100 mt-2 line-clamp-2">{cat.desc}</p>
                    <div className="mt-4 text-white font-semibold text-sm inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                      Explore <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/gifts/gifts-for-girlfriend" className="inline-flex items-center gap-2 text-pink-600 font-semibold text-sm uppercase tracking-[0.15em] hover:text-pink-700 transition-colors">
              View All Collections <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ===== THE LOVERVERSE DIFFERENCE ===== */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#f8f3ee]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-600">Why Choose Us</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">The LoveVerse Difference</h2>
          </div>
          <div className="space-y-20">
            {[
              { heading: 'Curated By Romance Experts', text: 'Every gift in our collection is handpicked by relationship specialists who understand the emotional weight of a thoughtful present. We don\'t just list products — we curate experiences that resonate.', image: images.img1 },
              { heading: 'Luxury Editorial Standards', text: 'Each gift is presented with the polish of a luxury lifestyle feature. We photograph, describe, and recommend with the same editorial rigor as the world\'s finest magazines — because love deserves nothing less.', image: images.img4 },
            ].map((item, i) => (
              <div key={i} className={`grid gap-8 lg:gap-12 items-center lg:grid-cols-2 ${i % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={`${i % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">{item.heading}</h3>
                  <p className="mt-6 text-gray-600 text-base sm:text-lg leading-relaxed max-w-xl">{item.text}</p>
                </div>
                <div className={`${i % 2 === 1 ? 'lg:col-start-1' : ''} relative overflow-hidden rounded-[32px] shadow-xl aspect-[4/5] sm:min-h-[500px]`}>
                  <SmartImage src={item.image} alt={item.heading} className="object-cover" aspectRatio="4/5" />
                </div>
              </div>
            ))}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                { heading: 'Personalized Gift Inspiration', text: 'Generic recommendations don\'t work for love. We help you match gifts to personality, relationship stage, and the unique story you share.' },
                { heading: 'Experience First Philosophy', text: 'We believe the best gifts create memories, not clutter. Our focus is on experiences, presentation, and the emotional journey — not just the object.' },
              ].map((item, i) => (
                <div key={i} className="border-t-2 border-pink-200 pt-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900">{item.heading}</h3>
                  <p className="mt-4 text-gray-600 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ===== CURATED EDITORIAL GUIDES ===== */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#fffdf9]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-600">Gift Guides</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Curated Editorial Collections</h2>
          </div>
          <div className="space-y-24">
            {editorialSections.map((section, index) => {
              const image = editorialImgs[index % editorialImgs.length];
              const inverted = index % 2 === 1;
              return (
                <article key={section.id} className={`grid gap-8 lg:gap-12 items-center lg:grid-cols-2 ${inverted ? 'lg:grid-flow-col-dense' : ''}`}>
                  <div className={`${inverted ? 'lg:col-start-2' : ''}`}>
                    <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-600">Gift Category</p>
                    <h3 className="mt-3 text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">{section.title}</h3>
                    <p className="mt-5 text-gray-600 max-w-7xl leading-relaxed">{section.introduction}</p>
                    <div className="mt-8 space-y-6">
                      {section.subsections.map((block, bi) => (
                        <div key={bi}>
                          <h4 className="text-lg sm:text-xl font-bold text-gray-900">{block.heading}</h4>
                          <p className="mt-2 text-gray-600 leading-relaxed">{block.content}</p>
                        </div>
                      ))}
                    </div>
                    <p className="mt-8 text-gray-700 italic">{section.conclusion}</p>
                  </div>
                  <div className={`${inverted ? 'lg:col-start-1' : ''} relative overflow-hidden rounded-[32px] bg-slate-950 shadow-xl aspect-[4/5] sm:min-h-[550px]`}>
                    <SmartImage src={image.src} alt={image.alt} className="object-cover" aspectRatio="4/5" />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ===== STORY CARDS ===== */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-600">Love Stories</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Romantic Gifts That Tell A Story</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              { title: 'The Ring That Waited', subtitle: 'A year of saving. One moment that changed everything.', image: images.img1 },
              { title: 'The Memory Book', subtitle: '365 days of notes, tickets, and love folded into pages.', image: images.img2 },
              { title: 'The Paris Surprise', subtitle: 'A secret flight. A Seine proposal. A lifetime together.', image: images.img3 },
            ].map((story, i) => (
              <div key={i} className="group rounded-[32px] overflow-hidden bg-white shadow-xl hover:shadow-2xl transition-all duration-500">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <SmartImage src={story.image} alt={story.title} className="object-cover transition-transform duration-700 group-hover:scale-110" aspectRatio="4/3" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
                <div className="p-5 sm:p-6 lg:p-8">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900">{story.title}</h3>
                  <p className="text-gray-600 mt-3 leading-relaxed">{story.subtitle}</p>
                  <div className="mt-5 text-pink-600 font-semibold inline-flex items-center gap-2 group-hover:gap-3 transition-all">Read the story <ArrowRight className="h-4 w-4" /></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EDITOR'S FAVORITES ===== */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#f8f3ee]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-600">Editor\'s Choice</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Editor\'s Favorites</h2>
            <p className="text-gray-600 mt-4">Five handpicked romantic gifts our editors swear by.</p>
          </div>
          <div className="flex overflow-x-auto gap-6 pb-6 snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0">
            {[
              { title: 'Custom Portrait Illustration', subtitle: 'Personalized art that captures your unique love story.', image: images.img1 },
              { title: 'Luxury Engraved Watch', subtitle: 'An heirloom-quality timepiece with a hidden message.', image: images.img2 },
              { title: 'Private Candlelit Dinner', subtitle: 'An intimate evening curated with their favorite cuisine.', image: images.img3 },
              { title: 'Bespoke Fragrance Set', subtitle: 'A custom-blended scent for your connection.', image: images.img4 },
              { title: 'Weekend Getaway Box', subtitle: 'A complete surprise escape package with romance.', image: images.img5 },
            ].map((item, i) => (
              <div key={i} className="group flex-shrink-0 w-[320px] sm:w-[450px] snap-start rounded-[32px] overflow-hidden bg-white shadow-xl hover:shadow-2xl transition-all duration-500">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <SmartImage src={item.image} alt={item.title} className="object-cover transition-transform duration-700 group-hover:scale-110" aspectRatio="4/5" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 lg:p-8">
                    <h3 className="text-xl sm:text-2xl font-bold text-white">{item.title}</h3>
                    <p className="text-sm text-pink-100 mt-2">{item.subtitle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== OCCASION SECTION ===== */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-600">Gift Ideas By Occasion</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Find The Perfect Gift For Every Moment</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Birthday Gifts', href: '/gifts/birthday-gifts', image:"https://res.cloudinary.com/dsxxjksi2/image/upload/v1781116421/arjun-mj-UEeiZeKFlks-unsplash_ymdfow.jpg" },
              { title: 'Anniversary Gifts', href: '/gifts/anniversary-gifts', image:"https://res.cloudinary.com/dsxxjksi2/image/upload/v1780911169/drew-coffman-llWjwo200fo-unsplash_io4dng.jpg"},
              { title: 'Valentine Gifts', href: '/gifts/valentines-day-gifts', image: images.img1 },
              { title: 'Wedding Gifts', href: '/gifts/wedding-gifts', image:"https://res.cloudinary.com/dsxxjksi2/image/upload/v1780911169/gift-habeshaw-Fs_c9Dh4BZU-unsplash_y3g2u5.jpg" },
              { title: 'Proposal Gifts', href: '/gifts/proposal-gifts', image:"https://res.cloudinary.com/dsxxjksi2/image/upload/v1780911838/everton-vila-AsahNlC0VhQ-unsplash_xcml4m.jpg" },
              { title: 'Christmas Gifts', href: '/gifts/christmas-gifts', image:"https://res.cloudinary.com/dsxxjksi2/image/upload/v1780932093/lon-christensen-GVGBs3oN6pg-unsplash_tajr7i.jpg" },
              { title: 'Long Distance Gifts', href: '/gifts/long-distance-gifts', image: images.img2 },
              { title: 'Apology Gifts', href: '/gifts/apology-gifts', image: images.img3 },
            ].map((item, i) => (
              <Link key={i} href={item.href} className="group block rounded-3xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                <div className="relative h-48 overflow-hidden">
                  <SmartImage src={item.image} alt={item.title} className="object-cover transition-transform duration-500 group-hover:scale-110" aspectRatio="4/3" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-pink-600 transition-colors">{item.title}</h3>
                  <div className="mt-3 text-pink-600 font-semibold text-sm inline-flex items-center gap-2 group-hover:gap-3 transition-all">Explore <ArrowRight className="h-4 w-4" /></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STORIES SECTION ===== */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#f8f3ee]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-600">Real Love Stories</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Stories Behind The Gifts</h2>
          </div>
          <div className="space-y-6">
            {[
              { title: 'How Rahul surprised Priya', summary: 'A jewelry reveal and candlelit evening that became a new family tradition.' },
              { title: 'How David proposed in Paris', summary: 'A surprise Seine cruise, rose petals, and the ring she never expected.' },
              { title: 'How Sarah gifted a memory book', summary: 'A handcrafted scrapbook that turned everyday moments into a romantic keepsake.' },
            ].map((story, i) => (
              <Link key={i} href="#" className="group grid lg:grid-cols-[300px_1fr] rounded-[28px] overflow-hidden bg-white border border-gray-100 hover:shadow-xl transition-all duration-300">
                <div className="relative h-[200px] sm:h-[300px] lg:h-full min-h-[200px] overflow-hidden">
                  <SmartImage src={editorialImgs[i % editorialImgs.length].src} alt={story.title} className="object-cover transition-transform duration-500 group-hover:scale-105" aspectRatio="4/3" />
                </div>
                <div className="p-5 sm:p-6 lg:p-8 flex flex-col justify-center">
                  <div className="text-xs uppercase tracking-[0.35em] text-pink-600 mb-2">{`Story ${i + 1}`}</div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">{story.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{story.summary}</p>
                  <div className="mt-5 text-pink-600 font-semibold inline-flex items-center gap-2 group-hover:gap-3 transition-all">Read Story <ArrowRight className="h-4 w-4" /></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== RELATIONSHIP TIMELINE ===== */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-600">Relationship Milestones</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">A Love Story Timeline</h2>
          </div>
          <div className="relative">
            <div className="hidden lg:block absolute top-8 left-0 right-0 h-0.5 bg-pink-200" />
            <div className="grid grid-cols-1 lg:grid-cols-6 gap-8 lg:gap-0 lg:relative">
              {[
                { title: 'First Date', detail: 'The beginning of your story', href: '/gifts/gifts-for-girlfriend#first-date' },
                { title: 'First Month', detail: 'A small celebration', href: '/gifts/gifts-for-boyfriend#first-month' },
                { title: '6 Months', detail: 'Honoring your bond', href: '/gifts/anniversary-gifts#6-months' },
                { title: '1 Year', detail: 'A milestone anniversary', href: '/gifts/anniversary-gifts#one-year' },
                { title: 'Proposal', detail: 'The promise of forever', href: '/gifts/proposal-gifts#proposal' },
                { title: 'Wedding', detail: 'The start of married life', href: '/gifts/wedding-gifts#wedding' },
              ].map((item, i) => (
                <Link key={i} href={item.href} className="group lg:text-center lg:pt-16 lg:px-3 block">
                  <div className="hidden lg:flex justify-center mb-4">
                    <div className="h-4 w-4 rounded-full bg-pink-400 ring-4 ring-pink-100 group-hover:ring-pink-200 transition-all group-hover:scale-125" />
                  </div>
                  <div className="lg:hidden flex items-center gap-4 mb-4">
                    <div className="h-3 w-3 rounded-full bg-pink-400 shrink-0" />
                    <div className="h-0.5 flex-1 bg-pink-200" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-pink-500">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-pink-600 transition-colors mt-1">{item.title}</h3>
                    <p className="text-gray-500 text-sm mt-1">{item.detail}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== TRENDING ===== */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#fffdf9]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-600">Trending 2026</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">What Couples Are Loving This Year</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'AI Love Books', image: images.img1 },
              { title: 'Star Map Gifts', image: images.img2 },
              { title: 'Custom Song Gifts', image: images.img3 },
              { title: 'Luxury Experience Boxes', image: images.img4 },
              { title: 'Couple Travel Packages', image: images.img5 },
              { title: 'Memory Scrapbooks', image: images.img6 },
            ].map((item, i) => (
              <div key={i} className="group block rounded-3xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-500">
                <div className="relative h-48 overflow-hidden">
                  <SmartImage src={item.image} alt={item.title} className="object-cover transition-transform duration-500 group-hover:scale-110" aspectRatio="4/3" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-pink-600 transition-colors">{item.title}</h3>
                  <p className="text-gray-600 text-sm mt-2">Discover how this trend turns a gift into a modern romantic statement.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SEO GRID ===== */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#f8f3ee]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-600">Gift Guides</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Find Your Perfect Match</h2>
            <p className="text-gray-600 mt-4 max-w-7xl mx-auto">Gifts curated by personality, relationship stage, age, and profession.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              { title: 'For Romantic Souls', href: '/gifts/personalized-romantic-gifts' },
              { title: 'For Adventurers', href: '/gifts/experience-gifts-for-couples' },
              { title: 'For Luxury Lovers', href: '/gifts/luxury-romantic-gifts' },
              { title: 'For Minimalists', href: '/gifts/soulmate-gifts' },
              { title: 'For Sentimental Partners', href: '/gifts/personalized-romantic-gifts' },
              { title: 'New Relationship', href: '/gifts/gifts-for-girlfriend' },
              { title: '6 Month Gifts', href: '/gifts/anniversary-gifts' },
              { title: '1 Year Gifts', href: '/gifts/anniversary-gifts' },
              { title: 'Long Term Gifts', href: '/gifts/soulmate-gifts' },
              { title: 'Engagement Gifts', href: '/gifts/proposal-gifts' },
              { title: 'Gifts For Her 20s', href: '/gifts/gifts-for-girlfriend' },
              { title: 'Gifts For Her 30s', href: '/gifts/luxury-romantic-gifts' },
              { title: 'Gifts For Her 40s', href: '/gifts/personalized-romantic-gifts' },
              { title: 'Gifts For Her 50s+', href: '/gifts/soulmate-gifts' },
              { title: 'Gifts For Doctors', href: '/gifts/personalized-romantic-gifts' },
              { title: 'Gifts For Teachers', href: '/gifts/under-2000' },
              { title: 'Gifts For Engineers', href: '/gifts/gifts-for-boyfriend' },
              { title: 'Gifts For Entrepreneurs', href: '/gifts/luxury-romantic-gifts' },
            ].map((item, i) => (
              <Link key={i} href={item.href} className="group rounded-2xl bg-white border border-gray-100 p-4 shadow-sm hover:shadow-lg hover:border-pink-200 transition-all duration-300 hover:-translate-y-0.5">
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 h-8 w-8 rounded-lg bg-pink-100 flex items-center justify-center">
                    <Gift className="h-4 w-4 text-pink-600" />
                  </div>
                  <span className="text-sm font-semibold text-gray-900 group-hover:text-pink-600 transition-colors leading-tight">{item.title}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LUXURY EDITORIAL BANNER ===== */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[40px] bg-slate-950">
            <div className="absolute inset-0">
              <SmartImage src={images.img1} alt="Editorial luxury gift styling" className="object-cover opacity-80" variant="featured" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-transparent" />
            <div className="relative px-5 sm:px-12 sm:py-16 lg:px-16 py-10">
              <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-300">Luxury Edit</p>
              <h2 className="mt-4 text-2xl sm:text-4xl md:text-5xl font-bold text-white max-w-3xl">Extraordinary Gifts For Extraordinary Love</h2>
              <p className="mt-6 max-w-7xl text-base sm:text-lg text-pink-100">A curated editorial selection of premium romantic gifts, presented with the polish of a luxury lifestyle feature.</p>
              <div className="mt-10">
                <Link href="/gifts/luxury-romantic-gifts" className="inline-flex items-center rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20">
                  Explore the luxury edit <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PREMIUM CTA ===== */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-[40px] min-h-[400px] sm:min-h-[500px] flex items-center">
            <div className="absolute inset-0">
              <SmartImage src={images.cta} alt="Continue your love story" className="object-cover" variant="hero" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
            <div className="relative px-6 sm:px-12 lg:px-16 py-12 sm:py-16 max-w-xl">
              <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-300">LoveVerse</p>
              <h2 className="mt-4 text-2xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">Continue Your Love Story</h2>
              <p className="mt-6 text-base sm:text-lg text-pink-100 leading-relaxed">From romantic gifts to dream proposals, unforgettable dates to love stories that inspire — your journey continues here.</p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link href="/gifts" className="inline-flex items-center justify-center rounded-full bg-white px-6 h-12 text-sm font-semibold text-pink-700 transition hover:bg-pink-50 shadow-lg w-full sm:w-auto">
                  Romantic Gifts <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link href="/proposal-ideas" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-6 h-12 text-sm font-semibold text-white transition hover:bg-white/20 w-full sm:w-auto">
                  Proposal Ideas
                </Link>
                <Link href="/love-stories" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-6 h-12 text-sm font-semibold text-white transition hover:bg-white/20 w-full sm:w-auto">
                  Love Stories
                </Link>
                <Link href="/travel" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-6 h-12 text-sm font-semibold text-white transition hover:bg-white/20 w-full sm:w-auto">
                  Couple Travel
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== BUDGET SECTION ===== */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#f8f3ee]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-amber-500">Gift Ideas By Budget</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Romantic Gifts For Every Price Point</h2>
            <p className="text-gray-600 max-w-7xl mx-auto mt-4">Find the perfect gift within your budget, from thoughtful affordable options to premium luxury selections.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {[
              { title: 'Under ₹500', chip1: 'Thoughtful', chip2: 'Affordable', chip3: 'Romantic', href: '/gifts/under-500' },
              { title: 'Under ₹1,000', chip1: 'Charming', chip2: 'Thoughtful', chip3: 'Sweet', href: '/gifts/under-1000' },
              { title: 'Under ₹2,000', chip1: 'Premium', chip2: 'Classy', chip3: 'Meaningful', href: '/gifts/under-2000' },
              { title: 'Under ₹5,000', chip1: 'Luxury', chip2: 'Elegant', chip3: 'Impressive', href: '/gifts/under-5000' },
              { title: 'Under ₹10,000', chip1: 'Designer', chip2: 'Premium', chip3: 'Exclusive', href: '/gifts/under-10000' },
            ].map((item, i) => (
              <Link key={i} href={item.href} className="group block rounded-3xl bg-zinc-900 p-5 sm:p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 border border-amber-900/30 hover:border-amber-500/50">
                <p className="text-xs uppercase tracking-[0.2em] text-amber-400 mb-1">Budget</p>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">{item.title}</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-amber-300 bg-amber-900/30 border border-amber-700/30 px-3 py-1.5 rounded-full">{item.chip1}</span>
                  <span className="text-xs font-semibold uppercase tracking-wide text-amber-300 bg-amber-900/30 border border-amber-700/30 px-3 py-1.5 rounded-full">{item.chip2}</span>
                  <span className="text-xs font-semibold uppercase tracking-wide text-amber-300 bg-amber-900/30 border border-amber-700/30 px-3 py-1.5 rounded-full">{item.chip3}</span>
                </div>
                <div className="mt-6 text-amber-400 font-semibold text-sm inline-flex items-center gap-2 group-hover:gap-3 transition-all">See options <ArrowRight className="h-4 w-4" /></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EXTENDED EDITORIAL CONTENT ===== */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#fffdf9]">
        <div className="max-w-7xl mx-auto prose prose-pink prose-lg">
          <h2>How To Choose Romantic Gifts That Feel Luxurious</h2>
          <p>Luxury is a feeling, not just a price tag. The most meaningful romantic gifts are the ones crafted for your partner's tastes, presented beautifully, and given at the right moment.</p>
          <h3>Build trust with every gift</h3>
          <p>When you choose a romantic gift, think beyond the object. Consider how it will be used, remembered, and displayed. A high-quality gift that fits your partner's lifestyle becomes a symbol of your care.</p>
          <h3>Match the gift to the relationship season</h3>
          <p>Early relationship gifts are about discovery. Anniversary and milestone gifts are about celebration. Proposal and wedding gifts are about commitment. Align your choice with the stage of your love story.</p>
          <h3>Personalize without overthinking</h3>
          <p>Engravings, custom messages, and shared dates turn ordinary objects into treasured keepsakes. If you're choosing a sentimental gift, a personal note or a unique memory detail can make it feel luxurious.</p>
          <h3>Write your gift with intention</h3>
          <p>Use language that frames the gift as part of a shared future. Phrases like "for the memories we're still creating" and "for our next chapter" help transform the moment into a premium experience.</p>
          <h3>Create a complete romantic experience</h3>
          <p>Pairing a physical gift with an experience is one of the easiest ways to elevate it. A luxury watch and a weekend escape, a custom song and a candlelit dinner, a memory book and a gallery evening — these combinations are what LoveVerse calls unforgettable.</p>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#f8f3ee]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-600">Frequently Asked Questions</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Answers To The Most Asked Gift Questions</h2>
          </div>
          <div className="mx-auto max-w-7xl"><FAQAccordion faqs={faqs} /></div>
        </div>
      </section>

      {/* ===== INTERNAL LINKING HUB ===== */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#fffdf9]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-600">Explore More</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Continue Exploring LoveVerse</h2>
            <p className="text-gray-600 mt-4">Navigate our complete editorial collection of romantic gift guides.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {seoLinks.map((link, i) => (
              <Link key={i} href={link.href} className="group flex items-center gap-3 rounded-2xl bg-gray-50 border border-gray-100 p-4 shadow-sm hover:shadow-lg hover:border-pink-200 transition-all duration-300 hover:-translate-y-0.5">
                <div className="flex-shrink-0 h-8 w-8 rounded-lg bg-pink-100 flex items-center justify-center">
                  <Gift className="h-4 w-4 text-pink-600" />
                </div>
                <span className="text-sm font-semibold text-gray-900 group-hover:text-pink-600 transition-colors leading-tight">{link.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#1C1B20] via-[#3E0E54] to-[#C32F75] text-white">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-300 mb-6">LoveVerse Editorial</p>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold leading-tight">The most memorable gifts are never about price.</h2>
          <p className="mt-8 text-base sm:text-lg leading-tight max-w-7xl mx-auto text-pink-100">
            They are about meaning.<br />A carefully chosen gift becomes part of your story.<br />LoveVerse helps you create moments that are remembered forever.
          </p>
          <Link href="/gifts" className="mt-12 inline-flex items-center justify-center rounded-full border border-white bg-white px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold text-pink-700 shadow-lg shadow-pink-500/20 transition hover:bg-pink-100 hover:shadow-xl">
            Explore All Gift Guides <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}