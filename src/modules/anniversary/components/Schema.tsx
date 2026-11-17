import { surprisePrices } from "@/lib/surprise-enquiry";
import { faqItems } from "../data/faqs";
import { BASE_URL, ANNI_URL } from "../data/config";

// Organization schema is already provided by the global layout's GlobalSchemas,
// so we reuse that and avoid duplicating it here.

function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Personalized Digital Anniversary Surprise",
  serviceType: "Anniversary Surprise Website",
  description:
    "Create a personalized digital anniversary surprise website with photo memories, a relationship timeline, love letter, your song, videos, and a countdown. A private, cinematic anniversary surprise your partner can open and revisit.",
  provider: {
    "@type": "Organization",
    name: "LoveVerse",
    url: BASE_URL,
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Digital surprise website packages",
    itemListElement: Object.entries(surprisePrices).map(([name, price]) => ({
      "@type": "Offer", priceCurrency: "INR", price,
      url: `${ANNI_URL}#pricing`,
      itemOffered: { "@type": "Service", name: `${name} digital surprise website` },
    })),
  },
  areaServed: "Worldwide",
  audience: {
    "@type": "Audience",
    audienceType: "Couples celebrating anniversaries",
  },
  category: "Anniversary Gift",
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
      name: "Anniversary Surprise",
      item: ANNI_URL,
    },
  ],
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Anniversary Surprise Website | Create a Digital Anniversary Surprise",
  url: ANNI_URL,
  description:
    "Create a personalized digital anniversary surprise for your partner. Turn your memories, photos and love story into a private, cinematic online anniversary surprise.",
  inLanguage: "en",
  isPartOf: {
    "@type": "WebSite",
    name: "LoveVerse",
    url: BASE_URL,
  },
  about: {
    "@type": "Thing",
    name: "Digital Anniversary Surprise",
  },
};

export default function Schema() {
  return (
    <>
      <JsonLdScript data={serviceSchema} />
      <JsonLdScript data={faqSchema} />
      <JsonLdScript data={breadcrumbSchema} />
      <JsonLdScript data={webPageSchema} />
    </>
  );
}