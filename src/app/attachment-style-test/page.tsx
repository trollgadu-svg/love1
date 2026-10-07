"use client";

import { useState, useRef, useEffect, useCallback, useMemo, memo } from "react";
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
  Award,
  Quote,
  Brain,
  Compass,
  Lightbulb,
  HeartHandshake,
  Feather,
  Telescope,
  Route,
  Smile,
  BookOpen,
  HelpCircle,
  ArrowUpRight,
  Download,
  ThumbsUp,
  Layers,
  Music,
  Phone,
  Coffee,
  Moon,
  Sun,
  Cloud,
  Wind,
  Droplets,
  Flame,
  Leaf,
  Library,
  Pen,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

/* ===== PREMIUM DESIGN SYSTEM ===== */
const gold = "#C6A969";
const goldLight = "#D8B87C";
const goldPale = "#E8D2A8";
const goldBorder = "rgba(198,169,105,0.15)";
const goldBorderLight = "rgba(255,221,180,0.45)";
const textPrimary = "#0F172A";
const textSecondary = "#334155";
const textMuted = "#64748B";

/* Section backgrounds - alternating luxury palette */
const sectionBg = [
  "bg-[#FFFFFF]",       // 0 Hero
  "bg-[#FFFDFC]",       // 1 Benefits
  "bg-[#FFF9F6]",       // 2 Quiz
  "bg-[#FFF5F0]",       // 3 Overview
  "bg-[#FFF3EA]",       // 4 Examples
  "bg-[#FDF7F2]",       // 5 Improve
  "bg-[#FFFFFF]",       // 6 Experts
  "bg-[#FFFDFC]",       // 7 What Is
  "bg-[#FFF9F6]",       // 8 Compare
  "bg-[#FFF5F0]",       // 9 FAQ
  "bg-[#FFF3EA]",       // 10 Tools
  "bg-[#FDF7F2]",       // 11 Articles
  "bg-[#FFFFFF]",       // 12 CTA
];

/* Premium shadows */
const shadowSm = "0 4px 12px rgba(15,23,42,0.04)";
const shadowMd = "0 10px 30px rgba(15,23,42,0.05)";
const shadowLg = "0 20px 60px rgba(198,169,105,0.08)";
const shadowXl = "0 40px 100px rgba(198,169,105,0.06)";
const shadowGold = "0 8px 32px rgba(198,169,105,0.15)";

/* Card radius hierarchy */
const radiusPrimary = "rounded-[28px]";
const radiusSecondary = "rounded-[20px]";
const radiusTertiary = "rounded-[16px]";
const radiusSm = "rounded-[12px]";

/* Typography classes */
const headingSerif = "font-['Playfair_Display',_Georgia,_serif]";
const headingSans = "font-['Inter',_system-ui,_sans-serif]";
const bodySans = "font-['Inter',_system-ui,_sans-serif]";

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
  { id: 1, text: "I trust people easily.", dimension: "secure" },
  { id: 2, text: "I feel comfortable expressing emotions.", dimension: "secure" },
  { id: 3, text: "I can depend on others.", dimension: "secure" },
  { id: 4, text: "I enjoy close relationships.", dimension: "secure" },
  { id: 5, text: "I communicate openly.", dimension: "secure" },
  { id: 6, text: "I handle conflict calmly.", dimension: "secure" },
  { id: 7, text: "I worry people will leave me.", dimension: "anxious" },
  { id: 8, text: "I need constant reassurance.", dimension: "anxious" },
  { id: 9, text: "I fear rejection.", dimension: "anxious" },
  { id: 10, text: "I overthink texts and messages.", dimension: "anxious" },
  { id: 11, text: "I feel insecure when someone pulls away.", dimension: "anxious" },
  { id: 12, text: "I become attached quickly.", dimension: "anxious" },
  { id: 13, text: "I prefer handling problems alone.", dimension: "avoidant" },
  { id: 14, text: "I dislike relying on others.", dimension: "avoidant" },
  { id: 15, text: "Emotional conversations make me uncomfortable.", dimension: "avoidant" },
  { id: 16, text: "I value independence over closeness.", dimension: "avoidant" },
  { id: 17, text: "I keep people at a distance.", dimension: "avoidant" },
  { id: 18, text: "I avoid vulnerability.", dimension: "avoidant" },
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
  { label: string; color: string; gradient: string; icon: string; description: string; emoji: string; strengths: string[]; growthAreas: string[] }
> = {
  secure: {
    label: "Secure Attachment",
    color: "#34d399",
    gradient: "from-emerald-500/20 to-teal-500/10",
    icon: "🛡️",
    description: "Healthy relationships. Comfortable with intimacy.",
    emoji: "🛡️",
    strengths: ["Trusts easily", "Communicates openly", "Handles conflict calmly", "Comfortable with closeness", "Emotionally regulated"],
    growthAreas: ["Setting boundaries", "Recognizing unhealthy patterns", "Supporting partners with insecure styles"],
  },
  anxious: {
    label: "Anxious Attachment",
    color: "#f472b6",
    gradient: "from-pink-500/20 to-rose-500/10",
    icon: "💗",
    description: "Needs reassurance. Fear of abandonment.",
    emoji: "💗",
    strengths: ["Highly empathetic", "Deep emotional capacity", "Attuned to partners", "Committed and loyal"],
    growthAreas: ["Self-soothing", "Reducing reassurance-seeking", "Building independence", "Managing relationship anxiety"],
  },
  avoidant: {
    label: "Avoidant Attachment",
    color: "#60a5fa",
    gradient: "from-blue-500/20 to-indigo-500/10",
    icon: "🔷",
    description: "Values independence. Avoids emotional vulnerability.",
    emoji: "🔷",
    strengths: ["Self-reliant", "Calm under pressure", "Clear boundaries", "Independent thinking"],
    growthAreas: ["Opening up emotionally", "Asking for help", "Staying during conflict", "Embracing vulnerability"],
  },
  "fearful-avoidant": {
    label: "Fearful Avoidant",
    color: "#a78bfa",
    gradient: "from-violet-500/20 to-purple-500/10",
    icon: "🔮",
    description: "Wants closeness. Fears getting hurt.",
    emoji: "🔮",
    strengths: ["Self-aware", "Deeply caring", "Desires genuine connection", "Survivor mindset"],
    growthAreas: ["Healing trust wounds", "Consistency in relationships", "Managing push-pull patterns", "Feeling safe with intimacy"],
  },
};

/* ---------- EXPERT DATA ---------- */
const EXPERT_INSIGHTS = [
  {
    name: "Dr. Amir Levine",
    credential: "Psychiatrist & Author of 'Attached'",
    quote: "Attachment styles are not diagnoses—they are patterns of thinking, feeling, and behaving in relationships that can be understood and changed with awareness and effort.",
    link: "https://www.attachedthebook.com/",
  },
  {
    name: "Dr. Stan Tatkin",
    credential: "Psychotherapist & Creator of PACT",
    quote: "A secure functioning relationship is one where partners are each other's go-to person for protection, comfort, and regulation of emotions.",
    link: "https://www.thepactinstitute.com/",
  },
];

/* ---------- RELATIONSHIP EXAMPLES ---------- */
const RELATIONSHIP_EXAMPLES = [
  {
    title: "Secure + Anxious",
    description: "The secure partner provides consistent reassurance while the anxious partner learns to self-soothe. With patience, this pairing can build deep trust.",
    dynamic: "Anxious partner may seek more reassurance; secure partner offers stability without judgment.",
    advice: "Set regular check-in times. The secure partner can proactively offer reassurance before it's asked for.",
  },
  {
    title: "Secure + Avoidant",
    description: "The secure partner respects the avoidant's need for space while gently encouraging emotional expression. Avoidant partners feel safe enough to gradually open up.",
    dynamic: "Avoidant partner may withdraw; secure partner gives space without abandoning the connection.",
    advice: "Communicate needs clearly. The avoidant partner benefits from scheduled alone time that doesn't feel like rejection.",
  },
  {
    title: "Anxious + Avoidant",
    description: "This classic 'pursuer-distancer' dynamic can be challenging but transformative. The anxious partner pursues closeness while the avoidant partner pulls away.",
    dynamic: "A push-pull cycle can form where one chases and the other retreats, intensifying both partners' insecurities.",
    advice: "Both partners must recognize the pattern. Couples therapy or attachment-focused work can help break the cycle.",
  },
  {
    title: "Fearful-Avoidant + Any",
    description: "Partners of fearful-avoidant individuals need patience and consistency. The key is creating safety without pressure.",
    dynamic: "Fearful-avoidant partners may alternate between intense closeness and sudden withdrawal as their fears surface.",
    advice: "Slow and steady wins the race. Consistency and predictability help the fearful-avoidant partner feel safe.",
  },
];

/* ---------- IMPROVEMENT TIPS ---------- */
const IMPROVEMENT_TIPS: {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  action: string;
}[] = [
  {
    title: "Self-Awareness",
    icon: Brain,
    description: "Notice your attachment patterns without judgment. Track your reactions, triggers, and habitual responses in relationships.",
    action: "Keep a relationship journal for 30 days noting moments of anxiety, withdrawal, or security.",
  },
  {
    title: "Healing Relationships",
    icon: HeartHandshake,
    description: "Relationships with securely attached partners can naturally shift your attachment patterns. Seek friendships and partnerships that feel safe and consistent.",
    action: "Spend time with people who communicate clearly, respect boundaries, and show up consistently.",
  },
  {
    title: "Therapeutic Support",
    icon: Compass,
    description: "Attachment-Based Therapy, Emotionally Focused Therapy (EFT), and Internal Family Systems (IFS) are specifically designed to heal attachment wounds.",
    action: "Research therapists who specialize in attachment theory or EFT in your area.",
  },
  {
    title: "Mindfulness Practice",
    icon: Feather,
    description: "Mindfulness helps you pause between trigger and reaction. This gap is where choice lives—and where new attachment patterns can form.",
    action: "Practice 5 minutes of daily mindfulness focusing on physical sensations of safety and grounding.",
  },
  {
    title: "Communication Skills",
    icon: MessageCircle,
    description: "Learn to express needs directly rather than through protest behaviors or withdrawal. 'I feel...' statements build bridges.",
    action: "Practice using 'I feel... when you... because I need...' communication framework daily.",
  },
  {
    title: "Inner Child Work",
    icon: Lightbulb,
    description: "Many attachment patterns formed in childhood. Connecting with your younger self can unlock deep healing and reprogram old survival strategies.",
    action: "Try visualizing your inner child and offering them the reassurance you needed then.",
  },
];

/* ---------- FAQ DATA (25 Questions) ---------- */
const FAQ_DATA = [
  {
    q: "What is attachment theory?",
    a: "Attachment theory, developed by British psychologist John Bowlby in the mid-20th century, explains how our early bonds with caregivers shape our patterns of relating throughout life. Later expanded by Mary Ainsworth's 'Strange Situation' studies, it identifies four main attachment styles: Secure, Anxious, Avoidant, and Fearful-Avoidant. These patterns influence how we trust, communicate, handle conflict, and experience intimacy in adult relationships.",
  },
  {
    q: "How accurate is this attachment style test?",
    a: "This test is inspired by established attachment theory research, including the Experiences in Close Relationships (ECR) framework. It provides valuable insights into your relationship patterns and tendencies. However, it is not a clinical diagnostic tool—think of it as a self-reflection instrument to help you understand your attachment landscape. For a clinical assessment, consult a therapist trained in attachment theory.",
  },
  {
    q: "Can attachment styles change over time?",
    a: "Yes, attachment styles are not fixed. While our early attachment patterns are influential, research shows they can change through self-awareness, healing relationships, therapy, and intentional personal growth. With consistent effort, many people shift from insecure to more secure patterns. This process typically takes months to years and is supported by secure relationships, attachment-focused therapy, and mindfulness practices.",
  },
  {
    q: "Which attachment style is the healthiest?",
    a: "Secure attachment is widely considered the most relationship-promoting style. Securely attached individuals tend to have trusting, stable relationships with effective communication and emotional intimacy. However, every style has strengths—anxiously attached people are deeply empathetic, avoidantly attached people are self-reliant, and fearful-avoidant individuals often have profound self-awareness. The goal isn't to be 'perfect' but to move toward security.",
  },
  {
    q: "Is anxious attachment a bad thing?",
    a: "Not at all. Anxious attachment is a learned pattern that once served as a survival strategy. People with anxious attachment often possess remarkable emotional depth, empathy, and attunement to others. The challenge is managing the fear of abandonment and need for reassurance—not erasing your capacity for deep connection. With awareness, anxious attachment can transform into secure, passionate partnership.",
  },
  {
    q: "What causes avoidant attachment?",
    a: "Avoidant attachment typically develops when caregivers are emotionally distant, dismissive, overly critical, or conditional in their love. As children, these individuals learned that relying on others was unsafe or disappointing, so they became self-sufficient. In adulthood, this manifests as discomfort with emotional closeness, valuing independence, and pulling away when relationships feel too intimate. It's a protective strategy, not a character flaw.",
  },
  {
    q: "What is fearful-avoidant (disorganized) attachment?",
    a: "Fearful-avoidant attachment, sometimes called disorganized attachment, combines elements of both anxious and avoidant patterns. People with this style deeply crave intimacy but are terrified of it—they want closeness but fear getting hurt. This creates a painful push-pull dynamic where they may pursue connection intensely, then suddenly withdraw. This pattern often stems from childhood experiences involving trauma, inconsistency, or fear from caregivers.",
  },
  {
    q: "Can therapy improve my attachment style?",
    a: "Yes, therapy is one of the most effective ways to heal attachment wounds and develop more secure patterns. Emotionally Focused Therapy (EFT) is specifically designed for attachment repair in couples. Internal Family Systems (IFS) helps heal attachment-related parts. Attachment-Based Therapy, Schema Therapy, and somatic approaches like Sensorimotor Psychotherapy also show strong results. Look for a therapist trained in attachment theory.",
  },
  {
    q: "How does attachment style affect dating?",
    a: "Attachment style profoundly shapes dating—who you're attracted to, how you communicate interest, your comfort with vulnerability, how you handle rejection, and how you navigate the early stages of relationship formation. Understanding your attachment style can help you date more consciously, choose partners who align with your growth, and avoid repeating painful patterns. It's one of the most transformative insights for singles.",
  },
  {
    q: "Can two people with insecure attachment have a healthy relationship?",
    a: "Absolutely. Two people with insecure attachment can build a healthy, loving relationship if both are committed to self-awareness and growth. The key is mutual understanding, clear communication, and a willingness to heal together. Many couples find that understanding attachment theory transforms their dynamic from conflict to compassion. Couples therapy can be especially helpful for navigating these patterns.",
  },
  {
    q: "What does secure attachment look like in a relationship?",
    a: "Securely attached partners communicate openly, handle conflict constructively, seek comfort from each other during stress, and maintain their own identity while being close. They don't fear abandonment or suffocation. They can be independent together—each partner has a full life, and they choose to share it. They trust that their partner will be there for them and that disagreements don't threaten the relationship.",
  },
  {
    q: "How do I know if I have secure attachment?",
    a: "Signs of secure attachment include: trusting your partner easily, feeling comfortable being vulnerable, handling disagreements without extreme reactions, being able to be alone without anxiety, believing you deserve love, choosing partners who treat you well, and bouncing back from relationship stress. If you generally feel safe in relationships and can both give and receive love freely, you likely lean secure.",
  },
  {
    q: "How does attachment style affect communication?",
    a: "Attachment style influences every aspect of communication. Securely attached partners express needs directly and listen empathetically. Anxiously attached individuals may use protest behaviors (text bombing, guilt-tripping) or become hypervigilant to tone. Avoidantly attached people may shut down, stonewall, or dismiss emotions. Fearful-avoidant individuals can cycle between both extremes. Understanding your attachment communication patterns is the first step to improving them.",
  },
  {
    q: "What is the difference between attachment style and love language?",
    a: "Attachment style describes your core relationship patterns—how you connect, trust, and handle intimacy. Love languages (words of affirmation, acts of service, receiving gifts, quality time, physical touch) describe how you prefer to give and receive love. Your attachment style influences HOW you express love languages. For example, an anxiously attached person might seek constant words of affirmation, while an avoidant person might prefer acts of service.",
  },
  {
    q: "Can attachment styles change through a relationship?",
    a: "Yes, relationships themselves can be healing. Being in a consistently loving, secure partnership can gradually shift your attachment patterns toward security. This is called 'earned secure attachment.' A patient, attuned partner provides a 'safe base' from which you can explore new ways of relating. However, this works best when both partners are aware of attachment dynamics and committed to growth.",
  },
  {
    q: "How does childhood trauma affect attachment style?",
    a: "Childhood trauma—including abuse, neglect, loss, or inconsistent caregiving—significantly impacts attachment formation. Trauma can create a fearful-avoidant pattern where the child both needs and fears the caregiver. In adulthood, this often manifests as difficulty trusting, hypervigilance in relationships, fear of intimacy, and emotional dysregulation. Trauma-informed therapy can be profoundly helpful in healing these deep wounds.",
  },
  {
    q: "What is the best attachment style for marriage?",
    a: "While secure attachment creates the smoothest foundation for marriage, many happy marriages involve partners with different attachment styles. What matters most is both partners' willingness to understand each other's patterns, communicate compassionately about needs, and grow together. A securely attached partner can help an insecure partner feel safer over time. Mutual respect, trust, and commitment matter more than matching styles.",
  },
  {
    q: "How do I date someone with anxious attachment?",
    a: "Be consistent, reliable, and clear in your communication. Reassure them without being asked. Respond to texts in a reasonable timeframe. Avoid the push-pull games that trigger their anxiety. Be patient with their need for closeness—it comes from a real place of caring deeply. Encourage their independence gently, and celebrate their strengths in emotional attunement. Set boundaries with compassion, not criticism.",
  },
  {
    q: "How do I date someone with avoidant attachment?",
    a: "Respect their need for space and independence—it's not a rejection of you. Communicate clearly without pressure. Avoid emotional demands or ultimatums. Build trust slowly through consistency rather than intensity. Don't take their withdrawal personally. Let them initiate closeness at their pace. Encourage vulnerability by being a safe, non-judgmental presence. Celebrate their strengths in loyalty and calmness.",
  },
  {
    q: "How do I heal fearful-avoidant attachment?",
    a: "Healing fearful-avoidant attachment involves: 1) Understanding your pattern without shame, 2) Finding a therapist trained in attachment or trauma, 3) Building relationships slowly with safe, consistent people, 4) Learning to self-regulate when fears arise, 5) Practicing vulnerability in small doses, 6) Healing the underlying trauma or wounding. It's a journey, not a quick fix—but transformation is absolutely possible.",
  },
  {
    q: "Does attachment style affect parenting?",
    a: "Yes, attachment styles often transmit across generations. A securely attached parent is more likely to be attuned, responsive, and emotionally available to their child. Insecure attachment patterns can lead to inconsistent, overprotective, or distant parenting. However, this cycle can be broken—self-aware parents who heal their own attachment wounds can give their children the secure foundation they may not have had.",
  },
  {
    q: "What are protest behaviors in attachment theory?",
    a: "Protest behaviors are actions aimed at reconnecting with a partner when feeling disconnected or abandoned. Common examples include: calling or texting repeatedly, checking social media obsessively, sulking or giving silent treatment, acting out to get a reaction, making the partner jealous, or threatening to leave. These behaviors are driven by attachment anxiety and often push partners further away. Recognizing them is the first step to choosing differently.",
  },
  {
    q: "Can you have different attachment styles in different relationships?",
    a: "While you have a dominant attachment style, it can vary somewhat across relationships. You might feel more secure with one partner and more anxious or avoidant with another—this is called 'attachment variability.' Context matters: a secure relationship can bring out your security, while a triggering partner can activate your insecurity. This is good news—it means healing is possible in the right relational environment.",
  },
  {
    q: "How long does it take to change attachment style?",
    a: "Attachment change is a gradual process, not an overnight switch. With consistent effort—therapy, self-reflection, secure relationships—many people notice shifts within 6-12 months. Significant transformation typically takes 1-3 years of intentional work. The journey isn't linear; there will be setbacks. Each time you choose a secure response instead of an old pattern, you strengthen new neural pathways. Be patient and compassionate with yourself.",
  },
  {
    q: "What if my partner refuses to work on their attachment issues?",
    a: "You cannot force someone to heal. Focus on your own growth and how you show up in the relationship. Set clear boundaries about what you need and what you'll accept. Consider couples therapy if your partner is willing. If not, you may need to evaluate whether the relationship can meet your needs for security and connection. Sometimes the most loving choice is to leave—and that can be a catalyst for change.",
  },
];

/* ---------- SCHEMA MARKUP ---------- */
function AllSchemaMarkup() {
  const quizSchema = {
    "@context": "https://schema.org",
    "@type": "Quiz",
    name: "Attachment Style Test",
    description: "Free attachment style test to discover if you are Secure, Anxious, Avoidant, or Fearful-Avoidant. Based on attachment theory.",
    url: "https://www.myloveverse.com/attachment-style-test",
    keywords: "attachment style test, attachment theory quiz, relationship quiz, secure attachment, anxious attachment",
    educationalAlignment: {
      "@type": "AlignmentObject",
      alignmentType: "educationalSubject",
      targetName: "Attachment Theory",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_DATA.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" },
      { "@type": "ListItem", position: 2, name: "Love Tools", item: "https://www.myloveverse.com/love-tools" },
      { "@type": "ListItem", position: 3, name: "Attachment Style Test", item: "https://www.myloveverse.com/attachment-style-test" },
    ],
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "LoveVerse",
    url: "https://www.myloveverse.com",
    logo: "https://www.myloveverse.com/logo.png",
    description: "Relationship tools, quizzes, and advice for couples.",
    sameAs: [
      "https://www.instagram.com/myloveverse",
      "https://www.facebook.com/myloveverse",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "LoveVerse",
    url: "https://www.myloveverse.com",
    description: "Free relationship quizzes, attachment style tests, and dating advice.",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://www.myloveverse.com/search?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Attachment Style Test | LoveVerse",
    description: "Take our free Attachment Style Test and discover your Secure, Anxious, Avoidant, or Fearful-Avoidant attachment style with instant results.",
    url: "https://www.myloveverse.com/attachment-style-test",
    breadcrumb: { "@id": "https://www.myloveverse.com/attachment-style-test#breadcrumb" },
    primaryImageOfPage: "https://www.myloveverse.com/og/attachment-style-test.jpg",
    about: {
      "@type": "Thing",
      name: "Attachment Theory",
      description: "A psychological framework explaining how early relationships shape adult relationship patterns.",
    },
    audience: {
      "@type": "Audience",
      audienceType: "Adults seeking relationship understanding",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(quizSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
    </>
  );
}

/* ---------- COMPONENTS ---------- */

/** Decorative background blobs */
const DecorativeBackground = memo(function DecorativeBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Large radial gradients */}
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(198,169,105,0.08)_0%,transparent_70%)]" />
      <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(198,169,105,0.06)_0%,transparent_70%)]" />
      <div className="absolute top-1/3 left-1/2 w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(216,184,124,0.05)_0%,transparent_70%)]" />
      {/* Decorative golden circles */}
      <div className="absolute top-[15%] right-[10%] w-2 h-2 rounded-full bg-[#C6A969]/20" />
      <div className="absolute top-[25%] left-[8%] w-3 h-3 rounded-full bg-[#D8B87C]/15" />
      <div className="absolute bottom-[20%] right-[15%] w-2.5 h-2.5 rounded-full bg-[#C6A969]/15" />
      <div className="absolute bottom-[30%] left-[12%] w-1.5 h-1.5 rounded-full bg-[#E8D2A8]/20" />
      <div className="absolute top-[60%] right-[5%] w-4 h-4 rounded-full bg-[#C6A969]/10" />
    </div>
  );
});

/** Floating particles background */
const ParticleBackground = memo(function ParticleBackground() {
  const particles = useMemo(
    () =>
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        left: `${(i * 7) % 100}%`,
        top: `${(i * 13) % 100}%`,
        duration: 3 + (i % 5),
        delay: (i % 7) * 0.6,
      })),
    []
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-1 h-1 rounded-full bg-[#C6A969]/20"
          style={{
            left: particle.left,
            top: particle.top,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0, 0.6, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
});

/** Floating premium card for the hero visual */
const FloatingPremiumCard = memo(function FloatingPremiumCard({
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
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ x, y, rotate }}
      className="absolute backdrop-blur-xl bg-white/90 border border-[rgba(255,221,180,0.45)] rounded-2xl p-3 sm:p-5 shadow-[0_20px_60px_rgba(198,169,105,0.08)] hidden sm:block"
    >
      {children}
    </motion.div>
  );
});

/** Relationship Wheel (Animated) - Premium redesign */
const RelationshipWheel = memo(function RelationshipWheel({ result }: { result?: AttachmentType }) {
  const segments: { label: string; color: string; angle: number; type: AttachmentType }[] = [
    { label: "Secure", color: "#34d399", angle: 0, type: "secure" },
    { label: "Anxious", color: "#f472b6", angle: 90, type: "anxious" },
    { label: "Avoidant", color: "#60a5fa", angle: 180, type: "avoidant" },
    { label: "Fearful-\nAvoidant", color: "#a78bfa", angle: 270, type: "fearful-avoidant" },
  ];

  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => (prev + 0.3) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const isHighlighted = (type: AttachmentType) => result === type;

  return (
    <div className="relative w-40 h-40 sm:w-48 sm:h-48 lg:w-64 lg:h-64 mx-auto">
      {/* Glow effect behind wheel */}
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(198,169,105,0.12)_0%,transparent_70%)] scale-125" />
      <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-[0_0_30px_rgba(198,169,105,0.1)]">
        <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(198,169,105,0.1)" strokeWidth="2" />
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
                fill={highlighted ? seg.color : `${seg.color}30`}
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
        <circle cx="100" cy="100" r="25" fill="#0F172A" stroke="rgba(198,169,105,0.3)" strokeWidth="2" />
        <text x="100" y="100" textAnchor="middle" dominantBaseline="middle" fill="#C6A969" fontSize="16" fontWeight="700">
          You
        </text>
      </svg>
    </div>
  );
});

/** Premium Progress Ring */
const ProgressRing = memo(function ProgressRing({ progress }: { progress: number }) {
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (progress / 100) * circumference;
  return (
    <div className="relative w-16 h-16 sm:w-20 sm:h-20">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
        <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(198,169,105,0.1)" strokeWidth="6" />
        <circle
          cx="60" cy="60" r="54" fill="none" stroke="#C6A969" strokeWidth="6" strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={offset}
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xs sm:text-sm font-bold text-[#C6A969]">{Math.round(progress)}%</span>
      </div>
    </div>
  );
});

/** Premium Trust Badge */
const TrustBadge = memo(function TrustBadge({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -2 }}
      className="flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white/90 backdrop-blur-sm border border-[rgba(255,221,180,0.45)] shadow-[0_4px_12px_rgba(15,23,42,0.04)]"
    >
      <span className="text-[#C6A969] shrink-0">{icon}</span>
      <span className="text-xs sm:text-sm text-[#64748B] whitespace-nowrap font-medium">{text}</span>
    </motion.div>
  );
});

/** Premium Section Heading */
const SectionHeading = memo(function SectionHeading({ children, subtitle }: { children: React.ReactNode; subtitle?: string }) {
  return (
    <div className="text-center mb-12 sm:mb-20">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`text-3xl sm:text-4xl md:text-[42px] font-bold text-[#0F172A] leading-tight ${headingSerif}`}
      >
        {children}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-5 text-[#64748B] max-w-2xl mx-auto text-base sm:text-lg leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
});

/* ---------- SECTION: Quick Benefits ---------- */
const QuickBenefits = memo(function QuickBenefits() {
  const benefits: {
    icon: React.ComponentType<{ className?: string }>;
    label: string;
    desc: string;
  }[] = [
    { icon: BarChart3, label: "24 Questions", desc: "Comprehensive assessment" },
    { icon: Clock, label: "5 Minutes", desc: "Quick to complete" },
    { icon: Zap, label: "Instant Results", desc: "Immediate insights" },
    { icon: Award, label: "100% Free", desc: "No cost, no signup" },
    { icon: Shield, label: "Research-Based", desc: "Attachment theory" },
    { icon: Users, label: "Relationship Insights", desc: "Dating & partnership" },
  ];

  return (
    <section className="relative py-16 sm:py-20 px-4 overflow-hidden" aria-label="Benefits">
      <DecorativeBackground />
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 sm:gap-5">
          {benefits.map((b, i) => (
            <motion.div
              key={b.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white/80 backdrop-blur-sm border border-[rgba(255,221,180,0.45)] rounded-[20px] p-5 sm:p-6 text-center hover:bg-white/95 hover:shadow-[0_20px_60px_rgba(198,169,105,0.08)] transition-all duration-500 group"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#C6A969]/10 to-[#D8B87C]/10 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-500">
                <b.icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#C6A969]" />
              </div>
              <div className="font-semibold text-sm sm:text-base text-[#0F172A]">{b.label}</div>
              <div className="text-xs sm:text-sm mt-1 text-[#64748B]">{b.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

/* ---------- SECTION: What Is Attachment Theory? ---------- */
const WhatIsAttachmentTheory = memo(function WhatIsAttachmentTheory() {
  return (
    <section className="relative py-20 sm:py-28 px-4 overflow-hidden" aria-labelledby="attachment-theory-title">
      <DecorativeBackground />
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeading>
          What Is <span className="text-[#C6A969]">Attachment Theory</span>?
        </SectionHeading>

        <div className="space-y-8 text-[#64748B] leading-relaxed">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white/90 backdrop-blur-sm border border-[rgba(255,221,180,0.45)] shadow-[0_20px_60px_rgba(198,169,105,0.06)] rounded-[28px] p-8 sm:p-10 lg:p-12"
          >
            <h3 className="text-xl sm:text-2xl font-semibold text-[#0F172A] mb-5 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#C6A969]/10 flex items-center justify-center">
                <BookHeart className="w-4 h-4 text-[#C6A969]" />
              </div>
              Origins of Attachment Theory
            </h3>
            <p className="text-base sm:text-lg leading-relaxed">Attachment theory was pioneered by British psychologist John Bowlby in the mid-20th century, who proposed that the bonds formed between infants and their primary caregivers have a profound impact on social, emotional, and cognitive development throughout life. Bowlby suggested that children are biologically predisposed to form attachments as a survival mechanism — staying close to a caregiver ensures protection, food, and safety.</p>
            <p className="mt-5 text-base sm:text-lg leading-relaxed">Later, psychologist Mary Ainsworth expanded on Bowlby&apos;s work through her famous &ldquo;Strange Situation&rdquo; experiment, which identified distinct patterns of attachment in children: secure, anxious-ambivalent, and avoidant. A fourth category — disorganized attachment (later called fearful-avoidant) — was added by researchers Main and Solomon. These foundational categories form the basis of adult attachment styles we recognize today.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white/90 backdrop-blur-sm border border-[rgba(255,221,180,0.45)] shadow-[0_20px_60px_rgba(198,169,105,0.06)] rounded-[28px] p-8 sm:p-10 lg:p-12"
          >
            <h3 className="text-xl sm:text-2xl font-semibold text-[#0F172A] mb-5 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#C6A969]/10 flex items-center justify-center">
                <Heart className="w-4 h-4 text-[#C6A969]" />
              </div>
              How Childhood Influences Attachment
            </h3>
            <p className="text-base sm:text-lg leading-relaxed">Our early interactions with caregivers create &ldquo;internal working models&rdquo; — mental blueprints for how relationships work. If a caregiver is consistently responsive and attuned, a child learns that others are trustworthy and that they are worthy of love. This lays the foundation for secure attachment.</p>
            <p className="mt-5 text-base sm:text-lg leading-relaxed">If a caregiver is inconsistent, distant, or frightening, a child may develop anxious, avoidant, or fearful patterns as adaptations. These patterns, while once protective, often persist into adulthood and influence how we approach intimate relationships, handle conflict, and regulate emotions with partners.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white/90 backdrop-blur-sm border border-[rgba(255,221,180,0.45)] shadow-[0_20px_60px_rgba(198,169,105,0.06)] rounded-[28px] p-8 sm:p-10 lg:p-12"
          >
            <h3 className="text-xl sm:text-2xl font-semibold text-[#0F172A] mb-5 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#C6A969]/10 flex items-center justify-center">
                <Users className="w-4 h-4 text-[#C6A969]" />
              </div>
              Attachment in Adult Relationships
            </h3>
            <p className="text-base sm:text-lg leading-relaxed">In adulthood, attachment styles manifest in romantic relationships, friendships, and even professional dynamics. Securely attached adults tend to have trusting, stable relationships characterized by effective communication and emotional intimacy. They are comfortable both with closeness and with independence.</p>
            <p className="mt-5 text-base sm:text-lg leading-relaxed">Anxiously attached adults often crave intimacy but fear abandonment, leading to behaviors like seeking constant reassurance, overanalyzing communication, and feeling insecure. Avoidantly attached adults prioritize self-sufficiency and may feel suffocated by emotional closeness, often withdrawing when relationships become too intimate. Fearful-avoidant individuals experience a painful push-pull dynamic — they desire connection but are terrified of getting hurt.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white/90 backdrop-blur-sm border border-[rgba(255,221,180,0.45)] shadow-[0_20px_60px_rgba(198,169,105,0.06)] rounded-[28px] p-8 sm:p-10 lg:p-12"
          >
            <h3 className="text-xl sm:text-2xl font-semibold text-[#0F172A] mb-5 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#C6A969]/10 flex items-center justify-center">
                <Shield className="w-4 h-4 text-[#C6A969]" />
              </div>
              Why Attachment Matters
            </h3>
            <p className="text-base sm:text-lg leading-relaxed">Understanding your attachment style is one of the most powerful tools for personal and relationship growth. It sheds light on why you react the way you do in relationships, why certain patterns keep repeating, and how to break free from cycles that no longer serve you. Attachment science offers a compassionate, non-judgmental framework for understanding yourself and your partner.</p>
            <p className="mt-5 text-base sm:text-lg leading-relaxed">Whether you&apos;re single, dating, or in a long-term partnership, knowing your attachment style can transform how you navigate love, conflict, and connection. It&apos;s not about labeling or limiting yourself — it&apos;s about gaining awareness that opens the door to healing, growth, and more fulfilling relationships.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
});

/* ---------- SECTION: Attachment Style Overview ---------- */
const AttachmentStyleOverview = memo(function AttachmentStyleOverview() {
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
      detailLink: "/attachment-style/secure",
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
      detailLink: "/attachment-style/anxious",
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
      detailLink: "/attachment-style/avoidant",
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
      detailLink: "/attachment-style/fearful-avoidant",
    },
  ];

  return (
    <section className="relative py-20 sm:py-28 px-4 overflow-hidden" aria-labelledby="overview-title">
      <DecorativeBackground />
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeading>
          Attachment Style <span className="text-[#C6A969]">Overview</span>
        </SectionHeading>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {styles.map((style, index) => (
            <motion.div
              key={style.type}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white/90 backdrop-blur-sm border border-[rgba(255,221,180,0.45)] shadow-[0_20px_60px_rgba(198,169,105,0.06)] rounded-[28px] p-8 sm:p-10 hover:shadow-[0_40px_100px_rgba(198,169,105,0.1)] hover:-translate-y-1 transition-all duration-500 cursor-default group"
            >
              <div className="flex items-start gap-5 mb-5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#C6A969]/10 to-[#D8B87C]/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-500">
                  <span className="text-2xl sm:text-3xl">{style.icon}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A]">{style.title}</h3>
                  <p className="text-sm sm:text-base mt-2 text-[#64748B] leading-relaxed">{style.description}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                {style.traits.map((trait) => (
                  <span key={trait} className="text-xs sm:text-sm px-3.5 py-1.5 rounded-full bg-[#FFF9F6] border border-[rgba(255,221,180,0.45)] text-[#64748B] font-medium">
                    {trait}
                  </span>
                ))}
              </div>
              <Link
                href={style.detailLink}
                className="mt-5 inline-flex items-center gap-1.5 text-sm text-[#C6A969] hover:text-[#D8B87C] transition-colors group/link font-medium"
              >
                Learn more <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

/* ---------- SECTION: Relationship Examples ---------- */
const RelationshipExamplesSection = memo(function RelationshipExamplesSection() {
  return (
    <section className="relative py-20 sm:py-28 px-4 overflow-hidden" aria-labelledby="examples-title">
      <DecorativeBackground />
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeading subtitle="How different attachment styles interact in romantic relationships">
          Attachment Style <span className="text-[#C6A969]">Relationship Dynamics</span>
        </SectionHeading>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {RELATIONSHIP_EXAMPLES.map((ex, i) => (
            <motion.div
              key={ex.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white/90 backdrop-blur-sm border border-[rgba(255,221,180,0.45)] shadow-[0_20px_60px_rgba(198,169,105,0.06)] rounded-[28px] p-8 sm:p-10 hover:shadow-[0_40px_100px_rgba(198,169,105,0.1)] transition-all duration-500"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] mb-4">{ex.title}</h3>
              <p className="text-base sm:text-lg text-[#64748B] leading-relaxed mb-6">{ex.description}</p>
              <div className="bg-[#FFF9F6] rounded-[16px] p-5 mb-4 border border-[rgba(255,221,180,0.45)]">
                <p className="text-xs font-semibold text-[#334155] mb-1.5 uppercase tracking-wider">Typical Dynamic:</p>
                <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">{ex.dynamic}</p>
              </div>
              <div className="bg-gradient-to-br from-[#FFF5F0] to-[#FFF3EA] border border-[rgba(198,169,105,0.15)] rounded-[16px] p-5">
                <p className="text-[#C6A969] text-xs font-semibold mb-1.5 uppercase tracking-wider">Advice:</p>
                <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">{ex.advice}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

/* ---------- SECTION: How to Improve Attachment Style ---------- */
const ImproveAttachmentSection = memo(function ImproveAttachmentSection() {
  return (
    <section className="relative py-20 sm:py-28 px-4 overflow-hidden" aria-labelledby="improve-title">
      <DecorativeBackground />
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeading subtitle="Practical steps to move toward a more secure attachment style">
          How to <span className="text-[#C6A969]">Improve</span> Your Attachment Style
        </SectionHeading>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {IMPROVEMENT_TIPS.map((tip, i) => (
            <motion.div
              key={tip.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white/90 backdrop-blur-sm border border-[rgba(255,221,180,0.45)] shadow-[0_20px_60px_rgba(198,169,105,0.06)] rounded-[28px] p-8 sm:p-10 hover:shadow-[0_40px_100px_rgba(198,169,105,0.1)] hover:-translate-y-1 transition-all duration-500 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#C6A969]/10 to-[#D8B87C]/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-500">
                <tip.icon className="w-6 h-6 text-[#C6A969]" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] mb-3">{tip.title}</h3>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed mb-6">{tip.description}</p>
              <div className="bg-gradient-to-br from-[#FFF5F0] to-[#FFF3EA] border border-[rgba(198,169,105,0.15)] rounded-[16px] p-5">
                <p className="text-[#C6A969] text-xs font-semibold mb-1.5 uppercase tracking-wider">Try This:</p>
                <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">{tip.action}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

/* ---------- SECTION: Expert Insights ---------- */
const ExpertInsightsSection = memo(function ExpertInsightsSection() {
  return (
    <section className="relative py-20 sm:py-28 px-4 overflow-hidden" aria-labelledby="expert-title">
      <DecorativeBackground />
      <div className="max-w-4xl mx-auto relative z-10">
        <SectionHeading subtitle="What leading attachment researchers and clinicians say">
          <span className="text-[#C6A969]">Expert</span> Insights
        </SectionHeading>

        <div className="space-y-8">
          {EXPERT_INSIGHTS.map((expert, i) => (
            <motion.div
              key={expert.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white/90 backdrop-blur-sm border border-[rgba(255,221,180,0.45)] shadow-[0_20px_60px_rgba(198,169,105,0.06)] rounded-[28px] p-8 sm:p-10 lg:p-12"
            >
              <Quote className="w-10 h-10 text-[#C6A969]/20 mb-5" />
              <blockquote className="italic text-lg sm:text-xl leading-relaxed mb-6 text-[#64748B]">
                &ldquo;{expert.quote}&rdquo;
              </blockquote>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-base sm:text-lg text-[#0F172A]">{expert.name}</p>
                  <p className="text-sm text-[#64748B] mt-0.5">{expert.credential}</p>
                </div>
                <a
                  href={expert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C6A969] hover:text-[#D8B87C] transition-colors text-sm font-medium flex items-center gap-1.5"
                >
                  Source <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <p className="text-sm text-[#64748B] leading-relaxed max-w-2xl mx-auto">
            <strong className="text-[#334155]">Educational Disclaimer:</strong> The content on this page is for informational and educational purposes only. It is not a substitute for professional psychological or medical advice, diagnosis, or treatment. Always seek the advice of a qualified mental health professional with any questions you may have.
          </p>
        </motion.div>
      </div>
    </section>
  );
});

/* ---------- SECTION: FAQ ---------- */
const FAQSection = memo(function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="relative py-20 sm:py-28 px-4 overflow-hidden" aria-labelledby="faq-title">
      <DecorativeBackground />
      <div className="max-w-4xl mx-auto relative z-10">
        <SectionHeading>
          Frequently Asked <span className="text-[#C6A969]">Questions</span>
        </SectionHeading>

        <div className="space-y-4" role="list">
          {FAQ_DATA.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.02, duration: 0.4 }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className={`w-full text-left bg-white/90 backdrop-blur-sm border border-[rgba(255,221,180,0.45)] shadow-[0_10px_30px_rgba(15,23,42,0.04)] rounded-[20px] p-5 sm:p-7 hover:shadow-[0_20px_60px_rgba(198,169,105,0.08)] hover:border-[rgba(198,169,105,0.3)] transition-all duration-300 ${
                  openIndex === i ? "shadow-[0_20px_60px_rgba(198,169,105,0.08)] border-[rgba(198,169,105,0.3)]" : ""
                }`}
                aria-expanded={openIndex === i}
                aria-controls={`faq-answer-${i}`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-semibold pr-4 text-base sm:text-lg text-[#0F172A] ${headingSans}`}>{faq.q}</span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                    openIndex === i ? "bg-[#C6A969] text-[#0F172A]" : "bg-[#FFF9F6] text-[#C6A969]"
                  }`}>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${
                        openIndex === i ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </div>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      id={`faq-answer-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="w-full h-px bg-gradient-to-r from-[rgba(198,169,105,0.2)] via-[rgba(198,169,105,0.1)] to-transparent mt-4 mb-4" />
                      <p className="text-[#64748B] leading-relaxed text-base sm:text-lg">{faq.a}</p>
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
});

/* ---------- SECTION: Related Tools ---------- */
const RelatedToolsSection = memo(function RelatedToolsSection() {
  const tools = [
    { href: "/love-tools/love-language-quiz", label: "Love Language Quiz", emoji: "💬" },
    { href: "/love-tools/relationship-compatibility-test", label: "Relationship Compatibility Test", emoji: "💞" },
    { href: "/love-tools/green-flag-test", label: "Green Flag Test", emoji: "✅" },
    { href: "/love-tools/red-flag-test", label: "Red Flag Test", emoji: "🚩" },
    { href: "/love-tools/toxic-relationship-test", label: "Toxic Relationship Test", emoji: "⚠️" },
    { href: "/love-tools/relationship-readiness-test", label: "Relationship Readiness Test", emoji: "🎯" },
    { href: "/love-tools/love-bombing-test", label: "Love Bombing Test", emoji: "💥" },
    { href: "/love-tools/soulmate-calculator", label: "Soulmate Calculator", emoji: "🔮" },
    { href: "/love-tools/marriage-compatibility-test", label: "Marriage Compatibility Test", emoji: "💍" },
    { href: "/love-tools/flirting-style-quiz", label: "Flirting Style Quiz", emoji: "😉" },
    { href: "/love-tools/crush-compatibility-test", label: "Crush Compatibility Test", emoji: "💕" },
    { href: "/love-tools/love-percentage-calculator", label: "Love Percentage Calculator", emoji: "📊" },
  ];

  return (
    <section className="relative py-20 sm:py-28 px-4 overflow-hidden" aria-labelledby="tools-title">
      <DecorativeBackground />
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeading subtitle="Continue your relationship growth journey with these free tools">
          Related <span className="text-[#C6A969]">Love Tools</span>
        </SectionHeading>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5">
          {tools.map((tool, i) => (
            <motion.div
              key={tool.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03, duration: 0.4 }}
            >
              <Link
                href={tool.href}
                className="flex flex-col items-center gap-3 bg-white/90 backdrop-blur-sm border border-[rgba(255,221,180,0.45)] shadow-[0_10px_30px_rgba(15,23,42,0.04)] rounded-[20px] p-5 sm:p-6 hover:shadow-[0_20px_60px_rgba(198,169,105,0.08)] hover:border-[rgba(198,169,105,0.3)] hover:-translate-y-0.5 transition-all duration-300 text-center group h-full"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C6A969]/10 to-[#D8B87C]/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <span className="text-lg sm:text-xl">{tool.emoji}</span>
                </div>
                <span className="text-xs sm:text-sm text-[#64748B] group-hover:text-[#C6A969] transition-colors leading-tight font-medium">{tool.label}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

/* ---------- SECTION: Related Articles ---------- */
const RelatedArticlesSection = memo(function RelatedArticlesSection() {
  const articles = [
    { href: "/relationship-advice/communication/how-to-communicate-better-in-a-relationship", label: "How to Communicate Better in a Relationship", category: "Communication" },
    { href: "/relationship-advice/trust/how-to-build-trust-in-a-relationship", label: "How to Build Trust in a Relationship", category: "Trust" },
    { href: "/relationship-advice/trust/relationship-anxiety", label: "Understanding Relationship Anxiety", category: "Anxiety" },
    { href: "/relationship-advice/dating-tips/how-to-talk-to-your-crush", label: "How to Talk to Your Crush", category: "Dating Advice" },
    { href: "/relationship-advice/breakups/how-to-get-over-a-breakup-complete-guide", label: "How to Get Over a Breakup", category: "Breakups" },
    { href: "/relationship-advice/emotional-intimacy/how-to-build-emotional-intimacy", label: "How to Build Emotional Intimacy", category: "Intimacy" },
    { href: "/relationship-advice/conflict-resolution/how-to-resolve-conflict", label: "How to Resolve Conflict in Relationships", category: "Conflict" },
    { href: "/relationship-advice/trust/how-to-stop-overthinking-in-a-relationship", label: "How to Stop Overthinking in Relationships", category: "Trust" },
    { href: "/relationship-advice/dating-tips/dating-tips-for-introverts", label: "Dating Tips for Introverts", category: "Dating Advice" },
    { href: "/relationship-advice/boundaries/healthy-relationship-boundaries", label: "Healthy Relationship Boundaries", category: "Boundaries" },
  ];

  return (
    <section className="relative py-20 sm:py-28 px-4 overflow-hidden" aria-labelledby="articles-title">
      <DecorativeBackground />
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeading subtitle="Deepen your understanding of relationships with these Editorial Guides">
          Related <span className="text-[#C6A969]">Articles</span>
        </SectionHeading>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {articles.map((article, i) => (
            <motion.div
              key={article.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03, duration: 0.4 }}
            >
              <Link
                href={article.href}
                className="flex items-center gap-4 bg-white/90 backdrop-blur-sm border border-[rgba(255,221,180,0.45)] shadow-[0_10px_30px_rgba(15,23,42,0.04)] rounded-[20px] p-5 sm:p-6 hover:shadow-[0_20px_60px_rgba(198,169,105,0.08)] hover:border-[rgba(198,169,105,0.3)] transition-all duration-300 group"
              >
                <div className="flex-1 min-w-0">
                  <span className="text-[11px] uppercase tracking-wider text-[#C6A969] font-semibold">{article.category}</span>
                  <p className="text-sm sm:text-base text-[#64748B] group-hover:text-[#C6A969] transition-colors truncate mt-1 font-medium">{article.label}</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-[#FFF9F6] flex items-center justify-center shrink-0 group-hover:bg-[#C6A969] group-hover:text-[#0F172A] transition-all duration-300">
                  <ArrowRight className="w-4 h-4 text-[#C6A969] group-hover:text-[#0F172A] transition-colors" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

/* ---------- FINAL CTA ---------- */
const FinalCTA = memo(function FinalCTA() {
  return (
    <section className="relative py-20 sm:py-28 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#C6A969]/5 to-transparent" />
      <DecorativeBackground />
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white/95 backdrop-blur-sm border border-[rgba(255,221,180,0.45)] shadow-[0_40px_100px_rgba(198,169,105,0.08)] rounded-[32px] p-10 sm:p-14 lg:p-16"
        >
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#C6A969]/10 to-[#D8B87C]/10 flex items-center justify-center mx-auto mb-6">
            <Heart className="w-8 h-8 sm:w-10 sm:h-10 text-[#C6A969]" />
          </div>
          <h2 className={`text-3xl sm:text-4xl md:text-[42px] font-bold text-[#0F172A] mb-5 leading-tight ${headingSerif}`}>
            Begin Your <span className="text-[#C6A969]">Relationship</span> Journey
          </h2>
          <p className="mb-8 max-w-lg mx-auto text-base sm:text-lg text-[#64748B] leading-relaxed">
            Understanding your attachment style is the first step toward healthier, more fulfilling relationships. Take the test above and discover your path to secure love.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/love-tools"
              className="group relative px-8 sm:px-10 py-3.5 sm:py-4 bg-gradient-to-r from-[#C6A969] to-[#D8B87C] text-[#0F172A] font-semibold rounded-[16px] overflow-hidden transition-all duration-300 hover:shadow-[0_8px_32px_rgba(198,169,105,0.3)] hover:scale-[1.02] text-sm sm:text-base"
            >
              <span className="relative z-10 flex items-center gap-2">
                Explore All Tools
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#D8B87C] to-[#E8D2A8] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
            <Link
              href="/relationship-advice"
              className="px-8 sm:px-10 py-3.5 sm:py-4 border-2 border-[rgba(198,169,105,0.2)] text-[#334155] font-semibold rounded-[16px] hover:bg-[#FFF9F6] hover:border-[rgba(198,169,105,0.4)] transition-all duration-300 text-sm sm:text-base"
            >
              Read Relationship Guides
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
});

/* ---------- MAIN PAGE ---------- */
export default function AttachmentStyleTestPage() {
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

  const maxScore = 30;

  const handleAnswer = useCallback((value: number) => {
    setAnswers((prev) => {
      const newAnswers = [...prev];
      newAnswers[currentQuestion] = value;
      return newAnswers;
    });

    if (currentQuestion < 23) {
      setCurrentQuestion((prev) => prev + 1);
      setProgress(((currentQuestion + 1) / 24) * 100);
    } else {
      // Calculate scores using the new answers
      setAnswers((currentAnswers) => {
        const calculateScores = () => {
          const s: ScoreBreakdown = { secure: 0, anxious: 0, avoidant: 0, "fearful-avoidant": 0 };
          currentAnswers.forEach((ans, idx) => {
            if (ans === -1) return;
            const q = QUESTIONS[idx];
            s[q.dimension] += ans;
          });
          return s;
        };

        const finalScores = calculateScores();
        setScores(finalScores);
        setQuizComplete(true);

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

        return currentAnswers;
      });
    }
  }, [currentQuestion]);

  const resetQuiz = useCallback(() => {
    setCurrentQuestion(0);
    setAnswers(new Array(24).fill(-1));
    setQuizStarted(false);
    setQuizComplete(false);
    setScores(null);
    setResult(null);
    setShowResult(false);
    setProgress(0);
    setAnimatedScores({ secure: 0, anxious: 0, avoidant: 0, "fearful-avoidant": 0 });
  }, []);

  const getScorePercent = useCallback((score: number) => Math.round((score / maxScore) * 100), []);

  const getResultURL = useCallback((type: AttachmentType) => {
    switch (type) {
      case "secure": return "/attachment-style/secure";
      case "anxious": return "/attachment-style/anxious";
      case "avoidant": return "/attachment-style/avoidant";
      case "fearful-avoidant": return "/attachment-style/fearful-avoidant";
    }
  }, []);

  /* Share */
  const shareResult = useCallback(async () => {
    if (!result || !scores) return;
    const text = `My Attachment Style: ${ATTACHMENT_INFO[result].label} (${getScorePercent(scores[result])}%)\n\nDiscover your attachment style → https://www.myloveverse.com/attachment-style-test`;
    try {
      await navigator.share({ title: "My Attachment Style", text });
    } catch {
      await navigator.clipboard.writeText(text);
    }
  }, [result, scores, getScorePercent]);

  /* Memoized current question data */
  const currentQuestionData = useMemo(() => QUESTIONS[currentQuestion], [currentQuestion]);
  const currentAnswer = useMemo(() => answers[currentQuestion], [answers, currentQuestion]);

  return (
    <>
      <AllSchemaMarkup />

      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-[90vh] sm:min-h-[85vh] flex items-center px-4 sm:px-6 lg:px-10 pt-24 pb-16 sm:pb-20 overflow-hidden bg-[#FFFFFF]" aria-label="Hero">
        {/* Animated background layers */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,247,237,0.95),_rgba(255,250,245,0.95)_42%,_rgba(254,243,231,0.97))]" />
        <div className="absolute top-0 left-1/4 w-[800px] h-[800px] rounded-full bg-[#f2cf9e]/25 blur-[150px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full bg-emerald-500/10 blur-[120px] animate-pulse" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/3 right-1/3 w-[400px] h-[400px] rounded-full bg-violet-500/10 blur-[100px] animate-pulse" style={{ animationDelay: "4s" }} />
        {/* Decorative gold circles */}
        <div className="absolute top-[20%] left-[5%] w-3 h-3 rounded-full bg-[#C6A969]/20" />
        <div className="absolute top-[40%] right-[8%] w-2 h-2 rounded-full bg-[#D8B87C]/15" />
        <div className="absolute bottom-[25%] left-[10%] w-4 h-4 rounded-full bg-[#C6A969]/10" />
        <ParticleBackground />

        <div className="relative z-10 max-w-6xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* LEFT: Typography */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#FFF5F0] to-[#FFF3EA] border border-[rgba(198,169,105,0.15)] text-[#C6A969] text-xs sm:text-sm font-semibold mb-5 sm:mb-7">
                  <Sparkles className="w-3.5 h-3.5" />
                  Based on Attachment Theory
                </div>

                <h1
                  className={`text-4xl sm:text-5xl md:text-6xl lg:text-[72px] font-bold text-[#0F172A] leading-[1.1] mb-6 sm:mb-8 ${headingSerif}`}
                >
                  Discover Your{" "}
                  <span className="text-[#C6A969]">Attachment</span>{" "}
                  Style
                </h1>
                <p className="text-lg sm:text-xl md:text-2xl text-[#64748B] max-w-xl mb-6 sm:mb-8 leading-relaxed">
                  Understand how you connect, love, trust, and build relationships through the lens of <strong className="text-[#334155]">attachment theory</strong>. Discover whether you lean toward <strong className="text-emerald-500">secure</strong>, <strong className="text-pink-500">anxious</strong>, <strong className="text-blue-500">avoidant</strong>, or <strong className="text-violet-500">fearful-avoidant</strong> attachment.
                </p>
              </motion.div>

              {/* Star rating */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex items-center gap-2 mb-6 sm:mb-8"
              >
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C6A969] text-[#C6A969]" />
                  ))}
                </div>
                <span className="text-sm sm:text-base text-[#64748B] font-medium">Trusted by couples</span>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap gap-4 sm:gap-5 mb-8 sm:mb-10"
              >
                <button
                  onClick={() => {
                    setQuizStarted(true);
                    setTimeout(() => quizRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
                  }}
                  className="group relative px-8 sm:px-10 py-3.5 sm:py-4 bg-gradient-to-r from-[#C6A969] to-[#D8B87C] text-[#0F172A] font-semibold rounded-[16px] overflow-hidden transition-all duration-300 hover:shadow-[0_8px_32px_rgba(198,169,105,0.3)] hover:scale-[1.02] text-sm sm:text-base"
                  aria-label="Start the attachment style test"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Start Free Test
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#D8B87C] to-[#E8D2A8] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
                <a
                  href="#attachment-overview"
                  className="px-8 sm:px-10 py-3.5 sm:py-4 border-2 border-[rgba(198,169,105,0.2)] text-[#334155] font-semibold rounded-[16px] hover:bg-[#FFF9F6] hover:border-[rgba(198,169,105,0.4)] transition-all duration-300 backdrop-blur-sm text-sm sm:text-base"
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

            {/* RIGHT: Relationship Wheel + Floating Cards */}
            <div className="relative h-[380px] sm:h-[450px] lg:h-[550px] hidden lg:block">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <RelationshipWheel />
              </motion.div>

              <FloatingPremiumCard delay={0.4} x={-80} y={-100} rotate={-5}>
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                    <Shield className="w-4 h-4 text-emerald-500" />
                  </div>
                  <span className="text-xs sm:text-sm text-[#334155] font-semibold">Secure</span>
                </div>
              </FloatingPremiumCard>

              <FloatingPremiumCard delay={0.6} x={100} y={-80} rotate={3}>
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 rounded-lg bg-pink-500/10 flex items-center justify-center">
                    <Heart className="w-4 h-4 text-pink-500" />
                  </div>
                  <span className="text-xs sm:text-sm text-[#334155] font-semibold">Anxious</span>
                </div>
              </FloatingPremiumCard>

              <FloatingPremiumCard delay={0.8} x={-100} y={100} rotate={-3}>
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
                    <Eye className="w-4 h-4 text-blue-500" />
                  </div>
                  <span className="text-xs sm:text-sm text-[#334155] font-semibold">Avoidant</span>
                </div>
              </FloatingPremiumCard>

              <FloatingPremiumCard delay={1.0} x={120} y={120} rotate={5}>
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 rounded-lg bg-violet-500/10 flex items-center justify-center">
                    <Gem className="w-4 h-4 text-violet-500" />
                  </div>
                  <span className="text-xs sm:text-sm text-[#334155] font-semibold">Fearful-Avoidant</span>
                </div>
              </FloatingPremiumCard>
            </div>
          </div>
        </div>
      </section>

      {/* ===== QUICK BENEFITS ===== */}
      <QuickBenefits />

      {/* ===== QUIZ SECTION ===== */}
      <section
        ref={quizRef}
        id="quiz-section"
        className="relative py-20 sm:py-28 px-4 overflow-hidden bg-[#FFF9F6]"
        aria-label="Attachment Style Quiz"
      >
        <div className="absolute inset-0 bg-[linear-gradient(135deg,_rgba(255,250,244,0.98),_rgba(255,244,231,0.96))]" />
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#FFF9F6] to-transparent" />
        <DecorativeBackground />

        <div className="relative z-10 max-w-3xl mx-auto">
          {!quizStarted && !quizComplete && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-center"
            >
              <h2
                className={`text-3xl sm:text-4xl md:text-[42px] font-bold text-[#0F172A] mb-5 leading-tight ${headingSerif}`}
              >
                Attachment Style{" "}
                <span className="text-[#C6A969]">Assessment</span>
              </h2>
              <p className="text-[#64748B] mb-8 max-w-xl mx-auto text-base sm:text-lg leading-relaxed">
                Answer 24 research-informed questions to discover your attachment style. Choose how much you agree with each statement on a scale of 1-5.
              </p>

              {/* Scale preview */}
              <div className="bg-white/90 backdrop-blur-sm border border-[rgba(255,221,180,0.45)] shadow-[0_20px_60px_rgba(198,169,105,0.06)] rounded-[28px] p-6 sm:p-8 mb-10 max-w-md mx-auto">
                <p className="text-sm sm:text-base text-[#64748B] mb-4 font-medium">Response Scale:</p>
                <div className="flex justify-between text-xs sm:text-sm text-[#64748B]">
                  <span>Strongly Disagree</span>
                  <span>Neutral</span>
                  <span>Strongly Agree</span>
                </div>
                <div className="flex gap-2 sm:gap-3 mt-3">
                  {[1, 2, 3, 4, 5].map((v) => (
                    <div key={v} className="flex-1">
                      <div className="h-2.5 rounded-full bg-[#FFF5F0] overflow-hidden">
                        <div className="h-full rounded-full bg-gradient-to-r from-[#C6A969] to-[#D8B87C]" style={{ width: `${v * 20}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setQuizStarted(true)}
                className="group relative px-10 sm:px-12 py-4 sm:py-5 bg-gradient-to-r from-[#C6A969] to-[#D8B87C] text-[#0F172A] font-semibold rounded-[16px] overflow-hidden transition-all duration-300 hover:shadow-[0_8px_32px_rgba(198,169,105,0.3)] hover:scale-[1.02] text-base sm:text-lg"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Begin Assessment
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#D8B87C] to-[#E8D2A8] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
            </motion.div>
          )}

          {/* Active Quiz */}
          {quizStarted && !quizComplete && (
            <div>
              {/* Progress bar */}
              <div className="flex items-center gap-4 sm:gap-5 mb-8 sm:mb-10">
                <ProgressRing progress={progress} />
                <div className="flex-1">
                  <div className="flex justify-between text-sm sm:text-base mb-2">
                    <span className="text-[#64748B]">
                      Question <span className="font-semibold text-[#0F172A]">{currentQuestion + 1}</span> of 24
                    </span>
                    <span className="text-[#C6A969] font-semibold">
                      {Math.round(progress)}%
                    </span>
                  </div>
                  <div className="h-2 bg-[#FFF5F0] rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#C6A969] to-[#D8B87C] rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                  {/* Milestone markers */}
                  <div className="flex justify-between mt-1.5 px-0.5">
                    {[6, 12, 18, 24].map((m) => (
                      <div
                        key={m}
                        className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                          currentQuestion + 1 >= m ? "bg-[#C6A969]" : "bg-[#FFF5F0]"
                        }`}
                        aria-label={`Milestone ${m}`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQuestion}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="bg-white/95 backdrop-blur-sm border border-[rgba(255,221,180,0.45)] shadow-[0_20px_60px_rgba(198,169,105,0.08)] rounded-[28px] p-8 sm:p-10 lg:p-12 mb-8">
                    {/* Dimension tag */}
                    <span
                      className="text-xs sm:text-sm px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full mb-4 sm:mb-5 inline-block font-semibold"
                      style={{
                        backgroundColor: `${ATTACHMENT_INFO[currentQuestionData.dimension].color}15`,
                        color: ATTACHMENT_INFO[currentQuestionData.dimension].color,
                        border: `1px solid ${ATTACHMENT_INFO[currentQuestionData.dimension].color}30`,
                      }}
                    >
                      {ATTACHMENT_INFO[currentQuestionData.dimension].emoji}{" "}
                      {ATTACHMENT_INFO[currentQuestionData.dimension].label}
                    </span>

                    <h3 className={`text-xl sm:text-2xl md:text-[28px] text-[#0F172A] font-semibold mb-8 sm:mb-10 leading-snug ${headingSans}`}>
                      {currentQuestionData.text}
                    </h3>

                    <div className="space-y-3.5 sm:space-y-4" role="radiogroup" aria-label="Answer options">
                      {SCALE_LABELS.map((label, idx) => {
                        const value = idx + 1;
                        const isSelected = currentAnswer === value;
                        return (
                          <button
                            key={idx}
                            onClick={() => handleAnswer(value)}
                            role="radio"
                            aria-checked={isSelected}
                            className={`w-full text-left p-4 sm:p-5 rounded-[16px] border-2 transition-all duration-200 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A969] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF9F6] ${
                              isSelected
                                ? "border-[#C6A969] bg-gradient-to-r from-[#FFF5F0] to-[#FFF3EA] shadow-[0_8px_32px_rgba(198,169,105,0.15)]"
                                : "border-[rgba(255,221,180,0.45)] bg-white/80 hover:border-[rgba(198,169,105,0.3)] hover:bg-[#FFF9F6]"
                            }`}
                          >
                            <div className="flex items-center gap-4 sm:gap-5">
                              <div
                                className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                                  isSelected
                                    ? "border-[#C6A969] bg-[#C6A969]"
                                    : "border-[rgba(198,169,105,0.3)] group-hover:border-[rgba(198,169,105,0.5)]"
                                }`}
                              >
                                {isSelected && (
                                  <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0F172A]" />
                                )}
                              </div>
                              <span
                                className={`font-medium text-base sm:text-lg ${
                                  isSelected ? "text-[#0F172A]" : "text-[#64748B]"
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
              <div className="text-center mb-10 sm:mb-12">
                <motion.h2
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
                  className={`text-3xl sm:text-4xl md:text-[42px] font-bold text-[#0F172A] mb-4 leading-tight ${headingSerif}`}
                >
                  Your <span className="text-[#C6A969]">Results</span>
                </motion.h2>
                <p className="text-base sm:text-lg text-[#64748B]">
                  Here&apos;s how you scored across the four attachment styles
                </p>
              </div>

              {/* Score bars */}
              <div className="space-y-4 sm:space-y-5 mb-10 sm:mb-12">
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
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className={`rounded-[20px] p-5 sm:p-6 border-2 transition-all duration-500 ${
                        isWinner
                          ? "bg-gradient-to-r from-[#FFF5F0] to-[#FFF3EA] border-[rgba(198,169,105,0.3)] shadow-[0_20px_60px_rgba(198,169,105,0.08)]"
                          : "bg-white/90 border-[rgba(255,221,180,0.45)]"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                            isWinner ? "bg-[#C6A969]/10" : "bg-[#FFF9F6]"
                          }`}>
                            <span className="text-lg sm:text-xl">{info.emoji}</span>
                          </div>
                          <span className={`font-semibold text-base sm:text-lg ${isWinner ? "text-[#0F172A]" : "text-[#334155]"}`}>{info.label}</span>
                          {isWinner && (
                            <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#C6A969]/10 text-[#C6A969] text-xs font-semibold">
                              <Crown className="w-3 h-3" />
                              Dominant
                            </div>
                          )}
                        </div>
                        <span className="font-bold text-lg sm:text-xl" style={{ color: info.color }}>
                          {score}/{maxScore}
                        </span>
                      </div>
                      <div className="h-3 bg-[#FFF5F0] rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: info.color }}
                          initial={{ width: 0 }}
                          animate={{ width: `${percent}%` }}
                          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        />
                      </div>
                      <div className="flex justify-between mt-2 text-xs sm:text-sm text-[#64748B]">
                        <span className="font-semibold">{percent}%</span>
                        <span>{info.description}</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Winner result card */}
              <AnimatePresence>
                {showResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.6, type: "spring", stiffness: 150 }}
                    className="bg-gradient-to-br from-[#FFF5F0] to-[#FFF3EA] border-2 border-[rgba(198,169,105,0.2)] rounded-[28px] p-8 sm:p-12 mb-10 shadow-[0_40px_100px_rgba(198,169,105,0.08)]"
                  >
                    <div className="text-center">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.2, type: "spring", stiffness: 200 }}
                        className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[#C6A969]/10 to-[#D8B87C]/10 flex items-center justify-center mx-auto mb-5"
                      >
                        <span className="text-4xl sm:text-5xl">{ATTACHMENT_INFO[result].emoji}</span>
                      </motion.div>
                      <h3
                        className={`text-2xl sm:text-3xl md:text-4xl font-bold text-[#0F172A] mb-4 leading-tight ${headingSerif}`}
                      >
                        You Have a{" "}
                        <span className="text-[#C6A969]">
                          {ATTACHMENT_INFO[result].label}
                        </span>
                      </h3>
                      <p className="mb-4 max-w-md mx-auto text-base sm:text-lg text-[#64748B] leading-relaxed">
                        {ATTACHMENT_INFO[result].description}
                      </p>
                      <p className="mx-auto max-w-md text-xs sm:text-sm text-[#94A3B8]">
                        For self-reflection only — this result is informational
                        and is not a diagnosis or psychological assessment.
                      </p>
                    </div>

                    {/* Strengths & Growth Areas */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mb-8 sm:mb-10">
                      <div className="bg-white/90 backdrop-blur-sm border border-emerald-500/20 rounded-[20px] p-5 sm:p-6">
                        <h4 className="text-emerald-600 font-semibold text-sm sm:text-base mb-3 flex items-center gap-2">
                          <ThumbsUp className="w-4 h-4" /> Strengths
                        </h4>
                        <ul className="space-y-1.5">
                          {ATTACHMENT_INFO[result].strengths.map((s) => (
                            <li key={s} className="text-sm sm:text-base flex items-start gap-2 text-[#64748B]">
                              <span className="text-emerald-500 mt-1">•</span> {s}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-white/90 backdrop-blur-sm border border-amber-500/20 rounded-[20px] p-5 sm:p-6">
                        <h4 className="text-amber-600 font-semibold text-sm sm:text-base mb-3 flex items-center gap-2">
                          <Telescope className="w-4 h-4" /> Growth Areas
                        </h4>
                        <ul className="space-y-1.5">
                          {ATTACHMENT_INFO[result].growthAreas.map((g) => (
                            <li key={g} className="text-sm sm:text-base flex items-start gap-2 text-[#64748B]">
                              <span className="text-amber-500 mt-1">•</span> {g}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Relationship Tips */}
                    <div className="bg-white/90 backdrop-blur-sm border border-[rgba(255,221,180,0.45)] rounded-[20px] p-6 sm:p-8 mb-6 sm:mb-8">
                      <h4 className="text-[#0F172A] font-semibold text-base sm:text-lg mb-4 flex items-center gap-2">
                        <Heart className="w-5 h-5 text-[#C6A969]" /> Relationship Tips for {ATTACHMENT_INFO[result].label}
                      </h4>
                      <div className="space-y-4 text-sm sm:text-base text-[#64748B] leading-relaxed">
                        {result === "secure" && (
                          <>
                            <p><strong className="text-[#334155]">For dating:</strong> Your secure foundation is attractive. Don&apos;t settle for partners who can&apos;t meet you at your level of emotional availability.</p>
                            <p><strong className="text-[#334155]">For partnerships:</strong> Use your security to create a safe space where your partner can grow. Your calm presence is healing.</p>
                            <p><strong className="text-[#334155]">Communication:</strong> Continue being direct and open. Help your partner feel safe enough to express their needs too.</p>
                          </>
                        )}
                        {result === "anxious" && (
                          <>
                            <p><strong className="text-[#334155]">For dating:</strong> Notice when you&apos;re over-functioning to keep someone&apos;s interest. Let relationships unfold naturally.</p>
                            <p><strong className="text-[#334155]">For partnerships:</strong> Practice self-soothing before seeking reassurance. Your partner&apos;s need for space isn&apos;t about you.</p>
                            <p><strong className="text-[#334155]">Communication:</strong> Use &ldquo;I feel&rdquo; statements instead of protest behaviors. Ask for what you need directly.</p>
                          </>
                        )}
                        {result === "avoidant" && (
                          <>
                            <p><strong className="text-[#334155]">For dating:</strong> Notice when you&apos;re pulling away because things feel &ldquo;too close.&rdquo; Stay a little longer in discomfort.</p>
                            <p><strong className="text-[#334155]">For partnerships:</strong> Small daily acts of vulnerability build intimacy over time. You don&apos;t have to share everything at once.</p>
                            <p><strong className="text-[#334155]">Communication:</strong> Let your partner know when you need space—frame it as self-care, not rejection.</p>
                          </>
                        )}
                        {result === "fearful-avoidant" && (
                          <>
                            <p><strong className="text-[#334155]">For dating:</strong> Go slow. Consistency from a safe partner can help you build trust. Notice when fear drives your decisions.</p>
                            <p><strong className="text-[#334155]">For partnerships:</strong> Communicate your mixed feelings without shame. &ldquo;I want closeness AND I&apos;m scared&rdquo; is honest and relatable.</p>
                            <p><strong className="text-[#334155]">Communication:</strong> Name your pattern to your partner. When they understand the push-pull isn&apos;t about them, it creates space for healing.</p>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Partner Compatibility */}
                    <div className="bg-white/90 backdrop-blur-sm border border-[rgba(255,221,180,0.45)] rounded-[20px] p-6 sm:p-8 mb-6 sm:mb-8">
                      <h4 className="text-[#0F172A] font-semibold text-base sm:text-lg mb-4 flex items-center gap-2">
                        <Users className="w-5 h-5 text-[#C6A969]" /> Partner Compatibility Insights
                      </h4>
                      <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                        {result === "secure" && "Your secure attachment makes you compatible with a wide range of partners. You naturally help insecure partners feel safer, but ensure you're not becoming a caregiver rather than an equal partner."}
                        {result === "anxious" && "You may feel drawn to avoidant partners because the chase feels familiar. Consider dating securely attached individuals who can offer the consistent reassurance you need without playing hot-and-cold."}
                        {result === "avoidant" && "You may feel drawn to anxious partners who pursue you, but this often creates a push-pull dynamic. Consider dating securely attached individuals who respect your independence while offering steady warmth."}
                        {result === "fearful-avoidant" && "You may oscillate between intense chemistry and withdrawal. Seek partners who are patient, consistent, and emotionally safe. Avoid relationships that feel like a roller coaster—they activate your attachment fears."}
                      </p>
                    </div>

                    {/* Attachment style guide links */}
                    <div className="bg-white/90 backdrop-blur-sm border border-[rgba(255,221,180,0.45)] rounded-[20px] p-6 sm:p-8 mb-6 sm:mb-8">
                      <h4 className="text-[#0F172A] font-semibold text-base sm:text-lg mb-2 flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-[#C6A969]" /> Read the attachment style guides
                      </h4>
                      <p className="text-sm text-[#64748B] mb-4">
                        Each guide explains one pattern in depth — how it shows
                        up in dating, conflict, and long-term relationships,
                        with practical steps and partner guidance.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <Link href="/attachment-style/secure" className="text-sm px-4 py-2.5 rounded-xl bg-[#FFF9F6] border border-[rgba(255,221,180,0.45)] text-[#334155] hover:text-[#C6A969] hover:border-[rgba(198,169,105,0.3)] transition-all font-medium">Secure Attachment Guide</Link>
                        <Link href="/attachment-style/anxious" className="text-sm px-4 py-2.5 rounded-xl bg-[#FFF9F6] border border-[rgba(255,221,180,0.45)] text-[#334155] hover:text-[#C6A969] hover:border-[rgba(198,169,105,0.3)] transition-all font-medium">Anxious Attachment Guide</Link>
                        <Link href="/attachment-style/avoidant" className="text-sm px-4 py-2.5 rounded-xl bg-[#FFF9F6] border border-[rgba(255,221,180,0.45)] text-[#334155] hover:text-[#C6A969] hover:border-[rgba(198,169,105,0.3)] transition-all font-medium">Avoidant Attachment Guide</Link>
                        <Link href="/attachment-style/fearful-avoidant" className="text-sm px-4 py-2.5 rounded-xl bg-[#FFF9F6] border border-[rgba(255,221,180,0.45)] text-[#334155] hover:text-[#C6A969] hover:border-[rgba(198,169,105,0.3)] transition-all font-medium">Fearful-Avoidant Attachment Guide</Link>
                      </div>
                      <p className="mt-4 text-sm">
                        <Link href="/attachment-style" className="font-semibold text-[#C6A969] hover:underline">
                          Compare all four styles on the attachment styles hub →
                        </Link>
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-8">
                      <Link
                        href={getResultURL(result)}
                        className="group relative px-8 sm:px-10 py-3.5 sm:py-4 bg-gradient-to-r from-[#C6A969] to-[#D8B87C] text-[#0F172A] font-semibold rounded-[16px] overflow-hidden transition-all duration-300 hover:shadow-[0_8px_32px_rgba(198,169,105,0.3)] hover:scale-[1.02] text-sm sm:text-base"
                      >
                        <span className="relative z-10">Read Full Profile</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-[#D8B87C] to-[#E8D2A8] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </Link>
                      <button
                        onClick={shareResult}
                        className="flex items-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 border-2 border-[rgba(198,169,105,0.2)] text-[#334155] font-semibold rounded-[16px] hover:bg-[#FFF9F6] hover:border-[rgba(198,169,105,0.4)] transition-all duration-300 text-sm sm:text-base"
                        aria-label="Share your result"
                      >
                        <Share2 className="w-4 h-4" />
                        Share Result
                      </button>
                      <button
                        onClick={() => {
                          const canvas = document.createElement("canvas");
                          const ctx = canvas.getContext("2d");
                          if (ctx) {
                            canvas.width = 600; canvas.height = 600;
                            ctx.fillStyle = "#0F172A"; ctx.fillRect(0, 0, 600, 600);
                            ctx.fillStyle = "#C6A969"; ctx.font = "bold 24px serif";
                            ctx.textAlign = "center";
                            ctx.fillText("My Attachment Style", 300, 150);
                            ctx.font = "bold 48px serif";
                            ctx.fillStyle = "#ffffff";
                            ctx.fillText(ATTACHMENT_INFO[result].label, 300, 250);
                            ctx.font = "18px sans-serif";
                            ctx.fillStyle = "#9CA3AF";
                            ctx.fillText(`${getScorePercent(scores[result])}% on ${ATTACHMENT_INFO[result].label}`, 300, 320);
                            ctx.fillStyle = "#C6A969"; ctx.font = "14px sans-serif";
                            ctx.fillText("Take the test at www.myloveverse.com", 300, 500);
                            canvas.toBlob((blob) => {
                              if (blob) {
                                const url = URL.createObjectURL(blob);
                                const a = document.createElement("a");
                                a.href = url;
                                a.download = "my-attachment-style-result.png";
                                a.click();
                                URL.revokeObjectURL(url);
                              }
                            });
                          }
                        }}
                        className="flex items-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 border-2 border-[rgba(198,169,105,0.2)] text-[#334155] font-semibold rounded-[16px] hover:bg-[#FFF9F6] hover:border-[rgba(198,169,105,0.4)] transition-all duration-300 text-sm sm:text-base"
                        aria-label="Save result as image"
                      >
                        <Download className="w-4 h-4" />
                        Save Result
                      </button>
                    </div>

                    {/* Retake */}
                    <div className="text-center">
                      <button
                        onClick={resetQuiz}
                        className="flex items-center gap-2 px-6 sm:px-8 py-3 text-[#64748B] hover:text-[#C6A969] transition-colors mx-auto text-sm sm:text-base font-medium"
                      >
                        <RefreshCw className="w-4 h-4" />
                        Retake Test
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Internal Links after results */}
              <div className="bg-white/90 backdrop-blur-sm border border-[rgba(255,221,180,0.45)] shadow-[0_20px_60px_rgba(198,169,105,0.06)] rounded-[28px] p-6 sm:p-8">
                <h4 className="font-semibold mb-5 text-center text-base sm:text-lg text-[#0F172A]">Explore More Relationship Tools</h4>
                <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
                  <Link href="/love-tools/green-flag-test" className="text-xs sm:text-sm px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#FFF9F6] border border-[rgba(255,221,180,0.45)] text-[#64748B] hover:text-[#C6A969] hover:border-[rgba(198,169,105,0.3)] transition-all font-medium">Green Flag Test</Link>
                  <Link href="/love-tools/red-flag-test" className="text-xs sm:text-sm px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#FFF9F6] border border-[rgba(255,221,180,0.45)] text-[#64748B] hover:text-[#C6A969] hover:border-[rgba(198,169,105,0.3)] transition-all font-medium">Red Flag Test</Link>
                  <Link href="/love-tools/love-language-quiz" className="text-xs sm:text-sm px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#FFF9F6] border border-[rgba(255,221,180,0.45)] text-[#64748B] hover:text-[#C6A969] hover:border-[rgba(198,169,105,0.3)] transition-all font-medium">Love Language Quiz</Link>
                  <Link href="/love-tools/relationship-compatibility-test" className="text-xs sm:text-sm px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#FFF9F6] border border-[rgba(255,221,180,0.45)] text-[#64748B] hover:text-[#C6A969] hover:border-[rgba(198,169,105,0.3)] transition-all font-medium">Relationship Compatibility</Link>
                  <Link href="/love-tools/toxic-relationship-test" className="text-xs sm:text-sm px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#FFF9F6] border border-[rgba(255,221,180,0.45)] text-[#64748B] hover:text-[#C6A969] hover:border-[rgba(198,169,105,0.3)] transition-all font-medium">Toxic Relationship Test</Link>
                  <Link href="/love-tools/soulmate-calculator" className="text-xs sm:text-sm px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#FFF9F6] border border-[rgba(255,221,180,0.45)] text-[#64748B] hover:text-[#C6A969] hover:border-[rgba(198,169,105,0.3)] transition-all font-medium">Soulmate Calculator</Link>
                  <Link href="/love-tools/love-bombing-test" className="text-xs sm:text-sm px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#FFF9F6] border border-[rgba(255,221,180,0.45)] text-[#64748B] hover:text-[#C6A969] hover:border-[rgba(198,169,105,0.3)] transition-all font-medium">Love Bombing Test</Link>
                  <Link href="/love-tools/relationship-readiness-test" className="text-xs sm:text-sm px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#FFF9F6] border border-[rgba(255,221,180,0.45)] text-[#64748B] hover:text-[#C6A969] hover:border-[rgba(198,169,105,0.3)] transition-all font-medium">Relationship Readiness</Link>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* ===== ATTACHMENT OVERVIEW ===== */}
      <section id="attachment-overview">
        <AttachmentStyleOverview />
      </section>

      {/* ===== RELATIONSHIP EXAMPLES ===== */}
      <RelationshipExamplesSection />

      {/* ===== HOW TO IMPROVE ATTACHMENT ===== */}
      <ImproveAttachmentSection />

      {/* ===== EXPERT INSIGHTS ===== */}
      <ExpertInsightsSection />

      {/* ===== WHAT IS ATTACHMENT THEORY ===== */}
      <WhatIsAttachmentTheory />

      {/* ===== COMPARE STYLES SECTION ===== */}
      <section className="relative py-20 sm:py-28 px-4 overflow-hidden bg-[#FFF9F6]" aria-labelledby="compare-title">
        <DecorativeBackground />
        <div className="max-w-6xl mx-auto relative z-10">
          <SectionHeading>
            Compare Attachment <span className="text-[#C6A969]">Styles</span>
          </SectionHeading>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            <Link
              href="/attachment-style/secure"
              className="bg-white/90 backdrop-blur-sm border border-[rgba(255,221,180,0.45)] shadow-[0_10px_30px_rgba(15,23,42,0.04)] rounded-[20px] p-6 sm:p-8 hover:shadow-[0_20px_60px_rgba(198,169,105,0.08)] hover:border-[rgba(198,169,105,0.3)] hover:-translate-y-0.5 transition-all text-center group"
            >
              <span className="font-semibold text-base sm:text-lg text-[#0F172A] group-hover:text-[#C6A969] transition-colors">Secure vs Anxious</span>
              <div className="w-8 h-8 rounded-full bg-[#FFF9F6] flex items-center justify-center mx-auto mt-3 group-hover:bg-[#C6A969] group-hover:text-[#0F172A] transition-all">
                <ChevronRight className="w-4 h-4 text-[#C6A969] group-hover:text-[#0F172A] transition-colors" />
              </div>
            </Link>
            <Link
              href="/attachment-style/secure"
              className="bg-white/90 backdrop-blur-sm border border-[rgba(255,221,180,0.45)] shadow-[0_10px_30px_rgba(15,23,42,0.04)] rounded-[20px] p-6 sm:p-8 hover:shadow-[0_20px_60px_rgba(198,169,105,0.08)] hover:border-[rgba(198,169,105,0.3)] hover:-translate-y-0.5 transition-all text-center group"
            >
              <span className="font-semibold text-base sm:text-lg text-[#0F172A] group-hover:text-[#C6A969] transition-colors">Secure vs Avoidant</span>
              <div className="w-8 h-8 rounded-full bg-[#FFF9F6] flex items-center justify-center mx-auto mt-3 group-hover:bg-[#C6A969] group-hover:text-[#0F172A] transition-all">
                <ChevronRight className="w-4 h-4 text-[#C6A969] group-hover:text-[#0F172A] transition-colors" />
              </div>
            </Link>
            <Link
              href="/attachment-style/anxious"
              className="bg-white/90 backdrop-blur-sm border border-[rgba(255,221,180,0.45)] shadow-[0_10px_30px_rgba(15,23,42,0.04)] rounded-[20px] p-6 sm:p-8 hover:shadow-[0_20px_60px_rgba(198,169,105,0.08)] hover:border-[rgba(198,169,105,0.3)] hover:-translate-y-0.5 transition-all text-center group"
            >
              <span className="font-semibold text-base sm:text-lg text-[#0F172A] group-hover:text-[#C6A969] transition-colors">Anxious vs Avoidant</span>
              <div className="w-8 h-8 rounded-full bg-[#FFF9F6] flex items-center justify-center mx-auto mt-3 group-hover:bg-[#C6A969] group-hover:text-[#0F172A] transition-all">
                <ChevronRight className="w-4 h-4 text-[#C6A969] group-hover:text-[#0F172A] transition-colors" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <FAQSection />

      {/* ===== RELATED TOOLS ===== */}
      <RelatedToolsSection />

      {/* ===== RELATED ARTICLES ===== */}
      <RelatedArticlesSection />

      {/* ===== FINAL CTA ===== */}
      <FinalCTA />
    </>
  );
}