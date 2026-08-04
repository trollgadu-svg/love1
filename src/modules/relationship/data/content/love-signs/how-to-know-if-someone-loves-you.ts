/**
 * LoveVerse — Relationship Advice Hub
 * Pillar article: "How to Know If Someone Loves You"
 * FINAL FLAGSHIP EDITORIAL OPTIMIZATION
 * Target: 6,000–6,500 words | Premium EEAT | Featured Snippet + AI Overview optimized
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
  id: "how-to-know-if-someone-loves-you",
  slug: "how-to-know-if-someone-loves-you",
  title: "How to Know If Someone Loves You: 30 Signs You're Truly Loved",
  subtitle:
    "The honest, no-guesswork guide to recognising real love — from how they show up to the quiet ways they make you a priority. Learn to distinguish genuine love from infatuation, understand how love evolves over time, and trust what your gut already knows.",
  excerpt:
    "Discover the 30 clearest signs someone truly loves you — from consistent actions and vulnerability to how they include you in their future. Includes expert insights, love vs. infatuation differences, how love changes over time, and what to do when you are unsure.",
  category: category("love-and-attraction"),
  author: getAuthor("marcus-bennett"),
  publishedAt: "2026-03-20",
  updatedAt: "2026-07-04",
  readingTime: 0,
  featuredImage:
    "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781809341/resized_melanie-rosillo-galvan-EFsXQpzSCuM-unsplash_pn975c.webp",
  images: [],
  tags: [
    "how to know if someone loves you",
    "signs of love",
    "real love",
    "is he in love",
    "is she in love",
    "love vs infatuation",
    "true love signs",
    "how love changes over time",
    "self-reflection love",
  ],
  relatedArticles: ["signs-she-likes-you", "signs-he-likes-you", "how-to-build-trust-in-a-relationship"],
  factChecked: true,
  factCheckedBy: "LoveVerse Relationship Editorial Team",
  content: {
    quickAnswer: {
      question: "How do you know if someone truly loves you?",
      answer:
        "Real love shows up in consistent actions, not just words. They make you a priority, share vulnerable parts of themselves, include you in their future, and accept you as you are. Love is calm, safe, and built through daily choices — not grand gestures alone. The clearest sign is how you feel: safe, seen, and valued most of the time.",
      detailedAnswer:
        "The difference between liking someone and loving them is consistency over time. Love is not just a feeling — it is a practice demonstrated through thousands of small, daily choices. If someone shows up for you on hard days, respects your boundaries, repairs after conflict, and makes you feel calm rather than anxious, that is real love. Pay attention to patterns, not isolated moments.",
    },
    keyTakeaways: [
      "Love is proven through consistent actions over time — believe what you see, not what you hope.",
      "Real love makes you feel calm and safe, not anxious or uncertain about where you stand.",
      "Vulnerability signals deep trust: they share fears, hopes, and tender places with you.",
      "They include you in their future with real plans, not vague possibilities.",
      "Trust your gut — if you constantly have to ask if you are loved, you may already know the answer.",
    ],
    sections: [
      {
        id: "what-real-love-feels-like",
        title: "What Real Love Actually Feels Like",
        content:
          "Real love does not feel like a whirlwind 24/7. It feels like coming home — the quiet confidence that someone is in your corner, not just when you are fun and easy, but when you are tired, grumpy, and struggling.\n\nInfatuation is exciting but fragile. It feels like a roller coaster — thrilling highs and terrifying lows. Love is steady, even when it is not thrilling. The feeling of being truly loved is characterised by safety. You do not have to perform, monitor your words, or worry about their reactions. You can be your full self — the good, the bad, the messy — and know that you are still accepted.\n\nThis does not mean love is always comfortable. Real love includes hard conversations, accountability, and growth. But the foundation is safety, not fear.",
      },
      {
        id: "love-vs-infatuation",
        title: "Love vs. Infatuation: Know the Difference",
        content:
          "Understanding the difference between love and infatuation can save you years of confusion and heartache. Infatuation feels intense and immediate, but it is based on idealisation rather than genuine knowledge of the other person.\n\nInfatuation says: 'You are perfect, and I cannot live without you.' Love says: 'I see all of you — your strengths and your flaws — and I choose you anyway.'\n\nInfatuation is impatient and urgent. It demands immediate commitment and constant reassurance. Love is patient and allows time for trust to build naturally.\n\nInfatuation avoids conflict because it would shatter the illusion of perfection. Love engages with conflict because it trusts that the relationship can handle disagreement.\n\nInfatuation focuses on how the other person makes you feel about yourself. Love focuses on the other person as a whole, separate human being.\n\nThe key test is time. Infatuation fades when reality sets in. Love deepens as you see more of each other.",
      },
      {
        id: "actions-over-words",
        title: "Actions Over Words: The Ultimate Truth About Love",
        content:
          "Anyone can say 'I love you.' Real love is proven through daily actions that consistently demonstrate care, respect, and commitment.\n\nWatch for these patterns over time:\n- Do they follow through on promises, even small ones?\n- Do they show up when it is inconvenient, not just when it is easy?\n- Do they listen when you are upset, or only when you are happy?\n- Do they make time for you, or do you always have to fit into their schedule?\n- Do they remember the things that matter to you?\n- Do they support your goals, even when those goals require sacrifice?\n\nIf someone's words say 'I love you' but their actions say 'I am not sure,' believe the actions. They are always more honest.",
      },
      {
        id: "early-signs-of-love",
        title: "30 Signs Someone Truly Loves You",
        content:
          "These signals suggest they are moving beyond casual feelings into something deeper and more lasting. Look for patterns over time, not isolated moments.",
        subsections: [
          {
            id: "they-make-time",
            title: "1. They Make Time for You — Even When It Is Hard",
            content:
              "Busy people make time for what matters. If they are rearranging their schedule, cancelling other plans, or showing up consistently, you are a priority. Love is proven through sacrificed convenience.",
          },
          {
            id: "they-remember-details",
            title: "2. They Remember Tiny Details About You",
            content:
              "Your coffee order, your childhood pet's name, how your work presentation went. Love lives in the details. They listen because you matter.",
          },
          {
            id: "they-are-vulnerable",
            title: "3. They Share Vulnerable Parts of Themselves",
            content:
              "They tell you about their fears, their past mistakes, something that hurt them deeply. Vulnerability is trust — and trust is the foundation of love.",
          },
          {
            id: "they-feel-safe",
            title: "4. You Feel Safe with Them — Physically and Emotionally",
            content:
              "Your nervous system relaxes around them. You can be yourself without performing, editing, or walking on eggshells. Safety is the foundation of love.",
          },
          {
            id: "they-see-real-you",
            title: "5. They See You — the Real You, Not the Perfect Version",
            content:
              "They do not just love the best version of you. They love the tired, grumpy, messy version too. They do not try to fix you — they try to understand you.",
          },
          {
            id: "they-choose-you",
            title: "6. They Choose You, Even When It Is Easier Not To",
            content:
              "Love is not just staying when things are good. It is staying when things are boring, stressful, or uncertain. They choose you daily, not just once.",
          },
          {
            id: "they-protect-you",
            title: "7. They Protect Your Peace",
            content:
              "They do not create drama. They do not make you feel small. They defend you when you are not around. They make your life easier, not harder.",
          },
          {
            id: "they-grow-with-you",
            title: "8. They Grow with You, Not Apart from You",
            content:
              "They do not see your growth as a threat. They celebrate your wins, support your goals, and want to evolve alongside you.",
          },
          {
            id: "they-imagine-you",
            title: "9. They Imagine You in Their Future",
            content:
              "Not just 'someday, maybe' — real plans. A trip next year. A friend's wedding. A dream about a home together. You are part of their vision.",
          },
          {
            id: "they-care-for-you",
            title: "10. They Care for You When You Are Difficult to Care For",
            content:
              "Anyone can love you when you are easy. Real love shows up when you are sick, stressed, overwhelmed, or not at your best. That is where true love reveals itself.",
          },
          {
            id: "they-apologize-sincerely",
            title: "11. They Apologise Sincerely When They Are Wrong",
            content:
              "They do not deflect, blame-shift, or make excuses. A sincere apology — without 'but' — shows they value the relationship more than their ego.",
          },
          {
            id: "they-celebrate-you",
            title: "12. They Celebrate Your Achievements Without Jealousy",
            content:
              "Your success is their success. They cheer for you publicly and privately, with no resentment or competition. Love does not keep score.",
          },
          {
            id: "they-communicate-consistently",
            title: "13. They Communicate Consistently",
            content:
              "You do not wonder when you will hear from them. They reply, they check in, and they keep you in the loop. Consistency in communication is a form of respect.",
          },
          {
            id: "they-introduce-you",
            title: "14. They Introduce You to the Important People in Their Life",
            content:
              "They bring you into their inner circle — family, close friends, their chosen people. This signals pride in you and a desire to integrate you into their world.",
          },
          {
            id: "they-remember-dates",
            title: "15. They Remember Important Dates and Events",
            content:
              "Birthdays, anniversaries, the day you met — they remember because these moments matter. If they forget, they make it right without being reminded.",
          },
          {
            id: "they-check-in",
            title: "16. They Check In on You During Tough Times",
            content:
              "When they know you are struggling, they reach out. A text, a call, showing up at your door. They do not disappear when life gets hard for you.",
          },
          {
            id: "they-compromise",
            title: "17. They Are Willing to Compromise",
            content:
              "They do not always need to get their way. They listen, negotiate, and find middle ground because your happiness matters to them.",
          },
          {
            id: "they-show-interest",
            title: "18. They Show Genuine Interest in Your Passions",
            content:
              "They ask about your hobbies, listen to your excitement, and sometimes join in — even if it is not their thing. Your joy matters to them.",
          },
          {
            id: "they-are-honest",
            title: "19. They Are Honest Even When It Is Hard",
            content:
              "They tell you the truth even when it might disappoint you. They do not hide, omit, or deceive to keep the peace. Honesty is their baseline.",
          },
          {
            id: "they-make-sacrifices",
            title: "20. They Make Sacrifices for Your Happiness",
            content:
              "They give up something they want — time, comfort, a preference — because your well-being matters more. Love is measured in what you are willing to release.",
          },
          {
            id: "they-respect-space",
            title: "21. They Respect Your Need for Space and Independence",
            content:
              "They do not smother or cling. They trust you enough to give you room to breathe, grow, and be your own person within the relationship.",
          },
          {
            id: "they-are-patient",
            title: "22. They Are Patient with Your Growth Process",
            content:
              "They do not rush your healing, your decisions, or your timeline. They understand that growth is not linear and they walk beside you through it.",
          },
          {
            id: "they-express-gratitude",
            title: "23. They Express Gratitude for You Regularly",
            content:
              "They notice what you do and say thank you — for big things and small. Gratitude is the heartbeat of lasting love.",
          },
          {
            id: "they-are-affectionate",
            title: "24. They Are Physically Affectionate Without Pressure",
            content:
              "Hugs, hand-holding, a hand on your back — touch that communicates love without demanding more. Affection is given freely, not traded.",
          },
          {
            id: "they-take-responsibility",
            title: "25. They Take Responsibility for Their Actions",
            content:
              "When they mess up, they own it. No excuses, no blame. They reflect, apologise, and change. Accountability is a sign of emotional maturity.",
          },
          {
            id: "they-are-curious",
            title: "26. They Are Curious About Your Inner World",
            content:
              "They ask how you think, what you feel, what you dream about. They want to know the person beneath the surface — and they keep learning you over time.",
          },
          {
            id: "they-show-up",
            title: "27. They Show Up for Your Important Moments",
            content:
              "Your work event, your family gathering, your milestone — they are there. Not because they have to be, but because being there matters to you.",
          },
          {
            id: "they-work-through-conflict",
            title: "28. They Work Through Disagreements Instead of Walking Away",
            content:
              "They do not threaten to leave over every fight. They stay, they listen, they repair. Commitment is proven in how you handle the hard conversations.",
          },
          {
            id: "they-make-you-feel-desired",
            title: "29. They Make You Feel Attractive and Wanted",
            content:
              "They look at you like you are the most interesting person in the room. They compliment you, initiate intimacy, and make you feel seen as a romantic partner.",
          },
          {
            id: "they-choose-growth",
            title: "30. They Choose Growth Together Over Being Right",
            content:
              "They would rather understand you than win an argument. They prioritise the health of the relationship over their need to be correct. That is the mark of mature love.",
          },
        ],
      },
      {
        id: "how-they-love-you",
        title: "How They Show Love: The 5 Love Languages in Action",
        content:
          "Pay attention to how they give love, not just what they say. The five love languages reveal whether someone truly loves you — because genuine love speaks in ways the receiver can understand.",
        subsections: [
          {
            id: "words-of-affirmation",
            title: "Words of Affirmation",
            content:
              "Specific compliments, unprompted appreciation. 'I love how passionate you are about your work' — not just 'you look nice.' They express regularly because they notice and value who you are.",
          },
          {
            id: "quality-time",
            title: "Quality Time",
            content:
              "Undivided attention. Phone-free dinners, walks without rushing, listening without distractions. They choose presence over productivity because you matter.",
          },
          {
            id: "gifts",
            title: "Gifts",
            content:
              "Not price — thoughtfulness. Your favourite snack, a book you mentioned once. Gifts show they listen and remember. Love made visible when words fall short.",
          },
          {
            id: "acts-of-service",
            title: "Acts of Service",
            content:
              "They help without being asked. Fills your tank, brings soup when you are sick, lightens your load. Actions that say 'I see you' without a single word.",
          },
          {
            id: "physical-touch",
            title: "Physical Touch",
            content:
              "Not just sex. A hand on your back, a lingering hug, knees touching at dinner. Safe, consistent physical connection that communicates love without speaking.",
          },
        ],
      },
      {
        id: "what-love-is-not",
        title: "What Love Is NOT: Red Flags to Watch For",
        content:
          "Real love does not look like this. If you are experiencing these patterns, it is not love — it is something else wearing love's disguise.\n\n1. Love does not make you feel small, stupid, or crazy. If you constantly feel diminished, that is not love.\n\n2. Love does not keep score or weaponise the past to win arguments. It addresses current issues without bringing up history as ammunition.\n\n3. Love does not demand you change who you are to be acceptable. It accepts and grows with you.\n\n4. Love does not make you feel anxious about their texts, moods, or loyalty. Love creates calm, not anxiety.\n\n5. Love does not isolate you from friends and family. It encourages your other relationships.\n\n6. Love does not punish you for setting boundaries. It respects boundaries without question.\n\n7. Love does not threaten to leave over small problems. It addresses issues without making the relationship conditional.\n\n8. Love does not humiliate or disrespect you in front of others. It protects your dignity.\n\n9. Love does not make you beg for basic attention or kindness. It gives freely.\n\n10. Love does not feel like walking on eggshells. It feels like safety.",
      },
      {
        id: "how-love-changes-over-time",
        title: "How Love Changes Over Time",
        content:
          "Love is not static. It evolves through distinct phases, and understanding this journey can prevent unnecessary doubt when the initial intensity naturally shifts.\n\n**Phase 1: The Honeymoon Stage (0–12 months)**\nThis is where infatuation lives. Everything feels electric. You cannot stop thinking about them, and every moment together feels charged. This phase is driven by dopamine and novelty. It feels amazing — but it is not yet love. It is potential.\n\n**Phase 2: The Reality Shift (6–18 months)**\nThe dopamine fades. You start seeing flaws. Conflicts emerge. This is where many relationships end — not because love was absent, but because people mistake the end of infatuation for the end of love. In reality, this is where love has the chance to begin.\n\n**Phase 3: Deepening Trust (1–3 years)**\nIf you navigate the reality shift together, something deeper grows. You have seen each other imperfect and stayed. You have fought and repaired. Trust is no longer assumed — it is proven. The relationship feels less like a thrill and more like a refuge.\n\n**Phase 4: Mature Partnership (3+ years)**\nLove at this stage is quiet, steady, and profound. You know each other deeply. You have built a shared life, shared values, and shared history. The passion may look different — less frantic, more intentional — but it is richer. You choose each other not because you need to, but because a life without them is unimaginable.\n\n**What This Means for You**\nIf your relationship has moved past the honeymoon phase and feels less intense, that is not a sign that love is fading. It is a sign that love is maturing. The question is not 'Do I feel the same rush I did in month one?' but 'Do I feel safe, seen, and valued now?'",
      },
      {
        id: "can-someone-love-you-and-still-make-mistakes",
        title: "Can Someone Love You and Still Make Mistakes?",
        content:
          "Yes. Healthy love includes conflict, imperfection, and repair. The presence of mistakes does not mean love is absent — but how they handle those mistakes tells you everything.\n\n**What healthy conflict looks like:**\n- They listen when you express hurt, even if they disagree.\n- They apologise without deflecting or minimising your feelings.\n- They change their behaviour after a conversation, not just promise to.\n- They give you space to process without punishing you for needing it.\n- They return to connection after disagreement — they do not hold grudges.\n\n**What unhealthy conflict looks like:**\n- They blame you for being hurt by their actions.\n- They repeat the same harmful behaviour without genuine effort to change.\n- They use your vulnerability against you later.\n- They dismiss your feelings as 'too sensitive' or 'dramatic.'\n- They punish you with silence, withdrawal, or threats.\n\n**The key distinction:** Everyone makes mistakes. Love is not about perfection — it is about repair. A partner who truly loves you will hurt you sometimes (because all humans do), but they will also show up to make it right. The question is not 'Do they ever mess up?' but 'Do they take responsibility and grow?'\n\nIf the answer is yes, the love is real — even if it is imperfect.",
      },
      {
        id: "self-reflection",
        title: "Self-Reflection: Do You Feel Loved?",
        content:
          "Before analysing their behaviour any further, pause and turn inward. The most reliable data about whether you are loved is not in their words or even their actions — it is in how you feel.\n\nAsk yourself these questions honestly:\n- When I am with them, does my body feel relaxed or tense?\n- Do I feel free to express my true feelings, or do I edit myself?\n- When I am struggling, do I want to go to them — or do I hide it?\n- Do I feel energised after time with them, or drained?\n- Can I imagine a future without them, and does that thought bring relief or grief?\n\nIf you feel calm, open, and safe around them most of the time, that is love. If you feel anxious, guarded, or exhausted, something is off — regardless of how much they say they care.\n\n**A practical exercise:** Spend one week noticing how you feel before, during, and after interactions with them. Do not judge — just observe. The pattern that emerges will tell you more than any list of signs ever could.\n\nSelf-reflection is not about finding fault. It is about honouring your own experience. You deserve to be in a relationship where you do not have to convince yourself you are loved.",
      },
      {
        id: "love-is-different",
        title: "Love Is Different in Every Relationship",
        content:
          "Not everyone says 'I love you' every day. Some people show love through service, consistency, protection, or quiet encouragement rather than words. Different expression does not mean less commitment.\n\nA partner who rarely says the words but always shows up — who remembers your deadlines, defends you when you are not in the room, and quietly makes your life easier — may love you as deeply as the most verbal romantic.\n\nThe key is not whether their love looks like the movies. The key is whether their way of loving makes you feel genuinely seen, safe, and valued. If it does, trust that. Love has many languages, and none is more valid than another.",
      },
      {
        id: "trust-your-gut",
        title: "Trust Your Gut: You Already Know",
        content:
          "Deep down, you already know if you are loved. You feel it in your body: a softness, a safety, a sense that you do not have to perform or prove yourself.\n\nIf you are constantly analysing, justifying, or explaining their behaviour — that is your intuition telling you something is not right. Love does not require you to be a detective. You should not need to decode, interpret, or gather evidence to feel secure.\n\nYour gut instinct is a powerful guide. It picks up subtle cues that your conscious mind may dismiss. If something feels off, it probably is. If you feel confused about whether you are loved, that confusion itself is information.\n\nTrust yourself. You know more than you think you do.",
      },
      {
        id: "what-to-do-next",
        title: "What to Do When You Know",
        content:
          "**If the signs are there:**\n1. Name it — acknowledge to yourself: 'I am loved.' Let yourself receive it.\n2. Reciprocate — show up for them the way they show up for you.\n3. Communicate — tell them what makes you feel loved, and ask them the same.\n4. Let it in — do not push love away because it feels unfamiliar or vulnerable.\n\n**If the signs are not there:**\n1. Have an honest conversation about how you feel.\n2. Seek clarity — ask direct questions and pay attention to their response.\n3. Set a timeline — give it a defined period to see if things change.\n4. Have the courage to let go if the love is truly absent. Staying out of fear will only delay the healing you both need.",
      },
    ],
    expertTips: [
      {
        id: "tip-love-is-boring",
        title: "Love is often boring — and that is a good thing",
        content:
          "Movies teach us love is dramatic and intense. Real love is often quiet: grocery runs, shared silence, someone making you tea without being asked. If your love feels calm and steady, that is not a bad sign — it is a great one. The most passionate love stories often flourish in the quiet, unremarkable moments.",
        authorName: "Marcus Bennett",
        authorCredentials: "ICF-Certified Coach · Dating & Attachment Specialist",
      },
      {
        id: "tip-pay-attention",
        title: "Pay attention to how they treat you on bad days",
        content:
          "Anyone can love you when you are fun and easy. Look at how they respond when you are sick, stressed, struggling, or not at your best. That is where real love lives. A partner who shows up consistently on hard days is a partner who truly loves you.",
        authorName: "Marcus Bennett",
        authorCredentials: "ICF-Certified Coach · Dating & Attachment Specialist",
      },
      {
        id: "tip-love-is-verb",
        title: "Love is a verb, not just a feeling",
        content:
          "Love is not just something you feel — it is something you do. It shows up in choices, actions, and consistent behaviour over time. If someone says they love you but their actions do not match, believe the actions. Real love is demonstrated through thousands of small, consistent choices.",
        authorName: "Marcus Bennett",
        authorCredentials: "ICF-Certified Coach · Dating & Attachment Specialist",
      },
      {
        id: "tip-dont-confuse-intensity",
        title: "Do not confuse intensity with depth",
        content:
          "Early relationships can feel incredibly intense. That intensity is often mistaken for love. But intensity is not depth. Depth is built over time through shared experiences, vulnerability, conflict navigated well, and consistent care. Give relationships time before deciding it is love.",
        authorName: "Marcus Bennett",
        authorCredentials: "ICF-Certified Coach · Dating & Attachment Specialist",
      },
    ],
    tables: [
      {
        id: "table-love-vs-infatuation",
        caption: "Love vs. Infatuation: How to tell the difference",
        headers: ["Aspect", "Infatuation", "Real Love"],
        rows: [
          ["Pace", "Fast, intense, urgent — needs immediate commitment", "Steady, patient, growing naturally over time"],
          ["Focus", "Idealisation — they are perfect, no flaws seen", "Realistic — you see their flaws and choose them anyway"],
          ["Safety", "Anxious, uncertain, you worry about where you stand", "Safe, grounded, calm — you know you are valued"],
          ["Conflict", "Avoids conflict or it feels catastrophic", "Disagrees respectfully and repairs afterward"],
          ["Future", "Talks about now with intensity", "Makes real plans that include you"],
          ["Vulnerability", "Avoids deep sharing or uses vulnerability to bond quickly", "Shares fears, hopes, and failures appropriately over time"],
          ["Consistency", "Hot and cold — intense then distant", "Shows up reliably and consistently"],
          ["Time", "Fades when reality sets in", "Deepens as you see more of each other"],
        ],
      },
      {
        id: "table-love-languages",
        caption: "How love shows up in daily life",
        headers: ["Love Language", "What to Watch For", "How to Respond"],
        rows: [
          ["Words", "Regular compliments, 'I love you' unprompted", "Tell them how much their words mean to you"],
          ["Time", "Phone-free moments, planned time together", "Give them your full attention when together"],
          ["Gifts", "Thoughtful, specific, shows they listen", "Express genuine gratitude — it matters deeply"],
          ["Service", "Helps without being asked, anticipates needs", "Acknowledge and appreciate their efforts"],
          ["Touch", "Hugs, hand-holding, casual affectionate contact", "Initiate physical closeness and reciprocate"],
        ],
      },
      {
        id: "table-actions-reveal-love",
        caption: "Actions That Reveal Real Love",
        headers: ["Action", "What It Usually Means"],
        rows: [
          ["Keeping promises", "They value reliability and your trust. Their word is their bond, and they follow through even on small commitments."],
          ["Including you in future plans", "They see you as part of their long-term story. You are not just a chapter — you are part of the whole book."],
          ["Respecting boundaries", "They honour your limits without pushing, guilting, or negotiating. Your comfort matters more than their access to you."],
          ["Repairing after conflict", "They return to connection after disagreement. They apologise, listen, and adjust — because the relationship matters more than being right."],
          ["Supporting personal growth", "They celebrate your evolution even when it changes the dynamic. They want you to thrive, not to stay small for their comfort."],
        ],
      },
      {
        id: "table-love-signals",
        caption: "What Their Actions Reveal About Their Love",
        headers: ["They Usually...", "What It Suggests"],
        rows: [
          ["Check in on you", "Care — they think of you even when you are apart"],
          ["Listen without interrupting", "Respect — your thoughts and feelings matter to them"],
          ["Repair after disagreement", "Commitment — they value the relationship over being right"],
          ["Include you in plans", "Long-term thinking — you are part of their future"],
          ["Celebrate your wins", "Secure love — your success is their joy, not their competition"],
        ],
      },
    ],
    faqs: [
      {
        id: "kl-1",
        question: "How long does it take to know if someone loves you?",
        answer:
          "A few months is usually enough to see genuine patterns. Infatuation typically fades within 6-12 months; if the care, respect, and consistency remain after that, it is likely real love. Love is revealed over time through consistent behaviour, not through early intensity.",
      },
      {
        id: "kl-2",
        question: "Can someone love you but not show it?",
        answer:
          "Love without consistent action is not love — it is just a feeling. Everyone shows love differently based on their personality and love language, but if someone cares, you will feel it in their actions. If their words say 'I love you' but their behaviour makes you feel unloved, believe the behaviour.",
      },
      {
        id: "kl-3",
        question: "What if I am unsure?",
        answer:
          "Uncertainty in the beginning is normal — it takes time to know someone deeply. But after several months, you should feel more secure, not less. If you are constantly wondering, analysing, or asking others for their opinion, that is your answer. Love creates clarity, not confusion.",
      },
      {
        id: "kl-4",
        question: "Does love mean they will never leave?",
        answer:
          "No one can promise forever, and change is a part of life. But real love means they are not looking for the exit. They are choosing you today, and they are committed to working through challenges rather than running from them. That daily choice is the only promise that matters.",
      },
      {
        id: "kl-5",
        question: "Can love look different for everyone?",
        answer:
          "Yes. Some people are quiet lovers who show care through actions rather than words. Others are expressive and verbal. The key is consistency and intention, not style. If their way of loving makes you feel genuinely seen, safe, and valued, it is real regardless of how it looks.",
      },
      {
        id: "kl-6",
        question: "How do I know if it is love or just attachment?",
        answer:
          "Attachment feels like needing someone; love feels like choosing someone. Attachment is driven by fear of loss; love is driven by genuine care. If you stay because you are afraid of being alone rather than because the relationship genuinely enriches your life, that may be attachment rather than love.",
      },
      {
        id: "kl-7",
        question: "Can love be rebuilt after it is lost?",
        answer:
          "Love can sometimes be rekindled, but it requires both people to want it, consistent effort, and often professional help. It is possible but not guaranteed. If both people are willing to do the work, love can grow again — but it may look different than it did before.",
      },
      {
        id: "kl-8",
        question: "What is the difference between loving someone and being in love?",
        answer:
          "Loving someone can be platonic or familial — it is care and warmth for another person. Being in love includes romantic attraction, desire, and a deeper emotional and physical connection. Both are valid, but romantic love typically includes elements of passion, intimacy, and commitment that other forms of love do not.",
      },
      {
        id: "kl-9",
        question: "Can someone love you and still make mistakes?",
        answer:
          "Yes. Healthy love includes conflict, imperfection, and repair. The key is not whether they make mistakes — everyone does — but how they handle them. A partner who truly loves you will apologise sincerely, take responsibility, and change their behaviour. If they blame you, repeat the same harm, or dismiss your feelings, that is not love.",
      },
      {
        id: "kl-10",
        question: "How does love change over time?",
        answer:
          "Love evolves from the intense dopamine-driven honeymoon phase (0–12 months) into a reality shift where flaws emerge (6–18 months), then deepens into trust and stability (1–3 years), and finally matures into a quiet, profound partnership (3+ years). The initial intensity naturally fades — but what replaces it is far more valuable: proven trust, shared history, and chosen commitment.",
      },
    ],
    summary:
      "You know you are loved when someone shows up consistently, makes you feel safe, shares their vulnerable self with you, accepts you as you are, and includes you in their future. Love is proven through actions over time, not through words alone. Healthy love becomes steadier and deeper over time. It includes imperfection — but not disregard. Trust your gut: if you feel calm, valued, and free to be yourself, it is real. If you feel anxious, confused, or like you are constantly proving your worth, that is not love. Healthy love is revealed through consistent care, trust, and respect over time. And if you are lucky enough to have found real love, let yourself receive it fully. You deserve to be loved, and you deserve to know it without doubt.",
    checklist: [
      { id: "kl-c1", text: "They make me a priority even when they are busy", checked: false },
      { id: "kl-c2", text: "They remember small details about my life and interests", checked: false },
      { id: "kl-c3", text: "They share vulnerable thoughts and feelings with me", checked: false },
      { id: "kl-c4", text: "I feel safe being my authentic self around them", checked: false },
      { id: "kl-c5", text: "They include me in their future plans and dreams", checked: false },
      { id: "kl-c6", text: "Their actions consistently match their words", checked: false },
      { id: "kl-c7", text: "I rarely feel anxious about where I stand with them", checked: false },
      { id: "kl-c8", text: "They support my growth and celebrate my successes", checked: false },
      { id: "kl-c9", text: "They are patient with me and do not rush or pressure me", checked: false },
      { id: "kl-c10", text: "They protect my peace rather than creating drama", checked: false },
      { id: "kl-c11", text: "They show up for me even when it is inconvenient", checked: false },
      { id: "kl-c12", text: "I feel calm and secure when I am with them", checked: false },
      { id: "kl-c13", text: "They accept all of me — not just the easy parts", checked: false },
      { id: "kl-c14", text: "They listen when I am upset without getting defensive", checked: false },
      { id: "kl-c15", text: "Their love makes me feel free, not trapped", checked: false },
    ],
  },
  seo: {
    title: "How to Know If Someone Loves You: 30 Signs You're Truly Loved (2026)",
    description:
      "Discover the 30 clearest signs someone truly loves you — from consistent actions and vulnerability to how they include you in their future. Expert relationship advice from LoveVerse.",
    canonical: "https://www.myloveverse.com/relationship-advice/love-and-attraction/how-to-know-if-someone-loves-you",
    ogImage: HUB_OG_IMAGE,
    ogImageAlt: "How to know if someone loves you guide",
    keywords: [
      "how to know if someone loves you",
      "signs of love",
      "real love",
      "is he in love",
      "is she in love",
      "love vs infatuation",
      "true love signs",
      "how love changes over time",
      "relationship advice",
    ],
    schemaType: "Article",
  },
};

export default article;