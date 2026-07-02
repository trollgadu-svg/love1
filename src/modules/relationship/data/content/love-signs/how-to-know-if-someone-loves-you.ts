/**
 * LoveVerse — Relationship Advice Hub
 * Pillar article: "How to Know If Someone Loves You"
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
    "The honest, no-guesswork guide to recognising real love — from how they show up to the quiet ways they make you a priority. Learn to distinguish genuine love from infatuation.",
  excerpt:
    "Discover the 30 clearest signs someone truly loves you — from consistent actions and vulnerability to how they include you in their future. Includes expert insights, love vs. infatuation differences, practical examples, and what to do when you are unsure.",
  category: category("love-and-attraction"),
  author: getAuthor("marcus-bennett"),
  publishedAt: "2026-03-20",
  updatedAt: "2026-06-28",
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
        "The difference between liking someone and loving them is consistency over time. Love is not just a feeling — it is a practice. It shows up in how someone shows up for you on the hard days, not just the easy ones. If you feel safe, seen, and valued most of the time, that is real love. If you feel anxious, confused, or like you are constantly proving your worth, that is not love — no matter how many times they say the words. Pay attention to patterns, not isolated moments.",
    },
    keyTakeaways: [
      "Love shows in consistent actions over time, not in words or occasional grand gestures.",
      "They make you feel safe and calm, not anxious or uncertain about where you stand.",
      "Vulnerability is a sign of deep trust — they share their fears, hopes, and tender places.",
      "They include you in their future with real plans, not vague possibilities.",
      "Love is calm more often than it is dramatic — intensity is not the same as depth.",
      "Actions always speak louder than words — believe what you see, not what you hope.",
      "Real love accepts the whole you, not just the polished, easy version.",
      "Trust your gut — if you have to ask if you are loved, you may already know the answer.",
    ],
    sections: [
      {
        id: "what-real-love-feels-like",
        title: "What Real Love Actually Feels Like",
        content:
          "Real love does not feel like a whirlwind 24/7. It feels like coming home. It is the person who remembers how you take your coffee, who asks about your day because they genuinely care, and who stays when things get messy.\n\nInfatuation is exciting but fragile. It feels like a roller coaster — thrilling highs and terrifying lows. Love is steady, even when it is not thrilling. It is the quiet confidence that someone is in your corner, not just when you are fun and easy, but when you are tired, grumpy, and struggling.\n\nThe feeling of being truly loved is characterised by safety. You do not have to perform, monitor your words, or worry about their reactions. You can be your full self — the good, the bad, the messy — and know that you are still accepted.\n\nThis does not mean love is always comfortable. Real love includes hard conversations, accountability, and growth. But the foundation is safety, not fear.",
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
          "Anyone can say 'I love you.' Real love is proven through daily actions that consistently demonstrate care, respect, and commitment.\n\nWatch for these patterns over time:\n- Do they follow through on promises, even small ones?\n- Do they show up when it is inconvenient, not just when it is easy?\n- Do they listen when you are upset, or only when you are happy?\n- Do they make time for you, or do you always have to fit into their schedule?\n- Do they remember the things that matter to you?\n- Do they support your goals, even when those goals require sacrifice?\n\nAction is the language of love. Words are the language of intention. If someone's words say 'I love you' but their actions say 'I am not sure,' believe the actions. They are always more honest.",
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
        ],
      },
      {
        id: "how-they-love-you",
        title: "How They Show Love: The 5 Love Languages in Action",
        content:
          "Pay attention to how they give love, not just what they say. The five love languages reveal a lot about whether someone truly loves you — because genuine love speaks in ways the receiver can understand.",
        subsections: [
          {
            id: "words-of-affirmation",
            title: "Words of Affirmation",
            content:
              "They say it — and mean it. Compliments that are specific, not generic. 'I love how passionate you are about your work,' not just 'you are hot.' They express appreciation regularly and unprompted.",
          },
          {
            id: "quality-time",
            title: "Quality Time",
            content:
              "They choose to be with you. Phone-free dinners. Walks where they are not rushing. Listening without checking their phone. They give you their undivided attention because you matter to them.",
          },
          {
            id: "gifts",
            title: "Gifts",
            content:
              "Not expensive — thoughtful. Something that shows they listen: your favourite snack from the gas station, a book you mentioned once. Gifts are love made visible when words are not enough.",
          },
          {
            id: "acts-of-service",
            title: "Acts of Service",
            content:
              "They do things for you without being asked. Fills your car with gas. Brings you soup when you are sick. Remembers your deadline and helps you prepare. Actions that make your life easier.",
          },
          {
            id: "physical-touch",
            title: "Physical Touch",
            content:
              "Not just sex — small touches. A hand on your back. A hug that lingers. Sitting close enough that your knees touch. Safe, respectful, consistent physical connection that communicates love without words.",
          },
        ],
      },
      {
        id: "what-love-is-not",
        title: "What Love Is NOT: Red Flags to Watch For",
        content:
          "Real love does not look like this. If you are experiencing these patterns, it is not love — it is something else that may be wearing love's disguise.\n\n1. Love does not make you feel small, stupid, or crazy. If you constantly feel diminished, that is not love.\n\n2. Love does not keep score or bring up the past to win arguments. Love addresses current issues without weaponising history.\n\n3. Love does not demand you change who you are to be acceptable. Love accepts and grows with you.\n\n4. Love does not make you feel anxious about their texts, moods, or loyalty. Love creates calm, not anxiety.\n\n5. Love does not isolate you from friends or family. Love encourages your other relationships.\n\n6. Love does not punish you for setting boundaries. Love respects boundaries without question.\n\n7. Love does not threaten to leave over small problems. Love addresses issues without making the relationship conditional.\n\n8. Love does not humiliate or disrespect you in front of others. Love protects your dignity.\n\n9. Love does not make you beg for basic attention or kindness. Love gives freely.\n\n10. Love does not feel like walking on eggshells. Love feels like coming home.",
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
          "If you recognise these signs in your relationship, here is how to move forward:\n\n1. Name it. Acknowledge to yourself: 'I am loved.' That is not arrogant — it is honest. Let yourself receive it.\n\n2. Reciprocate. Love is a circle. Show up for them the way they show up for you. Match their energy and effort.\n\n3. Keep communicating. Do not assume they know — tell them. Say 'I feel loved when you...' and ask them the same.\n\n4. Do not fear it. If it is real, let it in. Many people push love away because it feels unfamiliar or vulnerable. That is not love — that is fear. Let yourself be loved.\n\nIf the signs are not there, the path is different: have an honest conversation, seek clarity, and if the love is truly absent, have the courage to let go so both of you can find what you need.",
      },
    ],
    expertTips: [
      {
        id: "tip-love-is-boring",
        title: "Love is often boring — and that is a good thing",
        content:
          "Movies teach us love is dramatic and intense. Real love is often quiet: grocery runs, shared silence, someone making you tea without being asked. If your love feels calm and steady, that is not a bad sign — it is a great one. The most passionate love stories are often the ones that flourish in the quiet, unremarkable moments.",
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
    ],
    summary:
      "You know you are loved when someone shows up consistently, makes you feel safe, shares their vulnerable self with you, accepts you as you are, and includes you in their future. Love is proven through actions over time, not through words alone. Trust your gut — if you feel calm, valued, and free to be yourself, it is likely real love. If you feel anxious, confused, or like you are constantly proving your worth, that is not love. Love should feel like coming home, not like solving a puzzle. Remember that love is a practice, not just a feeling — it is shown through thousands of small, consistent choices made daily. And if you are lucky enough to have found real love, let yourself receive it fully. You deserve to be loved, and you deserve to know it without doubt.",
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
    canonical: "https://myloveverse.com/relationship-advice/love-and-attraction/how-to-know-if-someone-loves-you",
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
      "relationship advice",
    ],
    schemaType: "Article",
  },
};

export default article;