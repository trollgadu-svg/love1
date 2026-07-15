"use client";

import React from "react";
import Link from "next/link";

export type WidgetType = "expert-tip" | "checklist" | "warning" | "quote" | "definition" | "quick-facts" | "timeline" | "faq" | "statistics" | "glossary" | "health-score" | "ai-advisor" | "calculator-cta" | "quiz-cta" | "newsletter" | "related-guides" | "popular-guides" | "latest-guides";

interface WidgetPanelProps {
  type: WidgetType;
  title?: string;
  data?: Record<string, unknown>;
  onClose?: () => void;
}

export function WidgetPanel({ type, title, data = {}, onClose }: WidgetPanelProps) {
  const renderContent = () => {
    switch (type) {
      case "expert-tip":
        return <ExpertTipWidget content={(data.content as string) || "No expert tip available."} />;
      case "checklist":
        return <ChecklistWidget items={(data.items as string[]) || []} />;
      case "warning":
        return <WarningWidget type={((data.type as string) || "warning") as "warning" | "danger" | "info"} title={(data.title as string) || "Warning"} content={(data.content as string) || "No warning message."} />;
      case "quote":
        return <QuoteWidget text={(data.text as string) || "No quote available."} author={data.author as string | undefined} />;
      case "definition":
        return <DefinitionWidget term={(data.term as string) || "Term"} definition={(data.definition as string) || "No definition available."} example={data.example as string | undefined} />;
      case "quick-facts":
        return <QuickFactsWidget facts={(data.facts as string[]) || []} />;
      case "statistics":
        return <StatisticsWidget stats={(data.stats as { label: string; value: string | number }[]) || []} />;
      case "faq":
        return <FAQWidget faqs={(data.faqs as { question: string; answer: string }[]) || []} />;
      case "health-score":
        return <HealthScoreWidget />;
      case "ai-advisor":
        return <AIAdvisorWidget />;
      case "calculator-cta":
        return <CalculatorCTAWidget />;
      case "quiz-cta":
        return <QuizCTAWidget />;
      case "newsletter":
        return <NewsletterWidget />;
      case "related-guides":
        return <RelatedGuidesWidget guides={(data.guides as { title: string; href: string }[]) || []} />;
      case "popular-guides":
        return <PopularGuidesWidget />;
      case "latest-guides":
        return <LatestGuidesWidget />;
      default:
        return <DefaultWidget type={(data.type as string) || "unknown"} />;
    }
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900/30 p-6 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-4">
        {title && <h3 className="text-lg font-semibold text-white">{title}</h3>}
        {onClose && (
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors"
            aria-label="Close widget"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
      {renderContent()}
    </div>
  );
}

function ExpertTipWidget({ content }: { content: string }) {
  return (
    <div className="rounded-xl border border-purple-500/20 bg-purple-500/5 p-5">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center flex-shrink-0">
          <svg className="w-5 h-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 0a12.06 12.06 0 00-4.5 0M12 3v5.25m0 0L9.75 9m2.25-2.25L12 9m0 0l2.25 2.25M12 9H9.75m2.25 0H12m0 0v5.25m0-5.25L14.25 9M12 9l2.25-2.25M12 9V3" />
          </svg>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-2">Expert Tip</h4>
          <p className="text-slate-300 text-sm leading-relaxed">{content}</p>
        </div>
      </div>
    </div>
  );
}

function ChecklistWidget({ items }: { items: string[] }) {
  return (
    <div className="space-y-3">
      {items.map((item: string, index: number) => (
        <div key={index} className="flex items-start gap-3">
          <div className="w-5 h-5 rounded border border-emerald-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
            <div className="w-3 h-3 rounded-sm bg-emerald-500/20" />
          </div>
          <span className="text-slate-300 text-sm">{item}</span>
        </div>
      ))}
    </div>
  );
}

function WarningWidget({ type, title, content }: { type: "warning" | "danger" | "info"; title: string; content: string }) {
  const colors = {
    warning: "border-amber-500/20 bg-amber-500/5",
    danger: "border-red-500/20 bg-red-500/5",
    info: "border-sky-500/20 bg-sky-500/5",
  };
  const iconColors = {
    warning: "text-amber-400",
    danger: "text-red-400",
    info: "text-sky-400",
  };

  return (
    <div className={`rounded-xl border ${colors[type]} p-5`}>
      <div className="flex items-start gap-4">
        <div className={`w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 ${iconColors[type]}`}>
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c.864 1.602 1.286 3.373 1.286 5.399 0 4.042 3.14 7.664 7.017 7.664 3.877 0 7.017-3.622 7.017-7.664 0-2.026-.422-3.797-1.286-5.399" />
          </svg>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-2">{title}</h4>
          <p className="text-slate-300 text-sm leading-relaxed">{content}</p>
        </div>
      </div>
    </div>
  );
}

function QuoteWidget({ text, author }: { text: string; author?: string }) {
  return (
    <blockquote className="border-l-4 border-rose-500/30 pl-4 py-2">
      <p className="text-lg text-white/80 italic leading-relaxed mb-3">"{text}"</p>
      {author && <cite className="text-sm text-slate-400 not-italic">— {author}</cite>}
    </blockquote>
  );
}

function DefinitionWidget({ term, definition, example }: { term: string; definition: string; example?: string }) {
  return (
    <div className="rounded-xl border border-sky-500/20 bg-sky-500/5 p-5">
      <h4 className="text-sky-400 font-semibold mb-2">{term}</h4>
      <p className="text-slate-300 text-sm leading-relaxed mb-3">{definition}</p>
      {example && <p className="text-slate-400 text-sm italic">Example: {example}</p>}
    </div>
  );
}

function QuickFactsWidget({ facts }: { facts: string[] }) {
  return (
    <div className="grid grid-cols-1 gap-3">
      {facts.map((fact: string, index: number) => (
        <div key={index} className="flex items-start gap-3 rounded-lg bg-white/5 p-3">
          <div className="w-2 h-2 rounded-full bg-rose-500 mt-1.5 flex-shrink-0" />
          <span className="text-slate-300 text-sm">{fact}</span>
        </div>
      ))}
    </div>
  );
}

function StatisticsWidget({ stats }: { stats: { label: string; value: string | number }[] }) {
  return (
    <div className="grid grid-cols-2 gap-4">
      {stats.map((stat, index) => (
        <div key={index} className="text-center">
          <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
          <p className="text-sm text-slate-400">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}

function FAQWidget({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return (
    <div className="space-y-3">
      {faqs.slice(0, 3).map((faq, index) => (
        <div key={index} className="rounded-lg border border-white/5 bg-white/[0.02] p-4">
          <h4 className="text-white font-medium mb-2">{faq.question}</h4>
          <p className="text-slate-300 text-sm">{faq.answer}</p>
        </div>
      ))}
    </div>
  );
}

function HealthScoreWidget() {
  return (
    <div className="text-center py-4">
      <div className="inline-flex items-center justify-center w-24 h-24 rounded-full border-4 border-emerald-500/30 mb-4">
        <div className="text-center">
          <p className="text-2xl font-bold text-emerald-400">7.5</p>
          <p className="text-xs text-slate-400">/ 10</p>
        </div>
      </div>
      <p className="text-slate-300 text-sm">Your relationship health score</p>
      <Link href="/love-tools/categories/relationship-health" className="text-emerald-400 hover:text-emerald-300 text-sm mt-2 inline-block">
        Take full assessment →
      </Link>
    </div>
  );
}

function AIAdvisorWidget() {
  return (
    <div className="rounded-xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 to-blue-500/5 p-5">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
          <svg className="w-4 h-4 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
          </svg>
        </div>
        <h4 className="text-white font-semibold">Ask AI Advisor</h4>
      </div>
      <p className="text-slate-300 text-sm mb-4">Get personalized relationship guidance 24/7</p>
      <Link
        href="/love-letter-generator"
        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-500 text-white text-sm hover:bg-purple-600 transition-colors"
      >
        Ask now
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
        </svg>
      </Link>
    </div>
  );
}

function CalculatorCTAWidget() {
  return (
    <div className="rounded-xl border border-rose-500/20 bg-gradient-to-br from-rose-500/10 to-pink-500/5 p-5">
      <div className="flex items-center gap-3 mb-3">
        <div className="text-2xl">💑</div>
        <h4 className="text-white font-semibold">Love Calculator</h4>
      </div>
      <p className="text-slate-300 text-sm mb-4">Discover your compatibility percentage</p>
      <Link
        href="/love-tools/love-percentage-calculator"
        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-rose-500 text-white text-sm hover:bg-rose-600 transition-colors"
      >
        Calculate now
      </Link>
    </div>
  );
}

function QuizCTAWidget() {
  return (
    <div className="rounded-xl border border-amber-500/20 bg-gradient-to-br from-amber-500/10 to-yellow-500/5 p-5">
      <div className="flex items-center gap-3 mb-3">
        <div className="text-2xl">🧪</div>
        <h4 className="text-white font-semibold">Relationship Quiz</h4>
      </div>
      <p className="text-slate-300 text-sm mb-4">Assess your relationship health</p>
      <Link
        href="/love-tools/relationship-readiness-test"
        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500 text-white text-sm hover:bg-amber-600 transition-colors"
      >
        Take quiz
      </Link>
    </div>
  );
}

function NewsletterWidget() {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-5">
      <div className="w-12 h-12 rounded-xl bg-rose-500/10 flex items-center justify-center mb-4">
        <svg className="w-6 h-6 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
        </svg>
      </div>
      <h4 className="text-white font-semibold mb-2">Weekly Insights</h4>
      <p className="text-slate-300 text-sm mb-4">Expert relationship advice delivered to your inbox</p>
      <form className="space-y-2">
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full px-3 py-2 rounded-lg border border-white/10 bg-white/5 text-white placeholder-white/30 text-sm focus:outline-none focus:border-rose-500/50"
        />
        <button
          type="submit"
          className="w-full px-4 py-2 rounded-lg bg-rose-500 text-white text-sm hover:bg-rose-600 transition-colors"
        >
          Subscribe
        </button>
      </form>
    </div>
  );
}

function RelatedGuidesWidget({ guides }: { guides: { title: string; href: string }[] }) {
  return (
    <div className="space-y-3">
      {guides.slice(0, 4).map((guide, index) => (
        <Link
          key={index}
          href={guide.href}
          className="block rounded-lg border border-white/5 bg-white/[0.02] p-3 hover:border-white/10 hover:bg-white/[0.04] transition-all"
        >
          <h4 className="text-white text-sm font-medium mb-1 hover:text-rose-400 transition-colors">
            {guide.title}
          </h4>
        </Link>
      ))}
    </div>
  );
}

function PopularGuidesWidget() {
  return (
    <div className="space-y-3">
      {[1, 2, 3, 4].map((item) => (
        <Link
          key={item}
          href="/relationship-advice/communication"
          className="flex items-start gap-3 rounded-lg border border-white/5 bg-white/[0.02] p-3 hover:border-white/10 transition-all"
        >
          <div className="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-bold text-rose-400">{item}</span>
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-white text-sm font-medium line-clamp-2">Popular relationship guide example</h4>
          </div>
        </Link>
      ))}
    </div>
  );
}

function LatestGuidesWidget() {
  return (
    <div className="space-y-3">
      {[1, 2, 3].map((item) => (
        <Link
          key={item}
          href="/relationship-advice/trust"
          className="block rounded-lg border border-white/5 bg-white/[0.02] p-3 hover:border-white/10 transition-all"
        >
          <h4 className="text-white text-sm font-medium mb-1">Latest relationship guide {item}</h4>
          <p className="text-slate-400 text-xs">Updated recently</p>
        </Link>
      ))}
    </div>
  );
}

function DefaultWidget({ type }: { type: string }) {
  return (
    <div className="text-center py-8">
      <svg className="w-12 h-12 mx-auto mb-3 text-white/10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
      <p className="text-slate-400 text-sm">Widget type "{type}" not found</p>
    </div>
  );
}