import EditorialCategoryPage from "@/components/editorial/EditorialCategoryPage";
import { heartbreakStories } from "../data/heartbreakStories"
import { getSEOTitle } from '@/lib/seo-utils';;
import type { Metadata, Viewport } from "next";

const BASE_URL = "https://www.myloveverse.com";
const HERO_IMAGE = "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781889969/pexels-israyosoy-30938085_xgowap.jpg";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: optimizedTitle || "Heartbreak Stories – Real Breakup Recovery Stories & Emotional Healing | LoveVerse",
  description: "Read real heartbreak stories about breakup recovery, moving on after heartbreak, and emotional healing. Explore authentic breakup experiences, sad love stories, and the quiet strength found after love ends.",
  applicationName: "LoveVerse",
  creator: "LoveVerse Editorial Team",
  publisher: "LoveVerse",
  category: "Heartbreak",
  keywords: [
    "heartbreak stories",
    "breakup recovery stories",
    "healing after heartbreak",
    "emotional growth",
    "moving on stories",
    "love lost",
    "heartache",
    "emotional healing",
    "breakup stories",
    "real breakup stories",
    "emotional breakup story",
    "painful love story",
    "relationship breakup story",
    "lost love stories",
    "healing after breakup",
    "breakup experiences",
    "sad love stories",
    "moving on after breakup",
    "emotional relationship stories",
    "heartbreak journey",
    "relationship recovery",
    "real heartbreak stories",
    "heartbreak recovery",
    "emotional healing stories",
    "breakup advice stories",
  ],
  authors: [{ name: "LoveVerse Editorial Team", url: `${BASE_URL}/authors/loveverse-editorial-team` }],
  alternates: { canonical: `${BASE_URL}/love-stories/heartbreak-stories` },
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
    title: "Heartbreak Stories – Real Breakup Recovery Stories & Emotional Healing | LoveVerse",
    description: "Read real heartbreak stories about breakup recovery, moving on, and healing after heartbreak. Explore authentic breakup experiences that help you heal.",
    url: `${BASE_URL}/love-stories/heartbreak-stories`,
    siteName: "LoveVerse",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: HERO_IMAGE,
        width: 1200,
        height: 630,
        alt: "Heartbreak Stories – Breakup Recovery & Emotional Healing | LoveVerse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Heartbreak Stories – Real Breakup Recovery Stories & Emotional Healing | LoveVerse",
    description: "Read real heartbreak stories about breakup recovery, moving on, and healing after heartbreak.",
    images: [HERO_IMAGE],
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFDF9",
};

export default function Page() {
  return (
    <EditorialCategoryPage
      title="Heartbreak Stories"
      description="Explore emotional heartbreak stories about healing, loss, and the quiet strength that comes from learning to love again after goodbye."
      stories={heartbreakStories}
      heroImage={HERO_IMAGE}
      categorySlug="heartbreak-stories"
      seoContent={{
        intro: "Heartbreak stories honor the profound pain of losing love and the incredible resilience required to heal. These narratives do not shy away from the raw emotion of goodbye—they embrace it, exploring the full spectrum of feelings that accompany the end of a meaningful relationship. From the initial shock of separation to the slow, steady work of rebuilding, these stories offer readers companionship in their own moments of loss. Heartbreak is universal, but it is also deeply personal. LoveVerse heartbreak stories remind us that we are not alone in our pain, and that healing—though slow—is always possible. For practical guidance through your journey, explore our <a href='/relationship-advice/breakups' class='text-[#B76E79] underline underline-offset-2 hover:opacity-70 transition-opacity'>breakup advice</a> and <a href='/relationship-advice' class='text-[#B76E79] underline underline-offset-2 hover:opacity-70 transition-opacity'>relationship advice</a> guides.",
        whyReadersLove: "Heartbreak stories validate pain. Readers find comfort in knowing others have survived similar losses, and they discover strength in the resilience of the human heart. These narratives offer a safe space to grieve, reflect, and ultimately heal. Complement your reading with beautiful <a href='/love-letters' class='text-[#B76E79] underline underline-offset-2 hover:opacity-70 transition-opacity'>love letters</a> and <a href='/love-letters/missing-you-love-letters' class='text-[#B76E79] underline underline-offset-2 hover:opacity-70 transition-opacity'>missing you letters</a> that help articulate the emotions heartbreak brings.",
        sections: [
          { heading: "Healing After Love Ends", paragraphs: ["Healing is not linear. Heartbreak stories show the real process of recovery—the good days, the hard days, and the ordinary moments when grief quietly appears. Readers find comfort in this honesty, recognizing their own journey in the storyteller's words.", "These narratives emphasize that healing does not mean forgetting. It means learning to carry the memory of love without letting it define your future. The bravest characters in heartbreak stories are those who allow themselves to feel, grieve, and slowly open their hearts again. For more emotional narratives that explore similar themes, browse our collection of <a href='/love-stories/emotional-love-stories' class='text-[#B76E79] underline underline-offset-2 hover:opacity-70 transition-opacity'>emotional love stories</a> and <a href='/love-stories/long-distance-love-stories' class='text-[#B76E79] underline underline-offset-2 hover:opacity-70 transition-opacity'>long distance love stories</a>."] },
          { heading: "Breakup Recovery And Self-Discovery", paragraphs: ["Breakups, while painful, often become powerful catalysts for self-discovery. Heartbreak stories explore how loss forces us to confront who we are outside of a relationship—our passions, our strengths, and our capacity for growth.", "Readers find inspiration in these journeys of reinvention. The person who emerges from heartbreak is often stronger, wiser, and more compassionate than before. These stories celebrate the quiet victory of choosing yourself and rebuilding a life you love. Our <a href='/relationship-advice/breakups' class='text-[#B76E79] underline underline-offset-2 hover:opacity-70 transition-opacity'>breakup recovery advice</a> offers practical steps to complement the emotional inspiration found in these narratives."] },
          { heading: "Emotional Growth Through Loss", paragraphs: ["Loss teaches us what matters. Heartbreak stories show how pain can refine our understanding of love, help us set healthier boundaries, and guide us toward relationships that truly honor our worth.", "Emotional growth after heartbreak is one of the most profound human experiences. These narratives remind readers that every ending carries the seed of a new beginning, and that the love we learn to give ourselves is the most important love of all. Sometimes the written word helps heal—explore our collection of <a href='/love-letters' class='text-[#B76E79] underline underline-offset-2 hover:opacity-70 transition-opacity'>love letters</a> and <a href='/love-letters/missing-you-love-letters' class='text-[#B76E79] underline underline-offset-2 hover:opacity-70 transition-opacity'>missing you letters</a> for comfort during difficult times."] },
        ],
      }}
      faqs={[
        { question: "Can heartbreak stories help me heal?", answer: "Yes. Reading about others who have survived similar pain can provide comfort, perspective, and hope for your own healing journey." },
        { question: "Are these stories real?", answer: "These are original LoveVerse narratives inspired by relationship experiences. Characters and events may be adapted for storytelling, as each story's editorial note explains." },
        { question: "Will reading heartbreak stories make me sad?", answer: "They may bring up emotions, but many readers find these stories cathartic and healing rather than simply sad." },
        { question: "How long does it take to heal from heartbreak?", answer: "Healing is different for everyone. These stories show that there is no timeline—only your own unique journey toward peace." },
        { question: "Can heartbreak stories teach me about love?", answer: "Absolutely. Understanding heartbreak helps us understand love more deeply—what we need, what we deserve, and how to build healthier relationships." },
        { question: "Why do heartbreak stories feel relatable?", answer: "Heartbreak is a universal human experience. These stories capture the raw emotions of loss—sadness, anger, confusion, hope—that almost everyone has felt at some point. Readers relate because they see their own pain reflected in someone else's journey." },
        { question: "Can reading breakup stories reduce loneliness?", answer: "Yes. Reading breakup stories reminds us that we are not alone in our pain. Knowing that others have experienced similar emotions and survived creates a powerful sense of connection and reduces the isolation that often accompanies heartbreak." },
        { question: "What is the most emotional breakup story?", answer: "Emotion is deeply personal, and different readers connect with different stories. LoveVerse features a collection of deeply emotional breakup stories, each exploring love, loss, and healing from a unique perspective. Explore our collection to find the story that speaks to your heart." },
        { question: "How do I move on after heartbreak?", answer: "Moving on is a process that looks different for everyone. Give yourself permission to grieve, lean on supportive friends and family, focus on self-care, and be patient with your healing. Heartbreak stories can offer comfort and perspective during this journey." },
        { question: "Can I share my heartbreak story?", answer: "Yes. LoveVerse welcomes heartbreak stories from readers who want to share their journey of loss, healing, and growth." },
      ]}
    />
  );
}
