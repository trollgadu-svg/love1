import type { Metadata } from "next";
import { getSEOTitle } from '@/lib/seo-utils';
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),

  title:"Good Morning Love Letters For Him & Her | Sweet Morning Love Messages | LoveVerse",

  description:
    "Read beautiful good morning love letters for him and her, plus sweet good morning love messages, romantic morning notes, and heartfelt good morning love letters for your partner.",

  keywords: [
    "good morning love letters",
    "good morning love letter",
    "good morning love letters for him",
    "good morning love letters for her",
    "good morning love letter for him",
    "good morning love letter for her",
    "good morning love letter for boyfriend",
    "good morning love letter for girlfriend",
    "good morning love messages",
    "good morning message for her",
    "good morning message for him",
    "good morning text for her",
    "good morning text for him",
    "sweet morning messages",
    "romantic good morning message",
    "good morning letter to my love",
    "good morning wishes for my love",
    "morning love message",
    "good morning love note",
    "good morning paragraph for my love",
    "beautiful good morning message",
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
      "https://www.myloveverse.com/love-letters/good-morning-love-letters",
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
      "Good Morning Love Letters For Him & Her | Sweet Morning Love Messages | LoveVerse",

    description:
      "Send a heartfelt good morning love letter for him or her with sweet romantic words, morning love messages, and personalized notes to brighten their day.",

    url:
      "https://www.myloveverse.com/love-letters/good-morning-love-letters",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "article",

    images: [
      {
        url: "/og/good-morning-love-letters.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Good Morning Love Letters Collection",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Good Morning Love Letters For Him & Her | Sweet Morning Love Messages | LoveVerse",

    description:
      "Explore good morning love letters for him and her with romantic morning messages, sweet notes, and heartfelt text ideas for your partner.",

    images: ["/og/good-morning-love-letters.jpg"],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="good-morning-love-letters" />;
}