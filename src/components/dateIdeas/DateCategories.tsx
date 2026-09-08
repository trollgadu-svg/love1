const categories = [
  { name: "Luxury", icon: "👑", desc: "Premium indulgences" },
  { name: "Sunset", icon: "🌅", desc: "Golden hour magic" },
  { name: "Beach", icon: "🏖️", desc: "Coastal romance" },
  { name: "Anniversary", icon: "💎", desc: "Celebrate love" },
  { name: "Adventure", icon: "🏔️", desc: "Thrill & excitement" },
  { name: "Nature", icon: "🌿", desc: "Serene escapes" },
];

export default function DateCategories() {
  return (
    <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a0f]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-amber-500/[0.03] rounded-full blur-[150px]" />

      <div className="relative max-w-6xl mx-auto px-5 md:px-6 lg:px-10">
        <div className="text-center mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">
              Browse By Category
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
            <span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">
              Find Your Perfect Experience
            </span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {categories.map((cat) => (
            <button
              key={cat.name}
              className="group relative overflow-hidden rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] p-6 md:p-8 text-left transition-all duration-500 hover:border-amber-500/20 hover:bg-white/[0.04] hover:-translate-y-1"
            >
              {/* Ambient glow on hover */}
              <div className="absolute -inset-20 bg-amber-500/[0.03] rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div className="relative">
                <span className="text-3xl md:text-4xl">{cat.icon}</span>
                <h3 className="mt-3 md:mt-4 text-xl md:text-2xl font-bold text-white/80 group-hover:text-white transition-colors">
                  {cat.name}
                </h3>
                <p className="mt-1 md:mt-2 text-xs md:text-sm text-white/40 group-hover:text-white/60 transition-colors">
                  {cat.desc}
                </p>
                <div className="mt-4 md:mt-6 flex items-center gap-1.5 text-[9px] md:text-xs font-bold uppercase tracking-[0.2em] text-amber-400 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  Explore <span className="text-lg leading-none">→</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}