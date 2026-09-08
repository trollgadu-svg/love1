import { SmartImage } from "@/components/ui/SmartImage";

const editorPick = {
  title: "The Most Romantic Experiences Of The Year",
  headline: "A luxury date crafted for unforgettable memories",
  description: "Discover a handpicked story of premium date nights designed to feel cinematic, intimate and effortlessly elegant.",
  image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200",
};

export default function EditorPicks() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-10 text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-amber-300">Editor&apos;s Pick</p>
        <h2 className="mt-4 text-4xl font-black text-slate-950 sm:text-5xl">The most romantic experiences of the year.</h2>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-center">
        <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-slate-950 shadow-[0_40px_120px_rgba(15,23,42,0.22)]">
          <div className="relative w-full h-96 overflow-hidden">
            <SmartImage src={editorPick.image} alt="Private luxury dinner" fill className="object-cover" variant="featured" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
        </div>

        <div className="rounded-[40px] border border-white/10 bg-white/5 p-10 shadow-[0_30px_80px_rgba(15,23,42,0.18)] backdrop-blur-xl">
          <span className="inline-flex rounded-full border border-slate-300/20 bg-slate-900/70 px-4 py-2 text-xs uppercase tracking-[0.35em] text-amber-200">
            Editor&apos;s Pick
          </span>
          <h3 className="mt-6 text-4xl font-black text-slate-950 sm:text-5xl">{editorPick.title}</h3>
          <p className="mt-6 text-lg leading-8 text-slate-600">{editorPick.headline}</p>
          <p className="mt-6 text-sm leading-7 text-slate-500">{editorPick.description}</p>
          <button className="mt-10 inline-flex rounded-full bg-slate-950 px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white shadow-lg shadow-slate-950/20 transition hover:bg-slate-800">
            Read More
          </button>
        </div>
      </div>
    </section>
  );
}
