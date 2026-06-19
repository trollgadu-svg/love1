import EditorialCategoryPage from "@/components/editorial/EditorialCategoryPage";
import { proposalStories } from "../data/proposalStories";

export const metadata = {
  title: "Proposal Stories — Engagement Stories, Forever Moments & Romantic Proposals | LoveVerse",
  description: "Read emotional proposal stories, romantic engagement journeys, and unforgettable forever moments from real couples who found the courage to ask the question.",
  openGraph: {
    title: "Proposal Stories — Engagement Stories, Forever Moments & Romantic Proposals | LoveVerse",
    description: "Explore romantic proposal stories, engagement journeys, and the unforgettable moment someone says yes.",
    url: "https://myloveverse.com/love-stories/proposal-stories",
    siteName: "LoveVerse",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Proposal Stories — Engagement Stories, Forever Moments & Romantic Proposals | LoveVerse", description: "Explore romantic proposal stories, engagement journeys, and the unforgettable moment someone says yes." },
  keywords: ["proposal stories", "engagement stories", "marriage proposals", "romantic proposal ideas", "forever moments", "saying yes", "proposal journeys"],
  alternates: { canonical: "https://myloveverse.com/love-stories/proposal-stories" },
};

export default function Page() {
  return (
    <EditorialCategoryPage
      title="Proposal Stories"
      description="Read emotional proposal stories, romantic engagement journeys, and the unforgettable forever moments when love becomes a promise."
      stories={proposalStories}
      heroImage="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781889691/resized_pexels-10-star-321296-912473_xqispe.webp"
      categorySlug="proposal-stories"
      seoContent={{
        intro: "Proposal stories capture the single most transformative moment in a romantic relationship—the instant when love transforms into a promise. These narratives celebrate the courage, creativity, and emotional honesty required to ask the most important question of a lifetime. From elaborately planned surprises to spontaneous declarations of forever, every proposal story carries the same emotional weight: the willingness to choose someone for a lifetime. LoveVerse proposal stories offer readers a glimpse into these beautiful moments, inspiring hope and reminding us that the courage to love openly is one of the most beautiful human experiences.",
        whyReadersLove: "Proposal stories are pure emotional gold. Readers love the anticipation, the romantic setup, and the overwhelming joy of the yes. These stories remind us that true love is worth the risk of asking.",
        sections: [
          { heading: "Romantic Engagement Journeys", paragraphs: ["Every proposal begins with a story—a couple, their history, and the moment one person decides it is time. These narratives explore the journey leading to the question: the shared memories, the inside jokes, the challenges overcome together. Readers fall in love with the couple before the ring ever appears.", "The emotional buildup is what makes proposal stories unforgettable. The nervousness, the hope, the carefully chosen words—all of it builds toward a moment that changes everything. LoveVerse captures this journey with beautiful detail."] },
          { heading: "Forever Moments And The Courage To Ask", paragraphs: ["Asking someone to spend their life with you requires extraordinary courage. Proposal stories celebrate this bravery, showing readers that the risk of vulnerability is always worth taking. Whether the proposal is public or private, grand or simple, the courage to speak your heart is what makes these stories inspiring.", "The yes is only part of the magic. The real beauty lies in the moment of connection—when two people look at each other and know, without doubt, that they have found their person. These forever moments stay with readers long after the story ends."] },
        ],
      }}
      faqs={[
        { question: "What makes a proposal story unforgettable?", answer: "The most unforgettable proposals come from the heart. When the moment reflects the couple's unique love story, it becomes truly magical." },
        { question: "Are these real proposal stories?", answer: "Yes. Every proposal story on LoveVerse is from real couples who experienced these beautiful moments." },
        { question: "Can I get proposal ideas from these stories?", answer: "Absolutely. Many readers find creative inspiration for their own proposals from the beautiful stories shared here." },
        { question: "What is the most romantic proposal story?", answer: "Romance is personal. Explore our collection to find the proposal story that resonates with your heart." },
        { question: "How do I plan a romantic proposal?", answer: "Start with your partner's personality. The best proposals feel authentic and reflect your unique relationship journey." },
        { question: "Can I share my proposal story?", answer: "Yes. LoveVerse invites readers to share their proposal journey and inspire others with their forever moment." },
      ]}
    />
  );
}