/**
 * LoveVerse — Relationship Advice Hub
 * Pillar article: "Long Distance Relationship Advice"
 *
 * Phase 4 expansion — fully original, topic-specific body.
 * Last reviewed: 2026-10-05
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
  id: "long-distance-relationship-advice",
  slug: "long-distance-relationship-advice",
  title: "Long Distance Relationship Advice: How to Stay Close Across Miles",
  subtitle: "Practical rituals, communication habits, and trust-building tools for couples separated by distance.",
  excerpt:
    "Learn how to make a long distance relationship work with clear communication, realistic expectations, emotional intimacy, and simple routines that keep love close.",
  category: category("long-distance"),
  author: getAuthor("sophia-laurent"),
  publishedAt: "2026-06-29",
  updatedAt: "2026-10-05",
  readingTime: 0,
  featuredImage:
    "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782841094/resized_pexels-rdne-6415625_dedmop.webp",
  images: [],
  tags: ["long distance relationship", "relationship advice", "trust", "communication", "ldr tips", "virtual dates"],
  relatedArticles: [
    "how-to-communicate-better-in-a-relationship",
    "how-to-build-trust-in-a-relationship",
    "how-to-deal-with-jealousy-in-a-relationship",
    "how-to-build-emotional-intimacy",
    "how-to-resolve-conflict",
  ],
  factChecked: true,
  factCheckedBy: "LoveVerse Relationship Editorial Team",
  references: [
    { id: "ldr-ref-gottman-principles", title: "The Seven Principles for Making Marriage Work", url: "https://www.gottman.com/", source: "The Gottman Institute", publishedAt: "1999" },
    { id: "ldr-ref-johnson-hold-me-tight", title: "Hold Me Tight: Seven Conversations for a Lifetime of Love", url: "https://www.drsuejohnson.com/", source: "Dr. Sue Johnson", publishedAt: "2008" },
    { id: "ldr-ref-bowlby-attachment", title: "Attachment and Loss, Vol. 1: Attachment", url: "https://www.pep-web.org/", source: "John Bowlby", publishedAt: "1969" },
  ],
  seo: {
    title: "Long Distance Relationship Advice: How to Stay Close Across Miles (2026)",
    description:
      "Learn how to make a long distance relationship work with clear communication, realistic expectations, emotional intimacy, and simple routines that keep love close.",
    canonical: "https://www.myloveverse.com/relationship-advice/long-distance/long-distance-relationship-advice",
    ogImage: HUB_OG_IMAGE,
    ogImageAlt: "Long distance relationship advice for staying close across miles",
    keywords: ["long distance relationship advice", "how to make long distance work", "long distance communication", "long distance relationship tips", "ldr advice"],
    schemaType: "Article",
  },
  content: {
    quickAnswer: {
      question: "How do you make a long distance relationship work?",
      answer:
        "Make long distance work by creating predictable communication rituals, being transparent about plans and worries, scheduling visits when possible, and building a shared future that gives the distance meaning.",
    },
    keyTakeaways: [
      "Consistency matters more than constant texting.",
      "Clear expectations prevent resentment.",
      "Trust grows through transparency and follow-through.",
      "A shared future helps distance feel temporary.",
    ],
    sections: [
      {
        id: "ldr-what-distance-does",
        title: "What Distance Actually Does to a Relationship",
        content: `Distance does not usually break a relationship by itself. What breaks couples is the uncertainty distance creates: the hours you cannot see each other, the conversations you have to postpone, and the stories your imagination writes when information is missing. Two people can live in the same city and still be strangers, and two people in different cities can feel like the safest place each other has. The difference is intention.

Long distance relationships ask for more structure than local ones, not more passion. You cannot rely on accidental time together — bumping into each other in the kitchen, a hand on the back while watching television — so connection has to be scheduled and protected. That structure is not unromantic. It is the thing that lets the romance survive between visits.

The other thing distance does is reveal your patterns. If you tend to chase when you are worried, distance amplifies it. If you tend to withdraw when life gets busy, distance makes withdrawal look reasonable. Understanding that your instinctive response will get louder is the first step to handling it deliberately rather than letting it run the relationship.`,
      },
      {
        id: "ldr-schedule",
        title: "Build a Communication Schedule You Can Both Keep",
        content: `The couples who manage distance well usually stop negotiating communication in the moment and start agreeing on a rhythm. A rhythm means a predictable anchor — for example, a call every night at 9 p.m. on weekdays, and a longer video call on Sunday afternoons — plus an explicit agreement about what happens when life interrupts it.

Design the schedule around your worst weeks, not your best ones. If a nightly hour-long call works when both of you are relaxed but collapses during exams or deadline weeks, it is the wrong schedule. A more durable version might be: short check-in every evening, two longer calls midweek and on the weekend, and a message saying "busy night, talk tomorrow" when something changes. Predictability is what reduces anxiety; the exact numbers matter less than the reliability.

Agree on how quickly you expect replies during the day, too. "I usually reply within a few hours, but if I disappear until evening it means work, not distance" prevents a whole category of arguments. These are logistics conversations, and they are easier to have when nothing is wrong. For the emotional conversations underneath them, see our guide on [how to communicate better in a relationship](/relationship-advice/communication/how-to-communicate-better-in-a-relationship).

One warning: do not turn the schedule into a scoreboard. Counting who called whom last, or who said goodnight first, turns connection into evidence collection. Keep the rhythm for structure, and keep some flexibility for grace.`,
      },
      {
        id: "ldr-timezone",
        title: "Time Zones Without Sleep Deprivation",
        content: `Time zones are a logistics problem, not a love problem — but left unspoken they become a sacrifice contest. If one person is always waking at 6 a.m. and the other is always staying up past midnight, resentment accumulates even when nobody complains.

Map your overlap honestly. Write down the windows when both of you are awake, alert, and not commuting: often narrow, sometimes only one or two hours. Then rotate who bends their schedule, week by week, instead of letting one person always pay the cost. Alternation makes the effort feel shared rather than owed.

Protect sleep on both sides. A relationship that runs on exhaustion produces worse conversations, more misunderstandings, and eventually real health costs. When overlap is too small for a call, use asynchronous connection instead: a voice note in the morning, a photo of your lunch, a paragraph before bed. Couples across large time differences often find that two short voice notes a day create more closeness than one tired, half-present video call.

A practical habit: send your "good morning" knowing exactly what time zone the other person is in. It sounds small, but acknowledging their actual day — rather than imposing yours — is a daily act of consideration. If your relationship also spans cultures or languages, the same principle applies to holidays, meal times, and family calls: curiosity about their clock is curiosity about their life.`,
      },
      {
        id: "ldr-quality",
        title: "Quality vs Quantity of Calls",
        content: `Long distance couples often argue about frequency when they actually mean depth. Sixty minutes of two people half-watching a show while checking messages is thinner than fifteen minutes of full attention. Quantity keeps a habit alive; quality is what makes you feel known.

Presence has a few concrete signs: camera on when you can manage it, no multitasking during the parts that matter, and questions that go beyond logistics. "How was your day" reliably produces "fine" — a better version is "what was the best ten minutes of your day" or "what is sitting on your chest tonight." Rotate the questions so the call does not become an interview with the same three questions.

It also helps to end calls well. A call that trails off with "I guess I should go... okay... bye... bye..." leaves an unfinished feeling that people mistake for a relationship problem. Say the ending on purpose: "I have to be up early — I love you, call you Thursday." Closure inside the ritual prevents the gap from feeling like distance again.

When quality drops repeatedly, lower the frequency and raise the depth rather than the reverse. Two rested, engaged calls a week beat seven tired ones. And if conversation has gone flat, our guide on [how to strengthen your relationship](/relationship-advice/communication/how-to-strengthen-a-relationship) offers daily habits that translate easily across distance.`,
      },
      {
        id: "ldr-routines",
        title: "Shared Routines Across the Map",
        content: `Routines are how distance stops feeling like an interruption and starts feeling like a shared life. The best ones are small, repeatable, and require no planning each time — because a ritual that needs weekly organizing usually dies in a busy month.

Pick two or three from the categories below, not all of them:

- **Synchronized media:** start the same series on a call, press play together, and talk about it after. The point is not the show; it is having a shared reference for the week.
- **Parallel chores:** cook the same recipe while on voice, fold laundry together on video. Ordinary life side by side is underrated intimacy.
- **Small signals:** a photo of your morning coffee, a "made it home" text, a song sent with no caption. Signals say you are in each other's day without requiring a reply.
- **A weekly planning call:** twenty minutes on Sunday to compare calendars, visits, and anything that needs discussing — logistics handled in one place frees the other calls for actual conversation.

Watch for obligation creep. When routines start feeling like homework — when missing the nightly call earns a guilt trip — reset the agreement instead of grinding through it. Routines serve the relationship; the relationship does not serve the routines. If you want fresh fuel for the ritual, our [long distance messages](/messages/long-distance-messages) collection is built for exactly the small-signal habit above.`,
      },
      {
        id: "ldr-trust",
        title: "Trust Through Transparency",
        content: `Trust in long distance relationships is built the same way as trust anywhere: through small promises kept consistently. Distance just makes the small promises more visible — whether you text when you said you would, whether plans you mentioned actually happen, whether your story from Tuesday matches your story on Friday.

Transparency is proactive rather than interrogated. Share your week before being asked: "Thursday will be late, we have a team dinner." Mention the new colleague, the changed commute, the friend you are seeing this weekend. None of this is reporting; it is removing the gaps your partner's imagination would otherwise fill. The alternative — telling them nothing until they notice something — trains them to scan for surprises, which is exhausting for both of you.

Be careful about the difference between transparency and surveillance. Healthy transparency is volunteered; unhealthy transparency is demanded: passwords surrendered under accusation, locations shared under threat, messages read "for proof." One builds safety; the other builds a police state with two exhausted officers.

Promises matter most when they are small. Canceling a call once with notice is nothing; standing someone up twice without explanation is a crack. If trust has been damaged — by inconsistency, by lies, by something bigger — rebuilding has a real roadmap in [how to build trust in a relationship](/relationship-advice/trust/how-to-build-trust-in-a-relationship), and it works across distance when both people accept that trust is repaid in repeated small deposits, not grand speeches.`,
      },
      {
        id: "ldr-jealousy",
        title: "Jealousy and the Imagination Gap",
        content: `Distance hands your imagination raw material and then leaves the room: a delayed reply, a story about a colleague, a night out you were not part of. Jealousy in long distance relationships is therefore almost a design feature — what matters is how the two of you handle it when it arrives.

Start with the feeling being allowed. Jealousy is not a character flaw and admitting it is not weakness; hiding it until it leaks out as sarcasm or checking is. The healthy version sounds like: "I felt a pang when you mentioned the trip — can we talk about it?" The unhealthy version looks like demanding itemized guest lists, interrogating friends, or punishing your partner with silence for a crime only your story invented.

Ask yourself one honest question before speaking: Is there actual evidence of a boundary being crossed, or is there only space for my fear? Real evidence — broken promises, secrecy, lies about where they were — deserves a direct conversation about trust itself. Absent evidence, the work is yours to do: name the fear, get one reassurance, and then stop refreshing the situation.

Couples who handle jealousy well make a habit of pre-emptive inclusion: sharing plans before they happen, introducing the people involved, and following through on "I will text you when I arrive." Consistent inclusion removes most of the vacuum jealousy lives in. Our [jealousy guide](/relationship-advice/trust/how-to-deal-with-jealousy-in-a-relationship) covers the deeper patterns when jealousy keeps returning regardless of reassurance.`,
      },
      {
        id: "ldr-conflict",
        title: "Conflict When You Cannot Sit in the Same Room",
        content: `Arguing across distance is genuinely harder: no body language, no touch to de-escalate, no shared couch to soften the silence. The medium also works against you — text strips tone, so neutral sentences read as cold and angry ones read as twice as angry.

The core rule: heavy conflicts do not happen over text. If a message thread has gone sharp, stop typing and move to a call. Say so explicitly: "This is too important for text — can I call you in ten minutes?" That sentence alone prevents a remarkable number of escalations.

When you do talk it out:

1. **Schedule it if it is serious.** "Can we talk tonight at 8?" beats ambushing a partner in the middle of their workday, half-attentive and defensive.
2. **Video if you can manage it.** Faces carry information that text cannot; seeing that your partner is upset rather than indifferent changes the conversation.
3. **Agree on one issue per conversation.** Distance arguments sprawl because everything feels urgent when you cannot touch someone afterward.
4. **End with a repair, even an imperfect one.** "I am sorry I came in hot. I love you and I want to solve this" — then actually return to the problem when agreed.

Afterward, do a temperature check the next day: "Are we okay from last night?" Unresolved distance-conflicts do not fade; they wait for the next disagreement to pile onto. For a fuller method — softening openings, taking breaks without abandoning — see [how to resolve conflict](/relationship-advice/conflict-resolution/how-to-resolve-conflict).`,
      },
      {
        id: "ldr-visits",
        title: "Planning Visits That Recharge You",
        content: `Visits are the punctuation of a long distance relationship — and they carry disproportionate weight, which is exactly why they often disappoint. When you see each other only every few weeks, every visit becomes an evaluation: if the weekend is awkward, the whole relationship feels shaky. Taking the pressure off starts with how you structure the time.

First, aim for rhythm over spectacle. A predictable pattern — every three weekends, or alternating — beats a lavish trip twice a year, because rhythm creates normalcy. If money or distance makes frequent visits impossible, say the next one's date out loud before you leave this one; a visit on the calendar is a light at the end of a tunnel.

Second, plan around real life, not a highlight reel. Book one thing you both want to do, and leave large parts of the visit unstructured: groceries, laundry, a lazy morning. Couples who only ever see each other on vacation never learn what the relationship looks like on an ordinary Tuesday — and ordinary is where relationships live.

Third, balance hosting duty. If one person always travels, they are always a guest; if the other always hosts, they are always performing. Alternate, or meet halfway.

Finally, handle the departure on purpose. Goodbyes at airports are gentler with a plan: what the next call is, when the next visit is, and one sentence of reassurance. Grief after a visit is normal — treat it as the cost of having something worth missing, not as a warning sign.`,
      },
      {
        id: "ldr-budget",
        title: "Travel Costs and Honest Budgeting",
        content: `Let's be blunt: distance is expensive. Tickets, trains, hotels, the weekend of food and taxis — and one person usually pays more than the other because of income differences or whose city has the airport. Unspoken money asymmetry rots long distance relationships from underneath, so put it on the table early.

Approach it as one household with two wallets, not two strangers splitting a bill. Useful agreements:

- **A shared travel budget.** Decide monthly what the relationship's travel line costs, and both contribute to it in proportion to income rather than 50/50 by default. The partner earning less should not be priced out of seeing their own relationship.
- **Rotate who travels**, so the cost — and the disruption of living out of a suitcase — is shared, not just the money.
- **Book early, travel light, and be honest about ceilings.** "I can do one visit a month at this price, not two" is a solvable constraint. Pretending otherwise produces last-minute cancellations that feel like rejection.
- **Cheaper is often better.** Off-peak trains, midweek flights, staying at one person's home instead of a hotel, meeting in a third city that is cheaper for both — the visit is the point, not the venue.

If money is genuinely tight for one or both partners, do not let pride silently shrink the relationship. Say it: "I want to see you more than I can afford right now — can we redesign?" Sometimes that means fewer but longer visits; sometimes it means redirecting what you would have spent on gifts into the travel fund.

And when you are apart and broke, closeness still has cheap options: the routines and [virtual dates](#ldr-virtual-dates) below cost nothing but attention.`,
      },
      {
        id: "ldr-virtual-dates",
        title: "Virtual Dates That Do Not Feel Like Homework",
        content: `The internet is full of lists of a hundred virtual date ideas, which is exactly why they feel like homework. Pick a few and give them attention; depth beats variety.

- **Cook the same meal, together on call.** Same recipe, separate kitchens, eat together at the end. It recreates the ordinary intimacy of a shared table.
- **A show or film synced up**, with phones away and a real conversation afterward — not just reacting in a group chat.
- **A game that creates conversation**, not just competition: quiz apps, two truths, question card decks.
- **A parallel errand date.** Grocery shopping on video sounds mundane and somehow works: you see each other's real week, not a performance of it.
- **A question night.** Take turns asking things you have never asked: "What is something you have not told me that you are proud of?" Rotation keeps it fresh.

Set a couple of house rules: cameras on for at least part of it, no multitasking during the main event, and an ending — "same time Sunday?" — instead of drifting off the call.

Watch for date fatigue too. If virtual nights start feeling obligatory, downgrade frequency and upgrade effort: one fully present hour beats three dutiful ones. Our [date ideas hub](/date-ideas) works for planning the in-person visits as well.`,
      },
      {
        id: "ldr-intimacy",
        title: "Maintaining Intimacy and Affection",
        content: `Intimacy across distance is built from voice, words, and attention — the channels you actually have. Couples who stay close tend to use all three deliberately.

Voice carries what text cannot. A sixty-second voice note saying what your day actually felt like reaches places a neatly typed paragraph does not. An unexpected call that is not about logistics — just "I was thinking about you" — is one of the cheapest and most powerful habits in this article.

Words can be planned without being fake. Send the message you were too shy to say in person; write a letter — our [long distance love letters](/love-letters/long-distance-love-letters) are built for exactly this — or leave a voice note at 2 a.m. their time that they wake up to. Deliberate romance is still romance.

Physical intimacy deserves an explicit conversation early: what are each of you comfortable with, what travels by phone or camera, and what waits for visits. Anything shared digitally belongs to two people's trust — once an image exists, you no longer control where it lives, so only share what you would be comfortable being seen, and never accept pressure you have not freely given. Enthusiasm is the only acceptable standard, in both directions.

Finally, emotional intimacy is the foundation the rest stands on. The self-disclosures you make across distance — fears, ambitions, the embarrassing story — are what make the reunion feel like continuing rather than restarting. If emotional distance has crept in, [building emotional intimacy](/relationship-advice/emotional-intimacy/how-to-build-emotional-intimacy) gives you the conversational tools to close it before the next visit.`,
      },
      {
        id: "ldr-emergency",
        title: "Emergencies and Bad Days When You Cannot Be There",
        content: `The hardest limitation of distance is physical absence in the moments that matter: a hospital waiting room you cannot sit in, a lost job you cannot hug them through, a 3 a.m. panic you can only hear. Couples who handle this well usually make agreements before the emergency, not during it.

Build a small emergency protocol while things are calm:

- **Key contacts:** each person keeps the other's ICE contact, a local friend's number, and a family contact — so if a phone dies or a person is incapacitated, information can still travel.
- **The wake-up agreement:** are you allowed to call at 2 a.m.? For most couples the answer is yes, unconditionally, and saying it in advance means nobody lies awake deciding whether they are allowed to wake their partner.
- **The information relay:** who calls whom first when something happens with family or health, and how quickly. Silence during a crisis is almost always interpreted as abandonment even when it is circumstance.
- **A practical help list:** what you can actually do from afar — order food to their door, call the insurance company, book the appointment — instead of the helpless "let me know if you need anything."

For ordinary bad days, a lighter protocol works: ask "do you want comfort, company, or solutions?" before answering. Advice when comfort was wanted feels cold; silence when solutions were wanted feels absent.

And keep perspective: not every crisis can be softened from a distance, and you are not failing when you cannot fix it. Presence — voice, attention, follow-up the next morning — counts as showing up. When the emergency is emotional and recurring rather than sudden, the longer toolkit in [relationship anxiety](/relationship-advice/trust/relationship-anxiety) and [how to communicate better](/relationship-advice/communication/how-to-communicate-better-in-a-relationship) helps you carry it together.`,
      },
      {
        id: "ldr-closing",
        title: "Closing the Distance: A Plan With a Horizon",
        content: `Distance without an end date becomes a lifestyle; distance with one becomes a project. The plan does not need to be perfect or imminent — it needs to be real enough that both people can see it.

Work through five questions together, and revisit them every few months:

1. **Who moves, and why?** Careers, studies, family obligations, visas: lay the constraints on the table honestly. The default should be the option that costs the relationship least overall — not the one that assumes one person's career matters more.
2. **What is the target window?** "Someday" is not a horizon. A year, two years, after graduation, after the lease — pick a range and name what has to be true for it to hold.
3. **What is the money plan?** Moving, deposits, flights during the transition: a number, a savings line, a timeline. Financial fog kills more long-term plans than disagreement does.
4. **What are the career and paperwork steps?** Visas, job searches, licensing, notice periods: who owns each step, and by when? Unowned tasks do not happen.
5. **When do we review, and what happens if goals diverge?** Schedule the review. And talk honestly in advance about what it means if one person's window never opens — that conversation is painful now and much more painful after two more years.

Tell people the plan when it is concrete; keep it private while it is negotiable. And between now and then, keep building the relationship you will have when the distance ends — the routines, conflict habits, and friendships you construct across the map travel with you.

If the horizon keeps receding without honest acknowledgment, that avoidance is worth naming directly. A relationship cannot run on indefinite maybe; a plan can carry a great deal of strain because both people can see where it leads.`,
      },
      {
        id: "ldr-examples",
        title: "Two Situations, Worked Through",
        content: `**The cadence mismatch.** Sana wanted a long call every night; Dev agreed to everything and slowly started dreading the ring. He cancelled twice without explanation, and Sana read the silence as emotional withdrawal. The fix did not come from loving each other more — it came from negotiating tiers: a nightly fifteen-minute check-in as the non-negotiable anchor, three longer calls a week, and one night fully off for both. Dev learned to say "tonight is a short one" without guilt; Sana learned that a short call is not a downgrade. The anxiety that had been labeled "she is clingy / he is cold" turned out to be a scheduling problem wearing emotional clothes.

**The visit-budget collision.** Nadia and Theo alternated flights until a work trip put Theo's colleague — someone Nadia had never met — in his daily stories. Jealousy arrived; so did a month where neither could afford the next visit. They attacked both at once: full transparency by default (who he was working with and why, introduced by video within the week), a shared travel fund both paid into monthly so no visit depended on one person's cash flow, and a rule that unspoken fears got voiced within twenty-four hours instead of simmering. Nothing dramatic was wrong with the relationship; both problems were logistics-plus-communication, which is most of long distance.

The common thread: in both cases the couple moved from interpreting each other's behavior to negotiating the actual system. Almost every long distance crisis is, underneath, a design question that got left unsaid.`,
      },
    ],
    faqs: [
      { id: "ldr-faq-1", question: "How often should long distance couples talk?", answer: "There is no universal frequency — there is a sustainable one. Most couples do best with a predictable short daily contact plus a few longer calls a week, both explicitly agreed and revisable. The danger is not the frequency itself but one person silently expecting more than the other can give; name the rhythm out loud and treat it as a draft, not a vow." },
      { id: "ldr-faq-2", question: "How do you handle a time zone difference without burning out?", answer: "Find the two or three reliable overlap windows and protect them, rather than forcing constant async texting through the day. Rotate who makes the sacrifice calls when the gap is brutal, keep a shared clock (both keep each other's local time visible), and agree that sleep is never a loyalty test. One dependable call beats six guilty ones." },
      { id: "ldr-faq-3", question: "Can long distance relationships last?", answer: "Yes — especially when they have three things: a communication rhythm both people can sustain, visits that actually happen, and a shared plan for when the distance ends. Distance without any of those three becomes indefinite waiting, which is what wears relationships down — not the miles themselves." },
      { id: "ldr-faq-4", question: "How do you deal with jealousy when you cannot see each other's lives?", answer: "Jealousy thrives on the imagination gap, so close it with transparency rather than surveillance: share your plans before being asked, introduce the people you spend time to by name (a video hello is often enough), and agree what update level feels reassuring to each of you. Do not agree to location tracking or password sharing as a fix — that medicates the anxiety while training the distrust." },
      { id: "ldr-faq-5", question: "What do we do after a fight when we are apart?", answer: "Move toward voice or video as fast as possible — text strips tone and turns misunderstandings into evidence. Start by naming the misunderstanding explicitly ('I think we are arguing about Thursday, not about whether you care'), keep to one issue, and do not let the call end while either person feels punished. Agreeing to a repair call the next morning is far better than a night of scrolling their last message for subtext." },
      { id: "ldr-faq-6", question: "How do we plan visits when money is tight?", answer: "Budget the visits like any other real expense: a shared travel fund both contribute to monthly, booked well ahead for cheaper fares, and honesty about what either person can afford without shame. Alternating who travels can help if costs are lopsided. Cutting visits to zero to save money is usually the wrong trade — the relationship needs the in-person fuel — but one visit every couple of months on a realistic plan beats weekly anxiety about the next flight." },
    ],
    summary: "Long distance survives on predictable rhythms, radical transparency, planned visits, and a shared horizon — systems you both design on purpose, because left to chance, distance mostly manufactures doubt.",
    checklist: [
      { id: "ldr-c1", text: "We have an agreed communication rhythm we both sustain easily", checked: false },
      { id: "ldr-c2", text: "Our overlap hours are protected, and sleep is never a loyalty test", checked: false },
      { id: "ldr-c3", text: "The next visit is scheduled with dates and a budget", checked: false },
      { id: "ldr-c4", text: "We share plans proactively instead of waiting to be asked", checked: false },
      { id: "ldr-c5", text: "Fights move to voice quickly and always reach repair", checked: false },
      { id: "ldr-c6", text: "We have a rough horizon for closing the distance — and revisit it", checked: false },
      { id: "ldr-c7", text: "We keep small shared rituals (a show, a playlist, a goodnight message)", checked: false },
    ],
  },
};

export default article;
