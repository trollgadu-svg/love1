export default function Testimonials() {
  const testimonials = [
    {
      quote: "This was the most romantic evening we've ever had. The attention to every detail made it truly unforgettable.",
      author: "Priya & Rahul",
      location: "Mumbai, India",
    },
    {
      quote: "We planned our entire anniversary surprise using LoveVerse and it exceeded every expectation. Pure magic.",
      author: "Sarah & James",
      location: "London, UK",
    },
    {
      quote: "The date ideas are so thoughtfully curated. Every suggestion feels personal and special.",
      author: "Aisha & Omar",
      location: "Dubai, UAE",
    },
  ];

  return (
    <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a0f]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-amber-500/[0.03] rounded-full blur-[150px]" />

      <div className="relative max-w-6xl mx-auto px-5 md:px-6 lg:px-10">
        <div className="mb-10 md:mb-14 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">
              Love Stories
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
            <span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">
              What Couples Say
            </span>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3 max-w-6xl mx-auto">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="group rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] p-6 md:p-8 transition-all duration-500 hover:border-amber-500/20 hover:bg-white/[0.04] hover:-translate-y-1"
            >
              {/* Quote mark */}
              <div className="text-3xl md:text-4xl text-amber-400/30 leading-none mb-4">&ldquo;</div>
              
              <p className="text-sm md:text-base text-white/60 leading-7 mb-6">
                {item.quote}
              </p>
              
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-rose-400 flex items-center justify-center text-black font-bold text-sm">
                  {item.author.split(" & ")[0][0]}{item.author.split(" & ")[1]?.[0] || ""}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white/80">{item.author}</p>
                  <p className="text-[10px] md:text-xs text-white/30">{item.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}