import { faqItems, BASE_URL, ANNI_URL } from "./constants";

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
  sameAs: ["https://instagram.com/YOUR_INSTAGRAM_USERNAME"],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Digital Anniversary Surprise Website",
  serviceType: "Personalized Anniversary Surprise",
  description:
    "Create a personalized digital anniversary surprise website with countdown, photo gallery, memory timeline, love letter, music, video, and fireworks. Premium online anniversary surprise experience for couples.",
  provider: {
    "@type": "Organization",
    name: "LoveVerse",
    url: BASE_URL,
  },
  areaServed: "Worldwide",
  audience: {
    "@type": "Audience",
    audienceType: "Couples celebrating anniversaries",
  },
  offers: {
    "@type": "Offer",
    priceCurrency: "INR",
    price: "999",
    description: "Starter digital anniversary surprise package",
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
      name: "Anniversary Surprise",
      item: ANNI_URL,
    },
  ],
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Anniversary Surprise Website | LoveVerse",
  url: ANNI_URL,
  description:
    "Create an unforgettable digital anniversary surprise website for your partner. Personalized online anniversary surprise with countdown, gallery, love letter, music, and fireworks.",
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
      <JsonLdScript data={organizationSchema} />
      <JsonLdScript data={serviceSchema} />
      <JsonLdScript data={faqSchema} />
      <JsonLdScript data={breadcrumbSchema} />
      <JsonLdScript data={webPageSchema} />
    </>
  );
}