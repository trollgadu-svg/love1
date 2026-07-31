'use client';

import { ebatContent } from '@/data/wedding-gifts/data';

export function EEATSection() {
  const { reviewedBy, lastUpdated, editorialProcess, methodologyStatement, experienceStatement } = ebatContent;

  return (
    <section className="bg-stone-950 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-amber-400/60" />
            <span className="text-xs uppercase tracking-[0.35em] text-amber-400/80 font-medium">
              Editorial Process
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            How We Choose Our Recommendations
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-[32px] bg-white/5 border border-white/10 p-8 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-amber-400/20 text-amber-400 text-lg">
                  ✎
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-white">Reviewed By</h3>
                  <p className="text-sm text-amber-400/80">{reviewedBy}</p>
                </div>
              </div>
              <p className="text-stone-400 text-sm leading-relaxed">
                {editorialProcess}
              </p>
            </div>

            <div className="rounded-[32px] bg-white/5 border border-white/10 p-8 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-amber-400/20 text-amber-400 text-lg">
                  ↻
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-white">Last Updated</h3>
                  <p className="text-sm text-amber-400/80">{lastUpdated}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[32px] bg-white/5 border border-white/10 p-8 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-amber-400/20 text-amber-400 text-lg">
                  ◆
                </span>
                <h3 className="text-lg font-semibold text-white">Our Experience</h3>
              </div>
              <p className="text-stone-400 text-sm leading-relaxed italic">
                &ldquo;{experienceStatement}&rdquo;
              </p>
            </div>

            <div className="rounded-[32px] bg-white/5 border border-white/10 p-8 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-amber-400/20 text-amber-400 text-lg">
                  ●
                </span>
                <h3 className="text-lg font-semibold text-white">Our Methodology</h3>
              </div>
              <p className="text-stone-400 text-sm leading-relaxed italic">
                &ldquo;{methodologyStatement}&rdquo;
              </p>
            </div>

            <div className="rounded-[32px] bg-white/5 border border-white/10 p-8 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-amber-400/20 text-amber-400 text-lg">
                  ★
                </span>
                <h3 className="text-lg font-semibold text-white">Editorial Independence</h3>
              </div>
              <p className="text-stone-400 text-sm leading-relaxed">
                Our recommendations are independent and based solely on editorial research. We do not accept payment
                for product placement or positive reviews. Every gift on this page has been evaluated for its
                emotional impact, quality, and appropriateness.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-center gap-4 text-xs text-stone-500">
          <span className="flex items-center gap-1.5">
            <span className="h-1 w-1 rounded-full bg-amber-400/60" />
            LoveVerse Editorial Team
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-1 w-1 rounded-full bg-amber-400/60" />
            Updated {lastUpdated}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-1 w-1 rounded-full bg-amber-400/60" />
            Independent Reviews
          </span>
        </div>
      </div>
    </section>
  );
}