"use client";

interface ScoreRow {
  feature: string;
  [key: string]: string;
}

interface PremiumScoreboardProps {
  rows: ScoreRow[];
  destA: string;
  destB: string;
}

export default function PremiumScoreboard({ rows, destA, destB }: PremiumScoreboardProps) {
  return (
    <section className="mt-16">
      <div className="mb-8 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Premium Comparison Scoreboard</p>
        <h2 className="mt-2 text-3xl font-black">How {destA} & {destB} Compare</h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {rows.map((item) => (
          <div
            key={item.feature}
            className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#D4AF37] via-[#F5E6CC] to-[#D4AF37]" />
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">{item.feature}</h3>
            <div className="mt-6 flex items-center justify-center gap-6">
              <div className="text-center">
                <p className="text-xs uppercase tracking-[0.1em] text-slate-400">{destA}</p>
                <p className="mt-1 text-xl font-bold text-slate-900">{item[destA.toLowerCase()] || item[Object.keys(item).find(k => k !== 'feature')!]}</p>
              </div>
              <span className="text-slate-300">vs</span>
              <div className="text-center">
                <p className="text-xs uppercase tracking-[0.1em] text-slate-400">{destB}</p>
                <p className="mt-1 text-xl font-bold text-slate-900">{item[destB.toLowerCase()] || item[Object.keys(item).filter(k => k !== 'feature')[1]]}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}