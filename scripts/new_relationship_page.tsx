import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen, Compass, Globe, Heart, MessageSquare, ShieldCheck, Sparkles, Star, Users, Clock3, Mail, TrendingUp, Award } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Relationship Advice Magazine | LoveVerse',
  description:
    'LoveVerse Relationship Advice is a luxury relationship magazine for couples, dating, romance, trust, communication, marriage, long distance relationships, and emotional intimacy.',
  keywords:
    'relationship advice, love magazine, relationship magazine, communication, trust, dating tips, romance, marriage, long distance, self growth, relationship psychology, breakup recovery, family relationships, couple tools',
};

const categories = [
  {
    title: 'Communication',
    slug: 'communication',
    description: 'Master the conversations that matter with emotion-aware communication guidance for couples.',
    icon: MessageSquare,
    theme: {
      accent: '#0f3253',
      surface: '#f8f6eb',
      hero: 'radial-gradient(circle at top left, rgba(15,50,83,0.12), transparent 42%), linear-gradient(135deg, #f7f3ea 0%, #fffdf9 100%)',
      image: 'linear-gradient(180deg, #0f3253 0%, #4f7aa9 100%)',
      label: 'Navy & Gold',
    },
  },
  {
    title: 'Trust',
    slug: 'trust',
    description: 'Build a safe, honest relationship with trust, emotional safety, and vulnerability resources.',
    icon: ShieldCheck,
    theme: {
      accent: '#126553',
      surface: '#f9f7ec',
      hero: 'radial-gradient(circle at top right, rgba(18,101,83,0.16), transparent 38%), linear-gradient(135deg, #fdf9f1 0%, #f6faf5 100%)',
      image: 'linear-gradient(180deg, #126553 0%, #70b294 100%)',
      label: 'Emerald & Cream',
    },
  },
  {
    title: 'Dating',
    slug: 'dating',
    description: 'Navigate modern dating with premium advice on attraction, green flags, and first date confidence.',
    icon: Heart,
    theme: {
      accent: '#7d3050',
      surface: '#fff1f4',
      hero: 'radial-gradient(circle at top left, rgba(125,48,80,0.16), transparent 42%), linear-gradient(135deg, #fff5f8 0%, #fef7f9 100%)',
      image: 'linear-gradient(180deg, #7d3050 0%, #c27695 100%)',
      label: 'Rose Gold',
    },
  },
  {
    title: 'Romance',
    slug: 'romance',
    description: 'Keep the spark alive with romantic rituals, surprise ideas, and daily intimacy habits.',
    icon: Sparkles,
    theme: {
      accent: '#7f2740',
      surface: '#fff3f5',
      hero: 'radial-gradient(circle at top right, rgba(127,39,64,0.16), transparent 40%), linear-gradient(135deg, #fff5f8 0%, #fef7f9 100%)',
      image: 'linear-gradient(180deg, #7f2740 0%, #c77a94 100%)',
      label: 'Rose Gold',
    },
  },
  {
    title: 'Long Distance',
    slug: 'long-distance',
    description: 'Stay connected across miles with communication, trust and creative relationship rituals.',
    icon: Globe,
    theme: {
      accent: '#264061',
      surface: '#eef4fb',
      hero: 'radial-gradient(circle at top left, rgba(38,64,97,0.16), transparent 42%), linear-gradient(135deg, #f4f8fb 0%, #fcfdff 100%)',
      image: 'linear-gradient(180deg, #264061 0%, #5a86b4 100%)',
      label: 'Sky & Indigo',
    },
  },
  {
    title: 'Conflict Resolution',
    slug: 'conflict-resolution',
    description: 'Resolve arguments with respect, healthy boundaries, and repair-focused communication.',
    icon: Compass,
    theme: {
      accent: '#2d4d4e',
      surface: '#f2f7f6',
      hero: 'radial-gradient(circle at top right, rgba(45,77,78,0.16), transparent 42%), linear-gradient(135deg, #f7fbfb 0%, #fefefe 100%)',
      image: 'linear-gradient(180deg, #2d4d4e 0%, #6a9da0 100%)',
      label: 'Teal & Amber',
    },
  },
  {
    title: 'Emotional Intimacy',
    slug: 'emotional-intimacy',
    description: 'Create deeper emotional connection through vulnerability, meaningful conversations, and safety.',
    icon: Users,
    theme: {
      accent: '#4c2c4d',
      surface: '#f9f5f8',
      hero: 'radial-gradient(circle at top left, rgba(76,44,77,0.16), transparent 42%), linear-gradient(135deg, #fcf6fb 0%, #fff9fd 100%)',
      image: 'linear-gradient(180deg, #4c2c4d 0%, #9e6d9b 100%)',
      label: 'Plum & Cream',
    },
  },
  {
    title: 'Psychology',
    slug: 'psychology',
    description: 'Understand the science of love, attachment, attraction, and long-term relationship patterns.',
    icon: BookOpen,
    theme: {
      accent: '#33415b',
      surface: '#eef1f6',
      hero: 'radial-gradient(circle at top right, rgba(51,65,91,0.16), transparent 42%), linear-gradient(135deg, #eef2f7 0%, #fbfcff 100%)',
      image: 'linear-gradient(180deg, #33415b 0%, #7f93b2 100%)',
      label: 'Slate & Silver',
    },
  },
  {
    title: 'Marriage',
    slug: 'marriage',
    description: 'Prepare for married life with communication, partnership, finance and romance strategies.',
    icon: Heart,
    theme: {
      accent: '#5c442f',
      surface: '#fbf4e7',
      hero: 'radial-gradient(circle at top left, rgba(92,68,47,0.16), transparent 42%), linear-gradient(135deg, #fef8f1 0%, #fffdf8 100%)',
      image: 'linear-gradient(180deg, #5c442f 0%, #b39167 100%)',
      label: 'Ivory & Gold',
    },
  },
  {
    title: 'Breakups',
    slug: 'breakups',
    description: 'Recover with compassion and clarity after a breakup, and build confidence for the next chapter.',
    icon: ShieldCheck,
    theme: {
      accent: '#493745',
      surface: '#f8f4f7',
      hero: 'radial-gradient(circle at top right, rgba(73,55,69,0.16), transparent 42%), linear-gradient(135deg, #f9f5f8 0%, #fff8fb 100%)',
      image: 'linear-gradient(180deg, #493745 0%, #9f7d9a 100%)',
      label: 'Charcoal & Rose',
    },
  },
  {
    title: 'Self Growth',
    slug: 'self-growth',
    description: 'Grow into a stronger partner with self-love, confidence, healthy boundaries, and emotional intelligence.',
    icon: Star,
    theme: {
      accent: '#3a5b4d',
      surface: '#eff6f1',
      hero: 'radial-gradient(circle at top left, rgba(58,91,77,0.16), transparent 42%), linear-gradient(135deg, #f6fbf7 0%, #fdfffc 100%)',
      image: 'linear-gradient(180deg, #3a5b4d 0%, #8ca98f 100%)',
      label: 'Sage & Pearl',
    },
  },
  {
    title: 'Family',
    slug: 'family',
    description: 'Balance family dynamics, expectations, and cultural differences with emotional grace and strong relationship boundaries.',
    icon: Heart,
    theme: {
      accent: '#6b4d33',
      surface: '#fdf4ea',
      hero: 'radial-gradient(circle at top left, rgba(107,77,51,0.16), transparent 42%), linear-gradient(135deg, #fff7ef 0%, #fffbf6 100%)',
      image: 'linear-gradient(180deg, #6b4d33 0%, #caa47c 100%)',
      label: 'Warm Coffee',
    },
  },
];

const featuredArticles = [
  {
    title: 'How To Communicate Better In A Relationship',
    category: 'communication',
    minutes: 12,
    tag: 'Expert Guide',
  },
  {
    title: 'How to Build Trust After Betrayal',
    category: 'trust',
    minutes: 13,
    tag: 'Trust Series',
  },
  {
    title: 'First Date Confidence Guide',
    category: 'dating',
    minutes: 11,
    tag: 'Dating Essentials',
  },
];

const editorPicks = [
  'Love Languages That Deepen Connection',
  'Attachment Styles Explained',
  'Weekly Romance Rituals',
];

const popularThisWeek = [
  { title: 'Relationship Red Flags to Watch', slug: 'communication' },
  { title: 'Long Distance Tips That Work', slug: 'long-distance' },
  { title: 'How to Keep Romance Alive', slug: 'romance' },
];

const tools = [
  'Love Language Quiz',
  'Compatibility Quiz',
  'Relationship Health Quiz',
  'Date Idea Generator',
];

export default function RelationshipAdvicePage() {
  return (
    <main className="bg-[#f7f5f7] min-h-screen">
      <section className="relative overflow-hidden bg-white py-20">
        <div className="absolute inset-x-0 top-0 h-96 bg-[radial-gradient(circle_at_top,_rgba(236,72,153,0.20),_transparent_45%)] blur-3xl" />
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.95fr_0.65fr] items-center">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#f4c3d9] bg-[#fff4f8] px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-[#c026d3] shadow-sm">
                <Sparkles className="w-4 h-4" />
                Relationship Magazine
              </span>
              <h1 className="mt-8 text-5xl sm:text-6xl lg:text-7xl font-black tracking-[-0.05em] text-[#111827] leading-tight">
                Luxury relationship guidance for every chapter of love.
              </h1>
              <p className="mt-8 max-w-2xl text-lg sm:text-xl leading-9 text-slate-600">
                Discover LoveVerse’s premium Relationship Advice hub with editorial-style guides, curated category themes, expert insights, and practical steps for couples who want more than surface-level advice.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/relationship-advice"
                  className="inline-flex items-center justify-center rounded-full bg-[#db2777] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-pink-500/20 transition hover:bg-[#be185d]"
                >
                  Explore the Magazine
                </Link>
                <Link
                  href="/tools"
                  className="inline-flex items-center justify-center rounded-full border border-[#f0d3e1] bg-white px-8 py-4 text-base font-semibold text-[#be185d] shadow-sm hover:bg-[#fff2f7] transition"
                >
                  Relationship Tools
                  <ArrowRight className="ml-3 h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="rounded-[32px] border border-[#fee2f2] bg-[#fff5f8] p-8 shadow-[0_35px_90px_rgba(248,174,220,0.18)]">
              <p className="text-sm uppercase tracking-[0.3em] text-[#be185d] font-bold">
                Luxury Editorial Focus
              </p>
              <h2 className="mt-6 text-3xl font-black text-slate-900">A premium hub built for high-value relationship content</h2>
              <p className="mt-4 text-slate-600 leading-7">
                The Relationship Advice pillar blends category-specific themes, featured guides, curated reads, and practical exercises so every page feels intentional, editorial, and memorable.
              </p>
              <div className="mt-8 grid gap-4">
                {featuredArticles.map((item) => (
                  <div key={item.title} className="rounded-[28px] border border-white bg-white p-5 shadow-sm">
                    <p className="text-sm uppercase tracking-[0.28em] text-[#9d174d] font-semibold">{item.tag}</p>
                    <h3 className="mt-3 text-xl font-bold text-slate-900">{item.title}</h3>
                    <div className="mt-4 flex items-center gap-3 text-sm text-slate-600">
                      <Clock3 className="h-4 w-4 text-[#9333ea]" />
                      <span>{item.minutes} min read</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-24">
        <div className="flex flex-col gap-4 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-[#be185d] font-semibold">Category Grid</p>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900">Explore every relationship theme with its own luxury identity</h2>
          <p className="max-w-3xl mx-auto text-lg leading-8 text-slate-600">
            Each category is curated with a unique visual theme, thoughtful guide structure, and editorial storytelling designed to support strong SEO and a premium reader experience.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.slug}
                href={`/relationship-advice/${category.slug}`}
                className="group overflow-hidden rounded-[32px] border border-[#f3d7e2] bg-white p-8 shadow-[0_20px_50px_rgba(236,72,153,0.08)] transition hover:-translate-y-1 hover:border-[#f7a8b8]"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-[#fff0f6] text-[#be185d] shadow-sm transition group-hover:bg-[#ffe4f0]">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-6 text-2xl font-bold text-slate-900">{category.title}</h3>
                <p className="mt-4 text-slate-600 leading-7">{category.description}</p>
                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#be185d]">
                  <span>Read the guide</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
                <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#fff0f6] px-3 py-2 text-xs uppercase tracking-[0.28em] text-[#be185d]">
                  {category.theme.label}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="bg-[#fff4f9] py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col gap-4 text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-[#be185d] font-semibold">Featured Articles</p>
            <h2 className="text-4xl sm:text-5xl font-black text-slate-900">Editor-approved stories that feel premium and practical</h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <article className="rounded-[32px] border border-[#f9d6e6] bg-white p-10 shadow-[0_25px_70px_rgba(236,72,153,0.08)]">
              <span className="inline-flex rounded-full bg-[#fce7f3] px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#c026d3]">Featured Guide</span>
              <h3 className="mt-6 text-4xl font-black text-slate-900">How To Communicate Better In A Relationship</h3>
              <p className="mt-6 text-lg leading-8 text-slate-600">
                A luxury editorial guide to help couples speak with clarity, listen with empathy, and build stronger daily connection through intentional communication.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-slate-600">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#f8def2] px-4 py-2">
                  <Clock3 className="h-4 w-4 text-[#9d174d]" />
                  12 min read
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#eef2ff] px-4 py-2 text-[#3730a3]">
                  <Award className="h-4 w-4" />
                  Expert Guide
                </span>
              </div>
              <div className="mt-10 rounded-[28px] bg-[#fdf2f8] p-6 text-slate-700">
                <p className="font-semibold text-slate-900">Why this guide matters</p>
                <p className="mt-3 leading-7">
                  It combines narrative storytelling, practical tools, and relationship psychology so couples feel guided every step of the way from confusion to clarity.
                </p>
              </div>
            </article>

            <div className="grid gap-4">
              {featuredArticles.map((item) => (
                <article key={item.title} className="rounded-[28px] border border-[#f7d6e3] bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between gap-4">
                    <h4 className="text-xl font-bold text-slate-900">{item.title}</h4>
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#fff0f6] px-3 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#be185d]">{item.tag}</span>
                  </div>
                  <div className="mt-4 flex items-center gap-3 text-sm text-slate-600">
                    <Clock3 className="h-4 w-4 text-[#9333ea]" />
                    <span>{item.minutes} min read</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-24">
        <div className="grid gap-10 xl:grid-cols-[0.9fr_0.5fr]">
          <div className="space-y-10">
            <article className="rounded-[32px] border border-[#f3d7e2] bg-white p-10 shadow-[0_35px_90px_rgba(236,72,153,0.08)]">
              <p className="text-sm uppercase tracking-[0.3em] text-[#be185d] font-semibold">Editor Picks</p>
              <h2 className="mt-5 text-3xl font-black text-slate-900">Premium reads selected by LoveVerse editors</h2>
              <div className="mt-8 space-y-4">
                {editorPicks.map((pick) => (
                  <div key={pick} className="rounded-3xl border border-[#fde4ee] bg-[#fff4f8] p-6">
                    <p className="font-semibold text-slate-900">{pick}</p>
                    <p className="mt-2 text-slate-600 text-sm leading-6">An editorial selection designed to deepen your relationship insight with graceful guidance and practical takeaways.</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-[32px] border border-[#f3d7e2] bg-white p-10 shadow-[0_35px_90px_rgba(236,72,153,0.08)]">
              <p className="text-sm uppercase tracking-[0.3em] text-[#be185d] font-semibold">Popular This Week</p>
              <h2 className="mt-5 text-3xl font-black text-slate-900">The relationship guides couples are reading now</h2>
              <div className="mt-8 space-y-4">
                {popularThisWeek.map((item) => (
                  <Link
                    key={item.title}
                    href={`/relationship-advice/${item.slug}`}
                    className="group block rounded-3xl border border-[#fde4ee] bg-[#fff4f8] p-6 transition hover:border-[#f9c8dd]"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <p className="font-semibold text-slate-900">{item.title}</p>
                      <ArrowRight className="h-4 w-4 text-[#be185d] transition group-hover:translate-x-1" />
                    </div>
                    <p className="mt-2 text-slate-600 text-sm">A curated watchlist of the most engaging, practical relationship content this week.</p>
                  </Link>
                ))}
              </div>
            </article>
          </div>

          <aside className="space-y-6">
            <article className="rounded-[32px] border border-[#fde4ee] bg-white p-10 shadow-[0_20px_50px_rgba(236,72,153,0.08)]">
              <p className="text-sm uppercase tracking-[0.3em] text-[#be185d] font-semibold">Relationship Tools</p>
              <h2 className="mt-5 text-3xl font-black text-slate-900">Tools for better connection and clarity</h2>
              <div className="mt-8 grid gap-4">
                {tools.map((tool) => (
                  <div key={tool} className="rounded-3xl border border-[#fde4ee] bg-[#fff4f8] p-5">
                    <p className="font-semibold text-slate-900">{tool}</p>
                    <p className="mt-2 text-slate-600 text-sm">Designed to turn insight into action and help couples move from ideas to better habits.</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-[32px] border border-[#fde4ee] bg-white p-10 shadow-[0_20px_50px_rgba(236,72,153,0.08)]">
              <div className="flex items-center gap-3 text-[#be185d]">
                <Mail className="h-5 w-5" />
                <p className="text-sm uppercase tracking-[0.3em] font-semibold">Join The LoveVerse Journal</p>
              </div>
              <h2 className="mt-5 text-3xl font-black text-slate-900">Weekly relationship advice, romantic inspiration, and expert insights.</h2>
              <p className="mt-4 text-slate-600 leading-7">
                Get a curated love newsletter, exclusive relationship strategies, and premium guidance delivered to your inbox every week.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <input
                  className="min-w-0 flex-1 rounded-full border border-[#f3d7e2] bg-[#fff5f8] px-5 py-4 text-sm text-slate-900 outline-none focus:border-[#be185d]"
                  type="email"
                  placeholder="Enter your email"
                  aria-label="Email address"
                />
                <button className="inline-flex items-center justify-center rounded-full bg-[#be185d] px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-pink-500/20 hover:bg-[#9d174d] transition">
                  Subscribe
                </button>
              </div>
            </article>
          </aside>
        </div>
      </section>
    </main>
  );
}
