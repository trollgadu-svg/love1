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
    <div className="group relative overflow-hidden rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] transition-all duration-500 hover:border-amber-500/20 hover:bg-white/[0.04] hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover transition-all duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/80 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-3">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-amber-500/20 text-amber-400 text-sm font-bold border border-amber-500/20">
            {index + 1}
          </span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-base md:text-lg font-bold text-white/80 group-hover:text-amber-400 transition-colors">
          {item.title}
        </h3>
        <p className="mt-2 text-xs md:text-sm leading-6 text-white/40">
          {item.description}
        </p>
      </div>
    </div>
  );
}

function LuxuryCard({ item }: { item: DateIdeaItem }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] transition-all duration-500 hover:border-amber-500/20 hover:-translate-y-1">
      <div className="relative aspect-[16/9] sm:aspect-[21/9]">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover transition-all duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/90 via-[#0a0a0f]/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
          <span className="inline-block text-[9px] md:text-xs uppercase tracking-[0.3em] text-amber-400 font-semibold">Luxury Experience</span>
          <h3 className="mt-3 text-xl md:text-2xl font-bold text-white">{item.title}</h3>
          <p className="mt-2 text-xs md:text-sm text-white/50 max-w-xl">{item.description}</p>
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

      <main className="bg-[#0a0a0f] text-white overflow-hidden">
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
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f]/20 via-[#0a0a0f]/40 to-[#0a0a0f]/90" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(251,191,36,0.12),transparent_40%)]" />

          <div className="relative z-10 mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center justify-center px-6 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-5 py-2.5 backdrop-blur-xl mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-[9px] md:text-xs uppercase tracking-[0.4em] text-amber-400/70">
                LoveVerse Collection 2026
              </span>
            </div>

            <h1 className="mt-6 max-w-5xl text-4xl md:text-5xl lg:text-7xl font-black leading-[1.05] tracking-[-0.04em] text-white">
              {data.heroTitle}
            </h1>

            <p className="mx-auto mt-4 text-[10px] md:text-sm uppercase tracking-[0.3em] text-amber-400/60">
              25 Romantic Experiences For Couples
            </p>

            <p className="mx-auto mt-6 max-w-3xl text-sm md:text-base leading-8 text-white/50">
              {data.heroText}
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="#top-ideas"
                className="rounded-full border border-amber-500/20 bg-amber-500/10 px-6 md:px-8 py-3 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-amber-400 transition-all hover:bg-amber-500/20 hover:shadow-[0_0_30px_rgba(251,168,31,0.15)]"
              >
                Explore Date Ideas
              </Link>
              <Link
                href="#faq"
                className="rounded-full border border-white/5 bg-white/[0.02] px-6 md:px-8 py-3 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-white/60 transition-all hover:bg-white/[0.04]"
              >
                FAQs
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              <div className="flex items-center gap-2">
                <span className="text-amber-400 text-lg">✦</span>
                <span className="text-[10px] md:text-xs uppercase tracking-[0.15em] text-white/50">25 Date Ideas</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-amber-400 text-lg">✦</span>
                <span className="text-[10px] md:text-xs uppercase tracking-[0.15em] text-white/50">Curated For Couples</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-amber-400 text-lg">✦</span>
                <span className="text-[10px] md:text-xs uppercase tracking-[0.15em] text-white/50">Updated 2026</span>
              </div>
            </div>

            <div className="mt-12 flex flex-col items-center">
              <span className="text-[9px] md:text-xs uppercase tracking-[0.4em] text-white/30">Scroll To Explore</span>
              <div className="mt-3 h-12 w-[1px] bg-gradient-to-b from-amber-400/60 to-transparent" />
            </div>
          </div>
        </section>

        {/* ========== EDITOR'S INTRODUCTION ========== */}
        <section className="mx-auto max-w-4xl px-6 py-16 md:py-20 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-4 py-2 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">
              LoveVerse Editorial
            </span>
          </div>
          <p className="mt-6 text-base md:text-lg leading-[1.9] text-white/60 md:text-xl md:leading-8">
            {data.editorIntro}
          </p>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {data.perfectFor.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/5 bg-white/[0.02] p-5 transition-all duration-300 hover:border-amber-500/20"
              >
                <span className="text-amber-400 text-2xl">✦</span>
                <p className="mt-3 text-xs md:text-sm font-semibold text-white/60">{item}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ========== TOP DATE IDEAS ========== */}
        <section id="top-ideas" className="mx-auto max-w-7xl px-6 pb-16">
          <div className="mb-10 md:mb-12 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">
                Curated Collection
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
              <span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">
                Best Date Ideas In {data.city}
              </span>
            </h2>
            <p className="mx-auto mt-3 md:mt-4 max-w-2xl text-xs md:text-base text-white/40">
              Handpicked romantic experiences for couples in {data.city}.
            </p>
          </div>

          <div className="grid gap-4 md:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.topDateIdeas.map((item, index) => (
              <DateIdeaCard key={item.title} item={item} index={index} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/date-ideas"
              className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/5 px-6 md:px-8 py-3 md:py-4 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-amber-400 transition-all hover:bg-amber-500/10 hover:shadow-[0_0_30px_rgba(251,168,31,0.15)]"
            >
              View All Date Ideas <span className="text-lg">→</span>
            </Link>
          </div>
        </section>

        {/* ========== LUXURY EXPERIENCES ========== */}
        {data.luxuryExperiences.length > 0 && (
          <section className="mx-auto max-w-7xl px-6 pb-20">
            <div className="mb-8 md:mb-10 text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                <span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">
                  Premium Selection
                </span>
              </div>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
                <span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">
                  Luxury Experiences In {data.city}
                </span>
              </h2>
              <p className="mx-auto mt-3 md:mt-4 max-w-2xl text-xs md:text-base text-white/40">
                Indulge in the finest romantic luxury experiences {data.city} has to offer.
              </p>
            </div>
            <div className="space-y-5 md:space-y-6">
              {data.luxuryExperiences.map((item) => (
                <LuxuryCard key={item.title} item={item} />
              ))}
            </div>
          </section>
        )}

        {/* ========== BUDGET DATE IDEAS ========== */}
        {data.budgetDateIdeas.length > 0 && (
          <section className="border-t border-white/5 py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-6">
              <div className="mb-8 md:mb-10 text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                  <span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">
                    Budget Friendly
                  </span>
                </div>
                <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
                  <span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">
                    Budget Date Ideas In {data.city}
                  </span>
                </h2>
                <p className="mx-auto mt-3 md:mt-4 max-w-2xl text-xs md:text-base text-white/40">
                  Romantic experiences that don't break the bank.
                </p>
              </div>
              <div className="grid gap-4 md:gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {data.budgetDateIdeas.map((item, index) => (
                  <div
                    key={item.title}
                    className="group rounded-2xl border border-white/5 bg-white/[0.02] p-5 md:p-6 transition-all duration-500 hover:border-amber-500/20 hover:bg-white/[0.04]"
                  >
                    <div className="flex items-start gap-4">
                      <span className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-amber-500/10 text-amber-400 text-sm font-bold">
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="text-sm md:text-base font-bold text-white/80">{item.title}</h3>
                        <p className="mt-1 text-xs md:text-sm text-white/40">{item.description}</p>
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
          <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
            <div className="mb-8 md:mb-10 text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                <span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">
                  By Time
                </span>
              </div>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
                <span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">
                  Date Ideas By Time Of Day
                </span>
              </h2>
            </div>
            <div className="grid gap-4 md:gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {data.dateIdeasByTime.map((item) => (
                <div
                  key={item.title}
                  className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] transition-all duration-500 hover:border-amber-500/20"
                >
                  <div className="relative h-40">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-all duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/80 to-transparent" />
                    <h3 className="absolute bottom-3 left-4 text-base md:text-lg font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <div className="p-4">
                    <p className="text-xs md:text-sm text-white/40">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ========== PERFECT FOR SECTION ========== */}
        <section className="border-t border-white/5 py-16">
          <div className="mx-auto max-w-7xl px-6 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">
                Why Visit
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
              <span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">
                Why {data.city} Is Perfect For Couples
              </span>
            </h2>
            <p className="mx-auto mt-3 md:mt-4 max-w-3xl text-sm md:text-lg leading-8 text-white/50">
              {data.city} offers a unique blend of romance, culture, and unforgettable experiences
              that make it an ideal destination for couples seeking meaningful moments together.
            </p>
            <div className="mt-8 md:mt-10 flex flex-wrap justify-center gap-3 md:gap-4">
              {data.perfectFor.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-amber-500/5 px-4 md:px-5 py-2 md:py-2.5 text-[10px] md:text-sm font-medium text-amber-400"
                >
                  <span className="text-amber-500">✦</span>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ========== FAQ ========== */}
        <section id="faq" className="mx-auto max-w-4xl px-6 py-16 md:py-20">
          <div className="mb-10 md:mb-12 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">
                FAQ
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
              <span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">
                Frequently Asked Questions
              </span>
            </h2>
          </div>
          <div className="space-y-3 md:space-y-4">
            {data.faqData.map((faq, index) => (
              <details
                key={index}
                className="group rounded-2xl border border-white/5 bg-white/[0.02] p-5 md:p-6 transition-all duration-300 hover:border-amber-500/20 open:bg-white/[0.04]"
              >
                <summary className="flex cursor-pointer items-center justify-between text-sm md:text-base font-bold text-white/70 group-open:text-white">
                  <span>{faq.question}</span>
                  <span className="ml-4 text-xl md:text-2xl text-amber-400 transition-transform group-open:rotate-45 flex-shrink-0">+</span>
                </summary>
                <p className="mt-4 text-xs md:text-sm leading-7 text-white/40">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* ========== RELATED GUIDES ========== */}
        <section className="border-t border-white/5">
          <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
            <div className="mb-8 md:mb-10 text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                <span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">
                  Explore More
                </span>
              </div>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
                <span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">
                  Related Guides
                </span>
              </h2>
            </div>
            <div className="grid gap-4 md:gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {data.relatedDestinations.map((dest) => (
                <Link
                  key={dest.name}
                  href={dest.href}
                  className="group rounded-2xl border border-white/5 bg-white/[0.02] p-6 md:p-8 transition-all duration-500 hover:border-amber-500/20 hover:bg-white/[0.04] hover:-translate-y-1"
                >
                  <span className="text-2xl md:text-3xl">❤️</span>
                  <h3 className="mt-3 md:mt-4 text-base md:text-xl font-bold text-white/80 group-hover:text-amber-400 transition-colors">
                    {dest.name}
                  </h3>
                  <p className="mt-2 text-xs md:text-sm text-white/40">
                    Discover romantic date ideas and experiences.
                  </p>
                </Link>
              ))}
              <Link
                href="/date-ideas"
                className="group rounded-2xl border border-white/5 bg-white/[0.02] p-6 md:p-8 transition-all duration-500 hover:border-amber-500/20 hover:bg-white/[0.04] hover:-translate-y-1"
              >
                <span className="text-2xl md:text-3xl">📅</span>
                <h3 className="mt-3 md:mt-4 text-base md:text-xl font-bold text-white/80 group-hover:text-amber-400 transition-colors">
                  All Date Ideas
                </h3>
                <p className="mt-2 text-xs md:text-sm text-white/40">
                  Browse our complete collection of romantic date ideas for couples.
                </p>
              </Link>
              <Link
                href="/travel/romantic-destinations"
                className="group rounded-2xl border border-white/5 bg-white/[0.02] p-6 md:p-8 transition-all duration-500 hover:border-amber-500/20 hover:bg-white/[0.04] hover:-translate-y-1"
              >
                <span className="text-2xl md:text-3xl">✈️</span>
                <h3 className="mt-3 md:mt-4 text-base md:text-xl font-bold text-white/80 group-hover:text-amber-400 transition-colors">
                  Romantic Destinations
                </h3>
                <p className="mt-2 text-xs md:text-sm text-white/40">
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