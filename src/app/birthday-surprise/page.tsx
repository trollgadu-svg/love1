import type { Metadata } from "next";
import Hero from "@/components/birthday-surprise/Hero";
import Story from "@/components/birthday-surprise/Story";
import Demo from "@/components/birthday-surprise/Demo";
import Features from "@/components/birthday-surprise/Features";
import Packages from "@/components/birthday-surprise/Packages";
import Preview from "@/components/birthday-surprise/Preview";
import HowItWorks from "@/components/birthday-surprise/HowItWorks";
import Showcase from "@/components/birthday-surprise/Showcase";
import Trust from "@/components/birthday-surprise/Trust";
import Testimonials from "@/components/birthday-surprise/Testimonials";
import FAQ from "@/components/birthday-surprise/FAQ";
import CTA from "@/components/birthday-surprise/CTA";

const BASE_URL = "https://www.myloveverse.com";

export const metadata: Metadata = {
  title: "Digital Birthday Surprise Website | Create a Personalized Online Birthday Surprise",
  description:
    "Create an unforgettable digital birthday surprise website for your boyfriend, girlfriend, husband, wife, or best friend. Personalized online birthday surprise with countdown, photo gallery, love letter, music, video, and confetti. Premium birthday surprise website built with love.",
  keywords: [
    "digital birthday surprise",
    "online birthday surprise",
    "birthday surprise website",
    "personalized birthday surprise",
    "virtual birthday surprise",
    "premium birthday surprise",
    "create birthday surprise",
    "best birthday surprise website",
    "birthday surprise for boyfriend",
    "birthday surprise for girlfriend",
    "birthday surprise for husband",
    "birthday surprise for wife",
    "birthday surprise for best friend",
    "birthday surprise for parents",
    "birthday surprise for sister",
    "birthday surprise for brother",
    "online birthday gift",
    "virtual birthday gift",
    "birthday website",
    "surprise birthday page",
  ],
  alternates: {
    canonical: `${BASE_URL}/birthday-surprise`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    url: `${BASE_URL}/birthday-surprise`,
    type: "website",
    locale: "en_US",
    siteName: "LoveVerse",
    title: "Digital Birthday Surprise Website | Create an Unforgettable Online Birthday Surprise",
    description:
      "Create a personalized digital birthday surprise website with countdown, photo gallery, love letter, music, video, and confetti. The most premium online birthday surprise experience.",
    images: [
      {
        url: "/og/loveverse-og.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse - Digital Birthday Surprise Website",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Birthday Surprise Website | LoveVerse",
    description:
      "Create a personalized digital birthday surprise website with countdown, photo gallery, love letter, music, video, and confetti. The most premium online birthday surprise experience.",
    images: ["/og/loveverse-og.jpg"],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is a digital birthday surprise website?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A digital birthday surprise website is a personalized online experience you create for someone special. It includes a countdown timer, photo gallery, memory timeline, love letter, music, video messages, and confetti — all delivered through a beautiful private link on their birthday.",
      },
    },
    {
      "@type": "Question",
      name: "How do I create an online birthday surprise?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Creating an online birthday surprise with LoveVerse is simple. Choose a package, customize your surprise with photos, messages, music, and videos, review your creation, and send the private link to your loved one on their special day.",
      },
    },
    {
      "@type": "Question",
      name: "Can I make a birthday surprise website for my boyfriend or girlfriend?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Absolutely. Our personalized birthday surprise websites are perfect for boyfriends, girlfriends, husbands, wives, best friends, parents, sisters, and brothers. You can tailor every detail to your relationship and their personality.",
      },
    },
    {
      "@type": "Question",
      name: "How long does it take to create a virtual birthday surprise?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most customers create their digital birthday surprise in under 30 minutes. Our intuitive builder lets you upload photos, write messages, add music, and customize themes quickly. Instant delivery means your surprise is ready as soon as you finish.",
      },
    },
    {
      "@type": "Question",
      name: "Can I add my own photos and videos to the birthday surprise?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Every package includes a photo gallery with unlimited photos on Premium and Luxury plans. You can also add video messages, a memory timeline, and a personal birthday letter to make the experience truly unforgettable.",
      },
    },
    {
      "@type": "Question",
      name: "Is the birthday surprise website private and secure?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Your birthday surprise website is protected with password protection and a secret link that only you and your loved one can access. Your photos and messages are stored securely with cloud backup.",
      },
    },
    {
      "@type": "Question",
      name: "Can I use a custom domain for the birthday surprise?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, the Luxury package includes a custom domain so you can create a truly premium experience like yourlovedone.loveverse.com or your own domain name.",
      },
    },
    {
      "@type": "Question",
      name: "What features are included in a premium birthday surprise?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Premium birthday surprises include a live countdown timer, unlimited photo gallery, memory timeline, birthday love letter, music player, video messages, guest wishes, confetti effects, theme selection, and mobile optimization.",
      },
    },
    {
      "@type": "Question",
      name: "Can I add music to the birthday surprise website?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. You can add your special song or a curated romantic playlist to the birthday surprise. The music player is beautifully integrated and starts playing when your loved one opens the surprise.",
      },
    },
    {
      "@type": "Question",
      name: "How do I send the birthday surprise to my loved one?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Once your surprise is ready, you'll receive a private secret link. You can share it via WhatsApp, SMS, email, or any messaging app. The link opens a stunning animated experience on any device.",
      },
    },
    {
      "@type": "Question",
      name: "Is the birthday surprise mobile friendly?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Every birthday surprise website is fully optimized for mobile, tablet, and desktop. Your loved one will enjoy the same premium experience whether they open it on their phone or computer.",
      },
    },
    {
      "@type": "Question",
      name: "Can I add a countdown to the birthday surprise?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. A beautiful animated countdown timer is included in all packages. It counts down to the exact moment of their birthday, building anticipation and excitement before the surprise reveals itself.",
      },
    },
    {
      "@type": "Question",
      name: "What is the best birthday surprise website?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "LoveVerse is the best birthday surprise website because it combines premium design, emotional storytelling, and powerful personalization. Our digital birthday surprises feel like a luxury experience, not a template.",
      },
    },
    {
      "@type": "Question",
      name: "Can I create a birthday surprise for a long-distance relationship?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Our virtual birthday surprises are perfect for long-distance relationships. Even if you're miles apart, your loved one will feel your presence through the personalized photos, messages, and video surprises.",
      },
    },
    {
      "@type": "Question",
      name: "How much does a digital birthday surprise cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our packages start at an affordable price for the Basic plan, with Premium and Luxury options offering more features. Every package includes instant delivery, secure hosting, and lifetime access to your surprise.",
      },
    },
  ],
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
      name: "Digital Birthday Surprise",
      item: `${BASE_URL}/birthday-surprise`,
    },
  ],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Digital Birthday Surprise Website",
  serviceType: "Personalized Birthday Surprise",
  description:
    "Create a personalized digital birthday surprise website with countdown, photo gallery, memory timeline, love letter, music, video, and confetti. Premium online birthday surprise experience for your loved ones.",
  provider: {
    "@type": "Organization",
    name: "LoveVerse",
    url: BASE_URL,
  },
  areaServed: "Worldwide",
  audience: {
    "@type": "Audience",
    audienceType: "Couples and loved ones",
  },
  offers: {
    "@type": "Offer",
    priceCurrency: "USD",
    price: "9.99",
    description: "Basic digital birthday surprise package",
  },
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Digital Birthday Surprise Website | LoveVerse",
  url: `${BASE_URL}/birthday-surprise`,
  description:
    "Create an unforgettable digital birthday surprise website for your loved one. Personalized online birthday surprise with countdown, gallery, love letter, music, and confetti.",
  inLanguage: "en",
  isPartOf: {
    "@type": "WebSite",
    name: "LoveVerse",
    url: BASE_URL,
  },
  about: {
    "@type": "Thing",
    name: "Digital Birthday Surprise",
  },
};

function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function BirthdaySurprisePage() {
  return (
    <>
      <JsonLdScript data={faqSchema} />
      <JsonLdScript data={breadcrumbSchema} />
      <JsonLdScript data={serviceSchema} />
      <JsonLdScript data={webPageSchema} />
      <main className="overflow-x-clip bg-[#0B0710] text-white">
        <Hero />
        <Story />
        <Demo />
        <Features />
        <Packages />
        <Preview />
        <HowItWorks />
        <Showcase />
        <Trust />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
    </>
  );
}