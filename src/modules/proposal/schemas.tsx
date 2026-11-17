import { surprisePrices } from "@/lib/surprise-enquiry";
import {
  faqItems,
  BASE_URL,
  PROPOSAL_URL,
  INSTAGRAM_URL,
  INTERNAL_LINKS,
} from "./constants";

function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "LoveVerse",
  url: BASE_URL,
  logo: `${BASE_URL}/og/loveverse-og.jpg`,
  sameAs: [
    INSTAGRAM_URL,
    "https://pinterest.com/myloveverseofficial",
    "https://facebook.com/myloveverse",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "LoveVerse",
  url: BASE_URL,
  description:
    "LoveVerse creates personalized digital proposal surprise websites, anniversary surprises, and romantic experiences for couples worldwide.",

};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Digital Proposal Surprise Website",
  serviceType: "Personalized Marriage Proposal",
  description:
    "Create a personalized digital proposal surprise website with cinematic experiences, photo memories, a love letter, music, and the question itself. Private, shareable, and mobile-optimized.",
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
      url: `${PROPOSAL_URL}#pricing`,
      itemOffered: { "@type": "Service", name: `${name} digital surprise website` },
    })),
  },
  areaServed: "Worldwide",
  audience: {
    "@type": "Audience",
    audienceType: "Couples planning a marriage proposal",
  },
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
      name: "Proposal Surprise",
      item: PROPOSAL_URL,
    },
  ],
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Proposal Surprise Website | Create a Digital Marriage Proposal",
  url: PROPOSAL_URL,
  description:
    "Create a personalized online proposal surprise for your partner — three cinematic experiences, your photos, your words, your song, and the question itself. Private and shareable.",
  inLanguage: "en",
  isPartOf: {
    "@type": "WebSite",
    name: "LoveVerse",
    url: BASE_URL,
  },
  about: {
    "@type": "Thing",
    name: "Digital Proposal Surprise",
  },
  relatedLink: [
    INTERNAL_LINKS.birthdaySurprise,
    INTERNAL_LINKS.anniversarySurprise,
    INTERNAL_LINKS.loveLetters,
  ],
};

export default function Schema() {
  return (
    <>
      <JsonLdScript data={organizationSchema} />
      <JsonLdScript data={websiteSchema} />
      <JsonLdScript data={serviceSchema} />
      <JsonLdScript data={faqSchema} />
      <JsonLdScript data={breadcrumbSchema} />
      <JsonLdScript data={webPageSchema} />
    </>
  );
}
