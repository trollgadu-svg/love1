/**
 * LoveVerse — Relationship Advice Hub
 * Pillar article: "Healthy Relationship Checklist"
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
  id: "healthy-relationship-checklist",
  slug: "healthy-relationship-checklist",
  title: "Healthy Relationship Checklist: 40 Signs Your Relationship Is on Track",
  subtitle:
    "A comprehensive, therapist-backed checklist to evaluate the health of your relationship across communication, trust, respect, intimacy, boundaries, and growth.",
  excerpt:
    "Use this healthy relationship checklist to evaluate your partnership across 40 key signs. Covers communication, trust, respect, emotional intimacy, boundaries, conflict resolution, shared values, and individual growth. Includes expert tips, red flags to watch for, and a do & don't table.",
  category: category("relationship-health"),
  author: getAuthor("dr-elena-rivera"),
  publishedAt: "2026-07-01",
  updatedAt: "2026-07-05",
  readingTime: 28,
  featuredImage:
    "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782841110/resized_pexels-sahinsezerdincer-5751708_xv0hlk.webp",
  images: [],
  tags: [
    "healthy relationship checklist",
    "healthy relationship signs",
    "relationship health",
    "healthy relationship habits",
    "relationship wellness",
    "relationship checkup",
    "signs of a healthy relationship",
  ],
  relatedArticles: [
    "green-flags-healthy-relationship",
    "relationship-communication-tips",
    "how-to-build-trust-in-a-relationship",
    "how-to-build-emotional-intimacy",
    "healthy-relationship-boundaries",
  ],
  factChecked: true,
  factCheckedBy: "LoveVerse Relationship Editorial Team",
  content: {
    quickAnswer: {
      question: "What does a healthy relationship look like?",
      answer:
        "A healthy relationship is built on mutual respect, trust, honest communication, emotional safety, and shared values. Both partners feel seen, heard, and valued. Conflict is handled constructively. Boundaries are respected. Individual growth is encouraged alongside shared growth. And both people consistently choose each other — not out of obligation, but out of genuine love and commitment.",
      detailedAnswer:
        "A healthy relationship is not one without problems — it is one where problems are handled with care, respect, and teamwork. The key indicators span multiple dimensions: communication is open and honest, trust is built through consistent reliability, respect is maintained even during conflict, emotional and physical intimacy are nurtured, boundaries are honoured, personal growth is supported, shared values provide alignment, and each partner feels safe being their authentic self. No relationship excels in all areas all the time — health is about the overall pattern, not perfection. Use the 40 signs in this checklist to evaluate where your relationship is thriving and where there is room for growth.",
    },
    keyTakeaways: [
      "A healthy relationship is defined by how you handle challenges, not by the absence of problems.",
      "Communication, trust, and respect are the three foundational pillars of relationship health.",
      "Emotional safety — feeling safe to be vulnerable — is the bedrock of intimacy.",
      "Healthy boundaries are not walls; they are guidelines that protect both individuals.",
      "Individual growth and shared growth are both essential for long-term relationship health.",
      "No relationship is healthy 100% of the time — look for overall patterns, not perfection.",
      "A healthy relationship should make you feel more like yourself, not less.",
    ],
    sections: [
      {
        id: "quick-answer-summary",
        title: "Quick Answer: What Makes a Relationship Healthy?",
        content:
          "A healthy relationship is characterised by mutual respect, trust, open communication, emotional safety, shared values, healthy boundaries, constructive conflict resolution, and support for individual growth. Both partners feel valued, heard, and free to be themselves. Use this 40-point checklist to assess the health of your relationship across eight key areas.",
      },
      {
        id: "communication",
        title: "Communication: The Foundation of Relationship Health",
        content:
          "Healthy communication is the single most important indicator of relationship wellbeing. Without it, every other area suffers.\n\nSigns of healthy communication:\n- You can talk about difficult topics without fear of retaliation\n- You listen to understand, not just to respond\n- You use 'I feel' statements instead of blame\n- You address issues early, before they become big problems\n- You can disagree respectfully without personal attacks\n- You apologise sincerely when you hurt each other\n- You feel heard and understood most of the time\n- You can discuss finances, family, intimacy, and future plans openly\n\nTakeaway: If communication in your relationship consistently feels safe, open, and productive, that is a strong sign of health. If you find yourselves avoiding important conversations or feeling unheard, that is the first area to prioritise.",
      },
      {
        id: "trust",
        title: "Trust: The Bedrock of Connection",
        content:
          "Trust is not just about fidelity — it is about feeling safe, secure, and confident in your partner's integrity.\n\nSigns of healthy trust:\n- You trust your partner's word — they do what they say they will do\n- You feel secure, not anxious, about the relationship\n- You do not feel the need to check their phone or whereabouts constantly\n- You believe in their good intentions, even during disagreements\n- They are transparent about their life, feelings, and challenges\n- You can rely on them to show up when they say they will\n- Trust has been built through consistent actions over time\n- When trust is broken, both partners work to rebuild it\n\nTakeaway: If you feel secure and trust each other's word, your relationship has a strong foundation. When trust is damaged, recovery requires time, transparency, and renewed consistency.",
      },
      {
        id: "respect",
        title: "Respect: The Non-Negotiable",
        content:
          "Respect means valuing your partner as a whole person — their opinions, boundaries, dreams, and autonomy.\n\nSigns of healthy respect:\n- You value each other's opinions even when you disagree\n- You honour each other's boundaries without pushing back\n- You speak to each other kindly, especially during conflict\n- You do not belittle, mock, or dismiss each other's feelings\n- You support each other's goals and dreams\n- You treat each other as equals\n- You respect each other's need for space and independence\n- You never use contempt, sarcasm, or name-calling\n\nTakeaway: Respect is tested most during conflict. If you can disagree without disrespect, your relationship has a crucial foundation of health.",
      },
      {
        id: "emotional-intimacy",
        title: "Emotional Intimacy: Feeling Seen and Known",
        content:
          "Emotional intimacy is the feeling of being deeply known and accepted by your partner. It is the foundation for all other forms of intimacy.\n\nSigns of healthy emotional intimacy:\n- You can be vulnerable without fear of judgment\n- You share your fears, insecurities, and dreams openly\n- Your partner knows the real you — not just the curated version\n- You feel emotionally safe to express your true feelings\n- You check in with each other about how you are really doing\n- You celebrate each other's emotional victories and support through struggles\n- You can cry in front of each other without feeling weak\n- Emotional connection is prioritised, not neglected\n\nTakeaway: If you feel safe being your full self with your partner, your emotional intimacy is strong. That safety is the ground all other intimacy grows from.",
      },
      {
        id: "boundaries",
        title: "Boundaries: Protecting Individuality Within Partnership",
        content:
          "Healthy boundaries are essential for relationship health. They protect each person's autonomy while maintaining closeness.\n\nSigns of healthy boundaries:\n- You can say no without guilt or fear\n- Your partner respects your need for alone time\n- You maintain individual friendships and interests\n- You do not feel responsible for your partner's emotions\n- You can disagree without feeling threatened\n- Your partner respects your digital privacy\n- You communicate your limits clearly and kindly\n- Boundaries are seen as healthy, not as rejection\n\nTakeaway: Boundaries are not walls — they are guidelines that help each partner feel safe and respected. If boundaries are honoured, the relationship can thrive.",
      },
      {
        id: "conflict-resolution",
        title: "Conflict Resolution: Turning Disagreements into Growth",
        content:
          "Every relationship has conflict. The difference between healthy and unhealthy relationships is not the presence of conflict — it is how conflict is handled.\n\nSigns of healthy conflict resolution:\n- You address issues early, before resentment builds\n- You fight fair — no name-calling, blame, or contempt\n- You listen to understand, not to win\n- You apologise genuinely when you are wrong\n- You repair quickly after conflict\n- You focus on the issue, not attacking each other\n- You take breaks when emotions are too high\n- Conflicts lead to greater understanding, not greater distance\n\nTakeaway: Healthy couples do not avoid conflict — they navigate it with respect and use it as an opportunity to deepen their understanding of each other.",
      },
      {
        id: "shared-values",
        title: "Shared Values: Aligning on What Matters Most",
        content:
          "While opposites can attract, long-term relationship health requires alignment on core values.\n\nSigns of healthy shared values:\n- You agree on fundamental values like honesty, family, and integrity\n- Your life goals are compatible\n- You share similar views on finances, parenting, and religion or spirituality\n- Your approaches to commitment and fidelity match\n- You have a shared vision for your future together\n- You make major life decisions collaboratively\n- You respect each other's differences on non-core issues\n\nTakeaway: Shared values create a sense of partnership and direction. When your core values align, daily decisions and long-term planning feel natural and collaborative.",
      },
      {
        id: "individual-growth",
        title: "Individual Growth: Thriving as Individuals and as a Couple",
        content:
          "A healthy relationship is made of two healthy individuals. Supporting each other's personal growth is a sign of relationship health.\n\nSigns of healthy individual growth:\n- You encourage each other's personal goals and dreams\n- You maintain your own hobbies and friendships\n- You have a sense of identity separate from the relationship\n- Your partner celebrates your successes without jealousy\n- You feel free to change and grow without fear of losing the relationship\n- Personal growth is seen as enriching the relationship, not threatening it\n- You bring new experiences and perspectives back to each other\n- You are both committed to self-improvement\n\nTakeaway: The healthiest relationships are between two whole people who choose to share their lives, not two half-people who need each other to feel complete.",
      },
      {
        id: "healthy-relationship-myths",
        title: "Healthy Relationship Myths",
        content:
          "Even well-meaning couples can fall for myths that set unrealistic expectations:\n\n- Myth: Healthy couples never argue. Reality: Every couple disagrees; healthy couples handle disagreements with respect and repair afterwards.\n- Myth: Love alone is enough. Reality: Love is essential, but relationships also need trust, communication, boundaries, and intentional effort.\n- Myth: Jealousy proves love. Reality: Occasional jealousy is normal, but chronic jealousy signals insecurity, not devotion.\n- Myth: Your partner should meet every emotional need. Reality: No single person can fulfil all needs; maintaining friendships and personal outlets strengthens the relationship.\n- Myth: Healthy relationships require no work. Reality: Every partnership needs attention, maintenance, and course-correction — just like any other meaningful pursuit.\n\nLetting go of these myths frees the couple to focus on what actually builds lasting health: honest communication, earned trust, mutual respect, and daily intentionality.",
      },
      {
        id: "checklist",
        title: "Complete 40-Point Healthy Relationship Checklist",
        content:
          "Use this checklist to evaluate the health of your relationship. Be honest with yourself. No relationship will have all 40 — this is a tool for reflection and growth, not judgment.",
      },
      {
        id: "monthly-check-in",
        title: "Monthly Relationship Health Check-In",
        content:
          "Proactive relationship maintenance prevents small cracks from becoming deep fractures. Set aside 15–20 minutes each month to sit together and reflect on these questions:\n\n- What are we doing well right now?\n- What has felt difficult recently?\n- Do you feel heard and understood by me?\n- Do you feel appreciated in our relationship?\n- What can we improve together?\n- What is one thing I can do better this month?\n\nNeither partner should dominate the conversation. Listen fully before responding. The goal is not to fix a crisis — it is to keep your connection tuned and resilient. Couples who check in regularly report higher satisfaction and catch misalignments before they escalate.",
      },
    ],
    expertTips: [
      {
        id: "tip-patterns",
        title: "Look for patterns, not isolated incidents",
        content:
          "One argument does not make an unhealthy relationship, and one romantic gesture does not make a healthy one. Look for consistent patterns over time. Ask yourself: Is this behaviour the exception or the rule? Patterns reveal the true health of a relationship far more than isolated moments do.",
        authorName: "Dr. Elena Rivera",
        authorCredentials: "Licensed Marriage & Family Therapist (LMFT)",
      },
      {
        id: "tip-both",
        title: "Both partners must be invested",
        content:
          "A healthy relationship requires both people to be committed to its wellbeing. If only one person is doing the work, reading the articles, and trying to improve, the relationship will not thrive regardless of how many checklist items are checked. Relationship health is a shared responsibility.",
        authorName: "Dr. Elena Rivera",
        authorCredentials: "Licensed Marriage & Family Therapist (LMFT)",
      },
      {
        id: "tip-growth",
        title: "Health is a journey, not a destination",
        content:
          "No relationship is perfectly healthy all the time. Every couple goes through seasons where communication is harder, intimacy is lower, or conflict is more frequent. The goal is not perfection — it is the ability to recognise when things are off and to course-correct together. A growth mindset is the most important factor in long-term relationship health.",
        authorName: "Dr. Elena Rivera",
        authorCredentials: "Licensed Marriage & Family Therapist (LMFT)",
      },
      {
        id: "tip-self",
        title: "Your own wellbeing matters too",
        content:
          "A relationship cannot be healthy if you are not healthy. Pay attention to how the relationship makes you feel. Do you feel more energized or drained? More confident or insecure? More like yourself or less? Your emotional and mental health within the relationship is one of the most important indicators of its health.",
        authorName: "Dr. Elena Rivera",
        authorCredentials: "Licensed Marriage & Family Therapist (LMFT)",
      },
    ],
    tables: [
      {
        id: "table-do-dont",
        caption: "Do's and Don'ts for a healthy relationship",
        headers: ["Area", "Do", "Don't"],
        rows: [
          ["Communication", "Express feelings openly using 'I feel' statements", "Blame, criticise, or use 'you always' language"],
          ["Conflict", "Address issues early and repair quickly", "Avoid conflict, hold grudges, or keep score"],
          ["Trust", "Be transparent and follow through on promises", "Hide things, lie, or break commitments"],
          ["Boundaries", "Communicate limits clearly and respect them", "Push, guilt, or manipulate when boundaries are set"],
          ["Intimacy", "Prioritise emotional connection daily", "Only focus on physical intimacy or neglect it entirely"],
          ["Growth", "Support individual goals and personal development", "Lose yourself in the relationship or discourage growth"],
          ["Respect", "Speak kindly even during disagreements", "Use sarcasm, contempt, or dismissive language"],
          ["Appreciation", "Express gratitude daily for specific things", "Take each other for granted or assume they know"],
        ],
      },
      {
        id: "table-healthy-vs-unhealthy-habits",
        caption: "Healthy Daily Habits vs Unhealthy Daily Habits",
        headers: ["Aspect", "Healthy Daily Habits", "Unhealthy Daily Habits"],
        rows: [
          ["Listening vs Interrupting", "Listening with full attention and curiosity", "Interrupting, multitasking, or planning your response while they speak"],
          ["Appreciation vs Taking for Granted", "Expressing gratitude for small gestures daily", "Assuming they know you care and rarely saying thank you"],
          ["Repairing vs Avoiding Conflict", "Addressing tensions early and repairing after disagreements", "Stonewalling, letting resentment build, or sweeping issues under the rug"],
          ["Respecting vs Ignoring Boundaries", "Stating limits clearly and honouring each other's needs", "Pushing past stated boundaries or guilting each other for having them"],
          ["Supporting vs Threatening Growth", "Celebrating personal development and encouraging new pursuits", "Feeling threatened by success or discouraging independent interests"],
        ],
      },
    ],
    faqs: [
      {
        id: "hrc-faq-1",
        question: "What is the most important sign of a healthy relationship?",
        answer:
          "While all dimensions matter, emotional safety is arguably the most important sign. If you feel safe being your authentic self — sharing your fears, needs, and vulnerabilities without fear of judgment, ridicule, or retaliation — your relationship has a strong foundation for everything else.",
      },
      {
        id: "hrc-faq-2",
        question: "How do I know if my relationship is healthy?",
        answer:
          "Use the 40-point checklist in this guide as a starting point. Pay attention to how you feel most of the time: Do you feel safe, respected, and valued? Can you be yourself? Do you trust your partner? Do you handle conflict constructively? Your overall pattern of feelings and experiences is the best indicator.",
      },
      {
        id: "hrc-faq-3",
        question: "Can an unhealthy relationship become healthy?",
        answer:
          "Yes, if both partners are willing to do the work. It requires honest self-assessment, a commitment to change, and consistent effort over time. Couples therapy can be extremely helpful. The key is that both people must be genuinely committed to growth, not just one person carrying the weight.",
      },
      {
        id: "hrc-faq-4",
        question: "What are the biggest signs of an unhealthy relationship?",
        answer:
          "Major warning signs include: contempt (sarcasm, eye-rolling, name-calling), controlling behaviour, dishonesty, lack of respect for boundaries, emotional or physical abuse, constant criticism, stonewalling, and feeling like you cannot be yourself. If these patterns are present and consistent, the relationship needs attention.",
      },
      {
        id: "hrc-faq-5",
        question: "Is it normal for healthy relationships to have problems?",
        answer:
          "Absolutely. Every relationship has problems. The difference is not whether problems exist, but how they are handled. In healthy relationships, problems are addressed openly, discussed with respect, and resolved (or managed) together. Problems become opportunities for growth rather than sources of division.",
      },
      {
        id: "hrc-faq-6",
        question: "How often should we check in on our relationship health?",
        answer:
          "Regular check-ins — weekly or monthly — are a healthy practice. Set aside 15-30 minutes to ask each other: 'How are we doing? What is going well? What could be better?' These intentional conversations prevent small issues from becoming big problems and keep you connected.",
      },
      {
        id: "hrc-faq-7",
        question: "What role does physical intimacy play in relationship health?",
        answer:
          "Physical intimacy is one important dimension of relationship health, but it should not be the only metric. Healthy relationships include physical affection that flows from emotional connection. If physical intimacy is a source of pressure, conflict, or avoidance, it may signal underlying issues in emotional intimacy or communication.",
      },
      {
        id: "hrc-faq-8",
        question: "Can a relationship be healthy if we have different interests?",
        answer:
          "Yes — having different interests is not only normal but healthy. It means you maintain your individuality and bring new experiences back to the relationship. What matters is that you respect each other's interests, support each other's pursuits, and also have enough shared activities to maintain connection.",
      },
      {
        id: "hrc-faq-9",
        question: "How do boundaries contribute to relationship health?",
        answer:
          "Boundaries protect each person's autonomy, identity, and wellbeing within the relationship. They prevent codependence, resentment, and loss of self. Healthy couples communicate their boundaries clearly and respect each other's limits. Boundaries are not signs of distance — they are signs of a mature, healthy relationship.",
      },
      {
        id: "hrc-faq-10",
        question: "What if my partner disagrees with my assessment of our relationship?",
        answer:
          "Different perceptions of relationship health are common and important to explore. Neither partner is necessarily wrong — you may just be experiencing the relationship differently. Use this as an opportunity for conversation: 'Help me understand what you see differently.' Consider couples therapy if you cannot find common ground.",
      },
      {
        id: "hrc-faq-11",
        question: "Is it healthy to have disagreements in front of children?",
        answer:
          "Healthy disagreement modelled respectfully can actually be beneficial for children — it teaches them that conflict is normal and can be resolved constructively. What is harmful is contemptuous, disrespectful fighting. If you can disagree calmly, repair openly, and show affection after, children learn valuable lessons about healthy relationships.",
      },
      {
        id: "hrc-faq-12",
        question: "How do I know if I am the problem in my relationship?",
        answer:
          "Self-reflection is a sign of emotional maturity. Ask trusted friends or a therapist for honest feedback. Pay attention to recurring patterns in your relationships. If multiple partners have raised similar concerns about your behaviour, it is worth exploring. The willingness to examine your own role is itself a sign of health.",
      },
    ],
    summary:
      "A healthy relationship is not defined by the absence of problems — it is defined by how those problems are handled. The 40 signs in this checklist cover the essential dimensions of relationship health: communication, trust, respect, emotional intimacy, boundaries, conflict resolution, shared values, and individual growth. No relationship excels in all areas all the time. The goal is not perfection but awareness — recognising where you are thriving and where there is room to grow.\n\nUse this checklist not as a pass/fail test, but as a tool for reflection and conversation with your partner. If you identify areas that need attention, approach them with curiosity rather than judgment. And remember: relationship health is a shared responsibility. Both partners must be invested in growth for the relationship to thrive.\n\nWhether you checked 10 items or 35, what matters most is that you keep showing up for each other. A healthy relationship is not a destination you reach once — it is a living practice of honest communication, earned trust, mutual respect, and shared growth that you renew every single day.",
    checklist: [
      { id: "hrc-c1", text: "We communicate openly and honestly about our feelings", checked: false },
      { id: "hrc-c2", text: "We listen to each other with genuine attention and curiosity", checked: false },
      { id: "hrc-c3", text: "We can discuss difficult topics without fear or avoidance", checked: false },
      { id: "hrc-c4", text: "We use kind language even during disagreements", checked: false },
      { id: "hrc-c5", text: "We trust each other's word and follow through on promises", checked: false },
      { id: "hrc-c6", text: "We feel secure in the relationship, not anxious", checked: false },
      { id: "hrc-c7", text: "We are transparent about our lives and challenges", checked: false },
      { id: "hrc-c8", text: "We value each other's opinions even when we disagree", checked: false },
      { id: "hrc-c9", text: "We honour each other's boundaries without pushing back", checked: false },
      { id: "hrc-c10", text: "We treat each other as equals in the relationship", checked: false },
      { id: "hrc-c11", text: "We feel emotionally safe to be vulnerable with each other", checked: false },
      { id: "hrc-c12", text: "We share our fears, insecurities, and dreams openly", checked: false },
      { id: "hrc-c13", text: "We prioritise emotional connection and check in regularly", checked: false },
      { id: "hrc-c14", text: "We respect each other's need for space and alone time", checked: false },
      { id: "hrc-c15", text: "We maintain individual friendships and interests outside the relationship", checked: false },
      { id: "hrc-c16", text: "We can say no without guilt or fear of retaliation", checked: false },
      { id: "hrc-c17", text: "We address conflict early before resentment builds", checked: false },
      { id: "hrc-c18", text: "We fight fair — no name-calling, blame, or contempt", checked: false },
      { id: "hrc-c19", text: "We apologise sincerely and forgive genuinely", checked: false },
      { id: "hrc-c20", text: "We repair quickly after disagreements", checked: false },
      { id: "hrc-c21", text: "We share core values on honesty, family, and integrity", checked: false },
      { id: "hrc-c22", text: "We have compatible life goals and visions for the future", checked: false },
      { id: "hrc-c23", text: "We agree on financial values and spending habits", checked: false },
      { id: "hrc-c24", text: "We support each other's personal and professional goals", checked: false },
      { id: "hrc-c25", text: "We celebrate each other's successes genuinely", checked: false },
      { id: "hrc-c26", text: "We maintain a sense of identity separate from the relationship", checked: false },
      { id: "hrc-c27", text: "We laugh together regularly and maintain playfulness", checked: false },
      { id: "hrc-c28", text: "We express appreciation and gratitude to each other daily", checked: false },
      { id: "hrc-c29", text: "We maintain physical affection without expectation", checked: false },
      { id: "hrc-c30", text: "We prioritise quality time together, phones away", checked: false },
      { id: "hrc-c31", text: "We handle life's challenges as a team", checked: false },
      { id: "hrc-c32", text: "We take responsibility for our own actions and mistakes", checked: false },
      { id: "hrc-c33", text: "We do not keep score or use past mistakes as weapons", checked: false },
      { id: "hrc-c34", text: "We feel free to be our authentic selves in the relationship", checked: false },
      { id: "hrc-c35", text: "We make decisions together as partners", checked: false },
      { id: "hrc-c36", text: "We seek help early when we need it, not just in crisis", checked: false },
      { id: "hrc-c37", text: "We maintain healthy boundaries with family and friends", checked: false },
      { id: "hrc-c38", text: "We have fun together and enjoy each other's company", checked: false },
      { id: "hrc-c39", text: "We feel safe to express our needs without judgment", checked: false },
      { id: "hrc-c40", text: "We choose each other daily, through good times and bad", checked: false },
    ],
  },
  seo: {
    title: "Healthy Relationship Checklist: 40 Signs Your Love Is on Track (2026)",
    description:
      "Use this healthy relationship checklist to evaluate your partnership across 40 key signs. Covers communication, trust, respect, intimacy, boundaries, and growth. Expert-backed and therapist reviewed.",
    canonical: "https://www.myloveverse.com/relationship-advice/relationship-health/healthy-relationship-checklist",
    ogImage: HUB_OG_IMAGE,
    ogImageAlt: "Healthy relationship checklist — 40 signs of a strong partnership",
    keywords: [
      "healthy relationship checklist",
      "healthy relationship signs",
      "relationship health",
      "healthy relationship habits",
      "relationship wellness",
      "relationship checkup",
      "signs of a healthy relationship",
    ],
    schemaType: "Article",
  },
};

export default article;