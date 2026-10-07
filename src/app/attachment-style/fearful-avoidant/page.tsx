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
    q: "Is fearful-avoidant the same as disorganized attachment?",
    a: "They are closely related terms from different generations of the research. Disorganized is the classification traditionally used for children whose response to the caregiver mixed seeking closeness with fear; fearful-avoidant is the label commonly used for the equivalent adult pattern. Frameworks vary by source — and none of them are diagnoses.",
  },
  {
    q: "Why am I drawn to people who treat me badly, but bored by kind ones?",
    a: "If your nervous system equates love with unpredictability, steadiness can register as flatness, while chaos registers as chemistry. That is a calibration problem, not a taste problem. Give safe people a fair number of dates before deciding, and check for values and respect rather than checking for adrenaline.",
  },
  {
    q: "Can fearful-avoidant people have stable relationships?",
    a: "Yes. Stability here is built rather than found: your own regulation skills, a partner whose words and actions match, and small consistent routines that teach the system safety. Progress does not mean the swings disappear — it means they are shorter, less secret, and repaired faster.",
  },
  {
    q: "Should I tell my partner about my attachment pattern?",
    a: "When it is framed as a pattern rather than an excuse, it usually helps: “I go hot and cold when I get scared — it is my work to manage, but it helps if you ask me what is happening instead of assuming.” Timing matters too: share it as an explanation for something real, not as a disclaimer on the first date.",
  },
  {
    q: "Is this pattern caused by trauma?",
    a: "Fearful-avoidant patterns are often associated with early experiences where the source of comfort was also a source of fear, or with later relationships that mixed warmth with threat. Association is not a guaranteed cause, and you cannot diagnose your own history from a quiz. If these patterns cause real distress, a qualified therapist can help you understand where yours came from.",
  },
  {
    q: "Is fearful-avoidant just another word for commitment-phobic?",
    a: "No. Commitment-phobia is fear of the milestone. Fearful-avoidance is wanting the milestone and fearing it at the same time — which is why the style can pursue a relationship intensely and then undermine it. The oscillation, not the avoidance alone, is the signature.",
  },
];

export default function FearfulAvoidantAttachmentGuidePage() {
  const accent = ACCENTS.fearful;
  const schema = guideJsonLd({
    title: "Fearful-Avoidant Attachment: What It Looks Like in Relationships",
    description:
      "A practical guide to fearful-avoidant attachment: push-pull patterns, trust, conflict, vulnerability, emotional regulation, building consistency, strengths, and partner guidance.",
    path: "/attachment-style/fearful-avoidant",
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Attachment Styles", href: "/attachment-style" },
      { label: "Fearful-Avoidant Attachment" },
    ],
    faqs: FAQS,
  });

  return (
    <div className="relative overflow-hidden bg-[#070B14]">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-[700px] w-[700px] rounded-full bg-violet-600/10 blur-[200px]" />
      <div className="pointer-events-none absolute -top-20 right-0 h-[500px] w-[500px] rounded-full bg-fuchsia-600/10 blur-[180px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-purple-600/5 blur-[160px]" />

      <JsonLd data={schema} />

      {/* Hero */}
      <section className="relative px-4 pb-12 pt-24 sm:px-6 sm:pt-32 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <ClusterBreadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Attachment Styles", href: "/attachment-style" },
              { label: "Fearful-Avoidant Attachment" },
            ]}
          />
          <GuideHero
            accent={accent}
            eyebrow="Attachment Style Guide"
            title="Fearful-Avoidant Attachment: What It Looks Like in Relationships"
            lead="Fearful-avoidant patterns carry two alarms at once: a pull toward closeness and an equally loud fear of it. This guide covers the push-pull cycle, trust, conflict, and the consistency work that helps both alarms quiet down — without treating any of it as a diagnosis."
          />
        </div>
      </section>

      {/* Body */}
      <section className="relative px-4 pb-16 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-4xl space-y-12 sm:space-y-16">
          <Section id="what-it-looks-like" title="What fearful-avoidant patterns can look like">
            <p>
              Fearful-avoidant patterns run two contradictory programs at the
              same time. One system says “get close — you need this”; the
              other says “get out — closeness is where the hurt comes from.”
              Unlike the purely avoidant person, who mostly manages with
              distance, or the purely anxious person, who mostly manages with
              pursuit, this style holds both buttons down at once. The result
              is an approach-avoidance loop that can switch within a single
              conversation.
            </p>
            <p>
              From the inside it feels like wanting two incompatible things and
              being blamed for both. From a partner&apos;s side it feels like
              dating two people: intense warmth on Tuesday, a cool stranger on
              Thursday, an apology — or an ambush — by Saturday. Because the
              swings are confusing to everyone, this pattern is often the one
              people carry most shame about. It is worth stating clearly:
              this is a learned protective strategy, not a personality flaw
              and not a diagnosis. It describes a pattern; it does not
              predict your future.
            </p>
            <p>
              For where this sits alongside the other three styles, start at
              the{" "}
              <Link
                href="/attachment-style"
                className="font-semibold text-white underline decoration-white/30 underline-offset-2 hover:text-violet-300"
              >
                attachment styles hub
              </Link>
              .
            </p>
          </Section>

          <Section id="push-pull" title="Push-pull: the cycle in four stages">
            <p>
              The loop has a predictable shape, which is good news — you can
              catch it by stage:
            </p>
            <Bullets
              accent={accent}
              items={[
                <>
                  <strong className="text-white">1. Approach.</strong> Closeness
                  feels wonderful. You share everything, plan the future,
                  text constantly. The relationship is the best thing in your
                  week.
                </>,
                <>
                  <strong className="text-white">2. Alarm.</strong> Once it matters
                  enough, the risk becomes visible: they have seen the real
                  you, they could leave, this could hurt. A small flaw gets
                  promoted to a red flag.
                </>,
                <>
                  <strong className="text-white">3. Retreat.</strong> You pull away,
                  pick a fight, or devalue the person (“maybe they&apos;re not
                  that interesting anyway”). Relief arrives — then loneliness
                  follows within days.
                </>,
                <>
                  <strong className="text-white">4. Return.</strong> Missing them
                  breaks the spell; you come back warm, sometimes profusely,
                  and the cycle begins again with a little more fear each
                  round.
                </>,
              ]}
            />
            <p>
              The most expensive stage is the quiet one in the middle of
              stage three, when the retreat is happening but has not been
              said out loud. That silence is where partners write their own
              endings. Naming the stage — to yourself first — is the most
              reliable way to shorten the loop.
            </p>
          </Section>

          <Section id="closeness-distance" title="Closeness and distance from the same person">
            <p>
              A defining feature of this pattern is that the same partner
              triggers both systems. The person you idealized in month one
              becomes slightly wrong in month three — not because anything
              happened, but because idealization was the safe way to approach,
              and now that closeness is real, the distance system needs a
              reason. Finding flaws is psychologically useful: it justifies
              the retreat without requiring anyone to be the villain.
            </p>
            <p>
              This is why fearful-avoidant relationships often have a
              reputation for intensity: the highs are genuinely high (the
              nervous system is fully engaged), and the lows feel like
              verdicts. A useful check is to ask whether your assessment of
              your partner actually changed with new information — or whether
              your temperature changed and brought the assessment with it.
              Real incompatibilities are boringly consistent; attachment-driven
              ones arrive with weather.
            </p>
          </Section>

          <Section id="trust" title="Trust: earned slowly, audited constantly">
            <p>
              Trust does not come easily to this pattern, because the system
              that would extend it is the same one that got hurt. The typical
              style is not blind suspicion — it is hypervigilance: tracking
              tone, measuring response times, remembering exactly how long an
              ex took to turn warm before turning cruel. New partners are
              audited against old evidence they did not contribute to.
            </p>
            <p>
              Testing is common, though rarely conscious: cancelling plans to
              see whether they chase, confessing a flaw to watch the
              reaction, going briefly cold after the most vulnerable night
              you have shared. Each test produces data — but the data is
              contaminated, because you have changed the conditions of the
              experiment. Trust that survives here is built the unglamorous
              way: a stack of small kept promises, each one slightly bigger
              than the last, until one day you notice you are not
              braced.
            </p>
          </Section>

          <Section id="conflict" title="Conflict: escalation, then flight">
            <p>
              Fights for this style carry a catastrophic undertow. It is not
              just “we disagreed” — it is “this is how it starts,” a mental
              montage of every ending you have experienced or witnessed. That
              urgency produces two opposite behaviors, sometimes in the same
              argument: first escalation (raising the volume to force the
              issue while there is still a chance), then flight (a sudden
              shutdown, walking out, or a breakup said out loud to test
              whether they will stop you).
            </p>
            <p>
              The breakup-as-test is the most damaging move in the repertoire,
              because it converts a fear into a weapon: the partner must now
              choose between absorbing a threat they did not cause and calling
              your bluff. A reliable rule is the twenty-four-hour rule —
              relationship-ending statements are postponed a full day, no
              exceptions, and the underlying fear gets said in its place
              tonight: “I am scared you are pulling away.” What usually
              remains after the pause is a much smaller, much more solvable
              problem.
            </p>
          </Section>

          <Section id="communication" title="Communication patterns">
            <p>
              Communication with fearful-avoidant patterns tends to be
              indirect at low stakes and overwhelming at high ones. At low
              stakes: hints, “I&apos;m fine,” asking a question you already
              know the answer to, expecting your partner to notice the changed
              mood without being told — sometimes paired with a genuine
              belief that if they loved you, they would just know. Mind-reading
              tests are a way of asking for closeness while maintaining
              deniability.
            </p>
            <p>
              At high stakes, the valve opens all the way: a burst of
              oversharing that covers years of history, delivered at an
              intensity the conversation has not earned — followed by
              shutdown and regret when the vulnerability settles. The middle
              path is incremental honesty: share the current feeling while it
              is still small, ask directly for what you need, and remember
              that a partner cannot respond to a signal they were never sent.
              “Something is bothering me and I don&apos;t have words yet —
              can we talk after dinner?” does more for intimacy than either
              the silent treatment or the 2 a.m. confession.
            </p>
          </Section>

          <Section id="vulnerability" title="Vulnerability: craving it and fearing it">
            <p>
              No style wants authentic closeness more than this one — and no
              style punishes itself for wanting it. Disclosure often comes in
              waves: a night of total honesty that feels like freedom,
              followed by days of exposure-hangover where every shared secret
              feels like ammunition handed over. The regret is not usually
              about the content; it is about the position — having been that
              known, with no guarantee of staying safe.
            </p>
            <p>
              The reframe that helps: vulnerability is not a debt. Telling
              someone true things does not obligate them to never leave, and
              if leaving is what they would do, knowing now is the point. The
              practice is to keep sharing at a level you can stand behind
              tomorrow — one honest layer at a time, rather than everything at
              once on the night the fear spikes. Sustainable intimacy is built
              from disclosures you do not regret in daylight.
            </p>
          </Section>

          <Section id="patterns" title="How this shows up across relationships">
            <p>
              In dating, the pattern often appears as instant intensity: the
              chemistry is immediate, the future arrives early, and then
              either you exit (choosing the next spark) or you stay and begin
              the audit. Partners of fearful-avoidant people frequently
              describe the relationship as “the best and the most confusing”
              of their life — which is exactly why anxious pursuers and
              avoidant withdrawers can both end up in long loops with this
              style: it plays both sides of the tango they already know.
            </p>
            <p>
              Another common feature is comparing current relationships to
              past ones — including sanitised memories of people who were
              genuinely bad for you. Chaos retroactively becomes passion;
              kindness retroactively becomes boring. If your relationship
              history reads like a greatest-hits album of disasters with one
              or two “flat” good partners, that is a clue about your
              nervous system&apos;s radio preset, not about what you
              deserve.
            </p>
          </Section>

          <Section id="strengths" title="Strengths this pattern brings">
            <Bullets
              accent={accent}
              items={[
                "Depth: you are comfortable with the parts of love most people avoid discussing.",
                "Perception — you read rooms, tones, and subtext accurately, which makes you an attentive partner.",
                "Empathy born of having been on several sides of hurt.",
                "Adaptability: you have operated in many emotional climates and can meet people where they are.",
                "Honesty about complexity — you rarely pretend love is simple, which makes your yes meaningful.",
                "Resilience: you have survived your own storms and kept choosing connection anyway.",
              ]}
            />
          </Section>

          <Section id="difficulties" title="Common difficulties">
            <p>
              The costs fall on both people. For you: the whiplash of
              wanting-someone-then-not, the shame after a retreat, the
              exhausting inner audit that never quite returns a verdict. For
              your partner: unpredictability (never sure which version is
              home), the accumulation of tests, and the particular confusion
              of being pushed away by someone who asked them closer ten
              minutes earlier.
            </p>
            <p>
              Left unnamed, the pattern tends to sort people into two camps:
              partners who get exhausted and leave (confirming the fear), and
              partners who get more controlling to compensate (confirming
              that closeness costs freedom). Both outcomes feel like proof of
              the original belief. Breaking the pattern means doing something
              that feels almost reckless: acting on values instead of
              temperature — staying through a boring week, speaking up before
              the exit, letting a good partner be good without an
              interrogation.
            </p>
            <NoteBox label="When self-help is not enough">
              <p>
                If these patterns are rooted in frightening or inconsistent
                early experiences, or if they are causing real distress in
                daily life, a qualified therapist is a far better next step
                than any article or quiz — including this one. Attachment
                language is a lens for understanding yourself, not a
                diagnosis, and you do not have to talk your way out of
                something that deserves professional support.
              </p>
            </NoteBox>
          </Section>

          <Section id="regulation" title="Emotional regulation when both alarms fire">
            <p>
              Regulation for this style has to handle spikes that arrive with
              maximum intensity and contradictory instructions. The priority
              order that works best:
            </p>
            <Bullets
              accent={accent}
              items={[
                <>
                  <strong className="text-white">Do not decide anything at peak.</strong> No breakups, no confessions of forever, no moving out — during the
                  spike, your only job is to lower the volume. Decisions
                  belong to the morning.
                </>,
                <>
                  <strong className="text-white">Ride the urge, name the stage.</strong>“I am in stage three — retreating” turns an overwhelming impulse into
                  a known event with an end. Urges crest and pass in minutes
                  if they are not fed.
                </>,
                <>
                  <strong className="text-white">Ground the body first.</strong> Cold
                  water on the wrists, feet flat on the floor, five things you
                  can see — anything that pulls attention out of the story and
                  into the room. Flooded nervous systems cannot narrative their
                  way down.
                </>,
                <>
                  <strong className="text-white">Regulate, then re-approach.</strong> Come back with a sentence, not a speech: “I went away because I got
                  scared, not because I stopped caring.” The return matters
                  more than the retreat.
                </>,
                <>
                  <strong className="text-white">Aftercare after conflict.</strong> Both people get a deliberate reconnection — a walk, a cup of tea in
                  the same room, a hand on the shoulder — so the nervous
                  system files the repair, not just the rupture.
                </>,
              ]}
            />
          </Section>

          <Section id="consistency" title="Building consistency (the actual cure)">
            <p>
              What heals this pattern is boring on purpose. Not grand
              reassurances — records. Your own system starts to trust you
              when you keep small promises to yourself (the gym, the call you
              said you would make), and it starts to trust your partner when
              their words and actions match across dozens of unremarkable
              days. Consistency is built from a ledger of tiny evidence, and
              you control half of it.
            </p>
            <p>
              Practical scaffolding: predictable rhythms (a weekly dinner, a
              goodnight call that mostly happens), explained shifts instead of
              silent ones (“I am extra quiet today; work — not you”), quick
              repair after small ruptures so nothing stacks, and a stretch of
              deliberate stability in the relationship itself — fewer
              shock-value tests, more repeated good evenings. As that
              foundation grows, the second alarm has less to protect you
              from, and the swings get shorter, quieter, and easier to catch
              early.
            </p>
          </Section>

          <Section id="strategies" title="Practical strategies you can start this week">
            <Bullets
              accent={accent}
              items={[
                <>
                  <strong className="text-white">Say the pattern out loud.</strong> To
                  your partner: “I go hot and cold when I get scared. When I
                  go quiet, ask me what is happening instead of assuming.” One
                  sentence that prevents a hundred misreadings.
                </>,
                <>
                  <strong className="text-white">Twenty-four-hour rule.</strong> Any
                  exit thought — the breakup, the move-out, the “I need to end
                  this” — waits a full day, then gets examined in daylight
                  with the fear named beside it.
                </>,
                <>
                  <strong className="text-white">Schedule closeness and solitude.</strong> Both needs are legitimate; neither should ambush the other. A
                  standing date night and a standing solo block give each
                  system its own address.
                </>,
                <>
                  <strong className="text-white">Values over temperature.</strong> Before acting, ask: is this decision coming from what I value, or
                  from how scared I am right now? Fear makes good long-term
                  decisions feel urgent and bad ones feel like relief.
                </>,
                <>
                  <strong className="text-white">Keep a pattern log.</strong> Note
                  the trigger, the stage, and what you did — for a month. The
                  loops are more scheduled than they feel; seeing your own
                  rhythm on paper strips out most of the mystery and shame.
                </>,
              ]}
            />
          </Section>

          <Scenario accent={accent} label="In practice — Jules and Marco">
            <p>
              Marco’s contract extension means a possible move in spring. Jules
              is thrilled for him — then spends the week quietly auditioning
              flaws: he chews too loudly, his taste in films is thin, was the
              holiday really that good? By Friday she has drafted the “I think
              we want different things” speech.
            </p>
            <p>
              What she does instead: she catches stage two on paper. The
              pattern log she has kept for a month shows exactly this shape —
              good news about the relationship, one week later, exit drafted.
              So she delays the speech twenty-four hours and says the true
              sentence underneath it: “Your news scared me. Not because I
              don’t want it — because now I can lose it.”
            </p>
            <p>
              Marco’s response is the consistency her system needs: he does
              not panic, does not smother, and suggests they decide the move
              together in January with a weekend already booked in
              December. The fear does not vanish. It simply no longer gets
              to hold the pen.
            </p>
          </Scenario>

          <Section id="partner-guidance" title="If your partner is fearful-avoidant">
            <p>
              What helps: <strong className="text-white">consistency over
              intensity</strong> — grand gestures do less than predictable
              ones; show up the same way every week.{" "}
              <strong className="text-white">Do not chase every retreat</strong>,
              but do name it gently: “you went quiet on Tuesday — what
              happened?” That single question breaks the secrecy the pattern
              depends on. <strong className="text-white">Receive the return
              well</strong> — when they come back after a withdrawal, warmth
              without a trial teaches the system that returning is safe. And
              <strong className="text-white"> keep your own footing</strong>:
              patience is generous, but you also get to require basic
              respect — no insults in conflict, no discard-and-reappear as a
              lifestyle.
            </p>
            <p>
              What does not help: keeping score of the swings, matching their
              withdrawal with your own, or using their label to excuse
              anything they do — “that&apos;s just my attachment style”
              explains behaviour; it does not license it. Also make sure you
              are not romanticising the rescue: if the relationship is
              genuinely chaotic, addictive, or unkind, the wisest act of love
              may be leaving it — for both of you. And because these patterns
              sometimes have deep roots, encouraging your partner toward
              their own therapist (while you get one too) is often the most
              supportive move available; neither of you has to carry this
              alone.
            </p>
          </Section>

          <FaqSection faqs={FAQS} />

          <ClusterNav current="fearful" />

          <TestCta styleName="fearful-avoidant patterns" />
        </div>
      </section>
    </div>
  );
}
