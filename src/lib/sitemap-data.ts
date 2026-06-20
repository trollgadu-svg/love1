import { proposalIdeas } from "@/data/proposalIdeas";
import { dateIdeas } from "@/data/dateIdeas/index";
import { honeymoonDestinations } from "@/data/travel/honeymoonDestinations";
import { proposalDestinations } from "@/data/travel/proposalDestinations";
import { romanticDestinations } from "@/data/travel/romanticDestinations";
import { anniversaryQuotes } from "@/app/quotes/anniversary-quotes/anniversaryQuotes";
import { cuteLoveQuotes } from "@/app/quotes/cute-love-quotes/cuteLoveQuotes";
import { deepLoveQuotes } from "@/app/quotes/deep-love-quotes/deepLoveQuotes";
import { friendshipQuotes } from "@/app/quotes/friendship-love-quotes/friendshipQuotes";
import { funnyAnniversaryQuotes } from "@/app/quotes/funny-anniversary-quotes/funnyAnniversaryQuotes";
import { goodMorningLoveQuotes } from "@/app/quotes/good-morning-love-quotes/goodMorningLoveQuotes";
import { heartTouchingLoveQuotes } from "@/app/quotes/heart-touching-love-quotes/heartTouchingLoveQuotes";
import { iLoveYouQuotes } from "@/app/quotes/i-love-you-quotes/iLoveYouQuotes";
import { instagramAnniversaryCaptions } from "@/app/quotes/instagram-anniversary-captions/instagramAnniversaryCaptions";
import { instagramCaptions } from "@/app/quotes/instagram-captions/instagramCaptions";
import { longDistanceLoveQuotes } from "@/app/quotes/long-distance-love-quotes/longDistanceLoveQuotes";
import { proposalQuotes } from "@/app/quotes/love-proposal-quotes/proposalQuotes";
import { marriageQuotes } from "@/app/quotes/marriage-quotes/marriageQuotes";
import { missingYouQuotes } from "@/app/quotes/missing-you-quotes/missingYouQuotes";
import { quotesForHusband } from "@/app/quotes/quotes-for-husband/quotesForHusband";
import { quotesForWife } from "@/app/quotes/quotes-for-wife/quotesForWife";
import { relationshipQuotes } from "@/app/quotes/relationship-quotes/relationshipQuotes";
import { romanticLoveQuotes } from "@/app/quotes/romantic-love-quotes/romanticLoveQuotes";
import { sadQuotes } from "@/app/quotes/sad-love-quotes/sadQuotes";
import { shortAnniversaryCaptions } from "@/app/quotes/short-anniversary-captions/shortAnniversaryCaptions";
import { shortLoveQuotes } from "@/app/quotes/short-love-quotes/shortLoveQuotes";
import { soulmateQuotes } from "@/app/quotes/soulmate-quotes/soulmateQuotes";
import { realLoveStories } from "@/app/love-stories/data/realLoveStories";
import { heartbreakStories } from "@/app/love-stories/data/heartbreakStories";
import { emotionalStories } from "@/app/love-stories/data/emotionalStories";
import { romanticLoveStories } from "@/app/love-stories/data/romanticLoveStories";
import { soulmateStories } from "@/app/love-stories/data/soulmateStories";
import { collegeLoveStories } from "@/app/love-stories/data/collegeLoveStories";
import { longDistanceStories } from "@/app/love-stories/data/longDistanceStories";

const QUOTES_PER_PAGE = 40;

function computeQuotePages(quotes: string[], basePath: string): string[] {
  const totalPages = Math.ceil(quotes.length / QUOTES_PER_PAGE);
  const pages: string[] = [basePath]; // Main collection page
  for (let i = 1; i <= totalPages; i++) {
    pages.push(`${basePath}/${i}`);
  }
  return pages;
}

// ---------- QUOTE PAGES ----------

export const quoteCollectionPages = [
  ...computeQuotePages(anniversaryQuotes, "/quotes/anniversary-quotes"),
  ...computeQuotePages(cuteLoveQuotes, "/quotes/cute-love-quotes"),
  ...computeQuotePages(deepLoveQuotes, "/quotes/deep-love-quotes"),
  ...computeQuotePages(friendshipQuotes, "/quotes/friendship-love-quotes"),
  ...computeQuotePages(funnyAnniversaryQuotes, "/quotes/funny-anniversary-quotes"),
  ...computeQuotePages(goodMorningLoveQuotes, "/quotes/good-morning-love-quotes"),
  ...computeQuotePages(heartTouchingLoveQuotes, "/quotes/heart-touching-love-quotes"),
  ...computeQuotePages(iLoveYouQuotes, "/quotes/i-love-you-quotes"),
  ...computeQuotePages(instagramAnniversaryCaptions, "/quotes/instagram-anniversary-captions"),
  ...computeQuotePages(instagramCaptions, "/quotes/instagram-captions"),
  ...computeQuotePages(longDistanceLoveQuotes, "/quotes/long-distance-love-quotes"),
  ...computeQuotePages(proposalQuotes, "/quotes/love-proposal-quotes"),
  ...computeQuotePages(marriageQuotes, "/quotes/marriage-quotes"),
  ...computeQuotePages(missingYouQuotes, "/quotes/missing-you-quotes"),
  ...computeQuotePages(quotesForHusband, "/quotes/quotes-for-husband"),
  ...computeQuotePages(quotesForWife, "/quotes/quotes-for-wife"),
  ...computeQuotePages(relationshipQuotes, "/quotes/relationship-quotes"),
  ...computeQuotePages(romanticLoveQuotes, "/quotes/romantic-love-quotes"),
  ...computeQuotePages(sadQuotes, "/quotes/sad-love-quotes"),
  ...computeQuotePages(shortAnniversaryCaptions, "/quotes/short-anniversary-captions"),
  ...computeQuotePages(shortLoveQuotes, "/quotes/short-love-quotes"),
  ...computeQuotePages(soulmateQuotes, "/quotes/soulmate-quotes"),
  "/quotes",
];

// ---------- PROPOSAL PAGES ----------

const proposalSlugs = proposalIdeas.map((p) => `/proposal-ideas/${p.slug}`);

export const proposalPages = [
  "/proposal-ideas",
  "/proposal-ideas/page/1",
  "/proposal-ideas/page/2",
  "/proposal-ideas/page/3",
  ...proposalSlugs,
];

// ---------- STORY PAGES ----------

const allStories = [
  ...realLoveStories,
  ...heartbreakStories,
  ...emotionalStories,
  ...romanticLoveStories,
  ...soulmateStories,
  ...collegeLoveStories,
  ...longDistanceStories,
];

const storySlugs = allStories.map((s) => `/love-stories/${s.slug}`);

export const storyPages = [
  "/love-stories",
  "/love-stories/real-love-stories",
  "/love-stories/heartbreak-stories",
  "/love-stories/emotional-love-stories",
  "/love-stories/romantic-love-stories",
  "/love-stories/soulmate-stories",
  "/love-stories/college-love-stories",
  "/love-stories/proposal-stories",
  "/love-stories/long-distance-love-stories",
  ...storySlugs,
];

// ---------- DATE IDEA PAGES ----------

const dateIdeaSlugs = dateIdeas.map((d) => `/date-ideas/${d.slug}`);

export const dateIdeaPages = [
  "/date-ideas",
  ...dateIdeaSlugs,
  "/date-ideas/mumbai",
  "/date-ideas/bangalore",
  "/date-ideas/hyderabad",
  "/date-ideas/delhi",
  "/date-ideas/paris",
  "/date-ideas/bali",
  "/date-ideas/santorini",
  "/date-ideas/goa",
];

// ---------- GIFT PAGES ----------

export const giftPages = [
  "/gifts",
  "/gifts/experience-gifts-for-couples",
  "/gifts/gifts-for-girlfriend",
  "/gifts/gifts-for-boyfriend",
  "/gifts/valentines-day-gifts",
  "/gifts/under-500",
  "/gifts/under-1000",
  "/gifts/under-2000",
  "/gifts/under-5000",
  "/gifts/under-10000",
  "/gifts/wedding-gifts",
  "/gifts/gifts-for-wife",
  "/gifts/gifts-for-husband",
  "/gifts/proposal-gifts",
  "/gifts/soulmate-gifts",
  "/gifts/romantic-surprise-box-ideas",
  "/gifts/personalized-romantic-gifts",
  "/gifts/luxury-romantic-gifts",
  "/gifts/anniversary-gifts",
  "/gifts/birthday-gifts",
  "/gifts/christmas-gifts",
  "/gifts/apology-gifts",
  "/gifts/long-distance-gifts",
];

// ---------- TRAVEL PAGES ----------

const honeymoonSlugs = honeymoonDestinations.map(
  (d) => `/travel/honeymoon-destinations/${d.slug}`
);
const proposalDestSlugs = proposalDestinations.map(
  (d) => `/travel/proposal-destinations/${d.slug}`
);
const romanticDestSlugs = romanticDestinations.map(
  (d) => `/travel/romantic-destinations/${d.slug}`
);

export const travelPages = [
  "/travel",
  "/travel/honeymoon-destinations",
  "/travel/proposal-destinations",
  "/travel/romantic-destinations",
  "/travel/best-honeymoon-destinations",
  "/travel/best-proposal-destinations",
  "/travel/best-romantic-destinations",
  ...honeymoonSlugs,
  ...proposalDestSlugs,
  ...romanticDestSlugs,
];

// ---------- COMPARE PAGES ----------

export const comparePages = [
  "/compare/kashmir-vs-manali",
  "/compare/maldives-vs-bali",
  "/compare/goa-vs-maldives",
  "/compare/paris-vs-santorini",
];

// ---------- LOVE TOOLS PAGES ----------

export const loveToolPages = [
  "/love-tools",
  "/love-tools/categories/compatibility-tests",
  "/love-tools/categories/relationship-health",
  "/love-tools/categories/quizzes",
  "/love-tools/categories/compatibility-calculators",
  "/love-tools/red-flag-test",
  "/love-tools/green-flag-test",
  "/love-tools/toxic-relationship-test",
  "/love-tools/love-bombing-test",
  "/love-tools/relationship-compatibility-test",
  "/love-tools/zodiac-compatibility-calculator",
  "/love-tools/soulmate-calculator",
  "/love-tools/love-language-quiz",
];

// ---------- GAME PAGES ----------

export const gamePages = [
  "/love-games",
  "/love-games/love-calculator",
  "/love-games/couple-quiz",
];

// ---------- WOULD YOU RATHER PAGES ----------
export const wyrPages = [
  "/would-you-rather-couples",
  "/would-you-rather-couples-funny",
  "/would-you-rather-couples-romantic",
  "/would-you-rather-couples-deep",
  "/would-you-rather-couples-spicy",
  "/would-you-rather-couples-long-distance",
  "/would-you-rather-couples-married",
  "/would-you-rather-new-couples",
];

// ---------- ATTACHMENT STYLE PAGES ----------
export const attachmentStylePages = [
  "/attachment-style-test",
  "/attachment-style/secure",
  "/attachment-style/anxious",
  "/attachment-style/avoidant",
  "/attachment-style/fearful-avoidant",
];

// ---------- STATIC / PUBLIC PAGES ----------

export const staticPagePaths = [
  "",
  "/about",
  "/contact",
  "/company",
  "/faq",
  "/privacy-policy",
  "/terms-and-conditions",
  "/disclaimer",
  "/sitemap",
  "/robots.txt",
  "/share-your-story",
  "/contact-us-surprise",
];