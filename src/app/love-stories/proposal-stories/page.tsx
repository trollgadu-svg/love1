import EditorialCategoryPage from "@/components/editorial/EditorialCategoryPage";
import { proposalStories } from "../data/proposalStories"
import { getSEOTitle } from '@/lib/seo-utils';;
import type { Metadata, Viewport } from "next";

const BASE_URL = "https://www.myloveverse.com";
const HERO_IMAGE = "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781889691/resized_pexels-10-star-321296-912473_xqispe.webp";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: optimizedTitle || "Proposal Stories – Engagement Stories, Forever Moments & Romantic Proposals | LoveVerse",
  description: "Read original proposal stories about engagement moments, surprise plans, and personal promises. Explore narratives for inspiration, then browse practical proposal ideas.",
  applicationName: "LoveVerse",
  creator: "LoveVerse Editorial Team",
  publisher: "LoveVerse",
  category: "Proposal",
  keywords: [
    "proposal stories",
    "engagement stories",
    "marriage proposals",
    "romantic proposal ideas",
    "forever moments",
    "saying yes",
    "proposal journeys",
    "engagement journey stories",
    "marriage proposal stories",
    "romantic engagement stories",
    "proposal ideas",
    "how to propose",
    "engagement ring stories",
    "surprise proposal stories",
    "wedding proposal stories",
    "romantic marriage proposals",
    "engagement experiences",
    "love proposal stories",
    "creative proposal ideas",
    "unique proposal stories",
    "proposal inspiration",
    "best proposal stories",
    "engagement proposal ideas",
    "proposal planning",
    "proposal inspiration ideas",
    "engagement proposal",
    "proposal speech ideas",
    "romantic proposal experience",
  ],
  authors: [{ name: "LoveVerse Editorial Team", url: `${BASE_URL}/authors/loveverse-editorial-team` }],
  alternates: { canonical: `${BASE_URL}/love-stories/proposal-stories` },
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
    title: "Proposal Stories – Engagement Stories, Forever Moments & Romantic Proposals | LoveVerse",
    description: "Explore romantic proposal stories, engagement journeys, and the unforgettable moment someone says yes.",
    url: `${BASE_URL}/love-stories/proposal-stories`,
    siteName: "LoveVerse",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: HERO_IMAGE,
        width: 1200,
        height: 630,
        alt: "Proposal Stories – Engagement & Forever Moments | LoveVerse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Proposal Stories – Engagement Stories, Forever Moments & Romantic Proposals | LoveVerse",
    description: "Explore romantic proposal stories, engagement journeys, and the unforgettable moment someone says yes.",
    images: [HERO_IMAGE],
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFDF9",
};

export default function Page() {
  return (
    <EditorialCategoryPage
      title="Proposal Stories"
      description="Read emotional proposal stories, romantic engagement journeys, and the unforgettable forever moments when love becomes a promise."
      stories={proposalStories}
      heroImage={HERO_IMAGE}
      categorySlug="proposal-stories"
      seoContent={{
        intro: "Proposal stories capture the single most transformative moment in a romantic relationship—the instant when love transforms into a promise. These narratives celebrate the courage, creativity, and emotional honesty required to ask the most important question of a lifetime. From elaborately planned surprises to spontaneous declarations of forever, every <strong>engagement proposal</strong> carries the same emotional weight: the willingness to choose someone for a lifetime. LoveVerse proposal stories offer readers a glimpse into these beautiful moments, providing <strong>proposal inspiration</strong> and reminding us that the courage to love openly is one of the most beautiful human experiences. For more romantic narratives, explore our <a href='/love-stories/romantic-love-stories' class='text-[#B76E79] underline underline-offset-2 hover:opacity-70 transition-opacity'>Romantic Love Stories</a> and <a href='/love-stories/real-love-stories' class='text-[#B76E79] underline underline-offset-2 hover:opacity-70 transition-opacity'>Real Love Stories</a> collections.",
        whyReadersLove: "Proposal stories are pure emotional gold. Readers love the anticipation, the romantic setup, and the overwhelming joy of the yes. These stories remind us that true love is worth the risk of asking and that the <strong>best proposal stories</strong> come from the heart. For planning your own special moment, our <a href='/proposal-ideas' class='text-[#B76E79] underline underline-offset-2 hover:opacity-70 transition-opacity'>Proposal Ideas</a> and <a href='/quotes/love-proposal-quotes' class='text-[#B76E79] underline underline-offset-2 hover:opacity-70 transition-opacity'>Proposal Quotes</a> offer additional <strong>proposal inspiration ideas</strong> to help craft the perfect question.",
        sections: [
          { heading: "Romantic Engagement Journeys", paragraphs: ["Every <strong>engagement proposal</strong> begins with a story—a couple, their history, and the moment one person decides it is time. These narratives explore the journey leading to the question: the shared memories, the inside jokes, the challenges overcome together. Readers fall in love with the couple before the ring ever appears, making these some of the <strong>best proposal stories</strong> ever shared.", "The emotional buildup is what makes <strong>engagement proposal ideas</strong> unforgettable. The nervousness, the hope, the carefully chosen words—all of it builds toward a moment that changes everything. LoveVerse captures this journey with beautiful detail, offering readers a <strong>romantic proposal experience</strong> through every story. After reading, explore heartfelt <a href='/quotes/love-proposal-quotes' class='text-[#B76E79] underline underline-offset-2 hover:opacity-70 transition-opacity'>Engagement Wishes</a> and <a href='/quotes/marriage-quotes' class='text-[#B76E79] underline underline-offset-2 hover:opacity-70 transition-opacity'>Wedding Wishes</a> to celebrate the journey ahead."] },
          { heading: "Forever Moments And The Courage To Ask", paragraphs: ["Asking someone to spend their life with you requires extraordinary courage. Proposal stories celebrate this bravery, showing readers that the risk of vulnerability is always worth taking. Whether the <strong>marriage proposal</strong> is public or private, grand or simple, the courage to speak your heart is what makes these stories inspiring. Our <a href='/love-stories/soulmate-stories' class='text-[#B76E79] underline underline-offset-2 hover:opacity-70 transition-opacity'>Soulmate Stories</a> collection explores similar themes of destined love and lifelong commitment.", "The yes is only part of the magic. The real beauty lies in the moment of connection—when two people look at each other and know, without doubt, that they have found their person. These forever moments stay with readers long after the story ends. For more <strong>engagement proposal ideas</strong> and <strong>proposal planning</strong> inspiration, we invite you to immerse yourself in every story. Many readers also find that reading <strong>proposal speech ideas</strong> within these narratives helps them prepare for their own special moment."] },
          { heading: "Creative Proposal Ideas Inspired By Real Stories", paragraphs: ["Real proposal stories are the ultimate source of <strong>proposal inspiration</strong> for those planning their own forever moment. From destination proposals on sun-drenched beaches to intimate family gatherings where generations witness the question, each approach carries its own magic. <strong>Destination proposals</strong> transform a beautiful location into an unforgettable memory—whether it is a Parisian sunset, a Santorini balcony overlooking the Aegean Sea, or a quiet mountain trail that holds personal significance. The key is choosing a place that reflects the couple's unique story and shared adventures.", "<strong>Family proposals</strong> honor the importance of loved ones by including children from previous relationships, parents, or close friends in the moment. These proposals emphasize that marriage is about building a larger family and a shared future. <strong>Intimate proposals</strong>, often occurring in the comfort of home or a private setting, prove that grandeur is not required for profound romance—sometimes the quietest moments carry the deepest meaning. <strong>Surprise proposals</strong> capture genuine shock and joy, from elaborate ruses to unexpected moments that catch the partner completely off guard. <strong>Personalized proposals</strong> weave elements of the relationship into the moment—recreating a first date, incorporating a shared hobby, or using a meaningful song or location. For more romantic content that pairs beautifully with these stories, explore our <a href='/love-stories/romantic-love-stories' class='text-[#B76E79] underline underline-offset-2 hover:opacity-70 transition-opacity'>Romantic Love Stories</a> and discover <a href='/quotes/love-proposal-quotes' class='text-[#B76E79] underline underline-offset-2 hover:opacity-70 transition-opacity'>Proposal Quotes</a> to inspire your own words."] },
        ],
      }}
      faqs={[
        { question: "What makes a proposal story unforgettable?", answer: "The most unforgettable proposals come from the heart. When the moment reflects the couple's unique love story, it becomes truly magical." },
        { question: "Are these real proposal stories?", answer: "These are original LoveVerse narratives inspired by relationship experiences. Characters and events may be adapted for storytelling, as each story's editorial note explains." },
        { question: "Can I get proposal ideas from these stories?", answer: "Absolutely. Many readers find creative inspiration for their own proposals from the beautiful stories shared here." },
        { question: "What is the most romantic proposal story?", answer: "Romance is personal. Explore our collection to find the proposal story that resonates with your heart." },
        { question: "How do I plan a romantic proposal?", answer: "Start with your partner's personality. The best proposals feel authentic and reflect your unique relationship journey." },
        { question: "Can I share my proposal story?", answer: "Yes. LoveVerse invites readers to share their proposal journey and inspire others with their forever moment." },
        { question: "What are creative proposal ideas?", answer: "Creative proposals reflect the couple's unique story—whether it's recreating your first date, proposing at a meaningful location, or incorporating shared hobbies and interests." },
        { question: "How do I know when it's the right time to propose?", answer: "The right time feels different for every couple. Trust your intuition—if you feel deeply committed and aligned about the future, it may be the right moment." },
        { question: "Should proposals be public or private?", answer: "Choose what feels authentic to your relationship. Some couples love the energy of a public proposal, while others cherish the intimacy of a private moment." },
        { question: "What do proposal stories teach us about love?", answer: "Proposal stories remind us that love is about courage—the courage to commit, to be vulnerable, and to choose someone for a lifetime." },
      ]}
    />
  );
}
