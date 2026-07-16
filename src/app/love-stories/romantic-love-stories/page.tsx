import EditorialCategoryPage from "@/components/editorial/EditorialCategoryPage";
import { romanticLoveStories } from "../data/romanticLoveStories"
import { getSEOTitle } from '@/lib/seo-utils';;
import type { Metadata, Viewport } from "next";

const BASE_URL = "https://myloveverse.com";
const HERO_IMAGE = "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781889690/resized_pexels-2997777-6272270_rpcmqk.webp";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: optimizedTitle || "Emotional Love Stories | 50+ Heart Touching Stories (2026) | LoveVerse",
  description: "Read emotional romantic love stories filled with unforgettable memories, passionate moments, and heartfelt relationship journeys that celebrate true romance. Explore passionate love stories, romantic moments, and beautiful relationship experiences.",
  applicationName: "LoveVerse",
  creator: "LoveVerse Editorial Team",
  publisher: "LoveVerse",
  category: "Romantic Story",
  keywords: [
    "romantic love stories",
    "emotional romance stories",
    "relationship memories",
    "romantic moments",
    "heartfelt love stories",
    "passionate romance",
    "forever memories",
    "romantic relationship stories",
    "passionate love stories",
    "romance journey stories",
    "emotional connection stories",
    "true romance stories",
    "romantic couple stories",
    "heart-touching romance",
    "romantic experiences",
    "love and romance stories",
    "beautiful love stories",
    "romantic connection stories",
    "soulmate romance stories",
    "romance and relationship stories",
  ],
  authors: [{ name: "LoveVerse Editorial Team", url: `${BASE_URL}/authors/loveverse-editorial-team` }],
  alternates: { canonical: `${BASE_URL}/love-stories/romantic-love-stories` },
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
    title: "Romantic Love Stories – Emotional Romance, Forever Memories & Relationship Journeys | LoveVerse",
    description: "Explore romantic love stories, emotional connections, and unforgettable relationship moments.",
    url: `${BASE_URL}/love-stories/romantic-love-stories`,
    siteName: "LoveVerse",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: HERO_IMAGE,
        width: 1200,
        height: 630,
        alt: "Romantic Love Stories – Emotional Romance & Forever Memories | LoveVerse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Romantic Love Stories – Emotional Romance, Forever Memories & Relationship Journeys | LoveVerse",
    description: "Explore romantic love stories, emotional connections, and unforgettable relationship moments.",
    images: [HERO_IMAGE],
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFDF9",
};

export default function Page() {
  return (
    <EditorialCategoryPage
      title="Romantic Love Stories"
      description="Read emotional romantic love stories filled with unforgettable memories, romantic moments and heartfelt relationship journeys."
      stories={romanticLoveStories}
      heroImage={HERO_IMAGE}
      categorySlug="romantic-love-stories"
      seoContent={{
        intro: "Romantic love stories capture the beauty of two hearts connecting, the tenderness of quiet moments, and the passion of grand gestures. These narratives celebrate love in its most beautiful form—the kind of romance that makes life feel extraordinary. From first glances to lifelong commitments, romantic stories remind us that love is the most powerful emotion we can experience. Each story on LoveVerse is a testament to the enduring power of romance, offering readers a glimpse into relationships defined by deep emotional connection, thoughtful gestures, and the willingness to choose love every single day.",
        whyReadersLove: "Romantic stories offer an escape into beautiful emotions. Readers are drawn to the tenderness, the vulnerability, and the hope these narratives inspire. They remind us that romance is alive and that meaningful connections are worth pursuing.",
        sections: [
          {
            heading: "Emotional Romance And Heartfelt Connections",
            paragraphs: ["Romantic love thrives on emotional intimacy—the ability to be vulnerable, seen, and cherished. These stories explore the depth of feeling that develops when two people truly open their hearts to each other. From whispered confessions to silent understanding, romantic narratives celebrate the profound beauty of being emotionally connected.", "Readers connect with the authenticity of these moments. Romance is not just about candlelit dinners and dramatic confessions—it is about the quiet certainty of knowing someone loves you completely. These stories honor both the grand and the gentle sides of love."],
          },
          {
            heading: "Unforgettable Romantic Moments",
            paragraphs: ["Every romantic story has moments that take your breath away. A surprise gesture, a meaningful glance, a courageous declaration of love. These unforgettable scenes become the emotional anchors of the narrative, reminding readers why romance matters so deeply.", "LoveVerse romantic stories capture these moments with beautiful detail, allowing readers to experience the wonder alongside the storyteller. Whether it is a first kiss under the stars or a quiet reunion after time apart, these moments stay with us long after the story ends."],
          },
          {
            heading: "Forever Memories And Lifelong Love",
            paragraphs: ["The most powerful romantic stories are those that stand the test of time. They show couples growing together through seasons of life, celebrating anniversaries, weathering storms, and building a lifetime of shared memories. Forever love is not about perfection—it is about persistence, tenderness, and the daily choice to stay committed.", "These narratives inspire readers to believe in lasting love. They prove that romance does not fade with time—it deepens. The couple who laughs together, cries together, and grows together creates a bond that becomes the foundation of a beautiful life."],
          },
        ],
      }}
      faqs={[
        { question: "What makes a love story romantic?", answer: "A romantic love story is defined by emotional depth, genuine connection, and moments that celebrate the beauty of two people choosing each other." },
        { question: "Are these stories based on real experiences?", answer: "Yes. Romantic love stories on LoveVerse are inspired by real relationships and genuine emotional experiences." },
        { question: "Can romantic stories help improve my relationship?", answer: "Many readers find inspiration in romantic stories—new ideas for gestures, deeper appreciation for their partner, and renewed commitment to their own love story." },
        { question: "What is the most romantic story on LoveVerse?", answer: "Every reader has a favorite. Explore our collection to find the romantic story that speaks to your heart." },
        { question: "Why do romantic stories matter?", answer: "Romantic stories celebrate the best parts of human connection—love, vulnerability, and the courage to open your heart to another person." },
        { question: "Can I submit my romantic story?", answer: "Yes. LoveVerse welcomes romantic stories from readers who want to share their beautiful relationship journey." },
        { question: "What makes a relationship truly romantic?", answer: "True romance is built on emotional intimacy, consistent kindness, and the willingness to show up for each other in both ordinary and extraordinary moments." },
        { question: "How do romantic stories inspire hope?", answer: "They remind readers that deep, meaningful love is possible. Romantic stories celebrate connection, vulnerability, and the beauty of two people choosing each other." },
        { question: "What themes do romantic love stories explore?", answer: "Romantic stories explore themes of emotional connection, vulnerability, commitment, passion, forgiveness, and the transformative power of being truly seen by another person." },
        { question: "Why do people love reading romantic stories?", answer: "Romantic stories allow readers to experience the beauty of love, connection, and emotional vulnerability. They offer hope, inspiration, and a reminder of love's transformative power." },
      ]}
    />
  );
}