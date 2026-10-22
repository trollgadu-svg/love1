"use client";

import { motion } from "framer-motion";
import {
  Heart,
  CheckCircle,
  AlertTriangle,
  Users,
  ArrowRight,
  Brain,
  BookHeart,
  Zap,
  Sun,
  Compass,
  Infinity,
  Shield,
} from "lucide-react";
import Link from "next/link";
import AttachmentPractice from "@/components/editorial/AttachmentPractice";

export default function AvoidantAttachmentPage() {
  const signs = [
    "You value independence above all else and fear losing your autonomy.",
    "You feel suffocated when partners get too close too quickly.",
    "You tend to withdraw or stonewall during conflict.",
    "You have trouble trusting others and rely mainly on yourself.",
    "You downplay the importance of relationships and emotional intimacy.",
    "You often feel relief when a relationship ends rather than sadness.",
  ];

  const commonTriggers = [
    "A partner expressing strong emotions or expectations.",
    "Feeling pressured to commit or label the relationship.",
    "Someone needing frequent reassurance or emotional support.",
    "Partners who want to spend increasing amounts of time together.",
    "Feeling criticised, controlled, or micromanaged.",
    "Discussions about long-term plans, moving in together, or marriage.",
  ];

  const healingStrategies = [
    "Notice when you pull away — pause before reacting to closeness.",
    "Practice expressing appreciation and affection in small, safe ways.",
    "Communicate your need for space without disappearing or shutting down.",
    "Challenge the belief that relying on someone means losing yourself.",
    "Learn to identify and name your emotions instead of intellectualising them.",
    "Work with a therapist who understands attachment and relational patterns.",
    "Allow yourself to be vulnerable in small doses with a trusted partner.",
    "Recognise that not every request for connection is an attempt to control you.",
    "Date secure partners who provide consistent, low-pressure connection.",
    "Explore the roots of your independence — often it began as a survival strategy.",
  ];

  return (
    <main className="relative overflow-hidden min-h-screen bg-[#070B14]">
      <div className="absolute -top-40 -left-40 w-[700px] h-[700px] bg-indigo-600/10 blur-[200px] rounded-full pointer-events-none" />
      <div className="absolute -top-20 right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[180px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-violet-600/5 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute top-1/4 right-[12%] w-32 h-32 bg-gradient-to-br from-indigo-400/20 to-blue-400/10 blur-[60px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/3 left-[10%] w-24 h-24 bg-gradient-to-br from-blue-400/15 to-indigo-400/10 blur-[50px] rounded-full pointer-events-none" />
      <div className="absolute top-[15%] left-[5%] w-1 h-1 bg-indigo-400/30 rounded-full animate-pulse" />
      <div className="absolute top-[30%] right-[8%] w-1.5 h-1.5 bg-blue-400/30 rounded-full animate-ping" />
      <div className="absolute bottom-[25%] left-[12%] w-1 h-1 bg-indigo-400/30 rounded-full animate-pulse" />

      <section className="relative px-4 sm:px-6 lg:px-10 pt-24 sm:pt-32 lg:pt-40 pb-16 sm:pb-28">
        <div className="max-w-[1700px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center max-w-6xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 text-indigo-300 text-xs sm:text-sm font-black uppercase tracking-[0.16em] shadow-sm mb-6 sm:mb-8">
              <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-indigo-400" />
              Attachment Style Result
            </div>
            <h1 className="text-[32px] sm:text-[60px] lg:text-[72px] leading-[1.1] sm:leading-tight tracking-[-1px] sm:tracking-[-2px] font-black text-white mb-4 sm:mb-6">
              Avoidant
              <span className="block bg-gradient-to-r from-indigo-400 via-blue-400 to-violet-400 bg-clip-text text-transparent mt-1 sm:mt-2">Attachment Style</span>
            </h1>
            <p className="text-[14px] sm:text-[18px] leading-relaxed text-white/60 max-w-6xl mx-auto font-medium">
              Avoidant attachment is characterized by a strong desire for independence and self-reliance. If this is your style, you are capable and self-sufficient — but you may struggle with intimacy, vulnerability, and letting others get close.
            </p>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-5 mt-6 sm:mt-8">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.08em]">
                <Users className="w-3 h-3" /> Reflection guide
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/50 text-[10px] sm:text-xs font-black uppercase tracking-[0.08em]">
                <Brain className="w-3 h-3" /> High Self-Awareness Potential
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative px-4 sm:px-6 lg:px-10 pb-16 sm:pb-28">
        <div className="max-w-[1700px] mx-auto">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="max-w-6xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl sm:rounded-[42px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl border border-white/[0.06] p-6 sm:p-10 lg:p-14 shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
              <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none"><div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/20 via-white/5 to-transparent" /></div>
              <div className="relative z-[1]">
                <div className="flex items-center gap-3 mb-6 sm:mb-8">
                  <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-indigo-500/20 to-blue-500/20 flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 sm:w-7 sm:h-7 text-indigo-400" />
                  </div>
                  <div>
                    <h2 className="text-[20px] sm:text-[32px] font-black text-white">Common Signs</h2>
                    <p className="text-white/40 text-xs sm:text-sm">Recognizing avoidant attachment patterns</p>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                  {signs.map((s, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }} className="flex items-start gap-3 p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-indigo-500/5 to-blue-500/5 border border-indigo-500/10 hover:bg-indigo-500/10 transition-all duration-300">
                      <Compass className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-400 shrink-0 mt-0.5" strokeWidth={2} />
                      <span className="text-white/70 text-[13px] sm:text-[15px] font-medium leading-relaxed">{s}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative px-4 sm:px-6 lg:px-10 pb-16 sm:pb-28">
        <div className="max-w-[1700px] mx-auto">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="max-w-6xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl sm:rounded-[42px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl border border-white/[0.06] p-6 sm:p-10 lg:p-14 shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
              <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none"><div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/20 via-white/5 to-transparent" /></div>
              <div className="relative z-[1]">
                <div className="flex items-center gap-3 mb-6 sm:mb-8">
                  <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-orange-500/20 to-amber-500/20 flex items-center justify-center">
                    <Zap className="w-5 h-5 sm:w-7 sm:h-7 text-orange-400" />
                  </div>
                  <div>
                    <h2 className="text-[20px] sm:text-[32px] font-black text-white">Common Triggers</h2>
                    <p className="text-white/40 text-xs sm:text-sm">Situations that may activate avoidant attachment</p>
                  </div>
                </div>
                <div className="space-y-3 sm:space-y-4">
                  {commonTriggers.map((t, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }} className="flex items-start gap-3 p-4 sm:p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-all duration-300">
                      <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-orange-500/20 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-orange-400 font-black text-xs sm:text-sm">{i + 1}</span>
                      </div>
                      <span className="text-white/60 text-[13px] sm:text-[15px] font-medium leading-relaxed">{t}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative px-4 sm:px-6 lg:px-10 pb-16 sm:pb-28">
        <div className="max-w-[1700px] mx-auto">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="max-w-6xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl sm:rounded-[42px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl border border-white/[0.06] p-6 sm:p-10 lg:p-14 shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
              <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none"><div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/20 via-white/5 to-transparent" /></div>
              <div className="relative z-[1]">
                <div className="flex items-center gap-3 mb-6 sm:mb-8">
                  <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center">
                    <Sun className="w-5 h-5 sm:w-7 sm:h-7 text-emerald-400" />
                  </div>
                  <div>
                    <h2 className="text-[20px] sm:text-[32px] font-black text-white">Healing Strategies</h2>
                    <p className="text-white/40 text-xs sm:text-sm">Pathways toward secure attachment</p>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                  {healingStrategies.map((s, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} className="flex items-start gap-3 p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-emerald-500/5 to-teal-500/5 border border-emerald-500/10 hover:bg-emerald-500/10 transition-all duration-300">
                      <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-400" />
                      </div>
                      <span className="text-white/60 text-[13px] sm:text-[15px] font-medium leading-relaxed">{s}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative px-4 sm:px-6 lg:px-10 pb-16 sm:pb-28">
        <div className="max-w-[1700px] mx-auto">
          <div className="relative overflow-hidden rounded-3xl sm:rounded-[48px] bg-gradient-to-br from-indigo-600 via-blue-600 to-violet-700 p-8 sm:p-16 lg:p-20 text-center shadow-[0_30px_80px_rgba(99,102,241,0.2)]">
            <div className="absolute -top-20 -right-20 w-60 h-60 sm:w-80 sm:h-80 bg-white/5 blur-[120px] rounded-full" />
            <div className="absolute -bottom-20 -left-20 w-60 h-60 sm:w-80 sm:h-80 bg-blue-300/10 blur-[120px] rounded-full" />
            <div className="relative z-10 max-w-6xl mx-auto">
              <div className="mb-4 sm:mb-6 flex justify-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/10 flex items-center justify-center">
                  <BookHeart className="w-8 h-8 sm:w-10 sm:h-10 text-white" strokeWidth={1.5} />
                </div>
              </div>
              <h2 className="text-[24px] sm:text-[38px] lg:text-[48px] leading-tight tracking-[-1px] sm:tracking-[-1.5px] font-black text-white mb-3 sm:mb-4">Your Journey to Secure Attachment Starts Here</h2>
              <p className="text-white/70 text-[13px] sm:text-[17px] leading-relaxed font-medium mb-6 sm:mb-8 max-w-6xl mx-auto">Explore tools and resources to understand your attachment style and build healthier relationships.</p>
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
                <Link href="/attachment-style-test" className="inline-flex items-center gap-2 sm:gap-3 px-6 py-3 sm:px-10 sm:py-4 rounded-full bg-white text-indigo-700 font-black text-[13px] sm:text-[18px] shadow-lg hover:scale-105 transition-all duration-500">
                  Retake Test <ArrowRight className="w-3.5 h-3.5 sm:w-5 sm:h-5" strokeWidth={2.5} />
                </Link>
                <Link href="/love-tools" className="inline-flex items-center gap-2 sm:gap-3 px-6 py-3 sm:px-10 sm:py-4 rounded-full border-2 border-white/30 text-white font-black text-[13px] sm:text-[18px] hover:bg-white/10 hover:scale-105 transition-all duration-500">
                  All Love Tools <ArrowRight className="w-3.5 h-3.5 sm:w-5 sm:h-5" strokeWidth={2.5} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <AttachmentPractice style="avoidant" />
    </main>
  );
}