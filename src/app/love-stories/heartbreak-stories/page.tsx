import EditorialCategoryPage from "@/components/editorial/EditorialCategoryPage";
import { heartbreakStories } from "../data/heartbreakStories";

export const metadata = {
  title: "Heartbreak Stories — Healing, Breakup Recovery & Emotional Growth Journeys | LoveVerse",
  description: "Read emotional heartbreak stories about healing after loss, breakup recovery, emotional growth, and finding strength after love ends.",
  openGraph: { title: "Heartbreak Stories — Healing, Breakup Recovery & Emotional Growth Journeys | LoveVerse", description: "Explore heartbreak stories about healing, emotional growth, and the quiet strength found after love ends.", url: "https://myloveverse.com/love-stories/heartbreak-stories", siteName: "LoveVerse", type: "website" },
  twitter: { card: "summary_large_image", title: "Heartbreak Stories — Healing, Breakup Recovery & Emotional Growth Journeys | LoveVerse", description: "Explore heartbreak stories about healing, emotional growth, and the quiet strength found after love ends." },
  keywords: ["heartbreak stories", "breakup recovery stories", "healing after heartbreak", "emotional growth", "moving on stories", "love lost", "heartache", "emotional healing"],
  alternates: { canonical: "https://myloveverse.com/love-stories/heartbreak-stories" },
};

export default function Page() {
  return (
    <EditorialCategoryPage
      title="Heartbreak Stories"
      description="Explore emotional heartbreak stories about healing, loss, and the quiet strength that comes from learning to love again after goodbye."
      stories={heartbreakStories}
      heroImage="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781889969/pexels-israyosoy-30938085_xgowap.jpg"
      categorySlug="heartbreak-stories"
      seoContent={{
        intro: "Heartbreak stories honor the profound pain of losing love and the incredible resilience required to heal. These narratives do not shy away from the raw emotion of goodbye—they embrace it, exploring the full spectrum of feelings that accompany the end of a meaningful relationship. From the initial shock of separation to the slow, steady work of rebuilding, these stories offer readers companionship in their own moments of loss. Heartbreak is universal, but it is also deeply personal. LoveVerse heartbreak stories remind us that we are not alone in our pain, and that healing—though slow—is always possible.",
        whyReadersLove: "Heartbreak stories validate pain. Readers find comfort in knowing others have survived similar losses, and they discover strength in the resilience of the human heart. These narratives offer a safe space to grieve, reflect, and ultimately heal.",
        sections: [
          { heading: "Healing After Love Ends", paragraphs: ["Healing is not linear. Heartbreak stories show the real process of recovery—the good days, the hard days, and the ordinary moments when grief quietly appears. Readers find comfort in this honesty, recognizing their own journey in the storyteller's words.", "These narratives emphasize that healing does not mean forgetting. It means learning to carry the memory of love without letting it define your future. The bravest characters in heartbreak stories are those who allow themselves to feel, grieve, and slowly open their hearts again."] },
          { heading: "Breakup Recovery And Self-Discovery", paragraphs: ["Breakups, while painful, often become powerful catalysts for self-discovery. Heartbreak stories explore how loss forces us to confront who we are outside of a relationship—our passions, our strengths, and our capacity for growth.", "Readers find inspiration in these journeys of reinvention. The person who emerges from heartbreak is often stronger, wiser, and more compassionate than before. These stories celebrate the quiet victory of choosing yourself and rebuilding a life you love."] },
          { heading: "Emotional Growth Through Loss", paragraphs: ["Loss teaches us what matters. Heartbreak stories show how pain can refine our understanding of love, help us set healthier boundaries, and guide us toward relationships that truly honor our worth.", "Emotional growth after heartbreak is one of the most profound human experiences. These narratives remind readers that every ending carries the seed of a new beginning, and that the love we learn to give ourselves is the most important love of all."] },
        ],
      }}
      faqs={[
        { question: "Can heartbreak stories help me heal?", answer: "Yes. Reading about others who have survived similar pain can provide comfort, perspective, and hope for your own healing journey." },
        { question: "Are these stories real?", answer: "Yes. Heartbreak stories on LoveVerse are shared by real people who experienced real loss and found the courage to write about it." },
        { question: "Will reading heartbreak stories make me sad?", answer: "They may bring up emotions, but many readers find these stories cathartic and healing rather than simply sad." },
        { question: "How long does it take to heal from heartbreak?", answer: "Healing is different for everyone. These stories show that there is no timeline—only your own unique journey toward peace." },
        { question: "Can heartbreak stories teach me about love?", answer: "Absolutely. Understanding heartbreak helps us understand love more deeply—what we need, what we deserve, and how to build healthier relationships." },
        { question: "Can I share my heartbreak story?", answer: "Yes. LoveVerse welcomes heartbreak stories from readers who want to share their journey of loss, healing, and growth." },
      ]}
    />
  );
}