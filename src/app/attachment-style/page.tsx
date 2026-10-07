import type { Metadata } from "next";
import Link from "next/link";
import {
  ACCENTS,
  ClusterBreadcrumbs,
  ClusterNav,
  FaqSection,
  GuideHero,
  JsonLd,
  NoteBox,
  Section,
  TestCta,
  STYLE_ENTRIES,
  guideJsonLd,
  type GuideFaq,
} from "./guide-shared";

export const metadata: Metadata = {
  title: "Attachment Styles: The Four Patterns Explained | LoveVerse",
  description:
    "Learn what attachment styles are, how secure, anxious, avoidant and fearful-avoidant patterns show up in relationships, how they can change, and when a test helps.",
  alternates: {
    canonical: "https://www.myloveverse.com/attachment-style",
  },
  openGraph: {
    title: "Attachment Styles Explained | LoveVerse",
    description:
      "A clear overview of the four attachment styles, how they affect relationships, how they can change, and links to each detailed guide.",
    url: "https://www.myloveverse.com/attachment-style",
    type: "website",
    siteName: "LoveVerse",
    images: [
      {
        url: "/og/loveverse-og.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse guide to attachment styles in relationships",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Attachment Styles: The Four Patterns Explained | LoveVerse",
    description:
      "What attachment styles are, how the four patterns show up in relationships, how they can change, and when a test is useful.",
    images: ["/og/loveverse-og.jpg"],
  },
};

const FAQS: GuideFaq[] = [
  {
    q: "Do people have only one attachment style?",
    a: "Most people have a dominant tendency rather than a single fixed style, and the mix can shift with context. You may feel secure with a steady partner and anxious after a string of ambiguous dates. A test estimates your usual pattern; it does not freeze you into one category.",
  },
  {
    q: "Can attachment style change?",
    a: "Yes. Attachment patterns can change through safe relationships, therapy, self-awareness, and repeated experiences of repair. Change is usually gradual: the old alarm may still sound, but you learn to respond to it differently. Patterns can also resurface during periods of heavy stress, which is why the skills are worth maintaining.",
  },
  {
    q: "Which attachment styles are compatible?",
    a: "Any pairing can build a healthy relationship when both people are aware of their habits and willing to repair. Secure behaviors tend to make every pairing easier, because consistency and direct communication lower the temperature for both people. Labels describe tendencies, not compatibility scores.",
  },
  {
    q: "Are attachment styles a mental-health diagnosis?",
    a: "No. Attachment styles are a descriptive framework for common relationship patterns, not a clinical diagnosis. No quiz on the internet can diagnose you or your partner, and these pages are informational and educational rather than a substitute for assessment or care from a qualified professional.",
  },
  {
    q: "Can you be secure in one relationship and anxious in another?",
    a: "Yes, and it is common. Relationships are systems: a partner's consistency, honesty, and follow-through affect how safe the relationship feels, while your own history shapes what you notice. Feeling secure with one person and insecure with another is information about the dynamic, not proof that something is wrong with you.",
  },
  {
    q: "My partner and I have different styles. Should we be worried?",
    a: "Not necessarily. Differences become difficult mainly when they turn into a loop — one person asks for more contact while the other experiences the request as pressure and steps back. Naming the loop, making specific requests, and agreeing on how you reconnect after conflict does more work than matching labels ever will.",
  },
];

export default function AttachmentStyleHubPage() {
  const accent = ACCENTS.hub;
  const schema = guideJsonLd({
    title: "Attachment Styles: The Four Patterns Explained",
    description:
      "A clear overview of the four attachment styles, how they affect relationships, how they can change, and when a test is useful.",
    path: "/attachment-style",
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Attachment Styles" },
    ],
    faqs: FAQS,
  });

  return (
    <div className="relative overflow-hidden bg-[#070B14]">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-[700px] w-[700px] rounded-full bg-amber-600/10 blur-[200px]" />
      <div className="pointer-events-none absolute -top-20 right-0 h-[500px] w-[500px] rounded-full bg-[#C6A969]/10 blur-[180px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-yellow-600/5 blur-[160px]" />

      <JsonLd data={schema} />

      {/* Hero */}
      <section className="relative px-4 pb-12 pt-24 sm:px-6 sm:pt-32 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <ClusterBreadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Attachment Styles" },
            ]}
          />
          <GuideHero
            accent={accent}
            eyebrow="Attachment Styles Explained"
            title="Attachment Styles: The Four Patterns Explained"
            lead="Attachment styles describe common patterns in how people handle closeness, distance, and reassurance. This hub explains the four styles, compares them side by side, and links to a detailed guide for each one."
          />
        </div>
      </section>

      {/* Body */}
      <section className="relative px-4 pb-16 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-4xl space-y-12 sm:space-y-16">
          <Section id="what-are" title="What attachment styles are">
            <p>
              Attachment styles are shorthand for the patterns people tend to
              fall into around closeness, distance, and reassurance in
              relationships. The idea grew out of research on how infants rely
              on caregivers for safety, and researchers later described how
              those early strategies can echo into adult friendships and
              romantic partnerships.
            </p>
            <p>
              In practice, an attachment style describes tendencies, not rules.
              It is a map of your usual instincts — what you reach for when you
              feel close, what you do when you feel threatened, how quickly you
              believe the relationship is okay — not a verdict on who you are.
              Most people recognize pieces of themselves in more than one style,
              and the same person can behave quite differently with a long-term
              partner, a new date, and an old friend.
            </p>
            <NoteBox label="Important">
              <p>
                Attachment styles are not a mental-health diagnosis. There is
                no medical test for them and no lab result. They are a popular
                framework for describing common relationship patterns — useful
                when held lightly, misleading when treated as an identity or a
                label for someone else.
              </p>
            </NoteBox>
          </Section>

          <Section id="four-styles" title="The four commonly discussed styles">
            <p>
              Most adult attachment discussions describe four patterns. Each is
              a different answer to two ordinary questions: how comfortable am
              I with closeness, and how much do I trust that someone will be
              there when I need them? The four styles — secure, anxious,
              avoidant, and fearful-avoidant — each have their own detailed
              guide in this cluster.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {STYLE_ENTRIES.map((style) => (
                <Link
                  key={style.key}
                  href={style.href}
                  className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-all hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.06]"
                >
                  <span className="text-sm font-bold text-white">
                    {style.label} attachment
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">
                    {style.blurb}
                  </p>
                  <span className="mt-3 inline-block text-xs font-semibold text-[#C6A969]">
                    Read the full guide →
                  </span>
                </Link>
              ))}
            </div>
          </Section>

          <Section id="comparison" title="Comparison table">
            <p>
              A practical way to compare the four styles is to look at what
              each one does under pressure, because that is where the patterns
              are most visible:
            </p>
            <div className="overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-white/[0.06] text-white">
                    <th scope="col" className="px-4 py-3 font-bold">
                      Style
                    </th>
                    <th scope="col" className="px-4 py-3 font-bold">
                      Under stress, the instinct is to…
                    </th>
                    <th scope="col" className="px-4 py-3 font-bold">
                      In conflict
                    </th>
                    <th scope="col" className="px-4 py-3 font-bold">
                      Signature strength
                    </th>
                    <th scope="col" className="px-4 py-3 font-bold">
                      Watch-out
                    </th>
                  </tr>
                </thead>
                <tbody className="text-white/65">
                  <tr className="border-t border-white/10">
                    <th scope="row" className="px-4 py-3 text-white">
                      <Link
                        href="/attachment-style/secure"
                        className="hover:text-emerald-300"
                      >
                        Secure
                      </Link>
                    </th>
                    <td className="px-4 py-3">
                      Trust that the relationship can absorb an honest
                      conversation
                    </td>
                    <td className="px-4 py-3">
                      Says what is bothering them, then repairs afterwards
                    </td>
                    <td className="px-4 py-3">
                      Steady, calm, and quick to reconnect
                    </td>
                    <td className="px-4 py-3">
                      May underestimate how loud a partner&apos;s insecurity is
                    </td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <th scope="row" className="px-4 py-3 text-white">
                      <Link
                        href="/attachment-style/anxious"
                        className="hover:text-pink-300"
                      >
                        Anxious
                      </Link>
                    </th>
                    <td className="px-4 py-3">
                      Move closer — ask, check, seek reassurance, protest
                    </td>
                    <td className="px-4 py-3">
                      Wants resolution now and escalates when it feels
                      unresolved
                    </td>
                    <td className="px-4 py-3">
                      Attentive, expressive, and devoted
                    </td>
                    <td className="px-4 py-3">
                      Treats relief as resolution, so the alarm re-fires later
                    </td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <th scope="row" className="px-4 py-3 text-white">
                      <Link
                        href="/attachment-style/avoidant"
                        className="hover:text-indigo-300"
                      >
                        Avoidant
                      </Link>
                    </th>
                    <td className="px-4 py-3">
                      Pull back, go quiet, get busy, handle it privately
                    </td>
                    <td className="px-4 py-3">
                      Needs a pause before talking it through
                    </td>
                    <td className="px-4 py-3">
                      Calm under pressure and self-sufficient
                    </td>
                    <td className="px-4 py-3">
                      Needs go unvoiced until they build into resentment
                    </td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <th scope="row" className="px-4 py-3 text-white">
                      <Link
                        href="/attachment-style/fearful-avoidant"
                        className="hover:text-violet-300"
                      >
                        Fearful-avoidant
                      </Link>
                    </th>
                    <td className="px-4 py-3">
                      Swing between pursuit and exit, often quickly
                    </td>
                    <td className="px-4 py-3">
                      Escalates emotionally, then shuts down
                    </td>
                    <td className="px-4 py-3">
                      Perceptive, deep, and adaptable
                    </td>
                    <td className="px-4 py-3">
                      Push-pull keeps both partners off balance
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-white/50">
              Read the table as tendencies under pressure, not fixed traits. A
              secure person can get reactive after a brutal week; an anxious
              person can respond with unusual calm to a partner they trust, on
              a night they slept well.
            </p>
          </Section>

          <Section id="style-summaries" title="The four styles at a glance">
            <p>
              <strong className="text-emerald-300">Secure.</strong> Secure
              patterns are mainly about expectation: secure people tend to
              assume the relationship can handle an honest conversation, and
              that asking for reassurance once is normal rather than shameful.
              They can be unhappy without catastrophizing, and they repair after
              arguments instead of keeping score. They feel things too — they
              simply recover and return.{" "}
              <Link
                href="/attachment-style/secure"
                className="font-semibold text-white underline decoration-white/30 underline-offset-2 hover:text-emerald-300"
              >
                Read the secure attachment guide
              </Link>
              .
            </p>
            <p>
              <strong className="text-pink-300">Anxious.</strong> Anxious
              patterns run on a sensitive alarm system. Distance, delay, or an
              odd tone can read as a threat, and the instinct is to check, ask,
              or protest until the connection feels solid again. Anxious partners
              are often deeply attentive and quick to want repair — the
              difficulty is that reassurance helps only briefly, so the alarm
              re-fires.{" "}
              <Link
                href="/attachment-style/anxious"
                className="font-semibold text-white underline decoration-white/30 underline-offset-2 hover:text-pink-300"
              >
                Read the anxious attachment guide
              </Link>
              .
            </p>
            <p>
              <strong className="text-indigo-300">Avoidant.</strong> Avoidant
              patterns treat space as safety. When things get intense, the
              instinct is to downshift: keep busy, keep conversations
              practical, and handle feelings privately. Avoidant people are
              often calm, dependable, and genuinely caring — the strain appears
              when partners cannot tell whether the distance is a need or a
              verdict, because the need usually goes unannounced.{" "}
              <Link
                href="/attachment-style/avoidant"
                className="font-semibold text-white underline decoration-white/30 underline-offset-2 hover:text-indigo-300"
              >
                Read the avoidant attachment guide
              </Link>
              .
            </p>
            <p>
              <strong className="text-violet-300">Fearful-avoidant.</strong>{" "}
              Fearful-avoidant patterns carry two alarms at once: a pull toward
              closeness and an equally loud fear of it. The result is often a
              push-pull rhythm — approach, then retreat — especially once a
              relationship starts to matter. These partners are frequently
              perceptive and intensely feeling; the work is building enough
              consistency that both alarms can quiet down.{" "}
              <Link
                href="/attachment-style/fearful-avoidant"
                className="font-semibold text-white underline decoration-white/30 underline-offset-2 hover:text-violet-300"
              >
                Read the fearful-avoidant attachment guide
              </Link>
              .
            </p>
          </Section>

          <Section
            id="relationships"
            title="How attachment patterns can affect relationships"
          >
            <p>
              Attachment patterns are most visible under stress, and they show
              up in ordinary moments: how long a delayed text feels alarming,
              who brings up the difficult topic first, what happens in the last
              ten minutes of an argument, and whether both people believe the
              repair actually happened.
            </p>
            <p>
              The best-known example is the pursue-withdraw loop. One partner
              asks for more contact or reassurance; the other experiences the
              request as pressure and steps back. The stepping back confirms
              the first partner&apos;s fear, so they ask harder — which confirms
              the second partner&apos;s sense that closeness is pressure. Neither
              person is the villain; the loop is the problem. Naming it as a
              shared pattern, rather than a character flaw in one of you, is
              usually the first thing that loosens it.
            </p>
            <p>
              Patterns also shape how people interpret neutral events. A short
              reply can be read as punishment or as a busy afternoon, depending
              on the lens each person brings. And style affects repair: who
              reaches out first, how quickly, and with what — a text, an act of
              service, or a carefully rehearsed conversation. Awareness matters
              more than category here. Two self-aware, communicative partners
              of any combination can build something durable; what wears
              relationships down is an unbroken, unnamed pattern. Our guides on{" "}
              <Link
                href="/relationship-advice/communication/how-to-communicate-better-in-a-relationship"
                className="font-semibold text-white underline decoration-white/30 underline-offset-2 hover:text-[#C6A969]"
              >
                communicating better in a relationship
              </Link>{" "}
              and{" "}
              <Link
                href="/relationship-advice/trust/how-to-deal-with-jealousy-in-a-relationship"
                className="font-semibold text-white underline decoration-white/30 underline-offset-2 hover:text-[#C6A969]"
              >
                dealing with jealousy
              </Link>{" "}
              go deeper on the skills that sit underneath attachment differences.
            </p>
          </Section>

          <Section id="change" title="Can attachment patterns change?">
            <p>
              Often, yes — with time, honest reflection, and repeated
              experience. People who grew up with unpredictable comfort can
              build what researchers describe as earned security: steadier
              patterns developed through consistent relationships, self-work,
              therapy or coaching, and the practice of pausing before an old
              reaction takes over.
            </p>
            <p>
              Change is usually incremental rather than dramatic. The alarm
              still goes off — a partner&apos;s quiet evening still registers as a
              flicker — but the response becomes a choice: ask once instead of
              five times, request a pause with a return time instead of
              vanishing, name the fear instead of testing the partner. Old
              patterns also tend to resurface under heavy stress — a new baby,
              an illness, a job loss — which is why these skills are worth
              maintaining even when things are calm. If you want a starting
              point for the inner work, our guide on{" "}
              <Link
                href="/relationship-advice/self-love/self-love-in-relationships"
                className="font-semibold text-white underline decoration-white/30 underline-offset-2 hover:text-[#C6A969]"
              >
                self-love in relationships
              </Link>{" "}
              covers how to keep your own needs in the picture while you
              change.
            </p>
          </Section>

          <Section id="test-useful" title="When a test is useful">
            <p>
              A well-scoped attachment style test is useful in three specific
              situations. First, it gives you vocabulary: it is easier to say
              “my alarm goes off when plans change without notice” than to
              argue from a general feeling of unease. Second, it is a reasonable
              conversation opener with a partner — not as a verdict, but as a
              way to compare instincts, so you can laugh about the mismatch
              between “I wanted to talk it out tonight” and “I needed an hour
              alone.” Third, it is a checklist for self-observation: pick one
              tendency from your result and notice how often it actually shows
              up in a normal week.
            </p>
            <p>
              Treat the outcome as a snapshot, not a score. A five-minute quiz
              cannot capture your history, your current relationship, or the
              worst week of your year — it can only point at where to look.{" "}
              <Link
                href="/attachment-style-test"
                className="font-semibold text-white underline decoration-white/30 underline-offset-2 hover:text-[#C6A969]"
              >
                Take the free attachment style test
              </Link>{" "}
              when you want that starting point, then read the matching guide
              below.
            </p>
          </Section>

          <Section id="limitations" title="Important limitations">
            <p>
              This cluster has boundaries worth stating plainly. Attachment
              styles are not a clinical diagnosis, and no online quiz replaces
              an assessment by a qualified professional. We do not quote
              population percentages, because figures vary widely by study and
              by how styles are measured, and repeating a single number would
              imply a precision the research does not support. Nor do we claim
              that a particular childhood guarantee a particular adult style —
              correlations exist, but people with similar origins end up in
              different places, and people with difficult origins sometimes
              become steady, secure partners.
            </p>
            <p>
              Style also does not predict the fate of a relationship. Deterministic
              claims — “avoidants never love,” “anxious people are too much” —
              are stereotypes that flatten real individuals into a label, and
              they are exactly the kind of thinking this framework is meant to
              reduce. If a relationship is unsafe, or if anxiety or numbness is
              affecting your daily life, that is a conversation for a
              professional, not a category on a quiz.
            </p>
          </Section>

          <FaqSection faqs={FAQS} />

          <ClusterNav current="hub" />

          <TestCta />
        </div>
      </section>
    </div>
  );
}
