import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Best Valentine's Day Gifts (2026): Unique & Thoughtful Ideas | LoveVerse",
  description:
    'Discover thoughtful Valentine\'s Day gift ideas for 2026, including romantic date-night surprises, meaningful keepsakes, and budget-friendly ideas for the season.',
  keywords: [
    "valentine's day gifts",
    'valentines day gifts',
    "best valentine's day gifts",
    "valentine's day gift ideas",
    'valentines gift ideas',
    "unique valentine's day gifts",
    "thoughtful valentine's day gifts",
    "meaningful valentine's day gifts",
    "romantic valentine's day gifts",
    "valentine's gifts for couples",
    "date night gift ideas",
    'romantic surprise ideas',
    "last minute valentine's gifts",
    "affordable valentine's day gifts",
    "valentine's day gifts on a budget",
  ],
  metadataBase: new URL('https://www.myloveverse.com'),
  alternates: {
    canonical: 'https://www.myloveverse.com/gifts/valentines-day-gifts',
  },
  openGraph: {
    title: "Best Valentine's Day Gifts (2026): Unique & Thoughtful Ideas | LoveVerse",
    description:
      'Explore romantic, thoughtful, and affordable Valentine\'s Day gifts for her, him, couples, and every stage of a relationship.',
    type: 'article',
    url: 'https://www.myloveverse.com/gifts/valentines-day-gifts',
    siteName: 'LoveVerse',
    locale: 'en_US',
    images: [
      {
        url: '/og/gifts.jpg',
        width: 1200,
        height: 630,
        alt: "Valentine's Day Gifts Guide 2026 — LoveVerse Editorial Selection",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Best Valentine's Day Gifts (2026): Unique & Thoughtful Ideas | LoveVerse",
    description:
      'Thoughtful Valentine\'s Day gifts for her, him, couples, and every relationship stage — curated by LoveVerse.',
    images: ['https://www.myloveverse.com/LoveVerse.png'],
    site: '@loveverse',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  authors: [{ name: 'LoveVerse Editorial Team' }],
  category: 'gifts',
  classification: 'Valentine\'s Day Gift Guide',
  other: {
    'article:published_time': '2026-01-01T00:00:00+00:00',
    'article:modified_time': '2026-09-15T00:00:00+00:00',
    'article:author': 'LoveVerse Editorial Team',
  },
};

export default function ValentinesDayGiftsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}