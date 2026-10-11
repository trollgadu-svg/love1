import EditorialCategoryPage from "@/components/editorial/EditorialCategoryPage";
import { soulmateStories } from "../data/soulmateStories"
import { getSEOTitle } from '@/lib/seo-utils';;
import type { Metadata, Viewport } from "next";

const BASE_URL = "https://www.myloveverse.com";
const HERO_IMAGE = "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781889696/resized_pexels-asadphoto-1024981_tyw38o.webp";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: optimizedTitle || "Soulmate Stories – Destiny, Twin Flame & Forever Love Journeys | LoveVerse",
  description: "Read emotional soulmate stories about destiny, twin flame connections, forever love, and the unforgettable moment two souls recognize each other across time. Explore destined love, soulmate connections, and the beauty of finding your person.",
  applicationName: "LoveVerse",
  creator: "LoveVerse Editorial Team",
  publisher: "LoveVerse",
  category: "Soulmate",
  keywords: [
    "soulmate stories",
    "destiny love stories",
    "twin flame connections",
    "forever love stories",
    "soulmate connection",
    "meant to be together",
    "romantic destiny",
    "emotional soulmate journeys",
    "twin flame stories",
    "destined love stories",
    "soulmate relationship stories",
    "finding your soulmate",
    "soulmate connection stories",
    "twin flame journey",
    "forever bond stories",
    "soulmate recognition",
    "love destiny stories",
    "soulmate experiences",
    "twin flame love stories",
    "eternal love stories",
  ],
  authors: [{ name: "LoveVerse Editorial Team", url: `${BASE_URL}/authors/loveverse-editorial-team` }],
  alternates: { canonical: `${BASE_URL}/love-stories/soulmate-stories` },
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
    title: "Soulmate Stories – Destiny, Twin Flame & Forever Love Journeys | LoveVerse",
    description: "Explore soulmate connection stories, destined love, twin flame journeys and emotional forever bonds.",
    url: `${BASE_URL}/love-stories/soulmate-stories`,
    siteName: "LoveVerse",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: HERO_IMAGE,
        width: 1200,
        height: 630,
        alt: "Soulmate Stories – Destiny & Forever Love Journeys | LoveVerse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Soulmate Stories – Destiny, Twin Flame & Forever Love Journeys | LoveVerse",
    description: "Explore soulmate connection stories, destined love, twin flame journeys and emotional forever bonds.",
    images: [HERO_IMAGE],
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFDF9",
};

export default function Page() {
  return (
    <EditorialCategoryPage
      title="Soulmate Stories"
      description="Explore emotional soulmate stories about destiny, twin flame connections, and the forever bonds that transcend time and distance."
      stories={soulmateStories}
      heroImage={HERO_IMAGE}
      categorySlug="soulmate-stories"
      seoContent={{
        intro: "Soulmate stories remind us that some connections are written in the stars. Whether you believe in one true soulmate or the soulmates we choose to build together, these narratives capture the profound moment when two people recognize something timeless in each other. Each story explores the quiet certainty of knowing you have found the person who feels like home. From chance encounters that feel destined to relationships that grow stronger through every challenge, soulmate stories celebrate the deep emotional bond that defines love at its most transformative. These are not fairy tales—they are real experiences shared by real people who dared to believe in something deeper.",
        whyReadersLove: "Readers are drawn to soulmate stories because they speak to the universal longing for a connection that feels preordained. These narratives offer hope, reassurance, and the beautiful reminder that meaningful love is possible. They validate the feeling that some people enter our lives for a reason, and that love can be both gentle and powerful.",
        sections: [
          {
            heading: "Destiny And Romantic Connections",
            paragraphs: [
              "Destiny in love often feels like a series of small moments leading to one life-changing meeting. Soulmate stories capture this beautifully—missed trains, wrong turns, unexpected encounters that rearrange our lives forever. Readers love the magic of ordinary moments becoming extraordinary.",
              "When two people meet against all odds, the story feels larger than life. These narratives remind us that love often arrives when we least expect it, and that timing—however mysterious—plays a role in every great romance. The belief that some meetings are meant to be gives soulmate stories their emotional power.",
            ],
          },
          {
            heading: "Twin Flame Connections",
            paragraphs: [
              "Twin flame relationships are often described as mirror connections—intense, transformative, and deeply reflective. Unlike casual romance, twin flame bonds push both individuals to grow, heal, and become their most authentic selves. Soulmate stories that explore this dynamic offer readers a glimpse into love as a catalyst for personal evolution.",
              "These narratives are not always easy. Twin flame connections can involve separation, challenge, and profound self-discovery. But the depth of emotion and the sense of recognition make these stories unforgettable. Readers connect with the raw honesty and the belief that love can be both a comfort and a call to become more.",
            ],
          },
          {
            heading: "Forever Love And Emotional Bonds",
            paragraphs: [
              "Forever love in soulmate stories is not about perfection—it is about persistence. These narratives show couples who choose each other through joy and hardship, growth and change. The emotional bond between soulmates is built on trust, vulnerability, and the quiet commitment to stay present through every season of life.",
              "Readers find comfort in the enduring quality of these relationships. In a world where love can feel fleeting, soulmate stories offer the reassurance that deep, lasting connection is real. They celebrate the beauty of growing old together, of knowing someone so completely that words become unnecessary.",
            ],
          },
          {
            heading: "How Soulmate Stories Inspire Hope",
            paragraphs: [
              "Soulmate stories inspire hope because they affirm that love is not random. Whether through fate, timing, or conscious choice, these narratives suggest that meaningful relationships are available to those who remain open to connection. They encourage readers to trust their hearts, pay attention to signs, and believe in the possibility of profound love.",
              "For those who have not yet found their person, soulmate stories offer a vision of what is possible. For those who have, they validate the miracle of having found someone who feels like a mirror to the soul. Hope, after all, is the quiet thread that runs through every great love story.",
            ],
          },
        ],
      }}
      faqs={[
        { question: "Are soulmates real?", answer: "Many people believe soulmates are real—whether as destined partners or as connections we build through deep emotional commitment. Soulmate stories celebrate both perspectives and show that meaningful love is possible." },
        { question: "How do you know someone is your soulmate?", answer: "Soulmate recognition often feels like coming home—a deep sense of comfort, understanding, and being truly seen. These stories capture that unique moment of knowing." },
        { question: "What is a twin flame?", answer: "A twin flame is often described as a mirror soul—a connection that challenges you to grow, heal, and become your highest self. Unlike soulmates, twin flame bonds are intensely transformative." },
        { question: "Can soulmate stories help me believe in love again?", answer: "Yes. Soulmate stories remind readers that deep, meaningful connections are real and possible. They offer hope and emotional reassurance." },
        { question: "Are soulmate relationships perfect?", answer: "No. Soulmate relationships require effort, communication, and growth. What makes them special is the depth of emotional connection and the commitment to stay present through challenges." },
        { question: "What makes soulmate stories different from other love stories?", answer: "Soulmate stories emphasize destiny, emotional recognition, and a sense of timeless connection. They focus on the journey of finding a person who feels like home." },
        { question: "Can I share my soulmate story on LoveVerse?", answer: "Yes! LoveVerse welcomes real soulmate stories from readers who want to share their journey of destiny, connection, and forever love." },
        { question: "Why are soulmate stories so emotional?", answer: "Soulmate stories explore the deepest human longing—to be truly known and deeply loved. That vulnerability makes them profoundly emotional and relatable." },
        { question: "How do I know if I've found my soulmate?", answer: "Many describe it as a feeling of deep recognition—as if you've known the person before. You feel completely yourself around them, and the connection transcends surface-level attraction." },
        { question: "Can soulmate stories help with loneliness?", answer: "Yes. Soulmate stories offer hope and remind readers that deep connections are possible. They provide comfort and inspiration during seasons of waiting." },
      ]}
    />
  );
}