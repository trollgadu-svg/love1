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
import { proposalStories } from "@/app/love-stories/data/proposalStories";
import { soulmateStories } from "@/app/love-stories/data/soulmateStories";
import { collegeLoveStories } from "@/app/love-stories/data/collegeLoveStories";
import { longDistanceStories } from "@/app/love-stories/data/longDistanceStories";
import { getAllArticles, getAllCategories } from "@/modules/relationship/data";
import { questionGuides } from "@/data/coupleQuestions";

const QUOTES_PER_PAGE = 40;

function computeQuotePages(quotes: string[], basePath: string): string[] {
  return [basePath];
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

const proposalCategoryPages = [
  "/proposal-ideas/beach-proposals",
  "/proposal-ideas/adventure-proposals",
  "/proposal-ideas/destination-proposals",
  "/proposal-ideas/romantic-proposals",
  "/proposal-ideas/surprise-proposals",
];

const proposalCityPages = [
  "/proposal-ideas/bangalore-proposal-ideas",
  "/proposal-ideas/chennai-proposal-ideas",
  "/proposal-ideas/delhi-proposal-ideas",
  "/proposal-ideas/goa-proposal-ideas",
  "/proposal-ideas/hyderabad-proposal-ideas",
  "/proposal-ideas/india",
  "/proposal-ideas/jaipur-proposal-ideas",
  "/proposal-ideas/kochi-proposal-ideas",
  "/proposal-ideas/kolkata-proposal-ideas",
  "/proposal-ideas/manali-proposal-ideas",
  "/proposal-ideas/mumbai-proposal-ideas",
  "/proposal-ideas/ooty-proposal-ideas",
  "/proposal-ideas/pune-proposal-ideas",
  "/proposal-ideas/shimla-proposal-ideas",
  "/proposal-ideas/udaipur-proposal-ideas",
  "/proposal-ideas/visakhapatnam-proposal-ideas",
];

const proposalThemePages = [
  "/proposal-ideas/birthday-proposal-ideas",
  "/proposal-ideas/low-budget-proposal-ideas",
  "/proposal-ideas/marriage-proposal-ideas-at-home",
  "/proposal-ideas/proposal-ideas-for-girlfriend",
  "/proposal-ideas/simple-proposal-ideas",
];

const proposalSpeechPages = [
  "/proposal-speeches/romantic-proposal-speeches",
  "/proposal-speeches/emotional-proposal-speeches",
  "/proposal-speeches/sweet-proposal-speeches",
  "/proposal-speeches/luxury-proposal-speeches",
  "/proposal-speeches/short-proposal-speeches",
  "/proposal-speeches/funny-proposal-speeches",
  "/proposal-speeches/proposal-speech-for-girlfriend",
  "/proposal-speeches/proposal-speech-for-boyfriend",
];

export const proposalPages = [
  "/proposal-ideas",
  "/proposal-speeches",
  ...proposalCategoryPages,
  ...proposalCityPages,
  ...proposalThemePages,
  ...proposalSpeechPages,
  ...proposalSlugs,
];

// ---------- STORY PAGES ----------

const allStories = [
  ...realLoveStories,
  ...heartbreakStories,
  ...emotionalStories,
  ...romanticLoveStories,
  ...proposalStories,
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
  "/date-ideas/india",
  "/date-ideas/world",
  ...dateIdeaSlugs,
  "/date-ideas/mumbai",
  "/date-ideas/bangalore",
  "/date-ideas/hyderabad",
  "/date-ideas/delhi",
  "/date-ideas/goa",
  "/date-ideas/kerala",
  "/date-ideas/visakhapatnam",
  "/date-ideas/chennai",
  "/date-ideas/pune",
  "/date-ideas/kolkata",
  "/date-ideas/ooty",
  "/date-ideas/manali",
  "/date-ideas/shimla",
  "/date-ideas/jaipur",
  "/date-ideas/udaipur",
  "/date-ideas/pondicherry",
  "/date-ideas/dubai",
  "/date-ideas/maldives",
  "/date-ideas/venice",
  "/date-ideas/rome",
  "/date-ideas/kyoto",
  "/date-ideas/tokyo",
  "/date-ideas/prague",
  "/date-ideas/vienna",
  "/date-ideas/cappadocia",
  "/date-ideas/swiss-alps",
  "/date-ideas/paris",
  "/date-ideas/bali",
  "/date-ideas/santorini",
];

// ---------- GIFT PAGES ----------

export const giftPages = [
  "/gifts",
  "/gifts/experience-gifts",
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
const romanticDestSlugs = romanticDestinations
  .filter((d) => d.category === "romantic-destination")
  .map((d) => `/travel/romantic-destinations/${d.slug}`);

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
  "/love-tools/love-percentage-calculator",
  "/love-tools/crush-compatibility-test",
  "/love-tools/marriage-compatibility-test",
  "/love-tools/relationship-readiness-test",
  "/love-tools/first-kiss-calculator",
  "/love-tools/flirting-style-quiz",
  "/love-tools/soulmate-initial-predictor",
  "/love-tools/couple-bucket-list-generator",
];

// ---------- RELATIONSHIP ADVICE PAGES ----------

export const relationshipAdvicePages = [
  "/relationship-advice",
  ...getAllCategories().map((category) => `/relationship-advice/${category.slug}`),
  ...getAllArticles().map(
    (article) => `/relationship-advice/${article.category.slug}/${article.slug}`
  ),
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

// ---------- COUPLE CONVERSATION GUIDES ----------
export const coupleQuestionPages = [
  "/questions-for-couples",
  ...questionGuides.map(({ slug }) => `/questions-for-couples/${slug}`),
];

// ---------- LOVE LETTER PAGES ----------

export const loveLetterPages = [
  "/love-letters",
  "/love-letters/love-letters-for-girlfriend",
  "/love-letters/love-letters-for-boyfriend",
  "/love-letters/love-letters-for-wife",
  "/love-letters/love-letters-for-husband",
  "/love-letters/long-love-letters",
  "/love-letters/short-love-letters",
  "/love-letters/romantic-love-letters",
  "/love-letters/deep-love-letters",
  "/love-letters/good-morning-love-letters",
  "/love-letters/good-night-love-letters",
  "/love-letters/missing-you-love-letters",
  "/love-letters/apology-love-letters",
  "/love-letters/anniversary-love-letters",
  "/love-letters/birthday-love-letters",
  "/love-letters/valentines-love-letters",
  "/love-letters/long-distance-love-letters",
  "/love-letters/first-love-letter",
  "/love-letters/proposal-love-letters",
  "/love-letter-generator",
];

// ---------- ATTACHMENT STYLE PAGES ----------
export const attachmentStylePages = [
  "/attachment-style-test",
  "/attachment-style/secure",
  "/attachment-style/anxious",
  "/attachment-style/avoidant",
  "/attachment-style/fearful-avoidant",
];

// ---------- MESSAGE PAGES ----------

export const messagePages = [
  "/messages",
  "/messages/good-morning-messages",
  "/messages/good-night-messages",
  "/messages/love-messages",
  "/messages/romantic-messages",
  "/messages/miss-you-messages",
  "/messages/thinking-of-you-messages",
  "/messages/sorry-messages",
  "/messages/apology-messages",
  "/messages/thank-you-love-messages",
  "/messages/appreciation-messages",
  "/messages/long-distance-messages",
  "/messages/anniversary-messages",
  "/messages/wedding-anniversary-messages",
  "/messages/birthday-messages-for-boyfriend",
  "/messages/birthday-messages-for-girlfriend",
  "/messages/birthday-messages-for-husband",
  "/messages/birthday-messages-for-wife",
  "/messages/proposal-messages",
  "/messages/engagement-messages",
  "/messages/valentine-messages",
  "/messages/wedding-wishes",
  "/messages/marriage-wishes",
  "/messages/relationship-messages",
  "/messages/flirty-text-messages",
  "/messages/cute-text-messages",
  "/messages/emotional-love-messages",
  "/messages/deep-love-messages",
  "/messages/soulmate-messages",
  "/messages/i-love-you-messages",
  "/messages/good-luck-messages",
  "/messages/breakup-messages",
  "/messages/get-well-soon-love-messages",
  "/messages/congratulations-messages",
  "/messages/christmas-love-messages",
  "/messages/new-year-love-messages",
  "/messages/morning-texts-for-her",
  "/messages/morning-texts-for-him",
  "/messages/night-texts-for-her",
  "/messages/night-texts-for-him",
  "/messages/paragraphs-for-boyfriend",
  "/messages/paragraphs-for-girlfriend",
  "/messages/paragraphs-for-husband",
  "/messages/paragraphs-for-wife",
];

// ---------- STATIC / PUBLIC PAGES ----------

export const staticPagePaths = [
  "",
  "/about",
  "/contact",
  "/company",
  "/editorial-policy",
  "/affiliate-disclosure",
  "/faq",
  "/privacy-policy",
  "/terms-and-conditions",
  "/disclaimer",
  "/sitemap",
  "/share-your-story",
  "/contact-us-surprise",
  "/relationship-advisor",
  "/gift-finder",

  "/birthday-surprise",
  "/anniversary-surprise",
  "/proposal-surprise",
  "/create-surprise-page",

  "/",
  "/love-stories/submit",
];
