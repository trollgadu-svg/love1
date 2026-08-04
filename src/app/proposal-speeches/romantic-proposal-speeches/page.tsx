import type { Metadata } from "next";
import { RomanticProposalSpeechesPage } from "@/components/proposal-speeches/RomanticProposalSpeechesPage";
import { allProposalSpeeches, totalSpeeches } from "@/data/proposal-speeches";

const SITE_URL = "https://www.myloveverse.com";
const PAGE_URL = `${SITE_URL}/proposal-speeches/romantic-proposal-speeches`;

const faqItems = [
  {
    question: "How long should a proposal speech be?",
    answer:
      "Most proposal speeches are 30 seconds to 2 minutes long. Short speeches of 50-100 words work beautifully when you are emotional or nervous. Longer speeches of 150-250 words suit milestone proposals or planned events. The key is to speak until your heart is heard, then stop.",
  },
  {
    question: "Should I memorize my proposal speech?",
    answer:
      "Do not memorize word for word. Memorize the key moments you want to share — the story, the feeling, the promise. Speak from the heart and let the words flow naturally. Couples consistently say the most memorable proposals are the ones that felt authentic, not rehearsed.",
  },
  {
    question: "What should I say before asking 'Will you marry me'?",
    answer:
      "Start with a shared memory or a quality you love about them. Share why they matter to you and what your future looks like with them. Then take a breath, look into their eyes, and ask the question. The buildup matters more than the exact wording.",
  },
  {
    question: "Can a proposal speech be funny?",
    answer:
      "Yes. Funny proposal speeches work well for couples who joke together. Open with a lighthearted memory, then shift to heartfelt words before asking the question. The best funny speeches blend humor with sincerity.",
  },
  {
    question: "Should I write my own proposal speech?",
    answer:
      "Yes. Your partner wants to hear your voice, your story, and your words. Use these examples as inspiration, but personalize them with your shared memories, inside jokes, and the reasons you love your partner specifically.",
  },
  {
    question: "What is the best romantic proposal speech?",
    answer:
      "The best speech is the one that feels like you. It names specific moments from your relationship, expresses genuine emotion, and ends with a clear, confident proposal. Authenticity beats poetry every time.",
  },
  {
    question: "What makes a proposal speech memorable?",
    answer:
      "Specific details make a speech memorable. Mention the place you first met, the song that was playing, the way they supported you through a hard time. Specific memories prove your love is real and personal.",
  },
  {
    question: "Can I propose without a ring?",
    answer:
      "Absolutely. Many couples propose without a ring or with a placeholder ring. The proposal is about commitment, not jewelry. Focus your speech on your love and your future together.",
  },
  {
    question: "Is it okay to cry during a proposal?",
    answer:
      "Yes. Tears are a sign of genuine emotion. Your partner will remember your sincerity far more than your composure. Let yourself feel the moment.",
  },
  {
    question: "What if I forget my speech?",
    answer:
      "If you forget your words, pause, smile, and speak from your heart. Say the first true thing you feel. The most important words are 'Will you marry me?' — everything else is a beautiful bonus.",
  },
  {
    question: "How do I make a proposal speech personal?",
    answer:
      "Replace generic phrases with specific memories. Name the first date, the song that matters, the challenge you overcame together, and the small daily rituals you love. Personal details transform any speech from good to unforgettable.",
  },
  {
    question: "What should I avoid in a proposal speech?",
    answer:
      "Avoid reading from your phone, making the speech too long, quoting someone else at length, and talking mostly about yourself. Focus on your partner, your relationship, and your future together.",
  },
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "75 Romantic Proposal Speeches (2026) That Will Melt Their Heart | LoveVerse",
  description:
    "Discover 75 romantic proposal speeches for every relationship. From short and sweet to emotional, luxury, beach, rooftop, anniversary and surprise proposals, find the perfect words to make your proposal unforgettable.",
  keywords: [
    "romantic proposal speeches",
    "romantic proposal speech",
    "proposal speech",
    "marriage proposal speech",
    "proposal speech for girlfriend",
    "romantic marriage proposal speech",
    "proposal speech ideas",
    "proposal words",
    "proposal message",
    "how to propose romantically",
    "proposal speech examples",
    "best proposal speech",
    "romantic proposal words",
    "engagement speech",
    "proposal speech for her",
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
    title: "75 Romantic Proposal Speeches (2026) That Will Melt Their Heart | LoveVerse",
    description:
      "Discover 75 romantic proposal speeches for every relationship. From short and sweet to emotional, luxury, beach, rooftop, anniversary and surprise proposals, find the perfect words to make your proposal unforgettable.",
    url: PAGE_URL,
    siteName: "LoveVerse",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/og/proposal-speeches.jpg`,
        width: 1200,
        height: 630,
        alt: "75 Romantic Proposal Speeches | LoveVerse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "75 Romantic Proposal Speeches (2026) That Will Melt Their Heart | LoveVerse",
    description:
      "Discover 75 romantic proposal speeches for every relationship. Find the perfect words to make your proposal unforgettable.",
    images: [`${SITE_URL}/og/proposal-speeches.jpg`],
  },
  other: {
    "theme-color": "#ec4899",
  },
};

function buildSchema() {
  const articleSchema = {
    "@type": "Article",
    headline: "75 Romantic Proposal Speeches That Will Melt Their Heart",
    description:
      "Discover 75 romantic proposal speeches for every relationship. From short and sweet to emotional, luxury, beach, rooftop, anniversary and surprise proposals, find the perfect words to make your proposal unforgettable.",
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
    datePublished: "2026-01-15",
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
    name: "75 Romantic Proposal Speeches (2026) That Will Melt Their Heart | LoveVerse",
    description:
      "Discover 75 romantic proposal speeches for every relationship. From short and sweet to emotional, luxury, beach, rooftop, anniversary and surprise proposals, find the perfect words to make your proposal unforgettable.",
    isPartOf: {
      "@type": "WebSite",
      name: "LoveVerse",
      url: SITE_URL,
    },
    about: {
      "@type": "Thing",
      name: "Romantic Proposal Speeches",
    },
    mainEntity: {
      "@type": "Article",
      headline: "75 Romantic Proposal Speeches That Will Melt Their Heart",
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
      { "@type": "ListItem", position: 3, name: "Romantic Proposal Speeches", item: PAGE_URL },
    ],
  };

  const itemListSchema = {
    "@type": "ItemList",
    name: "75 Romantic Proposal Speeches",
    numberOfItems: totalSpeeches,
    itemListElement: allProposalSpeeches.map((speech, index) => ({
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
      <RomanticProposalSpeechesPage />
    </>
  );
}