import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { CategoryLayout, ThreeColumnLayout } from "@/modules/relationship/layouts";
import {
  Breadcrumb,
  CategoryHero,
  CategoryOverview,
  KeyConcepts,
  CategoryChecklist,
  DoDont,
  WhenToSeekHelp,
  LoveVerseTools,
  Sidebar,
  FAQAccordion,
  SearchBar,
  FilterableGuides,
} from "@/modules/relationship/components";
import {
  loadCategoryContext,
  loadRelatedCategories,
  getAllCategorySlugs,
  generateCategoryMetadata,
  generateCategoryJsonLd,
  getTrendingArticles,
} from "@/modules/relationship/engine";
import { hubFaqs } from "@/modules/relationship/data/faqs";
import { SITE_NAME } from "@/modules/relationship/constants";

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return getAllCategorySlugs().map((slug) => ({ category: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: slug } = await params;
  try {
    const ctx = loadCategoryContext({ slug, hubFaqs });
    return generateCategoryMetadata(ctx);
  } catch {
    return {};
  }
}

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params;

  let ctx;
  try {
    ctx = loadCategoryContext({ slug, hubFaqs });
  } catch {
    notFound();
  }

  const { category, articles, popular, latest, trending, faqs, breadcrumbs, relatedCategorySlugs } = ctx;
  const relatedCats = loadRelatedCategories(relatedCategorySlugs);
  const allCategories = getAllCategorySlugs();
  const currentIndex = allCategories.indexOf(slug);
  const previousSlug = currentIndex > 0 ? allCategories[currentIndex - 1] : null;
  const nextSlug = currentIndex + 1 < allCategories.length ? allCategories[currentIndex + 1] : null;
  const previousCategory = previousSlug ? relatedCats.find((c) => c?.slug === previousSlug) ?? (() => { const raw = loadCategoryContext({ slug: previousSlug, hubFaqs: [] }); return raw.category; })() : null;
  const nextCategory = nextSlug ? relatedCats.find((c) => c?.slug === nextSlug) ?? (() => { const raw = loadCategoryContext({ slug: nextSlug, hubFaqs: [] }); return raw.category; })() : null;

  return (
    <CategoryLayout category={category}>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: generateCategoryJsonLd(ctx) }}
      />

      <Breadcrumb items={breadcrumbs} />

      {/* SECTION 1 — Category Hero */}
      <CategoryHero
        name={category.name}
        tagline={category.tagline || ""}
        h1={category.h1}
        description={category.description}
        icon={category.icon}
        color={category.color}
        articleCount={category.articleCount}
        heroImage={category.heroImage}
      />

      {/* SECTION 2 — Search */}
      <div className="mb-8 max-w-lg">
        <SearchBar placeholder={`Search ${category.name.toLowerCase()} guides...`} />
      </div>

      {/* SECTION 3 — Quick Navigation */}
      <div className="flex flex-wrap gap-2 mb-12">
        {articles.slice(0, 8).map((article) => (
          <Link
            key={article.id}
            href={`/relationship-advice/${category.slug}/${article.slug}`}
            className="px-4 py-2 rounded-full border border-white/5 bg-white/[0.02] text-sm text-white/40 hover:text-white hover:bg-white/[0.06] hover:border-rose-500/20 transition-all duration-300"
          >
            {article.title}
          </Link>
        ))}
      </div>

      {/* SECTION 4 — Category Overview (GEO) */}
      <CategoryOverview title={category.name} description={category.description} />

      {/* SECTION 5 — Key Concepts */}
      <KeyConcepts categorySlug={slug} />

      {/* SECTION 6 — Filterable Guides (client component) */}
      <Suspense fallback={
        <section aria-label="Guides" className="mb-16 text-white">
          <h2 className="text-2xl font-bold mb-4">Guides</h2>
          <ul className="space-y-3">
            {articles.map((article) => (
              <li key={article.id}>
                <Link className="underline" href={`/relationship-advice/${category.slug}/${article.slug}`}>{article.title}</Link>
                <p className="text-white/60">{article.excerpt}</p>
              </li>
            ))}
          </ul>
        </section>
      }>
        <FilterableGuides articles={articles} categorySlug={category.slug} />
      </Suspense>

      {/* SECTION 7 — Checklist */}
      <CategoryChecklist categorySlug={slug} />

      {/* SECTION 8 — Do's & Don'ts */}
      <DoDont categorySlug={slug} />

      {/* SECTION 9 — Popular Guides */}
      {popular.length > 0 && (
        <section aria-label="Popular guides" className="mb-16 sm:mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-6 bg-gradient-to-b from-rose-400 to-purple-400 rounded-full" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Popular Guides</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {popular.map((article, i) => (
              <Link
                key={article.id}
                href={`/relationship-advice/${article.category.slug}/${article.slug}`}
                className="group rounded-xl border border-white/5 bg-white/[0.02] p-4 hover:border-rose-500/20 transition-all duration-300"
              >
                <span className="text-xs text-rose-400/60 font-bold">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-sm font-semibold text-white mt-1 mb-1 group-hover:text-rose-400 transition-colors line-clamp-2">{article.title}</h3>
                <p className="text-xs text-white/30">{article.readingTime} min</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 10 — When to Seek Help */}
      <WhenToSeekHelp categorySlug={slug} />

      {/* SECTION 11 — Related Categories */}
      {relatedCats.length > 0 && (
        <section aria-label="Related categories" className="mb-16 sm:mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-6 bg-gradient-to-b from-rose-400 to-purple-400 rounded-full" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Related Categories</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {relatedCats.map((cat) => cat && (
              <Link
                key={cat.slug}
                href={`/relationship-advice/${cat.slug}`}
                className="px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.03] text-sm text-white/60 hover:text-white hover:bg-white/[0.08] hover:border-rose-500/30 transition-all duration-300"
              >
                {cat.name}
              </Link>
            ))}
            <Link
              href="/relationship-advice"
              className="px-5 py-2.5 rounded-full border border-rose-500/20 bg-rose-500/5 text-sm text-rose-400 hover:bg-rose-500/10 transition-all duration-300"
            >
              View All Categories
            </Link>
          </div>
        </section>
      )}

      {/* SECTION 11b — Previous / Next Category */}
      {(previousCategory || nextCategory) && (
        <section aria-label="Previous and next category" className="mb-16 sm:mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-6 bg-gradient-to-b from-rose-400 to-purple-400 rounded-full" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Browse Categories</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {previousCategory ? (
              <Link
                href={`/relationship-advice/${previousCategory.slug}`}
                className="group rounded-xl border border-white/5 bg-white/[0.02] p-6 hover:border-rose-500/20 transition-all duration-300"
              >
                <span className="text-xs text-white/30 mb-2 block">Previous</span>
                <span className="text-base font-semibold text-white group-hover:text-rose-400 transition-colors">{previousCategory.name}</span>
              </Link>
            ) : <div />}
            {nextCategory ? (
              <Link
                href={`/relationship-advice/${nextCategory.slug}`}
                className="group rounded-xl border border-white/5 bg-white/[0.02] p-6 hover:border-rose-500/20 transition-all duration-300 text-right"
              >
                <span className="text-xs text-white/30 mb-2 block">Next</span>
                <span className="text-base font-semibold text-white group-hover:text-rose-400 transition-colors">{nextCategory.name}</span>
              </Link>
            ) : <div />}
          </div>
        </section>
      )}

      {/* SECTION 11c — Trending Guides */}
      {trending.length > 0 && (
        <section aria-label="Trending guides" className="mb-16 sm:mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-6 bg-gradient-to-b from-rose-400 to-purple-400 rounded-full" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Trending Guides</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {trending.slice(0, 6).map((article) => (
              <Link
                key={article.id}
                href={`/relationship-advice/${article.category.slug}/${article.slug}`}
                className="group rounded-xl border border-white/5 bg-white/[0.02] p-5 hover:border-rose-500/20 transition-all duration-300"
              >
                <h3 className="text-base font-semibold text-white mb-1 group-hover:text-rose-400 transition-colors line-clamp-2">{article.title}</h3>
                <p className="text-sm text-white/40 line-clamp-2 mb-2">{article.excerpt}</p>
                <div className="flex items-center gap-3 text-xs text-white/30">
                  <span>{article.readingTime} min read</span>
                  <span>•</span>
                  <span className="text-rose-400/60">{article.category.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 12 — LoveVerse Tools */}
      <LoveVerseTools />

      {/* SECTION 13 — FAQ */}
      <section aria-label="Frequently asked questions" className="mb-16 sm:mb-20">
        <FAQAccordion
          title={`Frequently Asked Questions About ${category.name}`}
          items={[
            { id: "cat-faq-1", question: `What is ${category.name.toLowerCase()} in relationships?`, answer: `${category.name} is a crucial aspect of healthy relationships. Our Editorial Guides cover the fundamentals, common challenges, and proven strategies.` },
            { id: "cat-faq-2", question: `Why is ${category.name.toLowerCase()} important?`, answer: `${category.name} directly impacts the quality of your relationships. Understanding it well helps you make better decisions and build stronger connections.` },
            { id: "cat-faq-3", question: `How can I learn more about ${category.name.toLowerCase()}?`, answer: `Browse our curated collection of ${category.name.toLowerCase()} guides above. Each article is written by relationship professionals.` },
            { id: "cat-faq-4", question: `What are common ${category.name.toLowerCase()} mistakes?`, answer: `Common mistakes include overlooking patterns and avoiding difficult conversations. Our guides cover best practices.` },
            { id: "cat-faq-5", question: `When should I seek help for ${category.name.toLowerCase()}?`, answer: `If challenges are affecting your daily life or relationship satisfaction, consider speaking with a professional.` },
          ]}
        />
      </section>

      {/* SECTION 14 — AI Advisor */}
      <section aria-label="AI Advisor" className="mb-16 sm:mb-20">
        <div className="relative rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 via-fuchsia-500/5 to-blue-500/10 p-8 sm:p-10 overflow-hidden">
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center gap-6">
            <div className="flex-1">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Ask LoveVerse AI About {category.name}</h2>
              <p className="text-white/60 mb-4 max-w-lg">Get personalized answers to your {category.name.toLowerCase()} questions, 24/7, completely private.</p>
              <Link href="/relationship-advisor" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold hover:from-purple-400 hover:to-blue-400 transition-all duration-300">
                Ask AI Advisor
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 15 — Newsletter */}
      <section aria-label="Contact the editorial team" className="mb-16 sm:mb-20">
        <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-8 sm:p-10 text-center overflow-hidden backdrop-blur-sm">
          <div className="relative z-10 max-w-lg mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Have a Question About This Guide?</h2>
            <p className="text-white/50 mb-6">Send feedback or suggest a correction to the LoveVerse Editorial Team. Please avoid sharing private or identifying details.</p>
<Link href="/contact" className="inline-flex min-h-11 items-center justify-center px-6 py-3 rounded-xl bg-rose-600 text-white font-semibold hover:bg-rose-500">Contact the Editorial Team</Link>
          </div>
        </div>
      </section>

      {/* SECTION 16 — Final CTA */}
      <section aria-label="Continue learning" className="mb-8">
        <div className="relative rounded-2xl bg-gradient-to-br from-rose-500/10 via-purple-500/10 to-pink-500/10 border border-white/10 p-10 sm:p-14 text-center overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Continue Learning About {category.name}</h2>
            <p className="text-lg text-white/50 mb-8 max-w-xl mx-auto">Deepen your understanding with Editorial Guides, practical tools, and AI-powered guidance.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/relationship-advice" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold hover:from-rose-400 hover:to-pink-400 transition-all duration-300">
                Browse All Guides
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <Link href={`/relationship-advice/${slug}`} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 bg-white/5 text-white font-semibold hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
                Explore {category.name} Guides
              </Link>
              <Link href="/relationship-advisor" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-purple-500/20 bg-purple-500/5 text-purple-400 font-semibold hover:bg-purple-500/10 transition-all duration-300">
                Ask AI Advisor
              </Link>
            </div>
          </div>
        </div>
      </section>
    </CategoryLayout>
  );
}