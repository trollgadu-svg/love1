import EditorialCategoryPage from "@/components/editorial/EditorialCategoryPage";
import { collegeLoveStories } from "../data/collegeLoveStories"
import { getSEOTitle } from '@/lib/seo-utils';;
import type { Metadata, Viewport } from "next";

const BASE_URL = "https://myloveverse.com";
const HERO_IMAGE = "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781889690/resized_pexels-vietfotos-21766326_eiyrsu.webp";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: optimizedTitle || "College Love Stories | Campus Romance & First Love | LoveVerse",
  description: "Read emotional college love stories about campus romance, university relationships, first love experiences, and unforgettable student memories. Explore real college romance, young love stories, and the beauty of finding love during your academic years.",
  applicationName: "LoveVerse",
  creator: "LoveVerse Editorial Team",
  publisher: "LoveVerse",
  category: "College Love",
  keywords: [
    "college love stories",
    "campus romance stories",
    "university love stories",
    "first love stories",
    "student romance",
    "college relationship stories",
    "campus romance",
    "young love stories",
    "college romance stories",
    "university romance",
    "campus love stories",
    "college sweetheart stories",
    "first love experiences",
    "college dating stories",
    "campus relationship stories",
    "university sweetheart stories",
    "college love experiences",
    "student love stories",
    "young romance stories",
    "academic love stories",
  ],
  authors: [{ name: "LoveVerse Editorial Team", url: `${BASE_URL}/authors/loveverse-editorial-team` }],
  alternates: { canonical: `${BASE_URL}/love-stories/college-love-stories` },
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
  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "College Love Stories – Campus Romance, University Relationships & First Love | LoveVerse",
    description: "Explore college love stories, campus romance, and unforgettable university relationship journeys.",
    url: `${BASE_URL}/love-stories/college-love-stories`,
    siteName: "LoveVerse",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: HERO_IMAGE,
        width: 1200,
        height: 630,
        alt: "College Love Stories – Campus Romance & University Relationships | LoveVerse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "College Love Stories – Campus Romance, University Relationships & First Love | LoveVerse",
    description: "Explore college love stories, campus romance, and unforgettable university relationship journeys.",
    images: [HERO_IMAGE],
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFDF9",
};

export default function Page() {
  return (
    <EditorialCategoryPage
      title="College Love Stories"
      description="Discover emotional college romance stories filled with unforgettable campus memories, friendships and forever love."
      stories={collegeLoveStories}
      heroImage={HERO_IMAGE}
      categorySlug="college-love-stories"
      seoContent={{
        intro: "College love stories capture a magical time of life when romance blooms between lecture halls, library study sessions, and campus adventures. These narratives celebrate the unique energy of young love intertwined with self-discovery, academic ambition, and the friendships that define our university years. From classroom crushes that turn into lifelong partnerships to friendship-to-love stories that unfold over shared notes and late-night conversations, college romance is both nostalgic and deeply relatable. LoveVerse college love stories honor the beauty of finding love during the most transformative years of your life.",
        whyReadersLove: "College love stories resonate because they remind us of a time when everything felt possible. Readers connect with the nostalgia of campus life, the intensity of first love, and the emotional growth that happens during those unforgettable years.",
        sections: [
          { heading: "Campus Romance And Young Love", paragraphs: ["Campus romance thrives on proximity and shared experience. Study sessions, campus events, and dormitory life create natural opportunities for connection. These stories capture the excitement of seeing someone across a crowded lecture hall and the joy of discovering common interests that go beyond the classroom.", "Young love in college is unique because it happens alongside personal growth. Couples navigate independence, career aspirations, and identity formation together, creating a bond that is both romantic and transformative. These relationships often shape who we become as adults."] },
          { heading: "Friendship To Love Stories", paragraphs: ["Some of the most beautiful college romances begin as friendships. Sharing classes, joining the same clubs, or living in the same dorm creates a foundation of trust and understanding that slowly blossoms into something deeper. These stories celebrate the magic of realizing your best friend is also the love of your life.", "Friendship-to-love stories are especially meaningful because they are built on genuine compatibility. The couple already knows each other's quirks, strengths, and vulnerabilities. When romance finally sparks, it feels natural, inevitable, and deeply authentic."] },
          { heading: "First Love And Unforgettable Memories", paragraphs: ["College is often where first love happens—and first love leaves an indelible mark on our hearts. These stories capture the butterflies, the awkward confessions, the first dates, and the heart-wrenching goodbyes that define young romance.", "Even when college relationships do not last forever, the memories remain. These narratives honor the beauty of loving fully, learning deeply, and carrying the lessons of young love into every relationship that follows."] },
        ],
      }}
      faqs={[
        { question: "What are college love stories?", answer: "College love stories are romantic narratives that take place during university or campus life, capturing the unique energy of young love and self-discovery." },
        { question: "Why are college relationships so memorable?", answer: "Because they happen during a transformative time of life. The combination of independence, growth, and shared experiences makes college romance unforgettable." },
        { question: "Can college relationships last after graduation?", answer: "Yes. Many successful marriages and lifelong partnerships began as college romances built on strong foundations." },
        { question: "Are college love stories real?", answer: "Yes. LoveVerse college love stories are inspired by real campus experiences and genuine relationship journeys." },
        { question: "What makes campus romance special?", answer: "Campus romance blends friendship, adventure, and emotional discovery in a unique setting that makes every moment feel significant." },
        { question: "Can I share my college love story?", answer: "Yes. LoveVerse welcomes college romance stories from readers who want to share their campus love journey." },
        { question: "Do college romances really last a lifetime?", answer: "Many do. College relationships built on strong communication, shared values, and mutual growth often develop into lifelong partnerships." },
        { question: "How can college couples balance love and academics?", answer: "Successful college couples prioritize communication, set realistic expectations, and support each other's academic goals while making quality time for their relationship." },
        { question: "What makes college love different from adult relationships?", answer: "College love often grows alongside personal development, creating a unique bond where both partners discover themselves while discovering each other." },
        { question: "Why are college love stories so nostalgic?", answer: "They capture a time of life filled with firsts—first independence, first serious relationship, first grown-up decisions—making them deeply nostalgic and emotionally resonant." },
      ]}
    />
  );
}