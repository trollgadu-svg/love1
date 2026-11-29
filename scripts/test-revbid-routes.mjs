import assert from "node:assert/strict";
import { REVBID_EXCLUDED_PATHS, isRevBidExcluded } from "../src/components/ads/revbid-routes.ts";

assert.equal(REVBID_EXCLUDED_PATHS.size, 12);
for (const path of REVBID_EXCLUDED_PATHS) {
  assert.equal(isRevBidExcluded(path), true, path);
  assert.equal(isRevBidExcluded(`${path === "/" ? "" : path}/?ref=test`), true, `${path} with slash and query`);
}

for (const path of [
  "/quotes/romantic-love-quotes",
  "/love-stories/the-coffee-shop-promise",
  "/love-games",
  "/proposal-ideas/bangalore-proposal-ideas",
  "/date-ideas",
  "/about-us",
  "/faq/another-page",
]) {
  assert.equal(isRevBidExcluded(path), false, path);
}

console.log("RevBid route exclusions: 12 excluded routes and 7 eligible routes passed");
