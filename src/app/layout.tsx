import type { Metadata } from "next";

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
    default: "LoveVerse - Create Romantic Proposals, Love Letters & Surprises Online",
    template: "%s | LoveVerse - Romantic Love Experiences",
  },
  description:
    "Create beautiful romantic proposal pages, love messages, anniversary surprises, yes/no proposal pages, and magical relationship memories. Discover love calculator, romantic quotes, date ideas, gift guides, and proposal inspiration for couples.",
  
  icons: {
    icon: "/LoveVerse.png",
    shortcut: "/LoveVerse.png",
    apple: "/LoveVerse.png",
  },

  keywords: [
    "romantic proposal ideas",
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
    type: "website",
    locale: "en_US",
    siteName: "LoveVerse",
    title: "LoveVerse - Romantic Love Experiences & Proposal Ideas",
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
    google: "google-site-verification-code",
  },

  alternates: {
    canonical: "https://myloveverse.com",
  },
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
              description: "Create beautiful romantic proposal pages, love messages, anniversary surprises, and magical relationship memories.",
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
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: "https://myloveverse.com/search?q={search_term_string}",
                },
                "query-input": "required name=search_term_string",
              },
            }),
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

        {/* APP */}
        {children}

<Footer/>
      </body>

    </html>
  );
}