/**
 * Editor's Choice — premium card grid with LoveVerse proprietary scores.
 */
import { memo } from 'react';
import { EDITOR_CHOICES } from '@/data/romantic-surprise-box-ideas/data';
import { ScoreBadge } from './shared';

export const EditorsChoice = memo(function EditorsChoice() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-amber-50" aria-label="Editor's Choice">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.32em] text-amber-700">
            Editor's Choice
          </p>
          <h2 className="mt-4 text-4xl font-semibold text-gray-900">
            LoveVerse Selection
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-gray-600">
            These surprise box concepts are chosen for emotional impact,
            unforgettable presentation, and romance that feels handcrafted.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          {EDITOR_CHOICES.map((item) => (
            <article
              key={item.title}
              className="group rounded-3xl border border-white/80 bg-white p-7 shadow-xl transition hover:-translate-y-1 hover:shadow-2xl"
            >
              <p className="text-sm font-semibold text-amber-600">{item.label}</p>
              <h3 className="mt-4 text-2xl font-semibold text-gray-900">
                {item.title}
              </h3>
              <p className="mt-3 text-gray-600">{item.description}</p>

              {item.scores && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.scores.map((score) => (
                    <ScoreBadge
                      key={score.label}
                      label={score.label}
                      value={score.value}
                    />
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
});