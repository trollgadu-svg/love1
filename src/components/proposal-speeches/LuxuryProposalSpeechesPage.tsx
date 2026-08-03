import Link from "next/link";
import {
  luxuryProposalSpeeches,
  luxurySpeechCategories,
  totalLuxurySpeeches,
} from "@/data/proposal-speeches/luxuryProposalSpeeches";
import { CopyButton } from "./CopyButton";
import type {
  LuxuryProposalSpeech,
  LuxurySpeechCategory,
} from "@/data/proposal-speeches/luxuryProposalSpeeches";

const categoryLabels: Record<LuxurySpeechCategory, string> = {
  "luxury-dinner": "Luxury Dinner",
  rooftop: "Rooftop",
  "luxury-beach": "Luxury Beach",
  yacht: "Yacht",
  destination: "Destination",
  "five-star-hotel": "Five-Star Hotel",
  "sunset-luxury": "Sunset Luxury",
  "forever-luxury": "Forever Luxury",
};

const faqs = [
  {
    question: "What makes a luxury proposal speech memorable?",
    answer:
      "A luxury proposal speech is memorable when it focuses on the relationship rather than the expensive setting. The most beautiful words are the ones that connect to specific memories, shared dreams, and genuine emotions. The venue sets the stage, but your words create the moment your partner will never forget.",
  },
  {
    question: "Do expensive proposals require longer speeches?",
    answer:
      "No. The length of your speech should depend on your relationship and your natural speaking style, not the cost of the venue. A short, heartfelt speech at a luxury restaurant can be far more powerful than a long speech that feels rehearsed or disconnected from your true feelings.",
  },
  {
    question: "Can I use a luxury speech in a simple proposal?",
    answer:
      "Absolutely. Luxury speeches are about elegant, refined language, not about expensive settings. You can use a luxury-inspired speech in any setting, from your living room to a beach at sunset. The words are what create the luxury; the setting is just a bonus.",
  },
  {
    question: "How do I personalize a luxury proposal speech?",
    answer:
      "Replace generic references with your specific memories and experiences. Mention the first trip you took together, the restaurant where you celebrated your first anniversary, or the dream destination you both talk about. The more personal your details, the more luxurious your speech will feel.",
  },
  {
    question: "Should I mention the ring?",
    answer:
      "If you are giving a ring, you can mention it briefly, but do not make it the focus of your speech. The ring is a symbol of your commitment, not the source of it. Focus your words on your love, your journey, and your future together.",
  },
  {
    question: "Should I practice before proposing?",
    answer:
      "Yes, practice once or twice out loud to get comfortable with the flow, but do not over-rehearse. Over-rehearsing can make your speech sound robotic and take away the natural emotion. Know your key points, practice the rhythm, but leave room for your heart to speak in the moment.",
  },
  {
    question: "What if I forget my speech during the proposal?",
    answer:
      "If you forget your words, pause, smile, and speak from your heart. Say the first true thing you feel. The most important words are 'Will you marry me?' — everything else is a beautiful bonus. Your partner will not remember if you forgot a line; they will remember how you made them feel.",
  },
  {
    question: "How long should a luxury proposal speech be?",
    answer:
      "Most luxury proposal speeches are 1-3 minutes long. Shorter speeches of 50-100 words work beautifully for intimate moments. Longer speeches of 150-250 words suit planned, elaborate proposals. The key is to speak until your heart is heard, then stop.",
  },
  {
    question: "Can I combine a luxury speech with my own love story?",
    answer:
      "Yes, and we encourage it. The best luxury proposal speeches weave the speaker's personal love story into the elegant language. Share the moment you first met, the challenges you overcame together, and the dreams you share for the future. Your unique story is the most luxurious thing you can offer.",
  },
  {
    question: "What should I avoid in a luxury proposal speech?",
    answer:
      "Avoid talking only about the venue or how much you spent, using overly poetic language that does not sound like you, reading from your phone, and making the speech too long. Focus on your partner, your relationship, and your future together, not the material aspects of the moment.",
  },
  {
    question: "Is it okay to show emotion during a luxury proposal?",
    answer:
      "Absolutely. Showing emotion is what makes a luxury proposal feel genuine. Tears, a shaky voice, or a pause to collect yourself are all signs that the moment truly matters to you. Your partner will remember your sincerity far more than any rehearsed perfection.",
  },
  {
    question: "How do I make my partner feel special during a luxury proposal?",
    answer:
      "Make your partner feel special by focusing entirely on them. Mention specific qualities you love about them, recall private memories, and describe the future you envision together. Look into their eyes, hold their hand, and let them see how much this moment means to you.",
  },
];

const proposalTips = [
  "Stay calm — take a deep breath before you begin speaking.",
  "Speak slowly — let each word land with intention and meaning.",
  "Maintain eye contact throughout — it shows confidence and sincerity.",
  "Pause naturally after key lines — give the moment room to breathe.",
  "Personalize your words — replace generic phrases with your own memories.",
  "Focus on your relationship, not the venue — the setting is secondary to your words.",
];

const commonMistakes = [
  "Trying to sound overly poetic instead of speaking from your heart.",
  "Talking only about expensive locations and material details.",
  "Reading from your phone instead of looking at your partner.",
  "Making the speech too long and losing the emotional connection.",
  "Ignoring personal memories and shared experiences.",
  "Forgetting to ask the actual proposal question.",
];

const comparisonTable = [
  {
    type: "Luxury Dinner",
    bestFor: "Classic romance, intimate settings, fine dining lovers",
    length: "1-2 minutes",
    setting: "Indoor",
    difficulty: "Easy",
  },
  {
    type: "Rooftop",
    bestFor: "City views, evening proposals, skyline lovers",
    length: "2 minutes",
    setting: "Outdoor",
    difficulty: "Moderate",
  },
  {
    type: "Luxury Beach",
    bestFor: "Sunset moments, nature lovers, relaxed elegance",
    length: "2 minutes",
    setting: "Outdoor",
    difficulty: "Easy",
  },
  {
    type: "Yacht",
    bestFor: "Open water, private moments, adventure couples",
    length: "2-3 minutes",
    setting: "Outdoor",
    difficulty: "Moderate",
  },
  {
    type: "Destination",
    bestFor: "Paris, Santorini, Bali, Dubai — travel lovers",
    length: "2-3 minutes",
    setting: "Indoor/Outdoor",
    difficulty: "Moderate",
  },
  {
    type: "Five-Star Hotel",
    bestFor: "Elegant suites, luxury settings, refined romance",
    length: "2 minutes",
    setting: "Indoor",
    difficulty: "Easy",
  },
];

const relatedProposalPages = [
  { href: "/proposal-ideas", label: "Proposal Ideas" },
  { href: "/proposal-ideas/india", label: "Proposal Ideas India" },
  { href: "/proposal-ideas/marriage-proposal-ideas-at-home", label: "Marriage Proposal Ideas" },
  { href: "/proposal-speeches/romantic-proposal-speeches", label: "Romantic Proposal Speeches" },
  { href: "/proposal-speeches/emotional-proposal-speeches", label: "Emotional Proposal Speeches" },
  { href: "/proposal-speeches/sweet-proposal-speeches", label: "Sweet Proposal Speeches" },
  { href: "/proposal-ideas/proposal-ideas-for-girlfriend", label: "Proposal Speech For Girlfriend" },
  { href: "/date-ideas", label: "Date Ideas" },
  { href: "/date-ideas/world", label: "Date Ideas Around The World" },
  { href: "/date-ideas/paris", label: "Paris Proposal Ideas" },
  { href: "/date-ideas/santorini", label: "Santorini Proposal Ideas" },
  { href: "/date-ideas/bali", label: "Bali Proposal Ideas" },
  { href: "/date-ideas/dubai", label: "Dubai Proposal Ideas" },
  { href: "/love-letters", label: "Love Letters" },
  { href: "/quotes", label: "Romantic Quotes" },
];

function categoryId(speechCategory: LuxurySpeechCategory): string {
  return `speeches-${speechCategory}`;
}

function SpeechCard({ speech }: { speech: LuxuryProposalSpeech }) {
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
        Luxury Proposal Speech For A {categoryLabels[speech.category]} Proposal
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

export function LuxuryProposalSpeechesPage() {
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
              Luxury Proposal Speeches
            </li>
          </ol>
        </div>
      </nav>

      {/* HERO */}
      <div className="border-b border-[#171717]/10 bg-white">
        <div className="mx-auto max-w-[1100px] px-4 py-16 sm:px-6 sm:py-20 text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/70">
            The Luxury Collection
          </p>
          <h1 id="page-heading" className="font-['Playfair_Display'] mt-4 text-[36px] sm:text-[48px] lg:text-[56px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
            75 Luxury Proposal Speeches
          </h1>
          <p className="font-['Playfair_Display'] mt-3 text-[18px] sm:text-[22px] text-[#B76E79] italic">
            Elegant Words For Extraordinary Proposal Moments
          </p>
          <p className="mt-4 text-[14px] leading-[1.7] text-[#4a4a4a]/70">
            Luxury &bull; Elegant &bull; Fine Dining &bull; Rooftop &bull; Beach &bull; Yacht &bull; Destination &bull; Forever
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
              8 Luxury Categories
            </span>
            <span className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B76E79]/20 bg-[#B76E79]/5 px-4 py-2 text-[12px] font-medium text-[#4a4a4a]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-[#B76E79]" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
              Elegant & Refined Words
            </span>
            <span className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B76E79]/20 bg-[#B76E79]/5 px-4 py-2 text-[12px] font-medium text-[#4a4a4a]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-[#B76E79]" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
              Free to Copy & Personalize
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#speeches-luxury-dinner"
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
              Luxury Proposal Ideas
            </Link>
          </div>
        </div>
      </div>

      {/* QUICK STATS */}
      <div className="border-b border-[#171717]/10 bg-white">
        <div className="mx-auto max-w-[1100px] px-4 py-6 sm:px-6">
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="text-center">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4a4a4a]/50">Luxury Speeches</dt>
              <dd className="font-['Playfair_Display'] mt-1 text-[28px] font-bold text-[#B76E79]">{totalLuxurySpeeches}</dd>
            </div>
            <div className="text-center">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4a4a4a]/50">Categories</dt>
              <dd className="font-['Playfair_Display'] mt-1 text-[28px] font-bold text-[#B76E79]">{luxurySpeechCategories.length}</dd>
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
              <a href="#speeches-luxury-dinner" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Luxury Dinner</a>
            </li>
            <li>
              <a href="#speeches-rooftop" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Rooftop</a>
            </li>
            <li>
              <a href="#speeches-luxury-beach" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Beach</a>
            </li>
            <li>
              <a href="#speeches-yacht" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Yacht</a>
            </li>
            <li>
              <a href="#speeches-destination" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Destination</a>
            </li>
            <li>
              <a href="#speeches-five-star-hotel" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Hotel</a>
            </li>
            <li>
              <a href="#speeches-sunset-luxury" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Sunset</a>
            </li>
            <li>
              <a href="#speeches-forever-luxury" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Forever</a>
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
            The Art of Luxury Proposals
          </h2>
          <div className="mt-5 space-y-5 text-[16px] leading-[1.95] text-[#4a4a4a]">
            <p>
              A luxury proposal speech is not about the price tag. It is about creating a moment that feels extraordinary, intimate, and deeply meaningful. Whether you are proposing at a fine dining restaurant, on a rooftop overlooking the city, or at a dream destination, the words you choose are what transform a beautiful setting into an unforgettable memory.
            </p>
            <p>
              True elegance comes from thoughtful planning. It is in the details — the way you look into their eyes, the specific memories you recall, the promises you make with genuine intention. You can plan the most expensive proposal in the world, but without heartfelt words, it will feel empty. Conversely, the simplest proposal can feel luxurious when the words come from a place of deep, authentic love.
            </p>
            <p>
              That is why this collection of 75 luxury proposal speeches is designed to help you find the perfect words for your extraordinary moment. From elegant dinner proposals to sunrise beaches, from yachts on open water to five-star hotel suites, each speech is written to capture a different kind of luxury. Some are short and refined, others are longer and more elaborate, but all of them are designed to be personalized with your own story.
            </p>
            <p>
              We encourage you not to copy these speeches exactly. Instead, use them as a foundation. Replace the generic details with your own memories, add your inside jokes, mention the song that matters to you, recall the moment you knew you were in love. The most luxurious proposal speech is the one that sounds unmistakably like you.
            </p>
            <p>
              These luxury proposal speech examples were crafted by the LoveVerse editorial team to inspire couples around the world — in the USA, Canada, the UK, Australia, India, and the UAE. Whether you are proposing in Paris, Santorini, Bali, Dubai, or a favorite local spot that feels like paradise, these words are here to help you create a proposal moment your partner will remember forever.
            </p>
          </div>
        </section>

        {/* EEAT EDITORIAL NOTE */}
        <div className="mt-8 rounded-xl border border-[#B76E79]/20 bg-[#B76E79]/5 p-5">
          <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
            <span className="font-semibold text-[#B76E79]">Editorial Note:</span> Every luxury proposal speech on this page was written by the LoveVerse editorial team as original inspiration. Personalize the words with your own memories, milestones, and promises so your proposal reflects your relationship.
          </p>
        </div>

        {/* COMPARISON TABLE */}
        <section className="pt-16" aria-labelledby="comparison-heading">
          <h2 id="comparison-heading" className="font-['Playfair_Display'] text-[28px] sm:text-[32px] font-bold leading-tight text-[#171717]">
            Choose Your Luxury Proposal Style
          </h2>
          <div className="mt-6 overflow-x-auto rounded-xl border border-[#171717]/10 bg-white">
            <table className="w-full min-w-[560px] text-left text-[13px]">
              <thead>
                <tr className="border-b border-[#171717]/10 bg-[#B76E79]/5">
                  <th className="px-4 py-3 font-semibold text-[#171717]">Luxury Type</th>
                  <th className="px-4 py-3 font-semibold text-[#171717]">Best For</th>
                  <th className="px-4 py-3 font-semibold text-[#171717]">Length</th>
                  <th className="px-4 py-3 font-semibold text-[#171717]">Setting</th>
                  <th className="px-4 py-3 font-semibold text-[#171717]">Difficulty</th>
                </tr>
              </thead>
              <tbody>
                {comparisonTable.map((row) => (
                  <tr key={row.type} className="border-b border-[#171717]/5">
                    <td className="px-4 py-3 font-medium text-[#B76E79]">{row.type}</td>
                    <td className="px-4 py-3 text-[#4a4a4a]">{row.bestFor}</td>
                    <td className="px-4 py-3 text-[#4a4a4a]">{row.length}</td>
                    <td className="px-4 py-3 text-[#4a4a4a]">{row.setting}</td>
                    <td className="px-4 py-3 text-[#4a4a4a]">{row.difficulty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* SPEECH CATEGORIES */}
        {luxurySpeechCategories.map((cat) => {
          const speeches = luxuryProposalSpeeches.filter((s) => s.category === cat.id);
          return (
            <section key={cat.id} id={categoryId(cat.id)} className="pt-16" aria-labelledby={`${categoryId(cat.id)}-heading`}>
              <div className="border-b border-[#B76E79]/20 pb-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B76E79]/60">
                  Category {luxurySpeechCategories.findIndex((c) => c.id === cat.id) + 1}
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
            How To Deliver A Luxury Proposal Speech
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
            Luxury Proposal Speech FAQ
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
              Ready to Create an Extraordinary Moment?
            </h2>
            <p className="mx-auto mt-3 max-w-[480px] text-[14px] leading-[1.7] text-[#4a4a4a]">
              Explore our full collection of proposal ideas, love letters, and romantic quotes to complete the perfect luxury proposal plan.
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