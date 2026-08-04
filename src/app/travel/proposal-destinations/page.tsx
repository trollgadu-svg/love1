import TravelCategoryPage from "@/components/travel/TravelCategoryPage";

import {
  proposalDestinations,
} from "@/data/travel/proposalDestinations"
import { getSEOTitle } from '@/lib/seo-utils';

const optimizedTitle = getSEOTitle(__filename);

export const metadata = {
  title: optimizedTitle || "Best Destination Proposal Ideas (2026) | Exotic Locations | LoveVerse",

  description:
    "Discover the world's most romantic proposal destinations. Explore Paris, Santorini, Maldives, Bali, Kashmir, Udaipur, Ooty and unforgettable places to plan the perfect proposal.",

  keywords: [
    "proposal destinations",
    "best proposal places",
    "romantic proposal locations",
    "where to propose",
    "proposal travel destinations",
    "proposal spots",
    "engagement destinations",
    "best places to propose",
  ],

  
    openGraph: {
      title: "Best Destination Proposal Ideas (2026) | Exotic Locations | LoveVerse",
      description: "Discover the world",
      url: "https://www.myloveverse.com/travel/proposal-destinations",
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: "/og/loveverse-og.jpg",
          width: 1200,
          height: 630,
          alt: "Best Destination Proposal Ideas (2026) | Exotic Locations | LoveVerse",
        },
      ],
    },

  twitter: {
    card: "summary_large_image",

    title: "Best Destination Proposal Ideas (2026) | Exotic Locations | LoveVerse",

    description:
      "Discover the world's most romantic proposal destinations and engagement locations.",

    images: [
      "/travel/proposal-destinations-cover.jpg",
    ],
  },

  alternates: {
    canonical:
      "https://www.myloveverse.com/travel/proposal-destinations",
  },
};

export default function Page() {
  return (
    <TravelCategoryPage
      title="Proposal Destinations"

      description="
      Discover breathtaking proposal destinations,
      luxury engagement locations, romantic beaches,
      mountain escapes and unforgettable places to
      ask the most important question of your life.
      "

      destinations={proposalDestinations}
    />
  );
}