"use client";

import { proposalIdeas } from "@/data/proposalIdeas";
import { SmartImage } from "@/components/ui/SmartImage";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Building2,
  Cake,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock,
  Crown,
  DollarSign,
  Flower2,
  Gem,
  Gift,
  Heart,
  HeartHandshake,
  Home,
  MapPin,
  Menu,
  MessageCircle,
  Mountain,
  PartyPopper,
  Plane,
  Quote,
  Search,
  Shield,
  Sparkles,
  Star,
  TreePine,
  Umbrella,
  Users,
  Wallet,
} from "lucide-react";
import { useMemo, useState } from "react";

/* ------------------------------------------------------------------ */
/*  TYPES                                                              */
/* ------------------------------------------------------------------ */

type ProposalIdea = (typeof proposalIdeas)[number];

/* ------------------------------------------------------------------ */
/*  CONSTANTS                                                          */
/* ------------------------------------------------------------------ */

const ITEMS_PER_PAGE = 12;

const CATEGORY_CARDS = [
  {
    slug: "birthday-proposal-ideas",
    title: "Birthday Proposal Ideas",
    description: "Surprise them on their special day with a memorable birthday proposal.",
    icon: Cake,
    guideCount: "12 guides",
  },
  {
    slug: "low-budget-proposal-ideas",
    title: "Low Budget Proposal Ideas",
    description: "Romantic and thoughtful proposals on any budget.",
    icon: Wallet,
    guideCount: "15 guides",
  },
  {
    slug: "marriage-proposal-ideas-at-home",
    title: "Marriage Proposal Ideas",
    description: "Classic and creative ways to ask the big question.",
    icon: Gem,
    guideCount: "18 guides",
  },
  {
    slug: "proposal-ideas-for-girlfriend",
    title: "Proposal Ideas for Girlfriend",
    description: "Sweep her off her feet with these romantic proposals.",
    icon: Flower2,
    guideCount: "20 guides",
  },
  {
    slug: "simple-proposal-ideas",
    title: "Simple Proposal Ideas",
    description: "Sometimes the most meaningful proposals are the simplest.",
    icon: Sparkles,
    guideCount: "10 guides",
  },
  {
    slug: "beach-proposals",
    title: "Beach Proposals",
    description: "Sun, sand and a lifetime of love — perfect beachside moments.",
    icon: Umbrella,
    guideCount: "14 guides",
  },
  {
    slug: "rooftop-proposals",
    title: "Rooftop Proposals",
    description: "Skyline views and candlelit romance above the city.",
    icon: Building2,
    guideCount: "8 guides",
  },
  {
    slug: "destination-proposals",
    title: "Destination Proposals",
    description: "Propose in paradise with breathtaking travel backdrops.",
    icon: Plane,
    guideCount: "16 guides",
  },
  {
    slug: "romantic-proposals",
    title: "Luxury Proposals",
    description: "Ultra-premium experiences for an unforgettable engagement.",
    icon: Crown,
    guideCount: "11 guides",
  },
  {
    slug: "surprise-proposals",
    title: "Surprise Proposals",
    description: "Unexpected, creative and heart-stopping proposal moments.",
    icon: PartyPopper,
    guideCount: "13 guides",
  },
];

const BUDGET_SECTIONS = [
  {
    title: "Under $500",
    description: "Intimate and thoughtful proposals on a budget",
    slug: "low-budget-proposal-ideas",
    icon: Wallet,
  },
  {
    title: "$500 – $2,000",
    description: "Mid-range romantic setups with style",
    slug: "simple-proposal-ideas",
    icon: Gem,
  },
  {
    title: "$2,000 – $10,000",
    description: "Premium luxury proposal experiences",
    slug: "romantic-proposals",
    icon: Crown,
  },
  {
    title: "$10,000+",
    description: "Ultra-luxury destination engagements",
    slug: "destination-proposals",
    icon: Plane,
  },
];

const RELATIONSHIP_SECTIONS = [
  {
    title: "For Girlfriend",
    description: "Romantic ideas tailored for her",
    slug: "proposal-ideas-for-girlfriend",
    icon: Flower2,
  },
  {
    title: "For Boyfriend",
    description: "Creative ways to ask him",
    slug: "simple-proposal-ideas",
    icon: Heart,
  },
  {
    title: "For Wife",
    description: "Meaningful proposals for your life partner",
    slug: "marriage-proposal-ideas",
    icon: Heart,
  },
  {
    title: "For Husband",
    description: "Surprise him with a heartfelt proposal",
    slug: "surprise-proposals",
    icon: HeartHandshake,
  },
];

const OCCASION_SECTIONS = [
  {
    title: "Birthday Proposals",
    description: "Combine celebrations with the big question",
    slug: "birthday-proposal-ideas",
    icon: Cake,
  },
  {
    title: "Anniversary Proposals",
    description: "Pop the question on your anniversary",
    slug: "marriage-proposal-ideas-at-home",
    icon: Gem,
  },
  {
    title: "Holiday Proposals",
    description: "Christmas, New Year's, festive season proposals",
    slug: "surprise-proposals",
    icon: TreePine,
  },
  {
    title: "Valentine's Day",
    description: "The most romantic day for a proposal",
    slug: "romantic-proposals",
    icon: Heart,
  },
];

const LOCATION_SECTIONS = [
  {
    title: "Beach Proposals",
    description: "Sunset shores and ocean breeze",
    slug: "beach-proposals",
    icon: Umbrella,
  },
  {
    title: "Rooftop Proposals",
    description: "City skyline and starlit skies",
    slug: "rooftop-proposals",
    icon: Building2,
  },
  {
    title: "Mountain Proposals",
    description: "Peak views and alpine romance",
    slug: "destination-proposals",
    icon: Mountain,
  },
  {
    title: "Garden Proposals",
    description: "Bloom-filled natural elegance",
    slug: "simple-proposal-ideas",
    icon: Flower2,
  },
  {
    title: "Home Proposals",
    description: "Intimate at-home moments",
    slug: "simple-proposal-ideas",
    icon: Home,
  },
  {
    title: "Destination Proposals",
    description: "Dream travel location proposals",
    slug: "destination-proposals",
    icon: Plane,
  },
];

const PLANNING_GUIDES = [
  {
    title: "Ultimate Proposal Planning Guide",
    description: "Everything you need to plan the perfect proposal from start to finish.",
    icon: ClipboardList,
    slug: "beach-sunset-proposal",
  },
  {
    title: "How to Choose the Perfect Engagement Ring",
    description: "A complete guide to finding the ring of their dreams.",
    icon: Gem,
    slug: "rooftop-candlelight-proposal",
  },
  {
    title: "Proposal Budget Planning",
    description: "Break down costs and plan your proposal budget effectively.",
    icon: Wallet,
    slug: "home-decoration-proposal",
  },
  {
    title: "Destination Proposal Travel Guide",
    description: "Plan a seamless destination proposal with travel tips.",
    icon: Plane,
    slug: "beach-sunset-proposal",
  },
];

const PROPOSAL_SPEECHES = [
  {
    title: "Romantic Proposal Speeches",
    description: "Heartfelt words for a romantic proposal moment",
    icon: Heart,
    href: "/proposal-speeches/romantic-proposal-speeches",
  },
  {
    title: "Emotional Proposal Speeches",
    description: "Deeply personal words from the heart",
    icon: Heart,
    href: "/proposal-speeches/emotional-proposal-speeches",
  },
  {
    title: "Sweet Proposal Speeches",
    description: "Cute and charming words that make them smile",
    icon: Sparkles,
    href: "/proposal-speeches/sweet-proposal-speeches",
  },
  {
    title: "Luxury Proposal Speeches",
    description: "Elegant words for a premium proposal experience",
    icon: Crown,
    href: "/proposal-speeches/luxury-proposal-speeches",
  },
  {
    title: "Short Proposal Speeches",
    description: "Simple, powerful words that say everything",
    icon: Sparkles,
    href: "/proposal-speeches/short-proposal-speeches",
  },
  {
    title: "Funny Proposal Speeches",
    description: "Lighthearted words that blend laughter with love",
    icon: Heart,
    href: "/proposal-speeches/funny-proposal-speeches",
  },
  {
    title: "Proposal Speech for Girlfriend",
    description: "Warm words to ask the woman you love",
    icon: Heart,
    href: "/proposal-speeches/proposal-speech-for-girlfriend",
  },
  {
    title: "Proposal Speech for Boyfriend",
    description: "Loving words to ask the man you love",
    icon: Heart,
    href: "/proposal-speeches/proposal-speech-for-boyfriend",
  },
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
  {
    question: "What are luxury proposal ideas?",
    answer:
      "Luxury proposal ideas include private yacht proposals, helicopter rooftop surprises, luxury hotel suite setups, private island engagements, fine dining experiences with custom menus, and destination proposals at world-class resorts. These often include professional styling, photography, videography, and coordinated surprises.",
  },
];

/* ------------------------------------------------------------------ */
/*  PROPOSAL CARD COMPONENT                                            */
/* ------------------------------------------------------------------ */

function ProposalCard({ item, index }: { item: ProposalIdea; index: number }) {
  const isPriority = index < 6;
  const budgetLabel =
    item.budgetBreakdown && item.budgetBreakdown[0]?.range
      ? item.budgetBreakdown[0].range
      : "Budget varies";
  const category = item.category || "Proposal Idea";
  const difficulty = item.setupIdeas && item.setupIdeas.length > 4 ? "Medium" : "Easy";
  const privacy = item.atmosphere?.toLowerCase().includes("private") ? "Private" : "Semi-Private";

  return (
    <Link
      href={`/proposal-ideas/${item.slug}`}
      className="group block bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
    >
      {/* Image - 16:9 */}
      <div className="relative aspect-[16/9] overflow-hidden bg-[#F6EEE7]">
        <SmartImage
          src={item.image}
          alt={`${item.title} - romantic proposal idea guide on LoveVerse`}
          width={640}
          height={360}
          className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
          variant={isPriority ? "featured" : "card"}
          priority={isPriority}
          loading={isPriority ? undefined : "lazy"}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute top-3 left-3">
          <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[10px] font-semibold uppercase tracking-[0.1em] text-[#B76E79] shadow-sm">
            {category}
          </span>
        </div>
      </div>

      <div className="p-5 space-y-3">
        <h3 className="font-['Playfair_Display'] text-[17px] font-bold leading-[1.25] text-[#171717] group-hover:text-[#B76E79] transition-colors duration-300 line-clamp-2">
          {item.title}
        </h3>

        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-50 rounded-full text-[10px] font-medium text-gray-600">
            <DollarSign size={10} />
            {budgetLabel}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-50 rounded-full text-[10px] font-medium text-gray-600">
            <Star size={10} />
            {difficulty}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-50 rounded-full text-[10px] font-medium text-gray-600">
            <Shield size={10} />
            {privacy}
          </span>
        </div>

        <div className="inline-flex items-center gap-1.5 pt-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#B76E79] group-hover:gap-2.5 transition-all duration-300">
          Read Guide
          <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/*  PAGINATION COMPONENT                                               */
/* ------------------------------------------------------------------ */

function PremiumPagination({
  currentPage,
  totalPages,
  totalItems,
  onPageChange,
}: {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  onPageChange: (page: number) => void;
}) {
  const startItem = (currentPage - 1) * ITEMS_PER_PAGE + 1;
  const endItem = Math.min(currentPage * ITEMS_PER_PAGE, totalItems);

  const getPageNumbers = () => {
    const pages: (number | "...")[] = [];
    const delta = 1;
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage - delta > 2) pages.push("...");
      for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
        pages.push(i);
      }
      if (currentPage + delta < totalPages - 1) pages.push("...");
      if (totalPages > 1) pages.push(totalPages);
    }
    return pages;
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-[13px] text-gray-500 font-medium">
        Showing <span className="text-[#171717] font-semibold">{startItem}–{endItem}</span> of{" "}
        <span className="text-[#171717] font-semibold">{totalItems}</span> proposal ideas
      </p>

      <nav aria-label="Proposal ideas pagination" className="flex items-center gap-2">
        {currentPage > 1 ? (
          <button
            onClick={() => onPageChange(currentPage - 1)}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:border-[#B76E79]/40 hover:bg-[#B76E79]/5 transition-all"
            aria-label="Previous page"
          >
            <ChevronLeft size={16} />
            <span className="hidden sm:inline">Previous</span>
          </button>
        ) : (
          <span className="inline-flex items-center gap-2 rounded-xl border border-gray-100 bg-gray-50 px-4 py-2.5 text-sm font-semibold text-gray-300 pointer-events-none opacity-50">
            <ChevronLeft size={16} />
            <span className="hidden sm:inline">Previous</span>
          </span>
        )}

        <div className="flex items-center gap-1">
          {getPageNumbers().map((page, idx) =>
            page === "..." ? (
              <span key={`ellipsis-${idx}`} className="w-10 h-10 flex items-center justify-center text-sm text-gray-400">…</span>
            ) : (
              <button
                key={page}
                onClick={() => onPageChange(page as number)}
                className={`w-10 h-10 flex items-center justify-center rounded-xl text-sm font-bold transition-all ${
                  currentPage === page
                    ? "bg-gradient-to-r from-[#6b1d3a] via-[#8c2548] to-[#b4536f] text-white shadow-md"
                    : "border border-gray-200 bg-white text-gray-600 hover:border-[#B76E79]/40 hover:bg-[#B76E79]/5"
                }`}
                aria-current={currentPage === page ? "page" : undefined}
                aria-label={`Page ${page}`}
              >
                {page}
              </button>
            )
          )}
        </div>

        {currentPage < totalPages ? (
          <button
            onClick={() => onPageChange(currentPage + 1)}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:border-[#B76E79]/40 hover:bg-[#B76E79]/5 transition-all"
            aria-label="Next page"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight size={16} />
          </button>
        ) : (
          <span className="inline-flex items-center gap-2 rounded-xl border border-gray-100 bg-gray-50 px-4 py-2.5 text-sm font-semibold text-gray-300 pointer-events-none opacity-50">
            <span className="hidden sm:inline">Next</span>
            <ChevronRight size={16} />
          </span>
        )}
      </nav>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  MAIN COMPONENT                                                     */
/* ------------------------------------------------------------------ */

export default function ProposalIdeasPage({
  currentPage = 1,
}: {
  currentPage?: number;
}) {
  const [page, setPage] = useState(currentPage);
  const [searchQuery, setSearchQuery] = useState("");
  const totalPages = Math.ceil(proposalIdeas.length / ITEMS_PER_PAGE);
  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const paginatedIdeas = proposalIdeas.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  const featuredProposal = proposalIdeas[0];
  const trendingIdeas = proposalIdeas.slice(1, 4);
  const featuredIdeas = proposalIdeas.slice(0, 6);

  const filteredIdeas = useMemo(() => {
    if (!searchQuery.trim()) return paginatedIdeas;
    const q = searchQuery.toLowerCase();
    return proposalIdeas
      .filter(
        (idea) =>
          idea.title.toLowerCase().includes(q) ||
          idea.category?.toLowerCase().includes(q) ||
          idea.description?.toLowerCase().includes(q) ||
          idea.atmosphere?.toLowerCase().includes(q) ||
          idea.perfectFor?.toLowerCase().includes(q)
      )
      .slice(0, ITEMS_PER_PAGE);
  }, [searchQuery, paginatedIdeas]);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
    const url = newPage === 1 ? "/proposal-ideas" : `/proposal-ideas/${newPage}`;
    window.history.pushState({}, "", url);
  };

  return (
    <section className="bg-[#FFFDF9] pb-32 pt-[120px] sm:pt-[140px]">
      {/* ================================================================ */}
      {/*  1. HERO                                                         */}
      {/* ================================================================ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FFF8F5] via-[#FFFDF9] to-transparent">
        <div className="absolute top-[-150px] right-[-150px] w-[400px] h-[400px] rounded-full bg-[#B76E79]/5 blur-[100px]" />
        <div className="absolute bottom-[-100px] left-[-100px] w-[300px] h-[300px] rounded-full bg-[#B76E79]/3 blur-[80px]" />

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6">
          {/* Trust Badges + EEAT */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-[11px] font-medium uppercase tracking-[0.15em]">
            <div className="inline-flex items-center gap-2 border-b border-[#B76E79]/20 pb-2 text-[#B76E79]">
              <Users size={14} />
              <span>12,000+ couples inspired</span>
            </div>
            <div className="inline-flex items-center gap-2 border-b border-[#B76E79]/20 pb-2 text-[#B76E79]/70">
              <Heart size={14} />
              <span>LoveVerse Editorial Team</span>
            </div>
          </div>

          {/* Last Reviewed + Reading Time + Updated */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-3 text-[10px] font-medium text-gray-400 uppercase tracking-[0.1em]">
            <span>Last Reviewed: July 2026</span>
            <span className="w-px h-3 bg-gray-200" />
            <span>Reading Time: 12 min</span>
            <span className="w-px h-3 bg-gray-200" />
            <span>Updated: July 26, 2026</span>
          </div>

          {/* H1 Title */}
          <h1 className="font-['Playfair_Display'] mt-8 text-[44px] sm:text-[64px] lg:text-[88px] font-bold leading-[0.92] tracking-[-0.03em] text-[#171717] text-center">
            Proposal
            <span className="block italic text-[#B76E79]">Ideas</span>
          </h1>

          {/* Description */}
          <p className="mt-6 text-[16px] sm:text-[18px] leading-[1.8] text-[#4a4a4a] max-w-[1100px] mx-auto text-center">
            Discover 200+ handpicked romantic proposal ideas — from luxury beach engagements
            and rooftop surprises to intimate at-home moments and destination adventures. Every
            love story deserves an unforgettable beginning.
          </p>

          {/* Search Bar */}
          <div className="mt-8 max-w-[520px] mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search proposal ideas…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-2xl text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-[#B76E79]/40 focus:ring-2 focus:ring-[#B76E79]/10 transition-all shadow-sm"
              />
            </div>
          </div>

          {/* Featured Categories Chips */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {["Beach", "Rooftop", "Romantic", "Destination", "Surprise", "Home", "Adventure", "Budget-Friendly"].map(
              (cat) => (
                <Link
                  key={cat}
                  href={`/proposal-ideas/${cat.toLowerCase().replace(/\s+/g, "-")}-proposals`}
                  className="px-4 py-2 bg-white/80 border border-gray-200 rounded-full text-[11px] font-semibold text-gray-600 hover:border-[#B76E79]/40 hover:text-[#B76E79] hover:bg-[#B76E79]/5 transition-all"
                >
                  {cat}
                </Link>
              )
            )}
          </div>

          {/* Quick Stats */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-[700px] mx-auto">
            {[
              { number: "200+", label: "Proposal Ideas" },
              { number: "50+", label: "Planning Guides" },
              { number: "25+", label: "Destinations" },
              { number: "12K+", label: "Couples Inspired" },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-2xl border border-gray-100">
                <p className="font-['Playfair_Display'] text-[28px] font-bold text-[#B76E79]">{stat.number}</p>
                <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-gray-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/*  2. FEATURED PROPOSAL IDEAS                                      */}
      {/* ================================================================ */}
      <section className="mt-20 max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Editor's Pick</p>
            <h2 className="font-['Playfair_Display'] mt-3 text-[32px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.03em] text-[#171717]">
              Featured Proposal Ideas
            </h2>
          </div>
          <p className="max-w-[360px] text-[14px] leading-[1.8] text-[#4a4a4a]/70">
            Handpicked proposal stories crafted by our editorial team for maximum romance and impact.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Hero / First card takes 2 columns */}
          <Link
            href={`/proposal-ideas/${featuredProposal.slug}`}
            className="group relative block col-span-1 md:col-span-2 h-[350px] sm:h-[450px] overflow-hidden rounded-2xl"
          >
            <SmartImage
              src={featuredProposal.image}
              alt={featuredProposal.title}
              fill
              sizes="(max-width: 768px) 100vw, 66vw"
              className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
              variant="featured"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-[#171717]/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
              <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.3em] text-[#B76E79]">Featured Story</span>
              <h3 className="font-['Playfair_Display'] mt-3 text-[28px] sm:text-[36px] font-bold text-white max-w-[500px] leading-[1.1]">
                {featuredProposal.title}
              </h3>
              <p className="mt-2 text-[14px] text-white/70 max-w-[480px] line-clamp-2">{featuredProposal.description}</p>
              <div className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/80 group-hover:text-white transition-colors">
                Read Guide <ArrowRight size={12} />
              </div>
            </div>
          </Link>

          {/* Secondary cards - 2 columns */}
          <div className="col-span-1 flex flex-col gap-4">
            {proposalIdeas.slice(1, 3).map((idea) => (
              <Link
                key={idea.slug}
                href={`/proposal-ideas/${idea.slug}`}
                className="group relative flex-1 min-h-[160px] overflow-hidden rounded-2xl"
              >
                <SmartImage
                  src={idea.image}
                  alt={idea.title}
                  fill
                  sizes="33vw"
                  className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                  variant="featured"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/70 via-[#171717]/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-white">{idea.title}</h3>
                  <div className="mt-2 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70 group-hover:text-white transition-colors">
                    Read Guide <ArrowRight size={10} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/*  3. BROWSE BY CATEGORY                                           */}
      {/* ================================================================ */}
      <section className="mt-24 max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Categories</p>
          <h2 className="font-['Playfair_Display'] mt-3 text-[32px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.03em] text-[#171717]">
            Browse by Category
          </h2>
          <p className="mt-4 text-[15px] text-[#4a4a4a] max-w-[600px] mx-auto">
            Explore our curated proposal categories to find the perfect style for your love story.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {CATEGORY_CARDS.map((cat) => (
            <Link
              key={cat.slug}
              href={`/proposal-ideas/${cat.slug}`}
              className="group relative p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-[#B76E79]/30 transition-all duration-300"
            >
              <cat.icon className="w-6 h-6 text-[#B76E79]" />
              <h3 className="font-['Playfair_Display'] mt-4 text-[17px] font-bold text-[#171717] group-hover:text-[#B76E79] transition-colors">
                {cat.title}
              </h3>
              <p className="mt-2 text-[12px] leading-[1.6] text-gray-500">{cat.description}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-[11px] font-medium text-gray-400">{cat.guideCount}</span>
                <span className="text-[11px] font-semibold text-[#B76E79] group-hover:gap-2 inline-flex items-center gap-1 transition-all">
                  Explore <ArrowRight size={11} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================================================================ */}
      {/*  4. POPULAR COLLECTIONS                                          */}
      {/* ================================================================ */}
      <section className="mt-24 max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Trending</p>
            <h2 className="font-['Playfair_Display'] mt-3 text-[32px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.03em] text-[#171717]">
              Popular Collections
            </h2>
          </div>
          <p className="max-w-[360px] text-[14px] leading-[1.8] text-[#4a4a4a]/70">
            The most loved proposal collections from our community.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          {trendingIdeas.map((idea, index) => (
            <Link
              key={idea.slug}
              href={`/proposal-ideas/${idea.slug}`}
              className="group block relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#F6EEE7]"
            >
              <SmartImage
                src={idea.image}
                alt={idea.title}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                variant="featured"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/90 via-[#171717]/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.3em] text-[#B76E79]">0{index + 1}</span>
                <h3 className="font-['Playfair_Display'] mt-3 text-[22px] font-bold text-white">{idea.title}</h3>
                <div className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/60 group-hover:text-white transition-colors">
                  Explore <ArrowRight size={12} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================================================================ */}
      {/*  5. PROPOSAL IDEAS BY BUDGET                                     */}
      {/* ================================================================ */}
      <section className="mt-24 max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Budget</p>
          <h2 className="font-['Playfair_Display'] mt-3 text-[32px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.03em] text-[#171717]">
            Proposal Ideas by Budget
          </h2>
          <p className="mt-4 text-[15px] text-[#4a4a4a] max-w-[600px] mx-auto">
            Find beautiful proposal ideas that match your budget — from intimate low-cost setups to ultra-luxury experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BUDGET_SECTIONS.map((budget) => (
            <Link
              key={budget.title}
              href={`/proposal-ideas/${budget.slug}`}
              className="group p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-[#B76E79]/30 transition-all duration-300"
            >
              <budget.icon className="w-6 h-6 text-[#B76E79]" />
              <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717] group-hover:text-[#B76E79] transition-colors">
                {budget.title}
              </h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-gray-500">{budget.description}</p>
              <div className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#B76E79] group-hover:gap-2.5 transition-all">
                Browse Ideas <ArrowRight size={11} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================================================================ */}
      {/*  6. PROPOSAL IDEAS BY RELATIONSHIP                                */}
      {/* ================================================================ */}
      <section className="mt-24 max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Relationship</p>
          <h2 className="font-['Playfair_Display'] mt-3 text-[32px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.03em] text-[#171717]">
            Proposal Ideas by Relationship
          </h2>
          <p className="mt-4 text-[15px] text-[#4a4a4a] max-w-[600px] mx-auto">
            Tailored proposal ideas based on who you are proposing to — because every relationship is unique.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {RELATIONSHIP_SECTIONS.map((rel) => (
            <Link
              key={rel.title}
              href={`/proposal-ideas/${rel.slug}`}
              className="group p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-[#B76E79]/30 transition-all duration-300"
            >
              <rel.icon className="w-6 h-6 text-[#B76E79]" />
              <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717] group-hover:text-[#B76E79] transition-colors">
                {rel.title}
              </h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-gray-500">{rel.description}</p>
              <div className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#B76E79] group-hover:gap-2.5 transition-all">
                Browse Ideas <ArrowRight size={11} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================================================================ */}
      {/*  7. PROPOSAL IDEAS BY OCCASION                                    */}
      {/* ================================================================ */}
      <section className="mt-24 max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Occasion</p>
          <h2 className="font-['Playfair_Display'] mt-3 text-[32px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.03em] text-[#171717]">
            Proposal Ideas by Occasion
          </h2>
          <p className="mt-4 text-[15px] text-[#4a4a4a] max-w-[600px] mx-auto">
            Make a special occasion even more memorable with a perfectly timed proposal.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {OCCASION_SECTIONS.map((occ) => (
            <Link
              key={occ.title}
              href={`/proposal-ideas/${occ.slug}`}
              className="group p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-[#B76E79]/30 transition-all duration-300"
            >
              <occ.icon className="w-6 h-6 text-[#B76E79]" />
              <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717] group-hover:text-[#B76E79] transition-colors">
                {occ.title}
              </h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-gray-500">{occ.description}</p>
              <div className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#B76E79] group-hover:gap-2.5 transition-all">
                Browse Ideas <ArrowRight size={11} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================================================================ */}
      {/*  8. PROPOSAL IDEAS BY LOCATION                                    */}
      {/* ================================================================ */}
      <section className="mt-24 max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Location</p>
          <h2 className="font-['Playfair_Display'] mt-3 text-[32px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.03em] text-[#171717]">
            Proposal Ideas by Location
          </h2>
          <p className="mt-4 text-[15px] text-[#4a4a4a] max-w-[600px] mx-auto">
            Discover the perfect setting for your proposal, from beachfront sunsets to mountain peaks.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {LOCATION_SECTIONS.map((loc) => (
            <Link
              key={loc.title}
              href={`/proposal-ideas/${loc.slug}`}
              className="group flex items-center gap-4 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-[#B76E79]/30 transition-all duration-300"
            >
              <loc.icon className="w-6 h-6 text-[#B76E79] flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <h3 className="font-['Playfair_Display'] text-[16px] font-bold text-[#171717] group-hover:text-[#B76E79] transition-colors">
                  {loc.title}
                </h3>
                <p className="mt-0.5 text-[12px] text-gray-500">{loc.description}</p>
              </div>
              <ArrowRight size={14} className="text-gray-300 group-hover:text-[#B76E79] transition-colors flex-shrink-0" />
            </Link>
          ))}
        </div>
      </section>

      {/* ================================================================ */}
      {/*  9. PROPOSAL PLANNING GUIDES                                     */}
      {/* ================================================================ */}
      <section className="mt-24 max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Guides</p>
          <h2 className="font-['Playfair_Display'] mt-3 text-[32px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.03em] text-[#171717]">
            Proposal Planning Guides
          </h2>
          <p className="mt-4 text-[15px] text-[#4a4a4a] max-w-[600px] mx-auto">
            Comprehensive guides to help you plan every aspect of your proposal.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PLANNING_GUIDES.map((guide) => (
            <Link
              key={guide.title}
              href={`/proposal-ideas/${guide.slug}`}
              className="group p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-[#B76E79]/30 transition-all duration-300"
            >
              <guide.icon className="w-6 h-6 text-[#B76E79]" />
              <h3 className="font-['Playfair_Display'] mt-4 text-[16px] font-bold text-[#171717] group-hover:text-[#B76E79] transition-colors">
                {guide.title}
              </h3>
              <p className="mt-2 text-[12px] leading-[1.6] text-gray-500">{guide.description}</p>
              <div className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#B76E79] group-hover:gap-2.5 transition-all">
                Read Guide <ArrowRight size={11} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================================================================ */}
      {/*  10. PROPOSAL SPEECHES                                            */}
      {/* ================================================================ */}
      <section className="mt-24 max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Words</p>
            <h2 className="font-['Playfair_Display'] mt-3 text-[32px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.03em] text-[#171717]">
              Proposal Speeches
            </h2>
          </div>
          <p className="max-w-[360px] text-[14px] leading-[1.8] text-[#4a4a4a]/70">
            Find the perfect words to express your love when you pop the question.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROPOSAL_SPEECHES.map((speech) => (
            <Link
              key={speech.title}
              href={speech.href}
              className="group p-6 bg-gradient-to-br from-white to-[#FFF8F5] rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-[#B76E79]/30 transition-all duration-300"
            >
              <speech.icon className="w-6 h-6 text-[#B76E79]" />
              <h3 className="font-['Playfair_Display'] mt-4 text-[16px] font-bold text-[#171717] group-hover:text-[#B76E79] transition-colors">
                {speech.title}
              </h3>
              <p className="mt-2 text-[12px] leading-[1.6] text-gray-500">{speech.description}</p>
              <div className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#B76E79] group-hover:gap-2.5 transition-all">
                Read More <ArrowRight size={11} />
              </div>
            </Link>
          ))}
        </div>

        {/* Quick internal links to speech-related content */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-[13px]">
          <Link href="/quotes/love-proposal-quotes" className="inline-flex items-center gap-1.5 text-[#B76E79] hover:underline font-medium">
            <MessageCircle size={14} /> Proposal Quotes
          </Link>
          <span className="text-gray-300">·</span>
          <Link href="/quotes/romantic-love-quotes" className="inline-flex items-center gap-1.5 text-[#B76E79] hover:underline font-medium">
            <Heart size={14} /> Romantic Love Quotes
          </Link>
          <span className="text-gray-300">·</span>
          <Link href="/quotes/soulmate-quotes" className="inline-flex items-center gap-1.5 text-[#B76E79] hover:underline font-medium">
            <HeartHandshake size={14} /> Soulmate Quotes
          </Link>
          <span className="text-gray-300">·</span>
          <Link href="/quotes" className="inline-flex items-center gap-1.5 text-[#B76E79] hover:underline font-medium">
            <BookOpen size={14} /> All Quotes
          </Link>
        </div>
      </section>

      {/* ================================================================ */}
      {/*  11. PROPOSAL GRID WITH PAGINATION                                */}
      {/* ================================================================ */}
      <section className="mt-24 max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">All Ideas</p>
            <h2 className="font-['Playfair_Display'] mt-3 text-[32px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.03em] text-[#171717]">
              Browse All Proposal Ideas
            </h2>
          </div>
          <p className="max-w-[360px] text-[14px] leading-[1.8] text-[#4a4a4a]/70">
            Every proposal idea, beautifully organized for effortless browsing.
          </p>
        </div>

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {(searchQuery.trim() ? filteredIdeas : paginatedIdeas).map((item, index) => (
            <ProposalCard key={item.slug} item={item} index={index} />
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-16">
          <PremiumPagination
            currentPage={page}
            totalPages={totalPages}
            totalItems={proposalIdeas.length}
            onPageChange={handlePageChange}
          />
        </div>
      </section>

      {/* ================================================================ */}
      {/*  12. INTERNAL LINKING (rich contextual links)                     */}
      {/* ================================================================ */}
      <section className="mt-24 max-w-[1400px] mx-auto px-4 sm:px-6 py-12 border-t border-gray-200">
        <div className="text-center mb-10">
          <h2 className="font-['Playfair_Display'] text-[28px] sm:text-[36px] font-bold leading-[1.1] tracking-[-0.03em] text-[#171717]">
            Explore More LoveVerse
          </h2>
          <p className="mt-3 text-[14px] text-[#4a4a4a] max-w-[500px] mx-auto">
            Discover more romantic inspiration across LoveVerse to plan your perfect love story.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { label: "Romantic Date Ideas", href: "/date-ideas" },
            { label: "Proposal Gifts", href: "/gifts/proposal-gifts" },
            { label: "Engagement Rings", href: "/gifts/luxury-romantic-gifts" },
            { label: "Personalized Gifts", href: "/gifts/personalized-romantic-gifts" },
            { label: "Soulmate Gifts", href: "/gifts/soulmate-gifts" },
            { label: "Love Stories", href: "/love-stories" },
            { label: "Proposal Quotes", href: "/quotes/love-proposal-quotes" },
            { label: "Romantic Getaways", href: "/travel/romantic-destinations" },
            { label: "Couple Bucket List", href: "/love-tools/couple-bucket-list-generator" },
            { label: "Love Letters", href: "/love-letters" },
            { label: "Wedding Gifts", href: "/gifts/wedding-gifts" },
            { label: "Experience Gifts", href: "/gifts/experience-gifts-for-couples" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex flex-col items-center justify-center p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-[#B76E79]/30 transition-all duration-300 text-center"
            >
              <span className="text-[12px] font-semibold text-[#171717]/80 group-hover:text-[#B76E79] transition-colors duration-300 leading-snug">
                {link.label}
              </span>
            </Link>
          ))}
        </div>

        {/* India Pillar Guide Spotlight Card */}
        <Link
          href="/proposal-ideas/india"
          className="mt-10 group block relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#6b1d3a] via-[#8c2548] to-[#b4536f] p-6 sm:p-8"
          aria-label="Explore Proposal Ideas in India — the ultimate guide to 15 best cities"
        >
          <div className="absolute top-[-60px] right-[-60px] w-[200px] h-[200px] rounded-full bg-white/5 blur-[40px]" />
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-4 flex-1">
              <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center flex-shrink-0">
                <MapPin size={22} className="text-white" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-white/60">Pillar Guide</p>
                <h3 className="font-['Playfair_Display'] mt-1 text-[20px] sm:text-[24px] font-bold text-white leading-tight">
                  Proposal Ideas in India
                </h3>
                <p className="mt-1 text-[13px] text-white/70 leading-relaxed">
                  Discover the 15 best cities for a proposal in India — Goa beaches, Udaipur palaces, Manali mountains,
                  Kerala backwaters & more. Complete guide with budgets, seasons, and planning tips.
                </p>
              </div>
            </div>
            <div className="inline-flex items-center gap-2 shrink-0 text-white bg-white/15 group-hover:bg-white/25 px-5 py-3 rounded-xl text-[13px] font-semibold transition-colors">
              Explore India Guide <ArrowRight size={14} />
            </div>
          </div>
        </Link>

        {/* Contextual city-specific links */}
        <div className="mt-10">
          <h3 className="text-[14px] font-semibold text-gray-500 mb-4 text-center uppercase tracking-[0.15em]">
            City-Specific Proposal Ideas
          </h3>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              "mumbai", "delhi", "bangalore", "hyderabad", "chennai", "kolkata",
              "goa", "jaipur", "udaipur", "pune", "kerala", "manali",
              "shimla", "ooty", "kochi", "visakhapatnam",
            ].map((city) => (
              <Link
                key={city}
                href={`/proposal-ideas/${city}-proposal-ideas`}
                className="px-3 py-1.5 bg-white border border-gray-100 rounded-full text-[11px] font-medium text-gray-600 hover:text-[#B76E79] hover:border-[#B76E79]/30 transition-all capitalize"
              >
                {city}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/*  13. FAQ SECTION                                                  */}
      {/* ================================================================ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-20 mt-16 border-t border-gray-200">
        <div className="text-center mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">FAQ</p>
          <h2 className="font-['Playfair_Display'] mt-3 text-[28px] sm:text-[36px] font-bold leading-[1.1] tracking-[-0.03em] text-[#171717]">
            Frequently Asked Questions About Proposals
          </h2>
          <p className="mt-3 text-[14px] text-[#4a4a4a] max-w-[500px] mx-auto">
            Everything you need to know about planning the perfect proposal.
          </p>
        </div>

        <div className="space-y-4">
          {faqItems.map((faq, index) => (
            <details
              key={index}
              className="group rounded-2xl border border-gray-100 bg-white p-5 cursor-pointer hover:border-[#B76E79]/20 transition-all"
            >
              <summary className="flex items-center justify-between text-[15px] font-semibold text-[#171717] list-none">
                <span>{faq.question}</span>
                <span className="text-[#B76E79] transition-transform duration-300 group-open:rotate-45 flex-shrink-0 ml-4">
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <path d="M8 0V16M0 8H16" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </span>
              </summary>
              <p className="mt-4 text-[14px] leading-[1.8] text-[#4a4a4a]">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ================================================================ */}
      {/*  14. NEWSLETTER CTA                                               */}
      {/* ================================================================ */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-16">
        <div className="relative overflow-hidden bg-gradient-to-br from-[#171717] to-[#2a1a1a] rounded-3xl p-10 sm:p-16 text-center">
          <div className="absolute top-[-100px] right-[-100px] w-[300px] h-[300px] rounded-full bg-[#B76E79]/10 blur-[80px]" />
          <div className="relative z-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Stay Inspired</p>
            <h2 className="font-['Playfair_Display'] mt-5 text-[32px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.03em] text-white">
              Get Weekly Proposal
              <span className="block italic text-[#B76E79]">Inspiration & Tips</span>
            </h2>
            <p className="mt-4 text-[15px] text-white/50 max-w-[500px] mx-auto">
              Join 12,000+ subscribers receiving curated proposal ideas, planning tips, and romantic inspiration every week.
            </p>

            <form
              className="mt-8 max-w-[480px] mx-auto flex flex-col sm:flex-row gap-3"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-5 py-3.5 bg-white/10 border border-white/20 rounded-2xl text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#B76E79]/50 focus:ring-2 focus:ring-[#B76E79]/20 transition-all"
              />
              <button
                type="submit"
                className="px-6 py-3.5 bg-[#B76E79] hover:bg-[#a55d68] text-white text-sm font-semibold rounded-2xl transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
            <p className="mt-3 text-[11px] text-white/30">No spam. Unsubscribe anytime.</p>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/*  STRUCTURED DATA - JSON-LD                                       */}
      {/* ================================================================ */}

      {/* BreadcrumbList Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" },
              { "@type": "ListItem", position: 2, name: "Proposal Ideas", item: "https://www.myloveverse.com/proposal-ideas" },
            ],
          }),
        }}
      />

      {/* CollectionPage Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Proposal Ideas | LoveVerse",
            description: "Discover 200+ romantic proposal ideas for every couple.",
            url: "https://www.myloveverse.com/proposal-ideas",
            isPartOf: {
              "@type": "WebSite",
              name: "LoveVerse",
              url: "https://www.myloveverse.com",
            },
            about: {
              "@type": "Thing",
              name: "Proposal Ideas",
            },
          }),
        }}
      />

      {/* FAQ Schema */}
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

      {/* Article Schema for the page */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "150+ Romantic Proposal Ideas (2026) | LoveVerse",
            description:
              "Discover 150+ romantic proposal ideas for every couple. Explore beach proposals, rooftop proposals, luxury engagement ideas, surprise proposals, and more.",
            author: {
              "@type": "Organization",
              name: "LoveVerse Editorial Team",
            },
            publisher: {
              "@type": "Organization",
              name: "LoveVerse",
              logo: {
                "@type": "ImageObject",
                url: "https://www.myloveverse.com/logo.png",
              },
            },
            datePublished: "2026-01-01",
            dateModified: "2026-07-26",
            image: "https://www.myloveverse.com/og/proposal-ideas.jpg",
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": "https://www.myloveverse.com/proposal-ideas",
            },
          }),
        }}
      />

      {/* ItemList Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Best Proposal Ideas",
            numberOfItems: proposalIdeas.length,
            itemListElement: proposalIdeas.slice(0, 10).map((idea, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: idea.title,
              url: `https://www.myloveverse.com/proposal-ideas/${idea.slug}`,
            })),
          }),
        }}
      />
    </section>
  );
}