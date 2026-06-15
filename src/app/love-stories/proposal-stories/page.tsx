import LoveStoryCategoryPage from "@/components/loveStories/LoveStoryCategoryPage";
import { proposalStories } from "../data";

// Story data module import for proposal stories
export const metadata = {
  title:
    "Romantic Proposal Stories & Forever Moments | LoveVerse",

  description:
    "Read unforgettable proposal stories, engagement memories and emotional romantic moments.",

  keywords: [
    "proposal stories",
    "engagement proposal stories",
    "romantic proposal ideas",
    "forever moment stories",
    "proposal romance",
    "engagement memories",
    "surprise proposal stories",
    "love proposal stories",
  ],

  alternates: {
    canonical:
      "https://myloveverse.com/love-stories/proposal-stories",
  },
};

export default function Page() {
  return (
    <LoveStoryCategoryPage
      title="Proposal Stories"
      description="Discover romantic proposal stories filled with emotional moments, forever promises and unforgettable memories."
      heroBadge="Proposal Romance Collection"
      heroHeadline="Forever Starts"
      heroAccentHeadline="With A Question"
      heroDescription="Experience stories of magical proposals, emotional engagements, and the love that led to a lifetime commitment."
      quickFactsTitle="Quick Facts"
      quickFactsSubheading="The Heart of Proposal Romance"
      popularThemesTitle="Popular Proposal Romance Themes"
      popularThemesSubheading="Proposal Romance Themes Couples Love"
      quickFacts={[
        { label: "Moment", value: "Forever proposals" },
        { label: "Emotion", value: "Hope & joy" },
        { label: "Style", value: "Cinematic and heartfelt" },
        { label: "Memory", value: "Once-in-a-lifetime" },
      ]}
      seoSections={[
        {
          heading: "Why Proposal Stories Are Irresistible",
          paragraphs: [
            "Proposal stories capture the nervous excitement, heartfelt promises, and unforgettable moments that define the beginning of forever.",
            "They are full of romance, sincerity, and the joyful chaos of asking someone to spend a lifetime together.",
          ],
        },
        {
          heading: "From First Kiss To Forever Promise",
          paragraphs: [
            "The best proposal stories show how a relationship grows from simple beginnings into a moment worth remembering forever.",
            "Every story offers insight into what makes a proposal meaningful: authenticity, creativity, and love that feels unmistakably true.",
          ],
        },
      ]}
      popularThemes={[
        "Surprise Proposals",
        "Romantic Destinations",
        "Personalized Rings",
        "Love Confessions",
        "Dreamy Engagements",
      ]}
      faqs={[
        {
          question: "What makes a proposal story memorable?",
          answer:
            "A memorable story includes heartfelt emotion, a personal touch, and a sense that the moment truly reflected the couple’s love.",
        },
        {
          question: "Can proposal stories inspire real proposals?",
          answer:
            "Absolutely. Reading how others planned and shared their proposals can inspire your own meaningful moment.",
        },
        {
          question: "What should a romantic proposal include?",
          answer:
            "It should include sincerity, personal meaning, and a setting that feels special to both partners.",
        },
        {
          question: "Are surprise proposals always better?",
          answer:
            "Not always. The best proposal is the one that suits the couple’s personality, whether it is private or surprising.",
        },
        {
          question: "How can stories help with proposal planning?",
          answer:
            "They offer ideas for locations, wording, timing, and ways to make the moment unique and unforgettable.",
        },
        {
          question: "What emotion defines a great proposal?",
          answer:
            "Love and excitement, mixed with the comfort of knowing you are ready to take the next step together.",
        },
        {
          question: "Should a proposal be public or private?",
          answer:
            "It depends on the couple. Choose what feels most meaningful and comfortable for both people.",
        },
        {
          question: "Can a simple proposal feel romantic?",
          answer:
            "Yes. The most romantic proposals are often the ones with genuine emotion and thoughtful intention.",
        },
        {
          question: "What makes a proposal story timeless?",
          answer:
            "The personal details, emotional honesty, and the promise of a shared life ahead make it unforgettable.",
        },
        {
          question: "How do proposal stories help couples dream together?",
          answer:
            "They show possibilities, inspire hope, and remind partners that their future can be filled with meaningful moments.",
        },
      ]}
      relatedLinks={[
        { label: "Romantic Love Stories", href: "/love-stories/romantic-love-stories" },
        { label: "Soulmate Stories", href: "/love-stories/soulmate-stories" },
        { label: "Real Love Stories", href: "/love-stories/real-love-stories" },
        { label: "Long Distance Love Stories", href: "/love-stories/long-distance-love-stories" },
        { label: "Heartbreak Stories", href: "/love-stories/heartbreak-stories" },
        { label: "All Love Stories", href: "/love-stories" },
      ]}
      finalSeoHeading="Proposals That Spark Forever"
      finalSeoParagraphs={[
        "Proposal stories remind us that the most unforgettable moments often come from genuine love, thoughtful planning, and shared excitement for the future.",
        "Whether intimate or grand, these proposals celebrate the courage it takes to ask the question that changes your lives forever.",
      ]}
      stories={proposalStories}
    />
  );
}