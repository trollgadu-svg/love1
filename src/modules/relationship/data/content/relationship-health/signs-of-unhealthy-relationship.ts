/**
 * LoveVerse — Relationship Advice Hub
 * Pillar article: "Signs of an Unhealthy Relationship"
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
  id: "signs-of-unhealthy-relationship",
  slug: "signs-of-unhealthy-relationship",
  title: "Signs of an Unhealthy Relationship: 30 Warning Signs Not to Ignore",
  subtitle:
    "Learn to recognise the red flags before they become crises. A clear-eyed guide to identifying unhealthy relationship patterns and knowing when to seek help or leave.",
  excerpt:
    "Is your relationship healthy or harmful? Learn the 30 key signs of an unhealthy relationship, from subtle emotional manipulation to obvious abuse. Includes when to seek help, how to leave safely, and how to heal afterward.",
  category: category("relationship-health"),
  author: getAuthor("elena-rodriguez"),
  publishedAt: "2026-04-25",
  updatedAt: "2026-07-05",
  readingTime: 0,
  featuredImage:
    "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782841093/resized_pexels-gustavo-fring-6870554_jxnudk.webp",
  images: [],
  tags: [
    "signs of unhealthy relationship",
    "toxic relationship signs",
    "red flags in relationships",
    "abusive relationship",
    "bad relationship signs",
    "relationship red flags",
    "emotional abuse",
  ],
  relatedArticles: ["how-to-fix-a-relationship", "how-to-build-trust-in-a-relationship", "how-to-communicate-better-in-a-relationship"],
  factChecked: true,
  factCheckedBy: "LoveVerse Relationship Editorial Team",
  content: {
    quickAnswer: {
      question: "What are the signs of an unhealthy relationship?",
      answer:
        "Unhealthy relationships show patterns, not just isolated incidents. Watch for control, contempt, isolation, inconsistency, fear of expressing yourself, walking on eggshells, and feeling like you are losing yourself. The biggest sign is how you feel: anxious, small, exhausted, or afraid. Trust your instincts.",
      detailedAnswer:
        "Unhealthy relationships often start slowly. The red flags appear as 'passion' or 'intensity' — but over time, they become control and fear. Knowing the signs early can save you years of pain. The difference between a rough patch and an unhealthy relationship is pattern: unhealthy relationships have persistent, recurring behaviours that do not change despite conversations, effort, or promises. If you feel worse about yourself more often than you feel good, that is not a rough patch — it is a warning sign.",
    },
    keyTakeaways: [
      "Control and love are opposites — love expands your freedom; control shrinks it.",
      "How they treat waitstaff, strangers, and people who cannot do anything for them reveals their true character.",
      "Isolation from friends and family is one of the most dangerous red flags.",
      "Your body often knows before your mind admits it — pay attention to physical signs of anxiety.",
      "You deserve respect, safety, and freedom — not fear, control, or walking on eggshells.",
      "Gaslighting makes you doubt your own reality — if you constantly question your memory, something is wrong.",
      "Love-bombing (intense early affection followed by withdrawal) is manipulation, not love.",
      "Leaving is not failure — staying in something that destroys you is not noble.",
    ],
    sections: [
      {
        id: "the-spectrum",
        title: "The Spectrum: Unhealthy vs. Abusive",
        content:
          "Not every unhealthy relationship is abusive, but every abusive relationship starts as unhealthy. Understanding the spectrum helps you recognise where your relationship falls and what action is needed.\n\nThe difference is often frequency, intent, and severity:\n\n- Unhealthy: Patterns that erode connection over time — criticism, withdrawal, contempt, control, inconsistency. These patterns can sometimes be addressed if both partners are willing to change.\n\n- Abusive: Patterns designed to control, intimidate, or harm — threats, violence, coercion, gaslighting, extreme control. Abuse requires professional intervention and, often, safe exit.\n\nBoth require honest attention, but abuse demands a fundamentally different response: safety first, not relationship repair.",
      },
      {
        id: "the-30-warning-signs",
        title: "30 Warning Signs of an Unhealthy Relationship",
        content:
          "These signs appear on a spectrum. One or two signs may indicate a rough patch. Multiple signs, especially in combination, indicate a pattern that needs attention.\n\n1. Walking on eggshells around them — you constantly watch what you say and do.\n2. Fear of expressing your true opinion — you censor yourself to keep the peace.\n3. They isolate you from friends or family — gradually or overtly.\n4. Consistent criticism disguised as 'help,' 'jokes,' or 'just being honest.'\n5. They monitor your phone, social media, emails, or whereabouts.\n6. You feel like you are 'too much' or 'not enough' — never quite right.\n7. Apologising for things that are not your fault — constantly.\n8. They make all the decisions without consulting you.\n9. You have lost touch with who you used to be — your interests, energy, friends.\n10. Physical hostility — throwing things, blocking doors, aggressive posturing.\n11. They threaten to leave or hurt themselves when you try to end the relationship.\n12. Gaslighting — making you doubt your own memory, perception, or sanity.\n13. They compare you to others to make you feel inferior.\n14. Intensity that moves too fast — love-bombing early on with future promises.\n15. Inconsistency between what they say and what they do — words do not match actions.\n16. You feel exhausted after spending time with them.\n17. Sexual pressure or disregard for your boundaries around intimacy.\n18. Financial control or exploitation — monitoring spending, withholding money.\n19. They minimise your feelings or achievements.\n20. Double standards — rules for you, not for them.\n21. A persistent sense that something is wrong but you cannot name it.\n22. They use your vulnerabilities against you during disagreements.\n23. You feel responsible for managing their emotions.\n24. They guilt-trip you when you want to spend time apart.\n25. You have stopped seeing friends because it is 'not worth the drama.'\n26. You feel like you are performing a role rather than being yourself.\n27. They punish you with silence, withdrawal, or coldness.\n28. You make excuses for their behaviour to others.\n29. They mock your interests, values, or beliefs.\n30. You are afraid of what might happen if you leave.",
      },
      {
        id: "the-difference",
        title: "Bad Days vs. Bad Relationships: How to Tell the Difference",
        content:
          "Every relationship has difficult moments. How do you tell the difference between a rough patch and a fundamentally unhealthy dynamic?\n\nAsk yourself these five questions honestly:\n\n1. Is this a pattern or an isolated incident? Patterns repeat; incidents are rare.\n\n2. Do they take responsibility when they hurt you? Or do they deflect, minimise, or blame you?\n\n3. Do you feel safe being completely honest with them? Or do you edit yourself?\n\n4. Do you feel better after most interactions with them? Or do you feel drained, anxious, or small?\n\n5. Would you tell a close friend to accept this treatment from their partner?\n\nIf you answered 'pattern,' 'no,' 'no,' 'no,' and 'no' — your relationship may be unhealthy. Trust that assessment. We often have clearer judgment about others' situations than our own.",
      },
      {
        id: "gaslighting",
        title: "Gaslighting: The Invisible Abuse That Makes You Doubt Your Reality",
        content:
          "Gaslighting is a manipulation tactic where someone makes you doubt your own reality. It is one of the most dangerous forms of emotional abuse because it erodes your ability to trust yourself — and without self-trust, you cannot leave or protect yourself.\n\nSigns of gaslighting:\n- They deny saying things they clearly said ('I never said that, you are imagining things')\n- They tell you that you are 'too sensitive' or 'imagining things' when you express hurt\n- They rewrite shared history to suit their narrative ('That never happened')\n- They question your memory, perception, or sanity ('You are crazy,' 'You are paranoid')\n- They trivialise your emotions ('You are overreacting,' 'It was just a joke')\n- You find yourself apologising for things you did not do\n- You constantly second-guess your own perception of reality\n\nIf this is happening, seek support from a therapist or trusted friend. You do not have to navigate this alone.",
      },
      {
        id: "love-bombing",
        title: "Love-Bombing: When Intensity Is Actually Control",
        content:
          "Love-bombing is overwhelming affection, attention, gifts, and promises early in a relationship. It creates rapid emotional bonding — and makes the subsequent withdrawal feel like your fault. This is not love; it is manipulation designed to create dependency before revealing the controlling behaviour underneath.\n\nWatch for these signs:\n- 'I have never felt this way about anyone' — very early on\n- Constant texting, calling, and demanding your attention from the start\n- They want to move in together, get married, or make major commitments very quickly\n- You feel like you have found your 'soulmate' within weeks\n- They become cold, distant, or critical once you are emotionally invested\n- The early intensity gives way to criticism, control, or withdrawal\n\nHealthy love builds gradually, deepening as trust is earned. Love-bombing bypasses your natural caution to lock you in before you see who they really are.",
      },
      {
        id: "the-cost",
        title: "What an Unhealthy Relationship Costs You",
        content:
          "Staying in an unhealthy relationship does not just hurt emotionally — it affects every part of your life:\n\n- Your health: chronic stress, anxiety, depression, physical symptoms like headaches, digestive issues, insomnia, weakened immune system\n- Your self-esteem: you start believing the criticism and internalise the negative messages\n- Your other relationships: you withdraw from friends and family, often because the unhealthy partner isolates you or makes connection with others difficult\n- Your career: mental exhaustion affects focus, performance, and ambition\n- Your identity and future: you lose touch with who you are, what you enjoy, and what you value — and years are lost in a cycle that does not change\n\nThe cost of leaving is scary. The cost of staying is higher — and it compounds every day you stay.",
      },
      {
        id: "why-we-stay",
        title: "Why People Stay in Unhealthy Relationships",
        content:
          "Understanding why you stay is the first step toward leaving. These reasons are not excuses — they are explanations that help you see the psychological traps that keep people in harmful situations:\n\n- Hope (expecting change): 'They used to be so kind' or 'They promise they will change.' Hope keeps you waiting for a version of them that may never return.\n\n- Fear: 'I cannot be alone,' 'What if they hurt me, the kids, or the pets?' Fear is a powerful prison.\n\n- Financial dependence: shared resources, debt, housing, children — practical barriers can feel insurmountable.\n\n- Children or family pressure: 'Stay for the kids' or 'Family does not give up.'\n\n- Normalisation: 'This is just how relationships are' or 'It is not that bad.'\n\n- Love (emotional attachment): you genuinely care for them despite the harm. This is one of the hardest traps because your love is real, even if the relationship is not healthy.\n\n- Low self-esteem: you do not believe you deserve better. The unhealthy relationship has convinced you of this.\n\nNone of these reasons make staying safe. But understanding them helps you plan your exit with compassion for yourself.",
      },
      {
        id: "trauma-bond",
        title: "Trauma Bond vs Healthy Attachment",
        content:
          "A trauma bond forms through intermittent reinforcement — cycles of intense affection followed by withdrawal or mistreatment. This creates emotional highs and lows that mimic passion but are actually addiction. The brain becomes hooked on the 'good moments,' making leaving feel impossible even when the relationship causes significant harm.\n\nKey features of trauma bonding:\n- You defend their harmful behaviour to others\n- You crave the 'good version' of them\n- You minimise the abuse because of occasional kindness\n- Leaving triggers withdrawal-like symptoms: anxiety, obsession, longing\n\nHealthy attachment, by contrast, is stable and secure. It does not require suffering to feel meaningful. In a healthy attachment:\n- Consistency replaces chaos\n- Safety replaces anxiety\n- Respect replaces intermittent reward\n- You feel free, not trapped\n\nThe difference is fundamental: trauma bonds are addictive; healthy attachments are nourishing. If you feel addicted to someone who hurts you, that is a trauma bond — not love.",
      },
      {
        id: "when-to-leave",
        title: "When It Is Time to Leave: No Questions Asked",
        content:
          "You do not need permission to leave a relationship that hurts you. But these signs mean it is time to leave, no questions asked:\n\n- Physical violence — even once. Once violence occurs, the risk of it happening again is significantly higher.\n- Threats of violence or suicide to control you.\n- Consistent emotional abuse that does not change despite conversations, therapy, or promises.\n- You feel afraid of them — genuinely, physically, or emotionally afraid.\n- You have tried therapy, help, conversations, and nothing changed.\n- Staying means losing yourself entirely — you no longer recognise who you are.\n- Your children are being harmed, endangered, or exposed to harm.\n\nLeaving is not failure. It is choosing yourself, your safety, and your future.",
      },
      {
        id: "how-to-leave",
        title: "How to Leave Safely: A Practical Guide",
        content:
          "If you need to leave an unhealthy or abusive relationship, prioritise safety above everything else:\n\n1. Plan ahead — do not announce your departure in the heat of an argument. Leave when your partner is not home if possible.\n\n2. Have a safe place to go — a trusted friend, family member, or domestic violence shelter.\n\n3. Keep important documents — ID, passport, bank records, children's documents — accessible and ready to go.\n\n4. Prepare financial resources — have your own bank account, cash, and access to money.\n\n5. Tell a trusted person about your plan — do not do this alone.\n\n6. Change passwords — all of them: email, social media, banking, phone.\n\n7. Pack a bag with essentials in advance — clothes, medications, phone charger, important items.\n\n8. If in immediate danger, call emergency services or a domestic violence hotline.\n\n9. After leaving, block or limit contact completely — no loopholes, no 'one last conversation.'\n\n10. Seek professional support — a therapist, support group, or domestic violence advocate.\n\nYou can do this. Help is available. You are not alone.",
      },
      {
        id: "healing-after",
        title: "Healing After an Unhealthy Relationship",
        content:
          "Leaving is the first step. Healing takes time, patience, and intentional effort — but it is possible.\n\nSteps for healing:\n- Work with a therapist trained in trauma or abuse recovery\n- Rebuild your support system — reconnect with friends and family you may have drifted from\n- Rediscover who you are outside the relationship — your interests, values, preferences\n- Journal to process your experience and track your healing\n- Expect mixed feelings — grief, relief, fear, hope, anger, sadness. All of it is normal.\n- Do not rush into a new relationship — give yourself time to heal and rebuild your sense of self\n- Be patient with yourself — healing is not linear. Some days will be hard. That does not mean you are not making progress.\n\nHealing is not about forgetting. It is about integrating the experience so it no longer controls you — and emerging stronger, wiser, and more capable of choosing healthy love.",
      },
    ],
    expertTips: [
      {
        id: "tip-trust-body",
        title: "Your body knows before your mind admits it",
        content:
          "Pay attention to your physical reactions when you are with them. Tight chest, stomach knots, shallow breathing, tension in your shoulders — your body is signalling danger even if your mind is making excuses. Our nervous system picks up threat cues before our conscious mind processes them. Learn to trust that signal.",
        authorName: "Elena Rodriguez",
        authorCredentials: "Relationship Coach · Communication Specialist",
      },
      {
        id: "tip-friend-test",
        title: "The friend test never lies",
        content:
          "Would you tell your best friend to stay in this relationship? If not, why are you staying? We often have much clearer insight into others' situations than our own. Use that clarity. Imagine your best friend described their relationship exactly as yours is. What would you tell them? Now tell yourself the same thing.",
        authorName: "Elena Rodriguez",
        authorCredentials: "Relationship Coach · Communication Specialist",
      },
      {
        id: "tip-leaving-is-strength",
        title: "Leaving is not weakness — it is courage",
        content:
          "Many people stay because they think leaving means they failed. In reality, leaving an unhealthy relationship is one of the most courageous things you can do. It means you value yourself enough to choose your wellbeing over familiarity. That is not weakness. That is profound strength.",
        authorName: "Elena Rodriguez",
        authorCredentials: "Relationship Coach · Communication Specialist",
      },
      {
        id: "tip-you-deserve-peace",
        title: "You deserve peace, not a project",
        content:
          "A relationship should not feel like a full-time job of fixing, managing, or surviving. You deserve a relationship that feels like rest, not work. If your relationship requires constant emotional labour just to feel okay, that is not a healthy relationship — it is an exhausting one.",
        authorName: "Elena Rodriguez",
        authorCredentials: "Relationship Coach · Communication Specialist",
      },
    ],
    tables: [
      {
        id: "table-red-flags",
        caption: "Red flags by category and healthy alternatives",
        headers: ["Category", "Red Flags", "Healthy Alternative"],
        rows: [
          ["Communication", "Stonewalling, gaslighting, silent treatment, contempt", "Honest, respectful dialogue even when difficult"],
          ["Control", "Isolation, monitoring, unilateral decision-making", "Freedom to be yourself and share decisions"],
          ["Respect", "Criticism, contempt, name-calling, mockery", "Kindness and respect even during disagreements"],
          ["Boundaries", "Pressure, guilt-tripping, ignoring 'no'", "Honouring limits without question or punishment"],
          ["Trust", "Jealousy, checking phone, accusations, secrecy", "Freedom with accountability, trust without surveillance"],
          ["Safety", "Threats, physical intimidation, violence", "Physical and emotional safety always"],
          ["Equality", "Double standards, one person has all the power", "Shared power, mutual decision-making"],
        ],
      },
      {
        id: "table-leaving-signs",
        caption: "Signs it is time to leave vs. signs the relationship can be repaired",
        headers: ["Signs It Is Time to Leave", "Signs Repair May Be Possible"],
        rows: [
          ["Physical violence has occurred", "No violence, both willing to change"],
          ["Emotional abuse is consistent and unaddressed", "Both partners take responsibility"],
          ["You feel afraid of your partner", "You feel safe expressing your needs"],
          ["Your partner refuses to seek help", "Your partner is willing to attend therapy"],
          ["The same patterns repeat with no real change", "There is genuine effort and progress over time"],
          ["You have lost yourself completely", "You still have a sense of who you are"],
          ["Children are being harmed or exposed to harm", "Children are safe and not exposed to toxicity"],
        ],
      },
    ],
    faqs: [
      {
        id: "ur-1",
        question: "Is my relationship unhealthy or just going through a hard time?",
        answer:
          "A hard time has a clear cause, improves with effort, and does not make you feel fundamentally unsafe or worthless. An unhealthy relationship has persistent patterns that do not change despite both people's efforts. The key difference is pattern: hard times pass; unhealthy patterns persist and often worsen.",
      },
      {
        id: "ur-2",
        question: "Can an unhealthy relationship be fixed?",
        answer:
          "If both people genuinely want to change, take consistent action, and the unhealthy patterns are not abusive, yes. But if the patterns are abusive (control, violence, humiliation), professional intervention is needed — and the abused person's safety comes first. Some relationships cannot and should not be saved.",
      },
      {
        id: "ur-3",
        question: "What if I am the one exhibiting unhealthy behaviours?",
        answer:
          "Self-awareness is the first step. Take responsibility, seek therapy, and commit to genuine change. You can break patterns — but it requires honesty, accountability, and often professional support. The most important thing is to stop the harmful behaviour immediately, not to make excuses.",
      },
      {
        id: "ur-4",
        question: "How do I know if I am being gaslit?",
        answer:
          "Common signs: you constantly second-guess yourself, you apologise for things you did not do, you feel like you are 'going crazy,' your version of events is regularly contradicted, and you find yourself collecting 'evidence' to prove your reality. Talk to a therapist or trusted friend to verify your experience.",
      },
      {
        id: "ur-5",
        question: "What if I have nowhere to go?",
        answer:
          "National domestic violence hotlines can help you create a safety plan, find emergency housing, and access resources. In the US, call 1-800-799-7233. Many countries have similar services. Shelters, support groups, and advocates exist to help people in exactly your situation. You do not have to figure this out alone.",
      },
      {
        id: "ur-6",
        question: "What if I still love them?",
        answer:
          "You can love someone and still need to leave them. Love does not make an unhealthy relationship healthy. You can hold love for who they could be while accepting who they actually are. Your love is real, but it is not enough to change someone who does not want to change.",
      },
      {
        id: "ur-7",
        question: "How long does it take to heal after an unhealthy relationship?",
        answer:
          "Healing timelines vary. Initial relief may come quickly, but deep healing — rebuilding self-trust, processing the trauma, learning to choose healthy partners — typically takes months to years. Be patient with yourself. Healing is not linear, and that is normal.",
      },
      {
        id: "ur-8",
        question: "What is the difference between healthy conflict and emotional abuse?",
        answer:
          "Healthy conflict focuses on specific issues, uses respectful language, allows both partners to speak, and ends with repair or understanding. Emotional abuse involves contempt, control, humiliation, gaslighting, threats, and patterns designed to dominate. One seeks resolution; the other seeks power.",
      },
    ],
    summary: "Unhealthy relationships are defined by control, contempt, isolation, and fear — not respect, safety, and freedom. Trust your instincts: if something feels wrong, it probably is. Name what is happening and seek support. Whether you address the patterns, seek professional help, or leave, your safety and wellbeing come first. You deserve a relationship built on respect, safety, and freedom — not control, fear, and exhaustion.",
    checklist: [
      { id: "ur-c1", text: "I feel safe expressing my true thoughts and feelings", checked: false },
      { id: "ur-c2", text: "I can see my friends and family without guilt or drama", checked: false },
      { id: "ur-c3", text: "My boundaries are respected without needing to justify them", checked: false },
      { id: "ur-c4", text: "I do not fear my partner's reactions when I speak up", checked: false },
      { id: "ur-c5", text: "I still recognise who I am in this relationship", checked: false },
      { id: "ur-c6", text: "Arguments end with understanding, not more distance or punishment", checked: false },
      { id: "ur-c7", text: "I feel lighter, not heavier, after most conversations with my partner", checked: false },
      { id: "ur-c8", text: "I am not walking on eggshells or censoring myself", checked: false },
      { id: "ur-c9", text: "My partner takes responsibility when they hurt me", checked: false },
      { id: "ur-c10", text: "I do not make excuses for my partner's behaviour to others", checked: false },
      { id: "ur-c11", text: "My partner does not monitor my phone, social media, or whereabouts", checked: false },
      { id: "ur-c12", text: "I have not lost touch with my friends, interests, or identity", checked: false },
      { id: "ur-c13", text: "Decisions are made together, not unilaterally", checked: false },
      { id: "ur-c14", text: "I do not feel responsible for managing my partner's emotions", checked: false },
      { id: "ur-c15", text: "I trust my own perception of reality", checked: false },
    ],
  },
  seo: {
    title: "Signs of an Unhealthy Relationship: 30 Warning Signs Not to Ignore (2026)",
    description:
      "Learn to recognise the 30 warning signs of an unhealthy relationship. Covers emotional abuse, gaslighting, love-bombing, control tactics, and when to seek help or leave safely.",
    canonical: "https://www.myloveverse.com/relationship-advice/relationship-health/signs-of-unhealthy-relationship",
    ogImage: HUB_OG_IMAGE,
    ogImageAlt: "Signs of an unhealthy relationship guide",
    keywords: [
      "signs of unhealthy relationship",
      "toxic relationship signs",
      "red flags in relationships",
      "abusive relationship",
      "bad relationship signs",
      "relationship advice",
      "emotional abuse",
      "gaslighting",
    ],
    schemaType: "Article",
  },
};

export default article;