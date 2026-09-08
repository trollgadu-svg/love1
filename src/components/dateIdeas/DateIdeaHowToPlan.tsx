interface Props {
  content: string;
}

export default function DateIdeaHowToPlan({ content }: Props) {
  const paragraphs = content.split("\n\n");

  return (
    <section className="relative py-10 sm:py-16 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a0f]" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/[0.03] rounded-full blur-[150px]" />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-6 lg:px-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 sm:mb-14">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-amber-500/10 bg-white/[0.02] px-4 py-2 md:px-4 md:py-2 mb-5 md:mb-6">
              <div className="w-2 h-2 md:w-1.5 md:h-1.5 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-semibold">
                Curated Guide
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.15] sm:leading-[1.1] px-1">
              <span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">
                How To Plan This Date Perfectly
              </span>
            </h2>
          </div>

          <div className="rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] p-6 sm:p-8 lg:p-10">
            <div className="space-y-8 sm:space-y-6">
              {paragraphs.map((paragraph, idx) => {
                const isStep = /^(\d+\.\s|Choose|Book|Dress|Plan|Capture|Select|Make|Research|Prepare|Set|Create|Arrange|Pick|Find|Decide)/i.test(
                  paragraph.trim()
                );

                if (isStep) {
                  const stepNumber = idx + 1;
                  const stepTitle = paragraph.replace(/^\d+\.\s*/, "");
                  return (
                    <div key={idx} className="flex gap-5 sm:gap-4 items-start">
                      <span className="flex-shrink-0 flex items-center justify-center w-10 h-10 sm:w-8 sm:h-8 rounded-full bg-amber-500/10 text-amber-400 text-base sm:text-sm font-bold">
                        {stepNumber}
                      </span>
                      <div className="pt-0.5 sm:pt-0">
                        <p className="text-white/80 text-base sm:text-sm md:text-base font-semibold leading-relaxed">
                          {stepTitle}
                        </p>
                      </div>
                    </div>
                  );
                }

                return (
                  <p key={idx} className="text-white/50 text-base sm:text-sm md:text-base leading-relaxed sm:leading-7">
                    {paragraph}
                  </p>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
