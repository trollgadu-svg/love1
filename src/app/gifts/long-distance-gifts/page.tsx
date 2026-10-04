import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

const pageUrl = "https://www.myloveverse.com/gifts/long-distance-gifts";
const siteName = "LoveVerse";
const title = "25 Best Long Distance Relationship Gifts for Couples (2026)";
const description =
  "25 romantic, personalized and budget-friendly long distance relationship gifts for girlfriends and boyfriends, from $6 / ₹500. Prices for US and India.";
const updated = "2026-10-02";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    "long distance relationship gifts",
    "long distance gifts for boyfriend",
    "long distance gifts for girlfriend",
    "LDR gifts",
    "gifts for couples apart",
  ],
  alternates: { canonical: pageUrl },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: {
    title,
    description,
    url: pageUrl,
    siteName,
    locale: "en_US",
    type: "article",
    modifiedTime: updated,
  },
  twitter: { card: "summary_large_image", title, description },
};

type Gift = { n: string; d: string; b: string; c: string; p: string; href?: string; img?: string; w?: number; h?: number };

const GIFTS: Gift[] = [
  { n: "Long Distance Touch Lamp", c: "Connection", p: "Daily connection", b: "$25–$60 / ₹2,000–₹5,000", d: "One person taps, the other sees the glow from home. A small daily ritual that creates a feeling of presence." },
  { n: "Custom Photo Album", c: "Memories", p: "Shared memories", b: "$6–$25 / ₹500–₹2,000", d: "A physical story of your relationship. Mix trips, ordinary moments and short captions so it feels personal." },
  { n: "Love Letter Collection", c: "Romantic", p: "Romantic connection", b: "Under $6 / ₹500", d: "Write letters for moments like 'when you miss me' or 'our next anniversary'. Cheap, and deeply personal." },
  { n: "TOTWOO Smart Couple Bracelets", c: "Connection", p: "Daily connection", b: "See current price", d: "Smart couple bracelets designed to help two people feel connected while apart. A wearable reminder that goes through the day with them.", href: "https://totwooglobal.sjv.io/c/7773706/4002063/55243", img: "https://a.impactradius-go.com/display-ad/55243-4002063", w: 1080, h: 1350 },
  { n: "TOTWOO Tree of Life AI Smart Locket", c: "Memories", p: "Sentimental partners", b: "See current price", d: "A smart locket built around photos, short videos and personal messages, so favorite memories travel with them.", href: "https://totwooglobal.sjv.io/c/7773706/4041310/55243", img: "/affilated/digitallocket.webp" },
  { n: "TOTWOO Candy Original / Candy Wave", c: "Romantic", p: "Everyday wear", b: "See current price", d: "A lighter, everyday TOTWOO style for couples who want a small reminder of each other. Use code IM12 for an extra 12% off.", href: "https://totwooglobal.sjv.io/c/7773706/4021916/55243", img: "/affilated/candywave.webp" },
  { n: "Surprise Care Package", c: "Surprise", p: "Unexpected surprises", b: "$12–$35 / ₹1,000–₹3,000", d: "Favorite snacks, small comforts, printed photos, a handwritten note and one inside-joke object." },
  { n: "Star Map", c: "Memories", p: "Anniversaries", b: "$18–$50 / ₹1,500–₹4,000", d: "The night sky from the date you met or became official, with a short caption on why it matters." },
  { n: "Digital Picture Frame", c: "Memories", p: "Photo lovers", b: "$35–$95 / ₹3,000–₹8,000", d: "Keeps new memories visible at home. Great for couples who take lots of photos together." },
  { n: "Couple Journal", c: "Romantic", p: "Couples who write", b: "$6–$18 / ₹500–₹1,500", d: "One journal, two voices: shared prompts, plans, memories and letters passed back and forth." },
  { n: "Voice Message Keepsake", c: "Connection", p: "Emotional connection", b: "$6–$35 / ₹500–₹3,000", d: "A recorded message, story or memory they can replay whenever they miss you." },
  { n: "Countdown Calendar", c: "Experience", p: "Awaiting a reunion", b: "$4–$18 / ₹300–₹1,500", d: "Turns waiting into anticipation. Hide tiny notes or mini plans behind each day." },
  { n: "Personalized Wallet Card", c: "Romantic", p: "Small sentimental gifts", b: "Under $6 / ₹500", d: "A slim card with a message, date, coordinates or inside joke. Easy to carry, easy to keep." },
  { n: "Movie Night Gift Box", c: "Experience", p: "Virtual date nights", b: "$6–$30 / ₹500–₹2,500", d: "Matching snacks, a movie pick, a playlist and a note sent to both homes so the date feels shared." },
  { n: "Personalized Blanket", c: "Romantic", p: "Comfort gifts", b: "$18–$50 / ₹1,500–₹4,000", d: "Cozy on its own, meaningful with a photo, date or phrase from your relationship." },
  { n: "Matching Hoodies", c: "Romantic", p: "Cozy couples", b: "$18–$40 / ₹1,500–₹3,500", d: "Casual, practical and perfect for video calls. Choose pieces they would genuinely wear." },
  { n: "Future Travel Map", c: "Experience", p: "Future planning", b: "$6–$25 / ₹500–₹2,000", d: "Mark places you want to visit together and note what you will do there." },
  { n: "Surprise Snack Box", c: "Surprise", p: "Food lovers", b: "$6–$30 / ₹500–₹2,500", d: "Sweets, tea, coffee or comfort food. Best when it includes things they have said they miss." },
  { n: "Coordinates Jewelry", c: "Romantic", p: "Sentimental partners", b: "$25–$60 / ₹2,000–₹5,000", d: "Engrave where you met, had your first date or will reunite. A small piece with a specific story." },
  { n: "Custom Couple Portrait", c: "Memories", p: "Personalized decor", b: "$12–$70 / ₹1,000–₹6,000", d: "Turn a favorite photo into an illustration that preserves one particular moment." },
  { n: "Experience Voucher", c: "Experience", p: "Experience-focused couples", b: "$12–$70 / ₹1,000–₹6,000", d: "An activity to enjoy now or save for your next visit. Experiences often outlast objects." },
  { n: "Future Date Jar", c: "Experience", p: "Date-night planning", b: "Under $12 / ₹1,000", d: "Fill a jar with date ideas, places, foods and small challenges. Pick one whenever you need inspiration." },
  { n: "Virtual Cooking Class", c: "Experience", p: "Shared experiences", b: "$12–$60 / ₹1,000–₹5,000", d: "Book the same class or cook one recipe together on video. A clear start, activity and shared result." },
  { n: "Memory Box", c: "Memories", p: "Sentimental partners", b: "$6–$35 / ₹500–₹3,000", d: "Tickets, notes, photos and souvenirs collected into a physical archive of your relationship." },
  { n: "Personalized Playlist", c: "Connection", p: "Music lovers", b: "Free–$6 / Free–₹500", d: "Songs from first dates, trips and jokes, each with a short note on why it is there." },
];

const QUICK_PICKS = [
  ["Best overall", "#gift-1"],
  ["Best under $6", "#gift-3"],
  ["Best surprise", "#gift-7"],
  ["Best for anniversaries", "#gift-8"],
  ["Best virtual date", "#gift-14"],
];

const GRID_GIFTS = GIFTS.map((gift, index) => ({ gift, number: index + 1, sourceNumber: index + 1 }));
const GIFT_ENTRY_BY_NAME = new Map(GRID_GIFTS.map((entry) => [entry.gift.n, entry] as const));

const GIFT_CHAPTERS = [
  {
    label: "For feeling close",
    title: "Small reminders. A little less distance.",
    intro: "For the everyday moments when you want to feel part of each other’s lives, even from far away.",
    gifts: ["Long Distance Touch Lamp", "TOTWOO Smart Couple Bracelets", "Voice Message Keepsake", "Personalized Wallet Card", "Couple Journal", "Personalized Playlist", "TOTWOO Candy Original / Candy Wave"],
  },
  {
    label: "For the memories",
    title: "Keep your favorite moments close.",
    intro: "Turn a place, a date, a photograph or a shared story into something you can return to whenever you miss each other.",
    gifts: ["Custom Photo Album", "TOTWOO Tree of Life AI Smart Locket", "Star Map", "Digital Picture Frame", "Coordinates Jewelry", "Custom Couple Portrait", "Memory Box"],
  },
  {
    label: "For the sweet surprises",
    title: "A little unexpected joy, delivered.",
    intro: "Thoughtful parcels and personal gestures make an ordinary day feel like it was chosen just for them.",
    gifts: ["Love Letter Collection", "Surprise Care Package", "Surprise Snack Box", "Movie Night Gift Box", "Personalized Blanket", "Matching Hoodies"],
  },
  {
    label: "For your next date",
    title: "Make the next moment yours.",
    intro: "Give the two of you something to look forward to, plan together or experience at the same time.",
    gifts: ["Countdown Calendar", "Future Travel Map", "Experience Voucher", "Future Date Jar", "Virtual Cooking Class"],
  },
] as const;

const BUDGETS = [
  ["Under $6 / ₹500", "Letters, playlists, wallet cards"],
  ["$6–$18 / ₹500–₹1,500", "Journals, countdowns, date jars, puzzles"],
  ["$18–$35 / ₹1,500–₹3,000", "Care packages, hoodies, blankets, star maps"],
  ["$35–$60 / ₹3,000–₹5,000", "Wearables, touch lamps, premium personalized gifts"],
  ["$60+ / ₹5,000+", "Digital frames, portraits and premium experiences"],
];

const FAQS = [
  { q: "What is a good gift for a long distance relationship?", a: "Choose something that creates presence, preserves a memory, or gives you both an activity to share. Touch-based gifts, personalized keepsakes, care packages and planned virtual dates are good starting points." },
  { q: "What can I send my long distance girlfriend?", a: "Consider a custom photo album, love letter collection, personalized jewelry, care package or a small surprise built around something she already enjoys." },
  { q: "What can I send my long distance boyfriend?", a: "Personalized wallet cards, favorite snacks, matching accessories, a photo keepsake, gaming or experience gifts, and a handwritten message all work well." },
  { q: "What should I put in a long distance care package?", a: "A few favorite snacks, a handwritten note, printed photos, one small useful item and one relationship-specific keepsake. Skip generic filler." },
  { q: "Are personalized gifts better for long distance couples?", a: "Usually, yes, because they tie the gift to a shared memory, date, place or inside joke. It only works if the personalization is relevant to the recipient." },
  { q: "How can I make a long distance gift more romantic?", a: "Pair it with a personal message and a shared moment: schedule a video call for when they open it, add a playlist or letter, or plan a date around it." },
];

const RELATED = [
  ["/gifts/personalized-romantic-gifts", "Personalized romantic gifts"],
  ["/gifts/gifts-for-girlfriend", "Gifts for girlfriend"],
  ["/gifts/gifts-for-boyfriend", "Gifts for boyfriend"],
  ["/gifts/experience-gifts-for-couples", "Experience gifts for couples"],
  ["/gifts/romantic-surprise-box-ideas", "Romantic surprise box ideas"],
  ["/gifts/anniversary-gifts", "Anniversary gifts"],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      dateModified: updated,
      inLanguage: "en",
      isPartOf: { "@type": "WebSite", name: siteName, url: "https://www.myloveverse.com" },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" },
        { "@type": "ListItem", position: 2, name: "Gifts", item: "https://www.myloveverse.com/gifts" },
        { "@type": "ListItem", position: 3, name: "Long distance gifts", item: pageUrl },
      ],
    },
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      headline: title,
      description,
      dateModified: updated,
      mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
      author: { "@type": "Organization", name: siteName },
      publisher: { "@type": "Organization", name: siteName },
    },
    {
      "@type": "ItemList",
      name: "25 long distance relationship gift ideas",
      numberOfItems: GIFTS.length,
      itemListElement: GIFTS.map((gift, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: gift.n,
        url: `${pageUrl}#gift-${GRID_GIFTS[index]?.sourceNumber}`,
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ],
};

const css = `
.lv-defer{content-visibility:auto;contain-intrinsic-size:auto 900px}
.lv-scroll{scrollbar-width:none}.lv-scroll::-webkit-scrollbar{display:none}
@keyframes lv-faq-open{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}
details[open] .lv-faq-answer{animation:lv-faq-open .18s ease-out}
@keyframes lv-editorial-in{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
.lv-reveal{animation:lv-editorial-in .7s ease both}
.lv-wrap-paper{background-color:#f4e8dd;background-image:repeating-linear-gradient(135deg,rgba(255,255,255,.22) 0,rgba(255,255,255,.22) 1px,transparent 1px,transparent 14px)}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.lv-reveal{animation:none}details[open] .lv-faq-answer{animation:none}}
`;

function Heading({ kicker, children, sub, light = false }: { kicker: string; children: ReactNode; sub?: string; light?: boolean }) {
  return (
    <div className="max-w-2xl">
      <p className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${light ? "text-[#e9c6c5]" : "text-[#a34d69]"}`}>{kicker}</p>
      <h2 className={`mt-3 font-serif text-3xl leading-[1.08] sm:text-4xl lg:text-5xl ${light ? "text-white" : "text-[#311b29]"}`}>{children}</h2>
      {sub && <p className={`mt-4 max-w-xl text-[15px] leading-7 ${light ? "text-white/75" : "text-[#6d5b61]"}`}>{sub}</p>}
    </div>
  );
}

function Price({ value, dark = false }: { value: string; dark?: boolean }) {
  const [usd, inr] = value.split(" / ");
  return <p className="shrink-0 text-right leading-tight"><span className={`block text-sm font-semibold ${dark ? "text-white" : "text-[#493541]"}`}>{usd}</span>{inr && <span className={`mt-1 block text-xs ${dark ? "text-white/70" : "text-[#786b70]"}`}>{inr}</span>}</p>;
}

type GiftEntry = (typeof GRID_GIFTS)[number];

function GiftImage({ gift, priority = false, cover = false }: { gift: Gift; priority?: boolean; cover?: boolean }) {
  if (!gift.href || !gift.img) return null;
  return (
    <Image
      src={gift.img}
      alt={gift.n}
      width={gift.w ?? 600}
      height={gift.h ?? 600}
      sizes={priority ? "(max-width: 639px) 92vw, (max-width: 1023px) 70vw, 42vw" : "(max-width: 639px) 100vw, 144px"}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      className={`h-full w-full ${cover ? "object-cover" : "object-contain p-2"}`}
    />
  );
}

function GiftInformation({ entry, titleSize = "text-2xl sm:text-3xl", dark = false }: { entry: GiftEntry; titleSize?: string; dark?: boolean }) {
  const { gift, number } = entry;
  return (
    <>
      <div className={`flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.16em] ${dark ? "text-white/70" : "text-[#9c6876]"}`}><span>{String(number).padStart(2, "0")}</span><span aria-hidden="true" className={`h-px w-8 ${dark ? "bg-white/40" : "bg-[#c7a58d]"}`} /><span>{gift.c}</span></div>
      <h3 className={`mt-2 w-full max-w-xl whitespace-normal break-words font-serif leading-snug [overflow-wrap:anywhere] ${dark ? "text-white" : "text-[#311b29]"} ${titleSize}`}>{gift.n}</h3>
      <p className={`mt-2 max-w-xl text-[14px] leading-7 sm:text-[15px] ${dark ? "text-white/80" : "text-[#65545b]"}`}>{gift.d}</p>
      <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3"><p className={`text-xs ${dark ? "text-white/70" : "text-[#75656a]"}`}>Best for <span className={dark ? "font-medium text-white" : "font-medium text-[#493541]"}>{gift.p.toLowerCase()}</span></p><Price value={gift.b} dark={dark} /></div>
      {gift.href && <div className="mt-5"><a href={gift.href} target="_blank" rel="sponsored noopener noreferrer" className={`group/link inline-flex min-h-11 items-center gap-3 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a34d69] ${dark ? "text-white underline decoration-white/50 underline-offset-4" : "text-[#71354d]"}`}>Shop the gift <span aria-hidden="true" className="transition-transform group-hover/link:translate-x-1">&#8594;</span></a><p className={`mt-1 text-[11px] ${dark ? "text-white/60" : "text-[#8c8289]"}`}>Affiliate link</p></div>}
    </>
  );
}

function GiftList({ entries }: { entries: GiftEntry[] }) {
  return (
    <ol className="divide-y divide-[#eadcda] border-y border-[#eadcda]">
      {entries.map((entry) => (
        <li
          id={`gift-${entry.sourceNumber}`}
          key={entry.gift.n}
          className={`min-w-0 scroll-mt-24 ${entry.gift.href && entry.gift.img ? "my-4 grid grid-cols-1 overflow-hidden rounded-2xl bg-black text-white shadow-sm sm:grid-cols-[minmax(0,1fr)_9rem] sm:items-stretch sm:gap-6 sm:px-8 sm:py-7" : "py-6"}`}
        >
          <div className={`min-w-0 ${entry.gift.href && entry.gift.img ? "order-2 px-5 pb-6 pt-5 sm:order-1 sm:px-0 sm:py-0" : ""}`}>
            {entry.gift.href && <p className="mb-4 block whitespace-normal break-words px-1 pt-1 text-[10px] font-semibold leading-5 uppercase tracking-[0.17em] text-white/70">Editor&apos;s pick · LoveVerse curated</p>}
            <GiftInformation entry={entry} titleSize="text-xl sm:text-2xl" dark={Boolean(entry.gift.href && entry.gift.img)} />
          </div>
          {entry.gift.href && entry.gift.img && (
            <div className="order-1 h-52 min-w-0 overflow-hidden bg-[#f4e8dd] sm:order-2 sm:h-auto sm:min-h-full sm:rounded-xl">
              <GiftImage gift={entry.gift} cover />
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}

function GiftChapter({ chapter, index }: { chapter: (typeof GIFT_CHAPTERS)[number]; index: number }) {
  const entries = chapter.gifts.map((name) => GIFT_ENTRY_BY_NAME.get(name)).filter((entry): entry is GiftEntry => entry !== undefined);
  if (entries.length === 0) return null;
  return (
    <section aria-labelledby={`chapter-title-${index + 1}`} className={`lv-defer px-5 py-16 sm:px-8 sm:py-24 ${index % 2 === 0 ? "bg-[#fffbf8]" : "bg-[#f9f2ee]"}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 grid gap-5 sm:mb-14 sm:grid-cols-[auto_1fr] sm:items-end sm:gap-8">
          <p className="font-serif text-6xl leading-none text-[#aa7782]/35 sm:text-7xl">0{index + 1}</p>
          <div><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a34d69]">Chapter 0{index + 1} · {chapter.label}</p><h2 id={`chapter-title-${index + 1}`} className="mt-3 max-w-3xl font-serif text-3xl leading-[1.08] text-[#311b29] sm:text-4xl lg:text-5xl">{chapter.title}</h2><p className="mt-4 max-w-2xl text-[15px] leading-7 text-[#6d5b61]">{chapter.intro}</p></div>
        </div>
        <GiftList entries={entries} />
      </div>
    </section>
  );
}

function HeroGift({ entry }: { entry: GiftEntry }) {
  const { gift } = entry;
  return (
    <aside aria-label="Featured gift" className="relative mx-auto w-full max-w-xl lg:max-w-none">
      <span aria-hidden="true" className="pointer-events-none absolute -inset-x-5 inset-y-7 rounded-[48%_48%_43%_43%] bg-[linear-gradient(145deg,#f1d8d6,#f6e9da)]" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-2 top-4 h-24 w-24 rounded-full border border-[#a34d69]/20" />
      <figure className="lv-reveal relative mx-auto max-w-[520px]">
        <div className="group relative mx-auto flex h-[min(62vh,460px)] w-full items-center justify-center overflow-hidden rounded-[48%_48%_1.5rem_1.5rem] bg-[radial-gradient(ellipse_at_50%_45%,#fff7ef_0%,#f0d8d1_64%,#e5c4c0_100%)]">
          <GiftImage gift={gift} priority cover />
          <span className="absolute left-5 top-7 rounded-full bg-[#fffaf4]/90 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#754b4f] shadow-sm">Editor&apos;s pick</span>
        </div>
        <figcaption className="mx-auto mt-5 flex max-w-md items-start justify-between gap-5 px-2">
          <div><p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#a34d69]">{gift.c} · LoveVerse curated</p><p className="mt-2 font-serif text-2xl leading-tight text-[#311b29]">{gift.n}</p><a href={gift.href} target="_blank" rel="sponsored noopener noreferrer" className="mt-3 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#71354d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a34d69]">See current price <span aria-hidden="true">&#8594;</span></a><p className="text-[11px] text-[#8c8289]">Affiliate link</p></div>
          <Price value={gift.b} />
        </figcaption>
      </figure>
    </aside>
  );
}

export default function LongDistanceGiftsPage() {
  return (
    <main className="overflow-hidden bg-[#fffbf8] text-[#311b29] antialiased">
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <header className="relative isolate bg-[linear-gradient(125deg,#fffaf7_0%,#f8edeb_48%,#f1e3d7_100%)] px-5 pb-16 pt-5 sm:px-8 sm:pb-20 lg:pb-24">
        <span aria-hidden="true" className="pointer-events-none absolute -right-28 top-20 h-[34rem] w-[34rem] rounded-full border border-[#a34d69]/10" />
        <span aria-hidden="true" className="pointer-events-none absolute -right-12 top-36 h-[26rem] w-[26rem] rounded-full border border-[#a34d69]/10" />
        <div className="relative mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="text-xs text-[#78656d]"><Link href="/" className="hover:text-[#8d3455]">Home</Link> / <Link href="/gifts" className="hover:text-[#8d3455]">Gifts</Link> / <span className="text-[#493541]">Long distance gifts</span></nav>
          <div className="mt-5 grid items-start gap-9 lg:mt-6 lg:grid-cols-[1fr_.9fr] lg:gap-12">
            <div className="relative z-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#a34d69]">A LoveVerse gift guide · 2026</p>
              <h1 className="mt-5 max-w-3xl font-serif text-[2.8rem] leading-[.98] text-[#311b29] sm:text-6xl lg:text-7xl">25 best long distance relationship gifts for couples in 2026</h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-[#65545b] sm:text-lg sm:leading-8">Gifts that make the miles feel smaller: keepsakes, surprises and shared experiences, with prices in dollars and rupees.</p>
              <p className="mt-7 font-serif text-xl italic text-[#895e68]">A thoughtful way to say, I&apos;m right here.</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3"><a href="#gift-ideas" className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#632d43] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7a3b54] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a34d69]">Browse all gifts <span aria-hidden="true">&#8594;</span></a><a href="#budget" className="inline-flex min-h-11 items-center text-sm font-semibold text-[#71354d] underline decoration-[#c9a5aa] underline-offset-4 hover:text-[#9a435e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a34d69]">Shop by budget</a></div>
              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#78656d]"><span>Thoughtful ideas for two</span><span>USD &amp; INR planning ranges</span><span>Updated October 2026</span></div>
              <p className="mt-6 max-w-xl border-l border-[#c99ba4] pl-4 text-sm leading-6 text-[#78656d]"><span className="font-semibold text-[#493541]">Short answer:</span> pick a keepsake for memories, a touch or wearable gift for daily contact, a care package for a surprise, or an experience for time together.</p>
            </div>
            <HeroGift entry={GIFT_ENTRY_BY_NAME.get("TOTWOO Smart Couple Bracelets")!} />
          </div>
        </div>
      </header>

      <nav aria-label="Page sections" className="border-y border-[#eadcda] bg-[#fffbf8]"><div className="lv-scroll mx-auto flex max-w-7xl gap-7 overflow-x-auto px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#765966] sm:justify-center sm:px-8">{[["#gift-ideas", "25 ideas"], ["#budget", "By budget"], ["#how-to-choose", "How to choose"], ["#for-her-him", "For your person"], ["#faqs", "FAQs"]].map(([href, label]) => <a key={href} href={href} className="shrink-0 underline decoration-transparent underline-offset-8 transition-colors hover:text-[#a34d69] hover:decoration-[#c99ba4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a34d69]">{label}</a>)}</div></nav>

      <section id="gift-ideas" className="scroll-mt-16 bg-[#fffbf8] px-5 pb-10 pt-16 sm:px-8 sm:pt-24">
        <div className="mx-auto max-w-6xl">
          <Heading kicker="The full list" sub="Each idea shows its best use and a price range in both currencies. Planning ranges only, not live retailer prices.">25 thoughtful gifts for couples living apart</Heading>
          <p className="mt-5 max-w-2xl text-xs leading-6 text-[#78656d]">Some links are affiliate links, marked with the recommendation. LoveVerse may earn a commission if you buy, at no extra cost to you.</p>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-y border-[#eadcda] py-4 text-sm text-[#765966]"><span className="mr-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#a34d69]">Find your feeling</span>{QUICK_PICKS.map(([label, href]) => <a key={label} href={href} className="underline decoration-[#d9bdbe] underline-offset-4 transition-colors hover:text-[#a34d69] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a34d69]">{label}</a>)}</div>
        </div>
      </section>

      {GIFT_CHAPTERS.map((chapter, index) => <GiftChapter key={chapter.label} chapter={chapter} index={index} />)}

      <section aria-label="A note about distance" className="bg-[#f9f2ee] px-5 py-16 text-center sm:px-8 sm:py-24"><p className="mx-auto max-w-4xl font-serif text-3xl leading-tight text-[#6f4556] sm:text-4xl lg:text-5xl">Because distance should never feel ordinary.</p></section>

      <section id="budget" className="lv-defer scroll-mt-16 bg-[#fffbf8] px-5 py-16 sm:px-8 sm:py-24"><div className="mx-auto max-w-6xl"><Heading kicker="By budget">Long distance gifts at every price</Heading><dl className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-5">{BUDGETS.map(([range, ideas], index) => <div key={range} className="border-t border-[#cdb9b2] py-5 lg:min-h-48 lg:py-6"><dt className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#9a6774]">0{index + 1} · {range}</dt><dd className="mt-4 font-serif text-xl leading-snug text-[#493541]">{ideas}</dd></div>)}</dl></div></section>

      <section id="how-to-choose" className="lv-defer scroll-mt-16 bg-[#f3e7e2] px-5 py-16 sm:px-8 sm:py-24"><div className="mx-auto max-w-5xl"><Heading kicker="How to choose" sub="Four questions that separate a gift they love from one that ends up in a drawer.">Choosing the right gift for your partner</Heading><ol className="mt-10 max-w-4xl divide-y divide-[#b99498]/35 border-y border-[#b99498]/35">{[["Start with their routine", "Will it fit into their day? A useful object becomes romantic when it reminds them of you regularly."], ["Make it specific", "Tie it to a date, place, photo, phrase, favorite food or inside joke."], ["Plan what happens after delivery", "A video call, shared movie, letter or playlist turns an object into an experience."], ["Think about the next reunion", "A countdown, travel map or date jar gives the gift a second purpose."]].map(([step, copy], index) => <li key={step} className="grid gap-3 py-6 sm:grid-cols-[5rem_1fr] sm:gap-6 sm:py-8"><span className="font-serif text-4xl leading-none text-[#9b6874]/70" aria-hidden="true">0{index + 1}</span><div><h3 className="font-serif text-xl leading-snug text-[#311b29] sm:text-2xl">{step}</h3><p className="mt-2 max-w-2xl text-sm leading-7 text-[#65545b]">{copy}</p></div></li>)}</ol></div></section>

      <section id="for-her-him" className="lv-defer scroll-mt-16 bg-[#fffbf8] px-5 py-16 sm:px-8 sm:py-24"><div className="mx-auto max-w-6xl"><Heading kicker="For her and for him">Gifts for your girlfriend or boyfriend</Heading><div className="mt-10 grid gap-x-12 md:grid-cols-2">{[["Long distance gifts for your girlfriend", "If she values sentimental gestures, start with something that carries a shared memory: a photo album, coordinates jewelry, a letter collection or a memory box. If she prefers practical gifts, a cozy blanket, digital frame or thoughtful care package may suit her better. Match what she actually enjoys, not just what looks romantic.", "/gifts/gifts-for-girlfriend", "More gifts for girlfriend"], ["Long distance gifts for your boyfriend", "Think about what already fits his routine: wallet cards, matching accessories, favorite snacks, hoodies, photo gifts, games or experiences. Add a personal note or plan a shared activity so the gift gives you both a reason to connect.", "/gifts/gifts-for-boyfriend", "More gifts for boyfriend"]].map(([heading, copy, href, cta], index) => <article key={heading} className={`relative border-t border-[#cdb9b2] py-8 sm:py-10 ${index === 1 ? "md:mt-20" : ""}`}><span aria-hidden="true" className="absolute right-0 top-4 font-serif text-8xl leading-none text-[#a34d69]/10">0{index + 1}</span><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#a34d69]">For your {index === 0 ? "girlfriend" : "boyfriend"}</p><h3 className="relative mt-4 max-w-lg font-serif text-3xl leading-tight text-[#311b29] sm:text-4xl">{heading}</h3><p className="relative mt-4 max-w-xl text-[15px] leading-7 text-[#65545b]">{copy}</p><Link href={href} className="relative mt-6 inline-flex min-h-11 items-center gap-3 font-semibold text-[#8d3455] hover:text-[#5b263c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a34d69]">{cta}<span aria-hidden="true" className="text-lg">&#8594;</span></Link></article>)}</div></div></section>

      <section className="lv-defer bg-[#f8f0eb] px-5 py-16 sm:px-8 sm:py-24"><div className="mx-auto grid max-w-6xl items-start gap-14 lg:grid-cols-[1.1fr_.9fr] lg:gap-20"><div className="lv-wrap-paper relative overflow-hidden px-6 py-8 sm:px-10 sm:py-12"><span aria-hidden="true" className="absolute -right-7 top-8 rotate-12 border-y border-[#9c6876]/20 bg-[#f9f1e9]/75 px-10 py-3 font-serif text-lg italic text-[#865d66]/70">packed with love</span><Heading kicker="Care package formula">Build a better long distance care package</Heading><ul className="relative mt-9 grid gap-x-8 sm:grid-cols-2">{[["Something they love", "A favorite snack, drink, book or small comfort."], ["Something personal", "A photo, handwritten note or inside joke."], ["Something useful", "An item they can use every day."], ["Something for later", "A date idea, countdown or future plan."]].map(([label, copy], index) => <li key={label} className="border-t border-[#9c6876]/25 py-5"><h3 className="font-serif text-xl text-[#493541]"><span className="mr-3 text-sm text-[#a34d69]">0{index + 1}</span>{label}</h3><p className="mt-2 text-sm leading-6 text-[#65545b]">{copy}</p></li>)}</ul><Link href="/gifts/romantic-surprise-box-ideas" className="mt-6 inline-flex font-semibold text-rose-700 hover:text-rose-900">See romantic surprise box ideas</Link></div><div className="pt-2 lg:pt-8"><Heading kicker="Before you buy">What makes a gift feel less personal</Heading><ul className="mt-8 divide-y divide-[#9c6876]/25 border-y border-[#9c6876]/25">{["Buying something generic with no detail from your relationship.", "Choosing an expensive item that doesn't match their interests.", "Padding a care package with random products.", "Ignoring shipping time, customs, or whether they will be home.", "Skipping the moment after delivery: a message, call or shared date."].map((tip, index) => <li key={tip} className="grid grid-cols-[2rem_1fr] gap-3 py-4 text-sm leading-6 text-[#65545b]"><span aria-hidden="true" className="font-serif text-lg text-[#a34d69]">0{index + 1}</span>{tip}</li>)}</ul></div></div></section>

      <section className="lv-defer bg-[#fffbf8] px-5 py-16 sm:px-8 sm:py-24"><div className="mx-auto max-w-5xl"><Heading kicker="US and India shopping tips" sub="Sending a gift between the United States and India? Check the delivery address, estimated delivery date, duties or taxes, return policy and whether the retailer ships to the destination. Prices in this guide are planning ranges, not live retailer prices.">Buying a gift across countries</Heading><div className="mt-10 grid gap-x-9 md:grid-cols-3">{[["US shoppers", "Use the USD range as a planning guide and confirm current pricing and delivery at checkout."], ["India shoppers", "Use the INR range as a planning guide and confirm availability, shipping and taxes before ordering."], ["Sending internationally", "Allow extra delivery time and check customs, duties, returns and recipient-country restrictions."]].map(([label, copy], index) => <div key={label} className="border-t border-[#cdb9b2] py-5 sm:py-6"><p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#a34d69]">0{index + 1} · Cross-border guide</p><h3 className="mt-4 font-serif text-2xl text-[#311b29]">{label}</h3><p className="mt-3 text-sm leading-7 text-[#65545b]">{copy}</p></div>)}</div></div></section>

      <section id="faqs" className="lv-defer scroll-mt-16 bg-[#f8f0eb] px-5 py-16 sm:px-8 sm:py-24"><div className="mx-auto max-w-3xl"><Heading kicker="FAQ">Long distance relationship gift questions</Heading><div className="mt-9 divide-y divide-[#b99498]/30 border-y border-[#b99498]/30">{FAQS.map((faq, index) => <details key={faq.q} className="group py-5 sm:py-6"><summary className="flex min-h-10 cursor-pointer list-none items-center justify-between gap-5 font-serif text-lg text-[#311b29] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a34d69] sm:text-xl [&::-webkit-details-marker]:hidden"><span>{faq.q}</span><span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center text-2xl font-light text-[#9a6774] transition-transform duration-200 group-open:rotate-45">+</span></summary><p id={`faq-answer-${index + 1}`} className="lv-faq-answer mt-3 max-w-2xl pr-10 text-[15px] leading-7 text-[#65545b]">{faq.a}</p></details>)}</div></div></section>

      <section className="lv-defer bg-[#fffbf8] px-5 py-16 sm:px-8 sm:py-24"><div className="mx-auto max-w-6xl"><Heading kicker="Keep exploring">More LoveVerse gift guides</Heading><div className="mt-9 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">{RELATED.map(([href, label], index) => <Link key={href} href={href} className="group border-t border-[#cdb9b2] py-5 text-[#311b29] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a34d69] sm:py-6"><span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#a34d69]">Guide 0{index + 1}</span><span className="mt-3 flex items-start justify-between gap-3 font-serif text-xl leading-snug sm:text-2xl">{label}<span aria-hidden="true" className="shrink-0 text-[#9b7380] transition-transform group-hover:translate-x-1">&#8594;</span></span></Link>)}</div></div></section>

      <section className="lv-defer relative isolate overflow-hidden bg-[#4b2336] px-5 py-20 text-center text-white sm:px-8 sm:py-28"><span aria-hidden="true" className="pointer-events-none absolute -left-16 -top-32 h-96 w-96 rounded-full border border-white/10" /><span aria-hidden="true" className="pointer-events-none absolute -right-20 -bottom-44 h-[30rem] w-[30rem] rounded-full border border-[#d8b0ae]/20" /><div className="relative mx-auto max-w-4xl"><p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-[#e9d3b4]">A little thought goes a long way</p><h2 className="mt-5 font-serif text-3xl leading-[1.08] sm:text-5xl lg:text-6xl">The best gifts don&apos;t just arrive.<br className="hidden sm:block" /> They mean something.</h2><p className="mt-5 font-serif text-xl italic text-white/75">The best gift gives them a reason to smile and look forward to next time.</p><p className="mt-3 text-sm leading-6 text-white/70">It doesn&apos;t have to be expensive. It has to feel like you.</p><div className="mt-7 flex flex-wrap justify-center gap-3"><Link href="/gifts/personalized-romantic-gifts" className="inline-flex min-h-12 items-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#3e1b2b] hover:bg-[#fff1f5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Personalized gifts</Link><Link href="/gifts/experience-gifts-for-couples" className="inline-flex min-h-12 items-center rounded-full border border-white/35 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Experience gifts</Link></div></div></section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </main>
  );
}