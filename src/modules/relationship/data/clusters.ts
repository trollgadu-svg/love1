/**
 * LoveVerse — Relationship Advice Hub
 * Topic Cluster Registry.
 *
 * Defines cluster groupings for pillar articles and their supporting
 * cluster content. This enables SEO topic-cluster internal linking,
 * site structure signals, and future content generation at scale.
 *
 * Each cluster has one pillar article (the deep, comprehensive guide)
 * and multiple cluster articles (targeting long-tail related queries).
 *
 * Fields align with the Article type's cluster engine properties.
 */

export type SearchIntent = 'Informational' | 'Navigational' | 'Commercial';
export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';
export type ReadingLevel = 'Basic' | 'Intermediate' | 'Advanced';

export interface TopicCluster {
  /** Unique cluster identifier, e.g. "red-flags-101" */
  id: string;
  /** Human-readable cluster name, e.g. "Red Flags & Warning Signs" */
  name: string;
  /** Short description of the cluster topic */
  description: string;
  /** Slug of the pillar article for this cluster */
  pillarArticleSlug: string;
  /** Slugs of all articles in this cluster (including pillar) */
  articleSlugs: string[];
  /** Primary search intent for the cluster */
  searchIntent: SearchIntent;
  /** Content difficulty level */
  difficulty: Difficulty;
  /** Reading level */
  readingLevel: ReadingLevel;
  /** Seed keywords for the cluster */
  keywords: string[];
}

/**
 * Cluster groupings. As new articles are added, assign them to an existing
 * cluster or create a new cluster here.
 */
export const topicClusters: TopicCluster[] = [
  {
    id: "red-flags-101",
    name: "Red Flags & Warning Signs",
    description:
      "Helping readers identify unhealthy relationship patterns early and take appropriate action.",
    pillarArticleSlug: "relationship-red-flags",
    articleSlugs: ["relationship-red-flags"],
    searchIntent: "Informational",
    difficulty: "Beginner",
    readingLevel: "Basic",
    keywords: [
      "relationship red flags",
      "warning signs in a relationship",
      "toxic relationship signs",
      "red flags in dating",
      "unhealthy relationship signs",
    ],
  },
  {
    id: "green-flags-101",
    name: "Green Flags & Healthy Relationships",
    description:
      "Guides on recognising and cultivating signs of secure, healthy relationships.",
    pillarArticleSlug: "green-flags-healthy-relationship",
    articleSlugs: ["green-flags-healthy-relationship"],
    searchIntent: "Informational",
    difficulty: "Beginner",
    readingLevel: "Basic",
    keywords: [
      "green flags relationship",
      "healthy relationship signs",
      "signs of a secure relationship",
      "emotional safety",
    ],
  },
  {
    id: "trust-101",
    name: "Trust Building & Repair",
    description:
      "Foundational guides on building, maintaining, and rebuilding trust after it's been broken.",
    pillarArticleSlug: "rebuilding-trust-after-betrayal",
    articleSlugs: ["rebuilding-trust-after-betrayal"],
    searchIntent: "Informational",
    difficulty: "Intermediate",
    readingLevel: "Intermediate",
    keywords: [
      "rebuild trust",
      "how to rebuild trust",
      "trust after betrayal",
      "relationship repair",
    ],
  },
  {
    id: "communication-101",
    name: "Communication Skills",
    description:
      "Practical guides to improve communication, active listening, and expressing needs in relationships.",
    pillarArticleSlug: "how-to-communicate-better-in-a-relationship",
    articleSlugs: ["how-to-communicate-better-in-a-relationship"],
    searchIntent: "Informational",
    difficulty: "Beginner",
    readingLevel: "Basic",
    keywords: [
      "how to communicate better",
      "communication in relationships",
      "active listening",
      "healthy communication",
    ],
  },
  {
    id: "conflict-resolution-101",
    name: "Conflict Resolution",
    description:
      "How to navigate disagreements, fight fair, de-escalate tension, and repair after fights.",
    pillarArticleSlug: "how-to-resolve-conflict",
    articleSlugs: ["how-to-resolve-conflict"],
    searchIntent: "Informational",
    difficulty: "Intermediate",
    readingLevel: "Intermediate",
    keywords: [
      "how to resolve conflict",
      "conflict resolution",
      "fighting fair",
      "relationship fights",
    ],
  },
  {
    id: "problem-solving-101",
    name: "Relationship Problem Solving",
    description:
      "Step-by-step guidance for diagnosing and fixing relationship problems, and knowing when to let go.",
    pillarArticleSlug: "how-to-fix-a-relationship",
    articleSlugs: ["how-to-fix-a-relationship"],
    searchIntent: "Informational",
    difficulty: "Intermediate",
    readingLevel: "Intermediate",
    keywords: [
      "how to fix a relationship",
      "fixing relationship problems",
      "relationship repair",
      "save relationship",
    ],
  },
  {
    id: "relationship-health-101",
    name: "Relationship Health & Warning Signs",
    description:
      "Identifying unhealthy relationship patterns, red flags, and knowing when to seek help or leave.",
    pillarArticleSlug: "signs-of-unhealthy-relationship",
    articleSlugs: ["signs-of-unhealthy-relationship"],
    searchIntent: "Informational",
    difficulty: "Beginner",
    readingLevel: "Basic",
    keywords: [
      "signs of unhealthy relationship",
      "toxic relationship signs",
      "red flags in relationships",
      "abusive relationship",
    ],
  },
  {
    id: "maintenance-101",
    name: "Relationship Maintenance",
    description:
      "Daily habits and long-term practices for keeping a relationship strong, connected, and alive.",
    pillarArticleSlug: "how-to-keep-a-relationship-strong",
    articleSlugs: ["how-to-keep-a-relationship-strong"],
    searchIntent: "Informational",
    difficulty: "Beginner",
    readingLevel: "Basic",
    keywords: [
      "how to keep a relationship strong",
      "keeping love alive",
      "relationship maintenance",
      "long term relationship advice",
    ],
  },
];

export const clusterMap = new Map(topicClusters.map((c) => [c.id, c]));
export const clusterByPillar = new Map(
  topicClusters.map((c) => [c.pillarArticleSlug, c])
);

export function getCluster(id: string): TopicCluster | undefined {
  return clusterMap.get(id);
}

export function getClusterByArticleSlug(slug: string): TopicCluster | undefined {
  return topicClusters.find((c) => c.articleSlugs.includes(slug));
}

export function getPillarClusters(): TopicCluster[] {
  return topicClusters;
}

export function getClusterArticles(
  clusterId: string,
  allArticles: { slug: string; title: string }[]
): { slug: string; title: string }[] {
  const cluster = clusterMap.get(clusterId);
  if (!cluster) return [];
  return allArticles.filter((a) => cluster.articleSlugs.includes(a.slug));
}

export function getRelatedClusterArticles(
  articleSlug: string,
  allArticles: { slug: string; title: string }[]
): { slug: string; title: string }[] {
  const cluster = getClusterByArticleSlug(articleSlug);
  if (!cluster) return [];
  return allArticles.filter(
    (a) => cluster.articleSlugs.includes(a.slug) && a.slug !== articleSlug
  );
}

export type { SearchIntent as SearchIntentType, Difficulty as DifficultyType, ReadingLevel as ReadingLevelType };
