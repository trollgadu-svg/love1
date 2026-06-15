interface CoupleTypeSelectorProps {
  destA: string;
  destB: string;
  chooseA: string[];
  chooseB: string[];
}

export default function CoupleTypeSelector({ destA, destB, chooseA, chooseB }: CoupleTypeSelectorProps) {
  return (
    <section className="mt-20">
      <div className="mb-8 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Find Your Match</p>
        <h2 className="mt-2 text-3xl font-black">Which Destination Suits You?</h2>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="group relative overflow-hidden rounded-4xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#fef9f0] to-white p-8 shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl">
          <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#D4AF37]/10" />
          <div className="relative">
            <p className="text-lg font-black uppercase tracking-[0.2em] text-[#D4AF37]">Choose {destA} If:</p>
            <ul className="mt-8 space-y-4">
              {chooseA.map((item) => (
                <li key={item} className="flex items-start gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm text-green-700">✓</span>
                  <span className="pt-0.5 text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="group relative overflow-hidden rounded-4xl border border-[#3b82f6]/30 bg-gradient-to-br from-[#f0f6ff] to-white p-8 shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl">
          <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#3b82f6]/10" />
          <div className="relative">
            <p className="text-lg font-black uppercase tracking-[0.2em] text-[#1a365d]">Choose {destB} If:</p>
            <ul className="mt-8 space-y-4">
              {chooseB.map((item) => (
                <li key={item} className="flex items-start gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm text-green-700">✓</span>
                  <span className="pt-0.5 text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}