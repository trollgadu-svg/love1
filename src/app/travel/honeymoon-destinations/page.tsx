import TravelCategoryPage from "@/components/travel/TravelCategoryPage";

import {
  honeymoonDestinations,
} from "@/data/travel/honeymoonDestinations";

export const metadata = {
  title:
    "Dream Honeymoon Destinations | LoveVerse",

  description:
    "Discover luxury honeymoon destinations, romantic escapes, beach resorts and unforgettable journeys for newlyweds.",

  openGraph: {
    title:
      "Dream Honeymoon Destinations | LoveVerse",

    description:
      "Explore the world's most romantic honeymoon destinations.",

    images: [
      {
        url: "https://myloveverse.com/travel/honeymoon-destinations",
        width: 1200,
        height: 630,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Dream Honeymoon Destinations | LoveVerse",

    description:
      "Luxury honeymoon guides and romantic travel inspiration.",

    images: [
      "/travel/honeymoon-cover.jpg",
    ],
  },
  alternates: {
    canonical: "https://myloveverse.com/travel/honeymoon-destinations",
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
