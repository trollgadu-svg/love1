import TravelCategoryPage from "@/components/travel/TravelCategoryPage";

import {
  honeymoonDestinations,
} from "@/data/travel/honeymoonDestinations"
import { getSEOTitle } from '@/lib/seo-utils';

const optimizedTitle = getSEOTitle(__filename);

export const metadata = {
  title: optimizedTitle || "Dream Honeymoon Destinations | Best Locations | LoveVerse",

  description:
    "Discover luxury honeymoon destinations, romantic escapes, beach resorts and unforgettable journeys for newlyweds.",

  
    openGraph: {
      title: "Dream Honeymoon Destinations | Best Locations | LoveVerse",
      description: "Discover luxury honeymoon destinations, romantic escapes, beach resorts and unforgettable journeys for newlyweds.",
      url: "https://www.myloveverse.com/travel/honeymoon-destinations",
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: "/og/loveverse-og.jpg",
          width: 1200,
          height: 630,
          alt: "Dream Honeymoon Destinations | Best Locations | LoveVerse",
        },
      ],
    },

  twitter: {
    card: "summary_large_image",

    title: "Dream Honeymoon Destinations | Best Locations | LoveVerse",

    description:
      "Luxury honeymoon guides and romantic travel inspiration.",

    images: [
      "/travel/honeymoon-destinations-cover.jpg",
    ],
  },
  alternates: {
    canonical: "https://www.myloveverse.com/travel/honeymoon-destinations",
  },
};

export default function Page() {
  return (
    <TravelCategoryPage
      title="Dream Honeymoon Destinations"
      description="
      Discover breathtaking beaches,
      luxury resorts, private villas and
      unforgettable honeymoon experiences
      designed for newlyweds around the world.
      "
      destinations={honeymoonDestinations}
    />
  );
}
