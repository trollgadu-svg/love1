import { Metadata } from "next";
import { createSEOMetadata } from "@/lib/seo-utils";
import WYRGameClient from "@/components/would-you-rather/WYRGameClient";
import JsonLd from "@/components/schema/JsonLd";
import { faqPageSchema, breadcrumbSchema, webApplicationSchema } from "@/lib/schema-utils";

export const metadata: Metadata = createSEOMetadata({
  title: "Would You Rather Questions for Couples (500+ Romantic & Fun Questions)",
  description:
    "Play the ultimate Would You Rather Couples Game with 500+ romantic, funny, deep and relationship-building questions. Perfect for date nights and long-distance couples.",
  path: "would-you-rather-couples",
  keywords: [
    "would you rather questions for couples",
    "couples game",
    "relationship games",
    "date night games",
    "fun questions for couples",
    "romantic games for couples",
    "conversation starters for couples",
  ],
});

const faqQuestions = [
  {
    question: "What are good would you rather questions for couples?",
    answer:
      "Good would you rather questions for couples spark conversation and reveal preferences. Our collection includes romantic questions like 'Travel the world together or build a dream home?', funny questions like 'Share a toothbrush or share a pillow?', and deep questions about trust, communication, and future dreams. The best questions are ones that lead to meaningful discussions.",
  },
  {
    question: "Can couples games improve relationships?",
    answer:
      "Absolutely! Couples games like Would You Rather encourage open communication, reveal preferences and values, and create opportunities for laughter and bonding. They help couples discover new things about each other even after years together. Regular play can strengthen emotional intimacy and keep the relationship fresh and exciting.",
  },
  {
    question: "Are these questions good for long-distance couples?",
    answer:
      "Yes! Would You Rather questions are perfect for long-distance couples. You can play over video calls, text messages, or during phone calls. Our long-distance category includes questions specifically designed for couples who are apart, helping them stay connected and learn more about each other despite the distance.",
  },
  {
    question: "How many questions should couples answer?",
    answer:
      "There's no set number! Some couples enjoy answering just 5-10 questions as a quick date night activity, while others love going through 50+ questions in one sitting. Our game lets you play as many as you like, with over 1000 questions across 7 categories. We recommend starting with 20-30 for the best experience.",
  },
  {
    question: "Can newly dating couples play?",
    answer:
      "Absolutely! Would You Rather is perfect for new couples. It's a fun, low-pressure way to learn about each other's preferences, values, and sense of humor. Our 'New Couples' category has questions specifically designed for those still getting to know each other.",
  },
  {
    question: "Are these questions appropriate for date night?",
    answer:
      "Yes! Would You Rather questions make an excellent addition to any date night. They're fun conversation starters that can lead to deeper discussions. Whether you're at home, at a restaurant, or on a picnic, these questions add an element of fun and discovery to your time together.",
  },
];

export default function WouldYouRatherPage() {
  return (
    <>
      <JsonLd data={faqPageSchema(faqQuestions)} />
      <JsonLd
        data={webApplicationSchema({
          name: "Would You Rather Couples Edition",
          description:
            "Play the ultimate Would You Rather Couples Game with 500+ romantic, funny, deep and relationship-building questions.",
          url: "https://myloveverse.com/would-you-rather-couples",
          applicationCategory: "GameApplication",
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Love Games", url: "/love-games" },
          { name: "Would You Rather Couples", url: "/would-you-rather-couples" },
        ])}
      />

      <WYRGameClient />

      {/* SEO Content Section */}
      <section className="bg-[#0B1220] border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 py-20">
          {/* What Is */}
          <div className="mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">
              What Is Would You Rather for Couples?
            </h2>
            <div className="space-y-4 text-white/60 leading-relaxed">
              <p>
                Would You Rather for Couples is a fun, interactive game designed to help partners learn more about each other
                through thought-provoking questions. Each question presents two intriguing options, and you choose which one
                you'd prefer. It's a modern twist on the classic party game, tailor-made for romantic partners.
              </p>
              <p>
                Unlike typical couple quizzes that test how well you know your partner, Would You Rather focuses on understanding
                each other's preferences, values, and dreams. There are no right or wrong answers — just opportunities for
                connection, laughter, and deeper understanding.
              </p>
              <p>
                With over 500 questions across categories like Romantic, Funny, Deep, Spicy, Long Distance, Married, and New
                Couples, there's something for every relationship stage and mood. Whether you're planning a cozy date
                night at home or looking for conversation starters for a new relationship, this game has you covered.
              </p>
            </div>
          </div>

          {/* Benefits */}
          <div className="mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">
              Benefits of Playing Couple Question Games
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                {
                  title: "Deeper Connection",
                  desc: "Discover new facets of your partner's personality and preferences that you may never have explored otherwise.",
                },
                {
                  title: "Better Communication",
                  desc: "Practice expressing your thoughts and preferences in a fun, low-pressure environment.",
                },
                {
                  title: "Endless Laughter",
                  desc: "Some questions are hilarious and will have you both laughing for minutes on end.",
                },
                {
                  title: "Conflict Prevention",
                  desc: "Understanding each other's preferences can prevent misunderstandings down the road.",
                },
                {
                  title: "Keeps Things Fresh",
                  desc: "Even long-term couples can discover new things about each other with creative questions.",
                },
                {
                  title: "Perfect Icebreakers",
                  desc: "Great for new couples looking to move past small talk and into meaningful conversation.",
                },
              ].map((benefit) => (
                <div
                  key={benefit.title}
                  className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-sm"
                >
                  <h3 className="text-lg font-bold text-white mb-2">{benefit.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{benefit.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* How Questions Help */}
          <div className="mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">
              How These Questions Improve Relationships
            </h2>
            <div className="space-y-4 text-white/60 leading-relaxed">
              <p>
                Would You Rather questions work on multiple levels to strengthen your relationship. On the surface, they're
                entertaining and fun — perfect for breaking the ice or adding excitement to date night. But beneath the surface,
                these questions reveal core aspects of your partner's personality, values, and decision-making process.
              </p>
              <p>
                When you ask your partner to choose between two options, you learn what they truly value. A romantic question
                might reveal their love language. A funny question shows their sense of humor. Deep questions uncover their
                fears, dreams, and beliefs about love and life.
              </p>
              <p>
                The reveal of percentages after each question adds another layer — you get to see how your choices compare to
                other couples. This creates a sense of shared experience and normality, reassuring you that your preferences
                and desires are valid and shared by others.
              </p>
              <p>
                Regular play can lead to improved communication patterns, increased empathy, and a stronger sense of partnership.
                By making these conversations a regular part of your relationship, you build a foundation of openness and
                curiosity that benefits every aspect of your life together.
              </p>
            </div>
          </div>

          {/* Date Night Games */}
          <div className="mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">
              Best Date Night Games for Couples
            </h2>
            <p className="text-white/60 leading-relaxed mb-6">
              Looking for more ways to have fun together? Try these other amazing couple games and activities available on LoveVerse:
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { name: "Couple Quiz Challenge", path: "/love-games/couple-quiz", desc: "Test how well you know your partner" },
                { name: "Never Have I Ever Couples", path: "/love-games", desc: "Discover secrets and shared experiences" },
                { name: "Truth or Dare Couples", path: "/love-games", desc: "Spice up your date night" },
                { name: "Love Language Quiz", path: "/love-tools/love-language-quiz", desc: "Learn how you give and receive love" },
                { name: "Relationship Compatibility Test", path: "/love-tools/relationship-compatibility-test", desc: "Measure your connection" },
                { name: "Conversation Starters", path: "/love-games", desc: "Never run out of things to talk about" },
              ].map((game) => (
                <a
                  key={game.name}
                  href={game.path}
                  className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:bg-white/[0.06] transition-all duration-300 group"
                >
                  <h3 className="font-bold text-white group-hover:text-pink-300 transition-colors mb-1">
                    {game.name}
                  </h3>
                  <p className="text-white/40 text-sm">{game.desc}</p>
                </a>
              ))}
            </div>
          </div>

          {/* Internal Links */}
          <div className="mb-16">
            <h2 className="text-2xl font-black text-white mb-4">Explore More Relationship Tools</h2>
            <div className="flex flex-wrap gap-3">
              {[
                { name: "Love Language Test", path: "/love-tools/love-language-quiz" },
                { name: "Attachment Style Test", path: "/attachment-style-test" },
                { name: "Relationship Compatibility", path: "/love-tools/relationship-compatibility-test" },
                { name: "Soulmate Calculator", path: "/love-tools/soulmate-calculator" },
                { name: "Green Flag Test", path: "/love-tools/green-flag-test" },
                { name: "Red Flag Test", path: "/love-tools/red-flag-test" },
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.path}
                  className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm hover:bg-white/10 hover:text-white transition-all duration-300"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* FAQ Section */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-8">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {faqQuestions.map((faq, i) => (
                <details
                  key={i}
                  className="group rounded-2xl bg-white/[0.03] border border-white/[0.08] overflow-hidden"
                >
                  <summary className="p-5 cursor-pointer text-white font-semibold flex items-center justify-between hover:bg-white/[0.02] transition-colors">
                    {faq.question}
                    <span className="text-white/30 group-open:rotate-180 transition-transform duration-300 text-xl">
                      ▼
                    </span>
                  </summary>
                  <div className="px-5 pb-5 text-white/50 leading-relaxed text-sm">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}