import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

const tools = {
  'love-language-quiz': {
    title: 'Love Language Quiz',
    description: 'Discover the love language that matters most to you and your partner so every gesture feels meaningful.',
    overview:
      'This interactive relationship tool helps couples identify whether words of affirmation, quality time, acts of service, gifts, or physical touch create the strongest emotional connection.',
    steps: [
      'Answer each question honestly and thoughtfully.',
      'Compare your primary love language with your partner’s.',
      'Use the results to make small, meaningful changes in how you express love.',
    ],
  },
  'compatibility-quiz': {
    title: 'Compatibility Quiz',
    description: 'Measure how aligned your values, communication style, and long-term goals are as a couple.',
    overview:
      'This quiz evaluates several relationship dimensions to help you understand where your connection is most compatible and where growth opportunities exist.',
    steps: [
      'Reflect on your responses calmly.',
      'Review your strengths and areas to discuss together.',
      'Use the outcomes to build a stronger shared vision.',
    ],
  },
  'relationship-health-quiz': {
    title: 'Relationship Health Quiz',
    description: 'Assess the strength of your relationship with guided questions about connection, trust, and everyday habits.',
    overview:
      'A higher-level health check that helps couples understand whether their relationship feels balanced, supportive, and emotionally nourishing.',
    steps: [
      'Answer openly about how you feel in the relationship.',
      'Look for patterns in what feels healthy and what feels stalled.',
      'Choose one growth area to focus on this week.',
    ],
  },
  'date-idea-generator': {
    title: 'Date Idea Generator',
    description: 'Generate thoughtful, romantic date ideas for every mood and milestone.',
    overview:
      'Use this tool to spark creative, luxury-inspired date plans that feel personal without being overwhelming.',
    steps: [
      'Select a mood or occasion.',
      'Review the suggested date ideas.',
      'Pick one idea and commit to making it happen.',
    ],
  },
  'proposal-cost-calculator': {
    title: 'Proposal Cost Calculator',
    description: 'Get a clear estimate for a premium proposal experience, including venue, decor, and special details.',
    overview:
      'This calculator helps you budget a proposal that feels luxurious and intentional, while staying grounded in what matters most.',
    steps: [
      'Choose the proposal style and must-have elements.',
      'Adjust your budget for decor, photography, and location.',
      'Use the estimate to plan with confidence and focus.',
    ],
  },
  'anniversary-calculator': {
    title: 'Anniversary Calculator',
    description: 'Track your milestones and discover meaningful anniversary inspiration tailored to your story.',
    overview:
      'This tool helps couples plan anniversary celebrations with thoughtful timing and personalized ideas for every significant year.',
    steps: [
      'Enter your relationship milestones.',
      'Review anniversary themes and ideas.',
      'Choose a celebration that feels intimate and memorable.',
    ],
  },
  'love-percentage-calculator': {
    title: 'Love Percentage Calculator',
    description: 'A playful reflection tool for celebrating compatibility, growth, and connection in your relationship.',
    overview:
      'Use this charming calculator to reflect on how your relationship feels today and what makes your connection unique.',
    steps: [
      'Answer the questions with curiosity, not judgment.',
      'Enjoy the playful result as a conversation starter.',
      'Use it to highlight what you appreciate most about your partner.',
    ],
  },
  'couple-bucket-list-generator': {
    title: 'Couple Bucket List Generator',
    description: 'Create an elegant list of shared goals, travel dreams, and romantic experiences to pursue together.',
    overview:
      'Generate bucket list ideas that feel luxurious, meaningful, and aligned with your relationship values.',
    steps: [
      'Select the types of experiences you want.',
      'Review beautifully curated bucket list suggestions.',
      'Pick a few goals to start planning together.',
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(tools).map((tool) => ({ tool }));
}

export async function generateMetadata({ params }: { params: { tool: string } }): Promise<Metadata> {
  const tool = tools[params.tool as keyof typeof tools];
  if (!tool) {
    return { title: 'Tool | LoveVerse', description: 'Relationship tools for couples.' };
  }
  return {
    title: `${tool.title} | LoveVerse Tools`,
    description: tool.description,
    keywords: `${tool.title.toLowerCase()}, relationship tools, couple tools, love tools`,
  };
}

export default function ToolPage({ params }: { params: { tool: string } }) {
  const tool = tools[params.tool as keyof typeof tools];
  if (!tool) {
    notFound();
  }

  return (
    <main className="bg-[#faf7fb] min-h-screen">
      <section className="relative overflow-hidden bg-gradient-to-b from-[#fff7fb] via-[#fff3fc] to-[#fdf0fb] py-20">
        <div className="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-pink-100/40 to-transparent blur-3xl" />
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
          <nav className="text-sm font-medium text-pink-600">
            <Link href="/tools" className="hover:underline">
              Relationship Tools
            </Link>
            <span className="mx-2 text-pink-300">/</span>
            <span>{tool.title}</span>
          </nav>
          <div className="mt-10 max-w-4xl">
            <p className="uppercase tracking-[0.32em] text-sm text-pink-500 font-semibold">Relationship Tool</p>
            <h1 className="mt-5 text-5xl sm:text-6xl font-black text-slate-900 leading-tight">{tool.title}</h1>
            <p className="mt-6 text-xl leading-8 text-slate-600">{tool.description}</p>
          </div>
          <div className="mt-12 rounded-[32px] border border-pink-100 bg-white p-10 shadow-[0_20px_60px_rgba(236,72,153,0.08)]">
            <h2 className="text-3xl font-bold text-slate-900">How to use this tool</h2>
            <p className="mt-4 text-slate-600 leading-8">{tool.overview}</p>
            <div className="mt-8 space-y-4">
              {tool.steps.map((step, index) => (
                <div key={step} className="rounded-3xl border border-pink-100 bg-pink-50/70 p-6">
                  <p className="font-semibold text-pink-700">Step {index + 1}</p>
                  <p className="mt-2 text-slate-700 leading-7">{step}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 rounded-[28px] bg-[#fff0f7] p-6 text-slate-700">
              <p className="font-semibold text-pink-700">Next step</p>
              <p className="mt-3 leading-7">
                When you’re ready, use the rest of LoveVerse’s relationship content to turn tool insight into action. Visit the Relationship Advice hub for magazine-style guidance and practical relationship growth.
              </p>
            </div>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            <Link
              href="/relationship-advice"
              className="rounded-3xl border border-pink-100 bg-white px-6 py-6 text-left shadow-sm hover:border-pink-200 transition"
            >
              <p className="text-sm uppercase tracking-[0.28em] text-pink-500 font-semibold">Relationship Advice</p>
              <p className="mt-4 text-xl font-bold text-slate-900">Explore the magazine hub</p>
              <p className="mt-3 text-slate-600 leading-7">Premium relationship guidance for trust, communication, romance and more.</p>
            </Link>
            <Link
              href="/tools"
              className="rounded-3xl border border-pink-100 bg-white px-6 py-6 text-left shadow-sm hover:border-pink-200 transition"
            >
              <p className="text-sm uppercase tracking-[0.28em] text-pink-500 font-semibold">All Tools</p>
              <p className="mt-4 text-xl font-bold text-slate-900">Browse every tool</p>
              <p className="mt-3 text-slate-600 leading-7">See additional quizzes, calculators, and generators for couples.</p>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
