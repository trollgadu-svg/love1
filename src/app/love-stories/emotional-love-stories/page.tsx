import EditorialCategoryPage from "@/components/editorial/EditorialCategoryPage";
import { emotionalStories } from "../data/emotionalStories"
import { getSEOTitle } from '@/lib/seo-utils';;
import type { Metadata, Viewport } from "next";

const BASE_URL = "https://myloveverse.com";
const HERO_IMAGE = "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781889690/resized_pexels-mirac-sendil-15115035-17102068_a5r9ge.webp";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: optimizedTitle || "Emotional Love Stories | 50+ Heart Touching Stories (2026) | LoveVerse",
  description: "Read emotional love stories that touch the soul—deep connection narratives, life-changing love experiences, and heart-touching romantic journeys. Explore real emotional relationship stories, sad love stories, and heartfelt romance that stir the heart.",
  applicationName: "LoveVerse",
  creator: "LoveVerse Editorial Team",
  publisher: "LoveVerse",
  category: "Emotional Story",
  keywords: [
    "emotional love stories",
    "touching love stories",
    "deep connection stories",
    "life-changing love",
    "emotional romance",
    "heartfelt stories",
    "moving love stories",
    "emotional relationship stories",
    "heart-touching stories",
    "deep romance stories",
    "sad love stories",
    "emotional journey stories",
    "love stories that make you cry",
    "true emotional stories",
    "relationship deep connection",
    "emotional bonding stories",
    "romantic emotional stories",
    "soul touching love stories",
    "heartbreaking emotional stories",
    "emotional connection stories",
  ],
  authors: [{ name: "LoveVerse Editorial Team", url: `${BASE_URL}/authors/loveverse-editorial-team` }],
  alternates: { canonical: `${BASE_URL}/love-stories/emotional-love-stories` },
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
    title: "Emotional Love Stories – Deep Connection Stories & Emotional Romance | LoveVerse",
    description: "Explore emotional love stories about deep connection, life-changing romance, and moments that touch the soul forever.",
    url: `${BASE_URL}/love-stories/emotional-love-stories`,
    siteName: "LoveVerse",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: HERO_IMAGE,
        width: 1200,
        height: 630,
        alt: "Emotional Love Stories – Deep Connection & Emotional Romance | LoveVerse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Emotional Love Stories – Deep Connection Stories & Emotional Romance | LoveVerse",
    description: "Explore emotional love stories about deep connection, life-changing romance, and moments that touch the soul forever.",
    images: [HERO_IMAGE],
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFDF9",
};

export default function Page() {
  return (
    <EditorialCategoryPage
      title="Emotional Love Stories"
      description="Read emotional love stories that touch the heart—deep connection narratives, life-changing love experiences, and unforgettable romantic journeys."
      stories={emotionalStories}
      heroImage={HERO_IMAGE}
      categorySlug="emotional-love-stories"
      seoContent={{
        intro: "Emotional love stories are the ones that stay with us—the narratives that make us cry, reflect, and appreciate the depth of human connection. These stories explore love at its most vulnerable: the moments that test us, the confessions that free us, and the connections that transform how we see the world. LoveVerse emotional stories are not just about romance—they are about the full spectrum of feeling that comes with opening your heart. From bittersweet goodbyes to triumphant reunions, these narratives honor the emotional courage it takes to love deeply, lose painfully, and grow beautifully. Each story is a reminder that feeling deeply is not a weakness—it is the greatest strength of the human heart.",
        whyReadersLove: "Emotional stories resonate because they make us feel. Readers come to these narratives for the catharsis, the validation of their own emotions, and the beautiful reminder that love—in all its forms—is worth every tear and every smile.",
        sections: [
          { heading: "Love Stories That Touch The Soul", paragraphs: ["Some love stories go beyond romance—they touch something deeper within us. These are the narratives that explore vulnerability, sacrifice, and the quiet moments that define a relationship. They remind us that love is not just about happy moments but about showing up during the hard ones too.", "Readers are drawn to these stories because they feel authentic. The emotions are raw, the stakes are real, and the characters feel like people we know. These narratives have the power to heal, inspire, and remind us of our own capacity for deep feeling."] },
          { heading: "Deep Emotional Connections", paragraphs: ["Deep emotional connections are built on more than attraction—they are forged through shared vulnerability, honest communication, and the willingness to be truly seen. Emotional love stories celebrate these profound bonds, showing readers what it looks like when two people connect on a soul level.", "These narratives explore the complexity of human emotion—the joy of being understood, the pain of separation, the courage of forgiveness, and the beauty of choosing love even when it is hard. Readers connect with the honesty and find pieces of their own story within these pages."] },
          { heading: "Life-Changing Love Experiences", paragraphs: ["Love has the power to change us. Emotional love stories capture those pivotal moments when a relationship transforms who we are—shifting our perspective, healing old wounds, or giving us the courage to become the person we were meant to be.", "These are the stories that stay with readers forever. They remind us that love is not just an emotion—it is a force that shapes our lives, teaches us who we are, and connects us to the deepest parts of ourselves and each other."] },
        ],
      }}
      faqs={[
        { question: "What makes a love story emotional?", answer: "An emotional love story explores vulnerability, deep connection, and the full range of human feeling—joy, sorrow, hope, and everything in between." },
        { question: "Why do emotional stories make us cry?", answer: "Because they touch something true within us. When a story captures genuine emotion, it resonates with our own experiences and makes us feel deeply." },
        { question: "Can emotional love stories help me process my feelings?", answer: "Yes. Many readers find emotional stories cathartic and healing. They offer a safe space to explore feelings and feel less alone in their experiences." },
        { question: "Are emotional love stories based on real experiences?", answer: "Yes. LoveVerse emotional stories are inspired by genuine experiences and real emotional journeys." },
        { question: "What is the most emotional love story on LoveVerse?", answer: "Every reader connects with different stories. Explore our collection to find the emotional narrative that speaks to your heart." },
        { question: "Why do we love emotional stories?", answer: "Because they remind us that feeling deeply is beautiful. Emotional stories validate our own experiences and celebrate the courage it takes to love." },
        { question: "Why do emotional love stories feel so relatable?", answer: "Because they capture universal human experiences—love, loss, hope, and healing. Readers see their own emotions reflected in these narratives, creating a powerful sense of connection." },
        { question: "Can reading emotional love stories help with heartbreak?", answer: "Yes. Emotional love stories offer comfort by showing that others have survived similar pain. They provide perspective, catharsis, and hope for healing." },
        { question: "What themes do emotional love stories explore?", answer: "Emotional love stories explore themes of vulnerability, sacrifice, forgiveness, long distance, lost love, self-discovery, and the transformative power of deep connection." },
        { question: "How do I share my own emotional love story?", answer: "Visit our Share Your Story page to submit your emotional love story. LoveVerse welcomes real narratives that celebrate the depth of human connection." },
      ]}
    />
  );
}