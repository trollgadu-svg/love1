/**
 * LoveVerse — Relationship Advice Hub
 * Category registry. These categories form the topical architecture
 * of the hub and drive the home grid, breadcrumbs and internal linking.
 *
 * `articleCount` is recomputed from live article data in `./index.ts`,
 * so the value here is only a sensible default before hydration.
 */

import type { Category } from "../types";

export const categories: Category[] = [
  {
    id: "red-flags",
    slug: "red-flags",
    name: "Red Flags",
    description:
      "Learn to spot early warning signs of unhealthy, manipulative or unsafe relationships — and what to do next.",
    tagline: "Spot the warning signs early",
    h1: "Relationship Red Flags",
    icon: "AlertTriangle",
    color: "rose",
    articleCount: 0,
    parentCategory: "Relationship Advice",
    featured: true,
    heroImage:
      "https://images.unsplash.com/photo-1516585427167-9f4af9627e6c?q=80&w=1800&auto=format&fit=crop",
    metaTitle: "Relationship Red Flags: Warning Signs Guide (2026)",
    metaDescription:
      "Editorially reviewed guides on relationship red flags — how to spot warning signs of toxic, manipulative and unsafe relationships early.",
  },
  {
    id: "green-flags",
    slug: "green-flags",
    name: "Green Flags",
    description:
      "Recognise the signs of a healthy, secure relationship and learn how to cultivate them in your own.",
    tagline: "Signs of a healthy love",
    h1: "Green Flags in a Relationship",
    icon: "ShieldCheck",
    color: "emerald",
    articleCount: 0,
    parentCategory: "Relationship Advice",
    featured: true,
    heroImage:
      "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1800&auto=format&fit=crop",
    metaTitle: "Relationship Green Flags: Healthy Signs Guide (2026)",
    metaDescription:
      "Discover relationship green flags — the signs of a healthy, secure and emotionally safe relationship, explained in plain, editorially reviewed language.",
  },
  {
    id: "communication",
    slug: "communication",
    name: "Communication",
    description:
      "Practical, research-informed frameworks to communicate clearly, listen deeply and feel truly understood.",
    tagline: "Be heard, truly understood",
    h1: "Relationship Communication Skills",
    icon: "MessagesSquare",
    color: "sky",
    articleCount: 0,
    parentCategory: "Relationship Advice",
    featured: true,
    heroImage:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1800&auto=format&fit=crop",
    metaTitle: "Relationship Communication Skills Guide (2026)",
    metaDescription:
      "Improve communication in your relationship with practical frameworks for active listening, conflict-free talks and emotional connection.",
  },
  {
    id: "trust",
    slug: "trust",
    name: "Trust",
    description:
      "How to build, protect and rebuild trust — the foundation every lasting relationship is built on.",
    tagline: "Build & rebuild trust",
    h1: "Building Trust in a Relationship",
    icon: "Handshake",
    color: "purple",
    articleCount: 0,
    parentCategory: "Relationship Advice",
    featured: true,
    heroImage:
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=1800&auto=format&fit=crop",
    metaTitle: "Building Trust in a Relationship: Expert Guide (2026)",
    metaDescription:
      "Learn how to build and rebuild trust in your relationship with practical, research-informed strategies and real examples.",
  },
  {
    id: "dating-tips",
    slug: "dating-tips",
    name: "Dating Tips",
    description:
      "Confidence, clarity and connection for modern dating — from first messages to defining the relationship.",
    tagline: "Date with confidence",
    h1: "Dating Tips",
    icon: "Heart",
    color: "rose",
    articleCount: 0,
    parentCategory: "Relationship Advice",
    featured: true,
    heroImage:
      "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?q=80&w=1800&auto=format&fit=crop",
    metaTitle: "Modern Dating Tips & Advice (2026)",
    metaDescription:
      "Expert dating tips for modern singles — first dates, texting, red flags, and building a real connection that lasts.",
  },
  {
    id: "breakups",
    slug: "breakups",
    name: "Breakups",
    description:
      "Compassionate, practical guidance for ending relationships and healing afterward with self-respect.",
    tagline: "Heal & move forward",
    h1: "Relationship Breakups",
    icon: "HeartCrack",
    color: "purple",
    articleCount: 0,
    parentCategory: "Relationship Advice",
    featured: true,
    heroImage:
      "https://images.unsplash.com/photo-1455849318743-b2233052fcff?q=80&w=1800&auto=format&fit=crop",
    metaTitle: "Breakup Advice & How to Heal (2026)",
    metaDescription:
      "Compassionate breakup advice — how to end a relationship kindly, cope with heartbreak, and rebuild your life with confidence.",
  },
  {
    id: "long-distance",
    slug: "long-distance",
    name: "Long Distance",
    description:
      "Keep love close across any distance with rituals, communication tools and trust-building strategies.",
    tagline: "Close hearts, any distance",
    h1: "Long-Distance Relationships",
    icon: "MapPin",
    color: "sky",
    articleCount: 0,
    parentCategory: "Relationship Advice",
    featured: true,
    heroImage:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
    metaTitle: "Long Distance Relationship Advice (2026)",
    metaDescription:
      "Make long distance work with expert strategies for communication, trust, intimacy and staying connected across the miles.",
  },
  {
    id: "marriage",
    slug: "marriage",
    name: "Marriage",
    description:
      "Nurture a thriving marriage through every season — from newlyweds to decades together.",
    tagline: "A marriage that thrives",
    h1: "Marriage and Relationships",
    icon: "Gem",
    color: "gold",
    articleCount: 0,
    parentCategory: "Relationship Advice",
    featured: true,
    heroImage:
      "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1800&auto=format&fit=crop",
    metaTitle: "Marriage Advice for a Lasting Relationship (2026)",
    metaDescription:
      "Expert marriage advice to nurture connection, navigate conflict, and keep romance alive through every season of married life.",
  },
  {
    id: "emotional-intimacy",
    slug: "emotional-intimacy",
    name: "Emotional Intimacy",
    description:
      "Deepen closeness, vulnerability and emotional safety to feel genuinely connected.",
    tagline: "Feel deeply connected",
    h1: "Emotional Intimacy",
    icon: "HeartHandshake",
    color: "rose",
    articleCount: 0,
    parentCategory: "Relationship Advice",
    heroImage:
      "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?q=80&w=1800&auto=format&fit=crop",
    metaTitle: "Building Emotional Intimacy in Relationships (2026)",
    metaDescription:
      "Learn how to build emotional intimacy — vulnerability, emotional safety, and deep connection — with expert guidance.",
  },
  {
    id: "self-love",
    slug: "self-love",
    name: "Self Love",
    description:
      "Build the self-worth, boundaries and inner security that make healthy love possible.",
    tagline: "Love starts within",
    h1: "Self-Love and Relationships",
    icon: "Sparkles",
    color: "gold",
    articleCount: 0,
    parentCategory: "Relationship Advice",
    heroImage:
      "https://images.unsplash.com/photo-1531983412531-1f49a365ffed?q=80&w=1800&auto=format&fit=crop",
    metaTitle: "Self Love & Self Worth Guide (2026)",
    metaDescription:
      "Build genuine self love and self worth with practical, compassionate strategies that strengthen every relationship.",
  },
  {
    id: "first-relationships",
    slug: "first-relationships",
    name: "First Relationships",
    description:
      "A gentle, judgement-free roadmap for navigating your very first relationship with confidence.",
    tagline: "Your first love, navigated",
    h1: "First Relationships",
    icon: "Flower2",
    color: "rose",
    articleCount: 0,
    parentCategory: "Relationship Advice",
    heroImage:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
    metaTitle: "First Relationship Advice for Beginners (2026)",
    metaDescription:
      "Navigating your first relationship — expert, judgement-free advice on communication, boundaries, milestones and more.",
  },
  {
    id: "attachment-styles",
    slug: "attachment-styles",
    name: "Attachment Styles",
    description:
      "Understand secure, anxious, avoidant and fearful attachment — and how to move toward security.",
    tagline: "Understand how you love",
    h1: "Attachment Styles in Relationships",
    icon: "Link2",
    color: "purple",
    articleCount: 0,
    parentCategory: "Relationship Advice",
    featured: true,
    heroImage:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1800&auto=format&fit=crop",
    metaTitle: "Attachment Styles in Relationships Explained (2026)",
    metaDescription:
      "Understand attachment styles — secure, anxious, avoidant and fearful — and learn how to build a more secure way of loving.",
  },
  {
    id: "boundaries",
    slug: "boundaries",
    name: "Boundaries",
    description:
      "Set and hold healthy boundaries with clarity and compassion — without guilt.",
    tagline: "Protect your peace",
    h1: "Setting Healthy Relationship Boundaries",
    icon: "Fence",
    color: "emerald",
    articleCount: 0,
    parentCategory: "Relationship Advice",
    heroImage:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=1800&auto=format&fit=crop",
    metaTitle: "Setting Healthy Boundaries in Relationships (2026)",
    metaDescription:
      "Learn how to set healthy boundaries in relationships — what to say, how to hold them, and why they deepen love.",
  },
  {
    id: "conflict-resolution",
    slug: "conflict-resolution",
    name: "Conflict Resolution",
    description:
      "Turn arguments into understanding with proven, fight-fair frameworks for couples.",
    tagline: "Fight fair, grow closer",
    h1: "Conflict Resolution in Relationships",
    icon: "Scale",
    color: "amber",
    articleCount: 0,
    parentCategory: "Relationship Advice",
    heroImage:
      "https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1800&auto=format&fit=crop",
    metaTitle: "Conflict Resolution for Couples (2026)",
    metaDescription:
      "Resolve conflict in your relationship with proven frameworks for fair fighting, repair, and turning arguments into closeness.",
  },
  {
    id: "problem-solving",
    slug: "problem-solving",
    name: "Problem Solving",
    description:
      "Step-by-step guidance for diagnosing relationship problems, repairing patterns and rebuilding together.",
    tagline: "Fix what keeps repeating",
    h1: "Relationship Problem-Solving",
    icon: "Wrench",
    color: "amber",
    articleCount: 0,
    parentCategory: "Relationship Advice",
    heroImage:
      "https://images.unsplash.com/photo-1516575150278-77136aed6920?q=80&w=1800&auto=format&fit=crop",
    metaTitle: "Relationship Problem Solving & Repair Guide (2026)",
    metaDescription:
      "Practical relationship problem-solving advice for couples who want to repair patterns, rebuild trust and create healthier habits together.",
  },
  {
    id: "relationship-health",
    slug: "relationship-health",
    name: "Relationship Health",
    description:
      "Assess the health of your relationship with clear signs, honest patterns and guidance on when to seek support.",
    tagline: "Know what healthy feels like",
    h1: "Relationship Health",
    icon: "HeartPulse",
    color: "emerald",
    articleCount: 0,
    parentCategory: "Relationship Advice",
    heroImage:
      "https://images.unsplash.com/photo-1542596594-649edbc13630?q=80&w=1800&auto=format&fit=crop",
    metaTitle: "Relationship Health Signs & Advice (2026)",
    metaDescription:
      "Learn the signs of healthy and unhealthy relationships, how to spot harmful patterns early, and when professional support may help.",
  },
  {
    id: "maintenance",
    slug: "maintenance",
    name: "Relationship Maintenance",
    description:
      "Daily habits, rituals and repair practices that keep long-term love connected, resilient and alive.",
    tagline: "Keep love strong daily",
    h1: "Maintaining a Healthy Relationship",
    icon: "RefreshCw",
    color: "gold",
    articleCount: 0,
    parentCategory: "Relationship Advice",
    heroImage:
      "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1800&auto=format&fit=crop",
    metaTitle: "Relationship Maintenance Advice for Lasting Love (2026)",
    metaDescription:
      "Research-backed relationship maintenance advice for keeping love strong through daily habits, connection rituals and long-term growth.",
  },
  {
    id: "love-and-attraction",
    slug: "love-and-attraction",
    name: "Love & Attraction",
    description:
      "Understand signs of love, attraction and genuine romantic interest so you can read connection with more clarity.",
    tagline: "Decode real connection",
    h1: "Love and Attraction",
    icon: "Magnet",
    color: "rose",
    articleCount: 0,
    parentCategory: "Relationship Advice",
    heroImage:
      "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1800&auto=format&fit=crop",
    metaTitle: "Love & Attraction Signs Explained (2026)",
    metaDescription:
      "Clear, editorially reviewed guides to love and attraction signs, including how to know whether someone likes you or truly loves you.",
  },
  {
    id: "family-relationships",
    slug: "family-relationships",
    name: "Family Relationships",
    description:
      "Navigate in-laws, blended families and family dynamics while protecting your relationship.",
    tagline: "Harmony with family",
    h1: "Family Relationships",
    icon: "Users",
    color: "sky",
    articleCount: 0,
    parentCategory: "Relationship Advice",
    heroImage:
      "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=1800&auto=format&fit=crop",
    metaTitle: "Family Relationship Advice for Couples (2026)",
    metaDescription:
      "Navigate in-laws, blended families and family dynamics with practical advice that protects your relationship and keeps the peace.",
  },
  {
    id: "healthy-relationships",
    slug: "healthy-relationships",
    name: "Healthy Relationships",
    description:
      "Assess, build, and maintain a healthy relationship with clear signs, practical habits, and helpful guidance.",
    tagline: "Build a love that lasts",
    h1: "Signs of a Healthy Relationship",
    icon: "HeartPulse",
    color: "emerald",
    articleCount: 0,
    parentCategory: "Relationship Advice",
    featured: true,
    heroImage:
      "https://images.unsplash.com/photo-1516585427167-9f4af9627e6c?q=80&w=1800&auto=format&fit=crop",
    metaTitle: "Healthy Relationship Signs & Advice (2026)",
    metaDescription:
      "Learn the signs of a healthy relationship, how to assess your relationship health, and build habits that keep love strong. Practical, editorially reviewed guidance from LoveVerse.",
  },
];

/** Fast lookup map keyed by slug. */
export const categoryBySlug: Record<string, Category> = Object.fromEntries(
  categories.map((c) => [c.slug, c])
);

export function getCategory(slug: string): Category | undefined {
  return categoryBySlug[slug];
}
