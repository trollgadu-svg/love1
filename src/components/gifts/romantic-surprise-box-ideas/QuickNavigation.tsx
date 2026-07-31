/**
 * Quick navigation strip — accessible anchor links for the page.
 */
import { memo } from 'react';
import { QUICK_NAV_LINKS } from '@/data/romantic-surprise-box-ideas/data';

export const QuickNavigation = memo(function QuickNavigation() {
  return (
    <section className="bg-white py-10 px-4 sm:px-6 lg:px-8" aria-label="Quick Navigation">
      <div className="mx-auto max-w-7xl">
        <nav
          className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm"
          aria-label="Quick page navigation"
        >
          <p className="text-sm uppercase tracking-[0.32em] text-amber-700">
            Quick Navigation
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {QUICK_NAV_LINKS.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-gray-900 shadow-sm transition hover:border-amber-300 hover:text-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2"
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </section>
  );
});