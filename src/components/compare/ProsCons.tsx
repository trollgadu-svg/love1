interface ProsConsProps {
  prosA: string[];
  consA: string[];
  prosB: string[];
  consB: string[];
  destA: string;
  destB: string;
}

export default function ProsCons({ prosA, consA, prosB, consB, destA, destB }: ProsConsProps) {
  return (
    <section className="mt-20">
      <div className="mb-8 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Honest Review</p>
        <h2 className="mt-2 text-3xl font-black">Pros & Cons</h2>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="overflow-hidden rounded-4xl border border-slate-200 bg-white shadow-lg">
          <div className="bg-gradient-to-r from-[#D4AF37] to-[#B8942D] px-6 py-4">
            <h3 className="text-lg font-bold text-white">Pros of {destA}</h3>
          </div>
          <ul className="divide-y divide-slate-100 px-6 py-4">
            {prosA.map((item) => (
              <li key={item} className="flex items-start gap-3 py-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm text-green-700">✓</span>
                <span className="text-slate-700">{item}</span>
              </li>
            ))}
          </ul>
          <div className="bg-gradient-to-r from-red-500 to-red-400 px-6 py-4">
            <h3 className="text-lg font-bold text-white">Cons of {destA}</h3>
          </div>
          <ul className="divide-y divide-slate-100 px-6 py-4">
            {consA.map((item) => (
              <li key={item} className="flex items-start gap-3 py-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-100 text-sm text-red-700">✕</span>
                <span className="text-slate-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="overflow-hidden rounded-4xl border border-slate-200 bg-white shadow-lg">
          <div className="bg-gradient-to-r from-[#1a365d] to-[#2563eb] px-6 py-4">
            <h3 className="text-lg font-bold text-white">Pros of {destB}</h3>
          </div>
          <ul className="divide-y divide-slate-100 px-6 py-4">
            {prosB.map((item) => (
              <li key={item} className="flex items-start gap-3 py-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm text-green-700">✓</span>
                <span className="text-slate-700">{item}</span>
              </li>
            ))}
          </ul>
          <div className="bg-gradient-to-r from-red-500 to-red-400 px-6 py-4">
            <h3 className="text-lg font-bold text-white">Cons of {destB}</h3>
          </div>
          <ul className="divide-y divide-slate-100 px-6 py-4">
            {consB.map((item) => (
              <li key={item} className="flex items-start gap-3 py-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-100 text-sm text-red-700">✕</span>
                <span className="text-slate-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}