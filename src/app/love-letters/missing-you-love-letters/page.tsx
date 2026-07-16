import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title: optimizedTitle || "100+ Best Missing You Love Letters – Express Feelings (2026) | LoveVerse",

  description:
    "Discover 100+ missing you love letters, heartfelt miss you messages, emotional letter examples, and ready-to-copy templates to express how much you miss your girlfriend, boyfriend, wife, husband, or someone special.",

  keywords: [
    "missing you love letters",
    "missing you love letter",
    "miss you love letter",
    "i miss you letter",
    "missing someone letter",
    "love letter when you miss someone",
    "heart touching miss you message",
    "emotional missing you letter",
    "romantic miss you letter",
    "love letter for long distance relationship",
    "missing you message for girlfriend",
    "missing you message for boyfriend",
    "missing you message for wife",
    "missing you message for husband",
    "i miss you love message",
    "love letter examples",
    "love letter template",
    "long distance love letter",
    "thinking of you letter",
    "emotional love messages",
  ],

  authors: [
    {
      name: "LoveVerse Editorial Team",
    },
  ],

  creator: "LoveVerse",

  publisher: "LoveVerse",

  applicationName: "LoveVerse",

  category: "Love Letters",

  alternates: {
    canonical:
      "https://myloveverse.com/love-letters/missing-you-love-letters",
  },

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
    title:
      "100+ Missing You Love Letters – Emotional Messages for Someone You Miss (2026) | LoveVerse",

    description:
      "Read heartfelt missing you love letters, emotional miss you messages, and meaningful letter templates to express your feelings for someone special.",

    url:
      "https://myloveverse.com/love-letters/missing-you-love-letters",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "article",

    images: [
      {
        url: "/og/missing-you-love-letters.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Missing You Love Letters Collection",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "100+ Missing You Love Letters – Emotional Messages for Someone You Miss (2026) | LoveVerse",

    description:
      "Discover heartfelt missing you love letters, emotional messages, and romantic templates to tell someone how much you miss them.",

    images: ["/og/missing-you-love-letters.jpg"],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="missing-you-love-letters" />;
}