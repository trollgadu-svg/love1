import type { Metadata } from "next";
import { SweetProposalSpeechesPage } from "@/components/proposal-speeches/SweetProposalSpeechesPage";
import {
  sweetProposalSpeeches,
  totalSweetSpeeches,
} from "@/data/proposal-speeches/sweetProposalSpeeches";

const SITE_URL = "https://www.myloveverse.com";
const PAGE_URL = `${SITE_URL}/proposal-speeches/sweet-proposal-speeches`;

const faqItems = [
  {
    question: "What makes a proposal speech sweet?",
    answer:
      "A sweet proposal speech is warm, genuine, and personal. It focuses on the small, tender moments that make your relationship special rather than grand dramatic declarations. Sweet speeches often include gentle humor, specific memories, and sincere promises. The key is to sound like you, not like a movie script.",
  },
  {
    question: "Should my proposal speech be short?",
    answer:
      "Short proposal speeches can be incredibly powerful. A sweet, concise speech of 50-100 words often feels more genuine than a long, elaborate one. The most important thing is that your words come from the heart. If you can say what you need to say in 30 seconds, that is perfectly fine.",
  },
  {
    question: "Can I make my partner laugh during my proposal?",
    answer:
      "Absolutely. Laughter is a beautiful part of a healthy relationship, and including a lighthearted moment in your proposal can make it even more memorable. A sweet, funny line can help calm your nerves and make the moment feel more natural. Just make sure to balance the humor with genuine, heartfelt words.",
  },
  {
    question: "Can I propose without a ring?",
    answer:
      "Yes, you can absolutely propose without a ring. Many couples choose to propose with a placeholder ring, a family heirloom, or no ring at all. The proposal is about your commitment, not the jewelry. You can always choose a ring together later, which can be a beautiful experience in itself.",
  },
  {
    question: "How personal should a proposal speech be?",
    answer:
      "Your proposal speech should be deeply personal. Mention specific memories, inside jokes, and the small details that make your relationship unique. The more personal your speech, the more your partner will feel seen and loved. Generic words can be beautiful, but specific words are unforgettable.",
  },
  {
    question: "Should I memorize my proposal speech?",
    answer:
      "Do not memorize word for word. Memorize the key moments you want to share, the story, the feeling, the promise. Speak from the heart and let the words flow naturally. Couples consistently say the most memorable proposals are the ones that felt authentic, not rehearsed.",
  },
  {
    question: "What if I get nervous during my proposal?",
    answer:
      "Nervousness is completely normal and even endearing. If you get nervous, take a deep breath, smile, and look at your partner. Remember that they love you, and they are not judging your speech. The most important words are 'Will you marry me?' Everything else is a beautiful bonus.",
  },
  {
    question: "Can I use a proposal speech example and personalize it?",
    answer:
      "Yes, using a proposal speech example as a starting point is a great idea. Choose one that resonates with you, then replace the generic parts with your own memories, details, and promises. The examples on this page are designed to inspire you, not to be copied word for word.",
  },
  {
    question: "What should I avoid in a sweet proposal speech?",
    answer:
      "Avoid making the speech too long, reading from your phone, using clichés that do not feel like you, and talking mostly about yourself. Focus on your partner, your relationship, and your future together. Also avoid trying to sound poetic if that is not your natural style.",
  },
  {
    question: "How do I make my proposal speech memorable?",
    answer:
      "Specific details make a speech memorable. Mention the place you first met, the song that was playing, the way they supported you through a hard time, or the small daily rituals you love. Specific memories prove your love is real and personal. End with a clear, confident question.",
  },
  {
    question: "Can I propose in a casual setting?",
    answer:
      "Yes, casual proposals can be just as beautiful as grand ones. A proposal over coffee, during a walk, or at home can feel incredibly intimate and personal. The setting matters less than the sincerity of your words. Choose a place that feels meaningful to your relationship.",
  },
  {
    question: "What if my partner says no?",
    answer:
      "If your partner says no, respect their answer and give them space. It does not mean your love was not real; it may mean they are not ready for marriage. Take time to process your feelings and have an honest conversation about where you both stand. Your relationship can still be beautiful, even if it does not lead to marriage right now.",
  },
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "75 Sweet Proposal Speeches (2026) | Cute & Romantic Words That Win Hearts | LoveVerse",
  description:
    "Discover 75 sweet proposal speeches filled with cute, romantic, heartfelt and genuine words. Find the perfect proposal speech for your girlfriend, boyfriend or future spouse and create an unforgettable proposal moment.",
  keywords: [
    "sweet proposal speeches",
    "sweet proposal speech",
    "cute proposal speech",
    "proposal speech for girlfriend",
    "sweet marriage proposal speech",
    "romantic proposal words",
    "proposal speech examples",
    "proposal speech ideas",
    "proposal message",
    "cute proposal message",
    "proposal lines",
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
    title: "75 Sweet Proposal Speeches (2026) | Cute & Romantic Words That Win Hearts | LoveVerse",
    description:
      "Discover 75 sweet proposal speeches filled with cute, romantic, heartfelt and genuine words. Find the perfect proposal speech for your girlfriend, boyfriend or future spouse.",
    url: PAGE_URL,
    siteName: "LoveVerse",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/og/sweet-proposal-speeches.jpg`,
        width: 1200,
        height: 630,
        alt: "75 Sweet Proposal Speeches | LoveVerse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "75 Sweet Proposal Speeches (2026) | Cute & Romantic Words That Win Hearts | LoveVerse",
    description:
      "Discover 75 sweet proposal speeches filled with cute, romantic, heartfelt and genuine words.",
    images: [`${SITE_URL}/og/sweet-proposal-speeches.jpg`],
  },
  other: {
    "theme-color": "#ec4899",
  },
};

function buildSchema() {
  const articleSchema = {
    "@type": "Article",
    headline: "75 Sweet Proposal Speeches | Cute & Romantic Words That Win Hearts",
    description:
      "Discover 75 sweet proposal speeches filled with cute, romantic, heartfelt and genuine words. Find the perfect proposal speech for your girlfriend, boyfriend or future spouse and create an unforgettable proposal moment.",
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
    datePublished: "2026-01-25",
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
    name: "75 Sweet Proposal Speeches (2026) | Cute & Romantic Words That Win Hearts | LoveVerse",
    description:
      "Discover 75 sweet proposal speeches filled with cute, romantic, heartfelt and genuine words. Find the perfect proposal speech for your girlfriend, boyfriend or future spouse and create an unforgettable proposal moment.",
    isPartOf: {
      "@type": "WebSite",
      name: "LoveVerse",
      url: SITE_URL,
    },
    about: {
      "@type": "Thing",
      name: "Sweet Proposal Speeches",
    },
    mainEntity: {
      "@type": "Article",
      headline: "75 Sweet Proposal Speeches | Cute & Romantic Words That Win Hearts",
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
      { "@type": "ListItem", position: 3, name: "Sweet Proposal Speeches", item: PAGE_URL },
    ],
  };

  const itemListSchema = {
    "@type": "ItemList",
    name: "75 Sweet Proposal Speeches",
    numberOfItems: totalSweetSpeeches,
    itemListElement: sweetProposalSpeeches.map((speech, index) => ({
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
      <SweetProposalSpeechesPage />
    </>
  );
}