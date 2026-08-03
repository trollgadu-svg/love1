import Link from "next/link";
import {
  shortProposalSpeeches,
  shortSpeechCategories,
  totalShortSpeeches,
} from "@/data/proposal-speeches/shortProposalSpeeches";
import { CopyButton } from "./CopyButton";
import type {
  ShortProposalSpeech,
  ShortSpeechCategory,
} from "@/data/proposal-speeches/shortProposalSpeeches";

const categoryLabels: Record<ShortSpeechCategory, string> = {
  "30-seconds": "30 Seconds",
  "1-minute": "1 Minute",
  "2-minutes": "2 Minutes",
  simple: "Simple",
  cute: "Cute",
  romantic: "Romantic",
  heartfelt: "Heartfelt",
  funny: "Funny",
  girlfriend: "For Girlfriend",
  forever: "Forever",
};

const faqs = [
  {
    question: "How long should a proposal speech be?",
    answer:
      "Most proposal speeches are 30 seconds to 2 minutes long. Short speeches of 40-60 words work beautifully for intimate moments. One-minute speeches of 70-100 words balance story and feeling. Two-minute speeches of 120-180 words suit milestone proposals. The key is to speak until your heart is heard, then stop.",
  },
  {
    question: "Is 30 seconds enough for a proposal speech?",
    answer:
      "Yes, 30 seconds is absolutely enough. A short, powerful speech of 40-60 words can be incredibly memorable. The most important thing is that your words come from the heart. If you can say what you need to say in under a minute, that is often more impactful than a longer speech.",
  },
  {
    question: "Can I propose without a long speech?",
    answer:
      "Absolutely. You do not need a long speech to propose. Some of the most beautiful proposals are just a few sincere sentences. Your partner wants to hear your voice and feel your love, not listen to a rehearsed monologue. Short and heartfelt always wins.",
  },
  {
    question: "Should I memorize my speech?",
    answer:
      "Do not memorize word for word. Memorize the key moments you want to share, the story, the feeling, the promise. Speak from the heart and let the words flow naturally. Couples consistently say the most memorable proposals are the ones that felt authentic, not rehearsed.",
  },
  {
    question: "Can I read from my phone?",
    answer:
      "It is better not to read from your phone. Looking at your phone during a proposal can make the moment feel less personal. Instead, write your key points on a small card or practice until you feel comfortable. Your partner wants to see your eyes, not your screen.",
  },
  {
    question: "What if I forget my words?",
    answer:
      "If you forget your words, pause, smile, and speak from your heart. Say the first true thing you feel. The most important words are 'Will you marry me?' — everything else is a beautiful bonus. Your partner will not remember if you forgot a line; they will remember how you made them feel.",
  },
  {
    question: "Can I use a short speech for a public proposal?",
    answer:
      "Yes, short speeches are perfect for public proposals. They are easier to remember, easier to deliver with confidence, and less likely to feel awkward in front of an audience. A concise, heartfelt speech is often more powerful in public than a long one.",
  },
  {
    question: "How do I make a short speech personal?",
    answer:
      "Replace generic phrases with specific memories. Mention the place you first met, the song that was playing, the way they supported you through a hard time, or the small daily rituals you love. Personal details transform any speech from good to unforgettable, even in just a few sentences.",
  },
  {
    question: "Should I practice my short proposal speech?",
    answer:
      "Yes, practice once or twice out loud to get comfortable with the flow, but do not over-rehearse. Over-rehearsing can make your speech sound robotic and take away the natural emotion. Know your key points, practice the rhythm, but leave room for your heart to speak in the moment.",
  },
  {
    question: "What should I avoid in a short proposal speech?",
    answer:
      "Avoid trying to fit too much into a short speech, using clichés that do not feel like you, reading from a script, and rushing through your words. Focus on your partner, your relationship, and your future together. Let the words breathe.",
  },
  {
    question: "Can I combine a short speech with a letter?",
    answer:
      "Yes, combining a short speech with a letter is a beautiful idea. Speak your short, heartfelt words in person, then give them a letter to read later. The letter can contain the longer, more detailed thoughts while your speech captures the essence of the moment.",
  },
  {
    question: "What if my partner expects a longer speech?",
    answer:
      "Most partners do not expect a long speech. They expect sincerity, honesty, and love. A short, genuine speech delivered with eye contact and emotion will always be more memorable than a long speech that feels rehearsed. Trust that your heart knows the right length.",
  },
];

const proposalTips = [
  "Stay calm — take a deep breath before you begin speaking.",
  "Smile — it will calm your nerves and make your words feel warmer.",
  "Speak slowly — let each word land with intention and meaning.",
  "Pause naturally after key lines — give the moment room to breathe.",
  "Maintain eye contact throughout — it shows confidence and sincerity.",
  "End with 'Will you marry me?' — the most important words of all.",
];

const commonMistakes = [
  "Talking too much — keep it short and heartfelt.",
  "Memorizing every word — it makes you sound robotic.",
  "Speaking too quickly because you are nervous — slow down and breathe.",
  "Using copied speeches without personalizing them.",
  "Making it sound like a poem instead of speaking naturally.",
  "Forgetting to ask the actual proposal question.",
];

const comparisonTable = [
  {
    length: "30 Seconds",
    situation: "Public proposals, intimate moments, surprise proposals",
    wordCount: "40-60 words",
    duration: "Under 1 minute",
    difficulty: "Easy",
  },
  {
    length: "1 Minute",
    situation: "Dinner proposals, evening walks, quiet moments",
    wordCount: "70-100 words",
    duration: "About 1 minute",
    difficulty: "Easy",
  },
  {
    length: "2 Minutes",
    situation: "Milestone proposals, planned events, family gatherings",
    wordCount: "120-180 words",
    duration: "Up to 2 minutes",
    difficulty: "Moderate",
  },
];

const relatedProposalPages = [
  { href: "/proposal-ideas", label: "Proposal Ideas" },
  { href: "/proposal-ideas/marriage-proposal-ideas-at-home", label: "Marriage Proposal Ideas" },
  { href: "/proposal-ideas/proposal-ideas-for-girlfriend", label: "Proposal Ideas For Girlfriend" },
  { href: "/proposal-ideas/simple-proposal-ideas", label: "Simple Proposal Ideas" },
  { href: "/proposal-ideas/low-budget-proposal-ideas", label: "Low Budget Proposal Ideas" },
  { href: "/proposal-ideas/birthday-proposal-ideas", label: "Birthday Proposal Ideas" },
  { href: "/proposal-speeches/romantic-proposal-speeches", label: "Romantic Proposal Speeches" },
  { href: "/proposal-speeches/emotional-proposal-speeches", label: "Emotional Proposal Speeches" },
  { href: "/proposal-speeches/sweet-proposal-speeches", label: "Sweet Proposal Speeches" },
  { href: "/proposal-speeches/luxury-proposal-speeches", label: "Luxury Proposal Speeches" },
  { href: "/date-ideas", label: "Date Ideas" },
  { href: "/date-ideas/india", label: "Date Ideas India" },
  { href: "/date-ideas/world", label: "Date Ideas Around The World" },
  { href: "/love-letters", label: "Love Letters" },
  { href: "/love-letters/proposal-love-letters", label: "Proposal Love Letters" },
  { href: "/quotes", label: "Romantic Quotes" },
];

function categoryId(speechCategory: ShortSpeechCategory): string {
  return `speeches-${speechCategory}`;
}

function SpeechCard({ speech }: { speech: ShortProposalSpeech }) {
  return (
    <article
      id={`speech-${speech.id}`}
      className="rounded-2xl border border-[#171717]/10 bg-white p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#B76E79]">
          Speech {speech.id}
        </span>
        <span className="inline-flex items-center rounded-full border border-[#B76E79]/20 bg-[#B76E79]/5 px-2.5 py-0.5 text-[10px] font-semibold text-[#B76E79]">
          {categoryLabels[speech.category]}
        </span>
      </div>

      <h3 className="font-['Playfair_Display'] mt-3 text-[20px] sm:text-[22px] font-bold leading-snug text-[#171717]">
        {speech.title}
      </h3>
      <p className="mt-1 text-[12px] font-medium text-[#4a4a4a]/50">
        Short Proposal Speech For A {categoryLabels[speech.category]} Proposal
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-4 text-[11px] text-[#4a4a4a]/60">
        <span className="inline-flex items-center gap-1">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          {speech.time}
        </span>
        <span className="inline-flex items-center gap-1">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          </svg>
          {speech.wordCount} Words
        </span>
        <span className="text-amber-500" aria-label="Reader favorite">
          &#9733;&#9733;&#9733;&#9733;&#9733; 5.0 Reader Favorite
        </span>
      </div>

      <p className="mt-4 text-[15px] leading-[1.9] text-[#4a4a4a]">{speech.text}</p>

      <div className="mt-5 flex items-center justify-end">
        <CopyButton text={speech.text} />
      </div>
    </article>
  );
}

export function ShortProposalSpeechesPage() {
  return (
    <section className="bg-[#FFFDF9] pb-24" aria-labelledby="page-heading">
      {/* BREADCRUMB */}
      <nav aria-label="Breadcrumb" className="border-b border-[#171717]/10 bg-white">
        <div className="mx-auto max-w-[1100px] px-4 py-3 sm:px-6">
          <ol className="flex flex-wrap items-center gap-2 text-[12px] text-[#4a4a4a]/50">
            <li>
              <Link href="/" className="transition-colors duration-200 hover:text-[#B76E79]">Home</Link>
            </li>
            <li aria-hidden="true" className="text-[#4a4a4a]/30">/</li>
            <li>
              <Link href="/proposal-speeches" className="transition-colors duration-200 hover:text-[#B76E79]">Proposal Speeches</Link>
            </li>
            <li aria-hidden="true" className="text-[#4a4a4a]/30">/</li>
            <li className="font-medium text-[#B76E79]" aria-current="page">
              Short Proposal Speeches
            </li>
          </ol>
        </div>
      </nav>

      {/* HERO */}
      <div className="border-b border-[#171717]/10 bg-white">
        <div className="mx-auto max-w-[1100px] px-4 py-16 sm:px-6 sm:py-20 text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/70">
            The Short Speech Collection
          </p>
          <h1 id="page-heading" className="font-['Playfair_Display'] mt-4 text-[36px] sm:text-[48px] lg:text-[56px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
            100 Short Proposal Speeches
          </h1>
          <p className="font-['Playfair_Display'] mt-3 text-[18px] sm:text-[22px] text-[#B76E79] italic">
            Simple, Memorable & Heartfelt Words For The Perfect Proposal
          </p>
          <p className="mt-4 text-[14px] leading-[1.7] text-[#4a4a4a]/70">
            30 Seconds &bull; 1 Minute &bull; 2 Minutes &bull; Simple &bull; Cute &bull; Romantic &bull; Emotional
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-[11px] text-[#4a4a4a]/60">
            <span className="inline-flex items-center gap-1 text-amber-500" aria-label="Rated 5 out of 5">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              <span className="ml-1 text-[#4a4a4a]/70">Trusted by Couples</span>
            </span>
            <span className="text-[#4a4a4a]/30" aria-hidden="true">|</span>
            <span>Updated 2026</span>
            <span className="text-[#4a4a4a]/30" aria-hidden="true">|</span>
            <span>12 Minutes Read</span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <span className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B76E79]/20 bg-[#B76E79]/5 px-4 py-2 text-[12px] font-medium text-[#4a4a4a]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-[#B76E79]" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
              100 Original Speeches
            </span>
            <span className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B76E79]/20 bg-[#B76E79]/5 px-4 py-2 text-[12px] font-medium text-[#4a4a4a]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-[#B76E79]" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
              10 Speech Categories
            </span>
            <span className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B76E79]/20 bg-[#B76E79]/5 px-4 py-2 text-[12px] font-medium text-[#4a4a4a]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-[#B76E79]" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
              Easy to Remember
            </span>
            <span className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B76E79]/20 bg-[#B76E79]/5 px-4 py-2 text-[12px] font-medium text-[#4a4a4a]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-[#B76E79]" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
              Free to Copy & Personalize
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#speeches-30-seconds"
              className="inline-flex items-center gap-2 rounded-full bg-[#B76E79] px-6 py-3 text-[13px] font-semibold text-white transition-all hover:bg-[#A05A65]"
            >
              Jump to Speeches
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19" />
                <polyline points="19 12 12 19 5 12" />
              </svg>
            </a>
            <Link
              href="/proposal-ideas"
              className="inline-flex items-center gap-2 rounded-full border border-[#B76E79]/30 px-6 py-3 text-[13px] font-semibold text-[#B76E79] transition-all hover:border-[#B76E79]/60 hover:bg-[#B76E79]/5"
            >
              Proposal Ideas
            </Link>
          </div>
        </div>
      </div>

      {/* QUICK STATS */}
      <div className="border-b border-[#171717]/10 bg-white">
        <div className="mx-auto max-w-[1100px] px-4 py-6 sm:px-6">
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="text-center">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4a4a4a]/50">Speeches</dt>
              <dd className="font-['Playfair_Display'] mt-1 text-[28px] font-bold text-[#B76E79]">{totalShortSpeeches}</dd>
            </div>
            <div className="text-center">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4a4a4a]/50">Categories</dt>
              <dd className="font-['Playfair_Display'] mt-1 text-[28px] font-bold text-[#B76E79]">{shortSpeechCategories.length}</dd>
            </div>
            <div className="text-center">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4a4a4a]/50">Read Time</dt>
              <dd className="font-['Playfair_Display'] mt-1 text-[28px] font-bold text-[#B76E79]">12 min</dd>
            </div>
            <div className="text-center">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4a4a4a]/50">Updated</dt>
              <dd className="font-['Playfair_Display'] mt-1 text-[28px] font-bold text-[#B76E79]">2026</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* TOC */}
      <nav className="sticky top-0 z-10 border-b border-[#171717]/10 bg-white/95 backdrop-blur" aria-label="Quick navigation">
        <div className="mx-auto max-w-[1100px] overflow-x-auto px-4 py-3 sm:px-6">
          <ul className="flex items-center gap-1 whitespace-nowrap text-[11px] font-medium text-[#4a4a4a]/60">
            <li>
              <a href="#speeches-30-seconds" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">30 Seconds</a>
            </li>
            <li>
              <a href="#speeches-1-minute" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">1 Minute</a>
            </li>
            <li>
              <a href="#speeches-2-minutes" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">2 Minutes</a>
            </li>
            <li>
              <a href="#speeches-simple" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Simple</a>
            </li>
            <li>
              <a href="#speeches-cute" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Cute</a>
            </li>
            <li>
              <a href="#speeches-romantic" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Romantic</a>
            </li>
            <li>
              <a href="#speeches-heartfelt" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Heartfelt</a>
            </li>
            <li>
              <a href="#speeches-funny" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Funny</a>
            </li>
            <li>
              <a href="#speeches-girlfriend" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Girlfriend</a>
            </li>
            <li>
              <a href="#speeches-forever" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Forever</a>
            </li>
            <li>
              <a href="#proposal-tips" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Tips</a>
            </li>
            <li>
              <a href="#faq" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">FAQ</a>
            </li>
          </ul>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6">
        {/* INTRODUCTION */}
        <section className="pt-14" aria-labelledby="intro-heading">
          <h2 id="intro-heading" className="font-['Playfair_Display'] text-[28px] sm:text-[34px] font-bold leading-tight text-[#171717]">
            Why Short Speeches Win Hearts
          </h2>
          <div className="mt-5 space-y-5 text-[16px] leading-[1.95] text-[#4a4a4a]">
            <p>
              A short proposal speech is often more memorable than a long one. When you speak briefly, every word carries weight. Your partner listens more intently because they know the moment is precious. Short proposal speeches cut through the noise and go straight to the heart.
            </p>
            <p>
              There is something powerful about brevity in a proposal. It shows confidence. It shows that you do not need a hundred words to explain why you love someone. A simple, genuine sentence spoken with eye contact can mean more than a rehearsed paragraph. The most memorable proposal words are often the shortest ones.
            </p>
            <p>
              Authenticity matters more than length. Your partner does not need you to be a poet or a speechwriter. They need to hear your voice, your story, and your heart. When you speak from a place of genuine emotion, even 30 seconds can feel like a lifetime of love.
            </p>
            <p>
              That is why we created this collection of 100 short proposal speeches. Each one is designed to be easy to remember, natural to deliver, and deeply personal. From 30-second gems to two-minute treasures, from simple words to heartfelt promises, you will find the perfect short proposal speech for your moment.
            </p>
            <p>
              We encourage you not to copy these speeches exactly. Instead, use them as a starting point. Replace the generic details with your own memories, add your inside jokes, and make the words sound like you. Practice naturally, speak slowly, and let your heart guide you.
            </p>
            <p>
              These short proposal speech examples were crafted by the LoveVerse editorial team to inspire couples around the world — in India, the USA, Canada, the UK, and Australia. Whether you are proposing in a quiet corner or on a grand stage, short words spoken from the heart will always be enough.
            </p>
          </div>
        </section>

        {/* EEAT EDITORIAL NOTE */}
        <div className="mt-8 rounded-xl border border-[#B76E79]/20 bg-[#B76E79]/5 p-5">
          <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
            <span className="font-semibold text-[#B76E79]">Editorial Note:</span> Every speech on this page was written by the LoveVerse editorial team as original inspiration. Personalize the words with your own memories, milestones, and promises so your proposal reflects your relationship.
          </p>
        </div>

        {/* COMPARISON TABLE */}
        <section className="pt-16" aria-labelledby="comparison-heading">
          <h2 id="comparison-heading" className="font-['Playfair_Display'] text-[28px] sm:text-[32px] font-bold leading-tight text-[#171717]">
            Choose Your Speech Length
          </h2>
          <div className="mt-6 overflow-x-auto rounded-xl border border-[#171717]/10 bg-white">
            <table className="w-full min-w-[560px] text-left text-[13px]">
              <thead>
                <tr className="border-b border-[#171717]/10 bg-[#B76E79]/5">
                  <th className="px-4 py-3 font-semibold text-[#171717]">Speech Length</th>
                  <th className="px-4 py-3 font-semibold text-[#171717]">Best Situation</th>
                  <th className="px-4 py-3 font-semibold text-[#171717]">Word Count</th>
                  <th className="px-4 py-3 font-semibold text-[#171717]">Duration</th>
                  <th className="px-4 py-3 font-semibold text-[#171717]">Difficulty</th>
                </tr>
              </thead>
              <tbody>
                {comparisonTable.map((row) => (
                  <tr key={row.length} className="border-b border-[#171717]/5">
                    <td className="px-4 py-3 font-medium text-[#B76E79]">{row.length}</td>
                    <td className="px-4 py-3 text-[#4a4a4a]">{row.situation}</td>
                    <td className="px-4 py-3 text-[#4a4a4a]">{row.wordCount}</td>
                    <td className="px-4 py-3 text-[#4a4a4a]">{row.duration}</td>
                    <td className="px-4 py-3 text-[#4a4a4a]">{row.difficulty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* SPEECH CATEGORIES */}
        {shortSpeechCategories.map((cat) => {
          const speeches = shortProposalSpeeches.filter((s) => s.category === cat.id);
          return (
            <section key={cat.id} id={categoryId(cat.id)} className="pt-16" aria-labelledby={`${categoryId(cat.id)}-heading`}>
              <div className="border-b border-[#B76E79]/20 pb-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B76E79]/60">
                  Category {shortSpeechCategories.findIndex((c) => c.id === cat.id) + 1}
                </p>
                <h2 id={`${categoryId(cat.id)}-heading`} className="font-['Playfair_Display'] mt-2 text-[26px] sm:text-[32px] font-bold leading-tight text-[#171717]">
                  {cat.label}
                </h2>
                <p className="mt-2 text-[14px] leading-[1.7] text-[#4a4a4a]/70">
                  {cat.description}
                </p>
              </div>
              <div className="mt-6 space-y-4">
                {speeches.map((speech) => (
                  <SpeechCard key={speech.id} speech={speech} />
                ))}
              </div>
            </section>
          );
        })}

        {/* PROPOSAL TIPS */}
        <section id="proposal-tips" className="pt-16" aria-labelledby="tips-heading">
          <h2 id="tips-heading" className="font-['Playfair_Display'] text-[28px] sm:text-[32px] font-bold leading-tight text-[#171717]">
            How To Deliver A Short Proposal Speech
          </h2>
          <ul className="mt-6 space-y-3">
            {proposalTips.map((tip, i) => (
              <li key={i} className="flex items-start gap-3 rounded-xl border border-[#171717]/10 bg-white p-4 text-[14px] leading-[1.7] text-[#4a4a4a]">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#B76E79]/10 text-[11px] font-bold text-[#B76E79]">{i + 1}</span>
                {tip}
              </li>
            ))}
          </ul>
        </section>

        {/* COMMON MISTAKES */}
        <section className="pt-16" aria-labelledby="mistakes-heading">
          <h2 id="mistakes-heading" className="font-['Playfair_Display'] text-[28px] sm:text-[32px] font-bold leading-tight text-[#171717]">
            Common Mistakes to Avoid
          </h2>
          <ul className="mt-6 space-y-3">
            {commonMistakes.map((mistake, i) => (
              <li key={i} className="flex items-start gap-3 rounded-xl border border-red-100 bg-white p-4 text-[14px] leading-[1.7] text-[#4a4a4a]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-1 shrink-0 text-red-400" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="15" y1="9" x2="9" y2="15" />
                  <line x1="9" y1="9" x2="15" y2="15" />
                </svg>
                {mistake}
              </li>
            ))}
          </ul>
        </section>

        {/* FAQ */}
        <section id="faq" className="pt-16" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="font-['Playfair_Display'] text-[28px] sm:text-[32px] font-bold leading-tight text-[#171717]">
            Short Proposal Speech FAQ
          </h2>
          <div className="mt-6 space-y-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="group rounded-xl border border-[#171717]/10 bg-white p-5">
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-[15px] font-semibold text-[#171717]">
                  {faq.question}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-[#B76E79] transition-transform group-open:rotate-180" aria-hidden="true">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </summary>
                <p className="mt-3 text-[14px] leading-[1.8] text-[#4a4a4a]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* RELATED PROPOSAL PAGES */}
        <section className="pt-16" aria-labelledby="related-proposal-heading">
          <h2 id="related-proposal-heading" className="font-['Playfair_Display'] text-[24px] sm:text-[28px] font-bold leading-tight text-[#171717]">
            Related Proposal Pages
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {relatedProposalPages.map((page) => (
              <li key={page.href}>
                <Link href={page.href} className="flex items-center justify-between rounded-xl border border-[#171717]/10 bg-white px-4 py-3 text-[13px] font-medium text-[#171717] transition-all hover:border-[#B76E79]/40 hover:bg-[#B76E79]/5">
                  {page.label}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#B76E79]" aria-hidden="true">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* CTA */}
        <section className="pt-16 pb-8" aria-labelledby="cta-heading">
          <div className="rounded-2xl border border-[#B76E79]/20 bg-[#B76E79]/5 p-8 text-center">
            <h2 id="cta-heading" className="font-['Playfair_Display'] text-[24px] sm:text-[28px] font-bold leading-tight text-[#171717]">
              Ready to Say the Perfect Words?
            </h2>
            <p className="mx-auto mt-3 max-w-[480px] text-[14px] leading-[1.7] text-[#4a4a4a]">
              Explore our full collection of proposal ideas, love letters, and romantic quotes to complete the perfect proposal plan.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/proposal-ideas"
                className="inline-flex items-center gap-2 rounded-full bg-[#B76E79] px-6 py-3 text-[13px] font-semibold text-white transition-all hover:bg-[#A05A65]"
              >
                Browse Proposal Ideas
              </Link>
              <Link
                href="/love-letters/proposal-love-letters"
                className="inline-flex items-center gap-2 rounded-full border border-[#B76E79]/30 px-6 py-3 text-[13px] font-semibold text-[#B76E79] transition-all hover:border-[#B76E79]/60 hover:bg-[#B76E79]/5"
              >
                Proposal Love Letters
              </Link>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}