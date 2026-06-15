"use client";

interface Props {
  tips: string[];
}

export default function DateIdeaTips({ tips }: Props) {
  return (
    <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-rose-50/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-block text-[#ff2f7b] uppercase tracking-[0.25em] text-xs font-black">
            Pro Tips
          </span>

          <h2 className="mt-4 text-[#09122C] font-black leading-[1.05] tracking-tight text-[clamp(28px,4.5vw,48px)]">
            Make It Unforgettable
          </h2>
        </div>

        {/* Tips Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {tips.map((tip, idx) => (
            <div
              key={idx}
              className="group bg-[#fffdf9]/70 backdrop-blur-md rounded-2xl border border-[#e7dfd3]/40 p-6 sm:p-8 hover:border-[#ff2f7b]/30 hover:bg-[#fffdf9]/90 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <span className="text-2xl font-black text-[#ff2f7b] flex-shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="text-[#5c4e3e] text-sm sm:text-base leading-relaxed">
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
