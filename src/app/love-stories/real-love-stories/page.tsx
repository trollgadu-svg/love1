import LoveStoryCategoryPage from "@/components/loveStories/LoveStoryCategoryPage";

import {
  realLoveStories,
} from "../data/realLoveStories";

export const metadata = {
  title:
    "Real Love Stories & Romantic Experiences | LoveVerse",

  description:
    "Explore emotional real love stories, unforgettable romantic memories and relationship journeys.",

  keywords: [
    "real love stories",
    "authentic romance stories",
    "relationship memories",
    "real romance experiences",
    "true love stories",
    "emotional real love",
    "everyday romance stories",
    "authentic love journeys",
  ],

  alternates: {
    canonical:
      "https://myloveverse.com/love-stories/real-love-stories",
  },
};

export default function Page() {
  return (
    <LoveStoryCategoryPage
      title="Real Love Stories"
      description="Discover beautiful real romantic stories filled with unforgettable moments, emotional journeys and forever memories."
      heroBadge="Real Romance Collection"
      heroHeadline="True Love Stories"
      heroAccentHeadline="From Real Hearts"
      heroDescription="Read authentic stories of love, romance, and the everyday moments that turn a relationship into a cherished memory."
      quickFactsTitle="Quick Facts"
      quickFactsSubheading="The Heart of Real Romance"
      popularThemesTitle="Popular Real Romance Themes"
      popularThemesSubheading="Real Romance Themes Couples Love"
      quickFacts={[
        { label: "Origin", value: "Real-life experiences" },
        { label: "Emotion", value: "True connection" },
        { label: "Theme", value: "Long-lasting love" },
        { label: "Moment", value: "Everyday magic" },
      ]}
      seoSections={[
        {
          heading: "The Beauty Of Real Love Stories",
          paragraphs: [
            "Real love stories are meaningful because they reflect the imperfect, heartfelt reality of relationships.",
            "These stories celebrate the small victories, honest conversations, and memories that make love feel genuine.",
          ],
        },
        {
          heading: "Why Authentic Romance Inspires Us",
          paragraphs: [
            "Readers connect with true stories because they reveal the emotional truth behind every relationship.",
            "Whether joyful or challenging, authentic love stories remind us that real love is worth cherishing.",
          ],
        },
      ]}
      popularThemes={[
        "Everyday Romance",
        "First Dates",
        "Couple Milestones",
        "Relationship Growth",
        "True Devotion",
      ]}
      faqs={[
        {
          question: "What makes a love story feel real?",
          answer:
            "A real love story feels honest, relatable, and grounded in the emotional experiences that couples actually face.",
        },
        {
          question: "Can real stories be romantic?",
          answer:
            "Yes. Real stories often contain the most romantic moments because they are rooted in authentic connection.",
        },
        {
          question: "What makes real love stories meaningful?",
          answer:
            "They are meaningful because they reflect everyday challenges, honest communication, and real emotional growth.",
        },
        {
          question: "How do real stories build trust?",
          answer:
            "By showing how couples support each other through ups and downs and stay committed through real-life pressures.",
        },
        {
          question: "Why do readers like authentic romance?",
          answer:
            "Because it feels believable, encouraging, and easier to imagine in their own lives.",
        },
        {
          question: "Can real love stories include struggle?",
          answer:
            "Yes. Real love often includes struggle, and these stories show how that struggle can lead to deeper connection.",
        },
        {
          question: "Do real stories always end happily?",
          answer:
            "Not always, but the most impactful endings often show growth, acceptance, and renewed commitment.",
        },
        {
          question: "How do real stories inspire compassion?",
          answer:
            "They help readers empathize with situations they may have faced or may face in their own relationships.",
        },
        {
          question: "What themes are common in real romance?",
          answer:
            "Everyday romance, milestones, communication struggles, and personal transformation are common themes.",
        },
        {
          question: "How can real stories help a couple today?",
          answer:
            "By modeling healthy behaviors and showing how love can survive through ordinary yet meaningful moments.",
        },
      ]}
      relatedLinks={[
        { label: "Romantic Love Stories", href: "/love-stories/romantic-love-stories" },
        { label: "Emotional Love Stories", href: "/love-stories/emotional-love-stories" },
        { label: "Soulmate Stories", href: "/love-stories/soulmate-stories" },
        { label: "Proposal Stories", href: "/love-stories/proposal-stories" },
        { label: "Long Distance Love Stories", href: "/love-stories/long-distance-love-stories" },
        { label: "All Love Stories", href: "/love-stories" },
      ]}
      finalSeoHeading="Real Love, Real Memories"
      finalSeoParagraphs={[
        "Real love stories are full of honest emotion, memorable moments, and the quiet reassurance that love can be beautiful in the everyday.",
        "These stories invite readers to celebrate love as it truly is—imperfect, enduring, and deeply meaningful.",
      ]}
      stories={realLoveStories}
    />
  );
}