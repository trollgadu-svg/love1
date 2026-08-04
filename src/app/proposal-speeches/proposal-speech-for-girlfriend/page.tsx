import type { Metadata } from "next";
import { GirlfriendProposalSpeechesPage } from "@/components/proposal-speeches/GirlfriendProposalSpeechesPage";
import {
  girlfriendProposalSpeeches,
  totalGirlfriendSpeeches,
} from "@/data/proposal-speeches/girlfriendProposalSpeeches";

const SITE_URL = "https://www.myloveverse.com";
const PAGE_URL = `${SITE_URL}/proposal-speeches/proposal-speech-for-girlfriend`;

const faqItems = [
  {
    question: "How do I write a proposal speech for my girlfriend?",
    answer:
      "Start by thinking about your specific relationship. What makes her unique? What moments have defined your love story? What promises do you want to make? Write down these personal details and weave them into your speech. Replace generic phrases with your own memories, inside jokes, and shared experiences to create a speech that only you could give.",
  },
  {
    question: "How long should my proposal speech be?",
    answer:
      "Most proposal speeches are 1 to 3 minutes long. A shorter speech of 50-100 words is perfect for intimate moments and heartfelt declarations. A longer speech of 150-250 words suits a planned proposal. The key is to speak until your heart is heard, then stop. Do not stretch it to fill time.",
  },
  {
    question: "Can I read my proposal speech?",
    answer:
      "It is better not to read directly from your phone or a piece of paper. Looking at your notes can make the moment feel less personal. Instead, memorize your key points and practice until you feel comfortable. Your girlfriend wants to see your eyes, not your screen.",
  },
  {
    question: "Should I mention our memories?",
    answer:
      "Yes, absolutely. Mentioning your shared memories is one of the most powerful ways to make your proposal speech personal. Talk about your first date, the first time you said I love you, or the moment you knew she was the one. Specific memories prove your love is real and unique.",
  },
  {
    question: "How can I make my proposal speech personal?",
    answer:
      "Replace generic phrases with specific details from your relationship. Mention her favorite song, the place you first met, the pet name you call her, or the inside joke only the two of you share. The more personal your speech, the more she will feel seen and loved.",
  },
  {
    question: "What if I become emotional while proposing?",
    answer:
      "If you become emotional, let it happen. Showing emotion is a sign of genuine love and sincerity. Your girlfriend will remember your tears far more than your composure. Pause, take a breath, look into her eyes, and continue when you are ready.",
  },
  {
    question: "Should I practice my proposal speech?",
    answer:
      "Yes, practice once or twice out loud to get comfortable with the flow. But do not over-rehearse. Over-rehearsing can make your speech sound robotic. Know your key points, practice the rhythm, but leave room for your heart to speak in the moment.",
  },
  {
    question: "Can I propose without a ring?",
    answer:
      "Yes, you can absolutely propose without a ring. Many couples choose to propose with a placeholder ring, a family heirloom, or no ring at all. The proposal is about your commitment, not the jewelry. You can always choose a ring together later.",
  },
  {
    question: "What should I avoid in my proposal speech?",
    answer:
      "Avoid making the speech too long, reading from your phone, talking mostly about yourself, using clichés that do not feel like you, and making promises you cannot keep. Focus on her, your relationship, and your future together. Speak from the heart.",
  },
  {
    question: "Should I include humor in my proposal speech?",
    answer:
      "Yes, if humor is natural to your relationship. A lighthearted line or two can ease nerves and make the moment feel more like you. Just make sure to balance the humor with sincere, heartfelt words. End with genuine emotion before asking the question.",
  },
  {
    question: "What if she says no?",
    answer:
      "If she says no, respect her answer and give her space. It does not mean your love was not real; it may mean she is not ready for marriage. Take time to process your feelings and have an honest conversation about where you both stand. Your relationship can still be beautiful.",
  },
  {
    question: "How do I end my proposal speech?",
    answer:
      "End your proposal speech by looking into her eyes, taking a deep breath, and asking the most important question. Keep your ending simple and sincere. Say something like, 'I want to spend the rest of my life with you. Will you marry me?' Then let the moment unfold naturally.",
  },
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "75 Proposal Speeches for Girlfriend (2026) | Romantic, Emotional & Heartfelt Words | LoveVerse",
  description:
    "Discover 75 proposal speeches for your girlfriend. Find romantic, emotional, sweet, heartfelt and unforgettable words to express your love and ask the most important question with confidence.",
  keywords: [
    "proposal speech for girlfriend",
    "proposal speech for my girlfriend",
    "proposal speech before proposing",
    "romantic proposal speech for girlfriend",
    "marriage proposal speech for girlfriend",
    "proposal words for girlfriend",
    "proposal speech examples",
    "proposal message for girlfriend",
    "proposal speech ideas",
    "how to propose to your girlfriend",
    "proposal lines for girlfriend",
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
    title: "75 Proposal Speeches for Girlfriend (2026) | Romantic, Emotional & Heartfelt Words | LoveVerse",
    description:
      "Discover 75 proposal speeches for your girlfriend. Find romantic, emotional, sweet, heartfelt and unforgettable words to express your love.",
    url: PAGE_URL,
    siteName: "LoveVerse",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/og/proposal-speech-for-girlfriend.jpg`,
        width: 1200,
        height: 630,
        alt: "75 Proposal Speeches for Girlfriend | LoveVerse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "75 Proposal Speeches for Girlfriend (2026) | Romantic, Emotional & Heartfelt Words | LoveVerse",
    description:
      "Discover 75 proposal speeches for your girlfriend. Find romantic, emotional, sweet and heartfelt words.",
    images: [`${SITE_URL}/og/proposal-speech-for-girlfriend.jpg`],
  },
  other: {
    "theme-color": "#ec4899",
  },
};

function buildSchema() {
  const articleSchema = {
    "@type": "Article",
    headline: "75 Proposal Speeches for Girlfriend | Romantic, Emotional & Heartfelt Words",
    description:
      "Discover 75 proposal speeches for your girlfriend. Find romantic, emotional, sweet, heartfelt and unforgettable words to express your love and ask the most important question with confidence.",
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
    datePublished: "2026-02-10",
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
    name: "75 Proposal Speeches for Girlfriend (2026) | Romantic, Emotional & Heartfelt Words | LoveVerse",
    description:
      "Discover 75 proposal speeches for your girlfriend. Find romantic, emotional, sweet, heartfelt and unforgettable words.",
    isPartOf: {
      "@type": "WebSite",
      name: "LoveVerse",
      url: SITE_URL,
    },
    about: {
      "@type": "Thing",
      name: "Proposal Speech for Girlfriend",
    },
    mainEntity: {
      "@type": "Article",
      headline: "75 Proposal Speeches for Girlfriend | Romantic, Emotional & Heartfelt Words",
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
      { "@type": "ListItem", position: 3, name: "Proposal Speech for Girlfriend", item: PAGE_URL },
    ],
  };

  const itemListSchema = {
    "@type": "ItemList",
    name: "75 Proposal Speeches for Girlfriend",
    numberOfItems: totalGirlfriendSpeeches,
    itemListElement: girlfriendProposalSpeeches.map((speech, index) => ({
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
      <GirlfriendProposalSpeechesPage />
    </>
  );
}