import EditorialCategoryPage from "@/components/editorial/EditorialCategoryPage";
import { realLoveStories } from "../data/realLoveStories"
import type { Metadata, Viewport } from "next";

const BASE_URL = "https://www.myloveverse.com";
const HERO_IMAGE = "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781889690/resized_pexels-ian-panelo-9838085_cf6giq.webp";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title:"LoveVerse Relationship Stories | Emotional Romance",
  description: "Explore LoveVerse relationship narratives about connection, change, and emotional journeys. Stories may be original, editorially written, or inspired by common experiences; they are not presented as verified real-world events.",
  applicationName: "LoveVerse",
  creator: "LoveVerse Editorial Team",
  publisher: "LoveVerse",
  category: "Love Stories",
  keywords: [
    "love stories",
    "romance narratives",
    "relationship stories",
    "emotional relationship journeys",
    "love experiences",
    "everyday romance",
    "romantic stories",
    "everyday romance",
    "emotional love stories",
    "stories about connection",
    "relationship experiences",
    "romance stories",
  ],
  authors: [{ name: "LoveVerse Editorial Team", url: `${BASE_URL}/authors/loveverse-editorial-team` }],
  alternates: { canonical: `${BASE_URL}/love-stories/real-love-stories` },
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
    title: "LoveVerse Relationship Stories | Emotional Romance",
    description: "Explore relationship narratives about connection, change, and emotional journeys.",
    url: `${BASE_URL}/love-stories/real-love-stories`,
    siteName: "LoveVerse",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: HERO_IMAGE,
        width: 1200,
        height: 630,
        alt: "LoveVerse Relationship Stories | Emotional Romance",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LoveVerse Relationship Stories | Emotional Romance",
    description: "Explore relationship narratives about connection, change, and emotional journeys.",
    images: [HERO_IMAGE],
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFDF9",
};

export default function Page() {
  return (
    <EditorialCategoryPage
      title="Love Stories"
      description="Explore LoveVerse relationship narratives about connection, change, and emotional journeys. Stories may be original, editorially written, or inspired by common experiences; they are not presented as verified real-world events."
      stories={realLoveStories}
      heroImage={HERO_IMAGE}
      categorySlug="real-love-stories"
      seoContent={{
        intro: "LoveVerse stories are shaped by emotional honesty, relationship detail, and the moments that make a connection memorable. These narratives invite readers into everyday tenderness, difficult transitions, and the quiet choices that build lasting bonds. Whether you are looking for hope, inspiration, or simply a beautifully told relationship journey, these stories offer an intimate view into how relationships unfold.",
        whyReadersLove: "Relationship stories resonate because they explore familiar feelings and choices. Readers may recognize the joy, struggle, uncertainty, and hope in these narratives. Each offers a distinct perspective on connection and the moments that shape a relationship.",
        sections: [
          {
            heading: "Everyday Romance Stories",
            paragraphs: [
              "Everyday romance is often the most beautiful kind. Love stories can capture the small moments—a shared laugh over coffee, a hand held during a difficult conversation, a quiet evening that becomes unforgettable. These narratives celebrate the gentle, consistent care that builds strong relationships over time.",
              "Readers connect with these stories because they feel attainable. Not every romance needs grand gestures. Sometimes the most powerful love is the kind that shows up daily, reliably, and without fanfare. These stories honor that quiet dedication.",
            ],
          },
          {
            heading: "Authentic Relationship Journeys",
            paragraphs: [
              "Relationships are built on trust, communication, and shared growth. Love stories explore how couples navigate challenges together—career changes, family dynamics, personal struggles, and the beautiful messiness of building a life with another person.",
              "These narratives do not shy away from difficulty. They show that real love is not about finding a perfect person, but about choosing someone imperfect and growing together. That honesty is what makes these stories so emotionally powerful.",
            ],
          },
          {
            heading: "Genuine Emotional Connections",
            paragraphs: [
              "The emotional heart of a love story is connection. Readers witness the moment two people truly see each other, the deepening of intimacy over time, and the quiet strength that comes from being fully known and accepted.",
              "These stories inspire us to seek deeper connections in our own lives. They remind us that love is not just about feeling good—it is about feeling understood, valued, and cherished for exactly who we are.",
            ],
          },
          {
            heading: "Why Relationship Stories Inspire Readers",
            paragraphs: [
              "Relationship stories can inspire readers because they explore the universal themes of <strong>hope</strong>, <strong>resilience</strong>, and <strong>overcoming obstacles</strong>. Every narrative of <a href=\"/love-stories/soulmate-stories\" class=\"text-[#B76E79] underline hover:no-underline\">soulmate stories</a> or <a href=\"/love-stories/long-distance-love-stories\" class=\"text-[#B76E79] underline hover:no-underline\">long distance love stories</a> reflects how love can endure through difficult moments. Readers may find strength in accounts of emotional healing and lasting commitment.",
              "Whether you are exploring <a href=\"/love-stories/proposal-stories\" class=\"text-[#B76E79] underline hover:no-underline\">proposal stories</a> for inspiration, reading <a href=\"/love-stories/heartbreak-stories\" class=\"text-[#B76E79] underline hover:no-underline\">heartbreak stories</a> for comfort, or seeking <a href=\"/love-stories/romantic-love-stories\" class=\"text-[#B76E79] underline hover:no-underline\">romantic love stories</a> to reflect on your own connection, these narratives explore long-lasting relationships and emotional healing.",
              "For those looking to deepen their own relationships, <a href=\"/love-stories/college-love-stories\" class=\"text-[#B76E79] underline hover:no-underline\">college love stories</a> and <a href=\"/love-stories/emotional-love-stories\" class=\"text-[#B76E79] underline hover:no-underline\">emotional love stories</a> offer unique perspectives on how love grows over time. And if you are planning your own romantic gesture, our <a href=\"/love-letters\" class=\"text-[#B76E79] underline hover:no-underline\">love letters</a> collection and  class=\"text-[#B76E79] underline hover:no-underline\">anniversary wishes</a> provide the perfect words for every occasion. For those ready to take the next step, explore <a href=\"/proposal-ideas\" class=\"text-[#B76E79] underline hover:no-underline\">proposal ideas</a> and <a href=\"/relationship-advice\" class=\"text-[#B76E79] underline hover:no-underline\">relationship advice</a> to strengthen the bond you share.",
            ],
          },
        ],
      }}
      faqs={[
        { question: "What makes a love story feel personal?", answer: "A personal love story stands out because it offers clear emotional detail, recognizable moments, and a sense of vulnerability that readers can connect with. The best stories speak honestly about growing together, letting go, or choosing each other again." },
        { question: "Can I share my own love story?", answer: "Absolutely. LoveVerse welcomes story submissions from readers who want to share relationship journeys, meaningful moments, and lessons learned through love." },
        { question: "Why do readers return to relationship stories like these?", answer: "Readers return because they recognize the emotions, the uncertainty, and the hope in these stories. They offer perspective, comfort, and a reminder that love takes many shapes." },
        { question: "Do these stories always have happy endings?", answer: "Not always. Some stories explore heartbreak, growth, and change, and those endings can be just as meaningful because they reflect real emotional complexity." },
        { question: "Can I find inspiration for my relationship from these stories?", answer: "Yes. Many readers draw inspiration from the gestures, communication, and commitment shown in these narratives, even when the story is about a difficult chapter." },
        { question: "How do LoveVerse stories balance emotion and privacy?", answer: "LoveVerse tells stories with editorial care, shaping them for readability while preserving the emotional truth of the experience. Names and details may be adjusted for privacy when needed." },
        { question: "How should I understand the stories' origins?", answer: "LoveVerse stories may be original, editorially written, or inspired by common relationship experiences. They are intended for reflection and entertainment, and are not presented as verified real-world events." },
        { question: "How often are new stories added?", answer: "LoveVerse adds new stories regularly as part of its editorial curation, keeping the collection varied, fresh, and aligned with readers' most-loved themes and relationship journeys." },
      ]}
    />
  );
}