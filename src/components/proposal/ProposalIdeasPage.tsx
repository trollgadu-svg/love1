"use client";

import { proposalIdeas } from "@/data/proposalIdeas";

import ProposalHero from "./ProposalHero";
import FeaturedProposal from "./FeaturedProposal";
import ProposalCategories from "./ProposalCategories";
import ProposalGrid from "./ProposalGrid";
import ProposalCollections from "./ProposalCollections";
import ProposalPagination from "./ProposalPagination";
import ProposalCTA from "./ProposalCTA";

import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ProposalIdeasPage({
  currentPage = 1,
}: {
  currentPage?: number;
}) {
  const itemsPerPage = 12;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedIdeas = proposalIdeas.slice(startIndex, startIndex + itemsPerPage);
  const featuredProposal = proposalIdeas[0];
  const trendingIdeas = proposalIdeas.slice(1, 4);

  const categories = [
    { name: "Beach Proposal Ideas", slug: "beach-sunset-proposal" },
    { name: "Rooftop Proposal Ideas", slug: "rooftop-candlelight-proposal" },
    { name: "Garden Proposal Ideas", slug: "garden-proposal-setup" },
    { name: "Yacht Proposal Ideas", slug: "yacht-proposal" },
    { name: "Mountain Proposal Ideas", slug: "mountain-view-proposal" },
    { name: "Hotel Proposal Ideas", slug: "luxury-hotel-room-proposal" },
    { name: "Luxury Proposal Ideas", slug: "helicopter-proposal" },
    { name: "Surprise Proposal Ideas", slug: "surprise-ring-box-proposal" },
    { name: "Indoor Proposal Ideas", slug: "home-decoration-proposal" },
    { name: "Outdoor Proposal Ideas", slug: "campfire-proposal" },
  ];

  const faqItems = [
    {
      question: "What is the most romantic proposal idea?",
      answer:
        "The most romantic proposal idea depends on your partner's personality, but beach sunset proposals, rooftop candlelit dinners, and luxury yacht proposals consistently rank among the most romantic. The key is personalization — incorporate your unique love story, meaningful locations, and heartfelt words to create a moment that feels authentic to your relationship.",
    },
    {
      question: "How do I plan a surprise proposal?",
      answer:
        "Planning a surprise proposal involves choosing a meaningful location, coordinating with a photographer, selecting the right ring, writing your proposal speech, and ensuring all logistics are handled discreetly. LoveVerse offers detailed planning guides for every proposal style, from intimate home setups to elaborate destination engagements.",
    },
    {
      question: "How much does a proposal cost?",
      answer:
        "Proposal costs vary widely depending on the style and location. A simple at-home proposal may cost under $500 for a ring and decorations, while luxury destination proposals with professional photography, stylists, and travel can range from $5,000 to $50,000+. The most important investment is thoughtfulness, not budget.",
    },
    {
      question: "What should I say when proposing?",
      answer:
        "Your proposal speech should come from the heart. Start by sharing what your partner means to you, recall a special memory, express your commitment, and end with the question. LoveVerse provides proposal speech examples for every style — romantic, emotional, short, and luxury — to help you find the perfect words.",
    },
    {
      question: "What are luxury proposal ideas?",
      answer:
        "Luxury proposal ideas include private yacht proposals, helicopter rooftop surprises, luxury hotel suite setups, private island engagements, fine dining experiences with custom menus, and destination proposals at world-class resorts. These often include professional styling, photography, videography, and coordinated surprises.",
    },
    {
      question: "What are unique proposal ideas?",
      answer:
        "Unique proposal ideas go beyond the traditional — think treasure hunt proposals, surprise flash mob engagements, custom song or video proposals, hot air balloon proposals, proposal at your first date location, or a memory lane proposal that revisits meaningful spots in your relationship.",
    },
    {
      question: "What is the best proposal location?",
      answer:
        "The best proposal location is one that holds meaning for your relationship. Popular options include beaches, rooftop venues, gardens, mountain viewpoints, luxury hotels, favorite restaurants, and meaningful travel destinations. Consider venues that offer privacy, good lighting for photos, and an atmosphere that matches your partner's style.",
    },
    {
      question: "Do I need a photographer for my proposal?",
      answer:
        "While not required, hiring a photographer is highly recommended to capture the moment. Professional proposal photographers know how to stay hidden, capture genuine reactions, and document the full story — from the setup and the moment you pop the question to the celebration afterward. These photos become treasured memories for a lifetime.",
    },
  ];

  return (
    <section className="bg-[#FFFDF9] pb-32 pt-[140px]">
      {/* HERO */}
      <ProposalHero />

      {/* FEATURED PROPOSAL - Magazine editorial style */}
      <FeaturedProposal proposal={featuredProposal} />

      {/* CATEGORIES - Minimal border-b style */}
      <ProposalCategories />

      {/* SEO CONTENT - Below Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <h2 className="font-['Playfair_Display'] text-[32px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.03em] text-[#171717] mb-8">
          Romantic Proposal Ideas For Every Love Story
        </h2>

        <p className="text-[16px] leading-[1.8] text-[#4a4a4a] mb-6">
          Finding the perfect proposal idea is one of the most important parts of planning an engagement. Whether you are dreaming of a luxury beach proposal, a rooftop engagement, a private candlelit dinner or a unique surprise proposal, LoveVerse helps couples discover unforgettable ways to pop the question.
        </p>

        <p className="text-[16px] leading-[1.8] text-[#4a4a4a]">
          Explore proposal planning guides, proposal speech examples, luxury proposal setups, photography tips, decoration ideas and real proposal inspiration.
        </p>
      </section>

      {/* PROPOSAL CATEGORIES SECTION - SEO targeted links */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-t border-[#171717]/10">
        <h2 className="font-['Playfair_Display'] text-[28px] sm:text-[36px] font-bold leading-[1.1] tracking-[-0.03em] text-[#171717] mb-10 text-center">
          Explore Proposal Ideas By Category
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/proposal-ideas/${cat.slug}`}
              className="group flex flex-col items-center justify-center p-6 bg-white rounded-xl border border-[#171717]/5 shadow-sm hover:shadow-md hover:border-[#B76E79]/30 transition-all duration-300"
            >
              <span className="text-[14px] font-semibold text-[#171717]/80 text-center group-hover:text-[#B76E79] transition-colors duration-300">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* EDITORIAL GRID */}
      <div className="mt-24 max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
              Latest Stories
            </p>
            <h2 className="font-['Playfair_Display'] mt-4 text-[32px] sm:text-[42px] font-bold leading-[0.95] tracking-[-0.03em] text-[#171717]">
              Editorial
              <span className="block italic text-[#B76E79]">Selection</span>
            </h2>
          </div>
          <p className="max-w-[360px] text-[14px] leading-[1.8] text-[#4a4a4a]/70">
            Curated proposal stories with a magazine feel — image-first, minimal text, maximum impact.
          </p>
        </div>
      </div>

      <ProposalGrid ideas={paginatedIdeas} />

      {/* PROPOSAL COLLECTIONS */}
      <ProposalCollections ideas={trendingIdeas} />

      {/* TRENDING PROPOSALS */}
      <section className="mt-40 max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
              Trending Now
            </p>
            <h2 className="font-['Playfair_Display'] mt-4 text-[32px] sm:text-[42px] lg:text-[52px] font-bold leading-[0.95] tracking-[-0.03em] text-[#171717]">
              Most
              <span className="block italic text-[#B76E79]">Loved Ideas</span>
            </h2>
          </div>
          <p className="max-w-[400px] text-[14px] leading-[1.8] text-[#4a4a4a]/70">
            The proposals that resonate most with our community — discover what makes them special.
          </p>
        </div>

        <div className="mt-12 grid gap-1 sm:grid-cols-3">
          {trendingIdeas.map((idea, index) => (
            <Link
              key={idea.slug}
              href={`/proposal-ideas/${idea.slug}`}
              className="group block relative aspect-[3/4] overflow-hidden bg-[#F6EEE7]"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                style={{ backgroundImage: `url(${idea.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/90 via-[#171717]/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.3em] text-[#B76E79]">
                  0{index + 1}
                </span>
                <h3 className="font-['Playfair_Display'] mt-3 text-[22px] font-bold text-white">
                  {idea.title}
                </h3>
                <div className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/60 transition-colors duration-300 group-hover:text-white">
                  View Story
                  <ArrowRight size={12} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-20 mt-20 border-t border-[#171717]/10">
        <h2 className="font-['Playfair_Display'] text-[28px] sm:text-[36px] font-bold leading-[1.1] tracking-[-0.03em] text-[#171717] mb-12 text-center">
          Frequently Asked Questions About Proposals
        </h2>

        <div className="space-y-6">
          {faqItems.map((faq, index) => (
            <details
              key={index}
              className="group rounded-xl border border-[#171717]/10 bg-white p-6 cursor-pointer"
            >
              <summary className="flex items-center justify-between text-[16px] font-semibold text-[#171717] list-none">
                <span>{faq.question}</span>
                <span className="text-[#B76E79] transition-transform duration-300 group-open:rotate-45">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M8 0V16M0 8H16" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </span>
              </summary>
              <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* INTERNAL LINKS SECTION */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-t border-[#171717]/10">
        <h2 className="font-['Playfair_Display'] text-[28px] sm:text-[36px] font-bold leading-[1.1] tracking-[-0.03em] text-[#171717] mb-10 text-center">
          Explore More LoveVerse
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          <Link
            href="/proposal-ideas"
            className="group flex flex-col items-center justify-center p-4 bg-white rounded-xl border border-[#171717]/5 shadow-sm hover:shadow-md hover:border-[#B76E79]/30 transition-all duration-300 text-center"
          >
            <span className="text-[13px] font-semibold text-[#171717]/80 group-hover:text-[#B76E79] transition-colors duration-300">
              All Proposal Ideas
            </span>
          </Link>
          <Link
            href="/gifts/proposal-gifts"
            className="group flex flex-col items-center justify-center p-4 bg-white rounded-xl border border-[#171717]/5 shadow-sm hover:shadow-md hover:border-[#B76E79]/30 transition-all duration-300 text-center"
          >
            <span className="text-[13px] font-semibold text-[#171717]/80 group-hover:text-[#B76E79] transition-colors duration-300">
              Proposal Gifts
            </span>
          </Link>
          <Link
            href="/gifts/luxury-romantic-gifts"
            className="group flex flex-col items-center justify-center p-4 bg-white rounded-xl border border-[#171717]/5 shadow-sm hover:shadow-md hover:border-[#B76E79]/30 transition-all duration-300 text-center"
          >
            <span className="text-[13px] font-semibold text-[#171717]/80 group-hover:text-[#B76E79] transition-colors duration-300">
              Luxury Romantic Gifts
            </span>
          </Link>
          <Link
            href="/gifts/personalized-romantic-gifts"
            className="group flex flex-col items-center justify-center p-4 bg-white rounded-xl border border-[#171717]/5 shadow-sm hover:shadow-md hover:border-[#B76E79]/30 transition-all duration-300 text-center"
          >
            <span className="text-[13px] font-semibold text-[#171717]/80 group-hover:text-[#B76E79] transition-colors duration-300">
              Personalized Gifts
            </span>
          </Link>
          <Link
            href="/gifts/soulmate-gifts"
            className="group flex flex-col items-center justify-center p-4 bg-white rounded-xl border border-[#171717]/5 shadow-sm hover:shadow-md hover:border-[#B76E79]/30 transition-all duration-300 text-center"
          >
            <span className="text-[13px] font-semibold text-[#171717]/80 group-hover:text-[#B76E79] transition-colors duration-300">
              Soulmate Gifts
            </span>
          </Link>
          <Link
            href="/love-stories"
            className="group flex flex-col items-center justify-center p-4 bg-white rounded-xl border border-[#171717]/5 shadow-sm hover:shadow-md hover:border-[#B76E79]/30 transition-all duration-300 text-center"
          >
            <span className="text-[13px] font-semibold text-[#171717]/80 group-hover:text-[#B76E79] transition-colors duration-300">
              Love Stories
            </span>
          </Link>
        </div>
      </section>

      {/* PAGINATION */}
      <div className="mt-28">
        <ProposalPagination currentPage={currentPage} />
      </div>

      {/* CTA - Full width dark luxury */}
      <ProposalCTA />

      {/* STRUCTURED DATA - ItemList Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Best Proposal Ideas",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Beach Proposal" },
              { "@type": "ListItem", position: 2, name: "Rooftop Proposal" },
              { "@type": "ListItem", position: 3, name: "Luxury Yacht Proposal" },
            ],
          }),
        }}
      />

      {/* STRUCTURED DATA - FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqItems.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }),
        }}
      />
    </section>
  );
}