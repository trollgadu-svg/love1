import { SmartImage } from "@/components/ui/SmartImage";

const featuredIdeas = [
  {
    title: "Luxury Yacht Date",
    description: "Private sunset sail with champagne, sea views and bespoke dining.",
    label: "Signature",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200",
  },
  {
    title: "Beach Sunset Date",
    description: "A curated evening on soft sand with lanterns, fire bowls and ocean breeze.",
    label: "Romantic",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200",
  },
  {
    title: "Private Chef Date",
    description: "Bespoke tasting menu served in a candlelit suite or villa.",
    label: "Intimate",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200",
  },
  {
    title: "Stargazing Night",
    description: "A luxe camp under the stars with premium blankets and wine.",
    label: "Dreamy",
    image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=1200",
  },
];

export default function FeaturedDateIdeas() {
  return (
    <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a0f]" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/[0.03] rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-6 lg:px-10">
        <div className="mb-10 md:mb-14 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">
              Featured Date Ideas
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
            <span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">
              A luxe showcase for unforgettable evenings.
            </span>
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.7fr_1fr]">
          {/* Main Feature */}
          <div className="relative overflow-hidden rounded-2xl md:rounded-[40px] border border-white/5 bg-white/[0.02]">
            <div className="relative w-full h-full min-h-[420px] overflow-hidden">
              <SmartImage src={featuredIdeas[0].image} alt={featuredIdeas[0].title} fill sizes="(max-width: 1024px) 100vw, 63vw" className="object-cover transition-all duration-700 hover:scale-105" variant="hero" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/95 via-[#0a0a0f]/25 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
              <span className="inline-flex rounded-full border border-amber-500/10 bg-amber-500/5 px-3 py-1.5 text-[9px] md:text-xs uppercase tracking-[0.2em] text-amber-400">{featuredIdeas[0].label}</span>
              <h2 className="mt-4 md:mt-6 text-2xl md:text-4xl lg:text-5xl font-black text-white leading-[1.1]">{featuredIdeas[0].title}</h2>
              <p className="mt-3 md:mt-4 max-w-2xl text-sm md:text-base leading-7 text-white/50">{featuredIdeas[0].description}</p>
            </div>
          </div>

          {/* Side Cards */}
          <div className="grid gap-6">
            {featuredIdeas.slice(1).map((idea) => (
              <article key={idea.title} className="group relative overflow-hidden rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] transition-all duration-500 hover:border-amber-500/20 hover:bg-white/[0.04] hover:-translate-y-1">
                <div className="relative overflow-hidden">
                  <div className="relative w-full h-44 overflow-hidden">
                    <SmartImage src={idea.image} alt={idea.title} fill sizes="(max-width: 1024px) 100vw, 37vw" className="object-cover transition-all duration-700 group-hover:scale-105" variant="card" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/80 via-transparent to-transparent" />
                  <span className="absolute left-3 md:left-4 top-3 md:top-4 inline-flex rounded-full border border-amber-500/10 bg-amber-500/5 px-2.5 py-1 text-[8px] md:text-[10px] uppercase tracking-[0.2em] text-amber-400">{idea.label}</span>
                </div>
                <div className="p-5 md:p-6">
                  <h3 className="text-lg md:text-xl font-bold text-white/80 group-hover:text-white transition-colors">{idea.title}</h3>
                  <p className="mt-2 text-xs md:text-sm leading-6 text-white/40">{idea.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}