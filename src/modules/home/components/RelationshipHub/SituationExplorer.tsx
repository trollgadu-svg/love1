'use client';

import Link from 'next/link';
import { HUB_BASE_PATH } from '@/modules/relationship/constants';

const SITUATIONS = [
  { label: 'I think she likes me', href: '/relationship-advice/love-and-attraction/signs-she-likes-you' },
  { label: 'I think he likes me', href: '/relationship-advice/love-and-attraction/signs-he-likes-you' },
  { label: 'We argue too much', href: '/relationship-advice/communication/how-to-stop-fighting' },
  { label: 'Trust issues', href: '/relationship-advice/trust/how-to-build-trust' },
  { label: 'Long distance', href: '/relationship-advice/long-distance' },
  { label: 'Jealousy', href: '/relationship-advice/trust/relationship-anxiety' },
  { label: 'Breakup', href: '/relationship-advice/breakups/how-to-get-over-a-breakup-complete-guide' },
  { label: 'Dating', href: '/relationship-advice/dating-tips' },
  { label: 'Marriage', href: '/relationship-advice/marriage' },
  { label: 'Anxiety', href: '/relationship-advice/trust/relationship-anxiety' },
  { label: 'Communication', href: '/relationship-advice/communication/how-to-strengthen-a-relationship' },
  { label: 'Feeling ignored', href: '/relationship-advice/communication/how-to-communicate-better-in-a-relationship' },
  { label: 'Moving on', href: '/relationship-advice/breakups/how-to-get-over-a-breakup-complete-guide' },
  { label: 'First date', href: '/relationship-advice/first-date' },
  { label: 'Ghosting', href: '/relationship-advice/dating-tips' },
  { label: 'Toxic relationship', href: '/relationship-advice/red-flags/signs-of-a-toxic-relationship' },
  { label: 'No contact', href: '/relationship-advice/boundaries/healthy-relationship-boundaries' },
  { label: 'Overthinking', href: '/relationship-advice/trust/how-to-stop-overthinking-in-a-relationship' },
  { label: 'Boundaries', href: '/relationship-advice/boundaries/healthy-relationship-boundaries' },
  { label: 'Love languages', href: '/relationship-advice/emotional-intimacy/love-languages' },
];

export function SituationExplorer() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-rose-50/30 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Browse by Situation
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Find the exact advice you need, right now
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
          {SITUATIONS.map((situation) => (
            <Link
              key={situation.label}
              href={situation.href}
              className="group relative px-5 py-3 rounded-full bg-white border border-gray-200 text-sm text-gray-700 hover:border-rose-300 hover:text-rose-600 hover:bg-rose-50/80 hover:shadow-md hover:shadow-rose-500/10 transition-all duration-200"
            >
              {situation.label}
              <span className="absolute inset-0 rounded-full bg-gradient-to-r from-rose-100 to-purple-100 opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}