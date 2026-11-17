import { getAllArticles, getAllCategories } from "../src/modules/relationship/data";
import { buildArticleMetadata, buildCategoryMetadata } from "../src/modules/relationship/data/seo";

const articles = getAllArticles();
const categories = getAllCategories();
const routes = new Set([
  "/relationship-advice",
  ...categories.map((category) => `/relationship-advice/${category.slug}`),
  ...articles.map((article) => `/relationship-advice/${article.category.slug}/${article.slug}`),
]);

const brokenLinks: { from: string; to: string }[] = [];
for (const article of articles) {
  const from = `/relationship-advice/${article.category.slug}/${article.slug}`;
  for (const match of JSON.stringify(article.content).matchAll(/\/relationship-advice(?:\/[a-z0-9-]+)+/g)) {
    if (!routes.has(match[0])) brokenLinks.push({ from, to: match[0] });
  }
}

const duplicateTitles = articles.flatMap((article, index) => articles.slice(index + 1)
  .filter((other) => buildArticleMetadata(other).title === buildArticleMetadata(article).title)
  .map((other) => [article.slug, other.slug]));
const duplicateBodies = articles.flatMap((article, index) => articles.slice(index + 1)
  .filter((other) => JSON.stringify(other.content) === JSON.stringify(article.content))
  .map((other) => [article.slug, other.slug]));

console.log(JSON.stringify({
  routeCount: routes.size,
  routes: [...routes],
  categories: categories.map((category) => ({
    slug: category.slug,
    articles: category.articleCount,
    title: buildCategoryMetadata(category).title,
  })),
  articles: articles.map((article) => ({
    slug: article.slug,
    category: article.category.slug,
    title: buildArticleMetadata(article).title,
    canonical: article.seo.canonical,
    sections: article.content.sections.length,
    hasQuickAnswer: Boolean(article.content.quickAnswer),
    related: article.relatedArticles.length,
  })),
  brokenLinks,
  duplicateTitles,
  duplicateBodies,
}, null, 2));
