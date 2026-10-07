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
    q: "Can you become secure without a secure partner?",
    a: "Yes. A consistent partner helps, but it is not a prerequisite. People build earned security through self-awareness, honest communication practice, therapy or coaching, and relationships of all kinds — close friendships count. A partner can accelerate the process, but the work is yours to do.",
  },
  {
    q: "Do secure people get jealous?",
    a: "Occasionally, yes. Security is not the absence of jealousy; it is proportion and recovery. Secure people notice the flicker, check it against evidence, and either mention it plainly or let it go — instead of monitoring, testing, or punishing.",
  },
  {
    q: "Isn't a secure relationship boring?",
    a: "Safety and boredom are different things. Some people mistake a nervous-system buzz for compatibility, and steady love can feel quiet at first compared with chaos. What secure partnerships often build is durable passion: desire that survives ordinary weeks, not just intense ones.",
  },
  {
    q: "I test secure but feel anxious in this relationship. What does that mean?",
    a: "It usually means the relationship is a system, not just a mirror. A partner's inconsistency, ambiguity, or avoidance can make a generally steady person reactive. Treat it as information about the dynamic first — and about you second — rather than proof that your result was wrong.",
  },
  {
    q: "How do secure people handle breakups?",
    a: "They grieve, lean on their support system, and resist the scorched-earth version of healing. They can usually name what went wrong without rewriting the entire relationship as a fraud — and they take the lesson into the next one rather than rushing to replace it.",
  },
  {
    q: "Are secure people 'easy' to date?",
    a: "They are usually straightforward, but not permissive. Secure partners tend to state expectations early and leave when a pattern is genuinely unworkable, which can be confronting if you are used to earning affection through drama. Their calm is not the same as low standards.",
  },
];

export default function SecureAttachmentGuidePage() {
  const accent = ACCENTS.secure;
  const schema = guideJsonLd({
    title: "Secure Attachment Style: What It Looks Like in Real Relationships",
    description:
      "A practical guide to secure attachment: characteristics, communication, trust, conflict, dating, long-term relationships, strengths, blind spots, and how to maintain healthy patterns.",
    path: "/attachment-style/secure",
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Attachment Styles", href: "/attachment-style" },
      { label: "Secure Attachment" },
    ],
    faqs: FAQS,
  });

  return (
    <div className="relative overflow-hidden bg-[#070B14]">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-[700px] w-[700px] rounded-full bg-emerald-600/10 blur-[200px]" />
      <div className="pointer-events-none absolute -top-20 right-0 h-[500px] w-[500px] rounded-full bg-teal-600/10 blur-[180px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-green-600/5 blur-[160px]" />

      <JsonLd data={schema} />

      {/* Hero */}
      <section className="relative px-4 pb-12 pt-24 sm:px-6 sm:pt-32 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <ClusterBreadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Attachment Styles", href: "/attachment-style" },
              { label: "Secure Attachment" },
            ]}
          />
          <GuideHero
            accent={accent}
            eyebrow="Attachment Style Guide"
            title="Secure Attachment: What It Looks Like in Real Relationships"
            lead="Secure attachment is not a personality trophy — it is a set of learnable habits around closeness, honesty, and repair. This guide covers how secure people communicate, trust, argue, and date — and what even secure partners still have to work on."
          />
        </div>
      </section>

      {/* Body */}
      <section className="relative px-4 pb-16 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-4xl space-y-12 sm:space-y-16">
          <Section id="what-it-means" title="What secure attachment actually means">
            <p>
              Secure attachment means two expectations tend to hold at once:
              “I can handle closeness without losing myself,” and “this
              relationship can probably handle an honest conversation.” People
              with secure patterns generally believe that needs are welcome
              information rather than burdens, and that conflict is a problem
              to solve rather than a referendum on the relationship&apos;s
              existence.
            </p>
            <p>
              Crucially, secure does not mean unbothered. Secure people feel
              jealousy, doubt, and hurt too. The difference is in the
              processing: the feeling arrives, gets weighed against evidence,
              and is either spoken about directly or set down — instead of
              becoming a testing campaign, a shutdown, or a week of silent
              punishment. Security is a recovery habit more than a mood.
            </p>
            <p>
              It is also not a fixed personality type. Patterns exist on a
              spectrum, they vary by relationship and life stage, and plenty of
              people build security later in life than they would like. If you
              are trying to place yourself, the{" "}
              <Link
                href="/attachment-style"
                className="font-semibold text-white underline decoration-white/30 underline-offset-2 hover:text-emerald-300"
              >
                attachment styles hub
              </Link>{" "}
              explains the full four-style map; this page is the deep dive on
              one corner of it.
            </p>
          </Section>

          <Section id="characteristics" title="Common characteristics">
            <Bullets
              accent={accent}
              items={[
                <>
                  <strong className="text-white">Directness.</strong> Says what
                  they mean with reasonable timing, rather than hoping you will
                  infer it.
                </>,
                <>
                  <strong className="text-white">Room for two whole people.</strong>{" "}
                  Supports a partner&apos;s friends, goals, and solo time
                  without experiencing it as abandonment.
                </>,
                <>
                  <strong className="text-white">Comfort asking for help.</strong>{" "}
                  Treats needing someone as normal, not as weakness or a
                  deposit the partner must repay.
                </>,
                <>
                  <strong className="text-white">Proportion.</strong> Responds
                  to a late text like a late text, not like a breakup.
                </>,
                <>
                  <strong className="text-white">Repair orientation.</strong>{" "}
                  Would rather reopen yesterday&apos;s conversation than let
                  resentment quietly compound.
                </>,
                <>
                  <strong className="text-white">Stable regard.</strong> A bad
                  week or a clumsy argument does not flip the whole image of
                  the partner into question.
                </>,
              ]}
            />
          </Section>

          <Section id="communication" title="Communication patterns">
            <p>
              Secure communication tends to be plain and timely. A secure
              partner says “I felt dismissed when you interrupted me earlier”
              rather than manufacturing an argument about dishes to smuggle the
              point in. They ask curious questions — “what did you mean by
              that?” — before writing a conclusion, and they share impact
              (“that landed badly for me”) instead of character labels (“you
              are so selfish”).
            </p>
            <p>
              They also keep bids running both ways. Small check-ins — “how
              did the presentation go?” — are treated as maintenance, not
              scoreboard points. When they do not know what they feel, they say
              that too: “I am grumpy and it is probably not about you.” That
              sentence defuses more arguments than any technique, because it
              hands the partner context instead of blame.
            </p>
            <p>
              Underneath the tactics is a working assumption: my partner is on
              my team until proven otherwise. That assumption makes
              communication cheaper. You do not need three drafts to text
              “can we talk tonight?” because the sentence is not a grenade.
            </p>
          </Section>

          <Section id="regulation" title="Emotional regulation">
            <p>
              Regulation is the engine under all of this. When something
              stings, a secure person generally feels it fully — then has a
              working pause between the feeling and the reaction. That pause
              might be a walk, a shower, a journal page, or simply ten slow
              breaths before replying to the message that annoyed them. The
              point is not to suppress the feeling; it is to choose the
              moment and the format.
            </p>
            <p>
              Secure people also let negative feelings exist without making
              them an emergency. They can be disappointed in a partner on
              Tuesday without deciding the relationship is doomed by Friday.
              And they do not outsource regulation entirely — while they
              happily co-regulate with a partner (“hug me, I had a day”),
              they do not treat the partner as the only thing standing between
              them and collapse.
            </p>
          </Section>

          <Section id="trust" title="Trust: default-open, still evidence-based">
            <p>
              Secure trust starts generous but is not naive. The default is
              “my partner probably means well,” updated by evidence rather
              than by mood. Trust grows through small repeated consistency —
              promises kept, apologies that change behavior, stories that
              match up — and it can be revised when reality demands it. A
              secure person can still recognize a liar; they simply do not
              pre-emptively convict everyone.
            </p>
            <p>
              They also extend trust incrementally instead of demanding a
              full-dossier handover on date three. Privacy is not treated as
              betrayal: separate friendships, separate money conversations,
              and a phone that is not audited are all compatible with a close
              relationship. And because they do not track transgressions in
              secret, when they do raise something, the partner knows it
              actually matters.
            </p>
          </Section>

          <Section id="conflict" title="Conflict behavior">
            <p>
              In arguments, secure partners stay on one topic. They can
              disagree about the vacation budget without pulling in last
              year&apos;s sister-in-law incident, and they avoid the two
              reliable poison pills: contempt (“you always…”, “you never…”)
              and character attacks. The complaint stays about behavior and
              impact, which leaves both people somewhere to stand.
            </p>
            <p>
              They also tolerate the middle of a conflict. They can hear
              “when you did X, it hurt” without either collapsing into
              self-loathing or counter-attacking to restore balance. If they
              get flooded and need a break, they say so with a return time —
              “I need twenty minutes, then I want to finish this” — instead
              of disappearing and calling it your problem. And afterwards,
              they come back. Repair, not perfect calm, is the signature.
            </p>
            <NoteBox label="Worth remembering">
              <p>
                Secure conflict skills are a floor, not a guarantee. With a
                genuinely hostile or unsafe partner, “communicating well” is
                not the fix — safety is the prerequisite. For patterns of
                contempt and control, see our guides on{" "}
                <Link
                  href="/relationship-advice/conflict-resolution/how-to-resolve-conflict"
                  className="font-semibold text-white underline decoration-white/30 underline-offset-2 hover:text-[#C6A969]"
                >
                  resolving conflict
                </Link>{" "}
                and{" "}
                <Link
                  href="/relationship-advice/red-flags/signs-of-a-toxic-relationship"
                  className="font-semibold text-white underline decoration-white/30 underline-offset-2 hover:text-[#C6A969]"
                >
                  recognizing toxic patterns
                </Link>
                .
              </p>
            </NoteBox>
          </Section>

          <Section id="dating" title="Dating behavior">
            <p>
              Secure daters pace themselves without playing games. They reply
              when they can reply, suggest a second date if they want one, and
              do not manufacture scarcity to seem more valuable. Ambiguity is
              handled with a direct question rather than a surveillance
              operation: “I am enjoying this — are you seeing other people?” is
              asked in week four, not month four.
            </p>
            <p>
              They also do not confuse chemistry with anxiety. A calm,
              interested person can read as “no spark” to someone whose nervous
              system is calibrated to chase — secure daters have usually
              learned that attraction can grow as safety grows, and they give
              good-but-not-thrilling connections a second look. Equally, they
              leave early when values clearly mismatch. Because self-worth does
              not hang on any single outcome, rejection stings without
              becoming a story about being unlovable.
            </p>
          </Section>

          <Section id="long-term" title="In long-term relationships">
            <p>
              Over years, secure partnerships tend to rest on friendship:
              in-jokes, mundane updates, genuine interest in each other&apos;s
              inner lives. They keep having small conversations — the kind
              that prevent surprises — so the big conversations stay
              survivable. Life stress gets faced as a team problem (“how do we
              handle your dad’s illness?”) rather than a contest over who is
              more exhausted.
            </p>
            <p>
              Secure couples also protect two whole individuals. Friendships
              outside the relationship survive, careers get supported, and
              neither person disappears into the role of “partner.” That
              autonomy is not a threat to closeness; it is what keeps
              closeness chosen. When drift happens — and it does — they treat
              it as a signal to reinvest, not as evidence that the love was
              fake.
            </p>
          </Section>

          <Section id="strengths" title="Strengths you bring to a relationship">
            <Bullets
              accent={accent}
              items={[
                "Emotional steadiness that lowers the temperature for both people.",
                "Willingness to name problems early, while they are still small.",
                "Genuine celebration of a partner's wins without scorekeeping.",
                "Repair attempts that work because they are offered without sarcasm.",
                "Space for a partner to be imperfect, struggling, or temporary needier than usual.",
                "Modeling: your habits teach a partner what to expect from love.",
              ]}
            />
          </Section>

          <Section id="challenges" title="Possible challenges (yes, even for secure people)">
            <p>
              The polished version of secure attachment hides a few real weak
              spots. One is underestimating a partner&apos;s wound: “just tell
              me what you need” is sensible advice that lands like a brush-off
              when someone is flooded. Another is the calm-receiver trap —
              because you appear fine, partners may offload their stress onto
              you indefinitely and never ask how you are doing.
            </p>
            <p>
              Secure people can also be slow to name genuine mismatch. Their
              tolerance and benefit of the doubt can become a reason to stay
              in a relationship that simply is not good enough, long after an
              anxious person would have made noise. And there is a subtler
              risk: quietly believing your way of relating is the correct one,
              which can sound like condescension to a partner still learning
              theirs. Security with humility — “this works for me, what works
              for you?” — is the durable version.
            </p>
          </Section>

          <Scenario accent={accent} label="In practice — Priya and Sam">
            <p>
              Priya gets home at 7:30 expecting Sam for a 7:00 dinner they
              planned Sunday. His message arrives at 7:10: train delays, home
              by 8. Her first thought is irritation — legitimate — and her
              second is a flicker of “is this becoming a pattern?”
            </p>
            <p>
              When Sam walks in, she leads with the fact rather than the
              verdict: “I was looking forward to tonight, and waiting hungry
              made me cranky.” He apologizes, explains the week he is having,
              and they make one concrete agreement — a heads-up when a night
              slips, even fifteen minutes out. No trial, no lecture about his
              character, no silent treatment with a scoreboard.
            </p>
            <p>
              The next week, when Priya herself forgets to flag a work overrun,
              she names it first: “I did the thing we talked about — sorry.”
              That symmetry is the secure habit in motion. Both people can be
              clumsy; neither keeps a ledger.
            </p>
          </Scenario>

          <Section id="maintain" title="How to maintain healthy patterns">
            <p>
              Security is maintained the way fitness is: mostly in ordinary
              weeks, not crisis weeks. The habits below are unglamorous and
              they work.
            </p>
            <Bullets
              accent={accent}
              items={[
                <>
                  <strong className="text-white">Keep raising things at 3/10.</strong>{" "}
                  Do not save complaints until they are 8/10. Small, early
                  feedback prevents the resentment compounding that even
                  secure people are not immune to.
                </>,
                <>
                  <strong className="text-white">Schedule connection on purpose.</strong>{" "}
                  Once calendars fill, “we’ll talk when we have time” quietly
                  becomes never. A standing weekly dinner or walk survives
                  busy seasons.
                </>,
                <>
                  <strong className="text-white">Maintain your own life.</strong>{" "}
                  Friends, hobbies, and solitude keep you a person your
                  partner can relate to — and keep your mood from depending on
                  one relationship.
                </>,
                <>
                  <strong className="text-white">Name stress early.</strong>{" "}
                  “I am overextended this month; it is not about us” prevents a
                  bad week from being misread as emotional abandonment.
                </>,
                <>
                  <strong className="text-white">Look deeper when an argument repeats.</strong>{" "}
                  If the same fight returns three times, the surface issue is a
                  stand-in. Move down a level and ask what need keeps going
                  unmet.
                </>,
              ]}
            />
          </Section>

          <Section id="other-styles" title="How secure partners interact with other styles">
            <p>
              <strong className="text-pink-300">With an anxious partner:</strong>{" "}
              consistency does the heavy work. Specific reassurance beats
              vague comfort — “I will call after my meeting at four, as
              promised” — and promises are kept because breaking one costs
              more than it saves. The trap to avoid is treating reassurance
              requests as manipulation; they are usually bids, not tests.
              Answer the bid, and gently encourage self-soothing too, so the
              relationship is not their only regulator.{" "}
              <Link
                href="/attachment-style/anxious"
                className="font-semibold text-white underline decoration-white/30 underline-offset-2 hover:text-pink-300"
              >
                Read the anxious attachment guide
              </Link>
              .
            </p>
            <p>
              <strong className="text-indigo-300">With an avoidant partner:</strong>{" "}
              ask for what you need without indicting their character. “I love
              our weekends; I also need one proper date night a month” lands
              better than “you are emotionally unavailable.” Respect stated
              space — especially when it comes with a return time — while being
              clear that vanishing without warning is not a need, it is a
              problem to solve together.{" "}
              <Link
                href="/attachment-style/avoidant"
                className="font-semibold text-white underline decoration-white/30 underline-offset-2 hover:text-indigo-300"
              >
                Read the avoidant attachment guide
              </Link>
              .
            </p>
            <p>
              <strong className="text-violet-300">With a fearful-avoidant partner:</strong>{" "}
              predictability beats intensity. Say what you will do and do it;
              do not take the hot-cold swings personally, but do name the
              pattern when it hurts. A steady response teaches a skittish
              nervous system what consistent love feels like — without you
              having to perform like a therapist.{" "}
              <Link
                href="/attachment-style/fearful-avoidant"
                className="font-semibold text-white underline decoration-white/30 underline-offset-2 hover:text-violet-300"
              >
                Read the fearful-avoidant attachment guide
              </Link>
              .
            </p>
            <NoteBox label="Boundary worth keeping">
              <p>
                Being the secure one does not make you the project manager of
                your partner&apos;s healing. You can be kind, patient, and
                honest — and still require a relationship that meets you
                halfway. Support is not the same as indefinite emotional
                labor, and secure people sometimes forget that precisely
                because they cope so well.
              </p>
            </NoteBox>
          </Section>

          <Section id="tips" title="Practical relationship tips">
            <Bullets
              accent={accent}
              items={[
                "Lead with the request, not the critique: say what you need before explaining what they did wrong.",
                "Give one clear answer when asked what is wrong — two sentences beat a twenty-minute inspection.",
                "After a fight, schedule the follow-up: “can we revisit this tomorrow evening?” turns repair into a habit.",
                "Offer reassurance specifically — times, plans, follow-through — rather than generic “we’re fine.”",
                "Check your own blind spot out loud: “I might be under-reacting — tell me if this matters more to you.”",
                "Keep one standing ritual per week that is just yours as a couple, phones elsewhere.",
              ]}
            />
          </Section>

          <FaqSection faqs={FAQS} />

          <ClusterNav current="secure" />

          <TestCta styleName="secure patterns" />
        </div>
      </section>
    </div>
  );
}
