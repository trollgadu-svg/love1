import type { Metadata, Viewport } from "next";

import "./globals.css";

import { Toaster } from "react-hot-toast";

import {
  Poppins,
  Playfair_Display,
} from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/landing/Footer";

/* PREMIUM FONTS */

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
  metadataBase: new URL("https://myloveverse.com"),
  title: {
    default: "LoveVerse |Love Surprises, Relationship Advice & Proposal Ideas",
    template: "%s | LoveVerse",
  },
  description:
    "Discover romantic proposal ideas, love games, relationship tests, date ideas, gifts, quotes, travel inspiration and unforgettable experiences for couples.",
  applicationName: "LoveVerse",
  creator: "LoveVerse",
  publisher: "LoveVerse",
  authors: [
    {
      name: "LoveVerse Editorial Team",
      url: "https://myloveverse.com/about",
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
    url: "https://myloveverse.com",
    type: "website",
    locale: "en_US",
    siteName: "LoveVerse",
    title: "LoveVerse |Love Surprises, Relationship Advice & Proposal Ideas",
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
    title: "LoveVerse - Romantic Love Experiences & Proposal Ideas",
    description:
      "Create unforgettable romantic proposals, surprise pages, love letters, and discover curated date ideas, gifts, quotes, and travel destinations for couples.",
    images: ["/og/loveverse-og.jpg"],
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

verification: {
  google: "G-EHG2B1TK40",
},

  manifest: "/site.webmanifest",

  // alternates.canonical removed - each page must self-canonicalize
  // Pages that don't specify alternates.canonical will use metadataBase
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ff4d8d" },
    { media: "(prefers-color-scheme: dark)", color: "#ff4d8d" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (

    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >

      <head>
        {/* SCHEMA.ORG STRUCTURED DATA */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "LoveVerse",
              url: "https://myloveverse.com",
              logo: "https://myloveverse.com/LoveVerse.png",
              description: "Discover romantic proposal ideas, love games, relationship tests, date ideas, gifts, quotes, travel inspiration and unforgettable experiences for couples.",
              foundingDate: "2026",
              brand: {
                "@type": "Brand",
                name: "LoveVerse",
                sameAs: [
                  "https://instagram.com/myloveverseofficial",
                ],
              },
              email: "loveverse.support@gmail.com",
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer service",
                availableLanguage: ["English","Telugu","Hindi"],
              },
              sameAs: [
                "https://instagram.com/myloveverseofficial",
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "LoveVerse",
              url: "https://myloveverse.com",
              potentialAction: {
                "@type": "SearchAction",
                target: "https://myloveverse.com/search?q={search_term_string}",
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />

        {/* GOOGLE TAG (gtag.js) */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-EHG2B1TK40"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-EHG2B1TK40');
            `,
          }}
        />
      </head>

      {/* HERE */}
      <body
        className={`
          ${poppins.variable}
          ${playfair.variable}
        `}
      >
        <Navbar/>
        {/* PREMIUM LOVE BACKGROUND */}
        <div className="love-bg" />

        {/* TOASTER */}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              borderRadius: "18px",
              background:
                "rgba(255,255,255,0.88)",

              backdropFilter:
                "blur(18px)",

              color: "#111827",

              border:
                "1px solid rgba(255,105,180,0.12)",

              boxShadow:
                "0 10px 40px rgba(255,105,180,0.12)",
            },
          }}
        />

        {children}

<Footer/>
      </body>

    </html>
  );
}