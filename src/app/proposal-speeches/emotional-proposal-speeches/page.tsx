import type { Metadata } from "next";
import { EmotionalProposalSpeechesPage } from "@/components/proposal-speeches/EmotionalProposalSpeechesPage";
import {
  emotionalProposalSpeeches,
  totalEmotionalSpeeches,
} from "@/data/proposal-speeches/emotionalProposalSpeeches";

const SITE_URL = "https://www.myloveverse.com";
const PAGE_URL = `${SITE_URL}/proposal-speeches/emotional-proposal-speeches`;

const faqItems = [
  {
    question: "How emotional should a proposal speech be?",
    answer:
      "Your proposal speech should be as emotional as your relationship feels. If you are someone who shows love through quiet actions, a gentle, understated speech will feel more authentic than dramatic declarations. If you are naturally expressive, let your emotions flow freely. The goal is not to hit a certain level of emotion, but to speak the truth of your heart in a way that feels like you.",
  },
  {
    question: "Should I cry during my proposal?",
    answer:
      "If tears come, let them come. Crying during a proposal is not a sign of weakness; it is a sign that the moment truly matters to you. Your partner will remember your sincerity far more than your composure. Many couples say the tears were the most memorable part of the proposal because they proved how deeply the moment meant.",
  },
  {
    question: "Can I tell our love story in my proposal speech?",
    answer:
      "Absolutely. Telling your love story is one of the most powerful ways to make a proposal speech personal and emotional. Start from the beginning, share the key moments that shaped your relationship, and end with why you want to spend your life together. Your partner will love hearing your version of your shared story.",
  },
  {
    question: "Can I write a letter first before proposing?",
    answer:
      "Yes, writing a letter first is a beautiful way to organize your thoughts and emotions. It helps you clarify what you want to say and gives you a reference point. You can read the letter during your proposal, or you can use it as a guide and speak from your heart. Some couples even exchange letters before the proposal as a meaningful prelude.",
  },
  {
    question: "How personal should my proposal speech be?",
    answer:
      "Your proposal speech should be deeply personal. Mention specific memories, inside jokes, and the small details that make your relationship unique. The more personal your speech, the more your partner will feel seen and loved. Generic words can be beautiful, but specific words are unforgettable.",
  },
  {
    question: "What if I get too emotional to finish my speech?",
    answer:
      "If you get too emotional to finish, pause, take a breath, and look at your partner. You do not need to finish your speech perfectly. You can simply say, 'I love you, and I want to spend my life with you. Will you marry me?' The most important words are the question itself. Everything else is a beautiful bonus.",
  },
  {
    question: "Should I practice my emotional proposal speech?",
    answer:
      "Practice once or twice out loud to get comfortable with the flow, but do not over-rehearse. Over-rehearsing can make your speech sound robotic and take away the natural emotion. Know your key points, practice the rhythm, but leave room for your heart to speak in the moment.",
  },
  {
    question: "How long should an emotional proposal speech be?",
    answer:
      "An emotional proposal speech can be anywhere from 30 seconds to 3 minutes. Short speeches of 50-100 words are perfect for intimate moments. Longer speeches of 150-250 words suit milestone proposals or planned events. The key is to speak until your heart is heard, then stop. Do not stretch it to fill time.",
  },
  {
    question: "Can I use a proposal speech example and personalize it?",
    answer:
      "Yes, using a proposal speech example as a starting point is a great idea. Choose one that resonates with you, then replace the generic parts with your own memories, details, and promises. The examples on this page are designed to inspire you, not to be copied word for word. Your partner wants to hear your voice.",
  },
  {
    question: "What should I avoid in an emotional proposal speech?",
    answer:
      "Avoid making the speech too long, reading from your phone, using clichés that do not feel like you, and talking mostly about yourself. Focus on your partner, your relationship, and your future together. Also avoid trying to sound poetic if that is not your natural style. Authenticity always wins.",
  },
  {
    question: "Is it okay to propose without a ring?",
    answer:
      "Absolutely. Many couples propose without a ring or with a placeholder ring. The proposal is about commitment, not jewelry. Focus your speech on your love and your future together. You can always choose a ring together later, which can be a beautiful experience in itself.",
  },
  {
    question: "How do I make my proposal speech memorable?",
    answer:
      "Specific details make a speech memorable. Mention the place you first met, the song that was playing, the way they supported you through a hard time, or the small daily rituals you love. Specific memories prove your love is real and personal. End with a clear, confident question, and let the moment speak for itself.",
  },
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "75 Emotional Proposal Speeches (2026) That Will Touch Their Heart | LoveVerse",
  description:
    "Discover 75 emotional proposal speeches filled with heartfelt words, deep love, unforgettable memories, and sincere promises. Find the perfect proposal speech to express your feelings and create a moment your partner will remember forever.",
  keywords: [
    "emotional proposal speeches",
    "emotional proposal speech",
    "heart touching proposal speech",
    "heartfelt proposal speech",
    "emotional marriage proposal speech",
    "proposal speech for girlfriend",
    "proposal speech examples",
    "proposal speech ideas",
    "marriage proposal speech",
    "proposal words",
    "proposal message",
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
    title: "75 Emotional Proposal Speeches (2026) That Will Touch Their Heart | LoveVerse",
    description:
      "Discover 75 emotional proposal speeches filled with heartfelt words, deep love, unforgettable memories, and sincere promises. Find the perfect proposal speech to express your feelings and create a moment your partner will remember forever.",
    url: PAGE_URL,
    siteName: "LoveVerse",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/og/emotional-proposal-speeches.jpg`,
        width: 1200,
        height: 630,
        alt: "75 Emotional Proposal Speeches | LoveVerse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "75 Emotional Proposal Speeches (2026) That Will Touch Their Heart | LoveVerse",
    description:
      "Discover 75 emotional proposal speeches filled with heartfelt words, deep love, and sincere promises.",
    images: [`${SITE_URL}/og/emotional-proposal-speeches.jpg`],
  },
  other: {
    "theme-color": "#ec4899",
  },
};

function buildSchema() {
  const articleSchema = {
    "@type": "Article",
    headline: "75 Emotional Proposal Speeches That Will Touch Their Heart",
    description:
      "Discover 75 emotional proposal speeches filled with heartfelt words, deep love, unforgettable memories, and sincere promises. Find the perfect proposal speech to express your feelings and create a moment your partner will remember forever.",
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
    datePublished: "2026-01-20",
    dateModified: "2026-08-02",
    mainEntityOfPage: PAGE_URL,
    wordCount: 4000,
    timeRequired: "PT12M",
    articleSection: "Proposal Speeches",
    inLanguage: "en-US",
    isAccessibleForFree: true,
  };

  const webPageSchema = {
    "@type": "WebPage",
    "@id": PAGE_URL,
    url: PAGE_URL,
    name: "75 Emotional Proposal Speeches (2026) That Will Touch Their Heart | LoveVerse",
    description:
      "Discover 75 emotional proposal speeches filled with heartfelt words, deep love, unforgettable memories, and sincere promises. Find the perfect proposal speech to express your feelings and create a moment your partner will remember forever.",
    isPartOf: {
      "@type": "WebSite",
      name: "LoveVerse",
      url: SITE_URL,
    },
    about: {
      "@type": "Thing",
      name: "Emotional Proposal Speeches",
    },
    mainEntity: {
      "@type": "Article",
      headline: "75 Emotional Proposal Speeches That Will Touch Their Heart",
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
      { "@type": "ListItem", position: 3, name: "Emotional Proposal Speeches", item: PAGE_URL },
    ],
  };

  const itemListSchema = {
    "@type": "ItemList",
    name: "75 Emotional Proposal Speeches",
    numberOfItems: totalEmotionalSpeeches,
    itemListElement: emotionalProposalSpeeches.map((speech, index) => ({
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
      <EmotionalProposalSpeechesPage />
    </>
  );
}