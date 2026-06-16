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
  Mountain,
} from "lucide-react";
import Link from "next/link";
import SectionDivider from "@/components/common/SectionDivider";

export default function AvoidantAttachmentPage() {
  const emotionalIndependence = [
    "You are highly self-sufficient and prefer solving problems alone.",
    "You value your personal space and need plenty of alone time.",
    "You feel uncomfortable when partners become overly dependent on you.",
    "You pride yourself on not needing others emotionally.",
    "You often think 'I can handle this myself' even in difficult situations.",
    "You may feel suffocated in relationships that demand frequent emotional connection.",
  ];

  const relationshipChallenges = [
    "You may struggle to open up emotionally, even with long-term partners.",
    "You tend to withdraw when conflict or intense emotions arise.",
    "You often downplay the importance of relationships in your life.",
    "You may prioritize work, hobbies, or friends over your romantic relationship.",
    "You find it hard to ask for help or admit when you need support.",
    "You may keep partners at arm's length to protect your independence.",
  ];

  const attachmentWounds = [
    "Your caregivers may have been emotionally distant or unavailable.",
    "You learned early that relying on others leads to disappointment.",
    "You were praised for being 'independent' and 'low-maintenance' as a child.",
    "Emotional expression may have been dismissed or punished in your family.",
    "You may have experienced neglect or felt your needs were a burden.",
    "You developed self-reliance as a survival strategy, not a preference.",
  ];

  const growthPath = [
    "Start small: share one vulnerable thing with a trusted person this week.",
    "Notice when you're withdrawing and ask yourself: 'What am I feeling right now?'",
    "Practice staying present during uncomfortable conversations instead of escaping.",
    "Allow yourself to receive care without feeling obligated to reciprocate immediately.",
    "Work with a therapist who understands attachment wounds and avoidant patterns.",
    "Journal about your emotions daily to build connection with your inner world.",
    "Communicate your need for space proactively, not reactively.",
    "Date partners who respect your autonomy but also challenge you to grow.",
    "Read about attachment theory to understand your patterns with compassion.",
    "Remember: needing others does not make you weak — it makes you human.",
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] via-[#111827] to-[#1E293B]" />
        <div className="absolute top-1/3 right-1/3 w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-indigo-500/5 blur-[100px]" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-7xl block mb-6">🔷</span>
            <h1
              className="text-4xl md:text-6xl font-bold text-white mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              You Have an{" "}
              <span className="text-blue-400">Avoidant Attachment</span> Style
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              You value your independence and self-sufficiency above all else. While
              your strength is admirable, learning to let others in can open the door
              to deeply fulfilling connections.
            </p>
          </motion.div>
        </div>
      </section>

      <SectionDivider />

      {/* EMOTIONAL INDEPENDENCE */}
      <section className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center mb-16"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Emotional <span className="text-blue-400">Independence</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {emotionalIndependence.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-3 backdrop-blur-xl bg-white/5 border border-blue-500/20 rounded-xl p-5"
              >
                <Wind className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* RELATIONSHIP CHALLENGES */}
      <section className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center mb-16"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Relationship <span className="text-blue-400">Challenges</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relationshipChallenges.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-6"
              >
                <div className="flex items-center gap-3 mb-3">
                  <AlertTriangle className="w-5 h-5 text-blue-400" />
                  <h3 className="text-white font-medium">Challenge {i + 1}</h3>
                </div>
                <p className="text-gray-400">{c}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ATTACHMENT WOUNDS */}
      <section className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center mb-16"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Understanding Your <span className="text-blue-400">Attachment Wounds</span>
          </motion.h2>

          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8">
            <div className="space-y-4">
              {attachmentWounds.map((w, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Brain className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-300">{w}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-gray-400 italic border-t border-white/10 pt-6">
              These wounds were never your fault. Recognizing them is the first step toward healing.
            </p>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* GROWTH PATH */}
      <section className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center mb-16"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Your Growth <span className="text-blue-400">Path</span>
          </motion.h2>

          <div className="space-y-4">
            {growthPath.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-4 backdrop-blur-xl bg-gradient-to-r from-blue-500/5 to-transparent border border-blue-500/10 rounded-xl p-5"
              >
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-sm">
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
              Opening Up Is a{" "}
              <span className="text-blue-400">Journey, Not a Destination</span>
            </h2>
            <p className="text-gray-400 mb-8 max-w-lg mx-auto">
              Every step toward vulnerability is a step toward deeper connection.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/attachment-style-test"
                className="px-8 py-4 bg-blue-500 text-white font-semibold rounded-xl hover:bg-blue-600 transition-all duration-300"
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
            <Link href="/love-tools/green-flag-test" className="text-sm px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-blue-400 hover:border-blue-400/30 transition-all">
              Green Flag Test
            </Link>
            <Link href="/love-tools/red-flag-test" className="text-sm px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-blue-400 hover:border-blue-400/30 transition-all">
              Red Flag Test
            </Link>
            <Link href="/attachment-style/secure" className="text-sm px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-blue-400 hover:border-blue-400/30 transition-all">
              Learn About Secure Attachment
            </Link>
            <Link href="/attachment-style/anxious" className="text-sm px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-blue-400 hover:border-blue-400/30 transition-all">
              Understand Anxious Attachment
            </Link>
            <Link href="/love-tools/love-language-quiz" className="text-sm px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-blue-400 hover:border-blue-400/30 transition-all">
              Love Language Quiz
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}