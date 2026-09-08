"use client";

import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Heart,
  Lightbulb,
  ClipboardList,
  MessageCircle,
  BookOpen,
  Bookmark,
  Share2,
  Link as LinkIcon,
  Bot,
  Mail,
  ArrowRight,
  Check,
  Clock,
} from "lucide-react";
import type { Article, TableOfContents } from "@/modules/relationship/types";
import { estimateReadingTime, countWords } from "@/modules/relationship/utils";

interface CompanionPanelProps {
  article: Article;
  toc: TableOfContents[];
  keyTakeaways?: string[];
  quote?: { text: string; author: string } | null;
}

export function CompanionPanel({ article, toc, keyTakeaways, quote }: CompanionPanelProps) {
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("");
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [currentTip] = useState(tips[Math.floor(Math.random() * tips.length)]);

  const readingTime = article.readingTime || estimateReadingTime(article.content);
  const wordCount = countWords(article.content);
  const flatItems = useMemo(() => flattenTocItems(toc), [toc]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setProgress(Math.min(pct, 100));

      let current = flatItems[0]?.id || "";
      for (let i = flatItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(flatItems[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) {
            current = flatItems[i].id;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [flatItems]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: article.title, text: article.excerpt, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const pct = Math.round(progress);
  const activeTitle = getTitleById(toc, activeSection);
  const wordsRemaining = wordCount - Math.round(wordCount * (progress / 100));
  const estimatedTimeLeft = Math.ceil(wordsRemaining / 200);

  return (
    <div className="space-y-0">
      {/* LoveVerse - Single Premium Panel */}
      <motion.div
        className="rounded-xl border border-slate-800/60 bg-slate-900/40 backdrop-blur-sm overflow-hidden"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15 }}
      >
        {/* Header */}
        <div className="px-5 pt-5 pb-3 border-b border-slate-800/40">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-rose-400" />
              <h3 className="text-sm font-bold text-white">LoveVerse Companion</h3>
            </div>
            <span className="text-[10px] text-slate-500 bg-slate-800/60 px-2 py-0.5 rounded-full">
              {readingTime} min
            </span>
          </div>
        </div>

        {/* Reading Progress */}
        <div className="px-5 py-4 border-b border-slate-800/40">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">Reading Progress</span>
            <span className="text-xs text-rose-400 font-semibold">{pct}%</span>
          </div>
          <div className="relative h-2 bg-slate-800 rounded-full overflow-hidden mb-2">
            <motion.div
              className="h-full bg-gradient-to-r from-rose-500 via-purple-500 to-violet-500 rounded-full"
              style={{ width: `${pct}%` }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-slate-500">{wordCount.toLocaleString()} words</span>
            <span className="flex items-center gap-1 text-slate-500">
              <Clock className="w-2.5 h-2.5" />
              {estimatedTimeLeft} min left
            </span>
          </div>
          {activeTitle && (
            <motion.p
              className="mt-1.5 text-[10px] text-slate-500 truncate"
              key={activeTitle}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Current: <span className="text-rose-400 font-medium">{activeTitle}</span>
            </motion.p>
          )}
        </div>

        {/* Today's Relationship Insight */}
        <div className="px-5 py-4 border-b border-slate-800/40">
          <div className="flex items-center gap-2 mb-2">
            <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
            <h4 className="text-[10px] font-semibold text-white uppercase tracking-wider">Today's Insight</h4>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">{currentTip}</p>
        </div>

        {/* Key Takeaways */}
        {keyTakeaways && keyTakeaways.length > 0 && (
          <div className="px-5 py-4 border-b border-slate-800/40">
            <div className="flex items-center gap-2 mb-2">
              <ClipboardList className="w-3.5 h-3.5 text-emerald-400" />
              <h4 className="text-[10px] font-semibold text-white uppercase tracking-wider">Key Takeaways</h4>
            </div>
            <ul className="space-y-1.5">
              {keyTakeaways.slice(0, 3).map((takeaway, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                  <span className="flex-shrink-0 w-4 h-4 rounded-full bg-rose-500/15 flex items-center justify-center text-[8px] text-rose-400 mt-0.5">
                    {i + 1}
                  </span>
                  <span className="leading-relaxed line-clamp-2">{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Quote of the Article */}
        {quote && (
          <div className="px-5 py-4 border-b border-slate-800/40">
            <div className="flex items-center gap-2 mb-2">
              <MessageCircle className="w-3.5 h-3.5 text-rose-400" />
              <h4 className="text-[10px] font-semibold text-white uppercase tracking-wider">Quote</h4>
            </div>
            <blockquote className="text-xs text-slate-300 italic leading-relaxed border-l-2 border-rose-500/40 pl-3">
              <span>{'"'}{quote.text.length > 120 ? quote.text.slice(0, 120) + '...' : quote.text}{'"'}</span>
              {quote.author && (
                <footer className="mt-1 text-[10px] text-slate-500 not-italic">- {quote.author}</footer>
              )}
            </blockquote>
          </div>
        )}

        {/* Related Guides */}
        {article.relatedArticles && article.relatedArticles.length > 0 && (
          <div className="px-5 py-4 border-b border-slate-800/40">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="w-3.5 h-3.5 text-sky-400" />
              <h4 className="text-[10px] font-semibold text-white uppercase tracking-wider">Related Guides</h4>
            </div>
            <ul className="space-y-1.5">
              {article.relatedArticles.slice(0, 3).map((related, i) => (
                <li key={i}>
                  <Link
                    href={`/relationship-advice/${article.category.slug}/${related}`}
                    className="block text-xs text-slate-400 hover:text-rose-400 transition-colors line-clamp-1"
                  >
                    {formatRelatedTitle(related)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Save / Share / Copy Link */}
        <div className="px-5 py-3 border-b border-slate-800/40">
          <div className="flex gap-2">
            <button
              onClick={() => setSaved(!saved)}
              className={`flex-1 flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[10px] font-medium transition-all ${
                saved
                  ? "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                  : "bg-slate-800/40 text-slate-300 border border-slate-700/40 hover:border-rose-500/30 hover:text-rose-400"
              }`}
              aria-label={saved ? "Unsave article" : "Save article"}
            >
              <Bookmark className="w-3.5 h-3.5" fill={saved ? "currentColor" : "none"} />
              {saved ? "Saved" : "Save"}
            </button>
            <button
              onClick={handleShare}
              className="flex-1 flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[10px] font-medium bg-slate-800/40 text-slate-300 border border-slate-700/40 hover:border-rose-500/30 hover:text-rose-400 transition-all"
              aria-label="Share article"
            >
              <Share2 className="w-3.5 h-3.5" />
              Share
            </button>
            <button
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
              className="flex-1 flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[10px] font-medium bg-slate-800/40 text-slate-300 border border-slate-700/40 hover:border-rose-500/30 hover:text-rose-400 transition-all"
              aria-label="Copy link"
            >
              <LinkIcon className="w-3.5 h-3.5" />
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
        </div>

        {/* AI Relationship Coach */}
        <div className="px-5 py-4 border-b border-slate-800/40">
          <div className="flex items-center gap-2 mb-2">
            <Bot className="w-3.5 h-3.5 text-purple-400" />
            <h4 className="text-[10px] font-semibold text-white uppercase tracking-wider">AI Relationship Coach</h4>
          </div>
          <p className="text-xs text-slate-400 mb-3 leading-relaxed">
            Get personalized guidance for your unique situation.
          </p>
          <Link
            href="/relationship-advisor"
            className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-rose-500 to-purple-500 text-white text-[10px] font-semibold hover:from-rose-600 hover:to-purple-600 transition-all shadow-lg shadow-rose-500/20"
          >
            Try AI Coach
            <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Weekly Love Tips */}
        <div className="px-5 py-4">
          <div className="flex items-center gap-2 mb-2">
            <Mail className="w-3.5 h-3.5 text-rose-400" />
            <h4 className="text-[10px] font-semibold text-white uppercase tracking-wider">Weekly Love Tips</h4>
          </div>
          <p className="text-xs text-slate-400 mb-3 leading-relaxed">
            Practical advice delivered to your inbox.
          </p>
          <div className="flex gap-1.5">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg border border-slate-700/50 bg-slate-800/40 text-white placeholder-slate-500 text-[10px] focus:outline-none focus:border-rose-500/50"
              aria-label="Email for weekly tips"
            />
            <button className="px-3 py-1.5 rounded-lg bg-rose-500 text-white text-[10px] font-semibold hover:bg-rose-600 transition-all whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

const tips = [
  "Take 5 minutes each day to ask your partner about their feelings without offering solutions — just listen.",
  "A simple 'thank you' for everyday tasks can strengthen your relationship more than grand gestures.",
  "Practice the 5:1 ratio — five positive interactions for every negative one during conflict.",
  "Send a midday text just saying you're thinking of them. Small gestures build big connections.",
  "Schedule a weekly 10-minute check-in to discuss what's working and what needs attention.",
  "When arguing, take a 20-minute break before continuing. Your brain needs time to regulate emotions.",
  "Share one thing you appreciated about your partner each day — it rewires your brain toward gratitude.",
  "Put your phone away during conversations. Eye contact builds trust and connection.",
  "Ask open-ended questions like 'What was the best part of your day?' instead of 'How was your day?'",
  "Remember: the goal of communication is understanding, not winning. Choose connection over being right.",
];

function flattenTocItems(items: TableOfContents[]): TableOfContents[] {
  return items.flatMap((item) => [item, ...(item.children ? flattenTocItems(item.children) : [])]);
}

function getTitleById(items: TableOfContents[], id: string): string {
  for (const item of items) {
    if (item.id === id) return item.title;
    if (item.children) {
      const found = getTitleById(item.children, id);
      if (found) return found;
    }
  }
  return "";
}

function formatRelatedTitle(slug: string): string {
  return slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}