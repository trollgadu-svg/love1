"use client";

import { motion } from "framer-motion";
import {
  Heart,
  CheckCircle,
  AlertTriangle,
  Users,
  MessageCircle,
  Sparkles,
  ArrowRight,
  Brain,
  BookHeart,
  Shield,
  Feather,
  Sun,
} from "lucide-react";
import Link from "next/link";
import SectionDivider from "@/components/common/SectionDivider";

export default function AnxiousAttachmentPage() {
  const signs = [
    "You often worry that your partner might leave you.",
    "You seek frequent reassurance about the relationship.",
    "You overanalyze texts, tone of voice, and small changes in behavior.",
    "You feel intense anxiety when a partner pulls away or needs space.",
    "You tend to become attached to new partners very quickly.",
    "You fear rejection and may stay in unhealthy relationships too long.",
  ];

  const datingBehavior = [
    "You may come on strong early in dating, which can overwhelm potential partners.",
    "You check your phone obsessively, waiting for replies.",
    "You tend to idealize partners early on, overlooking potential red flags.",
    "You struggle with ambiguity — you prefer clear labels and commitment.",
    "You may test your partner's interest by pulling away to see if they follow.",
    "You feel anxious in the early stages of dating, even when things are going well.",
  ];

  const commonTriggers = [
    "A partner being busy or unavailable for extended periods.",
    "Inconsistent communication patterns (hot and cold behavior).",
    "Perceived criticism or disapproval from a partner.",
    "Being left on read or receiving short replies.",
    "Arguments that feel unresolved or tense silences.",
    "Your partner expressing a need for alone time or space.",
  ];

  const healingStrategies = [
    "Practice self-soothing techniques: deep breathing, journaling, and grounding exercises.",
    "Build a secure relationship with yourself before seeking it from others.",
    "Communicate your needs using 'I' statements without demanding reassurance.",
    "Challenge anxious thoughts by asking: 'What evidence do I have for this fear?'",
    "Slow down the pace of new relationships to avoid premature attachment.",
    "Work with a therapist specializing in attachment wounds and anxiety.",
    "Develop hobbies and interests that are yours alone, independent of your partner.",
    "Learn to sit with discomfort without acting on the urge to seek reassurance.",
    "Date secure partners who offer consistency and emotional availability.",
    "Read attachment theory books like 'Attached' by Amir Levine and Rachel Heller.",
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] via-[#111827] to-[#1E293B]" />
        <div className="absolute top-1/3 right-1/3 w-[500px] h-[500px] rounded-full bg-pink-500/10 blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-rose-500/5 blur-[100px]" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-7xl block mb-6">💗</span>
            <h1
              className="text-4xl md:text-6xl font-bold text-white mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              You Have an{" "}
              <span className="text-pink-400">Anxious Attachment</span> Style
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              You deeply crave intimacy and connection, but often struggle with fear of
              abandonment and need for reassurance. Your heart is big, and learning to
              soothe your fears can transform your relationships.
            </p>
          </motion.div>
        </div>
      </section>

      <SectionDivider />

      {/* SIGNS */}
      <section className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center mb-16"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Signs of Anxious <span className="text-pink-400">Attachment</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {signs.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-3 backdrop-blur-xl bg-white/5 border border-pink-500/20 rounded-xl p-5"
              >
                <AlertTriangle className="w-5 h-5 text-pink-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">{s}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* DATING BEHAVIOR */}
      <section className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center mb-16"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Dating <span className="text-pink-400">Behavior</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {datingBehavior.map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-6"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Heart className="w-5 h-5 text-pink-400" />
                  <h3 className="text-white font-medium">Pattern {i + 1}</h3>
                </div>
                <p className="text-gray-400">{b}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* COMMON TRIGGERS */}
      <section className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center mb-16"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Common <span className="text-pink-400">Triggers</span>
          </motion.h2>

          <div className="space-y-4">
            {commonTriggers.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-4 backdrop-blur-xl bg-gradient-to-r from-pink-500/5 to-transparent border border-pink-500/10 rounded-xl p-5"
              >
                <Brain className="w-5 h-5 text-pink-400 flex-shrink-0 mt-0.5" />
                <p className="text-gray-300">{t}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* HEALING STRATEGIES */}
      <section className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center mb-16"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Healing <span className="text-pink-400">Strategies</span>
          </motion.h2>

          <div className="space-y-4">
            {healingStrategies.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-4 backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-5"
              >
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-pink-500/20 flex items-center justify-center text-pink-400 font-bold text-sm">
                  {i + 1}
                </span>
                <p className="text-gray-300">{s}</p>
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
              Your Journey to{" "}
              <span className="text-pink-400">Secure Attachment</span> Starts Here
            </h2>
            <p className="text-gray-400 mb-8 max-w-lg mx-auto">
              Healing is possible. Explore these tools to support your growth.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/attachment-style-test"
                className="px-8 py-4 bg-pink-500 text-white font-semibold rounded-xl hover:bg-pink-600 transition-all duration-300"
              >
                <span className="flex items-center gap-2">
                  Retake Test
                  <ArrowRight className="w-4 h-4" />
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
            <Link href="/love-tools/green-flag-test" className="text-sm px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-pink-400 hover:border-pink-400/30 transition-all">
              Green Flag Test
            </Link>
            <Link href="/love-tools/red-flag-test" className="text-sm px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-pink-400 hover:border-pink-400/30 transition-all">
              Red Flag Test
            </Link>
            <Link href="/love-tools/love-language-quiz" className="text-sm px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-pink-400 hover:border-pink-400/30 transition-all">
              Love Language Quiz
            </Link>
            <Link href="/attachment-style/secure" className="text-sm px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-pink-400 hover:border-pink-400/30 transition-all">
              Learn About Secure Attachment
            </Link>
            <Link href="/love-tools/toxic-relationship-test" className="text-sm px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-pink-400 hover:border-pink-400/30 transition-all">
              Toxic Relationship Test
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}