import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Relationship Tools | LoveVerse',
  description:
    'LoveVerse tools for couples, including quizzes, generators, and calculators to strengthen communication, trust, romance, and relationship health.',
  keywords:
    'relationship tools, love language quiz, compatibility quiz, relationship health quiz, proposal cost calculator, anniversary calculator, date generator, love percentage calculator',
  alternates: {
    canonical: "https://myloveverse.com/tools",
  },
};

const tools = [
  {
    title: 'Love Language Quiz',
    slug: 'love-language-quiz',
    description: 'Discover the love language that matters most to your partner and make every gesture feel intentional.',
  },
  {
    title: 'Compatibility Quiz',
    slug: 'compatibility-quiz',
    description: 'Measure how your relationship values, communication style, and long-term goals align.',
  },
  {
    title: 'Relationship Health Quiz',
    slug: 'relationship-health-quiz',
    description: 'Identify strengths and opportunities in your connection with thoughtful, guided questions.',
  },
  {
    title: 'Date Idea Generator',
    slug: 'date-idea-generator',
    description: 'Find curated date ideas for every mood, season, and relationship milestone.',
  },
  {
    title: 'Proposal Cost Calculator',
    slug: 'proposal-cost-calculator',
    description: 'Estimate the budget for a premium proposal experience with a luxury edge.',
  },
  {
    title: 'Anniversary Calculator',
    slug: 'anniversary-calculator',
    description: 'Keep track of milestones and discover anniversary inspiration tailored to your history.',
  },
  {
    title: 'Love Percentage Calculator',
    slug: 'love-percentage-calculator',
    description: 'A playful reflection tool to celebrate compatibility, growth, and connection.',
  },
  {
    title: 'Couple Bucket List Generator',
    slug: 'couple-bucket-list-generator',
    description: 'Create an elegant list of shared goals, travel dreams, and romantic experiences to pursue together.',
  },
];

export default function ToolsPage() {
  return (
    <main className="min-h-screen bg-[#faf7fb]">
      <section className="relative overflow-hidden bg-gradient-to-b from-[#fff7fb] via-[#fff3fc] to-[#fdf0fb] py-20">
        <div className="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-pink-100/40 to-transparent blur-3xl" />
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white/80 px-4 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-pink-600">
              Premium Relationship Tools
            </p>
            <h1 className="mt-8 text-5xl sm:text-6xl font-black tracking-[-0.04em] text-slate-900 leading-tight">
              Tools to build deeper love, clarity, and connection.
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Explore interactive resources designed to turn romance into action—quiz your compatibility, plan your next date, and strengthen the emotional foundation of your relationship.
            </p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {tools.map((tool) => (
              <Link
                key={tool.title}
                href={`/tools/${tool.slug}`}
                className="rounded-[32px] border border-pink-100 bg-white p-8 shadow-[0_20px_60px_rgba(236,72,153,0.08)] transition hover:-translate-y-1"
              >
                <p className="text-xl font-semibold text-slate-900">{tool.title}</p>
                <p className="mt-4 text-slate-600 leading-7">{tool.description}</p>
              </Link>
            ))}
          </div>
          <div className="mt-14 rounded-[32px] border border-pink-100 bg-pink-50/70 p-8 text-slate-900 shadow-[0_20px_60px_rgba(236,72,153,0.08)]">
            <h2 className="text-3xl font-black">Why LoveVerse tools?</h2>
            <p className="mt-4 text-lg leading-8 text-slate-700">
              These tools are designed to complement our luxury relationship magazine content with interactive, search-friendly experiences that engage visitors, encourage sharing, and drive repeat visits.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
