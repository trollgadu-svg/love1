interface Props {
  items: string[];
}

const perfectForIcons: Record<string, string> = {
  Anniversaries: "💍",
  "First Dates": "💫",
  "Long Distance Couples": "✈️",
  "Luxury Couples": "👑",
  "Adventure Couples": "🏔️",
  "Wedding Anniversaries": "💎",
  Proposals: "💍",
  "Honeymooners": "🌺",
  "Valentine's Day": "❤️",
  "Birthday Celebrations": "🎂",
  "Surprise Dates": "🎉",
  "Stay-at-home": "🏠",
};

export default function DateIdeaPerfectFor({ items }: Props) {
  return (
    <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a0f]" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-rose-500/[0.03] rounded-full blur-[150px]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">
              Curated For You
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
            <span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">
              Perfect For
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {items.map((item) => (
            <div
              key={item}
              className="group rounded-2xl border border-white/5 bg-white/[0.02] p-5 text-center transition-all duration-500 hover:border-amber-500/20 hover:bg-white/[0.04] hover:-translate-y-1"
            >
              <div className="text-3xl mb-3">
                {perfectForIcons[item] || "❤️"}
              </div>
              <span className="text-xs md:text-sm font-semibold text-white/50 group-hover:text-white/80 transition-colors">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}