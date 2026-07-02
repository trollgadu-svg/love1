/**
 * LoveVerse — Category Engine Core Types
 *
 * Defines the typed context object that every category page receives.
 * The engine loads data from the existing data layer and produces
 * a strongly-typed context consumed by the renderer.
 */

import type { Article, Category, FAQ } from "../types";

/** Everything a category page needs to render. */
export interface CategoryContext {
  /** Resolved category data. */
  category: Category;
  /** All articles in this category, sorted newest-first. */
  articles: Article[];
  /** The most popular articles (across the hub). */
  popular: Article[];
  /** Most recently updated articles in this hub. */
  latest: Article[];
  /** Trending articles across the hub. */
  trending: Article[];
  /** FAQ items specific to this category (use hub FAQs as fallback). */
  faqs: FAQ[];
  /** Breadcrumb trail for this category. */
  breadcrumbs: { label: string; href: string }[];
  /** Related category slugs for interlinking. */
  relatedCategorySlugs: string[];
}

/** Input parameters for loading category context. */
export interface CategoryLoaderParams {
  slug: string;
  hubFaqs: FAQ[];
}