/**
 * LoveVerse — Relationship Advice Hub
 * Pillar article: "Signs He Likes You"
 * Flagship Editorial Optimization — Premium EEAT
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
  title:
    "30 Signs He Likes You: How to Tell a Guy Is Interested in You",
  subtitle:
    "The definitive guide to reading his signals — from early texting habits and body language to the quiet signs he is developing deeper feelings. Learn to distinguish genuine romantic interest from friendly behaviour.",
  excerpt:
    "Learn the 30 clearest signs he likes you — from how he texts and shows up to the quiet ways he starts including you in his life. Includes expert tips, comparison tables, red-flag distinctions, and what to do next when you notice the signs.",
  category: category("dating-tips"),
  author: getAuthor("marcus-bennett"),
  publishedAt: "2026-04-16",
  updatedAt: "2026-07-04",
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
  relatedArticles: [
    "signs-she-likes-you",
    "how-to-know-if-someone-loves-you",
    "first-date-questions",
  ],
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
      "His body language and proximity often reveal more than his words — actions speak louder than declarations.",
      "How he introduces you to others says a lot about how he sees you.",
      "Reciprocate his effort — matched energy builds connection; mismatched effort creates confusion.",
      "If you are unsure, clarity delivered kindly is always better than endless guessing.",
      "Trust your gut — if it feels like he is interested, he probably is.",
    ],
    sections: [
      {
        id: "what-male-attraction-looks-like",
        title: "What Male Attraction Actually Looks Like",
        content:
          "Men show attraction through small, practical actions — showing up reliably, remembering your deadlines, offering help without being asked. The mistake most people make is waiting for a dramatic declaration. Real attraction is quiet, built through repeated small choices that say: you matter to me.\n\nUnderstanding this helps you avoid two traps: mistaking friendliness for romantic interest, and missing genuine interest because you were looking for something more obvious.",
      },
      {
        id: "why-reading-his-signals-is-hard",
        title: "Why Reading His Signals Is Difficult",
        content:
          "Social expectations teach many men to hide interest behind distance, humour, or busyness. Being direct can feel risky, so they communicate through action instead of words. The key is to stop listening for what he says and start reading what he does — consistently, over time.\n\nFriendliness and romantic interest can look similar early on. A friendly man may hold doors, ask questions, and be attentive. The difference lies in consistency, intensity, and context. Does he treat you differently than he treats others?",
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
            id: "he-remembers-and-follows-up",
            title: "2. He Remembers Details and Follows Up",
            content:
              "He recalls what you said — your meeting times, your favourite snack, a stressful deadline — and follows up later to see how it went. Attention is a form of respect; follow-through is proof of genuine care. When someone remembers the small things and acts on them, you are on his mind in a meaningful way.",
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
              "He holds your gaze without looking away quickly, and his expression is relaxed rather than intense. Comfortable eye contact signals confidence and interest.",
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
              "A brief touch on the arm, a playful nudge, or a hand on your shoulder when he laughs. These touches lower distance and create closeness, testing physical connection without pressure.",
          },
          {
            id: "mirroring",
            title: "5. Subtle Mirroring of Your Energy",
            content:
              "He matches your tone, pace, or energy without realising it. Mirroring happens naturally when people are in sync and feel connected.",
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
            id: "he-sends-memes",
            title: "3. He Sends You Things That Remind Him of You",
            content:
              "Memes, songs, reels, or articles — these small shares say 'I was thinking of you' without using those exact words. They are a modern love language.",
          },
          {
            id: "he-asks-follow-ups-and-keeps-going",
            title: "4. He Asks Follow-Up Questions and Keeps the Conversation Going",
            content:
              "Instead of one-word replies, he adds questions and creates threads that extend the conversation. You mention a work deadline; he asks how it went later. He is tracking your life because he cares about the outcome. When a man invests energy in keeping the conversation alive — by referencing past details and building on them — he is showing sustained, genuine interest.",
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
          "Not every man shows interest with grand gestures. Some of the strongest signals are quiet: a steady text thread, remembering your coffee order, showing up when he said he would.\n\nIf you are unsure, look for consistency over three to four weeks. Patterns tell the truth. Direct flirting, verbal declarations, and grand romantic gestures are great when they happen, but their absence does not mean disinterest. Some men are more reserved, especially early on.\n\nLook beyond the surface. Does he remember what you say and make time for you even when he is busy? Those quiet signals often carry more weight than any grand gesture.",
      },
      {
        id: "signs-he-is-nervous-around-you",
        title: "Signs He Is Nervous Around You",
        content:
          "Nervousness around someone you are attracted to is normal — and often revealing. When a man likes you, his body and mind may react before he can compose himself. These signals can coexist with genuine attraction and are worth recognising as signs of feeling, not flaws.",
        subsections: [
          {
            id: "fidgeting",
            title: "1. Fidgeting or Restless Hands",
            content:
              "He taps his fingers, adjusts his collar, or fidgets with objects around him. This restlessness comes from heightened nervous energy — his body responding to your presence before he can calm it.",
          },
          {
            id: "stumbling-over-words",
            title: "2. Stumbling Over Words",
            content:
              "He hesitates, trips over sentences, or loses his train of thought mid-conversation. A smooth talker who suddenly fumbles around you is showing that you affect him. His brain is prioritising processing you over perfect speech.",
          },
          {
            id: "blushing",
            title: "3. Blushing or Flushed Cheeks",
            content:
              "A sudden warmth in his face or ears when you interact is a physiological response linked to self-consciousness and heightened attention. He cannot control it, which makes it one of the most honest signals of attraction available.",
          },
          {
            id: "awkward-humor",
            title: "4. Awkward or Self-Deprecating Humour",
            content:
              "He makes jokes that land unevenly or pokes gentle fun at himself. This is his way of testing your reaction and building connection without risking direct vulnerability.",
          },
          {
            id: "overthinking-messages",
            title: "5. Overthinking His Messages",
            content:
              "He takes a long time to reply to simple texts, then sends a carefully worded response. He may apologise for the delay or over-explain himself. This hesitation comes from wanting to say the exact right thing.",
          },
        ],
      },
      {
        id: "likes-you-but-not-ready",
        title: "Signs He Likes You But Isn't Ready for a Relationship",
        content:
          "Attraction and relationship readiness are not the same thing. A man can genuinely like you while being unable to offer a committed partnership. Recognising this difference protects you from internalising his limitations as your shortcomings. His feelings may be real, but timing, history, and emotional capacity all matter. Here is what to watch for.",
        subsections: [
          {
            id: "unresolved-past",
            title: "1. Unresolved Past Relationships",
            content:
              "He talks about an ex frequently, references past relationship trauma, or admits he is 'not over someone.' His heart may be open to you but still tangled in previous history. He needs closure before he can fully move forward.",
          },
          {
            id: "emotional-unavailability",
            title: "2. Emotional Unavailability",
            content:
              "He enjoys your company, initiates contact, and seems interested — but pulls away when conversations turn emotional or intimate. He may deflect serious topics with humour or change the subject. He likes having you around on a surface level but struggles to let you in deeper.",
          },
          {
            id: "life-circumstances",
            title: "3. Conflicting Life Circumstances",
            content:
              "He is going through a career transition, a family crisis, a relocation, or a major personal challenge. He may genuinely care for you but feel he cannot show up the way a relationship requires. His distance may reflect circumstance, not his feelings for you.",
          },
          {
            id: "commitment-fears",
            title: "4. Commitment Fears",
            content:
              "He shows warmth and consistency in private but avoids labels, future talk, or meeting your friends and family. Commitment fear often stems from past hurt or attachment style rather than a lack of interest. If his actions say 'I care' while his words say 'I cannot,' recognise the split for what it is: attraction that has not yet found the courage to commit.",
          },
        ],
      },
      {
        id: "mixed-signals",
        title: "Mixed Signals: When His Actions Don't Match His Words",
        content:
          "Sometimes a man says the right things but his behaviour tells a different story. Mixed signals are confusing because they create hope without reliability.\n\nInconsistent texting — long, engaged conversations followed by days of silence — suggests fluctuating interest rather than genuine investment. Avoiding plans or cancelling last minute repeatedly signals that you are not a priority, regardless of what he says. Hot-and-cold behaviour — warm one week, distant the next — often reflects internal conflict or divided attention rather than genuine feelings for you.\n\nThe rule is simple: consistent actions matter more than promises. A man who wants you will show up, not just talk about showing up. When words and actions conflict, always trust the actions.",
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
      {
        id: "tip-nervousness-vs-disinterest",
        title: "Nervousness is not the opposite of interest — it is often proof of it",
        content:
          "When a man stumbles over his words or fidgets around you, do not confuse his nerves for disinterest. Nervousness signals that you affect him. The key is to distinguish anxious energy from avoidant behaviour. Anxiety wants connection but fears it; disinterest simply does not care.",
        authorName: "Marcus Bennett",
        authorCredentials: "ICF-Certified Coach · Dating & Attachment Specialist",
      },
      {
        id: "tip-attraction-vs-readiness",
        title: "Do not confuse attraction with readiness",
        content:
          "He can genuinely like you and still be unable to offer a relationship. His past may be unresolved, his life circumstances may be overwhelming, or he may simply not be ready. Recognise the difference: his feelings for you may be real, but timing matters. Protect your heart by looking for both attraction and availability.",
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
      {
        id: "table-strong-vs-weak",
        caption: "Strong Signals vs Weak Signals",
        headers: ["Strong Signal", "Weak Signal"],
        rows: [
          [
            "He makes future plans with you — trips, events, shared milestones",
            "He likes your social media posts but does not initiate real conversations",
          ],
          [
            "He shows consistent effort over weeks — reliable, predictable, present",
            "He gives occasional attention in bursts, then disappears for days",
          ],
          [
            "He introduces you to his close friends and family",
            "He gives random compliments but avoids integrating you into his life",
          ],
          [
            "He communicates reliably and responds thoughtfully at reasonable hours",
            "He only texts late at night and keeps conversations shallow or short",
          ],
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
      {
        id: "h-faq-9",
        question: "Why does he act nervous around me?",
        answer:
          "Nervousness often signals that you affect him. Fidgeting, stumbling over words, blushing, or awkward humour are common signs of attraction-related anxiety. These reactions mean he cares about your impression of him. The key is to distinguish nervous interest from disinterest — and nervousness is usually proof of the former.",
      },
      {
        id: "h-faq-10",
        question: "Can he like me but not want a relationship?",
        answer:
          "Yes. Attraction and readiness are separate things. He may genuinely care for you while being held back by unresolved past relationships, emotional unavailability, life circumstances, or commitment fears. His feelings can be real even if he cannot act on them in the way you deserve. Recognising this difference helps you avoid taking his limitations personally.",
      },
      {
        id: "h-faq-11",
        question: "What should I do when he sends mixed signals?",
        answer:
          "Mixed signals — inconsistent texting, avoiding plans, hot-and-cold behaviour — usually mean fluctuating interest or internal conflict. The most reliable response is to stop overanalysing and start observing patterns. When words and actions conflict, trust the actions. If the inconsistency continues, consider having an honest conversation about what you are looking for.",
      },
    ],
    summary:
      "The signs that matter most are rarely loud. They live in the small, repeated choices a man makes: showing up reliably, remembering your life, including you in his world, and letting you see his vulnerable side. Nervousness — the fidgeting, the stumbled words — often confirms that you affect him. But attraction alone is not enough. A man can like you and still not be ready for what that means. Recognising the difference between interest and availability is one of the most protective skills you can develop. Trust patterns over moments, trust your gut, and when the moment feels right, choose clarity over waiting.",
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
      { id: "h-c13", text: "He shows nervous signs around me (fidgeting, stumbling, blushing)", checked: false },
      { id: "h-c14", text: "I can tell the difference between his attraction and his readiness for a relationship", checked: false },
    ],
  },
  seo: {
    title:
      "30 Signs He Likes You: How to Tell a Guy Is Interested in You (2026)",
    description:
      "Learn the 30 clearest signs he likes you — from texting habits and body language to nervous signals and the difference between attraction and readiness. Expert dating advice from LoveVerse relationship coaches.",
    canonical:
      "https://www.myloveverse.com/relationship-advice/dating-tips/signs-he-likes-you",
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