export const REVBID_EXCLUDED_PATHS = new Set([
  "/",
  "/about",
  "/company",
  "/authors/loveverse-editorial-team",
  "/editorial-policy",
  "/affiliate-disclosure",
  "/contact",
  "/privacy-policy",
  "/terms-and-conditions",
  "/disclaimer",
  "/faq",
  "/sitemap",
]);

export function isRevBidExcluded(pathname: string): boolean {
  const path = pathname.split(/[?#]/, 1)[0].replace(/\/+$/, "") || "/";
  return REVBID_EXCLUDED_PATHS.has(path);
}
