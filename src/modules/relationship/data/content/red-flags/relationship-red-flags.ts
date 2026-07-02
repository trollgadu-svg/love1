/**
 * LoveVerse - Relationship Advice Hub
 * Pillar article: "Relationship Red Flags"
 */

import type { Article } from "../../../types";
import { HUB_OG_IMAGE } from "../../../constants";
import { getAuthor } from "../../authors";
import { getCategory } from "../../categories";

function category(slug: string) {
  const cat = getCategory(slug);
  if (!cat) throw new Error(`[relationship] Unknown category slug: "${slug}"`);
  return cat;
}

const article: Article = {
  id: "relationship-red-flags",
  slug: "relationship-red-flags",
  title: "Relationship Red Flags: 15 Warning Signs You Should Never Ignore",
  subtitle:
    "A therapist-backed guide to spotting unhealthy patterns early - and knowing what to do next.",
  excerpt:
    "Relationship red flags are early warning signs of unhealthy, manipulative or unsafe behaviour. Learn the 15 most important red flags, why they matter, and exactly what to do when you notice them.",
  category: category("red-flags"),
  author: getAuthor("dr-elena-rivera"),
  publishedAt: "2026-01-12",
  updatedAt: "2026-03-02",
  readingTime: 0,
  featuredImage:
    "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782841093/resized_dollar-gill-SvY5FMKdBCk-unsplash_srr1sk.webp",
  images: [],
  tags: [
    "red flags",
    "toxic relationships",
    "warning signs",
    "relationship advice",
    "emotional safety",
  ],
  relatedArticles: ["green-flags-healthy-relationship", "rebuilding-trust-after-betrayal"],
  factChecked: true,
  factCheckedBy: "LoveVerse Relationship Editorial Team",
  references: [
    {
      id: "ref-gottman",
      title: "The Four Horsemen: Criticism, Contempt, Defensiveness, Stonewalling",
      url: "https://www.gottman.com/blog/the-four-horsemen-recognizing-criticism-contempt-defensiveness-and-stonewalling/",
      source: "The Gottman Institute",
      publishedAt: "2024-01-01",
    },
  ],
  content: {
    quickAnswer: {
      question: "What are the biggest relationship red flags?",
      answer:
        "The biggest relationship red flags are controlling behaviour, constant criticism or contempt, dishonesty, disrespecting boundaries, and any form of emotional or physical abuse. A single concerning moment is not always a red flag - but a repeated pattern that makes you feel anxious, small, or unsafe is.",
      detailedAnswer:
        "Red flags are patterns, not one-off mistakes. Pay attention to how you feel over time: healthy love feels calm and secure, while red-flag dynamics keep you anxious, walking on eggshells, or doubting yourself. Trust that feeling and act on patterns, not promises.",
    },
    keyTakeaways: [
      "Red flags are repeated patterns, not isolated mistakes.",
      "Controlling behaviour, contempt, and dishonesty are among the most serious.",
      "Your nervous system often notices a red flag before your mind does.",
      "Boundaries are the fastest way to test whether a red flag will change.",
      "If you ever feel unsafe, prioritise safety over the relationship.",
    ],
    sections: [
      {
        id: "what-are-red-flags",
        title: "What Are Relationship Red Flags?",
        content:
          "A relationship red flag is a recurring behaviour or pattern that signals an unhealthy, disrespectful, or unsafe dynamic. The term borrows from the literal warning flag used to signal danger - a sign to slow down and pay attention.\n\nThe key word is **pattern**. Everyone has off days and says the wrong thing occasionally. A red flag is different: it repeats, it tends to escalate, and it consistently leaves you feeling worse about yourself or the relationship.",
        example:
          "A partner who forgets one plan is human. A partner who repeatedly cancels, blames you for being upset, and then accuses you of being needy is showing a red flag pattern.",
      },
      {
        id: "why-red-flags-matter",
        title: "Why Red Flags Matter",
        content:
          "Red flags matter because unhealthy patterns rarely improve on their own - they usually intensify once a relationship becomes more serious. Recognising them early protects your emotional wellbeing, your self-esteem, and sometimes your physical safety.\n\nNoticing a red flag is not about labelling your partner a bad person. It is about being honest with yourself so you can set a boundary, ask for change, or step away before the cost becomes much higher.",
        callout: {
          id: "callout-pattern",
          type: "important",
          title: "One moment vs. a pattern",
          content:
            "Ask yourself: has this happened once, or is it a recurring pattern? Patterns predict the future far more reliably than apologies do.",
        },
      },
      {
        id: "the-15-red-flags",
        title: "15 Relationship Red Flags to Watch For",
        content:
          "These are the warning signs therapists see most often. Notice how many show up as a consistent pattern rather than a single incident.",
        subsections: [
          {
            id: "controlling-behaviour",
            title: "1. Controlling behaviour",
            content:
              "Dictating who you see, what you wear, or how you spend money. Control often disguises itself as care (\"I just worry about you\") but steadily shrinks your independence.",
          },
          {
            id: "constant-criticism",
            title: "2. Constant criticism and contempt",
            content:
              "Frequent put-downs, sarcasm, eye-rolling, or being made to feel stupid. The Gottman Institute identifies contempt as the single biggest predictor of relationship breakdown.",
          },
          {
            id: "dishonesty",
            title: "3. Dishonesty and broken trust",
            content:
              "Repeated lies, hidden behaviour, or a story that keeps changing. Trust cannot grow on shifting ground.",
          },
          {
            id: "boundary-disrespect",
            title: "4. Disrespecting your boundaries",
            content:
              "Pushing past a clear \"no,\" guilt-tripping you, or treating your limits as a negotiation. Healthy partners respect boundaries even when they are disappointed by them.",
          },
          {
            id: "love-bombing",
            title: "5. Love bombing followed by withdrawal",
            content:
              "Overwhelming affection early on, then sudden coldness used to keep you off balance. Intensity is not the same as intimacy.",
          },
          {
            id: "isolation",
            title: "6. Isolating you from friends and family",
            content:
              "Subtly discouraging your other relationships until your world revolves only around them.",
          },
          {
            id: "blame-shifting",
            title: "7. Never taking responsibility",
            content:
              "Everything is always your fault or someone else's. Accountability is the foundation of repair.",
          },
          {
            id: "jealousy",
            title: "8. Extreme jealousy and possessiveness",
            content:
              "Accusations, snooping, or monitoring your phone. Jealousy framed as love is still control.",
          },
        ],
      },
      {
        id: "what-to-do",
        title: "What to Do When You Notice a Red Flag",
        content:
          "Noticing a red flag is the hard part - acting on it calmly is the skill. Here is a practical, step-by-step approach.\n\nFirst, name the pattern to yourself clearly. Second, set a specific boundary and watch how your partner responds to it. Third, give it a realistic timeframe - change is shown over weeks, not promised in a single conversation. Finally, be honest about whether you feel safer or more anxious over time.",
        warning: {
          id: "warning-safety",
          type: "danger",
          title: "If you ever feel unsafe",
          content:
            "If a red flag involves any form of physical intimidation, threats, or abuse, your safety comes first. Reach out to a trusted person or a local domestic-abuse helpline. You do not have to handle it alone.",
        },
      },
    ],
    expertTips: [
      {
        id: "tip-trust-pattern",
        title: "Trust the pattern, not the apology",
        content:
          "Apologies are easy; changed behaviour over time is the only reliable evidence. Watch what someone does across several weeks, not what they promise in a single emotional conversation.",
        authorName: "Dr. Elena Rivera",
        authorCredentials: "PhD in Clinical Psychology - LMFT",
      },
    ],
    tables: [
      {
        id: "table-flag-comparison",
        caption: "Red flag vs. green flag at a glance",
        headers: ["Situation", "Red Flag Response", "Green Flag Response"],
        rows: [
          ["You set a boundary", "Guilt-trips or ignores it", "Respects it, even if disappointed"],
          ["A conflict arises", "Blames, attacks, or stonewalls", "Stays curious and repairs"],
          ["You spend time with friends", "Acts jealous or controlling", "Encourages your other relationships"],
          ["They make a mistake", "Denies and shifts blame", "Takes responsibility and adjusts"],
        ],
      },
    ],
    faqs: [
      {
        id: "faq-1",
        question: "What is the most dangerous relationship red flag?",
        answer:
          "Any form of abuse - physical, emotional, sexual or financial - is the most serious red flag and always warrants prioritising your safety. After abuse, contempt and controlling behaviour are the strongest predictors of long-term harm.",
      },
      {
        id: "faq-2",
        question: "Can a relationship with red flags be fixed?",
        answer:
          "Some red flags can improve with genuine accountability, professional support, and consistent changed behaviour over time. Others - especially abuse - are not a couples-work problem and require prioritising your safety. The deciding factor is whether your partner takes real responsibility and changes, not just apologises.",
      },
      {
        id: "faq-3",
        question: "Am I overreacting to a red flag?",
        answer:
          "If you find yourself constantly questioning whether you are overreacting, that self-doubt is itself worth noticing. Healthy relationships rarely leave you chronically anxious or unsure of yourself. Trust the pattern and how you feel over time.",
      },
      {
        id: "faq-4",
        question: "How early can red flags appear?",
        answer:
          "Red flags can appear within the first few dates - love bombing, disrespecting small boundaries, or speaking with contempt about exes are common early signals. Early patterns tend to intensify, so take them seriously.",
      },
    ],
    summary:
      "Relationship red flags are recurring patterns - not isolated mistakes - that signal an unhealthy or unsafe dynamic. The most serious include abuse, contempt, control and dishonesty. Trust the pattern over the apology, set clear boundaries to test for real change, and always prioritise your safety if you feel unsafe.",
    checklist: [
      { id: "c1", text: "Identify whether the behaviour is a one-off or a repeated pattern", checked: false },
      { id: "c2", text: "Notice how you consistently feel after spending time together", checked: false },
      { id: "c3", text: "Set one clear, specific boundary", checked: false },
      { id: "c4", text: "Give changed behaviour a realistic timeframe to show up", checked: false },
      { id: "c5", text: "Reach out for support if you ever feel unsafe", checked: false },
    ],
  },
  seo: {
    title: "Relationship Red Flags: 15 Warning Signs You Should Never Ignore (2026)",
    description:
      "Discover the 15 biggest relationship red flags, why they matter, and exactly what to do when you spot them - therapist-backed advice from LoveVerse.",
    canonical: "https://myloveverse.com/relationship-advice/red-flags/relationship-red-flags",
    ogImage: HUB_OG_IMAGE,
    ogImageAlt: "Relationship red flags warning signs guide",
    keywords: [
      "relationship red flags",
      "warning signs in a relationship",
      "toxic relationship signs",
      "red flags in dating",
      "unhealthy relationship signs",
    ],
    schemaType: "Article",
  },
};

export default article;
