
import GiftDecisionNotes from "@/components/gifts/GiftDecisionNotes";
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Gift, Heart, MapPin, Quote, Sparkles, Star, Wallet } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Best Soulmate Gifts: 15 Meaningful Ideas for 2026 | LoveVerse',
  description:
    'Discover 15 meaningful soulmate gifts for someone who feels like your forever person. Find unique keepsakes, memory gifts and thoughtful ideas built around your shared story.',
  keywords:
    'soulmate gifts, soulmate gift ideas, meaningful soulmate gifts, gifts for your soulmate, gift for soulmate, soulmate gifts for her, soulmate gifts for him',
  openGraph: {
    title: 'Best Soulmate Gifts: 15 Meaningful Ideas for 2026 | LoveVerse',
    description:
      'Explore 15 meaningful soulmate gifts, from customized keepsakes to memory gifts and thoughtful ideas built around your shared story.',
    url: 'https://www.myloveverse.com/gifts/soulmate-gifts',
    siteName: 'LoveVerse',
    images: [
      {
        url: '/og/gifts.jpg',
        width: 1200,
        height: 630,
        alt: 'LoveVerse Soulmate Gift Collection',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Soulmate Gifts | LoveVerse',
    description:
      'Discover 15 meaningful soulmate gifts for someone who feels like your forever person.',
  },
  alternates: {
    canonical: 'https://www.myloveverse.com/gifts/soulmate-gifts',
  },
};

const soulmateGiftIdeas = [
  {
    name: 'Custom Love Story Book',
    description:
      'A beautifully designed book that turns your relationship into a story with chapters, dates, photos, and the moments that shaped your connection.',
    whyMeaningful:
      'It makes your journey feel tangible and lasting. Every page feels like a chapter of your life together, which is exactly why it works so well as a soulmate gift.',
    bestFor: 'Someone who values memories, handwritten emotion, and meaningful keepsakes.',
    personalTouch:
      'Add your names, dates, and a short note on the first page that explains what this relationship means to you.',
  },
  {
    name: 'Soulmate Memory Box',
    description:
      'A keepsake box filled with ticket stubs, photos, handwritten notes, little objects, and thoughtful reminders from the life you have created together.',
    whyMeaningful:
      'It is not just a box. It is your relationship in physical form, a collection of the moments that made your bond feel real.',
    bestFor: 'A sentimental partner who loves preserving memories and little details.',
    personalTouch:
      'Include a handwritten note alongside a few objects that represent your most important shared memories.',
  },
  {
    name: 'Future Letters Gift Set',
    description:
      'A set of letters written for future milestones, difficult days, or important anniversaries you hope to celebrate together.',
    whyMeaningful:
      'The gift keeps giving. It lets your love live beyond the present and speak to a future version of your relationship.',
    bestFor: 'A partner who values words, emotional intimacy, and long-lasting sentiment.',
    personalTouch:
      'Label each envelope with a date or moment such as your first anniversary, a new chapter, or a difficult season.',
  },
  {
    name: 'First-Memory Keepsake',
    description:
      'A framed item, custom print, or object that marks the beginning of your story, like your first date, first meeting, or first conversation.',
    whyMeaningful:
      'It gives your love a starting point. This is the kind of gift that quietly says, “This is where it all began.”',
    bestFor: 'A partner who loves nostalgic, story-driven gifts and keepsakes that make them smile.',
    personalTouch:
      'Use the exact place, date, and a short sentence that captures the first moment you knew this was different.',
  },
  {
    name: 'Personalized Star Map of Your Special Night',
    description:
      'A custom star chart showing the sky above a meaningful place and date, such as your first date, engagement night, or a trip that changed everything.',
    whyMeaningful:
      'It turns a private memory into something celestial and lasting; the night becomes part of the sky and part of your story.',
    bestFor: 'A romantic partner who loves symbolic gifts and moments that feel cosmic and personal.',
    personalTouch:
      'Add the exact location and a line like, “The night we knew this was forever.”',
  },
  {
    name: 'Relationship Timeline Artwork',
    description:
      'A custom visual piece that maps out major milestones, places, and shared moments in a clean, meaningful timeline.',
    whyMeaningful:
      'It reflects not just love, but the actual life you have built together. That makes it deeply personal and memorable.',
    bestFor: 'A partner who enjoys beautiful home décor with emotional meaning behind it.',
    personalTouch:
      'Include dates, favorite places, and a small illustration of the most meaningful chapter in your story.',
  },
  {
    name: 'Hidden Message Keepsake',
    description:
      'A gift with a secret message hidden in a wooden box, bracelet, framed print, or keepsake object that only the two of you understand.',
    whyMeaningful:
      'It feels intimate and personal because the surprise is not visible to everyone else; it belongs to your private world.',
    bestFor: 'A partner who values emotional symbolism and little details that feel deeply personal.',
    personalTouch:
      'Hide a short phrase, initials, or coordinates that only your relationship would recognize.',
  },
  {
    name: 'Custom Illustration of Your Story',
    description:
      'A commissioned illustration of your love story, such as your first date, a favorite place, or the life you are building together.',
    whyMeaningful:
      'It transforms a relationship moment into something frame-worthy. It is both sentimental and timeless.',
    bestFor: 'A creative, sentimental partner who appreciates art and thoughtful storytelling.',
    personalTouch:
      'Use your favorite place, a shared quote, or your first date setting as the central scene.',
  },
  {
    name: 'Memory Journal for Two',
    description:
      'A journal designed for both of you to fill with notes, memories, little dreams, and a record of the relationship as it grows.',
    whyMeaningful:
      'It becomes a record of your life together, rich with details that would otherwise be forgotten over time.',
    bestFor: 'A partner who loves meaningful rituals and keepsakes that evolve with your relationship.',
    personalTouch:
      'Write your first entry together with a note like, “This is where love became home.”',
  },
  {
    name: 'Couple’s Time Capsule',
    description:
      'A box for collecting notes, photos, favorite things, and promises to open together in the future when your life looks different.',
    whyMeaningful:
      'It turns the present into memory and makes the future feel intentional. It is a love story you can revisit later.',
    bestFor: 'A partner who values anticipation, future planning, and meaningful rituals.',
    personalTouch:
      'Include a promise note for the next year and one for five years from now.',
  },
  {
    name: 'Personalized Map of Your Relationship',
    description:
      'A map highlighting the places that matter most in your story, from the city where you met to the places that shaped your journey.',
    whyMeaningful:
      'It turns geography into memory. The places become proof that your love is not abstract; it is lived and real.',
    bestFor: 'A partner who loves travel, nostalgia, and gifts tied to meaningful places.',
    personalTouch:
      'Mark your first date, favorite trip, or the place where you decided to build something real together.',
  },
  {
    name: 'Shared Playlist Keepsake',
    description:
      'A personalized playlist gift with a short note, custom cover, or engraved keepsake that turns your music into a shared story.',
    whyMeaningful:
      'Songs carry emotion. A shared playlist becomes a living memory of the moments you have had and the life you are building.',
    bestFor: 'A partner who connects deeply to music, rituals, and the emotional atmosphere of a relationship.',
    personalTouch:
      'Name the playlist after your relationship and add the song that first made you feel something real.',
  },
  {
    name: 'Milestone Keepsake Box',
    description:
      'A box that celebrates milestones such as your first anniversary, first trip, your first home, or a major promise you made to each other.',
    whyMeaningful:
      'It helps a relationship feel seen. Each milestone becomes a chapter and a physical reminder that the story matters.',
    bestFor: 'A partner who values meaningful dates and gifts that mark life transitions.',
    personalTouch:
      'Add a few objects that remind you of that exact milestone and attach a note about why it mattered.',
  },
  {
    name: 'Handwritten Soulmate Letter',
    description:
      'A letter written with sincerity, detail, and honesty that speaks to what you admire, cherish, and hope for in the life you are building together.',
    whyMeaningful:
      'At its best, a soulmate gift is not a thing but a feeling that can be revisited. A handwritten letter is exactly that.',
    bestFor: 'Anyone who values emotional depth, sincerity, and words that stay with them long after the moment passes.',
    personalTouch:
      'Write about the specific reasons you love them and the future you want to build side by side.',
  },
  {
    name: 'A Soulmate Memory Day',
    description:
      'A thoughtful date, mini trip, or ritual designed around a shared memory or dream, with every detail chosen to help you reconnect.',
    whyMeaningful:
      'A memory-making experience gives the relationship a new moment to live inside. It is meaningful because it becomes part of your story.',
    bestFor: 'A partner who values quality time, emotional presence, and experiences that feel intentional.',
    personalTouch:
      'Build the outing around a memory, a favorite place, or a plan for the future you both want to keep creating.',
  },
];

const personalityGroups = [
  {
    title: 'For sentimental soulmates',
    ideas: ['Custom Love Story Book', 'Soulmate Memory Box', 'Future Letters Gift Set'],
  },
  {
    title: 'For creative soulmates',
    ideas: ['Custom Illustration of Your Story', 'Relationship Timeline Artwork', 'Memory Journal for Two'],
  },
  {
    title: 'For adventurous soulmates',
    ideas: ['Personalized Star Map of Your Special Night', 'A Soulmate Memory Day', 'Personalized Map of Your Relationship'],
  },
  {
    title: 'For quiet or private soulmates',
    ideas: ['Hidden Message Keepsake', 'Handwritten Soulmate Letter', 'Couple’s Time Capsule'],
  },
];

const budgetTiers = [
  {
    title: 'Under ₹1,000 / $25',
    items: ['Handwritten letters', 'Mini memory cards'],
  },
  {
    title: '₹1,000–₹5,000 / $25–$100',
    items: ['Memory journals', 'Custom maps'],
  },
  {
    title: '₹5,000–₹15,000 / $100–$300',
    items: ['Custom artwork', 'Keepsake boxes'],
  },
  {
    title: '₹15,000+ / $300+',
    items: ['Private experiences', 'Heirloom keepsakes'],
  },
];

const relatedLinks = [
  { title: 'Personalized Romantic Gifts', href: '/gifts/personalized-romantic-gifts' },
  { title: 'Luxury Romantic Gifts', href: '/gifts/luxury-romantic-gifts' },
  { title: 'Experience Gifts for Couples', href: '/gifts/experience-gifts-for-couples' },
];

const faqs = [
  {
    question: 'What is a soulmate gift?',
    answer:
      'A soulmate gift is a present chosen for its emotional meaning, connection to shared history, and the sense that it honors a deep, lasting relationship.',
  },
  {
    question: 'What is the best gift for a soulmate?',
    answer:
      'The best soulmate gift is a personalized keepsake, heartfelt letter, or meaningful experience that connects to your shared memory and future together.',
  },
  {
    question: 'What should I give my soulmate?',
    answer:
      'Give your soulmate a gift that reflects your shared story, their love language, and the life you are building together. Think memories, keepsakes, and personal details.',
  },
  {
    question: 'What are meaningful soulmate gifts?',
    answer:
      'Meaningful soulmate gifts are items or experiences that feel personal, emotionally resonant, and tied to a real moment, place, or promise in your relationship.',
  },
  {
    question: 'What is a unique gift for a soulmate?',
    answer:
      'A unique gift is one that contains something only you two understand, such as a custom map, love story book, hidden message, or time capsule tied to your journey.',
  },
  {
    question: 'What can I give my soulmate on a budget?',
    answer:
      'A handwritten letter, memory card set, printed photo keepsake, or personalized map can feel deeply meaningful without spending a lot.',
  },
  {
    question: 'Are soulmate gifts only for romantic partners?',
    answer:
      'Soulmate gifts are usually for a very close romantic partner, but the idea can also be used for someone who feels like your forever person in a deeply meaningful relationship.',
  },
  {
    question: 'How do I make a soulmate gift more personal?',
    answer:
      'Add one detail that belongs only to your relationship: a date, place, phrase, shared memory, or a note explaining why this gift reflects your story.',
  },
];

export default function SoulmateGiftsPage() {
  return (
    <main className="bg-[#fbf8f3] text-[#241b1b]">
      <section className="relative overflow-hidden border-b border-[#5d2333]/10 bg-[#fbf8f3]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(183,110,121,0.16),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(201,168,76,0.12),transparent_30%)]" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 border border-[#c9a84c]/40 bg-[#fffdf9]/70 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8b3a5a] shadow-sm">
                <Sparkles className="h-3.5 w-3.5" /> LoveVerse Guide 2026
              </span>

              <h1 className="mt-6 max-w-4xl font-serif text-5xl font-semibold leading-[1.04] tracking-tight text-[#241b1b] sm:text-6xl lg:text-7xl">
                <span className="block">15 Soulmate Gifts</span>
                <span className="block font-serif italic text-[#8b3a5a]">
                  That Feel Truly Meaningful
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#241b1b]/65">
                Looking for a soulmate gift that feels personal rather than ordinary? These meaningful soulmate gift ideas are chosen around shared memories, emotional connection, and the story you are building together.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="#gift-list" className="inline-flex items-center gap-2 bg-[#241b1b] px-7 py-3.5 text-sm font-semibold text-[#fffdf9] shadow-[0_14px_30px_-18px_rgba(36,27,27,0.7)] transition hover:bg-[#8b3a5a]">
                  Explore Soulmate Gifts <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="#how-to-choose" className="inline-flex items-center gap-2 border border-[#5d2333]/20 bg-[#fffdf9]/70 px-7 py-3.5 text-sm font-semibold text-[#5d2333] transition hover:border-[#b76e79] hover:bg-[#f6eee7]">
                  Find a Meaningful Gift
                </Link>
              </div>

              <p className="mt-5 text-sm text-[#241b1b]/50">
                Thoughtful ideas for your soulmate, from memory keepsakes to deeply personal gifts.
              </p>
            </div>

            <div className="border border-[#c9a84c]/35 bg-[#fffdf9]/80 p-7 shadow-[0_30px_80px_-40px_rgba(93,35,51,0.35)] backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8b3a5a]">Featured idea</p>
                <span className="border border-[#c9a84c]/40 bg-[#f6eee7] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8b3a5a]">
                  Soulmate pick
                </span>
              </div>
              <div className="mt-5 flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center bg-[#f6eee7] text-[#8b3a5a]">
                  <Heart className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-serif text-xl font-semibold text-[#241b1b]">Custom Love Story Book</p>
                  <p className="text-sm text-[#241b1b]/55">A lasting chapter of your relationship.</p>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                <div className="border border-[#241b1b]/10 bg-[#f6eee7] p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#241b1b]/45">Why it works</p>
                  <p className="mt-2 text-sm font-semibold text-[#241b1b]">It turns your story into a keepsake.</p>
                </div>
                <div className="border border-[#b76e79]/20 bg-[#fce8ee] p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8b3a5a]/65">Best for</p>
                  <p className="mt-2 text-sm font-semibold text-[#241b1b]">Memory-loving partners.</p>
                </div>
              </div>

              <div className="mt-7 border border-[#241b1b]/10 bg-[#fbf8f3] p-4">
                <div className="flex items-center gap-2 text-[#c9a84c]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-3 font-serif text-base italic leading-relaxed text-[#241b1b]/65">
                  “The best soulmate gifts feel like a beautiful memory you can keep holding onto.”
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#5d2333]/10 bg-[#f6eee7]">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-6 text-sm text-[#241b1b]/65">
            <span className="font-semibold uppercase tracking-[0.2em] text-[#8b3a5a]/60">Quick answer</span>
            <span className="inline-flex items-center gap-2 border border-[#5d2333]/10 bg-[#fffdf9] px-3 py-1.5 shadow-sm">
              <MapPin className="h-4 w-4 text-[#b76e79]" /> Shared memory
            </span>
              <span className="inline-flex items-center gap-2 border border-[#5d2333]/10 bg-[#fffdf9] px-3 py-1.5 shadow-sm">
              <Heart className="h-4 w-4 text-[#b76e79]" /> Personal meaning
            </span>
              <span className="inline-flex items-center gap-2 border border-[#5d2333]/10 bg-[#fffdf9] px-3 py-1.5 shadow-sm">
              <Gift className="h-4 w-4 text-[#b76e79]" /> Emotional value
            </span>
          </div>
        </div>
      </section>

      <section className="bg-[#fffdf9] py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8b3a5a]">What is a good gift for your soulmate?</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold text-[#241b1b] sm:text-5xl">Meaning matters more than price.</h2>
          </div>

          <div className="mt-8 max-w-3xl text-lg leading-relaxed text-[#241b1b]/65">
            The best soulmate gift connects to a shared memory, something only you two understand, or a moment that changed your relationship. It should reflect the story you are building together, not just look beautiful in a box. A meaningful gift can be a keepsake, a heartfelt letter, a custom item, or a shared experience that creates a new memory worth keeping. The goal is not to impress people around you. The goal is to make your soulmate feel seen, known, and deeply loved.
          </div>
        </div>
      </section>

      <section id="gift-list" className="bg-[#f6eee7] py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8b3a5a]">15 best soulmate gifts</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold text-[#241b1b] sm:text-5xl">15 meaningful ideas for the person who feels like forever.</h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {soulmateGiftIdeas.map((gift, index) => (
              <article key={gift.name} className="group border border-[#5d2333]/12 bg-[#fffdf9] p-6 shadow-[0_12px_35px_-25px_rgba(93,35,51,0.55)] transition hover:-translate-y-1 hover:border-[#c9a84c]/50 hover:shadow-[0_24px_45px_-25px_rgba(93,35,51,0.45)]">
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#fce8ee] text-sm font-semibold text-[#8b3a5a]">
                    {index + 1}
                  </span>
                  <span className="border border-[#241b1b]/10 bg-[#f6eee7] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#241b1b]/55">
                    Meaningful
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-2xl font-semibold text-[#241b1b]">{gift.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#241b1b]/65">{gift.description}</p>

                <div className="mt-5 border-l-2 border-[#b76e79] bg-[#fce8ee]/70 p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8b3a5a]">Why it’s meaningful</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#241b1b]/70">{gift.whyMeaningful}</p>
                </div>

                <div className="mt-5 text-sm text-[#241b1b]/65">
                  <p className="font-semibold text-[#241b1b]">Best for:</p>
                  <p className="mt-1 leading-relaxed">{gift.bestFor}</p>
                </div>

                <div className="mt-5 text-sm text-[#241b1b]/65">
                  <p className="font-semibold text-[#241b1b]">Make it personal:</p>
                  <p className="mt-1 leading-relaxed">{gift.personalTouch}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how-to-choose" className="bg-[#fffdf9] py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8b3a5a]">How to choose</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold text-[#241b1b] sm:text-5xl">How to choose a soulmate gift.</h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {[
              'Start with a memory only you share.',
              'Think about what makes your relationship different.',
              'Choose meaning over price.',
              'Add one personal detail.',
              'Consider whether they will still value it years later.',
            ].map((tip, index) => (
              <div key={tip} className="rounded-3xl border border-[#5d2333]/12 bg-[#f6eee7] p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fce8ee] font-semibold text-[#8b3a5a]">
                  {index + 1}
                </div>
                <p className="mt-4 text-base font-semibold leading-relaxed text-[#241b1b]">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f6eee7] py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8b3a5a]">By personality</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold text-[#241b1b] sm:text-5xl">Meaningful soulmate gifts by personality.</h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {personalityGroups.map((group) => (
              <div key={group.title} className="border border-[#5d2333]/12 bg-[#fffdf9] p-6 shadow-[0_12px_35px_-25px_rgba(93,35,51,0.5)]">
                <h3 className="font-serif text-xl font-semibold text-[#241b1b]">{group.title}</h3>
                <ul className="mt-5 space-y-3">
                  {group.ideas.map((idea) => (
                    <li key={idea} className="flex items-start gap-3 text-sm text-[#241b1b]/70">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#b76e79]" />
                      <span>{idea}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f6eee7] py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8b3a5a]">Budget guide</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold text-[#241b1b] sm:text-5xl">Soulmate gifts for every budget.</h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {budgetTiers.map((tier) => (
              <div key={tier.title} className="border border-[#5d2333]/12 bg-[#fffdf9] p-6 shadow-[0_12px_35px_-25px_rgba(93,35,51,0.5)]">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center bg-[#fce8ee] text-[#8b3a5a]">
                    <Wallet className="h-5 w-5" />
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-[#241b1b]">{tier.title}</h3>
                </div>

                <ul className="mt-5 space-y-3 text-sm text-[#241b1b]/70">
                  {tier.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#b76e79]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fffdf9] py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8b3a5a]">What makes it feel like a soulmate gift?</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold text-[#241b1b] sm:text-5xl">What makes a gift feel like a soulmate gift?</h2>
          </div>

          <div className="mt-12 space-y-6">
            {[
              'It reflects your story — not just a nice object but a memory that belongs to both of you.',
              'It contains something only you two understand — a place, phrase, date, inside joke, or milestone.',
              'It brings back a meaningful moment — the first conversation, first kiss, first trip, or a life-changing chapter.',
              'It represents the future — the life you are building together, not just the past you have shared.',
              'It feels chosen, not simply purchased — the thought behind it matters as much as the item itself.',
            ].map((point, index) => (
              <div key={point} className="flex gap-4 rounded-3xl border border-[#5d2333]/12 bg-[#f6eee7] p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#fce8ee] font-semibold text-[#8b3a5a]">
                  {index + 1}
                </span>
                <p className="text-lg leading-relaxed text-[#241b1b]/70">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="bg-[#f6eee7] py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8b3a5a]">Frequently asked questions</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold text-[#241b1b] sm:text-5xl">Common questions about soulmate gifts.</h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {faqs.map((faq) => (
              <div key={faq.question} className="border border-[#5d2333]/12 bg-[#fffdf9] p-6 shadow-[0_12px_35px_-25px_rgba(93,35,51,0.5)]">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#fce8ee] text-[#8b3a5a]">
                    <Quote className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-[#241b1b]">{faq.question}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#241b1b]/65">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fffdf9] py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8b3a5a]">Related guides</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {relatedLinks.map((link) => (
                  <Link key={link.href} href={link.href} className="group border border-[#5d2333]/12 bg-[#f6eee7] p-5 transition hover:border-[#b76e79]/50 hover:bg-[#fce8ee]">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-[#241b1b]">{link.title}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#8b3a5a] transition group-hover:translate-x-1" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="border border-[#c9a84c]/35 bg-linear-to-br from-[#fce8ee] to-[#fffdf9] p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8b3a5a]">Next step</p>
              <h3 className="mt-3 font-serif text-3xl font-semibold text-[#241b1b]">Choose a gift that feels like your story.</h3>
              <p className="mt-4 text-base leading-relaxed text-[#241b1b]/65">
                The most memorable soulmate gifts do not try to be everything. They focus on one strong emotional truth: this is our story, and this gift carries it forward.
              </p>
              <Link href="/gifts/personalized-romantic-gifts" className="mt-8 inline-flex items-center gap-2 bg-[#241b1b] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#8b3a5a]">
                Explore personalized gifts <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.myloveverse.com/' },
                  { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://www.myloveverse.com/gifts' },
                  { '@type': 'ListItem', position: 3, name: 'Soulmate Gifts', item: 'https://www.myloveverse.com/gifts/soulmate-gifts' },
                ],
              },
              {
                '@type': 'WebPage',
                name: 'Best Soulmate Gifts: 15 Meaningful Ideas for 2026',
                description:
                  'Discover 15 meaningful soulmate gifts for someone who feels like your forever person. Find unique keepsakes, memory gifts and thoughtful ideas built around your shared story.',
                url: 'https://www.myloveverse.com/gifts/soulmate-gifts',
              },
              {
                '@type': 'FAQPage',
                mainEntity: faqs.map((faq) => ({
                  '@type': 'Question',
                  name: faq.question,
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: faq.answer,
                  },
                })),
              },
              {
                '@type': 'ItemList',
                name: '15 Best Soulmate Gifts',
                itemListElement: soulmateGiftIdeas.map((gift, index) => ({
                  '@type': 'ListItem',
                  position: index + 1,
                  name: gift.name,
                  description: gift.description,
                })),
              },
            ],
          }),
        }}
      />

    <GiftDecisionNotes category="soulmate-gifts" /></main>
  );
}
