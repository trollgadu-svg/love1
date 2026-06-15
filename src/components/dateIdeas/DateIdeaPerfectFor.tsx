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
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-20">
      <div className="text-center mb-10 sm:mb-14">
        <span className="inline-block text-[#ff2f7b] uppercase tracking-[0.35em] text-xs font-black">
          Curated For You
        </span>
        <h2 className="mt-4 text-[#09122C] font-black leading-[1.05] tracking-tight text-[clamp(28px,4.5vw,48px)]">
          Perfect For
        </h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {items.map((item) => (
          <div
            key={item}
            className="group bg-[#fffdf9] border border-[#e7dfd3] rounded-2xl p-5 text-center transition-all duration-300 hover:border-[#ff2f7b]/30 hover:shadow-lg hover:-translate-y-1"
          >
            <div className="text-3xl mb-3">
              {perfectForIcons[item] || "❤️"}
            </div>
            <span className="text-sm font-semibold text-[#5c4e3e] group-hover:text-[#09122C] transition-colors">
              {item}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}