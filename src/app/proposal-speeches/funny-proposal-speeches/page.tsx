import type { Metadata } from "next";
import { FunnyProposalSpeechesPage } from "@/components/proposal-speeches/FunnyProposalSpeechesPage";
import {
  funnyProposalSpeeches,
  totalFunnySpeeches,
} from "@/data/proposal-speeches/funnyProposalSpeeches";

const SITE_URL = "https://www.myloveverse.com";
const PAGE_URL = `${SITE_URL}/proposal-speeches/funny-proposal-speeches`;

const faqItems = [
  {
    question: "Can a proposal speech be funny?",
    answer:
      "Yes, a proposal speech can absolutely be funny. Humor is a beautiful way to show your personality and connect with your partner. The best funny proposal speeches balance comedy with genuine romance, making your partner laugh and feel deeply loved at the same time.",
  },
  {
    question: "Will humor ruin the proposal?",
    answer:
      "No, humor will not ruin the proposal if it is used correctly. The key is to make sure the humor is kind, inclusive, and balanced with sincere romantic words. If you can make your partner laugh and then say something truly heartfelt, your proposal will be unforgettable.",
  },
  {
    question: "How many jokes should I include?",
    answer:
      "Keep it simple. One to three lighthearted jokes is usually plenty. Too many jokes can make the moment feel less sincere. The goal is to add humor that reflects your relationship, not to perform a comedy show. End with genuine, heartfelt words.",
  },
  {
    question: "Can I mix romance and comedy?",
    answer:
      "Absolutely. Mixing romance and comedy is the secret to a memorable proposal speech. Start with a funny story or lighthearted comment, then transition into your genuine feelings. This balance shows your partner that you are playful and deeply in love.",
  },
  {
    question: "What jokes should I avoid?",
    answer:
      "Avoid jokes that could embarrass your partner, jokes about sensitive topics, jokes about past relationships, and jokes that rely on inside information your partner would not want shared publicly. Keep the humor kind, light, and focused on your relationship's positive moments.",
  },
  {
    question: "Should I practice before proposing?",
    answer:
      "Yes, practice once or twice out loud to get comfortable with the flow, especially the timing of your jokes. But do not over-rehearse. Over-rehearsing can make your jokes feel forced and your speech sound robotic. Know your key points, practice the rhythm, but leave room for spontaneity.",
  },
  {
    question: "What if my joke does not land?",
    answer:
      "If your joke does not land, smile, shrug it off, and keep going. Your partner will love that you are being yourself. The awkwardness of a failed joke often becomes a beautiful memory in itself. Just transition smoothly to your heartfelt words and end with the question.",
  },
  {
    question: "Can I use a funny proposal speech for a public proposal?",
    answer:
      "Yes, funny proposal speeches can work wonderfully in public settings. They help put both of you at ease and entertain the audience. Just make sure your jokes are appropriate for the setting and that you end with sincere, romantic words that focus on your partner.",
  },
  {
    question: "How do I make a funny speech personal?",
    answer:
      "Mention specific funny moments from your relationship. Talk about a silly habit they have, a funny travel story, or an inside joke only the two of you understand. Personal humor is always funnier and more meaningful than generic jokes.",
  },
  {
    question: "Should I end my funny speech with something serious?",
    answer:
      "Yes, absolutely. The best funny proposal speeches end with a sincere, heartfelt transition. After the laughter, look into your partner's eyes and share your genuine love. Then ask the question. This shift from humor to sincerity is what makes the moment truly powerful.",
  },
  {
    question: "Can I include props or visuals in a funny proposal?",
    answer:
      "You can, but keep it simple. A small prop that ties into your relationship's inside joke can be delightful. However, do not let props or visuals distract from your words. The speech is the heart of the proposal; props are just the garnish.",
  },
  {
    question: "What if my partner prefers a serious proposal?",
    answer:
      "If your partner prefers a serious proposal, keep your humor light and brief. A single funny line can show your personality without overshadowing the romance. Pay attention to their personality and plan a speech that feels right for both of you.",
  },
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "75 Funny Proposal Speeches (2026) | Cute, Romantic & Hilarious Ways to Propose | LoveVerse",
  description:
    "Discover 75 funny proposal speeches filled with humor, romance and heartfelt moments. Perfect for couples who want to make their proposal memorable, adorable and full of laughter.",
  keywords: [
    "funny proposal speeches",
    "funny proposal speech",
    "funny marriage proposal speech",
    "humorous proposal speech",
    "cute funny proposal speech",
    "proposal speech ideas",
    "proposal speech for girlfriend",
    "proposal speech examples",
    "funny proposal words",
    "proposal jokes",
    "romantic funny proposal",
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
    title: "75 Funny Proposal Speeches (2026) | Cute, Romantic & Hilarious Ways to Propose | LoveVerse",
    description:
      "Discover 75 funny proposal speeches filled with humor, romance and heartfelt moments. Perfect for couples who want to make their proposal memorable, adorable and full of laughter.",
    url: PAGE_URL,
    siteName: "LoveVerse",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/og/funny-proposal-speeches.jpg`,
        width: 1200,
        height: 630,
        alt: "75 Funny Proposal Speeches | LoveVerse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "75 Funny Proposal Speeches (2026) | Cute, Romantic & Hilarious Ways to Propose | LoveVerse",
    description:
      "Discover 75 funny proposal speeches filled with humor, romance and heartfelt moments.",
    images: [`${SITE_URL}/og/funny-proposal-speeches.jpg`],
  },
  other: {
    "theme-color": "#ec4899",
  },
};

function buildSchema() {
  const articleSchema = {
    "@type": "Article",
    headline: "75 Funny Proposal Speeches | Cute, Romantic & Hilarious Ways to Propose",
    description:
      "Discover 75 funny proposal speeches filled with humor, romance and heartfelt moments. Perfect for couples who want to make their proposal memorable, adorable and full of laughter.",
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
    datePublished: "2026-02-05",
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
    name: "75 Funny Proposal Speeches (2026) | Cute, Romantic & Hilarious Ways to Propose | LoveVerse",
    description:
      "Discover 75 funny proposal speeches filled with humor, romance and heartfelt moments.",
    isPartOf: {
      "@type": "WebSite",
      name: "LoveVerse",
      url: SITE_URL,
    },
    about: {
      "@type": "Thing",
      name: "Funny Proposal Speeches",
    },
    mainEntity: {
      "@type": "Article",
      headline: "75 Funny Proposal Speeches | Cute, Romantic & Hilarious Ways to Propose",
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
      { "@type": "ListItem", position: 3, name: "Funny Proposal Speeches", item: PAGE_URL },
    ],
  };

  const itemListSchema = {
    "@type": "ItemList",
    name: "75 Funny Proposal Speeches",
    numberOfItems: totalFunnySpeeches,
    itemListElement: funnyProposalSpeeches.map((speech, index) => ({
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
      <FunnyProposalSpeechesPage />
    </>
  );
}