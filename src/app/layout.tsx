import type { Metadata, Viewport } from "next";

import "./globals.css";

import { Toaster } from "react-hot-toast";
import { SkipLink } from "./skip-link";
import Script from "next/script";

import {
  Poppins,
  Playfair_Display,
} from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/landing/Footer";

/* PREMIUM FONTS */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#8B1538",
};

const poppins = Poppins({
  subsets: ["latin"],
  weight: [
    "400",
    "500",
    "600",
    "700",
    "800",
    "900",
  ],
  variable: "--font-poppins",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: [
    "600",
    "700",
    "800",
    "900",
  ],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  other: {
    "Impact-Site-Verification":"7fecbfb3-7d85-4061-9a99-dd1e34d6dddb",
    // Ad network site-verification tag. Renders as
    // <meta name="monetag" content="c1fe0e6db7467588ae3c6660fd3d6bff" /> in <head>.
    // Declared here (root layout) so it is emitted on every route; Next.js merges
    // parent `other` keys into a child page's own `other` object.
    monetag: "c1fe0e6db7467588ae3c6660fd3d6bff",
  },

  title: {
    // `template: "%s"` is an intentional identity no-op, NOT a real template.
    //
    // Most pages in this app already end their own title with "| LoveVerse"
    // (message + quote collection pages, landing pages, etc.). A previous
    // "%s | LoveVerse" template stacked on top of those and produced
    // duplicated brand suffixes such as
    //   "Paragraphs for Girlfriend | LoveVerse | LoveVerse"
    // on ~497 prerendered pages, wasting SERP title space.
    //
    // Next.js only accepts a *string* template (no conditional/function form),
    // and the `TemplateString` type requires `template` to be present whenever
    // `default` is used. Since resolveTitle does `template.replace(/%s/g, title)`,
    // a template of "%s" resolves to the child title unchanged, which removes
    // the duplication while keeping `default` as the fallback for any page
    // that does not define its own title. Branding is owned by each page.
    default: "LoveVerse | Love Surprises, Relationship Advice & Proposal Ideas",
    template: "%s",
  },
  description:
    "Discover romantic proposal ideas, love games, relationship tests, date ideas, gifts, quotes, travel inspiration and unforgettable experiences for couples.",
  applicationName: "LoveVerse",
   robots: {
    index: true,
    follow: true,
  },
  category: "Relationships",
  creator: "LoveVerse",
  publisher: "LoveVerse",
  authors: [
    {
      name: "LoveVerse Editorial Team",
      url: "https://www.myloveverse.com/about",
    },
  ],
  referrer: "origin-when-cross-origin",
  appleWebApp: {
    capable: true,
    title: "LoveVerse",
    statusBarStyle: "default",
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },

  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },

  keywords: [
    "romantic proposal ideas",
    "loveverse",
    "myloveverse",
    "love website",
    "love proposal website",
    "romantic surprise for girlfriend",
    "love calculator",
    "relationship quotes",
    "proposal ideas",
    "anniversary wishes",
    "romantic website",
    "love messages",
    "romantic date ideas",
    "gifts for couples",
    "love stories",
    "romantic destinations",
    "couple games",
    "proposal planner",
    "love letter online",
    "romantic experiences",
  ],

  openGraph: {
    url: "https://www.myloveverse.com",
    type: "website",
    locale: "en_US",
    siteName: "LoveVerse",
    title: "LoveVerse | Love Surprises, Relationship Advice & Proposal Ideas",
    description:
      "Create unforgettable romantic proposals, surprise pages, love letters, and discover curated date ideas, gifts, quotes, and travel destinations for couples.",
    images: [
      {
        url: "/og/loveverse-og.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse - Romantic Love Experiences",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "LoveVerse",
    description:
      "Create unforgettable romantic proposals, surprise pages, love letters, and discover curated date ideas, gifts, quotes, and travel destinations for couples.",
    images: ["/og/loveverse-og.jpg"],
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

function GlobalSchemas() {
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "LoveVerse",
      url: "https://www.myloveverse.com",
      logo: "https://www.myloveverse.com/LoveVerse.png",
      description:
        "Create beautiful romantic proposal pages, love messages, anniversary surprises, and magical relationship memories.",
      sameAs: [
        "https://instagram.com/myloveverseofficial",
        "https://pinterest.com/myloveverseofficial",
        "https://facebook.com/myloveverse",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "LoveVerse",
       alternateName: ["LoveVerse", "MyLoveVerse"],
      url: "https://www.myloveverse.com",
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: "https://www.myloveverse.com/search?q={search_term_string}",
        },
        "query-input": "required name=search_term_string",
      },
    },
  ];

  return (
    <>
      {schemas.map((schema, i) => (
        <JsonLdScript key={`global-schema-${i}`} data={schema} />
      ))}
    </>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased">
      <Script
  async
  src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1455186152565324"
  crossOrigin="anonymous"
/>

<Script
  src="https://quge5.com/88/tag.min.js"
  data-zone="287991"
  strategy="afterInteractive"
  data-cfasync="false"
/>

<SkipLink />
        <GlobalSchemas />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
