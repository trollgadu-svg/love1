import type { Metadata } from "next";
import Link from "next/link";

const SITE_URL = "https://www.myloveverse.com";
const PAGE_URL = `${SITE_URL}/proposal-speeches`;

const collections = [
  {
    href: "/proposal-speeches/romantic-proposal-speeches",
    title: "Romantic Proposal Speeches",
    description: "Timeless, elegant words for candlelit dinners and unforgettable romantic moments.",
    count: "75 speeches",
    bestFor: "Dinner proposals, classic romance, dreamy moments",
  },
  {
    href: "/proposal-speeches/emotional-proposal-speeches",
    title: "Emotional Proposal Speeches",
    description: "Heartfelt, deeply personal words that come straight from the soul.",
    count: "75 speeches",
    bestFor: "Intimate moments, heartfelt declarations, milestone proposals",
  },
  {
    href: "/proposal-speeches/sweet-proposal-speeches",
    title: "Sweet Proposal Speeches",
    description: "Cute, charming and adorable words that make your partner smile before saying yes.",
    count: "75 speeches",
    bestFor: "Casual settings, cozy moments, playful couples",
  },
  {
    href: "/proposal-speeches/luxury-proposal-speeches",
    title: "Luxury Proposal Speeches",
    description: "Elegant, sophisticated words for yachts, rooftops and five-star destinations.",
    count: "75 speeches",
    bestFor: "Fine dining, rooftop views, destination proposals",
  },
  {
    href: "/proposal-speeches/short-proposal-speeches",
    title: "Short Proposal Speeches",
    description: "Simple, memorable words that are easy to remember and perfect for every couple.",
    count: "100 speeches",
    bestFor: "Public proposals, intimate moments, nervous proposers",
  },
  {
    href: "/proposal-speeches/funny-proposal-speeches",
    title: "Funny Proposal Speeches",
    description: "Lighthearted, humorous words that blend laughter with genuine romance.",
    count: "75 speeches",
    bestFor: "Playful couples, casual settings, memorable moments",
  },
  {
    href: "/proposal-speeches/proposal-speech-for-girlfriend",
    title: "Proposal Speech For Girlfriend",
    description: "Warm, romantic and heartfelt words to ask the woman you love to be yours forever.",
    count: "75 speeches",
    bestFor: "Men proposing to their girlfriends",
  },
  {
    href: "/proposal-speeches/proposal-speech-for-boyfriend",
    title: "Proposal Speech For Boyfriend",
    description: "Empowering, loving words for women who want to ask the man they love to marry them.",
    count: "75 speeches",
    bestFor: "Women proposing to their boyfriends",
  },
];

const comparisonTable = [
  {
    situation: "Dinner date or romantic evening",
    collection: "Romantic Proposal Speeches",
    length: "1-2 minutes",
    emotion: "High romance",
  },
  {
    situation: "Intimate, heartfelt moment",
    collection: "Emotional Proposal Speeches",
    length: "2 minutes",
    emotion: "Deep emotion",
  },
  {
    situation: "Cozy or casual setting",
    collection: "Sweet Proposal Speeches",
    length: "1 minute",
    emotion: "Warm and gentle",
  },
  {
    situation: "Fine dining or destination",
    collection: "Luxury Proposal Speeches",
    length: "2 minutes",
    emotion: "Elegant romance",
  },
  {
    situation: "Public proposal or nervous proposer",
    collection: "Short Proposal Speeches",
    length: "30-60 seconds",
    emotion: "Simple and sincere",
  },
  {
    situation: "Playful, lighthearted couple",
    collection: "Funny Proposal Speeches",
    length: "1-2 minutes",
    emotion: "Joyful romance",
  },
  {
    situation: "Proposing to your girlfriend",
    collection: "Proposal Speech For Girlfriend",
    length: "1-2 minutes",
    emotion: "Warm and romantic",
  },
  {
    situation: "Proposing to your boyfriend",
    collection: "Proposal Speech For Boyfriend",
    length: "1-2 minutes",
    emotion: "Loving and empowering",
  },
];

const faqs = [
  {
    question: "What is a proposal speech?",
    answer:
      "A proposal speech is a heartfelt, personal message you deliver to your partner before asking them to marry you. It is your chance to share your love, your memories, and your reasons for wanting to spend your life together. A good proposal speech ends with the most important question: 'Will you marry me?'",
  },
  {
    question: "How long should a proposal speech be?",
    answer:
      "Most proposal speeches are 30 seconds to 3 minutes long. Short speeches of 40-100 words work beautifully for intimate moments. Longer speeches of 150-250 words suit planned, elaborate proposals. The key is to speak until your heart is heard, then stop. Do not stretch it to fill time.",
  },
  {
    question: "Should I memorize my proposal speech?",
    answer:
      "Do not memorize word for word. Memorize the key moments you want to share, the story, the feeling, the promise. Speak from the heart and let the words flow naturally. Couples consistently say the most memorable proposals are the ones that felt authentic, not rehearsed.",
  },
  {
    question: "Can I propose without a ring?",
    answer:
      "Yes, you can absolutely propose without a ring. Many couples choose to propose with a placeholder ring, a family heirloom, or no ring at all. The proposal is about your commitment, not the jewelry. You can always choose a ring together later.",
  },
  {
    question: "Should I propose in public or private?",
    answer:
      "The choice between a public or private proposal depends on your partner's personality. Some people dream of a public proposal surrounded by family and friends. Others prefer an intimate, private moment. Choose the setting where your partner will feel most comfortable and loved.",
  },
  {
    question: "What if I get nervous during my proposal?",
    answer:
      "Nervousness is completely normal and even endearing. If you get nervous, take a deep breath, smile, and look at your partner. Remember that they love you, and they are not judging your speech. The most important words are 'Will you marry me?' Everything else is a beautiful bonus.",
  },
  {
    question: "How do I write my own proposal speech?",
    answer:
      "Start with an opening that feels natural to you. Share a specific memory or moment that defined your relationship. Express the promises you want to make. Then, look into your partner's eyes and ask the question clearly. Personalize every word so it sounds like you.",
  },
  {
    question: "What should I avoid in a proposal speech?",
    answer:
      "Avoid talking too much, reading from your phone, copying speeches word for word, trying to sound overly poetic, and making promises you cannot keep. Focus on your partner, your relationship, and your future together. Authenticity always wins.",
  },
  {
    question: "Can I use a proposal speech from the internet?",
    answer:
      "You can use proposal speech examples as inspiration, but never copy them word for word. Your partner wants to hear your voice, your story, and your words. Use the examples to understand the structure, then personalize every part with your own memories and promises.",
  },
  {
    question: "What is the best way to end a proposal speech?",
    answer:
      "End your proposal speech by looking into your partner's eyes, taking a deep breath, and asking the most important question. Keep your ending simple and sincere. Say something like, 'I want to spend the rest of my life with you. Will you marry me?'",
  },
  {
    question: "Should I include humor in my proposal speech?",
    answer:
      "Yes, if humor is natural to your relationship. A lighthearted line or two can ease nerves and make the moment feel more like you. Just make sure to balance the humor with sincere, heartfelt words. End with genuine emotion before asking the question.",
  },
  {
    question: "How do I calm my proposal anxiety?",
    answer:
      "Practice your speech once or twice out loud until the words feel natural. Take deep breaths before you begin. Remember that your partner loves you and is not judging your performance. Focus on the meaning of the moment, not the perfection of the delivery.",
  },
  {
    question: "When is the best time to propose?",
    answer:
      "The best time to propose is when your relationship feels ready and the moment feels right. Consider meaningful dates like anniversaries, birthdays, or holidays. Also consider your partner's personality and the type of setting they would love most.",
  },
  {
    question: "What are common proposal mistakes?",
    answer:
      "Common mistakes include talking too much, copying speeches word for word, trying to sound poetic instead of natural, reading from your phone, forgetting personal memories, and not asking the proposal question clearly. Focus on sincerity and connection.",
  },
  {
    question: "How do I make my proposal speech memorable?",
    answer:
      "Specific details make a speech memorable. Mention the place you first met, the song that was playing, the way they supported you through a hard time, or the small daily rituals you love. Specific memories prove your love is real and personal.",
  },
];

const checklist = [
  "Keep it personal — mention your specific memories and shared moments.",
  "Stay relaxed — take a deep breath before you begin speaking.",
  "Practice once — get comfortable with the flow without over-rehearsing.",
  "Maintain eye contact — it shows confidence and sincerity.",
  "Pause naturally — give the moment room to breathe.",
  "Ask clearly — end with a confident 'Will you marry me?'",
];

const commonMistakes = [
  "Talking too much — keep it heartfelt and concise.",
  "Copying speeches word for word instead of personalizing them.",
  "Trying to sound poetic instead of speaking from your heart.",
  "Reading from your phone instead of looking at your partner.",
  "Forgetting personal memories that make your speech unique.",
  "Not asking 'Will you marry me?' clearly and confidently.",
];

const relatedPages = [
  { href: "/proposal-ideas", label: "Proposal Ideas" },
  { href: "/proposal-ideas/marriage-proposal-ideas-at-home", label: "Marriage Proposal Ideas" },
  { href: "/proposal-ideas/proposal-ideas-for-girlfriend", label: "Proposal Ideas For Girlfriend" },
  { href: "/proposal-ideas/birthday-proposal-ideas", label: "Birthday Proposal Ideas" },
  { href: "/proposal-ideas/simple-proposal-ideas", label: "Simple Proposal Ideas" },
  { href: "/proposal-ideas/low-budget-proposal-ideas", label: "Low Budget Proposal Ideas" },
  { href: "/date-ideas", label: "Date Ideas" },
  { href: "/date-ideas/india", label: "Date Ideas India" },
  { href: "/date-ideas/world", label: "Date Ideas Around The World" },
  { href: "/love-letters", label: "Love Letters" },
  { href: "/love-letters/proposal-love-letters", label: "Proposal Love Letters" },
  { href: "/quotes", label: "Romantic Quotes" },
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "150+ Proposal Speeches to Make Them Say Yes (2026) | LoveVerse",
  description:
    "Looking for the perfect proposal speech? Explore 150+ romantic, emotional, funny, luxury and heartfelt proposal speeches for girlfriends and boyfriends, plus expert proposal tips.",
  keywords: [
    "proposal speeches",
    "proposal speech",
    "marriage proposal speech",
    "proposal speech examples",
    "proposal speech ideas",
    "proposal speech for girlfriend",
    "proposal speech for boyfriend",
    "romantic proposal speech",
    "emotional proposal speech",
    "sweet proposal speech",
    "luxury proposal speech",
    "funny proposal speech",
    "short proposal speech",
  ],
  authors: [{ name: "LoveVerse Editorial Team" }],
  creator: "LoveVerse",
  publisher: "LoveVerse",
  applicationName: "LoveVerse",
  category: "Relationship Advice",
  alternates: { canonical: PAGE_URL },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "150+ Proposal Speeches (2026) | Romantic, Emotional, Funny & More | LoveVerse",
    description:
      "Discover 150+ proposal speeches for every relationship and proposal style. Explore romantic, emotional, sweet, luxury, funny and short proposal speeches.",
    url: PAGE_URL,
    siteName: "LoveVerse",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/og/proposal-speeches.jpg`,
        width: 1200,
        height: 630,
        alt: "150+ Proposal Speeches | LoveVerse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "150+ Proposal Speeches (2026) | Romantic, Emotional, Funny & More | LoveVerse",
    description:
      "Discover 150+ proposal speeches for every relationship and proposal style.",
    images: [`${SITE_URL}/og/proposal-speeches.jpg`],
  },
  other: {
    "theme-color": "#ec4899",
  },
};

function buildSchema() {
  const articleSchema = {
    "@type": "Article",
    headline: "150+ Proposal Speeches | Find the Perfect Words for the Most Important Question of Your Life",
    description:
      "Discover 150+ proposal speeches for every relationship and proposal style. Explore romantic, emotional, sweet, luxury, funny and short proposal speeches, plus speeches for girlfriends and boyfriends.",
    author: {
      "@type": "Organization",
      name: "LoveVerse Editorial Team",
      url: `${SITE_URL}/authors/loveverse-editorial-team`,
    },
    publisher: {
      "@type": "Organization",
      name: "LoveVerse",
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
    },
    datePublished: "2026-01-10",
    dateModified: "2026-08-02",
    mainEntityOfPage: PAGE_URL,
    wordCount: 4500,
    timeRequired: "PT12M",
    articleSection: "Proposal Speeches",
    inLanguage: "en-US",
    isAccessibleForFree: true,
  };

  const webPageSchema = {
    "@type": "WebPage",
    "@id": PAGE_URL,
    url: PAGE_URL,
    name: "150+ Proposal Speeches (2026) | Romantic, Emotional, Funny & More | LoveVerse",
    description:
      "Discover 150+ proposal speeches for every relationship and proposal style.",
    isPartOf: {
      "@type": "WebSite",
      name: "LoveVerse",
      url: SITE_URL,
    },
    about: {
      "@type": "Thing",
      name: "Proposal Speeches",
    },
    mainEntity: {
      "@type": "Article",
      headline: "150+ Proposal Speeches | Find the Perfect Words for the Most Important Question of Your Life",
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["#page-heading", "#intro-heading", "#faq-heading"],
    },
  };

  const collectionPageSchema = {
    "@type": "CollectionPage",
    "@id": `${PAGE_URL}#collection`,
    name: "150+ Proposal Speeches",
    url: PAGE_URL,
    about: {
      "@type": "Thing",
      name: "Proposal Speeches",
    },
    hasPart: collections.map((c) => ({
      "@type": "WebPage",
      name: c.title,
      url: `${SITE_URL}${c.href}`,
    })),
  };

  const breadcrumbSchema = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Proposal Speeches", item: PAGE_URL },
    ],
  };

  const itemListSchema = {
    "@type": "ItemList",
    name: "Proposal Speech Collections",
    numberOfItems: collections.length,
    itemListElement: collections.map((c, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: c.title,
      url: `${SITE_URL}${c.href}`,
    })),
  };

  const faqSchema = {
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
    "@type": "Organization",
    name: "LoveVerse",
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    sameAs: [
      "https://instagram.com/myloveverseofficial",
      "https://pinterest.com/myloveverseofficial",
      "https://facebook.com/myloveverse",
    ],
  };

  const websiteSchema = {
    "@type": "WebSite",
    name: "LoveVerse",
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  const speakableSchema = {
    "@type": "SpeakableSpecification",
    cssSelector: ["#page-heading", "#intro-heading", "#faq-heading"],
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      collectionPageSchema,
      articleSchema,
      webPageSchema,
      breadcrumbSchema,
      itemListSchema,
      faqSchema,
      organizationSchema,
      websiteSchema,
      speakableSchema,
    ],
  };
}

export default function ProposalSpeechesHubPage() {
  const schema = buildSchema();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <section className="bg-[#FFFDF9] pb-24" aria-labelledby="page-heading">
        {/* BREADCRUMB */}
        <nav aria-label="Breadcrumb" className="border-b border-[#171717]/10 bg-white">
          <div className="mx-auto max-w-[820px] px-4 py-3 sm:px-6">
            <ol className="flex flex-wrap items-center gap-2 text-[12px] text-[#4a4a4a]/50">
              <li>
                <Link href="/" className="transition-colors duration-200 hover:text-[#B76E79]">Home</Link>
              </li>
              <li aria-hidden="true" className="text-[#4a4a4a]/30">/</li>
              <li className="font-medium text-[#B76E79]" aria-current="page">
                Proposal Speeches
              </li>
            </ol>
          </div>
        </nav>

        {/* HERO */}
        <div className="border-b border-[#171717]/10 bg-white">
          <div className="mx-auto max-w-[1100px] px-4 py-16 sm:px-6 sm:py-20 text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/70">
              The Complete Collection
            </p>
            <h1 id="page-heading" className="font-['Playfair_Display'] mt-4 text-[36px] sm:text-[48px] lg:text-[56px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
              150+ Proposal Speeches
            </h1>
            <p className="font-['Playfair_Display'] mt-3 text-[18px] sm:text-[22px] text-[#B76E79] italic">
              Find the Perfect Words for the Most Important Question of Your Life
            </p>
            <p className="mt-4 text-[14px] leading-[1.7] text-[#4a4a4a]/70">
              Romantic &bull; Emotional &bull; Sweet &bull; Luxury &bull; Funny &bull; Short &bull; Girlfriend &bull; Boyfriend
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-[11px] text-[#4a4a4a]/60">
              <span className="inline-flex items-center gap-1 text-amber-500" aria-label="Rated 5 out of 5">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                <span className="ml-1 text-[#4a4a4a]/70">Trusted by Couples</span>
              </span>
              <span className="text-[#4a4a4a]/30" aria-hidden="true">|</span>
              <span>Updated 2026</span>
              <span className="text-[#4a4a4a]/30" aria-hidden="true">|</span>
              <span>12 Minutes Read</span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <span className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B76E79]/20 bg-[#B76E79]/5 px-4 py-2 text-[12px] font-medium text-[#4a4a4a]">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-[#B76E79]" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
                8 Speech Collections
              </span>
              <span className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B76E79]/20 bg-[#B76E79]/5 px-4 py-2 text-[12px] font-medium text-[#4a4a4a]">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-[#B76E79]" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
                150+ Original Speeches
              </span>
              <span className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B76E79]/20 bg-[#B76E79]/5 px-4 py-2 text-[12px] font-medium text-[#4a4a4a]">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-[#B76E79]" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
                Written From The Heart
              </span>
              <span className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B76E79]/20 bg-[#B76E79]/5 px-4 py-2 text-[12px] font-medium text-[#4a4a4a]">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-[#B76E79]" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
                Free to Browse & Personalize
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#collections"
                className="inline-flex items-center gap-2 rounded-full bg-[#B76E79] px-6 py-3 text-[13px] font-semibold text-white transition-all hover:bg-[#A05A65]"
              >
                Browse Speeches
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <polyline points="19 12 12 19 5 12" />
                </svg>
              </a>
              <Link
                href="/proposal-ideas"
                className="inline-flex items-center gap-2 rounded-full border border-[#B76E79]/30 px-6 py-3 text-[13px] font-semibold text-[#B76E79] transition-all hover:border-[#B76E79]/60 hover:bg-[#B76E79]/5"
              >
                Proposal Ideas
              </Link>
            </div>

            <p className="mt-6 text-[11px] text-[#4a4a4a]/50">
              Used by couples worldwide &bull; Updated regularly &bull; Written by LoveVerse Editorial Team
            </p>
          </div>
        </div>

        {/* QUICK STATS */}
        <div className="border-b border-[#171717]/10 bg-white">
          <div className="mx-auto max-w-[1100px] px-4 py-6 sm:px-6">
            <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="text-center">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4a4a4a]/50">Collections</dt>
                <dd className="font-['Playfair_Display'] mt-1 text-[28px] font-bold text-[#B76E79]">8</dd>
              </div>
              <div className="text-center">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4a4a4a]/50">Speeches</dt>
                <dd className="font-['Playfair_Display'] mt-1 text-[28px] font-bold text-[#B76E79]">150+</dd>
              </div>
              <div className="text-center">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4a4a4a]/50">Read Time</dt>
                <dd className="font-['Playfair_Display'] mt-1 text-[28px] font-bold text-[#B76E79]">12 min</dd>
              </div>
              <div className="text-center">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4a4a4a]/50">Updated</dt>
                <dd className="font-['Playfair_Display'] mt-1 text-[28px] font-bold text-[#B76E79]">2026</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* TOC */}
        <nav className="sticky top-0 z-10 border-b border-[#171717]/10 bg-white/95 backdrop-blur" aria-label="Quick navigation">
          <div className="mx-auto max-w-[1100px] overflow-x-auto px-4 py-3 sm:px-6">
            <ul className="flex items-center gap-1 whitespace-nowrap text-[11px] font-medium text-[#4a4a4a]/60">
              <li>
                <a href="#collections" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Romantic</a>
              </li>
              <li>
                <a href="#collections" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Emotional</a>
              </li>
              <li>
                <a href="#collections" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Sweet</a>
              </li>
              <li>
                <a href="#collections" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Luxury</a>
              </li>
              <li>
                <a href="#collections" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Short</a>
              </li>
              <li>
                <a href="#collections" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Funny</a>
              </li>
              <li>
                <a href="#collections" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Girlfriend</a>
              </li>
              <li>
                <a href="#collections" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Boyfriend</a>
              </li>
              <li>
                <a href="#proposal-tips" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Tips</a>
              </li>
              <li>
                <a href="#faq" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">FAQ</a>
              </li>
            </ul>
          </div>
        </nav>

        {/* MAIN CONTENT */}
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6">
          {/* FEATURED SNIPPET */}
          <section className="pt-14" aria-labelledby="what-is-heading">
            <div className="rounded-2xl border border-[#B76E79]/20 bg-[#B76E79]/5 p-6">
              <h2 id="what-is-heading" className="font-['Playfair_Display'] text-[24px] sm:text-[28px] font-bold leading-tight text-[#171717]">
                What is a Proposal Speech?
              </h2>
              <p className="mt-3 text-[15px] leading-[1.9] text-[#4a4a4a]">
                A proposal speech is a heartfelt message spoken before asking someone to marry you. It usually includes memories, gratitude, future promises, and ends with "Will you marry me?" The best proposal speeches are personal, sincere, and spoken from the heart.
              </p>
            </div>
          </section>

          {/* SEARCH INTENT BLOCKS */}
          <section className="pt-10" aria-labelledby="looking-for-heading">
            <h2 id="looking-for-heading" className="font-['Playfair_Display'] text-[24px] sm:text-[28px] font-bold leading-tight text-[#171717]">
              Looking For...
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <Link href="/proposal-speeches/proposal-speech-for-girlfriend" className="flex items-center justify-between rounded-xl border border-[#171717]/10 bg-white px-4 py-3 text-[13px] font-medium text-[#171717] transition-all hover:border-[#B76E79]/40 hover:bg-[#B76E79]/5">
                Proposal speech for girlfriend
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#B76E79]" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
              </Link>
              <Link href="/proposal-speeches/proposal-speech-for-boyfriend" className="flex items-center justify-between rounded-xl border border-[#171717]/10 bg-white px-4 py-3 text-[13px] font-medium text-[#171717] transition-all hover:border-[#B76E79]/40 hover:bg-[#B76E79]/5">
                Proposal speech for boyfriend
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#B76E79]" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
              </Link>
              <Link href="/proposal-speeches/funny-proposal-speeches" className="flex items-center justify-between rounded-xl border border-[#171717]/10 bg-white px-4 py-3 text-[13px] font-medium text-[#171717] transition-all hover:border-[#B76E79]/40 hover:bg-[#B76E79]/5">
                Funny proposal speech
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#B76E79]" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
              </Link>
              <Link href="/proposal-speeches/luxury-proposal-speeches" className="flex items-center justify-between rounded-xl border border-[#171717]/10 bg-white px-4 py-3 text-[13px] font-medium text-[#171717] transition-all hover:border-[#B76E79]/40 hover:bg-[#B76E79]/5">
                Luxury proposal speech
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#B76E79]" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
              </Link>
              <Link href="/proposal-speeches/short-proposal-speeches" className="flex items-center justify-between rounded-xl border border-[#171717]/10 bg-white px-4 py-3 text-[13px] font-medium text-[#171717] transition-all hover:border-[#B76E79]/40 hover:bg-[#B76E79]/5">
                Short proposal speech
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#B76E79]" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
              </Link>
              <Link href="/proposal-speeches/romantic-proposal-speeches" className="flex items-center justify-between rounded-xl border border-[#171717]/10 bg-white px-4 py-3 text-[13px] font-medium text-[#171717] transition-all hover:border-[#B76E79]/40 hover:bg-[#B76E79]/5">
                Romantic proposal speech
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#B76E79]" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
              </Link>
            </div>
          </section>

          {/* INTRODUCTION */}
          <section className="pt-14" aria-labelledby="intro-heading">
            <h2 id="intro-heading" className="font-['Playfair_Display'] text-[28px] sm:text-[34px] font-bold leading-tight text-[#171717]">
              The Ultimate Guide to Proposal Speeches
            </h2>
            <div className="mt-5 space-y-5 text-[16px] leading-[1.95] text-[#4a4a4a]">
              <p>
                A proposal speech is more than just words. It is the moment you look into the eyes of the person you love and tell them, with your whole heart, why you want to spend your life with them. The right proposal words can transform an already magical moment into something they will carry with them forever.
              </p>
              <p>
                Finding the perfect proposal speech is not about being a poet or a speechwriter. It is about being yourself. Your partner has heard your voice a thousand times in a thousand different ways. When you speak from your heart, they will feel the difference. They do not need a perfect script; they need your truth.
              </p>
              <p>
                That is why we created this comprehensive collection of 150+ proposal speeches across 8 beautiful collections. Whether you are looking for a romantic proposal speech for a candlelit dinner, an emotional proposal speech for an intimate moment, a funny proposal speech to make them laugh, or a short proposal speech for a public setting, you will find the perfect words here.
              </p>
              <p>
                We also have dedicated collections for proposal speeches for girlfriends and proposal speeches for boyfriends, because every relationship deserves words that fit perfectly. And if you are planning a luxury proposal at a fine dining restaurant or a dream destination, our luxury proposal speeches will help you elevate the moment.
              </p>
              <p>
                These proposal speech examples were crafted by the LoveVerse editorial team to inspire couples around the world — in India, the USA, the UK, Canada, and Australia. Use them as inspiration, personalize them with your own memories, and make them yours.
              </p>
            </div>
          </section>

          {/* EEAT EDITORIAL NOTE */}
          <div className="mt-8 rounded-xl border border-[#B76E79]/20 bg-[#B76E79]/5 p-5">
            <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
              <span className="font-semibold text-[#B76E79]">Editorial Note:</span> Every proposal speech in this collection was written by the LoveVerse editorial team as original inspiration. Personalize the speeches with your own memories, milestones, and promises before proposing.
            </p>
          </div>

          {/* FEATURED COLLECTIONS */}
          <section id="collections" className="pt-16" aria-labelledby="collections-heading">
            <h2 id="collections-heading" className="font-['Playfair_Display'] text-[28px] sm:text-[32px] font-bold leading-tight text-[#171717]">
              Speech Collections
            </h2>
            <p className="mt-3 text-[14px] leading-[1.7] text-[#4a4a4a]/70">
              Choose the perfect collection for your proposal style and relationship.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {collections.map((collection) => (
                <Link
                  key={collection.href}
                  href={collection.href}
                  className="group flex flex-col rounded-2xl border border-[#171717]/10 bg-white p-6 transition-all hover:border-[#B76E79]/40 hover:bg-[#B76E79]/5"
                >
                  <h3 className="font-['Playfair_Display'] text-[20px] font-bold leading-snug text-[#171717]">
                    {collection.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                    {collection.description}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="inline-flex items-center rounded-full border border-[#B76E79]/20 bg-[#B76E79]/5 px-2.5 py-0.5 font-semibold text-[#B76E79]">
                      {collection.count}
                    </span>
                    <span className="text-[#4a4a4a]/60">
                      Best for: {collection.bestFor}
                    </span>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-[12px] font-semibold text-[#B76E79]">
                    Explore Collection
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* CHOOSE YOUR SPEECH */}
          <section className="pt-16" aria-labelledby="choose-heading">
            <h2 id="choose-heading" className="font-['Playfair_Display'] text-[28px] sm:text-[32px] font-bold leading-tight text-[#171717]">
              Choose Your Speech
            </h2>
            <p className="mt-3 text-[14px] leading-[1.7] text-[#4a4a4a]/70">
              Not sure which collection fits your situation? Use this guide.
            </p>
            <div className="mt-6 overflow-x-auto rounded-xl border border-[#171717]/10 bg-white">
              <table className="w-full min-w-[600px] text-left text-[13px]">
                <thead>
                  <tr className="border-b border-[#171717]/10 bg-[#B76E79]/5">
                    <th className="px-4 py-3 font-semibold text-[#171717]">Situation</th>
                    <th className="px-4 py-3 font-semibold text-[#171717]">Recommended Collection</th>
                    <th className="px-4 py-3 font-semibold text-[#171717]">Average Length</th>
                    <th className="px-4 py-3 font-semibold text-[#171717]">Emotion Level</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonTable.map((row) => (
                    <tr key={row.situation} className="border-b border-[#171717]/5">
                      <td className="px-4 py-3 text-[#4a4a4a]">{row.situation}</td>
                      <td className="px-4 py-3 font-medium text-[#B76E79]">{row.collection}</td>
                      <td className="px-4 py-3 text-[#4a4a4a]">{row.length}</td>
                      <td className="px-4 py-3 text-[#4a4a4a]">{row.emotion}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* HOW TO WRITE A PROPOSAL SPEECH */}
          <section className="pt-16" aria-labelledby="write-heading">
            <h2 id="write-heading" className="font-['Playfair_Display'] text-[28px] sm:text-[32px] font-bold leading-tight text-[#171717]">
              How To Write A Proposal Speech
          </h2>
            <div className="mt-6 space-y-3">
              <div className="rounded-xl border border-[#171717]/10 bg-white p-5">
                <h3 className="text-[15px] font-semibold text-[#171717]">1. Start With a Natural Opening</h3>
                <p className="mt-2 text-[14px] leading-[1.8] text-[#4a4a4a]">
                  Begin your proposal speech the way you would begin a conversation with your partner. You can reference the moment, mention how long you have been waiting for this moment, or start with a simple, honest statement about how you feel. The opening should feel like you, not like a script.
                </p>
              </div>
              <div className="rounded-xl border border-[#171717]/10 bg-white p-5">
                <h3 className="text-[15px] font-semibold text-[#171717]">2. Share Your Memories</h3>
                <p className="mt-2 text-[14px] leading-[1.8] text-[#4a4a4a]">
                  Remember the moments that defined your relationship. The day you met, your first date, the first time you said I love you, the challenges you overcame together. Specific memories prove your love is real and unique. They make your speech impossible to forget.
                </p>
              </div>
              <div className="rounded-xl border border-[#171717]/10 bg-white p-5">
                <h3 className="text-[15px] font-semibold text-[#171717]">3. Make Your Promises</h3>
                <p className="mt-2 text-[14px] leading-[1.8] text-[#4a4a4a]">
                  Share the promises you want to make for your future together. These can be simple and sincere: to always listen, to always try, to always choose each other. Real promises carry more weight than grand declarations. Keep them honest and achievable.
                </p>
              </div>
              <div className="rounded-xl border border-[#171717]/10 bg-white p-5">
                <h3 className="text-[15px] font-semibold text-[#171717]">4. Ask the Proposal Question</h3>
                <p className="mt-2 text-[14px] leading-[1.8] text-[#4a4a4a]">
                  Transition naturally into the question you have been waiting to ask. Look into your partner's eyes, take a breath, and say the words. 'Will you marry me?' is simple, clear, and perfect. Everything you have said before this builds to this moment.
                </p>
              </div>
              <div className="rounded-xl border border-[#171717]/10 bg-white p-5">
                <h3 className="text-[15px] font-semibold text-[#171717]">5. End With Your Heart</h3>
                <p className="mt-2 text-[14px] leading-[1.8] text-[#4a4a4a]">
                  After you ask the question, let the moment speak for itself. You do not need to fill the silence with more words. Let your partner react, let the moment breathe, and let your love do the talking.
                </p>
              </div>
            </div>
          </section>

          {/* PROPOSAL SPEECH CHECKLIST */}
          <section id="proposal-tips" className="pt-16" aria-labelledby="checklist-heading">
            <h2 id="checklist-heading" className="font-['Playfair_Display'] text-[28px] sm:text-[32px] font-bold leading-tight text-[#171717]">
              Proposal Speech Checklist
            </h2>
            <ul className="mt-6 space-y-3">
              {checklist.map((item, i) => (
                <li key={i} className="flex items-start gap-3 rounded-xl border border-[#171717]/10 bg-white p-4 text-[14px] leading-[1.7] text-[#4a4a4a]">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#B76E79]/10 text-[11px] font-bold text-[#B76E79]">{i + 1}</span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {/* COMMON MISTAKES */}
          <section className="pt-16" aria-labelledby="mistakes-heading">
            <h2 id="mistakes-heading" className="font-['Playfair_Display'] text-[28px] sm:text-[32px] font-bold leading-tight text-[#171717]">
              Common Mistakes to Avoid
            </h2>
            <ul className="mt-6 space-y-3">
              {commonMistakes.map((mistake, i) => (
                <li key={i} className="flex items-start gap-3 rounded-xl border border-red-100 bg-white p-4 text-[14px] leading-[1.7] text-[#4a4a4a]">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-1 shrink-0 text-red-400" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="15" y1="9" x2="9" y2="15" />
                    <line x1="9" y1="9" x2="15" y2="15" />
                  </svg>
                  {mistake}
                </li>
              ))}
            </ul>
          </section>

          {/* FAQ */}
          <section id="faq" className="pt-16" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="font-['Playfair_Display'] text-[28px] sm:text-[32px] font-bold leading-tight text-[#171717]">
              Proposal Speech FAQ
            </h2>
            <div className="mt-6 space-y-3">
              {faqs.map((faq) => (
                <details key={faq.question} className="group rounded-xl border border-[#171717]/10 bg-white p-5">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 text-[15px] font-semibold text-[#171717]">
                    {faq.question}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-[#B76E79] transition-transform group-open:rotate-180" aria-hidden="true">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </summary>
                  <p className="mt-3 text-[14px] leading-[1.8] text-[#4a4a4a]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          {/* RELATED PAGES */}
          <section className="pt-16" aria-labelledby="related-heading">
            <h2 id="related-heading" className="font-['Playfair_Display'] text-[24px] sm:text-[28px] font-bold leading-tight text-[#171717]">
              Related Pages
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {relatedPages.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className="flex items-center justify-between rounded-xl border border-[#171717]/10 bg-white px-4 py-3 text-[13px] font-medium text-[#171717] transition-all hover:border-[#B76E79]/40 hover:bg-[#B76E79]/5">
                    {page.label}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#B76E79]" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* CTA */}
          <section className="pt-16 pb-8" aria-labelledby="cta-heading">
            <div className="rounded-2xl border border-[#B76E79]/20 bg-[#B76E79]/5 p-8 text-center">
              <h2 id="cta-heading" className="font-['Playfair_Display'] text-[24px] sm:text-[28px] font-bold leading-tight text-[#171717]">
                Ready to Find the Perfect Words?
              </h2>
              <p className="mx-auto mt-3 max-w-[1100px] text-[14px] leading-[1.7] text-[#4a4a4a]">
                Explore our collections today and discover the proposal speech that perfectly matches your love story.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <a
                  href="#collections"
                  className="inline-flex items-center gap-2 rounded-full bg-[#B76E79] px-6 py-3 text-[13px] font-semibold text-white transition-all hover:bg-[#A05A65]"
                >
                  Browse Speech Collections
                </a>
                <Link
                  href="/proposal-ideas"
                  className="inline-flex items-center gap-2 rounded-full border border-[#B76E79]/30 px-6 py-3 text-[13px] font-semibold text-[#B76E79] transition-all hover:border-[#B76E79]/60 hover:bg-[#B76E79]/5"
                >
                  Proposal Ideas
                </Link>
              </div>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}