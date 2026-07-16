import EditorialCategoryPage from "@/components/editorial/EditorialCategoryPage";
import { longDistanceStories } from "../data/longDistanceStories"
import { getSEOTitle } from '@/lib/seo-utils';;
import type { Metadata, Viewport } from "next";

const BASE_URL = "https://myloveverse.com";
const HERO_IMAGE = "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781889690/resized_pexels-shvets-production-7946973_mocwqq.webp";

const datePublished = "2026-01-01";
const dateModified = (() => {
  const dates = longDistanceStories
    .filter((s: any) => s.dateModified || s.datePublished)
    .map((s: any) => new Date(s.dateModified || s.datePublished));
  if (dates.length === 0) return "2026-07-01";
  return dates.sort((a, b) => b.getTime() - a.getTime())[0].toISOString().split("T")[0];
})();

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: optimizedTitle || "Long Distance Love Stories | Trust & Communication | LoveVerse",
  description: "Read emotional long distance love stories about trust, communication, patience, and the beautiful moment when distance finally ends in reunion. Explore real LDR stories, love across miles, and couples who prove distance can't break true love.",
  applicationName: "LoveVerse",
  creator: "LoveVerse Editorial Team",
  publisher: "LoveVerse",
  category: "Long Distance",
  keywords: [
    "long distance love stories",
    "long distance relationship stories",
    "distance love",
    "trust in relationships",
    "long distance communication",
    "reunion stories",
    "love across miles",
    "LDR stories",
    "long distance romance",
    "distance relationship stories",
    "love overcoming distance",
    "long distance couple stories",
    "relationship trust stories",
    "long distance dating stories",
    "separation love stories",
    "distance makes the heart grow fonder",
    "long distance success stories",
    "LDR love stories",
    "miles apart love stories",
    "long distance relationship help",
  ],
  authors: [{ name: "LoveVerse Editorial Team", url: `${BASE_URL}/authors/loveverse-editorial-team` }],
  alternates: { canonical: `${BASE_URL}/love-stories/long-distance-love-stories` },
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
    title: "Long Distance Love Stories – Trust, Communication & Reunion Journeys | LoveVerse",
    description: "Explore long distance love stories about trust, patience, and the emotional journey of hearts separated by miles.",
    url: `${BASE_URL}/love-stories/long-distance-love-stories`,
    siteName: "LoveVerse",
    type: "article",
    locale: "en_US",
    publishedTime: datePublished,
    modifiedTime: dateModified,
    images: [
      {
        url: HERO_IMAGE,
        width: 1200,
        height: 630,
        alt: "Long Distance Love Stories – Trust & Reunion Journeys | LoveVerse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Long Distance Love Stories – Trust, Communication & Reunion Journeys | LoveVerse",
    description: "Explore long distance love stories about trust, patience, and the emotional journey of hearts separated by miles.",
    images: [HERO_IMAGE],
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFDF9",
};

export default function Page() {
  return (
    <EditorialCategoryPage
      title="Long Distance Love Stories"
      description="Read emotional long distance love stories about trust, communication, patience, and the beautiful moment when distance finally ends."
      stories={longDistanceStories}
      heroImage={HERO_IMAGE}
      categorySlug="long-distance-love-stories"
      seoContent={{
        intro: "Long distance love stories are some of the most powerful testaments to the strength of human connection. When miles separate two hearts, love must rely on trust, intentional communication, and unwavering commitment. These narratives capture the beautiful complexity of relationships that thrive despite physical distance—the anticipation of visits, the creativity required to stay connected, and the emotional depth that grows when couples cannot rely on physical presence. LoveVerse long distance stories celebrate the couples who prove that love is not about proximity—it is about choosing each other, every single day, no matter how many miles stand between them. For more emotional journeys, explore our <a href='/love-stories/heartbreak-stories' class='text-[#B76E79] underline underline-offset-2 hover:opacity-70 transition-opacity'>heartbreak stories</a> and <a href='/love-stories/romantic-love-stories' class='text-[#B76E79] underline underline-offset-2 hover:opacity-70 transition-opacity'>romantic love stories</a>.",
        whyReadersLove: "Long distance stories inspire with their resilience. Readers admire the dedication, the creative ways couples stay connected, and the emotional payoff when distance finally closes. These stories prove that love can survive anything. Complement your reading with <a href='/love-letters/long-distance-love-letters' class='text-[#B76E79] underline underline-offset-2 hover:opacity-70 transition-opacity'>long distance love letters</a> and <a href='/love-letters/missing-you-love-letters' class='text-[#B76E79] underline underline-offset-2 hover:opacity-70 transition-opacity'>missing you love letters</a> that help express the emotions of loving across miles.",
        sections: [
          { heading: "Trust And Communication Across Miles", paragraphs: ["Trust is the foundation of every successful long distance relationship. Without daily physical reassurance, couples must learn to communicate honestly, share their feelings openly, and trust in each other's commitment. These stories explore how couples build and maintain that trust through video calls, letters, surprise visits, and small daily gestures that say I am still here.", "Communication in long distance relationships requires intentionality. These narratives show couples scheduling quality time, sharing their daily lives through photos and messages, and finding creative ways to feel close despite the distance. The emotional intimacy that develops often surpasses what many couples experience in the same city. For more relationship guidance, visit our <a href='/relationship-advice/long-distance' class='text-[#B76E79] underline underline-offset-2 hover:opacity-70 transition-opacity'>long distance relationship advice</a> section."] },
          { heading: "The Emotional Journey Of Waiting", paragraphs: ["Waiting is the hardest part of long distance love. These stories capture the emotional rollercoaster of counting days until the next visit, the ache of saying goodbye at airports, and the quiet strength required to maintain hope during long stretches of separation.", "But waiting also deepens love. The anticipation of reunion, the joy of finally being together, and the gratitude that comes from not taking a single moment for granted—these experiences create a bond that is uniquely powerful. Long distance couples learn to celebrate the small things and treasure every moment together. Browse our <a href='/love-stories/proposal-stories' class='text-[#B76E79] underline underline-offset-2 hover:opacity-70 transition-opacity'>proposal stories</a> for heartwarming tales of couples who closed the distance forever."] },
          { heading: "Reunion Stories And Happy Endings", paragraphs: ["The most beautiful chapter in every long distance story is the reunion. Whether it is closing the distance permanently or simply a visit after months apart, the moment two people finally hold each other again is pure emotional magic. These stories capture the tears, the laughter, and the overwhelming relief of being together at last.", "Reunion stories remind readers why the wait is worth it. They celebrate the triumph of love over logistics, commitment over convenience, and hope over loneliness. Every happy ending in a long distance story is a victory for love itself. Express your feelings with heartfelt <a href='/love-letters' class='text-[#B76E79] underline underline-offset-2 hover:opacity-70 transition-opacity'>love letters</a> and <a href='/love-letters/long-distance-love-letters' class='text-[#B76E79] underline underline-offset-2 hover:opacity-70 transition-opacity'>long distance love letters</a> that bridge the miles."] },
        ],
      }}
      faqs={[
        { question: "Can long distance relationships really work?", answer: "Yes. Long distance relationships require effort, trust, and communication, but many couples not only survive—they thrive and grow stronger through the experience." },
        { question: "How do couples stay connected across distance?", answer: "Through regular video calls, messaging, planned visits, shared activities like watching movies together, and sending thoughtful surprises through the mail." },
        { question: "What is the hardest part of long distance love?", answer: "The hardest part is often the physical absence and the ache of missing everyday moments. But the emotional connection can become incredibly deep." },
        { question: "Are these long distance stories real?", answer: "Yes. LoveVerse long distance stories are shared by real couples who lived the journey of love across miles." },
        { question: "How do you build trust in a long distance relationship?", answer: "Trust is built through consistent communication, honesty about feelings, keeping promises, and showing up for each other despite the distance." },
        { question: "Can long distance love turn into marriage?", answer: "Yes. Many couples who began their relationship across miles go on to build beautiful marriages and lifelong partnerships." },
        { question: "How often should long distance couples communicate?", answer: "Every couple is different. The key is finding a communication rhythm that feels natural and sustainable for both partners without creating pressure." },
        { question: "What makes long distance relationships stronger?", answer: "The intentional effort required to maintain connection often deepens emotional intimacy. Couples learn to communicate more effectively and appreciate every moment together." },
        { question: "How do you survive long distance heartbreak?", answer: "Long distance heartbreak can be especially painful. Allow yourself to grieve, stay connected with supportive friends, and remember that the love you shared was real and meaningful." },
        { question: "What are the best long distance love stories?", answer: "LoveVerse features a collection of beautiful long distance love stories—each showing the unique journey of couples who proved that love knows no distance." },
      ]}
    />
  );
}