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
  metadataBase: new URL("https://myloveverse.com"),
  title: {
    default: "LoveVerse | Love Surprises, Relationship Advice & Proposal Ideas",
    template: "%s | LoveVerse",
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Toaster position="top-center" />
      </body>
    </html>
  );
}