import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Shared, server-rendered building blocks for the attachment-style content
 * cluster (/attachment-style hub + four style guides + test).
 *
 * Everything here is a Server Component: no client hooks, no framer-motion.
 * The cluster is editorial/SEO content, so it ships as static HTML.
 */

export const ATTACHMENT_SITE_URL = "https://www.myloveverse.com";

export type AccentKey = "hub" | "secure" | "anxious" | "avoidant" | "fearful";

export interface Accent {
  text: string;
  bg: string;
  border: string;
  chip: string;
  glowA: string;
  glowB: string;
}

/* Full class strings (literal, so Tailwind picks them up at build time). */
export const ACCENTS: Record<AccentKey, Accent> = {
  hub: {
    text: "text-[#C6A969]",
    bg: "bg-[#C6A969]",
    border: "border-[#C6A969]/30",
    chip: "bg-[#C6A969]/10",
    glowA: "bg-amber-500/10",
    glowB: "bg-yellow-500/5",
  },
  secure: {
    text: "text-emerald-300",
    bg: "bg-emerald-400",
    border: "border-emerald-400/30",
    chip: "bg-emerald-400/10",
    glowA: "bg-emerald-600/10",
    glowB: "bg-teal-600/5",
  },
  anxious: {
    text: "text-pink-300",
    bg: "bg-pink-400",
    border: "border-pink-400/30",
    chip: "bg-pink-400/10",
    glowA: "bg-pink-600/10",
    glowB: "bg-rose-600/5",
  },
  avoidant: {
    text: "text-indigo-300",
    bg: "bg-indigo-400",
    border: "border-indigo-400/30",
    chip: "bg-indigo-400/10",
    glowA: "bg-indigo-600/10",
    glowB: "bg-blue-600/5",
  },
  fearful: {
    text: "text-violet-300",
    bg: "bg-violet-400",
    border: "border-violet-400/30",
    chip: "bg-violet-400/10",
    glowA: "bg-violet-600/10",
    glowB: "bg-fuchsia-600/5",
  },
};

export interface StyleEntry {
  key: AccentKey;
  label: string;
  href: string;
  blurb: string;
}

export const STYLE_ENTRIES: StyleEntry[] = [
  {
    key: "secure",
    label: "Secure",
    href: "/attachment-style/secure",
    blurb: "Comfort with closeness and independence, and repair after conflict.",
  },
  {
    key: "anxious",
    label: "Anxious",
    href: "/attachment-style/anxious",
    blurb: "A strong alarm for distance and a hunger for reassurance.",
  },
  {
    key: "avoidant",
    label: "Avoidant",
    href: "/attachment-style/avoidant",
    blurb: "Self-reliance first, with closeness taken in measured doses.",
  },
  {
    key: "fearful",
    label: "Fearful-avoidant",
    href: "/attachment-style/fearful-avoidant",
    blurb: "Wanting closeness and fearing it at the same time.",
  },
];

/* ------------------------------------------------------------------ */
/* Structured data                                                     */
/* ------------------------------------------------------------------ */

const EDITORIAL_ORG = {
  "@type": "Organization",
  name: "LoveVerse Editorial Team",
  url: `${ATTACHMENT_SITE_URL}/about`,
  description:
    "The LoveVerse Editorial Team researches, writes, and reviews relationship guidance that is informational and educational, not a substitute for professional counseling.",
} as const;

export interface GuideFaq {
  q: string;
  a: string;
}

export interface GuideBreadcrumb {
  label: string;
  href?: string;
}

/**
 * Article + BreadcrumbList (+ FAQPage when FAQs exist) schema for the
 * attachment-style cluster. Author is the honest Organization attribution
 * used across the site; no dates are emitted because none are verified.
 */
export function guideJsonLd(input: {
  title: string;
  description: string;
  path: string;
  breadcrumb: GuideBreadcrumb[];
  faqs?: GuideFaq[];
}): object[] {
  const url = `${ATTACHMENT_SITE_URL}${input.path}`;
  const schemas: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: input.title,
      description: input.description,
      url,
      inLanguage: "en-US",
      isAccessibleForFree: true,
      author: EDITORIAL_ORG,
      publisher: {
        "@type": "Organization",
        name: "LoveVerse",
        url: ATTACHMENT_SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${ATTACHMENT_SITE_URL}/logo.png`,
        },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: input.breadcrumb.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.label,
        ...(item.href ? { item: `${ATTACHMENT_SITE_URL}${item.href}` } : {}),
      })),
    },
  ];

  if (input.faqs && input.faqs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: input.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    });
  }

  return schemas;
}

export function JsonLd({ data }: { data: object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Page chrome                                                         */
/* ------------------------------------------------------------------ */

export function ClusterBreadcrumbs({ items }: { items: GuideBreadcrumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8 sm:mb-10">
      <ol className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs sm:text-sm">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-2">
            {item.href ? (
              <Link
                href={item.href}
                className="text-white/45 transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-white/75">
                {item.label}
              </span>
            )}
            {index < items.length - 1 && (
              <span aria-hidden="true" className="text-white/20">
                /
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function GuideHero({
  accent,
  eyebrow,
  title,
  lead,
}: {
  accent: Accent;
  eyebrow: string;
  title: string;
  lead: string;
}) {
  return (
    <header className="mx-auto max-w-4xl text-center">
      <span
        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs sm:text-sm font-black uppercase tracking-[0.16em] ${accent.border} ${accent.chip} ${accent.text}`}
      >
        {eyebrow}
      </span>
      <h1 className="mt-6 font-['Playfair_Display',_Georgia,_serif] text-[34px] leading-[1.1] tracking-[-1px] text-white sm:text-5xl lg:text-6xl">
        {title}
      </h1>
      <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-white/65 sm:text-lg">
        {lead}
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-white/45 sm:text-sm">
        <span>
          Written and reviewed by the{" "}
          <Link
            href="/authors/loveverse-editorial-team"
            className="text-white/70 underline decoration-white/25 underline-offset-2 transition-colors hover:text-white"
          >
            LoveVerse Editorial Team
          </Link>
        </span>
        <span aria-hidden="true" className="hidden sm:inline">
          •
        </span>
        <span>Informational and educational — not a diagnosis.</span>
      </div>
    </header>
  );
}

export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="mb-4 flex items-center gap-3 font-['Playfair_Display',_Georgia,_serif] text-2xl text-white sm:text-3xl">
        <span
          aria-hidden="true"
          className="h-6 w-1.5 shrink-0 rounded-full bg-gradient-to-b from-rose-400 to-purple-400"
        />
        {title}
      </h2>
      <div className="space-y-4 text-[15px] leading-relaxed text-white/65 sm:text-base">
        {children}
      </div>
    </section>
  );
}

export function Bullets({
  items,
  accent,
}: {
  items: ReactNode[];
  accent: Accent;
}) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, index) => (
        <li key={index} className="flex gap-3">
          <span
            aria-hidden="true"
            className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${accent.bg}`}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Scenario({
  label,
  accent,
  children,
}: {
  label: string;
  accent: Accent;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6">
      <p
        className={`mb-3 text-xs font-black uppercase tracking-[0.18em] ${accent.text}`}
      >
        {label}
      </p>
      <div className="space-y-3 text-[15px] leading-relaxed text-white/70">
        {children}
      </div>
    </div>
  );
}

export function NoteBox({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-amber-300/20 bg-amber-300/[0.05] p-5 sm:p-6">
      <p className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-amber-300">
        {label}
      </p>
      <div className="space-y-2 text-[15px] leading-relaxed text-white/70">
        {children}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export function FaqSection({ faqs }: { faqs: GuideFaq[] }) {
  return (
    <section id="faq" className="scroll-mt-28">
      <h2 className="mb-5 flex items-center gap-3 font-['Playfair_Display',_Georgia,_serif] text-2xl text-white sm:text-3xl">
        <span
          aria-hidden="true"
          className="h-6 w-1.5 shrink-0 rounded-full bg-gradient-to-b from-rose-400 to-purple-400"
        />
        Frequently asked questions
      </h2>
      <dl className="space-y-4">
        {faqs.map((faq) => (
          <div
            key={faq.q}
            className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6"
          >
            <dt className="mb-2 text-[15px] font-semibold text-white sm:text-base">
              {faq.q}
            </dt>
            <dd className="text-[15px] leading-relaxed text-white/65">
              {faq.a}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Cluster navigation                                                  */
/* ------------------------------------------------------------------ */

/** Hub + the other style guides + test — every guide links to all of these. */
export function ClusterNav({ current }: { current: AccentKey }) {
  const others = STYLE_ENTRIES.filter((style) => style.key !== current);
  const showHub = current !== "hub";

  return (
    <section aria-labelledby="cluster-links-title">
      <h2
        id="cluster-links-title"
        className="mb-5 flex items-center gap-3 font-['Playfair_Display',_Georgia,_serif] text-2xl text-white sm:text-3xl"
      >
        <span
          aria-hidden="true"
          className="h-6 w-1.5 shrink-0 rounded-full bg-gradient-to-b from-rose-400 to-purple-400"
        />
        Keep exploring attachment styles
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {showHub && (
          <Link
            href="/attachment-style"
            className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-all hover:-translate-y-0.5 hover:border-[#C6A969]/40 hover:bg-white/[0.06]"
          >
            <span className="text-sm font-bold text-[#C6A969]">
              Attachment Styles Hub
            </span>
            <p className="mt-2 text-sm leading-relaxed text-white/55">
              Start with the overview: the four styles, compared side by side.
            </p>
          </Link>
        )}
        {others.map((style) => (
          <Link
            key={style.key}
            href={style.href}
            className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-all hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.06]"
          >
            <span className="text-sm font-bold text-white group-hover:text-white/90">
              {style.label} attachment
            </span>
            <p className="mt-2 text-sm leading-relaxed text-white/55">
              {style.blurb}
            </p>
          </Link>
        ))}
      </div>
      <p className="mt-4 text-sm text-white/50">
        Or check where you land today with the{" "}
        <Link
          href="/attachment-style-test"
          className="text-white/75 underline decoration-white/25 underline-offset-2 transition-colors hover:text-white"
        >
          free attachment style test
        </Link>
        .
      </p>
    </section>
  );
}

export function TestCta({ styleName }: { styleName?: string }) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-8 text-center sm:p-12">
      <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[#C6A969]/10 blur-[100px]" />
      <div className="relative z-10 mx-auto max-w-2xl">
        <h2 className="font-['Playfair_Display',_Georgia,_serif] text-2xl text-white sm:text-3xl">
          Curious where {styleName ?? "your patterns"} fit today?
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-white/60 sm:text-base">
          The free attachment style test asks 24 short questions and shows how
          secure, anxious, avoidant, and fearful-avoidant tendencies show up for
          you. Results are for self-reflection — informational, not a diagnosis.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/attachment-style-test"
            className="rounded-full bg-gradient-to-r from-[#C6A969] to-[#D8B87C] px-7 py-3 text-sm font-black text-[#0F172A] transition-transform hover:scale-105 sm:text-base"
          >
            Take the free test
          </Link>
          <Link
            href="/attachment-style"
            className="rounded-full border-2 border-white/25 px-7 py-3 text-sm font-black text-white transition-all hover:bg-white/10 sm:text-base"
          >
            Back to the hub
          </Link>
        </div>
      </div>
    </section>
  );
}




