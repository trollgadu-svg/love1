import type { Metadata } from "next";
import LoveLettersCategoryPage from "@/components/loveLetters/LoveLettersCategoryPage";
export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),

  title: "40+ Love Letters for Wife (Deep, Romantic Letter to My Wife) | LoveVerse",

  description:
    "40+ heartfelt love letters for your wife — deep, romantic letter examples and ready-to-copy templates to say what she means to you, today and always.",

  keywords: [
    "love letters for wife",
    "love letter for wife",
    "romantic love letter for wife",
    "heart touching love letter for wife",
    "emotional love letter for wife",
    "deep love letter for wife",
    "sweet love letter for wife",
    "love message for wife",
    "romantic message for wife",
    "letter to my wife",
    "heartfelt letter for wife",
    "appreciation letter for wife",
    "thank you letter for wife",
    "love note for wife",
    "love letter examples",
    "love letter template",
    "husband to wife love letter",
    "romantic wife messages",
    "marriage love letter",
    "emotional messages for wife",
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
      "https://www.myloveverse.com/love-letters/love-letters-for-wife",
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
      "40+ Love Letters for Wife (Deep, Romantic Letter to My Wife) | LoveVerse",

    description:
      "40+ heartfelt love letters for your wife — deep, romantic letter examples and ready-to-copy templates to say what she means to you, today and always.",

    url:
      "https://www.myloveverse.com/love-letters/love-letters-for-wife",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "article",

    images: [
      {
        url: "/og/love-letters-for-wife.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Love Letters for Wife Collection",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "40+ Love Letters for Wife (Deep, Romantic Letter to My Wife) | LoveVerse",

    description:
      "40+ heartfelt love letters for your wife — deep, romantic letter examples and ready-to-copy templates to say what she means to you, today and always.",

    images: ["/og/love-letters-for-wife.jpg"],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function Page() {
  return <LoveLettersCategoryPage slug="love-letters-for-wife" />;
}