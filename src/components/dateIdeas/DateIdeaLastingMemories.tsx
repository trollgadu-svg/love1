interface Props {
  content: string;
}

export default function DateIdeaLastingMemories({ content }: Props) {
  return (
    <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a0f]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/[0.03] rounded-full blur-[150px]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">
                LoveVerse Editorial
              </span>
            </div>
          </div>

          <div className="relative rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] p-8 sm:p-10 lg:p-14">
            {/* Decorative quote mark */}
            <div className="absolute -top-4 left-6 sm:left-10 text-5xl md:text-6xl text-amber-500/10 leading-none select-none">
              &ldquo;
            </div>

            <div className="relative">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white/90 leading-[1.1] mb-6">
                Why This Date Experience Creates Lasting Memories
              </h2>

              <div className="text-white/50 leading-8 text-base sm:text-lg space-y-4">
                {content.split("\n\n").map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}