import type { Metadata } from "next";
import DigitalSurpriseHome from "@/modules/home/surprise/DigitalSurpriseHome";
import { homepageFaqs, occasions } from "@/modules/home/surprise/data";
import { surprisePrices } from "@/lib/surprise-enquiry";

const siteUrl = "https://www.myloveverse.com";
const title = "Digital Surprises | Birthday & Proposal Websites | LoveVerse";
const description = "Create personalized digital surprises for birthdays, anniversaries and love proposals. Explore surprise websites from INR 399, with approximate USD prices.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl), title, description,
  alternates: { canonical: siteUrl },
  keywords: ["digital surprises", "personalized digital surprises", "birthday surprise website", "anniversary surprise website", "love proposal surprise", "digital surprise gift", "online birthday surprise", "personalized surprise website"],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: { title, description, url: siteUrl, siteName: "LoveVerse", type: "website", locale: "en_US", images: [{ url: "/images/surprise-home/birthday-art.png", width: 1536, height: 1024, alt: "LoveVerse personalized digital surprises for birthdays, anniversaries and proposals" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/surprise-home/birthday-art.png"] },
};

export default function HomePage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `${siteUrl}/#webpage`, url: siteUrl, name: title, description, inLanguage: "en", mainEntity: { "@id": `${siteUrl}/#digital-surprises` }, isPartOf: { "@type": "WebSite", name: "LoveVerse", url: siteUrl } },
      { "@type": "Service", "@id": `${siteUrl}/#digital-surprises`, name: "Personalized Digital Surprise Websites", serviceType: "Birthday, anniversary and proposal surprise websites", description, url: siteUrl, provider: { "@type": "Organization", name: "LoveVerse", url: siteUrl }, areaServed: "Worldwide", hasOfferCatalog: { "@type": "OfferCatalog", name: "Digital surprise packages", itemListElement: Object.entries(surprisePrices).map(([name, price]) => ({ "@type": "Offer", priceCurrency: "INR", price, url: `${siteUrl}/#pricing`, itemOffered: { "@type": "Service", name: `${name} digital surprise website` } })) } },
      { "@type": "ItemList", name: "Choose your digital surprise", itemListElement: occasions.map((occasion, index) => ({ "@type": "ListItem", position: index + 1, name: occasion.title, url: siteUrl + occasion.href })) },
      { "@type": "FAQPage", mainEntity: homepageFaqs.map(faq => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
    ],
  };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} /><DigitalSurpriseHome /></>;
}
