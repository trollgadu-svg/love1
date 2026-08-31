import { BASE_URL, CREATE_SURPRISE_URL, INSTAGRAM_URL } from "./data/config";
import { faqItems } from "./data/faqs";

function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Create Your Surprise | LoveVerse",
  url: CREATE_SURPRISE_URL,
  description:
    "Create a personalized digital surprise for someone you love. Choose from birthday, anniversary or proposal experiences — add your photos, words and music, and share a private link.",
  inLanguage: "en",
  isPartOf: {
    "@type": "WebSite",
    name: "LoveVerse",
    url: BASE_URL,
  },
  about: {
    "@type": "Service",
    name: "Personalized Digital Surprise Experiences",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Personalized Digital Surprise Experience",
  serviceType: "Digital Surprise Creation",
  description:
    "Create a private, personalized digital surprise for a loved one — birthday countdown and celebration, anniversary memory timeline, or a cinematic proposal — built from your own photos, words and music, delivered as a private link.",
  provider: {
    "@type": "Organization",
    name: "LoveVerse",
    url: BASE_URL,
    sameAs: [INSTAGRAM_URL],
  },
  areaServed: "Worldwide",
  audience: {
    "@type": "Audience",
    audienceType: "Couples and loved ones",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "LoveVerse Surprise Plans",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Essential Surprise" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Premium Surprise" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Signature Surprise" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Custom Surprise" },
      },
    ],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: BASE_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Create Your Surprise",
      item: CREATE_SURPRISE_URL,
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function Schema() {
  return (
    <>
      <JsonLdScript data={webPageSchema} />
      <JsonLdScript data={serviceSchema} />
      <JsonLdScript data={breadcrumbSchema} />
      <JsonLdScript data={faqSchema} />
    </>
  );
}