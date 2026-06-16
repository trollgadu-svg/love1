"use client";

import { motion } from "framer-motion";
import {
  Heart,
  Shield,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Star,
  Users,
  MessageCircle,
  BookHeart,
  Zap,
} from "lucide-react";
import Link from "next/link";
import SectionDivider from "@/components/common/SectionDivider";

export default function SecureAttachmentPage() {
  const strengths = [
    "You trust others easily and build lasting relationships.",
    "You communicate your needs openly and honestly.",
    "You handle conflict with emotional regulation and calm.",
    "You are comfortable with both intimacy and independence.",
    "You support your partner while maintaining healthy boundaries.",
    "You can apologize and repair after disagreements.",
  ];

  const relationshipHabits = [
    "You express affection freely without fear of rejection.",
    "You seek partners who are emotionally available.",
    "You give your partner space without feeling threatened.",
    "You respond to your partner's needs with empathy.",
    "You maintain a balanced sense of self within relationships.",
    "You approach problems as a team rather than adversaries.",
  ];

  const communicationStyle = [
    "You use 'I' statements and own your feelings.",
    "You listen actively without becoming defensive.",
    "You address issues directly before they escalate.",
    "You validate your partner's emotions even when you disagree.",
    "You ask clarifying questions instead of making assumptions.",
    "You express appreciation and gratitude regularly.",
  ];

  const growthTips = [
    "Continue nurturing your emotional intelligence through self-reflection.",
    "Be mindful of partners who may have different attachment styles and adapt your communication.",
    "Support loved ones with insecure attachment by offering consistent, patient reassurance.",
    "Deepen your practice of vulnerability in all relationships — not just romantic ones.",
    "Consider attachment-focused therapy to further refine your relational skills.",
    "Share your secure patterns with others — you can be a healing presence in their lives.",
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] via-[#111827] to-[#1E293B]" />
        <div className="absolute top-1/3 right-1/3 w-[500px] h-[500px] rounded-full bg-emerald-500/10 blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-teal-500/5 blur-[100px]" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-7xl block mb-6">🛡️</span>
            <h1
              className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-4 sm:mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              You Have a{" "}
              <span className="text-emerald-400">Secure Attachment</span> Style
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              You are comfortable with intimacy, trust others easily, and maintain
              healthy, balanced relationships. Your secure foundation allows you to
              love freely and navigate conflict with grace.
            </p>
          </motion.div>
        </div>
      </section>

      <SectionDivider />

      {/* STRENGTHS */}
      <section className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center mb-16"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Your <span className="text-emerald-400">Strengths</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {strengths.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-3 backdrop-blur-xl bg-white/5 border border-emerald-500/20 rounded-xl p-5"
              >
                <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">{s}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* RELATIONSHIP HABITS */}
      <section className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center mb-16"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Your Relationship <span className="text-emerald-400">Habits</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relationshipHabits.map((h, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-6"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Heart className="w-5 h-5 text-emerald-400" />
                  <h3 className="text-white font-medium">Habit {i + 1}</h3>
                </div>
                <p className="text-gray-400">{h}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* COMMUNICATION STYLE */}
      <section className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center mb-16"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Your Communication <span className="text-emerald-400">Style</span>
          </motion.h2>

          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {communicationStyle.map((c, i) => (
                <div key={i} className="flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* GROWTH TIPS */}
      <section className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center mb-16"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Growth <span className="text-emerald-400">Tips</span>
          </motion.h2>

          <div className="space-y-4">
            {growthTips.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-4 backdrop-blur-xl bg-gradient-to-r from-emerald-500/5 to-transparent border border-emerald-500/10 rounded-xl p-5"
              >
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-sm">
                  {i + 1}
                </span>
                <p className="text-gray-300">{t}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* CTA */}
      <section className="relative py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2
              className="text-3xl md:text-4xl font-bold text-white mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Explore More About{" "}
              <span className="text-emerald-400">Yourself</span>
            </h2>
            <p className="text-gray-400 mb-8 max-w-lg mx-auto">
              Continue your journey of self-discovery with our other relationship tools.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/attachment-style-test"
                className="px-8 py-4 bg-emerald-500 text-white font-semibold rounded-xl hover:bg-emerald-600 transition-all duration-300"
              >
                <span className="flex items-center gap-2">
                  Retake Test
                  <RefreshCwIcon className="w-4 h-4" />
                </span>
              </Link>
              <Link
                href="/love-tools/relationship-compatibility-test"
                className="px-8 py-4 border border-white/20 text-white font-medium rounded-xl hover:bg-white/5 transition-all duration-300"
              >
                Check Compatibility
              </Link>
            </div>
          </motion.div>

          {/* Internal links */}
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <Link href="/love-tools/green-flag-test" className="text-sm px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-emerald-400 hover:border-emerald-400/30 transition-all">
              Green Flag Test
            </Link>
            <Link href="/love-tools/red-flag-test" className="text-sm px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-emerald-400 hover:border-emerald-400/30 transition-all">
              Red Flag Test
            </Link>
            <Link href="/love-tools/love-language-quiz" className="text-sm px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-emerald-400 hover:border-emerald-400/30 transition-all">
              Love Language Quiz
            </Link>
            <Link href="/love-tools/soulmate-calculator" className="text-sm px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-emerald-400 hover:border-emerald-400/30 transition-all">
              Soulmate Calculator
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function RefreshCwIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M3 21v-5h5" />
    </svg>
  );
}