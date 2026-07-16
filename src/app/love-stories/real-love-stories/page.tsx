import EditorialCategoryPage from "@/components/editorial/EditorialCategoryPage";
import { realLoveStories } from "../data/realLoveStories"
import { getSEOTitle } from '@/lib/seo-utils';;
import type { Metadata, Viewport } from "next";

const BASE_URL = "https://myloveverse.com";
const HERO_IMAGE = "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781889690/resized_pexels-ian-panelo-9838085_cf6giq.webp";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: optimizedTitle || "Real Love Stories | True Relationship Stories & Romance | LoveVerse",
  description: "Read real love stories from genuine couples—authentic relationship journeys, true romantic experiences, and emotional moments that celebrate real connection. Explore true stories about love, relationships, and the beauty of authentic romance.",
  applicationName: "LoveVerse",
  creator: "LoveVerse Editorial Team",
  publisher: "LoveVerse",
  category: "Real Love Stories",
  keywords: [
    "real love stories",
    "authentic romance stories",
    "true relationship stories",
    "real people love stories",
    "genuine love experiences",
    "everyday romance",
    "true love stories",
    "real relationship stories",
    "true romance stories",
    "real couple stories",
    "authentic love stories",
    "real life love stories",
    "true love experiences",
    "real romantic stories",
    "genuine relationship stories",
    "real couple experiences",
    "authentic relationship stories",
    "true couple stories",
    "real romance stories",
    "genuine love stories",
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
    title: "Real Love Stories – True Relationship Stories & Authentic Romance | LoveVerse",
    description: "Explore authentic love stories from real people—true romance, genuine emotion, and unforgettable relationship moments.",
    url: `${BASE_URL}/love-stories/real-love-stories`,
    siteName: "LoveVerse",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: HERO_IMAGE,
        width: 1200,
        height: 630,
        alt: "Real Love Stories – True Relationship Stories & Authentic Romance | LoveVerse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Real Love Stories – True Relationship Stories & Authentic Romance | LoveVerse",
    description: "Explore authentic love stories from real people—true romance, genuine emotion, and unforgettable relationship moments.",
    images: [HERO_IMAGE],
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFDF9",
};

export default function Page() {
  return (
    <EditorialCategoryPage
      title="Real Love Stories"
      description="Discover genuine love stories from real people—authentic relationships, true romance, and emotional journeys that celebrate real connection."
      stories={realLoveStories}
      heroImage={HERO_IMAGE}
      categorySlug="real-love-stories"
      seoContent={{
        intro: "Real love stories are the heart of LoveVerse. These are not fictional fantasies—they are genuine experiences shared by real people who lived every moment. From quiet mornings to life-changing decisions, each story reflects the beauty, complexity, and authenticity of true romantic connection. Readers return to real love stories because they feel honest. The vulnerability in these narratives creates a powerful emotional bridge between storyteller and reader, reminding us that love—in all its forms—is worth celebrating. Whether you are looking for hope, inspiration, or simply a beautiful story to remind you what love can feel like, these real-life romances deliver something extraordinary: the truth.",
        whyReadersLove: "Real love stories resonate because they are relatable. Readers see themselves in the joy, the struggle, the uncertainty, and the triumph. These stories prove that extraordinary love exists within ordinary lives, and that every relationship has moments worth remembering.",
        sections: [
          {
            heading: "True Stories Of Everyday Romance",
            paragraphs: [
              "Everyday romance is often the most beautiful kind. Real love stories capture the small moments—a shared laugh over coffee, a hand held during a difficult conversation, a quiet evening that becomes unforgettable. These narratives celebrate the gentle, consistent love that builds strong relationships over time.",
              "Readers connect with these stories because they feel attainable. Not every romance needs grand gestures. Sometimes the most powerful love is the kind that shows up daily, reliably, and without fanfare. Real love stories honor that quiet dedication.",
            ],
          },
          {
            heading: "Authentic Relationship Journeys",
            paragraphs: [
              "Authentic relationships are built on trust, communication, and shared growth. Real love stories explore how couples navigate challenges together—career changes, family dynamics, personal struggles, and the beautiful messiness of building a life with another person.",
              "These narratives do not shy away from difficulty. They show that real love is not about finding a perfect person, but about choosing someone imperfect and growing together. That honesty is what makes these stories so emotionally powerful.",
            ],
          },
          {
            heading: "Genuine Emotional Connections",
            paragraphs: [
              "The emotional heart of every real love story is connection. Readers witness the moment two people truly see each other, the deepening of intimacy over time, and the quiet strength that comes from being fully known and accepted.",
              "These stories inspire us to seek deeper connections in our own lives. They remind us that love is not just about feeling good—it is about feeling understood, valued, and cherished for exactly who we are.",
            ],
          },
          {
            heading: "Why Real Love Stories Inspire Millions",
            paragraphs: [
              "Real love stories inspire millions because they carry the universal themes of <strong>hope</strong>, <strong>resilience</strong>, and <strong>overcoming obstacles</strong>. Every narrative of <a href=\"/love-stories/soulmate-stories\" class=\"text-[#B76E79] underline hover:no-underline\">soulmate stories</a> or <a href=\"/love-stories/long-distance-love-stories\" class=\"text-[#B76E79] underline hover:no-underline\">long distance love stories</a> reminds us that love endures through the hardest trials. Readers find strength in these accounts of emotional healing and lasting commitment.",
              "Whether you are exploring <a href=\"/love-stories/proposal-stories\" class=\"text-[#B76E79] underline hover:no-underline\">proposal stories</a> for inspiration, reading <a href=\"/love-stories/heartbreak-stories\" class=\"text-[#B76E79] underline hover:no-underline\">heartbreak stories</a> for comfort, or seeking <a href=\"/love-stories/romantic-love-stories\" class=\"text-[#B76E79] underline hover:no-underline\">romantic love stories</a> to rekindle your own connection, the power of real narratives lies in their authenticity. These stories of <strong>long-lasting relationships</strong> and <strong>emotional healing</strong> build a bridge between reader and storyteller, creating a shared experience that transcends the page.",
              "For those looking to deepen their own relationships, <a href=\"/love-stories/college-love-stories\" class=\"text-[#B76E79] underline hover:no-underline\">college love stories</a> and <a href=\"/love-stories/emotional-love-stories\" class=\"text-[#B76E79] underline hover:no-underline\">emotional love stories</a> offer unique perspectives on how love grows over time. And if you are planning your own romantic gesture, our <a href=\"/love-letters\" class=\"text-[#B76E79] underline hover:no-underline\">love letters</a> collection and <a href=\"/anniversary-wishes\" class=\"text-[#B76E79] underline hover:no-underline\">anniversary wishes</a> provide the perfect words for every occasion. For those ready to take the next step, explore <a href=\"/proposal-ideas\" class=\"text-[#B76E79] underline hover:no-underline\">proposal ideas</a> and <a href=\"/relationship-advice\" class=\"text-[#B76E79] underline hover:no-underline\">relationship advice</a> to strengthen the bond you share.",
            ],
          },
        ],
      }}
      faqs={[
        { question: "Are these stories really true?", answer: "Yes. Every real love story on LoveVerse is shared by genuine individuals who experienced these moments. Names and details may be adjusted for privacy, but the emotions and events are authentic." },
        { question: "Can I share my own love story?", answer: "Absolutely! LoveVerse welcomes submissions from readers who want to share their real relationship journey with the world." },
        { question: "What makes a love story 'real'?", answer: "A real love story captures genuine emotion, authentic experiences, and the honest ups and downs of a true relationship. No fairy tales—just beautiful reality." },
        { question: "Why are real love stories so popular?", answer: "Because they offer hope and relatability. Readers connect with real experiences in a way that fictional stories cannot match." },
        { question: "Do real love stories always have happy endings?", answer: "Not always. Some real love stories explore heartbreak, growth, and the lessons learned from relationships that changed us, even if they did not last forever." },
        { question: "Can I find inspiration for my relationship from these stories?", answer: "Yes. Many readers find ideas, perspective, and renewed appreciation for their own relationships through real love stories." },
        { question: "What makes a relationship story truly authentic?", answer: "Authentic relationship stories capture honest emotions—the good, the bad, and the vulnerable. They don't shy away from challenges but celebrate the beauty of choosing each other through it all." },
        { question: "How do real love stories help readers?", answer: "They provide hope, perspective, and comfort. Readers realize that their own relationship experiences—both joyful and painful—are shared by others, creating a sense of connection and understanding." },
        { question: "Why read real love stories instead of fiction?", answer: "Real love stories carry the weight of truth. Knowing that the emotions, challenges, and triumphs actually happened makes the narrative more powerful and inspiring." },
        { question: "How often are new real love stories added?", answer: "LoveVerse publishes new real love stories regularly as genuine submissions are reviewed and approved by our editorial team." },
      ]}
    />
  );
}