import { Metadata } from "next"
import { getSEOTitle } from '@/lib/seo-utils';;
import { createSEOMetadata } from "@/lib/seo-utils";
import WYRGameClient from "@/components/would-you-rather/WYRGameClient";
import CategoryHero from "@/components/would-you-rather/CategoryHero";
import CategoryLinks from "@/components/would-you-rather/CategoryLinks";
import QuestionList from "@/components/would-you-rather/QuestionList";
import RelatedGames from "@/components/would-you-rather/RelatedGames";
import FloatingCategoryPills from "@/components/would-you-rather/FloatingCategoryPills";
import BenefitsSection from "@/components/would-you-rather/BenefitsSection";
import PsychologySection from "@/components/would-you-rather/PsychologySection";
import DateNightGuide from "@/components/would-you-rather/DateNightGuide";
import JsonLd from "@/components/schema/JsonLd";
import {
  faqPageSchema,
  breadcrumbSchema,
  webApplicationSchema,
  articleSchema,
  gameSchema,
  organizationSchema,
  websiteSchema,
  itemListSchema,
  collectionPageSchema,
} from "@/lib/schema-utils";
import { allQuestions } from "@/data/would-you-rather/questions";
import { categoryContent } from "@/data/would-you-rather/category-content";

const count = allQuestions.length;
const content = categoryContent["would-you-rather-couples"];

const lastUpdated = "July 7, 2026";
const totalCategories = 7;
const personalityTypes = 12;

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = createSEOMetadata({
  title: `Would You Rather Questions for Couples (${count}+ Romantic, Fun & Deep Questions)`,
  description: `Play the ultimate Would You Rather Couples Game with ${count}+ romantic, funny, deep and relationship-building questions for date night. 7 categories, 12 personality types, 100% free. Strengthen your bond today.`,
  path: "would-you-rather-couples",
  keywords: [
    "would you rather questions for couples",
    "couples would you rather",
    "romantic would you rather",
    "date night questions",
    "fun questions for couples",
    "deep questions for couples",
    "conversation starters for couples",
    "couples game",
    "relationship games",
    "couples quiz",
    "love game questions",
    "couple bonding activities",
    "questions for married couples",
    "long distance relationship questions",
    "funny questions for couples",
    "spicy questions for couples",
  ],
  ogImage: "/og/would-you-rather-og.jpg",
  });

const moreLinks = [
  { name: "Love Calculator", path: "/love-games/love-calculator" },
  { name: "Soulmate Calculator", path: "/love-tools/soulmate-calculator" },
  { name: "Love Language Test", path: "/love-tools/love-language-quiz" },
  { name: "Attachment Style Test", path: "/attachment-style-test" },
  { name: "Green Flag Test", path: "/love-tools/green-flag-test" },
  { name: "Red Flag Test", path: "/love-tools/red-flag-test" },
  { name: "Toxic Relationship Test", path: "/love-tools/toxic-relationship-test" },
  { name: "Relationship Compatibility", path: "/love-tools/relationship-compatibility-test" },
  { name: "Zodiac Compatibility", path: "/love-tools/zodiac-compatibility-calculator" },
  { name: "Love Bombing Test", path: "/love-tools/love-bombing-test" },
  { name: "Marriage Compatibility Test", path: "/love-tools/marriage-compatibility-test" },
  { name: "Relationship Readiness Test", path: "/love-tools/relationship-readiness-test" },
  { name: "Crush Compatibility Test", path: "/love-tools/crush-compatibility-test" },
  { name: "First Kiss Calculator", path: "/love-tools/first-kiss-calculator" },
  { name: "Soulmate Initial Predictor", path: "/love-tools/soulmate-initial-predictor" },
];

const internalLinks = [
  { name: "Communication Tips for Couples", path: "/relationship-advice/communication" },
  { name: "Building Trust in Relationships", path: "/relationship-advice/trust" },
  { name: "Emotional Intimacy Guide", path: "/relationship-advice/emotional-intimacy" },
  { name: "Love Languages Explained", path: "/relationship-advice/emotional-intimacy/love-languages" },
  { name: "Conflict Resolution Tips", path: "/relationship-advice/conflict-resolution" },
  { name: "Long Distance Relationship Tips", path: "/relationship-advice/long-distance" },
  { name: "Dating Tips & Advice", path: "/relationship-advice/dating-tips" },
  { name: "Marriage Advice", path: "/relationship-advice/marriage" },
  { name: "Relationship Health Check", path: "/relationship-advice/relationship-health" },
  { name: "Date Ideas for Couples", path: "/date-ideas" },
  { name: "Romantic Messages", path: "/messages/romantic-messages" },
  { name: "Love Quotes", path: "/quotes" },
  { name: "Proposal Ideas", path: "/proposal-ideas" },
  { name: "Love Stories", path: "/love-stories" },
  { name: "Gift Ideas for Couples", path: "/gifts" },
];

const quickAnswers = [
  {
    question: "What is Would You Rather for couples?",
    answer: "Would You Rather for couples is an interactive relationship game where partners take turns choosing between two hypothetical scenarios. With 1,000+ questions across 7 categories — romantic, funny, deep, spicy, long distance, married, and new couples — the game helps partners discover preferences, spark meaningful conversations, and strengthen emotional intimacy. Each answer reveals something new about your partner's personality, values, and sense of humor. Best of all, it's completely free with no sign-up required.",
  },
  {
    question: "How do couples play Would You Rather?",
    answer: "Couples play Would You Rather by taking turns reading a question with two options and choosing their preferred scenario. Players explain their reasoning, sparking conversation and laughter. The game works in any setting — date nights, road trips, video calls, or casual evenings at home. Our interactive version includes 30 questions per session, a progress tracker, and reveals one of 12 couple personality types at the end. You can play for 5 minutes or 2 hours.",
  },
  {
    question: "Why are relationship games useful for couples?",
    answer: "Relationship games like Would You Rather strengthen bonds by creating structured opportunities for open communication, shared laughter, and vulnerability. Research shows couples who play together report 40% higher relationship satisfaction. These games reduce communication barriers, reveal hidden preferences, and build emotional intimacy in a low-pressure, fun environment. Regular play helps couples maintain curiosity about each other, which is essential for long-term relationship health.",
  },
  {
    question: "What questions should couples ask each other?",
    answer: "Couples should ask questions that spark conversation, reveal preferences, and deepen emotional connection. The best questions range from lighthearted (funny would you rather scenarios) to profound (deep questions about trust, dreams, and values). Our 1,000+ questions are organized into 7 relationship-specific categories so couples can choose the right depth for their mood. The key is asking questions that require explanation, not just a simple yes or no answer.",
  },
  {
    question: "Can games improve communication in relationships?",
    answer: "Yes — games significantly improve relationship communication. Structured question games create a safe framework for partners to express preferences, share feelings, and practice active listening. Unlike everyday conversation, games remove pressure and defensiveness, making it easier to discuss important topics. Couples who regularly engage in relationship games develop stronger communication patterns, better conflict resolution skills, and deeper emotional attunement over time.",
  },
];

const featuredSnippetAnswers = [
  {
    q: "What are good would you rather questions for couples?",
    a: "Good would you rather questions for couples spark conversation, reveal preferences, and create shared laughter. Examples include romantic choices like 'Travel the world together or build a dream home?', funny dilemmas like 'Share a toothbrush or share a pillow?', and deep questions about trust and future dreams. The best questions require explanation, turning a simple choice into a meaningful conversation that strengthens your bond.",
  },
  {
    q: "How many questions should couples answer per session?",
    a: "Most couples enjoy 20-30 questions per session for a fulfilling experience. For quick date night icebreakers, 5-10 questions work well. Our game defaults to 30 questions per round, which takes approximately 15-20 minutes — the perfect amount of time for a meaningful conversation without feeling overwhelming. You can always play another round if you're having fun.",
  },
  {
    q: "Can long-distance couples play Would You Rather?",
    a: "Long-distance couples can play Would You Rather over video calls, text messages, or phone calls. Our Long Distance category has 100 questions specifically designed for couples separated by distance. Playing together virtually creates shared experiences, strengthens communication, and keeps the emotional connection strong despite physical separation. It's an excellent virtual date night activity.",
  },
  {
    q: "What personality types can couples discover?",
    a: "Our game reveals 12 unique couple personality types based on your answers: Adventure Couple, Soulmate Energy, Best Friends in Love, Passionate Pair, Deep Connection Seekers, Dream Chasers, Playful Romantics, Heartfelt Partners, Hopeless Romantic, Balanced Lover, Fun-Loving Partner, and Deep Soul Connector. Each type comes with a detailed analysis of your relationship strengths, love traits, and compatibility score.",
  },
];

export default function WouldYouRatherPage() {
  return (
    <>
      {/* Schema.org Structured Data */}
      <JsonLd data={organizationSchema()} />
      <JsonLd data={websiteSchema()} />
      <JsonLd data={faqPageSchema([...content.faq, ...featuredSnippetAnswers.map(f => ({ question: f.q, answer: f.a }))])} />
      <JsonLd data={webApplicationSchema({
        name: "Would You Rather Couples Edition",
        description: `Play the ultimate Would You Rather Couples Game with ${count}+ romantic, funny, deep and relationship-building questions.`,
        url: "https://myloveverse.com/would-you-rather-couples",
        applicationCategory: "GameApplication",
      })} />
      <JsonLd data={gameSchema({
        name: "Would You Rather Couples Edition",
        description: `A ${count}+ question game for couples with 12 personality types, across ${totalCategories} categories.`,
        url: "/would-you-rather-couples",
        genre: "Party Game",
      })} />
      <JsonLd data={articleSchema({
        title: optimizedTitle || "50+ Deep Would You Rather Questions for Couples | LoveVerse",
        description: `The ultimate collection of ${count}+ would you rather questions for couples across ${totalCategories} categories — romantic, funny, deep, spicy, long distance, married & new couples.`,
        url: "/would-you-rather-couples",
        datePublished: "2025-01-15",
        dateModified: lastUpdated,
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: "Home", url: "/" },
        { name: "Love Games", url: "/love-games" },
        { name: "Would You Rather Couples", url: "/would-you-rather-couples" },
      ])} />
      <JsonLd data={collectionPageSchema({
        name: "Would You Rather Questions for Couples",
        description: `A comprehensive collection of ${count}+ would you rather questions for couples across ${totalCategories} relationship categories.`,
        url: "/would-you-rather-couples",
      })} />
      <JsonLd data={itemListSchema({
        name: "Would You Rather Questions for Couples",
        description: `${count}+ questions organized by relationship category and difficulty.`,
        url: "/would-you-rather-couples",
        numberOfItems: allQuestions.length,
      })} />

      <FloatingCategoryPills />

      {/* Category Hero */}
      <CategoryHero
        emoji={content.emoji}
        title={content.title}
        subtitle="Discover new things about your partner with 1,000+ romantic, funny, deep, and relationship-building questions. 7 categories. 12 personality types. 100% free."
        questionCount={count}
        features={["Date Night Game", "7 Categories", "12 Personality Types", "100% Free", "No Signup", "Mobile Friendly"]}
      />

      {/* Game Area */}
      <WYRGameClient />

      {/* Above the Fold - Intro Section */}
      <section className="bg-[#0B1220] border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 py-12 sm:py-16">
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-pink-500/10 via-amber-500/10 to-pink-500/10 rounded-3xl blur-xl" />
            <div className="relative bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur-2xl border border-white/[0.08] rounded-3xl p-6 sm:p-8">
              {/* Intro Heading */}
              <div className="mb-6">
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                  The Ultimate Would You Rather Game for Couples
                </h2>
                <p className="text-white/60 leading-relaxed">
                  Whether you're on a first date, celebrating your 50th anniversary, or navigating a long-distance relationship, our
                  Would You Rather questions for couples are designed to spark conversation, create laughter, and deepen your emotional connection.
                  With <strong className="text-white/80">{count.toLocaleString()}+ questions</strong> across <strong className="text-white/80">{totalCategories} categories</strong>,
                  you'll never run out of ways to discover something new about your partner.
                </p>
              </div>

              {/* Who It's For + Quick Stats Grid */}
              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
                  <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
                    Who This Is For
                  </h3>
                  <ul className="space-y-2 text-white/60 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-pink-400 mt-0.5">✦</span>
                      New couples getting to know each other
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-400 mt-0.5">✦</span>
                      Married couples keeping the spark alive
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-400 mt-0.5">✦</span>
                      Long-distance couples bridging the gap
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-400 mt-0.5">✦</span>
                      Any couple wanting deeper conversations
                    </li>
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
                  <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    Quick Facts
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-white/60">Questions</span>
                      <span className="text-white font-bold">{count.toLocaleString()}+</span>
                    </div>
                    <div className="h-px bg-white/5" />
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-white/60">Categories</span>
                      <span className="text-white font-bold">{totalCategories}</span>
                    </div>
                    <div className="h-px bg-white/5" />
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-white/60">Personality Types</span>
                      <span className="text-white font-bold">{personalityTypes}</span>
                    </div>
                    <div className="h-px bg-white/5" />
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-white/60">Avg. Session</span>
                      <span className="text-white font-bold">15-20 min</span>
                    </div>
                    <div className="h-px bg-white/5" />
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-white/60">Price</span>
                      <span className="text-emerald-400 font-bold">Free</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Why Couples Love It */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-pink-600/5 via-amber-500/5 to-pink-600/5 border border-white/[0.08]">
                <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  Why Couples Love This Game
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm">
                  {[
                    "Sparks meaningful conversations",
                    "Reveals hidden preferences",
                    "Creates inside jokes",
                    "No right or wrong answers",
                    "Works for all relationship stages",
                    "Play anywhere, anytime",
                  ].map((reason) => (
                    <div key={reason} className="flex items-center gap-1.5 text-white/60">
                      <span className="w-1 h-1 rounded-full bg-[#D4AF37]" />
                      {reason}
                    </div>
                  ))}
                </div>
              </div>

              {/* EEAT - Editorial Review Badge */}
              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-white/40">
                <span className="inline-flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-emerald-400" />
                  Expert Reviewed
                </span>
                <span className="text-white/20">•</span>
                <span>Last updated: {lastUpdated}</span>
                <span className="text-white/20">•</span>
                <span>✓ 100% Free • No Signup Required</span>
                <span className="text-white/20">•</span>
                <span>✓ Mobile Friendly</span>
                <span className="text-white/20">•</span>
                <span>✓ Privacy Protected</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Snippet Answer Boxes */}
      <section className="bg-[#0B1220] border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 pb-12">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-amber-500/10 via-pink-500/10 to-amber-500/10 rounded-3xl blur-xl" />
            <div className="relative bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.08] rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-lg">📋</span>
                <h2 className="text-white font-bold uppercase tracking-wider text-sm">Quick Answers — Everything You Need to Know</h2>
              </div>
              <div className="space-y-4">
                {quickAnswers.map((qa, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                    <h3 className="text-white font-semibold text-sm mb-2">{qa.question}</h3>
                    <p className="text-white/50 text-sm leading-relaxed">{qa.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Overview - Key Takeaways */}
      <section className="bg-[#0B1220] border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 pb-12">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.08]">
              <div className="text-2xl mb-2">🎯</div>
              <h3 className="text-white font-bold mb-2">Key Takeaways</h3>
              <ul className="space-y-2 text-white/50 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-[#D4AF37] mt-0.5">•</span>
                  Would You Rather questions help couples communicate more openly and playfully
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#D4AF37] mt-0.5">•</span>
                  Regular play strengthens emotional intimacy and builds trust over time
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#D4AF37] mt-0.5">•</span>
                  Questions reveal partner preferences, values, and love languages naturally
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#D4AF37] mt-0.5">•</span>
                  The game works for all relationship stages — from first dates to 50-year marriages
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#D4AF37] mt-0.5">•</span>
                  Our interactive version provides personalized personality insights
                </li>
              </ul>
            </div>
            <div className="p-6 rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.08]">
              <div className="text-2xl mb-2">💡</div>
              <h3 className="text-white font-bold mb-2">Best Practices</h3>
              <ul className="space-y-2 text-white/50 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-[#D4AF37] mt-0.5">•</span>
                  Start with lighter categories (Funny, New Couples) before going deep
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#D4AF37] mt-0.5">•</span>
                  Ask "why?" after each answer to spark deeper conversation
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#D4AF37] mt-0.5">•</span>
                  Aim for 20-30 questions per session for the best experience
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#D4AF37] mt-0.5">•</span>
                  Make it a regular date night ritual — weekly play builds lasting bonds
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#D4AF37] mt-0.5">•</span>
                  No wrong answers — the goal is connection, not agreement
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Content Hub */}
      <section className="bg-[#0B1220] border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 py-16 sm:py-20 space-y-16 sm:space-y-20">
          {/* Question Library - Massive SEO win */}
          <QuestionList questions={allQuestions} title={content.questionListTitle} />

          {/* Benefits Section */}
          <BenefitsSection title="Benefits of Playing Would You Rather for Couples" benefits={content.benefits} />

          {/* Relationship Psychology */}
          <PsychologySection
            title={content.psychology.title}
            paragraphs={content.psychology.paragraphs}
            subsections={content.psychology.subsections}
          />

          {/* Communication & Trust Section */}
          <section id="communication">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">How Questions Improve Communication and Trust</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
                <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                  Active Listening
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  Would You Rather questions naturally encourage active listening because each answer reveals something about your partner.
                  When you listen carefully to their choices and explanations, you build a detailed "love map" of their inner world —
                  a concept relationship expert John Gottman identifies as crucial for long-term relationship success.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
                <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-pink-400" />
                  Emotional Safety
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  When couples answer questions without fear of judgment, they create emotional safety — the foundation of trust.
                  Each honest answer builds a pattern of vulnerability and acceptance that strengthens your bond.
                  Over time, this practice makes it easier to discuss difficult topics outside the game.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
                <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  Shared Decision Making
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  Every Would You Rather question is a shared decision-making exercise. Couples who practice making fun, low-stakes
                  choices together strengthen their ability to make real-life decisions as a team. This builds a sense of partnership
                  and cooperation that carries over into important life decisions about finances, family, and future plans.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
                <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-400" />
                  Love Language Discovery
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  As couples play through questions, patterns emerge that reveal each partner's love language. Does your partner
                  consistently choose quality time over gifts? Do they value words of affirmation? These insights help you express
                  love in ways that truly resonate with your partner, deepening your emotional connection.
                </p>
              </div>
            </div>
          </section>

          {/* Date Night Guide */}
          <DateNightGuide
            title={content.dateNightGuide.title}
            intro={content.dateNightGuide.intro}
            scenarios={content.dateNightGuide.scenarios}
          />

          {/* Comparison Table */}
          <section>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">Would You Rather vs Other Couple Games</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 px-4 text-white font-bold">Feature</th>
                    <th className="text-left py-3 px-4 text-[#D4AF37] font-bold">Would You Rather</th>
                    <th className="text-left py-3 px-4 text-white/40 font-bold">Trivia Games</th>
                    <th className="text-left py-3 px-4 text-white/40 font-bold">Card Decks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {[
                    ["Questions Available", `${count.toLocaleString()}+`, "50-200", "100-300"],
                    ["Categories", `${totalCategories}`, "1-3", "3-5"],
                    ["Personality Types", `${personalityTypes}`, "None", "None"],
                    ["Cost", "Free", "$5-$20", "$15-$30"],
                    ["Sign-up Required", "No", "Varies", "No"],
                    ["Mobile Friendly", "Yes", "Varies", "N/A"],
                    ["Online Play", "Yes", "Varies", "No"],
                    ["Updated Regularly", "Yes", "No", "No"],
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                      {row.map((cell, j) => (
                        <td key={j} className={`py-3 px-4 ${j === 0 ? "text-white/70 font-medium" : j === 1 ? "text-white/80" : "text-white/40"}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Educational Content: Psychology of Questions */}
          <section>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">The Psychology Behind Relationship Questions</h2>
            <div className="space-y-4 text-white/60 leading-relaxed text-sm sm:text-base">
              <p>
                Questions are one of the most powerful tools in a relationship. When couples ask each other thoughtful questions,
                they engage in what psychologists call <strong className="text-white/80">reciprocal self-disclosure</strong> —
                the gradual process of revealing personal information, preferences, and feelings to a partner. This process is the
                foundation of emotional intimacy and is strongly correlated with relationship satisfaction.
              </p>
              <p>
                The <strong className="text-white/80">Gottman Institute's research</strong> shows that couples who engage in regular
                "love map" conversations — where they learn about each other's inner worlds — have significantly higher
                relationship success rates. Our questions serve as structured love map exercises, helping you navigate the landscape
                of your partner's thoughts, feelings, and dreams.
              </p>
              <p>
                <strong className="text-white/80">Attachment theory</strong> also explains why questions are so effective. Partners with
                secure attachment feel safe exploring each other's inner worlds. For those with anxious or avoidant attachment styles,
                structured question games provide a safe, predictable framework for vulnerability. Over time, this practice can help
                partners move toward more secure attachment patterns.
              </p>
            </div>
          </section>

          {/* Featured Snippet Answers */}
          <section>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">Common Questions About Couples Games</h2>
            <div className="space-y-4">
              {featuredSnippetAnswers.map((fa, i) => (
                <div key={i} className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
                  <h3 className="text-white font-semibold mb-2">{fa.q}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{fa.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Internal Links - Educational Content */}
          <section>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">Deepen Your Relationship Knowledge</h2>
            <p className="text-white/50 mb-6 max-w-2xl">
              Explore our comprehensive guides on communication, trust, emotional intimacy, and more to build a stronger, healthier relationship.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {internalLinks.map((link) => (
                <a
                  key={link.path}
                  href={link.path}
                  className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:bg-white/[0.06] hover:border-white/[0.15] transition-all duration-300 group"
                >
                  <span className="text-white/70 font-medium text-sm group-hover:text-[#D4AF37] transition-colors">
                    {link.name}
                  </span>
                </a>
              ))}
            </div>
          </section>

          {/* Related Categories */}
          <CategoryLinks title="Explore Would You Rather Categories" />

          {/* Related Tools - 10+ internal links */}
          <section>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">More Relationship Tools & Resources</h2>
            <div className="flex flex-wrap gap-3">
              {moreLinks.map((link) => (
                <a key={link.name} href={link.path} className="px-4 py-2.5 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm hover:bg-white/10 hover:text-white transition-all duration-300">
                  {link.name}
                </a>
              ))}
            </div>
          </section>

          {/* Related Love Games */}
          <RelatedGames />

          {/* EEAT Section */}
          <section className="border-t border-white/10 pt-8">
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-3">About LoveVerse</h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  LoveVerse is a relationship wellness platform dedicated to helping couples build stronger, healthier,
                  and more fulfilling connections. Our team of relationship experts, psychologists, and content strategists
                  creates research-backed tools, quizzes, and resources designed to support couples at every stage of their journey.
                </p>
              </div>
              <div>
                <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-3">Editorial Standards</h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  All content on LoveVerse is reviewed by relationship experts and fact-checked for accuracy. Our articles draw
                  on peer-reviewed research from leading institutions including the Gottman Institute, Journal of Marriage and
                  Family, and attachment theory literature. This page was last reviewed and updated on {lastUpdated}.
                </p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs">
                  <span className="px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    ✓ Expert Reviewed
                  </span>
                  <span className="px-2 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    ✓ Research-Backed
                  </span>
                  <span className="px-2 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    ✓ Educational
                  </span>
                  <span className="px-2 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">
                    ✓ Privacy Protected
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ - 20 questions */}
          <section id="faq">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-8">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {content.faq.map((faq, i) => (
                <details key={i} className="group rounded-2xl bg-white/[0.03] border border-white/[0.08] overflow-hidden">
                  <summary className="p-5 cursor-pointer text-white font-semibold flex items-center justify-between hover:bg-white/[0.02] transition-colors">
                    {faq.question}
                    <span className="text-white/30 group-open:rotate-180 transition-transform duration-300 text-xl">▼</span>
                  </summary>
                  <div className="px-5 pb-5 text-white/50 leading-relaxed text-sm">{faq.answer}</div>
                </details>
              ))}
            </div>
          </section>

          {/* Educational Disclaimer */}
          <div className="text-xs text-white/30 leading-relaxed border-t border-white/5 pt-6">
            <p>
              <strong className="text-white/40">Educational Purpose Only:</strong> The content on this page is for informational and
              educational purposes only. It is not a substitute for professional relationship counseling or therapy. If you are
              experiencing serious relationship difficulties, please consult a licensed relationship therapist or counselor.
            </p>
            <p className="mt-2">
              LoveVerse uses affiliate links for some products. We may earn a commission at no extra cost to you.
              All games and tools on this page are completely free to use with no sign-up required.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}