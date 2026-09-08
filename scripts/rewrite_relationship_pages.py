from pathlib import Path

page_path = Path('src/app/relationship-advice/page.tsx')
category_path = Path('src/app/relationship-advice/[category]/page.tsx')

page_text = '''import { Metadata } from 'next';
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
'''

category_text = '''import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, BookOpen, Clock3, Globe, Heart, Mail, MessageSquare, ShieldCheck, Sparkles, Star, Users, Award, TrendingUp } from 'lucide-react';

interface CategoryData {
  title: string;
  description: string;
  hero: string;
  heroTitle: string;
  heroLines: string[];
  quickFacts: string[];
  topArticles: string[];
  focusPoints: { title: string; description: string }[];
  related: { title: string; slug: string }[];
}

interface ThemeData {
  accent: string;
  surface: string;
  hero: string;
  image: string;
  label: string;
  panel: string;
}

export function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export const categoryThemes: Record<string, ThemeData> = {
  communication: {
    accent: '#0f3253',
    surface: '#f7f3ea',
    hero: 'linear-gradient(135deg, #f7f3ea 0%, #fffdf9 100%)',
    image: 'linear-gradient(180deg, #0f3253 0%, #4f7aa9 100%)',
    label: 'Navy & Gold',
    panel: '#eff4fd',
  },
  trust: {
    accent: '#126553',
    surface: '#f9f7ec',
    hero: 'linear-gradient(135deg, #fdf9f1 0%, #f6faf5 100%)',
    image: 'linear-gradient(180deg, #126553 0%, #70b294 100%)',
    label: 'Emerald & Cream',
    panel: '#ecf8ef',
  },
  dating: {
    accent: '#7d3050',
    surface: '#fff1f4',
    hero: 'linear-gradient(135deg, #fff5f8 0%, #fef7f9 100%)',
    image: 'linear-gradient(180deg, #7d3050 0%, #c27695 100%)',
    label: 'Rose Gold',
    panel: '#fff0f6',
  },
  romance: {
    accent: '#7f2740',
    surface: '#fff3f5',
    hero: 'linear-gradient(135deg, #fff5f8 0%, #fef7f9 100%)',
    image: 'linear-gradient(180deg, #7f2740 0%, #c77a94 100%)',
    label: 'Rose Gold',
    panel: '#fff1f5',
  },
  'long-distance': {
    accent: '#264061',
    surface: '#eef4fb',
    hero: 'linear-gradient(135deg, #f4f8fb 0%, #fcfdff 100%)',
    image: 'linear-gradient(180deg, #264061 0%, #5a86b4 100%)',
    label: 'Sky & Indigo',
    panel: '#eef5fb',
  },
  'conflict-resolution': {
    accent: '#2d4d4e',
    surface: '#f2f7f6',
    hero: 'linear-gradient(135deg, #f7fbfb 0%, #fefefe 100%)',
    image: 'linear-gradient(180deg, #2d4d4e 0%, #6a9da0 100%)',
    label: 'Teal & Amber',
    panel: '#eef7f6',
  },
  'emotional-intimacy': {
    accent: '#4c2c4d',
    surface: '#f9f5f8',
    hero: 'linear-gradient(135deg, #fcf6fb 0%, #fff9fd 100%)',
    image: 'linear-gradient(180deg, #4c2c4d 0%, #9e6d9b 100%)',
    label: 'Plum & Cream',
    panel: '#f9f2f7',
  },
  psychology: {
    accent: '#33415b',
    surface: '#eef1f6',
    hero: 'linear-gradient(135deg, #eef2f7 0%, #fbfcff 100%)',
    image: 'linear-gradient(180deg, #33415b 0%, #7f93b2 100%)',
    label: 'Slate & Silver',
    panel: '#eff3f9',
  },
  marriage: {
    accent: '#5c442f',
    surface: '#fbf4e7',
    hero: 'linear-gradient(135deg, #fef8f1 0%, #fffdf8 100%)',
    image: 'linear-gradient(180deg, #5c442f 0%, #b39167 100%)',
    label: 'Ivory & Gold',
    panel: '#fbf1e5',
  },
  breakups: {
    accent: '#493745',
    surface: '#f8f4f7',
    hero: 'linear-gradient(135deg, #f9f5f8 0%, #fff8fb 100%)',
    image: 'linear-gradient(180deg, #493745 0%, #9f7d9a 100%)',
    label: 'Charcoal & Rose',
    panel: '#f9f2f8',
  },
  'self-growth': {
    accent: '#3a5b4d',
    surface: '#eff6f1',
    hero: 'linear-gradient(135deg, #f6fbf7 0%, #fdfffc 100%)',
    image: 'linear-gradient(180deg, #3a5b4d 0%, #8ca98f 100%)',
    label: 'Sage & Pearl',
    panel: '#eef7f1',
  },
  family: {
    accent: '#6b4d33',
    surface: '#fdf4ea',
    hero: 'linear-gradient(135deg, #fff7ef 0%, #fffbf6 100%)',
    image: 'linear-gradient(180deg, #6b4d33 0%, #caa47c 100%)',
    label: 'Warm Coffee',
    panel: '#fff3e8',
  },
};

const categoryMap: Record<string, CategoryData> = {
  communication: {
    title: 'Communication',
    description: 'How to communicate better in relationships, listen deeply, and avoid misunderstandings.',
    hero: 'Unlock communication that feels clear, compassionate, and courageous. Strong relationships are built on honest conversation, active listening, and emotional awareness.',
    heroTitle: 'The Art Of Communication',
    heroLines: ['Build Deeper Conversations,', 'Stronger Understanding,', 'And Lasting Connection.'],
    quickFacts: [
      'Healthy communication is the foundation of lasting romance.',
      'Listening is as important as speaking.',
      'Conflict can become connection with the right tools.',
    ],
    topArticles: [
      'How to Communicate Better in a Relationship',
      'Healthy Communication Habits',
      'Deep Questions for Couples',
      'Difficult Conversations Guide',
      'How to Stop Misunderstandings',
      'Communication Mistakes Couples Make',
      'How to Express Feelings',
      'How to Become a Better Listener',
      'Conflict-Free Communication',
      'Daily Relationship Check-Ins',
    ],
    focusPoints: [
      {
        title: 'Why it matters',
        description:
          'Clear communication prevents small frustrations from becoming deep wounds. When couples talk with empathy, they create a safe space for honesty and growth.',
      },
      {
        title: 'Common challenges',
        description:
          'Avoiding hard topics, misreading tone, and retreating into silence are common patterns. This guide helps turn those patterns into new habits.',
      },
      {
        title: 'Action steps',
        description:
          'Use structured check-ins, practice reflective listening, and set communication rituals that feel warm instead of formal.',
      },
    ],
    related: [
      { title: 'Trust', slug: 'trust' },
      { title: 'Conflict Resolution', slug: 'conflict-resolution' },
      { title: 'Emotional Intimacy', slug: 'emotional-intimacy' },
    ],
  },
  trust: {
    title: 'Trust',
    description: 'Build trust in every phase of your relationship and learn how to heal it after betrayal or distance.',
    hero: 'Trust is the quiet luxury of a relationship — a sense of safety, reliability, and emotional safety that lets love deepen without fear.',
    heroTitle: 'The Luxury of Trust',
    heroLines: ['Create Emotional Safety,', 'Build Consistent Reliability,', 'And Protect Your Connection.'],
    quickFacts: [
      'Trust grows through consistent behavior and honest communication.',
      'Rebuilding trust takes time, transparency, and empathy.',
      'Jealousy is often a symptom, not the cause.',
    ],
    topArticles: [
      'How to Build Trust',
      'How to Rebuild Trust',
      'Trust Issues Explained',
      'Signs of a Trustworthy Partner',
      'Emotional Safety in Relationships',
      'How to Stop Overthinking',
      'Jealousy in Relationships',
      'Controlling vs Caring',
      'Trust After Lies',
      'Trust After Distance',
    ],
    focusPoints: [
      {
        title: 'Why it matters',
        description:
          'Trust creates the emotional soil where intimacy grows. Without it, even the most romantic gestures can feel brittle.',
      },
      {
        title: 'Common challenges',
        description:
          'Past betrayals, unclear expectations, and inconsistent follow-through weaken trust. This guide helps you spot patterns and rebuild safety.',
      },
      {
        title: 'Action steps',
        description:
          'Practice accountability, share values, and agree on what emotional security looks like for both partners.',
      },
    ],
    related: [
      { title: 'Communication', slug: 'communication' },
      { title: 'Long Distance', slug: 'long-distance' },
      { title: 'Marriage', slug: 'marriage' },
    ],
  },
  dating: {
    title: 'Dating',
    description: 'A luxury guide to modern dating with red flags, online chemistry, and first-date confidence.',
    hero: 'Dating can feel effortless when you know the signals to look for and the boundaries to keep. This section helps you stay magnetic and grounded at every stage.',
    heroTitle: 'The Modern Dating Edit',
    heroLines: ['Recognize Healthy Chemistry,', 'Stay Confident,', 'And Meet People Who Match Your Values.'],
    quickFacts: [
      'Dating is part intuition, part preparation.',
      'Healthy boundaries make chemistry last longer.',
      'Attraction is nurtured by authenticity and curiosity.',
    ],
    topArticles: [
      'Modern Dating Guide',
      'Dating Red Flags',
      'Dating Green Flags',
      'First Date Tips',
      'Online Dating Advice',
      'How to Know Someone Likes You',
      'How Long Before Saying I Love You',
      'Healthy Dating Habits',
      'How to Build Attraction',
      'Dating Mistakes',
    ],
    focusPoints: [
      {
        title: 'Why it matters',
        description:
          'Dating is where relationships begin. Thoughtful choices, clear boundaries, and healthy curiosity help you meet someone worth keeping.',
      },
      {
        title: 'Common challenges',
        description:
          'Mixed signals, ghosting, and overthinking can erode confidence. This guide gives you practical ways to stay centered and intentional.',
      },
      {
        title: 'Action steps',
        description:
          'Use clear questions, plan memorable first dates, and reflect on what you truly want from each connection.',
      },
    ],
    related: [
      { title: 'Romance', slug: 'romance' },
      { title: 'Self Growth', slug: 'self-growth' },
      { title: 'Psychology', slug: 'psychology' },
    ],
  },
  romance: {
    title: 'Romance',
    description: 'Luxury romance guides to keep your relationship feeling fresh, inspired, and beautifully connected.',
    hero: 'Romance is not a one-time event, it is the way you show up again and again. Create rituals, surprises, and daily moments that feel thoughtful and elegant.',
    heroTitle: 'The Romance Collection',
    heroLines: ['Design Thoughtful Moments,', 'Honor Your Story,', 'And Keep Your Spark Alive.'],
    quickFacts: [
      'Romance is built through consistency, not grand gestures alone.',
      'Meaningful surprises make love feel alive.',
      'Emotional connection is the most luxurious form of attraction.',
    ],
    topArticles: [
      'How to Keep Romance Alive',
      'Daily Romantic Habits',
      'Ways to Surprise Your Partner',
      'How to Be More Romantic',
      'Romantic Ideas for Couples',
      'Love Languages Guide',
      'Romantic Text Messages',
      'Relationship Goals',
      'Emotional Connection',
      'Creating Special Moments',
    ],
    focusPoints: [
      {
        title: 'Why it matters',
        description:
          'Romance is the emotional signature of a relationship. It tells your partner that they are valued and remembered.',
      },
      {
        title: 'Common challenges',
        description:
          'Routine, fatigue, and hesitation can dim romance. This section helps you design gentle rituals that feel sustainable.',
      },
      {
        title: 'Action steps',
        description:
          'Plan small surprises, write thoughtful notes, and create moments that honor your shared story.',
      },
    ],
    related: [
      { title: 'Communication', slug: 'communication' },
      { title: 'Marriage', slug: 'marriage' },
      { title: 'Date Ideas', slug: 'dating' },
    ],
  },
  'long-distance': {
    title: 'Long Distance',
    description: 'A premium long distance relationship guide for staying connected, trusting the process, and closing the distance.',
    hero: 'Love that travels across miles deserves special care. This guide helps you build rituals, trust, and emotional closeness when distance is part of your story.',
    heroTitle: 'The Distance Handbook',
    heroLines: ['Create Shared Rituals,', 'Stay Emotionally Close,', 'And Plan with Purpose.'],
    quickFacts: [
      'Communication rhythms are essential for long distance romance.',
      'Trust and consistency are the strongest anchors.',
      'Shared rituals create a sense of presence across time zones.',
    ],
    topArticles: [
      'Long Distance Relationship Guide',
      'Virtual Date Ideas',
      'How to Stay Connected',
      'Long Distance Communication',
      'Long Distance Trust Building',
      'Gift Ideas for Long Distance Couples',
      'Managing Time Zones',
      'Closing the Distance',
      'Long Distance Success Stories',
      'Long Distance Problems',
    ],
    focusPoints: [
      {
        title: 'Why it matters',
        description:
          'Distance can be an invitation to deepen emotional intimacy and creativity rather than a test of endurance.',
      },
      {
        title: 'Common challenges',
        description:
          'Loneliness, uncertain timelines, and feeling disconnected are real. This guide gives you structure and shared rituals that feel meaningful.',
      },
      {
        title: 'Action steps',
        description:
          'Create weekly check-ins, curate shared experiences, and plan the next visit with intention.',
      },
    ],
    related: [
      { title: 'Trust', slug: 'trust' },
      { title: 'Communication', slug: 'communication' },
      { title: 'Breakups', slug: 'breakups' },
    ],
  },
  'conflict-resolution': {
    title: 'Conflict Resolution',
    description: 'Turn arguments into repair opportunities with structured, respectful conflict tools.',
    hero: 'Conflict does not need to feel destructive. When handled with care, it can deepen understanding and strengthen trust.',
    heroTitle: 'The Repair Guide',
    heroLines: ['Manage Disagreements with Care,', 'Honor Emotional Safety,', 'And Return to Connection.'],
    quickFacts: [
      'Healthy fighting rules keep respect intact.',
      'Apologies are more powerful when they are specific and sincere.',
      'Boundaries are a relationship superpower.',
    ],
    topArticles: [
      'How to Resolve Arguments',
      'Healthy Fighting Rules',
      'Apologizing Effectively',
      'Forgiveness Guide',
      'How to Stop Constant Fighting',
      'Relationship Boundaries',
      'Respect During Conflict',
      'Repair Conversations',
      'Understanding Triggers',
      'Emotional Regulation',
    ],
    focusPoints: [
      {
        title: 'Why it matters',
        description:
          'Conflict is inevitable, but damage is optional. Managing friction with care preserves the relationship’s emotional safety.',
      },
      {
        title: 'Common challenges',
        description:
          'Defensiveness, withdrawal, and escalation can make small issues feel overwhelming. This guide offers tools for staying calm and connected.',
      },
      {
        title: 'Action steps',
        description:
          'Practice time-outs, agree on repair language, and set boundaries for disagreement before emotions run high.',
      },
    ],
    related: [
      { title: 'Communication', slug: 'communication' },
      { title: 'Trust', slug: 'trust' },
      { title: 'Emotional Intimacy', slug: 'emotional-intimacy' },
    ],
  },
  'emotional-intimacy': {
    title: 'Emotional Intimacy',
    description: 'Create closeness that feels deep, safe, and authentic through vulnerability and meaningful connection.',
    hero: 'Emotional intimacy is the quiet luxury of a relationship. It is the feeling of being truly seen, trusted, and valued by your partner.',
    heroTitle: 'The Intimacy Guide',
    heroLines: ['Open with Vulnerability,', 'Create Emotional Safety,', 'And Deepen Your Bond.'],
    quickFacts: [
      'Vulnerability is often more powerful than romance.',
      'Small rituals create big emotional rewards.',
      'Intimacy grows when both partners feel safe to share their inner worlds.',
    ],
    topArticles: [
      'Building Emotional Intimacy',
      'Emotional Connection Guide',
      'Vulnerability in Relationships',
      'How to Feel Closer',
      'Meaningful Conversations',
      'Creating Emotional Safety',
      'Love Beyond Attraction',
      'Attachment Styles',
      'Emotional Availability',
      'Strengthening Bonds',
    ],
    focusPoints: [
      {
        title: 'Why it matters',
        description:
          'Emotional intimacy is what makes a relationship feel safe, supportive, and deeply satisfying beyond physical attraction.',
      },
      {
        title: 'Common challenges',
        description:
          'Fear of rejection, comparison, and emotional distance can make intimacy feel risky. This guide helps you create predictable safety for sharing.',
      },
      {
        title: 'Action steps',
        description:
          'Ask deeper questions, share how you feel in real time, and validate each other’s experience without fixing it.',
      },
    ],
    related: [
      { title: 'Communication', slug: 'communication' },
      { title: 'Psychology', slug: 'psychology' },
      { title: 'Marriage', slug: 'marriage' },
    ],
  },
  psychology: {
    title: 'Psychology',
    description: 'Understand love through attachment styles, emotional needs, attraction, and commitment science.',
    hero: 'Relationship psychology helps you turn emotion into understanding. These insights make your choices clearer and your love more intentional.',
    heroTitle: 'The Psychology of Love',
    heroLines: ['Study Your Patterns,', 'Understand Your Needs,', 'And Build More Intentional Connection.'],
    quickFacts: [
      'Attachment styles shape how we connect and react in relationships.',
      'Emotional needs are the operating system of love.',
      'Psychology can make romance feel both rich and reliable.',
    ],
    topArticles: [
      'Attachment Styles',
      'Relationship Psychology Basics',
      'Why People Fall in Love',
      'Love and the Brain',
      'Relationship Patterns',
      'Emotional Needs',
      'Relationship Habits',
      'Psychology of Attraction',
      'Psychology of Trust',
      'Psychology of Commitment',
    ],
    focusPoints: [
      {
        title: 'Why it matters',
        description:
          'Psychology gives you a map for how love works. It helps you navigate your needs, patterns, and the ways you grow together.',
      },
      {
        title: 'Common challenges',
        description:
          'Without understanding your emotional wiring, you can misread signals or repeat unhelpful patterns. This guide helps you interrupt those cycles.',
      },
      {
        title: 'Action steps',
        description:
          'Learn your attachment style, notice your relationship narratives, and choose habits that support emotional stability.',
      },
    ],
    related: [
      { title: 'Self Growth', slug: 'self-growth' },
      { title: 'Communication', slug: 'communication' },
      { title: 'Marriage', slug: 'marriage' },
    ],
  },
  marriage: {
    title: 'Marriage',
    description: 'Luxury marriage advice for engaged and married couples seeking partnership, planning, and enduring romance.',
    hero: 'Marriage is the long-form version of love. This section helps you build partnership, plan with intention, and keep romance alive through commitment.',
    heroTitle: 'The Marriage Guide',
    heroLines: ['Plan Together,', 'Stay Connected,', 'And Keep Your Partnership Strong.'],
    quickFacts: [
      'Marriage is a partnership built on shared vision and practical systems.',
      'Financial conversations can be romantic when handled as shared planning.',
      'Long-term romance is intentional, not accidental.',
    ],
    topArticles: [
      'Preparing for Marriage',
      'Questions Before Marriage',
      'Marriage Communication',
      'Financial Planning for Couples',
      'Marriage Expectations',
      'Strong Marriage Habits',
      'Marriage Goals',
      'Marriage and Romance',
      'Building Partnership',
      'Long-Term Commitment',
    ],
    focusPoints: [
      {
        title: 'Why it matters',
        description:
          'Marriage is both a celebration and a structure. Smart preparation makes the next chapter feel confident and connected.',
      },
      {
        title: 'Common challenges',
        description:
          'Assumptions, financial stress, and mismatched priorities are common. This guide helps you create shared expectations with care.',
      },
      {
        title: 'Action steps',
        description:
          'Discuss roles, plan together, and build rituals that keep your partnership feeling purposeful and romantic.',
      },
    ],
    related: [
      { title: 'Trust', slug: 'trust' },
      { title: 'Romance', slug: 'romance' },
      { title: 'Family', slug: 'family' },
    ],
  },
  breakups: {
    title: 'Breakups',
    description: 'Healing after heartbreak with a premium guide to recovery, closure, and self care.',
    hero: 'Breakups are one of life’s hardest transitions. This guide offers compassion, structure, and strength for moving forward with grace.',
    heroTitle: 'The Breakup Recovery Guide',
    heroLines: ['Honor Your Healing,', 'Build New Boundaries,', 'And Reclaim Your Confidence.'],
    quickFacts: [
      'Healing is not linear, but it is possible.',
      'Healthy boundaries are the strongest gift you can give yourself.',
      'Closure often comes from understanding, not approval.',
    ],
    topArticles: [
      'How to Heal After a Breakup',
      'Moving On Guide',
      'Letting Go',
      'No Contact Rule',
      'Self Care After Breakup',
      'Finding Confidence Again',
      'When to Get Back Together',
      'Closure Guide',
      'Heartbreak Recovery',
      'Life After Breakup',
    ],
    focusPoints: [
      {
        title: 'Why it matters',
        description:
          'Breakup recovery is an act of self-respect. It creates the emotional space needed to become a healthier partner in the future.',
      },
      {
        title: 'Common challenges',
        description:
          'Grief, loneliness, and second-guessing can feel overwhelming. This guide helps you build small healing habits that feel supportive.',
      },
      {
        title: 'Action steps',
        description:
          'Create a simple self-care plan, set emotional boundaries, and prioritize the relationships that help you grow.',
      },
    ],
    related: [
      { title: 'Self Growth', slug: 'self-growth' },
      { title: 'Emotional Intimacy', slug: 'emotional-intimacy' },
      { title: 'Dating', slug: 'dating' },
    ],
  },
  'self-growth': {
    title: 'Self Growth',
    description: 'Become a stronger partner through self love, confidence, boundaries, and emotional intelligence.',
    hero: 'Great relationships are built by people who are also committed to growing themselves. This guide helps you bring your best self to love.',
    heroTitle: 'The Self Growth Playbook',
    heroLines: ['Build Confidence,', 'Strengthen Boundaries,', 'And Bring Your Best Self to Love.'],
    quickFacts: [
      'Self love is the foundation of healthy boundaries.',
      'Confidence makes vulnerability easier.',
      'Growth in a relationship is both individual and shared.',
    ],
    topArticles: [
      'Self Love Guide',
      'Confidence in Relationships',
      'Healthy Boundaries',
      'Personal Growth',
      'Emotional Intelligence',
      'Relationship Readiness',
      'Building Self Worth',
      'Managing Anxiety',
      'Creating Balance',
      'Becoming a Better Partner',
    ],
    focusPoints: [
      {
        title: 'Why it matters',
        description:
          'Relationships thrive when both people are willing to do self work. Personal growth also makes love feel more generous and stable.',
      },
      {
        title: 'Common challenges',
        description:
          'Self-doubt, boundary confusion, and emotional overwhelm can interfere with connection. This guide offers gentle, practical growth steps.',
      },
      {
        title: 'Action steps',
        description:
          'Practice daily self-reflection, clarify your values, and choose habits that support both individual wellbeing and your shared life.',
      },
    ],
    related: [
      { title: 'Psychology', slug: 'psychology' },
      { title: 'Dating', slug: 'dating' },
      { title: 'Marriage', slug: 'marriage' },
    ],
  },
  family: {
    title: 'Family',
    description: 'Balance family dynamics, expectations, and cultural differences with emotional grace and strong relationship boundaries.',
    hero: 'Family relationships shape how we love. This guide helps you navigate expectations, support systems, and the wide variety of family dynamics that influence your relationship.',
    heroTitle: 'The Family Guide',
    heroLines: ['Honor Your Heritage,', 'Set Strong Boundaries,', 'And Protect Your Partnership.'],
    quickFacts: [
      'Family cycles can feel intense during major relationship moments.',
      'Healthy boundaries protect your partnership without shutting people out.',
      'Cultural differences can be an asset when handled with curiosity.',
    ],
    topArticles: [
      'Meeting the Parents',
      'Family Expectations',
      'Managing Family Conflicts',
      'Relationship and Family Balance',
      'Cultural Differences',
      'In-Law Relationships',
      'Family Boundaries',
      'Relationship Support Systems',
      'Marriage and Families',
      'Creating Healthy Dynamics',
    ],
    focusPoints: [
      {
        title: 'Why it matters',
        description:
          'Family relationships are part of the broader love story. When addressed thoughtfully, they can be a source of support rather than stress.',
      },
      {
        title: 'Common challenges',
        description:
          'Pressure from family, differing traditions, and boundary confusion are common. This guide helps you keep your partnership centered while honoring your values.',
      },
      {
        title: 'Action steps',
        description:
          'Set clear expectations with loved ones, talk about family goals as a couple, and choose compromise from a place of respect.',
      },
    ],
    related: [
      { title: 'Marriage', slug: 'marriage' },
      { title: 'Trust', slug: 'trust' },
      { title: 'Emotional Intimacy', slug: 'emotional-intimacy' },
    ],
  },
};

const sidebarSections = [
  {
    title: 'Popular Reads',
    items: ['How To Build Trust', 'Love Languages', 'Attachment Styles'],
  },
  {
    title: 'Trending Now',
    items: ['Relationship Red Flags', 'Long Distance Tips', 'How to Keep Romance Alive'],
  },
  {
    title: "Editor's Picks",
    items: ['Best Articles This Month', 'Premium Relationship Stories'],
  },
];

const statCards = [
  { value: '12+', label: 'Expert Guides' },
  { value: '50+', label: 'Relationship Insights' },
  { value: '100K+', label: 'Couples Inspired' },
];

const faqDefaults = [
  {
    question: 'How should we use this category guide?',
    answer:
      'Start with the hero ideas and follow the suggested exercises. Return to the practical sections whenever you need a refresher or a relationship reset.',
  },
  {
    question: 'What makes these pages different from a blog post?',
    answer:
      'Each category page is designed for depth, context, and search visibility with editorial structure, practical tools, and multiple helpful sections.',
  },
  {
    question: 'Can this guide support my long-term relationship goals?',
    answer:
      'Yes. The structure is built to support ongoing growth, not one-off advice — from clarity and trust to intimacy and conflict repair.',
  },
  {
    question: 'How often should we revisit these ideas?',
    answer:
      'Return monthly or when challenges arise. Review the action steps and exercises as relationship rhythms shift over time.',
  },
];

function buildContentSections(category: CategoryData) {
  const base = category.title;
  return {
    introduction: [
      `LoveVerse’s ${base} guide is a luxury relationship resource for couples who want more than quick tips. It blends editorial depth with practical exercises so you can improve the ways you talk, listen, and connect.`,
      `Every section is written to help you understand the why behind your interactions and the how for creating lasting change. This is not just advice; it is a structured approach to becoming a better partner and building a stronger shared life.`,
    ],
    whyItMatters: [
      `The best relationships are rooted in the way partners communicate, trust each other, and handle the hard moments. ${base} is central to how your love feels safe, responsive, and emotionally rich.`,
      `When ${base.toLowerCase()} is strong, disagreements become repair opportunities, boundaries feel respectful instead of resentful, and both partners feel heard. That is the luxury of a relationship that works.`,
    ],
    commonChallenges: [
      `Couples often struggle with the same patterns: avoiding uncomfortable conversations, reacting too quickly, or failing to translate good intentions into clear actions. This guide helps you identify those patterns and replace them with more constructive habits.`,
      `Perfection is not required. The most meaningful change happens when both partners choose consistency over drama, curiosity over accusation, and care over correctness.`,
    ],
    expertAdvice: [
      `Leading relationship experts agree that the strongest partnerships are built on attention, accountability, and shared emotional vocabulary. This guide offers expert-backed ideas that are easy to apply in everyday life.`,
      `From question prompts to reflection exercises, the advice here is designed to feel both practical and premium — the kind of guidance you can return to again and again.`,
    ],
    practicalExercises: [
      `Set aside 15 minutes each week for a guided check-in where you take turns sharing one win, one concern, and one appreciation. The structure helps you build warmth and trust without making the conversation feel overwhelming.`,
      `Choose one action step from the focus points, practice it for seven days, and then reflect together on how it affected your connection. Small, consistent experiments often produce the deepest results.`,
    ],
    takeaways: [
      `Strong ${base.toLowerCase()} is about choosing connection over avoidance.`,
      `Real growth comes from consistent habits, not one-time declarations.`,
      `Use the sections in this guide as reference points — they are meant to be revisited as your relationship evolves.`,
    ],
  };
}

export async function generateStaticParams() {
  return Object.keys(categoryMap).map((category) => ({ category }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const data = categoryMap[resolvedParams.category];
  if (!data) {
    return {
      title: 'Relationship Advice | LoveVerse',
      description: 'LoveVerse relationship advice magazine for deep relationship content.',
    };
  }
  return {
    title: `${data.title} Relationship Guide | LoveVerse`,
    description: data.description,
    keywords: `${data.title.toLowerCase()}, relationship advice, love magazine, ${data.title.toLowerCase()} guide`,
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const resolvedParams = await params;
  const category = categoryMap[resolvedParams.category];
  const theme = categoryThemes[resolvedParams.category] ?? categoryThemes.communication;

  if (!category) {
    notFound();
  }

  const sections = buildContentSections(category);
  const featured = category.topArticles.slice(0, 4);
  const relatedCards = category.related.map((item) => ({ ...item, description: `Explore premium coverage for ${item.title.toLowerCase()} topics.`, href: `/relationship-advice/${item.slug}` }));

  return (
    <main className="min-h-screen bg-[#fbf5f9]">
      <section className="relative overflow-hidden py-20" style={{ background: theme.hero }}>
        <div className="absolute inset-x-0 top-0 h-96 bg-[radial-gradient(circle_at_top,_rgba(0,0,0,0.08),_transparent_40%)] blur-3xl" />
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
          <nav className="text-sm font-medium text-slate-700">
            <Link href="/relationship-advice" className="hover:underline">
              Relationship Advice
            </Link>
            <span className="mx-2 text-slate-400">/</span>
            <span className="font-semibold">{category.title}</span>
          </nav>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] items-center">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-3 rounded-full border border-[rgba(0,0,0,0.08)] bg-white/80 px-4 py-2 text-xs uppercase tracking-[0.3em] text-slate-700 shadow-sm">
                <Sparkles className="h-4 w-4 text-slate-700" />
                {theme.label}
              </div>
              <p className="mt-6 text-sm uppercase tracking-[0.34em] font-semibold text-slate-900">{category.title} Guide</p>
              <h1 className="mt-5 text-5xl sm:text-6xl font-black tracking-[-0.04em] text-slate-950 leading-tight">
                {category.heroTitle}
              </h1>
              <div className="mt-6 space-y-4 text-3xl font-semibold text-slate-800 leading-tight">
                {category.heroLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <p className="mt-8 text-xl leading-8 text-slate-600">{category.hero}</p>

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[28px] border border-[rgba(15,23,42,0.08)] bg-white/90 p-6 shadow-sm">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-500 font-semibold">Reading time</p>
                  <p className="mt-3 text-3xl font-black text-slate-900">12 min</p>
                </div>
                <div className="rounded-[28px] border border-[rgba(15,23,42,0.08)] bg-white/90 p-6 shadow-sm">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-500 font-semibold">Articles</p>
                  <p className="mt-3 text-3xl font-black text-slate-900">{category.topArticles.length}</p>
                </div>
              </div>
            </div>

            <div className="relative rounded-[32px] border border-[rgba(15,23,42,0.08)] bg-white p-6 shadow-[0_25px_70px_rgba(15,23,42,0.08)]">
              <div
                className="aspect-[4/3] rounded-[28px] bg-cover bg-center"
                style={{ background: theme.image }}
              />
              <div className="mt-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-500 font-semibold">Luxury Edition</p>
                  <h2 className="mt-3 text-2xl font-black text-slate-900">Category hero imagery and editorial detail</h2>
                </div>
                <span className="inline-flex items-center rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Featured</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="space-y-10">
            <div className="grid gap-5 sm:grid-cols-3">
              {statCards.map((stat) => (
                <div key={stat.label} className="rounded-[28px] bg-white p-8 shadow-sm border border-[rgba(15,23,42,0.06)]">
                  <p className="text-4xl font-black text-slate-900">{stat.value}</p>
                  <p className="mt-3 text-sm uppercase tracking-[0.28em] text-slate-500 font-semibold">{stat.label}</p>
                </div>
              ))}
            </div>

            <article className="rounded-[32px] border border-[rgba(15,23,42,0.08)] bg-white p-10 shadow-[0_35px_90px_rgba(15,23,42,0.06)]">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-500 font-semibold">Featured Guide</p>
                  <h2 className="mt-4 text-3xl font-black text-slate-900">{featured[0]}</h2>
                  <p className="mt-4 text-slate-600 leading-8">A standout curated story that blends practical relationship insight with beautiful editorial tone for modern couples.</p>
                </div>
                <div className="rounded-[24px] bg-slate-900 px-6 py-4 text-white shadow-lg shadow-slate-900/10">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-300">Premium</p>
                  <p className="mt-3 text-3xl font-black">12 min</p>
                </div>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {featured.slice(1).map((article) => (
                  <Link
                    key={article}
                    href={`/relationship-advice/${resolvedParams.category}`}
                    className="rounded-[28px] border border-[rgba(15,23,42,0.06)] bg-slate-50 p-5 transition hover:border-slate-300"
                  >
                    <p className="font-semibold text-slate-900">{article}</p>
                  </Link>
                ))}
              </div>
            </article>

            <article className="rounded-[32px] border border-[rgba(15,23,42,0.08)] bg-white p-10 shadow-[0_35px_90px_rgba(15,23,42,0.06)]">
              <h2 className="text-3xl font-black text-slate-900">Introduction</h2>
              {sections.introduction.map((paragraph) => (
                <p key={paragraph} className="mt-6 text-slate-600 leading-8">{paragraph}</p>
              ))}
            </article>

            <article className="rounded-[32px] border border-[rgba(15,23,42,0.08)] bg-white p-10 shadow-[0_35px_90px_rgba(15,23,42,0.06)]">
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="text-2xl font-black text-slate-900">Why It Matters</h3>
                  {sections.whyItMatters.map((paragraph) => (
                    <p key={paragraph} className="mt-6 text-slate-600 leading-8">{paragraph}</p>
                  ))}
                </div>
                <div>
                  <h3 className="text-2xl font-black text-slate-900">Common Challenges</h3>
                  {sections.commonChallenges.map((paragraph) => (
                    <p key={paragraph} className="mt-6 text-slate-600 leading-8">{paragraph}</p>
                  ))}
                </div>
              </div>
            </article>

            <article className="rounded-[32px] border border-[rgba(15,23,42,0.08)] bg-white p-10 shadow-[0_35px_90px_rgba(15,23,42,0.06)]">
              <h2 className="text-3xl font-black text-slate-900">Practical Exercises</h2>
              {sections.practicalExercises.map((paragraph) => (
                <p key={paragraph} className="mt-6 text-slate-600 leading-8">{paragraph}</p>
              ))}
            </article>

            <article className="rounded-[32px] border border-[rgba(15,23,42,0.08)] bg-white p-10 shadow-[0_35px_90px_rgba(15,23,42,0.06)]">
              <h2 className="text-3xl font-black text-slate-900">Key Takeaways</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {sections.takeaways.map((takeaway) => (
                  <div key={takeaway} className="rounded-[24px] border border-[rgba(15,23,42,0.06)] bg-slate-50 p-6">
                    <p className="font-semibold text-slate-900">{takeaway}</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-[32px] border border-[rgba(15,23,42,0.08)] bg-white p-10 shadow-[0_35px_90px_rgba(15,23,42,0.06)]">
              <h2 className="text-3xl font-black text-slate-900">Frequently Asked Questions</h2>
              <div className="mt-8 space-y-6">
                {faqDefaults.map((faq) => (
                  <div key={faq.question} className="rounded-[24px] border border-[rgba(15,23,42,0.06)] bg-slate-50 p-6">
                    <p className="font-semibold text-slate-900">{faq.question}</p>
                    <p className="mt-3 text-slate-600 leading-7">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>

          <aside className="space-y-6">
            <article className="rounded-[32px] border border-[rgba(15,23,42,0.08)] bg-white p-8 shadow-[0_25px_60px_rgba(15,23,42,0.08)]">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500 font-semibold">Popular Reads</p>
              <div className="mt-5 space-y-3">
                {sidebarSections[0].items.map((item) => (
                  <Link key={item} href="#" className="block rounded-3xl border border-[rgba(15,23,42,0.06)] bg-slate-50 px-4 py-4 font-medium text-slate-900 transition hover:border-slate-300">
                    {item}
                  </Link>
                ))}
              </div>
            </article>

            <article className="rounded-[32px] border border-[rgba(15,23,42,0.08)] bg-white p-8 shadow-[0_25px_60px_rgba(15,23,42,0.08)]">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500 font-semibold">Trending Now</p>
              <div className="mt-5 space-y-3">
                {sidebarSections[1].items.map((item) => (
                  <Link key={item} href="#" className="block rounded-3xl border border-[rgba(15,23,42,0.06)] bg-slate-50 px-4 py-4 font-medium text-slate-900 transition hover:border-slate-300">
                    {item}
                  </Link>
                ))}
              </div>
            </article>

            <article className="rounded-[32px] border border-[rgba(15,23,42,0.08)] bg-white p-8 shadow-[0_25px_60px_rgba(15,23,42,0.08)]">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500 font-semibold">Editor’s Picks</p>
              <div className="mt-5 space-y-3">
                {sidebarSections[2].items.map((item) => (
                  <Link key={item} href="#" className="block rounded-3xl border border-[rgba(15,23,42,0.06)] bg-slate-50 px-4 py-4 font-medium text-slate-900 transition hover:border-slate-300">
                    {item}
                  </Link>
                ))}
              </div>
            </article>

            <article className="rounded-[32px] border border-[rgba(15,23,42,0.08)] bg-white p-8 shadow-[0_25px_60px_rgba(15,23,42,0.08)]">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500 font-semibold">Author</p>
              <p className="mt-4 text-2xl font-black text-slate-900">Written By LoveVerse Editorial Team</p>
              <div className="mt-6 space-y-3 text-slate-600 leading-7">
                <p>Relationship Research</p>
                <p>Psychology Insights</p>
                <p>Romance Experts</p>
              </div>
            </article>

            <article className="rounded-[32px] border border-[rgba(15,23,42,0.08)] bg-[#fdf4ff] p-8 shadow-[0_25px_60px_rgba(236,72,153,0.08)]">
              <div className="flex items-center gap-3 text-slate-900">
                <Mail className="h-5 w-5 text-[#9333ea]" />
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] font-semibold">Join The LoveVerse Journal</p>
                  <p className="mt-2 text-slate-600 leading-7">Weekly relationship advice, romantic inspiration, and expert insights.</p>
                </div>
              </div>
              <div className="mt-6 grid gap-3">
                <input className="rounded-full border border-[rgba(15,23,42,0.08)] bg-white px-5 py-4 text-sm text-slate-900 outline-none focus:border-[#9333ea]" type="email" placeholder="Your email address" />
                <button className="rounded-full bg-[#9333ea] px-6 py-4 text-sm font-semibold text-white hover:bg-[#7c3aed] transition">Subscribe</button>
              </div>
            </article>
          </aside>
        </div>
      </section>

      <section className="bg-[#f9f5fb] py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="rounded-[32px] border border-[rgba(15,23,42,0.08)] bg-white p-10 shadow-[0_35px_90px_rgba(15,23,42,0.06)]">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500 font-semibold">Read Next</p>
                <h2 className="mt-4 text-3xl font-black text-slate-900">Related Stories</h2>
              </div>
              <Link href="/relationship-advice" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-white transition">
                View the full relationship hub
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {relatedCards.map((card) => (
                <Link key={card.slug} href={card.href} className="group overflow-hidden rounded-[28px] border border-[rgba(15,23,42,0.06)] bg-slate-50 p-6 transition hover:border-slate-300">
                  <div className="h-32 rounded-3xl bg-gradient-to-br from-[#f9f5ff] to-[#eef2ff]" />
                  <h3 className="mt-6 text-xl font-bold text-slate-900 group-hover:text-[#9333ea]">{card.title}</h3>
                  <p className="mt-3 text-sm text-slate-600 leading-6">{card.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
'''

page_path.write_text(page_text, encoding='utf-8')
category_path.write_text(category_text, encoding='utf-8')
print('Updated:', page_path, category_path)
