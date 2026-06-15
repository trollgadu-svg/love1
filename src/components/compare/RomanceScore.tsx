interface RomanceScoreProps {
  destA: string;
  destB: string;
  scoreA: string;
  scoreB: string;
}

export default function RomanceScore({ destA, destB, scoreA, scoreB }: RomanceScoreProps) {
  const [numA, denomA] = scoreA.split('/');
  const [numB, denomB] = scoreB.split('/');
  const pctA = (parseFloat(numA) / parseFloat(denomA)) * 100;
  const pctB = (parseFloat(numB) / parseFloat(denomB)) * 100;

  return (
    <section className="mt-20">
      <div className="mb-8 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Romance Meter</p>
        <h2 className="mt-2 text-3xl font-black">Romance Score</h2>
      </div>
      <div className="overflow-hidden rounded-4xl border border-slate-200 bg-gradient-to-br from-[#fef9f0] to-[#fff5e6] p-8 shadow-lg">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-lg font-bold text-slate-900">{destA}</p>
              <p className="text-2xl font-black text-[#D4AF37]">{scoreA}</p>
            </div>
            <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F5E6CC] transition-all duration-1000"
                style={{ width: `${pctA}%` }}
              />
            </div>
            <div className="mt-3 text-2xl">
              {'❤️'.repeat(Math.max(1, Math.round(parseFloat(numA) / 2)))}
            </div>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-lg font-bold text-slate-900">{destB}</p>
              <p className="text-2xl font-black text-[#D4AF37]">{scoreB}</p>
            </div>
            <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#1a365d] to-[#3b82f6] transition-all duration-1000"
                style={{ width: `${pctB}%` }}
              />
            </div>
            <div className="mt-3 text-2xl">
              {'❤️'.repeat(Math.max(1, Math.round(parseFloat(numB) / 2)))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}