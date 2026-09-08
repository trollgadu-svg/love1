import type { MetadataRoute } from "next";
import {
  staticPagePaths,
  proposalPages,
  quoteCollectionPages,
  gamePages,
  storyPages,
  dateIdeaPages,
  giftPages,
  travelPages,
  comparePages,
  wyrPages,
  attachmentStylePages,
  loveToolPages,
  relationshipAdvicePages,
  loveLetterPages,
  messagePages,
} from "@/lib/sitemap-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.myloveverse.com";

  const staticPageOverrides: Record<string, number> = {
    "": 1,
    "/about": 0.8,
    "/contact": 0.8,
    "/company": 0.8,
    "/editorial-policy": 0.5,
    "/affiliate-disclosure": 0.4,
    "/privacy-policy": 0.5,
    "/terms-and-conditions": 0.5,
    "/faq": 0.6,
    "/disclaimer": 0.5,
    "/sitemap": 0.3,
    "/robots.txt": 0.3,
    "/share-your-story": 0.6,
    "/contact-us-surprise": 0.6,
    "/relationship-advisor": 0.9,
    "/create-surprise-page": 0.9,
  };

  // Normalize the homepage to a single canonical form (no trailing slash).
  // staticPagePaths contains both "" and "/" which would otherwise produce
  // two duplicate sitemap entries for the same page.
  const staticPaths = Array.from(
    new Set(
      staticPagePaths.map((path: string) => (path === "/" ? "" : path))
    )
  );

  const staticPages: MetadataRoute.Sitemap = staticPaths.map(
    (path: string) => ({
      url: `${baseUrl}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: staticPageOverrides[path] ?? 0.7,
    })
  );

  const proposals = proposalPages.map((url: string) => ({
    url: `${baseUrl}${url}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: url === "/proposal-ideas" ? 0.9 : 0.8,
  }));

  const quotes = quoteCollectionPages.map((url: string) => ({
    url: `${baseUrl}${url}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: url === "/quotes" ? 0.85 : 0.8,
  }));

  const games = gamePages.map((url: string) => ({
    url: `${baseUrl}${url}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const stories = storyPages.map((url: string) => ({
    url: `${baseUrl}${url}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: url === "/love-stories" ? 0.85 : 0.7,
  }));

  const dateIdeas = dateIdeaPages.map((url: string) => ({
    url: `${baseUrl}${url}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: url === "/date-ideas" ? 0.9 : 0.8,
  }));

  const gifts = giftPages.map((url: string) => ({
    url: `${baseUrl}${url}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: url === "/gifts" ? 0.85 : 0.75,
  }));

  const travel = travelPages.map((url: string) => ({
    url: `${baseUrl}${url}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const compares = comparePages.map((url: string) => ({
    url: `${baseUrl}${url}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const attachmentStyle = attachmentStylePages.map((url: string) => ({
    url: `${baseUrl}${url}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: url === "/attachment-style-test" ? 0.85 : 0.8,
  }));

  const wyr = wyrPages.map((url: string) => ({
    url: `${baseUrl}${url}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: url === "/would-you-rather-couples" ? 0.85 : 0.8,
  }));

  const loveTools = loveToolPages.map((url: string) => ({
    url: `${baseUrl}${url}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: url === "/love-tools" ? 0.9 : 0.8,
  }));

  const relationshipAdvice = relationshipAdvicePages.map((url: string) => ({
    url: `${baseUrl}${url}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: url === "/relationship-advice" ? 0.9 : 0.8,
  }));

  const loveLetters = loveLetterPages.map((url: string) => ({
    url: `${baseUrl}${url}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: url === "/love-letters" ? 0.9 : url === "/love-letter-generator" ? 0.85 : 0.8,
  }));

  const messages = messagePages.map((url: string) => ({
    url: `${baseUrl}${url}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: url === "/messages" ? 0.9 : 0.8,
  }));

  const sitemapUrls = [
    ...staticPages,
    ...proposals,
    ...quotes,
    ...games,
    ...stories,
    ...dateIdeas,
    ...gifts,
    ...travel,
    ...compares,
    ...wyr,
    ...attachmentStyle,
    ...loveTools,
    ...relationshipAdvice,
    ...loveLetters,
    ...messages,
  ];

  return Array.from(
    new Map(sitemapUrls.map((item) => [item.url, item])).values()
  );
}
