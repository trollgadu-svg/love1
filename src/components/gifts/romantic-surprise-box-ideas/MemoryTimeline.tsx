/**
 * Memory Timeline — dark-themed timeline editorial section.
 */
import { memo } from 'react';
import { TIMELINE_STEPS } from '@/data/romantic-surprise-box-ideas/data';

export const MemoryTimeline = memo(function MemoryTimeline() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-950 text-white" aria-label="Memory Timeline">
      <div className="mx-auto max-w-6xl rounded-[40px] border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(245,158,11,0.18),transparent_40%)] p-10">
        <p className="text-sm uppercase tracking-[0.32em] text-amber-300">
          Memory Timeline
        </p>
        <h2 className="mt-4 text-4xl font-semibold">
          The story of your gift, step by step
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-200">
          A romantic surprise box is also an emotional timeline. Each item
          represents a moment in your relationship, from the first message to
          the shared trip, and points toward a future full of new memories.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-4">
          {TIMELINE_STEPS.map((step) => (
            <div
              key={step}
              className="rounded-3xl bg-slate-900/90 p-6 ring-1 ring-white/10 transition hover:bg-slate-800/90"
            >
              <p className="text-sm uppercase tracking-[0.24em] text-amber-300">
                {step}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});