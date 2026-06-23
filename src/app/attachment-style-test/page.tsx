"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import {
  Heart,
  Sparkles,
  Share2,
  RefreshCw,
  ChevronDown,
  Star,
  Gem,
  Crown,
  ArrowRight,
  BookHeart,
  MessageCircle,
  Shield,
  Eye,
  Users,
  Zap,
  Target,
  CheckCircle,
  AlertTriangle,
  ChevronRight,
  Clock,
  BarChart3,
  Infinity,
  Award,
  Quote,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import SectionDivider from "@/components/common/SectionDivider";

/* ---------- TYPES ---------- */
type AttachmentType = "secure" | "anxious" | "avoidant" | "fearful-avoidant";

interface Question {
  id: number;
  text: string;
  dimension: AttachmentType;
}

interface ScoreBreakdown {
  secure: number;
  anxious: number;
  avoidant: number;
  "fearful-avoidant": number;
}

/* ---------- 24 QUESTIONS (6 per dimension) ---------- */
const QUESTIONS: Question[] = [
  // Secure (Q1-Q6)
  { id: 1, text: "I trust people easily.", dimension: "secure" },
  { id: 2, text: "I feel comfortable expressing emotions.", dimension: "secure" },
  { id: 3, text: "I can depend on others.", dimension: "secure" },
  { id: 4, text: "I enjoy close relationships.", dimension: "secure" },
  { id: 5, text: "I communicate openly.", dimension: "secure" },
  { id: 6, text: "I handle conflict calmly.", dimension: "secure" },
  // Anxious (Q7-Q12)
  { id: 7, text: "I worry people will leave me.", dimension: "anxious" },
  { id: 8, text: "I need constant reassurance.", dimension: "anxious" },
  { id: 9, text: "I fear rejection.", dimension: "anxious" },
  { id: 10, text: "I overthink texts and messages.", dimension: "anxious" },
  { id: 11, text: "I feel insecure when someone pulls away.", dimension: "anxious" },
  { id: 12, text: "I become attached quickly.", dimension: "anxious" },
  // Avoidant (Q13-Q18)
  { id: 13, text: "I prefer handling problems alone.", dimension: "avoidant" },
  { id: 14, text: "I dislike relying on others.", dimension: "avoidant" },
  { id: 15, text: "Emotional conversations make me uncomfortable.", dimension: "avoidant" },
  { id: 16, text: "I value independence over closeness.", dimension: "avoidant" },
  { id: 17, text: "I keep people at a distance.", dimension: "avoidant" },
  { id: 18, text: "I avoid vulnerability.", dimension: "avoidant" },
  // Fearful-Avoidant (Q19-Q24)
  { id: 19, text: "I want intimacy but fear it.", dimension: "fearful-avoidant" },
  { id: 20, text: "I struggle trusting others.", dimension: "fearful-avoidant" },
  { id: 21, text: "Relationships feel confusing.", dimension: "fearful-avoidant" },
  { id: 22, text: "I push people away when they get close.", dimension: "fearful-avoidant" },
  { id: 23, text: "I fear being hurt.", dimension: "fearful-avoidant" },
  { id: 24, text: "I have mixed feelings about commitment.", dimension: "fearful-avoidant" },
];

const SCALE_LABELS = ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"];

/* ---------- ATTACHMENT STYLE DATA ---------- */
const ATTACHMENT_INFO: Record<
  AttachmentType,
  { label: string; color: string; gradient: string; icon: string; description: string; emoji: string }
> = {
  secure: {
    label: "Secure Attachment",
    color: "#34d399",
    gradient: "from-emerald-500/20 to-teal-500/10",
    icon: "🛡️",
    description: "Healthy relationships. Comfortable with intimacy.",
    emoji: "🛡️",
  },
  anxious: {
    label: "Anxious Attachment",
    color: "#f472b6",
    gradient: "from-pink-500/20 to-rose-500/10",
    icon: "💗",
    description: "Needs reassurance. Fear of abandonment.",
    emoji: "💗",
  },
  avoidant: {
    label: "Avoidant Attachment",
    color: "#60a5fa",
    gradient: "from-blue-500/20 to-indigo-500/10",
    icon: "🔷",
    description: "Values independence. Avoids emotional vulnerability.",
    emoji: "🔷",
  },
  "fearful-avoidant": {
    label: "Fearful Avoidant",
    color: "#a78bfa",
    gradient: "from-violet-500/20 to-purple-500/10",
    icon: "🔮",
    description: "Wants closeness. Fears getting hurt.",
    emoji: "🔮",
  },
};

/* ---------- SCHEMA MARKUP ---------- */
function QuizSchemaMarkup() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Quiz",
    name: "Attachment Style Test",
    description: "Free attachment style test to discover if you are Secure, Anxious, Avoidant, or Fearful-Avoidant.",
    url: "https://myloveverse.com/attachment-style-test",
    educationalAlignment: {
      "@type": "AlignmentObject",
      alignmentType: "educationalSubject",
      targetName: "Attachment Theory",
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

function FAQSchemaMarkup() {
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is attachment theory?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Attachment theory, developed by John Bowlby and Mary Ainsworth, explains how our early relationships with caregivers shape our patterns of relating to others in adulthood. It identifies four main attachment styles: Secure, Anxious, Avoidant, and Fearful-Avoidant.",
        },
      },
      {
        "@type": "Question",
        name: "How accurate is this attachment style test?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "This test is inspired by attachment theory research and provides insights into your relationship patterns. It is not a clinical diagnostic tool but a self-reflection instrument to help you understand your attachment tendencies.",
        },
      },
      {
        "@type": "Question",
        name: "Can attachment styles change?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, attachment styles can change over time through self-awareness, healing relationships, therapy, and intentional personal growth. While our early attachment patterns are influential, they are not permanent.",
        },
      },
      {
        "@type": "Question",
        name: "Which attachment style is healthiest?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Secure attachment is generally considered the healthiest style, characterized by comfort with intimacy, trust, effective communication, and emotional regulation. However, anyone can develop more secure attachment patterns with awareness and effort.",
        },
      },
      {
        "@type": "Question",
        name: "Is anxious attachment bad?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Anxious attachment is not 'bad' - it's a learned pattern of relating that developed as a survival strategy. With awareness and healing, individuals with anxious attachment can develop more secure patterns while retaining their strengths like empathy and emotional depth.",
        },
      },
      {
        "@type": "Question",
        name: "What causes avoidant attachment?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Avoidant attachment often develops when caregivers are emotionally distant, dismissive, or overly controlling. Children learn to rely on themselves and suppress emotional needs. In adulthood, this manifests as discomfort with closeness and valuing independence over intimacy.",
        },
      },
      {
        "@type": "Question",
        name: "Can therapy improve attachment style?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, therapy can significantly help improve attachment patterns. Approaches like Attachment-Based Therapy, Emotionally Focused Therapy (EFT), and Internal Family Systems (IFS) can help heal attachment wounds and develop more secure ways of relating.",
        },
      },
      {
        "@type": "Question",
        name: "How does attachment affect dating?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Attachment style profoundly influences dating patterns - who you're attracted to, how you communicate, your comfort with vulnerability, and how you handle conflict. Understanding your attachment style can transform your dating life and help you build healthier relationships.",
        },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
    />
  );
}

function BreadcrumbSchemaMarkup() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://myloveverse.com" },
      { "@type": "ListItem", position: 2, name: "Attachment Style Test", item: "https://myloveverse.com/attachment-style-test" },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

/* ---------- COMPONENTS ---------- */

/** Floating glass card for the hero visual */
function FloatingGlassCard({
  children,
  delay = 0,
  x = 0,
  y = 0,
  rotate = 0,
}: {
  children: React.ReactNode;
  delay?: number;
  x?: number;
  y?: number;
  rotate?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      style={{ x, y, rotate }}
      className="absolute backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-5 shadow-2xl"
    >
      {children}
    </motion.div>
  );
}

/** Relationship Wheel (Animated) */
function RelationshipWheel({ result }: { result?: AttachmentType }) {
  const segments: { label: string; color: string; angle: number; type: AttachmentType }[] = [
    { label: "Secure", color: "#34d399", angle: 0, type: "secure" },
    { label: "Anxious", color: "#f472b6", angle: 90, type: "anxious" },
    { label: "Avoidant", color: "#60a5fa", angle: 180, type: "avoidant" },
    { label: "Fearful-\nAvoidant", color: "#a78bfa", angle: 270, type: "fearful-avoidant" },
  ];

  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => (prev + 0.5) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const isHighlighted = (type: AttachmentType) => result === type;

  return (
    <div className="relative w-64 h-64 mx-auto">
      <svg viewBox="0 0 200 200" className="w-full h-full">
        {/* Background ring */}
        <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />

        {segments.map((seg, i) => {
          const startAngle = seg.angle;
          const endAngle = seg.angle + 88;
          const startRad = ((startAngle - 90) * Math.PI) / 180;
          const endRad = ((endAngle - 90) * Math.PI) / 180;
          const x1 = 100 + 90 * Math.cos(startRad);
          const y1 = 100 + 90 * Math.sin(startRad);
          const x2 = 100 + 90 * Math.cos(endRad);
          const y2 = 100 + 90 * Math.sin(endRad);

          const midAngle = ((startAngle + endAngle) / 2 - 90) * (Math.PI / 180);
          const labelR = 60;
          const lx = 100 + labelR * Math.cos(midAngle);
          const ly = 100 + labelR * Math.sin(midAngle);

          const highlighted = isHighlighted(seg.type);

          return (
            <g key={i} style={{ transform: `rotate(${rotation}deg)`, transformOrigin: "100px 100px" }}>
              <path
                d={`M100,100 L${x1},${y1} A90,90 0 0,1 ${x2},${y2} Z`}
                fill={highlighted ? seg.color : `${seg.color}40`}
                stroke={highlighted ? seg.color : "transparent"}
                strokeWidth={highlighted ? 2 : 0}
                className="transition-all duration-500"
              />
              <text
                x={lx}
                y={ly}
                textAnchor="middle"
                dominantBaseline="middle"
                fill={highlighted ? "#fff" : `${seg.color}cc`}
                fontSize="10"
                fontWeight={highlighted ? "700" : "400"}
                style={{ transform: `rotate(-${rotation}deg)`, transformOrigin: `${lx}px ${ly}px` }}
              >
                {seg.label}
              </text>
            </g>
          );
        })}

        {/* Center circle */}
        <circle cx="100" cy="100" r="25" fill="rgba(15,23,42,0.8)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        <text x="100" y="100" textAnchor="middle" dominantBaseline="middle" fill="#C6A969" fontSize="16" fontWeight="700">
          You
        </text>
      </svg>
    </div>
  );
}

/** Progress Ring */
function ProgressRing({ progress }: { progress: number }) {
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative w-20 h-20">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="6" />
        <circle
          cx="60"
          cy="60"
          r="54"
          fill="none"
          stroke="#C6A969"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-sm font-bold text-[#C6A969]">{Math.round(progress)}%</span>
      </div>
    </div>
  );
}

/** Trust Badge */
function TrustBadge({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm"
    >
      <span className="text-[#C6A969]">{icon}</span>
      <span className="text-sm text-gray-300">{text}</span>
    </motion.div>
  );
}

/* ---------- SECTION: What Is Attachment Theory? ---------- */
function WhatIsAttachmentTheory() {
  return (
    <section className="relative py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-16"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          What Is{" "}
          <span className="text-[#C6A969]">Attachment Theory</span>?
        </motion.h2>

        <div className="space-y-8 text-gray-300 leading-relaxed">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8"
          >
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-3">
              <BookHeart className="w-5 h-5 text-[#C6A969]" />
              Origins of Attachment Theory
            </h3>
            <p>
              Attachment theory was pioneered by British psychologist John Bowlby in the mid-20th century, 
              who proposed that the bonds formed between infants and their primary caregivers have a profound 
              impact on social, emotional, and cognitive development throughout life. Bowlby suggested that 
              children are biologically predisposed to form attachments as a survival mechanism — staying close 
              to a caregiver ensures protection, food, and safety.
            </p>
            <p className="mt-4">
              Later, psychologist Mary Ainsworth expanded on Bowlby's work through her famous 
              "Strange Situation" experiment, which identified distinct patterns of attachment in children: 
              secure, anxious-ambivalent, and avoidant. A fourth category — disorganized attachment (later called 
              fearful-avoidant) — was added by researchers Main and Solomon. These foundational categories 
              form the basis of adult attachment styles we recognize today.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8"
          >
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-3">
              <Heart className="w-5 h-5 text-[#C6A969]" />
              How Childhood Influences Attachment
            </h3>
            <p>
              Our early interactions with caregivers create "internal working models" — mental 
              blueprints for how relationships work. If a caregiver is consistently responsive and attuned, 
              a child learns that others are trustworthy and that they are worthy of love. This lays the 
              foundation for secure attachment.
            </p>
            <p className="mt-4">
              If a caregiver is inconsistent, distant, or frightening, a child may develop anxious, avoidant, 
              or fearful patterns as adaptations. These patterns, while once protective, often persist into 
              adulthood and influence how we approach intimate relationships, handle conflict, and regulate 
              emotions with partners.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8"
          >
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-3">
              <Users className="w-5 h-5 text-[#C6A969]" />
              Attachment in Adult Relationships
            </h3>
            <p>
              In adulthood, attachment styles manifest in romantic relationships, friendships, and even 
              professional dynamics. Securely attached adults tend to have trusting, stable relationships 
              characterized by effective communication and emotional intimacy. They are comfortable both 
              with closeness and with independence.
            </p>
            <p className="mt-4">
              Anxiously attached adults often crave intimacy but fear abandonment, leading to behaviors 
              like seeking constant reassurance, overanalyzing communication, and feeling insecure. 
              Avoidantly attached adults prioritize self-sufficiency and may feel suffocated by emotional 
              closeness, often withdrawing when relationships become too intimate. Fearful-avoidant 
              individuals experience a painful push-pull dynamic — they desire connection but are terrified 
              of getting hurt.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8"
          >
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-3">
              <Shield className="w-5 h-5 text-[#C6A969]" />
              Why Attachment Matters
            </h3>
            <p>
              Understanding your attachment style is one of the most powerful tools for personal and 
              relationship growth. It sheds light on why you react the way you do in relationships, 
              why certain patterns keep repeating, and how to break free from cycles that no longer 
              serve you. Attachment science offers a compassionate, non-judgmental framework for 
              understanding yourself and your partner.
            </p>
            <p className="mt-4">
              Whether you're single, dating, or in a long-term partnership, knowing your attachment 
              style can transform how you navigate love, conflict, and connection. It's not about 
              labeling or limiting yourself — it's about gaining awareness that opens the door to 
              healing, growth, and more fulfilling relationships.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------- SECTION: Attachment Style Overview ---------- */
function AttachmentStyleOverview() {
  const styles = [
    {
      type: "secure" as AttachmentType,
      title: "Secure Attachment",
      description: "Healthy relationships. Comfortable with intimacy and independence.",
      traits: ["Trusts easily", "Communicates openly", "Handles conflict calmly", "Comfortable with closeness"],
      color: "#34d399",
      gradient: "from-emerald-500/10 to-teal-500/5",
      borderColor: "border-emerald-500/30",
      icon: "🛡️",
    },
    {
      type: "anxious" as AttachmentType,
      title: "Anxious Attachment",
      description: "Needs reassurance. Fears abandonment. Deeply caring.",
      traits: ["Seeks closeness", "Highly attuned to others", "Fears rejection", "Deeply emotional"],
      color: "#f472b6",
      gradient: "from-pink-500/10 to-rose-500/5",
      borderColor: "border-pink-500/30",
      icon: "💗",
    },
    {
      type: "avoidant" as AttachmentType,
      title: "Avoidant Attachment",
      description: "Values independence. Avoids emotional vulnerability.",
      traits: ["Self-reliant", "Privacy-oriented", "Emotionally contained", "Values autonomy"],
      color: "#60a5fa",
      gradient: "from-blue-500/10 to-indigo-500/5",
      borderColor: "border-blue-500/30",
      icon: "🔷",
    },
    {
      type: "fearful-avoidant" as AttachmentType,
      title: "Fearful Avoidant",
      description: "Wants closeness but fears getting hurt. Mixed feelings.",
      traits: ["Desires intimacy", "Fears vulnerability", "Push-pull dynamic", "Deeply conflicted"],
      color: "#a78bfa",
      gradient: "from-violet-500/10 to-purple-500/5",
      borderColor: "border-violet-500/30",
      icon: "🔮",
    },
  ];

  return (
    <section className="relative py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-16"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Attachment Style{" "}
          <span className="text-[#C6A969]">Overview</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {styles.map((style, index) => (
            <motion.div
              key={style.type}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`backdrop-blur-xl bg-gradient-to-br ${style.gradient} border ${style.borderColor} rounded-2xl p-8 hover:scale-[1.02] transition-all duration-300 cursor-default`}
            >
              <div className="flex items-start gap-4 mb-4">
                <span className="text-3xl">{style.icon}</span>
                <div>
                  <h3 className="text-xl font-bold text-white">{style.title}</h3>
                  <p className="text-gray-400 text-sm mt-1">{style.description}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                {style.traits.map((trait) => (
                  <span
                    key={trait}
                    className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-300"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- SECTION: FAQ ---------- */
function FAQ() {
  const faqs = [
    {
      q: "What is attachment theory?",
      a: "Attachment theory, developed by John Bowlby and Mary Ainsworth, explains how our early relationships with caregivers shape our patterns of relating to others in adulthood. It identifies four main attachment styles: Secure, Anxious, Avoidant, and Fearful-Avoidant.",
    },
    {
      q: "How accurate is this attachment style test?",
      a: "This test is inspired by attachment theory research and provides insights into your relationship patterns. It is not a clinical diagnostic tool but a self-reflection instrument to help you understand your attachment tendencies.",
    },
    {
      q: "Can attachment styles change?",
      a: "Yes, attachment styles can change over time through self-awareness, healing relationships, therapy, and intentional personal growth. While our early attachment patterns are influential, they are not permanent.",
    },
    {
      q: "Which attachment style is healthiest?",
      a: "Secure attachment is generally considered the healthiest style, characterized by comfort with intimacy, trust, effective communication, and emotional regulation. However, anyone can develop more secure attachment patterns with awareness and effort.",
    },
    {
      q: "Is anxious attachment bad?",
      a: "Anxious attachment is not 'bad' — it's a learned pattern of relating that developed as a survival strategy. With awareness and healing, individuals with anxious attachment can develop more secure patterns while retaining their strengths like empathy and emotional depth.",
    },
    {
      q: "What causes avoidant attachment?",
      a: "Avoidant attachment often develops when caregivers are emotionally distant, dismissive, or overly controlling. Children learn to rely on themselves and suppress emotional needs. In adulthood, this manifests as discomfort with closeness and valuing independence over intimacy.",
    },
    {
      q: "Can therapy improve attachment style?",
      a: "Yes, therapy can significantly help improve attachment patterns. Approaches like Attachment-Based Therapy, Emotionally Focused Therapy (EFT), and Internal Family Systems (IFS) can help heal attachment wounds and develop more secure ways of relating.",
    },
    {
      q: "How does attachment affect dating?",
      a: "Attachment style profoundly influences dating patterns — who you're attracted to, how you communicate, your comfort with vulnerability, and how you handle conflict. Understanding your attachment style can transform your dating life and help you build healthier relationships.",
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="relative py-24 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-16"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Frequently Asked{" "}
          <span className="text-[#C6A969]">Questions</span>
        </motion.h2>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full text-left backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <span className="text-white font-medium pr-4">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#C6A969] flex-shrink-0 transition-transform duration-300 ${
                      openIndex === i ? "rotate-180" : ""
                    }`}
                  />
                </div>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 text-gray-400 leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- MAIN PAGE ---------- */
export default function AttachmentStyleTestPage() {
  const router = useRouter();
  const quizRef = useRef<HTMLDivElement>(null);

  // Quiz state
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>(new Array(24).fill(-1));
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);
  const [scores, setScores] = useState<ScoreBreakdown | null>(null);
  const [result, setResult] = useState<AttachmentType | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [progress, setProgress] = useState(0);

  // Score animation
  const [animatedScores, setAnimatedScores] = useState<ScoreBreakdown>({
    secure: 0,
    anxious: 0,
    avoidant: 0,
    "fearful-avoidant": 0,
  });

  const maxScore = 30; // 6 questions * 5 max

  const handleAnswer = (value: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = value;
    setAnswers(newAnswers);

    if (currentQuestion < 23) {
      setCurrentQuestion(currentQuestion + 1);
      setProgress(((currentQuestion + 1) / 24) * 100);
    } else {
      // Calculate results
      const calculateScores = () => {
        const s: ScoreBreakdown = { secure: 0, anxious: 0, avoidant: 0, "fearful-avoidant": 0 };
        newAnswers.forEach((ans, idx) => {
          if (ans === -1) return;
          const q = QUESTIONS[idx];
          s[q.dimension] += ans;
        });
        return s;
      };

      const finalScores = calculateScores();
      setScores(finalScores);
      setQuizComplete(true);

      // Determine winner
      const types: AttachmentType[] = ["secure", "anxious", "avoidant", "fearful-avoidant"];
      let maxType: AttachmentType = "secure";
      let maxVal = -1;
      types.forEach((t) => {
        if (finalScores[t] > maxVal) {
          maxVal = finalScores[t];
          maxType = t;
        }
      });
      setResult(maxType);

      // Animate scores
      const duration = 1500;
      const steps = 30;
      const interval = duration / steps;
      let step = 0;

      const timer = setInterval(() => {
        step++;
        const factor = step / steps;
        setAnimatedScores({
          secure: Math.round(finalScores.secure * factor),
          anxious: Math.round(finalScores.anxious * factor),
          avoidant: Math.round(finalScores.avoidant * factor),
          "fearful-avoidant": Math.round(finalScores["fearful-avoidant"] * factor),
        });
        if (step >= steps) {
          clearInterval(timer);
          setAnimatedScores(finalScores);
          setTimeout(() => setShowResult(true), 500);
        }
      }, interval);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers(new Array(24).fill(-1));
    setQuizStarted(false);
    setQuizComplete(false);
    setScores(null);
    setResult(null);
    setShowResult(false);
    setProgress(0);
    setAnimatedScores({ secure: 0, anxious: 0, avoidant: 0, "fearful-avoidant": 0 });
  };

  const getScorePercent = (score: number) => Math.round((score / maxScore) * 100);

  const getResultURL = (type: AttachmentType) => {
    switch (type) {
      case "secure": return "/attachment-style/secure";
      case "anxious": return "/attachment-style/anxious";
      case "avoidant": return "/attachment-style/avoidant";
      case "fearful-avoidant": return "/attachment-style/fearful-avoidant";
    }
  };

  /* ---------- SHARE ---------- */
  const shareResult = useCallback(async () => {
    if (!result || !scores) return;
    const text = `My Attachment Style: ${ATTACHMENT_INFO[result].label} (${getScorePercent(scores[result])}%)\n\nDiscover your attachment style → https://myloveverse.com/attachment-style-test`;
    try {
      await navigator.share({ title: "My Attachment Style", text });
    } catch {
      await navigator.clipboard.writeText(text);
    }
  }, [result, scores]);

  return (
    <>
      <QuizSchemaMarkup />
      <FAQSchemaMarkup />
      <BreadcrumbSchemaMarkup />

      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-[90vh] sm:min-h-screen flex items-center overflow-hidden" style={{ paddingTop: "72px" }}>
        {/* Background gradients */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] via-[#111827] to-[#1E293B]" />
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-[#C6A969]/5 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-emerald-500/5 blur-[100px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 py-0 sm:py-4 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* LEFT: Typography */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1
                  className="text-[28px] sm:text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-3 sm:mb-4"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Discover Your{" "}
                  <span className="text-[#C6A969]">Attachment</span>{" "}
                  Style
                </h1>
                <p className="text-sm sm:text-lg md:text-xl text-gray-300 max-w-lg mb-4 sm:mb-6 leading-relaxed">
                  Understand how you connect, love, trust, and build relationships
                  through a scientifically inspired attachment style assessment.
                </p>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap gap-3 sm:gap-4 mb-6 sm:mb-8"
              >
                <button
                  onClick={() => {
                    setQuizStarted(true);
                    setTimeout(() => quizRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
                  }}
                  className="group relative px-6 sm:px-8 py-3 sm:py-4 bg-[#C6A969] text-[#0F172A] font-semibold rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-[#C6A969]/25 hover:scale-105 text-sm sm:text-base"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Start Free Test
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#C6A969] to-[#d4b87a] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
                <a
                  href="#attachment-overview"
                  className="px-6 sm:px-8 py-3 sm:py-4 border border-white/20 text-white font-medium rounded-xl hover:bg-white/5 transition-all duration-300 backdrop-blur-sm text-sm sm:text-base"
                >
                  Learn Attachment Styles
                </a>
              </motion.div>

              {/* Trust Badges */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="flex flex-wrap gap-2 sm:gap-3"
              >
                <TrustBadge icon={<Clock className="w-3 h-3 sm:w-4 sm:h-4" />} text="5 Min Assessment" />
                <TrustBadge icon={<BarChart3 className="w-3 h-3 sm:w-4 sm:h-4" />} text="24 Questions" />
                <TrustBadge icon={<Zap className="w-3 h-3 sm:w-4 sm:h-4" />} text="Instant Results" />
                <TrustBadge icon={<Award className="w-3 h-3 sm:w-4 sm:h-4" />} text="100% Free" />
              </motion.div>
            </div>

            {/* RIGHT: Floating Glass Cards + Relationship Wheel */}
            <div className="relative h-[400px] lg:h-[500px] hidden lg:block">
              {/* Relationship Wheel */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <RelationshipWheel />
              </motion.div>

              {/* Floating cards */}
              <FloatingGlassCard delay={0.4} x={-60} y={-80} rotate={-5}>
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-emerald-400" />
                  <span className="text-sm text-white font-medium">Secure</span>
                </div>
              </FloatingGlassCard>

              <FloatingGlassCard delay={0.6} x={80} y={-60} rotate={3}>
                <div className="flex items-center gap-3">
                  <Heart className="w-5 h-5 text-pink-400" />
                  <span className="text-sm text-white font-medium">Anxious</span>
                </div>
              </FloatingGlassCard>

              <FloatingGlassCard delay={0.8} x={-80} y={80} rotate={-3}>
                <div className="flex items-center gap-3">
                  <Eye className="w-5 h-5 text-blue-400" />
                  <span className="text-sm text-white font-medium">Avoidant</span>
                </div>
              </FloatingGlassCard>

              <FloatingGlassCard delay={1.0} x={100} y={100} rotate={5}>
                <div className="flex items-center gap-3">
                  <Gem className="w-5 h-5 text-violet-400" />
                  <span className="text-sm text-white font-medium">Fearful-Avoidant</span>
                </div>
              </FloatingGlassCard>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ===== QUIZ SECTION ===== */}
      <section
        ref={quizRef}
        id="quiz-section"
        className="relative py-24 px-4"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A] via-[#111827] to-[#1E293B]" />
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#C6A969]/5 to-transparent" />

        <div className="relative z-10 max-w-3xl mx-auto">
          {!quizStarted && !quizComplete && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <h2
                className="text-3xl md:text-4xl font-bold text-white mb-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Attachment Style{" "}
                <span className="text-[#C6A969]">Assessment</span>
              </h2>
              <p className="text-gray-400 mb-8 max-w-xl mx-auto">
                Answer 24 questions to discover your attachment style. Choose how much
                you agree with each statement.
              </p>

              {/* Scale preview */}
              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 mb-8 max-w-md mx-auto">
                <p className="text-sm text-gray-400 mb-3">Scale:</p>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Strongly Disagree</span>
                  <span>Neutral</span>
                  <span>Strongly Agree</span>
                </div>
                <div className="flex gap-2 mt-2">
                  {[1, 2, 3, 4, 5].map((v) => (
                    <div
                      key={v}
                      className="flex-1 h-2 rounded-full bg-white/10"
                    >
                      <div
                        className="h-full rounded-full bg-[#C6A969]"
                        style={{ width: `${v * 20}%` }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  setQuizStarted(true);
                }}
                className="px-10 py-4 bg-[#C6A969] text-[#0F172A] font-semibold rounded-xl hover:shadow-lg hover:shadow-[#C6A969]/25 hover:scale-105 transition-all duration-300"
              >
                Begin Assessment
              </button>
            </motion.div>
          )}

          {/* Active Quiz */}
          {quizStarted && !quizComplete && (
            <div>
              {/* Progress bar */}
              <div className="flex items-center gap-4 mb-8">
                <ProgressRing progress={progress} />
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">
                      Question {currentQuestion + 1} of 24
                    </span>
                    <span className="text-[#C6A969] font-medium">
                      {Math.round(progress)}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#C6A969] to-[#d4b87a] rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQuestion}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 mb-6">
                    {/* Dimension tag */}
                    <span
                      className="text-xs px-3 py-1.5 rounded-full mb-4 inline-block font-medium"
                      style={{
                        backgroundColor: `${ATTACHMENT_INFO[QUESTIONS[currentQuestion].dimension].color}20`,
                        color: ATTACHMENT_INFO[QUESTIONS[currentQuestion].dimension].color,
                        border: `1px solid ${ATTACHMENT_INFO[QUESTIONS[currentQuestion].dimension].color}30`,
                      }}
                    >
                      {ATTACHMENT_INFO[QUESTIONS[currentQuestion].dimension].emoji}{" "}
                      {ATTACHMENT_INFO[QUESTIONS[currentQuestion].dimension].label}
                    </span>

                    <h3 className="text-xl md:text-2xl text-white font-medium mb-8">
                      {QUESTIONS[currentQuestion].text}
                    </h3>

                    <div className="space-y-3">
                      {SCALE_LABELS.map((label, idx) => {
                        const value = idx + 1;
                        return (
                          <button
                            key={idx}
                            onClick={() => handleAnswer(value)}
                            className={`w-full text-left p-4 rounded-xl border transition-all duration-200 group ${
                              answers[currentQuestion] === value
                                ? "border-[#C6A969] bg-[#C6A969]/10"
                                : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10"
                            }`}
                          >
                            <div className="flex items-center gap-4">
                              <div
                                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                                  answers[currentQuestion] === value
                                    ? "border-[#C6A969] bg-[#C6A969]"
                                    : "border-white/30 group-hover:border-white/50"
                                }`}
                              >
                                {answers[currentQuestion] === value && (
                                  <CheckCircle className="w-4 h-4 text-[#0F172A]" />
                                )}
                              </div>
                              <span
                                className={`font-medium ${
                                  answers[currentQuestion] === value
                                    ? "text-white"
                                    : "text-gray-400"
                                }`}
                              >
                                {label}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          )}

          {/* RESULTS */}
          {quizComplete && scores && result && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-center mb-10">
                <motion.h2
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="text-3xl md:text-4xl font-bold text-white mb-4"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Your Results
                </motion.h2>
                <p className="text-gray-400">
                  Here's how you scored across the four attachment styles
                </p>
              </div>

              {/* Score bars */}
              <div className="space-y-4 mb-10">
                {(Object.keys(ATTACHMENT_INFO) as AttachmentType[]).map((type) => {
                  const score = animatedScores[type];
                  const percent = getScorePercent(score);
                  const info = ATTACHMENT_INFO[type];
                  const isWinner = result === type;

                  return (
                    <motion.div
                      key={type}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5 }}
                      className={`backdrop-blur-xl rounded-xl p-5 border transition-all duration-500 ${
                        isWinner
                          ? "bg-white/10 border-[#C6A969]/50"
                          : "bg-white/5 border-white/10"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{info.emoji}</span>
                          <span className="text-white font-medium">{info.label}</span>
                          {isWinner && (
                            <Crown className="w-4 h-4 text-[#C6A969]" />
                          )}
                        </div>
                        <span
                          className="font-bold text-lg"
                          style={{ color: info.color }}
                        >
                          {score}/{maxScore}
                        </span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: info.color }}
                          initial={{ width: 0 }}
                          animate={{ width: `${percent}%` }}
                          transition={{ duration: 1, delay: 0.3 }}
                        />
                      </div>
                      <div className="flex justify-between mt-1 text-xs text-gray-500">
                        <span>{percent}%</span>
                        <span>{info.description}</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Winner result */}
              <AnimatePresence>
                {showResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    className="text-center backdrop-blur-xl bg-gradient-to-br from-[#C6A969]/10 to-[#d4b87a]/5 border border-[#C6A969]/30 rounded-2xl p-10 mb-8"
                  >
                    <span className="text-6xl block mb-4">
                      {ATTACHMENT_INFO[result].emoji}
                    </span>
                    <h3
                      className="text-2xl md:text-3xl font-bold text-white mb-4"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      You Have a{" "}
                      <span className="text-[#C6A969]">
                        {ATTACHMENT_INFO[result].label}
                      </span>
                    </h3>
                    <p className="text-gray-400 mb-6 max-w-md mx-auto">
                      {ATTACHMENT_INFO[result].description}
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-4">
                      <Link
                        href={getResultURL(result)}
                        className="px-8 py-3 bg-[#C6A969] text-[#0F172A] font-semibold rounded-xl hover:shadow-lg hover:shadow-[#C6A969]/25 transition-all duration-300"
                      >
                        Read Full Profile
                      </Link>
                      <button
                        onClick={shareResult}
                        className="flex items-center gap-2 px-6 py-3 border border-white/20 text-white font-medium rounded-xl hover:bg-white/5 transition-all duration-300"
                      >
                        <Share2 className="w-4 h-4" />
                        Share Result
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Retake */}
              <div className="text-center">
                <button
                  onClick={resetQuiz}
                  className="flex items-center gap-2 px-6 py-3 text-gray-400 hover:text-white transition-colors mx-auto"
                >
                  <RefreshCw className="w-4 h-4" />
                  Retake Test
                </button>
              </div>

              {/* Internal Links */}
              <div className="mt-12 backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
                <h4 className="text-white font-medium mb-4 text-center">Explore More Tools</h4>
                <div className="flex flex-wrap justify-center gap-3">
                  <Link href="/love-tools/green-flag-test" className="text-sm px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-[#C6A969] hover:border-[#C6A969]/30 transition-all">
                    Green Flag Test
                  </Link>
                  <Link href="/love-tools/red-flag-test" className="text-sm px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-[#C6A969] hover:border-[#C6A969]/30 transition-all">
                    Red Flag Test
                  </Link>
                  <Link href="/love-tools/love-language-quiz" className="text-sm px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-[#C6A969] hover:border-[#C6A969]/30 transition-all">
                    Love Language Quiz
                  </Link>
                  <Link href="/love-tools/relationship-compatibility-test" className="text-sm px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-[#C6A969] hover:border-[#C6A969]/30 transition-all">
                    Relationship Compatibility
                  </Link>
                  <Link href="/love-tools/toxic-relationship-test" className="text-sm px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-[#C6A969] hover:border-[#C6A969]/30 transition-all">
                    Toxic Relationship Test
                  </Link>
                  <Link href="/love-tools/soulmate-calculator" className="text-sm px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-[#C6A969] hover:border-[#C6A969]/30 transition-all">
                    Soulmate Calculator
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      <SectionDivider />

      {/* ===== WHAT IS ATTACHMENT THEORY ===== */}
      <WhatIsAttachmentTheory />

      <SectionDivider />

      {/* ===== ATTACHMENT STYLE OVERVIEW ===== */}
      <section id="attachment-overview">
        <AttachmentStyleOverview />
      </section>

      <SectionDivider />

      {/* ===== START QUIZ STICKY CTA ===== */}
      <section className="relative py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2
              className="text-3xl md:text-4xl font-bold text-white mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Ready to Discover Your{" "}
              <span className="text-[#C6A969]">Attachment Style</span>?
            </h2>
            <p className="text-gray-400 mb-8 max-w-lg mx-auto">
              Take our free 5-minute assessment and get instant insights into your
              relationship patterns.
            </p>
            <button
              onClick={() => {
                setQuizStarted(true);
                setTimeout(() => quizRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
              }}
              className="px-10 py-4 bg-[#C6A969] text-[#0F172A] font-semibold rounded-xl hover:shadow-lg hover:shadow-[#C6A969]/25 hover:scale-105 transition-all duration-300"
            >
              Start Free Test
            </button>
          </motion.div>
        </div>
      </section>

      <SectionDivider />

      {/* ===== FAQ ===== */}
      <FAQ />

      <SectionDivider />

      {/* ===== COMPARE STYLES SECTION ===== */}
      <section className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center mb-16"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Compare Attachment{" "}
            <span className="text-[#C6A969]">Styles</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/attachment-style/secure" className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all text-center group">
              <span className="text-[#C6A969] font-medium group-hover:text-white transition-colors">Secure vs Anxious</span>
              <ChevronRight className="w-4 h-4 text-[#C6A969] mx-auto mt-2 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
            <Link href="/attachment-style/secure" className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all text-center group">
              <span className="text-[#C6A969] font-medium group-hover:text-white transition-colors">Secure vs Avoidant</span>
              <ChevronRight className="w-4 h-4 text-[#C6A969] mx-auto mt-2 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
            <Link href="/attachment-style/anxious" className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all text-center group">
              <span className="text-[#C6A969] font-medium group-hover:text-white transition-colors">Anxious vs Avoidant</span>
              <ChevronRight className="w-4 h-4 text-[#C6A969] mx-auto mt-2 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}