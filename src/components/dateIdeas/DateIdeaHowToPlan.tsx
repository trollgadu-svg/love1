interface Props {
  content: string;
}

export default function DateIdeaHowToPlan({ content }: Props) {
  const paragraphs = content.split("\n\n");

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10 sm:mb-14">
          <span className="inline-block text-[#ff2f7b] uppercase tracking-[0.35em] text-xs font-black">
            Curated Guide
          </span>

          <h2 className="mt-4 text-[#09122C] font-black leading-[1.05] tracking-tight text-[clamp(28px,4.5vw,48px)]">
            How To Plan This Date Perfectly
          </h2>
        </div>

        <div className="bg-[#fffdf9] border border-[#e7dfd3] rounded-3xl p-8 sm:p-10">
          <div className="space-y-6">
            {paragraphs.map((paragraph, idx) => {
              // Check if paragraph starts with a step (e.g., "Choose the right day" or "1. Choose...")
              const isStep = /^(\d+\.\s|Choose|Book|Dress|Plan|Capture|Select|Make|Research|Prepare|Set|Create|Arrange|Pick|Find|Decide)/i.test(
                paragraph.trim()
              );

              if (isStep) {
                const stepNumber = idx + 1;
                const stepTitle = paragraph.replace(/^\d+\.\s*/, "");
                return (
                  <div key={idx} className="flex gap-4 items-start">
                    <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-[#ff2f7b]/10 text-[#ff2f7b] text-sm font-bold">
                      {stepNumber}
                    </span>
                    <div>
                      <p className="text-[#09122C] font-semibold">{stepTitle}</p>
                    </div>
                  </div>
                );
              }

              return (
                <p key={idx} className="text-[#5c4e3e] leading-7">
                  {paragraph}
                </p>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}