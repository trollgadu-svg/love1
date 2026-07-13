import { SmartImage } from "@/components/ui/SmartImage";
import { DateIdea } from "@/types/dateIdea";

export default function DateIdeaCard({ idea }: { idea: DateIdea }) {
  return (
    <article className="group relative overflow-hidden rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] transition-all duration-500 hover:border-amber-500/20 hover:bg-white/[0.04] hover:-translate-y-1">
      <div className="relative overflow-hidden">
        {(() => {
          const gallery = idea.gallery ?? [];
          const cardImage = gallery.find((g) => g && g !== idea.image) ?? gallery[0] ?? idea.image;
          return (
            <>
              <div className="relative h-72 overflow-hidden">
                <SmartImage
                  src={cardImage}
                  alt={idea.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                  variant="card"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/80 via-transparent to-transparent" />
            </>
          );
        })()}
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between gap-4">
          <span className="inline-flex rounded-full border border-amber-500/10 bg-amber-500/5 px-3 py-1 text-[9px] md:text-xs uppercase tracking-[0.2em] text-amber-400">
            {idea.category}
          </span>
          <span className="text-[9px] md:text-xs uppercase tracking-[0.2em] text-white/30">{idea.bestTime}</span>
        </div>

        <h3 className="mt-4 text-xl md:text-2xl font-bold text-white/80 group-hover:text-white transition-colors">{idea.title}</h3>
        <p className="mt-4 text-xs md:text-sm leading-7 text-white/40">{idea.excerpt}</p>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-white/30">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/5 bg-white/[0.02] px-3 py-2">
            <span className="text-amber-400">❤️</span> {idea.romanceScore}/10
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/5 bg-white/[0.02] px-3 py-2">
            {idea.budget}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/5 bg-white/[0.02] px-3 py-2">
            {idea.duration}
          </span>
        </div>

        <a
          href={`/date-ideas/${idea.slug}`}
          className="mt-8 inline-flex items-center rounded-full border border-amber-500/20 bg-amber-500/5 px-6 py-3 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-amber-400 transition-all hover:bg-amber-500/10 hover:shadow-[0_0_30px_rgba(251,168,31,0.15)]"
        >
          View Experience
        </a>
      </div>
    </article>
  );
}