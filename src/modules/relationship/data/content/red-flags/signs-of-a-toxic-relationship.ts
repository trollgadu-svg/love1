/**
 * LoveVerse — Relationship Advice Hub
 * Pillar article: "Signs of a Toxic Relationship"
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
  id: "signs-of-a-toxic-relationship",
  slug: "signs-of-a-toxic-relationship",
  title: "Signs of a Toxic Relationship: 30 Warning Signs You Should Not Ignore",
  subtitle:
    "Recognise the patterns of emotional abuse, manipulation, gaslighting, control, and isolation. A therapist-backed guide to identifying toxicity and knowing what to do next.",
  excerpt:
    "Learn the 30 clearest signs of a toxic relationship, including emotional abuse, manipulation, gaslighting, controlling behaviour, and isolation. Includes expert tips, real examples, when to leave, and how to get help.",
  category: category("red-flags"),
  author: getAuthor("dr-elena-rivera"),
  publishedAt: "2026-07-01",
  updatedAt: "2026-07-04",
  readingTime: 28,
  featuredImage:
    "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782841093/resized_dollar-gill-SvY5FMKdBCk-unsplash_srr1sk.webp",
  images: [],
  tags: [
    "toxic relationship",
    "signs of a toxic relationship",
    "toxic partner",
    "relationship toxicity",
    "unhealthy relationship",
    "toxic relationship signs",
    "emotional abuse",
  ],
  relatedArticles: [
    "relationship-red-flags",
    "green-flags-healthy-relationship",
    "healthy-relationship-boundaries",
    "signs-of-unhealthy-relationship",
    "how-to-fix-a-relationship",
  ],
  factChecked: true,
  factCheckedBy: "LoveVerse Relationship Editorial Team",
  content: {
    quickAnswer: {
      question: "What are the signs of a toxic relationship?",
      answer:
        "A toxic relationship is characterised by consistent patterns of control, disrespect, manipulation, and emotional harm. Key warning signs include feeling drained or anxious after interacting, walking on eggshells, being blamed for everything, having your boundaries ignored, being isolated from loved ones, experiencing emotional or verbal abuse, and feeling like you have lost yourself. If these patterns are consistent, the relationship is toxic and needs serious attention — or may need to end.",
      detailedAnswer:
        "Toxicity in relationships is not about occasional conflict or difficult periods — every relationship has those. Toxicity is about consistent, recurring patterns of behaviour that harm one or both partners' mental health, self-esteem, and wellbeing. These patterns include emotional abuse (criticism, contempt, blame), manipulation (guilt-tripping, gaslighting, playing the victim), controlling behaviour (monitoring, dictating, restricting), isolation (cutting you off from friends and family), and a fundamental lack of respect for your autonomy and boundaries. One of the most insidious aspects of toxic relationships is that they often develop gradually — the behaviour starts small and escalates over time, making it harder to recognise and leave. If you are wondering whether your relationship is toxic, pay attention to how you feel most of the time. Your feelings are valid data — trust them.",
    },
    keyTakeaways: [
      "Toxicity is about consistent patterns of harm, not occasional conflict.",
      "Emotional abuse is just as damaging as physical abuse, even though it leaves no visible scars.",
      "Gaslighting makes you question your own reality — it is one of the most harmful toxic behaviours.",
      "Controlling behaviour often starts small and escalates gradually, making it hard to recognise.",
      "Isolation from friends and family is a major red flag that the relationship may be toxic.",
      "You do not need to prove the relationship is toxic to leave — if it consistently harms you, that is enough.",
      "Help is available — hotlines, therapists, and support groups can help you heal and move forward.",
    ],
    sections: [
      {
        id: "what-is-toxicity",
        title: "What Is a Toxic Relationship?",
        content:
          "A toxic relationship is one where consistent patterns of behaviour harm one or both partners' mental health, self-esteem, and overall wellbeing. Toxicity is not about occasional conflict — all relationships have conflict. It is about recurring, predictable patterns that leave one or both people feeling worse about themselves, not better.\n\nKey characteristics of toxic relationships:\n- Imbalance of power — one person controls, the other feels powerless\n- Lack of respect — boundaries are ignored, feelings are dismissed\n- Consistent negativity — criticism, blame, and contempt are the norm\n- Emotional harm — you feel anxious, drained, or small after interactions\n- Lack of repair — apologies are rare, and patterns do not change\n\nToxic relationships exist on a spectrum. Some are mildly toxic with intermittent good times; others are severely toxic with consistent abuse. Both are harmful, though the severity determines what you need to do next.",
      },
      {
        id: "thirty-warning-signs",
        title: "30 Warning Signs of a Toxic Relationship",
        content:
          "Here are 30 signs that your relationship may be toxic. No relationship will have all of these, but the more signs present, the more concerning the situation. Pay attention to consistent patterns, not isolated incidents.",
        subsections: [
          {
            id: "sign-1",
            title: "1. You Walk on Eggshells",
            content:
              "You constantly monitor what you say and do to avoid triggering your partner's anger, criticism, or withdrawal. You feel tense and anxious, never fully relaxed in their presence.",
          },
          {
            id: "sign-2",
            title: "2. You Are Blamed for Everything",
            content:
              "No matter what goes wrong, you are held responsible. Your partner rarely — if ever — takes accountability for their actions. Everything is twisted to be your fault.",
          },
          {
            id: "sign-3",
            title: "3. Your Boundaries Are Ignored",
            content:
              "You have clearly communicated your limits, but they are consistently crossed. Your partner pushes back, guilt-trips you, or simply ignores your boundaries.",
          },
          {
            id: "sign-4",
            title: "4. You Feel Drained After Interactions",
            content:
              "Instead of feeling energised or connected after spending time together, you feel exhausted, anxious, or emotionally depleted. The relationship takes more than it gives — this is emotional exhaustion, not simply feeling lonely.",
          },
          {
            id: "sign-5",
            title: "5. You Are Constantly Criticised",
            content:
              "Nothing you do is good enough. Your partner criticises your choices, your work, your opinions — constantly finding fault with what you do rather than who you are. This is about your actions, not your worth.",
          },
          {
            id: "sign-6",
            title: "6. Your Partner Plays the Victim",
            content:
              "Even when they hurt you, they find a way to become the victim. They deflect responsibility, highlight their own suffering, and make you feel guilty for being hurt. This deflects blame rather than making you carry their emotions.",
          },
          {
            id: "sign-7",
            title: "7. You Are Isolated from Loved Ones",
            content:
              "Your partner discourages or prevents you from spending time with friends and family. They make you feel guilty for maintaining other relationships or create conflict around them.",
          },
          {
            id: "sign-8",
            title: "8. You Feel Controlled",
            content:
              "Your partner controls aspects of your life — what you wear, who you see, where you go, how you spend money, and your schedule. They demand to know where you are at all times and require constant check-ins. Decisions are not made together; they are dictated.",
          },
          {
            id: "sign-9",
            title: "9. You Question Your Own Reality (Gaslighting)",
            content:
              "Your partner denies things they said or did, tells you you are overreacting, or reframes events in ways that make you doubt your memory and perception. You find yourself apologising for things you are not sure happened.",
          },
          {
            id: "sign-10",
            title: "10. Apologies Are Never Followed by Change",
            content:
              "Your partner may apologise — but the behaviour never changes. Apologies are tools to end the conflict, not expressions of genuine remorse or commitment to growth.",
          },
          {
            id: "sign-11",
            title: "11. You Are Belittled or Humiliated",
            content:
              "Your partner makes fun of you, puts you down in front of others, or dismisses your achievements and feelings. While criticism targets your actions, belittling attacks your worth as a person — you feel smaller and less confident than you used to be.",
          },
          {
            id: "sign-12",
            title: "12. You Are Subject to Mood Swings",
            content:
              "Your partner's mood shifts unpredictably — warm one moment, cold or angry the next. You never know which version of them you will get, which keeps you off-balance.",
          },
          {
            id: "sign-13",
            title: "13. You Are Expected to Meet All Their Needs",
            content:
              "Your partner expects you to be their everything — therapist, caretaker, entertainer, source of validation. They do not have a strong support system outside the relationship and rely entirely on you.",
          },
          {
            id: "sign-14",
            title: "14. Your Success Is Met with Jealousy",
            content:
              "Instead of celebrating your achievements, your partner downplays them, changes the subject, or subtly undermines your confidence. They seem threatened by your success.",
          },
          {
            id: "sign-15",
            title: "15. You Are Punished with Silence",
            content:
              "When your partner is upset, they give you the silent treatment — withdrawing affection, communication, and presence as punishment. You are expected to chase them and apologise.",
          },
          {
            id: "sign-16",
            title: "16. You Feel Responsible for Their Emotions",
            content:
              "You feel like you have to manage your partner's mood, keep them happy, and avoid upsetting them. While playing the victim deflects blame, this sign is about you actively carrying the emotional labour of regulating their feelings.",
          },
          {
            id: "sign-17",
            title: "17. You Are Accused of Things You Did Not Do",
            content:
              "Your partner accuses you of cheating, lying, or not caring, without evidence. These accusations feel like projection — they may be accusing you of what they are doing or feeling.",
          },
          {
            id: "sign-18",
            title: "18. You Have Given Up Parts of Yourself",
            content:
              "You have stopped doing hobbies you loved, stopped seeing friends, changed your appearance, or abandoned goals to keep the peace or please your partner.",
          },
          {
            id: "sign-19",
            title: "19. Your Partner Breaks or Throws Things",
            content:
              "Physical aggression towards objects — punching walls, breaking items, throwing things — is a form of intimidation and a predictor of escalation to physical violence.",
          },
          {
            id: "sign-20",
            title: "20. You Are Threatened with Abandonment",
            content:
              "Your partner threatens to leave you, divorce you, or end the relationship during arguments as a way to control you. The threat of abandonment is used as a weapon.",
          },
          {
            id: "sign-21",
            title: "21. Your Partner Checks Your Phone and Messages",
            content:
              "They demand access to your phone, social media, and messages. They accuse you of hiding things and use surveillance to control you. Trust is completely absent.",
          },
          {
            id: "sign-22",
            title: "22. You Feel Lonely in the Relationship",
            content:
              "Despite being in a relationship, you feel deeply alone. While feeling drained is about emotional exhaustion, feeling lonely is about the absence of connection — you are together but not truly seen or understood.",
          },
          {
            id: "sign-23",
            title: "23. Your Partner Uses Your Vulnerabilities Against You",
            content:
              "Things you shared in confidence — your insecurities, past trauma, fears — are used as ammunition during arguments or to manipulate you.",
          },
          {
            id: "sign-24",
            title: "24. You Are Always Wrong",
            content:
              "No matter your perspective, experience, or evidence, your partner always finds a way to prove you wrong. Being right is more important to them than understanding you.",
          },
          {
            id: "sign-25",
            title: "25. Your Partner Keeps Score",
            content:
              "They bring up past mistakes, tally what they have done for you, and use history as leverage in current disagreements. The relationship feels transactional, not loving.",
          },
          {
            id: "sign-26",
            title: "26. You Have Changed Drastically",
            content:
              "Friends and family say you seem different — less confident, more anxious, withdrawn. You may not recognise yourself compared to who you were before the relationship.",
          },
          {
            id: "sign-28",
            title: "28. You Feel Hopeless About Change",
            content:
              "You have tried talking, pleading, negotiating, and hoping things will get better. But patterns repeat, promises are broken, and you have lost faith that change is possible.",
          },
          {
            id: "sign-29",
            title: "29. Your Partner Threatens Self-Harm to Control You",
            content:
              "They threaten to hurt themselves if you leave or if you do not do what they want. This is a form of emotional manipulation and should be taken seriously — call emergency services if needed.",
          },
          {
            id: "sign-30",
            title: "30. You Are Physically Intimidated or Hurt",
            content:
              "Any form of physical violence — hitting, pushing, grabbing, restraining — is never acceptable. If you have been physically harmed, seek help immediately.",
          },
        ],
      },
      {
        id: "emotional-abuse",
        title: "Emotional Abuse: The Hidden Wound",
        content:
          "Emotional abuse is a pattern of behaviour that attacks your self-worth, confidence, and emotional wellbeing. It is often harder to recognise than physical abuse because the wounds are invisible, but the damage is just as real.\n\nCommon forms of emotional abuse:\n- Constant criticism and put-downs\n- Humiliation and public embarrassment\n- Blaming you for everything\n- Dismissing your feelings ('You are too sensitive')\n- Withholding affection as punishment\n- Comparing you unfavourably to others\n- Making you feel crazy or unstable",
      },
      {
        id: "manipulation",
        title: "Manipulation: When Love Becomes a Weapon",
        content:
          "Manipulation in relationships involves using tactics to control or influence your partner's behaviour, emotions, or decisions for your own benefit. It is a form of emotional abuse that undermines your autonomy.\n\nCommon manipulation tactics:\n- Guilt-tripping: 'If you loved me, you would...'\n- Playing the victim: Making you feel sorry for them when you are the one who was hurt\n- Love bombing: Overwhelming affection that creates dependency, then withdrawal\n- Moving goalposts: Changing expectations so you can never succeed\n- Triangulation: Bringing a third person into the dynamic to make you jealous or insecure\n- Future faking: Making grand promises about the future to keep you invested\n\nHealthy relationships never rely on manipulation.",
      },
      {
        id: "gaslighting",
        title: "Gaslighting: When You Question Your Own Reality",
        content:
          "Gaslighting is a specific form of psychological manipulation where your partner makes you question your own perception of reality. It is one of the most insidious toxic behaviours because it attacks your ability to trust yourself.\n\nCommon gaslighting phrases:\n- 'That never happened.'\n- 'You are being crazy.'\n- 'You are imagining things.'\n- 'You are too sensitive.'\n- 'I was just joking, you cannot take a joke.'\n- 'Everyone agrees with me, not you.'\n- 'I do not know what you are talking about.'\n\nGaslighting makes you doubt your memory, perception, and sanity. If you constantly apologise and second-guess yourself, your reality is valid — do not let anyone convince you otherwise.",
      },
      {
        id: "control",
        title: "Control: The Need to Dominate",
        content:
          "Controlling behaviour is about power. Your partner seeks to dominate your choices, your time, your relationships, and your identity.\n\nForms of controlling behaviour:\n- Monitoring your location and communication\n- Dictating what you wear, eat, or do\n- Making decisions without your input\n- Controlling finances or access to money\n- Restricting your access to transportation\n- Demanding to know your schedule at all times\n- Deciding who you can and cannot see\n\nControl is not love — love wants you free, control wants you dependent.",
      },
      {
        id: "isolation",
        title: "Isolation: Cutting You Off from Support",
        content:
          "Isolation is a common tactic in toxic relationships. Your partner gradually cuts you off from the people and activities that sustain you, making you more dependent on them.\n\nHow isolation happens:\n- They create conflict around your friendships and family\n- They make you feel guilty for spending time with others\n- They demand all your free time and attention\n- They criticise your friends and family\n- They make it difficult or unpleasant to maintain outside connections\n- They move you away from your support network\n\nIsolation removes your support system, making toxicity harder to recognise and even harder to leave. If you have lost touch with loved ones since starting this relationship, pay attention.",
      },
      {
        id: "examples",
        title: "Real-World Examples of Toxic Behaviour",
        content:
          "Toxic behaviour can be subtle. Here are real examples:\n\n- Emma's partner checks her phone every night and demands to know who texted her. When she refuses, he accuses her of hiding something and gives her the silent treatment for days.\n\n- James's partner constantly criticises his appearance, his job, and his hobbies. When James says it hurts, his partner says he is 'too sensitive' and that he should be grateful someone puts up with him.\n\n- Maria's partner threatened to hurt himself when she tried to end the relationship. She stayed out of fear and guilt, even though she knew the relationship was harming her.\n\n- David's partner convinced him to stop seeing his friends, saying they were a bad influence. Now David has no one to talk to about what is happening in his relationship.\n\nIf any of these sound familiar, you are not alone. Help is available.",
      },
      {
        id: "when-to-leave",
        title: "When to Leave a Toxic Relationship",
        content:
          "Deciding to leave a toxic relationship is deeply personal and often difficult, especially if you have been together for a long time or if manipulation has made you doubt yourself. However, certain situations require leaving for your safety and wellbeing:\n\n- Physical violence or threats of violence — leave and seek help immediately\n- Consistent emotional abuse that erodes your self-worth\n- Refusal to change despite repeated conversations\n- Your mental or physical health is declining\n- You have lost your sense of self\n- Your children are being affected by the toxicity\n- You feel hope has died and the relationship is only harm",
      },
      {
        id: "why-leaving-is-difficult",
        title: "Why Leaving a Toxic Relationship Is So Difficult",
        content:
          "Several factors make leaving a toxic relationship profoundly difficult:\n\n- Trauma bonds: Intermittent kindness mixed with abuse creates powerful emotional attachments, similar to addiction.\n- Hope for change: You remember who they were at the beginning and believe that person can return.\n- Fear of being alone: The thought of starting over can feel more terrifying than staying.\n- Financial dependence: Shared finances, housing, or the fear of economic instability can trap you.\n- Children and shared responsibilities: Co-parenting, family obligations, and practical logistics make leaving feel impossible.\n- Isolation: They have systematically removed your support network, leaving you with nowhere to turn.\n\nThese barriers are real, but difficulty leaving does not mean the relationship is healthy — it means the toxicity has done its work. Recognising these forces is the first step toward reclaiming your freedom.",
      },
      {
        id: "getting-help",
        title: "Getting Help: Resources and Next Steps",
        content:
          "If you recognise signs of toxicity in your relationship, here are steps you can take:\n\n1. Talk to someone you trust. Isolation keeps toxicity hidden. Sharing with a trusted friend, family member, or therapist can help you gain clarity.\n\n2. Contact a helpline. Organisations like the National Domestic Violence Hotline (1-800-799-7233) offer confidential support, safety planning, and resources. You do not need to be in physical danger to call — emotional abuse is valid.\n\n3. Consider individual therapy. A therapist can help you process what is happening, rebuild your self-esteem, and plan your next steps.\n\n4. Create a safety plan. If you decide to leave, plan carefully — especially if there is a risk of escalation. Save money, gather important documents, and identify where you can go.",
      },
    ],
    expertTips: [
      {
        id: "tip-trust-yourself",
        title: "Trust your gut — it is usually right",
        content:
          "If something feels wrong in your relationship, pay attention. Your intuition often recognises toxic patterns before your conscious mind does. Do not dismiss your feelings as 'overreacting.' Your body and emotions are giving you important information about whether this relationship is safe for you.",
        authorName: "Dr. Elena Rivera",
        authorCredentials: "Licensed Marriage & Family Therapist (LMFT)",
      },
      {
        id: "tip-patterns",
        title: "Look at patterns, not apologies",
        content:
          "Toxic partners can be very convincing when they apologise. The key question is not whether they apologise — it is whether their behaviour changes. If the same patterns keep repeating despite promises to change, the apologies are not genuine. Real change requires consistent action over time.",
        authorName: "Dr. Elena Rivera",
        authorCredentials: "Licensed Marriage & Family Therapist (LMFT)",
      },
      {
        id: "tip-not-your-fault",
        title: "It is not your fault, and you cannot fix it alone",
        content:
          "Toxic behaviour is the responsibility of the person doing it, not the person receiving it. You cannot love someone out of being toxic. You cannot be perfect enough, patient enough, or understanding enough to fix a toxic dynamic on your own. Both people must be willing to change, and in toxic relationships, the toxic partner often is not.",
        authorName: "Dr. Elena Rivera",
        authorCredentials: "Licensed Marriage & Family Therapist (LMFT)",
      },
      {
        id: "tip-you-deserve-better",
        title: "You deserve a relationship that feels safe",
        content:
          "You deserve to be in a relationship where you feel safe, respected, and free to be yourself. You deserve a partner who builds you up, not tears you down. You deserve love that is calm and consistent, not chaotic and conditional. You deserve to feel seen, heard, and valued. Do not settle for less.",
        authorName: "Dr. Elena Rivera",
        authorCredentials: "Licensed Marriage & Family Therapist (LMFT)",
      },
    ],
    tables: [
      {
        id: "table-toxic-vs-healthy",
        caption: "Toxic vs. healthy relationship patterns",
        headers: ["Area", "Toxic Behaviour", "Healthy Behaviour"],
        rows: [
          ["Conflict", "Personal attacks, blame, contempt, refusal to repair", "Respectful disagreement, 'I feel' statements, quick repair"],
          ["Communication", "Dismissing feelings, gaslighting, silent treatment", "Open expression, validation, active listening"],
          ["Boundaries", "Ignoring, pushing, or punishing boundaries", "Respecting limits, clear communication, no retaliation"],
          ["Control", "Monitoring, dictating decisions, restricting freedom", "Trust, shared decisions, respect for autonomy"],
          ["Accountability", "Blaming, deflecting, playing victim", "Owning mistakes, apologising genuinely, changing behaviour"],
          ["Support", "Jealousy of success, undermining confidence", "Celebrating wins, encouraging growth, believing in each other"],
          ["Safety", "Walking on eggshells, fear of reactions", "Feeling calm, relaxed, and safe to be yourself"],
        ],
      },
      {
        id: "table-toxic-communication",
        caption: "Toxic communication vs. healthy communication",
        headers: ["Toxic Communication", "Healthy Communication"],
        rows: [
          ["Silent treatment — withdrawing all communication as punishment", "Respectful space — 'I need some time to process, let's talk later'"],
          ["Gaslighting — denying reality, making you question your perception", "Validation — 'I see your perspective, even if I see it differently'"],
          ["Blame — 'This is all your fault'", "Accountability — 'I contributed to this problem, let's fix it together'"],
          ["Criticism — attacking character ('You are so lazy')", "Constructive feedback — addressing behaviour ('I feel frustrated when chores are left undone')"],
          ["Control — 'You cannot do that' or 'You have to ask me first'", "Respect — 'Do what feels right for you, I trust your judgment'"],
        ],
      },
    ],
    faqs: [
      {
        id: "tox-faq-1",
        question: "What defines a toxic relationship?",
        answer:
          "A toxic relationship is defined by consistent patterns of behaviour that harm one or both partners' mental health, self-esteem, and wellbeing. These patterns include emotional abuse, manipulation, control, disrespect, and lack of accountability. Toxicity is about recurring patterns, not occasional conflict.",
      },
      {
        id: "tox-faq-2",
        question: "How do I know if I am in a toxic relationship?",
        answer:
          "Key indicators include feeling drained after interactions, walking on eggshells, being constantly criticised, having your boundaries ignored, feeling controlled, being isolated from loved ones, and feeling like you have lost yourself. If these patterns are consistent, the relationship is likely toxic.",
      },
      {
        id: "tox-faq-3",
        question: "Can a toxic relationship become healthy?",
        answer:
          "Yes, but only if both partners recognise the toxicity and are genuinely committed to change. The toxic partner must take full responsibility, seek professional help, and demonstrate consistent behavioural change over an extended period. The harmed partner must be willing to heal and rebuild trust. Both must be patient — real change takes time.",
      },
      {
        id: "tox-faq-4",
        question: "What is the difference between a toxic relationship and an abusive relationship?",
        answer:
          "Toxicity exists on a spectrum. All abusive relationships are toxic, but not all toxic relationships rise to the level of abuse. Abuse typically involves systematic patterns of power and control, including physical violence, severe emotional abuse, or extreme control. However, even 'mild' toxicity can be deeply harmful over time.",
      },
      {
        id: "tox-faq-5",
        question: "How do I leave a toxic relationship safely?",
        answer:
          "If you decide to leave, plan carefully. Save money, gather important documents, identify a safe place to go, and build a support network. If there is any risk of violence, contact a domestic violence hotline for safety planning. Consider telling a trusted friend or family member your plan. You do not have to do this alone.",
      },
      {
        id: "tox-faq-6",
        question: "What is gaslighting in a relationship?",
        answer:
          "Gaslighting is a form of psychological manipulation where your partner makes you question your own perception of reality. They deny things they said or did, tell you you are overreacting, and reframe events to make you doubt your memory. Over time, gaslighting erodes your trust in yourself.",
      },
      {
        id: "tox-faq-7",
        question: "Is silent treatment a form of abuse?",
        answer:
          "Yes, the silent treatment — withdrawing communication, affection, and presence as punishment — is a form of emotional abuse. It is used to control, punish, and manipulate. Healthy partners may need space, but they communicate that need rather than using silence as a weapon.",
      },
      {
        id: "tox-faq-8",
        question: "Can someone be toxic without realising it?",
        answer:
          "Yes, some people engage in toxic behaviour without full awareness of the harm they are causing. However, when the harm is pointed out, a non-toxic person takes responsibility and works to change. A toxic person deflects, blames, or minimises. Willingness to change is the key distinction.",
      },
      {
        id: "tox-faq-9",
        question: "What should I do if my partner threatens self-harm?",
        answer:
          "Take all threats of self-harm seriously. If your partner threatens to hurt themselves if you leave or do not comply, call emergency services immediately. You are not responsible for their actions — but you can ensure they get professional help by contacting authorities or a crisis hotline.",
      },
      {
        id: "tox-faq-10",
        question: "How do I rebuild after a toxic relationship?",
        answer:
          "Healing from a toxic relationship takes time. Seek therapy to process what happened, rebuild your self-esteem, and identify patterns you want to avoid in the future. Reconnect with your support network, rediscover your interests and identity, and be patient with yourself. Healing is not linear — allow yourself grace.",
      },
      {
        id: "tox-faq-11",
        question: "What if I am the toxic one in my relationship?",
        answer:
          "Recognising your own toxic patterns is a courageous first step. Take responsibility, apologise genuinely, and seek professional help — individual therapy can help you understand and change these patterns. Be patient with your partner's hurt and give them space to decide what they need. Change is possible, but it requires sustained effort.",
      },
      {
        id: "tox-faq-12",
        question: "How do toxic relationships affect mental health?",
        answer:
          "Toxic relationships can cause or worsen anxiety, depression, low self-esteem, chronic stress, and even PTSD symptoms. They can affect your sleep, appetite, and physical health. The constant stress of navigating toxicity takes a significant toll. Leaving the toxic environment is often the first step toward healing.",
      },
    ],
    summary:
      "Toxic relationships are defined by consistent patterns of control, disrespect, manipulation, and emotional harm. The 30 warning signs in this guide — from walking on eggshells to physical intimidation — can help you recognise whether your relationship falls into this category. Toxicity exists on a spectrum, and even 'mild' patterns can cause significant harm over time. If you recognise these signs, the most important step is reaching out for support. You do not need to prove the relationship is toxic to leave — if it consistently harms you, that is enough. Safety, respect, and autonomy are not negotiable. Contact a helpline, speak to a therapist, or confide in someone you trust. Help is available, and you are not alone.",
    checklist: [
      { id: "tox-c1", text: "I feel safe being myself in this relationship", checked: false },
      { id: "tox-c2", text: "My boundaries are respected without pushback", checked: false },
      { id: "tox-c3", text: "I do not walk on eggshells or monitor my words", checked: false },
      { id: "tox-c4", text: "I am not blamed for things that go wrong", checked: false },
      { id: "tox-c5", text: "I do not feel drained after spending time together", checked: false },
      { id: "tox-c6", text: "I am not isolated from friends and family", checked: false },
      { id: "tox-c7", text: "I am not constantly criticised or belittled", checked: false },
      { id: "tox-c8", text: "My partner takes responsibility for their actions", checked: false },
      { id: "tox-c9", text: "I do not question my own reality or memory", checked: false },
      { id: "tox-c10", text: "Apologies are followed by genuine change", checked: false },
      { id: "tox-c11", text: "I am not controlled — my choices are my own", checked: false },
      { id: "tox-c12", text: "I feel hopeful about the future of this relationship", checked: false },
    ],
  },
  seo: {
    title: "Signs of a Toxic Relationship: 30 Warning Signs & How to Get Help (2026)",
    description:
      "Recognise the 30 clearest signs of a toxic relationship, including emotional abuse, manipulation, gaslighting, control, and isolation. Expert-backed guide on when to leave and how to get help.",
    canonical: "https://www.myloveverse.com/relationship-advice/red-flags/signs-of-a-toxic-relationship",
    ogImage: HUB_OG_IMAGE,
    ogImageAlt: "Signs of a toxic relationship — 30 warning signs guide",
    keywords: [
      "toxic relationship",
      "signs of a toxic relationship",
      "toxic partner",
      "relationship toxicity",
      "unhealthy relationship",
      "toxic relationship signs",
      "emotional abuse",
    ],
    schemaType: "Article",
  },
};

export default article;