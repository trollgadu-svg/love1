/**
 * LoveVerse — Relationship Advice Hub
 * Pillar article: "Relationship Goals: 40 Healthy Goals Every Couple Should Have"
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
  id: "relationship-goals",
  slug: "relationship-goals",
  title: "Relationship Goals: 40 Healthy Goals Every Couple Should Have",
  subtitle:
    "Move beyond cliché couple goals and discover the real relationship habits and milestones that build lasting love, growth, and partnership.",
  excerpt:
    "Real relationship goals are about building a strong foundation, not just looking good on social media. Discover 40 healthy relationship goals across communication, finances, emotional intimacy, family, and personal growth. Includes a goal planner, life-stage guidance, and a checklist.",
  category: category("healthy-relationships"),
  author: getAuthor("dr-elena-rivera"),
  publishedAt: "2026-07-01",
  updatedAt: "2026-07-01",
  readingTime: 0,
  featuredImage:
    "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781809767/resized_briona-baker-2CnZ19gQgak-unsplash_kkwfft.webp",
  images: [],
  tags: [
    "relationship goals",
    "healthy relationship goals",
    "couple goals",
    "relationship habits",
    "relationship vision",
    "healthy couples",
    "relationship planning",
  ],
  relatedArticles: [
    "is-my-relationship-healthy",
    "healthy-relationship-checklist",
    "how-to-strengthen-a-relationship",
    "how-to-keep-a-relationship-strong",
    "how-to-build-emotional-intimacy",
  ],
  factChecked: true,
  factCheckedBy: "LoveVerse Relationship Editorial Team",
  searchIntent: "Informational",
  content: {
    quickAnswer: {
      question: "What are healthy relationship goals?",
      answer:
        "Healthy relationship goals are intentional practices and milestones that strengthen your connection, communication, and partnership. They include communication goals (fight fair, check in daily), emotional goals (be vulnerable, express appreciation), financial goals (budget together, plan for the future), and growth goals (support each other's dreams, learn together). The key is setting goals that build genuine connection — not goals about how your relationship looks to others.",
      detailedAnswer:
        "Real relationship goals are not about posting perfect photos or having a picture-perfect romance. They are about building a relationship that feels good from the inside out. Healthy goals focus on how you treat each other, how you communicate, how you handle challenges, and how you grow together. They are specific, actionable, and focused on deepening connection rather than impressing others. The best relationship goals are set together, revisited regularly, and adjusted as you both grow and change.",
    },
    keyTakeaways: [
      "Real relationship goals are about connection, not appearances — focus on how it feels, not how it looks.",
      "Goals should be set together and reflect both partners' needs and dreams.",
      "Communication goals are the foundation — everything else builds on them.",
      "Financial goals help couples work as a team and reduce money-related conflict.",
      "Emotional goals deepen intimacy and create a sense of shared purpose.",
      "Personal growth goals ensure both partners continue to develop as individuals.",
      "Family goals help you align on the big decisions about children, in-laws, and lifestyle.",
      "Review and update your relationship goals regularly — they should evolve as you do.",
    ],
    sections: [
      {
        id: "what-are-relationship-goals",
        title: "What Are Relationship Goals? (And What They Are Not)",
        content:
          "Relationship goals have become a social media cliché — perfectly styled couple photos, grand gestures, and highlight reels that bear little resemblance to real life. Let us redefine what relationship goals actually mean.\n\n**Real relationship goals are:**\n- Intentional practices that strengthen your connection.\n- Shared visions for the life you want to build together.\n- Specific habits that improve how you communicate, support each other, and grow.\n- Milestones that matter to both of you, not to your Instagram followers.\n- Flexible and evolving — they change as you do.\n\n**Relationship goals are not:**\n- A competition with other couples.\n- A checklist of things to achieve so your relationship looks successful.\n- Your parents' or society's idea of what a relationship should be.\n- A way to avoid addressing real problems by focusing on surface-level achievements.\n- Set in stone — goals that no longer serve you should be released.\n\nThe best relationship goals make both people feel more connected, more supported, and more excited about the future. If a goal does not do that, it is not the right goal for you.",
      },
      {
        id: "why-goals-matter",
        title: "Why Setting Relationship Goals Matters",
        content:
          "Setting intentional goals for your relationship is like creating a roadmap for where you want to go together. Without goals, you drift — and drift often leads to disconnection.\n\n**Relationship goals matter because:**\n- **They create shared direction.** You are not just coexisting — you are building a life together with intention.\n- **They prevent stagnation.** Relationships that stop growing start dying. Goals keep your relationship evolving.\n- **They surface misalignments.** Setting goals together reveals where your visions differ and gives you a chance to find common ground.\n- **They build teamwork.** Working toward shared goals strengthens your partnership and creates a sense of 'us against the world.'\n- **They create accountability.** Goals help you check in on whether you are investing in the relationship the way you intend to.\n- **They celebrate progress.** Goals give you milestones to celebrate together, building positive momentum.",
      },
      {
        id: "40-healthy-relationship-goals",
        title: "40 Healthy Relationship Goals for Every Couple",
        content:
          "These goals span every area of relationship life. Choose the ones that resonate with you and your partner, and set your own timeline for achieving them.",
      },
      {
        id: "communication-goals",
        title: "Communication Goals",
        content:
          "1. **Have a 10-minute daily check-in** about how you are both feeling.\n2. **Practice the speaker-listener technique** — one speaks while the other paraphrases before responding, eliminating interruptions.\n3. **Use only soft startups** — no harsh accusations or criticism.\n4. **Take a 20-minute break** when emotions escalate during a conflict.\n5. **Express at least one appreciation** to each other every day.\n6. **Have a weekly 'state of the union' conversation** about the relationship.\n7. **Learn to apologize genuinely** and accept apologies gracefully.",
      },
      {
        id: "financial-goals",
        title: "Financial Goals",
        content:
          "8. **Create a monthly budget together** that reflects both partners' priorities.\n9. **Hold regular money meetings** — weekly or bi-weekly — to review spending and progress.\n10. **Build an emergency fund together** — aim for 3-6 months of expenses.\n11. **Set shared financial goals** — saving for a home, travel, retirement.\n12. **Be transparent about all income, debt, and spending.**\n13. **Agree on a spending threshold** that requires discussion before either partner makes a purchase.\n14. **Create individual 'no-questions-asked' spending accounts** for personal freedom.\n15. **Plan for major purchases together** with a timeline and savings strategy.\n16. **Review financial goals quarterly** and adjust as needed.",
      },
      {
        id: "emotional-goals",
        title: "Emotional Goals",
        content:
          "17. **Share something vulnerable with each other weekly** — a fear, a hope, a past wound.\n18. **Create a shared vision for your future** — make a vision board and hold monthly dream conversations.\n19. **Practice gratitude weekly** — share three things you appreciate about each other.\n20. **Read a relationship book together** and discuss it chapter by chapter.\n21. **Attend a couples workshop or retreat** to invest in your growth.\n22. **Create shared rituals** — morning coffee, evening walks, Sunday brunch.\n23. **Write love letters or add to a memory jar** on anniversaries and special moments.\n24. **Learn each other's love languages** and practice them intentionally.",
      },
      {
        id: "family-goals",
        title: "Family Goals",
        content:
          "25. **Discuss your vision for having or not having children** openly and early.\n26. **Agree on parenting philosophy and discipline approaches** before children arrive.\n27. **Set boundaries with in-laws and extended family** that protect your partnership.\n28. **Plan regular date nights** to protect couple time from family obligations.\n29. **Create holiday traditions** that feel meaningful to both of you.\n30. **Discuss how you will divide household responsibilities** fairly.\n31. **Plan how you will maintain connection** during busy seasons like holidays or new parenthood.\n32. **Create a shared calendar** for family events and commitments.",
      },
      {
        id: "personal-growth",
        title: "Personal Growth Goals",
        content:
          "33. **Support each other's career and personal goals** — celebrate achievements genuinely.\n34. **Encourage each other to pursue individual hobbies and maintain friendships** outside the relationship.\n35. **Take time for self-reflection and personal development** — a healthy relationship needs healthy individuals.\n36. **Challenge each other to grow** without being critical or controlling.\n37. **Make time for physical health** — exercise, sleep, wellness — as individuals and together.\n38. **Encourage each other's spiritual or philosophical exploration.**\n39. **Take solo trips or personal retreats** if desired — absence can strengthen connection.\n40. **Check in on individual happiness and fulfillment** regularly — your well-being matters to the relationship.",
      },
      {
        id: "examples",
        title: "Real-Life Examples of Relationship Goals in Action",
        content:
          "These examples show how couples have used relationship goals to build stronger partnerships.\n\n**Example 1: Priya and Marcus — Weekly Date Night**\nPriya and Marcus set a goal to have a weekly date night — no phones, no work talk. They alternated planning the dates. After six months, they reported feeling closer and more connected, and they had rediscovered the fun that had faded during busy work periods.\n\n**Example 2: Tom and Sarah — Debt-Free Together**\nTom and Sarah set a goal to be completely debt-free in two years. They created a budget together, had weekly money meetings, and celebrated each milestone. They achieved their goal in 18 months and felt like a stronger team because of it.\n\n**Example 3: Aisha and Kwame — Blended Traditions**\nAisha and Kwame set a family goal to create holiday traditions that honored both of their cultural backgrounds. They spent a year experimenting with different traditions and created a unique blend that felt meaningful to both of them.",
      },
      {
        id: "goals-by-life-stage",
        title: "Relationship Goals by Life Stage",
        content:
          "Your relationship goals should evolve as you move through different life stages. Here is how priorities typically shift:\n\n**New Relationship (0-2 years)**\n- Focus on building trust and establishing communication patterns.\n- Learn each other's love languages and conflict styles.\n- Set boundaries around time, space, and expectations.\n- Discuss values, life goals, and deal-breakers early.\n\n**Established Partnership (2-5 years)**\n- Deepen emotional intimacy through vulnerability and shared experiences.\n- Align on major life decisions — career paths, living situations, finances.\n- Create shared rituals and traditions that define your relationship.\n- Address any unresolved patterns or recurring conflicts.\n\n**Long-Term Commitment (5+ years)**\n- Revisit and refresh goals that may have become stale.\n- Prioritize maintaining connection amid busy schedules and responsibilities.\n- Plan for major milestones — marriage, children, home ownership, retirement.\n- Invest in keeping the relationship exciting and growing.\n\n**Parenthood Stage**\n- Protect couple time from being consumed by parenting.\n- Divide household and childcare responsibilities intentionally.\n- Maintain emotional and physical intimacy despite exhaustion.\n- Align on parenting philosophy and revisit it as children grow.\n\n**Empty Nest / Later Years**\n- Rediscover each other as individuals after years of focused parenting.\n- Rekindle shared hobbies, travel, and adventures.\n- Plan for retirement together — financially and emotionally.\n- Deepen companionship and friendship as the foundation of the relationship.",
      },
      {
        id: "when-goals-change",
        title: "When Relationship Goals Naturally Change",
        content:
          "It is normal for your relationship goals to shift over time. Common triggers include:\n\n**Major Life Transitions** — A new job, moving, the birth of a child, or a health crisis reshapes priorities. Your goals should flex to reflect your new reality.\n\n**Personal Growth** — As you grow as individuals, your needs and desires may change. A goal that felt essential at 25 may feel irrelevant at 35.\n\n**Relationship Milestones** — Getting engaged, married, buying a home, or becoming parents introduce new dynamics that require fresh goals.\n\n**After Conflict or Crisis** — Infidelity, major disagreements, or periods of disconnection often require a reset. Goals after a crisis should focus on rebuilding trust, improving communication, and re-establishing safety.\n\n**When Goals Feel Like Chores** — If a goal starts to feel like an obligation rather than an opportunity for connection, it is time to revisit or retire it.\n\n**Signs it is time to update your goals:**\n- You have not looked at your goals in six months.\n- One or both partners feel disconnected from the goals.\n- The goals no longer reflect your current priorities.\n- You achieved a goal and have not set a new one.\n- Life circumstances have changed significantly.",
      },
      {
        id: "common-mistakes",
        title: "Common Goal-Setting Mistakes (And How to Avoid Them)",
        content:
          "**Mistake 1: Setting Too Many Goals at Once**\nTrying to overhaul everything at once leads to burnout. Start with 3-5 goals that address your most important areas. You can always add more as you build momentum.\n\n**Mistake 2: One Person Driving the Agenda**\nWhen one partner sets the goals and the other just goes along, resentment builds. Goals must be co-created.\n\n**Mistake 3: Vague, Unmeasurable Goals**\n'Communicate better' sounds good but gives you no way to track progress. Replace vague intentions with specific, measurable actions: 'Practice the speaker-listener technique in three conversations this week.'\n\n**Mistake 4: No Timeline or Accountability**\nGoals without deadlines drift. Set specific review dates — monthly check-ins, quarterly reviews — and put them on the calendar.\n\n**Mistake 5: Forgetting to Celebrate Progress**\nRelationship growth is ongoing. Acknowledge small wins along the way to maintain motivation and reinforce positive changes.\n\n**Mistake 6: Comparing Your Goals to Other Couples**\nYour relationship has its own rhythm and priorities. Trust that you know what is best for your partnership.\n\n**Mistake 7: Treating Goals as Fixed**\nGoals that worked a year ago may not fit today. Regular revision is a sign of growth, not failure.",
      },
      {
        id: "how-to-prioritize",
        title: "How to Prioritize Relationship Goals",
        content:
          "Not all goals are equally urgent. The smartest approach is to start with three foundational goals — one from each core category:\n\n**1. One communication goal.** This could be a daily check-in or learning to use soft startups. Strong communication makes every other goal easier.\n\n**2. One emotional goal.** Choose something that builds intimacy and connection — sharing something vulnerable, creating a ritual, or practicing gratitude.\n\n**3. One practical goal.** Pick a financial, family, or personal growth goal that addresses a real need your relationship is facing right now.\n\nOnce these three feel stable — usually after 4-6 weeks — add one more. Layer goals gradually rather than stacking them all at once. This prevents overwhelm and gives each new habit time to become automatic. The goal is steady, sustainable progress, not a complete transformation overnight.",
      },
      {
        id: "goal-planner",
        title: "How to Create Your Relationship Goal Plan",
        content:
          "Use this framework to set and achieve your relationship goals together.\n\n**Step 1: Reflect individually.** Each person writes down what they want for the relationship in the next year. What areas need attention? What would make you feel more connected?\n\n**Step 2: Share and discuss.** Share your lists with each other. Look for common themes and areas where your visions align. Discuss differences openly without judgment.\n\n**Step 3: Choose 3-5 goals to start.** Do not try to do everything at once. Pick the goals that feel most important and achievable.\n\n**Step 4: Make them SMART.**\n- **Specific:** 'Have a weekly date night on Fridays' rather than 'Spend more time together.'\n- **Measurable:** How will you know you have achieved it?\n- **Achievable:** Is it realistic given your current circumstances?\n- **Relevant:** Does it address what actually matters?\n- **Time-bound:** When will you review progress?\n\n**Step 5: Create action steps.** For each goal, list specific actions you will take. Who will do what? When?\n\n**Step 6: Schedule regular check-ins.** Review your goals monthly or quarterly. Celebrate progress. Adjust as needed. Add new goals as you achieve old ones.",
      },
    ],
    expertTips: [
      {
        id: "rg-tip-1",
        title: "Focus on process goals, not outcome goals",
        content:
          "Outcome goals ('We will never fight') set you up for failure. Process goals ('We will take a break when we feel flooded') create habits that lead to better outcomes. Focus on the daily practices that build a healthy relationship rather than the idealized result.",
        authorName: "Dr. Elena Rivera",
        authorCredentials: "Licensed Marriage & Family Therapist (LMFT) · PhD in Clinical Psychology",
      },
      {
        id: "rg-tip-2",
        title: "Your goals should reflect both of you, not just one of you",
        content:
          "Relationship goals are not one person's agenda for the other. They should be co-created and reflect both partners' needs, dreams, and values. If one person is always compromising or sacrificing their desires, the goals will not strengthen the relationship — they will create resentment.",
        authorName: "Dr. Elena Rivera",
        authorCredentials: "Licensed Marriage & Family Therapist (LMFT) · PhD in Clinical Psychology",
      },
      {
        id: "rg-tip-3",
        title: "Celebrate progress, not just completion",
        content:
          "Relationship growth is ongoing — you never 'arrive' at a perfect relationship. 'We handled that conflict better than we would have six months ago' is worth celebrating. Acknowledging progress keeps both partners motivated and reinforces the positive changes you are making.",
        authorName: "Dr. Elena Rivera",
        authorCredentials: "Licensed Marriage & Family Therapist (LMFT) · PhD in Clinical Psychology",
      },
      {
        id: "rg-tip-4",
        title: "Be willing to revise your goals as you grow",
        content:
          "The goals that made sense when you first got together may not make sense five years later. People change, circumstances change, and relationships evolve. Regularly revisiting and revising your goals is not a sign of failure — it is a sign of growth.",
        authorName: "Dr. Elena Rivera",
        authorCredentials: "Licensed Marriage & Family Therapist (LMFT) · PhD in Clinical Psychology",
      },
      {
        id: "rg-tip-5",
        title: "Do not compare your goals to other couples'",
        content:
          "Your relationship goals should be unique to you. What works for another couple may not be right for you. Your relationship has its own rhythm, values, and priorities. Trust that you know what is best for your partnership.",
        authorName: "Dr. Elena Rivera",
        authorCredentials: "Licensed Marriage & Family Therapist (LMFT) · PhD in Clinical Psychology",
      },
    ],
    tables: [
      {
        id: "table-goal-areas",
        caption: "Relationship goal areas with examples",
        headers: ["Goal Area", "Why It Matters", "Sample Goal"],
        rows: [
          ["Communication", "Foundation of all other areas", "Have a 10-minute daily check-in"],
          ["Financial", "Reduces money-related conflict", "Create a monthly budget together"],
          ["Emotional", "Deepens intimacy and connection", "Share one vulnerable thing weekly"],
          ["Family", "Aligns on big life decisions", "Agree on parenting philosophy"],
          ["Personal Growth", "Maintains individual identity", "Support each other's career goals"],
        ],
      },
      {
        id: "table-goal-smart",
        caption: "Turning vague goals into SMART goals",
        headers: ["Vague Goal", "SMART Goal"],
        rows: [
          ["Spend more time together", "Have a phone-free date night every Friday"],
          ["Communicate better", "Practice speaker-listener technique in 3 conversations this week"],
          ["Save money", "Save $500 per month by automating transfers on payday"],
          ["Be more romantic", "Write one love note and leave it somewhere unexpected each week"],
          ["Grow together", "Read and discuss one relationship book per quarter"],
        ],
      },
      {
        id: "table-goal-mistakes",
        caption: "Common goal-setting mistakes and how to avoid them",
        headers: ["Mistake", "Why It Fails", "Better Approach"],
        rows: [
          ["Too many goals", "Overwhelming, hard to sustain", "Start with 3-5 goals"],
          ["One person's agenda", "Creates resentment", "Co-create goals together"],
          ["Vague goals", "Hard to measure progress", "Make goals specific and measurable"],
          ["No timeline", "No urgency or accountability", "Set review dates"],
          ["Not celebrating", "Loses momentum", "Celebrate small wins"],
        ],
      },
    ],
    faqs: [
      {
        id: "rg-faq-1",
        question: "How many relationship goals should we have?",
        answer:
          "Start with 3-5 goals. Too many goals at once can be overwhelming and hard to sustain. Choose the areas that matter most to you right now. You can always add more goals as you achieve the initial ones.",
      },
      {
        id: "rg-faq-2",
        question: "How often should we review our relationship goals?",
        answer:
          "Review your goals monthly or quarterly. Monthly reviews keep you on track and allow for quick adjustments. Quarterly reviews give you a bigger picture view of your progress. Schedule these reviews as recurring dates.",
      },
      {
        id: "rg-faq-3",
        question: "What if we have different goals?",
        answer:
          "Different goals are normal and healthy. The key is to find common ground and prioritize goals that matter to both of you. You can also support each other's individual goals while working on shared ones. Compromise and communication are essential.",
      },
      {
        id: "rg-faq-4",
        question: "Should relationship goals be romantic?",
        answer:
          "They can be, but they do not have to be. The most meaningful relationship goals are the ones that strengthen your connection and partnership. Some goals will be romantic; others will be practical. Both are valuable.",
      },
      {
        id: "rg-faq-5",
        question: "What if we do not achieve our relationship goals?",
        answer:
          "Unachieved goals are not failures — they are information. They tell you that the goal may not have been realistic, the timing may not have been right, or your priorities may have shifted. Adjust the goal, change your approach, or let it go. The purpose of goals is to guide you, not to judge you.",
      },
      {
        id: "rg-faq-6",
        question: "How do we set goals without putting pressure on the relationship?",
        answer:
          "Frame goals as opportunities for growth rather than requirements for success. Use language like 'We would like to...' rather than 'We must...' Make the process fun and flexible. And remember that the goal is connection, not perfection.",
      },
      {
        id: "rg-faq-7",
        question: "Can relationship goals help if we are struggling?",
        answer:
          "Yes, but start small. If you are struggling, pick one or two achievable goals that address the most pressing issues. Consider working with a couples therapist who can help you set appropriate goals and develop a plan to achieve them.",
      },
      {
        id: "rg-faq-8",
        question: "How do we handle it when one person is more motivated than the other?",
        answer:
          "This is common. The less motivated partner may need smaller, more achievable goals to build momentum. Discuss what is holding them back and adjust the goals accordingly. Forcing someone to be more motivated usually backfires — meet them where they are.",
      },
      {
        id: "rg-faq-9",
        question: "Should we share our relationship goals with others?",
        answer:
          "That is a personal choice. Some couples find that sharing goals creates accountability and support. Others prefer to keep their goals private to avoid pressure or comparison. Do what feels right for you as a couple.",
      },
      {
        id: "rg-faq-10",
        question: "What is the most important relationship goal?",
        answer:
          "The most important goal is the one that addresses the area where your relationship needs the most attention right now. For some couples, that is communication. For others, it is quality time, emotional intimacy, or financial alignment. Start with what matters most to you.",
      },
    ],
    summary:
      "Real relationship goals are not about looking good on social media — they are about building a connection that feels good from the inside out. Start with one communication goal, one emotional goal, and one practical goal. Layer on more as those become habits. Review regularly, celebrate progress, and revise as you grow. The purpose is not perfection — it is a relationship where both people feel seen, supported, and excited about the future you are building together.",
    checklist: [
      { id: "rg-c1", text: "We have discussed our shared vision for the relationship", checked: false },
      { id: "rg-c2", text: "We have set 3-5 specific relationship goals together", checked: false },
      { id: "rg-c3", text: "Our goals reflect both partners' needs and dreams", checked: false },
      { id: "rg-c4", text: "We have a daily check-in practice", checked: false },
      { id: "rg-c5", text: "We have a weekly date night or quality time ritual", checked: false },
      { id: "rg-c6", text: "We schedule regular check-ins about our goals and adjust them as needed", checked: false },
      { id: "rg-c7", text: "We have created a budget together", checked: false },
      { id: "rg-c8", text: "We have discussed our vision for children/family", checked: false },
      { id: "rg-c9", text: "We have set boundaries with extended family", checked: false },
      { id: "rg-c10", text: "We support each other's individual goals", checked: false },
      { id: "rg-c11", text: "We have shared financial goals", checked: false },
      { id: "rg-c12", text: "We practice gratitude and appreciation daily", checked: false },
      { id: "rg-c13", text: "We have created shared rituals and traditions", checked: false },
      { id: "rg-c14", text: "We celebrate progress toward our goals", checked: false },
      { id: "rg-c15", text: "We have discussed our love languages", checked: false },
      { id: "rg-c16", text: "We make time for fun and play together", checked: false },
      { id: "rg-c17", text: "We feel excited about our shared future", checked: false },
    ],
  },
  seo: {
    title: "Relationship Goals: 40 Healthy Goals Every Couple Should Have (2026)",
    description:
      "Discover 40 healthy relationship goals across communication, finances, emotional intimacy, family, and personal growth. Includes a goal planner, life-stage guidance, and a checklist.",
    canonical: "https://www.myloveverse.com/relationship-advice/healthy-relationships/relationship-goals",
    ogImage: HUB_OG_IMAGE,
    ogImageAlt: "Relationship goals - 40 healthy goals for couples",
    keywords: [
      "relationship goals",
      "healthy relationship goals",
      "couple goals",
      "relationship habits",
      "relationship vision",
      "healthy couples",
      "relationship planning",
    ],
    schemaType: "Article",
  },
};

export default article;