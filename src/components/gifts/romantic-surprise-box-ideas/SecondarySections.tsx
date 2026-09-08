/**
 * Secondary sections — Love Language, Personality, Quote, Stories, How To, Unboxing, Mistakes, Comparison, PAA, FAQ, Related, CTA
 */
import { memo } from 'react';
import Link from 'next/link';
import {
  LOVE_LANGUAGE_BOXES,
  PERSONALITIES,
  QUOTE,
  SURPRISE_STORIES,
  UNBOXING_STEPS,
  FAQS,
  RELATED_GUIDES,
} from '@/data/romantic-surprise-box-ideas/data';

/* ───────────────────────────────
   QuoteBlock
──────────────────────────────── */
export const QuoteBlock = memo(function QuoteBlock() {
  return (
    <section className="py-10 px-4 sm:px-6 lg:px-8" aria-label="Quote">
      <div className="mx-auto max-w-6xl">
        <blockquote className="rounded-3xl border-l-4 border-amber-400 bg-amber-50 p-8 text-gray-700">
          <p className="text-2xl font-semibold">&ldquo;The best surprises are proof that someone was paying attention.&rdquo;</p>
          <footer className="mt-5 text-sm uppercase tracking-[0.24em] text-gray-500">{QUOTE.attribution}</footer>
        </blockquote>
      </div>
    </section>
  );
});

/* ───────────────────────────────
   LoveLanguageSection
──────────────────────────────── */
export const LoveLanguageSection = memo(function LoveLanguageSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-amber-50">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.32em] text-amber-700">Surprise Boxes By Love Language</p>
          <h2 className="mt-4 text-4xl font-semibold text-gray-900">Match Your Gift to Their Heart</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {LOVE_LANGUAGE_BOXES.map((item) => (
            <div key={item.title} className="rounded-3xl border border-white bg-white p-6 shadow-sm">
              <h3 className="text-2xl font-semibold text-gray-900">{item.title}</h3>
              <p className="mt-3 text-gray-600">Perfect example: {item.example}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

/* ───────────────────────────────
   PersonalitySection
──────────────────────────────── */
export const PersonalitySection = memo(function PersonalitySection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.32em] text-amber-700">Surprise Boxes By Personality</p>
          <h2 className="mt-4 text-4xl font-semibold text-gray-900">Find the Perfect Match</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PERSONALITIES.map((personality) => (
            <div key={personality} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-2xl font-semibold text-gray-900">{personality}</h3>
              <p className="mt-3 text-gray-600">Tailor your surprise box to sparkle with the personality you love most.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

/* ───────────────────────────────
   StoriesSection
──────────────────────────────── */
export const StoriesSection = memo(function StoriesSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8" aria-label="LoveVerse Surprise Stories">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.32em] text-amber-700">LoveVerse Surprise Stories</p>
          <h2 className="mt-4 text-4xl font-semibold text-gray-900">Real Moments, Real Magic</h2>
        </div>
        <div className="space-y-12">
          {SURPRISE_STORIES.map((story) => (
            <article key={story.title} className="mx-auto max-w-3xl">
              <h3 className="text-2xl font-semibold text-gray-900">{story.title}</h3>
              {story.paragraphs.map((p, i) => (
                <p key={i} className="mt-4 text-gray-600 leading-relaxed">{p}</p>
              ))}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
});

/* ───────────────────────────────
   HowToSection
──────────────────────────────── */
export const HowToSection = memo(function HowToSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#faf8f7]">
      <div className="mx-auto max-w-6xl">
        <div className="prose prose-amber prose-lg max-w-none">
          <h2>How To Build A Perfect Surprise Box</h2>
          <p>The best surprise boxes are built with intention. Follow these steps to create a box that feels cohesive, luxurious, and deeply meaningful.</p>
          <ol>
            <li><strong>Choose Theme</strong> — Pick a central idea that ties every item together.</li>
            <li><strong>Choose Container</strong> — Select a box, basket, or case that feels special and reusable.</li>
            <li><strong>Choose Core Gift</strong> — Anchor the box with one standout item that sets the tone.</li>
            <li><strong>Add Personal Items</strong> — Include keepsakes, photos, or notes that connect to your story.</li>
            <li><strong>Write Note</strong> — Add a handwritten message that explains why you chose this box and what the relationship means to you.</li>
            <li><strong>Create Reveal Moment</strong> — Plan how the box will be presented and opened for maximum emotional impact.</li>
          </ol>
          <p>When you take the time to think through every step, the surprise box becomes something your partner will savor, not just unwrap.</p>
        </div>
      </div>
    </section>
  );
});

/* ───────────────────────────────
   UnboxingSection
──────────────────────────────── */
export const UnboxingSection = memo(function UnboxingSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.32em] text-amber-700">Unboxing Experience Guide</p>
          <h2 className="mt-4 text-4xl font-semibold text-gray-900">Make the Reveal Unforgettable</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="prose prose-amber prose-lg max-w-none">
            <h3>Packaging</h3>
            <p>Start with a beautiful container that looks intentional before it is opened. Choose textures, colors, and finishes that match the theme of your surprise box.</p>
            <h3>Layering</h3>
            <p>Build layers of discovery inside the box. Use tissue paper, wrapping paper, and small envelopes to create a sequence of reveals.</p>
            <h3>Notes</h3>
            <p>Personal notes are the emotional center of the unboxing experience. Use a mix of short love notes, longer letters, and playful prompts to keep the momentum.</p>
            <h3>Scent</h3>
            <p>Add a subtle scent with a spritz of perfume, a scented sachet, or dried lavender. Fragrance can instantly make the experience feel richer and more memorable.</p>
            <h3>Music</h3>
            <p>Create a shared playlist or suggest a song to play during the unboxing. Music sets the mood and helps the moment feel cinematic.</p>
            <h3>Presentation</h3>
            <p>Arrange items with care so that the recipient feels guided through the experience. The first object should be enticing, and the last object should leave a lasting emotion.</p>
          </div>
          <div className="rounded-3xl border border-amber-100 bg-white p-8 shadow-sm">
            <h3 className="text-2xl font-semibold text-gray-900">Unboxing Journey</h3>
            <div className="mt-6 space-y-4">
              {UNBOXING_STEPS.map((step) => (
                <div key={step} className="rounded-3xl bg-amber-50 p-5">
                  <p className="text-lg font-semibold text-gray-900">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

/* ───────────────────────────────
   MistakesSection
──────────────────────────────── */
export const MistakesSection = memo(function MistakesSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="mx-auto max-w-6xl">
        <div className="prose prose-amber prose-lg max-w-none">
          <h2>Mistakes To Avoid</h2>
          <ul>
            <li>Skipping personalization in favor of generic items.</li>
            <li>Overfilling the box and losing the sense of discovery.</li>
            <li>Ignoring presentation and packaging.</li>
            <li>Choosing too many unrelated items without a clear theme.</li>
            <li>Waiting until the last minute and rushing the process.</li>
          </ul>
          <p>Avoid these common mistakes by choosing a theme, limiting the number of items, and focusing on quality over quantity. The smartest boxes feel curated, not cluttered.</p>
        </div>
      </div>
    </section>
  );
});

/* ───────────────────────────────
   ComparisonTable
──────────────────────────────── */
export const ComparisonTable = memo(function ComparisonTable() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl overflow-x-auto rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-3xl font-semibold text-gray-900">Comparison Table</h2>
        <div className="mt-6 min-w-full">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm text-gray-700">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Type</th>
                <th scope="col" className="px-4 py-3 font-semibold">Best For</th>
                <th scope="col" className="px-4 py-3 font-semibold">Why It Works</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="px-4 py-4 font-semibold">Memory Box</td>
                <td className="px-4 py-4">Anniversaries, Milestones</td>
                <td className="px-4 py-4">Keepsakes create a story that can be revisited over time.</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="px-4 py-4 font-semibold">Luxury Box</td>
                <td className="px-4 py-4">Special Occasions</td>
                <td className="px-4 py-4">Premium items feel indulgent and celebratory.</td>
              </tr>
              <tr>
                <td className="px-4 py-4 font-semibold">DIY Box</td>
                <td className="px-4 py-4">Budget-friendly romance</td>
                <td className="px-4 py-4">Handmade details show creativity and effort.</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="px-4 py-4 font-semibold">Long Distance Box</td>
                <td className="px-4 py-4">Relationships across time zones</td>
                <td className="px-4 py-4">Comforting items and rituals make distance feel smaller.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
});

/* ───────────────────────────────
   PeopleAlsoAskSection
──────────────────────────────── */
const PAA_QAS = [
  {
    q: 'How do I make a romantic surprise box feel personal?',
    a: 'Include custom notes, favorite items, and tokens that reflect your shared history.',
  },
  {
    q: 'What is the best item to include in a surprise box?',
    a: 'A handwritten letter or a keepsake that relates to your relationship is usually the most meaningful item.',
  },
  {
    q: 'How can I make my surprise box look luxurious?',
    a: 'Use quality packaging, layered presentation, subtle scent, and one premium gift item.',
  },
];

export const PeopleAlsoAskSection = memo(function PeopleAlsoAskSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-amber-50">
      <div className="mx-auto max-w-6xl">
        <div className="prose prose-amber prose-lg max-w-none">
          <h2>People Also Ask</h2>
          <div className="space-y-6">
            {PAA_QAS.map(({ q, a }) => (
              <div key={q}>
                <p className="font-semibold">{q}</p>
                <p>{a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});

/* ───────────────────────────────
   FAQSection
──────────────────────────────── */
export const FAQSection = memo(function FAQSection() {
  return (
    <section id="faq" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="mx-auto max-w-6xl">
        <div className="prose prose-amber prose-lg max-w-none">
          <h2>FAQ</h2>
          {FAQS.map((faq) => (
            <div key={faq.question} className="mb-8">
              <p className="font-semibold">{faq.question}</p>
              <p>{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

/* ───────────────────────────────
   RelatedGuidesSection
──────────────────────────────── */
export const RelatedGuidesSection = memo(function RelatedGuidesSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="mx-auto max-w-6xl">
        <div className="prose prose-amber prose-lg max-w-none">
          <h2>Related Guides</h2>
          <ul className="list-disc pl-5 space-y-3">
            {RELATED_GUIDES.map((guide) => (
              <li key={guide.href}>
                <Link href={guide.href} className="font-semibold text-amber-700 hover:text-amber-900">
                  {guide.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
});

/* ───────────────────────────────
   CTASection
──────────────────────────────── */
export const CTASection = memo(function CTASection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-linear-to-br from-amber-50 to-orange-100">
      <div className="mx-auto max-w-6xl rounded-3xl border border-amber-200 bg-white/90 p-10 shadow-xl">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.32em] text-amber-700">Final CTA</p>
          <h2 className="mt-4 text-4xl font-semibold text-gray-900">Build a surprise box they'll never forget.</h2>
          <p className="mt-5 text-gray-600">
            Use these ideas, personalize every detail, and turn your next romantic celebration into an unforgettable LoveVerse moment.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/gifts"
              className="inline-flex items-center justify-center rounded-full bg-amber-600 px-8 py-4 text-sm font-semibold text-white shadow-md hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2"
            >
              Start Your Surprise Box
            </Link>
            <Link
              href="/gifts/gifts-for-girlfriend"
              className="inline-flex items-center justify-center rounded-full border border-amber-600 px-8 py-4 text-sm font-semibold text-amber-700 hover:bg-amber-50 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2"
            >
              Explore Romantic Gift Ideas
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
});