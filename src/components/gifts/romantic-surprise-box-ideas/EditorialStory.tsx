/**
 * Editorial Story — dark editorial about the art of romantic gifting.
 */
import { memo } from 'react';

export const EditorialStory = memo(function EditorialStory() {
  return (
    <>
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white">
        <div className="mx-auto max-w-6xl rounded-[40px] border border-white/10 bg-slate-950/70 p-10">
          <p className="text-sm uppercase tracking-[0.32em] text-amber-300">
            The Art Of Romantic Gift Giving
          </p>
          <h2 className="mt-4 text-4xl font-semibold">
            A thoughtful box is the first chapter of a lasting story.
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-200">
            True romance is created by the details, from the way the ribbons are
            tied to the notes that explain why you chose each item. A luxury gift
            box should feel editorial, deliberate, and designed to be remembered
            every time the lid opens.
          </p>
        </div>
      </section>
    </>
  );
});