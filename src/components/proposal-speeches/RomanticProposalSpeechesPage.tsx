import Link from "next/link";
import { allProposalSpeeches, speechCategories, totalSpeeches } from "@/data/proposal-speeches";
import { CopyButton } from "./CopyButton";
import type { ProposalSpeech, SpeechCategory } from "@/data/proposal-speeches";

const categoryLabels: Record<SpeechCategory, string> = {
  short: "Short",
  classic: "Classic",
  deep: "Deep",
  luxury: "Luxury",
  beach: "Beach",
  "long-distance": "Long Distance",
  soulmate: "Soulmate",
  forever: "Forever",
};

const faqs = [
  {
    question: "How long should a proposal speech be?",
    answer:
      "Most proposal speeches are 30 seconds to 2 minutes long. Short speeches of 50-100 words work beautifully when you are emotional or nervous. Longer speeches of 150-250 words suit milestone proposals or planned events. The key is to speak until your heart is heard, then stop. Never stretch a speech to fill time.",
  },
  {
    question: "Should I memorize my proposal speech?",
    answer:
      "Do not memorize word for word. Memorize the key moments you want to share — the story, the feeling, the promise. Speak from the heart and let the words flow naturally. Couples consistently say the most memorable proposals are the ones that felt authentic, not rehearsed.",
  },
  {
    question: "What should I say before asking 'Will you marry me'?",
    answer:
      "Start with a shared memory or a quality you love about them. Share why they matter to you and what your future looks like with them. Then take a breath, look into their eyes, and ask the question. The buildup matters more than the exact wording.",
  },
  {
    question: "Can a proposal speech be funny?",
    answer:
      "Yes. Funny proposal speeches work well for couples who joke together. Open with a lighthearted memory, then shift to heartfelt words before asking the question. The best funny speeches blend humor with sincerity.",
  },
  {
    question: "Should I write my own proposal speech?",
    answer:
      "Yes. Your partner wants to hear your voice, your story, and your words. Use these examples as inspiration, but personalize them with your shared memories, inside jokes, and the reasons you love your partner specifically.",
  },
  {
    question: "What is the best romantic proposal speech?",
    answer:
      "The best speech is the one that feels like you. It names specific moments from your relationship, expresses genuine emotion, and ends with a clear, confident proposal. Authenticity beats poetry every time.",
  },
  {
    question: "What makes a proposal speech memorable?",
    answer:
      "Specific details make a speech memorable. Mention the place you first met, the song that was playing, the way they supported you through a hard time. Specific memories prove your love is real and personal.",
  },
  {
    question: "Can I propose without a ring?",
    answer:
      "Absolutely. Many couples propose without a ring or with a placeholder ring. The proposal is about commitment, not jewelry. Focus your speech on your love and your future together.",
  },
  {
    question: "Is it okay to cry during a proposal?",
    answer:
      "Yes. Tears are a sign of genuine emotion. Your partner will remember your sincerity far more than your composure. Let yourself feel the moment.",
  },
  {
    question: "What if I forget my speech?",
    answer:
      "If you forget your words, pause, smile, and speak from your heart. Say the first true thing you feel. The most important words are 'Will you marry me?' — everything else is a beautiful bonus.",
  },
  {
    question: "How do I make a proposal speech personal?",
    answer:
      "Replace generic phrases with specific memories. Name the first date, the song that matters, the challenge you overcame together, and the small daily rituals you love. Personal details transform any speech from good to unforgettable.",
  },
  {
    question: "What should I avoid in a proposal speech?",
    answer:
      "Avoid reading from your phone, making the speech too long, quoting someone else at length, and talking mostly about yourself. Focus on your partner, your relationship, and your future together.",
  },
];

const proposalTips = [
  "Make eye contact throughout — it shows confidence and sincerity.",
  "Pause after key lines to let the words land.",
  "Do not memorize every word — know your key points and speak naturally.",
  "Practice once or twice out loud, but do not over-rehearse.",
  "Choose the right moment when you both feel calm and present.",
];

const commonMistakes = [
  "Making it too long — keep it under 2 minutes.",
  "Talking only about yourself instead of your partner.",
  "Rushing through the words — slow down and breathe.",
  "Overusing famous quotes instead of speaking from your heart.",
  "Reading from your phone instead of looking at your partner.",
  "Not expressing your true feelings — vulnerability is beautiful.",
];

const relatedProposalPages = [
  { href: "/proposal-ideas", label: "Proposal Ideas" },
  { href: "/proposal-ideas/india", label: "India Proposal Ideas" },
  { href: "/proposal-ideas/marriage-proposal-ideas-at-home", label: "Marriage Proposal Ideas" },
  { href: "/proposal-ideas/proposal-ideas-for-girlfriend", label: "Proposal Ideas for Girlfriend" },
  { href: "/proposal-ideas/simple-proposal-ideas", label: "Simple Proposal Ideas" },
  { href: "/proposal-ideas/low-budget-proposal-ideas", label: "Low Budget Proposal Ideas" },
  { href: "/proposal-ideas/birthday-proposal-ideas", label: "Birthday Proposal Ideas" },
  { href: "/proposal-speeches/proposal-speech-for-girlfriend", label: "Proposal Speech for Girlfriend" },
  { href: "/proposal-speeches/emotional-proposal-speeches", label: "Emotional Proposal Speeches" },
  { href: "/proposal-speeches/luxury-proposal-speeches", label: "Luxury Proposal Speeches" },
  { href: "/love-letters/proposal-love-letters", label: "Proposal Love Letters" },
  { href: "/quotes/love-proposal-quotes", label: "Proposal Quotes" },
];

const relatedDatePages = [
  { href: "/date-ideas", label: "Date Ideas" },
  { href: "/date-ideas/india", label: "Date Ideas India" },
];

const relatedLovePages = [
  { href: "/love-letters", label: "Love Letters" },
  { href: "/quotes", label: "Romantic Quotes" },
];

function categoryId(speechCategory: SpeechCategory): string {
  return `speeches-${speechCategory}`;
}

function SpeechCard({ speech }: { speech: ProposalSpeech }) {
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
        Romantic Proposal Speech For A {categoryLabels[speech.category]} Proposal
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

export function RomanticProposalSpeechesPage() {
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
              Romantic Proposal Speeches
            </li>
          </ol>
        </div>
      </nav>

      {/* HERO */}
      <div className="border-b border-[#171717]/10 bg-white">
        <div className="mx-auto max-w-[1100px] px-4 py-16 sm:px-6 sm:py-20 text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/70">
            The Ultimate Collection
          </p>
          <h1 id="page-heading" className="font-['Playfair_Display'] mt-4 text-[36px] sm:text-[48px] lg:text-[56px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
            75 Romantic Proposal Speeches
          </h1>
          <p className="font-['Playfair_Display'] mt-3 text-[18px] sm:text-[22px] text-[#B76E79] italic">
            That Will Melt Their Heart
          </p>
          <p className="mt-4 text-[14px] leading-[1.7] text-[#4a4a4a]/70">
            Short &bull; Emotional &bull; Luxury &bull; Classic &bull; Beach &bull; Anniversary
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
              Short & Long Versions
            </span>
            <span className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B76E79]/20 bg-[#B76E79]/5 px-4 py-2 text-[12px] font-medium text-[#4a4a4a]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-[#B76E79]" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
              Perfect for Every Proposal Style
            </span>
            <span className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B76E79]/20 bg-[#B76E79]/5 px-4 py-2 text-[12px] font-medium text-[#4a4a4a]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-[#B76E79]" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
              Free to Copy & Personalize
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#speeches-short"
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
              <dd className="font-['Playfair_Display'] mt-1 text-[28px] font-bold text-[#B76E79]">{totalSpeeches}</dd>
            </div>
            <div className="text-center">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4a4a4a]/50">Categories</dt>
              <dd className="font-['Playfair_Display'] mt-1 text-[28px] font-bold text-[#B76E79]">{speechCategories.length}</dd>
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
              <a href="#speeches-short" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Short</a>
            </li>
            <li>
              <a href="#speeches-classic" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Classic</a>
            </li>
            <li>
              <a href="#speeches-deep" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Deep Love</a>
            </li>
            <li>
              <a href="#speeches-luxury" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Luxury</a>
            </li>
            <li>
              <a href="#speeches-beach" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Beach</a>
            </li>
            <li>
              <a href="#speeches-long-distance" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Long Distance</a>
            </li>
            <li>
              <a href="#speeches-soulmate" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Soulmate</a>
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
            The Right Words Can Change Everything
          </h2>
          <div className="mt-5 space-y-5 text-[16px] leading-[1.95] text-[#4a4a4a]">
            <p>
              A marriage proposal speech is more than words. It is the moment you look into the eyes of the person you love and tell them, with your whole heart, why you want to spend your life with them. The right proposal words can turn an already unforgettable moment into something they will replay in their mind for decades.
            </p>
            <p>
              But finding the perfect words is hard. You want to be romantic without sounding like a movie. You want to be sincere without forgetting everything you planned. You want to be yourself, but somehow say something extraordinary.
            </p>
            <p>
              That is why we created this collection. Here you will find 75 romantic proposal speeches — from short and sweet to deeply emotional, from luxury rooftop moments to barefoot beach sunsets, from long distance love to soulmate certainty. Each speech is written to help you find your own voice. Use them as inspiration, personalize them with your story, and make them yours.
            </p>
            <p>
              These proposal speech examples were crafted by the LoveVerse editorial team to inspire couples around the world — in India, the USA, the UK, Canada, and Australia. Every relationship is different, so personalize the words to reflect your own story rather than copying them verbatim.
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
            Which Speech Fits Your Proposal?
          </h2>
          <div className="mt-6 overflow-x-auto rounded-xl border border-[#171717]/10 bg-white">
            <table className="w-full min-w-[480px] text-left text-[13px]">
              <thead>
                <tr className="border-b border-[#171717]/10 bg-[#B76E79]/5">
                  <th className="px-4 py-3 font-semibold text-[#171717]">Type</th>
                  <th className="px-4 py-3 font-semibold text-[#171717]">Best For</th>
                  <th className="px-4 py-3 font-semibold text-[#171717]">Time</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#171717]/5">
                  <td className="px-4 py-3 font-medium text-[#B76E79]">Short</td>
                  <td className="px-4 py-3 text-[#4a4a4a]">Public proposal</td>
                  <td className="px-4 py-3 text-[#4a4a4a]">30 sec</td>
                </tr>
                <tr className="border-b border-[#171717]/5">
                  <td className="px-4 py-3 font-medium text-[#B76E79]">Romantic</td>
                  <td className="px-4 py-3 text-[#4a4a4a]">Dinner proposal</td>
                  <td className="px-4 py-3 text-[#4a4a4a]">1 min</td>
                </tr>
                <tr className="border-b border-[#171717]/5">
                  <td className="px-4 py-3 font-medium text-[#B76E79]">Luxury</td>
                  <td className="px-4 py-3 text-[#4a4a4a]">Hotel / Yacht</td>
                  <td className="px-4 py-3 text-[#4a4a4a]">2 min</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-[#B76E79]">Emotional</td>
                  <td className="px-4 py-3 text-[#4a4a4a]">Anniversary</td>
                  <td className="px-4 py-3 text-[#4a4a4a]">2 min</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* CHOOSE THE RIGHT SPEECH */}
        <section className="pt-16" aria-labelledby="choose-heading">
          <h2 id="choose-heading" className="font-['Playfair_Display'] text-[28px] sm:text-[32px] font-bold leading-tight text-[#171717]">
            Choose the Right Speech
          </h2>
          <p className="mt-3 text-[14px] leading-[1.7] text-[#4a4a4a]/70">
            Not sure where to start? Match your situation to the perfect speech style.
          </p>
          <ul className="mt-6 space-y-3">
            <li className="flex items-center justify-between rounded-xl border border-[#171717]/10 bg-white px-4 py-3 text-[14px]">
              <span className="font-medium text-[#171717]">Nervous</span>
              <a href="#speeches-short" className="font-semibold text-[#B76E79] hover:underline">Short</a>
            </li>
            <li className="flex items-center justify-between rounded-xl border border-[#171717]/10 bg-white px-4 py-3 text-[14px]">
              <span className="font-medium text-[#171717]">Luxury hotel</span>
              <a href="#speeches-luxury" className="font-semibold text-[#B76E79] hover:underline">Luxury</a>
            </li>
            <li className="flex items-center justify-between rounded-xl border border-[#171717]/10 bg-white px-4 py-3 text-[14px]">
              <span className="font-medium text-[#171717]">Beach</span>
              <a href="#speeches-beach" className="font-semibold text-[#B76E79] hover:underline">Beach</a>
            </li>
            <li className="flex items-center justify-between rounded-xl border border-[#171717]/10 bg-white px-4 py-3 text-[14px]">
              <span className="font-medium text-[#171717]">Long distance</span>
              <a href="#speeches-long-distance" className="font-semibold text-[#B76E79] hover:underline">Long Distance</a>
            </li>
            <li className="flex items-center justify-between rounded-xl border border-[#171717]/10 bg-white px-4 py-3 text-[14px]">
              <span className="font-medium text-[#171717]">Anniversary</span>
              <a href="#speeches-forever" className="font-semibold text-[#B76E79] hover:underline">Forever</a>
            </li>
          </ul>
        </section>

        {/* SPEECH CATEGORIES */}
        {speechCategories.map((cat) => {
          const speeches = allProposalSpeeches.filter((s) => s.category === cat.id);
          return (
            <section key={cat.id} id={categoryId(cat.id)} className="pt-16" aria-labelledby={`${categoryId(cat.id)}-heading`}>
              <div className="border-b border-[#B76E79]/20 pb-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B76E79]/60">
                  Category {speechCategories.findIndex((c) => c.id === cat.id) + 1}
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
            How to Deliver a Proposal Speech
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
            Proposal Speech FAQ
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
            More Proposal Inspiration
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

        {/* RELATED DATE IDEAS */}
        <section className="pt-10" aria-labelledby="related-date-heading">
          <h2 id="related-date-heading" className="font-['Playfair_Display'] text-[24px] sm:text-[28px] font-bold leading-tight text-[#171717]">
            Related Date Ideas
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {relatedDatePages.map((page) => (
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

        {/* RELATED LOVE PAGES */}
        <section className="pt-10" aria-labelledby="related-love-heading">
          <h2 id="related-love-heading" className="font-['Playfair_Display'] text-[24px] sm:text-[28px] font-bold leading-tight text-[#171717]">
            Love Letters & Quotes
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {relatedLovePages.map((page) => (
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
              Ready to Pop the Question?
            </h2>
            <p className="mx-auto mt-3 max-w-[1100px] text-[14px] leading-[1.7] text-[#4a4a4a]">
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