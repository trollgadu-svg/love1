import Link from 'next/link';
import type { ReactNode } from 'react';

export interface GiftGuidePageLayoutProps {
  hero: {
    badge: string;
    heading: string;
    highlight: string;
    description: string;
    ctaButtons: { href: string; label: string }[];
    theme: string;
  };
  quickFinder: {
    icon: ReactNode;
    label: string;
    description: string;
    href: string;
  }[];
  giftOccasions: {
    title: string;
    description: string;
    image: string;
    href: string;
  }[];
  topGifts: {
    title: string;
    description: string;
  }[];
  personalityCards: {
    title: string;
    description: string;
  }[];
  loveStories: {
    title: string;
    summary: string;
    content: string;
  }[];
  featuredGalleryCards: {
    title: string;
    description: string;
    image: string;
    href: string;
    theme?: string;
  }[];
  luxuryOptions: {
    title: string;
    description: string;
  }[];
  romanticDestinations: {
    title: string;
    description: string;
    image: string;
    theme: string;
  }[];
  loveLanguageGifts: {
    title: string;
    description: string;
    items: string[];
  }[];
  relationshipStages: {
    label: string;
    description: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  relatedGuides: {
    title: string;
    href: string;
    description: string;
  }[];
  editorialSections: {
    heading: string;
    content: string;
  }[];
  finalCTA: {
    title: string;
    description: string;
    buttonText: string;
    buttonHref: string;
    theme: string;
  };
}

export default function GiftGuidePageLayout({
  hero,
  quickFinder,
  giftOccasions,
  topGifts,
  personalityCards,
  loveStories,
  featuredGalleryCards,
  luxuryOptions,
  romanticDestinations,
  loveLanguageGifts,
  relationshipStages,
  faqs,
  relatedGuides,
  editorialSections,
  finalCTA,
}: GiftGuidePageLayoutProps) {
  return (
    <main className="gift-page min-h-screen bg-white text-slate-900">
      <section className="relative overflow-hidden bg-linear-to-br from-rose-50 via-white to-pink-100 py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <span className="inline-flex items-center rounded-full bg-rose-100 px-3 py-1 text-sm font-semibold text-rose-700">
            {hero.badge}
          </span>
          <h1 className="mt-6 text-4xl sm:text-5xl font-bold tracking-tight text-slate-950">
            {hero.heading}
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-600">
            {hero.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            {hero.ctaButtons.map((button) => (
              <Link
                key={button.href}
                href={button.href}
                className="inline-flex items-center justify-center rounded-full bg-rose-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-rose-700"
              >
                {button.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {quickFinder.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold text-slate-950">Quick Gift Finder</h2>
            <p className="mt-3 max-w-2xl text-base text-slate-600">
              Browse the most relevant gift ideas for his personality, interests, and special moments.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {quickFinder.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group rounded-3xl border border-slate-200 bg-white p-6 text-left transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
                    {item.icon}
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-slate-900">
                    {item.label}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">{item.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {giftOccasions.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold text-slate-950">Gift Occasions</h2>
            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              {giftOccasions.map((occasion) => (
                <Link
                  key={occasion.href}
                  href={occasion.href}
                  className="group overflow-hidden rounded-[2rem] bg-slate-950 text-white shadow-xl transition hover:-translate-y-1"
                >
                  <div
                    className="h-56 bg-cover bg-center"
                    style={{ backgroundImage: `url(${occasion.image})` }}
                  />
                  <div className="p-6">
                    <h3 className="text-2xl font-semibold">{occasion.title}</h3>
                    <p className="mt-3 text-sm text-slate-200">{occasion.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="text-3xl font-bold text-slate-950">Top Gift Ideas</h2>
            <div className="mt-6 space-y-4">
              {topGifts.map((gift) => (
                <div key={gift.title} className="rounded-3xl bg-white p-6 shadow-sm border border-slate-200">
                  <h3 className="text-xl font-semibold text-slate-900">{gift.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{gift.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-950">Gift Styles</h2>
            <div className="mt-6 space-y-4">
              {personalityCards.map((card) => (
                <div key={card.title} className="rounded-3xl bg-white p-6 shadow-sm border border-slate-200">
                  <h3 className="text-xl font-semibold text-slate-900">{card.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{card.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {loveStories.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold text-slate-950">Gift Stories That Inspire</h2>
            <div className="mt-8 space-y-6">
              {loveStories.slice(0, 2).map((story) => (
                <div key={story.title} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
                  <h3 className="text-2xl font-semibold text-slate-900">{story.title}</h3>
                  <p className="mt-3 text-sm text-slate-600">{story.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {featuredGalleryCards.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold text-slate-950">Featured Collections</h2>
            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              {featuredGalleryCards.map((card) => (
                <Link
                  key={card.href}
                  href={card.href}
                  className="group overflow-hidden rounded-[2rem] bg-white shadow-lg transition hover:-translate-y-1"
                >
                  <div className="h-52 bg-cover bg-center" style={{ backgroundImage: `url(${card.image})` }} />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-slate-900">{card.title}</h3>
                    <p className="mt-2 text-sm text-slate-600">{card.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {luxuryOptions.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold text-slate-950">Luxury Gift Picks</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {luxuryOptions.map((option) => (
                <div key={option.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="text-xl font-semibold text-slate-900">{option.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{option.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {romanticDestinations.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold text-slate-950">Romantic Destinations</h2>
            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              {romanticDestinations.map((destination) => (
                <div key={destination.title} className="overflow-hidden rounded-[2rem] bg-white shadow-lg">
                  <div className="h-52 bg-cover bg-center" style={{ backgroundImage: `url(${destination.image})` }} />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-slate-900">{destination.title}</h3>
                    <p className="mt-3 text-sm text-slate-600">{destination.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {loveLanguageGifts.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold text-slate-950">Gifts By Love Language</h2>
            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              {loveLanguageGifts.map((group) => (
                <div key={group.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="text-xl font-semibold text-slate-900">{group.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{group.description}</p>
                  <ul className="mt-4 space-y-2 text-sm text-slate-600">
                    {group.items.map((item) => (
                      <li key={item} className="inline-flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {relationshipStages.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold text-slate-950">Relationships & Gift Timing</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {relationshipStages.map((stage) => (
                <div key={stage.label} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="text-xl font-semibold text-slate-900">{stage.label}</h3>
                  <p className="mt-2 text-sm text-slate-600">{stage.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {editorialSections.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            {editorialSections.map((section) => (
              <div key={section.heading} className="mb-10 rounded-3xl bg-white p-8 shadow-sm border border-slate-200">
                <h3 className="text-2xl font-semibold text-slate-900">{section.heading}</h3>
                <p className="mt-4 text-sm text-slate-600 leading-relaxed">{section.content}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-rose-50">
        <div className="mx-auto max-w-6xl rounded-[2rem] bg-white p-10 shadow-xl">
          <h2 className="text-3xl font-bold text-slate-950">{finalCTA.title}</h2>
          <p className="mt-4 max-w-3xl text-lg text-slate-600">{finalCTA.description}</p>
          <Link
            href={finalCTA.buttonHref}
            className="mt-8 inline-flex rounded-full bg-rose-600 px-8 py-4 text-base font-semibold text-white shadow-md hover:bg-rose-700"
          >
            {finalCTA.buttonText}
          </Link>
        </div>
      </section>

      {faqs.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold text-slate-950">Frequently Asked Questions</h2>
            <div className="mt-8 space-y-4">
              {faqs.map((faq) => (
                <div key={faq.question} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="text-xl font-semibold text-slate-900">{faq.question}</h3>
                  <p className="mt-3 text-sm text-slate-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {relatedGuides.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold text-slate-950">Related Gift Guides</h2>
            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              {relatedGuides.map((guide) => (
                <Link
                  key={guide.href}
                  href={guide.href}
                  className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1"
                >
                  <h3 className="text-xl font-semibold text-slate-900">{guide.title}</h3>
                  <p className="mt-3 text-sm text-slate-600">{guide.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
