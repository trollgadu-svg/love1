import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "500+ Funny Anniversary Quotes | LoveVerse",
  description: "Discover funny anniversary quotes, hilarious marriage sayings, humorous love messages and witty anniversary captions for couples who love to laugh together.",
  keywords: [
    "funny anniversary quotes",
    "hilarious marriage quotes",
    "humorous anniversary wishes",
    "funny marriage sayings",
    "witty anniversary captions",
    "funny couple quotes",
    "silly anniversary messages",
    "humorous love quotes",
    "funny husband wife quotes",
    "anniversary jokes",
  ],
  alternates: {
    canonical: "https://myloveverse.com/quotes/funny-anniversary-quotes",
  },
  openGraph: {
    title: "500+ Funny Anniversary Quotes | LoveVerse",
    description: "Funny anniversary quotes, hilarious marriage sayings, humorous love messages and witty anniversary captions for couples who love to laugh together.",
    url: "https://myloveverse.com/quotes/funny-anniversary-quotes",
    siteName: "LoveVerse",
    images: [
      {
        url: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: "Funny Anniversary Quotes by LoveVerse",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "500+ Funny Anniversary Quotes | LoveVerse",
    description: "Funny anniversary quotes, hilarious marriage sayings, humorous love messages and witty anniversary captions.",
    images: [
      "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1200&h=630&fit=crop",
    ],
  },
};

export default function Page() {
  redirect("/quotes/funny-anniversary-quotes/1");
}