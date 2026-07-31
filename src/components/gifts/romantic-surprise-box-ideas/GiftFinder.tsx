/**
 * Gift Finder — interactive selector for recipient and theme.
 * Client component with state management for filtering.
 */
'use client';
import { memo, useState, useCallback } from 'react';
import { RECIPIENTS, THEMES } from '@/data/romantic-surprise-box-ideas/data';

export const GiftFinder = memo(function GiftFinder() {
  const [selectedRecipient, setSelectedRecipient] = useState<string | null>(null);
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);

  const handleRecipientClick = useCallback((r: string) => {
    setSelectedRecipient((prev) => (prev === r ? null : r));
  }, []);

  const handleThemeClick = useCallback((t: string) => {
    setSelectedTheme((prev) => (prev === t ? null : t));
  }, []);

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8" aria-label="Surprise Box Finder">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-3xl border border-amber-100 bg-amber-50 p-8 shadow-sm">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-2xl font-semibold text-gray-900">
                Surprise Box Finder
              </p>
              <p className="mt-2 max-w-2xl text-gray-600">
                Start with the perfect recipient and theme, then let LoveVerse
                guide you toward the most meaningful romantic surprise box for
                your relationship.
              </p>
              {(selectedRecipient || selectedTheme) && (
                <div className="mt-4 flex flex-wrap gap-2" aria-live="polite">
                  {selectedRecipient && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-200 px-3 py-1 text-sm font-semibold text-amber-900">
                      {selectedRecipient}
                      <button
                        type="button"
                        onClick={() => setSelectedRecipient(null)}
                        className="ml-1 text-amber-700 hover:text-amber-900"
                        aria-label={`Remove ${selectedRecipient}`}
                      >
                        ×
                      </button>
                    </span>
                  )}
                  {selectedTheme && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-200 px-3 py-1 text-sm font-semibold text-amber-900">
                      {selectedTheme}
                      <button
                        type="button"
                        onClick={() => setSelectedTheme(null)}
                        className="ml-1 text-amber-700 hover:text-amber-900"
                        aria-label={`Remove ${selectedTheme}`}
                      >
                        ×
                      </button>
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Recipient grid */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {RECIPIENTS.map((recipient) => (
                <button
                  key={recipient}
                  type="button"
                  onClick={() => handleRecipientClick(recipient)}
                  className={`rounded-2xl p-4 text-center shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 ${
                    selectedRecipient === recipient
                      ? 'bg-amber-100 ring-2 ring-amber-400'
                      : 'bg-white hover:bg-amber-50'
                  }`}
                  aria-pressed={selectedRecipient === recipient}
                >
                  <p className="text-sm uppercase tracking-[0.2em] text-gray-500">
                    Recipient
                  </p>
                  <p className="mt-2 font-semibold text-gray-900">{recipient}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Theme grid */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {THEMES.map((theme) => (
              <button
                key={theme}
                type="button"
                onClick={() => handleThemeClick(theme)}
                className={`rounded-2xl p-4 text-center shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 ${
                  selectedTheme === theme
                    ? 'bg-amber-100 ring-2 ring-amber-400'
                    : 'bg-white hover:bg-amber-50'
                }`}
                aria-pressed={selectedTheme === theme}
              >
                <p className="text-sm uppercase tracking-[0.2em] text-gray-500">
                  Theme
                </p>
                <p className="mt-2 font-semibold text-gray-900">{theme}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});