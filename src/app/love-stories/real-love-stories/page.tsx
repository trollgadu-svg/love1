import EditorialCategoryPage from "@/components/editorial/EditorialCategoryPage";
import { realLoveStories } from "../data/realLoveStories";

export const metadata = {
  title: "Real Love Stories — True Stories, Authentic Relationships & Romantic Experiences | LoveVerse",
  description: "Read real love stories from genuine couples—authentic relationship journeys, true romantic experiences, and emotional moments that celebrate real connection.",
  openGraph: {
    title: "Real Love Stories — True Stories, Authentic Relationships & Romantic Experiences | LoveVerse",
    description: "Explore authentic love stories from real people—true romance, genuine emotion, and unforgettable relationship moments.",
    url: "https://myloveverse.com/love-stories/real-love-stories",
    siteName: "LoveVerse",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Real Love Stories — True Stories, Authentic Relationships & Romantic Experiences | LoveVerse",
    description: "Explore authentic love stories from real people—true romance, genuine emotion, and unforgettable relationship moments.",
  },
  keywords: ["real love stories", "authentic romance stories", "true relationship stories", "real people love stories", "genuine love experiences", "everyday romance", "true love stories"],
  alternates: { canonical: "https://myloveverse.com/love-stories/real-love-stories" },
};

export default function Page() {
  return (
    <EditorialCategoryPage
      title="Real Love Stories"
      description="Discover genuine love stories from real people—authentic relationships, true romance, and emotional journeys that celebrate real connection."
      stories={realLoveStories}
      heroImage="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781889690/resized_pexels-ian-panelo-9838085_cf6giq.webp"
      categorySlug="real-love-stories"
      seoContent={{
        intro: "Real love stories are the heart of LoveVerse. These are not fictional fantasies—they are genuine experiences shared by real people who lived every moment. From quiet mornings to life-changing decisions, each story reflects the beauty, complexity, and authenticity of true romantic connection. Readers return to real love stories because they feel honest. The vulnerability in these narratives creates a powerful emotional bridge between storyteller and reader, reminding us that love—in all its forms—is worth celebrating. Whether you are looking for hope, inspiration, or simply a beautiful story to remind you what love can feel like, these real-life romances deliver something extraordinary: the truth.",
        whyReadersLove: "Real love stories resonate because they are relatable. Readers see themselves in the joy, the struggle, the uncertainty, and the triumph. These stories prove that extraordinary love exists within ordinary lives, and that every relationship has moments worth remembering.",
        sections: [
          {
            heading: "True Stories Of Everyday Romance",
            paragraphs: [
              "Everyday romance is often the most beautiful kind. Real love stories capture the small moments—a shared laugh over coffee, a hand held during a difficult conversation, a quiet evening that becomes unforgettable. These narratives celebrate the gentle, consistent love that builds strong relationships over time.",
              "Readers connect with these stories because they feel attainable. Not every romance needs grand gestures. Sometimes the most powerful love is the kind that shows up daily, reliably, and without fanfare. Real love stories honor that quiet dedication.",
            ],
          },
          {
            heading: "Authentic Relationship Journeys",
            paragraphs: [
              "Authentic relationships are built on trust, communication, and shared growth. Real love stories explore how couples navigate challenges together—career changes, family dynamics, personal struggles, and the beautiful messiness of building a life with another person.",
              "These narratives do not shy away from difficulty. They show that real love is not about finding a perfect person, but about choosing someone imperfect and growing together. That honesty is what makes these stories so emotionally powerful.",
            ],
          },
          {
            heading: "Genuine Emotional Connections",
            paragraphs: [
              "The emotional heart of every real love story is connection. Readers witness the moment two people truly see each other, the deepening of intimacy over time, and the quiet strength that comes from being fully known and accepted.",
              "These stories inspire us to seek deeper connections in our own lives. They remind us that love is not just about feeling good—it is about feeling understood, valued, and cherished for exactly who we are.",
            ],
          },
        ],
      }}
      faqs={[
        { question: "Are these stories really true?", answer: "Yes. Every real love story on LoveVerse is shared by genuine individuals who experienced these moments. Names and details may be adjusted for privacy, but the emotions and events are authentic." },
        { question: "Can I share my own love story?", answer: "Absolutely! LoveVerse welcomes submissions from readers who want to share their real relationship journey with the world." },
        { question: "What makes a love story 'real'?", answer: "A real love story captures genuine emotion, authentic experiences, and the honest ups and downs of a true relationship. No fairy tales—just beautiful reality." },
        { question: "Why are real love stories so popular?", answer: "Because they offer hope and relatability. Readers connect with real experiences in a way that fictional stories cannot match." },
        { question: "Do real love stories always have happy endings?", answer: "Not always. Some real love stories explore heartbreak, growth, and the lessons learned from relationships that changed us, even if they did not last forever." },
        { question: "Can I find inspiration for my relationship from these stories?", answer: "Yes. Many readers find ideas, perspective, and renewed appreciation for their own relationships through real love stories." },
      ]}
    />
  );
}