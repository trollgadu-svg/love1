import { notFound } from "next/navigation";

import { romanticDestinations } from "@/data/travel/romanticDestinations";

import DestinationHero from "@/components/travel/DestinationHero";
import DestinationOverview from "@/components/travel/DestinationOverview";
import DestinationHighlights from "@/components/travel/DestinationHighlights";
import DestinationExperiences from "@/components/travel/DestinationExperiences";
import DestinationHotels from "@/components/travel/DestinationHotels";
import DestinationBudget from "@/components/travel/DestinationBudget";
import DestinationTips from "@/components/travel/DestinationTips";
import RelatedDestinations from "@/components/travel/RelatedDestinations";
import DestinationCTA from "@/components/travel/DestinationCTA";
import DestinationQuote from "@/components/travel/DestinationQuote";
import DestinationStoryIntro from "@/components/travel/DestinationStoryIntro";
import DestinationFAQ from "@/components/travel/DestinationFAQ";
import DestinationBestTime from "@/components/travel/DestinationBestTime";
import DestinationGallery from "@/components/travel/DestinationGallery";
import DestinationRichContent from "@/components/travel/DestinationRichContent";

// ── Build-time Map for O(1) lookups ──────────────────────────────
const destinationMap = new Map(
  romanticDestinations
    .filter((item) => item.category === "romantic-destination")
    .map((item) => [item.slug, item])
);

export async function generateStaticParams() {
  return Array.from(destinationMap.keys()).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const destination = destinationMap.get(slug);

  if (!destination) {
    return {};
  }

  const url = `https://www.myloveverse.com/travel/romantic-destinations/${destination.slug}`;

return {
  title: destination.seoTitle,
  description: destination.seoDescription,

  keywords: [
    destination.title,
    "Romantic Destinations",
    "Romantic Travel",
    "Couple Travel",
    "Romantic Getaways",
    "Best Romantic Places",
    "Travel For Couples",
    "LoveVerse",
  ],

  alternates: {
    canonical: url,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    title: destination.seoTitle,
    description: destination.seoDescription,
    url,
    siteName: "LoveVerse",
    locale: "en_US",
    type: "article",

    images: [
      {
        url: destination.image,
        width: 1200,
        height: 630,
        alt: destination.title,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: destination.seoTitle,
    description: destination.seoDescription,
    images: [destination.image],
  },
};
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // O(1) lookup via Map
  const destination = destinationMap.get(slug);

  if (!destination) {
    notFound();
  }

  // ── Related Destinations (filtered once) ────────────────────────
  const relatedDestinations = romanticDestinations
    .filter(
  (item) =>
    item.country === destination.country ||
    item.romanceScore >= 9
)
.slice(0, 3);

    const schema = {
  "@context": "https://schema.org",
  "@type": "TravelGuide",
  name: destination.title,
  description: destination.seoDescription,
  image: destination.image,
  url: `https://www.myloveverse.com/travel/romantic-destinations/${destination.slug}`,
  author: {
    "@type": "Organization",
    name: "LoveVerse",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: (destination.faqs || []).map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.myloveverse.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Romantic Destinations",
      item: "https://www.myloveverse.com/travel/romantic-destinations",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: destination.title,
      item: `https://www.myloveverse.com/travel/romantic-destinations/${destination.slug}`,
    },
  ],
};

  return (
    <main className="bg-[#fff8fb] min-h-screen">

      <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(schema),
  }}
/>

{(destination.faqs?.length ?? 0) > 0 ? (
  <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(faqSchema),
  }}
  />
) : null}

<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(breadcrumbSchema),
  }}
/>

      {/* HERO */}
      <DestinationHero
        destination={destination}
      />

      {/* OVERVIEW */}
      <DestinationOverview
        destination={destination}
      />

      <DestinationStoryIntro
        destination={destination}
      />

      <DestinationGallery images={destination.gallery || []} />

      <DestinationHighlights
  destination={destination}
/>

      {/* EXPERIENCES */}
      <DestinationExperiences
        destination={destination}
      />

      {/* HOTELS */}
      <DestinationHotels
        destination={destination}
      />

      {/* BUDGET */}
      <DestinationBudget
        destination={destination}
      />

      <DestinationBestTime destination={destination} />

      {/* TRAVEL TIPS */}
      <DestinationTips
        destination={destination}
      />

      <DestinationFAQ faqs={destination.faqs || []} />

      <DestinationRichContent
        sections={destination.richContent}
        destination={destination}
      />
      
      {/* RELATED DESTINATIONS */}
      <RelatedDestinations
        destinations={relatedDestinations}
      />


<DestinationQuote />

      {/* CTA */}
      <DestinationCTA />

    </main>
  );
}