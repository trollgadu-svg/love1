import type { Metadata } from "next";
import { BoyfriendProposalSpeechesPage } from "@/components/proposal-speeches/BoyfriendProposalSpeechesPage";
import {
  boyfriendProposalSpeeches,
  totalBoyfriendSpeeches,
} from "@/data/proposal-speeches/boyfriendProposalSpeeches";

const SITE_URL = "https://www.myloveverse.com";
const PAGE_URL = `${SITE_URL}/proposal-speeches/proposal-speech-for-boyfriend`;

const faqItems = [
  {
    question: "Can a woman propose to her boyfriend?",
    answer:
      "Yes, absolutely. Women proposing to their boyfriends is becoming more common and more celebrated every year. Love does not care about tradition or who asks first. If you love him and want to spend your life with him, you have every right to ask the question.",
  },
  {
    question: "How do I write a proposal speech for my boyfriend?",
    answer:
      "Start by thinking about your specific relationship. What makes him unique? What moments have defined your love story? What promises do you want to make? Write down these personal details and weave them into your speech. Replace generic phrases with your own memories, inside jokes, and shared experiences.",
  },
  {
    question: "How long should my proposal speech be?",
    answer:
      "Most proposal speeches are 1 to 3 minutes long. A shorter speech of 50-100 words is perfect for intimate moments. A longer speech of 150-250 words suits a planned proposal. The key is to speak until your heart is heard, then stop.",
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
    question: "What if I become emotional while proposing?",
    answer:
      "If you become emotional, let it happen. Showing emotion is a sign of genuine love and sincerity. Your boyfriend will remember your tears far more than your composure. Pause, take a breath, look into his eyes, and continue when you are ready.",
  },
  {
    question: "Should I mention our memories?",
    answer:
      "Yes, absolutely. Mentioning your shared memories is one of the most powerful ways to make your proposal speech personal. Talk about your first date, the first time you said I love you, or the moment you knew he was the one.",
  },
  {
    question: "How can I make my proposal speech personal?",
    answer:
      "Replace generic phrases with specific details from your relationship. Mention his favorite song, the place you first met, the pet name you call him, or the inside joke only the two of you share. The more personal your speech, the more he will feel seen and loved.",
  },
  {
    question: "What should I avoid in my proposal speech?",
    answer:
      "Avoid making the speech too long, reading from your phone, talking mostly about yourself, using clichés that do not feel like you, and making promises you cannot keep. Focus on him, your relationship, and your future together.",
  },
  {
    question: "Should I practice my proposal speech?",
    answer:
      "Yes, practice once or twice out loud to get comfortable with the flow. But do not over-rehearse. Over-rehearsing can make your speech sound robotic. Know your key points, practice the rhythm, but leave room for your heart to speak in the moment.",
  },
  {
    question: "What if he says no?",
    answer:
      "If he says no, respect his answer and give him space. It does not mean your love was not real; it may mean he is not ready for marriage. Take time to process your feelings and have an honest conversation about where you both stand.",
  },
  {
    question: "How do I end my proposal speech?",
    answer:
      "End your proposal speech by looking into his eyes, taking a deep breath, and asking the most important question. Keep your ending simple and sincere. Say something like, 'I want to spend the rest of my life with you. Will you marry me?'",
  },
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "75 Proposal Speeches for Boyfriend (2026) | Romantic, Sweet & Heartfelt Words | LoveVerse",
  description:
    "Discover 75 proposal speeches for your boyfriend. Explore romantic, emotional, sweet and heartfelt words to express your love and confidently ask the biggest question of your relationship.",
  keywords: [
    "proposal speech for boyfriend",
    "proposal speech for my boyfriend",
    "romantic proposal speech for boyfriend",
    "proposal words for boyfriend",
    "proposal speech examples",
    "proposal message for boyfriend",
    "proposal speech ideas",
    "proposal lines for boyfriend",
    "how to propose to your boyfriend",
    "marriage proposal speech for boyfriend",
    "proposal speech before engagement",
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
    title: "75 Proposal Speeches for Boyfriend (2026) | Romantic, Sweet & Heartfelt Words | LoveVerse",
    description:
      "Discover 75 proposal speeches for your boyfriend. Explore romantic, emotional, sweet and heartfelt words to express your love.",
    url: PAGE_URL,
    siteName: "LoveVerse",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/og/proposal-speech-for-boyfriend.jpg`,
        width: 1200,
        height: 630,
        alt: "75 Proposal Speeches for Boyfriend | LoveVerse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "75 Proposal Speeches for Boyfriend (2026) | Romantic, Sweet & Heartfelt Words | LoveVerse",
    description:
      "Discover 75 proposal speeches for your boyfriend. Explore romantic, emotional, sweet and heartfelt words.",
    images: [`${SITE_URL}/og/proposal-speech-for-boyfriend.jpg`],
  },
  other: {
    "theme-color": "#ec4899",
  },
};

function buildSchema() {
  const articleSchema = {
    "@type": "Article",
    headline: "75 Proposal Speeches for Boyfriend | Romantic, Sweet & Heartfelt Words",
    description:
      "Discover 75 proposal speeches for your boyfriend. Explore romantic, emotional, sweet and heartfelt words to express your love and confidently ask the biggest question of your relationship.",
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
    datePublished: "2026-02-15",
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
    name: "75 Proposal Speeches for Boyfriend (2026) | Romantic, Sweet & Heartfelt Words | LoveVerse",
    description:
      "Discover 75 proposal speeches for your boyfriend. Explore romantic, emotional, sweet and heartfelt words.",
    isPartOf: {
      "@type": "WebSite",
      name: "LoveVerse",
      url: SITE_URL,
    },
    about: {
      "@type": "Thing",
      name: "Proposal Speech for Boyfriend",
    },
    mainEntity: {
      "@type": "Article",
      headline: "75 Proposal Speeches for Boyfriend | Romantic, Sweet & Heartfelt Words",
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
      { "@type": "ListItem", position: 3, name: "Proposal Speech for Boyfriend", item: PAGE_URL },
    ],
  };

  const itemListSchema = {
    "@type": "ItemList",
    name: "75 Proposal Speeches for Boyfriend",
    numberOfItems: totalBoyfriendSpeeches,
    itemListElement: boyfriendProposalSpeeches.map((speech, index) => ({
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
      <BoyfriendProposalSpeechesPage />
    </>
  );
}