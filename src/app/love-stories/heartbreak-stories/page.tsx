import LoveStoryCategoryPage from "@/components/loveStories/LoveStoryCategoryPage";

import {
  heartbreakStories,
} from "../data/heartbreakStories";

export const metadata = {
  title:
    "Heartbreak Stories Full Of Emotions | LoveVerse",

  description:
    "Read painful heartbreak stories, emotional relationship memories and unforgettable love experiences.",

  keywords: [
    "heartbreak stories",
    "emotional breakup stories",
    "relationship loss stories",
    "healing after heartbreak",
    "love lost stories",
    "heartache romance",
    "breakup recovery stories",
    "emotional love stories",
  ],

  alternates: {
    canonical:
      "https://myloveverse.com/love-stories/heartbreak-stories",
  },
};

export default function Page() {
  return (
    <LoveStoryCategoryPage
      title="Heartbreak Stories"
      description="Explore emotional heartbreak stories filled with painful memories, love, loss and unforgettable relationship moments."
      heroBadge="Heartbreak Collection"
      heroHeadline="Love Lost and"
      heroAccentHeadline="Lessons Learned"
      heroDescription="Read emotional stories of heartbreak, healing, and the quiet strength that comes from loving and letting go."
      quickFactsTitle="Quick Facts"
      quickFactsSubheading="The Heart of Heartbreak Romance"
      popularThemesTitle="Popular Heartbreak Romance Themes"
      popularThemesSubheading="Heartbreak Romance Themes Couples Love"
      quickFacts={[
        { label: "Emotion", value: "Loss & healing" },
        { label: "Theme", value: "Breakups and growth" },
        { label: "Tone", value: "Raw and honest" },
        { label: "Outcome", value: "Hope and recovery" },
      ]}
      seoSections={[
        {
          heading: "Why Heartbreak Stories Still Matter",
          paragraphs: [
            "Heartbreak stories remind us that pain is part of love and that recovery often leads to greater emotional strength.",
            "These stories help readers feel understood, process their feelings, and recognize that healing is a journey worth sharing.",
          ],
        },
        {
          heading: "From Hurt To Healing",
          paragraphs: [
            "Every heartbreak story carries a lesson—about self-worth, communication, or the importance of letting go when it’s time.",
            "The most powerful stories show that love can still exist after loss, often guiding people toward new beginnings and deeper self-awareness.",
          ],
        },
      ]}
      popularThemes={[
        "Breakup Reflections",
        "Emotional Recovery",
        "Moving On",
        "Second Chances",
        "Soulful Healing",
      ]}
      faqs={[
        {
          question: "Can heartbreak stories help with healing?",
          answer:
            "Yes. Reading about others’ emotional journeys can help people process their own feelings and feel less alone.",
        },
        {
          question: "Why are heartbreak stories inspiring?",
          answer:
            "They show that pain can lead to growth, new clarity, and the possibility of future love after loss.",
        },
        {
          question: "What can readers learn from heartbreak stories?",
          answer:
            "They learn about resilience, gratefulness for the good moments, and how to move forward with self-respect.",
        },
        {
          question: "Are heartbreak stories simply sad?",
          answer:
            "No. Many also celebrate healing, fresh starts, and the emotional strength that follows difficult relationships.",
        },
        {
          question: "How do heartbreak stories build empathy?",
          answer:
            "They help readers understand different perspectives on love and loss, encouraging compassion for themselves and others.",
        },
        {
          question: "Can heartbreak change how someone loves again?",
          answer:
            "Yes. After heartbreak, many people develop clearer boundaries, stronger self-awareness, and healthier expectations.",
        },
        {
          question: "What role does closure play in these stories?",
          answer:
            "Closure often appears as emotional acceptance, honest conversation, or the decision to prioritize personal growth over regret.",
        },
        {
          question: "Is it okay for heartbreak stories to end without reunion?",
          answer:
            "Absolutely. Sometimes the strongest ending is one where someone chooses healing and a brighter future.",
        },
        {
          question: "How do these stories stay meaningful?",
          answer:
            "By focusing on the emotional lessons learned and the way characters rebuild their lives after loss.",
        },
        {
          question: "Can heartbreak lead to a healthier romance later?",
          answer:
            "Often it can. Heartbreak stories show how relationships can teach important lessons that shape future love.",
        },
      ]}
      relatedLinks={[
        { label: "Emotional Love Stories", href: "/love-stories/emotional-love-stories" },
        { label: "Real Love Stories", href: "/love-stories/real-love-stories" },
        { label: "Soulmate Stories", href: "/love-stories/soulmate-stories" },
        { label: "Romantic Love Stories", href: "/love-stories/romantic-love-stories" },
        { label: "Proposal Stories", href: "/love-stories/proposal-stories" },
        { label: "All Love Stories", href: "/love-stories" },
      ]}
      finalSeoHeading="Finding Strength After Heartbreak"
      finalSeoParagraphs={[
        "Heartbreak stories show that even the most painful endings can become a source of wisdom and hope.",
        "These stories encourage readers to honor their emotions, learn from their experiences, and move forward with courage.",
      ]}
      stories={heartbreakStories}
    />
  );
}