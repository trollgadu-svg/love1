import type { Metadata } from "next";
import { LuxuryProposalSpeechesPage } from "@/components/proposal-speeches/LuxuryProposalSpeechesPage";
import {
  luxuryProposalSpeeches,
  totalLuxurySpeeches,
} from "@/data/proposal-speeches/luxuryProposalSpeeches";

const SITE_URL = "https://www.myloveverse.com";
const PAGE_URL = `${SITE_URL}/proposal-speeches/luxury-proposal-speeches`;

const faqItems = [
  {
    question: "What makes a luxury proposal speech memorable?",
    answer:
      "A luxury proposal speech is memorable when it focuses on the relationship rather than the expensive setting. The most beautiful words are the ones that connect to specific memories, shared dreams, and genuine emotions. The venue sets the stage, but your words create the moment your partner will never forget.",
  },
  {
    question: "Do expensive proposals require longer speeches?",
    answer:
      "No. The length of your speech should depend on your relationship and your natural speaking style, not the cost of the venue. A short, heartfelt speech at a luxury restaurant can be far more powerful than a long speech that feels rehearsed or disconnected from your true feelings.",
  },
  {
    question: "Can I use a luxury speech in a simple proposal?",
    answer:
      "Absolutely. Luxury speeches are about elegant, refined language, not about expensive settings. You can use a luxury-inspired speech in any setting, from your living room to a beach at sunset. The words are what create the luxury; the setting is just a bonus.",
  },
  {
    question: "How do I personalize a luxury proposal speech?",
    answer:
      "Replace generic references with your specific memories and experiences. Mention the first trip you took together, the restaurant where you celebrated your first anniversary, or the dream destination you both talk about. The more personal your details, the more luxurious your speech will feel.",
  },
  {
    question: "Should I mention the ring?",
    answer:
      "If you are giving a ring, you can mention it briefly, but do not make it the focus of your speech. The ring is a symbol of your commitment, not the source of it. Focus your words on your love, your journey, and your future together.",
  },
  {
    question: "Should I practice before proposing?",
    answer:
      "Yes, practice once or twice out loud to get comfortable with the flow, but do not over-rehearse. Over-rehearsing can make your speech sound robotic and take away the natural emotion. Know your key points, practice the rhythm, but leave room for your heart to speak in the moment.",
  },
  {
    question: "What if I forget my speech during the proposal?",
    answer:
      "If you forget your words, pause, smile, and speak from your heart. Say the first true thing you feel. The most important words are 'Will you marry me?' — everything else is a beautiful bonus. Your partner will not remember if you forgot a line; they will remember how you made them feel.",
  },
  {
    question: "How long should a luxury proposal speech be?",
    answer:
      "Most luxury proposal speeches are 1-3 minutes long. Shorter speeches of 50-100 words work beautifully for intimate moments. Longer speeches of 150-250 words suit planned, elaborate proposals. The key is to speak until your heart is heard, then stop.",
  },
  {
    question: "Can I combine a luxury speech with my own love story?",
    answer:
      "Yes, and we encourage it. The best luxury proposal speeches weave the speaker's personal love story into the elegant language. Share the moment you first met, the challenges you overcame together, and the dreams you share for the future. Your unique story is the most luxurious thing you can offer.",
  },
  {
    question: "What should I avoid in a luxury proposal speech?",
    answer:
      "Avoid talking only about the venue or how much you spent, using overly poetic language that does not sound like you, reading from your phone, and making the speech too long. Focus on your partner, your relationship, and your future together, not the material aspects of the moment.",
  },
  {
    question: "Is it okay to show emotion during a luxury proposal?",
    answer:
      "Absolutely. Showing emotion is what makes a luxury proposal feel genuine. Tears, a shaky voice, or a pause to collect yourself are all signs that the moment truly matters to you. Your partner will remember your sincerity far more than any rehearsed perfection.",
  },
  {
    question: "How do I make my partner feel special during a luxury proposal?",
    answer:
      "Make your partner feel special by focusing entirely on them. Mention specific qualities you love about them, recall private memories, and describe the future you envision together. Look into their eyes, hold their hand, and let them see how much this moment means to you.",
  },
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "75 Luxury Proposal Speeches (2026) | Elegant & Romantic Marriage Proposal Words | LoveVerse",
  description:
    "Discover 75 luxury proposal speeches perfect for elegant dinners, rooftop proposals, yachts, beaches, luxury hotels and dream destinations. Find heartfelt proposal words for unforgettable romantic moments.",
  keywords: [
    "luxury proposal speeches",
    "luxury proposal speech",
    "elegant proposal speech",
    "romantic luxury proposal",
    "proposal speech for luxury dinner",
    "proposal speech for yacht proposal",
    "proposal speech for rooftop proposal",
    "proposal speech for destination proposal",
    "marriage proposal speech",
    "proposal speech examples",
    "luxury engagement proposal",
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
    title: "75 Luxury Proposal Speeches (2026) | Elegant & Romantic Marriage Proposal Words | LoveVerse",
    description:
      "Discover 75 luxury proposal speeches perfect for elegant dinners, rooftop proposals, yachts, beaches, luxury hotels and dream destinations.",
    url: PAGE_URL,
    siteName: "LoveVerse",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/og/luxury-proposal-speeches.jpg`,
        width: 1200,
        height: 630,
        alt: "75 Luxury Proposal Speeches | LoveVerse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "75 Luxury Proposal Speeches (2026) | Elegant & Romantic Marriage Proposal Words | LoveVerse",
    description:
      "Discover 75 luxury proposal speeches perfect for elegant dinners, rooftop proposals, yachts, beaches and dream destinations.",
    images: [`${SITE_URL}/og/luxury-proposal-speeches.jpg`],
  },
  other: {
    "theme-color": "#ec4899",
  },
};

function buildSchema() {
  const articleSchema = {
    "@type": "Article",
    headline: "75 Luxury Proposal Speeches | Elegant & Romantic Marriage Proposal Words",
    description:
      "Discover 75 luxury proposal speeches perfect for elegant dinners, rooftop proposals, yachts, beaches, luxury hotels and dream destinations. Find heartfelt proposal words for unforgettable romantic moments.",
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
    datePublished: "2026-01-30",
    dateModified: "2026-08-02",
    mainEntityOfPage: PAGE_URL,
    wordCount: 4800,
    timeRequired: "PT12M",
    articleSection: "Proposal Speeches",
    inLanguage: "en-US",
    isAccessibleForFree: true,
  };

  const webPageSchema = {
    "@type": "WebPage",
    "@id": PAGE_URL,
    url: PAGE_URL,
    name: "75 Luxury Proposal Speeches (2026) | Elegant & Romantic Marriage Proposal Words | LoveVerse",
    description:
      "Discover 75 luxury proposal speeches perfect for elegant dinners, rooftop proposals, yachts, beaches, luxury hotels and dream destinations.",
    isPartOf: {
      "@type": "WebSite",
      name: "LoveVerse",
      url: SITE_URL,
    },
    about: {
      "@type": "Thing",
      name: "Luxury Proposal Speeches",
    },
    mainEntity: {
      "@type": "Article",
      headline: "75 Luxury Proposal Speeches | Elegant & Romantic Marriage Proposal Words",
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["#page-heading", "#intro-heading", "#faq-heading"],
    },
  };

  const breadcrumbSchema = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Proposal Speeches", item: `${SITE_URL}/proposal-speeches` },
      { "@type": "ListItem", position: 3, name: "Luxury Proposal Speeches", item: PAGE_URL },
    ],
  };

  const itemListSchema = {
    "@type": "ItemList",
    name: "75 Luxury Proposal Speeches",
    numberOfItems: totalLuxurySpeeches,
    itemListElement: luxuryProposalSpeeches.map((speech, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: speech.title,
      url: `${PAGE_URL}#speech-${speech.id}`,
    })),
  };

  const faqSchema = {
    "@type": "FAQPage",
    mainEntity: faqItems.map((faq) => ({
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

export default function Page() {
  const schema = buildSchema();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <LuxuryProposalSpeechesPage />
    </>
  );
}