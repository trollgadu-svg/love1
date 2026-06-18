"use client";

interface Props {
  tips: string[];
}

export default function DateIdeaTips({ tips }: Props) {
  return (
    <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a0f]" />
      <div className="absolute top-0 left-0 w-80 h-80 bg-amber-500/[0.03] rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-rose-500/[0.03] rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">
              Pro Tips
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
            <span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">
              Make It Unforgettable
            </span>
          </h2>
        </div>

        {/* Tips Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {tips.map((tip, idx) => (
            <div
              key={idx}
              className="group rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] p-6 sm:p-8 transition-all duration-500 hover:border-amber-500/20 hover:bg-white/[0.04] hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <span className="text-xl md:text-2xl font-black text-amber-400/60 flex-shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="text-white/60 text-sm sm:text-base leading-relaxed group-hover:text-white/80 transition-colors">
                  {tip}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}