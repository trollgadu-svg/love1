/**
 * LoveVerse — Category Engine Metadata Builder
 *
 * Pure functions for generating Next.js Metadata and JSON-LD schemas
 * for any category page. Delegates to the existing seo.ts module.
 */

import type { Metadata } from "next";
import type { CategoryContext } from "./CategoryContext";
import {
  buildCategoryMetadata,
  buildCategorySchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildSearchActionSchema,
  buildWebsiteSchema,
  jsonLdString,
} from "../data/seo";
import { SITE_URL, SITE_NAME } from "../constants";

/** Generate Next.js metadata for a category page. */
export function generateCategoryMetadata(ctx: CategoryContext): Metadata {
  return buildCategoryMetadata(ctx.category);
}

/** Generate all JSON-LD script content for a category page. */
export function generateCategoryJsonLd(ctx: CategoryContext): string {
  return jsonLdString(
    buildCategorySchema(ctx.category, ctx.articles),
    buildBreadcrumbSchema(ctx.breadcrumbs),
    buildFaqSchema(ctx.faqs),
    buildSearchActionSchema(),
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` },
    }
  );
}

/** Export restructured for convenience. */
export { buildCategoryMetadata, buildCategorySchema, buildBreadcrumbSchema, buildFaqSchema, jsonLdString };