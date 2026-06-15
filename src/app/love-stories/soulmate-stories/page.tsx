import LoveStoryCategoryPage from "@/components/loveStories/LoveStoryCategoryPage";
import { soulmateStories } from "../data";

// Story data module import for soulmate stories
export const metadata = {
  title:
    "Beautiful Soulmate Stories & Forever Love | LoveVerse",

  description:
    "Read emotional soulmate stories, forever love journeys and unforgettable romantic experiences.",

  keywords: [
    "soulmate stories",
    "forever love stories",
    "destiny romance stories",
    "emotional soulmate journeys",
    "soulmate relationship stories",
    "love that feels destined",
    "romantic soulmate tales",
    "soulmate love journeys",
  ],

  alternates: {
    canonical:
      "https://myloveverse.com/love-stories/soulmate-stories",
  },
};

export default function Page() {
  return (
    <LoveStoryCategoryPage
      title="Soulmate Stories"
      description="Explore beautiful soulmate stories filled with destiny, forever love and emotional relationship journeys."
      heroBadge="Soulmate Romance Collection"
      heroHeadline="When Two Souls"
      heroAccentHeadline="Find Each Other"
      heroDescription="Read uplifting stories of soulmate connections, deep emotional chemistry, and love that feels destined."
      quickFactsTitle="Quick Facts"
      quickFactsSubheading="The Heart of Soulmate Romance"
      popularThemesTitle="Popular Soulmate Romance Themes"
      popularThemesSubheading="Soulmate Romance Themes Couples Love"
      quickFacts={[
        { label: "Bond", value: "Unforgettable connection" },
        { label: "Theme", value: "Destiny and love" },
        { label: "Feeling", value: "Soulful romance" },
        { label: "Journey", value: "Heartfelt discovery" },
      ]}
      seoSections={[
        {
          heading: "What Makes Soulmate Stories Magical",
          paragraphs: [
            "Soulmate stories celebrate the rare feeling of meeting someone who seems to understand you completely.",
            "These tales are about emotional resonance, shared purpose, and the way true love can feel both effortless and profound.",
          ],
        },
        {
          heading: "Finding Forever In The Small Moments",
          paragraphs: [
            "Many soulmate stories begin with small moments that unexpectedly grow into lifelong connection.",
            "The most memorable stories highlight how two people feel seen, supported, and truly home with one another.",
          ],
        },
      ]}
      popularThemes={[
        "Destined Connections",
        "Instant Chemistry",
        "Shared Dreams",
        "Deep Emotional Bonds",
        "Forever Love",
      ]}
      faqs={[
        {
          question: "How do soulmate stories differ from regular love stories?",
          answer:
            "Soulmate stories focus on deep emotional connection, destiny, and the feeling that two people were meant to find one another.",
        },
        {
          question: "Can soulmate stories be true?",
          answer:
            "Yes. Many couples describe soulmate love as a strong emotional bond and a sense of belonging with their partner.",
        },
        {
          question: "What makes someone feel like a soulmate?",
          answer:
            "It feels like being truly seen, understood, and instinctively connected at a deeper level than before.",
        },
        {
          question: "Are soulmate stories always romantic?",
          answer:
            "Most are romantic, but they also often include emotional honesty, shared values, and a sense of comfort.",
        },
        {
          question: "Can soulmate bonds grow over time?",
          answer:
            "Yes. Many soulmate stories start with attraction and deepen through shared experiences and emotional trust.",
        },
        {
          question: "What themes appear in soulmate stories?",
          answer:
            "Themes of destiny, synchronicity, healing, and mutual support are common in soulmate narratives.",
        },
        {
          question: "Do soulmate stories encourage self-reflection?",
          answer:
            "They often do, because finding a soulmate can prompt people to understand themselves more deeply.",
        },
        {
          question: "Can soulmate stories help you believe in love?",
          answer:
            "Yes. They offer hopeful examples of deep connection and the idea that love can feel meant to be.",
        },
        {
          question: "Is destiny important in soulmate stories?",
          answer:
            "Destiny is a common theme, but the most meaningful stories still emphasize effort, communication, and care.",
        },
        {
          question: "How do soulmate stories end well?",
          answer:
            "With mutual understanding, lasting commitment, and the sense that both people choose each other every day.",
        },
      ]}
      relatedLinks={[
        { label: "Romantic Love Stories", href: "/love-stories/romantic-love-stories" },
        { label: "Real Love Stories", href: "/love-stories/real-love-stories" },
        { label: "Long Distance Love Stories", href: "/love-stories/long-distance-love-stories" },
        { label: "Proposal Stories", href: "/love-stories/proposal-stories" },
        { label: "Emotional Love Stories", href: "/love-stories/emotional-love-stories" },
        { label: "All Love Stories", href: "/love-stories" },
      ]}
      finalSeoHeading="True Soulmate Connection"
      finalSeoParagraphs={[
        "Soulmate stories inspire hope and remind us that deep emotional connection is possible when two people truly see each other.",
        "These tales encourage us to trust our hearts and cherish the love that feels meant to last.",
      ]}
      stories={soulmateStories}
    />
  );
}