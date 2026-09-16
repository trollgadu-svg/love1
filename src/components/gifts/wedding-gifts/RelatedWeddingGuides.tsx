import Link from 'next/link';
import type { WeddingGuide } from '@/data/wedding-gifts/weddingPageData';

export function RelatedWeddingGuides({ relatedGuides }: { relatedGuides: WeddingGuide[] }) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
      <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#986b3f]">Continue thoughtfully</p>
          <h2 className="mt-3 font-(--font-playfair) text-4xl sm:text-5xl">Related Wedding Guides</h2>
        </div>

        <div className="flex flex-wrap gap-3">
          {relatedGuides.map((guide) => (
            <Link
              key={guide.href}
              href={guide.href}
              className="border border-[#b48a5c] px-4 py-3 text-sm font-semibold text-[#66523d] transition hover:bg-[#eee4d7]"
            >
              {guide.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
