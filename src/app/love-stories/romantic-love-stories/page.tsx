import LoveStoryCategoryPage from "@/components/loveStories/LoveStoryCategoryPage";

import {
  romanticLoveStories,
} from "../data/romanticLoveStories";

export const metadata = {
  title:
    "Romantic Love Stories & Forever Memories | LoveVerse",

  description:
    "Explore romantic relationship stories, emotional love journeys and unforgettable forever moments.",

  keywords: [
    "romantic love stories",
    "love stories",
    "romantic relationship stories",
    "emotional romance",
    "forever love memories",
    "romantic journey stories",
    "heartfelt love tales",
    "romantic love moments",
  ],

  alternates: {
    canonical:
      "https://myloveverse.com/love-stories/romantic-love-stories",
  },
};

export default function Page() {
  return (
    <LoveStoryCategoryPage
      title="Romantic Love Stories"
      description="Read beautiful romantic stories filled with emotional relationship memories, forever promises and magical love moments."
      heroBadge="Romantic Memories Collection"
      heroHeadline="Romantic Love"
      heroAccentHeadline="Stories For The Heart"
      heroDescription="Discover romantic stories that celebrate tender moments, starry nights, and love that feels timeless."
      quickFactsTitle="Quick Facts"
      quickFactsSubheading="The Heart of Romantic Love"
      popularThemesTitle="Popular Romantic Love Themes"
      popularThemesSubheading="Romantic Love Themes Couples Love"
      quickFacts={[
        { label: "Mood", value: "Dreamy romance" },
        { label: "Emotion", value: "Warmth & joy" },
        { label: "Setting", value: "Everyday magic" },
        { label: "Promise", value: "Forever memories" },
      ]}
      seoSections={[
        {
          heading: "Why Romantic Stories Inspire Us",
          paragraphs: [
            "Romantic love stories remind us of the beauty in everyday gestures, shared dreams, and the quiet moments that feel unforgettable.",
            "These stories show how romance can be both grand and simple, and how love grows stronger with care, trust, and meaningful connection.",
          ],
        },
        {
          heading: "The Heart Of Lasting Love",
          paragraphs: [
            "Romantic stories often highlight the gestures, conversations, and memories that make a relationship feel cherished.",
            "They inspire readers to celebrate love in all its forms and to hold onto the moments that make romance feel real.",
          ],
        },
      ]}
      popularThemes={[
        "Candlelight Dates",
        "Love Letters",
        "Forever Promises",
        "Sunset Moments",
        "Couple Adventures",
      ]}
      faqs={[
        {
          question: "What makes a love story romantic?",
          answer:
            "A romantic story brings emotional depth, intimacy, and the sense that two people truly enjoy being together.",
        },
        {
          question: "Can romantic stories feel real?",
          answer:
            "Yes. Many romantic stories are inspired by true experiences and everyday moments that become meaningful over time.",
        },
        {
          question: "How do romantic stories inspire readers?",
          answer:
            "They encourage readers to notice the small gestures and shared moments that make love feel special.",
        },
        {
          question: "What is the heart of romantic love stories?",
          answer:
            "This genre is about tenderness, trust, and the emotional warmth that grows through shared experiences.",
        },
        {
          question: "Can romance be simple and still powerful?",
          answer:
            "Yes. Simple acts of kindness and sincere affection can make the most powerful romantic memories.",
        },
        {
          question: "Why do romantic stories remain popular?",
          answer:
            "Because they remind readers that love can be beautiful, hopeful, and deeply meaningful in everyday life.",
        },
        {
          question: "What themes appear in romantic stories?",
          answer:
            "Themes like candlelit dates, love letters, and sunset walks often appear in romantic love stories.",
        },
        {
          question: "Are romantic stories about passion or comfort?",
          answer:
            "They can be about both—passion in the moment and the comfort that comes from feeling truly cared for.",
        },
        {
          question: "How do romantic stories stay timeless?",
          answer:
            "By capturing emotions that feel universal and by showing how love can grow through everyday connection.",
        },
        {
          question: "What makes a romantic ending satisfying?",
          answer:
            "A satisfying ending feels hopeful, authentic, and true to the relationship’s emotional journey.",
        },
      ]}
      relatedLinks={[
        { label: "Soulmate Stories", href: "/love-stories/soulmate-stories" },
        { label: "Proposal Stories", href: "/love-stories/proposal-stories" },
        { label: "Real Love Stories", href: "/love-stories/real-love-stories" },
        { label: "Emotional Love Stories", href: "/love-stories/emotional-love-stories" },
        { label: "Long Distance Love Stories", href: "/love-stories/long-distance-love-stories" },
        { label: "All Love Stories", href: "/love-stories" },
      ]}
      finalSeoHeading="Celebrate Romantic Connection"
      finalSeoParagraphs={[
        "Romantic love stories help readers feel hopeful, inspired, and reminded that love can be found in beautiful shared moments.",
        "These stories capture the warmth of true connection and the promise of a love that lasts.",
      ]}
      stories={romanticLoveStories}
    />
  );
}