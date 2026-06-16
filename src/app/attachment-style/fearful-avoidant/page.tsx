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
  Wind,
  Compass,
  RefreshCw,
} from "lucide-react";
import Link from "next/link";
import SectionDivider from "@/components/common/SectionDivider";

export default function FearfulAvoidantPage() {
  const mixedPatterns = [
    "You deeply crave intimacy but feel terrified of getting hurt.",
    "You often feel conflicted — wanting closeness one moment and needing space the next.",
    "You may idealize a partner early on, then suddenly notice flaws and pull away.",
    "You struggle to trust that love can be safe and consistent.",
    "You may find yourself drawn to emotionally unavailable partners.",
    "Your relationships often feel like an emotional roller coaster.",
    "You have a hard time knowing what you truly want in relationships.",
  ];

  const trustStruggles = [
    "You have difficulty believing that people have good intentions toward you.",
    "You frequently test partners to see if they'll abandon or betray you.",
    "You may share too much too soon, then regret it and withdraw.",
    "You're hypervigilant for signs of rejection, criticism, or deception.",
    "You expect relationships to eventually end painfully, so you protect yourself.",
    "Trust must be earned over a very long time, and can be lost instantly.",
  ];

  const healingRoadmap = [
    "Acknowledge that your push-pull pattern is a survival response, not a character flaw.",
    "Work with a trauma-informed therapist who understands complex attachment wounds.",
    "Practice grounding techniques when you feel the urge to push someone away.",
    "Learn to differentiate between genuine red flags and triggered fear responses.",
    "Communicate your fears to partners: 'Sometimes I pull away when I'm scared. It's not about you.'",
    "Build a consistent self-care routine that regulates your nervous system.",
    "Date slowly. Let trust build naturally without rushing intimacy.",
    "Journal about your conflicting feelings to understand their origins.",
    "Seek relationships with securely attached people who can offer stability.",
    "Read about disorganized attachment to normalize your experience.",
    "Practice self-compassion: your patterns developed to protect you.",
    "Celebrate small wins — every moment of chosen vulnerability is progress.",
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] via-[#111827] to-[#1E293B]" />
        <div className="absolute top-1/3 right-1/3 w-[500px] h-[500px] rounded-full bg-violet-500/10 blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-purple-500/5 blur-[100px]" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-7xl block mb-6">🔮</span>
            <h1
              className="text-4xl md:text-6xl font-bold text-white mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              You Have a{" "}
              <span className="text-violet-400">Fearful-Avoidant Attachment</span> Style
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              You long for deep connection but fear the vulnerability it requires. This
              push-pull pattern is a protective strategy — and with awareness, you can
              find your way to secure, lasting love.
            </p>
          </motion.div>
        </div>
      </section>

      <SectionDivider />

      {/* MIXED ATTACHMENT PATTERNS */}
      <section className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center mb-16"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Mixed Attachment <span className="text-violet-400">Patterns</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mixedPatterns.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-3 backdrop-blur-xl bg-white/5 border border-violet-500/20 rounded-xl p-5"
              >
                <Compass className="w-5 h-5 text-violet-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* TRUST STRUGGLES */}
      <section className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center mb-16"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Trust <span className="text-violet-400">Struggles</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {trustStruggles.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-6"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Shield className="w-5 h-5 text-violet-400" />
                  <h3 className="text-white font-medium">Challenge {i + 1}</h3>
                </div>
                <p className="text-gray-400">{s}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* HEALING ROADMAP */}
      <section className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center mb-16"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Your Healing <span className="text-violet-400">Roadmap</span>
          </motion.h2>

          <div className="space-y-4">
            {healingRoadmap.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-4 backdrop-blur-xl bg-gradient-to-r from-violet-500/5 to-transparent border border-violet-500/10 rounded-xl p-5"
              >
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-violet-500/20 flex items-center justify-center text-violet-400 font-bold text-sm">
                  {i + 1}
                </span>
                <p className="text-gray-300">{step}</p>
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
              Healing Is{" "}
              <span className="text-violet-400">Possible</span>
            </h2>
            <p className="text-gray-400 mb-8 max-w-lg mx-auto">
              You don't have to navigate this alone. Every step toward trust is a step toward the love you deserve.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/attachment-style-test"
                className="px-8 py-4 bg-violet-500 text-white font-semibold rounded-xl hover:bg-violet-600 transition-all duration-300"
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
            <Link href="/attachment-style/secure" className="text-sm px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-violet-400 hover:border-violet-400/30 transition-all">
              Learn About Secure Attachment
            </Link>
            <Link href="/attachment-style/anxious" className="text-sm px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-violet-400 hover:border-violet-400/30 transition-all">
              Understand Anxious Attachment
            </Link>
            <Link href="/attachment-style/avoidant" className="text-sm px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-violet-400 hover:border-violet-400/30 transition-all">
              Explore Avoidant Attachment
            </Link>
            <Link href="/love-tools/green-flag-test" className="text-sm px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-violet-400 hover:border-violet-400/30 transition-all">
              Green Flag Test
            </Link>
            <Link href="/love-tools/love-language-quiz" className="text-sm px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-violet-400 hover:border-violet-400/30 transition-all">
              Love Language Quiz
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}