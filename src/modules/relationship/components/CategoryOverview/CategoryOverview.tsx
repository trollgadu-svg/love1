interface CategoryOverviewProps {
  categorySlug?: string;
  title: string;
  description: string;
  topics?: string[];
}

const CATEGORY_OVERVIEWS: Record<string, { definition: string; whyMatters: string; whoShouldRead: string; whatLearn: string; topics: string[] }> = {
  "red-flags": {
    definition: "Relationship red flags are recurring patterns of behaviour that signal an unhealthy, manipulative or unsafe dynamic. The term borrows from literal warning flags — signs to slow down and pay attention.",
    whyMatters: "Recognising red flags early protects your emotional wellbeing, self-esteem, and physical safety. Unhealthy patterns rarely improve on their own — they usually intensify once a relationship becomes more serious.",
    whoShouldRead: "Anyone who wants to build healthier relationships, recognise warning signs early, or understand what constitutes a red flag versus a one-off mistake.",
    whatLearn: "The 15 most important red flags to watch for, how to distinguish patterns from isolated incidents, and exactly what to do when you notice concerns in your relationship.",
    topics: ["Controlling behaviour", "Constant criticism", "Dishonesty", "Boundary violations", "Love bombing", "Isolation", "Blame shifting", "Extreme jealousy"],
  },
  "green-flags": {
    definition: "Green flags are the signs of a healthy, secure and emotionally safe relationship — consistent honesty, respect for boundaries, emotional safety, accountability, and the freedom to be fully yourself.",
    whyMatters: "Knowing what healthy looks like is just as important as recognising red flags. Without a clear picture of green flags, it's easy to mistake chaos for chemistry and calm for boredom.",
    whoShouldRead: "Anyone dating, in a relationship, or recovering from unhealthy patterns who wants to recognise and cultivate the behaviours that create lasting love.",
    whatLearn: "The 12 most important green flags, why emotional safety is the foundation of healthy love, and how to actively cultivate green flags in your relationship.",
    topics: ["Respecting boundaries", "Emotional safety", "Accountability", "Repair after conflict", "Supporting growth", "Consistent honesty"],
  },
  "communication": {
    definition: "Communication in relationships is the practice of expressing needs, feelings, and thoughts clearly while listening with empathy and without defensiveness.",
    whyMatters: "Communication is the single most important skill for relationship success. Most conflicts aren't about the issue — they're about how the issue is communicated.",
    whoShouldRead: "Couples who argue too much, struggle to express needs, or want to deepen emotional connection through better communication.",
    whatLearn: "research-informed frameworks for active listening, non-violent communication, conflict resolution, and expressing needs without fear of retaliation.",
    topics: ["Active listening", "Non-violent communication", "Expressing needs", "Conflict de-escalation", "Emotional validation", "Repair attempts"],
  },
  "trust": {
    definition: "Trust is the confident reliance on a partner's honesty, reliability, and goodwill. It is the foundation every lasting relationship is built on.",
    whyMatters: "Without trust, intimacy cannot grow. Trust determines whether you feel safe enough to be vulnerable, which is essential for deep connection.",
    whoShouldRead: "Anyone looking to build trust in a new relationship, rebuild it after a breach, or strengthen the foundation of a long-term partnership.",
    whatLearn: "How trust is built and broken, the step-by-step process to rebuild it after betrayal, and the daily practices that maintain strong trust.",
    topics: ["Building trust", "Rebuilding after betrayal", "Transparency", "Consistency", "Accountability", "Emotional safety"],
  },
  "dating-tips": {
    definition: "Dating advice covers the skills, strategies, and mindsets that help people navigate modern dating with confidence, clarity, and genuine connection.",
    whyMatters: "Modern dating is more complex than ever. Knowing how to communicate interest, spot incompatibilities early, and build a real connection saves time and emotional energy.",
    whoShouldRead: "Singles navigating the modern dating world, from first messages to defining the relationship.",
    whatLearn: "How to approach dating with confidence, spot red and green flags early, communicate effectively, and build a foundation for a lasting relationship.",
    topics: ["First dates", "Texting etiquette", "Reading compatibility", "Defining the relationship", "Dating burnout", "Confidence"],
  },
  "breakups": {
    definition: "Breakup advice provides compassionate, practical guidance for ending relationships and healing afterward with self-respect and emotional wellbeing.",
    whyMatters: "Breakups are one of life's most painful experiences. Having a roadmap for healing helps you move through grief with less suffering and more self-compassion.",
    whoShouldRead: "Anyone going through a breakup, considering ending a relationship, or supporting a loved one through a separation.",
    whatLearn: "How to end a relationship with kindness, navigate the stages of grief, rebuild your identity post-breakup, and know when you're ready to date again.",
    topics: ["Ending with compassion", "The grieving process", "No contact", "Self-rediscovery", "Healing timeline", "When to date again"],
  },
  "long-distance": {
    definition: "Long distance relationship advice provides strategies for maintaining emotional intimacy, trust, and connection across physical distance.",
    whyMatters: "Millions of couples navigate long-distance relationships. With the right tools and mindset, they can be just as strong — and sometimes stronger — than geographically close relationships.",
    whoShouldRead: "Couples in or considering a long-distance relationship who want practical strategies to stay connected and close.",
    whatLearn: "Communication rituals, trust-building practices, intimacy strategies, and how to plan for closing the distance gap.",
    topics: ["Communication schedules", "Virtual date ideas", "Trust across distance", "Managing jealousy", "Planning visits", "Closing the distance"],
  },
  "marriage": {
    definition: "Marriage advice helps couples nurture a thriving partnership through every season — from newlyweds navigating shared life to long-term couples deepening their bond.",
    whyMatters: "Marriage is one of life's most important relationships. Investing in your marriage with intention and skill protects against divorce and creates lasting fulfillment.",
    whoShouldRead: "Engaged couples, newlyweds, and long-married partners who want to strengthen their relationship and navigate challenges together.",
    whatLearn: "How to maintain romance, navigate conflict, keep communication open, and grow together through life's transitions.",
    topics: ["First year of marriage", "Keeping romance alive", "Navigating conflict", "Financial harmony", "Parenting as a team", "Empty nest transition"],
  },
  "emotional-intimacy": {
    definition: "Emotional intimacy is the feeling of closeness, safety, and deep connection that comes from sharing your inner world with a partner and being received with empathy.",
    whyMatters: "Emotional intimacy is the foundation of a fulfilling relationship. Without it, relationships feel hollow even if everything else looks good on paper.",
    whoShouldRead: "Anyone who wants to deepen their emotional connection with a partner or understand why they feel distant despite being physically close.",
    whatLearn: "How to build emotional safety, practice vulnerability, give and receive empathy, and create rituals that deepen connection over time.",
    topics: ["Vulnerability", "Emotional safety", "Deep listening", "Sharing feelings", "Empathy practices", "Connection rituals"],
  },
  "self-love": {
    definition: "Self love is the practice of valuing your own wellbeing, setting healthy boundaries, and building the self-worth that makes healthy love possible.",
    whyMatters: "The relationship you have with yourself sets the standard for every other relationship. Self love is not selfish — it's the foundation of healthy love.",
    whoShouldRead: "Anyone who struggles with low self-worth, people-pleasing, or constantly putting others' needs before their own.",
    whatLearn: "How to build genuine self-worth, set and maintain boundaries, practice self-compassion, and recognise when a relationship serves or diminishes you.",
    topics: ["Self-worth", "Boundaries", "Self-compassion", "Letting go of people-pleasing", "Inner critic", "Self-care practices"],
  },
  "first-relationships": {
    definition: "First relationship advice provides a gentle, judgement-free roadmap for navigating your very first romantic relationship with confidence and self-respect.",
    whyMatters: "Your first relationship sets patterns for how you approach love. Getting good guidance early helps you build a foundation of healthy relationship habits.",
    whoShouldRead: "Teens and young adults in their first relationship, or anyone who feels they missed learning the basics of healthy relating.",
    whatLearn: "What to expect, how to communicate, set boundaries, handle disagreements, and know when a relationship is healthy or not.",
    topics: ["What to expect", "Communicating feelings", "Setting boundaries", "Handling disagreements", " peer pressure", "Knowing your worth"],
  },
  "attachment-styles": {
    definition: "Attachment styles are patterns of how we connect in relationships, shaped by early life experiences — secure, anxious, avoidant, and fearful-avoidant.",
    whyMatters: "Understanding your attachment style is one of the most powerful ways to transform your relationships. It explains why you react the way you do and how to move toward security.",
    whoShouldRead: "Anyone who wants to understand their relationship patterns, why they attract certain partners, or how to develop a more secure way of loving.",
    whatLearn: "The four attachment styles, how they develop, how they show up in relationships, and practical steps to move toward secure attachment.",
    topics: ["Secure attachment", "Anxious attachment", "Avoidant attachment", "Fearful-avoidant", "Earned security", "Attachment healing"],
  },
  "boundaries": {
    definition: "Boundaries are the limits and guidelines you set to protect your emotional, physical, and mental wellbeing in relationships.",
    whyMatters: "Healthy boundaries are essential for self-respect and relationship health. Without them, resentment builds, individuality erodes, and codependency thrives.",
    whoShouldRead: "Anyone who struggles to say no, feels responsible for others' feelings, or wants to create healthier dynamics in their relationships.",
    whatLearn: "What healthy boundaries look like, how to set them with clarity and compassion, and how to hold them without guilt when they're tested.",
    topics: ["Types of boundaries", "How to say no", "Communicating limits", "Holding boundaries", "Boundary violations", "Codependency"],
  },
  "conflict-resolution": {
    definition: "Conflict resolution in relationships is the practice of turning disagreements into understanding using fair, respectful communication frameworks.",
    whyMatters: "Every couple disagrees. The difference between relationships that thrive and those that fail is not the absence of conflict — it's how conflict is handled.",
    whoShouldRead: "Couples who argue frequently, struggle to resolve disagreements, or want to learn how to fight fair and strengthen their bond through conflict.",
    whatLearn: "Proven frameworks for fair fighting, de-escalation techniques, how to repair after conflict, and how to turn arguments into opportunities for deeper understanding.",
    topics: ["Fair fighting rules", "De-escalation", "Time-outs", "Repair attempts", "The four horsemen", "Apology languages"],
  },
  "family-relationships": {
    definition: "Family relationship advice helps couples navigate in-laws, blended families, and extended family dynamics while protecting their primary partnership.",
    whyMatters: "Family dynamics are one of the most common sources of relationship stress. Learning to navigate them protects your partnership while maintaining important family bonds.",
    whoShouldRead: "Couples navigating in-law relationships, blended family challenges, or cultural/family expectations that affect their partnership.",
    whatLearn: "How to set boundaries with family, present a united front with your partner, navigate holidays and traditions, and handle family conflict constructively.",
    topics: ["In-law relationships", "Blended families", "United front", "Family boundaries", "Holiday planning", "Cultural differences"],
  },
};

export function CategoryOverview({ categorySlug, title, description, topics }: CategoryOverviewProps) {
  const slug = categorySlug ?? title.toLowerCase().replace(/\s+/g, "-").replace(/&/g, "and");
  const data = CATEGORY_OVERVIEWS[slug];

  if (!data) return <section className="mb-12 rounded-xl border border-white/10 p-6">
    <h2 className="mb-3 text-2xl font-bold text-white">About {title}</h2>
    <p className="leading-7 text-slate-300">{description}</p>
    <p className="mt-3 leading-7 text-slate-300">Choose a guide below that matches your situation. Start with one practical step, then revisit what worked for both of you.</p>
  </section>;

  const displayTopics = topics || data.topics;

  return (
    <div className="mb-16 sm:mb-20">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-1 h-6 bg-gradient-to-b from-rose-400 to-purple-400 rounded-full" />
        <h2 className="text-2xl sm:text-3xl font-bold text-white">What Is {title}?</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Definition */}
        <div className="rounded-xl border border-white/5 bg-white/[0.02] p-6">
          <h3 className="text-lg font-semibold text-white mb-2">Definition</h3>
          <p className="text-white/50 leading-relaxed">{data.definition}</p>
        </div>

        {/* Why It Matters */}
        <div className="rounded-xl border border-white/5 bg-white/[0.02] p-6">
          <h3 className="text-lg font-semibold text-white mb-2">Why It Matters</h3>
          <p className="text-white/50 leading-relaxed">{data.whyMatters}</p>
        </div>

        {/* Who Should Read */}
        <div className="rounded-xl border border-white/5 bg-white/[0.02] p-6">
          <h3 className="text-lg font-semibold text-white mb-2">Who Is This For?</h3>
          <p className="text-white/50 leading-relaxed">{data.whoShouldRead}</p>
        </div>

        {/* What You'll Learn */}
        <div className="rounded-xl border border-white/5 bg-white/[0.02] p-6">
          <h3 className="text-lg font-semibold text-white mb-2">What You Will Learn</h3>
          <p className="text-white/50 leading-relaxed">{data.whatLearn}</p>
        </div>
      </div>

      {/* Key Topics */}
      <div className="rounded-xl border border-white/5 bg-white/[0.02] p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Key Topics</h3>
        <div className="flex flex-wrap gap-2">
          {displayTopics.map((topic) => (
            <span key={topic} className="px-3 py-1.5 rounded-full border border-white/5 bg-white/[0.03] text-sm text-white/40">
              {topic}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export { CATEGORY_OVERVIEWS };
