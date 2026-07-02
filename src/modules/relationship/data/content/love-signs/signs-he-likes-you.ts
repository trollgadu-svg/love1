/**
 * LoveVerse — Relationship Advice Hub
 * Pillar article: "Signs He Likes You"
 */

import type { Article } from "../../../types";
import { getAuthor } from "../../authors";
import { getCategory } from "../../categories";
import { HUB_OG_IMAGE } from "../../../constants";

function category(slug: string) {
  const cat = getCategory(slug);
  if (!cat) throw new Error(`[relationship] Unknown category slug: "${slug}"`);
  return cat;
}

const article: Article = {
  id: "signs-he-likes-you",
  slug: "signs-he-likes-you",
  title: "30 Signs He Likes You: How to Tell a Guy Is Interested in You",
  subtitle:
    "The honest guide to reading his signals — from early texting habits to deeper emotional cues. Learn to distinguish genuine interest from friendliness.",
  excerpt:
    "Learn the 30 clearest signs he likes you — from how he texts and shows up to the quiet ways he starts including you in his life. Includes expert tips, comparison tables, red-flag distinctions, and what to do next when you notice the signs.",
  category: category("dating-tips"),
  author: getAuthor("marcus-bennett"),
  publishedAt: "2026-04-16",
  updatedAt: "2026-06-28",
  readingTime: 0,
  featuredImage:
    "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781803264/resized_cooper-gu-Awuv-Uuvv7o-unsplash_yeqib6.webp",
  images: [],
  tags: [
    "signs he likes you",
    "how to tell a guy likes you",
    "is he interested",
    "dating signals",
    "crush signs",
    "male attraction signs",
  ],
  relatedArticles: ["signs-she-likes-you", "how-to-know-if-someone-loves-you", "first-date-questions"],
  factChecked: true,
  factCheckedBy: "LoveVerse Relationship Editorial Team",
  content: {
    quickAnswer: {
      question: "How can you tell if a guy likes you?",
      answer:
        "The clearest signs he likes you are consistency and effort: he initiates contact, remembers what you say, makes time for you, and shows relaxed, attentive body language. Men often show interest through small, repeated actions more than words. Look for patterns over weeks, not isolated moments.",
      detailedAnswer:
        "Attraction shows up in how someone shows up. When a man likes you, he will make small but consistent choices: asking about your day, changing plans to see you, watching how you react to things, and staying present even when distractions are available. Male attraction is often revealed through action rather than words. He might not say 'I like you' directly, but his behaviour will consistently communicate that you matter to him. Pay attention to what he does, not just what he says.",
    },
    keyTakeaways: [
      "Consistency is a stronger signal than intensity — look for patterns over several weeks.",
      "He will make time for you even when his schedule is tight — priority is a powerful signal.",
      "His body language and proximity often reveal more than his words.",
      "How he introduces you to others says a lot about how he sees you.",
      "Observe patterns over several weeks before drawing conclusions.",
      "Reciprocate his effort — matched energy builds connection; mismatched effort creates confusion.",
      "If you are unsure, clarity delivered kindly is always better than endless guessing.",
      "Trust your gut — if it feels like he is interested, he probably is.",
    ],
    sections: [
      {
        id: "what-male-attraction-looks-like",
        title: "What Male Attraction Actually Looks Like",
        content:
          "Men show attraction in ways that often look like small, practical actions. He might not say 'I like you' in a grand gesture, but he will show up reliably, remember your deadlines, and offer help without being asked.\n\nThe mistake most people make is waiting for a dramatic declaration. Real attraction is usually quiet, consistent, and built through repeated small choices. It is not about one romantic moment but about the accumulation of many small, consistent actions that say: you matter to me.\n\nUnderstanding how male attraction typically manifests helps you avoid two common traps: mistaking friendliness for romantic interest, and missing genuine interest because you were looking for something more obvious.",
      },
      {
        id: "why-reading-his-signals-is-hard",
        title: "Why Reading His Signals Is Difficult",
        content:
          "Social expectations teach many men to hide interest behind distance, humour, or busyness. Some have learned that being direct can feel risky, so they communicate through action instead of words.\n\nThe key is to stop listening for what he says and start reading what he does — consistently, over time. A man who likes you may not send obvious signals. He may show his interest through reliability, helpfulness, and attention to details.\n\nAnother challenge is that friendliness and romantic interest can look similar, especially early on. A friendly man may hold doors, ask questions, and be attentive — all signs that could also indicate romantic interest. The difference lies in consistency, intensity, and context. Does he treat you differently than he treats others?",
      },
      {
        id: "early-signs-he-likes-you",
        title: "The Early Signs: He Is Starting to Like You",
        content:
          "Early male attraction often shows up as practical care and curiosity. Look for these patterns.",
        subsections: [
          {
            id: "he-initiates-contact",
            title: "1. He Initiates Contact",
            content:
              "He texts first, calls unexpectedly, or sends you something that reminded him of you. When a man likes you, he thinks of you and acts on it. If you are always the one starting conversations, that is a different signal.",
          },
          {
            id: "he-remembers-details",
            title: "2. He Remembers Details About You",
            content:
              "He recalls your meeting times, your favourite snack, or how your weekend went. Attention is a form of respect. When someone remembers the small things, it means you are on their mind.",
          },
          {
            id: "he-laughs-and-engages",
            title: "3. He Laughs and Engages with You",
            content:
              "He responds to your stories, asks questions, and stays present in the conversation. If he is distracted or quick to leave, he is not investing. Genuine engagement is a clear sign of interest.",
          },
          {
            id: "he-finds-time-for-you",
            title: "4. He Finds Time for You",
            content:
              "He rearranges his schedule, stays later than planned, or makes weekend space for you. Busy people make time for what matters. If he is making space in his life for you, that is a strong signal.",
          },
          {
            id: "he-asks-about-your-life",
            title: "5. He Asks About Your Life",
            content:
              "He wants to know what you care about, where you spend your time, and what makes you happy. Curiosity is interest in disguise. A man who asks about your world is a man who wants to be part of it.",
          },
        ],
      },
      {
        id: "body-language-signs",
        title: "Body Language Signs He Likes You",
        content:
          "Men often reveal attraction through posture, eye contact, and physical orientation. These nonverbal cues are often more honest than words.",
        subsections: [
          {
            id: "sustained-eye-contact",
            title: "1. Sustained, Grounded Eye Contact",
            content:
              "He holds your gaze without looking away quickly, and his expression is relaxed rather than intense. Comfortable eye contact signals confidence and interest. Avoidance or darting eyes may signal nervousness.",
          },
          {
            id: "leans-in",
            title: "2. He Leans In When You Speak",
            content:
              "He reduces physical distance between you naturally. Leaning in shows he wants to be closer — emotionally and physically. It signals that what you are saying matters to him.",
          },
          {
            id: "open-posture",
            title: "3. Open, Uncrossed Posture Around You",
            content:
              "He faces you directly, keeps his arms uncrossed, and angles his body toward yours. Closed posture signals withdrawal; open posture signals engagement and interest.",
          },
          {
            id: "gentle-touching",
            title: "4. Light, Respectful Touching",
            content:
              "A brief touch on the arm, a playful nudge, or a hand on your shoulder when he laughs. These touches lower distance and create closeness. They are a way of testing physical connection.",
          },
          {
            id: "mirroring",
            title: "5. Subtle Mirroring of Your Energy",
            content:
              "He matches your tone, pace, or energy without realising it. Mirroring happens naturally when people are in sync and feel connected. It is an unconscious sign of rapport.",
          },
        ],
      },
      {
        id: "texting-signs",
        title: "Texting Signs He Likes You",
        content:
          "How a man texts reveals a lot about his interest level. Watch for these patterns over several conversations.",
        subsections: [
          {
            id: "he-texts-back-quickly",
            title: "1. He Texts Back Consistently",
            content:
              "He replies within reasonable time and keeps the conversation going. Long silences followed by short replies usually mean polite interest at best. Consistent response time signals consistent interest.",
          },
          {
            id: "he-uses-your-name",
            title: "2. He Uses Your Name Often",
            content:
              "Using your name creates closeness. If he inserts your name naturally into texts, he is creating a sense of intimacy and personal connection.",
          },
          {
            id: "he-asks-follow-ups",
            title: "3. He Asks Follow-Up Questions",
            content:
              "You mention a work deadline; he asks how it went later. He is tracking your life because he cares about the outcome. Follow-up questions are one of the clearest signs of genuine interest.",
          },
          {
            id: "he-sends-memes",
            title: "4. He Sends You Things That Remind Him of You",
            content:
              "Memes, songs, reels, or articles — these small shares say 'I was thinking of you' without using those exact words. They are a modern love language.",
          },
          {
            id: "he-keeps-conversations-going",
            title: "5. He Keeps the Conversation Going",
            content:
              "Instead of one-word replies, he adds questions and follow-ups. He wants the interaction to continue. If he is investing energy in keeping the conversation alive, that is a clear sign of interest.",
          },
        ],
      },
      {
        id: "how-he-includes-you",
        title: "How He Includes You in His Life",
        content:
          "Inclusion is one of the strongest green flags. When he starts weaving you into his world, he is not just passing time — he is building something.",
        subsections: [
          {
            id: "introduces-you-to-friends",
            title: "1. He Introduces You to Friends",
            content:
              "Friends are a protected circle. If he is letting you in, he wants you to be part of his real life, not just a distraction. This is a significant step beyond casual interest.",
          },
          {
            id: "mentions-you-to-family",
            title: "2. He Mentions You to His Family",
            content:
              "When your name comes up naturally in conversations with his parents or siblings, he is testing how you fit into his bigger world and inviting you into it.",
          },
          {
            id: "includes-you-in-plans",
            title: "3. He Includes You in Real Plans",
            content:
              "Not vague promises — actual plans: a concert, a trip, a friend's wedding. He sees you as part of his future and is making space for you.",
          },
          {
            id: "shows-vulnerability",
            title: "4. He Shares Vulnerable Moments",
            content:
              "He tells you about his fears, past, or a difficult day. Vulnerability is trust, and trust is the foundation of deeper connection. If he is opening up, he feels safe with you.",
          },
        ],
      },
      {
        id: "deeper-feelings-signs",
        title: "Signs He Is Developing Deeper Feelings",
        content:
          "These patterns suggest he is moving beyond casual interest into something more meaningful and lasting.",
        subsections: [
          {
            id: "he-protects-you",
            title: "1. He Looks Out for You",
            content:
              "He makes sure you get home safely, remembers your allergies, or warns you about a situation he knows could be difficult. Care shows up in protection and attention to your wellbeing.",
          },
          {
            id: "he-is-patient-with-you",
            title: "2. He Is Patient with You",
            content:
              "He does not rush you, pressure you, or get annoyed when you need space. Patience signals respect and long-term interest. A man who is in a hurry is often not interested in who you actually are.",
          },
          {
            id: "he-makes-effort-without-instruction",
            title: "3. He Makes Effort Without Being Told",
            content:
              "He learns what you like, brings you something you mentioned wanting, or plans something thoughtful on his own. Initiative is a powerful signal of genuine care.",
          },
          {
            id: "he-includes-you-in-decisions",
            title: "4. He Includes You in Decisions",
            content:
              "He asks your opinion on plans, choices, or ideas. Inclusion means he values your perspective and sees you as a partner, not just a temporary presence.",
          },
        ],
      },
      {
        id: "quiet-vs-loud-signs",
        title: "Quiet Signs vs. Loud Signs",
        content:
          "Not every man shows interest with grand gestures. Some of the strongest signals are quiet: a steady text thread, remembering your coffee order, showing up when he said he would.\n\nIf you are unsure, look for consistency over three to four weeks. Patterns tell the truth. The most obvious signs — direct flirting, verbal declarations, grand romantic gestures — are great when they happen, but their absence does not mean disinterest. Some men are more reserved, especially early on.\n\nLook for the quiet consistency beneath the surface. Does he show up reliably? Does he remember what you say? Does he make time for you even when he is busy? Those are the signals that truly matter.",
      },
      {
        id: "what-to-do-next",
        title: "What to Do When You Notice the Signs",
        content:
          "Reading his signals is half the work. The other half is responding with clarity and warmth.\n\nReciprocate his effort: if he initiates, meet him halfway. If he shares, open up in return. If he makes plans, show up reliably. Matched effort is the foundation of growing connection.\n\nWhen the moment feels right, say something simple and honest: 'I really enjoy spending time with you.' That gives him room to respond without pressure.\n\nIf you are unsure whether the signs are there, the kindest thing you can do for both of you is to seek clarity. A respectful expression of interest, even if it is not reciprocated, is always better than endless uncertainty.",
      },
    ],
    expertTips: [
      {
        id: "tip-actions-over-words",
        title: "Watch actions more than words",
        content:
          "Men are often trained to communicate through action. If he shows up consistently, remembers your life, and makes space for you, those are stronger signals than anything he says in a moment of confidence. Trust what he does, not just what he says.",
        authorName: "Marcus Bennett",
        authorCredentials: "ICF-Certified Coach · Dating & Attachment Specialist",
      },
      {
        id: "tip-match-effort",
        title: "Match his effort — do not outpace it",
        content:
          "If he sends long texts, reply with equal depth. If he makes plans, show up warmly. Mismatched effort creates confusion and imbalance. Calm, matched energy builds trust and allows connection to develop naturally.",
        authorName: "Marcus Bennett",
        authorCredentials: "ICF-Certified Coach · Dating & Attachment Specialist",
      },
      {
        id: "tip-clarity-is-kind",
        title: "Clarity is always kinder than guessing",
        content:
          "If you have been observing consistent signals for several weeks and are still unsure, a simple, honest conversation is the kindest path for both of you. 'I enjoy our time together and I am wondering how you are feeling about us' opens the door for honest conversation. Rejection is uncomfortable; uncertainty is exhausting.",
        authorName: "Marcus Bennett",
        authorCredentials: "ICF-Certified Coach · Dating & Attachment Specialist",
      },
      {
        id: "tip-trust-patterns",
        title: "Trust patterns over moments",
        content:
          "One romantic gesture does not mean he is interested. But a pattern of consistent attention, effort, and inclusion over several weeks is reliable evidence. Do not get caught up in analysing single interactions. Look at the overall trajectory of his behaviour.",
        authorName: "Marcus Bennett",
        authorCredentials: "ICF-Certified Coach · Dating & Attachment Specialist",
      },
    ],
    tables: [
      {
        id: "table-signs-comparison",
        caption: "Likely interest vs. friendly behaviour",
        headers: ["Behaviour", "Likely Interest", "Likely Friendliness"],
        rows: [
          ["He texts you unprompted regularly", "Yes", "Maybe"],
          ["He remembers small details about your life", "Yes", "Possible"],
          ["He teases you playfully", "Yes", "Maybe"],
          ["He shares vulnerable thoughts and feelings", "Yes", "Rarely"],
          ["He introduces you to his close friends", "Yes", "Maybe"],
          ["Single laugh after your joke", "Not alone", "Likely"],
          ["Says hello in passing", "Not alone", "Likely"],
          ["Asks about your weekend", "Possible", "Likely"],
          ["Initiates physical touch", "Yes", "Rarely"],
          ["Makes future plans with you", "Yes", "Possible"],
        ],
      },
    ],
    faqs: [
      {
        id: "h-faq-1",
        question: "What if he is just a friendly guy?",
        answer:
          "Friendly people can show many of these signals. The difference is consistency over time. Interest grows and deepens; friendliness stays broad and general. Watch for specific, repeated efforts that go beyond normal kindness. Does he treat you differently than he treats other people?",
      },
      {
        id: "h-faq-2",
        question: "Is making eye contact always a sign he likes me?",
        answer:
          "Warm, relaxed eye contact usually signals comfort and interest. Some people are naturally more reserved, so pair eye contact with other signals — asking questions, leaning in, remembering details — before drawing conclusions. Context matters.",
      },
      {
        id: "h-faq-3",
        question: "How long should I wait before saying something?",
        answer:
          "Three to four weeks of consistent, positive signals gives you enough pattern to feel confident. Rushing can feel like pressure; waiting too long creates unnecessary confusion. Clarity delivered kindly is always better than prolonged uncertainty.",
      },
      {
        id: "h-faq-4",
        question: "What if I misread his signals?",
        answer:
          "Misreading happens. If you express interest respectfully, he can respond honestly — and if he does not feel the same, you have a clear answer instead of endless wondering. Rejection is uncomfortable; uncertainty is exhausting. Clarity is always worth seeking.",
      },
      {
        id: "h-faq-5",
        question: "Can he like me if he is shy?",
        answer:
          "Absolutely. Shy men often show interest through quiet consistency: showing up reliably, engaging when alone with you, and remembering things you have said. Look for effort over time rather than bold moves. Shy interest is quieter but can be just as real.",
      },
      {
        id: "h-faq-6",
        question: "What if he seems interested one day and distant the next?",
        answer:
          "Inconsistency can mean he is unsure, or it can mean he is not as interested as you hoped. Give it a little more time to see which pattern emerges. If the hot-and-cold continues, it may be a sign that he is not ready for something consistent.",
      },
      {
        id: "h-faq-7",
        question: "How do I know if he likes me or just wants something casual?",
        answer:
          "A man who wants something genuine will invest in getting to know you — your thoughts, feelings, values, and experiences. Someone who only wants something casual will focus on surface-level interaction and physical progression. Pay attention to whether he is interested in who you are as a person.",
      },
      {
        id: "h-faq-8",
        question: "What is the most reliable sign he likes me?",
        answer:
          "The most reliable sign is consistent effort over time. If he makes time for you, initiates contact, remembers details, and includes you in his life — those patterns, sustained over weeks, are the strongest indicators of genuine interest. Consistency always trumps intensity.",
      },
    ],
    summary:
      "The clearest signs he likes you are consistent small choices: initiating contact, remembering your life, making time for you, and showing relaxed, attentive body language. Read patterns over weeks, respond with equal warmth, and choose clarity when the moment feels right. The most reliable sign is not any single gesture but the overall pattern of consistent attention and effort. If you are unsure, give it time and observe. And when you feel ready, seek clarity with kindness — it is always better than wondering. Remember that many men show interest through actions rather than words. Trust what you see over time, trust your gut, and do not be afraid to take a respectful step forward when the signs are there. Genuine interest is demonstrated, not just declared.",
    checklist: [
      { id: "h-c1", text: "He initiates contact regularly, not just responds", checked: false },
      { id: "h-c2", text: "He remembers small details about my life", checked: false },
      { id: "h-c3", text: "He makes time for me even when he is busy", checked: false },
      { id: "h-c4", text: "His body language is open and engaged around me", checked: false },
      { id: "h-c5", text: "He introduces me to people in his life", checked: false },
      { id: "h-c6", text: "He asks me personal questions and follows up", checked: false },
      { id: "h-c7", text: "I sense a growing pattern of interest over several weeks", checked: false },
      { id: "h-c8", text: "He laughs easily and engages with my stories", checked: false },
      { id: "h-c9", text: "He finds reasons to spend time with me", checked: false },
      { id: "h-c10", text: "He shares vulnerable parts of himself with me", checked: false },
      { id: "h-c11", text: "He includes me in his future plans", checked: false },
      { id: "h-c12", text: "His actions consistently match his words", checked: false },
    ],
  },
  seo: {
    title:
      "30 Signs He Likes You: How to Tell a Guy Is Interested in You (2026)",
    description:
      "Learn the 30 clearest signs he likes you — from texting habits and body language to how he includes you in his life. Expert dating advice from LoveVerse relationship coaches.",
    canonical: "https://myloveverse.com/relationship-advice/dating-tips/signs-he-likes-you",
    ogImage: HUB_OG_IMAGE,
    ogImageAlt: "Signs he likes you guide with 30 signals",
    keywords: [
      "signs he likes you",
      "how to tell a guy likes you",
      "is he interested",
      "guy interested signs",
      "dating signals",
      "crush signs",
      "male attraction",
    ],
    schemaType: "Article",
  },
};

export default article;