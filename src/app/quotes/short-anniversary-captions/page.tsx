import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title: "500+ Short Anniversary Captions | LoveVerse",

  description:
    "Browse 500+ short anniversary captions, romantic love captions, sweet anniversary wishes, Instagram captions, and heartfelt messages for every milestone.",

  alternates: {
    canonical:
      "https://myloveverse.com/quotes/short-anniversary-captions",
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
      "500+ Short Anniversary Captions | LoveVerse",

    description:
      "Discover 500+ short anniversary captions, romantic love sayings, cute Instagram captions, and heartfelt anniversary wishes.",

    url:
      "https://myloveverse.com/quotes/short-anniversary-captions",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "https://myloveverse.com/images/short-anniversary-captions-og.jpg",
        width: 1200,
        height: 630,
        alt: "500+ Short Anniversary Captions | LoveVerse",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "500+ Short Anniversary Captions | LoveVerse",

    description:
      "Find romantic short anniversary captions, Instagram captions, and sweet anniversary wishes for every celebration.",

    images: [
      "https://myloveverse.com/images/short-anniversary-captions-og.jpg",
    ],
  },
};

export default function Page() {
  redirect("/quotes/short-anniversary-captions/1");
}