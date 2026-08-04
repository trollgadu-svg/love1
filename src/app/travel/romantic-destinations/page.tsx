import TravelCategoryPage from "@/components/travel/TravelCategoryPage";

import {
  romanticDestinations,
} from "@/data/travel/romanticDestinations"
import { getSEOTitle } from '@/lib/seo-utils';

const optimizedTitle = getSEOTitle(__filename);

export const metadata = {
  title: optimizedTitle || "Best Romantic Destinations (2026) | Couple Travel Guide | LoveVerse",

  description:
    "Discover the world's most romantic destinations for couples. Explore Paris, Santorini, Venice, Bali, Kyoto, Kashmir, Ooty, Udaipur and other unforgettable places for love, proposals, anniversaries and romantic getaways.",

  keywords: [
    "romantic destinations",
    "best romantic destinations",
    "romantic places for couples",
    "couple travel destinations",
    "romantic vacation spots",
    "romantic travel ideas",
    "places for couples",
    "best places for couples",
    "romantic getaways",
    "romantic cities",
  ],

  
    openGraph: {
      title: "Best Romantic Destinations (2026) | Couple Travel Guide | LoveVerse",
      description: "Discover the world",
      url: "https://www.myloveverse.com/travel/romantic-destinations",
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: "/og/loveverse-og.jpg",
          width: 1200,
          height: 630,
          alt: "Best Romantic Destinations (2026) | Couple Travel Guide | LoveVerse",
        },
      ],
    },

  twitter: {
    card: "summary_large_image",

    title: "Best Romantic Destinations (2026) | Couple Travel Guide | LoveVerse",

    description:
      "Discover the world's most romantic destinations and unforgettable experiences for couples.",

    images: [
      "/travel/romantic-destinations-cover.jpg",
    ],
  },

  alternates: {
    canonical:
      "https://www.myloveverse.com/travel/romantic-destinations",
  },
};

export default function Page() {
  return (
    <TravelCategoryPage
      title="Romantic Destinations"

      description="
      Discover the world's most romantic destinations,
      from iconic cities like Paris and Venice to
      breathtaking islands, luxury resorts, mountain
      escapes and unforgettable journeys designed for
      couples, proposals, anniversaries and lifelong
      memories.
      "

      destinations={romanticDestinations}
    />
  );
}