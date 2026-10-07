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
    q: "Is anxious attachment the same as having an anxiety disorder?",
    a: "No. Anxious attachment describes a pattern in relationships — heightened sensitivity to distance and a strong drive for reassurance. An anxiety disorder is a clinical condition that can affect sleep, health, and daily functioning far beyond relationships. They can coexist, and only a qualified professional can assess a disorder; this guide is informational, not diagnostic.",
  },
  {
    q: "How do I ask for reassurance without seeming needy?",
    a: "Make the ask specific, bounded, and answerable: “can you confirm we’re still on for Saturday?” works; a vague drip of “are we okay?” twenty times a day does not. One clear question, answered once, is a need. The same question on loop is a feeding — and it trains your nervous system to keep asking.",
  },
  {
    q: "Should I date securely attached people?",
    a: "Secure behavior tends to make relationships easier for anxious patterns, because consistency is the natural antidote to the alarm. But any pairing can work with awareness — and secure partners can feel strangely “flat” at first if you are used to the adrenaline of chasing. Give calm connections a real chance before deciding there is no spark.",
  },
  {
    q: "How long does it take to become more secure?",
    a: "There is no fixed timeline. Most people notice change in increments: the alarm still fires, but you act on it a day later, with fewer tests and cleaner asks. Expect setbacks during stress, travel, or conflict-heavy seasons — progress here is measured over months, not days.",
  },
  {
    q: "My partner says I am “too much.” What should I do with that?",
    a: "Separate feedback about pacing from rejection of your feelings. “Could we text less during work hours?” is a workable request; “you’re exhausting” is a character verdict that erodes you over time. Raise how it was said, agree on concrete formats for contact, and notice whether your partner negotiates or just withdraws. Sometimes the honest answer is that the fit is wrong.",
  },
  {
    q: "Does an anxious style mean I am bad at being alone?",
    a: "Not necessarily — many anxious partners are highly capable people whose composure simply switches off around one specific person. It is worth building a life that does not depend on the relationship (friends, projects, routines), both because it settles your system and because it keeps the relationship a choice rather than a necessity.",
  },
];

export default function AnxiousAttachmentGuidePage() {
  const accent = ACCENTS.anxious;
  const schema = guideJsonLd({
    title: "Anxious Attachment: What It Looks Like in Relationships",
    description:
      "A practical guide to anxious attachment: reassurance seeking, overthinking, communication, conflict, jealousy, strengths, self-regulation, boundary-setting, and partner guidance.",
    path: "/attachment-style/anxious",
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Attachment Styles", href: "/attachment-style" },
      { label: "Anxious Attachment" },
    ],
    faqs: FAQS,
  });

  return (
    <div className="relative overflow-hidden bg-[#070B14]">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-[700px] w-[700px] rounded-full bg-pink-600/10 blur-[200px]" />
      <div className="pointer-events-none absolute -top-20 right-0 h-[500px] w-[500px] rounded-full bg-rose-600/10 blur-[180px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-fuchsia-600/5 blur-[160px]" />

      <JsonLd data={schema} />

      {/* Hero */}
      <section className="relative px-4 pb-12 pt-24 sm:px-6 sm:pt-32 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <ClusterBreadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Attachment Styles", href: "/attachment-style" },
              { label: "Anxious Attachment" },
            ]}
          />
          <GuideHero
            accent={accent}
            eyebrow="Attachment Style Guide"
            title="Anxious Attachment: What It Looks Like in Relationships"
            lead="Anxious attachment is a sensitive alarm for distance — and a strong hunger for reassurance that the connection is still there. This guide covers the loops it creates, the strengths it brings, and concrete ways to self-regulate without pushing your partner away."
          />
        </div>
      </section>

      {/* Body */}
      <section className="relative px-4 pb-16 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-4xl space-y-12 sm:space-y-16">
          <Section id="what-it-looks-like" title="What anxious attachment can look like">
            <p>
              Anxious attachment is best understood as a sensitive alarm
              system for connection. Closeness, warmth, and routine register
              clearly — but so do the smallest signs of distance: a shorter
              text, a postponed plan, a partner who is quiet after work. When
              the alarm fires, the body pushes for action: check, ask, confirm,
              or protest until the connection feels solid again.
            </p>
            <p>
              People with anxious patterns are often the most attentive partners
              in the room. They remember details, notice mood shifts early,
              and love generously and openly. The difficulty is that the alarm
              is calibrated to interpret ambiguity as threat, so a neutral
              event — a delayed reply — can trigger the same urgency as a real
              one. The feeling is real; the reading of the situation may need
              checking.
            </p>
            <p>
              Importantly, this is a relationship pattern, not a personality
              flaw or a diagnosis. It tends to show up most in relationships
              that matter, and it can quiet down considerably with the right
              habits and the right dynamics. For the full map, see the{" "}
              <Link
                href="/attachment-style"
                className="font-semibold text-white underline decoration-white/30 underline-offset-2 hover:text-pink-300"
              >
                attachment styles hub
              </Link>
              .
            </p>
          </Section>

          <Section id="reassurance" title="Reassurance seeking: why it helps twice">
            <p>
              Reassurance works — that is the problem. A kind word from a
              partner genuinely soothes the alarm, and the relief is almost
              immediate. But relief is not resolution: within a day, the doubt
              returns with interest, because nothing has changed the
              underlying belief (“I am one mistake away from being left”).
              So you ask again, and each round quietly tells your nervous
              system that reassurance, not evidence, is what keeps you safe.
            </p>
            <p>
              The escape route is not to stop asking — unmet needs curdle into
              resentment — but to change the transaction. Ask once, clearly,
              and let the answer count. When the urge strikes again an hour
              later, treat it as a feeling to ride rather than a command to
              obey: name it (“the alarm is going off”), check the facts
              (they replied, they planned Friday, they said they were proud of
              you), and delay the next ask by an agreed window. Over time,
              the window widens.
            </p>
            <NoteBox label="Reassurance vs evidence">
              <p>
                A useful test: after your partner answers, do you feel
                settled — or do you immediately want to ask again? The first
                is a need being met. The second is a loop feeding, and it is
                the pattern to work on, not your partner to keep interrogating.
              </p>
            </NoteBox>
          </Section>

          <Section id="overthinking" title="Uncertainty and overthinking">
            <p>
              Anxious patterns turn uncertainty into an unpaid full-time job.
              A two-hour reply can launch a review of the last thirty
              conversations: was that emoji different? did they say “haha”
              instead of laughing properly? You replay voicemails, screenshot
              texts for a friend’s second opinion, and rehearse confrontations
              that never happened. The mind is trying to buy certainty where
              none is available — and every “analysis session” briefly lowers
              the panic while training it to return.
            </p>
            <p>
              Two habits cut through this. The first is a fact check: write
              the feared thought down (“they are pulling away because of what
              I said Sunday”), then list actual evidence for and against. Not
              feelings — evidence. Usually the against-column is longer than
              the story allowed. The second is a delay rule: no confronting,
              testing, or pleading for at least a few hours after the spike.
              Most spirals peak and fade within that window, and the
              conversation you have after is a completely different — usually
              shorter — one. For a deeper dive, see our guide on{" "}
              <Link
                href="/relationship-advice/trust/how-to-stop-overthinking-in-a-relationship"
                className="font-semibold text-white underline decoration-white/30 underline-offset-2 hover:text-[#C6A969]"
              >
                stopping overthinking in a relationship
              </Link>
              .
            </p>
          </Section>

          <Section id="communication" title="Communication patterns">
            <p>
              Anxious communication often follows an escalation ladder. At the
              bottom: hints. “Must be nice to have a relaxing evening,” said
              to someone scrolling in the next room, is a need dressed as a
              jab. If the hint is missed, volume rises — longer texts, more
              paragraphs, a recap of every grievance since March. If that
              fails, the loudest rung appears: the ultimatum, the sudden
              breakup threat, the “I don’t even care anymore” that means the
              exact opposite.
            </p>
            <p>
              There are quieter signatures too. Over-explaining: three
              paragraphs to justify a one-sentence need, pre-arguing objections
              no one has made. Audit-language: “you used to text first.”
              Protest behaviors: deliberately delaying replies to prove a
              point, going conspicuously cold to see if they notice, or
              mentioning an ex’s name with a smile. All of them are requests
              in costume — and all of them are easier for a partner to answer
              when they arrive in plain clothes.
            </p>
          </Section>

          <Section id="conflict" title="Conflict: the urgency to fix it now">
            <p>
              For an anxious system, an unresolved argument is an open
              connection gap, and the body wants it closed tonight. That
              urgency produces real skills — you stay engaged, you rarely
              stonewall, you genuinely want repair — and two recurring
              problems. The first is escalation to force resolution: if a calm
              talk is not landing, the volume rises until it lands. The second
              is collection: in a fight about today’s plans, three older
              incidents get introduced as evidence, because the felt question
              is “do you even care?” rather than “who booked the restaurant?”
            </p>
            <p>
              The reframe that helps most: resolution and reassurance are
              different products. Your partner can agree with you about the
              plans and still need an hour before they can soothe the deeper
              fear — and asking them to deliver both at once, at midnight,
              sets everyone up to fail. Agree on a repair ritual instead: a
              closing summary (“so we’re okay, and we’ll revisit the holiday
              in June”), a hug or a goodnight text even when the topic is
              parked, and a rule that “parked” is not “abandoned.”
            </p>
          </Section>

          <Section id="jealousy" title="Jealousy and insecurity">
            <p>
              Jealousy shows up as comparison and monitoring: measuring
              yourself against an ex’s photos, reading meaning into a
              colleague’s name in your partner’s phone, asking the same
              question three ways to see if the answer changes. Some jealousy
              is ordinary and shareable — “I felt weird seeing her comment,
              can we talk about it?” — and some becomes surveillance: check
              their location, count their hours, audit their stories. The
              first is a feeling being communicated; the second is a feeling
              being obeyed at your partner’s expense.
            </p>
            <p>
              The goal is not zero jealousy. It is noticing the signal early
              (“I have been comparing myself all week — I think I am scared
              about the trip”), choosing one honest conversation instead of
              ten micro-tests, and never building a case file in silence.
              Jealousy kept secret always grows; jealousy spoken once, kindly,
              usually shrinks. Our deeper guide on{" "}
              <Link
                href="/relationship-advice/trust/how-to-deal-with-jealousy-in-a-relationship"
                className="font-semibold text-white underline decoration-white/30 underline-offset-2 hover:text-[#C6A969]"
              >
                dealing with jealousy
              </Link>{" "}
              walks through the full toolkit.
            </p>
          </Section>

          <Section id="dating" title="Dating behavior">
            <p>
              Anxious daters often attach quickly — not because they are
              naive, but because early ambiguity is exactly the condition the
              alarm is built for. By date three, they may have mentally
              scripted the relationship, forgiven genuine mismatch (he only
              talks about himself, but maybe he’ll warm up), and started
              adjusting their schedule around someone who has not yet chosen
              them out loud. When the other person cools, anxious daters tend
              to pursue harder rather than check compatibility, because the
              chase now carries all the unspoken hopes.
            </p>
            <p>
              The most useful counter-moves are structural, not motivational:
              keep your own plans for the first two months instead of
              clearing the calendar; wait for demonstrated consistency before
              granting potential the weight of certainty; and treat
              hot-and-cold behavior as information about the person, not as a
              puzzle to solve. If you recognise this pattern, the{" "}
              <Link
                href="/attachment-style-test"
                className="font-semibold text-white underline decoration-white/30 underline-offset-2 hover:text-pink-300"
              >
                attachment style test
              </Link>{" "}
              is a quick way to see how strongly these tendencies currently
              run for you.
            </p>
          </Section>

          <Section id="strengths" title="Relationship strengths you bring">
            <p>
              Anxious patterns are usually discussed as a problem list, which
              is unfair — the strengths are real and relationships often run
              on them:
            </p>
            <Bullets
              accent={accent}
              items={[
                "Attunement: you notice mood shifts early, before they become crises.",
                "Willingness to address problems rather than sleep on them for a decade.",
                "Expressed affection — partners of anxious people rarely wonder if they are loved.",
                "Loyalty and investment: you show up, remember, and follow through.",
                "Emotional courage: you say the scary thing, eventually, which keeps reality in the room.",
                "Capacity for repair: you fight for the relationship instead of going flat.",
              ]}
            />
          </Section>

          <Section id="difficulties" title="Common difficulties">
            <p>
              The costs are real too, and worth naming without shame. The
              partner can exhaust themselves answering the same question,
              which breeds resentment beneath the reassurance. You may abandon
              your own preferences to keep the peace — saying yes to their
              friends, their music, their timeline — then feel unseen in a
              relationship you helped hollow out. Some anxious partners cycle
              the other way: ending things impulsively during a spike, then
              grieving the relationship they actually wanted.
            </p>
            <p>
              There is also the double bind of self-abandonment: when the
              relationship becomes the regulator, losing it feels like losing
              the self, which raises the stakes of every argument, which
              raises the alarm further. Breaking the cycle means putting some
              of your stability back into things that are yours — friendships,
              work you care about, a body that exercises, a life that would
              still be interesting on a Wednesday. That is not a consolation
              prize; it is what makes choosing a partner a choice.
            </p>
          </Section>

          <Section id="regulation" title="Self-regulation techniques that actually interrupt the loop">
            <p>
              Regulation works when it happens in the body and in timing, not
              just in argument. These tools are ordered from fastest to
              deepest:
            </p>
            <Bullets
              accent={accent}
              items={[
                <>
                  <strong className="text-white">Physiological sigh or paced exhale.</strong>{" "}
                  Two quick inhales through the nose, one long exhale through
                  the mouth, repeated a few times. This is for the spike — the
                  ten minutes after you see “last seen 2h ago.”
                </>,
                <>
                  <strong className="text-white">The write-then-wait rule.</strong>{" "}
                  Put the feared thought and the message you want to send into
                  your notes app, not the thread. Wait an agreed window — an
                  hour, then the evening — before deciding whether it still
                  needs sending. Most do not.
                </>,
                <>
                  <strong className="text-white">Evidence check.</strong> Write the
                  story (“they’re losing interest”) and three pieces of
                  contrary evidence from the last seven days. Facts only.
                </>,
                <>
                  <strong className="text-white">Body before story.</strong> Water,
                  food, a walk, ten minutes of movement. Anxious spirals are
                  dramatically louder on four hours of sleep and no dinner.
                </>,
                <>
                  <strong className="text-white">A worry window.</strong> Give the
                  rumination a scheduled twenty minutes later in the day.
                  Outside the window, note the thought and defer it — the
                  brain accepts appointments more often than you expect.
                </>,
                <>
                  <strong className="text-white">Contact your own side.</strong> Call
                  a friend or write in a journal before seeking the partner’s
                  verdict. Regulation you sourced yourself is the kind that
                  compounds.
                </>,
              ]}
            />
          </Section>

          <Section id="strategies" title="Communication strategies that get better answers">
            <Bullets
              accent={accent}
              items={[
                <>
                  <strong className="text-white">Ask for the specific thing.</strong>{" "}
                  “Can we video-call Sunday night?” beats “do you even want to
                  see me this week?” — answerable beats accusatory.
                </>,
                <>
                  <strong className="text-white">Tell the story you are telling
                  yourself.</strong> “The story I’m making up is that you were
                  annoyed with me on Saturday — is that close?” invites
                  correction instead of defensiveness.
                </>,
                <>
                  <strong className="text-white">One clarifying question per
                  incident.</strong> Five questions in a row convert a
                  conversation into a cross-examination. Ask your best one;
                  then sit with the answer.
                </>,
                <>
                  <strong className="text-white">Lead with the need, not the
                  case.</strong> The three-paragraph justification can come
                  second; the request should come first, in one sentence.
                </>,
                <>
                  <strong className="text-white">Schedule the big talk.</strong>“Something
                  is on my mind — can we talk properly after dinner?” prevents
                  ambushes at 11 p.m., when both of you are worst.
                </>,
                <>
                  <strong className="text-white">Name the pattern, not the person.</strong>“My
                  alarm is loud today” is radically easier to hear than “you
                  are making me anxious.”
                </>,
              ]}
            />
          </Section>

          <Section id="boundaries" title="Boundary-setting (with yourself and your partner)">
            <p>
              Boundaries are the anxious pattern&apos;s missing container. They
              are not walls and not punishments — they are pre-agreed rules
              that keep the alarm from making policy. Worth setting with your
              partner:
            </p>
            <Bullets
              accent={accent}
              items={[
                <>
                  <strong className="text-white">A reassurance format.</strong> One
                  question, answered once, is the agreement: “if I ask if
                  we’re okay, one honest answer is enough — and I’ll work on
                  not re-asking for twenty-four hours.” A shared rule removes
                  the need for constant adjudication.
                </>,
                <>
                  <strong className="text-white">No tests.</strong> Do not engineer
                  jealousy, withdraw affection to watch them chase, or use
                  friends to relay messages. Tests give false data and train
                  your partner to perform instead of relate.
                </>,
                <>
                  <strong className="text-white">Partner autonomy is not a
                  threat.</strong> Solo time, boys’ or girls’ nights, and
                  unplanned evenings in are allowed to be neutral. The
                  boundary you hold here is your own: no interrogating the
                  details afterward as a condition of the peace.
                </>,
                <>
                  <strong className="text-white">Your non-negotiables stay in
                  the document.</strong> Write down the two or three standards
                  you refuse to trade away (how you’re spoken to in conflict,
                  honesty about exclusivity) so that “keeping them” never gets
                  confused with “being difficult.”
                </>,
              ]}
            />
            <p>
              Boundaries also protect your partner from becoming your only
              regulator — which is a kindness to them. For the wider philosophy
              of limits in love, see{" "}
              <Link
                href="/relationship-advice/boundaries/healthy-relationship-boundaries"
                className="font-semibold text-white underline decoration-white/30 underline-offset-2 hover:text-[#C6A969]"
              >
                healthy relationship boundaries
              </Link>
              .
            </p>
          </Section>

          <Scenario accent={accent} label="In practice — Rosa and Kenji">
            <p>
              Kenji’s flight lands two hours late and his phone dies before
              he can message. Rosa, who had pictured dinner at eight, spends
              the evening cycling through outcomes: annoyed, then scared,
              then composing the “hope you had a good night” text that is
              really a test.
            </p>
            <p>
              What she does instead: she notices the spiral, eats, messages a
              friend “I’m spinning — Kenji’s plane was delayed and I’m
              writing a novel about it,” and goes to bed. In the morning she
              leads with the fact and the need, not the case file: “When I
              didn’t hear from you, my brain went to worst-case. Next time
              you’re landing late, even a airport-Wi-Fi ‘delayed, land at
              ten’ would save me a whole evening.”
            </p>
            <p>
              Kenji’s answer — “that’s fair, I’ll find wifi” — arrives
              without defensiveness because there was nothing to defend
              against. The loop got a schedule instead of a verdict, and the
              agreement that came out of it is concrete, checkable, and kind.
            </p>
          </Scenario>

          <Section id="partner-guidance" title="If your partner is anxiously attached">
            <p>
              What genuinely helps: <strong className="text-white">specific
              consistency</strong> — following through on the small promises
              (the call at four, the plan for Friday) is worth more than
              grand declarations. <strong className="text-white">Proactive
              updates</strong> when you can (“phone dying, home at seven”)
              cost seconds and buy whole evenings of calm.{" "}
              <strong className="text-white">Plain answers</strong> to plain
              questions, without turning irritation into a lesson. And
              <strong className="text-white"> keeping your word after
              conflict</strong> — if you said you’d change the pattern,
              change it visibly, because anxious partners audit behavior
              precisely because words were cheap before.
            </p>
            <p>
              What does not help: strategic withdrawal to “teach them
              independence,” withholding reassurance to force growth, or
              dismissing the fear as drama. Those moves confirm the core
              fear — that love here is conditional — and make the alarm
              louder. If you genuinely need space, state it with a return
              time: “I need an hour to settle my head, then I want to finish
              this with you.” The contract to return is what makes the pause
              safe.
            </p>
            <NoteBox label="For both of you">
              <p>
                The partner&apos;s job is not to answer every alarm — it is to
                be predictable. The anxious person&apos;s job is not to never
                feel the alarm — it is to change what happens next. And if
                the relationship itself is genuinely inconsistent (promises
                broken repeatedly, secrecy, on-again-off-again cycling),
                soothing techniques are the wrong tool: the situation is the
                problem, not your response to it. Individual support from a
                therapist is also a legitimate option — not an admission of
                failure — particularly when the pattern feels stubborn or
                predates this relationship.
              </p>
            </NoteBox>
          </Section>

          <FaqSection faqs={FAQS} />

          <ClusterNav current="anxious" />

          <TestCta styleName="anxious patterns" />
        </div>
      </section>
    </div>
  );
}
