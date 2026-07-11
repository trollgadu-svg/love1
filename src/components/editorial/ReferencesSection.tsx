import type { LoveStory } from "@/types/loveStories";

interface Reference {
  title: string;
  url: string;
  source: string;
}

interface ReferencesSectionProps {
  story: LoveStory;
}

const TRUSTED_SOURCES: Reference[] = [
  {
    title: "The Knot - Real Wedding Stories",
    url: "https://www.theknot.com/content/real-wedding-stories",
    source: "The Knot",
  },
  {
    title: "Brides - Real Love Stories",
    url: "https://www.brides.com/story/real-love-stories",
    source: "Brides",
  },
  {
    title: "Marriage.com - Relationship Advice",
    url: "https://www.marriage.com/advice/",
    source: "Marriage.com",
  },
  {
    title: "Psychology Today - Relationships",
    url: "https://www.psychologytoday.com/us/basics/relationships",
    source: "Psychology Today",
  },
  {
    title: "Greater Good Science Center - Love & Relationships",
    url: "https://greatergood.berkeley.edu/topic/love",
    source: "Greater Good Science Center",
  },
];

export default function ReferencesSection({ story }: ReferencesSectionProps) {
  return (
    <section
      className="bg-[#FFFDF9] py-20 sm:py-28 lg:py-32 px-6 sm:px-12 lg:px-20"
      aria-labelledby="references-title"
    >
      <div className="max-w-[1000px] mx-auto">
        <span className="text-[#B76E79] text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
          References
        </span>

        <h2
          id="references-title"
          className="text-[#171717] text-[36px] sm:text-[48px] lg:text-[56px] leading-[0.95] tracking-[-0.03em] font-black mt-4 mb-10"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Editorial References & Sources
        </h2>

        <p className="text-[#5A5552] text-[15px] sm:text-[16px] leading-[1.8] font-[Poppins] font-light mb-10">
          At LoveVerse, we are committed to editorial integrity. While love stories are personal
          narratives, our relationship content and editorial standards are informed by trusted
          sources in relationship psychology, marriage counseling, and human connection research.
        </p>

        <div className="space-y-4">
          {TRUSTED_SOURCES.map((ref, index) => (
            <a
              key={index}
              href={ref.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-5 sm:p-6 bg-[#F6EEE7] rounded-xl hover:bg-[#EFE3DA] transition-colors duration-300"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[#171717] text-[16px] sm:text-[17px] font-bold font-[Poppins]">
                    {ref.title}
                  </p>
                  <p className="text-[#5A5552] text-[13px] sm:text-[14px] font-[Poppins] font-light mt-1">
                    {ref.source}
                  </p>
                </div>
                <span className="text-[#B76E79] text-[12px] font-bold tracking-[0.1em] uppercase font-[Poppins] flex-shrink-0 mt-1">
                  Visit →
                </span>
              </div>
            </a>
          ))}
        </div>

        <p className="text-[#5A5552] text-[13px] sm:text-[14px] leading-[1.7] font-[Poppins] font-light mt-10 italic">
          This article is for informational and inspirational purposes. Love stories shared on
          LoveVerse reflect personal experiences and may not represent universal relationship
          outcomes. Always consult qualified professionals for relationship advice tailored to
          your specific situation.
        </p>
      </div>
    </section>
  );
}