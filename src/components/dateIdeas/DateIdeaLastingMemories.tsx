interface Props {
  content: string;
}

export default function DateIdeaLastingMemories({ content }: Props) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <span className="inline-block text-[#ff2f7b] uppercase tracking-[0.35em] text-xs font-black">
            LoveVerse Editorial
          </span>
        </div>

        <div className="relative bg-[#fffdf9] border border-[#e7dfd3] rounded-3xl p-8 sm:p-10 lg:p-14">
          {/* Decorative quote mark */}
          <div className="absolute -top-5 left-8 sm:left-12 text-6xl text-[#ff2f7b]/10 leading-none select-none">
            &ldquo;
          </div>

          <div className="relative">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#09122C] leading-[1.1] mb-6">
              Why This Date Experience Creates Lasting Memories
            </h2>

            <div className="text-[#5c4e3e] leading-8 text-base sm:text-lg space-y-4">
              {content.split("\n\n").map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}