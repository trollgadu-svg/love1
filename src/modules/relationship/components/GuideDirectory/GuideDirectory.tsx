"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

interface GuideDirectoryProps {
  categories: { slug: string; name: string; description: string }[];
  articles: { slug: string; title: string; excerpt: string; categorySlug: string }[];
}

export function GuideDirectory({ categories, articles }: GuideDirectoryProps) {
  const params = useSearchParams();
  const query = (params.get("search") ?? params.get("q") ?? "").trim().slice(0, 200);
  return <GuideDirectoryContent categories={categories} articles={articles} query={query} />;
}

export function GuideDirectoryContent({ categories, articles, query = "" }: GuideDirectoryProps & { query?: string }) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = articles.filter((article) => {
    const text = `${article.title} ${article.excerpt} ${article.categorySlug}`.toLowerCase();
    return terms.every((term) => text.includes(term));
  });

  return (
    <section id="all-guides" className="mb-16 scroll-mt-24 sm:mb-20" aria-labelledby="guide-directory-title">
      <h2 id="guide-directory-title" className="mb-3 text-2xl font-bold text-white sm:text-3xl">
        {query ? "Relationship guide search results" : "All Relationship Guides by Topic"}
      </h2>
      <p className="mb-6 leading-7 text-slate-300">
        {query ? `${matches.length} guides match “${query}”.` : "Choose the situation you want help with, then open a guide for practical steps and examples."}
      </p>
      {query && <Link href="/relationship-advice#all-guides" className="mb-6 inline-block text-rose-200 underline">Show all guides</Link>}
      {matches.length === 0 && <p className="text-slate-300">Try a shorter search such as trust, boundaries, or first date.</p>}
      <div className="grid gap-5 md:grid-cols-2">
        {categories.map((category) => {
          const guides = matches.filter((article) => article.categorySlug === category.slug);
          if (!guides.length) return null;
          return (
            <div key={category.slug} className="rounded-xl border border-white/10 bg-white/[0.025] p-5">
              <h3 className="mb-2 text-xl font-semibold text-white"><Link href={`/relationship-advice/${category.slug}`} className="hover:text-rose-200">{category.name}</Link></h3>
              <p className="mb-4 text-sm leading-6 text-slate-400">{category.description}</p>
              <ul className="space-y-3">
                {guides.map((article) => <li key={article.slug}><Link href={`/relationship-advice/${category.slug}/${article.slug}`} className="text-sm leading-6 text-rose-100 underline decoration-rose-200/30 underline-offset-4 hover:text-white">{article.title}</Link></li>)}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
