/**
 * LoveVerse — Relationship Module Engine
 *
 * Single import surface for category engine + SEO engine.
 *
 * Usage:
 *   import { loadCategoryContext, generateCategoryMetadata, generateCategoryJsonLd, generateFullSEO, generateMetadata } from "@/modules/relationship/engine";
 */

export type { CategoryContext, CategoryLoaderParams } from "./CategoryContext";
export { loadCategoryContext, loadRelatedCategories, getAllCategorySlugs, getTrendingArticles } from "./CategoryLoader";
export { generateCategoryMetadata, generateCategoryJsonLd } from "./CategoryMetadata";
export {
  generateFullSEO,
  generateMetadata,
  buildArticleSchema,
  buildFAQSchema,
  buildBreadcrumbSchema,
  buildOrganizationSchema,
  buildWebSiteSchema,
} from "./SEOEngine";
export { generateArticleLinks, getArticleContextLinks, getCategoryArticles, getCrossCategorySuggestions, buildReadingPath } from "./InternalLinkingEngine";
