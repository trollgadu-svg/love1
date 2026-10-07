import { notFound } from "next/navigation";
import { proposalIdeas } from "@/data/proposalIdeas";
import type { ProposalIdea } from "@/data/proposalIdeas";
import ProposalIdeasPage from "@/components/proposal/ProposalIdeasPage";
import type { Metadata } from "next";

import Link from "next/link";
import { SmartImage } from "@/components/ui/SmartImage";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { BackToTop } from "@/components/ui/BackToTop";

import { ArrowRight, Heart, Clock, CheckCircle, Star, Shield, User, Calendar, ChevronLeft, ChevronRight, Facebook, MessageCircle, Gift, Quote, BookOpen } from "lucide-react";
import dynamic from "next/dynamic";

const ProposalDestinations = dynamic(() => import("@/components/proposal/ProposalDestinations"), {
  loading: () => <div className="h-48 animate-pulse bg-[#F6EEE7] rounded-xl" />,
});

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  const paths = proposalIdeas.map((proposal) => ({
    slug: proposal.slug,
  }));
  paths.push({ slug: "2" });
  paths.push({ slug: "3" });
  return paths;
}

// Helper to check if slug is a pagination page
function isPaginationPage(slug: string): boolean {
  const pageNum = parseInt(slug, 10);
  return !isNaN(pageNum) && pageNum >= 2 && pageNum <= 3;
}

function getProposalDate(proposal: ProposalIdea): { published: string; modified: string } | null {
  const record = proposal as Record<string, unknown>;
  if (record.datePublished || record.dateModified) {
    return {
      published: (record.datePublished as string) ?? "2026-01-15",
      modified: (record.dateModified as string) ?? "2026-07-11",
    };
  }
  return null;
}

// ── Build-time constants ──────────────────────────────────────────
const BUILD_DATE = "July 17, 2026";
const SITE_URL = "https://www.myloveverse.com";

const PAGINATION_TITLES: Record<number, string> = {
  2: "Romantic Proposal Ideas – Page 2 | LoveVerse",
  3: "Romantic Proposal Ideas – Page 3 | LoveVerse",
};

const PAGINATION_DESCRIPTIONS: Record<number, string> = {
  2: "Discover more romantic proposal ideas on page 2. Explore luxury engagement setups, surprise proposals, and creative ways to pop the question.",
  3: "Browse additional romantic proposal ideas on page 3. Find beach proposals, rooftop engagements, destination proposals, and more inspiration.",
};

const DEFAULT_QUICK_FACTS: Array<{ label: string; value: string }> = [
  { label: "BEST FOR", value: "Romantic Couples" },
  { label: "PLANNING TIME", value: "2-3 Weeks" },
  { label: "BUDGET RANGE", value: "$200 - $10,000+" },
  { label: "DIFFICULTY", value: "Moderate" },
  { label: "PRIVACY LEVEL", value: "Medium-High" },
  { label: "PHOTO READY", value: "★★★★★" },
];

const DEFAULT_PROS_CONS = {
  pros: [
    "Breathtaking natural or architectural backdrop that requires minimal decoration",
    "Versatile — works for intimate elopements or fully styled luxury setups",
    "Natural lighting creates flattering, professional-quality photos",
    "Memorable experience that feels expansive and deeply personal",
    "Adaptable to any budget with DIY or premium vendor options",
  ],
  cons: [
    "Weather-dependent — outdoor settings require a solid backup plan",
    "Privacy can be limited at popular public locations during peak seasons",
    "Logistics may be more complex than indoor venue proposals",
    "Travel and setup costs can add up for remote or luxury destinations",
  ],
};

const DEFAULT_COMPARISON_ROWS = [
  { feature: "Privacy", budget: "Low (public)", mid: "Medium (semi-private)", luxury: "High (private access)", bestValue: "mid" },
  { feature: "Budget", budget: "$200-$500", mid: "$500-$2,000", luxury: "$2,000-$10,000+", bestValue: "budget" },
  { feature: "Difficulty", budget: "Easy (DIY)", mid: "Moderate (partial planner)", luxury: "Complex (full planner)", bestValue: "budget" },
  { feature: "Planning Time", budget: "1-2 weeks", mid: "2-4 weeks", luxury: "4-8 weeks", bestValue: "budget" },
  { feature: "Photography", budget: "Smartphone or 1 photographer", mid: "1-2 photographers", luxury: "Full crew + drone", recommended: "luxury" },
  { feature: "Decor", budget: "Minimal (candles, flowers)", mid: "Moderate (arch, lounge)", luxury: "Full production (floral, lighting, furniture)", recommended: "luxury" },
];

const DEFAULT_LUXURY_TIPS = [
  "Private violinist for the moment you pop the question",
  "Drone photography to capture the full cinematic scene",
  "Luxury picnic setup with champagne and gourmet bites",
  "Private fireworks or sparkler send-off after the yes",
  "Personalized vow books or love letter exchange",
];

const DEFAULT_REFERENCES = [
  { name: "WeddingWire", url: "https://www.weddingwire.com/", description: "Wedding planning marketplace with vendor reviews and proposal planning resources." },
  { name: "The Knot", url: "https://www.theknot.com/", description: "Leading wedding planning platform with proposal ideas and engagement guides." },
  { name: "Brides", url: "https://www.brides.com/", description: "Wedding and engagement publication covering proposal trends and etiquette." },
  { name: "APA Communication Studies", url: "https://www.apa.org/", description: "Research-backed insights on relationship communication and commitment." },
];

const DEFAULT_TOC_ITEMS = [
  { id: "story", label: "Story" },
  { id: "quick-facts", label: "Quick Facts" },
  { id: "perfect-for", label: "Perfect For" },
  { id: "pros-cons", label: "Pros & Cons" },
  { id: "planning-guide", label: "Planning" },
  { id: "comparison", label: "Comparison" },
  { id: "photography-tips", label: "Photography" },
  { id: "luxury-tips", label: "Luxury Tips" },
  { id: "timeline", label: "Timeline" },
  { id: "budget", label: "Budget" },
  { id: "speech", label: "Speech" },
  { id: "faq", label: "FAQ" },
];

const DEFAULT_INTERNAL_LINKS = [
  { href: "/proposal-ideas", label: "Proposal Ideas" },
  { href: "/quotes/love-proposal-quotes", label: "Proposal Quotes" },
  { href: "/love-letters/proposal-love-letters", label: "Proposal Letters" },
  { href: "/gifts/proposal-gifts", label: "Proposal Gifts" },
  { href: "/love-stories", label: "Love Stories" },
  { href: "/quotes/marriage-quotes", label: "Marriage Quotes" },
  { href: "/love-games/love-calculator", label: "Love Calculator" },
  { href: "/love-tools/soulmate-calculator", label: "Soulmate Calculator" },
  { href: "/love-tools/relationship-compatibility-test", label: "Relationship Compatibility Test" },
  { href: "/date-ideas", label: "Date Ideas" },
  { href: "/relationship-advice", label: "Relationship Advice" },
  { href: "/love-letter-generator", label: "Love Letter Generator" },
  // Contextual proposal cluster links
  { href: "/proposal-ideas/birthday-proposal-ideas", label: "Birthday Proposal Ideas" },
  { href: "/proposal-ideas/marriage-proposal-ideas-at-home", label: "Marriage Proposal Ideas" },
  { href: "/proposal-ideas/low-budget-proposal-ideas", label: "Low Budget Proposal Ideas" },
  { href: "/proposal-ideas/proposal-ideas-for-girlfriend", label: "Proposal Ideas for Girlfriend" },
  { href: "/proposal-ideas/simple-proposal-ideas", label: "Simple Proposal Ideas" },
  { href: "/proposal-ideas/beach-proposals", label: "Beach Proposal Ideas" },
];

const DEFAULT_TIMELINE = [
  "Planning Week", "Book Location", "Prepare Decorations", "Sunset Arrival", "Proposal Moment", "Celebrate Together",
];

const DEFAULT_BUDGET_BREAKDOWN: Array<{ label: string; range: string; details?: string }> = [
  { label: "Budget Friendly", range: "$200-$500" },
  { label: "Mid Range", range: "$500-$2000" },
  { label: "Luxury", range: "$2000-$10000+" },
  { label: "Ultra Luxury", range: "$10000+" },
];

const DEFAULT_SPEECH_TABS = [
  { id: "short", label: "Short" },
  { id: "romantic", label: "Romantic" },
  { id: "luxury", label: "Luxury" },
  { id: "emotional", label: "Emotional" },
];

const DEFAULT_PLANNING_STEPS = [
  `Choose a location that feels personal and fitting for your proposal. Look for a setting with natural beauty, privacy and enough space for your setup.`,
  `Book vendors at least 2-3 weeks in advance. Reserve the venue, photographer and any decorators. If outdoors, check weather patterns and have a backup plan.`,
  `Prepare your proposal speech. Write from the heart, focusing on your shared story and why you want to spend your life together.`,
  `Arrange decorations that support the mood without overwhelming it. Focus on one or two details: candles, flowers, fairy lights or a floral arch.`,
  `Plan the timeline. Schedule arrival, the proposal moment and celebration. Allow buffer time for unexpected delays.`,
];

// ── Memoized helpers ──────────────────────────────────────────────
const readingTimeCache = new Map<string, string>();
function calculateReadingTime(text: string): string {
  if (readingTimeCache.has(text)) return readingTimeCache.get(text)!;
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(wordCount / 200));
  const result = `${minutes} min read`;
  if (readingTimeCache.size < 100) readingTimeCache.set(text, result);
  return result;
}

const textContentCache = new Map<string, string>();
function getAllTextContent(proposal: ProposalIdea): string {
  if (textContentCache.has(proposal.slug)) return textContentCache.get(proposal.slug)!;
  const parts = [
    proposal.content,
    proposal.longStory,
    proposal.planningGuide ?? "",
    proposal.photographyGuide ?? "",
    proposal.luxuryExperience ?? "",
    proposal.proposalSpeech?.short ?? "",
    proposal.proposalSpeech?.romantic ?? "",
    proposal.proposalSpeech?.luxury ?? "",
    proposal.proposalSpeech?.emotional ?? "",
    proposal.seoContent ?? "",
    proposal.destinationGuide ?? "",
    proposal.costGuide ?? "",
    proposal.decorationGuide ?? "",
    proposal.mistakesToAvoidGuide ?? "",
    proposal.afterProposalGuide ?? "",
  ];
  const result = parts.join(" ");
  if (textContentCache.size < 200) textContentCache.set(proposal.slug, result);
  return result;
}

// ── Build-time proposal map for O(1) lookups ──────────────────────
const proposalMap = new Map(proposalIdeas.map((p) => [p.slug, p]));

// ── Category slug lookup map ──────────────────────────────────────
const categorySlugMap: Record<string, string[]> = {
  beach: ["sunset-proposal", "boat-proposal", "island-proposal"],
  adventure: ["mountain-proposal", "sunset-proposal", "road-trip-proposal"],
  destination: ["paris-proposal", "santorini-proposal", "maldives-proposal"],
  romantic: ["sunset-proposal", "hot-air-balloon-proposal", "private-dinner-proposal"],
  surprise: ["flash-mob-proposal", "scavenger-hunt-proposal", "hidden-photographer-proposal"],
};

// ── Helper to make image URLs absolute ────────────────────────────
function absoluteUrl(url: string): string {
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `${SITE_URL}${url.startsWith("/") ? "" : "/"}${url}`;
}

// Generate metadata for pagination pages
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  // Check if this is a pagination page
  if (isPaginationPage(slug)) {
    const page = parseInt(slug, 10);
    const baseUrl = `${SITE_URL}/proposal-ideas`;
    const pageUrl = `${baseUrl}/${page}`;

    const title = PAGINATION_TITLES[page] || `Romantic Proposal Ideas – Page ${page} | LoveVerse`;
    const description = PAGINATION_DESCRIPTIONS[page] || `Explore page ${page} of romantic proposal ideas for your engagement.`;

    return {
      metadataBase: new URL(SITE_URL),
      title,
      description,
      alternates: {
        canonical: pageUrl,
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-video-preview": -1,
          "max-snippet": -1,
        },
      },
      openGraph: {
        title,
        description,
        url: pageUrl,
        siteName: "LoveVerse",
        locale: "en_US",
        type: "website",
        images: [
          {
            url: `${SITE_URL}/og/proposal-ideas.jpg`,
            width: 1200,
            height: 630,
            alt: title,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [`${SITE_URL}/og/proposal-ideas.jpg`],
      },
    };
  }

  // O(1) lookup via Map
  const proposal = proposalMap.get(slug);
  if (!proposal) return {};

  const url = `${SITE_URL}/proposal-ideas/${proposal.slug}`;
  // Improved CTR title format
  const seoTitle = `${proposal.title} Proposal Ideas (2026): Planning Guide, Budget & Tips | LoveVerse`;
  const seoDescription = `${proposal.description} Discover planning tips, proposal speeches, budgets, timelines, photography ideas and luxury upgrades for an unforgettable engagement moment.`;
  const proposalDate = getProposalDate(proposal);
  const ogImageUrl = absoluteUrl(proposal.image);

  return {
    title: seoTitle,
    description: seoDescription,
    keywords: [
      proposal.title,
      `${proposal.title} proposal ideas`,
      `${proposal.title} engagement ideas`,
      `${proposal.title} proposal planning`,
      "proposal ideas",
      "romantic proposal ideas",
      "marriage proposal ideas",
      "engagement proposal ideas",
      "luxury proposal ideas",
      "proposal speech ideas",
      "proposal planning guide",
      "proposal decorations",
      "proposal photography",
      "proposal checklist",
      "LoveVerse",
    ],
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    ...(proposalDate?.modified && { other: { "article:modified_time": proposalDate.modified } }),
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      url,
      siteName: "LoveVerse",
      type: "article",
      ...(proposalDate?.modified && { "article:modified_time": proposalDate.modified }),
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: proposal.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: seoDescription,
      images: [ogImageUrl],
    },
  };
}

function getDefaultFaqItems(proposal: ProposalIdea) {
  return [
    {
      question: `What makes a ${proposal.title} romantic?`,
      answer: `A ${proposal.title} proposal pairs a stunning setting with intimate personal touches. The exclusive location amplifies the emotion, making the moment feel both luxurious and deeply personal.`,
    },
    {
      question: `How much does a ${proposal.title} cost?`,
      answer: `Costs range from under $500 (budget-friendly) to $5,000+ (luxury). Mid-range experiences with photography, decorations and catering run $1,000–$3,000. The biggest cost drivers are venue, photographer and decor.`,
    },
    {
      question: `What should I wear for a ${proposal.title}?`,
      answer: `Elegant, weather-appropriate attire that complements the setting. Light layers for outdoors, formal wear for luxury venues. Neutral tones photograph beautifully and keep the focus on the moment.`,
    },
    {
      question: `Can I do a ${proposal.title} on a budget?`,
      answer: `Yes. Focus on the emotional elements — your speech, the location and the ring — instead of expensive add-ons. Use public spaces, DIY decorations and natural lighting to keep costs low.`,
    },
    {
      question: `Do I need a photographer for a ${proposal.title}?`,
      answer: `Highly recommended. A hidden photographer captures genuine reactions and wide shots of the setting. Professional photos preserve the memory and give you quality images for announcements.`,
    },
    {
      question: `What is the best season for a ${proposal.title}?`,
      answer: `Late spring through early fall offers warm weather, longer daylight and reliable conditions. For tropical or indoor settings, any season works with proper planning and weather backups.`,
    },
  ];
}

export default async function ProposalDetailPage({ params }: Props) {
  const { slug } = await params;

  // Check if this is a pagination page
  if (isPaginationPage(slug)) {
    const page = parseInt(slug, 10);
    return <ProposalIdeasPage currentPage={page} />;
  }

  // O(1) lookup via Map
  const proposal = proposalMap.get(slug);

  if (!proposal) {
    notFound();
  }

  const readingTime = calculateReadingTime(getAllTextContent(proposal));
  const proposalDate = getProposalDate(proposal);

  // Entries that ship bespoke pros/cons opt into the page-specific extended
  // sections (setup checklist, decoration, mistakes, alternatives, cost
  // narrative and photography detail). Pages without hand-written content for
  // those sections keep rendering the shared template exactly as before.
  const hasPageSpecificGuide = Boolean(proposal.prosCons);
  const canonicalUrl = `${SITE_URL}/proposal-ideas/${proposal.slug}`;
  const rawShareText = `Planning a ${proposal.title} proposal? Get inspired →`;
  const shareText = encodeURIComponent(rawShareText);
  const shareUrl = encodeURIComponent(canonicalUrl);

  // ── Schema.org Markup (combined into single @graph) ────────────
  const articleSchema: Record<string, unknown> = {
    "@type": "Article",
    headline: `${proposal.title} Proposal Ideas (2026): Planning Guide, Budget & Tips`,
    description: `${proposal.description} Discover planning tips, proposal speeches, budgets, timelines, photography ideas and luxury upgrades for an unforgettable engagement moment.`,
    image: absoluteUrl(proposal.image),
    author: {
      "@type": "Person",
      name: "LoveVerse Editorial Team",
      url: `${SITE_URL}/authors/loveverse-editorial-team`,
      sameAs: `${SITE_URL}/about`,
    },
    publisher: {
      "@type": "Organization",
      name: "LoveVerse",
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
    },
    mainEntityOfPage: canonicalUrl,
  };
  if (proposalDate) {
    articleSchema.datePublished = proposalDate.published;
    articleSchema.dateModified = proposalDate.modified;
  }

  const breadcrumbSchema = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Proposal Ideas", item: `${SITE_URL}/proposal-ideas` },
      { "@type": "ListItem", position: 3, name: `${proposal.title} Proposal Ideas`, item: canonicalUrl },
    ],
  };

  const itemListSchema = {
    "@type": "ItemList",
    name: "Proposal Planning Steps",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Choose Location" },
      { "@type": "ListItem", position: 2, name: "Book Photographer" },
      { "@type": "ListItem", position: 3, name: "Prepare Proposal Speech" },
      { "@type": "ListItem", position: 4, name: "Arrange Decorations" },
      { "@type": "ListItem", position: 5, name: "Plan The Timeline" },
      { "@type": "ListItem", position: 6, name: "Celebrate Together" },
    ],
  };

  const howToStepParagraphs =
    hasPageSpecificGuide && proposal.planningGuide
      ? proposal.planningGuide.split("\n\n").filter((paragraph) => paragraph.trim().length > 0)
      : null;

  const howToSchema = {
    "@type": "HowTo",
    name: `How To Plan A ${proposal.title} Proposal`,
    description: `Step-by-step guide to planning a ${proposal.title} proposal.`,
    step: howToStepParagraphs
      ? howToStepParagraphs.map((paragraph, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          name: paragraph.split(".")[0].trim(),
          text: paragraph,
        }))
      : [
      { "@type": "HowToStep", position: 1, name: "Choose Your Location", text: "Select a setting that feels personal and cinematic." },
      { "@type": "HowToStep", position: 2, name: "Book Vendors", text: "Reserve photographer, decorators and venue 2-3 weeks ahead." },
      { "@type": "HowToStep", position: 3, name: "Prepare Your Speech", text: "Write a heartfelt proposal speech that reflects your story." },
      { "@type": "HowToStep", position: 4, name: "Arrange Decorations", text: "Set up candles, flowers and lighting to create the mood." },
      { "@type": "HowToStep", position: 5, name: "Plan The Timeline", text: "Schedule arrival, golden hour timing and celebration." },
      { "@type": "HowToStep", position: 6, name: "Celebrate Together", text: "End with a toast, dinner or private moment." },
    ],
  };

  const webPageSchema = {
    "@type": "WebPage",
    name: `${proposal.title} Proposal Ideas (2026): Planning Guide, Budget & Tips`,
    description: `${proposal.description} Discover planning tips, proposal speeches, budgets, timelines, photography ideas and luxury upgrades for an unforgettable engagement moment.`,
    url: canonicalUrl,
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["#story-heading", "#planning-guide-heading", "#speech-heading", "#faq-heading"],
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Proposal Ideas", item: `${SITE_URL}/proposal-ideas` },
        { "@type": "ListItem", position: 3, name: `${proposal.title} Proposal Ideas`, item: canonicalUrl },
      ],
    },
    mainEntity: {
      "@type": "Article",
      headline: `${proposal.title} Proposal Ideas (2026): Planning Guide, Budget & Tips`,
      author: {
        "@type": "Person",
        name: "LoveVerse Editorial Team",
        url: `${SITE_URL}/authors/loveverse-editorial-team`,
      },
    },
  };

  const imageObjectSchemas = [
    {
      "@type": "ImageObject",
      contentUrl: absoluteUrl(proposal.image),
      name: `${proposal.title} Proposal Setup`,
      description: `Romantic ${proposal.title} proposal scene with beautiful decor and ambiance.`,
      representativeOfPage: true,
    },
    ...(proposal.gallery.length > 0
      ? proposal.gallery.slice(0, 3).map((img, i) => ({
          "@type": "ImageObject",
          contentUrl: absoluteUrl(img),
          name: `${proposal.title} Proposal Gallery Image ${i + 1}`,
          description: `Beautiful ${proposal.title.toLowerCase()} proposal moment captured in photography.`,
        }))
      : []),
  ];

  const faqItems = proposal.faqs ?? getDefaultFaqItems(proposal);

  const faqSchema = faqItems.length
    ? {
        "@type": "FAQPage",
        mainEntity: faqItems.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      }
    : null;

  // Build the @graph array
  const graphItems: unknown[] = [
    articleSchema,
    breadcrumbSchema,
    itemListSchema,
    howToSchema,
    webPageSchema,
    ...imageObjectSchemas,
  ];
  if (faqSchema) {
    graphItems.push(faqSchema);
  }

  const combinedSchema = {
    "@context": "https://schema.org",
    "@graph": graphItems,
  };

  // ── Data Helpers ───────────────────────────────────────────────
  const storyParagraphs = proposal.longStory?.split("\n\n") ?? [];
  const storySliceEnd = Math.min(storyParagraphs.length, Math.ceil(storyParagraphs.length * 0.8));
  const reducedStoryParagraphs = storyParagraphs.slice(0, storySliceEnd);

  const galleryImages = proposal.gallery.length ? proposal.gallery.slice(0, 4) : [proposal.image, proposal.image, proposal.image, proposal.image];

  const proposalTimeline = proposal.timeline ?? DEFAULT_TIMELINE;

  const budgetBreakdown = proposal.budgetBreakdown ?? DEFAULT_BUDGET_BREAKDOWN;

  const planningSteps = proposal.planningGuide
    ? proposal.planningGuide.split("\n\n").filter((p) => p.trim().length > 0)
    : DEFAULT_PLANNING_STEPS;

  const proposalSpeech = proposal.proposalSpeech ?? {
    short: `Start with the moment you first knew this was the person you wanted to spend your life with. Mention the details that prove you were paying attention — the way they laugh, the support they give and the small routines that mean the most. Then ask them to marry you. Keep it honest, sincere and grounded in your shared story.`,
    romantic: `Begin by naming the small ordinary moments that became extraordinary because of them — long walks, late-night talks, the way your world became softer over time. Describe how this setting mirrors the way your love feels: warm and constant.`,
    luxury: `Begin with the care that went into planning the evening: selecting the perfect location, the flowers, the vendors who helped make this feel effortless. Speak about how this beauty honors the life you want to build together.`,
    emotional: `Start with a memory that shaped you — a challenge you faced, the first time you said "I love you," or the way they were there when you needed them most. Describe how those moments made you certain that your lives are better together.`,
  };

  const speechTabs = DEFAULT_SPEECH_TABS.map((tab) => ({
    ...tab,
    text: proposalSpeech[tab.id as keyof typeof proposalSpeech],
  }));

  // ── Related Proposals (same category) ──────────────────────────
  const relatedProposals = proposalIdeas
    .filter((item) => item.slug !== proposal.slug && item.category === proposal.category)
    .slice(0, 6);

  // ── People Also Explore (deterministic ordering) ───────────────
  const peopleAlsoExplore = proposalIdeas
    .filter((item) => item.slug !== proposal.slug)
    .sort((a, b) => {
      if (a.category === proposal.category && b.category !== proposal.category) return -1;
      if (a.category !== proposal.category && b.category === proposal.category) return 1;
      return a.title.localeCompare(b.title);
    })
    .slice(0, 8);

  // ── Previous / Next Navigation ─────────────────────────────────
  const currentIndex = proposalIdeas.findIndex((item) => item.slug === proposal.slug);
  const prevProposal = currentIndex > 0 ? proposalIdeas[currentIndex - 1] : null;
  const nextProposal = currentIndex < proposalIdeas.length - 1 ? proposalIdeas[currentIndex + 1] : null;

  // ── Quick Facts ────────────────────────────────────────────────
  const quickFacts = proposal.quickFacts ?? DEFAULT_QUICK_FACTS.map((f) => ({
    ...f,
    value: f.label === "BEST FOR" ? (proposal.perfectFor?.split(",")[0]?.trim() ?? "Romantic Couples") : f.value,
  }));

  // ── Pros & Cons ────────────────────────────────────────────────
  const prosCons = proposal.prosCons ?? DEFAULT_PROS_CONS;

  // ── Comparison Table ───────────────────────────────────────────
  const comparisonRows = proposal.comparisonRows ?? DEFAULT_COMPARISON_ROWS;

  // ── Luxury Tips ────────────────────────────────────────────────
  const luxuryTips = proposal.luxuryUpgrades ?? DEFAULT_LUXURY_TIPS;

  const budgetHighlights = proposal.budgetHighlights;

  // ── References ────────────────────────────────────────────────
  const references = DEFAULT_REFERENCES;

  // ── TOC ────────────────────────────────────────────────────────
  const tocItems = hasPageSpecificGuide
    ? DEFAULT_TOC_ITEMS.flatMap((item) => {
        const additions: Record<string, { id: string; label: string }> = {
          "planning-guide": { id: "checklist", label: "Checklist" },
          budget: { id: "mistakes", label: "Mistakes" },
          "photography-tips": { id: "decoration", label: "Decoration" },
          faq: { id: "alternatives", label: "Alternatives" },
        };
        const addition = additions[item.id];
        return addition ? [item, addition] : [item];
      })
    : DEFAULT_TOC_ITEMS;

  // ── Internal Links Ecosystem ───────────────────────────────────
  const internalLinks = DEFAULT_INTERNAL_LINKS;

  // ── Category-Specific "You May Also Like" ────────────────────
  const categoryKey = Object.keys(categorySlugMap).find((key) =>
    proposal.category.toLowerCase().includes(key)
  );
  const categorySlugs = categoryKey ? categorySlugMap[categoryKey] : [];

  const youMayAlsoLike = proposalIdeas
    .filter((item) => categorySlugs.includes(item.slug) && item.slug !== proposal.slug)
    .slice(0, 4);

  return (
    <section className="bg-[#FFFDF9] pt-[120px] pb-32" aria-labelledby="page-heading">
      {/* Scroll progress indicator */}
      <ScrollProgress />

      {/* Back to top button */}
      <BackToTop />

      {/* Single combined JSON-LD @graph block */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(combinedSchema) }}
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* ===== VISIBLE BREADCRUMBS ===== */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-2 text-[12px] text-[#4a4a4a]/50">
            <li>
              <Link href="/" className="transition-colors duration-200 hover:text-[#B76E79]">Home</Link>
            </li>
            <li aria-hidden="true" className="text-[#4a4a4a]/30">/</li>
            <li>
              <Link href="/proposal-ideas" className="transition-colors duration-200 hover:text-[#B76E79]">Proposal Ideas</Link>
            </li>
            <li aria-hidden="true" className="text-[#4a4a4a]/30">/</li>
            <li className="text-[#B76E79] font-medium truncate max-w-[200px]" aria-current="page">
              {proposal.title}
            </li>
          </ol>
        </nav>

        {/* ===== HERO (reduced mobile height: 280px) ===== */}
        <div className="relative h-[280px] sm:h-[400px] lg:h-[460px] overflow-hidden bg-[#F6EEE7]" aria-labelledby="hero-heading">
          <SmartImage
            src={proposal.image}
            alt={`${proposal.title} proposal setup with romantic decor`}
            fill
            className="object-cover"
            priority
            variant="hero"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-[#171717]/20 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center px-6 sm:px-8 max-w-[800px]">
              {/* Authority badge above H1 */}
              <div className="mb-3 flex flex-wrap items-center justify-center gap-3 text-[11px] text-white/60">
                <span className="inline-flex items-center gap-1">
                  <Star size={12} className="text-yellow-400 fill-yellow-400" aria-hidden="true" />
                  <Star size={12} className="text-yellow-400 fill-yellow-400" aria-hidden="true" />
                  <Star size={12} className="text-yellow-400 fill-yellow-400" aria-hidden="true" />
                  <Star size={12} className="text-yellow-400 fill-yellow-400" aria-hidden="true" />
                  <Star size={12} className="text-yellow-400 fill-yellow-400" aria-hidden="true" />
                  <span className="ml-1">Trusted by couples</span>
                </span>
                <span className="text-white/30" aria-hidden="true">|</span>
                <span>200+ Proposal Ideas</span>
                <span className="text-white/30" aria-hidden="true">|</span>
                <span>Updated 2026</span>
              </div>
              <div className="inline-flex items-center gap-2 border border-white/20 rounded-full px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/60">
                <Heart size={10} aria-hidden="true" />
                LoveVerse Editorial Premium
              </div>
              <h1 id="hero-heading" className="font-['Playfair_Display'] mt-5 text-[30px] sm:text-[42px] lg:text-[52px] font-bold leading-[1.05] tracking-[-0.02em] text-white">
                {proposal.title} Proposal Ideas
              </h1>
              <p className="font-['Poppins'] mt-3 max-w-[600px] mx-auto text-[14px] leading-[1.7] text-white/50">
                {proposal.content}
              </p>
              {/* CTA near hero */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/proposal-ideas"
                  className="inline-flex items-center gap-2 border-b border-white/30 pb-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/70 transition-colors duration-300 hover:text-[#B76E79] hover:border-[#B76E79]"
                >
                  Browse All Ideas
                  <ArrowRight size={11} aria-hidden="true" />
                </Link>
                <Link
                  href="/gifts/proposal-gifts"
                  className="inline-flex items-center gap-2 border-b border-white/30 pb-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/70 transition-colors duration-300 hover:text-[#B76E79] hover:border-[#B76E79]"
                >
                  Proposal Gifts
                  <ArrowRight size={11} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ===== AUTHOR BOX ===== */}
        <div className="mt-8 flex flex-wrap items-center gap-6 border-b border-[#171717]/10 pb-6">
          <div className="flex items-center gap-3">
            <Link href="/authors/loveverse-editorial-team" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#B76E79]/10 transition-colors hover:bg-[#B76E79]/20">
              <User size={16} className="text-[#B76E79]" aria-hidden="true" />
            </Link>
            <div>
              <Link href="/authors/loveverse-editorial-team" className="text-[12px] font-semibold text-[#171717] hover:text-[#B76E79] transition-colors">
                LoveVerse Editorial Team
              </Link>
              <p className="text-[10px] text-[#4a4a4a]/50">Relationship & Proposal Experts</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-[11px] text-[#4a4a4a]/50">
            {proposalDate && (
              <span className="flex items-center gap-1.5">
                <Calendar size={12} aria-hidden="true" />
                Updated: {new Date(proposalDate.modified).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <Clock size={12} aria-hidden="true" />
              {readingTime}
            </span>
            <span className="flex items-center gap-1.5">
              <Shield size={12} aria-hidden="true" />
              Editorial
            </span>
          </div>
          {/* Share Buttons */}
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4a4a4a]/40 mr-1">Share</span>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1877F2]/10 text-[#1877F2] transition-all hover:bg-[#1877F2]/20"
              aria-label="Share on Facebook"
            >
              <Facebook size={14} />
            </a>
            <a
              href={`https://pinterest.com/pin/create/button/?url=${shareUrl}&description=${shareText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E60023]/10 text-[#E60023] transition-all hover:bg-[#E60023]/20"
              aria-label="Pin on Pinterest"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.936 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.768 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/></svg>
            </a>
            <a
              href={`https://wa.me/?text=${shareText}%20${shareUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366]/10 text-[#25D366] transition-all hover:bg-[#25D366]/20"
              aria-label="Share on WhatsApp"
            >
              <MessageCircle size={14} />
            </a>
            <a
              href={`https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#000]/10 text-[#000] transition-all hover:bg-[#000]/20"
              aria-label="Share on X"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
          </div>
        </div>

        {/* ===== LAYOUT: TOC SIDEBAR + CONTENT ===== */}
        <div className="mt-10 flex gap-12 lg:gap-20">
          {/* TOC SIDEBAR - Desktop only */}
          <aside className="hidden lg:block w-[200px] shrink-0" aria-label="Table of contents">
            <div className="sticky top-28 space-y-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#B76E79]/50 pb-4">
                On this page
              </p>
              {tocItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="block py-2 text-[12px] font-medium text-[#171717]/40 transition-colors duration-200 hover:text-[#B76E79] border-l-2 border-transparent hover:border-[#B76E79] pl-4"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Sticky CTA - Desktop */}
            <div className="sticky top-[400px] mt-8 space-y-3 border-t border-[#B76E79]/10 pt-6">
              <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#B76E79]/50 pb-1">Quick Links</p>
              <Link
                href="/proposal-ideas"
                className="flex items-center gap-2 rounded-lg border border-[#B76E79]/20 px-4 py-2.5 text-[11px] font-medium text-[#171717] transition-all hover:border-[#B76E79]/40 hover:bg-[#B76E79]/5"
              >
                <Heart size={13} className="text-[#B76E79]" />
                Plan Proposal
              </Link>
              <Link
                href="/quotes/love-proposal-quotes"
                className="flex items-center gap-2 rounded-lg border border-[#B76E79]/20 px-4 py-2.5 text-[11px] font-medium text-[#171717] transition-all hover:border-[#B76E79]/40 hover:bg-[#B76E79]/5"
              >
                <Quote size={13} className="text-[#B76E79]" />
                Proposal Quotes
              </Link>
              <Link
                href="/gifts/proposal-gifts"
                className="flex items-center gap-2 rounded-lg border border-[#B76E79]/20 px-4 py-2.5 text-[11px] font-medium text-[#171717] transition-all hover:border-[#B76E79]/40 hover:bg-[#B76E79]/5"
              >
                <Gift size={13} className="text-[#B76E79]" />
                Proposal Gifts
              </Link>
            </div>
          </aside>

          {/* MAIN CONTENT */}
          <div className="flex-1 min-w-0 max-w-[820px]">

            {/* ===== STORY SECTION with Drop Cap ===== */}
            <section id="story" aria-labelledby="story-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                The Story
              </p>
              <h2 id="story-heading" className="sr-only">The story behind {proposal.title}</h2>
              <div className="mt-6 space-y-6 text-[17px] leading-[1.95] text-[#4a4a4a] drop-cap">
                {reducedStoryParagraphs.length > 0 ? (
                  reducedStoryParagraphs.slice(0, 2).map((paragraph, index) => (
                    <p key={index}>
                      {index === 1 && (
                        <>
                          {paragraph}{" "}
                          <Link href="/love-stories" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">
                            Read real love stories
                          </Link>{" "}
                          from couples who planned their perfect moment.
                        </>
                      )}
                      {index !== 1 && paragraph}
                    </p>
                  ))
                ) : (
                  <p>
                    {proposal.description}{" "}
                    <Link href="/quotes/love-proposal-quotes" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">
                      Explore proposal quotes
                    </Link>{" "}
                    for speech inspiration.
                  </p>
                )}
              </div>

              {/* PULL QUOTE */}
              <blockquote className="font-['Playfair_Display'] mt-14 text-[28px] sm:text-[36px] lg:text-[42px] font-bold italic leading-[1.2] tracking-[-0.02em] text-[#B76E79] text-center max-w-[640px] mx-auto">
                &ldquo;Luxury is not extravagance. Luxury is thoughtfulness.&rdquo;
              </blockquote>

              {reducedStoryParagraphs.slice(2, 4).map((paragraph, index) => (
                <p key={index + 2} className="mt-8 text-[17px] leading-[1.95] text-[#4a4a4a]">
                  {index === 0 && (
                    <>
                      {paragraph}{" "}
                      <Link href="/love-letters/proposal-love-letters" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">
                        Browse our proposal letter collection
                      </Link>{" "}
                      to complement your speech with a written keepsake.
                    </>
                  )}
                  {index !== 0 && paragraph}
                </p>
              ))}
            </section>

            {/* ===== LARGE IMAGE BREAK (lazy loaded) ===== */}
            <div className="mt-16 h-[400px] sm:h-[500px] lg:h-[550px] overflow-hidden bg-[#F6EEE7]">
              <SmartImage
                src={galleryImages[1] ?? proposal.image}
                alt={`${proposal.title} proposal scene with romantic ambiance`}
                className="h-full w-full object-cover"
                aspectRatio="16/9"
                loading="lazy"
              />
            </div>

            {/* ===== QUICK FACTS ===== */}
            <section id="quick-facts" className="mt-16" aria-labelledby="quick-facts-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Quick Facts
              </p>
              <h2 id="quick-facts-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Everything you need to know
              </h2>

              <div className="mt-10 border-t border-b border-[#171717]/10 py-8 space-y-6">
                {quickFacts.map((fact) => (
                  <div key={fact.label} className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B76E79]/60">{fact.label}</span>
                    <span className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">{fact.value}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* ===== PERFECT FOR ===== */}
            <section id="perfect-for" className="mt-16" aria-labelledby="perfect-for-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Perfect For
              </p>
              <h2 id="perfect-for-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Who will love this proposal
              </h2>
              <div className="mt-8 rounded-xl border border-[#B76E79]/20 bg-[#B76E79]/5 p-8">
                <p className="text-[16px] leading-[1.9] text-[#4a4a4a]">
                  {proposal.perfectFor ?? `This proposal is perfect for couples who value ${proposal.category.toLowerCase()} settings and want an intimate, memorable engagement experience.`}{" "}
                  <Link href="/date-ideas" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">
                    Browse our date ideas
                  </Link>{" "}
                  for more romantic inspiration.
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {(proposal.setupIdeas ?? []).slice(0, 4).map((idea, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle size={16} className="mt-0.5 shrink-0 text-[#B76E79]" aria-hidden="true" />
                      <span className="text-[14px] leading-[1.6] text-[#4a4a4a]">{idea}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ===== PROS & CONS ===== */}
            <section id="pros-cons" className="mt-16" aria-labelledby="pros-cons-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Pros & Cons
              </p>
              <h2 id="pros-cons-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                What to consider before choosing this
              </h2>
              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="flex items-center gap-2 text-[14px] font-semibold uppercase tracking-[0.2em] text-green-700">
                    <CheckCircle size={14} aria-hidden="true" /> Pros
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {prosCons.pros.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-[14px] leading-[1.7] text-[#4a4a4a]">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-green-500" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="flex items-center gap-2 text-[14px] font-semibold uppercase tracking-[0.2em] text-red-700">
                    <span className="text-[16px]" aria-hidden="true">&#10005;</span> Cons
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {prosCons.cons.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-[14px] leading-[1.7] text-[#4a4a4a]">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* ===== EDITORIAL GALLERY (lazy loaded images) ===== */}
            <section className="mt-16" aria-label="Proposal photo gallery">
              <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
                <div className="relative h-[500px] overflow-hidden bg-[#F6EEE7]">
                  <SmartImage
                    src={galleryImages[0]}
                    alt={`${proposal.title} proposal main scene`}
                    className="object-cover"
                    aspectRatio="4/3"
                    sizes="(min-width: 1024px) 600px, 100vw"
                    loading="lazy"
                  />
                </div>
                <div className="grid gap-4">
                  <div className="relative h-[240px] overflow-hidden bg-[#F6EEE7]">
                    <SmartImage
                      src={galleryImages[2] ?? galleryImages[0]}
                      alt={`${proposal.title} proposal detail view`}
                      className="object-cover"
                      aspectRatio="4/3"
                      sizes="(min-width: 1024px) 300px, 100vw"
                      loading="lazy"
                    />
                  </div>
                  <div className="relative h-[240px] overflow-hidden bg-[#F6EEE7]">
                    <SmartImage
                      src={galleryImages[3] ?? galleryImages[0]}
                      alt={`${proposal.title} proposal celebration moment`}
                      className="object-cover"
                      aspectRatio="4/3"
                      sizes="(min-width: 1024px) 300px, 100vw"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* ===== PLANNING GUIDE ===== */}
            <section id="planning-guide" className="mt-20" aria-labelledby="planning-guide-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Expert Planning Guide
              </p>
              <h2 id="planning-guide-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                How to plan a {proposal.title}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                Planning a memorable {proposal.title.toLowerCase()} requires thoughtful preparation. Below is a step-by-step guide to help you create the perfect moment.{" "}
                <Link href="/relationship-advice" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">
                  Need relationship guidance
                </Link>
                ? We have Practical advice to help strengthen your bond before the big moment.
              </p>
              <div className="mt-8 space-y-10">
                {planningSteps.map((step, index) => (
                  <div key={index} className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                    <div className="flex items-start gap-5">
                      <span className="font-['Playfair_Display'] text-[24px] font-bold text-[#B76E79] leading-none shrink-0 w-10">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="text-[16px] font-bold text-[#171717] mb-2">
                          Step {index + 1}: {step.split(".")[0]}
                        </h3>
                        <p className="text-[14px] leading-[1.8] text-[#4a4a4a]">{step}</p>
                        {!hasPageSpecificGuide && (
                          <ul className="mt-3 space-y-1.5">
                            <li className="flex items-start gap-2 text-[13px] text-[#4a4a4a]">
                              <CheckCircle size={14} className="mt-0.5 shrink-0 text-[#B76E79]" aria-hidden="true" />
                              <span>Checklist item for this step</span>
                            </li>
                            <li className="flex items-start gap-2 text-[13px] text-[#4a4a4a]">
                              <CheckCircle size={14} className="mt-0.5 shrink-0 text-[#B76E79]" aria-hidden="true" />
                              <span>Verify all details before proceeding</span>
                            </li>
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {/* Inline contextual link */}
              <p className="mt-6 text-[15px] leading-[1.8] text-[#4a4a4a]">
                If you are still choosing the perfect location,{" "}
                <Link href="/date-ideas" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">
                  browse our Date Ideas guide
                </Link>{" "}
                for more romantic settings.
              </p>
            </section>

            {/* ===== SETUP CHECKLIST ===== */}
            {hasPageSpecificGuide && proposal.proposalChecklist && proposal.proposalChecklist.length > 0 && (
              <section id="checklist" className="mt-20" aria-labelledby="checklist-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Setup Checklist
                </p>
                <h2 id="checklist-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Everything to confirm before the moment
                </h2>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {proposal.proposalChecklist.map((item, index) => (
                    <div key={index} className="flex items-start gap-3 rounded-lg border border-[#B76E79]/10 bg-[#FFF9F5] p-4">
                      <CheckCircle size={16} className="mt-0.5 shrink-0 text-[#B76E79]" aria-hidden="true" />
                      <span className="text-[14px] leading-[1.6] text-[#4a4a4a]">{item}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* ===== COMPARISON TABLE ===== */}
            <section id="comparison" className="mt-20" aria-labelledby="comparison-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Compare Options
              </p>
              <h2 id="comparison-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                {proposal.title} proposal comparison
              </h2>
              <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                See how different budget levels compare across key factors. Use this table to decide which approach fits your vision and resources.{" "}
                <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#B76E79]">
                  ★ Recommended &nbsp;|&nbsp; 💰 Best Value &nbsp;|&nbsp; ✦ Luxury Pick
                </span>
              </p>
              <div className="mt-8 overflow-x-auto">
                <table className="w-full min-w-[500px] border-collapse text-left text-[14px]">
                  <caption className="sr-only">Budget comparison table for {proposal.title} proposals</caption>
                  <thead>
                    <tr className="border-b-2 border-[#B76E79]/20">
                      <th className="py-4 pr-4 font-semibold text-[#171717]">Feature</th>
                      <th className="py-4 px-4 font-semibold text-[#171717]">Budget</th>
                      <th className="py-4 px-4 font-semibold text-[#171717]">Mid-Range</th>
                      <th className="py-4 px-4 font-semibold text-[#171717]">Luxury</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonRows.map((row) => (
                      <tr key={row.feature} className="border-b border-[#171717]/10">
                        <td className="py-4 pr-4 font-medium text-[#171717]">{row.feature}</td>
                        <td className={`py-4 px-4 text-[#4a4a4a] ${row.bestValue === "budget" ? "bg-[#FFF9F5] font-semibold" : ""}`}>
                          {row.bestValue === "budget" && <span className="mr-1.5 text-[11px]" aria-label="Best Value">💰</span>}
                          {row.budget}
                        </td>
                        <td className={`py-4 px-4 text-[#4a4a4a] ${row.bestValue === "mid" ? "bg-[#FFF9F5] font-semibold" : ""}`}>
                          {row.bestValue === "mid" && <span className="mr-1.5 text-[11px]" aria-label="Best Value">💰</span>}
                          {row.mid}
                        </td>
                        <td className={`py-4 px-4 text-[#4a4a4a] ${row.recommended === "luxury" ? "bg-[#FFF0F3] font-semibold" : ""}`}>
                          {row.recommended === "luxury" && <span className="mr-1.5 text-[11px]" aria-label="Luxury Pick">✦</span>}
                          {row.bestValue === "luxury" && <span className="mr-1.5 text-[11px]" aria-label="Best Value">&#128176;</span>}
                          {row.luxury}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* ===== PHOTOGRAPHY TIPS ===== */}
            <section id="photography-tips" className="mt-20" aria-labelledby="photography-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Photography
              </p>
              <h2 id="photography-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Photography Tips For {proposal.title}
              </h2>
              <div className="mt-8 space-y-6 text-[16px] leading-[1.95] text-[#4a4a4a]">
                {hasPageSpecificGuide ? (
                  <>
                    {(proposal.photographyGuide ?? "")
                      .split("\n\n")
                      .filter((paragraph) => paragraph.trim().length > 0)
                      .map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                      ))}
                    {(proposal.photographyIdeas?.length ?? 0) > 0 && (
                      <ul className="grid gap-2 sm:grid-cols-2">
                        {proposal.photographyIdeas!.map((idea, index) => (
                          <li key={index} className="flex items-start gap-2 text-[15px] leading-[1.7] text-[#4a4a4a]">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B76E79]" aria-hidden="true" />
                            {idea}
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <>
                <p>
                  Capturing a {proposal.title} proposal requires a photographer who understands both the setting and the emotional stakes. Wide shots showcase the scale and beauty of the location — the horizon, the open sky, the surrounding landscape — while close-ups of the ring reveal, the reaction and the embrace afterward make the gallery feel personal.
                </p>
                <p>
                  Position yourselves so the sun is behind or to the side of the photographer for a soft, even glow. Avoid harsh midday sun. If proposing in the evening, subtle artificial lighting — string lights, candles or a small LED panel — keeps the subjects well-lit without overpowering the natural ambiance.
                </p>
                <p>
                  For unique engagement photos,{" "}
                  <Link href="/love-stories" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">
                    browse our real love stories
                  </Link>{" "}
                  for photography inspiration from actual couples.
                </p>
                  </>
                )}
              </div>
            </section>

            {/* ===== DECORATION & SETUP ===== */}
            {hasPageSpecificGuide && proposal.decorationGuide && (
              <section id="decoration" className="mt-20" aria-labelledby="decoration-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Decoration &amp; Setup
                </p>
                <h2 id="decoration-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Styling the setting
                </h2>
                <div className="mt-8 space-y-6 text-[16px] leading-[1.95] text-[#4a4a4a]">
                  {proposal.decorationGuide
                    .split("\n\n")
                    .filter((paragraph) => paragraph.trim().length > 0)
                    .map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                </div>
              </section>
            )}

            {/* ===== LUXURY TIPS ===== */}
            <section id="luxury-tips" className="mt-20" aria-labelledby="luxury-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Luxury Experience
              </p>
              <h2 id="luxury-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Premium details that elevate the moment
              </h2>
              <div className="mt-10 space-y-6">
                {luxuryTips.map((tip, index) => (
                  <div key={index} className="flex items-start gap-4 border-b border-[#171717]/5 pb-5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#B76E79]/10 text-[12px] font-bold text-[#B76E79]">
                      {index + 1}
                    </span>
                    <p className="text-[15px] leading-[1.7] text-[#4a4a4a]">{tip}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ===== TIMELINE ===== */}
            <section id="timeline" className="mt-20" aria-labelledby="timeline-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Timeline
              </p>
              <h2 id="timeline-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                The perfect proposal sequence
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                A well-structured timeline ensures every moment unfolds naturally. Before you begin,{" "}
                <Link href="/gifts/proposal-gifts" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">
                  explore our Proposal Gifts collection
                </Link>{" "}
                to find a meaningful token to present after the proposal.
              </p>
              <div className="mt-10 space-y-0">
                {proposalTimeline.map((step, index) => (
                  <div key={step} className="flex items-start gap-6 border-l-2 border-[#B76E79]/20 pb-8 pl-8 relative last:pb-0">
                    <div className="absolute left-[-9px] top-0 h-4 w-4 rounded-full bg-[#B76E79]" aria-hidden="true" />
                    <span className="font-['Playfair_Display'] text-[14px] font-bold text-[#B76E79] shrink-0 w-8">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[16px] font-medium text-[#171717]">{step}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ===== BUDGET ===== */}
            <section id="budget" className="mt-20" aria-labelledby="budget-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Budget Guide
              </p>
              <h2 id="budget-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Planning for every style
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                Your budget should reflect what matters most to you as a couple.{" "}
                <Link href="/love-tools/soulmate-calculator" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">
                  Use our Soulmate Calculator
                </Link>{" "}
                to celebrate your connection, then plan a proposal that fits your finances.
              </p>
              <div className="mt-10 space-y-4">
                {budgetBreakdown.map((item) => (
                  <div key={item.label} className="border-b border-[#171717]/10 py-5">
                    <div className="flex items-center justify-between">
                      <span className="text-[14px] font-medium text-[#4a4a4a]">{item.label}</span>
                      <span className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">{item.range}</span>
                    </div>
                    {hasPageSpecificGuide && item.details ? (
                      <p className="mt-1.5 max-w-[600px] text-[13px] leading-[1.6] text-[#4a4a4a]/80">{item.details}</p>
                    ) : null}
                  </div>
                ))}
              </div>
              {hasPageSpecificGuide && proposal.costGuide && (
                <div className="mt-8 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  {proposal.costGuide
                    .split("\n\n")
                    .filter((paragraph) => paragraph.trim().length > 0)
                    .map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                </div>
              )}
              {/* Budget tips */}
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-[#B76E79]/20 bg-[#FFF9F5] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/60">✓ Average Cost</p>
                  <p className="mt-1 text-[16px] font-bold text-[#171717]">{budgetHighlights?.average ?? "$1,500–$3,000"}</p>
                </div>
                <div className="rounded-lg border border-[#B76E79]/20 bg-[#FFF9F5] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/60">💰 Save Money Tip</p>
                  <p className="mt-1 text-[13px] leading-[1.5] text-[#4a4a4a]">{budgetHighlights?.saving ?? "Book on weekdays and off-peak seasons for 30–50% savings on venues and photographers."}</p>
                </div>
                <div className="rounded-lg border border-[#B76E79]/20 bg-[#FFF9F5] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/60">✦ Luxury Upgrade</p>
                  <p className="mt-1 text-[13px] leading-[1.5] text-[#4a4a4a]">{budgetHighlights?.luxury ?? "Add a private violinist and drone photo coverage for an unforgettable premium experience."}</p>
                </div>
              </div>
            </section>

            {/* ===== MISTAKES TO AVOID ===== */}
            {hasPageSpecificGuide && proposal.commonMistakes && proposal.commonMistakes.length > 0 && (
              <section id="mistakes" className="mt-20" aria-labelledby="mistakes-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Mistakes to Avoid
                </p>
                <h2 id="mistakes-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Small errors that can derail the moment
                </h2>
                <div className="mt-8 space-y-4">
                  {proposal.commonMistakes.map((item, index) => (
                    <div key={index} className="flex items-start gap-4 border-b border-[#B76E79]/10 pb-4">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#B76E79]/10 text-[12px] font-bold text-[#B76E79]">
                        {index + 1}
                      </span>
                      <p className="text-[15px] leading-[1.7] text-[#4a4a4a]">{item}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* ===== SPEECH ===== */}
            <section id="speech" className="mt-20" aria-labelledby="speech-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Proposal Speech
              </p>
              <h2 id="speech-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Marriage Proposal Speech Examples For A {proposal.title}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                Before practicing your speech, read our{" "}
                <Link href="/quotes/love-proposal-quotes" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">Proposal Quotes collection</Link>{" "}
                for inspiration. If you are unsure what to say, our{" "}
                <Link href="/love-letter-generator" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">Love Letter Generator</Link>{" "}
                can help you craft something personal. After the proposal, celebrate with thoughtful{" "}
                <Link href="/gifts/proposal-gifts" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">Proposal Gifts</Link>{" "}
                to make the day even more memorable.
              </p>
              <div className="mt-10 space-y-4">
                {speechTabs.map((tab) => (
                  <details key={tab.id} className="group border-b border-[#171717]/10 pb-4">
                    <summary className="flex cursor-pointer items-center justify-between py-3 text-[14px] font-semibold uppercase tracking-[0.2em] text-[#B76E79] marker:hidden">
                      {tab.label}
                      <span className="text-[20px] text-[#B76E79]/40 transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
                    </summary>
                    <div className="mt-4 text-[15px] leading-[1.9] text-[#4a4a4a]">
                      {tab.text}
                    </div>
                  </details>
                ))}
              </div>
              {/* CTA after speech */}
              <div className="mt-8 rounded-xl border border-[#B76E79]/20 bg-[#FFF9F5] p-6">
                <p className="text-[14px] leading-[1.8] text-[#4a4a4a]">
                  <strong>Need the perfect words?</strong> Explore our{" "}
                  <Link href="/quotes/love-proposal-quotes" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">proposal quotes</Link> and{" "}
                  <Link href="/love-letters/proposal-love-letters" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">proposal letters</Link> for more inspiration, or use our{" "}
                  <Link href="/love-letter-generator" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">love letter generator</Link> to craft something unique.
                </p>
              </div>
            </section>

            {/* ===== RESEARCH METHODOLOGY (EEAT) ===== */}
            <section id="research-methodology" className="mt-20" aria-labelledby="methodology-heading">
              <div className="border-t border-[#171717]/10 pt-16">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Research Methodology
                </p>
                <h2 id="methodology-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  How we research and recommend
                </h2>
              </div>
              <div className="mt-8 rounded-xl border border-[#B76E79]/20 bg-[#FFF9F5] p-8">
                <div className="flex items-start gap-4">
                  <BookOpen size={24} className="shrink-0 text-[#B76E79] mt-1" aria-hidden="true" />
                  <div className="space-y-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                    <p>
                      Every proposal guide on LoveVerse is built on a rigorous research process. Our editorial team follows these steps to ensure accuracy, relevance and trustworthiness:
                    </p>
                    <ol className="list-decimal pl-5 space-y-2">
                      <li><strong>Expert consultation</strong> — We interview wedding planners, relationship counselors and event designers to gather professional insights on proposal planning, budgeting and execution.</li>
                      <li><strong>Real couple validation</strong> — We collect feedback and stories from couples who have used our guides, incorporating their real-world experiences into our recommendations.</li>
                      <li><strong>Market analysis</strong> — We analyze current pricing, vendor availability and seasonal trends across multiple destinations and budget levels to provide accurate cost estimates.</li>
                      <li><strong>Cross-referencing</strong> — All data points are cross-checked against industry sources including WeddingWire, The Knot, Brides and APA research publications.</li>
                      <li><strong>Regular updates</strong> — Our content is reviewed quarterly and updated to reflect changes in pricing, trends, vendor availability and best practices.</li>
                    </ol>
                    <p className="text-[13px] text-[#4a4a4a]/60">
                      This methodology ensures that every recommendation you read is backed by genuine expertise, not sponsored content or guesswork.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* ===== FAQ ===== */}
            <section id="faq" className="mt-20" aria-labelledby="faq-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Frequently Asked Questions
              </p>
              <h2 id="faq-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Everything couples ask before they pop the question
              </h2>
              <div className="mt-10 space-y-4">
                {faqItems.map((faq) => (
                  <details key={faq.question} className="group border-b border-[#171717]/10 pb-4">
                    <summary className="flex cursor-pointer items-center justify-between py-3 text-[16px] font-medium text-[#171717] marker:hidden">
                      {faq.question}
                      <span className="text-[20px] text-[#B76E79]/40 transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
                    </summary>
                    <div className="mt-2 text-[15px] leading-[1.9] text-[#4a4a4a]">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </section>

            {/* ===== ALTERNATIVES & RELATED ===== */}
            {hasPageSpecificGuide &&
              ((proposal.comparisonIdeas?.length ?? 0) > 0 || (proposal.destinationLinks?.length ?? 0) > 0) && (
              <section id="alternatives" className="mt-20" aria-labelledby="alternatives-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Alternatives &amp; Related Ideas
                </p>
                <h2 id="alternatives-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Other ways to plan this moment
                </h2>
                {(proposal.comparisonIdeas?.length ?? 0) > 0 && (
                  <ul className="mt-8 space-y-3">
                    {proposal.comparisonIdeas!.map((idea, index) => (
                      <li key={index} className="flex items-start gap-3 text-[15px] leading-[1.7] text-[#4a4a4a]">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B76E79]" aria-hidden="true" />
                        {idea}
                      </li>
                    ))}
                  </ul>
                )}
                {(proposal.destinationLinks?.length ?? 0) > 0 && (
                  <div className="mt-8 flex flex-wrap gap-3">
                    {proposal.destinationLinks!.map((link, index) => (
                      <Link
                        key={index}
                        href={link.href}
                        className="rounded-full border border-[#B76E79]/25 px-4 py-2 text-[13px] font-medium text-[#B76E79] transition-colors hover:bg-[#B76E79]/10"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* ===== BEST ROMANTIC DESTINATIONS ===== */}
            <ProposalDestinations category={proposal.category} />

            {/* ===== WHY TRUST LOVEVERSE ===== */}
            <section className="mt-20" aria-labelledby="trust-heading">
              <div className="border-t border-[#171717]/10 pt-16">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Why Trust LoveVerse
                </p>
                <h2 id="trust-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Our commitment to quality
                </h2>
              </div>
              <div className="mt-10 grid gap-6 sm:grid-cols-3">
                <div className="rounded-xl border border-[#171717]/10 p-6">
                  <Shield size={24} className="text-[#B76E79]" aria-hidden="true" />
                  <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Editorially Reviewed Content</h3>
                  <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                    Every proposal guide is researched and reviewed by relationship experts and wedding planners to ensure accuracy and actionable advice.
                  </p>
                </div>
                <div className="rounded-xl border border-[#171717]/10 p-6">
                  <Star size={24} className="text-[#B76E79]" aria-hidden="true" />
                  <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">200+ Curated Ideas</h3>
                  <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                    Our library of 200+ proposal ideas spans every style, budget and destination, each vetted for quality and romantic impact.
                  </p>
                </div>
                <div className="rounded-xl border border-[#171717]/10 p-6">
                  <Heart size={24} className="text-[#B76E79]" aria-hidden="true" />
                  <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Real Couple Stories</h3>
                  <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                    We feature real love stories and testimonials from couples who used our guides, so you can plan with confidence and inspiration.
                  </p>
                </div>
              </div>
              {/* Editorial process paragraph */}
              <div className="mt-8 rounded-xl border border-[#171717]/10 bg-[#FFF9F5] p-6">
                <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
                  <strong>Our editorial process:</strong> Every proposal guide on LoveVerse is researched, written and fact-checked by our editorial team. We consult wedding planners, relationship experts and real couples to ensure our advice is accurate, actionable and up to date. Our content is reviewed regularly and updated as trends, prices and best practices evolve. We do not accept payment for positive coverage — every recommendation is based on genuine research and expertise.
                </p>
              </div>
              {/* Editorial review line */}
              <div className="mt-6 flex items-center gap-2 text-[12px] text-[#4a4a4a]/50">
                <Shield size={12} aria-hidden="true" />
                <span>Last reviewed by <Link href="/authors/loveverse-editorial-team" className="text-[#B76E79] hover:underline">LoveVerse Editorial Team</Link> — {BUILD_DATE}</span>
              </div>
            </section>

            {/* ===== SOURCES & REFERENCES ===== */}
            <section id="references" className="mt-20" aria-labelledby="references-heading">
              <div className="border-t border-[#171717]/10 pt-16">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Sources & References
                </p>
                <h2 id="references-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Where our research comes from
                </h2>
                <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  We cite industry-leading sources to ensure every piece of advice is accurate, current and trustworthy.
                </p>
              </div>
              <div className="mt-8 space-y-4">
                {references.map((ref) => (
                  <div key={ref.name} className="rounded-lg border border-[#171717]/10 p-5">
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-['Playfair_Display'] text-[18px] font-bold text-[#B76E79] hover:underline"
                    >
                      {ref.name}
                    </a>
                    <span className="text-[11px] text-[#4a4a4a]/40 ml-2">(external)</span>
                    <p className="mt-1 text-[13px] leading-[1.6] text-[#4a4a4a]">{ref.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ===== YOU MAY ALSO LIKE ===== */}
            {youMayAlsoLike.length > 0 && (
              <section id="you-may-also-like" className="mt-20" aria-labelledby="you-may-also-like-heading">
                <div className="border-t border-[#171717]/10 pt-16">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                    You May Also Like
                  </p>
                  <h2 id="you-may-also-like-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                    More {proposal.category.replace("Proposal", "").trim()} proposal ideas
                  </h2>
                </div>
                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {youMayAlsoLike.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/proposal-ideas/${item.slug}`}
                      className="group block"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-[#F6EEE7]">
                        <SmartImage
                          src={item.image}
                          alt={`${item.title} proposal idea`}
                          className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                          width={400}
                          height={300}
                          loading="lazy"
                        />
                      </div>
                      <div className="mt-4">
                        <h3 className="font-['Playfair_Display'] text-[17px] font-bold leading-[1.2] text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-[12px] leading-[1.6] text-[#4a4a4a]/60 line-clamp-2">
                          {item.content}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* ===== PEOPLE ALSO EXPLORE ===== */}
            <section className="mt-20" aria-labelledby="explore-heading">
              <div className="border-t border-[#171717]/10 pt-16">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  People Also Explore
                </p>
                <h2 id="explore-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  More proposal ideas you might love
                </h2>
              </div>
              <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {peopleAlsoExplore.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/proposal-ideas/${item.slug}`}
                    className="group block"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-[#F6EEE7]">
                      <SmartImage
                        src={item.image}
                        alt={`${item.title} proposal idea`}
                        className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                        width={400}
                        height={300}
                        loading="lazy"
                      />
                    </div>
                    <div className="mt-4">
                      <h3 className="font-['Playfair_Display'] text-[17px] font-bold leading-[1.2] text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[12px] leading-[1.6] text-[#4a4a4a]/60 line-clamp-2">
                        {item.content}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* ===== PREVIOUS / NEXT NAVIGATION ===== */}
            <nav className="mt-20 border-t border-[#171717]/10 pt-12" aria-label="Proposal navigation">
              <div className="grid gap-6 sm:grid-cols-2">
                {prevProposal ? (
                  <Link
                    href={`/proposal-ideas/${prevProposal.slug}`}
                    className="group flex items-center gap-4 rounded-xl border border-[#171717]/10 p-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                  >
                    <ChevronLeft size={18} className="shrink-0 text-[#B76E79]/40 transition-colors duration-300 group-hover:text-[#B76E79]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4a4a4a]/40">Previous</p>
                      <p className="mt-1 text-[14px] font-medium text-[#171717] truncate transition-colors duration-300 group-hover:text-[#B76E79]">
                        {prevProposal.title}
                      </p>
                    </div>
                  </Link>
                ) : (
                  <div />
                )}
                {nextProposal ? (
                  <Link
                    href={`/proposal-ideas/${nextProposal.slug}`}
                    className="group flex items-center gap-4 rounded-xl border border-[#171717]/10 p-5 text-right transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5 sm:text-right"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4a4a4a]/40">Next</p>
                      <p className="mt-1 text-[14px] font-medium text-[#171717] truncate transition-colors duration-300 group-hover:text-[#B76E79]">
                        {nextProposal.title}
                      </p>
                    </div>
                    <ChevronRight size={18} className="shrink-0 text-[#B76E79]/40 transition-colors duration-300 group-hover:text-[#B76E79]" aria-hidden="true" />
                  </Link>
                ) : (
                  <div />
                )}
              </div>
            </nav>

            {/* ===== INTERNAL LINKS ECOSYSTEM ===== */}
            <section className="mt-20" aria-labelledby="internal-links-heading">
              <div className="border-t border-[#171717]/10 pt-16">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Explore LoveVerse
                </p>
                <h2 id="internal-links-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Plan Your Perfect Love Story
                </h2>
                <p className="mt-4 text-[16px] leading-[1.8] text-[#4a4a4a] max-w-[600px]">
                  Discover more inspiration across our proposal and gift ecosystem to plan the perfect romantic experience.
                </p>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {internalLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                  >
                    <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">
                      {link.label}
                    </span>
                    <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </section>

            {/* ===== RELATED ARTICLES ===== */}
            <section id="related-articles" className="mt-20" aria-labelledby="related-heading">
              <div className="border-t border-[#171717]/10 pt-16">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  More Inspiration
                </p>
                <h2 id="related-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Related Proposal Ideas
                </h2>
              </div>

              <div className="mt-12 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
                {relatedProposals.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/proposal-ideas/${item.slug}`}
                    className="group block"
                  >
                    <div className="aspect-[4/5] overflow-hidden bg-[#F6EEE7]">
                      <SmartImage
                        src={item.image}
                        alt={`${item.title} proposal idea`}
                        className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                        width={400}
                        height={500}
                        loading="lazy"
                      />
                    </div>
                    <div className="mt-5 space-y-2">
                      <h3 className="font-['Playfair_Display'] text-[20px] font-bold leading-[1.15] tracking-[-0.02em] text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">
                        {item.title}
                      </h3>
                      <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.15em] text-[#B76E79]/50">
                        <Clock size={11} aria-hidden="true" />
                        <span>{calculateReadingTime(getAllTextContent(item))}</span>
                      </div>
                      <div className="inline-flex items-center gap-2 pt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717]/30 transition-colors duration-300 group-hover:text-[#B76E79]">
                        Read Story
                        <ArrowRight size={11} aria-hidden="true" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

          </div>
        </div>

        {/* ===== LUXURY CTA (FOOTER) ===== */}
        <section className="mt-32 relative overflow-hidden bg-[#171717] -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8" aria-labelledby="footer-cta-heading">
          <div className="absolute inset-0 bg-gradient-to-br from-[#B76E79]/10 via-transparent to-[#5D2333]/20" />
          <div className="absolute top-[-200px] right-[-200px] w-[500px] h-[500px] rounded-full bg-[#B76E79]/5 blur-[120px]" />
          <div className="absolute bottom-[-200px] left-[-200px] w-[500px] h-[500px] rounded-full bg-[#5D2333]/10 blur-[120px]" />

          <div className="relative z-10 py-24 sm:py-32 lg:py-40 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
              Create Your Story
            </p>
            <h2 id="footer-cta-heading" className="font-['Playfair_Display'] mt-8 text-[36px] sm:text-[52px] lg:text-[72px] font-bold leading-[0.95] tracking-[-0.03em] text-white">
              Ready To Create
              <span className="block italic text-[#B76E79]">Your Perfect Proposal?</span>
            </h2>
            <p className="font-['Poppins'] mt-6 text-[16px] leading-[1.8] text-white/50 max-w-[520px] mx-auto">
              Explore 200+ luxury proposal experiences, curated for modern couples who believe in extraordinary love stories.
            </p>
            <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/proposal-ideas"
                className="inline-flex items-center gap-3 border-b-2 border-[#B76E79] pb-2 text-[13px] font-semibold uppercase tracking-[0.25em] text-white transition-colors duration-300 hover:text-[#B76E79]"
              >
                Explore Ideas
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link
                href="/love-stories"
                className="inline-flex items-center gap-3 border-b-2 border-white/20 pb-2 text-[13px] font-semibold uppercase tracking-[0.25em] text-white/50 transition-colors duration-300 hover:text-[#B76E79] hover:border-[#B76E79]"
              >
                Read Love Stories
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

      </div>
    </section>
  );
}