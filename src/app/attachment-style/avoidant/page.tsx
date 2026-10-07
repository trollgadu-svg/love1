import Link from "next/link";
import {
  ACCENTS,
  Bullets,
  ClusterBreadcrumbs,
  ClusterNav,
  FaqSection,
  GuideHero,
  JsonLd,
  NoteBox,
  Scenario,
  Section,
  TestCta,
  guideJsonLd,
  type GuideFaq,
} from "../guide-shared";

const FAQS: GuideFaq[] = [
  {
    q: "Do avoidant people actually love, or are they just not that into it?",
    a: "Avoidant people can love deeply; they often show it through acts, reliability, and protecting their partner's freedom rather than constant verbal intensity. Discomfort with closeness is not the absence of feeling. That said, style is context, not an excuse: if someone is chronically unavailable, the impact on you is the same whatever the reason — judge patterns, not categories.",
  },
  {
    q: "Why do avoidant partners pull away exactly when things get serious?",
    a: "Milestones — meeting friends, moving in, saying the word — are thresholds where closeness suddenly becomes real rather than abstract, and the self-protective system activates. The pull-away is usually regulation, not a verdict on you. It settles faster when it is named (“I hit a wall this week; it’s about pace, not feelings”) instead of disguised as busyness.",
  },
  {
    q: "Is needing space the same as stonewalling?",
    a: "No. A healthy pause has a shape: it is stated, time-limited, and followed by re-engagement — “I need an hour, then let’s finish this.” Stonewalling is indefinite, unannounced, and used to end the conversation permanently. One is regulation; the other is a power move. Agreements about returning are what separate them.",
  },
  {
    q: "Can two avoidants make a relationship work?",
    a: "They can — peace comes easily to two independent people — but the risk is two parallel lives where nothing important is ever said. Someone has to initiate the depth conversations, and small scheduled check-ins (“ten minutes on Sunday: how are we?”) prevent the slow drift. Without that, the relationship can be comfortable for years and starving at the same time.",
  },
  {
    q: "How do I get my avoidant partner to open up?",
    a: "You cannot force it, and pressure usually triggers more distance. Lower the activation cost: ask one question instead of staging a summit, choose side-by-side moments (driving, walking) rather than face-to-face interrogation, and respond to small disclosures warmly without immediately building a project out of them. People share more with whoever made sharing safe last time.",
  },
  {
    q: "Are avoidants bad at commitment?",
    a: "Not inherently — many are extremely committed once they choose a partner, showing it through steady action rather than grand gestures. They tend to be slow escalators and they need autonomy preserved inside the commitment (their own friends, their own hours). What looks like fear of commitment is sometimes fear of a specific version of it.",
  },
];

export default function AvoidantAttachmentGuidePage() {
  const accent = ACCENTS.avoidant;
  const schema = guideJsonLd({
    title: "Avoidant Attachment: What It Looks Like in Relationships",
    description:
      "A practical guide to avoidant attachment: independence, emotional distance, vulnerability, communication, conflict, commitment, strengths, gradual openness, and partner guidance.",
    path: "/attachment-style/avoidant",
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Attachment Styles", href: "/attachment-style" },
      { label: "Avoidant Attachment" },
    ],
    faqs: FAQS,
  });

  return (
    <div className="relative overflow-hidden bg-[#070B14]">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-[700px] w-[700px] rounded-full bg-indigo-600/10 blur-[200px]" />
      <div className="pointer-events-none absolute -top-20 right-0 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[180px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-sky-600/5 blur-[160px]" />

      <JsonLd data={schema} />

      {/* Hero */}
      <section className="relative px-4 pb-12 pt-24 sm:px-6 sm:pt-32 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <ClusterBreadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Attachment Styles", href: "/attachment-style" },
              { label: "Avoidant Attachment" },
            ]}
          />
          <GuideHero
            accent={accent}
            eyebrow="Attachment Style Guide"
            title="Avoidant Attachment: What It Looks Like in Relationships"
            lead="Avoidant attachment is self-reliance as a reflex: closeness is wanted, but distance is what makes a nervous system feel safe. This guide covers how that plays out in dating, conflict, and commitment — and how avoidant people can move toward closeness without losing themselves."
          />
        </div>
      </section>

      {/* Body */}
      <section className="relative px-4 pb-16 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-4xl space-y-12 sm:space-y-16">
          <Section id="what-it-looks-like" title="What avoidant attachment can look like">
            <p>
              Avoidant attachment is self-reliance learned so thoroughly that
              it becomes the first answer to everything. Feelings are handled
              internally, problems are solved alone, and needing someone else
              registers as a debt to be repaid. Closeness is not rejected —
              most avoidant people genuinely want love — but closeness on
              someone else&apos;s schedule can feel like drowning in slow
              motion, so the system steps back to breathe.
            </p>
            <p>
              The crucial reframe: distance here is regulation, not verdict.
              When an avoidant partner goes quiet after a deep conversation,
              the internal experience is rarely “I don&apos;t care.” It is
              closer to “that was a lot, I need to come back to baseline
              before I can be good company.” Because the retreat is a
              self-management strategy, it can look from the outside exactly
              like rejection — which is where the classic anxious-avoidant
              tangle is born.
            </p>
            <p>
              Like every style in this cluster, avoidance is a pattern of
              behavior under stress, not a diagnosis and not a life sentence.
              The overview at the{" "}
              <Link
                href="/attachment-style"
                className="font-semibold text-white underline decoration-white/30 underline-offset-2 hover:text-indigo-300"
              >
                attachment styles hub
              </Link>{" "}
              places it alongside the other three.
            </p>
          </Section>

          <Section id="independence" title="Independence and the self-reliant reflex">
            <p>
              Independence is the avoidant strength and the avoidant trap. On
              the strength side: these are the partners who handle the
              emergency call at 2 a.m. without crumbling, who never keep
              score, who genuinely celebrate a partner going abroad for work
              because they understand wanting a life of your own. They are
              often raised — formally or informally — on the message that
              needs are burdens, and they turned that message into competence.
            </p>
            <p>
              The trap is that competence becomes isolation in disguise.
              Asking for help feels like exposure, so help is not requested
              until the problem is already large; receiving care can trigger
              an odd shame (“I should be able to handle this”). In
              relationships, this shows up as a partner who says “it&apos;s
              fine, I&apos;ll sort it” one too many times — and then quietly
              keeps a mental ledger of everything they carried alone. The
              work is not to become dependent; it is to let interdependence
              be a two-way street again.
            </p>
          </Section>

          <Section id="distance" title="Emotional distance: the buffering habits">
            <p>
              Avoidance rarely announces itself. It arrives as buffering: staying
              busy with work, keeping conversations practical and logistical,
              using humour to deflect the moment a talk gets tender, or
              answering “how are you really?” with a status update instead of
              a feeling. Phones are a gift to this pattern — it is easy to be
              emotionally absent while physically present when there is a
              screen between you.
            </p>
            <p>
              Another signature is the downshift after intimacy. A wonderful
              weekend together is followed by three cool, distant days; a
              heartfelt exchange is followed by jokes about the football. The
              pattern is a thermostat: closeness raises the temperature, and
              distance is the cooling system. Recognising the thermostat — in
              yourself — is the first step to deciding the temperature
              consciously rather than automatically.
            </p>
          </Section>

          <Section id="vulnerability" title="Vulnerability: selective, delayed, and costly">
            <p>
              Avoidant people do not lack depth; they ration it. Disclosure is
              staged — a fact first, a feeling much later, and the core fear
              maybe never (yet). They often test safety indirectly: sharing a
              mild problem to see how it is handled before risking the real
              one, or revealing something already resolved so there is nothing
              vulnerable left in the telling.
            </p>
            <p>
              The cost of this rationing is loneliness inside a relationship —
              a particular kind of ache where you are loved but not known.
              Partners experience the closed door long before the avoidant
              person feels any problem at all, which is why so many avoidant
              partners are blindsided by breakup announcements that had been
              building for months in silence. Vulnerability, for this pattern,
              is not about grand confessions; it is about letting small
              truths out while they are still small.
            </p>
          </Section>

          <Section id="communication" title="Communication patterns">
            <p>
              Under low stress, avoidant communicators can be excellent: clear,
              uncluttered, no drama. Under emotional stress, the style shows
              three moves. The <em>short reply</em> — “fine,” “all good,” “no
              worries” — ends the conversation without technically refusing
              it. The <em>topic redirect</em> turns a feelings talk into a
              logistics talk: “so what time should we leave?” And the
              <em> delay</em>: a heavy message answered eighteen hours later
              with something unrelated, resetting the clock on the part that
            felt urgent to everyone else.
            </p>
            <p>
              Needs are also hinted at rather than stated, because a hint can
              be denied later. “It&apos;s okay, you go without me” may be a
              genuine preference or a test of whether the partner will
              insist — and when the partner takes it at face value, the
              avoidant person feels unseen and the partner feels accused of
              a crime they were told not to commit. The alternative is
              boringly direct: “I&apos;d rather stay in tonight, but I want
              to do something with you Sunday.”
            </p>
          </Section>

          <Section id="conflict" title="Conflict: flooding and the exit">
            <p>
              Arguments are where avoidance is most visible, because conflict
              is intimacy with the volume up. When the emotional temperature
              crosses a threshold, the avoidant system does what it does
              best: it leaves. Not always physically — sometimes it is a
              sudden flatness, a change of subject, a wall of mono-syllables
              — but the message lands identically: the conversation is over
              and you are having it alone.
            </p>
            <p>
              The exit is usually self-protection rather than contempt; flooded
              brains genuinely cannot think well. The damage comes from
              unframed exits. “I&apos;m going out” without a return time
              reads as abandonment; a partner left mid-sentence concludes
              that their feelings are not worth finishing. The fix is a
              structured pause: “I&apos;m too flooded to be fair to this.
              Give me until nine, then I promise we finish it.” That sentence
              converts retreat into regulation — and the promise has to be
              kept, every time, or it stops meaning anything.
            </p>
            <NoteBox label="The repair tax">
              <p>
                Every unreturned-to conversation charges interest. Avoidant
                partners sometimes avoid conflict entirely because escaping it
                felt bad last time — which lets small issues mature into
                contempt. Coming back, even awkwardly (“I was a brick wall
                yesterday; can I try again?”), is the single highest-leverage
                habit for this style.
              </p>
            </NoteBox>
          </Section>

          <Section id="dating" title="Dating behavior">
            <p>
              Avoidant daters tend to be slow escalators and fast auditors.
              They notice flaws early — sometimes as a way of keeping the
              relationship at a safe altitude — and the phrase “I&apos;m just
              not sure” can be genuine discernment or a cooling system in
              action. Grass-is-greener thinking is common: the current person
              is solid, but an imagined person without needs is unbeatable.
            </p>
            <p>
              Intensity reads as a red flag to this system. Grand romantic
              gestures early on, constant texting, and immediate enmeshment
              trigger retreat even when the avoidant person likes everything
              else about the match. The healthy version of this instinct is
              actually a strength — they are hard to love-bomb and they date
              as themselves, not as an audition. The work is telling pace
              apart from disinterest: “I like you and I move slow” said out
              loud saves everyone months of decoding.
            </p>
          </Section>

          <Section id="commitment" title="Commitment concerns (and what they really are about)">
            <p>
              Avoidant commitment fear is usually not about the person — it is
              about what the milestone seems to promise: that autonomy will be
              annexed, that preferences will become negotiations, that
              “forever” means no more solo weeks or changing interests to
              keep the peace. Those fears are often based on models of
              commitment they watched growing up, which may not match the
              relationship they are actually in.
            </p>
            <p>
              The distinction worth making is between autonomy and commitment.
              They are not opposites; a secure relationship contains both.
              Avoidant people commit more easily when the terms are explicit —
              when they can see that having their own friendships, hobbies,
              and unscheduled hours survives the relationship label, and when
              escalation happens in visible steps (a key, a trip, a lease)
              rather than a silent drift into total enmeshment. Saying the
              fears out loud (“I panicked when you said ‘always’ — it&apos;s
              not about you”) prevents months of misread signals.
            </p>
          </Section>

          <Section id="strengths" title="Strengths you bring to a relationship">
            <Bullets
              accent={accent}
              items={[
                "Stability under pressure: you are the calm one when plans collapse.",
                "Respect for your partner's autonomy — you never try to annex their identity.",
                "Low drama and low scorekeeping; grudges are not your style.",
                "Reliability: when you commit to something, you do it.",
                "Honesty about capacity — you would rather under-promise than perform.",
                "Perspective: you can hear hard feedback without spiralling, once you trust the room.",
              ]}
            />
          </Section>

          <Section id="challenges" title="Common relationship challenges">
            <p>
              The most reported pain from partners of avoidant people is not
              rejection — it is the feeling of being alone inside a
              relationship. Weekends are fine, logistics flow, affection
              exists in the practical register (the filled car, the fixed
              sink), and yet the emotional core of the partnership goes
              uninspected for months. Partners stop asking because asking
              costs them warmth; the avoidant person stops noticing because
              silence feels like peace.
            </p>
            <p>
              The second challenge is the surprise exit. Because problems were
              never raised at 3/10, they surface only at 9/10, when the
              avoidant person has already quietly concluded the case. Partners
              experience this as betrayal; the avoidant person experiences it
              as having “tried everything” (internally). The third is
              receiving: a partner who gives care may be met with
              discomfort rather than gratitude, teaching them to stop giving.
              Each of these is addressable — but only if the avoidant person
              owns the pattern as theirs, rather than framing every need for
              closeness as “too much.”
            </p>
          </Section>

          <Section id="awareness" title="Building emotional awareness">
            <p>
              You cannot share what you have not registered, and avoidance
              often blurs the registration itself. The practical work is
              granularity: replacing “fine” with one of twenty better words —
              disappointed, proud, embarrassed, restless, tender. A daily
              check-in with your own weather (“one word: flat. why: I
              deferred to everyone at work”) trains the skill faster than any
              theory about it.
            </p>
            <p>
              Body scans help, because this pattern often lives in the neck
              and jaw before it reaches language: tight shoulders after
              conversations with your partner, a sudden urge to work when
              they ask how you feel. And watch for “fine” as a red flag — if
              you say it more than twice in one evening, something is
              probably parked. Curiosity, not self-indictment, is the right
              stance: you are not broken; you are running software written by
              an earlier version of your life, and it is updatable.
            </p>
          </Section>

          <Section id="vulnerability-practice" title="Gradual vulnerability: a ladder that works">
            <p>
              The avoidant system rejects cliff edges and accepts stairs. The
              plan below escalates disclosure at a pace that does not trigger
              the retreat alarm:
            </p>
            <Bullets
              accent={accent}
              items={[
                <>
                  <strong className="text-white">One small truth a day.</strong> Not
                  a confession — a real-time state: “honestly, that meeting
                  wrecked me,” or “I was proud of how I handled that.” Cost
                  low, signal high.
                </>,
                <>
                  <strong className="text-white">Share the process, not just the
                  conclusion.</strong> Your partner mostly wants the middle of
                  the story — the doubt, the near-miss, the feeling — not
                  only the polished outcome you would report to a colleague.
                </>,
                <>
                  <strong className="text-white">Fifteen-second check-ins.</strong>“Rough day, six out of ten” costs almost nothing and keeps your
                  partner inside your inner life instead of guessing from
                  outside it.
                </>,
                <>
                  <strong className="text-white">Ask for one thing per week.</strong> A
                  request (“could you handle dinner Thursday?”) is vulnerability
                  too — it proves to both of you that needing is survivable.
                </>,
                <>
                  <strong className="text-white">Stay for the aftermath.</strong> After
                  a tender conversation, resist the urge to disappear into
                  work for three days. The cool-down period is where trust
                  either consolidates or leaks away.
                </>,
              ]}
            />
          </Section>

          <Section id="strategies" title="Communication strategies for this pattern">
            <Bullets
              accent={accent}
              items={[
                <>
                  <strong className="text-white">Announce space with a return time.</strong>{" "}
                  “I need an hour with my thoughts; let’s pick this up at
                  eight” is the single sentence that prevents most
                  avoidant-partner wounds.
                </>,
                <>
                  <strong className="text-white">Convert hints into asks.</strong> If
                  you would be disappointed by a no, it was a request — say it
                  as one, with a reason attached.
                </>,
                <>
                  <strong className="text-white">Speak preferences, not verdicts.</strong>“I’d rather do something smaller this year” beats “your family
                  functions are excessive” — same information, a tenth of the
                  damage.
                </>,
                <>
                  <strong className="text-white">Return to the parked conversation.</strong> Put it in the calendar if you must. “Sunday coffee, ten minutes on
                  the lease thing” respects both your avoidance and their need
                  for resolution.
                </>,
                <>
                  <strong className="text-white">Name the thermostat out loud.</strong>“I went quiet after the weekend — I do that when I’ve had a lot of
                  closeness; it isn’t coldness” stops your partner writing
                  their own story.
                </>,
                <>
                  <strong className="text-white">Give feedback before it curdles.</strong> Raise it at 3/10 while you still like them; resentment is what
                  turns distance into contempt.
                </>,
              ]}
            />
          </Section>

          <Scenario accent={accent} label="In practice — Dana and Luis">
            <p>
              After eight months together, Luis suggests Dana move in. She
              likes where this is going and feels the familiar hatch open
              beneath her feet: suddenly she is cataloguing his flaws and
              wanting a solo weekend she did not want on Friday.
            </p>
            <p>
              The old version of Dana would have deflected (“let’s see how
              the lease goes”), then cooled for a month until Luis stopped
              asking. The newer version names both truths in order: “I want
              to live with you, and my instinct is to create distance when
              things get big — that&apos;s my pattern, not a verdict on you.
              Can we do it in steps? Yours at the weekend, mine from March,
              and a proper conversation in January?”
            </p>
            <p>
              Luis gets clarity instead of fog; Dana gets to advance and
              breathe at the same time. The conversation only worked because
              it named the thermostat out loud — the retreat was translated
              before it could be mistaken for rejection.
            </p>
          </Scenario>

          <Section id="partner-guidance" title="If your partner is avoidant">
            <p>
              What helps: <strong className="text-white">low-pressure
              invitations</strong> — ask once, leave the door open, let them
              come to you; <strong className="text-white">receiving their
              small disclosures warmly</strong> without launching a
              thirty-minute follow-up (punishing disclosure trains silence);
              <strong className="text-white">valuing what they do show</strong>,
              because affection here often arrives as acts rather than adjectives;
              and <strong className="text-white">a life of your own</strong>,
              which paradoxically makes them lean in — distance from a
              satisfied person feels like choice, not deprivation.
            </p>
            <p>
              What does not help: chasing during a pause (it confirms that
              closeness is pressure), ultimatums used as intimacy tests, or
              diagnosing them out loud (“you&apos;re so avoidant”) — which
              hands the pattern a label instead of a conversation. Also worth
              checking your own account: if the relationship is consistently
              cold, unkind, or secret-keeping, no amount of patience turns a
              bad situation into an attachment puzzle. The difference between
              “slow to open” and “not available” is whether anything changes
              over time. For more on holding that line, see{" "}
              <Link
                href="/relationship-advice/boundaries/healthy-relationship-boundaries"
                className="font-semibold text-white underline decoration-white/30 underline-offset-2 hover:text-[#C6A969]"
              >
                healthy relationship boundaries
              </Link>
              .
            </p>
          </Section>

          <FaqSection faqs={FAQS} />

          <ClusterNav current="avoidant" />

          <TestCta styleName="avoidant patterns" />
        </div>
      </section>
    </div>
  );
}
