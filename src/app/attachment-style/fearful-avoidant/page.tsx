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
  Shield,
  Infinity,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import AttachmentPractice from "@/components/editorial/AttachmentPractice";

export default function FearfulAvoidantPage() {
  const signs = [
    "You crave intimacy but also fear it intensely.",
    "Your feelings about relationships swing between 'I need you' and 'I need space.'",
    "You often sabotage relationships when they start to feel too close.",
    "You have a deep fear of both abandonment and engulfment.",
    "You struggle to trust others and expect them to hurt you eventually.",
    "You feel confused about what you want in relationships.",
  ];

  const commonTriggers = [
    "A partner showing consistent love and care (triggers fear of engulfment).",
    "A partner pulling away or becoming distant (triggers fear of abandonment).",
    "Emotional vulnerability or intimate conversations.",
    "Feeling 'too seen' or understood by a partner.",
    "Arguments that bring up past wounds or betrayals.",
    "Moments of peace and stability (which can feel unfamiliar and unsafe).",
  ];

  const healingStrategies = [
    "Seek therapy with a trauma-informed professional specializing in attachment.",
    "Learn to recognize the 'push-pull' cycle and pause before acting.",
    "Practice grounding techniques when you feel triggered.",
    "Communicate your conflicting feelings to your partner without acting on them.",
    "Build a consistent self-care routine to regulate your nervous system.",
    "Journal to track your emotional patterns and identify triggers.",
    "Date secure, patient partners who offer consistency and safety.",
    "Allow yourself to be vulnerable in tiny, safe increments.",
    "Read 'Attached' by Amir Levine and 'Complex PTSD' by Pete Walker.",
    "Remind yourself: You deserve love and safety, even if it feels unfamiliar.",
  ];

  return (
    <main className="relative overflow-hidden min-h-screen bg-[#070B14]">
      <div className="absolute -top-40 -left-40 w-[700px] h-[700px] bg-rose-600/10 blur-[200px] rounded-full pointer-events-none" />
      <div className="absolute -top-20 right-0 w-[500px] h-[500px] bg-purple-600/10 blur-[180px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-fuchsia-600/5 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute top-1/4 right-[12%] w-32 h-32 bg-gradient-to-br from-rose-400/20 to-purple-400/10 blur-[60px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/3 left-[10%] w-24 h-24 bg-gradient-to-br from-purple-400/15 to-rose-400/10 blur-[50px] rounded-full pointer-events-none" />
      <div className="absolute top-[15%] left-[5%] w-1 h-1 bg-rose-400/30 rounded-full animate-pulse" />
      <div className="absolute top-[30%] right-[8%] w-1.5 h-1.5 bg-purple-400/30 rounded-full animate-ping" />
      <div className="absolute bottom-[25%] left-[12%] w-1 h-1 bg-rose-400/30 rounded-full animate-pulse" />

      <section className="relative px-4 sm:px-6 lg:px-10 pt-24 sm:pt-32 lg:pt-40 pb-16 sm:pb-28">
        <div className="max-w-[1700px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center max-w-6xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 text-rose-300 text-xs sm:text-sm font-black uppercase tracking-[0.16em] shadow-sm mb-6 sm:mb-8">
              <Shield className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-400" />
              Attachment Style Result
            </div>
            <h1 className="text-[32px] sm:text-[60px] lg:text-[72px] leading-[1.1] sm:leading-tight tracking-[-1px] sm:tracking-[-2px] font-black text-white mb-4 sm:mb-6">
              Fearful-Avoidant
              <span className="block bg-gradient-to-r from-rose-400 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent mt-1 sm:mt-2">Attachment Style</span>
            </h1>
            <p className="text-[14px] sm:text-[18px] leading-relaxed text-white/60 max-w-6xl mx-auto font-medium">
              Fearful-avoidant attachment (also known as disorganized attachment) is characterized by a deep desire for closeness combined with an equally intense fear of it. If this is your style, you may feel caught in a painful push-pull dynamic — craving love but pushing it away when it gets too real.
            </p>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-5 mt-6 sm:mt-8">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.08em]">
                <Users className="w-3 h-3" /> Reflection guide
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/50 text-[10px] sm:text-xs font-black uppercase tracking-[0.08em]">
                <Brain className="w-3 h-3" /> High Growth Potential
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
                  <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-rose-500/20 to-purple-500/20 flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 sm:w-7 sm:h-7 text-rose-400" />
                  </div>
                  <div>
                    <h2 className="text-[20px] sm:text-[32px] font-black text-white">Common Signs</h2>
                    <p className="text-white/40 text-xs sm:text-sm">Recognizing fearful-avoidant patterns</p>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                  {signs.map((s, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }} className="flex items-start gap-3 p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-rose-500/5 to-purple-500/5 border border-rose-500/10 hover:bg-rose-500/10 transition-all duration-300">
                      <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-rose-400 shrink-0 mt-0.5" strokeWidth={2} />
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
                    <p className="text-white/40 text-xs sm:text-sm">Situations that may activate fearful-avoidant attachment</p>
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
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="max-w-5xl mx-auto">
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
          <div className="relative overflow-hidden rounded-3xl sm:rounded-[48px] bg-gradient-to-br from-rose-600 via-purple-600 to-fuchsia-700 p-8 sm:p-16 lg:p-20 text-center shadow-[0_30px_80px_rgba(244,63,94,0.2)]">
            <div className="absolute -top-20 -right-20 w-60 h-60 sm:w-80 sm:h-80 bg-white/5 blur-[120px] rounded-full" />
            <div className="absolute -bottom-20 -left-20 w-60 h-60 sm:w-80 sm:h-80 bg-purple-300/10 blur-[120px] rounded-full" />
            <div className="relative z-10 max-w-6xl mx-auto">
              <div className="mb-4 sm:mb-6 flex justify-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/10 flex items-center justify-center">
                  <Heart className="w-8 h-8 sm:w-10 sm:h-10 text-white" strokeWidth={1.5} />
                </div>
              </div>
              <h2 className="text-[24px] sm:text-[38px] lg:text-[48px] leading-tight tracking-[-1px] sm:tracking-[-1.5px] font-black text-white mb-3 sm:mb-4">Healing Is Possible. You Are Not Broken.</h2>
              <p className="text-white/70 text-[13px] sm:text-[17px] leading-relaxed font-medium mb-6 sm:mb-8 max-w-6xl mx-auto">Explore tools and resources to understand your attachment style and build healthier relationships.</p>
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
                <Link href="/attachment-style-test" className="inline-flex items-center gap-2 sm:gap-3 px-6 py-3 sm:px-10 sm:py-4 rounded-full bg-white text-rose-700 font-black text-[13px] sm:text-[18px] shadow-lg hover:scale-105 transition-all duration-500">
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
      <AttachmentPractice style="fearful-avoidant" />
    </main>
  );
}