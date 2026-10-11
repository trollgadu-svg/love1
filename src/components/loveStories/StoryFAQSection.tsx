"use client";

import { useState } from "react";

interface StoryFAQSectionProps {
  title: string;
  category: string;
  slug: string;
}

export default function StoryFAQSection({
  title,
  category,
  slug,
}: StoryFAQSectionProps) {
  const [expanded, setExpanded] = useState<number | null>(0);

  // Generate dynamic FAQs based on category
  const getFAQs = (cat: string, storyTitle: string) => {
    const faqMap: Record<string, Array<{ q: string; a: string }>> = {
      "Real Love": [
        {
          q: "Is this a real love story?",
          a: "Yes, this is a genuine love story shared by real people who experienced these moments and emotions. Every detail reflects authentic experiences and real relationships.",
        },
        {
          q: "How long did it take for the couple to fall in love?",
          a: "Love timelines are unique for every couple. This story shows how their connection developed naturally over time, with moments that felt both instant and gradual.",
        },
        {
          q: "Are they still together?",
          a: "Real love stories are about capturing meaningful moments in people's lives. Whether ongoing or cherished memories, each story celebrates genuine human connection.",
        },
        {
          q: "What makes this love story different?",
          a: "What makes any real love story special is its authenticity. This narrative shows genuine emotion, real challenges, and the beauty of two people choosing each other.",
        },
        {
          q: "Can I share this story?",
          a: "Yes! Love stories are meant to be shared. Feel free to share this narrative with friends, partners, or anyone who might find inspiration in this journey.",
        },
        {
          q: "Where can I find more stories like this?",
          a: "Explore our complete collection of real love stories, soulmate journeys, proposal stories, and relationship narratives across LoveVerse.",
        },
      ],
      Heartbreak: [
        {
          q: "Is this story sad?",
          a: "Heartbreak stories are emotional, yes. But they're also about resilience, growth, and the strength found in surviving loss. This story honors the full spectrum of love and loss.",
        },
        {
          q: "Will reading this help me heal?",
          a: "Many readers find comfort in heartbreak narratives because they feel less alone. Seeing someone else's journey through loss can provide perspective and hope.",
        },
        {
          q: "Does the story have a hopeful ending?",
          a: "Heartbreak stories focus on the journey through loss and growth. Hope comes from seeing someone survive, learn, and move forward with their life.",
        },
        {
          q: "Why do heartbreak stories matter?",
          a: "Heartbreak is a legitimate human experience. These stories validate pain, celebrate resilience, and remind us that loss shapes us in meaningful ways.",
        },
        {
          q: "Can heartbreak stories inspire forgiveness?",
          a: "Yes. Many heartbreak stories explore forgiveness—of ourselves, of others, and of love's imperfect nature. They show paths toward acceptance and peace.",
        },
        {
          q: "Where can I find support after a breakup?",
          a: "Beyond reading stories, consider connecting with others, journaling, or speaking with a counselor. Stories can help us process emotions, but personal support is also important.",
        },
      ],
      Proposal: [
        {
          q: "Is this proposal story real?",
          a: "Yes! This is a real proposal moment shared by the people who lived it. Every detail reflects genuine emotion, real planning, and an authentic 'yes' moment.",
        },
        {
          q: "How can I plan a proposal like this?",
          a: "Great proposals reflect your unique relationship. This story offers inspiration—think about shared memories, meaningful locations, and what would make your partner feel truly seen.",
        },
        {
          q: "What makes a proposal meaningful?",
          a: "Meaningful proposals come from genuine emotion and personal touches. Whether grand or intimate, what matters is that it reflects your love and commitment.",
        },
        {
          q: "Is this proposal romantic?",
          a: "Romance in proposals is deeply personal. This story shows one couple's romantic moment—but romance looks different for everyone. Find what resonates with your love.",
        },
        {
          q: "Can I use this story for inspiration?",
          a: "Absolutely! Love stories and proposal narratives are shared to inspire. Let this journey spark ideas for your own proposal or celebration.",
        },
        {
          q: "Where can I find more proposal ideas?",
          a: "Explore LoveVerse for hundreds of proposal stories, romantic destination guides, and creative ideas to inspire your perfect proposal moment.",
        },
      ],
      Soulmate: [
        {
          q: "Do soulmates really exist?",
          a: "Soulmate stories celebrate deep, meaningful connections. Whether you believe in one predetermined person or soulmates we build together, this story shows genuine soulmate-level love.",
        },
        {
          q: "How do you know when you've met your soulmate?",
          a: "Soulmate recognition often feels like coming home—a sense of understanding, comfort, and being truly seen. This story captures that recognition moment.",
        },
        {
          q: "Is this a love-at-first-sight story?",
          a: "Soulmate connections happen in different ways. Some feel instant, others develop gradually. What matters is the depth of connection and recognition.",
        },
        {
          q: "What makes them soulmates?",
          a: "Soulmate connections are defined by deep compatibility, mutual growth, genuine understanding, and a sense that you were meant to find each other.",
        },
        {
          q: "Can everyone find their soulmate?",
          a: "Soulmate stories inspire belief in deep connection. Whether cosmic destiny or deliberate choice, meaningful partnerships are possible for many people.",
        },
        {
          q: "Are soulmate stories realistic?",
          a: "Yes. While soulmate language can feel magical, real people experience these profound connections daily. This story celebrates that reality.",
        },
      ],
      College: [
        {
          q: "Is this a college relationship story?",
          a: "Yes! This story captures a relationship that began or flourished during university years. College love stories are special because of the unique atmosphere of growth and discovery.",
        },
        {
          q: "Do college relationships last?",
          a: "Many do. College is a transformative time when deep connections can form. Whether they last through graduation or become cherished memories, college relationships are meaningful.",
        },
        {
          q: "What makes college love unique?",
          a: "College relationships happen during a time of independence, self-discovery, and shared experiences. That combination creates uniquely memorable connections.",
        },
        {
          q: "Are friendship-to-love stories common in college?",
          a: "Very! Many college romances begin as friendships. Shared classes, late nights, and support through challenges create natural foundations for romantic connection.",
        },
        {
          q: "What happens after graduation?",
          a: "College relationships navigate post-graduation in different ways. Some transition to long distance, some lead to relocation, and all offer lessons about love and commitment.",
        },
        {
          q: "Can I relate to this if I'm not in college?",
          a: "Absolutely. College love stories explore universal themes—friendship, first love, growth, and connection—that resonate across ages and life stages.",
        },
      ],
      "Long Distance": [
        {
          q: "Is long distance love realistic?",
          a: "Yes. This story shows that long distance relationships are genuinely possible and can be deeply meaningful when both people are committed.",
        },
        {
          q: "How do couples survive long distance?",
          a: "This story likely shows key elements: honest communication, scheduled quality time, trust, shared goals, and creative ways to feel close despite distance.",
        },
        {
          q: "Does this story end with the couple reuniting?",
          a: "Long distance stories explore different resolutions—some reunite, some relocate, some find new ways to be together. Each journey is unique.",
        },
        {
          q: "What are the biggest challenges in long distance?",
          a: "Time zones, loneliness, physical distance, and trust are real challenges. This story likely addresses how couples navigate these obstacles.",
        },
        {
          q: "Is long distance worth it?",
          a: "For couples deeply committed to each other, yes. Long distance often strengthens emotional connection and communication in meaningful ways.",
        },
        {
          q: "How can long distance couples stay connected?",
          a: "Video calls, messaging, care packages, planned visits, shared activities, and maintaining emotional honesty are all important for long distance relationships.",
        },
      ],
      Romantic: [
        {
          q: "Is this story romantic?",
          a: "Yes! This story celebrates romance—the tenderness, passion, and beauty of two people choosing each other and creating meaningful moments together.",
        },
        {
          q: "What romantic moments stand out?",
          a: "Romantic stories often contain small, intimate gestures alongside bigger moments. This narrative probably shows both everyday romance and special occasions.",
        },
        {
          q: "Can I use this for relationship inspiration?",
          a: "Absolutely! Romantic love stories inspire us to create beauty in our relationships and appreciate the small gestures that show deep love.",
        },
        {
          q: "Is this story realistic romance?",
          a: "Yes. Real romance isn't always about grand gestures—it's about consistency, thoughtfulness, vulnerability, and choosing your partner every single day.",
        },
        {
          q: "What makes something romantic?",
          a: "Romance is deeply personal. This story shows one couple's romantic expression—let it inspire what romance means for your relationship.",
        },
        {
          q: "Can I share this with my partner?",
          a: "Yes! Romantic stories are beautiful to share with someone you love. They can spark conversations about what romance means to both of you.",
        },
      ],
      Emotional: [
        {
          q: "Why is this story so emotional?",
          a: "Emotional stories explore the depths of human feeling. This narrative doesn't shy away from vulnerability, which is what makes it resonate so deeply.",
        },
        {
          q: "Is it okay to cry reading this?",
          a: "Absolutely! Emotional stories often move us to tears because they touch something real and true within us. That emotional response is beautiful.",
        },
        {
          q: "What themes does this story explore?",
          a: "Emotional love stories often explore connection, growth, vulnerability, loss, joy, and the full spectrum of what it means to love another person.",
        },
        {
          q: "Can emotional stories help process feelings?",
          a: "Yes. Many readers use emotional stories as a way to process their own experiences and validate the intensity of their own feelings.",
        },
        {
          q: "Is this story therapeutic?",
          a: "While not a substitute for professional help, stories can be emotionally cathartic and help us feel less alone in our experiences.",
        },
        {
          q: "Why do emotional stories matter?",
          a: "Emotional stories matter because they validate the full range of human feeling and remind us that emotional depth is a strength, not a weakness.",
        },
      ],
    };

    return (
      faqMap[cat] || [
        {
          q: "Is this story real?",
          a: "Yes, this is a genuine love story shared by real people. Every emotion and moment reflects authentic experiences.",
        },
        {
          q: "What is this story about?",
          a: `This is the story of ${storyTitle}—a journey of love, connection, and human emotion.`,
        },
        {
          q: "Can I relate to this story?",
          a: "Love stories are universal. While the specific details are unique, the emotions and themes often resonate across readers' own experiences.",
        },
        {
          q: "Where can I find more stories?",
          a: "Explore LoveVerse for hundreds of love stories across different categories and themes.",
        },
      ]
    );
  };

  const faqs = getFAQs(category, title);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
      <h2 className="text-3xl sm:text-4xl font-black text-[#09122C] mb-4">
        Frequently Asked Questions
      </h2>

      <p className="text-lg text-gray-600 mb-12">
        Common questions about this {category} love story and what makes it
        resonate with readers.
      </p>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl border border-gray-200 overflow-hidden"
          >
            <button
              onClick={() => setExpanded(expanded === index ? null : index)}
              className="w-full flex items-center justify-between p-6 hover:bg-pink-50/50 transition text-left"
            >
              <h3 className="text-lg sm:text-xl font-semibold text-[#09122C] pr-4">
                {faq.q}
              </h3>
              <div
                className={`flex-shrink-0 text-pink-500 transition-transform ${
                  expanded === index ? "rotate-180" : ""
                }`}
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 14l-7 7m0 0l-7-7m7 7V3"
                  />
                </svg>
              </div>
            </button>

            {expanded === index && (
              <div className="px-6 pb-6 border-t border-gray-100">
                <p className="text-gray-700 leading-relaxed mt-4">{faq.a}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Schema.org FAQPage markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.a,
              },
            })),
          }),
        }}
      />
    </section>
  );
}
