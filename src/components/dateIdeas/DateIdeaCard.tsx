import Image from "next/image";
import { DateIdea } from "@/types/dateIdea";

export default function DateIdeaCard({ idea }: { idea: DateIdea }) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-white/10 bg-white shadow-[0_30px_70px_rgba(15,23,42,0.08)] transition hover:-translate-y-1 hover:shadow-[0_40px_90px_rgba(15,23,42,0.16)]">
      <div className="relative overflow-hidden">
        {(() => {
          const gallery = idea.gallery ?? [];
          const cardImage = gallery.find((g) => g && g !== idea.image) ?? gallery[0] ?? idea.image;
          return (
            <>
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={cardImage}
                  alt={idea.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-transparent to-transparent" />
            </>
          );
        })()}
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between gap-4">
          <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs uppercase tracking-[0.35em] text-amber-700">
            {idea.category}
          </span>
          <span className="text-xs uppercase tracking-[0.35em] text-slate-500">{idea.bestTime}</span>
        </div>

        <h3 className="mt-4 text-2xl font-semibold text-slate-950">{idea.title}</h3>
        <p className="mt-4 text-sm leading-7 text-slate-600">{idea.excerpt}</p>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-slate-500">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-slate-50 px-3 py-2">
            ❤️ {idea.romanceScore}/10
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-slate-50 px-3 py-2">
            {(() => {
              const budgetMap: Record<string, string> = {
                "₹": "Under ₹1K",
                "₹₹": "₹1K - ₹5K",
                "₹₹₹": "₹5K - ₹15K",
                "₹₹₹₹": "₹15K - ₹50K",
                "₹₹₹₹₹": "₹50K+",
                "₹ - ₹₹": "₹500 - ₹5K",
                "₹ - ₹₹₹": "₹500 - ₹15K",
                "₹₹ - ₹₹₹": "₹1K - ₹15K",
                "₹₹ - ₹₹₹₹": "₹1K - ₹50K",
                "₹₹₹ - ₹₹₹₹": "₹5K - ₹50K",
                "₹₹₹ - ₹₹₹₹₹": "₹5K - ₹1L+",
              };
              const key = idea.budget.trim();
              return budgetMap[key] || idea.budget;
            })()}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-slate-50 px-3 py-2">
            {idea.duration}
          </span>
        </div>

        <a
          href={`/date-ideas/${idea.slug}`}
          className="mt-8 inline-flex items-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-slate-800"
        >
          View Experience
        </a>
      </div>
    </article>
  );
}
