import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "Free First Kiss Calculator | Predict Your First Kiss | LoveVerse",

  description:
    "Take our free First Kiss Calculator to predict when your first kiss could happen. Get instant romance insights, chemistry analysis, relationship milestones, and fun personalized predictions in just 3–5 minutes.",

  keywords: [
    "first kiss calculator",
    "first kiss quiz",
    "kiss predictor",
    "first kiss prediction",
    "when will i get my first kiss",
    "when will i have my first kiss quiz",
    "first kiss test",
    "kiss compatibility test",
    "kiss calculator",
    "love kiss quiz",
    "romance calculator",
    "relationship milestone calculator",
    "first kiss compatibility",
    "relationship milestone quiz",
    "romantic compatibility",
    "chemistry calculator",
    "dating quiz",
    "relationship quiz",
    "romance prediction",
    "love prediction",
    "first date quiz",
    "dating compatibility",
    "online kiss calculator",
    "free first kiss quiz",
    "relationship chemistry",
  ],

  authors: [
    {
      name: "LoveVerse Editorial Team",
    },
  ],

  creator: "LoveVerse",

  publisher: "LoveVerse",

  applicationName: "LoveVerse",

  category: "Relationship Tools",

  alternates: {
    canonical:
      "https://myloveverse.com/love-tools/first-kiss-calculator",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },

  openGraph: {
    title:
      "Free First Kiss Calculator | LoveVerse",

    description:
      "Predict when your first kiss could happen with our free First Kiss Calculator. Get instant romance insights and personalized compatibility results.",

    url:
      "https://myloveverse.com/love-tools/first-kiss-calculator",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/og/love-tools.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse First Kiss Calculator showing personalized romance prediction results",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Free First Kiss Calculator | LoveVerse",

    description:
      "Discover when your first kiss could happen with our free First Kiss Calculator and instant personalized romance insights.",

    images: ["/og/love-tools.jpg"],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}