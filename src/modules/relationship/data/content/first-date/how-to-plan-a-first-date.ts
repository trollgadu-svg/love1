/**
 * LoveVerse — Relationship Advice Hub
 * Pillar article: "How to Plan a First Date"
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
  id: "how-to-plan-a-first-date",
  slug: "how-to-plan-a-first-date",
  title: "How to Plan a First Date: The Complete Guide to a Great First Impression",
  subtitle:
    "From choosing the right venue to reading the moment — expert advice on planning a first date that builds genuine connection. Includes safety tips, budget guidance, venue selection, conversation strategies, and the decision framework for a second date.",
  excerpt:
    "Plan a first date that builds real connection. Expert advice on venue selection, conversation, safety, timing, budget, and knowing when to plan a second date. Includes a complete checklist and decision tree.",
  category: category("dating-tips"),
  author: getAuthor("elena-rodriguez"),
  publishedAt: "2026-03-15",
  updatedAt: "2026-07-04",
  readingTime: 25,
  featuredImage:
    "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781811625/resized_ani-kolleshi-O1fZYFpXvFQ-unsplash_b22909.webp",
  images: [],
  tags: [
    "how to plan a first date",
    "first date tips",
    "first date ideas",
    "dating advice",
    "first date planning",
    "first date success",
    "dating tips",
    "first date safety",
    "first date budget",
  ],
  relatedArticles: ["first-date-questions", "signs-he-likes-you", "signs-she-likes-you"],
  factChecked: true,
  factCheckedBy: "LoveVerse Relationship Editorial Team",
  content: {
    quickAnswer: {
      question: "How do you plan a good first date?",
      answer:
        "Choose a low-pressure, public venue where conversation flows naturally. Aim for 60-90 minutes. Focus on comfort and genuine curiosity rather than impressing. Listen more than you talk, stay flexible, and end while things are still going well.",
      detailedAnswer:
        "Planning a first date starts with removing obstacles to connection. Pick a convenient public venue, keep it short enough to leave both people wanting more, and have backup options. Your goal is to discover mutual interest — not to prove you are a perfect partner. Approach with curiosity, not expectation. Prioritise safety: meet in public, arrange your own transport, and tell a friend where you are going. Keep the budget modest unless you already know their preferences. The best first dates feel like a natural conversation, not a performance.",
    },
    keyTakeaways: [
      "Keep it short, low-pressure, and conversation-friendly — 60-90 minutes is ideal.",
      "Pick a public, neutral location for safety and comfort — never your home or theirs.",
      "Share your location with a trusted friend and arrange your own transport.",
      "Keep the budget modest — coffee or a casual meal removes financial pressure.",
      "Have a flexible plan with a backup option — venues close, weather changes, life happens.",
      "Focus on connection, not performance. Authenticity creates attraction.",
      "Chemistry is not always instant. One date rarely reveals long-term compatibility.",
      "End while things are going well — leaving them wanting more works.",
      "The follow-up matters as much as the date itself — text within 12-24 hours.",
    ],
    sections: [
      {
        id: "the-mindset",
        title: "The Right Mindset: Connection, Not Performance",
        content:
          "The biggest mistake people make on first dates is treating them like an audition. They try to be impressive, funny, and perfect — and end up coming across as rehearsed.\n\nYour date does not need to be impressed. They need to feel comfortable, seen, and curious about you. The paradox is that when you stop trying to perform and start trying to connect, you become far more attractive.\n\nYour job is to find out if you like each other. Nothing more. This reframe changes everything: you relax, your date relaxes, and real connection becomes possible.\n\nYou are not auditioning for a role in their life. You are both trying on the possibility of each other. It either fits or it does not. Approach with genuine curiosity about who they are, not a desperate need for their approval.",
      },
      {
        id: "choosing-the-venue",
        title: "Choosing the Right Venue: Setting the Stage for Connection",
        content:
          "The venue sets the tone for the entire date. Match it to what you know about them and what kind of interaction you want to create. Choose venues that are comfortable, accessible, and considerate of dietary, mobility, or sensory needs whenever relevant. Browse our first date ideas collection for inspiration across every category.",
        subsections: [
          {
            id: "coffee-shops",
            title: "Coffee Shops: The Low-Risk Classic",
            content:
              "Ideal for online meetups, nervous energy, or when compatibility is uncertain. Low pressure, easy exit if there is no spark, ambient noise fills gaps.\n\nPro tip: Pick a quiet spot near their place. Convenience signals respect for their time and makes it easier for them to say yes.",
          },
          {
            id: "casual-restaurants",
            title: "Casual Restaurants: A Step Up, Still Relaxed",
            content:
              "Best when you already have some connection from messaging and want to signal genuine interest. Food creates natural pauses and a shared experience builds rapport. A meal feels more like a 'real date' than coffee.\n\nPro tip: Mid-range with good atmosphere — you want their attention on you, not on the ambiance or the bill.",
          },
          {
            id: "activity-dates",
            title: "Activity Dates: Fun but Strategic",
            content:
              "Great for active people and breaking the interview format. Side-by-side activities (mini-golf, gallery walk, bowling, market visit) reduce eye-contact pressure and give you something to talk about beyond each other. Activities also reveal personality — how someone plays, competes, handles minor frustrations.\n\nPro tip: Keep it low-stakes. Rock climbing is ambitious for date one. A casual painting class, botanical garden walk, or local market visit allows natural conversation.",
          },
          {
            id: "walking-dates",
            title: "Walking or Outdoor Dates",
            content:
              "Perfect for good weather and natural conversation. Movement eases tension, fresh air lifts mood, changing scenery keeps things interesting.\n\nPro tip: Have a destination — a park, viewpoint, or food market — so it feels purposeful rather than aimless. Browse outdoor date ideas for inspiration.",
          },
          {
            id: "avoid-these-venues",
            title: "Venues to Avoid on a First Date",
            content:
              "Some venues actively kill connection:\n\n1. Movie theatres — two hours of silence teaches you nothing about each other.\n\n2. Expensive restaurants — creates pressure and implied expectation.\n\n3. Loud bars on a weekend — impossible to have a real conversation.\n\n4. Your place or theirs — too intimate too soon. Always meet in a neutral public space.\n\n5. Anything requiring travel over 30 minutes — long commutes add unnecessary pressure.",
          },
        ],
      },
      {
        id: "first-date-safety",
        title: "First Date Safety Tips: Non-Negotiable Precautions",
        content:
          "Safety and comfort come first. A date cannot go well if either person feels unsafe. These guidelines protect both of you and create the foundation for genuine connection.\n\n1. Always meet in a public place — coffee shops, casual restaurants, museums, parks — never at someone's home.\n\n2. Arrange your own transport. Drive yourself, use a rideshare, or take public transit. Having independent mobility means you can leave whenever you need to, without explanation or negotiation.\n\n3. Share your location. Tell a trusted friend or family member where you are going, who you are meeting, and when you expect to be done. Check in with them after the date.\n\n4. Keep your phone charged and accessible. A low battery is not just inconvenient — it removes your safety net.\n\n5. Trust your instincts. If something feels off — the venue, the vibe, the person — you are allowed to leave. You do not owe anyone your time if you feel uncomfortable. A polite 'I do not think this is working for me. I am going to head home' is all you need to say.\n\n6. Keep the first meeting casual. Save alcohol for when you know each other better. If you do drink, keep it to one and stay fully aware of your surroundings.\n\n7. Vet before you meet. A quick video call before the date helps confirm the person matches their profile and reduces first-meeting anxiety significantly.",
      },
      {
        id: "first-date-cost",
        title: "How Much Should a First Date Cost?",
        content:
          "The right answer is: less than you think. A first date is a discovery conversation, not a lavish production. Spending too much creates pressure and expectation that works against genuine connection.\n\nCoffee or drinks date: ₹200-800 ($3-10). This is the gold standard for first meetings. Low financial commitment, easy to extend or end, no implied obligation.\n\nCasual meal: ₹800-2,000 ($10-25) for two. Perfect when you have already built some connection through messaging. Mid-range restaurants keep the focus on conversation, not the bill.\n\nActivity date: ₹500-1,500 ($6-18) per person depending on the activity. Mini-golf, museum tickets, or a market visit are affordable and fun. Avoid expensive activities that might make your date feel obligated to stay.\n\nWhat to avoid: Spending over ₹3,000 ($35) on a first date sends the wrong signal. It can create pressure, imply expectation, and make your date uncomfortable if they cannot match your spending level.\n\nGeneral rule: whoever asked pays, but splitting is perfectly fine. The way you handle money should be as low-stakes as everything else about the date. If you are on a tight budget, our cheap date ideas collection has plenty of thoughtful, low-cost options.",
      },
      {
        id: "backup-plans",
        title: "Backup Plans: When the Original Date Falls Through",
        content:
          "Venues close. Weather turns. One of you gets stuck in traffic. A backup plan is not over-planning — it is respect for both people's time and effort.\n\nAlways have a Plan B that is within the same area as Plan A. If the coffee shop is packed, know a second spot two blocks away. If it starts raining on your walking date, have a nearby café or gallery in mind.\n\nCommunicate early if things go wrong. If you are running late, text immediately. If the venue falls through, suggest the backup clearly: 'The café is full, but there is a quiet wine bar around the corner — want to try that instead?'\n\nKeep the backup in the same spirit as the original. Do not escalate from coffee to dinner just because the first option failed — that changes the dynamic. A low-stakes alternative preserves the intention of the date.\n\nIf your date needs to reschedule, be gracious. 'No problem — let me know when works for you' keeps the door open without pressure. If they do not offer an alternative, that is your answer.",
      },
      {
        id: "the-ideal-timeline",
        title: "The Ideal Timeline: 60-90 Minutes",
        content:
          "A great first date ends while everyone is still enjoying it. 60-90 minutes is the sweet spot — long enough to move past small talk, short enough that no one feels trapped.\n\nIf things are going well, you can always extend naturally: 'There is a great dessert spot nearby if you are not ready to head home.' Make the extension optional, not expected.\n\nIf the date is not working, you have an easy out. Ending after 45 minutes with a warm 'It was really nice meeting you' is far kinder than dragging through a forced evening.\n\nTimeline breakdown:\n- 0-15 mins: Arrival and warm-up — settling in, ordering, light conversation\n- 15-45 mins: Getting to know each other — key questions, shared stories, humour\n- 45-75 mins: Deeper conversation — values, experiences, genuine rapport\n- 75-90 mins: Natural wind-down — express gratitude, mention future plans if it went well",
      },
      {
        id: "pre-date-prep",
        title: "Pre-Date Preparation: Set Yourself Up for Success",
        content:
          "Preparation reduces anxiety and shows you care enough to put in thought. It is not about scripting the perfect evening.",
        subsections: [
          {
            id: "light-research",
            title: "Do Light Research, Not Stalking",
            content:
              "Recall what they mentioned in your conversations: favourite foods, hobbies, recent travel. Referencing something they said shows you listen.\n\nKeep social media scanning minimal — too much leads to oddly specific questions that feel intrusive rather than flattering. A quick glance at their profile to remember their face and general interests is plenty.",
          },
          {
            id: "go-to-questions",
            title: "Have 3-5 Go-To Question Categories",
            content:
              "Prepare broad categories (fun, meaningful, hypothetical) rather than exact scripts. If conversation lulls, you have a safety net — not a script.\n\nOur guide to first date questions has detailed examples organised by category. Use them as inspiration, not a checklist.",
          },
          {
            id: "check-energy",
            title: "Check Your Energy Beforehand",
            content:
              "Rest, eat something light, and manage your nerves before you arrive. A quick grounding exercise — five deep breaths, a brisk walk — helps dramatically.\n\nYour date will sense your energy within the first few minutes. Show up as the most centred version of yourself. Nervousness is normal; managing it is your responsibility.",
          },
        ],
      },
      {
        id: "on-the-date",
        title: "On the Date: What to Actually Do",
        content:
          "Follow this simple framework for a successful first date:\n\n1. Be fully present. Phone on silent, face down. Check it only for emergencies. Divided attention kills connection faster than anything.\n\n2. Listen more than you talk. Ask genuine questions, then actually hear the answers. Follow up with curiosity: 'What made you choose that?' or 'How did that feel?'\n\n3. Share honestly instead of trying to appear perfect. Real connection comes from honesty about small failures, weird passions, and awkward moments.\n\n4. Read their cues and adjust. Leaning in, asking questions, maintaining eye contact — keep going. Short answers, checking the time, looking around — wrap up gracefully. If they are not interested, that is useful information, not a personal failure.\n\n5. Handle the bill with grace. Offer to pay. If they insist on splitting, say 'Next one is on me' and leave it at that. No power struggles over the cheque.",
      },
      {
        id: "common-mistakes",
        title: "Common First Date Mistakes and How to Avoid Them",
        content:
          "Even with the best plans, these mistakes can derail a date:\n\n1. Monologuing — a conversation is two-way. Ask questions, then pause.\n2. Bringing up exes — it signals you are not over them.\n3. Complaining — negativity about work, life, or the service is not attractive.\n4. Oversharing trauma too early — pacing vulnerability matters.\n5. Glancing at your phone — even a quick check signals disinterest.\n6. Trying to impress — performance creates distance, not intimacy.\n7. Pushing physical contact before comfort is established — respect their space.\n8. Being late without communicating — punctuality shows respect.\n9. Making it an interview — back-and-forth conversation, not interrogation.\n10. Exaggerating or lying — the truth always surfaces.",
      },
      {
        id: "chemistry-not-instant",
        title: "Why Chemistry Is Not Always Instant",
        content:
          "Popular culture tells you that chemistry should feel like lightning the moment you meet. Real-life connection often works differently.\n\nSometimes chemistry builds slowly. First-date nerves, mismatched energy at the start, or simply different social rhythms can mask genuine compatibility. Many successful relationships began with a first date that was pleasant but not electrifying.\n\nThis is why a single date is rarely enough to judge long-term potential. Some of the best connections need time to surface — a second or third date in a different context can reveal chemistry that was hiding beneath first-meeting awkwardness.\n\nThat said, there is a difference between 'no spark yet' and 'actively uncomfortable.' If you felt drained, bored, anxious, or relieved when it ended, trust that feeling. But if you simply felt neutral or mildly curious, consider a second date. Sometimes the best relationships start with a quiet 'maybe' rather than an explosive 'yes.'\n\nA first date is not a verdict on your romantic future. It is simply the first meeting — whether you continue is still yours to decide.",
      },
      {
        id: "the-end",
        title: "How to End the First Date",
        content:
          "How you end matters as much as how it went. A great date with a weak ending loses momentum; an okay date with a strong ending can lead to a second.\n\nIf it went well: 'I had a really nice time. I would love to do this again sometime.' Simple, warm, clear. No games, no waiting three days.\n\nIf you are unsure: 'I enjoyed meeting you. I will be in touch.' Gives both of you room to decide without pressure.\n\nIf it was not a match: Be kind but honest. 'You are wonderful, but I did not feel a romantic connection. I am glad we met though.' Ghosting is never the answer — respectful closure is always appreciated.\n\nAlways thank them for their time. Everyone deserves appreciation for showing up and being vulnerable enough to meet a stranger.",
      },
      {
        id: "second-date-decision",
        title: "Simple Decision Tree: Should You Plan a Second Date?",
        content:
          "Use this framework to decide with clarity instead of overthinking:\n\n1. Did you enjoy their company?\n   → No: You felt bored, drained, or relieved when it ended. Do not force a second date. Trust that feeling.\n   → Yes: Move to question 2.\n   → Not sure: Move to question 2. Uncertainty is not a no.\n\n2. Did you feel comfortable being yourself?\n   → No: You felt you had to perform, hide parts of yourself, or walk on eggshells. That is a compatibility issue, not nerves.\n   → Yes: Move to question 3.\n\n3. Were you curious to learn more about them?\n   → No: If you have no desire to know more, that is your answer.\n   → Yes: Plan the second date. Curiosity is the foundation of growing connection.\n\n4. Are you unsure but not opposed?\n   → Give it one more chance. Sometimes chemistry needs a different context to emerge. A second date in a different setting often reveals what the first one did not.\n\nFinal rule: If you answered yes to at least two of the three questions above, a second date is worth exploring. Worst case, you spend another 90 minutes learning something useful about what you want in a partner.",
      },
      {
        id: "after-the-date",
        title: "After the Date: The Follow-Up",
        content:
          "The follow-up matters as much as the date itself. Text the same day or the next morning — within 12-24 hours.\n\nReference something specific: 'I am still thinking about that terrible karaoke story. Glad we finally met.' This shows you were present and paying attention.\n\nKeep it light. If you had a great time, suggest another date: 'I would love to take you to that taco place we talked about next week.' Specific plans beat vague 'let's do this again sometime.'\n\nIf they do not reply within 2-3 days, let it go. Do not double-text. Do not demand an explanation. A lack of response is a response. Respect their silence and move forward.",
      },
    ],
    expertTips: [
      {
        id: "tip-less-is-more",
        title: "Plan less, be more present",
        content:
          "Over-planning kills spontaneity. Have a general direction — coffee, then a walk if it goes well — but leave room for the moment to unfold. The best date memories often come from unexpected moments, not a perfectly executed script. Trust yourself to handle whatever comes up.",
        authorName: "Elena Rodriguez",
        authorCredentials: "Relationship Coach · Communication Specialist",
      },
      {
        id: "tip-dates-are-discovery",
        title: "First dates are for discovery, not commitment",
        content:
          "Your only goal is to find out if you enjoy each other's company. You are not deciding on marriage, exclusivity, or even a second date tonight. You are seeing if there is enough interest for another conversation. Lower the stakes, and you will actually perform better.",
        authorName: "Elena Rodriguez",
        authorCredentials: "Relationship Coach · Communication Specialist",
      },
      {
        id: "tip-curiosity-over-validation",
        title: "Be curious, not validation-seeking",
        content:
          "There is a difference between wanting to know someone and wanting them to like you. Focus on the first. Genuine curiosity about another person is magnetic, while desperate need for validation is off-putting. Ask questions because you actually want to know the answers.",
        authorName: "Elena Rodriguez",
        authorCredentials: "Relationship Coach · Communication Specialist",
      },
    ],
    tables: [
      {
        id: "table-venue-types",
        caption: "Best first date venues by situation and personality type",
        headers: ["Venue", "Best For", "Duration", "Energy Level", "Conversation Quality"],
        rows: [
          ["Coffee shop", "Online meetups, nervous energy, low-key", "45-60 mins", "Low", "Excellent"],
          ["Casual restaurant", "Most first dates, some connection built", "60-90 mins", "Medium", "Very good"],
          ["Gallery or museum", "Creative, intellectual types", "60-90 mins", "Medium", "Good with shared interest"],
          ["Mini-golf or bowling", "Active, playful, competitive vibe", "45-60 mins", "High", "Good, intermittent"],
          ["Park walk", "Good weather, easy conversation", "30-60 mins", "Low", "Excellent"],
          ["Farmers market", "Foodies, casual exploration", "45-75 mins", "Medium", "Very good"],
          ["Bookstore or library", "Book lovers, quiet types", "45-60 mins", "Low", "Good with shared interest"],
        ],
      },
      {
        id: "table-first-date-timeline",
        caption: "First date timeline and what to focus on at each stage",
        headers: ["Time", "Stage", "Focus", "Energy"],
        rows: [
          ["0-15 mins", "Arrival and warm-up", "Settling in, light conversation, breaking the ice", "Warm and welcoming"],
          ["15-45 mins", "Getting to know you", "Key questions, shared stories, finding common ground", "Engaged and curious"],
          ["45-75 mins", "Deeper connection", "Values, experiences, humour, vulnerability", "Connected and present"],
          ["75-90 mins", "Wind-down", "Natural ending, future plans if appropriate", "Warm and appreciative"],
        ],
      },
      {
        id: "table-budget-guide",
        caption: "First date budget guide by venue type",
        headers: ["Venue", "Estimated Cost (₹)", "Estimated Cost ($)", "Pressure Level"],
        rows: [
          ["Coffee or drinks", "₹200-800", "$3-10", "Very low"],
          ["Casual restaurant", "₹800-2,000", "$10-25", "Low to medium"],
          ["Activity date", "₹500-1,500", "$6-18", "Low"],
          ["Walk in the park", "Free", "Free", "None"],
          ["Farmers market", "₹200-1,000", "$3-12", "Very low"],
        ],
      },
    ],
    faqs: [
      {
        id: "pd-1",
        question: "Who should pay on a first date?",
        answer:
          "Traditionally, the person who asks pays. But modern etiquette is flexible. Offer to pay. If they want to split, respect that gracefully. Either way, handle it without making it a big deal. If you chose an expensive place without checking in about budget, that is on you.",
      },
      {
        id: "pd-2",
        question: "How long should a first date last?",
        answer:
          "60-90 minutes is ideal. Long enough to get past surface-level small talk, short enough that neither person feels trapped. If it is going incredibly well, you can always extend. If it is going poorly, you have an easy, natural exit point.",
      },
      {
        id: "pd-3",
        question: "How much money should I spend on a first date?",
        answer:
          "Keep it modest — ₹200-800 ($3-10) for coffee, ₹800-2,000 ($10-25) for a casual meal. Spending too much creates pressure and implied expectation. Save fancy restaurants for later dates once you know you actually like each other.",
      },
      {
        id: "pd-4",
        question: "What if the date is going badly?",
        answer:
          "Be polite but honest. You do not owe someone a second date if there is no chemistry, but you do owe basic kindness. End it gracefully after 45-60 minutes rather than enduring the whole evening. A simple 'It was really nice meeting you, but I am not feeling a romantic connection' is honest and kind.",
      },
      {
        id: "pd-5",
        question: "How do I stay safe on a first date?",
        answer:
          "Meet in a public place, arrange your own transport, share your location with a trusted friend, keep your phone charged, and trust your instincts. If something feels off, you are allowed to leave immediately. A video call before meeting also helps confirm they match their profile.",
      },
      {
        id: "pd-6",
        question: "What if there is no chemistry on the first date?",
        answer:
          "Chemistry is not always instant. First-date nerves can mask genuine compatibility. If you felt neutral or mildly curious, consider a second date in a different setting — sometimes connection needs more time. But if you felt drained, bored, or relieved when it ended, trust that feeling.",
      },
      {
        id: "pd-7",
        question: "Should I plan an activity or just dinner or coffee?",
        answer:
          "Activity dates work well because they reduce the pressure of constant conversation. But dinner or coffee is still the lowest-risk option if you do not know each other well. Save activities for when you have established some initial comfort.",
      },
      {
        id: "pd-8",
        question: "What if I am really nervous?",
        answer:
          "Nervousness is normal — your date is probably nervous too. Acknowledge it lightly: 'I have been looking forward to this all week, so I am a little nervous.' Vulnerability like that actually builds connection and breaks the tension. Take a few deep breaths beforehand and remember: this is just a conversation.",
      },
      {
        id: "pd-9",
        question: "What if we have already talked a lot online?",
        answer:
          "If you have built significant connection through messaging, you may want to skip the coffee and go straight to a meal or activity. You already have momentum — use it. But still keep the first in-person meeting relatively short and low-pressure.",
      },
      {
        id: "pd-10",
        question: "How do I know if there should be a second date?",
        answer:
          "Ask yourself: Did I enjoy their company? Was I curious to learn more? Did I feel comfortable being myself? If you answered yes to at least two of these, a second date is worth exploring. If you felt drained, bored, or relieved when it ended, that is your answer. Sometimes chemistry needs time, but do not force something that is not there.",
      },
    ],
    summary:
      "A successful first date is not about creating a perfect evening — it is about creating the opportunity for an honest conversation. Stay curious, respect each other's comfort, and let connection develop naturally.",
    checklist: [
      { id: "pd-c1", text: "I have chosen a public, convenient venue that allows conversation", checked: false },
      { id: "pd-c2", text: "I have shared my location with a trusted friend and arranged my own transport", checked: false },
      { id: "pd-c3", text: "I have confirmed the budget is comfortable (modest venue, no financial pressure)", checked: false },
      { id: "pd-c4", text: "I have 3-5 conversation categories ready rather than exact scripts", checked: false },
      { id: "pd-c5", text: "I know the rough timeline (60-90 minutes) and can adjust", checked: false },
      { id: "pd-c6", text: "I have a backup plan if the original venue or plan falls through", checked: false },
      { id: "pd-c7", text: "I have managed my pre-date nerves through grounding and preparation", checked: false },
      { id: "pd-c8", text: "I am focused on connection, not performance — authenticity over impressing", checked: false },
      { id: "pd-c9", text: "I am prepared to listen more than I talk and ask genuine follow-up questions", checked: false },
      { id: "pd-c10", text: "I am approaching this with curiosity, not expectation or validation-seeking", checked: false },
      { id: "pd-c11", text: "I have a graceful exit plan if the date is not going well", checked: false },
      { id: "pd-c12", text: "I will follow up within 12-24 hours with a specific, warm reference", checked: false },
    ],
  },
  seo: {
    title: "How to Plan a First Date: Complete Guide to a Great First Impression (2026)",
    description:
      "Plan a first date that builds real connection. Expert advice on venue selection, conversation, safety tips, budget, timing, and a decision tree for the second date.",
    canonical: "https://www.myloveverse.com/relationship-advice/dating-tips/how-to-plan-a-first-date",
    ogImage: HUB_OG_IMAGE,
    ogImageAlt: "How to plan a first date complete guide",
    keywords: [
      "how to plan a first date",
      "first date tips",
      "first date ideas",
      "dating advice",
      "first date planning",
      "first date safety",
      "first date budget",
      "first date success",
      "dating tips",
    ],
    schemaType: "Article",
  },
};

export default article;