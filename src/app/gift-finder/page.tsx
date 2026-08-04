import type { Metadata } from 'next';
import { GiftFinderWizard } from '@/components/gift-finder/GiftFinderWizard';
import {
  HERO_STATS, TRUST_STATS, QUICK_CATEGORIES,
  ROMANTIC_PLAN_STEPS, BUDGET_GUIDES, RELATIONSHIP_GUIDES,
  PERSONALITY_GUIDES, LOVE_LANGUAGE_GUIDES, COMPARISON_GIFTS,
  LOVE_STORIES, FAQS, RELATED_GUIDES, GIFT_DATABASE
} from '@/data/gift-finder/giftDatabase';
import type { GuideCard } from '@/data/gift-finder/giftDatabase';
import Link from 'next/link';
import Image from 'next/image';
import {
  Star, Award, Heart, Check, ArrowRight, Sparkles, Shield,
  ChevronLeft, ChevronRight as ChevronRightIcon,
  Wallet, Coins, Gem, Crown, Diamond, Sprout, Cake, Plane,
  Smile, Compass, Palette, UtensilsCrossed, Backpack,
  FileText, HandHeart, Gift, Clock, HeartHandshake,
  Quote, MessageCircle, Music, Flower2, Camera, Calendar,
  Globe, Landmark
} from 'lucide-react';

/* ────────────────────────────────────────────────
   LUCIDE ICON MAP
──────────────────────────────────────────────── */

const iconMap: Record<string, React.ReactNode> = {
  Wallet: <Wallet className="w-7 h-7" />,
  Coins: <Coins className="w-7 h-7" />,
  Gem: <Gem className="w-7 h-7" />,
  Sparkles: <Sparkles className="w-7 h-7" />,
  Crown: <Crown className="w-7 h-7" />,
  Diamond: <Diamond className="w-7 h-7" />,
  Sprout: <Sprout className="w-7 h-7" />,
  Cake: <Cake className="w-7 h-7" />,
  Heart: <Heart className="w-7 h-7" />,
  Plane: <Plane className="w-7 h-7" />,
  Smile: <Smile className="w-7 h-7" />,
  Compass: <Compass className="w-7 h-7" />,
  Palette: <Palette className="w-7 h-7" />,
  UtensilsCrossed: <UtensilsCrossed className="w-7 h-7" />,
  Backpack: <Backpack className="w-7 h-7" />,
  FileText: <FileText className="w-7 h-7" />,
  HandHeart: <HandHeart className="w-7 h-7" />,
  Gift: <Gift className="w-7 h-7" />,
  Clock: <Clock className="w-7 h-7" />,
  HeartHandshake: <HeartHandshake className="w-7 h-7" />,
  Quote: <Quote className="w-7 h-7" />,
  MessageCircle: <MessageCircle className="w-7 h-7" />,
  Music: <Music className="w-7 h-7" />,
  Flower2: <Flower2 className="w-7 h-7" />,
  Camera: <Camera className="w-7 h-7" />,
  Calendar: <Calendar className="w-7 h-7" />,
  Globe: <Globe className="w-7 h-7" />,
  Landmark: <Landmark className="w-7 h-7" />,
};

/* ────────────────────────────────────────────────
   SEO METADATA
──────────────────────────────────────────────── */

export const metadata: Metadata = {
  title: 'Romantic Gift Finder: Personalized Gift Ideas for India & USA | LoveVerse',
  description:
    'Find personalized romantic gift ideas for girlfriend, boyfriend, wife, or husband. Our LoveVerse Gift Finder matches by budget, personality, relationship stage, and occasion. Expert-curated gifts for couples in India and the USA.',
  openGraph: {
    title: 'Gift Finder: Find the Perfect Romantic Gift | LoveVerse',
    description:
      'Find personalized romantic gift ideas by budget, relationship, personality, and occasion. Discover the perfect gifts for girlfriends, boyfriends, wives, husbands, and couples in India and the USA.',
    url: 'https://www.myloveverse.com/gift-finder',
    siteName: 'LoveVerse',
    type: 'website',
    images: [{ url: 'https://www.myloveverse.com/og-gift-finder.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gift Finder: Find the Perfect Romantic Gift | LoveVerse',
    description:
      'Find personalized romantic gift ideas by budget, relationship, personality, and occasion.',
  },
  alternates: {
    canonical: 'https://www.myloveverse.com/gift-finder',
  },
};

/* ────────────────────────────────────────────────
   JSON-LD SCHEMA
──────────────────────────────────────────────── */

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.myloveverse.com/gift-finder',
      url: 'https://www.myloveverse.com/gift-finder',
      name: 'Gift Finder: Find the Perfect Romantic Gift for Every Occasion | LoveVerse',
      description:
        'Find personalized romantic gift ideas by budget, relationship, personality, and occasion. Discover the perfect gifts for girlfriends, boyfriends, wives, husbands, and couples in India and the USA.',
      isPartOf: { '@type': 'WebSite', name: 'LoveVerse', url: 'https://www.myloveverse.com' },
      breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.myloveverse.com' },
        { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://www.myloveverse.com/gifts' },
        { '@type': 'ListItem', position: 3, name: 'Gift Finder', item: 'https://www.myloveverse.com/gift-finder' },
      ]},
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
    {
      '@type': 'ItemList',
      name: 'Top Romantic Gifts',
      description: 'Top 10 romantic gift recommendations',
      numberOfItems: 10,
      itemListElement: GIFT_DATABASE.slice(0, 10).map((gift, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: gift.name,
        url: `https://www.myloveverse.com${gift.href}`,
      })),
    },
    {
      '@type': 'HowTo',
      name: 'How to Use the LoveVerse Gift Finder',
      description: 'Answer 5 questions to find the perfect romantic gift',
      step: [
        { '@type': 'HowToStep', position: 1, name: 'Select Recipient', text: 'Choose who the gift is for' },
        { '@type': 'HowToStep', position: 2, name: 'Choose Occasion', text: 'Select the occasion' },
        { '@type': 'HowToStep', position: 3, name: 'Set Budget', text: 'Choose your budget range' },
        { '@type': 'HowToStep', position: 4, name: 'Relationship Stage', text: 'Define your relationship stage' },
        { '@type': 'HowToStep', position: 5, name: 'Select Personality', text: 'Match their personality' },
      ],
    },
    {
      '@type': 'Organization',
      name: 'LoveVerse',
      url: 'https://www.myloveverse.com',
      logo: 'https://www.myloveverse.com/logo.png',
      description: 'Expert-curated romantic gift recommendations',
    },
    {
      '@type': 'WebSite',
      name: 'LoveVerse',
      url: 'https://www.myloveverse.com',
      potentialAction: {
        '@type': 'SearchAction',
        target: 'https://www.myloveverse.com/search?q={search_term_string}',
        'query-input': 'required name=search_term_string',
      },
    },
  ],
};

/* ────────────────────────────────────────────────
   HERO SECTION
──────────────────────────────────────────────── */

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0f0c29] via-[#1a0533] to-[#2d0a45] px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-rose-500/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-pink-500/20 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <div className="text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-rose-400/30 bg-rose-500/10 px-4 py-1.5">
            <Sparkles className="h-4 w-4 text-amber-400" />
            <span className="text-sm font-medium text-rose-200">Updated 2026</span>
          </div>

          <h1 className="font-playfair text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Find the Perfect{' '}
            <span className="bg-gradient-to-r from-rose-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
              Romantic Gift
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-rose-100/70 sm:text-xl">
            Answer 5 quick questions and our recommendation engine finds the perfect gift
            for your girlfriend, boyfriend, wife, husband, or partner.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-6">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl font-bold text-white sm:text-3xl">{stat.value}</p>
                <p className="text-xs text-rose-300/60">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <a
              href="#gift-finder"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 px-8 py-4 text-base font-bold text-white shadow-lg transition-all hover:from-rose-600 hover:to-pink-700 hover:shadow-rose-500/25 hover:-translate-y-0.5"
            >
              Find Your Perfect Gift <ArrowRight className="h-5 w-5" />
            </a>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-6">
            {TRUST_STATS.map((stat) => (
              <div key={stat.text} className="flex items-center gap-2 text-sm text-rose-200/60">
                <span className="text-rose-300">{iconMap[stat.icon] || <Gift className="w-4 h-4" />}</span>
                <span>{stat.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <p className="mb-4 text-center text-sm font-semibold uppercase tracking-wider text-rose-300/50">
            Browse Popular Categories
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {QUICK_CATEGORIES.map((cat) => (
              <Link
                key={cat.href}
                href={cat.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-rose-200/80 transition-all hover:bg-white/10 hover:text-white"
              >
                {cat.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────
   SECTION WRAPPER
──────────────────────────────────────────────── */

function SectionWrapper({ id, title, subtitle, children, className = '' }: {
  id?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`py-16 px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <h2 className="font-playfair text-3xl font-bold text-gray-900 sm:text-4xl">{title}</h2>
          {subtitle && <p className="mt-3 text-gray-600 max-w-2xl mx-auto">{subtitle}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────
   INTRO SECTION
──────────────────────────────────────────────── */

function IntroSection() {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-8">
          <h2 className="font-playfair text-2xl font-bold text-gray-900 sm:text-3xl">How the LoveVerse Gift Finder Works</h2>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            Our personalized romantic gift finder matches you with the perfect present based on who you're shopping for, the occasion, your budget, your relationship stage, and their personality. Whether you need a gift for your girlfriend, boyfriend, wife, or husband in India or the USA, we've got you covered.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 text-center">
          <div className="rounded-2xl bg-rose-50 p-6">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-rose-100 text-xl">🎯</div>
            <h3 className="font-bold text-gray-900">Tell Us Who & Why</h3>
            <p className="mt-2 text-sm text-gray-600">Select the recipient, occasion, budget, relationship stage, and their personality type. Our system analyzes 30+ data points.</p>
          </div>
          <div className="rounded-2xl bg-rose-50 p-6">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-rose-100 text-xl">🤖</div>
            <h3 className="font-bold text-gray-900">Smart Matching Engine</h3>
            <p className="mt-2 text-sm text-gray-600">Our LoveVerse Gift Score™ evaluates each gift across 5 dimensions to find the perfect match for your unique situation.</p>
          </div>
          <div className="rounded-2xl bg-rose-50 p-6">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-rose-100 text-xl">🎁</div>
            <h3 className="font-bold text-gray-900">Get Your Matches</h3>
            <p className="mt-2 text-sm text-gray-600">Receive your best match plus alternatives with ratings, prices (INR & USD), pros/cons, and personalized recommendations.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────
   SEARCH INTENT LINKS
──────────────────────────────────────────────── */

function SearchIntentLinks() {
  const links = [
    { label: 'Gifts Under ₹1,000', href: '/gifts/under-1000' },
    { label: 'Gifts Under ₹5,000', href: '/gifts/under-5000' },
    { label: 'Luxury Gifts', href: '/gifts/luxury-romantic-gifts' },
    { label: 'Experience Gifts', href: '/gifts/experience-gifts-for-couples' },
    { label: 'Long Distance Gifts', href: '/gifts/long-distance-gifts' },
    { label: 'First Anniversary', href: '/gifts/anniversary-gifts' },
    { label: 'Engagement Gifts', href: '/gifts/proposal-gifts' },
    { label: 'Handmade Gifts', href: '/gifts/personalized-romantic-gifts' },
    { label: 'Last-Minute Gifts', href: '/gifts/christmas-gifts' },
  ];

  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="mx-auto max-w-7xl">
        <p className="mb-4 text-center text-sm font-semibold uppercase tracking-wider text-gray-500">Popular Gift Categories</p>
        <div className="flex flex-wrap justify-center gap-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full border border-rose-200 bg-white px-4 py-2 text-sm text-gray-700 hover:bg-rose-50 hover:border-rose-300 transition-all"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────
   COMPLETE ROMANTIC PLAN
──────────────────────────────────────────────── */

function RomanticPlanSection() {
  return (
    <SectionWrapper
      id="romantic-plan"
      title="The Complete Romantic Plan"
      subtitle="More than a gift — a full romantic experience designed for maximum impact"
      className="bg-gradient-to-br from-rose-50 to-pink-50"
    >
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
        {ROMANTIC_PLAN_STEPS.map((step) => (
          <div key={step.title} className="rounded-2xl bg-white p-5 text-center shadow-sm border border-rose-100 hover:shadow-md transition-all">
            <div className="flex items-center justify-center mb-3 text-rose-500">
              {iconMap[step.icon] || <Gift className="w-7 h-7" />}
            </div>
            <h3 className="font-bold text-sm text-gray-900">{step.title}</h3>
            <p className="mt-1 text-xs text-gray-500">{step.description}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

/* ────────────────────────────────────────────────
   PREMIUM GUIDE GRID — Fixed invisible text bug
──────────────────────────────────────────────── */

function GuideGrid({ guides, title, subtitle, className }: { guides: GuideCard[]; title: string; subtitle?: string; className?: string }) {
  return (
    <SectionWrapper title={title} subtitle={subtitle} className={className}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5">
        {guides.map((guide) => {
          const gradientParts = guide.color.split(' ');
          const fromColor = gradientParts[0]?.replace('from-', '') || 'pink-500';
          const toColor = gradientParts[1]?.replace('to-', '') || 'rose-500';
          const lighterFrom = fromColor.replace(/(-\d+)$/, (m) => `-${Math.max(Number(m.slice(1)) - 100, 50)}`);
          const lighterTo = toColor.replace(/(-\d+)$/, (m) => `-${Math.max(Number(m.slice(1)) - 100, 50)}`);

          return (
            <Link
              key={`${guide.href}-${guide.title}`}
              href={guide.href}
              className="group flex flex-col rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-rose-200 overflow-hidden"
            >
              {/* Colored icon area */}
              <div className={`bg-gradient-to-br ${guide.color} p-6 flex items-center justify-center min-h-[100px]`}>
                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white">
                  {iconMap[guide.icon] || <Gift className="w-7 h-7" />}
                </div>
              </div>
              {/* Content area */}
              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-rose-600 transition-colors">
                  {guide.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-500 line-clamp-2 flex-1">
                  {guide.description}
                </p>
                <div className="mt-4 pt-3 border-t border-gray-100">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-rose-500 group-hover:text-rose-600 transition-colors">
                    Explore <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </SectionWrapper>
  );
}

/* ────────────────────────────────────────────────
   COMPARISON TABLE
──────────────────────────────────────────────── */

function ComparisonTableSection() {
  return (
    <SectionWrapper
      title="Gift Comparison"
      subtitle="Compare top-rated romantic gifts across key dimensions"
      className="bg-gray-50"
    >
      <p className="mb-3 text-center text-xs text-gray-400 sm:hidden" aria-label="Swipe to compare">
        <ChevronLeft className="inline w-3 h-3" aria-hidden="true" />
        Swipe to compare
        <ChevronRightIcon className="inline w-3 h-3" aria-hidden="true" />
      </p>
      <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-4 text-left font-semibold text-gray-900">Gift</th>
              <th className="px-4 py-4 text-center font-semibold text-gray-900">Budget</th>
              <th className="px-4 py-4 text-center font-semibold text-gray-900">Difficulty</th>
              <th className="px-4 py-4 text-center font-semibold text-gray-900">Romance</th>
              <th className="px-4 py-4 text-center font-semibold text-gray-900">Personalization</th>
              <th className="px-4 py-4 text-center font-semibold text-gray-900">Shipping</th>
              <th className="px-4 py-4 text-center font-semibold text-gray-900">Editor's Score</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {COMPARISON_GIFTS.map((gift) => (
              <tr key={gift.name} className="hover:bg-rose-50/50 transition-colors">
                <td className="px-4 py-3 font-medium text-gray-900">{gift.name}</td>
                <td className="px-4 py-3 text-center text-gray-600">{gift.budget}</td>
                <td className="px-4 py-3 text-center">
                  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    gift.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                    gift.difficulty === 'Medium' ? 'bg-amber-100 text-amber-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {gift.difficulty}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  <div className="flex items-center justify-center gap-1">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span className="font-medium">{gift.romance}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-center">
                  <div className="flex items-center justify-center gap-1">
                    <Award className="w-3.5 h-3.5 text-rose-400" />
                    <span className="font-medium">{gift.personalization}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-center text-gray-600">{gift.shipping}</td>
                <td className="px-4 py-3 text-center">
                  <span className="inline-flex items-center rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-bold text-rose-700">
                    {gift.editorsScore}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionWrapper>
  );
}

/* ────────────────────────────────────────────────
   LOVE STORIES
──────────────────────────────────────────────── */

function LoveStoriesSection() {
  return (
    <SectionWrapper
      title="Love Stories from Our Community"
      subtitle="Real couples who found their perfect gifts through LoveVerse"
      className="bg-gradient-to-br from-pink-50 to-rose-50"
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {LOVE_STORIES.map((story) => (
          <Link
            key={story.title}
            href={story.href}
            className="group rounded-2xl bg-white overflow-hidden shadow-sm border border-rose-100 hover:shadow-md transition-all"
          >
            <div className="relative aspect-[16/9] overflow-hidden">
              <Image
                src={story.image}
                alt={story.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="p-5">
              <div className="mb-2 inline-flex items-center rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700">
                {story.tag}
              </div>
              <h3 className="font-bold text-gray-900 group-hover:text-rose-600 transition-colors">{story.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{story.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </SectionWrapper>
  );
}

/* ────────────────────────────────────────────────
   WHY TRUST LOVERVERSE
──────────────────────────────────────────────── */

function TrustSection() {
  const trustPoints = [
    { icon: <Shield className="h-6 w-6 text-rose-500" />, title: 'Editorial Team', desc: 'Expert-curated by our relationship specialists' },
    { icon: <Award className="h-6 w-6 text-amber-500" />, title: 'Updated 2026', desc: 'All gifts verified for current-year relevance' },
    { icon: <Heart className="h-6 w-6 text-rose-500" />, title: 'Real Couples', desc: 'Tested and reviewed by real couples' },
    { icon: <Star className="h-6 w-6 text-amber-500" />, title: 'Expert Picks', desc: 'Recommendations backed by relationship psychology' },
    { icon: <Sparkles className="h-6 w-6 text-rose-500" />, title: 'Personalized Scoring', desc: 'LoveVerse Gift Score™ across 7 dimensions' },
    { icon: <Check className="h-6 w-6 text-green-500" />, title: 'No Paid Rankings', desc: 'Every gift earns its place through merit only' },
  ];

  return (
    <SectionWrapper title="Why Trust LoveVerse" subtitle="Our commitment to quality, not commissions">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {trustPoints.map((point) => (
          <div key={point.title} className="rounded-2xl bg-white p-5 text-center shadow-sm border border-gray-100">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50">
              {point.icon}
            </div>
            <h3 className="font-bold text-sm text-gray-900">{point.title}</h3>
            <p className="mt-1 text-xs text-gray-500">{point.desc}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

/* ────────────────────────────────────────────────
   FAQ SECTION
──────────────────────────────────────────────── */

function FAQSection() {
  return (
    <SectionWrapper title="Frequently Asked Questions" subtitle="Everything you need to know about the LoveVerse Gift Finder" className="bg-gray-50">
      <div className="mx-auto max-w-3xl space-y-4">
        {FAQS.map((faq, i) => (
          <details key={i} className="group rounded-2xl bg-white shadow-sm border border-gray-100 open:border-rose-200 transition-all">
            <summary className="flex cursor-pointer items-center justify-between p-5 text-sm font-semibold text-gray-900 hover:text-rose-600 [&::-webkit-details-marker]:hidden">
              {faq.question}
              <span className="ml-4 flex-shrink-0 text-gray-400 group-open:rotate-45 transition-transform">+</span>
            </summary>
            <div className="border-t border-gray-100 px-5 pb-5 pt-3">
              <p className="text-sm leading-relaxed text-gray-600">{faq.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </SectionWrapper>
  );
}

/* ────────────────────────────────────────────────
   RELATED GUIDES — Using same premium card design
──────────────────────────────────────────────── */

function RelatedGuidesSection() {
  return (
    <SectionWrapper title="Explore More LoveVerse Guides" subtitle="Continue your romantic journey">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {RELATED_GUIDES.map((guide) => (
          <Link
            key={guide.href}
            href={guide.href}
            className="group flex flex-col rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-rose-200 overflow-hidden"
          >
            <div className={`bg-gradient-to-br ${guide.color} p-6 flex items-center justify-center min-h-[90px]`}>
              <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white">
                {iconMap[guide.icon] || <ArrowRight className="w-6 h-6" />}
              </div>
            </div>
            <div className="p-5 flex flex-col flex-1">
              <h3 className="text-base font-bold text-gray-900 group-hover:text-rose-600 transition-colors">
                {guide.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-500 line-clamp-2 flex-1">
                {guide.description}
              </p>
              <div className="mt-4 pt-3 border-t border-gray-100">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-rose-500 group-hover:text-rose-600 transition-colors">
                  Explore <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </SectionWrapper>
  );
}

/* ────────────────────────────────────────────────
   FINAL CTA
──────────────────────────────────────────────── */

function FinalCTASection() {
  return (
    <section className="bg-gradient-to-br from-[#0f0c29] via-[#1a0533] to-[#2d0a45] px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <Heart className="mx-auto h-12 w-12 text-rose-400 mb-4" />
        <h2 className="font-playfair text-3xl font-bold text-white sm:text-4xl">Still Searching?</h2>
        <p className="mt-4 text-lg text-rose-100/60">
          Try another recommendation or browse our complete collection of romantic gifts curated by love experts.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#gift-finder"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 px-8 py-4 text-base font-bold text-white shadow-lg transition-all hover:from-rose-600 hover:to-pink-700 hover:shadow-rose-500/25"
          >
            <Sparkles className="h-5 w-5" /> Try Again
          </a>
          <Link
            href="/gifts/gifts-for-girlfriend"
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-8 py-4 text-base font-bold text-white transition-all hover:bg-white/20"
          >
            Browse All Gifts <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────
   PAGE COMPONENT
──────────────────────────────────────────────── */

export default function GiftFinderPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article>
        <HeroSection />
        <IntroSection />
        <SearchIntentLinks />

        <section id="gift-finder">
          <GiftFinderWizard />
        </section>

        <RomanticPlanSection />

        <GuideGrid guides={BUDGET_GUIDES} title="Gift by Budget" subtitle="Find the perfect gift for every price range" />
        <GuideGrid guides={RELATIONSHIP_GUIDES} title="Gift by Relationship Stage" subtitle="Tailored recommendations for your journey together" className="bg-gray-50" />
        <GuideGrid guides={PERSONALITY_GUIDES} title="Gift by Personality" subtitle="Match their unique personality with the ideal gift" />
        <GuideGrid guides={LOVE_LANGUAGE_GUIDES} title="Gift by Love Language" subtitle="Speak their love language with the perfect present" className="bg-gray-50" />

        <ComparisonTableSection />
        <TrustSection />
        <LoveStoriesSection />
        <FAQSection />
        <RelatedGuidesSection />
        <FinalCTASection />
      </article>
    </>
  );
}