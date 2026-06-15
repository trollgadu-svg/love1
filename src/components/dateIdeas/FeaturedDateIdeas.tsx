import Image from "next/image";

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
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="mb-10 text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-amber-300">Featured Date Ideas</p>
        <h2 className="mt-4 text-4xl font-black text-slate-950 sm:text-5xl">A luxe showcase for unforgettable evenings.</h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.7fr_1fr]">
        <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-slate-950 shadow-[0_40px_120px_rgba(15,23,42,0.25)]">
          <div className="relative w-full h-full min-h-[420px] overflow-hidden">
            <Image src={featuredIdeas[0].image} alt={featuredIdeas[0].title} fill sizes="(max-width: 1024px) 100vw, 63vw" className="object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/25 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-10">
            <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white/80 backdrop-blur-sm">{featuredIdeas[0].label}</span>
            <h2 className="mt-6 text-4xl font-black text-white sm:text-5xl">{featuredIdeas[0].title}</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">{featuredIdeas[0].description}</p>
          </div>
        </div>

        <div className="grid gap-6">
          {featuredIdeas.slice(1).map((idea) => (
            <article key={idea.title} className="overflow-hidden rounded-[32px] border border-white/10 bg-white/5 shadow-[0_30px_70px_rgba(15,23,42,0.12)] transition hover:-translate-y-1 hover:bg-white/10">
              <div className="relative overflow-hidden">
                <div className="relative w-full h-44 overflow-hidden">
                  <Image src={idea.image} alt={idea.title} fill sizes="(max-width: 1024px) 100vw, 37vw" className="object-cover" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 inline-flex rounded-full bg-amber-300/90 px-3 py-1 text-[11px] uppercase tracking-[0.35em] text-slate-950">{idea.label}</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-slate-950">{idea.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{idea.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
