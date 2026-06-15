import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';

export interface DateIdeaItem {
  title: string;
  description: string;
  image: string;
  category: 'top' | 'luxury' | 'budget' | 'time';
}

export interface LocationData {
  slug: string;
  city: string;
  seoTitle: string;
  seoDescription: string;
  heroTitle: string;
  heroText: string;
  heroImage: string;
  heroImageAlt: string;
  editorIntro: string;
  topDateIdeas: DateIdeaItem[];
  luxuryExperiences: DateIdeaItem[];
  budgetDateIdeas: DateIdeaItem[];
  dateIdeasByTime: DateIdeaItem[];
  perfectFor: string[];
  faqData: { question: string; answer: string }[];
  relatedDestinations: { name: string; href: string }[];
}

function DateIdeaCard({ item, index }: { item: DateIdeaItem; index: number }) {
  return (
    <div className="group relative overflow-hidden rounded-[24px] bg-white border border-slate-100 shadow-sm transition-all duration-500 hover:shadow-xl hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-amber-400 text-white text-sm font-bold">
            {index + 1}
          </span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
          {item.title}
        </h3>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          {item.description}
        </p>
      </div>
    </div>
  );
}

function LuxuryCard({ item }: { item: DateIdeaItem }) {
  return (
    <div className="group relative overflow-hidden rounded-[24px] shadow-lg transition-all duration-500 hover:shadow-2xl hover:-translate-y-1">
      <div className="relative aspect-[16/9] sm:aspect-[21/9]">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
          <span className="inline-block text-[10px] uppercase tracking-[0.3em] text-amber-400 font-semibold">Luxury Experience</span>
          <h3 className="mt-3 text-2xl md:text-3xl font-bold text-white">{item.title}</h3>
          <p className="mt-2 text-sm md:text-base text-slate-300 max-w-xl">{item.description}</p>
        </div>
      </div>
    </div>
  );
}

export default function DateIdeasLocationPage({ data }: { data: LocationData }) {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://myloveverse.com/" },
      { "@type": "ListItem", position: 2, name: "Date Ideas", item: "https://myloveverse.com/date-ideas" },
      { "@type": "ListItem", position: 3, name: `Date Ideas In ${data.city}`, item: `https://myloveverse.com/date-ideas/${data.slug}` },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faqData.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const collectionPageSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: data.seoTitle,
    description: data.seoDescription,
    url: `https://myloveverse.com/date-ideas/${data.slug}`,
  };

  return (
    <>
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Script id="collection-page-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionPageSchema) }} />
      {data.faqData.length > 0 && (
        <Script id="faq-schema-ext" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}

      <main className="bg-[#faf8f7] text-slate-950 overflow-hidden">

        {/* ========== HERO ========== */}
        <section className="relative min-h-[85vh] overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src={data.heroImage}
              alt={data.heroImageAlt}
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/75" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(251,191,36,0.15),transparent_40%)]" />

          <div className="relative z-10 mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center justify-center px-6 text-center">
            <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-6 py-3 backdrop-blur-xl">
              <span className="text-xs uppercase tracking-[0.5em] text-amber-300">
                LoveVerse Collection 2026
              </span>
            </div>

            <h1 className="mt-8 max-w-5xl text-5xl font-black leading-[1.05] tracking-[-0.04em] text-white md:text-6xl lg:text-7xl">
              {data.heroTitle}
            </h1>

            <p className="mx-auto mt-4 text-sm uppercase tracking-[0.3em] text-amber-300/80">
              25 Romantic Experiences For Couples
            </p>

            <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-slate-200 md:text-lg">
              {data.heroText}
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="#top-ideas"
                className="rounded-full bg-amber-300 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-950 transition hover:bg-amber-200"
              >
                Explore Date Ideas
              </Link>
              <Link
                href="#faq"
                className="rounded-full border border-white/20 bg-white/10 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-xl transition hover:bg-white/20"
              >
                FAQs
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              <div className="flex items-center gap-2">
                <span className="text-amber-400 text-lg">✦</span>
                <span className="text-xs uppercase tracking-[0.15em] text-white/80">25 Date Ideas</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-amber-400 text-lg">✦</span>
                <span className="text-xs uppercase tracking-[0.15em] text-white/80">Curated For Couples</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-amber-400 text-lg">✦</span>
                <span className="text-xs uppercase tracking-[0.15em] text-white/80">Updated 2026</span>
              </div>
            </div>

            <div className="mt-12 flex flex-col items-center">
              <span className="text-[10px] uppercase tracking-[0.4em] text-white/60">Scroll To Explore</span>
              <div className="mt-3 h-12 w-[1px] bg-gradient-to-b from-white/80 to-transparent" />
            </div>
          </div>
        </section>

        {/* ========== EDITOR'S INTRODUCTION ========== */}
        <section className="mx-auto max-w-4xl px-6 py-20 text-center">
          <div className="inline-flex items-center rounded-full border border-amber-200/30 bg-amber-50 px-5 py-2">
            <span className="text-[10px] uppercase tracking-[0.4em] text-amber-600 font-semibold">
              LoveVerse Editorial
            </span>
          </div>
          <p className="mt-8 text-lg leading-[1.9] text-slate-600 md:text-xl md:leading-8">
            {data.editorIntro}
          </p>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
            {data.perfectFor.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
              >
                <span className="text-amber-400 text-2xl">✦</span>
                <p className="mt-3 text-sm font-semibold text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ========== TOP 15 DATE IDEAS ========== */}
        <section id="top-ideas" className="mx-auto max-w-7xl px-6 pb-16">
          <div className="mb-12 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-amber-500">Curated Collection</p>
            <h2 className="mt-4 text-4xl font-black text-slate-950 sm:text-5xl">
              Best Date Ideas In {data.city}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-500">
              Handpicked romantic experiences for couples in {data.city}.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.topDateIdeas.map((item, index) => (
              <DateIdeaCard key={item.title} item={item} index={index} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/date-ideas"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-8 py-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-amber-300 hover:bg-amber-50 hover:text-amber-700"
            >
              View All Date Ideas →
            </Link>
          </div>
        </section>

        {/* ========== LUXURY EXPERIENCES ========== */}
        {data.luxuryExperiences.length > 0 && (
          <section className="mx-auto max-w-7xl px-6 pb-20">
            <div className="mb-10 text-center">
              <p className="text-sm uppercase tracking-[0.35em] text-amber-500">Premium Selection</p>
              <h2 className="mt-4 text-4xl font-black text-slate-950 sm:text-5xl">
                Luxury Experiences In {data.city}
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-slate-500">
                Indulge in the finest romantic luxury experiences {data.city} has to offer.
              </p>
            </div>
            <div className="space-y-6">
              {data.luxuryExperiences.map((item) => (
                <LuxuryCard key={item.title} item={item} />
              ))}
            </div>
          </section>
        )}

        {/* ========== BUDGET DATE IDEAS ========== */}
        {data.budgetDateIdeas.length > 0 && (
          <section className="bg-white py-20">
            <div className="mx-auto max-w-7xl px-6">
              <div className="mb-10 text-center">
                <p className="text-sm uppercase tracking-[0.35em] text-amber-500">Budget Friendly</p>
                <h2 className="mt-4 text-4xl font-black text-slate-950 sm:text-5xl">
                  Budget Date Ideas In {data.city}
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-slate-500">
                  Romantic experiences that don't break the bank.
                </p>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {data.budgetDateIdeas.map((item, index) => (
                  <div
                    key={item.title}
                    className="group rounded-2xl border border-slate-100 bg-[#faf8f7] p-6 transition hover:border-amber-200/50 hover:shadow-md"
                  >
                    <div className="flex items-start gap-4">
                      <span className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-amber-100 text-amber-700 text-sm font-bold">
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="font-bold text-slate-900">{item.title}</h3>
                        <p className="mt-1 text-sm text-slate-500">{item.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ========== DATE IDEAS BY TIME ========== */}
        {data.dateIdeasByTime.length > 0 && (
          <section className="mx-auto max-w-7xl px-6 py-20">
            <div className="mb-10 text-center">
              <p className="text-sm uppercase tracking-[0.35em] text-amber-500">By Time</p>
              <h2 className="mt-4 text-4xl font-black text-slate-950 sm:text-5xl">
                Date Ideas By Time Of Day
              </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {data.dateIdeasByTime.map((item) => (
                <div
                  key={item.title}
                  className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:shadow-lg"
                >
                  <div className="relative h-40">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <h3 className="absolute bottom-3 left-4 text-lg font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-slate-500">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ========== PERFECT FOR SECTION ========== */}
        <section className="bg-white border-t border-slate-100 py-16">
          <div className="mx-auto max-w-7xl px-6 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-amber-500">Why Visit</p>
            <h2 className="mt-4 text-4xl font-black text-slate-950 sm:text-5xl">
              Why {data.city} Is Perfect For Couples
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-slate-600">
              {data.city} offers a unique blend of romance, culture, and unforgettable experiences
              that make it an ideal destination for couples seeking meaningful moments together.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              {data.perfectFor.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-5 py-2.5 text-sm font-medium text-amber-700"
                >
                  <span className="text-amber-500">✦</span>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ========== FAQ ========== */}
        <section id="faq" className="mx-auto max-w-4xl px-6 py-20">
          <div className="mb-12 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-amber-500">FAQ</p>
            <h2 className="mt-4 text-4xl font-black text-slate-950 sm:text-5xl">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-5">
            {data.faqData.map((faq, index) => (
              <details
                key={index}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-amber-200/50 open:shadow-lg"
              >
                <summary className="flex cursor-pointer items-center justify-between text-lg font-semibold text-slate-900">
                  <span>{faq.question}</span>
                  <span className="ml-4 text-2xl text-amber-500 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 text-base leading-7 text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* ========== RELATED GUIDES ========== */}
        <section className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20">
            <div className="mb-10 text-center">
              <p className="text-sm uppercase tracking-[0.35em] text-amber-500">Explore More</p>
              <h2 className="mt-4 text-4xl font-black text-slate-950 sm:text-5xl">Related Guides</h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {data.relatedDestinations.map((dest) => (
                <Link
                  key={dest.name}
                  href={dest.href}
                  className="group rounded-2xl border border-slate-200 bg-white p-8 transition hover:border-amber-200/50 hover:shadow-lg"
                >
                  <span className="text-3xl">❤️</span>
                  <h3 className="mt-4 text-xl font-bold text-slate-900 group-hover:text-amber-600">
                    {dest.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-500">
                    Discover romantic date ideas and experiences.
                  </p>
                </Link>
              ))}
              <Link
                href="/date-ideas"
                className="group rounded-2xl border border-slate-200 bg-white p-8 transition hover:border-amber-200/50 hover:shadow-lg"
              >
                <span className="text-3xl">📅</span>
                <h3 className="mt-4 text-xl font-bold text-slate-900 group-hover:text-amber-600">
                  All Date Ideas
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Browse our complete collection of romantic date ideas for couples.
                </p>
              </Link>
              <Link
                href="/travel/romantic-destinations"
                className="group rounded-2xl border border-slate-200 bg-white p-8 transition hover:border-amber-200/50 hover:shadow-lg"
              >
                <span className="text-3xl">✈️</span>
                <h3 className="mt-4 text-xl font-bold text-slate-900 group-hover:text-amber-600">
                  Romantic Destinations
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Explore the world's most romantic destinations for couples.
                </p>
              </Link>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}