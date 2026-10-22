import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';

export interface DateIdeaItem {
  title: string;
  description: string;
  image?: string;
  category: 'top' | 'luxury' | 'budget' | 'time';
  bestSeason?: string;
  approximateBudget?: string;
  idealTimeOfDay?: string;
  duration?: string;
  coupleRating?: string;
  nearbyAttractions?: string[];
  parkingInfo?: string;
  safetyTips?: string;
  reservationAdvice?: string;
  insiderTip?: string;
  neighborhood?: string;
  altText?: string;
}

export interface BudgetGuideItem {
  label: string;
  description: string;
  examples: string[];
  icon?: string;
}

export interface RelationshipStageItem {
  stage: string;
  description: string;
  ideas: string[];
  icon?: string;
}

export interface WeatherItem {
  weather: string;
  description: string;
  ideas: string[];
  icon?: string;
}

export interface HiddenGem {
  title: string;
  description: string;
  image: string;
  neighborhood: string;
  insiderTip: string;
  altText?: string;
}

export interface EEATInfo {
  reviewedBy: string;
  reviewedDate: string;
  lastUpdated: string;
  howWeSelected: string;
  factCheckPolicy: string;
  researchSources: string[];
}

export interface LocationData {
  slug: string;
  city: string;
  seoTitle: string;
  seoDescription: string;
  heroTitle: string;
  heroSubtitle?: string;
  heroText: string;
  heroImage: string;
  heroImageAlt: string;
  editorIntro: string;
  topDateIdeas: DateIdeaItem[];
  luxuryExperiences: DateIdeaItem[];
  budgetDateIdeas: DateIdeaItem[];
  dateIdeasByTime: DateIdeaItem[];
  budgetGuide?: BudgetGuideItem[];
  relationshipStages?: RelationshipStageItem[];
  weatherIdeas?: WeatherItem[];
  hiddenGems?: HiddenGem[];
  eeat?: EEATInfo;
  perfectFor: string[];
  neighborhoods?: string[];
  faqData: { question: string; answer: string }[];
  relatedDestinations: { name: string; href: string }[];
  internalGuides?: { name: string; href: string; description?: string }[];
}

function RichDateIdeaCard({ item, index }: { item: DateIdeaItem; index: number }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] transition-all duration-500 hover:border-amber-500/20 hover:bg-white/[0.04] hover:-translate-y-1" itemScope itemType="https://schema.org/ItemList">
      {item.image && (
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image src={item.image} alt={item.altText ?? item.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" loading="lazy" className="object-cover transition-all duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/80 via-transparent to-transparent" />
          <div className="absolute bottom-3 left-3">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-amber-500/20 text-amber-400 text-sm font-bold border border-amber-500/20">{index + 1}</span>
          </div>
        </div>
      )}
      <div className="p-5">
        <h3 className="text-base md:text-lg font-bold text-white/80 group-hover:text-amber-400 transition-colors"><span itemProp="name">{item.title}</span></h3>
        <p className="mt-2 text-xs md:text-sm leading-6 text-white/40">{item.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {item.approximateBudget && <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-medium text-emerald-400">💰 {item.approximateBudget}</span>}
          {item.idealTimeOfDay && <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/10 px-2.5 py-0.5 text-[10px] font-medium text-sky-400">🕐 {item.idealTimeOfDay}</span>}
          {item.duration && <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/10 px-2.5 py-0.5 text-[10px] font-medium text-violet-400">⏱ {item.duration}</span>}

          {item.bestSeason && <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/10 px-2.5 py-0.5 text-[10px] font-medium text-rose-400">🌿 {item.bestSeason}</span>}
          {item.neighborhood && <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-0.5 text-[10px] font-medium text-white/50">📍 {item.neighborhood}</span>}
        </div>
        {item.insiderTip && <p className="mt-3 text-[11px] leading-5 text-amber-400/70 italic border-t border-white/5 pt-2">💡 <span className="font-semibold not-italic">Insider tip:</span> {item.insiderTip}</p>}
        {item.nearbyAttractions && item.nearbyAttractions.length > 0 && <div className="mt-2 text-[10px] text-white/30">Nearby: {item.nearbyAttractions.join(' · ')}</div>}
      </div>
    </div>
  );
}

function LuxuryCard({ item }: { item: DateIdeaItem }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] transition-all duration-500 hover:border-amber-500/20 hover:-translate-y-1">
      {item.image && (
        <div className="relative aspect-[16/9] sm:aspect-[21/9]">
          <Image src={item.image} alt={item.altText ?? item.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 75vw" loading="lazy" className="object-cover transition-all duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/90 via-[#0a0a0f]/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
            <span className="inline-block text-[9px] md:text-xs uppercase tracking-[0.3em] text-amber-400 font-semibold">Luxury Experience</span>
            <h3 className="mt-3 text-xl md:text-2xl font-bold text-white">{item.title}</h3>
            <p className="mt-2 text-xs md:text-sm text-white/50 max-w-xl">{item.description}</p>
            {item.approximateBudget && <p className="mt-2 text-xs text-emerald-400">💰 {item.approximateBudget}</p>}
            {item.insiderTip && <p className="mt-1 text-xs text-amber-400/70">💡 {item.insiderTip}</p>}
          </div>
        </div>
      )}
    </div>
  );
}

function BudgetMiniCard({ item, index }: { item: DateIdeaItem; index: number }) {
  return (
    <div className="group rounded-2xl border border-white/5 bg-white/[0.02] p-5 md:p-6 transition-all duration-500 hover:border-amber-500/20 hover:bg-white/[0.04]">
      <div className="flex items-start gap-4">
        <span className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-amber-500/10 text-amber-400 text-sm font-bold">{index + 1}</span>
        <div>
          <h3 className="text-sm md:text-base font-bold text-white/80">{item.title}</h3>
          <p className="mt-1 text-xs md:text-sm text-white/40">{item.description}</p>
          {item.approximateBudget && <p className="mt-1 text-[11px] text-emerald-400">💰 {item.approximateBudget}</p>}
        </div>
      </div>
    </div>
  );
}

export default function DateIdeasLocationPage({ data }: { data: LocationData }) {
  const breadcrumbSchema = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com/" },
    { "@type": "ListItem", position: 2, name: "Date Ideas", item: "https://www.myloveverse.com/date-ideas" },
    { "@type": "ListItem", position: 3, name: `Date Ideas In ${data.city}`, item: `https://www.myloveverse.com/date-ideas/${data.slug}` },
  ]};

  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: data.faqData.map((faq) => ({
    "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer },
  }))};

  const collectionPageSchema = { "@context": "https://schema.org", "@type": "CollectionPage", name: data.seoTitle, description: data.seoDescription, url: `https://www.myloveverse.com/date-ideas/${data.slug}` };

  const articleSchema = { "@context": "https://schema.org", "@type": "Article", headline: data.seoTitle, description: data.seoDescription,
    author: { "@type": "Organization", name: "LoveVerse Editorial Team", url: "https://www.myloveverse.com/authors/loveverse-editorial-team" },
    publisher: { "@type": "Organization", name: "LoveVerse", logo: { "@type": "ImageObject", url: "https://www.myloveverse.com/favicon.png" } },
    datePublished: "2026-06-01", dateModified: new Date().toISOString().split("T")[0], image: data.heroImage,
    mainEntityOfPage: { "@type": "WebPage", "@id": `https://www.myloveverse.com/date-ideas/${data.slug}` },
  };

  const itemListSchema = { "@context": "https://schema.org", "@type": "ItemList", name: `Best Date Ideas In ${data.city}`,
    description: `Top 10 curated date ideas for couples in ${data.city}`, numberOfItems: data.topDateIdeas.length,
    itemListElement: data.topDateIdeas.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.title, description: item.description })),
  };

  const placeSchema = data.neighborhoods ? { "@context": "https://schema.org", "@type": "TouristDestination",
    name: `${data.city} Date Ideas`, description: data.seoDescription, url: `https://www.myloveverse.com/date-ideas/${data.slug}`,
    touristType: "Romantic Couples",
    containsPlace: data.neighborhoods.map((n) => ({ "@type": "Place", name: n, address: { "@type": "PostalAddress", addressLocality: n, addressRegion: "Karnataka", addressCountry: "IN" } })),
  } : null;

  return (
    <>
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Script id="collection-page-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionPageSchema) }} />
      <Script id="article-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <Script id="item-list-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      {placeSchema && <Script id="place-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(placeSchema) }} />}

      <main className="bg-[#0a0a0f] text-white overflow-hidden">
        <section className="relative min-h-[85vh] overflow-hidden">
          <div className="absolute inset-0">
            <Image src={data.heroImage} alt={data.heroImageAlt} fill sizes="100vw" className="object-cover" priority />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f]/20 via-[#0a0a0f]/40 to-[#0a0a0f]/90" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(251,191,36,0.12),transparent_40%)]" />
          <div className="relative z-10 mx-auto flex min-h-[85vh] max-w-6xl flex-col items-center justify-center px-6 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-5 py-2.5 backdrop-blur-xl mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-[9px] md:text-xs uppercase tracking-[0.4em] text-amber-400/70">LoveVerse Collection 2026</span>
            </div>
            <h1 className="mt-6 max-w-5xl text-4xl md:text-5xl lg:text-7xl font-black leading-[1.05] tracking-[-0.04em] text-white">{data.heroTitle}</h1>
            {data.heroSubtitle ? <p className="mx-auto mt-4 max-w-2xl text-base md:text-lg font-medium text-amber-400/80">{data.heroSubtitle}</p> : <p className="mx-auto mt-4 text-[10px] md:text-sm uppercase tracking-[0.3em] text-amber-400/60">25 Romantic Experiences For Couples</p>}
            <p className="mx-auto mt-6 max-w-3xl text-sm md:text-base leading-8 text-white/50">{data.heroText}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="#top-ideas" className="rounded-full border border-amber-500/20 bg-amber-500/10 px-6 md:px-8 py-3 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-amber-400 transition-all hover:bg-amber-500/20 hover:shadow-[0_0_30px_rgba(251,168,31,0.15)]">Explore Date Ideas</Link>
              <Link href="#faq" className="rounded-full border border-white/5 bg-white/[0.02] px-6 md:px-8 py-3 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-white/60 transition-all hover:bg-white/[0.04]">FAQs</Link>
              {data.budgetGuide && <Link href="#budget-guide" className="rounded-full border border-emerald-500/20 bg-emerald-500/5 px-6 md:px-8 py-3 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-emerald-400 transition-all hover:bg-emerald-500/10">Budget Guide</Link>}
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              <div className="flex items-center gap-2"><span className="text-amber-400 text-lg">✦</span><span className="text-[10px] md:text-xs uppercase tracking-[0.15em] text-white/50">25 Date Ideas</span></div>
              <div className="flex items-center gap-2"><span className="text-amber-400 text-lg">✦</span><span className="text-[10px] md:text-xs uppercase tracking-[0.15em] text-white/50">Curated For Couples</span></div>
              <div className="flex items-center gap-2"><span className="text-amber-400 text-lg">✦</span><span className="text-[10px] md:text-xs uppercase tracking-[0.15em] text-white/50">Updated 2026</span></div>
            </div>
            <div className="mt-12 flex flex-col items-center">
              <span className="text-[9px] md:text-xs uppercase tracking-[0.4em] text-white/30">Scroll To Explore</span>
              <div className="mt-3 h-12 w-[1px] bg-gradient-to-b from-amber-400/60 to-transparent" />
            </div>
          </div>
        </section>

        {data.eeat && (
          <section className="mx-auto max-w-5xl px-6 py-12 md:py-16">
            <div className="rounded-2xl border border-amber-500/10 bg-gradient-to-br from-amber-500/[0.03] to-transparent p-6 md:p-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-4 py-1.5 mb-5">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" /><span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">Editorial Integrity</span>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-4">
                  <div className="flex items-center gap-3"><span className="flex-shrink-0 w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400">👁️</span><div><p className="text-xs text-white/40">Reviewed by</p><p className="text-sm font-semibold text-white/80">{data.eeat.reviewedBy}</p></div></div>
                  <div className="flex items-center gap-3"><span className="flex-shrink-0 w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400">📅</span><div><p className="text-xs text-white/40">Last updated</p><p className="text-sm font-semibold text-white/80">{data.eeat.lastUpdated}</p></div></div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3"><span className="flex-shrink-0 w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400 mt-0.5">📋</span><div><p className="text-xs text-white/40">How we selected</p><p className="text-sm text-white/70">{data.eeat.howWeSelected}</p></div></div>
                  <div className="flex items-start gap-3"><span className="flex-shrink-0 w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400 mt-0.5">✅</span><div><p className="text-xs text-white/40">Fact-check policy</p><p className="text-sm text-white/70">{data.eeat.factCheckPolicy}</p></div></div>
                </div>
              </div>
              {data.eeat.researchSources.length > 0 && (
                <div className="mt-6 pt-4 border-t border-white/5">
                  <p className="text-[10px] md:text-xs uppercase tracking-[0.15em] text-white/30 mb-2">Research Sources</p>
                  <div className="flex flex-wrap gap-2">{data.eeat.researchSources.map((src) => <span key={src} className="text-[11px] text-white/40 bg-white/[0.03] px-2.5 py-1 rounded-full">{src}</span>)}</div>
                </div>
              )}
            </div>
          </section>
        )}

        <section className="mx-auto max-w-4xl px-6 py-16 md:py-20 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-4 py-2 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" /><span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">LoveVerse Editorial</span>
          </div>
          <p className="mt-6 text-base md:text-lg leading-[1.9] text-white/60 md:text-xl md:leading-8">{data.editorIntro}</p>
          {data.neighborhoods && data.neighborhoods.length > 0 && (
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-white/30 mr-1 self-center">Featured Areas:</span>
              {data.neighborhoods.map((n) => <span key={n} className="inline-flex items-center rounded-full border border-amber-500/10 bg-amber-500/5 px-3 py-1 text-[11px] font-medium text-amber-400">📍 {n}</span>)}
            </div>
          )}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {data.perfectFor.map((item) => (
              <div key={item} className="rounded-2xl border border-white/5 bg-white/[0.02] p-5 transition-all duration-300 hover:border-amber-500/20">
                <span className="text-amber-400 text-2xl">✦</span>
                <p className="mt-3 text-xs md:text-sm font-semibold text-white/60">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <p className="relative mx-auto max-w-6xl px-5 py-6 text-sm leading-7 text-white/75">Venue examples and budget ranges are planning starting points, not verified availability or visitor ratings. Check the venue&apos;s current opening hours, full price, booking terms and access before travelling. Keep a nearby alternative for weather or closures.</p>
      <section id="top-ideas" className="mx-auto max-w-6xl px-6 pb-16">
          <div className="mb-10 md:mb-12 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" /><span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">Curated Collection</span>
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]"><span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">Best Date Ideas In {data.city}</span></h2>
            <p className="mx-auto mt-3 md:mt-4 max-w-2xl text-xs md:text-base text-white/40">Handpicked romantic experiences for couples in {data.city}.</p>
          </div>
          <div className="grid gap-4 md:gap-6 sm:grid-cols-2 lg:grid-cols-3">{data.topDateIdeas.map((item, index) => <RichDateIdeaCard key={item.title} item={item} index={index} />)}</div>
          <div className="mt-12 text-center">
            <Link href="/date-ideas" className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/5 px-6 md:px-8 py-3 md:py-4 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-amber-400 transition-all hover:bg-amber-500/10 hover:shadow-[0_0_30px_rgba(251,168,31,0.15)]">View All Date Ideas <span className="text-lg">→</span></Link>
          </div>
        </section>

        {data.luxuryExperiences.length > 0 && (
          <section className="mx-auto max-w-6xl px-6 pb-20">
            <div className="mb-8 md:mb-10 text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" /><span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">Premium Selection</span>
              </div>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]"><span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">Luxury Experiences In {data.city}</span></h2>
              <p className="mx-auto mt-3 md:mt-4 max-w-2xl text-xs md:text-base text-white/40">Indulge in the finest romantic luxury experiences {data.city} has to offer.</p>
            </div>
            <div className="space-y-5 md:space-y-6">{data.luxuryExperiences.map((item) => <LuxuryCard key={item.title} item={item} />)}</div>
          </section>
        )}

        {data.budgetDateIdeas.length > 0 && (
          <section className="border-t border-white/5 py-16 md:py-20">
            <div className="mx-auto max-w-6xl px-6">
              <div className="mb-8 md:mb-10 text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" /><span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">Budget Friendly</span>
                </div>
                <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]"><span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">Budget Date Ideas In {data.city}</span></h2>
                <p className="mx-auto mt-3 md:mt-4 max-w-2xl text-xs md:text-base text-white/40">Romantic experiences that don't break the bank.</p>
              </div>
              <div className="grid gap-4 md:gap-5 sm:grid-cols-2 lg:grid-cols-3">{data.budgetDateIdeas.map((item, index) => <BudgetMiniCard key={item.title} item={item} index={index} />)}</div>
            </div>
          </section>
        )}

        {data.dateIdeasByTime.length > 0 && (
          <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
            <div className="mb-8 md:mb-10 text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" /><span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">By Time</span>
              </div>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]"><span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">Date Ideas By Time Of Day</span></h2>
            </div>
            <div className="grid gap-4 md:gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {data.dateIdeasByTime.map((item) => (
                <div key={item.title} className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] transition-all duration-500 hover:border-amber-500/20">
                  {item.image && (
                    <div className="relative h-40">
                      <Image src={item.image} alt={item.altText ?? item.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" loading="lazy" className="object-cover transition-all duration-500 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/80 to-transparent" />
                      <h3 className="absolute bottom-3 left-4 text-base md:text-lg font-bold text-white">{item.title}</h3>
                    </div>
                  )}
                  <div className="p-4">
                    <p className="text-xs md:text-sm text-white/40">{item.description}</p>
                    {item.idealTimeOfDay && <p className="mt-1 text-[11px] text-sky-400">🕐 {item.idealTimeOfDay}</p>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {data.budgetGuide && data.budgetGuide.length > 0 && (
          <section id="budget-guide" className="border-t border-white/5 py-16 md:py-20">
            <div className="mx-auto max-w-6xl px-6">
              <div className="mb-10 md:mb-12 text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" /><span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">Budget Guide</span>
                </div>
                <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]"><span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">Date Ideas By Budget In {data.city}</span></h2>
                <p className="mx-auto mt-3 md:mt-4 max-w-2xl text-xs md:text-base text-white/40">Find the perfect date for every budget, from pocket-friendly to premium.</p>
              </div>
              <div className="grid gap-6 md:grid-cols-3">
                {data.budgetGuide.map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition-all duration-300 hover:border-amber-500/20">
                    <div className="text-3xl mb-3">{item.icon ?? '💰'}</div>
                    <h3 className="text-lg font-bold text-white/90">{item.label}</h3>
                    <p className="mt-2 text-xs md:text-sm text-white/40">{item.description}</p>
                    <ul className="mt-4 space-y-2">{item.examples.map((ex) => <li key={ex} className="flex items-start gap-2 text-xs text-white/50"><span className="text-amber-400 mt-0.5">✦</span>{ex}</li>)}</ul>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {data.relationshipStages && data.relationshipStages.length > 0 && (
          <section className="border-t border-white/5 py-16 md:py-20">
            <div className="mx-auto max-w-6xl px-6">
              <div className="mb-10 md:mb-12 text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" /><span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">By Stage</span>
                </div>
                <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]"><span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">Date Ideas By Relationship Stage</span></h2>
                <p className="mx-auto mt-3 md:mt-4 max-w-2xl text-xs md:text-base text-white/40">Whether it's a first date or a milestone anniversary, find the perfect experience.</p>
              </div>
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                {data.relationshipStages.map((item) => (
                  <div key={item.stage} className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition-all duration-300 hover:border-amber-500/20">
                    <div className="text-3xl mb-2">{item.icon ?? '💑'}</div>
                    <h3 className="text-base font-bold text-white/90">{item.stage}</h3>
                    <p className="mt-1 text-xs text-white/40">{item.description}</p>
                    <ul className="mt-3 space-y-1.5">{item.ideas.map((idea) => <li key={idea} className="text-xs text-white/50 flex items-start gap-1.5"><span className="text-amber-400">✦</span>{idea}</li>)}</ul>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {data.weatherIdeas && data.weatherIdeas.length > 0 && (
          <section className="border-t border-white/5 py-16 md:py-20">
            <div className="mx-auto max-w-6xl px-6">
              <div className="mb-10 md:mb-12 text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" /><span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">By Weather</span>
                </div>
                <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]"><span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">Date Ideas By Weather In {data.city}</span></h2>
                <p className="mx-auto mt-3 md:mt-4 max-w-2xl text-xs md:text-base text-white/40">Plan the perfect date no matter what the weather brings.</p>
              </div>
              <div className="grid gap-5 md:grid-cols-3">
                {data.weatherIdeas.map((item) => (
                  <div key={item.weather} className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition-all duration-300 hover:border-amber-500/20">
                    <div className="text-3xl mb-2">{item.icon ?? '🌤️'}</div>
                    <h3 className="text-base font-bold text-white/90">{item.weather}</h3>
                    <p className="mt-1 text-xs text-white/40">{item.description}</p>
                    <ul className="mt-3 space-y-1.5">{item.ideas.map((idea) => <li key={idea} className="text-xs text-white/50 flex items-start gap-1.5"><span className="text-amber-400">✦</span>{idea}</li>)}</ul>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {data.hiddenGems && data.hiddenGems.length > 0 && (
          <section className="border-t border-white/5 py-16 md:py-20">
            <div className="mx-auto max-w-6xl px-6">
              <div className="mb-10 md:mb-12 text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" /><span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">Hidden Gems</span>
                </div>
                <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]"><span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">Hidden Gem Date Places In {data.city}</span></h2>
                <p className="mx-auto mt-3 md:mt-4 max-w-2xl text-xs md:text-base text-white/40">Off-the-beaten-path romantic spots that locals love.</p>
              </div>
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {data.hiddenGems.map((gem) => (
                  <div key={gem.title} className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] transition-all duration-500 hover:border-amber-500/20">
                    <div className="relative h-48 overflow-hidden">
                      <Image src={gem.image} alt={gem.altText ?? gem.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" loading="lazy" className="object-cover transition-all duration-500 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/80 to-transparent" />
                    </div>
                    <div className="p-5">
                      <span className="inline-block text-[10px] uppercase tracking-[0.15em] text-amber-400/60 font-medium mb-1">📍 {gem.neighborhood}</span>
                      <h3 className="text-base font-bold text-white/90">{gem.title}</h3>
                      <p className="mt-1 text-xs text-white/40">{gem.description}</p>
                      <p className="mt-3 text-[11px] text-amber-400/70 italic">💡 {gem.insiderTip}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="border-t border-white/5 py-16">
          <div className="mx-auto max-w-6xl px-6 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" /><span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">Why Visit</span>
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]"><span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">Why {data.city} Is Perfect For Couples</span></h2>
            <p className="mx-auto mt-3 md:mt-4 max-w-3xl text-sm md:text-lg leading-8 text-white/50">{data.city} offers a unique blend of romance, culture, and unforgettable experiences that make it an ideal destination for couples seeking meaningful moments together.</p>
            <div className="mt-8 md:mt-10 flex flex-wrap justify-center gap-3 md:gap-4">{data.perfectFor.map((item) => <span key={item} className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-amber-500/5 px-4 md:px-5 py-2 md:py-2.5 text-[10px] md:text-sm font-medium text-amber-400"><span className="text-amber-500">✦</span>{item}</span>)}</div>
          </div>
        </section>

        {data.internalGuides && data.internalGuides.length > 0 && (
          <section className="border-t border-white/5 py-16">
            <div className="mx-auto max-w-6xl px-6">
              <div className="mb-8 md:mb-10 text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" /><span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">LoveVerse Guides</span>
                </div>
                <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]"><span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">Explore More LoveVerse Guides</span></h2>
                <p className="mx-auto mt-3 md:mt-4 max-w-2xl text-xs md:text-base text-white/40">Plan your perfect romantic journey with our curated collections.</p>
              </div>
              <div className="grid gap-4 md:gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {data.internalGuides.map((guide) => (
                  <Link key={guide.name} href={guide.href} className="group rounded-2xl border border-white/5 bg-white/[0.02] p-5 transition-all duration-500 hover:border-amber-500/20 hover:bg-white/[0.04] hover:-translate-y-1">
                    <h3 className="text-sm md:text-base font-bold text-white/80 group-hover:text-amber-400 transition-colors">{guide.name}</h3>
                    {guide.description && <p className="mt-1 text-xs text-white/40">{guide.description}</p>}
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <section id="faq" className="mx-auto max-w-4xl px-6 py-16 md:py-20">
          <div className="mb-10 md:mb-12 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" /><span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">FAQ</span>
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]"><span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">Frequently Asked Questions</span></h2>
          </div>
          <div className="space-y-3 md:space-y-4">
            {data.faqData.map((faq, index) => (
              <details key={index} className="group rounded-2xl border border-white/5 bg-white/[0.02] p-5 md:p-6 transition-all duration-300 hover:border-amber-500/20 open:bg-white/[0.04]">
                <summary className="flex cursor-pointer items-center justify-between text-sm md:text-base font-bold text-white/70 group-open:text-white">
                  <span>{faq.question}</span>
                  <span className="ml-4 text-xl md:text-2xl text-amber-400 transition-transform group-open:rotate-45 flex-shrink-0">+</span>
                </summary>
                <p className="mt-4 text-xs md:text-sm leading-7 text-white/40">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="border-t border-white/5">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
            <div className="mb-8 md:mb-10 text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" /><span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">Explore More</span>
              </div>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]"><span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">Related Guides</span></h2>
            </div>
            <div className="grid gap-4 md:gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {data.relatedDestinations.map((dest) => (
                <Link key={dest.name} href={dest.href} className="group rounded-2xl border border-white/5 bg-white/[0.02] p-6 md:p-8 transition-all duration-500 hover:border-amber-500/20 hover:bg-white/[0.04] hover:-translate-y-1">
                  <span className="text-2xl md:text-3xl">❤️</span>
                  <h3 className="mt-3 md:mt-4 text-base md:text-xl font-bold text-white/80 group-hover:text-amber-400 transition-colors">{dest.name}</h3>
                  <p className="mt-2 text-xs md:text-sm text-white/40">Discover romantic date ideas and experiences.</p>
                </Link>
              ))}
              <Link href="/date-ideas" className="group rounded-2xl border border-white/5 bg-white/[0.02] p-6 md:p-8 transition-all duration-500 hover:border-amber-500/20 hover:bg-white/[0.04] hover:-translate-y-1">
                <span className="text-2xl md:text-3xl">📅</span>
                <h3 className="mt-3 md:mt-4 text-base md:text-xl font-bold text-white/80 group-hover:text-amber-400 transition-colors">All Date Ideas</h3>
                <p className="mt-2 text-xs md:text-sm text-white/40">Browse our complete collection of romantic date ideas for couples.</p>
              </Link>
              <Link href="/travel/romantic-destinations" className="group rounded-2xl border border-white/5 bg-white/[0.02] p-6 md:p-8 transition-all duration-500 hover:border-amber-500/20 hover:bg-white/[0.04] hover:-translate-y-1">
                <span className="text-2xl md:text-3xl">✈️</span>
                <h3 className="mt-3 md:mt-4 text-base md:text-xl font-bold text-white/80 group-hover:text-amber-400 transition-colors">Romantic Destinations</h3>
                <p className="mt-2 text-xs md:text-sm text-white/40">Explore the world's most romantic destinations for couples.</p>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}