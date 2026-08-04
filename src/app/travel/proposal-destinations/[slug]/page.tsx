import { notFound } from "next/navigation";

import { proposalDestinations } from "@/data/travel/proposalDestinations";

import DestinationHero from "@/components/travel/DestinationHero";
import DestinationOverview from "@/components/travel/DestinationOverview";
import DestinationHighlights from "@/components/travel/DestinationHighlights";
import DestinationExperiences from "@/components/travel/DestinationExperiences";
import DestinationHotels from "@/components/travel/DestinationHotels";
import DestinationBudget from "@/components/travel/DestinationBudget";
import DestinationTips from "@/components/travel/DestinationTips";
import RelatedDestinations from "@/components/travel/RelatedDestinations";
import DestinationCTA from "@/components/travel/DestinationCTA";
import DestinationStoryIntro from "@/components/travel/DestinationStoryIntro";
import DestinationQuote from "@/components/travel/DestinationQuote";
import DestinationFAQ from "@/components/travel/DestinationFAQ";
import DestinationGallery from "@/components/travel/DestinationGallery";
import DestinationBestTime from "@/components/travel/DestinationBestTime";
import DestinationRichContent from "@/components/travel/DestinationRichContent";

export async function generateStaticParams() {
  return proposalDestinations.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const destination = proposalDestinations.find(
    (item) => item.slug === slug
  );

  if (!destination) {
    return {};
  }

  const url = `https://www.myloveverse.com/travel/proposal-destinations/${destination.slug}`;

  return {
    title: destination.seoTitle,
    description: destination.seoDescription,

    keywords: [
      destination.title,
      "Proposal Guide",
      "Romantic Proposal Ideas",
      "Best Places To Propose",
      "Proposal Destinations",
      "Engagement Travel",
      "Luxury Proposal",
      "LoveVerse",
    ],

    alternates: {
      canonical: url,
    },

    robots: {
      index: true,
      follow: true,
    },

    openGraph: {
      title: destination.seoTitle,
      description: destination.seoDescription,
      url,
      siteName: "LoveVerse",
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

  const destination = proposalDestinations.find(
    (item) => item.slug === slug
  );

  if (!destination) {
    notFound();
  }

  const relatedDestinations = proposalDestinations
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
  url: `https://www.myloveverse.com/travel/proposal-destinations/${destination.slug}`,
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
      name: "Proposal Destinations",
      item: "https://www.myloveverse.com/travel/proposal-destinations",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: destination.title,
      item: `https://www.myloveverse.com/travel/proposal-destinations/${destination.slug}`,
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

<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(faqSchema),
  }}
/>

<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(breadcrumbSchema),
  }}
/>

      <DestinationHero
        destination={destination}
      />

      <DestinationOverview
        destination={destination}
      />

      <DestinationStoryIntro
        destination={destination}
      />

      <DestinationGallery
        images={destination.gallery || []}
      />

      <DestinationHighlights
        destination={destination}
      />

      <DestinationExperiences
        destination={destination}
      />

      <DestinationHotels
        destination={destination}
      />

      <DestinationBudget
        destination={destination}
      />

      <DestinationBestTime
        destination={destination}
      />

      <DestinationTips
        destination={destination}
      />

      <DestinationFAQ
        faqs={destination.faqs || []}
      />

      <DestinationRichContent
        sections={destination.richContent}
        destination={destination}
      />

      <RelatedDestinations
        destinations={relatedDestinations}
      />

      <DestinationQuote />

      <DestinationCTA />

    </main>
  );
}