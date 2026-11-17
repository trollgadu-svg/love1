import { notFound } from "next/navigation";
import Link from "next/link";
import { Bot } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { PremiumArticleLayout } from "@/modules/relationship/layouts";
import {
  ShareBar,
  NewsletterCard,
  AuthorCard,
  ArticleContent,
  NextPrevious,
  Tags,
  RelationshipCTA,
  LuxuryHero,
  SectionSeparator,
} from "@/modules/relationship/components";
import { getArticleBySlug, getAllArticles, getRelatedArticles, getAdjacent } from "@/modules/relationship/data";
import {
  buildArticleMetadata,
  buildArticleSchema,
  buildAuthorSchema,
  buildFaqSchema,
  buildBreadcrumbSchema,
  jsonLdString,
  breadcrumbs,
} from "@/modules/relationship/data/seo";
import { buildTableOfContents, estimateReadingTime } from "@/modules/relationship/utils";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ category: string; slug: string }>;
}

export async function generateStaticParams() {
  return getAllArticles().map((article) => ({
    category: article.category.slug,
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  if (article.category.slug !== category) {
    return {
      alternates: { canonical: article.seo.canonical },
      robots: { index: false, follow: true },
    };
  }
  return buildArticleMetadata(article);
}

export default async function ArticlePage({ params }: Props) {
  const { category, slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();
  if (article.category.slug !== category) {
    notFound();
  }

  const toc = buildTableOfContents(article.content);
  const { previous, next } = getAdjacent(article);
  const related = getRelatedArticles(article, 3);
  const breadcrumbItems = breadcrumbs.article(article);
  const hasFAQs = article.content.faqs && article.content.faqs.length > 0;

  return (
    <PremiumArticleLayout toc={toc} article={article}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            buildArticleSchema(article),
            buildAuthorSchema(article),
            ...(hasFAQs ? [buildFaqSchema(article.content.faqs!)] : []),
            buildBreadcrumbSchema(breadcrumbItems)
          ),
        }}
      />

      <LuxuryHero article={article} />

      <ArticleContent content={article.content} references={article.references} />

      <div className="mt-8 rounded-[1.15rem] border border-white/10 bg-white/[0.03] p-5 sm:p-6">
        <p className="text-xs leading-relaxed text-slate-400">
          <strong className="text-slate-200">Informational purpose only:</strong> LoveVerse relationship
          advice is written for general informational and educational purposes. It is not professional
          counseling, therapy, or medical advice, and the guidance here does not replace care from a
          qualified professional. If you are experiencing abuse, feel unsafe, or are in crisis, please reach
          out to a trusted person or a local support service.
        </p>
      </div>

      {article.tags?.length > 0 && (
        <div className="mt-10">
          <Tags tags={article.tags} />
        </div>
      )}

      <div className="mt-10">
        <AuthorCard
          author={{
            name: article.author.name,
            bio: article.author.bio,
            image: article.author.avatar,
            credentials: article.author.credentials,
          }}
        />
      </div>

      <div className="mt-6">
        <ShareBar title={article.title} slug={article.slug} categorySlug={article.category.slug} />
      </div>

      <div className="mt-8">
        <NextPrevious
          previous={
            previous
              ? { id: previous.id, title: previous.title, slug: previous.slug, category: previous.category }
              : undefined
          }
          next={next ? { id: next.id, title: next.title, slug: next.slug, category: next.category } : undefined}
        />
      </div>

      <div className="mt-12 rounded-[1.35rem] border border-purple-200/18 bg-gradient-to-br from-purple-300/[0.12] via-rose-300/[0.07] to-white/[0.035] p-6 shadow-[0_24px_70px_rgba(168,85,247,0.08)] sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-purple-200/18 bg-purple-200/[0.08] text-purple-100">
            <Bot className="h-7 w-7" />
          </div>
          <div className="flex-1">
            <h3 className="mb-2 text-xl font-bold text-white">Need Personalized Advice?</h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Our AI Relationship Coach can help you apply these principles to your unique situation with instant,
              personalized guidance.
            </p>
          </div>
          <Link
            href="/relationship-advisor"
            className="inline-flex min-h-12 items-center justify-center rounded-xl bg-white px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-purple-500/20 transition-all hover:bg-rose-100"
          >
            Try AI Coach
          </Link>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-12">
          <SectionSeparator icon="LV" title="Related Guides" subtitle="Continue your learning journey" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((relatedArticle) => (
              <Link
                key={relatedArticle.id}
                href={`/relationship-advice/${relatedArticle.category.slug}/${relatedArticle.slug}`}
                className="group block rounded-[1.2rem] border border-white/10 bg-white/[0.045] p-3 transition-all hover:-translate-y-1 hover:border-rose-200/30 hover:bg-white/[0.065]"
              >
                <div className="relative mb-4 aspect-[16/10] rounded-2xl bg-slate-950">
                  <SmartImage
                    src={relatedArticle.featuredImage}
                    alt={relatedArticle.title}
                    fill
                    variant="card"
                    sizes="(min-width: 1280px) 280px, (min-width: 640px) 45vw, 100vw"
                    className="rounded-2xl object-cover"
                  />
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-slate-950/70 to-transparent" />
                </div>
                <div className="mb-3 flex items-center gap-2">
                  <span className="rounded-full bg-rose-200/[0.08] px-2 py-0.5 text-xs text-rose-100">
                    {relatedArticle.category.name}
                  </span>
                  <span className="text-xs text-slate-500">
                    {relatedArticle.readingTime || estimateReadingTime(relatedArticle.content)} min read
                  </span>
                </div>
                <h3 className="mb-2 line-clamp-2 font-semibold text-white transition-colors group-hover:text-rose-200">
                  {relatedArticle.title}
                </h3>
                <p className="line-clamp-2 text-sm text-slate-400">{relatedArticle.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="mt-12"><NewsletterCard /></div>

      <div className="mb-8 mt-8">
        <RelationshipCTA
          title="Deepen Your Relationship Knowledge"
          description="Explore more editorially reviewed guides to build stronger, healthier connections."
          buttonText="Browse All Guides"
          buttonHref="/relationship-advice"
        />
      </div>
    </PremiumArticleLayout>
  );
}
