import LoveStoryCategoryPage from "@/components/loveStories/LoveStoryCategoryPage";

import {
  emotionalStories,
} from "../data/emotionalStories";

export const metadata = {
  title:
    "Emotional Love Stories That Touch Hearts | LoveVerse",

  description:
    "Read emotional romantic stories, relationship memories and unforgettable love journeys.",

  keywords: [
    "emotional love stories",
    "heartfelt romance stories",
    "relationship memories",
    "emotional relationship stories",
    "romantic love journeys",
    "love stories that touch hearts",
    "emotional romance",
    "heartfelt love journeys",
  ],

  alternates: {
    canonical:
      "https://myloveverse.com/love-stories/emotional-love-stories",
  },
};

export default function Page() {
  return (
    <LoveStoryCategoryPage
      title="Emotional Love Stories"
      description="Discover emotional romantic stories filled with love, memories, heartbreak and unforgettable relationship moments."
      heroBadge="Emotional Romance Collection"
      heroHeadline="Stories That Touch"
      heroAccentHeadline="The Heart"
      heroDescription="Experience moving love journeys that celebrate vulnerability, emotional depth and the beauty of feeling deeply connected."
      quickFactsTitle="Quick Facts"
      quickFactsSubheading="The Heart of Emotional Romance"
      popularThemesTitle="Popular Emotional Romance Themes"
      popularThemesSubheading="Emotional Romance Themes Couples Love"
      quickFacts={[
        { label: "Emotion", value: "Heartfelt depth" },
        { label: "Themes", value: "Love, loss, healing" },
        { label: "Style", value: "Honest and intimate" },
        { label: "Mood", value: "Warmly emotional" },
      ]}
      seoSections={[
        {
          heading: "Why Emotional Love Stories Matter",
          paragraphs: [
            "Emotional love stories are powerful because they reflect real feelings, vulnerability, and the complexity of modern romance.",
            "These stories show that love is not always perfect, but it is always meaningful when it is honest and deeply felt.",
          ],
        },
        {
          heading: "Finding Beauty In Every Romantic Moment",
          paragraphs: [
            "From quiet confessions to emotional reunions, these stories highlight the moments that make relationships unforgettable.",
            "Each tale proves that emotional intimacy is a core part of a lasting connection, and that love grows stronger when it is shared openly.",
          ],
        },
      ]}
      popularThemes={[
        "First Love Reflections",
        "Heartfelt Confessions",
        "Healing After Heartbreak",
        "Emotional Growth",
        "Soulful Romance",
      ]}
      faqs={[
        {
          question: "What makes an emotional love story special?",
          answer:
            "It captures honest feelings, vulnerability, and the emotional highs and lows that come with deep romantic connection.",
        },
        {
          question: "Are emotional stories good for inspiration?",
          answer:
            "Yes. They remind readers that real love includes both joy and pain, and that emotional honesty builds stronger relationships.",
        },
        {
          question: "How do emotional stories help readers?",
          answer:
            "They validate intense feelings, show emotional growth, and encourage readers to embrace vulnerability in their own relationships.",
        },
        {
          question: "Can love stories be both sad and hopeful?",
          answer:
            "Absolutely. The most memorable stories often mix heartache and healing, proving that love can still be meaningful through pain.",
        },
        {
          question: "Why do emotional stories feel authentic?",
          answer:
            "Because they focus on real emotions, true conflict, and the small details that make relationships feel human and relatable.",
        },
        {
          question: "What should readers look for in emotional romance?",
          answer:
            "Look for characters who grow, communicate honestly, and find comfort in shared vulnerability and trust.",
        },
        {
          question: "Can emotional stories help couples connect?",
          answer:
            "Yes. Reading about emotional experiences can help partners discuss their own feelings and deepen their understanding of each other.",
        },
        {
          question: "Do emotional love stories always end happily?",
          answer:
            "Not always. Many end with bittersweet growth, which can still feel powerful and uplifting for readers.",
        },
        {
          question: "What emotion is most common in these stories?",
          answer:
            "Hope is common, even when sadness appears, because these stories often show how love persists despite challenges.",
        },
        {
          question: "How do emotional stories stay memorable?",
          answer:
            "By highlighting the moments when characters choose honesty, bravery, and compassion in the face of emotional risk.",
        },
      ]}
      relatedLinks={[
        { label: "Real Love Stories", href: "/love-stories/real-love-stories" },
        { label: "Heartbreak Stories", href: "/love-stories/heartbreak-stories" },
        { label: "Soulmate Stories", href: "/love-stories/soulmate-stories" },
        { label: "Romantic Love Stories", href: "/love-stories/romantic-love-stories" },
        { label: "Proposal Stories", href: "/love-stories/proposal-stories" },
        { label: "All Love Stories", href: "/love-stories" },
      ]}
      finalSeoHeading="Feel Every Love Journey"
      finalSeoParagraphs={[
        "Emotional love stories celebrate the beautiful and messy sides of romance that make every relationship feel alive.",
        "From joyful moments to tender healing, these stories remind us that love is strongest when it is felt deeply.",
      ]}
      stories={emotionalStories}
    />
  );
}