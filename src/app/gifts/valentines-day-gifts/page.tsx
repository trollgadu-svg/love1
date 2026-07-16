import { Metadata } from 'next';
import { getSEOTitle } from '@/lib/seo-utils';
import Link from 'next/link';
import {
  Heart,
  Sparkles,
  Star,
  Gift,
  Diamond,
  MapPin,
  Compass,
  BookOpen,
  Clock3,
  DollarSign,
  Lightbulb,
  Globe,
  ChevronRight,
  Flag,
  Moon,
  Sun,
  Zap,
  Plane,
  Coffee,
  Cpu,
  Briefcase,
  GraduationCap,
  Stethoscope,
  Wrench,
} from 'lucide-react';

const optimizedTitle = getSEOTitle(__filename);

export const metadata: Metadata = {
  title: optimizedTitle || "101 Best Valentine's Day Gifts for Couples (2026) | LoveVerse",
  description:
    'Discover the best Valentine\'s Day gifts for girlfriends, boyfriends, wives, husbands, and long-term partners. Explore luxury gifts, personalized keepsakes, romantic experiences, DIY ideas, and unforgettable Valentine\'s surprises.',
  keywords:
    'valentines day gifts, best valentines day gifts, romantic valentines gifts, valentines gifts for girlfriend, valentines gifts for boyfriend, valentines gifts for wife, valentines gifts for husband, luxury valentines gifts, personalized valentines gifts, last minute valentines gifts, DIY valentines gifts, unique valentines gifts',
  metadataBase: new URL('https://myloveverse.com'),
  alternates: {
    canonical: 'https://myloveverse.com/gifts/valentines-day-gifts',
  },
  openGraph: {
    title: "101 Best Valentine's Day Gifts for Couples (2026) | LoveVerse",
    description:
      'Discover the best Valentine\'s Day gifts for girlfriends, boyfriends, wives, husbands, and long-term partners. Explore luxury gifts, personalized keepsakes, romantic experiences, DIY ideas, and unforgettable Valentine\'s surprises.',
    type: 'article',
    url: "https://myloveverse.com/gifts/valentines-day-gifts",
    siteName: 'LoveVerse',
    images: [
      {
        url: 'https://myloveverse.com/LoveVerse.png',
        width: 1200,
        height: 630,
        alt: "Valentine's Day Gifts - LoveVerse",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "101 Best Valentine's Day Gifts | LoveVerse",
    description:
      'Explore romantic, luxury, personalized, DIY, and last-minute Valentine\'s Day gift ideas for everyone you love.',
    images: ['https://myloveverse.com/LoveVerse.png'],
  },
};

const featuredCollections = [
  {
    title: 'Luxury Gifts',
    description: 'Indulgent, timeless pieces crafted for those who appreciate the finest things in life.',
    href: '#luxury-gifts',
    gradient: 'from-[#111111] to-[#2a2a2a]',
    icon: Diamond,
  },
  {
    title: 'Romantic Experiences',
    description: 'Shared moments that become cherished memories — from candlelit dinners to weekend escapes.',
    href: '#experience-gifts',
    gradient: 'from-[#1a1a2e] to-[#16213e]',
    icon: Heart,
  },
  {
    title: 'Personalized Keepsakes',
    description: 'Custom treasures that tell your unique love story through every engraved detail.',
    href: '#personalized-gifts',
    gradient: 'from-[#2d1b00] to-[#3d2b10]',
    icon: Star,
  },
  {
    title: 'Proposal Gifts',
    description: 'Extraordinary gestures designed for the moment you ask the question that changes everything.',
    href: '#gifts-for-couples',
    gradient: 'from-[#1a0a0a] to-[#2d1515]',
    icon: Gift,
  },
];

const editorChoice = [
  {
    title: 'Best Overall',
    item: 'Love Story Keepsake Box',
    description: 'A curated box of handwritten notes, photos, and mementos that tells your relationship story in a way that feels intimate and unforgettable.',
    image: '/LoveVerse.png',
  },
  {
    title: 'Best Luxury',
    item: 'Private Romantic Getaway',
    description: 'A carefully planned escape with a private dinner, luxury accommodations, and the space to celebrate your love without distractions.',
    image: '/LoveVerse.png',
  },
  {
    title: 'Best Personalized',
    item: 'Custom Star Map',
    description: 'A framed star map showing the exact night the two of you met, first said I love you, or shared your favorite moment together.',
    image: '/LoveVerse.png',
  },
];

const bestGifts = [
  'Love Story Book',
  'Custom Jewelry',
  'Memory Box',
  'Romantic Getaway',
  'Custom Portrait',
  'Love Letter Collection',
  'Star Map',
  'Experience Voucher',
  'Photo Album',
  'Luxury Watch',
];

const luxuryItems = ['Luxury Jewelry', 'Private Dinner', 'Luxury Resort', 'Designer Accessories', 'Fine Fragrance Collection'];
const personalizedItems = ['Custom Star Map', 'Coordinates Jewelry', 'Photo Album', 'Custom Portrait', 'Memory Book'];
const experienceItems = ['Private Dinner', 'Weekend Escape', 'Spa Day', 'Hot Air Balloon', 'Wine Tasting', 'Cooking Class'];

const relationshipLength = [
  { label: '1 Month', tip: 'Sweet and simple. A handwritten note, a single flower, or a small token that says "I\'m glad we met."', icon: Heart },
  { label: '6 Months', tip: 'A photo from your favorite memory together, a charm with a shared meaning, or an experience that builds on what you\'ve started.', icon: Sparkles },
  { label: '1 Year', tip: 'Celebrate the milestone with a custom keepsake, a romantic dinner, or a piece of jewelry that marks your first year.', icon: Star },
  { label: '5 Years', tip: 'Choose something that honors your journey: a curated memory book, a luxury getaway, or a meaningful upgrade to something they love.', icon: Diamond },
  { label: '10 Years', tip: 'A decade deserves something extraordinary. Consider a legacy gift, a renewal ceremony, or an heirloom-quality piece.', icon: Globe },
];

const personalitySections = [
  { label: 'Romantic', icon: Heart, items: ['Candles & Roses', 'Love Letter Set', 'Satin Robe'] },
  { label: 'Luxury', icon: Diamond, items: ['Designer Jewelry', 'Private Suite', 'Curated Gift Box'] },
  { label: 'Adventure', icon: Zap, items: ['Hot Air Balloon', 'Weekend Escape', 'Adventure Tour'] },
  { label: 'Travel', icon: Plane, items: ['Travel Journal', 'Couples Passport Holder', 'Photo Travel Map'] },
  { label: 'Foodie', icon: Coffee, items: ['Wine Tasting', 'Private Cooking Class', 'Charcuterie Gift Set'] },
  { label: 'Creative', icon: Lightbulb, items: ['DIY Keepsake Kit', 'Custom Art Print', 'Scrapbook'] },
];

const zodiacSections = [
  { sign: 'Aries', element: 'Fire', gift: 'Adventure experience, bold red jewelry, or a spontaneous weekend trip.' },
  { sign: 'Taurus', element: 'Earth', gift: 'Luxury spa set, gourmet gift basket, or a high-quality cashmere throw.' },
  { sign: 'Gemini', element: 'Air', gift: 'A witty custom book, tech gadget, or tickets to a show or event.' },
  { sign: 'Cancer', element: 'Water', gift: 'A sentimental memory box, custom family portrait, or a cozy home experience.' },
  { sign: 'Leo', element: 'Fire', gift: 'Designer accessories, a statement watch, or a glamorous photoshoot experience.' },
  { sign: 'Virgo', element: 'Earth', gift: 'A curated self-care kit, personalized planner, or a high-quality leather journal.' },
  { sign: 'Libra', element: 'Air', gift: 'Beautiful art piece, luxury perfume, or a couples painting class.' },
  { sign: 'Scorpio', element: 'Water', gift: 'A deep, personal letter set, a private intimate dinner, or a mystery getaway.' },
  { sign: 'Sagittarius', element: 'Fire', gift: 'Travel gear, an adventure voucher, or a bucket list journal for two.' },
  { sign: 'Capricorn', element: 'Earth', gift: 'A timeless watch, investment jewelry, or a luxury business accessory.' },
  { sign: 'Aquarius', element: 'Air', gift: 'A unique tech gift, subscription to a creative service, or a donation in their name.' },
  { sign: 'Pisces', element: 'Water', gift: 'A dreamy star map, music box, or a romantic beach escape.' },
];

const occupationSections = [
  { role: 'Doctors', icon: Stethoscope, gift: 'A premium stethoscope engraving, spa recovery kit, or a luxury watch for the wrist that saves lives.' },
  { role: 'Teachers', icon: GraduationCap, gift: 'A personalized classroom plaque, a weekend retreat, or a curated relaxation box for after-school hours.' },
  { role: 'Engineers', icon: Cpu, gift: 'A high-end gadget, a custom mechanical keyboard, or a subscription to a premium tech service.' },
  { role: 'Entrepreneurs', icon: Briefcase, gift: 'A leather-bound planner, a networking experience, or a luxury desk accessory that inspires.' },
];

const stageSections = [
  { title: 'New Relationship', description: 'Keep it sweet, simple, and sincere. Choose gifts that show you care without overwhelming them.', items: ['A handwritten letter', 'A custom charm', 'A coffee date voucher'] },
  { title: 'Dating', description: 'Focus on shared experiences and personal details that show you know each other well.', items: ['A couples cookbook', 'A photo memory book', 'A date night package'] },
  { title: 'Engaged', description: 'Choose keepsakes that honor the promise ahead and the story you are building together.', items: ['A proposal keepsake box', 'Personalized rings', 'Plan a mini celebration retreat'] },
  { title: 'Married', description: 'Celebrate the strength of your bond with gifts that feel timeless and thoughtful.', items: ['A custom anniversary book', 'Luxury bedding', 'A private dinner'] },
  { title: 'Long-Term', description: 'Choose gifts that honor the comfort, history, and shared routine of your partnership.', items: ['A memory jar', 'Anniversary tradition kit', 'A customized travel map'] },
];

const loveVerseStories = [
  {
    title: 'The Letter She Opened Ten Years Later',
    summary: 'A hidden note that waited until the right anniversary became a gift more powerful than any bouquet or jewelry box.',
    copy:
      'On their first Valentine\'s Day together, he made a decision that would echo through a decade of marriage. He wrote her a letter — not a greeting card, but a deeply personal message about who she was to him in that moment, what he hoped their future would hold, and the specific ways she had already changed his life. He sealed it in an envelope, wrote "Open on our 10th Valentine\'s Day" in careful handwriting, and placed it in a lockbox with instructions in his will about its safekeeping.\n\nFor ten years, that letter sat untouched. They moved twice, switched jobs, navigated the beautiful chaos of building a life together — the mundane and magical moments that make up a real relationship. There were years where Valentine\'s Day was celebrated with flowers and dinner, and years where it was acknowledged quietly between work deadlines and life\'s complications.\n\nOn the morning of their tenth Valentine\'s Day, he presented the lockbox. She knew what it was immediately. Her hands shook as she opened it and unfolded the letter — pages of his handwriting describing a woman he had loved so completely, even then.\n\nWhat moved her most wasn\'t the romance of those early promises. It was realizing how many of them had quietly come true. He had written about wanting to build something that lasted, and they had. He had written about wanting to see her become braver, stronger, happier — and she had grown in ways neither of them could have predicted. The letter felt like a conversation across time, proof that real love isn\'t a moment frozen in perfection. It\'s a choice renewed again and again, year after year. That letter is now framed in their bedroom, a reminder that the best gifts are sometimes those we give to the people we\'re not yet sure about — faith that they\'ll still be there when we finally need them.',
  },
  {
    title: 'The Valentine\'s Gift Hidden In A Book',
    summary: 'A thoughtfully chosen novel contained a surprise that turned a quiet night into a moment of wonder.',
    copy:
      'She had mentioned the book casually — one winter evening, scrolling through a literary magazine, pointing out a novel by her favorite author and saying, "I\'ve been meaning to read this one." He listened the way people do when they\'re paying real attention. Not just to her words, but to the longing in her voice.\n\nFor Valentine\'s Day, he wanted to do something that felt personal, not performative. He found a beautiful hardcover edition of the book and spent an evening with a jeweler\'s saw and an enormous amount of patience, carefully hollowing out a section of pages deep in the novel. Inside the cavity, he placed a delicate gold necklace with coordinates — the exact location where they met, displayed as numbers that looked like poetry to anyone who knew their story.\n\nWhen she opened the package and saw the book, there was genuine delight. She loved physical books, loved holding them, loved that specific experience of opening a new story. He sat across from her, watching as she examined the cover, read the back, and began to settle into the couch with her Valentine\'s Day gift. Twenty minutes passed. Thirty. She was completely absorbed in the narrative.\n\nThen her fingers found the hollowed section. At first, she didn\'t understand what she was feeling — a gap in the pages where there shouldn\'t be one. She investigated carefully, almost reverently, the way you do when you\'ve discovered something precious. When she pulled out the necklace and saw the coordinates, she cried in a way that surprised both of them. Not overwhelmed tears, but the quiet kind that come when you\'ve just realized someone was paying such close attention to who you are.\n\nShe now reads that book every Valentine\'s Day, always remembering the moment she discovered the gift hidden inside. And every time, it reminds her that love isn\'t always about grand gestures. Sometimes it\'s about knowing someone well enough to hide treasures in the exact place they\'ll look while being completely lost in wonder.',
  },
  {
    title: 'The Surprise Box That Started A Tradition',
    summary: 'A single surprise box became the start of an annual tradition that their whole family now celebrates.',
    copy:
      'That first year of being engaged, Valentine\'s Day felt different. She wanted to mark it, but in a way that felt authentic to them — not the typical expensive dinner or generic chocolate. So he created a box. Not a fancy container, just a beautiful wooden box wrapped in deep red ribbon.\n\nInside was an assortment of things that told their story: a printed email from the year they met (before they were dating), a screenshot of the first text that made her laugh, a handwritten note describing the specific moment he knew he wanted to marry her, a playlist with 14 songs that represented different stages of their relationship, a photograph of them from last summer on the hiking trail where he proposed, a small jar filled with folded pieces of paper — each one a reason he loved her, written in his handwriting.\n\nAt the bottom was a single promise: "Next year, we\'ll do this again. Together. And I promise to make it even more surprising than this one."\n\nWhat he didn\'t realize was how much she would treasure that box. How she would open it throughout the year, reading his love notes, listening to the playlist, revisiting the screenshots that captured the beginning of their love. When the next Valentine\'s Day came, they created a new box together, combining their stories even more deeply — her contributions, her voice, her vision mixed with his.\n\nFast forward five years and three children later. The tradition evolved. Now, the family makes multiple boxes. The kids create smaller versions for each parent, filling them with drawings and stories about why they love them. The boxes sit under the tree each February 14th, not just as gifts, but as an annual check-in with what their family is becoming.\n\nOn their most recent Valentine\'s Day, their oldest daughter asked if she could start making a box for her boyfriend. That moment made him realize something profound: the gift wasn\'t just the box. It was the tradition. It was proving, year after year, that love is built through consistent, intentional effort — through remembering, documenting, and celebrating the small details that make a relationship real. The boxes sit on a shelf in their bedroom now, a physical record of ten Valentine\'s Days and all the ways their love has grown, deepened, and become something big enough to teach their children what real devotion looks like.',
  },
];

const faqItems = [
  {
    question: 'What is the best Valentine\'s Day gift for her?',
    answer:
      'The best gift is one that feels personal and thoughtful — something that reflects her personality, your shared story, and the moments that matter most to both of you.',
  },
  {
    question: 'How do I choose a last minute Valentine\'s gift?',
    answer:
      'Opt for digital gifts, experience vouchers, printable keepsakes, or same-day delivery items that still feel curated and meaningful. Presentation and a thoughtful note make last-minute gifts feel intentional.',
  },
  {
    question: 'What is a romantic Valentine\'s gift for a boyfriend?',
    answer:
      'Romantic gifts for boyfriends can include personalized keepsakes, adventure experiences, luxury accessories, or a gift tied to a shared memory or goal.',
  },
  {
    question: 'Why are personalized Valentine\'s gifts so powerful?',
    answer:
      'Personalized gifts show that you invested time and attention in choosing something unique. They feel more memorable because they reflect a connection only the two of you share.',
  },
  {
    question: 'Can DIY gifts be better than store-bought presents?',
    answer:
      'Yes, when done with care. DIY gifts that celebrate your relationship story and add a thoughtful touch often feel more emotional and memorable than something generic from a shelf.',
  },
];

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://myloveverse.com/gifts/valentines-day-gifts',
      url: 'https://myloveverse.com/gifts/valentines-day-gifts',
      name: "101 Best Valentine's Day Gifts (2026): Romantic, Luxury & Personalized Ideas | LoveVerse",
      description:
        'Discover the best Valentine\'s Day gifts for girlfriends, boyfriends, wives, husbands, and long-term partners. Explore luxury gifts, personalized keepsakes, romantic experiences, DIY ideas, and unforgettable Valentine\'s surprises.',
      isPartOf: { '@id': 'https://myloveverse.com/#website' },
      about: { '@id': 'https://myloveverse.com/#organization' },
      datePublished: '2026-01-01',
      dateModified: '2026-06-01',
      breadcrumb: { '@id': 'https://myloveverse.com/gifts/valentines-day-gifts/#breadcrumb' },
      primaryImageOfPage: { '@id': 'https://myloveverse.com/gifts/valentines-day-gifts/#hero-image' },
    },
    {
      '@type': 'ImageObject',
      '@id': 'https://myloveverse.com/gifts/valentines-day-gifts/#hero-image',
      url: 'https://myloveverse.com/LoveVerse.png',
      width: 1200,
      height: 630,
      caption: "Valentine's Day Gifts - LoveVerse",
    },
    {
      '@type': 'Organization',
      '@id': 'https://myloveverse.com/#organization',
      name: 'LoveVerse',
      url: 'https://myloveverse.com',
      logo: 'https://myloveverse.com/LoveVerse.png',
      description: 'Premium romantic gift ideas, love stories, and relationship inspiration.',
    },
    {
      '@type': 'ItemList',
      itemListElement: bestGifts.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item,
        url: `https://myloveverse.com/gifts/valentines-day-gifts#best-gifts`,
      })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://myloveverse.com/gifts/valentines-day-gifts/#breadcrumb',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://myloveverse.com/' },
        { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://myloveverse.com/gifts' },
        { '@type': 'ListItem', position: 3, name: "Valentine's Day Gifts", item: 'https://myloveverse.com/gifts/valentines-day-gifts' },
      ],
    },
    {
      '@type': 'Article',
      '@id': 'https://myloveverse.com/gifts/valentines-day-gifts/#article',
      headline: "101 Best Valentine's Day Gifts (2026): Romantic, Luxury & Personalized Ideas | LoveVerse",
      description:
        'Discover the best Valentine\'s Day gifts for girlfriends, boyfriends, wives, husbands, and long-term partners. Explore luxury gifts, personalized keepsakes, romantic experiences, DIY ideas, and unforgettable Valentine\'s surprises.',
      name: "101 Best Valentine's Day Gifts (2026)",
      author: [{ '@type': 'Organization', name: 'LoveVerse' }],
      publisher: { '@type': 'Organization', name: 'LoveVerse' },
      url: 'https://myloveverse.com/gifts/valentines-day-gifts',
      mainEntityOfPage: 'https://myloveverse.com/gifts/valentines-day-gifts',
      image: { '@id': 'https://myloveverse.com/gifts/valentines-day-gifts/#hero-image' },
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqItems.map((item) => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })),
    },
  ],
};

export default function ValentinesDayGiftsPage() {
  return (
    <main className="bg-[#F7F3ED]">
      {/* ─── LUXURY HERO ─── */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-[#111111] px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[url('/LoveVerse.png')] bg-cover bg-center opacity-5" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#111111] via-[#1a1a1a] to-[#0d0d0d]" />
        <div className="relative mx-auto w-full max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[1.3fr_0.8fr] lg:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-[#C9A96E]">LoveVerse Curated</p>
              <div className="mt-6 space-y-2">
                <h1 className="text-6xl font-light tracking-tight text-white sm:text-7xl lg:text-8xl">
                  VALENTINE'S
                </h1>
                <h2 className="text-6xl font-light tracking-tight text-white sm:text-7xl lg:text-8xl">
                  DAY GIFTS
                </h2>
              </div>
              <p className="mt-6 max-w-7xl text-2xl font-light leading-relaxed text-white/80">
                101 Romantic, Luxury &<br />
                Personalized Gift Ideas
              </p>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/60">
                The gifts they remember are never the most expensive. They're the ones that say:&nbsp;
                <em className="text-white/80">I know you. I remember. I chose this for you.</em>
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#featured-collections"
                  className="inline-flex items-center gap-2 bg-[#C9A96E] px-8 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-[#111111] transition hover:bg-[#b8955a]"
                >
                  Explore Collection
                  <ChevronRight className="h-4 w-4" />
                </a>
                <a
                  href="#editor-choice"
                  className="inline-flex items-center gap-2 border border-white/20 px-8 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-white transition hover:border-white/40 hover:bg-white/5"
                >
                  Editor's Picks
                </a>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="rounded-sm border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
                <div className="space-y-6">
                  <div className="border-b border-white/10 pb-4">
                    <p className="text-[10px] uppercase tracking-[0.35em] text-[#C9A96E]">Featured</p>
                    <p className="mt-2 text-sm text-white/60">Curated collection of the finest Valentine's selections for every love story.</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {['Luxury', 'Personalized', 'Experiences', 'Keepsakes'].map((badge) => (
                      <div key={badge} className="border border-white/10 bg-white/[0.03] px-4 py-3 text-center">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A96E]">
                          {badge}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── STICKY NAV ─── */}
      <section className="sticky top-0 z-20 border-b border-[#e5ddd0] bg-white/95 backdrop-blur-sm py-3">
        <div className="mx-auto flex max-w-7xl overflow-x-auto whitespace-nowrap items-center gap-2 px-4 sm:px-6 scrollbar-hide">
          {[
            { label: 'Featured', href: '#featured-collections' },
            { label: 'Editor&rsquo;s Choice', href: '#editor-choice' },
            { label: 'Best Gifts', href: '#best-gifts' },
            { label: 'By Length', href: '#relationship-length' },
            { label: 'By Personality', href: '#by-personality' },
            { label: 'Luxury', href: '#luxury-gifts' },
            { label: 'For Her', href: '#gifts-for-girlfriend' },
            { label: 'For Him', href: '#gifts-for-boyfriend' },
            { label: 'Stories', href: '#stories' },
            { label: 'FAQ', href: '#faq' },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex shrink-0 rounded-sm border border-[#e5ddd0] bg-white px-4 py-2 text-xs font-medium uppercase tracking-[0.15em] text-[#555] transition hover:border-[#C9A96E] hover:text-[#C9A96E]"
            >
              {link.label}
            </a>
          ))}
        </div>
      </section>

      {/* ─── FEATURED COLLECTIONS ─── */}
      <section id="featured-collections" className="bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#C9A96E]">Featured Valentine's Collection</p>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Curated for the ones who matter most
            </h2>
            <p className="mx-auto mt-4 max-w-7xl text-base leading-relaxed text-[#555]">
              Discover our handpicked selection of the finest Valentine's gifts, each chosen for its ability to transform a moment into a memory.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {featuredCollections.map((col) => {
              const Icon = col.icon;
              return (
                <a
                  key={col.title}
                  href={col.href}
                  className={`group relative flex min-h-[280px] items-end overflow-hidden bg-gradient-to-br ${col.gradient} p-8 transition duration-500 hover:scale-[1.02]`}
                >
                  <div className="absolute top-6 right-6 text-white/10">
                    <Icon className="h-16 w-16" />
                  </div>
                  <div className="relative">
                    <p className="text-xs uppercase tracking-[0.35em] text-[#C9A96E]">Collection</p>
                    <h3 className="mt-3 text-3xl font-light text-white">{col.title}</h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-white/60">
                      {col.description}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C9A96E] opacity-0 transition group-hover:opacity-100">
                      Explore
                      <ChevronRight className="h-3 w-3" />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── EDITOR'S CHOICE ─── */}
      <section id="editor-choice" className="bg-[#F7F3ED] py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#C9A96E]">Editor's Choice</p>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Standout selections our editors trust
            </h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {editorChoice.map((card) => (
              <div key={card.item} className="group overflow-hidden bg-white shadow-sm transition hover:shadow-md">
                <div className="aspect-[4/5] overflow-hidden bg-[#111111]">
                  <div className="flex h-full items-center justify-center p-8 text-center">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.35em] text-[#C9A96E]">{card.title}</p>
                      <h3 className="mt-4 text-2xl font-light text-white">{card.item}</h3>
                      <p className="mx-auto mt-4 max-w-xs text-xs leading-relaxed text-white/50">
                        {card.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BEST VALENTINE'S GIFTS ─── */}
      <section id="best-gifts" className="bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#C9A96E]">Best Valentine's Day Gifts</p>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Gift ideas that blend romance, surprise, and meaning
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {bestGifts.map((gift) => (
              <div key={gift} className="border border-[#e5ddd0] bg-white p-6 transition hover:border-[#C9A96E]">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center bg-[#F7F3ED] text-[#C9A96E]">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-medium text-[#111111]">{gift}</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#666]">
                  {gift} are the kind of presents that feel memorable because they carry meaning, craftsmanship, or emotion. Choose one that fits your partner's story.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── LUXURY GIFTS ─── */}
      <section id="luxury-gifts" className="bg-[#111111] py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#C9A96E]">Luxury Valentine's Gifts</p>
            <h2 className="mt-4 text-3xl font-light text-white sm:text-4xl lg:text-5xl">
              Indulgent, timeless, unforgettable
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {luxuryItems.map((item) => (
              <div key={item} className="border border-white/10 bg-white/[0.03] p-6 transition hover:border-[#C9A96E]/50">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center bg-[#C9A96E]/10 text-[#C9A96E]">
                    <Diamond className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-medium text-white">{item}</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-white/50">
                  A premium Valentine's choice for lovers who appreciate elegance.
                </p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/gifts/luxury-romantic-gifts" className="inline-flex items-center gap-2 border border-[#C9A96E] px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A96E] transition hover:bg-[#C9A96E] hover:text-[#111111]">
              Explore luxury romantic gifts
              <ChevronRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── PERSONALIZED GIFTS ─── */}
      <section id="personalized-gifts" className="bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#C9A96E]">Personalized Valentine's Gifts</p>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Custom keepsakes for the love story only you know
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {personalizedItems.map((item) => (
              <div key={item} className="border border-[#e5ddd0] bg-[#F7F3ED] p-6 transition hover:border-[#C9A96E]">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center bg-white text-[#C9A96E]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-medium text-[#111111]">{item}</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#666]">
                  A tangible way to make Valentine's feel truly personal.
                </p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/gifts/personalized-romantic-gifts" className="inline-flex items-center gap-2 border border-[#111111] px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#111111] transition hover:bg-[#111111] hover:text-white">
              Discover personalized romantic gifts
              <ChevronRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── EXPERIENCE GIFTS ─── */}
      <section id="experience-gifts" className="bg-[#F7F3ED] py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#C9A96E]">Experience Valentine's Gifts</p>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              The best gifts are the memories you make together
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {experienceItems.map((item) => (
              <div key={item} className="border border-[#e5ddd0] bg-white p-6 transition hover:border-[#C9A96E]">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center bg-[#F7F3ED] text-[#C9A96E]">
                    <Compass className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-medium text-[#111111]">{item}</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#666]">
                  A shared experience that becomes part of your love story.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BY RELATIONSHIP STAGE ─── */}
      <section id="relationship-stage" className="bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#C9A96E]">Gifts By Relationship Stage</p>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              The right gift depends on where you are together
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stageSections.map((stage) => (
              <div key={stage.title} className="border border-[#e5ddd0] bg-[#F7F3ED] p-6">
                <h3 className="text-xl font-medium text-[#111111]">{stage.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#666]">{stage.description}</p>
                <ul className="mt-4 space-y-2 text-sm text-[#555]">
                  {stage.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BY RELATIONSHIP LENGTH ─── */}
      <section id="relationship-length" className="bg-[#F7F3ED] py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#C9A96E]">Gifts By Relationship Length</p>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Every stage of love deserves the perfect expression
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {relationshipLength.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="border border-[#e5ddd0] bg-white p-6 transition hover:border-[#C9A96E]">
                  <div className="flex h-10 w-10 items-center justify-center bg-[#F7F3ED] text-[#C9A96E]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-medium text-[#111111]">{item.label}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#666]">{item.tip}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── BY PERSONALITY ─── */}
      <section id="by-personality" className="bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#C9A96E]">Gifts By Personality</p>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Match the gift to the person, not the moment
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {personalitySections.map((section) => {
              const Icon = section.icon;
              return (
                <div key={section.label} className="border border-[#e5ddd0] bg-[#F7F3ED] p-6 transition hover:border-[#C9A96E]">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center bg-white text-[#C9A96E]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl font-medium text-[#111111]">{section.label}</h3>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm text-[#555]">
                    {section.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── BY ZODIAC SIGN ─── */}
      <section id="zodiac" className="bg-[#F7F3ED] py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#C9A96E]">Valentine's Gifts By Zodiac Sign</p>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              The stars know what they'll love
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {zodiacSections.map((z) => (
              <div key={z.sign} className="border border-[#e5ddd0] bg-white p-6 transition hover:border-[#C9A96E]">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-[#111111]">{z.sign}</h3>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#C9A96E]">{z.element}</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#666]">{z.gift}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BY OCCUPATION ─── */}
      <section id="occupation" className="bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#C9A96E]">Gifts By Occupation</p>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Thoughtful gifts for the professionals in your life
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {occupationSections.map((occ) => {
              const Icon = occ.icon;
              return (
                <div key={occ.role} className="border border-[#e5ddd0] bg-[#F7F3ED] p-6 transition hover:border-[#C9A96E]">
                  <div className="flex h-10 w-10 items-center justify-center bg-white text-[#C9A96E]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-medium text-[#111111]">{occ.role}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#666]">{occ.gift}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── QUOTE DIVIDER ─── */}
      <section className="bg-[#111111] py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <blockquote className="text-2xl font-light text-white/90 italic">
            &ldquo;The best Valentine's gifts are reminders that someone was paying attention to the small details of who you are.&rdquo;
          </blockquote>
          <p className="mt-4 text-xs uppercase tracking-[0.35em] text-[#C9A96E]">&mdash; LoveVerse</p>
        </div>
      </section>

      {/* ─── WHY VALENTINE'S GIFTS MATTER ─── */}
      <section className="bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <div className="mb-6">
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#C9A96E]">Why Valentine's Gifts Matter</p>
                <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                  A Valentine's gift should feel like a message more than a purchase
                </h2>
              </div>
              <p className="text-base leading-8 text-[#555]">
                The strongest Valentine's gifts are not the most expensive; they are the ones that carry meaning, attention, and intention. A well-chosen present shows that you notice the details, cherish the shared history, and are invested in the person behind the gift.
              </p>
              <p className="mt-6 text-base leading-8 text-[#555]">
                Whether you are shopping for a girlfriend, boyfriend, wife, or husband, the best gestures blend romance with personal relevance. Gifts that tell a story — about a first date, a favorite song, or a dream you share — become reminders of connection for years to come.
              </p>
            </div>
            <div className="space-y-6">
              <div className="border border-[#e5ddd0] bg-[#F7F3ED] p-6">
                <h3 className="text-lg font-medium text-[#111111]">Emotional resonance beats trendiness</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#666]">
                  Romance is built on feeling seen. A gift that acknowledges your partner's personality, passions, and comfort level will land far better than something flashy without context.
                </p>
              </div>
              <div className="border border-[#e5ddd0] bg-[#F7F3ED] p-6">
                <h3 className="text-lg font-medium text-[#111111]">Memories make gifts timeless</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#666]">
                  Choices like a photo album, a love letter collection, or a custom star map become part of your shared story. They are gifts that can be revisited and remembered long after Valentine's Day has passed.
                </p>
              </div>
              <div className="border border-[#e5ddd0] bg-[#F7F3ED] p-6">
                <h3 className="text-lg font-medium text-[#111111]">Pair an item with an experience</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#666]">
                  Great Valentine's moments often combine a physical gift with a private dinner, a weekend getaway, or a surprise outing. Experiences amplify the meaning of any present.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── GIFTS FOR GIRLFRIEND ─── */}
      <section id="gifts-for-girlfriend" className="bg-[#F7F3ED] py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#C9A96E]">Valentine's Gifts For Girlfriend</p>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Romantic, thoughtful gifts she will adore
            </h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="text-sm leading-8 text-[#555] space-y-4">
              <p>
                The best gifts for girlfriends are the ones that feel personal, romantic, and thoughtfully chosen. On Valentine's Day, she wants to feel noticed — not just for what she likes, but for who she is. That means blending the unexpected with the familiar, the heartfelt with the beautiful.
              </p>
              <p>
                Start with the story of your relationship. A keepsake that recalls your first date, your favorite song, or your shared dreams can become the kind of gift she returns to again and again. From elegant jewelry and custom portraits to experiences that bring you closer, there are endless ways to say I love you.
              </p>
            </div>
            <div className="text-sm leading-8 text-[#555] space-y-4">
              <p>
                If you are looking for a guide to gifts for girlfriend, consider these categories: romantic surprises, luxury statements, personalized treasures, and cozy experiences. Each of these can be tailored to the stage of your relationship, whether you are just starting out or celebrating many years together.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E] shrink-0" />
                  <span><strong>Custom jewelry</strong> — initials, coordinates, or a hidden message make a piece feel intimate and wearable.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E] shrink-0" />
                  <span><strong>Memory albums</strong> — a photo book of your best moments turns your history into a present she can revisit.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E] shrink-0" />
                  <span><strong>Private experiences</strong> — a candlelit dinner, a weekend getaway, or a wellness day shows that you value time together.</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <Link href="/gifts/gifts-for-girlfriend" className="border border-[#C9A96E] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#111111] transition hover:bg-[#C9A96E] hover:text-white text-center">
              Explore more gifts for girlfriend
            </Link>
            <Link href="/gifts/personalized-romantic-gifts" className="border border-[#e5ddd0] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#555] transition hover:border-[#C9A96E] hover:text-[#111111] text-center">
              Personalized Valentine's gifts
            </Link>
            <Link href="/gifts/luxury-romantic-gifts" className="border border-[#e5ddd0] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#555] transition hover:border-[#C9A96E] hover:text-[#111111] text-center">
              Luxury gift ideas for her
            </Link>
          </div>
        </div>
      </section>

      {/* ─── GIFTS FOR BOYFRIEND ─── */}
      <section id="gifts-for-boyfriend" className="bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#C9A96E]">Valentine's Gifts For Boyfriend</p>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Meaningful gifts that feel thoughtful and masculine
            </h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="text-sm leading-8 text-[#555] space-y-4">
              <p>
                Gifts for boyfriends should strike a balance between emotion and practicality. The most memorable presents are those that feel like they were chosen specifically for him — a nod to his interests, his style, or a story only the two of you share.
              </p>
              <p>
                Whether he loves tech, travel, style, or shared experiences, Valentine's Day is a chance to give something he can keep close and look back on as a reminder of your care. For boyfriend gifts, consider premium versions of everyday favorites: a leather wallet with a hidden engraving, a custom watch strap, or a curated date night kit.
              </p>
            </div>
            <div className="text-sm leading-8 text-[#555] space-y-4">
              <p>
                The strongest boyfriend gifts come from paying attention to his everyday life. If he enjoys coffee, surprise him with a personalized espresso cup. If he collects keepsakes, give him a photo book that documents your adventures. If he loves adventure, book a weekend escape that becomes your next memory together.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E] shrink-0" />
                  <span><strong>Experience vouchers</strong> — a brewery tour, food tasting, or outdoor adventure can become a shared memory.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E] shrink-0" />
                  <span><strong>Custom gear</strong> — engraved tools, monogrammed travel accessories, or personalized tech items feel useful and personal.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E] shrink-0" />
                  <span><strong>Sentimental keepsakes</strong> — a scrapbook of your story, a message in a bottle, or a star map of your first date adds emotional weight.</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <Link href="/gifts/gifts-for-boyfriend" className="border border-[#C9A96E] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#111111] transition hover:bg-[#C9A96E] hover:text-white text-center">
              Browse more boyfriend gift ideas
            </Link>
            <Link href="/gifts/romantic-surprise-box-ideas" className="border border-[#e5ddd0] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#555] transition hover:border-[#C9A96E] hover:text-[#111111] text-center">
              Surprise box gift ideas
            </Link>
            <Link href="/gifts/proposal-gifts" className="border border-[#e5ddd0] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#555] transition hover:border-[#C9A96E] hover:text-[#111111] text-center">
              Gift ideas for proposals
            </Link>
          </div>
        </div>
      </section>

      {/* ─── GIFTS FOR WIFE ─── */}
      <section id="gifts-for-wife" className="bg-[#F7F3ED] py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#C9A96E]">Valentine's Gifts For Wife</p>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Timeless, elegant gifts for the woman you married
            </h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="text-sm leading-8 text-[#555] space-y-4">
              <p>
                Valentine's Day for wives is a chance to honor the life you share and the future you are building. The best wife gifts are those that feel luxurious, memorable, and rooted in the depth of your relationship.
              </p>
              <p>
                Choose gifts that feel like an elevated celebration of your partnership: a classic jewelry piece with meaning, a private experience for two, or a personalized keepsake that reflects your story. Presentation matters here too — beautiful packaging adds to the ceremony of the moment.
              </p>
            </div>
            <div className="text-sm leading-8 text-[#555] space-y-4">
              <p>
                For a wife who values romance, gifts like a custom love story book, an engraved heirloom piece, or a private dinner with a personal menu can feel especially meaningful.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E] shrink-0" />
                  <span><strong>Luxury jewelry</strong> — a necklace, bracelet, or ring with a hidden engraving or birthstone.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E] shrink-0" />
                  <span><strong>Shared experiences</strong> — a curated spa day, a private concert, or a romantic getaway.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E] shrink-0" />
                  <span><strong>Heirloom keepsakes</strong> — a memory box, a wedding timeline canvas, or a custom art piece.</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <Link href="/gifts/gifts-for-wife" className="border border-[#C9A96E] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#111111] transition hover:bg-[#C9A96E] hover:text-white text-center">
              See more gift ideas for wife
            </Link>
            <Link href="/gifts/wedding-gifts" className="border border-[#e5ddd0] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#555] transition hover:border-[#C9A96E] hover:text-[#111111] text-center">
              Wedding & anniversary gift ideas
            </Link>
            <Link href="/gifts/luxury-romantic-gifts" className="border border-[#e5ddd0] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#555] transition hover:border-[#C9A96E] hover:text-[#111111] text-center">
              Luxury romantic gifts
            </Link>
          </div>
        </div>
      </section>

      {/* ─── GIFTS FOR HUSBAND ─── */}
      <section id="gifts-for-husband" className="bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#C9A96E]">Valentine's Gifts For Husband</p>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Rich, thoughtful gifts for the man you love
            </h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="text-sm leading-8 text-[#555] space-y-4">
              <p>
                Gifts for husbands should celebrate the partnership you have built. Whether your husband values luxury, practicality, or sentiment, Valentine's Day is the occasion to choose something that feels special and intentional.
              </p>
              <p>
                Consider gifts that acknowledge his role in your life and your shared future. A custom timepiece, a private experience together, or a high-quality accessory with a personal detail can all feel more meaningful than something bought without thought.
              </p>
            </div>
            <div className="text-sm leading-8 text-[#555] space-y-4">
              <p>
                The strongest husband gifts are rooted in your story. Choose something that speaks to your journey.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E] shrink-0" />
                  <span><strong>Luxury accessories</strong> — a designer wallet, premium watch, or custom leather piece.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E] shrink-0" />
                  <span><strong>Personalized keepsakes</strong> — engraved cufflinks, a custom travel bag, or a monogrammed item.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E] shrink-0" />
                  <span><strong>Shared adventures</strong> — a weekend escape, private dinner, or experience gift for two.</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <Link href="/gifts/gifts-for-husband" className="border border-[#C9A96E] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#111111] transition hover:bg-[#C9A96E] hover:text-white text-center">
              Browse husband gift ideas
            </Link>
            <Link href="/gifts/luxury-romantic-gifts" className="border border-[#e5ddd0] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#555] transition hover:border-[#C9A96E] hover:text-[#111111] text-center">
              Luxury Valentine's gifts for him
            </Link>
            <Link href="/gifts/personalized-romantic-gifts" className="border border-[#e5ddd0] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#555] transition hover:border-[#C9A96E] hover:text-[#111111] text-center">
              Personalized Valentine's keepsakes
            </Link>
          </div>
        </div>
      </section>

      {/* ─── STORIES ─── */}
      <section id="stories" className="bg-[#F7F3ED] py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#C9A96E]">LoveVerse Stories</p>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Real moments that make Valentine's unforgettable
            </h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {loveVerseStories.map((story) => (
              <article key={story.title} className="border border-[#e5ddd0] bg-white p-8">
                <h3 className="text-xl font-medium text-[#111111]">{story.title}</h3>
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A96E]">{story.summary}</p>
                <div className="mt-4 max-h-60 overflow-y-auto text-sm leading-7 text-[#555] scrollbar-thin">
                  <p>{story.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── QUOTE DIVIDER ─── */}
      <section className="bg-[#111111] py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <blockquote className="text-2xl font-light text-white/90 italic">
            &ldquo;The most valuable Valentine's gift is your partner knowing that you see them — completely, honestly, and with intention.&rdquo;
          </blockquote>
          <p className="mt-4 text-xs uppercase tracking-[0.35em] text-[#C9A96E]">&mdash; LoveVerse</p>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section id="faq" className="bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#C9A96E]">FAQ</p>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Valentine's gift questions answered
            </h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {faqItems.map((item) => (
              <div key={item.question} className="border border-[#e5ddd0] bg-[#F7F3ED] p-8">
                <h3 className="text-lg font-medium text-[#111111]">{item.question}</h3>
                <p className="mt-4 text-sm leading-7 text-[#555]">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── RELATED GUIDES ─── */}
      <section id="related-guides" className="bg-[#F7F3ED] py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#C9A96E]">Related Guides</p>
            <h2 className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
              Explore more LoveVerse gift inspiration
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'Soulmate Gifts', href: '/gifts/soulmate-gifts' },
              { title: 'Proposal Gifts', href: '/gifts/proposal-gifts' },
              { title: 'Wedding Gifts', href: '/gifts/wedding-gifts' },
              { title: 'Romantic Surprise Boxes', href: '/gifts/romantic-surprise-box-ideas' },
            ].map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="group border border-[#e5ddd0] bg-white px-6 py-8 transition hover:border-[#C9A96E]"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C9A96E]">Guide</p>
                <p className="mt-4 text-xl font-medium text-[#111111] group-hover:text-[#C9A96E] transition-colors">{guide.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FINAL CTA ─── */}
      <section className="bg-[#111111] py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-[#C9A96E]/60">Final CTA</p>
          <h2 className="mt-4 text-3xl font-light text-white sm:text-4xl lg:text-5xl">
            Make this Valentine's Day the one they remember
          </h2>
          <p className="mx-auto mt-6 max-w-7xl text-base leading-8 text-white/50">
            Choose a gift that speaks to your story, your love language, and your shared future. Use LoveVerse to turn Valentine's Day into a celebration of connection, attention, and unforgettable moments.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/gifts/luxury-romantic-gifts" className="bg-[#C9A96E] px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#111111] transition hover:bg-[#b8955a]">
              Discover luxury gifts
            </Link>
            <Link href="/gifts/personalized-romantic-gifts" className="border border-white/20 px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition hover:border-white/40 hover:bg-white/5">
              Shop personalized gifts
            </Link>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </main>
  );
}