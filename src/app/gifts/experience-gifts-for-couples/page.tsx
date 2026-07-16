import { Metadata } from 'next'
import { getSEOTitle } from '@/lib/seo-utils';;
import Link from 'next/link';
import { SmartImage } from '@/components/ui/SmartImage';
const pageUrl = 'https://myloveverse.com/gifts/experience-gifts-for-couples';

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Experience Gifts for Couples | Luxury Romantic Escapes | LoveVerse",
  description:
    'Discover curated experience gifts for couples: luxury romantic escapes, adventure experiences, private yacht days, hot air balloon rides, spa retreats, and bucket-list memories designed for two.',
  keywords:
    'experience gifts for couples, couples experience gifts, romantic experiences for couples, adventure gifts for couples, date experience gifts, gift experiences for two, couples bucket list ideas, unique gifts for couples, weekend getaway gifts, romantic gift experiences, best gifts for couples, luxury couple experiences, cheap experience gifts, last minute couple gifts, romantic experiences for couples, couple bucket list ideas, anniversary experiences, weekend getaway gifts, last minute experience gifts, cheap experience gifts',
  openGraph: {
    title: 'Experience Gifts For Couples — Luxury Romantic Escapes & Adventures | LoveVerse',
    description:
      'Curated experience gifts for couples: luxury romantic escapes, private yacht days, hot air balloon rides, spa retreats, and bucket-list memories designed for two.',
    url: pageUrl,
    siteName: 'LoveVerse',
    images: [
      {
        url: "https://myloveverse.com/gifts/experience-gifts-for-couples",
        width: 1200,
        height: 630,
        alt: 'Luxury experience gifts for couples from LoveVerse featuring romantic escapes and adventures',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Experience Gifts For Couples — Luxury Romantic Escapes | LoveVerse',
    description:
      'Curated experience gifts for couples: luxury romantic escapes, private yacht days, hot air balloon rides, spa retreats, and bucket-list memories.',
    images: ['https://images.unsplash.com/photo-1474552226712-ac0f0961a954?q=80&w=1200&h=630&fit=crop'],
  },
  alternates: {
    canonical: pageUrl,
  },
};

const experienceGiftCompanies = [
  {
    name: 'Virgin Experience Gifts',
    description: 'A curated collection of luxury experiences designed for unforgettable couple celebrations.',
    href: 'https://www.virginexperiencedays.co.uk',
  },
  {
    name: 'Tinggly',
    description: 'Global experience vouchers that let couples choose their perfect adventure together.',
    href: 'https://www.tinggly.com',
  },
  {
    name: 'Wonderbox',
    description: 'Experience gift packages for romantic escapes, gourmet evenings, and luxury adventures.',
    href: 'https://www.wonderbox.com',
  },
  {
    name: 'Buyagift',
    description: 'Flexible gift experiences for couples, from spa days to private weekend getaways.',
    href: 'https://www.buyagift.co.uk',
  },
];

const loveverseStories = [
  {
    title: 'The Weekend Trip That Saved Their Relationship',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1200',
    paragraphs: [
      `By the time they booked the cabin, both of them were running on low batteries. Work had spilled into evenings, the apartment had become a place for laundry and laptops, and the conversation had narrowed to logistics. Love was still there, but the ordinary rhythm of life had made it hard to remember why they had fallen in love in the first place. They needed an experience that felt less like another task and more like a gently curated moment just for them.`,
      `They chose a lakeside cabin for its simplicity. The plan was not a five-star retreat, but a place with a warm fireplace, a small kitchen, and a path along the water. Their only rule was no devices during meals. To make the days feel purposeful, they packed a basket with fresh bread, an old Polaroid album, and a notebook with three questions: What made you smile today? What do you want more of? What memory do you want to make together?`,
      `On the first afternoon they walked to the water and remembered the first time they talked for hours until sunrise. On the second day they cooked dinner together over the open flame, laughing at the mess and swapping stories about their childhoods. In the evenings they shared quiet gratitude notes and discovered the small, meaningful details they had stopped saying aloud. The space between them began to feel soft again.`,
      `When they left, it was not because the relationship was suddenly perfect. It was because they had chosen to make space for connection. The homecoming included a new ritual: a monthly "no-screen Sunday," a paper journal with shared highlights, and a promise to plan the next experience before the season changed. The weekend trip was not just a cabin stay. It was a reminder that the best gifts are the ones that help a couple see each other clearly again.`,
    ],
  },
  {
    title: 'The Hot Air Balloon Proposal',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200',
    paragraphs: [
      `He did not want the proposal to feel like a surprise without meaning. The ring could have been presented at dinner, but he wanted the experience itself to be part of the story. A hot air balloon felt like the right choice because it was romantic, elevated, and quiet — a way to say yes to the relationship in a place that felt outside of ordinary life.`,
      `The morning began before sunrise while the world was still soft and quiet. They drove to a field with lanterns glowing, and a team of smiling attendants helped inflate the balloon. She thought it was only a ride, but as the basket lifted and the first light unfolded across the valley, she realized the day had been arranged with a gentle intention. The air was cool, and the view was the kind of beauty that made both of them feel small and grateful.`,
      `Halfway through the flight, with a river winding below and the horizon streaked with gold, he reached into his pocket and said the thing he had been practicing for weeks. The proposal itself was quiet — a question asked with a steady voice, an elegant ring held between the palms, and the sky as their only witness. When she said yes, the moment felt like a memory already.`,
      `Years later, that balloon ride is the story people ask about first. They still remember the exact way the basket swayed, the way the pilot greeted them by name, and the gentle rush of the wind. For them, the best gift was not the ring alone. It was the decision to build the proposal around a meaningful experience — one that made the story feel like a choice they were making together.`,
    ],
  },
  {
    title: 'The Anniversary Escape They Repeat Every Year',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1200',
    paragraphs: [
      `They started their anniversary tradition in a small seaside town because they wanted an escape that felt both familiar and new. The first year they chose a room with a balcony overlooking the waves, and they made a rule: no work talk, no schedules, and no plans beyond where to eat and whether to open the windows. It was simple, but that small boundary was the gift.`,
      `The second year, they returned to the same hotel with a new ritual: a handwritten letter for each other. On the drive there, they listened to a playlist of songs from their first date and the early months of their relationship. The hotel knew their names, and the balcony felt like a private place for the quiet conversations they had been missing at home.`,
      `Over time the ritual grew. They began to choose a new restaurant each year, add one spontaneous stop to their route, and carry a small notebook of favorite memories to share in the evenings. The hotel changed the winter menu, the waves changed with the season, but the feeling of intentional time together became the constant.`,
      `Now, the anniversary escape is more than a trip. It is a ceremonial marker that reminds them of who they are as a couple. The experience itself has become an anchor: a reminder that every relationship deserves a space to breathe, celebrate, and remember why the partnership matters.`,
    ],
  },
  {
    title: 'The Cooking Class That Became A Tradition',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1200',
    paragraphs: [
      `She gave him the cooking class as a birthday gift because she knew he loved good food and she wanted them to create something together. He was skeptical at first — his day was already full of meetings, and the idea of a class felt like one more obligation. But the class was not about perfect plating. It was about a shared experience in a kitchen that was new to both of them.`,
      `The instructor began with simple techniques and a story about the dish. They chopped vegetables side by side, swapped stories about their favorite meals, and laughed when the sauce took longer than expected. The most meaningful moment was not the dish itself. It was the way they worked together, learned together, and turned a quiet Tuesday into a small adventure.`,
      `When they went home, they decided to keep cooking their new recipes together once a month. The next time they made the same dish, it was not the instructor leading them. It was their own kitchen, their own music, and the knowledge that they could create something delicious as a team. Over time, the class became a repeating gift: a ritual of connection disguised as dinner prep.`,
      `Today, when guests arrive, the table often includes something from that first class. They call it their "kitchen tradition," and it has become a way to measure how far they have come. For them, the cooking class was not just a one-time experience. It was the beginning of a new way of being together.`,
    ],
  },
];

const faqData = [
  {
    question: 'What makes an experience gift better than a physical gift?',
    answer: 'Experience gifts create memories that last longer than most objects. They foster connection, produce stories to share, and often deliver a deeper emotional return on the investment.',
  },
  {
    question: 'How do I choose the right experience gift for a couple?',
    answer: 'Start with their shared interests, comfort level, and schedule. Choose a gift that feels aligned with their lifestyle and personality, then add thoughtful details to make it feel special.',
  },
  {
    question: 'Can experience gifts work for anniversaries and proposals?',
    answer: 'Absolutely. Experience gifts are ideal for milestone moments because they focus on the relationship itself. Romantic escapes, private celebrations, and travel experiences are especially powerful for anniversaries and proposals.',
  },
  {
    question: 'What if the couple prefers low-key activities?',
    answer: 'Low-key experiences can be just as memorable. Choose a private picnic, a couples massage, a wine tasting at home, or a gentle nature walk that gives them time together without pressure.',
  },
];

// --- Schema Data ---
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://myloveverse.com' },
    { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://myloveverse.com/gifts' },
    { '@type': 'ListItem', position: 3, name: 'Experience Gifts For Couples', item: pageUrl },
  ],
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Experience Gifts For Couples — Luxury Romantic Escapes & Adventures',
  description:
    'Discover curated experience gifts for couples: luxury romantic escapes, adventure experiences, private yacht days, hot air balloon rides, spa retreats, and bucket-list memories.',
  image: 'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?q=80&w=1200',
  author: { '@type': 'Person', name: 'LoveVerse Editorial Team', url: 'https://myloveverse.com/about/editorial-team' },
  publisher: {
    '@type': 'Organization',
    name: 'LoveVerse',
    logo: { '@type': 'ImageObject', url: 'https://myloveverse.com/logo.png' },
  },
  mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
  datePublished: '2026-06-07',
  dateModified: new Date().toISOString().split('T')[0],
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Experience Gifts For Couples Collection',
  description:
    'LoveVerse curated collection of luxury experience gifts for couples, romantic escapes, and adventure memories designed for two.',
  url: pageUrl,
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'LoveVerse',
  url: 'https://myloveverse.com',
  logo: 'https://myloveverse.com/logo.png',
};

const giftList = [
  'Private Dinner for Two', 'Sunset Cruise', 'Couples Spa Day', 'Hot Air Balloon Ride',
  'Luxury Weekend Escape', 'Cooking Class Together', 'Private Villa Retreat', 'Wine Tasting Tour',
  'Weekend Getaway', 'Beach Picnic Experience', 'Helicopter Tour', 'Mountain Trek with Guide',
  'Private Yacht Day', 'Creative Workshop', 'Overwater Villa Stay', 'Food Tour',
  'Yoga Retreat', 'Photography Session', 'Stargazing Experience', 'Road Trip Adventure',
];

const imageGalleryItems = [
  { title: 'Private Yacht', src: 'https://images.unsplash.com/photo-1564419322803-6f36c5e0b720?q=80&w=800', alt: 'Private yacht experience for couples luxury romantic escape' },
  { title: 'Maldives Villa', src: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=800', alt: 'Overwater villa Maldives luxury couple experience gift' },
  { title: 'Santorini Escape', src: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800', alt: 'Santorini sunset romantic escape for couples' },
  { title: 'Helicopter Tour', src: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=800', alt: 'Helicopter tour luxury adventure experience gift for couples' },
  { title: 'Hot Air Balloon', src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800', alt: 'Hot air balloon ride romantic adventure experience for couples' },
  { title: 'Safari Adventure', src: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=800', alt: 'Safari adventure experience gift for adventurous couples' },
  { title: 'Scuba Diving', src: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=800', alt: 'Scuba diving couple adventure experience gift' },
  { title: 'Mountain Trek', src: 'https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=800', alt: 'Mountain trekking adventure experience for couples' },
  { title: 'Spa Retreat', src: 'https://images.unsplash.com/photo-1540555700478-4be289fbec6d?q=80&w=800', alt: 'Luxury spa retreat wellness experience for couples' },
  { title: 'Yoga for Two', src: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800', alt: 'Couples yoga retreat wellness experience gift' },
  { title: 'Nature Escape', src: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=800', alt: 'Nature escape wellness retreat for couples' },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
};

const itemListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Best Experience Gifts For Couples',
  description: 'Twenty curated experience gifts for every style of couple.',
  numberOfItems: giftList.length,
  itemListElement: giftList.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item,
  })),
};

// --- Helper ---
const Divider = () => <div className="mx-auto my-16 w-24 h-px bg-[#C9A96E]/30 lg:my-20" />;

export default function ExperienceGiftsForCouplesPage() {
  return (
    <main className="bg-[#F8F5EF] text-[#111111]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />

      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-[#111111] min-h-[85vh] flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0">
          <SmartImage
            src="https://images.unsplash.com/photo-1474552226712-ac0f0961a954?q=80&w=1920"
            alt="Luxury experience gifts for couples - romantic escapes and adventures by LoveVerse"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          variant="hero"
        />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/90 via-[#111111]/70 to-[#111111]/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/60 via-transparent to-[#111111]/40" />
        </div>
        <div className="relative mx-auto max-w-7xl text-center">
          <span className="inline-block text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">
            LoveVerse Editorial
          </span>
          <h1 className="mt-6 text-4xl font-light leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
            Experience Gifts{' '}
            <span className="font-serif italic text-[#C9A96E]">For Couples</span>
          </h1>
          <p className="mt-6 text-xl font-light leading-relaxed text-white/80 sm:text-2xl lg:text-3xl">
            Some Gifts Are Opened.
            <br />
            <span className="text-[#C9A96E]">The Best Gifts Are Lived.</span>
          </p>
          <p className="mx-auto mt-6 max-w-7xl text-base leading-relaxed text-white/50">
            Curated Romantic Escapes, Luxury Adventures & Memories For A Lifetime
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="#best-gifts"
              className="rounded-full border border-[#C9A96E] bg-[#C9A96E] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#111111] transition-all hover:bg-white hover:border-white"
            >
              Explore Experiences
            </Link>
          </div>
        </div>
      </section>

      {/* ===== INFO BAR (no reading time) ===== */}
      <section className="border-b border-[#111111]/10 bg-white px-4 sm:px-6 lg:px-8 py-6">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-center">
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#111111]/40">Written By</p>
              <p className="mt-1 text-sm font-medium text-[#111111]">LoveVerse Editorial Team</p>
            </div>
            <div className="hidden h-8 w-px bg-[#111111]/10 sm:block" />
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#111111]/40">Reviewed By</p>
              <p className="mt-1 text-sm font-medium text-[#111111]">Relationship Experts</p>
            </div>
            <div className="hidden h-8 w-px bg-[#111111]/10 sm:block" />
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#111111]/40">Last Updated</p>
              <p className="mt-1 text-sm font-medium text-[#111111]">June 2026</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TOC (reduced to 6) ===== */}
      <section className="sticky top-0 z-40 border-b border-[#111111]/10 bg-white/95 backdrop-blur-sm px-4 sm:px-6 lg:px-8 py-3 shadow-sm">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center justify-center gap-1.5 sm:gap-3 overflow-x-auto no-scrollbar">
            {[
              { label: 'Best Gifts', href: '#best-gifts' },
              { label: 'Luxury', href: '#luxury-experiences' },
              { label: 'Travel', href: '#travel-experiences' },
              { label: 'Adventure', href: '#adventure-experiences' },
              { label: 'Food', href: '#food-experiences' },
              { label: 'FAQ', href: '#faq' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap rounded-full border border-[#C9A96E]/30 px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider text-[#111111]/70 transition hover:border-[#C9A96E] hover:text-[#111111]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EDITORIAL INTRO: WHY EXPERIENCES (full width editorial block) ===== */}
      <section className="bg-white px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[1.2fr,0.8fr] lg:items-center">
            <div>
              <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">The LoveVerse Philosophy</span>
              <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                Why Experiences Make the{' '}
                <span className="font-serif italic text-[#C9A96E]">Best Gifts</span>
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#111111]/70">
                <p>
                  The most memorable gifts are not always the most expensive. They are the ones that give a couple a story, a shared laugh, a private moment, or a new tradition. Experience gifts turn ordinary days into lasting memories and make your love feel more alive.
                </p>
                <p>
                  Neuroscience shows that emotional events are encoded more strongly than routine purchases. A shared spa day, a surprise rooftop dinner, or a weekend retreat creates lasting neural imprints because the moment is rich, novel, and meaningful.
                </p>
                <p>
                  Experiences offer a rare chance to focus on each other without the distractions of daily life. When you gift a couple a live concert, a guided hike, or a cooking class, you are giving them time to reconnect, laugh, reflect, and celebrate together.
                </p>
              </div>
            </div>
            <div className="relative h-80 sm:h-96 lg:h-[500px] overflow-hidden rounded-[32px] bg-[#111111]">
              <SmartImage
                src="https://images.unsplash.com/photo-1518893883800-45cd0954574b?q=80&w=800"
                alt="Romantic couple sharing an experience gift - luxury sunset moment"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/60 to-transparent" />
              <blockquote className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-lg font-light italic leading-relaxed">
                  &ldquo;The best gifts aren&rsquo;t things. They&rsquo;re moments you never stop talking about.&rdquo;
                </p>
                <footer className="mt-3 text-xs uppercase tracking-widest text-[#C9A96E]">— LoveVerse</footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* ===== 01 · BEST GIFTS (with image editorial) ===== */}
      <section id="best-gifts" className="bg-[#F8F5EF] px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">01 — Best Gifts</span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Best Experience Gifts{' '}
              <span className="font-serif italic text-[#C9A96E]">For Couples</span>
            </h2>
            <p className="mx-auto mt-4 max-w-7xl text-[#111111]/60">
              From romantic dinners to private yacht days — twenty unforgettable experiences curated for every style of couple.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              'Private Dinner for Two',
              'Sunset Cruise',
              'Couples Spa Day',
              'Hot Air Balloon Ride',
              'Luxury Weekend Escape',
              'Cooking Class Together',
              'Private Villa Retreat',
              'Wine Tasting Tour',
              'Weekend Getaway',
              'Beach Picnic Experience',
              'Helicopter Tour',
              'Mountain Trek with Guide',
              'Private Yacht Day',
              'Creative Workshop',
              'Overwater Villa Stay',
              'Food Tour',
              'Yoga Retreat',
              'Photography Session',
              'Stargazing Experience',
              'Road Trip Adventure',
            ].map((item) => (
              <div
                key={item}
                className="rounded-[24px] border border-[#111111]/10 bg-white p-5 transition hover:border-[#C9A96E]/50 hover:shadow-lg"
              >
                <h3 className="text-base font-light text-[#111111] sm:text-lg">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ===== 02 · LUXURY EXPERIENCES (with image grid) ===== */}
      <section id="luxury-experiences" className="bg-[#111111] px-4 sm:px-6 lg:px-8 py-16 lg:py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">02 — Luxury</span>
            <h2 className="mt-4 text-3xl font-light sm:text-4xl lg:text-5xl">
              Luxury Experiences That Feel{' '}
              <span className="font-serif italic text-[#C9A96E]">Extraordinary</span>
            </h2>
            <p className="mx-auto mt-4 max-w-7xl text-white/50">
              Luxury is not just about price. It is about thoughtful detail, seamless service, and elevated moments that make a couple feel cherished.
            </p>
          </div>

          {/* Image Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-12">
            {[
              {
                title: 'Private Yacht',
                src: 'https://images.unsplash.com/photo-1564419322803-6f36c5e0b720?q=80&w=800',
                alt: 'Private yacht experience for couples luxury romantic escape',
              },
              {
                title: 'Maldives Villa',
                src: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=800',
                alt: 'Overwater villa Maldives luxury couple experience gift',
              },
              {
                title: 'Santorini Escape',
                src: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800',
                alt: 'Santorini sunset romantic escape for couples',
              },
              {
                title: 'Helicopter Tour',
                src: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=800',
                alt: 'Helicopter tour luxury adventure experience gift for couples',
              },
            ].map((item) => (
              <div key={item.title} className="group relative overflow-hidden rounded-[24px] bg-[#111111]">
                <div className="relative h-56 w-full sm:h-64">
                  <SmartImage
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-lg font-light text-white">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>

          {/* Text cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Private Villa', description: 'A secluded retreat with premium amenities, curated dining, and total privacy.' },
              { title: 'Luxury Resort', description: 'A five-star escape with spa treatments, fine dining, and elegant surroundings.' },
              { title: 'Fine Dining Experience', description: 'A chef-led tasting meal with wine pairings and memorable service.' },
            ].map((item) => (
              <div key={item.title} className="rounded-[24px] border border-white/10 bg-white/5 p-6 transition hover:bg-white/10">
                <h3 className="text-lg font-light text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-white/50">{item.description}</p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-sm text-white/40 text-center">
            Explore more luxury inspiration on our{' '}
            <Link href="/gifts/luxury-romantic-gifts" className="text-[#C9A96E] hover:text-white transition">
              Luxury Romantic Gifts
            </Link>{' '}
            guide.
          </p>
        </div>
      </section>

      <Divider />

      {/* ===== 03 · ADVENTURE EXPERIENCES (with image grid) ===== */}
      <section id="adventure-experiences" className="bg-white px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">03 — Adventure</span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Adventure Experiences{' '}
              <span className="font-serif italic text-[#C9A96E]">For Two</span>
            </h2>
            <p className="mx-auto mt-4 max-w-7xl text-[#111111]/60">
              For the couple who craves excitement — experiences that strengthen trust, spark adrenaline, and create stories for a lifetime.
            </p>
          </div>

          {/* Image Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-12">
            {[
              {
                title: 'Hot Air Balloon',
                src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800',
                alt: 'Hot air balloon ride romantic adventure experience for couples',
              },
              {
                title: 'Safari Adventure',
                src: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=800',
                alt: 'Safari adventure experience gift for adventurous couples',
              },
              {
                title: 'Scuba Diving',
                src: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=800',
                alt: 'Scuba diving couple adventure experience gift',
              },
              {
                title: 'Mountain Trek',
                src: 'https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=800',
                alt: 'Mountain trekking adventure experience for couples',
              },
            ].map((item) => (
              <div key={item.title} className="group relative overflow-hidden rounded-[24px] bg-[#111111]">
                <div className="relative h-56 w-full sm:h-64">
                  <SmartImage
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-lg font-light text-white">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {['Skydiving', 'Paragliding'].map((item) => (
              <div key={item} className="rounded-[24px] border border-[#111111]/10 bg-[#F8F5EF] p-6 transition hover:border-[#C9A96E]/50">
                <h3 className="text-lg font-light text-[#111111]">{item}</h3>
                <p className="mt-2 text-sm text-[#111111]/50">
                  A high-energy experience that builds trust and creates a shared sense of accomplishment.
                </p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-sm text-[#111111]/40 text-center">
            Find more adventure inspiration in our{' '}
            <Link href="/travel/best-proposal-destinations" className="text-[#C9A96E] hover:text-[#111111] transition">
              adventure destinations guide
            </Link>
            .
          </p>
        </div>
      </section>

      <Divider />

      {/* ===== 04 · TRAVEL EXPERIENCES (editorial block) ===== */}
      <section id="travel-experiences" className="bg-[#F8F5EF] px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">04 — Travel</span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Travel Experiences That Feel{' '}
              <span className="font-serif italic text-[#C9A96E]">Effortless</span>
            </h2>
            <p className="mx-auto mt-4 max-w-7xl text-[#111111]/60">
              Travel is one of the most powerful experience gifts a couple can receive. It creates new rituals, introduces fresh scenery, and gives them a shared story.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: 'Paris Weekend',
                description: 'The city of love deserves a romantic escape. Explore our romantic destinations guide.',
                link: '/travel/best-romantic-destinations',
                linkText: 'romantic destinations',
              },
              {
                title: 'Maldives Escape',
                description: 'Island luxury for two. Discover more in our honeymoon destinations collection.',
                link: '/travel/best-honeymoon-destinations',
                linkText: 'honeymoon destinations',
              },
              {
                title: 'Santorini Retreat',
                description: 'Clifftop views and Mediterranean romance. Featured in our romantic destinations.',
                link: '/travel/romantic-destinations',
                linkText: 'romantic destinations',
              },
              {
                title: 'Kyoto Experience',
                description: 'Japanese culture and serene temples. Explore in our travel guides.',
                link: '/travel',
                linkText: 'travel guides',
              },
              {
                title: 'Swiss Alps Getaway',
                description: 'Mountain scenery and luxury. Featured in our best destinations.',
                link: '/travel/best-romantic-destinations',
                linkText: 'best destinations',
              },
              {
                title: 'Italian Riviera',
                description: 'Coastal romance, world-class cuisine, and timeless beauty.',
                link: '/travel/romantic-destinations',
                linkText: 'romantic destinations',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-[24px] border border-[#111111]/10 bg-white p-6 transition hover:border-[#C9A96E]/50 hover:shadow-lg"
              >
                <h3 className="text-lg font-light text-[#111111]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#111111]/50">
                  {item.description}{' '}
                  <Link href={item.link} className="text-[#C9A96E] hover:text-[#111111] transition font-medium">
                    {item.linkText}
                  </Link>
                  .
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ===== 05 · FOOD & WELLNESS ===== */}
      <section id="food-experiences" className="bg-white px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">05 — Food & Wellness</span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Food, Wine & Wellness{' '}
              <span className="font-serif italic text-[#C9A96E]">For Two</span>
            </h2>
            <p className="mx-auto mt-4 max-w-7xl text-[#111111]/60">
              Shared meals and wellness rituals are a classic way to celebrate connection and restore balance together.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {['Wine Tasting', 'Cooking Class', 'Private Chef', 'Food Tour', 'Chocolate Workshop', 'Couples Massage', 'Spa Retreat', 'Yoga Retreat', 'Meditation Weekend'].map((item) => (
              <div
                key={item}
                className="rounded-[24px] border border-[#111111]/10 bg-[#F8F5EF] p-6 transition hover:border-[#C9A96E]/50"
              >
                <h3 className="text-base font-light text-[#111111]">{item}</h3>
              </div>
            ))}
          </div>

          {/* Wellness Image Grid */}
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {[
              {
                title: 'Spa Retreat',
                src: 'https://images.unsplash.com/photo-1540555700478-4be289fbec6d?q=80&w=800',
                alt: 'Luxury spa retreat wellness experience for couples',
              },
              {
                title: 'Yoga for Two',
                src: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800',
                alt: 'Couples yoga retreat wellness experience gift',
              },
              {
                title: 'Nature Escape',
                src: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=800',
                alt: 'Nature escape wellness retreat for couples',
              },
            ].map((item) => (
              <div key={item.title} className="group relative overflow-hidden rounded-[24px] bg-[#111111]">
                <div className="relative h-56 w-full sm:h-64">
                  <SmartImage
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(min-width: 1024px) 33vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-lg font-light text-white">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ===== 06 · FEATURED COUPLE STORY (magazine layout) ===== */}
      <section id="featured-story" className="bg-white px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">06 — Featured Story</span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Stories From Couples Who Chose{' '}
              <span className="font-serif italic text-[#C9A96E]">Experience Gifts</span>
            </h2>
            <p className="mx-auto mt-4 max-w-7xl text-[#111111]/60">
              Real stories show how experience gifts become meaningful chapters in a relationship.
            </p>
          </div>
          <div className="space-y-12 lg:space-y-16">
            {loveverseStories.slice(0, 2).map((story) => (
              <article
                key={story.title}
                className="grid gap-8 lg:grid-cols-[1fr,1.2fr] lg:items-center"
              >
                <div className="relative h-64 sm:h-80 lg:h-[400px] overflow-hidden rounded-[32px] bg-[#111111] order-last lg:order-first">
                  <SmartImage
                    src={story.image}
                    alt={`${story.title} - LoveVerse couple story`}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/40 to-transparent" />
                </div>
                <div className="prose prose-sm max-w-none sm:prose-base">
                  <h3 className="text-2xl font-light text-[#111111] sm:text-3xl">{story.title}</h3>
                  {story.paragraphs.slice(0, 2).map((paragraph, index) => (
                    <p key={index} className="mt-4 text-base leading-relaxed text-[#111111]/70 first:mt-6">
                      {paragraph}
                    </p>
                  ))}
                  <details className="mt-4 group">
                    <summary className="cursor-pointer text-sm font-medium text-[#C9A96E] transition hover:text-[#111111]">
                      Continue Reading →
                    </summary>
                    {story.paragraphs.slice(2).map((paragraph, index) => (
                      <p key={index} className="mt-3 text-base leading-relaxed text-[#111111]/70">
                        {paragraph}
                      </p>
                    ))}
                  </details>
                </div>
              </article>
            ))}
          </div>

          {/* Remaining stories in compact view */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {loveverseStories.slice(2).map((story) => (
              <article key={story.title} className="rounded-[24px] border border-[#111111]/10 bg-[#F8F5EF] p-6">
                <h3 className="text-lg font-light text-[#111111]">{story.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                  {story.paragraphs[0].slice(0, 200)}...
                </p>
                <details className="mt-3 group">
                  <summary className="cursor-pointer text-xs font-medium text-[#C9A96E] transition hover:text-[#111111]">
                    Read Full Story →
                  </summary>
                  {story.paragraphs.map((p, i) => (
                    <p key={i} className="mt-3 text-sm leading-relaxed text-[#111111]/60">
                      {p}
                    </p>
                  ))}
                </details>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ===== 07 · LUXURY DESTINATIONS GALLERY ===== */}
      <section id="luxury-gallery" className="bg-[#111111] px-4 sm:px-6 lg:px-8 py-16 lg:py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">07 — Destinations</span>
            <h2 className="mt-4 text-3xl font-light sm:text-4xl lg:text-5xl">
              Luxury Destinations{' '}
              <span className="font-serif italic text-[#C9A96E]">Gallery</span>
            </h2>
            <p className="mx-auto mt-4 max-w-7xl text-white/50">
              Four extraordinary places designed for romance, wonder, and timeless memories.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                title: 'Overwater Bungalow, Maldives',
                src: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1200',
                alt: 'Maldives overwater bungalow luxury romantic destination for couples',
              },
              {
                title: 'Clifftop Sunset, Santorini',
                src: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?q=80&w=1200',
                alt: 'Santorini clifftop sunset luxury romantic getaway',
              },
              {
                title: 'Alpine Chalet, Swiss Alps',
                src: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=1200',
                alt: 'Swiss Alps luxury chalet romantic couple escape',
              },
              {
                title: 'Private Pool Villa, Bali',
                src: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200',
                alt: 'Bali private pool villa luxury romantic destination for couples',
              },
            ].map((item) => (
              <div key={item.title} className="group relative overflow-hidden rounded-[24px] bg-[#111111]">
                <div className="relative h-64 w-full sm:h-80">
                  <SmartImage
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-[#111111]/20" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-light text-white">{item.title}</h3>
                  <span className="mt-2 inline-block text-xs uppercase tracking-widest text-[#C9A96E] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Explore →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ===== 08 · ROMANTIC EXPERIENCES / HIGH TRAFFIC KEYWORD SECTIONS ===== */}
      <section id="romantic-experiences" className="bg-[#F8F5EF] px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">08 — Romantic</span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Romantic Experiences{' '}
              <span className="font-serif italic text-[#C9A96E]">For Couples</span>
            </h2>
            <p className="mx-auto mt-4 max-w-7xl text-[#111111]/60">
              Romance is about presence, attention, and quiet luxury. These experiences help you craft a date that feels intentional and unforgettable.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Private Dinner', description: 'An intimate evening with candlelight, curated menu, and personal service.' },
              { title: 'Sunset Cruise', description: 'A private sail with champagne, music, and skyline views as the sun sets.' },
              { title: 'Couples Spa Day', description: 'Side-by-side treatments in a tranquil setting designed for deep relaxation.' },
              { title: 'Beach Picnic', description: 'A curated picnic with gourmet bites, blankets, and seaside ambiance.' },
              { title: 'Stargazing Night', description: 'A remote location with telescopes, warm drinks, and the night sky.' },
              { title: 'Luxury Staycation', description: 'A hotel escape with room service, spa access, and zero obligations.' },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-[24px] border border-[#111111]/10 bg-white p-6 transition hover:border-[#C9A96E]/50 hover:shadow-lg"
              >
                <h3 className="text-lg font-light text-[#111111]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#111111]/50">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ===== 09 · HIGH TRAFFIC KEYWORDS EDITORIAL ===== */}
      <section className="bg-white px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">09 — More Inspiration</span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              More Ways To Gift{' '}
              <span className="font-serif italic text-[#C9A96E]">Extraordinary Moments</span>
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: 'Couple Bucket List Ideas',
                content:
                  'From seeing the Northern Lights to staying in an overwater villa, bucket list experiences create shared goals and unforgettable milestones. These are the experiences couples talk about for years — the ones that define their journey together.',
              },
              {
                title: 'Date Experience Gifts',
                content:
                  'Date experience gifts turn an ordinary evening into something extraordinary. Think private chef dinners, hot air balloon rides at sunrise, or couples spa packages. The best date gifts are the ones that create a story you both want to tell.',
              },
              {
                title: 'Anniversary Experiences',
                content:
                  'Anniversary experiences celebrate not just the day but the journey. A weekend at a luxury resort, a renewed vow ceremony on a clifftop, or a private dinner recalling your first date. These gifts honor where you have been and where you are going together.',
              },
              {
                title: 'Weekend Getaway Gifts',
                content:
                  'Weekend getaways are the perfect reset button for any relationship. Whether it is a cabin in the woods, a boutique hotel in the city, or a beachfront resort, a curated two-day escape can restore connection and create lasting memories.',
              },
              {
                title: 'Last Minute Experience Gifts',
                content:
                  'Sometimes the best gifts come together quickly. Same-day dinner reservations, next-day spa packages, or instantly bookable hot air balloon rides can be just as meaningful as planned gifts when chosen with thought and intention.',
              },
              {
                title: 'Cheap Experience Gifts',
                content:
                  'Meaningful experiences do not have to be expensive. A curated picnic at sunset, a scenic drive with a thermos of hot chocolate, a stargazing night in the backyard — the most romantic gifts are often the simplest ones, chosen with care.',
              },
            ].map((item) => (
              <div key={item.title} className="rounded-[24px] border border-[#111111]/10 bg-[#F8F5EF] p-6 transition hover:border-[#C9A96E]/50">
                <h3 className="text-lg font-light text-[#111111]">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#111111]/60">{item.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ===== ROMANTIC QUOTE SECTION ===== */}
      <section className="bg-[#111111] px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl text-center">
          <span className="inline-block text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">LoveVerse Wisdom</span>
          <blockquote className="mt-8">
            <p className="text-3xl font-light leading-relaxed text-white sm:text-4xl lg:text-5xl">
              &ldquo;The best journeys are not measured in miles.
            </p>
            <p className="mt-4 text-3xl font-light leading-relaxed text-[#C9A96E] sm:text-4xl lg:text-5xl">
              They are measured in memories.&rdquo;
            </p>
          </blockquote>
          <div className="mt-10">
            <Link
              href="#best-gifts"
              className="inline-block rounded-full border border-[#C9A96E] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#C9A96E] transition hover:bg-[#C9A96E] hover:text-[#111111]"
            >
              Begin Your Journey
            </Link>
          </div>
        </div>
      </section>

      <Divider />

      {/* ===== 10 · GIFT COMPANIES ===== */}
      <section className="bg-[#F8F5EF] px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">10 — Partners</span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Top Experience Gift{' '}
              <span className="font-serif italic text-[#C9A96E]">Companies</span>
            </h2>
            <p className="mx-auto mt-4 max-w-7xl text-[#111111]/60">
              Trusted companies offering premium experience gifts that are easy to book and beautifully packaged.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {experienceGiftCompanies.map((company) => (
              <a
                key={company.name}
                href={company.href}
                target="_blank"
                rel="noreferrer"
                className="group rounded-[24px] border border-[#111111]/10 bg-white p-6 transition hover:border-[#C9A96E]/50 hover:shadow-lg hover:-translate-y-0.5"
              >
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#C9A96E]">Gift Company</p>
                <h3 className="mt-4 text-lg font-light text-[#111111]">{company.name}</h3>
                <p className="mt-2 text-sm text-[#111111]/50">{company.description}</p>
                <p className="mt-4 text-xs font-medium text-[#C9A96E] group-hover:text-[#111111] transition">
                  Visit site →
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ===== 11 · FAQ ===== */}
      <section id="faq" className="bg-white px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">11 — FAQ</span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Frequently Asked{' '}
              <span className="font-serif italic text-[#C9A96E]">Questions</span>
            </h2>
          </div>
          <div className="space-y-4">
            {faqData.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-[24px] border border-[#111111]/10 bg-[#F8F5EF] p-6 transition hover:border-[#C9A96E]/50 open:border-[#C9A96E]/30"
              >
                <summary className="cursor-pointer text-base font-medium text-[#111111] transition group-open:text-[#C9A96E] list-none flex items-center justify-between">
                  <span>{faq.question}</span>
                  <span className="ml-4 text-[#C9A96E] transition group-open:rotate-45 text-xl leading-none">+</span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-[#111111]/60">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ===== 12 · RELATED GUIDES ===== */}
      <section className="bg-[#F8F5EF] px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">12 — Explore More</span>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Related LoveVerse{' '}
              <span className="font-serif italic text-[#C9A96E]">Guides</span>
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Romantic Destinations', href: '/travel/romantic-destinations' },
              { label: 'Honeymoon Destinations', href: '/travel/best-honeymoon-destinations' },
              { label: 'Proposal Destinations', href: '/travel/best-proposal-destinations' },
              { label: 'Proposal Gift Ideas', href: '/gifts/proposal-gifts' },
              { label: 'Anniversary Gifts', href: '/gifts/anniversary-gifts' },
              { label: 'Luxury Romantic Gifts', href: '/gifts/luxury-romantic-gifts' },
              { label: 'Personalized Romantic Gifts', href: '/gifts/personalized-romantic-gifts' },
              { label: 'Date Ideas for Couples', href: '/date-ideas' },
            ].map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="rounded-[24px] border border-[#111111]/10 bg-white p-5 text-[#111111] transition hover:border-[#C9A96E]/50 hover:shadow-lg"
              >
                <h3 className="text-sm font-light">{guide.label}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LUXURY CTA ===== */}
      <section className="bg-[#111111] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <span className="inline-block text-xs font-light uppercase tracking-[0.4em] text-[#C9A96E]">
            LoveVerse
          </span>
          <h2 className="mt-6 text-3xl font-light leading-tight text-white sm:text-4xl lg:text-5xl">
            Turn your next gift into a{' '}
            <span className="font-serif italic text-[#C9A96E]">memory you keep forever</span>
          </h2>
          <p className="mx-auto mt-6 max-w-7xl text-base leading-relaxed text-white/50">
            Choose an experience that feels personal, elevated, and easy to enjoy. The right gift is not just a present — it is a moment you both remember together.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/gifts"
              className="rounded-full border border-[#C9A96E] bg-[#C9A96E] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#111111] transition-all hover:bg-white hover:border-white"
            >
              Explore More Gifts
            </Link>
            <Link
              href="/date-ideas"
              className="rounded-full border border-white/20 px-8 py-3 text-sm font-medium uppercase tracking-widest text-white transition-all hover:border-[#C9A96E] hover:text-[#C9A96E]"
            >
              Discover Date Ideas
            </Link>
          </div>
        </div>
      </section>

      {/* Hidden CSS for no-scrollbar */}
      <style dangerouslySetInnerHTML={{
        __html: `
          .no-scrollbar::-webkit-scrollbar { display: none; }
          .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        `,
      }} />
    </main>
  );
}