import type { Metadata } from "next";
import { ShortProposalSpeechesPage } from "@/components/proposal-speeches/ShortProposalSpeechesPage";
import {
  shortProposalSpeeches,
  totalShortSpeeches,
} from "@/data/proposal-speeches/shortProposalSpeeches";

const SITE_URL = "https://www.myloveverse.com";
const PAGE_URL = `${SITE_URL}/proposal-speeches/short-proposal-speeches`;

const faqItems = [
  {
    question: "How long should a proposal speech be?",
    answer:
      "Most proposal speeches are 30 seconds to 2 minutes long. Short speeches of 40-60 words work beautifully for intimate moments. One-minute speeches of 70-100 words balance story and feeling. Two-minute speeches of 120-180 words suit milestone proposals. The key is to speak until your heart is heard, then stop.",
  },
  {
    question: "Is 30 seconds enough for a proposal speech?",
    answer:
      "Yes, 30 seconds is absolutely enough. A short, powerful speech of 40-60 words can be incredibly memorable. The most important thing is that your words come from the heart. If you can say what you need to say in under a minute, that is often more impactful than a longer speech.",
  },
  {
    question: "Can I propose without a long speech?",
    answer:
      "Absolutely. You do not need a long speech to propose. Some of the most beautiful proposals are just a few sincere sentences. Your partner wants to hear your voice and feel your love, not listen to a rehearsed monologue. Short and heartfelt always wins.",
  },
  {
    question: "Should I memorize my speech?",
    answer:
      "Do not memorize word for word. Memorize the key moments you want to share, the story, the feeling, the promise. Speak from the heart and let the words flow naturally. Couples consistently say the most memorable proposals are the ones that felt authentic, not rehearsed.",
  },
  {
    question: "Can I read from my phone?",
    answer:
      "It is better not to read from your phone. Looking at your phone during a proposal can make the moment feel less personal. Instead, write your key points on a small card or practice until you feel comfortable. Your partner wants to see your eyes, not your screen.",
  },
  {
    question: "What if I forget my words?",
    answer:
      "If you forget your words, pause, smile, and speak from your heart. Say the first true thing you feel. The most important words are 'Will you marry me?' — everything else is a beautiful bonus. Your partner will not remember if you forgot a line; they will remember how you made them feel.",
  },
  {
    question: "Can I use a short speech for a public proposal?",
    answer:
      "Yes, short speeches are perfect for public proposals. They are easier to remember, easier to deliver with confidence, and less likely to feel awkward in front of an audience. A concise, heartfelt speech is often more powerful in public than a long one.",
  },
  {
    question: "How do I make a short speech personal?",
    answer:
      "Replace generic phrases with specific memories. Mention the place you first met, the song that was playing, the way they supported you through a hard time, or the small daily rituals you love. Personal details transform any speech from good to unforgettable, even in just a few sentences.",
  },
  {
    question: "Should I practice my short proposal speech?",
    answer:
      "Yes, practice once or twice out loud to get comfortable with the flow, but do not over-rehearse. Over-rehearsing can make your speech sound robotic and take away the natural emotion. Know your key points, practice the rhythm, but leave room for your heart to speak in the moment.",
  },
  {
    question: "What should I avoid in a short proposal speech?",
    answer:
      "Avoid trying to fit too much into a short speech, using clichés that do not feel like you, reading from a script, and rushing through your words. Focus on your partner, your relationship, and your future together. Let the words breathe.",
  },
  {
    question: "Can I combine a short speech with a letter?",
    answer:
      "Yes, combining a short speech with a letter is a beautiful idea. Speak your short, heartfelt words in person, then give them a letter to read later. The letter can contain the longer, more detailed thoughts while your speech captures the essence of the moment.",
  },
  {
    question: "What if my partner expects a longer speech?",
    answer:
      "Most partners do not expect a long speech. They expect sincerity, honesty, and love. A short, genuine speech delivered with eye contact and emotion will always be more memorable than a long speech that feels rehearsed. Trust that your heart knows the right length.",
  },
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Short Proposal Speech | Proposal Speech Examples & What to Say When Proposing | LoveVerse",
  description:
    "Find the best short proposal speech, marriage proposal speech, and proposal speech examples for your moment. Get simple, heartfelt words for how to ask someone to marry you.",
  keywords: [
    "proposal speech",
    "short proposal speech",
    "short proposal speeches",
    "marriage proposal speech",
    "short marriage proposal speech",
    "proposal speech examples",
    "what to say when proposing",
    "what to say when you propose",
    "proposal words",
    "proposal message",
    "simple proposal speech",
    "speech for proposal",
    "good proposal speech",
    "proposal speech ideas",
    "what do you say when proposing",
    "what should i say when i propose",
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
    title: "Short Proposal Speech | Proposal Speech Examples & What to Say When Proposing | LoveVerse",
    description:
      "Explore short proposal speech ideas, proposal speech examples, and heartfelt lines for marriage proposals, simple moments, and meaningful asks.",
    url: PAGE_URL,
    siteName: "LoveVerse",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/og/short-proposal-speeches.jpg`,
        width: 1200,
        height: 630,
        alt: "100 Short Proposal Speeches | LoveVerse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Short Proposal Speech | Proposal Speech Examples & What to Say When Proposing | LoveVerse",
    description:
      "Find a short proposal speech, marriage proposal speech, and quick heartfelt words to say when proposing.",
    images: [`${SITE_URL}/og/short-proposal-speeches.jpg`],
  },
  other: {
    "theme-color": "#ec4899",
  },
};

function buildSchema() {
  const articleSchema = {
    "@type": "Article",
    headline: "100 Short Proposal Speeches | Simple, Romantic & Heartfelt Words",
    description:
      "Discover 100 short proposal speeches for every romantic moment. Explore one-minute, two-minute, simple, heartfelt and unforgettable proposal speeches that are easy to remember and perfect for every couple.",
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
    datePublished: "2026-02-01",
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
    name: "100 Short Proposal Speeches (2026) | Simple, Romantic & Heartfelt Words | LoveVerse",
    description:
      "Discover 100 short proposal speeches for every romantic moment. Explore one-minute, two-minute, simple, heartfelt and unforgettable proposal speeches.",
    isPartOf: {
      "@type": "WebSite",
      name: "LoveVerse",
      url: SITE_URL,
    },
    about: {
      "@type": "Thing",
      name: "Short Proposal Speeches",
    },
    mainEntity: {
      "@type": "Article",
      headline: "100 Short Proposal Speeches | Simple, Romantic & Heartfelt Words",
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
      { "@type": "ListItem", position: 3, name: "Short Proposal Speeches", item: PAGE_URL },
    ],
  };

  const itemListSchema = {
    "@type": "ItemList",
    name: "100 Short Proposal Speeches",
    numberOfItems: totalShortSpeeches,
    itemListElement: shortProposalSpeeches.map((speech, index) => ({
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
      <ShortProposalSpeechesPage />
    </>
  );
}