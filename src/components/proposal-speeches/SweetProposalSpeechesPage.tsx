import Link from "next/link";
import {
  sweetProposalSpeeches,
  sweetSpeechCategories,
  totalSweetSpeeches,
} from "@/data/proposal-speeches/sweetProposalSpeeches";
import { CopyButton } from "./CopyButton";
import type {
  SweetProposalSpeech,
  SweetSpeechCategory,
} from "@/data/proposal-speeches/sweetProposalSpeeches";

const categoryLabels: Record<SweetSpeechCategory, string> = {
  cute: "Cute",
  "sweet-romantic": "Sweet Romantic",
  "short-sweet": "Short Sweet",
  "funny-cute": "Funny & Cute",
  birthday: "Birthday",
  "coffee-date": "Coffee Date",
  "first-love": "First Love",
  "forever-sweet": "Forever Sweet",
};

const faqs = [
  {
    question: "What makes a proposal speech sweet?",
    answer:
      "A sweet proposal speech is warm, genuine, and personal. It focuses on the small, tender moments that make your relationship special rather than grand dramatic declarations. Sweet speeches often include gentle humor, specific memories, and sincere promises. The key is to sound like you, not like a movie script.",
  },
  {
    question: "Should my proposal speech be short?",
    answer:
      "Short proposal speeches can be incredibly powerful. A sweet, concise speech of 50-100 words often feels more genuine than a long, elaborate one. The most important thing is that your words come from the heart. If you can say what you need to say in 30 seconds, that is perfectly fine.",
  },
  {
    question: "Can I make my partner laugh during my proposal?",
    answer:
      "Absolutely. Laughter is a beautiful part of a healthy relationship, and including a lighthearted moment in your proposal can make it even more memorable. A sweet, funny line can help calm your nerves and make the moment feel more natural. Just make sure to balance the humor with genuine, heartfelt words.",
  },
  {
    question: "Can I propose without a ring?",
    answer:
      "Yes, you can absolutely propose without a ring. Many couples choose to propose with a placeholder ring, a family heirloom, or no ring at all. The proposal is about your commitment, not the jewelry. You can always choose a ring together later, which can be a beautiful experience in itself.",
  },
  {
    question: "How personal should a proposal speech be?",
    answer:
      "Your proposal speech should be deeply personal. Mention specific memories, inside jokes, and the small details that make your relationship unique. The more personal your speech, the more your partner will feel seen and loved. Generic words can be beautiful, but specific words are unforgettable.",
  },
  {
    question: "Should I memorize my proposal speech?",
    answer:
      "Do not memorize word for word. Memorize the key moments you want to share, the story, the feeling, the promise. Speak from the heart and let the words flow naturally. Couples consistently say the most memorable proposals are the ones that felt authentic, not rehearsed.",
  },
  {
    question: "What if I get nervous during my proposal?",
    answer:
      "Nervousness is completely normal and even endearing. If you get nervous, take a deep breath, smile, and look at your partner. Remember that they love you, and they are not judging your speech. The most important words are 'Will you marry me?' Everything else is a beautiful bonus.",
  },
  {
    question: "Can I use a proposal speech example and personalize it?",
    answer:
      "Yes, using a proposal speech example as a starting point is a great idea. Choose one that resonates with you, then replace the generic parts with your own memories, details, and promises. The examples on this page are designed to inspire you, not to be copied word for word.",
  },
  {
    question: "What should I avoid in a sweet proposal speech?",
    answer:
      "Avoid making the speech too long, reading from your phone, using clichés that do not feel like you, and talking mostly about yourself. Focus on your partner, your relationship, and your future together. Also avoid trying to sound poetic if that is not your natural style.",
  },
  {
    question: "How do I make my proposal speech memorable?",
    answer:
      "Specific details make a speech memorable. Mention the place you first met, the song that was playing, the way they supported you through a hard time, or the small daily rituals you love. Specific memories prove your love is real and personal. End with a clear, confident question.",
  },
  {
    question: "Can I propose in a casual setting?",
    answer:
      "Yes, casual proposals can be just as beautiful as grand ones. A proposal over coffee, during a walk, or at home can feel incredibly intimate and personal. The setting matters less than the sincerity of your words. Choose a place that feels meaningful to your relationship.",
  },
  {
    question: "What if my partner says no?",
    answer:
      "If your partner says no, respect their answer and give them space. It does not mean your love was not real; it may mean they are not ready for marriage. Take time to process your feelings and have an honest conversation about where you both stand. Your relationship can still be beautiful, even if it does not lead to marriage right now.",
  },
];

const proposalTips = [
  "Speak naturally, as if you are having a conversation, not giving a performance.",
  "Smile — it will calm your nerves and make your words feel warmer.",
  "Use eye contact throughout — it shows confidence and sincerity.",
  "Mention specific memories that are special to your relationship.",
  "Keep it personal — your partner wants to hear your voice, not a script.",
  "Do not memorize every sentence — know your key points and speak from the heart.",
];

const commonMistakes = [
  "Talking too much — keep it sweet and concise.",
  "Using copied speeches without personalizing them.",
  "Speaking too fast because you are nervous — slow down and breathe.",
  "Forgetting to ask the actual proposal question.",
  "Trying to impress instead of expressing your true feelings.",
];

const relatedProposalPages = [
  { href: "/proposal-ideas", label: "Proposal Ideas" },
  { href: "/proposal-ideas/marriage-proposal-ideas-at-home", label: "Marriage Proposal Ideas" },
  { href: "/proposal-ideas/proposal-ideas-for-girlfriend", label: "Proposal Ideas For Girlfriend" },
  { href: "/proposal-ideas/simple-proposal-ideas", label: "Simple Proposal Ideas" },
  { href: "/proposal-ideas/birthday-proposal-ideas", label: "Birthday Proposal Ideas" },
  { href: "/proposal-ideas/low-budget-proposal-ideas", label: "Low Budget Proposal Ideas" },
  { href: "/proposal-speeches/romantic-proposal-speeches", label: "Romantic Proposal Speeches" },
  { href: "/proposal-speeches/emotional-proposal-speeches", label: "Emotional Proposal Speeches" },
  { href: "/date-ideas", label: "Date Ideas" },
  { href: "/date-ideas/india", label: "Date Ideas India" },
  { href: "/date-ideas/world", label: "Date Ideas Around The World" },
  { href: "/love-letters", label: "Love Letters" },
  { href: "/love-letters/proposal-love-letters", label: "Proposal Love Letters" },
  { href: "/quotes", label: "Romantic Quotes" },
];

function categoryId(speechCategory: SweetSpeechCategory): string {
  return `speeches-${speechCategory}`;
}

function SpeechCard({ speech }: { speech: SweetProposalSpeech }) {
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
        Sweet Proposal Speech For A {categoryLabels[speech.category]} Proposal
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

export function SweetProposalSpeechesPage() {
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
              Sweet Proposal Speeches
            </li>
          </ol>
        </div>
      </nav>

      {/* HERO */}
      <div className="border-b border-[#171717]/10 bg-white">
        <div className="mx-auto max-w-[1100px] px-4 py-16 sm:px-6 sm:py-20 text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/70">
            The Sweet Collection
          </p>
          <h1 id="page-heading" className="font-['Playfair_Display'] mt-4 text-[36px] sm:text-[48px] lg:text-[56px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
            75 Sweet Proposal Speeches
          </h1>
          <p className="font-['Playfair_Display'] mt-3 text-[18px] sm:text-[22px] text-[#B76E79] italic">
            Cute, Romantic & Heartfelt Words For Your Perfect Proposal
          </p>
          <p className="mt-4 text-[14px] leading-[1.7] text-[#4a4a4a]/70">
            Sweet &bull; Cute &bull; Romantic &bull; Simple &bull; Funny &bull; Heartfelt &bull; Forever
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
              75 Original Speeches
            </span>
            <span className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B76E79]/20 bg-[#B76E79]/5 px-4 py-2 text-[12px] font-medium text-[#4a4a4a]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-[#B76E79]" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
              8 Sweet Categories
            </span>
            <span className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B76E79]/20 bg-[#B76E79]/5 px-4 py-2 text-[12px] font-medium text-[#4a4a4a]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-[#B76E79]" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
              Cute & Romantic Words
            </span>
            <span className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B76E79]/20 bg-[#B76E79]/5 px-4 py-2 text-[12px] font-medium text-[#4a4a4a]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-[#B76E79]" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
              Free to Copy & Personalize
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#speeches-cute"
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
              <dd className="font-['Playfair_Display'] mt-1 text-[28px] font-bold text-[#B76E79]">{totalSweetSpeeches}</dd>
            </div>
            <div className="text-center">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4a4a4a]/50">Categories</dt>
              <dd className="font-['Playfair_Display'] mt-1 text-[28px] font-bold text-[#B76E79]">{sweetSpeechCategories.length}</dd>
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
              <a href="#speeches-cute" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Sweet</a>
            </li>
            <li>
              <a href="#speeches-sweet-romantic" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Cute</a>
            </li>
            <li>
              <a href="#speeches-short-sweet" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Short</a>
            </li>
            <li>
              <a href="#speeches-funny-cute" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Funny Cute</a>
            </li>
            <li>
              <a href="#speeches-birthday" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Birthday</a>
            </li>
            <li>
              <a href="#speeches-coffee-date" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Coffee Date</a>
            </li>
            <li>
              <a href="#speeches-first-love" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">First Love</a>
            </li>
            <li>
              <a href="#speeches-forever-sweet" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Forever</a>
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
            Why Sweet Words Win Hearts
          </h2>
          <div className="mt-5 space-y-5 text-[16px] leading-[1.95] text-[#4a4a4a]">
            <p>
              A sweet proposal speech is one of the most powerful ways to ask the most important question of your life. It does not need to be dramatic or poetic. It needs to be genuine, warm, and personal. The sweetest proposal words are the ones that sound like you, that come from your heart, and that make your partner feel truly loved.
            </p>
            <p>
              There is something incredibly powerful about simple words. When you say, "I love you, and I want to spend my life with you," without trying to sound like a movie, it feels more real. Sweetness feels more genuine than dramatic speeches because it reflects the everyday love you share. It is the love of shared meals, inside jokes, and quiet moments.
            </p>
            <p>
              That is why we created this collection of 75 sweet proposal speeches. Each one is written to help you find your own voice. Some are short and cute, perfect for a casual moment. Others are longer and more romantic, suited for a planned proposal. Every speech is designed to be personalized with your own memories, your own promises, and your own love story.
            </p>
            <p>
              We encourage you not to copy these speeches exactly. Instead, use them as inspiration. Replace the generic moments with your own. Add your inside jokes, your shared memories, the small details that make your relationship unique. The sweetest proposal speech is the one that sounds like you.
            </p>
            <p>
              These sweet proposal speech examples were crafted by the LoveVerse editorial team to inspire couples around the world — in India, the USA, the UK, Canada, and Australia. Whether you are proposing over coffee, on a birthday, or on a quiet evening at home, these words are here to help you express what is already in your heart.
            </p>
          </div>
        </section>

        {/* EEAT EDITORIAL NOTE */}
        <div className="mt-8 rounded-xl border border-[#B76E79]/20 bg-[#B76E79]/5 p-5">
          <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
            <span className="font-semibold text-[#B76E79]">Editorial Note:</span> Every speech on this page was written by the LoveVerse editorial team as original inspiration. Personalize the words with your own memories, milestones, and promises so your proposal reflects your relationship.
          </p>
        </div>

        {/* SPEECH CATEGORIES */}
        {sweetSpeechCategories.map((cat) => {
          const speeches = sweetProposalSpeeches.filter((s) => s.category === cat.id);
          return (
            <section key={cat.id} id={categoryId(cat.id)} className="pt-16" aria-labelledby={`${categoryId(cat.id)}-heading`}>
              <div className="border-b border-[#B76E79]/20 pb-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B76E79]/60">
                  Category {sweetSpeechCategories.findIndex((c) => c.id === cat.id) + 1}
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
            How To Deliver A Sweet Proposal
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
            Sweet Proposal Speech FAQ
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
              Ready to Ask the Sweetest Question?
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