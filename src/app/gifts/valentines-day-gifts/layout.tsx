import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "101 Best Valentine's Day Gifts (2026): Romantic, Luxury & Personalized Ideas",
  description:
    'Discover 101 curated Valentine\'s Day gifts for every relationship. Expert-recommended romantic, luxury, personalized & experience-based ideas with a complete buying guide.',
  keywords:
    'valentines day gifts, best valentines day gifts, romantic valentines gifts, valentines gifts for girlfriend, valentines gifts for boyfriend, valentines gifts for wife, valentines gifts for husband, luxury valentines gifts, personalized valentines gifts, last minute valentines gifts, DIY valentines gifts, unique valentines gifts, valentines day gift guide 2026',
  metadataBase: new URL('https://www.myloveverse.com'),
  alternates: {
    canonical: 'https://www.myloveverse.com/gifts/valentines-day-gifts',
  },
  openGraph: {
    title: "101 Best Valentine's Day Gifts (2026) — Romantic, Luxury & Personalized Ideas | LoveVerse",
    description:
      'Discover 101 curated Valentine\'s Day gifts for every relationship. Expert-recommended romantic, luxury, personalized & experience-based ideas with a complete buying guide.',
    type: 'article',
    url: 'https://www.myloveverse.com/gifts/valentines-day-gifts',
    siteName: 'LoveVerse',
    locale: 'en_US',
    images: [
      {
        url: '/og/gifts.jpg',
        width: 1200,
        height: 630,
        alt: "Valentine's Day Gifts Guide 2026 — LoveVerse Curated Selection",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "101 Best Valentine's Day Gifts (2026) — Find the Perfect Romantic Gift | LoveVerse",
    description:
      'Expert-curated Valentine\'s Day gifts for every relationship stage, personality & budget. Luxury, personalized & experience-based ideas with a complete buying guide.',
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
    'article:modified_time': '2026-07-21T00:00:00+00:00',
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