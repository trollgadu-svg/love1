import { Article, Category } from "@/modules/relationship/types";
import { loveTools } from "@/data/loveTools";

export interface ArticleLinks {
  related: Article[];
  popular: Article[];
  trending: Article[];
  newest: Article[];
  sameCategory: Article[];
  differentCategory: Article[];
  previous?: Article;
  next?: Article;
  relationshipTools?: typeof loveTools;
}

export interface LinkContext {
  currentArticle: Article;
  allArticles: Article[];
  categories: Category[];
  maxRelated?: number;
  maxPopular?: number;
  maxNewest?: number;
  maxSameCategory?: number;
  maxDifferentCategory?: number;
}

export function generateArticleLinks(context: LinkContext): ArticleLinks {
  const {
    currentArticle,
    allArticles,
    maxRelated = 5,
    maxPopular = 5,
    maxNewest = 4,
    maxSameCategory = 4,
    maxDifferentCategory = 3,
  } = context;

  const others = allArticles.filter((a) => a.id !== currentArticle.id);

  const popular = [...others]
    .sort((a, b) => {
      const aScore = a.relatedArticles.length + a.readingTime;
      const bScore = b.relatedArticles.length + b.readingTime;
      return bScore - aScore;
    })
    .slice(0, maxPopular);

  const newest = [...others]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, maxNewest);

  const sameCategory = others
    .filter((a) => a.category.id === currentArticle.category.id)
    .slice(0, maxSameCategory);

  const differentCategory = others
    .filter((a) => a.category.id !== currentArticle.category.id)
    .slice(0, maxDifferentCategory);

  const currentIndex = others.findIndex(
    (a) => a.category.id === currentArticle.category.id
  );

  const previous = currentIndex > 0 ? others[currentIndex - 1] : undefined;
  const next = currentIndex < others.length - 1 ? others[currentIndex + 1] : undefined;

  return {
    related: popular.slice(0, maxRelated),
    popular,
    trending: newest.slice(0, 5),
    newest,
    sameCategory,
    differentCategory,
    previous,
    next,
  };
}

export function getArticleContextLinks(article: Article, allArticles: Article[]) {
  const links = generateArticleLinks({
    currentArticle: article,
    allArticles,
    categories: [],
  });

  // Get relationship tools (red-flag-test, green-flag-test, etc.)
  const relationshipTools = loveTools.filter((tool) =>
    ['red-flag-test', 'green-flag-test', 'toxic-relationship-test', 'relationship-compatibility-test'].includes(tool.id)
  );

  return {
    related: links.related,
    popular: links.popular,
    trending: links.trending,
    newest: links.newest,
    previous: links.previous,
    next: links.next,
    relationshipTools,
  };
}

export function getCategoryArticles(
  categoryId: string,
  allArticles: Article[],
  limit = 10
): Article[] {
  return allArticles
    .filter((a) => a.category.id === categoryId)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, limit);
}

export function getCrossCategorySuggestions(
  currentCategoryId: string,
  allArticles: Article[],
  limit = 5
): Article[] {
  const seen = new Set<string>();
  const suggestions: Article[] = [];

  const shuffled = [...allArticles].sort(() => Math.random() - 0.5);

  for (const article of shuffled) {
    if (article.category.id !== currentCategoryId && !seen.has(article.id)) {
      suggestions.push(article);
      seen.add(article.id);
      if (suggestions.length >= limit) break;
    }
  }

  return suggestions;
}

export function buildReadingPath(article: Article, allArticles: Article[]): Article[] {
  const path: Article[] = [article];

  const related = allArticles
    .filter((a) => a.id !== article.id && a.category.id === article.category.id)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 4);

  path.push(...related);
  return path;
}