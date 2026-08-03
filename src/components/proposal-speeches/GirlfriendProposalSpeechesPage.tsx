import Link from "next/link";
import {
  girlfriendProposalSpeeches,
  girlfriendSpeechCategories,
  totalGirlfriendSpeeches,
} from "@/data/proposal-speeches/girlfriendProposalSpeeches";
import { CopyButton } from "./CopyButton";
import type {
  GirlfriendProposalSpeech,
  GirlfriendSpeechCategory,
} from "@/data/proposal-speeches/girlfriendProposalSpeeches";

const categoryLabels: Record<GirlfriendSpeechCategory, string> = {
  romantic: "Romantic",
  emotional: "Emotional",
  sweet: "Sweet",
  simple: "Simple",
  "long-distance": "Long Distance",
  birthday: "Birthday",
  anniversary: "Anniversary",
  "forever-promise": "Forever Promise",
};

const faqs = [
  {
    question: "How do I write a proposal speech for my girlfriend?",
    answer:
      "Start by thinking about your specific relationship. What makes her unique? What moments have defined your love story? What promises do you want to make? Write down these personal details and weave them into your speech. Replace generic phrases with your own memories, inside jokes, and shared experiences to create a speech that only you could give.",
  },
  {
    question: "How long should my proposal speech be?",
    answer:
      "Most proposal speeches are 1 to 3 minutes long. A shorter speech of 50-100 words is perfect for intimate moments and heartfelt declarations. A longer speech of 150-250 words suits a planned proposal. The key is to speak until your heart is heard, then stop. Do not stretch it to fill time.",
  },
  {
    question: "Can I read my proposal speech?",
    answer:
      "It is better not to read directly from your phone or a piece of paper. Looking at your notes can make the moment feel less personal. Instead, memorize your key points and practice until you feel comfortable. Your girlfriend wants to see your eyes, not your screen.",
  },
  {
    question: "Should I mention our memories?",
    answer:
      "Yes, absolutely. Mentioning your shared memories is one of the most powerful ways to make your proposal speech personal. Talk about your first date, the first time you said I love you, or the moment you knew she was the one. Specific memories prove your love is real and unique.",
  },
  {
    question: "How can I make my proposal speech personal?",
    answer:
      "Replace generic phrases with specific details from your relationship. Mention her favorite song, the place you first met, the pet name you call her, or the inside joke only the two of you share. The more personal your speech, the more she will feel seen and loved.",
  },
  {
    question: "What if I become emotional while proposing?",
    answer:
      "If you become emotional, let it happen. Showing emotion is a sign of genuine love and sincerity. Your girlfriend will remember your tears far more than your composure. Pause, take a breath, look into her eyes, and continue when you are ready.",
  },
  {
    question: "Should I practice my proposal speech?",
    answer:
      "Yes, practice once or twice out loud to get comfortable with the flow. But do not over-rehearse. Over-rehearsing can make your speech sound robotic. Know your key points, practice the rhythm, but leave room for your heart to speak in the moment.",
  },
  {
    question: "Can I propose without a ring?",
    answer:
      "Yes, you can absolutely propose without a ring. Many couples choose to propose with a placeholder ring, a family heirloom, or no ring at all. The proposal is about your commitment, not the jewelry. You can always choose a ring together later.",
  },
  {
    question: "What should I avoid in my proposal speech?",
    answer:
      "Avoid making the speech too long, reading from your phone, talking mostly about yourself, using clichés that do not feel like you, and making promises you cannot keep. Focus on her, your relationship, and your future together. Speak from the heart.",
  },
  {
    question: "Should I include humor in my proposal speech?",
    answer:
      "Yes, if humor is natural to your relationship. A lighthearted line or two can ease nerves and make the moment feel more like you. Just make sure to balance the humor with sincere, heartfelt words. End with genuine emotion before asking the question.",
  },
  {
    question: "What if she says no?",
    answer:
      "If she says no, respect her answer and give her space. It does not mean your love was not real; it may mean she is not ready for marriage. Take time to process your feelings and have an honest conversation about where you both stand. Your relationship can still be beautiful.",
  },
  {
    question: "How do I end my proposal speech?",
    answer:
      "End your proposal speech by looking into her eyes, taking a deep breath, and asking the most important question. Keep your ending simple and sincere. Say something like, 'I want to spend the rest of my life with you. Will you marry me?' Then let the moment unfold naturally.",
  },
];

const proposalTips = [
  "Stay calm — take a deep breath before you begin speaking.",
  "Smile naturally — it will calm your nerves and warm your words.",
  "Maintain eye contact — it shows confidence and sincerity.",
  "Speak from the heart — let your genuine feelings guide your words.",
  "Pause when emotional — give the moment room to breathe.",
  "Finish confidently with 'Will you marry me?' — the most important words of all.",
];

const commonMistakes = [
  "Talking too much — keep it heartfelt and concise.",
  "Trying to impress instead of expressing your true feelings.",
  "Reading directly from your phone instead of looking at her.",
  "Using copied internet speeches without personalizing them.",
  "Making promises you cannot keep.",
  "Forgetting to ask the actual proposal question.",
];

const comparisonTable = [
  {
    type: "Romantic",
    situation: "Dinner dates, special occasions, dreamy moments",
    romance: "High",
    emotion: "Medium",
    length: "2 minutes",
  },
  {
    type: "Emotional",
    situation: "Intimate moments, meaningful milestones, heartfelt talks",
    romance: "High",
    emotion: "High",
    length: "2 minutes",
  },
  {
    type: "Sweet",
    situation: "Cozy settings, casual moments, everyday romance",
    romance: "Medium",
    emotion: "Medium",
    length: "1 minute",
  },
  {
    type: "Simple",
    situation: "Quiet moments, first proposals, nervous proposers",
    romance: "Medium",
    emotion: "Medium",
    length: "1 minute",
  },
  {
    type: "Long Distance",
    situation: "Reunions, video calls, surprise visits",
    romance: "High",
    emotion: "High",
    length: "2 minutes",
  },
  {
    type: "Birthday",
    situation: "Birthday celebrations, surprise gifts, special days",
    romance: "High",
    emotion: "Medium",
    length: "2 minutes",
  },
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
  { href: "/proposal-speeches/sweet-proposal-speeches", label: "Sweet Proposal Speeches" },
  { href: "/proposal-speeches/luxury-proposal-speeches", label: "Luxury Proposal Speeches" },
  { href: "/proposal-speeches/short-proposal-speeches", label: "Short Proposal Speeches" },
  { href: "/proposal-speeches/funny-proposal-speeches", label: "Funny Proposal Speeches" },
  { href: "/date-ideas", label: "Date Ideas" },
  { href: "/date-ideas/india", label: "Date Ideas India" },
  { href: "/date-ideas/world", label: "Date Ideas Around The World" },
  { href: "/love-letters", label: "Love Letters" },
  { href: "/love-letters/proposal-love-letters", label: "Proposal Love Letters" },
  { href: "/quotes", label: "Romantic Quotes" },
];

function categoryId(speechCategory: GirlfriendSpeechCategory): string {
  return `speeches-${speechCategory}`;
}

function SpeechCard({ speech }: { speech: GirlfriendProposalSpeech }) {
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
        Proposal Speech For A {categoryLabels[speech.category]} Proposal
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

export function GirlfriendProposalSpeechesPage() {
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
              Proposal Speech For Girlfriend
            </li>
          </ol>
        </div>
      </nav>

      {/* HERO */}
      <div className="border-b border-[#171717]/10 bg-white">
        <div className="mx-auto max-w-[1100px] px-4 py-16 sm:px-6 sm:py-20 text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/70">
            For The Woman You Love
          </p>
          <h1 id="page-heading" className="font-['Playfair_Display'] mt-4 text-[36px] sm:text-[48px] lg:text-[56px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
            75 Proposal Speeches for Girlfriend
          </h1>
          <p className="font-['Playfair_Display'] mt-3 text-[18px] sm:text-[22px] text-[#B76E79] italic">
            Heartfelt Words To Ask The Woman You Love To Spend Forever With You
          </p>
          <p className="mt-4 text-[14px] leading-[1.7] text-[#4a4a4a]/70">
            Romantic &bull; Emotional &bull; Sweet &bull; Simple &bull; Long Distance &bull; Birthday &bull; Anniversary &bull; Forever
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
              8 Categories
            </span>
            <span className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B76E79]/20 bg-[#B76E79]/5 px-4 py-2 text-[12px] font-medium text-[#4a4a4a]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-[#B76E79]" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
              Written From The Heart
            </span>
            <span className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B76E79]/20 bg-[#B76E79]/5 px-4 py-2 text-[12px] font-medium text-[#4a4a4a]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-[#B76E79]" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
              Free to Copy & Personalize
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#speeches-romantic"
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
              <dd className="font-['Playfair_Display'] mt-1 text-[28px] font-bold text-[#B76E79]">{totalGirlfriendSpeeches}</dd>
            </div>
            <div className="text-center">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4a4a4a]/50">Categories</dt>
              <dd className="font-['Playfair_Display'] mt-1 text-[28px] font-bold text-[#B76E79]">{girlfriendSpeechCategories.length}</dd>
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
              <a href="#speeches-romantic" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Romantic</a>
            </li>
            <li>
              <a href="#speeches-emotional" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Emotional</a>
            </li>
            <li>
              <a href="#speeches-sweet" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Sweet</a>
            </li>
            <li>
              <a href="#speeches-simple" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Simple</a>
            </li>
            <li>
              <a href="#speeches-long-distance" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Long Distance</a>
            </li>
            <li>
              <a href="#speeches-birthday" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Birthday</a>
            </li>
            <li>
              <a href="#speeches-anniversary" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Anniversary</a>
            </li>
            <li>
              <a href="#speeches-forever-promise" className="rounded-full px-3 py-1.5 transition-colors hover:bg-[#B76E79]/10 hover:text-[#B76E79]">Forever</a>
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
            Words She Will Never Forget
          </h2>
          <div className="mt-5 space-y-5 text-[16px] leading-[1.95] text-[#4a4a4a]">
            <p>
              A proposal speech for your girlfriend is one of the most personal things you will ever say. It is the moment you look into her eyes and tell her, with your whole heart, why you want to spend your life with her. The right proposal words can turn an already magical moment into something she will carry with her forever.
            </p>
            <p>
              Your own words matter most. She has heard your voice a thousand times, in a thousand different ways. She knows your laugh, your cadence, the way you say her name. When you speak from your heart, she will feel the difference. She does not need a perfect script; she needs your truth.
            </p>
            <p>
              Personalizing your proposal speech is what makes it unforgettable. Mention the moment you first saw her, the first time you held her hand, the song that reminds you of her. Share the memories that only the two of you understand. These details transform a beautiful speech into her speech.
            </p>
            <p>
              Staying calm while proposing is easier when you are prepared. Practice your speech until the words feel natural. Take deep breaths before you begin. Remember that she loves you, and she is not judging your performance. She is simply waiting to hear your heart.
            </p>
            <p>
              These proposal speech examples were crafted by the LoveVerse editorial team to inspire couples around the world — in India, the USA, the UK, Canada, and Australia. Whether you are proposing on a birthday, an anniversary, across the miles, or on a quiet evening at home, these words are here to help you express what is already in your heart.
            </p>
          </div>
        </section>

        {/* EEAT EDITORIAL NOTE */}
        <div className="mt-8 rounded-xl border border-[#B76E79]/20 bg-[#B76E79]/5 p-5">
          <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
            <span className="font-semibold text-[#B76E79]">Editorial Note:</span> Every proposal speech on this page was written by the LoveVerse editorial team as original inspiration. Personalize the speech with your own memories, milestones, and promises before proposing.
          </p>
        </div>

        {/* COMPARISON TABLE */}
        <section className="pt-16" aria-labelledby="comparison-heading">
          <h2 id="comparison-heading" className="font-['Playfair_Display'] text-[28px] sm:text-[32px] font-bold leading-tight text-[#171717]">
            Choose Your Speech Style
          </h2>
          <div className="mt-6 overflow-x-auto rounded-xl border border-[#171717]/10 bg-white">
            <table className="w-full min-w-[560px] text-left text-[13px]">
              <thead>
                <tr className="border-b border-[#171717]/10 bg-[#B76E79]/5">
                  <th className="px-4 py-3 font-semibold text-[#171717]">Speech Type</th>
                  <th className="px-4 py-3 font-semibold text-[#171717]">Best Situation</th>
                  <th className="px-4 py-3 font-semibold text-[#171717]">Romance</th>
                  <th className="px-4 py-3 font-semibold text-[#171717]">Emotion</th>
                  <th className="px-4 py-3 font-semibold text-[#171717]">Length</th>
                </tr>
              </thead>
              <tbody>
                {comparisonTable.map((row) => (
                  <tr key={row.type} className="border-b border-[#171717]/5">
                    <td className="px-4 py-3 font-medium text-[#B76E79]">{row.type}</td>
                    <td className="px-4 py-3 text-[#4a4a4a]">{row.situation}</td>
                    <td className="px-4 py-3 text-[#4a4a4a]">{row.romance}</td>
                    <td className="px-4 py-3 text-[#4a4a4a]">{row.emotion}</td>
                    <td className="px-4 py-3 text-[#4a4a4a]">{row.length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* SPEECH CATEGORIES */}
        {girlfriendSpeechCategories.map((cat) => {
          const speeches = girlfriendProposalSpeeches.filter((s) => s.category === cat.id);
          return (
            <section key={cat.id} id={categoryId(cat.id)} className="pt-16" aria-labelledby={`${categoryId(cat.id)}-heading`}>
              <div className="border-b border-[#B76E79]/20 pb-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B76E79]/60">
                  Category {girlfriendSpeechCategories.findIndex((c) => c.id === cat.id) + 1}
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
            How To Deliver Your Proposal Speech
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
            Proposal Speech For Girlfriend FAQ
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
              Ready To Ask The Most Important Question?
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