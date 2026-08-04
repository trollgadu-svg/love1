import type { Article } from "../../types";
import { HUB_OG_IMAGE } from "../../constants";
import { getAuthor } from "../authors";
import { getCategory } from "../categories";

function category(slug: string) {
  const cat = getCategory(slug);
  if (!cat) throw new Error(`[relationship] Unknown category slug: "${slug}"`);
  return cat;
}

function buildLongFormSections(
  input: {
    slug: string;
    title: string;
    excerpt: string;
    question: string;
    answer: string;
    takeaways: string[];
    checklist: string[];
  },
  categoryName: string
): Article["content"]["sections"] {
  const takeawayText = input.takeaways.join(" ");
  const checklistText = input.checklist.join(" ");

  return [
    {
      id: `${input.slug}-deeper-context`,
      title: `Why ${categoryName} Matters More Than It Seems`,
      content:
        `${input.excerpt}\n\n` +
        `${categoryName} is not just a topic people read about when something goes wrong. It is part of the hidden operating system of a relationship: the habits, expectations, emotional reflexes, and small daily choices that decide whether love feels safe or stressful. Many couples wait until a pattern becomes painful before they name it. By then, both people may already be reacting to the pain instead of responding to the real need underneath it.\n\n` +
        `A healthier approach is to treat ${categoryName.toLowerCase()} as a relationship skill. Skills can be learned, practiced, forgotten under stress, and rebuilt with patience. This is good news because it means you are not stuck with the first version of love you learned from family, past relationships, social media, or fear. You can slow down and choose a different pattern.\n\n` +
        `The heart of this guide is simple: ${input.answer} That sentence may sound straightforward, but living it requires self-awareness, consistency, and the courage to have honest conversations before resentment hardens. The goal is not to become perfect partners. The goal is to become partners who notice the pattern, name the need, and return to each other with more clarity.`,
      subsections: [
        {
          id: `${input.slug}-why-patterns-repeat`,
          title: "Why the same relationship patterns repeat",
          content:
            `Most relationship patterns repeat because they once protected us. Pulling away may have protected you from criticism. Over-explaining may have protected you from abandonment. Saying yes when you meant no may have protected you from conflict. In adult relationships, those old protections can start creating the exact pain they were meant to prevent.\n\n` +
            `This is why advice only helps when it reaches the pattern beneath the behavior. If you only focus on what happened yesterday, you may miss the cycle that made yesterday predictable. Ask: What keeps happening? What do I feel right before I react? What am I afraid would happen if I responded differently? Those questions turn conflict into information.`,
        },
        {
          id: `${input.slug}-healthy-does-not-mean-easy`,
          title: "Healthy does not always mean easy",
          content:
            `A healthy relationship does not mean every conversation feels calm or every decision is obvious. Sometimes healthy means telling the truth while your voice shakes. Sometimes it means taking space before you say something damaging. Sometimes it means admitting that a familiar habit is no longer serving the relationship you want to build.\n\n` +
            `The early stages of change can feel awkward because both people are learning a new dance. That awkwardness is not failure. It is evidence that you are interrupting autopilot.`,
        },
      ],
    },
    {
      id: `${input.slug}-quick-answer-expanded`,
      title: "The Short Answer, Expanded",
      content:
        `Question: ${input.question}\n\n` +
        `Short answer: ${input.answer}\n\n` +
        `The longer answer is that strong relationships are built less by dramatic turning points and more by repeated moments of emotional reliability. A partner learns they can trust you because your words and actions line up. You learn you can trust yourself because you speak up before resentment becomes bitterness. Both people learn that conflict can be survived because repair keeps happening.\n\n` +
        `If you are reading this while stressed, start smaller than your anxiety wants you to start. Choose one specific behavior, one conversation, or one boundary. Big change usually begins with a precise sentence: "I want to talk about this without blaming each other." "I need us to make a clearer plan." "I care about you, and I also need this to change." Specificity lowers defensiveness because it gives both people something real to work with.\n\n` +
        `Keep the focus on behavior and impact. Instead of trying to prove who is the better partner, ask what each person can do differently next time. That shift turns the relationship from a courtroom into a workshop. In a courtroom, someone has to win. In a workshop, both people are trying to build something that can hold more weight.`,
      subsections: [
        {
          id: `${input.slug}-what-to-do-first`,
          title: "What to do first",
          content:
            `First, name the situation in one sentence. Second, name the feeling without exaggeration. Third, name the request. A useful structure is: "When this happens, I feel this, and I would like us to try this instead." It is simple, but it keeps the conversation grounded.\n\n` +
            `If the other person responds well, appreciate the effort. If they become defensive, slow the conversation down. You do not need to solve the entire relationship in one sitting.`,
        },
        {
          id: `${input.slug}-what-not-to-do-first`,
          title: "What not to do first",
          content:
            `Do not begin with a verdict: "You are selfish," "You never care," or "This relationship is doomed." Verdicts invite defense. Observations invite conversation. Also avoid bringing ten examples at once unless safety requires it. Too many examples can turn a repair attempt into a trial.\n\n` +
            `Start with the clearest pattern and the next small change. That is usually enough for one conversation.`,
        },
      ],
    },
    {
      id: `${input.slug}-core-signs`,
      title: `Signs Your ${categoryName} Pattern Needs Attention`,
      content:
        `A pattern needs attention when it keeps creating distance, anxiety, resentment, confusion, or pressure. One hard conversation does not mean the relationship is unhealthy. One bad day does not define your future. But a pattern that repeats, intensifies, or leaves one person feeling smaller should be taken seriously.\n\n` +
        `Pay attention to your body. Do you tense up before bringing up a normal need? Do you rehearse conversations for hours because you expect punishment or dismissal? Do you feel relief when your partner leaves instead of warmth when they arrive? Your body often notices relationship patterns before your mind is ready to admit them.\n\n` +
        `Also pay attention to repair. Healthy relationships still have misunderstandings, disappointment, and conflict. What separates a workable pattern from a harmful one is whether both people can return to the conversation with humility. If every issue becomes your fault, if apologies never lead to changed behavior, or if one person is always responsible for smoothing things over, the pattern needs more than patience. It needs honesty and a new agreement.`,
      subsections: [
        {
          id: `${input.slug}-green-signs`,
          title: "Green signs",
          content:
            `Green signs include curiosity, accountability, respect for boundaries, willingness to pause, and the ability to discuss impact without collapsing into blame. A green sign is not perfection. It is evidence that the relationship can learn.\n\n` +
            `Look for follow-through. Someone who says "I understand" and then changes nothing is offering comfort, not repair. Someone who adjusts their behavior, even imperfectly, is showing growth.`,
        },
        {
          id: `${input.slug}-warning-signs`,
          title: "Warning signs",
          content:
            `Warning signs include repeated contempt, intimidation, pressure, secrecy, chronic avoidance, or making you feel guilty for ordinary needs. If you feel afraid to be honest because the reaction will be punishing, the issue is no longer just communication. It is emotional safety.\n\n` +
            `When safety is in question, prioritize support from trusted people or professionals. Relationship advice should never pressure you to stay in a situation that is harmful.`,
        },
      ],
    },
    {
      id: `${input.slug}-framework`,
      title: "A Practical Framework You Can Use Today",
      content:
        `Use the Notice, Name, Negotiate, Nurture framework. Notice the pattern before you react. Name what is happening in plain language. Negotiate one concrete change. Nurture the relationship afterward so the conversation does not end in cold distance.\n\n` +
        `Notice: "I am starting to shut down." "We are both trying to win." "This is becoming the same fight again." Naming this internally gives you a few seconds of choice.\n\n` +
        `Name: Say the pattern without attacking the person. "I think we are getting stuck in blame." "I want to slow this down." "I am feeling defensive, but I still want to understand you." This helps both people step outside the cycle.\n\n` +
        `Negotiate: Ask for one next action. That might be a 20-minute break, a calmer tone, a weekly check-in, a clearer boundary, or a shared plan. Keep it observable. If you cannot see it happen, it will be hard to practice.\n\n` +
        `Nurture: After hard conversations, reconnect. A kind text, a hug, a cup of tea, or a simple "Thank you for talking through that" tells the nervous system that honesty does not have to end in abandonment.`,
      subsections: [
        {
          id: `${input.slug}-use-when-calm`,
          title: "Practice while calm",
          content:
            `Do not wait for the biggest fight to try a new skill. Practice during small moments: choosing dinner, planning a visit, discussing chores, or talking about a minor disappointment. Low-stakes practice builds muscle memory for high-stakes moments.\n\n` +
            `Couples often underestimate how much calm practice matters. The nervous system learns through repetition, not lectures.`,
        },
        {
          id: `${input.slug}-repair-loop`,
          title: "Close the repair loop",
          content:
            `A conversation is not fully repaired until both people understand what happened, what hurt, and what will be different next time. You do not need a perfect solution, but you do need a clear next step.\n\n` +
            `Try asking: "What would help this feel complete for now?" That question often reveals the small gesture needed to move forward.`,
        },
      ],
    },
    {
      id: `${input.slug}-scripts`,
      title: "Conversation Scripts That Lower Defensiveness",
      content:
        `Scripts are not meant to make you sound robotic. They are training wheels for moments when emotion is high and your mind goes blank. Use the wording that fits your voice, but keep the structure: care, observation, feeling, request.\n\n` +
        `"I care about us, so I want to talk about something before it becomes resentment."\n\n` +
        `"When plans change without warning, I feel unimportant. Can we agree to update each other earlier?"\n\n` +
        `"I am not trying to attack you. I am trying to explain the impact so we can handle it differently next time."\n\n` +
        `"I need a break because I am getting overwhelmed. I want to come back to this in 30 minutes."\n\n` +
        `"I hear that you did not mean to hurt me. I still need us to talk about the impact."\n\n` +
        `The strongest scripts do not require the other person to become perfect immediately. They create a doorway into a better conversation. If your partner walks through that doorway with curiosity, you have something to build on. If they punish you for opening it, that is important information too.`,
      subsections: [
        {
          id: `${input.slug}-script-for-boundary`,
          title: "Script for a boundary",
          content:
            `"I am willing to keep talking, but I am not willing to be yelled at. If yelling continues, I am going to pause this conversation and come back later."\n\n` +
            `A boundary works best when it names your action. You are not saying, "You are not allowed to feel angry." You are saying, "I will not stay in a conversation that becomes harmful."`,
        },
        {
          id: `${input.slug}-script-for-repair`,
          title: "Script for repair",
          content:
            `"I have thought about what happened, and I can see how my reaction hurt you. I am sorry. Next time I want to pause before responding. Is there anything you need from me now?"\n\n` +
            `Good repair includes ownership, impact, and a future change. It does not bury the apology under excuses.`,
        },
      ],
    },
    {
      id: `${input.slug}-common-mistakes`,
      title: "Common Mistakes to Avoid",
      content:
        `The first mistake is waiting too long. Many people avoid small discomfort until it becomes a large rupture. If something matters, bring it up while you can still speak with warmth.\n\n` +
        `The second mistake is confusing intensity with progress. A three-hour emotional conversation can feel productive, but if there is no clear next step, the same issue may return next week. Progress needs behavior.\n\n` +
        `The third mistake is asking for change while secretly expecting mind-reading. Be clear. Your partner may love you deeply and still not understand what you need unless you say it plainly.\n\n` +
        `The fourth mistake is treating one setback as proof that nothing can improve. New patterns are fragile at first. People slip into old habits under stress. What matters is whether both people notice faster, repair sooner, and recommit with honesty.\n\n` +
        `The fifth mistake is doing all the work alone. A relationship pattern can be influenced by one person, but it cannot be fully transformed by one person forever. If only one partner is reflecting, apologizing, learning, and adjusting, exhaustion will eventually replace hope.`,
      subsections: [
        {
          id: `${input.slug}-avoid-scorekeeping`,
          title: "Avoid scorekeeping",
          content:
            `Scorekeeping turns pain into a ledger. It can feel fair in the moment, but it usually keeps both people trapped in defense. Instead of "I did this, so you owe me that," try "I am feeling unevenness here, and I want us to rebalance it."`,
        },
        {
          id: `${input.slug}-avoid-all-or-nothing`,
          title: "Avoid all-or-nothing thinking",
          content:
            `All-or-nothing thinking says, "If this is hard, we are wrong for each other" or "If they loved me, this would be easy." Real relationships are more nuanced. Some hard things are workable. Some easy things are unhealthy. Look at patterns, accountability, and safety.`,
        },
      ],
    },
    {
      id: `${input.slug}-seven-day-practice`,
      title: "A 7-Day Practice Plan",
      content:
        `Day 1: Notice the pattern without trying to fix it. Write down what happened, what you felt, what you did, and what you needed.\n\n` +
        `Day 2: Choose one sentence you want to practice. Keep it simple enough to remember when stressed.\n\n` +
        `Day 3: Have a low-stakes check-in. Ask your partner one thoughtful question and listen without correcting.\n\n` +
        `Day 4: Practice one boundary or request. Make it specific, kind, and observable.\n\n` +
        `Day 5: Look for a green sign. Notice any moment of effort, warmth, honesty, or repair. Name it out loud if it feels natural.\n\n` +
        `Day 6: Repair something small. Apologize for a sharp tone, clarify a misunderstanding, or thank your partner for patience.\n\n` +
        `Day 7: Review what changed. Did you notice sooner? Did you speak more clearly? Did the relationship feel safer, even a little? Small changes count because they are the beginning of trust in a new pattern.`,
      subsections: [
        {
          id: `${input.slug}-if-partner-joins`,
          title: "If your partner joins you",
          content:
            `Invite them into the practice without making it homework. Try: "I am working on how I show up in this area. Would you be open to trying a weekly check-in with me?" Shared practice builds momentum.`,
        },
        {
          id: `${input.slug}-if-partner-does-not-join`,
          title: "If your partner does not join you",
          content:
            `You can still practice clarity, boundaries, and self-respect. But pay attention over time. If your growth is consistently met with contempt or punishment, the issue may be compatibility or safety, not effort.`,
        },
      ],
    },
    {
      id: `${input.slug}-checklist-expanded`,
      title: "Self-Check: What to Pay Attention To",
      content:
        `Use these prompts as a private check-in before or after a difficult conversation. ${checklistText}.\n\n` +
        `Ask yourself: Am I speaking from fear or from clarity? Am I asking for something specific? Am I trying to control their reaction, or am I being honest about my own boundary? Did I leave room for their perspective without abandoning mine?\n\n` +
        `Then ask a second set of questions about the relationship: Do I feel emotionally safer after we talk? Do apologies lead to different behavior? Do both of us take turns being accountable? Can I be honest without fearing punishment? Do I still recognize myself in this relationship?\n\n` +
        `These questions are not meant to make you hyper-analyze every moment. They are meant to help you track patterns. A relationship can have a bad week and still be healthy. But if your honest answers keep pointing to fear, loneliness, or one-sided effort, listen to that information.`,
      subsections: [
        {
          id: `${input.slug}-journal-prompts`,
          title: "Journal prompts",
          content:
            `Write about the last moment you felt connected, the last moment you felt dismissed, and the next small request that would help. Keep the writing factual at first. Facts calm the mind; interpretations often inflame it.\n\n` +
            `After the facts, write the feeling and the need. This helps you enter conversations with more clarity.`,
        },
        {
          id: `${input.slug}-body-check`,
          title: "Body check",
          content:
            `Notice your shoulders, jaw, stomach, breathing, and urge to escape or pursue. These signals can show whether you feel safe, activated, shut down, or hopeful. Your body is not always the whole truth, but it is useful data.`,
        },
      ],
    },
    {
      id: `${input.slug}-partner-differences`,
      title: "When You and Your Partner See It Differently",
      content:
        `Two people can experience the same relationship very differently. One person may feel abandoned while the other feels pressured. One may feel criticized while the other feels unheard. One may think the issue is solved because the conversation ended, while the other is still carrying the impact.\n\n` +
        `The goal is not to decide whose reality counts. The goal is to understand how both realities are being created. Try saying: "I want to understand what this feels like from your side, and I also want to explain what it feels like from mine." This keeps both experiences in the room.\n\n` +
        `If your partner minimizes your reality, stay grounded. You do not need to convince someone that your feelings exist. You can clarify, give examples, and make requests, but you cannot force empathy. A workable partner may not understand immediately, but they will care that something hurts you.\n\n` +
        `Difference becomes dangerous when it turns into dismissal. It becomes workable when it turns into curiosity.`,
      subsections: [
        {
          id: `${input.slug}-translation`,
          title: "Translate complaints into needs",
          content:
            `"You never listen" may mean "I need your full attention." "You are too needy" may mean "I need space without guilt." Translation does not excuse harsh wording, but it helps find the need under the protest.`,
        },
        {
          id: `${input.slug}-validate-first`,
          title: "Validate before problem-solving",
          content:
            `Validation does not mean agreement. It means acknowledging that the other person's feeling makes sense from their perspective. Most people become more flexible after they feel understood.`,
        },
      ],
    },
    {
      id: `${input.slug}-when-to-seek-help`,
      title: "When to Seek Extra Support",
      content:
        `Seek extra support when the same pattern repeats despite sincere effort, when conversations escalate into contempt or shutdown, when one person feels afraid to be honest, or when trust has been broken and you cannot rebuild it alone.\n\n` +
        `Couples therapy, individual therapy, coaching, trusted mentors, and support groups can all help depending on the situation. Getting help does not mean the relationship has failed. It means the pattern needs more support than the two of you currently have.\n\n` +
        `There are also moments when support should focus on safety rather than relationship improvement. If there is intimidation, threats, physical harm, coercion, stalking, sexual pressure, or financial control, prioritize a safety plan and confidential support. Couples work is not appropriate when one person is using fear to control the other.\n\n` +
        `If the relationship is basically safe but stuck, support can help both people slow down, hear each other, and practice new responses in real time. Sometimes a neutral third party can translate what love has been trying to say under layers of defense.`,
      subsections: [
        {
          id: `${input.slug}-therapy-signs`,
          title: "Signs therapy could help",
          content:
            `Therapy can help when you repeat the same fight, avoid important topics, struggle with trust, feel disconnected, or want tools before resentment grows. You do not need to wait for a crisis.`,
        },
        {
          id: `${input.slug}-safety-first`,
          title: "Safety comes first",
          content:
            `If you feel unsafe, talk to a trusted person or local support service before confronting the pattern directly. Your safety matters more than proving that you tried hard enough.`,
        },
      ],
    },
    {
      id: `${input.slug}-key-takeaways-expanded`,
      title: "Key Takeaways to Remember",
      content:
        `${takeawayText}\n\n` +
        `Return to these takeaways when the situation feels complicated. Relationship growth often fails not because people lack information, but because they forget the information when their nervous system is activated. Save the simplest truth and practice it repeatedly.\n\n` +
        `You do not need to fix every pattern this week. Start with the one that would create the most relief if it changed. Maybe that is a clearer boundary. Maybe it is a weekly check-in. Maybe it is apologizing sooner. Maybe it is admitting that you need more support than you wanted to need.\n\n` +
        `Healthy love is built through repetition. Each time you notice sooner, speak clearer, listen longer, repair faster, or choose self-respect, you are teaching the relationship a new possibility. Over time, those small lessons become the culture of the relationship.`,
    },
  ];
}

function article(input: {
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  categorySlug: string;
  authorId: string;
  image: string;
  tags: string[];
  related: string[];
  question: string;
  answer: string;
  takeaways: string[];
  sections: Article["content"]["sections"];
  faqs: NonNullable<Article["content"]["faqs"]>;
  summary: string;
  checklist: string[];
  keywords: string[];
}): Article {
  const cat = category(input.categorySlug);

  return {
    id: input.slug,
    slug: input.slug,
    title: input.title,
    subtitle: input.subtitle,
    excerpt: input.excerpt,
    category: cat,
    author: getAuthor(input.authorId),
    publishedAt: "2026-06-29",
    updatedAt: "2026-06-29",
    readingTime: 0,
    featuredImage: input.image,
    images: [],
    tags: input.tags,
    relatedArticles: input.related,
    factChecked: true,
    factCheckedBy: "LoveVerse Relationship Editorial Team",
    content: {
      quickAnswer: { question: input.question, answer: input.answer },
      keyTakeaways: input.takeaways,
      sections: [...input.sections, ...buildLongFormSections(input, cat.name)],
      faqs: input.faqs,
      summary: input.summary,
      checklist: input.checklist.map((text, index) => ({
        id: `${input.slug}-c${index + 1}`,
        text,
        checked: false,
      })),
    },
    seo: {
      title: `${input.title} (2026)`,
      description: input.excerpt,
      canonical: `https://www.myloveverse.com/relationship-advice/${cat.slug}/${input.slug}`,
      ogImage: HUB_OG_IMAGE,
      ogImageAlt: input.title,
      keywords: input.keywords,
      schemaType: "Article",
    },
  };
}

export const foundationalArticles: Article[] = [
  article({
    slug: "long-distance-relationship-advice",
    title: "Long Distance Relationship Advice: How to Stay Close Across Miles",
    subtitle: "Practical rituals, communication habits, and trust-building tools for couples separated by distance.",
    excerpt: "Learn how to make a long distance relationship work with clear communication, realistic expectations, emotional intimacy, and simple routines that keep love close.",
    categorySlug: "long-distance",
    authorId: "sophia-laurent",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782841094/resized_pexels-rdne-6415625_dedmop.webp",
    tags: ["long distance relationship", "relationship advice", "trust", "communication"],
    related: ["how-to-communicate-better-in-a-relationship", "how-to-build-trust-in-a-relationship"],
    question: "How do you make a long distance relationship work?",
    answer: "Make long distance work by creating predictable communication rituals, being transparent about plans and worries, scheduling visits when possible, and building a shared future that gives the distance meaning.",
    takeaways: ["Consistency matters more than constant texting.", "Clear expectations prevent resentment.", "Trust grows through transparency and follow-through.", "A shared future helps distance feel temporary."],
    sections: [
      { id: "set-the-rhythm", title: "Set a Communication Rhythm", content: "Long distance couples do best when communication is predictable but not suffocating. Decide when you usually call, how you handle busy days, and what counts as a meaningful check-in." },
      { id: "protect-trust", title: "Protect Trust With Transparency", content: "Distance leaves space for imagination. Reduce anxiety by being open about plans, friendships, changes in routine, and emotional lows before your partner has to guess." },
      { id: "shared-future", title: "Keep a Shared Future in View", content: "A long distance relationship needs hope. Talk honestly about the next visit, the next milestone, and what closing the distance could look like." },
    ],
    faqs: [
      { id: "ldr-1", question: "How often should long distance couples talk?", answer: "Most couples need a mix of short daily contact and deeper calls a few times a week. The right rhythm is one both people can sustain." },
      { id: "ldr-2", question: "Can long distance relationships last?", answer: "Yes, when both people communicate clearly, make visits a priority when possible, and share a realistic plan for the future." },
    ],
    summary: "Long distance relationships work when couples combine consistency, trust, planned connection, and a shared future.",
    checklist: ["We have a communication rhythm", "We are transparent about plans", "We schedule quality time", "We talk about visits and future milestones"],
    keywords: ["long distance relationship advice", "how to make long distance work", "long distance communication"],
  }),
  article({
    slug: "how-to-get-over-a-breakup",
    title: "How to Get Over a Breakup: A Gentle Recovery Guide",
    subtitle: "A compassionate roadmap for heartbreak, closure, no-contact, and rebuilding your life after a relationship ends.",
    excerpt: "Learn how to get over a breakup with practical steps for grieving, setting boundaries, avoiding relapse texts, and slowly feeling like yourself again.",
    categorySlug: "breakups",
    authorId: "sophia-laurent",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782841093/resized_dollar-gill-SvY5FMKdBCk-unsplash_srr1sk.webp",
    tags: ["breakup advice", "heartbreak", "moving on", "no contact"],
    related: ["relationship-red-flags", "signs-of-unhealthy-relationship"],
    question: "What is the healthiest way to get over a breakup?",
    answer: "Let yourself grieve, reduce contact while your nervous system settles, lean on safe people, and rebuild daily routines that make life feel stable again.",
    takeaways: ["Grief is not proof you made the wrong decision.", "No-contact is a healing tool.", "Closure often comes from acceptance.", "Small routines rebuild safety."],
    sections: [
      { id: "accept-grief", title: "Let the Grief Be Real", content: "A breakup is a loss, even when it was necessary. You may miss someone and still know the relationship was not right. Give yourself permission to feel both truths." },
      { id: "no-contact", title: "Use No-Contact to Stabilize", content: "No-contact helps your mind stop reopening the wound. Mute updates, avoid checking their profiles, and ask friends not to relay news while you heal." },
      { id: "rebuild-days", title: "Rebuild Your Daily Life", content: "Start with basics: sleep, food, movement, sunlight, and one person you can talk to honestly. Heartbreak feels less endless when your body feels supported." },
    ],
    faqs: [
      { id: "breakup-1", question: "How long does it take to get over a breakup?", answer: "There is no fixed timeline. Many people feel meaningful relief after a few months of consistent boundaries and support." },
      { id: "breakup-2", question: "Should I stay friends with my ex?", answer: "Usually not immediately. Friendship works best after both people have emotionally detached." },
    ],
    summary: "Breakup healing is a mix of grief, boundaries, support, and daily rebuilding.",
    checklist: ["I have limited contact while I heal", "I am not checking their social media", "I have safe support", "I am protecting basic routines"],
    keywords: ["how to get over a breakup", "breakup advice", "no contact after breakup"],
  }),
  article({
    slug: "marriage-advice-for-lasting-love",
    title: "Marriage Advice for Lasting Love: How to Stay Connected",
    subtitle: "Everyday habits that protect friendship, intimacy, trust, and teamwork through the seasons of marriage.",
    excerpt: "Strengthen your marriage with practical advice on communication, repair, intimacy, shared responsibilities, and staying emotionally close over time.",
    categorySlug: "marriage",
    authorId: "dr-elena-rivera",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782841094/resized_pexels-caleboquendo-7938146_swiwzs.webp",
    tags: ["marriage advice", "lasting love", "couples communication", "intimacy"],
    related: ["how-to-keep-a-relationship-strong", "how-to-resolve-conflict"],
    question: "What is the best marriage advice?",
    answer: "Protect the friendship underneath the romance: repair quickly, appreciate often, divide responsibilities fairly, and keep learning who your partner is becoming.",
    takeaways: ["Strong marriages are maintained daily.", "Repair matters more than never fighting.", "Fairness at home protects romance.", "Friendship supports long-term intimacy."],
    sections: [
      { id: "friendship", title: "Protect the Friendship", content: "Couples who last keep liking each other. Make room for humor, curiosity, small kindnesses, and ordinary time together that is not only logistics." },
      { id: "repair", title: "Repair Faster Than You Drift", content: "Marriage does not require perfect communication. It requires returning to each other after conflict with accountability and softness." },
      { id: "load", title: "Share the Invisible Load", content: "Resentment often grows from unspoken labor: planning, remembering, organizing, and emotional caretaking. Talk about the full load, not only visible chores." },
    ],
    faqs: [
      { id: "marriage-1", question: "How do you keep a marriage strong?", answer: "Use regular check-ins, shared rituals, fair responsibility, emotional repair, and intentional partner time." },
      { id: "marriage-2", question: "When should couples seek therapy?", answer: "Seek therapy when the same conflict repeats, trust has been broken, intimacy shuts down, or resentment is hardening." },
    ],
    summary: "A lasting marriage is built through friendship, repair, fairness, appreciation, and shared rituals.",
    checklist: ["We talk about more than logistics", "We repair after conflict", "Responsibilities feel fair", "We protect couple time"],
    keywords: ["marriage advice", "how to strengthen marriage", "healthy marriage"],
  }),
  article({
    slug: "first-relationship-advice",
    title: "First Relationship Advice: How to Love Without Losing Yourself",
    subtitle: "A beginner-friendly guide to communication, boundaries, pacing, and emotional safety in your first relationship.",
    excerpt: "Navigate your first relationship with confidence. Learn how to pace intimacy, communicate needs, set boundaries, and understand what healthy love should feel like.",
    categorySlug: "first-relationships",
    authorId: "marcus-bennett",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
    tags: ["first relationship", "new relationship", "young love", "boundaries"],
    related: ["green-flags-healthy-relationship", "how-to-communicate-better-in-a-relationship"],
    question: "What should you know in your first relationship?",
    answer: "Healthy love should include respect, boundaries, honesty, and room for your own life. Intensity is exciting, but safety and consistency matter more.",
    takeaways: ["You are allowed to go slowly.", "Boundaries are part of healthy love.", "Your friendships still matter.", "Conflict should not feel punishing."],
    sections: [
      { id: "go-slow", title: "You Are Allowed to Go Slowly", content: "First relationships can feel huge. You do not have to match someone else's pace physically, emotionally, or socially." },
      { id: "keep-life", title: "Keep Your Own Life", content: "Love should add to your life, not replace it. Keep your friends, interests, routines, and goals." },
      { id: "repair", title: "Learn How Repair Feels", content: "Disagreements happen. What matters is whether both people can apologize, listen, and change." },
    ],
    faqs: [
      { id: "first-1", question: "Is anxiety normal in a first relationship?", answer: "Some anxiety is normal because everything is new. Constant fear, pressure, or feeling controlled is not something to ignore." },
      { id: "first-2", question: "How fast should a first relationship move?", answer: "It should move at the pace both people freely choose." },
    ],
    summary: "Your first relationship should teach you connection without costing your identity.",
    checklist: ["I feel free to say no", "I still make time for friends", "We talk honestly", "I do not feel pressured"],
    keywords: ["first relationship advice", "new relationship tips", "first love advice"],
  }),
  article({
    slug: "attachment-styles-in-relationships",
    title: "Attachment Styles in Relationships: Secure, Anxious, Avoidant, and Fearful",
    subtitle: "Understand your attachment patterns and learn how to move toward more secure love.",
    excerpt: "Learn the four attachment styles in relationships, how they show up in dating and conflict, and practical steps to build a more secure bond.",
    categorySlug: "attachment-styles",
    authorId: "marcus-bennett",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1800&auto=format&fit=crop",
    tags: ["attachment styles", "anxious attachment", "avoidant attachment", "secure attachment"],
    related: ["how-to-build-trust-in-a-relationship", "how-to-communicate-better-in-a-relationship"],
    question: "What are the four attachment styles?",
    answer: "The four attachment styles are secure, anxious, avoidant, and fearful-avoidant. They describe common patterns in closeness, conflict, reassurance, and independence.",
    takeaways: ["Attachment styles are patterns, not fixed identities.", "Secure attachment can be learned.", "Anxious attachment often seeks reassurance.", "Avoidant attachment often protects independence."],
    sections: [
      { id: "secure", title: "Secure Attachment", content: "Secure attachment feels like comfort with closeness and independence. Secure partners can ask for needs and repair conflict." },
      { id: "patterns", title: "Anxious and Avoidant Patterns", content: "Anxious attachment tends to move toward closeness quickly when afraid. Avoidant attachment tends to move away to regain safety." },
      { id: "security", title: "How to Build Earned Security", content: "Earned security grows through self-awareness, honest communication, consistent partners, therapy or coaching, and practicing pauses before old reactions take over." },
    ],
    faqs: [
      { id: "attach-1", question: "Can attachment style change?", answer: "Yes. Attachment patterns can change through safe relationships, therapy, self-awareness, and repeated experiences of repair." },
      { id: "attach-2", question: "Which attachment styles are compatible?", answer: "Any style can become healthier with awareness and effort, but secure behaviors make every pairing easier." },
    ],
    summary: "Attachment styles explain how people seek safety in closeness and distance. They are not destiny.",
    checklist: ["I can name my attachment reaction", "I pause before reacting", "I ask for reassurance clearly", "I respect space without punishment"],
    keywords: ["attachment styles", "attachment styles in relationships", "anxious attachment", "avoidant attachment"],
  }),
  article({
    slug: "healthy-boundaries-in-relationships",
    title: "Healthy Boundaries in Relationships: How to Set and Keep Them",
    subtitle: "Clear, compassionate scripts for protecting your time, energy, body, privacy, and emotional wellbeing.",
    excerpt: "Learn how to set healthy boundaries in relationships without guilt, including examples, scripts, and signs your boundaries are being respected.",
    categorySlug: "boundaries",
    authorId: "sophia-laurent",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=1800&auto=format&fit=crop",
    tags: ["boundaries", "healthy boundaries", "self respect", "relationship communication"],
    related: ["relationship-red-flags", "green-flags-healthy-relationship"],
    question: "What are healthy boundaries in a relationship?",
    answer: "Healthy boundaries are clear limits that protect your wellbeing while still allowing closeness. They explain what is okay, what is not okay, and what you will do if a limit is ignored.",
    takeaways: ["Boundaries protect love from resentment.", "A boundary is about your action.", "Healthy partners respect limits.", "Consistency makes boundaries real."],
    sections: [
      { id: "definition", title: "What Boundaries Actually Are", content: "A boundary is a clear limit plus a follow-through. It is not a threat or a demand; it is you taking responsibility for what you will participate in." },
      { id: "scripts", title: "Simple Boundary Scripts", content: "Try: I am not available for that tonight. I need you to ask before sharing private details. I want to continue this when we can both speak respectfully." },
      { id: "response", title: "Watch How They Respond", content: "Respect, curiosity, and adjustment are green flags. Guilt, pressure, mockery, or punishment are warning signs." },
    ],
    faqs: [
      { id: "bound-1", question: "Are boundaries selfish?", answer: "No. Boundaries prevent resentment and make it easier to love honestly." },
      { id: "bound-2", question: "What if my partner gets upset?", answer: "Disappointment is normal; disrespect is not. A caring partner can have feelings and still honor the limit." },
    ],
    summary: "Healthy boundaries are clear, kind limits that protect closeness.",
    checklist: ["I can name what feels okay", "I state boundaries directly", "I follow through calmly", "I notice whether limits are respected"],
    keywords: ["healthy boundaries", "boundaries in relationships", "how to set boundaries"],
  }),
  article({
    slug: "self-love-in-relationships",
    title: "Self Love in Relationships: How to Stay Grounded While Loving Someone",
    subtitle: "Build self-worth, inner security, and compassionate standards so love does not become self-abandonment.",
    excerpt: "Learn how self love strengthens relationships through boundaries, secure choices, emotional independence, and healthier standards for love.",
    categorySlug: "self-love",
    authorId: "marcus-bennett",
    image: "https://images.unsplash.com/photo-1531983412531-1f49a365ffed?q=80&w=1800&auto=format&fit=crop",
    tags: ["self love", "self worth", "relationship standards", "inner security"],
    related: ["healthy-boundaries-in-relationships", "green-flags-healthy-relationship"],
    question: "Why is self love important in relationships?",
    answer: "Self love helps you choose from worth instead of fear. It makes boundaries easier, reduces people-pleasing, and helps you stay connected to yourself while loving someone else.",
    takeaways: ["Self love is not selfish.", "You can love without abandoning yourself.", "Standards protect your future self.", "Healthy love feels like expansion, not erasure."],
    sections: [
      { id: "meaning", title: "What Self Love Means in Relationships", content: "Self love means treating your needs, body, time, values, and future as worthy of care. It does not mean never compromising; it means not disappearing." },
      { id: "abandonment", title: "Stop Confusing Love With Self-Abandonment", content: "If you constantly silence needs or accept behavior that hurts you to keep someone close, love has become fear." },
      { id: "respect", title: "Practice Self-Respect in Small Moments", content: "Keep promises to yourself. Rest when you are tired. Say no when you mean no. Choose partners whose actions match the love you want." },
    ],
    faqs: [
      { id: "self-1", question: "Can low self love affect relationships?", answer: "Yes. It can lead to overgiving, jealousy, fear of abandonment, accepting poor treatment, or avoiding intimacy." },
      { id: "self-2", question: "How do I practice self love while dating?", answer: "Move slowly, keep routines, notice how you feel around someone, honor boundaries, and judge compatibility by actions." },
    ],
    summary: "Self love keeps you rooted while you love someone else.",
    checklist: ["I keep promises to myself", "I do not abandon my needs", "I choose partners by actions", "I maintain friendships and routines"],
    keywords: ["self love in relationships", "self worth and dating", "relationship self respect"],
  }),
  article({
    slug: "family-relationships-for-couples",
    title: "Family Relationships for Couples: In-Laws, Boundaries, and Teamwork",
    subtitle: "How to protect your relationship while navigating parents, in-laws, blended families, and family expectations.",
    excerpt: "Navigate family relationships as a couple with advice on boundaries, in-laws, loyalty conflicts, holidays, blended families, and staying on the same team.",
    categorySlug: "family-relationships",
    authorId: "sophia-laurent",
    image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=1800&auto=format&fit=crop",
    tags: ["family relationships", "in-laws", "family boundaries", "couples"],
    related: ["healthy-boundaries-in-relationships", "marriage-advice-for-lasting-love"],
    question: "How should couples handle family conflict?",
    answer: "Couples handle family conflict best by becoming a team first: discuss boundaries privately, present decisions respectfully, avoid triangulation, and protect the relationship from outside pressure.",
    takeaways: ["Your couple bond needs a united front.", "Boundaries with family can be respectful.", "Do not make your partner fight your family alone.", "Plan holidays early."],
    sections: [
      { id: "team", title: "Become a Team First", content: "Family stress becomes harder when partners feel alone. Discuss concerns privately, agree on the boundary, and decide who communicates what." },
      { id: "triangulation", title: "Avoid Triangulation", content: "Do not pass messages through relatives or use family members to pressure your partner. Speak directly and keep couple issues inside the couple." },
      { id: "holidays", title: "Plan Holidays Before They Become Conflict", content: "Talk early about travel, budgets, traditions, hosting, and alone time. Fair means both people feel considered." },
    ],
    faqs: [
      { id: "family-1", question: "What if my family does not like my partner?", answer: "Listen for valid concerns, but do not let family pressure replace your judgment. If the relationship is healthy, set respectful limits on criticism." },
      { id: "family-2", question: "How do you set boundaries with in-laws?", answer: "Agree as a couple first, keep the message simple, and have the partner whose family is involved take the lead when possible." },
    ],
    summary: "Family relationships are easier when couples act as a team.",
    checklist: ["We discuss family boundaries privately", "We avoid triangulation", "We protect each other from disrespect", "We plan holidays early"],
    keywords: ["family relationships for couples", "in-law boundaries", "family conflict relationship"],
  }),
];
